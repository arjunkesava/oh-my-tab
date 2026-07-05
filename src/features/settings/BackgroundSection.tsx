import { type ChangeEvent, type ReactNode, useRef } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import {
  COLOR_BACKGROUNDS,
  IMAGE_BACKGROUNDS,
  PATTERN_BACKGROUNDS,
  STANDARD_BACKGROUNDS,
  UNSPLASH_BACKGROUNDS,
} from "@/utilities/constants";
import type { BackgroundScale } from "@/utilities/types";
import { t } from "@/utilities/i18n";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SCALE_OPTIONS: { value: BackgroundScale; labelKey: string }[] = [
  { value: "fit", labelKey: "settings.background.scale.fit" },
  { value: "fill", labelKey: "settings.background.scale.fill" },
  { value: "stretch", labelKey: "settings.background.scale.stretch" },
];

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

function RadioDot({ selected }: { selected: boolean }) {
  return (
    <span
      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
        selected ? "border-primary" : "border-muted-foreground"
      }`}
    >
      {selected ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
    </span>
  );
}

function RadioOption({
  selected,
  onSelect,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition ${
        selected
          ? "border-primary bg-primary/10 text-foreground"
          : "border-input bg-background text-muted-foreground hover:bg-accent"
      }`}
    >
      <RadioDot selected={selected} />
      {children}
    </button>
  );
}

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

  const isStandard = background.type === "standard";
  const isColor = background.type === "color";
  const isUnsplash = background.type === "unsplash";
  const isPattern = background.type === "pattern";
  const isImages = background.type === "images";
  const isColorPreset =
    isColor && COLOR_BACKGROUNDS.some((c) => c.value === background.value);

  return (
    <div
      role="radiogroup"
      aria-label={t("settings.background.type")}
      className="space-y-6"
    >
      <section className="space-y-2">
        <Label>{t("settings.background.section.standard")}</Label>
        <div className="grid grid-cols-3 gap-2">
          {STANDARD_BACKGROUNDS.map((bg) => {
            const selected = isStandard && background.value === bg.id;
            return (
              <button
                key={bg.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() =>
                  setBackground({ type: "standard", value: bg.id })
                }
                className={`h-16 rounded-lg ring-offset-2 transition ${
                  selected ? "ring-2 ring-primary" : ""
                }`}
                style={{ background: bg.value }}
                title={bg.name}
              />
            );
          })}
        </div>
      </section>

      <section className="space-y-2">
        <Label>{t("settings.background.section.pattern")}</Label>
        <div className="grid grid-cols-3 gap-2">
          {PATTERN_BACKGROUNDS.map((pattern) => {
            const selected = isPattern && background.value === pattern.id;
            return (
              <button
                key={pattern.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() =>
                  setBackground({ type: "pattern", value: pattern.id })
                }
                className={`h-16 rounded-lg ring-offset-2 transition ${
                  selected ? "ring-2 ring-primary" : ""
                }`}
                style={{ background: pattern.value, backgroundSize: pattern.size }}
                title={pattern.name}
              />
            );
          })}
        </div>
      </section>

      <section className="space-y-2">
        <Label>{t("settings.background.section.images")}</Label>
        <div className="grid grid-cols-3 gap-2">
          {IMAGE_BACKGROUNDS.map((image) => {
            const selected = isImages && background.value === image.id;
            return (
              <button
                key={image.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() =>
                  setBackground({ type: "images", value: image.id })
                }
                className={`h-16 rounded-lg bg-cover bg-center ring-offset-2 transition ${
                  selected ? "ring-2 ring-primary" : ""
                }`}
                style={{ backgroundImage: `url(${image.src})` }}
                title={image.name}
              />
            );
          })}
        </div>
      </section>

      <section className="space-y-2">
        <Label>{t("settings.background.section.color")}</Label>
        <div className="flex flex-wrap items-center gap-2">
          {COLOR_BACKGROUNDS.map((color) => {
            const selected = isColor && background.value === color.value;
            return (
              <button
                key={color.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() =>
                  setBackground({ type: "color", value: color.value })
                }
                className={`h-10 w-10 rounded-full ring-offset-2 transition ${
                  selected ? "ring-2 ring-primary" : ""
                }`}
                style={{ background: color.value }}
                title={color.name}
              />
            );
          })}
          <label
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${
              isColor && !isColorPreset
                ? "border-primary bg-primary/10 text-foreground"
                : "border-input bg-background text-muted-foreground hover:bg-accent"
            }`}
          >
            <RadioDot selected={isColor && !isColorPreset} />
            {t("settings.background.customColor")}
            <input
              type="color"
              value={/^#/.test(background.value) ? background.value : "#667eea"}
              onChange={(event) =>
                setBackground({ type: "color", value: event.target.value })
              }
              className="h-6 w-8 cursor-pointer rounded border border-input bg-background"
            />
          </label>
        </div>
      </section>

      <section className="space-y-2">
        <Label>{t("settings.background.section.unsplash")}</Label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {UNSPLASH_BACKGROUNDS.map((preset) => {
            const selected =
              isUnsplash && background.unsplashQuery === preset.query;
            return (
              <RadioOption
                key={preset.id}
                selected={selected}
                onSelect={() =>
                  setBackground({
                    type: "unsplash",
                    unsplashQuery: preset.query,
                  })
                }
              >
                {preset.name}
              </RadioOption>
            );
          })}
        </div>
        <Input
          id="unsplash-query"
          value={background.unsplashQuery}
          onChange={(event) =>
            setBackground({
              type: "unsplash",
              unsplashQuery: event.target.value,
            })
          }
          placeholder="nature, city, space…"
        />
        <p className="text-xs text-muted-foreground">
          {t("settings.background.unsplashHint")}
        </p>
      </section>

      <section className="space-y-2">
        <Label>{t("settings.background.section.random")}</Label>
        <RadioOption
          selected={background.type === "random"}
          onSelect={() => setBackground({ type: "random" })}
        >
          {t("settings.background.randomOption")}
        </RadioOption>
        <p className="text-xs text-muted-foreground">
          {t("settings.background.randomHint")}
        </p>
      </section>

      <section className="space-y-2">
        <Label>{t("settings.background.section.upload")}</Label>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleUpload}
          className="hidden"
        />
        <div className="flex items-center gap-3">
          <RadioOption
            selected={background.type === "upload"}
            onSelect={() => {
              setBackground({ type: "upload" });
              fileInputRef.current?.click();
            }}
          >
            {t("settings.background.chooseFile")}
          </RadioOption>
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
      </section>

      <section className="space-y-2">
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
      </section>
    </div>
  );
}
