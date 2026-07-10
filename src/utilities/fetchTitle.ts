/**
 * Sends a FETCH_TITLE message to the background service worker and returns
 * the page title, or null if unavailable (not an extension context, worker
 * not ready, fetch failed, etc.).
 */
export function fetchPageTitle(url: string): Promise<string | null> {
  return new Promise((resolve) => {
    if (
      typeof chrome === "undefined" ||
      typeof chrome.runtime?.sendMessage !== "function"
    ) {
      // Running outside an extension context (e.g. dev server preview).
      resolve(null);
      return;
    }

    chrome.runtime.sendMessage({ type: "FETCH_TITLE", url }, (response) => {
      if (chrome.runtime.lastError) {
        // Background worker not available — degrade gracefully.
        resolve(null);
        return;
      }
      resolve(typeof response === "string" ? response : null);
    });
  });
}
