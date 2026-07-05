import type { SpotlightIconKey } from "./types";

export interface SpotlightCommand {
  keyword: string;
  /** i18n key for the short display name (e.g. "GitHub"). */
  nameKey: string;
  /** i18n key for the one-line description shown in the command list. */
  descKey: string;
  icon: SpotlightIconKey;
  /** URL template with a {q} placeholder. Absent for special commands. */
  template?: string;
  /** Special client-side handlers that compute a result instead of navigating. */
  special?: "calc" | "currency";
}

/**
 * Picks the Amazon marketplace from the browser locale/timezone without any
 * network or geolocation lookup. Defaults to the global .com storefront.
 */
function resolveAmazonDomain(): "in" | "com" {
  try {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    const languages =
      navigator.languages && navigator.languages.length
        ? navigator.languages.join(",")
        : navigator.language;
    if (/Kolkata|Calcutta/i.test(timezone) || /-IN\b/i.test(languages ?? "")) {
      return "in";
    }
  } catch {
    // Intl or navigator unavailable — fall through to the default.
  }
  return "com";
}

const AMAZON_DOMAIN = resolveAmazonDomain();

export const SPOTLIGHT_COMMANDS: SpotlightCommand[] = [
  {
    keyword: "gh",
    nameKey: "spotlight.command.gh",
    descKey: "spotlight.desc.gh",
    icon: "github",
    template: "https://github.com/search?q={q}",
  },
  {
    keyword: "yt",
    nameKey: "spotlight.command.yt",
    descKey: "spotlight.desc.yt",
    icon: "youtube",
    template: "https://www.youtube.com/results?search_query={q}",
  },
  {
    keyword: "mp",
    nameKey: "spotlight.command.mp",
    descKey: "spotlight.desc.mp",
    icon: "maps",
    template: "https://www.google.com/maps/search/{q}",
  },
  {
    keyword: "az",
    nameKey: "spotlight.command.az",
    descKey: "spotlight.desc.az",
    icon: "amazon",
    template: `https://www.amazon.${AMAZON_DOMAIN}/s?k={q}`,
  },
  {
    keyword: "bg",
    nameKey: "spotlight.command.bg",
    descKey: "spotlight.desc.bg",
    icon: "bing",
    template: "https://www.bing.com/search?q={q}",
  },
  {
    keyword: "go",
    nameKey: "spotlight.command.go",
    descKey: "spotlight.desc.go",
    icon: "google",
    template: "https://www.google.com/search?q={q}",
  },
  {
    keyword: "chatgpt",
    nameKey: "spotlight.command.chatgpt",
    descKey: "spotlight.desc.chatgpt",
    icon: "ai",
    template: "https://chatgpt.com/?q={q}",
  },
  {
    keyword: "googem",
    nameKey: "spotlight.command.googem",
    descKey: "spotlight.desc.googem",
    icon: "ai",
    template: "https://gemini.google.com/app?q={q}",
  },
  {
    keyword: "claude",
    nameKey: "spotlight.command.claude",
    descKey: "spotlight.desc.claude",
    icon: "ai",
    template: "https://claude.ai/new?q={q}",
  },
  {
    keyword: "grok",
    nameKey: "spotlight.command.grok",
    descKey: "spotlight.desc.grok",
    icon: "ai",
    template: "https://grok.com/?q={q}",
  },
  {
    keyword: "perplexity",
    nameKey: "spotlight.command.perplexity",
    descKey: "spotlight.desc.perplexity",
    icon: "ai",
    template: "https://www.perplexity.ai/search?q={q}",
  },
  {
    keyword: "calc",
    nameKey: "spotlight.command.calc",
    descKey: "spotlight.desc.calc",
    icon: "calc",
    special: "calc",
  },
  {
    keyword: "cur",
    nameKey: "spotlight.command.cur",
    descKey: "spotlight.desc.cur",
    icon: "currency",
    special: "currency",
  },
];

/** Fallback destination for any unrecognized command. */
export const GOOGLE_FALLBACK_TEMPLATE = "https://www.google.com/search?q={q}";

export interface ParsedInput {
  /** Left-trimmed raw input. */
  raw: string;
  /** Lowercased first word. */
  command: string;
  /** Everything after the first whitespace, trimmed. */
  query: string;
  /** Whether the input contains a whitespace separator. */
  hasSpace: boolean;
}

export function parseInput(raw: string): ParsedInput {
  const trimmed = raw.replace(/^\s+/, "");
  const spaceIndex = trimmed.search(/\s/);
  if (spaceIndex === -1) {
    return { raw: trimmed, command: trimmed.toLowerCase(), query: "", hasSpace: false };
  }
  return {
    raw: trimmed,
    command: trimmed.slice(0, spaceIndex).toLowerCase(),
    query: trimmed.slice(spaceIndex + 1).trim(),
    hasSpace: true,
  };
}

export function findCommand(keyword: string): SpotlightCommand | undefined {
  return SPOTLIGHT_COMMANDS.find((command) => command.keyword === keyword);
}
