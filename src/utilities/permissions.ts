/**
 * Helpers for Manifest V3 optional permissions.
 *
 * `history` and `bookmarks` are declared under `optional_permissions` so the
 * extension installs without any up-front permission warnings. The related
 * `chrome.*` API namespaces only exist once the matching permission has been
 * granted, so callers must request the permission (from a user gesture) before
 * using the API and degrade gracefully when it is denied.
 */

/** Optional API permissions requested at runtime. */
export type OptionalPermission = "history" | "bookmarks";

/**
 * True when running inside a Chrome extension context (i.e. the permissions
 * API is available). False in the dev-server preview.
 */
export function isExtensionContext(): boolean {
  return (
    typeof chrome !== "undefined" &&
    typeof chrome.permissions?.request === "function"
  );
}

/** Resolves whether the given optional permission is currently granted. */
export function hasPermission(name: OptionalPermission): Promise<boolean> {
  if (
    !isExtensionContext() ||
    typeof chrome.permissions?.contains !== "function"
  ) {
    return Promise.resolve(false);
  }
  return new Promise((resolve) => {
    chrome.permissions.contains({ permissions: [name] }, (granted) => {
      resolve(Boolean(granted) && !chrome.runtime?.lastError);
    });
  });
}

/**
 * Requests an optional permission. Must be called synchronously from a user
 * gesture (e.g. a click handler) or Chrome will reject the request. Resolves
 * to true when granted, false otherwise.
 */
export function requestPermission(name: OptionalPermission): Promise<boolean> {
  if (!isExtensionContext()) {
    return Promise.resolve(false);
  }
  return new Promise((resolve) => {
    try {
      chrome.permissions.request({ permissions: [name] }, (granted) => {
        resolve(Boolean(granted) && !chrome.runtime?.lastError);
      });
    } catch {
      resolve(false);
    }
  });
}
