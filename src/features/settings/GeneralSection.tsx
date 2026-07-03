import { useSettingsStore } from "@/store/useSettingsStore";
import { AI_AGENTS, SEARCH_ENGINES } from "@/utilities/constants";
import { t } from "@/utilities/i18n";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function GeneralSection() {
  const searchEngineId = useSettingsStore((state) => state.searchEngineId);
  const aiAgentId = useSettingsStore((state) => state.aiAgentId);
  const setSearchEngine = useSettingsStore((state) => state.setSearchEngine);
  const setAiAgent = useSettingsStore((state) => state.setAiAgent);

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
    </div>
  );
}
