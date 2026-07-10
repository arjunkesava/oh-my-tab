import { useEffect, useMemo, useState } from "react";
import type { Thumbnail } from "@/utilities/types";
import { useSettingsStore } from "@/store/useSettingsStore";
import { POPULAR_SITES } from "@/utilities/constants";
import { loadFavicon } from "@/utilities/favicon";
import { getMonogram, normalizeUrl } from "@/utilities/url";
import { t } from "@/utilities/i18n";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { GlobeIcon, SpinnerIcon, TrashIcon } from "@/components/icons";

interface CustomThumbnailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** When provided, the modal edits this thumbnail instead of creating one. */
  editing?: Thumbnail | null;
  /** Optional override: called instead of the store's addThumbnail action. */
  onAdd?: (thumbnail: Thumbnail) => void;
  /** Optional override: called instead of the store's updateThumbnail action. */
  onUpdate?: (id: string, patch: Partial<Thumbnail>) => void;
  /** Optional override: called instead of the store's removeThumbnail action. */
  onRemove?: (id: string) => void;
}

type FaviconState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; icon: string }
  | { status: "error" };

export function CustomThumbnailModal({
  open,
  onOpenChange,
  editing,
  onAdd,
  onUpdate,
  onRemove,
}: CustomThumbnailModalProps) {
  const addThumbnail = useSettingsStore((state) => state.addThumbnail);
  const updateThumbnail = useSettingsStore((state) => state.updateThumbnail);
  const removeThumbnail = useSettingsStore((state) => state.removeThumbnail);

  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [icon, setIcon] = useState<string | undefined>(undefined);
  const [favicon, setFavicon] = useState<FaviconState>({ status: "idle" });
  const [error, setError] = useState<string | null>(null);

  const isEditing = Boolean(editing);

  // Sync form state whenever the modal opens or the editing target changes.
  useEffect(() => {
    if (open) {
      setUrl(editing?.url ?? "");
      setName(editing?.name ?? "");
      setIcon(editing?.icon);
      setFavicon(
        editing?.icon
          ? { status: "success", icon: editing.icon }
          : { status: "idle" }
      );
      setError(null);
    }
  }, [open, editing]);

  const previewMonogram = useMemo(() => getMonogram(name || url || "?"), [name, url]);

  const handleFetchFavicon = async () => {
    const normalized = normalizeUrl(url);
    if (!normalized) {
      setError(t("customThumbnail.invalidUrl"));
      return;
    }
    setError(null);
    setFavicon({ status: "loading" });
    try {
      const found = await loadFavicon(normalized);
      setIcon(found);
      setFavicon({ status: "success", icon: found });
    } catch {
      setIcon(undefined);
      setFavicon({ status: "error" });
    }
  };

  const handleSave = () => {
    const normalized = normalizeUrl(url);
    if (!normalized) {
      setError(t("customThumbnail.invalidUrl"));
      return;
    }

    const resolvedName =
      name.trim() || new URL(normalized).hostname.replace(/^www\./, "");

    if (isEditing && editing) {
      (onUpdate ?? updateThumbnail)(editing.id, { url: normalized, name: resolvedName, icon });
    } else {
      (onAdd ?? addThumbnail)({
        id: `thumb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        url: normalized,
        name: resolvedName,
        icon,
      });
    }
    onOpenChange(false);
  };

  const handleRemove = () => {
    if (editing) {
      (onRemove ?? removeThumbnail)(editing.id);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEditing
              ? t("customThumbnail.editTitle")
              : t("customThumbnail.title")}
          </DialogTitle>
        </DialogHeader>

        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-muted">
            {favicon.status === "loading" ? (
              <SpinnerIcon className="h-6 w-6 text-muted-foreground" />
            ) : icon ? (
              <img src={icon} alt="" className="h-3/5 w-3/5 object-contain" />
            ) : (
              <span className="text-xl font-semibold text-muted-foreground">
                {previewMonogram}
              </span>
            )}
          </div>

          <div className="flex-1 space-y-2">
            <div className="space-y-1">
              <Label htmlFor="thumb-url">{t("customThumbnail.urlLabel")}</Label>
              <div className="flex gap-2">
                <Input
                  id="thumb-url"
                  value={url}
                  onChange={(event) => {
                    setUrl(event.target.value);
                    setError(null);
                  }}
                  placeholder={t("customThumbnail.urlPlaceholder")}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleFetchFavicon}
                  disabled={favicon.status === "loading" || !url.trim()}
                >
                  {favicon.status === "loading" ? (
                    <SpinnerIcon className="h-4 w-4" />
                  ) : (
                    <GlobeIcon className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <Label htmlFor="thumb-name">{t("customThumbnail.nameLabel")}</Label>
          <Input
            id="thumb-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={t("customThumbnail.namePlaceholder")}
          />
        </div>

        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}

        <div className="space-y-2">
          <Label>{t("customThumbnail.pickFromPopular")}</Label>
          <div className="grid max-h-40 grid-cols-8 gap-2 overflow-y-auto pr-1">
            {POPULAR_SITES.map((site) => (
              <button
                key={site.id}
                type="button"
                title={site.name}
                onClick={() => {
                  setUrl(site.url);
                  if (!name.trim()) {
                    setName(site.name);
                  }
                  if (site.icon) {
                    setIcon(site.icon);
                    setFavicon({ status: "success", icon: site.icon });
                    return;
                  }
                  setIcon(undefined);
                  setFavicon({ status: "idle" });
                  void loadFavicon(site.url)
                    .then((found) => {
                      setIcon(found);
                      setFavicon({ status: "success", icon: found });
                    })
                    .catch(() => setFavicon({ status: "error" }));
                }}
                className="flex aspect-square items-center justify-center rounded-lg text-sm font-semibold text-foreground-inverse transition hover:scale-105"
                style={{ backgroundColor: site.color }}
              >
                {site.icon ? (
                  <img
                    src={site.icon}
                    alt=""
                    className="h-3/5 w-3/5 object-contain"
                  />
                ) : (
                  getMonogram(site.name)
                )}
              </button>
            ))}
          </div>
        </div>

        <DialogFooter className="gap-2 sm:justify-between">
          {isEditing ? (
            <Button type="button" variant="destructive" onClick={handleRemove}>
              <TrashIcon className="h-4 w-4" />
              {t("customThumbnail.remove")}
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {t("customThumbnail.cancel")}
            </Button>
            <Button type="button" onClick={handleSave}>
              {t("customThumbnail.save")}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
