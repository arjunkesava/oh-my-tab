import { useSettingsStore } from "@/store/useSettingsStore";
import { FEATURE_KEYS } from "@/features/settings/featureConfig";
import { t } from "@/utilities/i18n";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function FeaturesSection() {
  const features = useSettingsStore((state) => state.features);
  const toggleFeature = useSettingsStore((state) => state.toggleFeature);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        {t("settings.features.title")}
      </p>
      {FEATURE_KEYS.map(({ key, labelKey }) => (
        <div
          key={key}
          className="flex items-center justify-between rounded-lg border p-3"
        >
          <Label htmlFor={`feature-${key}`}>{t(labelKey)}</Label>
          <Switch
            id={`feature-${key}`}
            checked={features[key]}
            onCheckedChange={(checked) => toggleFeature(key, checked)}
          />
        </div>
      ))}
    </div>
  );
}
