import { useEffect, useMemo, useRef, useState } from "react";
import type { Thumbnail } from "@/utilities/types";
import { useSettingsStore } from "@/store/useSettingsStore";
import { POPULAR_SITES, POPULAR_SITE_CATEGORIES } from "@/utilities/constants";
import { loadFavicon } from "@/utilities/favicon";
import { normalizeUrl } from "@/utilities/url";
import { t } from "@/utilities/i18n";
import { cn } from "@/lib/utils";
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
import { GlobeIcon, SpinnerIcon, TrashIcon, UploadIcon } from "@/components/icons";
import { fetchPageTitle } from "@/utilities/fetchTitle";
import { ThumbnailIcon } from "./ThumbnailIcon";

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

/** Returns the popular site whose URL hostname matches the given URL, or null. */
function findMatchingSite(inputUrl: string) {
  const normalized = normalizeUrl(inputUrl);
  if (!normalized) return null;
  try {
    const hostname = new URL(normalized).hostname.replace(/^www\./, "");
    return (
      POPULAR_SITES.find((site) => {
        const siteHostname = new URL(site.url).hostname.replace(/^www\./, "");
        return hostname === siteHostname;
      }) ?? null
    );
  } catch {
    return null;
  }
}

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
  const [siteSearch, setSiteSearch] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEditing = Boolean(editing);

  // Derive which popular site (if any) corresponds to the current URL.
  const selectedSiteId = useMemo(() => findMatchingSite(url)?.id ?? null, [url]);

  // Group the popular sites by category, filtered by the picker's search box.
  // The search only matches against POPULAR_SITES (name/id/url), never favicons.
  const popularSiteGroups = useMemo(() => {
    const query = siteSearch.trim().toLowerCase();
    const matches = query
      ? POPULAR_SITES.filter((site) =>
          `${site.name} ${site.id} ${site.url}`.toLowerCase().includes(query)
        )
      : POPULAR_SITES;

    return POPULAR_SITE_CATEGORIES.map((category) => ({
      category,
      sites: matches.filter((site) => site.category === category),
    })).filter((group) => group.sites.length > 0);
  }, [siteSearch]);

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
      setSiteSearch("");
    }
  }, [open, editing]);

  // When URL changes, auto-match a popular site and pre-select its icon.
  const handleUrlChange = (newUrl: string) => {
    setUrl(newUrl);
    setError(null);
    const matched = findMatchingSite(newUrl);
    if (matched?.icon) {
      setIcon(matched.icon);
      setFavicon({ status: "success", icon: matched.icon });
      setName(matched.name);
    }
  };

  const handleFetchFavicon = async () => {
    const normalized = normalizeUrl(url);
    if (!normalized) {
      setError(t("customThumbnail.invalidUrl"));
      return;
    }
    setError(null);
    setFavicon({ status: "loading" });

    const [faviconResult, titleResult] = await Promise.allSettled([
      loadFavicon(normalized),
      fetchPageTitle(normalized),
    ]);

    if (faviconResult.status === "fulfilled") {
      setIcon(faviconResult.value);
      setFavicon({ status: "success", icon: faviconResult.value });
    } else {
      setIcon(undefined);
      setFavicon({ status: "error" });
    }

    const pageTitle = titleResult.status === "fulfilled" ? titleResult.value : null;
    const matched = findMatchingSite(normalized);
    setName(pageTitle ?? matched?.name ?? new URL(normalized).hostname.replace(/^www\./, ""));
  };

  // Reads the selected file as a data URL and uses it as the thumbnail icon.
  // Storing as a data URI is the only viable approach at browser runtime.
  const handleCustomIconUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setIcon(dataUrl);
      setFavicon({ status: "success", icon: dataUrl });
    };
    reader.readAsDataURL(file);
    // Reset so the same file can be re-selected if needed.
    event.target.value = "";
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
      <DialogContent className="flex h-[800px] w-[900px] max-w-none flex-col overflow-hidden">
        <DialogHeader className="shrink-0">
          <DialogTitle>
            {isEditing
              ? t("customThumbnail.editTitle")
              : t("customThumbnail.title")}
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 min-h-0 overflow-y-auto space-y-4 pr-1">
          {/* Preview + inputs row */}
          <div className="flex items-start gap-4">
            {/* Live preview — pointer-events-none so clicks are disabled */}
            <div className="pointer-events-none shrink-0">
              {favicon.status === "loading" ? (
                <div
                  className="flex items-center justify-center rounded-2xl bg-muted"
                  style={{ width: '120px', height: '120px' }}
                >
                  <SpinnerIcon className="h-6 w-6 text-muted-foreground" />
                </div>
              ) : (
                <ThumbnailIcon
                  name={name || url || "?"}
                  icon={icon}
                  size={120}
                />
              )}
            </div>

            <div className="flex-1 min-w-0 space-y-2">
              <div className="space-y-1">
                <Label htmlFor="thumb-url">{t("customThumbnail.urlLabel")}</Label>
                <div className="flex gap-2">
                  <Input
                    id="thumb-url"
                    value={url}
                    onChange={(event) => handleUrlChange(event.target.value)}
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

              <div className="space-y-1">
                <Label htmlFor="thumb-name">{t("customThumbnail.nameLabel")}</Label>
                <div className="flex gap-2">
                  <Input
                    id="thumb-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={t("customThumbnail.namePlaceholder")}
                  />
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/svg+xml,image/gif,image/jpeg,image/webp,image/*"
                    className="hidden"
                    onChange={handleCustomIconUpload}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <UploadIcon className="h-4 w-4" />
                    Upload icon
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}

          {/* Popular sites picker */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="popular-search">{t("customThumbnail.pickFromPopular")}</Label>
              <Input
                id="popular-search"
                type="search"
                value={siteSearch}
                onChange={(event) => setSiteSearch(event.target.value)}
                placeholder={t("customThumbnail.searchPopular")}
                className="h-8 w-56"
              />
            </div>
            {popularSiteGroups.length === 0 ? (
              <p className="py-6 text-center text-sm text-foreground-secondary">
                {t("customThumbnail.noPopularResults")}
              </p>
            ) : (
              popularSiteGroups.map((group) => (
                <div key={group.category} className="space-y-2">
                  <p className="text-xs font-medium uppercase tracking-wide text-foreground-secondary">
                    {group.category}
                  </p>
                  <div className="grid grid-cols-5 gap-3">
                    {group.sites.map((site) => (
                      <button
                        key={site.id}
                        type="button"
                        title={site.name}
                        onClick={() => {
                          setUrl(site.url);
                          setName(site.name);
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
                        className={cn(
                          "group flex flex-col items-center gap-1 rounded-2xl p-1 transition-all",
                          selectedSiteId === site.id
                            ? "ring-2 ring-foreground-inverse/70 scale-105"
                            : "hover:scale-105"
                        )}
                      >
                        <ThumbnailIcon
                          name={site.name}
                          icon={site.icon}
                          size={120}
                          color={site.color}
                        />
                        <span className="w-full truncate text-center text-xs text-foreground-secondary">
                          {site.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <DialogFooter className="shrink-0 gap-2 sm:justify-between">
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
