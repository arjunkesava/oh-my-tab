/**
 * Background service worker (Manifest V3).
 *
 * Handles FETCH_TITLE requests from the new-tab page. Because this runs in an
 * extension background context it is not subject to CORS, so it can fetch any
 * URL the user explicitly asks about.
 *
 * Rate-limiting strategy (two layers):
 *  1. URL-level cache   – a successful fetch result is reused for 60 s, so
 *                         clicking the globe button repeatedly on the same URL
 *                         hits the cache instead of the network.
 *  2. In-flight dedup   – if the same URL is already being fetched, the second
 *                         caller piggy-backs on the existing Promise instead of
 *                         opening a second connection.
 *
 * Both layers together mean at most one live network request per URL is ever
 * outstanding, and results are served from memory for a full minute afterward.
 */

interface CacheEntry {
  title: string | null;
  fetchedAt: number;
}

const CACHE_TTL_MS = 60_000; // 1 minute
const FETCH_TIMEOUT_MS = 8_000;
/** Read at most this many bytes before giving up on finding <title>. */
const MAX_READ_BYTES = 65_536; // 64 KB

const titleCache = new Map<string, CacheEntry>();
const inFlight = new Map<string, Promise<string | null>>();

async function doFetch(url: string): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      // Prefer HTML; avoid triggering heavy server-side rendering for other types.
      headers: { Accept: "text/html" },
    });

    clearTimeout(timer);

    if (!response.ok || !response.body) return null;

    // Stream only the first MAX_READ_BYTES so we don't download entire pages.
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let html = "";
    let bytesRead = 0;

    outer: while (bytesRead < MAX_READ_BYTES) {
      const { done, value } = await reader.read();
      if (done) break;
      html += decoder.decode(value, { stream: true });
      bytesRead += value.byteLength;
      // Stop as soon as we have a closing </title> — no need to read further.
      if (/<\/title>/i.test(html)) break outer;
    }

    // Always cancel the reader so the underlying connection is released.
    await reader.cancel();

    const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    return match ? match[1].trim().replace(/\s+/g, " ") : null;
  } catch {
    clearTimeout(timer);
    return null;
  }
}

async function fetchTitle(url: string): Promise<string | null> {
  // Layer 1: serve from cache if the result is fresh.
  const cached = titleCache.get(url);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.title;
  }

  // Layer 2: piggy-back on an existing in-flight request.
  const existing = inFlight.get(url);
  if (existing) return existing;

  const promise = doFetch(url).then((title) => {
    titleCache.set(url, { title, fetchedAt: Date.now() });
    inFlight.delete(url);
    return title;
  });

  inFlight.set(url, promise);
  return promise;
}

chrome.runtime.onMessage.addListener(
  (
    message: unknown,
    _sender: chrome.runtime.MessageSender,
    sendResponse: (response: string | null) => void
  ) => {
    if (
      typeof message !== "object" ||
      message === null ||
      (message as Record<string, unknown>).type !== "FETCH_TITLE" ||
      typeof (message as Record<string, unknown>).url !== "string"
    ) {
      return false;
    }

    const url = (message as { type: string; url: string }).url;
    fetchTitle(url).then(sendResponse);

    // Return true to keep the message channel open for the async response.
    return true;
  }
);
