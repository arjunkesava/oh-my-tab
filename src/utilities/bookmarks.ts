import type { Thumbnail, ThumbnailGroup } from "@/utilities/types";
import { getFaviconUrl } from "@/utilities/favicon";

export interface BookmarkImportResult {
  ungrouped: Thumbnail[];
  groups: ThumbnailGroup[];
}

/** True when the extension bookmarks API is available (i.e. inside Chrome). */
export function isBookmarksAvailable(): boolean {
  return (
    typeof chrome !== "undefined" &&
    Boolean(chrome.bookmarks && typeof chrome.bookmarks.getTree === "function")
  );
}

let idCounter = 0;
function uniqueId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter.toString(36)}`;
}

function toThumbnail(node: chrome.bookmarks.BookmarkTreeNode): Thumbnail {
  const url = node.url as string;
  const name =
    node.title?.trim() ||
    (() => {
      try {
        return new URL(url).hostname.replace(/^www\./, "");
      } catch {
        return url;
      }
    })();
  return {
    id: uniqueId("thumb"),
    name,
    url,
    icon: getFaviconUrl(url) ?? undefined,
  };
}

/**
 * Recursively walks a bookmark subtree.
 * - `depth <= 1` nodes are browser containers (root, "Bookmarks Bar",
 *   "Other Bookmarks", "Mobile Bookmarks"). Their direct bookmarks are treated
 *   as ungrouped shortcuts.
 * - Deeper folders each become a group holding their direct bookmarks.
 * - Nested subfolders are flattened into their own groups (our model is one
 *   level deep).
 */
function collect(
  node: chrome.bookmarks.BookmarkTreeNode,
  acc: BookmarkImportResult,
  depth: number
): void {
  const children = node.children ?? [];
  const directBookmarks = children.filter((child) => Boolean(child.url));
  const subFolders = children.filter((child) => child.children);

  if (depth >= 2) {
    if (directBookmarks.length > 0) {
      acc.groups.push({
        id: uniqueId("group"),
        name: node.title?.trim() || "Folder",
        thumbnails: directBookmarks.map(toThumbnail),
      });
    }
  } else {
    acc.ungrouped.push(...directBookmarks.map(toThumbnail));
  }

  for (const folder of subFolders) {
    collect(folder, acc, depth + 1);
  }
}

/**
 * Reads the browser's bookmark tree and converts it into ungrouped shortcuts
 * plus groups (from bookmark folders). Resolves with empty arrays when the
 * bookmarks API is unavailable.
 */
export function importBrowserBookmarks(): Promise<BookmarkImportResult> {
  return new Promise((resolve) => {
    if (!isBookmarksAvailable()) {
      resolve({ ungrouped: [], groups: [] });
      return;
    }

    chrome.bookmarks.getTree((roots) => {
      const acc: BookmarkImportResult = { ungrouped: [], groups: [] };
      for (const root of roots) {
        collect(root, acc, 0);
      }
      // Drop empty groups just in case, and keep only groups with content.
      acc.groups = acc.groups.filter((group) => group.thumbnails.length > 0);
      resolve(acc);
    });
  });
}
