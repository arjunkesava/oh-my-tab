import { useSettingsStore } from "@/store/useSettingsStore";
import { AI_AGENTS, SEARCH_ENGINES } from "@/utilities/constants";
import type { QuoteFrequency } from "@/utilities/types";
import { t } from "@/utilities/i18n";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const QUOTE_FREQUENCIES: { value: QuoteFrequency; labelKey: string }[] = [
  { value: "newtab", labelKey: "settings.general.quoteFrequency.newtab" },
  { value: "daily", labelKey: "settings.general.quoteFrequency.daily" },
  { value: "weekly", labelKey: "settings.general.quoteFrequency.weekly" },
  { value: "monthly", labelKey: "settings.general.quoteFrequency.monthly" },
];

export function GeneralSection() {
  const searchEngineId = useSettingsStore((state) => state.searchEngineId);
  const aiAgentId = useSettingsStore((state) => state.aiAgentId);
  const setSearchEngine = useSettingsStore((state) => state.setSearchEngine);
  const setAiAgent = useSettingsStore((state) => state.setAiAgent);
  const quotesHidden = useSettingsStore((state) => state.quotes.hidden);
  const quoteFrequency = useSettingsStore((state) => state.quotes.frequency);
  const setQuotesHidden = useSettingsStore((state) => state.setQuotesHidden);
  const setQuotesFrequency = useSettingsStore(
    (state) => state.setQuotesFrequency
  );

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>{t("settings.general.searchEngine")}</Label>
        <Select value={searchEngineId} onValueChange={setSearchEngine}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SEARCH_ENGINES.map((engine) => (
              <SelectItem key={engine.id} value={engine.id}>
                {engine.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>{t("settings.general.aiAgent")}</Label>
        <Select value={aiAgentId} onValueChange={setAiAgent}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {AI_AGENTS.map((agent) => (
              <SelectItem key={agent.id} value={agent.id}>
                {agent.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between rounded-lg border p-3">
        <Label htmlFor="quotes-hidden">
          {t("settings.general.hideQuotes")}
        </Label>
        <Switch
          id="quotes-hidden"
          checked={quotesHidden}
          onCheckedChange={setQuotesHidden}
        />
      </div>

      <div className="space-y-2">
        <Label>{t("settings.general.quoteFrequency")}</Label>
        <Select
          value={quoteFrequency}
          onValueChange={(value) =>
            setQuotesFrequency(value as QuoteFrequency)
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {QUOTE_FREQUENCIES.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {t(option.labelKey)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
