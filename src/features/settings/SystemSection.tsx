import { type ChangeEvent, useRef, useState } from "react";
import { STORAGE_KEY, useSettingsStore } from "@/store/useSettingsStore";
import type { ThemeMode } from "@/utilities/types";
import { t } from "@/utilities/i18n";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DownloadIcon, TrashIcon, UploadIcon } from "@/components/icons";

const THEME_OPTIONS: { value: ThemeMode; labelKey: string }[] = [
  { value: "light", labelKey: "settings.system.theme.light" },
  { value: "dark", labelKey: "settings.system.theme.dark" },
  { value: "system", labelKey: "settings.system.theme.system" },
];

type Feedback = { tone: "success" | "danger"; message: string } | null;

/**
 * Validates that an imported payload looks like an Oh My Tab settings export.
 * Accepts either the raw persisted wrapper (`{ state, version }`) or a bare
 * settings state object.
 */
function isValidSettingsPayload(data: unknown): boolean {
  if (!data || typeof data !== "object") {
    return false;
  }
  const record = data as Record<string, unknown>;
  const state = ("state" in record ? record.state : record) as unknown;
  if (!state || typeof state !== "object") {
    return false;
  }
  const s = state as Record<string, unknown>;
  return (
    "theme" in s && "thumbnails" in s && "background" in s && "features" in s
  );
}

export function SystemSection() {
  const theme = useSettingsStore((state) => state.theme);
  const setTheme = useSettingsStore((state) => state.setTheme);
  const resetSettings = useSettingsStore((state) => state.resetSettings);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [resetOpen, setResetOpen] = useState(false);

  const handleExport = () => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      setFeedback({ tone: "danger", message: t("settings.system.exportError") });
      return;
    }

    const blob = new Blob([raw], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `oh-my-tab-settings-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    setFeedback(null);
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset the value so selecting the same file again still fires onChange.
    event.target.value = "";
    if (!file) {
      return;
    }

    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      if (!isValidSettingsPayload(parsed)) {
        setFeedback({
          tone: "danger",
          message: t("settings.system.importError"),
        });
        return;
      }

      // Persist under the same key the store reads, then reload to rehydrate.
      const payload =
        typeof parsed === "object" && parsed !== null && "state" in parsed
          ? parsed
          : { state: parsed, version: 3 };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      setFeedback({
        tone: "success",
        message: t("settings.system.importSuccess"),
      });
      window.location.reload();
    } catch {
      setFeedback({
        tone: "danger",
        message: t("settings.system.importError"),
      });
    }
  };

  const handleReset = () => {
    resetSettings();
    setResetOpen(false);
    setFeedback(null);
  };

  return (
    <div className="space-y-8">
      {/* ── Theme ────────────────────────────────────────────── */}
      <div className="space-y-2">
        <Label>{t("settings.system.theme")}</Label>
        <div
          role="radiogroup"
          aria-label={t("settings.system.theme")}
          className="inline-flex w-full gap-1 rounded-lg border border-border bg-surface-hover p-1"
        >
          {THEME_OPTIONS.map((option) => {
            const active = theme === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setTheme(option.value)}
                className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  active
                    ? "bg-surface text-foreground shadow-sm"
                    : "text-foreground-secondary hover:text-foreground"
                }`}
              >
                {t(option.labelKey)}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-muted-foreground">
          {t("settings.system.theme.hint")}
        </p>
      </div>

      {/* ── Backup & restore ─────────────────────────────────── */}
      <div className="space-y-3">
        <div className="space-y-1">
          <Label>{t("settings.system.data")}</Label>
          <p className="text-xs text-muted-foreground">
            {t("settings.system.dataHint")}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={handleImportClick}>
            <UploadIcon className="h-4 w-4" />
            {t("settings.system.import")}
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <DownloadIcon className="h-4 w-4" />
            {t("settings.system.export")}
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
        {feedback ? (
          <p
            role="status"
            aria-live="polite"
            className={`text-xs ${
              feedback.tone === "danger" ? "text-danger" : "text-success"
            }`}
          >
            {feedback.message}
          </p>
        ) : null}
      </div>

      {/* ── Reset ────────────────────────────────────────────── */}
      <div className="space-y-3 rounded-lg border border-danger/30 bg-danger-background p-4">
        <div className="space-y-1">
          <Label>{t("settings.system.resetSection")}</Label>
          <p className="text-xs text-muted-foreground">
            {t("settings.system.resetSectionHint")}
          </p>
        </div>
        <Button variant="destructive" onClick={() => setResetOpen(true)}>
          <TrashIcon className="h-4 w-4" />
          {t("settings.system.reset")}
        </Button>
      </div>

      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t("settings.system.resetTitle")}</DialogTitle>
            <DialogDescription>
              {t("settings.system.resetDesc")}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setResetOpen(false)}>
              {t("settings.system.resetCancel")}
            </Button>
            <Button variant="destructive" onClick={handleReset}>
              {t("settings.system.resetConfirm")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
