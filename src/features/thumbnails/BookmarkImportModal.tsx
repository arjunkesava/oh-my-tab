import { useEffect, useState } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import {
  importBrowserBookmarks,
  isBookmarksSupported,
} from "@/utilities/bookmarks";
import { t } from "@/utilities/i18n";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FolderIcon, SpinnerIcon } from "@/components/icons";

/**
 * First-run prompt that offers to import the browser's bookmarks. Bookmark
 * folders become groups and loose bookmarks become ungrouped shortcuts. Only
 * appears once (guarded by the persisted `onboarded` flag) and only inside the
 * extension where the bookmarks API exists.
 */
export function BookmarkImportModal() {
  const onboarded = useSettingsStore((s) => s.onboarded);
  const setOnboarded = useSettingsStore((s) => s.setOnboarded);
  const importThumbnails = useSettingsStore((s) => s.importThumbnails);

  const [open, setOpen] = useState(false);
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    if (onboarded) return;
    if (isBookmarksSupported()) {
      setOpen(true);
    } else {
      // Nothing to import (e.g. dev preview) — complete onboarding silently.
      setOnboarded(true);
    }
  }, [onboarded, setOnboarded]);

  const handleImport = async () => {
    setImporting(true);
    try {
      const result = await importBrowserBookmarks();
      // First-run import replaces the default seeded shortcuts entirely so only
      // the user's own bookmarks are shown. If the browser has no bookmarks,
      // keep the defaults instead of leaving an empty page.
      const hasContent =
        result.ungrouped.length > 0 || result.groups.length > 0;
      if (hasContent) {
        importThumbnails({ ...result, replace: true });
      }
    } finally {
      setOnboarded(true);
      setImporting(false);
      setOpen(false);
    }
  };

  const handleSkip = () => {
    setOnboarded(true);
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        // Ignore dismissals while an import is running.
        if (importing) return;
        if (!next) handleSkip();
      }}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <FolderIcon className="h-6 w-6" />
          </div>
          <DialogTitle className="text-center">{t("import.title")}</DialogTitle>
        </DialogHeader>

        <p className="text-center text-sm text-muted-foreground">
          {t("import.description")}
        </p>

        <DialogFooter className="sm:justify-center">
          <Button variant="outline" onClick={handleSkip} disabled={importing}>
            {t("import.skip")}
          </Button>
          <Button onClick={handleImport} disabled={importing}>
            {importing ? (
              <>
                <SpinnerIcon className="h-4 w-4" />
                {t("import.importing")}
              </>
            ) : (
              t("import.confirm")
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
