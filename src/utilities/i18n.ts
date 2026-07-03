import en from "@/locales/en.json";

type Messages = Record<string, string>;

const locales: Record<string, Messages> = {
  en: en as Messages,
};

const DEFAULT_LOCALE = "en";

function getActiveLocale(): string {
  // Future scope: read from settings / navigator.language and switch bundles.
  return DEFAULT_LOCALE;
}

/**
 * Lightweight translation helper. Looks up a key in the active locale bundle
 * and interpolates {placeholders} from the params map.
 *
 * Usage: t("search.placeholder"), t("ai.copiedPrompt", { name: "ChatGPT" })
 */
export function t(key: string, params?: Record<string, string | number>): string {
  const bundle = locales[getActiveLocale()] ?? locales[DEFAULT_LOCALE];
  const template = bundle[key] ?? key;

  if (!params) {
    return template;
  }

  return template.replace(/\{(\w+)\}/g, (match, token: string) => {
    const value = params[token];
    return value === undefined ? match : String(value);
  });
}
