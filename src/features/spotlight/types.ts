import type { ParsedCurrency } from "./currency";

/** Icon identifiers rendered by the result item component. */
export type SpotlightIconKey =
  | "github"
  | "youtube"
  | "maps"
  | "amazon"
  | "globe"
  | "bing"
  | "google"
  | "ai"
  | "calc"
  | "currency"
  | "command"
  | "search"
  | "history";

interface SpotlightOptionBase {
  id: string;
  title: string;
  subtitle?: string;
  /** URL shown below the title for history results (truncated, slides on hover). */
  urlLabel?: string;
  icon: SpotlightIconKey;
  /** Small trailing keyboard/action hint, e.g. "Enter" or "Copy". */
  hint?: string;
}

/** An option that runs an action (navigate or copy) when selected. */
export interface SpotlightActionOption extends SpotlightOptionBase {
  type: "action";
  /** Destination opened in the same tab when selected. */
  url?: string;
  /** When set, selecting the option copies this value to the clipboard. */
  copyValue?: string;
}

/** An option that fills the input with a command prefix instead of acting. */
export interface SpotlightPrefillOption extends SpotlightOptionBase {
  type: "prefill";
  value: string;
}

export type SpotlightOption = SpotlightActionOption | SpotlightPrefillOption;

export interface CalcState {
  expr: string;
  result: number | null;
}

export type CurrencyStatus = "idle" | "loading" | "done" | "error";

export interface CurrencyState {
  status: CurrencyStatus;
  parsed: ParsedCurrency | null;
  result?: number;
  rate?: number;
}

export interface HistoryMatch {
  id: string;
  url: string;
  title: string;
  visitCount: number;
  lastVisitTime: number;
}

export interface InstantState {
  calc?: CalcState;
  currency?: CurrencyState;
  historyMatches?: HistoryMatch[];
}
