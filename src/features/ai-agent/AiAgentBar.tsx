import { type FormEvent, type KeyboardEvent, useState } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { AI_AGENTS } from "@/utilities/constants";
import { buildQueryUrl, openInNewTab } from "@/utilities/url";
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
      openInNewTab(buildQueryUrl(agent.queryUrl, trimmed));
    } else {
      // Clipboard fallback for agents without a reliable prompt param.
      try {
        await navigator.clipboard.writeText(trimmed);
        setHint(t("ai.copiedPrompt"));
      } catch {
        // Clipboard may be blocked; still open the agent so the user can paste.
      }
      openInNewTab(agent.url);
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
      className="flex w-full flex-col gap-2 rounded-xl border border-border/60 bg-background/80 p-3 shadow-lg backdrop-blur"
    >
      <div className="flex items-start gap-2">
        <SparklesIcon className="mt-2 h-5 w-5 shrink-0 text-muted-foreground" />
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
          className="min-h-[48px] resize-none border-0 bg-transparent shadow-none focus-visible:ring-0"
          rows={1}
        />
      </div>

      <div className="flex items-center justify-between gap-2">
        <Select value={agent.id} onValueChange={setAiAgent}>
          <SelectTrigger
            className="w-auto min-w-[10rem]"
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

        <Button type="submit">
          <SparklesIcon className="h-4 w-4" />
          {t("ai.submit")}
        </Button>
      </div>

      {hint ? (
        <p className="text-xs text-muted-foreground" role="status">
          {hint}
        </p>
      ) : null}
    </form>
  );
}
