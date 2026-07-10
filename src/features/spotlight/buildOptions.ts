import { buildQueryUrl, normalizeUrl } from "@/utilities/url";
import { t } from "@/utilities/i18n";
import {
  SPOTLIGHT_COMMANDS,
  findCommand,
  parseInput,
  type ParsedInput,
  type SpotlightCommand,
} from "./commands";
import type { SearchEngine } from "@/utilities/types";
import type {
  CalcState,
  CurrencyState,
  HistoryMatch,
  InstantState,
  SpotlightActionOption,
  SpotlightOption,
  SpotlightPrefillOption,
} from "./types";

function formatNumber(value: number): string {
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: 6 }).format(value);
}

function formatMoney(value: number): string {
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function commandPrefillOption(command: SpotlightCommand): SpotlightPrefillOption {
  return {
    type: "prefill",
    id: `prefill-${command.keyword}`,
    icon: command.icon,
    title: t(command.nameKey),
    subtitle: t(command.descKey),
    value: `${command.keyword} `,
    hint: command.keyword,
  };
}

function engineIcon(searchEngineId: string): SpotlightActionOption["icon"] {
  if (searchEngineId === "google") {
    return "google";
  }
  if (searchEngineId === "bing") {
    return "bing";
  }
  return "search";
}

function directUrlOption(input: string, normalizedUrl: string): SpotlightActionOption {
  return {
    type: "action",
    id: "direct-url",
    icon: "globe",
    title: t("spotlight.openUrl", { url: input }),
    subtitle: hostnameOf(normalizedUrl),
    url: normalizedUrl,
    hint: t("spotlight.open"),
  };
}

const MAX_HISTORY_SUGGESTIONS = 5;

function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

function historySubtitle(match: HistoryMatch): string {
  const parts: string[] = [];
  if (match.visitCount > 1) {
    parts.push(`Visited ${match.visitCount} times`);
  }
  if (match.lastVisitTime) {
    parts.push(`Last visited ${timeAgo(match.lastVisitTime)}`);
  }
  return parts.join(" · ");
}

function historyOptions(matches: HistoryMatch[]): SpotlightActionOption[] {
  return matches.slice(0, MAX_HISTORY_SUGGESTIONS).map((match, i) => ({
    type: "action",
    id: `history-${i}`,
    icon: "history",
    title: match.title,
    urlLabel: match.url,
    subtitle: historySubtitle(match),
    url: match.url,
    hint: t("spotlight.open"),
  }));
}

function fallbackOption(text: string, searchEngine: SearchEngine): SpotlightActionOption {
  const normalizedUrl = normalizeUrl(text);
  if (normalizedUrl) {
    return directUrlOption(text, normalizedUrl);
  }

  const url = buildQueryUrl(searchEngine.queryUrl, text);
  return {
    type: "action",
    id: "search-fallback",
    icon: engineIcon(searchEngine.id),
    title: t("spotlight.searchFallback", { engine: searchEngine.name, query: text }),
    subtitle: hostnameOf(url),
    url,
    hint: t("spotlight.open"),
  };
}

function calcOption(calc: CalcState | undefined): SpotlightOption {
  if (!calc || calc.result === null) {
    return {
      type: "action",
      id: "calc",
      icon: "calc",
      title: t("spotlight.calc.invalid"),
      subtitle: t("spotlight.command.calc"),
    };
  }
  const formatted = formatNumber(calc.result);
  return {
    type: "action",
    id: "calc",
    icon: "calc",
    title: t("spotlight.calc.title", { result: formatted }),
    subtitle: calc.expr,
    copyValue: formatted,
    hint: t("spotlight.copy"),
  };
}

function currencyOption(state: CurrencyState | undefined): SpotlightOption {
  if (!state || state.status === "idle" || state.status === "error") {
    return {
      type: "action",
      id: "currency",
      icon: "currency",
      title: t("spotlight.currency.invalid"),
      subtitle: t("spotlight.command.cur"),
    };
  }

  if (state.status === "loading") {
    const parsed = state.parsed;
    return {
      type: "action",
      id: "currency",
      icon: "currency",
      title: t("spotlight.currency.loading"),
      subtitle: parsed ? `${formatNumber(parsed.amount)} ${parsed.from} → ${parsed.to}` : undefined,
    };
  }

  const parsed = state.parsed!;
  const formatted = `${formatMoney(state.result!)} ${parsed.to}`;
  return {
    type: "action",
    id: "currency",
    icon: "currency",
    title: t("spotlight.currency.result", { result: formatted }),
    subtitle: t("spotlight.currency.subtitle", {
      amount: formatNumber(parsed.amount),
      from: parsed.from,
      rate: formatNumber(state.rate!),
      to: parsed.to,
    }),
    copyValue: formatted,
    hint: t("spotlight.copy"),
  };
}

/**
 * Builds the ordered list of options shown under the spotlight input for the
 * current raw input and any computed instant (calc/currency) results.
 */
export function buildOptions(
  raw: string,
  instant: InstantState,
  searchEngine: SearchEngine
): SpotlightOption[] {
  const parsed: ParsedInput = parseInput(raw);

  if (!parsed.raw) {
    return SPOTLIGHT_COMMANDS.map(commandPrefillOption);
  }

  const hasQuery = parsed.hasSpace && parsed.query.length > 0;

  if (!hasQuery) {
    const matches = SPOTLIGHT_COMMANDS.filter((command) =>
      command.keyword.startsWith(parsed.command)
    );
    const options: SpotlightOption[] = matches.map(commandPrefillOption);
    options.push(...historyOptions(instant.historyMatches ?? []));
    options.push(fallbackOption(parsed.raw, searchEngine));
    return options;
  }

  const command = findCommand(parsed.command);
  if (!command) {
    return [...historyOptions(instant.historyMatches ?? []), fallbackOption(parsed.raw, searchEngine)];
  }

  if (command.special === "calc") {
    return [calcOption(instant.calc), fallbackOption(parsed.raw, searchEngine)];
  }

  if (command.special === "currency") {
    return [currencyOption(instant.currency), fallbackOption(parsed.raw, searchEngine)];
  }

  const url = buildQueryUrl(command.template!, parsed.query);
  const primary: SpotlightActionOption = {
    type: "action",
    id: `cmd-${command.keyword}`,
    icon: command.icon,
    title: t("spotlight.searchOn", { name: t(command.nameKey), query: parsed.query }),
    subtitle: hostnameOf(url),
    url,
    hint: t("spotlight.open"),
  };
  return [primary, fallbackOption(parsed.query, searchEngine)];
}
