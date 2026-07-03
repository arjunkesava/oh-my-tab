import { type FormEvent, useState } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { SEARCH_ENGINES } from "@/utilities/constants";
import { buildQueryUrl, openInNewTab } from "@/utilities/url";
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

  const engine =
    SEARCH_ENGINES.find((item) => item.id === searchEngineId) ?? SEARCH_ENGINES[0];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }
    openInNewTab(buildQueryUrl(engine.queryUrl, trimmed));
    setQuery("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full items-center gap-2 rounded-xl border border-border/60 bg-background/80 p-2 shadow-lg backdrop-blur"
      role="search"
    >
      <div className="flex flex-1 items-center gap-2 pl-2">
        <SearchIcon className="h-5 w-5 shrink-0 text-muted-foreground" />
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("search.placeholder")}
          aria-label={t("search.placeholder")}
          className="border-0 bg-transparent shadow-none focus-visible:ring-0"
          autoFocus
        />
      </div>

      <Select value={engine.id} onValueChange={setSearchEngine}>
        <SelectTrigger
          className="w-auto min-w-[7.5rem] border-0 bg-transparent shadow-none focus:ring-0"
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

      <Button type="submit" size="icon" aria-label={t("search.submit")}>
        <SearchIcon className="h-5 w-5" />
      </Button>
    </form>
  );
}
