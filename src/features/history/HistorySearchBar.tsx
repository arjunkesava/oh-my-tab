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
    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-background px-3 py-1 shadow-sm">
      <SearchIcon className="h-4 w-4 shrink-0 text-white" />
      <Input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={t("history.searchPlaceholder")}
        aria-label={t("history.searchPlaceholder")}
        className="border-0 bg-transparent p-0 text-sm text-white shadow-none placeholder:text-slate-400 focus-visible:ring-0"
      />
    </div>
  );
}
