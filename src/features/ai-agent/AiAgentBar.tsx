import { type FormEvent, type KeyboardEvent, useState } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { AI_AGENTS } from "@/utilities/constants";
import { buildQueryUrl, openInSameTab } from "@/utilities/url";
import { t } from "@/utilities/i18n";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SparklesIcon } from "@/components/icons";

export function AiAgentBar() {
  const aiAgentId = useSettingsStore((state) => state.aiAgentId);
  const setAiAgent = useSettingsStore((state) => state.setAiAgent);
  const [prompt, setPrompt] = useState("");
  const [hint, setHint] = useState<string | null>(null);

  const agent = AI_AGENTS.find((item) => item.id === aiAgentId) ?? AI_AGENTS[0];

  const submitPrompt = async () => {
    const trimmed = prompt.trim();
    if (!trimmed) {
      return;
    }

    if (agent.promptMode === "query" && agent.queryUrl) {
      openInSameTab(buildQueryUrl(agent.queryUrl, trimmed));
    } else {
      // Clipboard fallback for agents without a reliable prompt param.
      try {
        await navigator.clipboard.writeText(trimmed);
        setHint(t("ai.copiedPrompt"));
      } catch {
        // Clipboard may be blocked; still open the agent so the user can paste.
      }
      openInSameTab(agent.url);
    }
    setPrompt("");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void submitPrompt();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter submits; Shift+Enter inserts a newline.
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void submitPrompt();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-panel flex w-full flex-col gap-2 rounded-2xl p-3 transition-all duration-300 hover:-translate-y-0.5"
    >
      <div className="flex items-start gap-2">
        <SparklesIcon className="mt-2 h-5 w-5 shrink-0 text-foreground-secondary" />
        <Textarea
          value={prompt}
          onChange={(event) => {
            setPrompt(event.target.value);
            if (hint) {
              setHint(null);
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder={t("ai.placeholder")}
          aria-label={t("ai.placeholder")}
          className="min-h-[48px] resize-none border-0 bg-transparent text-base text-foreground shadow-none placeholder:text-foreground-muted focus-visible:ring-0"
          rows={1}
        />
      </div>

      <div className="flex items-center justify-between gap-2">
        <Select value={agent.id} onValueChange={setAiAgent}>
          <SelectTrigger
            className="w-auto min-w-[10rem] rounded-xl border-0 bg-surface-hover text-foreground-secondary transition-colors hover:bg-surface-active focus:ring-0"
            aria-label={t("ai.agentLabel")}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {AI_AGENTS.map((item) => (
              <SelectItem key={item.id} value={item.id}>
                {item.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          type="submit"
          className="rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          <SparklesIcon className="h-4 w-4" />
          {t("ai.submit")}
        </Button>
      </div>

      {hint ? (
        <p className="text-xs text-foreground-secondary" role="status">
          {hint}
        </p>
      ) : null}
    </form>
  );
}
