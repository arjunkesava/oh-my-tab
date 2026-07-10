/**
 * Normalizes a user-entered URL string into a fully-qualified https URL.
 * Accepts inputs like "github.com/user", "http://x.com", "https://y.com".
 * Returns null if the value cannot be parsed as a URL.
 */
export function normalizeUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) {
    return null;
  }

  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const url = new URL(withScheme);
    // Allow hostnames without a dot only when there is a real path (e.g. "go/myac").
    // Plain single-word inputs like "hello" have no path and should fall through to search.
    const hasPath = url.pathname !== "/" && url.pathname !== "";
    if (!url.hostname.includes(".") && !hasPath) {
      return null;
    }
    return url.toString();
  } catch {
    return null;
  }
}

/** Extracts the hostname from a (possibly scheme-less) URL, or null. */
export function getHostname(input: string): string | null {
  const normalized = normalizeUrl(input);
  if (!normalized) {
    return null;
  }
  try {
    return new URL(normalized).hostname;
  } catch {
    return null;
  }
}

/** Replaces the {q} token in a template with the URL-encoded query. */
export function buildQueryUrl(template: string, query: string): string {
  return template.replace("{q}", encodeURIComponent(query));
}

/** Opens a URL in a new browser tab safely (no opener reference). */
export function openInNewTab(url: string): void {
  window.open(url, "_blank", "noopener,noreferrer");
}

/** Navigates to a URL in the current tab. */
export function openInSameTab(url: string): void {
  window.location.assign(url);
}

/** Returns the first grapheme(s) of a name for a monogram fallback tile. */
export function getMonogram(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) {
    return "?";
  }
  return cleaned.slice(0, 1).toUpperCase();
}
