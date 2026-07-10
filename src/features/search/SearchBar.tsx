import { type FormEvent, useState } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { SEARCH_ENGINES } from "@/utilities/constants";
import { buildQueryUrl, openInSameTab } from "@/utilities/url";
import { t } from "@/utilities/i18n";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SearchIcon } from "@/components/icons";

export function SearchBar() {
  const searchEngineId = useSettingsStore((state) => state.searchEngineId);
  const setSearchEngine = useSettingsStore((state) => state.setSearchEngine);
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const engine =
    SEARCH_ENGINES.find((item) => item.id === searchEngineId) ?? SEARCH_ENGINES[0];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }
    openInSameTab(buildQueryUrl(engine.queryUrl, trimmed));
    setQuery("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`glass-panel flex w-full items-center gap-2 rounded-2xl p-2 transition-all duration-300 hover:-translate-y-0.5 ${
        focused ? "glass-panel-focus -translate-y-0.5" : ""
      }`}
      role="search"
    >
      <div className="flex flex-1 items-center gap-2 pl-3">
        <SearchIcon className="h-5 w-5 shrink-0 text-foreground-secondary" />
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={t("search.placeholder")}
          aria-label={t("search.placeholder")}
          className="border-0 bg-transparent text-base text-foreground shadow-none placeholder:text-foreground-muted focus-visible:ring-0"
          autoFocus
        />
      </div>

      <Button
        type="submit"
        size="icon"
        aria-label={t("search.submit")}
        className="rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95"
      >
        <SearchIcon className="h-5 w-5" />
      </Button>

      <Select value={engine.id} onValueChange={setSearchEngine}>
        <SelectTrigger
          className="w-auto min-w-[7.5rem] rounded-xl border-0 bg-surface-hover text-foreground-secondary shadow-none transition-colors hover:bg-surface-active focus:ring-0"
          aria-label={t("search.engineLabel")}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SEARCH_ENGINES.map((item) => (
            <SelectItem key={item.id} value={item.id}>
              {item.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </form>
  );
}
