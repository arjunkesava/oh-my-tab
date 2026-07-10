import { useEffect, useState } from "react";
import { t } from "@/utilities/i18n";
import { Button } from "@/components/ui/button";
import { CloseIcon } from "@/components/icons";
import { HistorySearchBar } from "@/features/history/HistorySearchBar";
import { HistoryList } from "@/features/history/HistoryList";

interface HistoryDrawerProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Left-side overlay drawer (~25% width) that hosts the history search bar and
 * the browser history list. Rendered as a fixed overlay so it never shifts the
 * existing page layout.
 */
export function HistoryDrawer({ open, onClose }: HistoryDrawerProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-overlay/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-1/4 min-w-[300px] flex-col bg-surface text-foreground shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label={t("history.title")}
        aria-hidden={!open}
      >
        <header className="flex items-center justify-between border-b border-border px-4 py-3">
          <h2 className="text-base font-semibold text-foreground-muted">
            {t("history.title")}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("history.close")}
            onClick={onClose}
            className="text-foreground-secondary hover:bg-surface-hover"
          >
            <CloseIcon className="h-5 w-5" />
          </Button>
        </header>

        <div className="px-4 py-3">
          <HistorySearchBar value={query} onChange={setQuery} />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
          {open ? <HistoryList query={query} /> : null}
        </div>
      </aside>
    </>
  );
}
