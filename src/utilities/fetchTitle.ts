/**
 * Sends a FETCH_TITLE message to the background service worker and returns
 * the page title, or null if unavailable (not an extension context, worker
 * not ready, permission denied, fetch failed, etc.).
 *
 * `<all_urls>` is an optional host permission, so we request it on demand the
 * first time the user triggers a title fetch. If the user declines, we resolve
 * to null and callers fall back to the hostname.
 */
export async function fetchPageTitle(url: string): Promise<string | null> {
  if (
    typeof chrome === "undefined" ||
    typeof chrome.runtime?.sendMessage !== "function"
  ) {
    // Running outside an extension context (e.g. dev server preview).
    return null;
  }

  // Ensure we hold the host permission needed for the worker's cross-origin
  // fetch. Without it the request is CORS-blocked and returns null.
  if (typeof chrome.permissions?.request === "function") {
    try {
      const granted = await chrome.permissions.request({
        origins: ["<all_urls>"],
      });
      if (!granted) return null;
    } catch {
      return null;
    }
  }

  return new Promise((resolve) => {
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
