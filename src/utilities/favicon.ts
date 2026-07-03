import { getHostname } from "@/utilities/url";

/**
 * Builds a favicon URL for a site using Google's public favicon service.
 * Only the domain is transmitted (no personal data). Returns null for
 * invalid inputs so callers can show a fallback.
 */
export function getFaviconUrl(input: string, size = 128): string | null {
  const hostname = getHostname(input);
  if (!hostname) {
    return null;
  }
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(
    hostname
  )}&sz=${size}`;
}

/**
 * Attempts to load a favicon image and resolves with the URL on success,
 * or rejects on failure so the caller can fall back to a generic icon.
 */
export function loadFavicon(input: string, size = 128): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = getFaviconUrl(input, size);
    if (!url) {
      reject(new Error("invalid-url"));
      return;
    }

    const img = new Image();
    img.onload = () => {
      // Google's service returns a 16px globe placeholder on unknown domains;
      // treat very small results as a soft failure.
      if (img.naturalWidth <= 16) {
        reject(new Error("favicon-not-found"));
        return;
      }
      resolve(url);
    };
    img.onerror = () => reject(new Error("favicon-load-error"));
    img.src = url;
  });
}
