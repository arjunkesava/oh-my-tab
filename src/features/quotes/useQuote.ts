import { useCallback, useEffect, useMemo, useState } from "react";
import type { Quote, QuoteFrequency } from "@/utilities/types";

/** Returns an ISO week number (1-53) for the given date. */
function getWeekNumber(date: Date): number {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
}

/**
 * Builds a stable seed string for the given frequency so the same quote is
 * shown for the entire period (day / week / month), or a fresh random one on
 * every new tab.
 */
function periodSeed(frequency: QuoteFrequency, date: Date): string {
  const year = date.getFullYear();
  switch (frequency) {
    case "daily":
      return `${year}-${date.getMonth()}-${date.getDate()}`;
    case "weekly":
      return `${year}-w${getWeekNumber(date)}`;
    case "monthly":
      return `${year}-m${date.getMonth()}`;
    case "newtab":
    default:
      // Unique per page load so a new quote appears on every new tab.
      return `newtab-${Math.random()}`;
  }
}

/** Deterministic 32-bit hash of a string (FNV-1a variant). */
function hashString(input: string): number {
  let hash = 2_166_136_261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16_777_619);
  }
  return hash >>> 0;
}

function pickIndex(seed: string, length: number): number {
  if (length <= 0) return 0;
  return hashString(seed) % length;
}

interface UseQuoteResult {
  quote: Quote | null;
  loading: boolean;
  /** Shows a different, randomly-picked quote. */
  refresh: () => void;
}

/**
 * Loads the bundled quotes and exposes the one that should be shown for the
 * active frequency. The quote stays stable across the selected period, while
 * `refresh` temporarily overrides it with a random pick.
 */
export function useQuote(frequency: QuoteFrequency): UseQuoteResult {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [overrideIndex, setOverrideIndex] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch("/data/quotes.json")
      .then((response) => (response.ok ? response.json() : []))
      .then((data: Quote[]) => {
        if (cancelled) return;
        setQuotes(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setQuotes([]);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Reset any manual override when the frequency preference changes.
  useEffect(() => {
    setOverrideIndex(null);
  }, [frequency]);

  const periodIndex = useMemo(() => {
    if (quotes.length === 0) return 0;
    return pickIndex(periodSeed(frequency, new Date()), quotes.length);
    // periodSeed for "newtab" is random, so it only needs to be computed once
    // per mount; the frequency dependency covers preference changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frequency, quotes.length]);

  const refresh = useCallback(() => {
    if (quotes.length === 0) return;
    setOverrideIndex((current) => {
      if (quotes.length === 1) return 0;
      let next = current ?? periodIndex;
      while (next === (current ?? periodIndex)) {
        next = Math.floor(Math.random() * quotes.length);
      }
      return next;
    });
  }, [quotes.length, periodIndex]);

  const index = overrideIndex ?? periodIndex;
  const quote = quotes.length > 0 ? quotes[index] : null;

  return { quote, loading, refresh };
}
