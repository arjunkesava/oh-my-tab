import { useState } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { FEATURE_KEYS } from "@/features/settings/featureConfig";
import { AI_AGENTS, SEARCH_ENGINES } from "@/utilities/constants";
import type { QuoteFrequency } from "@/utilities/types";
import {
  exportShortcutsToBrowserBookmarks,
  importBrowserBookmarks,
  isBookmarksSupported,
} from "@/utilities/bookmarks";
import { t } from "@/utilities/i18n";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DownloadIcon, SpinnerIcon, UploadIcon } from "@/components/icons";

const QUOTE_FREQUENCIES: { value: QuoteFrequency; labelKey: string }[] = [
  { value: "newtab", labelKey: "settings.general.quoteFrequency.newtab" },
  { value: "daily", labelKey: "settings.general.quoteFrequency.daily" },
  { value: "weekly", labelKey: "settings.general.quoteFrequency.weekly" },
  { value: "monthly", labelKey: "settings.general.quoteFrequency.monthly" },
];

export function GeneralSection() {
  const [bookmarkDialog, setBookmarkDialog] = useState<"import" | "export" | null>(
    null
  );
  const [bookmarkBusy, setBookmarkBusy] = useState(false);
  const [bookmarkStatus, setBookmarkStatus] = useState<string | null>(null);

  const searchEngineId = useSettingsStore((state) => state.searchEngineId);
  const aiAgentId = useSettingsStore((state) => state.aiAgentId);
  const thumbnails = useSettingsStore((state) => state.thumbnails);
  const features = useSettingsStore((state) => state.features);
  const visibility = useSettingsStore((state) => state.visibility);
  const setSearchEngine = useSettingsStore((state) => state.setSearchEngine);
  const setAiAgent = useSettingsStore((state) => state.setAiAgent);
  const toggleFeature = useSettingsStore((state) => state.toggleFeature);
  const setVisibility = useSettingsStore((state) => state.setVisibility);
  const setThumbnailLayout = useSettingsStore((state) => state.setThumbnailLayout);
  const importThumbnails = useSettingsStore((state) => state.importThumbnails);
  const quotesHidden = useSettingsStore((state) => state.quotes.hidden);
  const quoteFrequency = useSettingsStore((state) => state.quotes.frequency);
  const setQuotesHidden = useSettingsStore((state) => state.setQuotesHidden);
  const setQuotesFrequency = useSettingsStore(
    (state) => state.setQuotesFrequency
  );
  const bookmarksAvailable = isBookmarksSupported();

  const handleImportBookmarks = async (replace: boolean) => {
    setBookmarkBusy(true);
    setBookmarkStatus(null);
    try {
      const result = await importBrowserBookmarks();
      const count =
        result.ungrouped.length +
        result.groups.reduce((total, group) => total + group.thumbnails.length, 0);

      if (count > 0) {
        importThumbnails({ ...result, replace });
      }

      setBookmarkStatus(
        count > 0
          ? t("settings.general.importSuccess", { count: String(count) })
          : t("settings.general.importEmpty")
      );
      setBookmarkDialog(null);
    } catch {
      setBookmarkStatus(t("settings.general.bookmarkError"));
    } finally {
      setBookmarkBusy(false);
    }
  };

  const handleExportBookmarks = async () => {
    setBookmarkBusy(true);
    setBookmarkStatus(null);
    try {
      await exportShortcutsToBrowserBookmarks(thumbnails);
      setBookmarkStatus(t("settings.general.exportSuccess"));
      setBookmarkDialog(null);
    } catch {
      setBookmarkStatus(t("settings.general.bookmarkError"));
    } finally {
      setBookmarkBusy(false);
    }
  };

  const bookmarkButtonDisabled = bookmarkBusy || !bookmarksAvailable;

  return (
    <div className="space-y-7">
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

      <section className="space-y-3">
        <div>
          <h3 className="text-sm font-medium">
            {t("settings.general.bookmarks")}
          </h3>
          <p className="text-sm text-muted-foreground">
            {t("settings.general.bookmarksHint")}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Button
            type="button"
            variant="outline"
            disabled={bookmarkButtonDisabled}
            title={
              bookmarksAvailable
                ? t("settings.general.importBookmarks")
                : t("settings.general.bookmarksUnavailable")
            }
            onClick={() => setBookmarkDialog("import")}
          >
            {bookmarkBusy && bookmarkDialog === "import" ? (
              <SpinnerIcon className="h-4 w-4" />
            ) : (
              <UploadIcon className="h-4 w-4" />
            )}
            {t("settings.general.importBookmarks")}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={bookmarkButtonDisabled}
            title={
              bookmarksAvailable
                ? t("settings.general.exportTooltip")
                : t("settings.general.bookmarksUnavailable")
            }
            onClick={() => setBookmarkDialog("export")}
          >
            {bookmarkBusy && bookmarkDialog === "export" ? (
              <SpinnerIcon className="h-4 w-4" />
            ) : (
              <DownloadIcon className="h-4 w-4" />
            )}
            {t("settings.general.exportBookmarks")}
          </Button>
        </div>
        {bookmarkStatus ? (
          <p className="text-sm text-muted-foreground" role="status">
            {bookmarkStatus}
          </p>
        ) : null}
      </section>

      <section className="space-y-3">
        <h3 className="text-sm font-medium">
          {t("settings.general.visibility")}
        </h3>
        <div className="flex items-center justify-between rounded-lg border p-3">
          <Label htmlFor="visibility-hide-history">
            {t("settings.general.hideHistory")}
          </Label>
          <Switch
            id="visibility-hide-history"
            checked={visibility.hideHistory}
            onCheckedChange={(checked) => setVisibility({ hideHistory: checked })}
          />
        </div>
        <div className="flex items-center justify-between rounded-lg border p-3">
          <Label htmlFor="visibility-hide-greeting">
            {t("settings.general.hideGreeting")}
          </Label>
          <Switch
            id="visibility-hide-greeting"
            checked={visibility.hideGreeting}
            onCheckedChange={(checked) => setVisibility({ hideGreeting: checked })}
          />
        </div>
        <div className="flex items-center justify-between rounded-lg border p-3">
          <Label htmlFor="visibility-hide-date-time">
            {t("settings.general.hideDateTime")}
          </Label>
          <Switch
            id="visibility-hide-date-time"
            checked={visibility.hideDateTime}
            onCheckedChange={(checked) => setVisibility({ hideDateTime: checked })}
          />
        </div>
      </section>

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

      <section className="space-y-4">
        <div>
          <h3 className="text-sm font-medium">
            {t("settings.features.title")}
          </h3>
          <p className="text-sm text-muted-foreground">
            {t("settings.general.featuresHint")}
          </p>
        </div>
        {FEATURE_KEYS.map(({ key, labelKey }) => {
          const row = (
            <div className="flex items-center justify-between">
              <Label htmlFor={`feature-${key}`}>{t(labelKey)}</Label>
              <Switch
                id={`feature-${key}`}
                checked={features[key]}
                onCheckedChange={(checked) => toggleFeature(key, checked)}
              />
            </div>
          );

          if (key !== "aiAgent") {
            return (
              <div key={key} className="rounded-lg border p-3">
                {row}
              </div>
            );
          }

          return (
            <div key={key} className="rounded-lg border p-3">
              {row}
              {features.aiAgent ? (
                <div className="mt-4 space-y-2 border-t pt-4">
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
              ) : null}
            </div>
          );
        })}
        <div className="flex items-center justify-between rounded-lg border p-3">
          <Label htmlFor="visibility-hide-groups">
            {t("settings.general.hideGroups")}
          </Label>
          <Switch
            id="visibility-hide-groups"
            checked={visibility.hideGroups}
            onCheckedChange={(checked) => setVisibility({ hideGroups: checked })}
          />
        </div>
        <div className="flex items-center justify-between rounded-lg border p-3">
          <Label htmlFor="allow-reposition">
            {t("settings.general.allowReposition")}
          </Label>
          <Switch
            id="allow-reposition"
            checked={thumbnails.allowReposition}
            onCheckedChange={(checked) =>
              setThumbnailLayout({ allowReposition: checked })
            }
          />
        </div>
      </section>

      <Dialog
        open={bookmarkDialog === "import"}
        onOpenChange={(open) => {
          if (!bookmarkBusy && !open) setBookmarkDialog(null);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t("settings.general.importWarningTitle")}</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            {t("settings.general.importWarningDesc")}
          </p>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={bookmarkBusy}
              onClick={() => setBookmarkDialog(null)}
            >
              {t("settings.general.cancel")}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={bookmarkBusy}
              onClick={() => handleImportBookmarks(true)}
            >
              {t("settings.general.replaceBookmarks")}
            </Button>
            <Button
              type="button"
              disabled={bookmarkBusy}
              onClick={() => handleImportBookmarks(false)}
            >
              {bookmarkBusy ? <SpinnerIcon className="h-4 w-4" /> : null}
              {t("settings.general.addBookmarks")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={bookmarkDialog === "export"}
        onOpenChange={(open) => {
          if (!bookmarkBusy && !open) setBookmarkDialog(null);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t("settings.general.exportWarningTitle")}</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            {t("settings.general.exportWarningDesc")}
          </p>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={bookmarkBusy}
              onClick={() => setBookmarkDialog(null)}
            >
              {t("settings.general.cancel")}
            </Button>
            <Button
              type="button"
              disabled={bookmarkBusy}
              onClick={handleExportBookmarks}
            >
              {bookmarkBusy ? <SpinnerIcon className="h-4 w-4" /> : null}
              {t("settings.general.confirmExport")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
