import { t } from "@/utilities/i18n";
import { Input } from "@/components/ui/input";
import { SearchIcon } from "@/components/icons";

interface HistorySearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

/** Local search field that filters the browser history list. */
export function HistorySearchBar({ value, onChange }: HistorySearchBarProps) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1 shadow-sm">
      <SearchIcon className="h-4 w-4 shrink-0 text-foreground-muted" />
      <Input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={t("history.searchPlaceholder")}
        aria-label={t("history.searchPlaceholder")}
        className="border-0 bg-transparent p-0 text-sm text-foreground shadow-none placeholder:text-foreground-muted focus-visible:ring-0"
      />
    </div>
  );
}
