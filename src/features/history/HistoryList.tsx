import { useEffect, useMemo, useState } from "react";
import { t } from "@/utilities/i18n";
import { getFaviconUrl } from "@/utilities/favicon";
import { GlobeIcon } from "@/components/icons";

interface HistoryEntry {
  id: string;
  url: string;
  title: string;
  lastVisitTime: number;
}

interface HistoryGroup {
  label: string;
  entries: HistoryEntry[];
}

interface HistoryListProps {
  query: string;
}

const MAX_RESULTS = 3000;

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatDateGroup(timestamp: number): string {
  const date = new Date(timestamp);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (isSameDay(date, today)) {
    return t("history.today");
  }
  if (isSameDay(date, yesterday)) {
    return t("history.yesterday");
  }
  return date.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Small favicon tile that falls back to a globe icon when unavailable. */
function Favicon({ url }: { url: string }) {
  const [failed, setFailed] = useState(false);
  const src = getFaviconUrl(url, 32);

  if (failed || !src) {
    return <GlobeIcon className="h-4 w-4 shrink-0 text-foreground-muted" />;
  }

  return (
    <img
      src={src}
      alt=""
      className="h-4 w-4 shrink-0 rounded"
      onError={() => setFailed(true)}
    />
  );
}

/**
 * Displays the browser's visit history grouped by day, similar to
 * chrome://history. Reads once from the extension history API and filters
 * locally against the provided search query.
 */
export function HistoryList({ query }: HistoryListProps) {
  const [items, setItems] = useState<HistoryEntry[] | null>(null);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const historyApi =
      typeof chrome !== "undefined" ? chrome.history : undefined;

    if (!historyApi) {
      setAvailable(false);
      setItems([]);
      return;
    }

    historyApi.search(
      { text: "", startTime: 0, maxResults: MAX_RESULTS },
      (results) => {
        const mapped = results
          .filter((result) => Boolean(result.url))
          .map((result) => ({
            id: result.id,
            url: result.url as string,
            title:
              result.title && result.title.trim()
                ? result.title
                : (result.url as string),
            lastVisitTime: result.lastVisitTime ?? 0,
          }))
          .sort((a, b) => b.lastVisitTime - a.lastVisitTime);
        setItems(mapped);
      }
    );
  }, []);

  const groups = useMemo<HistoryGroup[]>(() => {
    if (!items) {
      return [];
    }

    const normalizedQuery = query.trim().toLowerCase();
    const filtered = normalizedQuery
      ? items.filter(
          (item) =>
            item.title.toLowerCase().includes(normalizedQuery) ||
            item.url.toLowerCase().includes(normalizedQuery)
        )
      : items;

    const byLabel = new Map<string, HistoryGroup>();
    for (const item of filtered) {
      const label = formatDateGroup(item.lastVisitTime);
      const group = byLabel.get(label);
      if (group) {
        group.entries.push(item);
      } else {
        byLabel.set(label, { label, entries: [item] });
      }
    }
    return Array.from(byLabel.values());
  }, [items, query]);

  if (items === null) {
    return (
      <p className="px-3 py-6 text-sm text-foreground-muted">{t("history.loading")}</p>
    );
  }

  if (!available) {
    return (
      <p className="px-3 py-6 text-sm text-foreground-muted">
        {t("history.unavailable")}
      </p>
    );
  }

  if (groups.length === 0) {
    return (
      <p className="px-3 py-6 text-sm text-foreground-muted">{t("history.empty")}</p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {groups.map((group) => (
        <section key={group.label}>
          <h3 className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
            {group.label}
          </h3>
          <ul className="flex flex-col">
            {group.entries.map((entry) => (
              <li key={entry.id}>
                <a
                  href={entry.url}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-surface-hover"
                  title={entry.url}
                >
                  <span className="w-auto shrink-0 text-xs tabular-nums text-foreground-muted">
                    {formatTime(entry.lastVisitTime)}
                  </span>
                  <Favicon url={entry.url} />
                  <span className="min-w-0 flex-1 truncate text-sm text-foreground-secondary">
                    {entry.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
