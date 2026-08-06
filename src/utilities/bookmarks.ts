import type { Thumbnail, ThumbnailGroup, ThumbnailSettings } from "@/utilities/types";
import { getFaviconUrl } from "@/utilities/favicon";
import { isExtensionContext, requestPermission } from "@/utilities/permissions";

const BOOKMARK_EXPORT_FOLDER_TITLE = "Oh My Tab Shortcuts";

export interface BookmarkImportResult {
  ungrouped: Thumbnail[];
  groups: ThumbnailGroup[];
}

/**
 * True when the bookmarks feature can be offered at all — i.e. we're inside an
 * extension context. The `bookmarks` permission itself is optional and may not
 * be granted yet; call `requestPermission("bookmarks")` before using the API.
 */
export function isBookmarksSupported(): boolean {
  return isExtensionContext();
}

/** True when the bookmarks API is available right now (permission granted). */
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
 * plus groups (from bookmark folders). Requests the optional `bookmarks`
 * permission first; resolves with empty arrays when it is denied or the API is
 * unavailable.
 */
export async function importBrowserBookmarks(): Promise<BookmarkImportResult> {
  const granted = await requestPermission("bookmarks");
  if (!granted || !isBookmarksAvailable()) {
    return { ungrouped: [], groups: [] };
  }

  return new Promise((resolve) => {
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

function getBookmarkError(): Error | null {
  const message = chrome.runtime?.lastError?.message;
  return message ? new Error(message) : null;
}

function createBookmark(
  bookmark: chrome.bookmarks.BookmarkCreateArg
): Promise<chrome.bookmarks.BookmarkTreeNode> {
  return new Promise((resolve, reject) => {
    chrome.bookmarks.create(bookmark, (node) => {
      const error = getBookmarkError();
      if (error) {
        reject(error);
        return;
      }
      resolve(node);
    });
  });
}

function removeBookmarkTree(id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    chrome.bookmarks.removeTree(id, () => {
      const error = getBookmarkError();
      if (error) {
        reject(error);
        return;
      }
      resolve();
    });
  });
}

function searchBookmarks(
  query: chrome.bookmarks.BookmarkSearchQuery
): Promise<chrome.bookmarks.BookmarkTreeNode[]> {
  return new Promise((resolve, reject) => {
    chrome.bookmarks.search(query, (nodes) => {
      const error = getBookmarkError();
      if (error) {
        reject(error);
        return;
      }
      resolve(nodes);
    });
  });
}

function getBookmarkTree(): Promise<chrome.bookmarks.BookmarkTreeNode[]> {
  return new Promise((resolve, reject) => {
    chrome.bookmarks.getTree((roots) => {
      const error = getBookmarkError();
      if (error) {
        reject(error);
        return;
      }
      resolve(roots);
    });
  });
}

async function getExportParentId(): Promise<string> {
  const roots = await getBookmarkTree();
  const root = roots[0];
  const bookmarksBar = root?.children?.find(
    (node) => node.id === "1" || node.title === "Bookmarks Bar"
  );
  return bookmarksBar?.id ?? root?.children?.[0]?.id ?? root.id;
}

async function removeExistingExportFolders(parentId: string): Promise<void> {
  const matches = await searchBookmarks({ title: BOOKMARK_EXPORT_FOLDER_TITLE });
  const folders = matches.filter(
    (node) => !node.url && node.parentId === parentId
  );

  await Promise.all(folders.map((folder) => removeBookmarkTree(folder.id)));
}

async function createShortcutBookmarks(
  parentId: string,
  thumbnails: Thumbnail[]
): Promise<void> {
  for (const thumbnail of thumbnails) {
    await createBookmark({
      parentId,
      title: thumbnail.name,
      url: thumbnail.url,
    });
  }
}

export async function exportShortcutsToBrowserBookmarks(
  thumbnails: Pick<ThumbnailSettings, "list" | "groups">
): Promise<void> {
  const granted = await requestPermission("bookmarks");
  if (!granted || !isBookmarksAvailable()) {
    return;
  }

  const parentId = await getExportParentId();
  await removeExistingExportFolders(parentId);

  const exportFolder = await createBookmark({
    parentId,
    title: BOOKMARK_EXPORT_FOLDER_TITLE,
  });

  await createShortcutBookmarks(exportFolder.id, thumbnails.list);

  for (const group of thumbnails.groups) {
    const groupFolder = await createBookmark({
      parentId: exportFolder.id,
      title: group.name,
    });
    await createShortcutBookmarks(groupFolder.id, group.thumbnails);
  }
}
