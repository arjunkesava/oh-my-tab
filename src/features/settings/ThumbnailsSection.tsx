import { useSettingsStore } from "@/store/useSettingsStore";
import { THUMBNAIL_LIMITS } from "@/utilities/constants";
import { t } from "@/utilities/i18n";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

export function ThumbnailsSection() {
  const thumbnails = useSettingsStore((state) => state.thumbnails);
  const setThumbnailLayout = useSettingsStore((state) => state.setThumbnailLayout);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>{t("settings.thumbnails.columns")}</Label>
          <span className="text-sm text-muted-foreground">
            {thumbnails.columns}
          </span>
        </div>
        <Slider
          value={[thumbnails.columns]}
          min={THUMBNAIL_LIMITS.columns.min}
          max={THUMBNAIL_LIMITS.columns.max}
          step={THUMBNAIL_LIMITS.columns.step}
          onValueChange={([value]) => setThumbnailLayout({ columns: value })}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>{t("settings.thumbnails.size")}</Label>
          <span className="text-sm text-muted-foreground">
            {thumbnails.size}px
          </span>
        </div>
        <Slider
          value={[thumbnails.size]}
          min={THUMBNAIL_LIMITS.size.min}
          max={THUMBNAIL_LIMITS.size.max}
          step={THUMBNAIL_LIMITS.size.step}
          onValueChange={([value]) => setThumbnailLayout({ size: value })}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>{t("settings.thumbnails.gap")}</Label>
          <span className="text-sm text-muted-foreground">{thumbnails.gap}px</span>
        </div>
        <Slider
          value={[thumbnails.gap]}
          min={THUMBNAIL_LIMITS.gap.min}
          max={THUMBNAIL_LIMITS.gap.max}
          step={THUMBNAIL_LIMITS.gap.step}
          onValueChange={([value]) => setThumbnailLayout({ gap: value })}
        />
      </div>

      <div className="flex items-center justify-between rounded-lg border p-3">
        <Label htmlFor="thumbnails-hide-add-button">{t("settings.thumbnails.hideAddButton")}</Label>
        <Switch
          id="thumbnails-hide-add-button"
          checked={!thumbnails.hideAddButton}
          onCheckedChange={(checked) => setThumbnailLayout({ hideAddButton: !checked })}
        />
      </div>

      <div className="flex items-center justify-between rounded-lg border p-3">
        <Label htmlFor="thumbnails-hide-new-group-button">{t("settings.thumbnails.hideNewGroupButton")}</Label>
        <Switch
          id="thumbnails-hide-new-group-button"
          checked={!thumbnails.hideNewGroupButton}
          onCheckedChange={(checked) => setThumbnailLayout({ hideNewGroupButton: !checked })}
        />
      </div>
    </div>
  );
}
