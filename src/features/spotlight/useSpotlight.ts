import { useCallback, useEffect, useMemo, useState } from "react";
import { evaluateExpression } from "./calc";
import { parseCurrencyQuery, convertCurrency } from "./currency";
import { parseInput } from "./commands";
import { buildOptions } from "./buildOptions";
import { SEARCH_ENGINES } from "@/utilities/constants";
import { useSettingsStore } from "@/store/useSettingsStore";
import type { CalcState, CurrencyState, HistoryMatch, SpotlightOption } from "./types";

const CURRENCY_DEBOUNCE_MS = 400;
const HISTORY_DEBOUNCE_MS = 150;
const MAX_HISTORY_RESULTS = 5;

const IDLE_CURRENCY: CurrencyState = { status: "idle", parsed: null };

/** Encapsulates spotlight input state, instant results, and option list. */
export function useSpotlight() {
  const searchEngineId = useSettingsStore((state) => state.searchEngineId);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [currency, setCurrency] = useState<CurrencyState>(IDLE_CURRENCY);
  const [historyMatches, setHistoryMatches] = useState<HistoryMatch[]>([]);
  const searchEngine =
    SEARCH_ENGINES.find((engine) => engine.id === searchEngineId) ?? SEARCH_ENGINES[0];

  const parsed = useMemo(() => parseInput(input), [input]);
  const isCalc = parsed.hasSpace && parsed.command === "calc" && parsed.query.length > 0;
  const isCurrency = parsed.hasSpace && parsed.command === "cur" && parsed.query.length > 0;

  const calc: CalcState | undefined = useMemo(() => {
    if (!isCalc) {
      return undefined;
    }
    return { expr: parsed.query, result: evaluateExpression(parsed.query) };
  }, [isCalc, parsed.query]);

  // Debounced browser history search.
  useEffect(() => {
    const trimmed = input.trim();
    if (!trimmed) {
      setHistoryMatches([]);
      return;
    }

    const historyApi = typeof chrome !== "undefined" ? chrome.history : undefined;
    if (!historyApi) {
      return;
    }

    const timer = window.setTimeout(() => {
      historyApi.search(
        { text: trimmed, startTime: 0, maxResults: MAX_HISTORY_RESULTS * 10 },
        (results) => {
          // Deduplicate by URL — keep the entry with the most recent lastVisitTime.
          const seen = new Map<string, HistoryMatch>();
          for (const r of results) {
            if (!r.url) continue;
            const existing = seen.get(r.url);
            const lastVisitTime = r.lastVisitTime ?? 0;
            if (!existing || lastVisitTime > existing.lastVisitTime) {
              seen.set(r.url, {
                id: r.id ?? r.url,
                url: r.url,
                title: r.title && r.title.trim() ? r.title : r.url,
                visitCount: r.visitCount ?? 1,
                lastVisitTime,
              });
            }
          }
          setHistoryMatches(Array.from(seen.values()).slice(0, MAX_HISTORY_RESULTS));
        }
      );
    }, HISTORY_DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [input]);

  // Debounced live currency conversion (the only network-backed command).
  useEffect(() => {
    if (!isCurrency) {
      setCurrency(IDLE_CURRENCY);
      return;
    }

    const request = parseCurrencyQuery(parsed.query);
    if (!request) {
      setCurrency({ status: "error", parsed: null });
      return;
    }

    setCurrency({ status: "loading", parsed: request });

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      convertCurrency(request, controller.signal)
        .then(({ rate, result }) => {
          setCurrency({ status: "done", parsed: request, rate, result });
        })
        .catch((error: unknown) => {
          if (error instanceof DOMException && error.name === "AbortError") {
            return;
          }
          setCurrency({ status: "error", parsed: request });
        });
    }, CURRENCY_DEBOUNCE_MS);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [isCurrency, parsed.query]);

  const options: SpotlightOption[] = useMemo(
    () => buildOptions(input, { calc, currency, historyMatches }, searchEngine),
    [input, calc, currency, historyMatches, searchEngine]
  );

  // Reset the highlight to the top whenever the query changes.
  useEffect(() => {
    setActiveIndex(0);
  }, [input]);

  const moveActive = useCallback(
    (direction: 1 | -1) => {
      setActiveIndex((current) => {
        const count = options.length;
        if (count === 0) {
          return 0;
        }
        return (current + direction + count) % count;
      });
    },
    [options.length]
  );

  return {
    input,
    setInput,
    open,
    setOpen,
    options,
    activeIndex,
    setActiveIndex,
    moveActive,
  };
}
