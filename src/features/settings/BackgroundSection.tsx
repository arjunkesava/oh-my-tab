import { type ChangeEvent, useRef } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { STANDARD_BACKGROUNDS } from "@/utilities/constants";
import type { BackgroundScale, BackgroundType } from "@/utilities/types";
import { t } from "@/utilities/i18n";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const BACKGROUND_TYPES: { value: BackgroundType; labelKey: string }[] = [
  { value: "standard", labelKey: "settings.background.type.standard" },
  { value: "random", labelKey: "settings.background.type.random" },
  { value: "color", labelKey: "settings.background.type.color" },
  { value: "upload", labelKey: "settings.background.type.upload" },
  { value: "unsplash", labelKey: "settings.background.type.unsplash" },
];

const SCALE_OPTIONS: { value: BackgroundScale; labelKey: string }[] = [
  { value: "fit", labelKey: "settings.background.scale.fit" },
  { value: "fill", labelKey: "settings.background.scale.fill" },
  { value: "stretch", labelKey: "settings.background.scale.stretch" },
];

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

export function BackgroundSection() {
  const background = useSettingsStore((state) => state.background);
  const setBackground = useSettingsStore((state) => state.setBackground);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || file.size > MAX_UPLOAD_BYTES) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setBackground({ uploadDataUrl: String(reader.result), type: "upload" });
    };
    reader.readAsDataURL(file);
  };

  const showScale = background.type !== "color";

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>{t("settings.background.type")}</Label>
        <Select
          value={background.type}
          onValueChange={(value) =>
            setBackground({ type: value as BackgroundType })
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {BACKGROUND_TYPES.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {t(option.labelKey)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {background.type === "standard" ? (
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-2">
            {STANDARD_BACKGROUNDS.map((bg) => (
              <button
                key={bg.id}
                type="button"
                onClick={() => setBackground({ value: bg.id })}
                className={`h-16 rounded-lg ring-offset-2 transition ${
                  background.value === bg.id ? "ring-2 ring-primary" : ""
                }`}
                style={{ background: bg.value }}
                title={bg.name}
              />
            ))}
          </div>
        </div>
      ) : null}

      {background.type === "random" ? (
        <p className="text-sm text-muted-foreground">
          {t("settings.background.randomHint")}
        </p>
      ) : null}

      {background.type === "color" ? (
        <div className="space-y-2">
          <Label htmlFor="bg-color">{t("settings.background.color")}</Label>
          <input
            id="bg-color"
            type="color"
            value={/^#/.test(background.value) ? background.value : "#667eea"}
            onChange={(event) => setBackground({ value: event.target.value })}
            className="h-10 w-16 cursor-pointer rounded border border-input bg-background"
          />
        </div>
      ) : null}

      {background.type === "upload" ? (
        <div className="space-y-2">
          <Label>{t("settings.background.upload")}</Label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
          />
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
            >
              {t("settings.background.upload")}
            </Button>
            {background.uploadDataUrl ? (
              <img
                src={background.uploadDataUrl}
                alt=""
                className="h-12 w-20 rounded object-cover"
              />
            ) : null}
          </div>
          <p className="text-xs text-muted-foreground">
            {t("settings.background.uploadHint")}
          </p>
        </div>
      ) : null}

      {background.type === "unsplash" ? (
        <div className="space-y-2">
          <Label htmlFor="unsplash-query">
            {t("settings.background.unsplashQuery")}
          </Label>
          <Input
            id="unsplash-query"
            value={background.unsplashQuery}
            onChange={(event) =>
              setBackground({ unsplashQuery: event.target.value })
            }
            placeholder="nature, city, space…"
          />
          <p className="text-xs text-muted-foreground">
            {t("settings.background.unsplashHint")}
          </p>
        </div>
      ) : null}

      {showScale ? (
        <div className="space-y-2">
          <Label>{t("settings.background.scale")}</Label>
          <Select
            value={background.scale}
            onValueChange={(value) =>
              setBackground({ scale: value as BackgroundScale })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SCALE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {t(option.labelKey)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ) : null}
    </div>
  );
}
