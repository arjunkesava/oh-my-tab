import { type ChangeEvent, type ReactNode, useRef } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import {
  COLOR_BACKGROUNDS,
  IMAGE_BACKGROUNDS,
  PATTERN_BACKGROUNDS,
  STANDARD_BACKGROUNDS,
} from "@/utilities/constants";
import type { BackgroundScale } from "@/utilities/types";
import { t } from "@/utilities/i18n";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { ShuffleIcon } from "@/components/icons";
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
  const isPattern = background.type === "pattern";
  const isImages = background.type === "images";
  const isColorPreset =
    isColor && COLOR_BACKGROUNDS.some((c) => c.value === background.value);

  const isShuffleStandard = background.type === "shuffle-standard";
  const isShufflePattern = background.type === "shuffle-pattern";
  const isShuffleImages = background.type === "shuffle-images";
  const isShuffleColor = background.type === "shuffle-color";

  return (
    <div
      role="radiogroup"
      aria-label={t("settings.background.type")}
      className="space-y-6"
    >
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>{t("settings.background.section.standard")}</Label>
          <button
            type="button"
            onClick={() =>
              setBackground(
                isShuffleStandard
                  ? { type: "standard", value: STANDARD_BACKGROUNDS[0].id }
                  : { type: "shuffle-standard" }
              )
            }
            className={cn(
              "flex items-center gap-1 rounded px-2 py-0.5 text-xs transition",
              isShuffleStandard
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-background"
            )}
          >
            <ShuffleIcon className="h-3 w-3" />
            {t("settings.background.shuffleAll")}
          </button>
        </div>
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
                className={`h-24 rounded-lg ring-offset-2 transition ${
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
        <div className="flex items-center justify-between">
          <Label>{t("settings.background.section.pattern")}</Label>
          <button
            type="button"
            onClick={() =>
              setBackground(
                isShufflePattern
                  ? { type: "pattern", value: PATTERN_BACKGROUNDS[0].id }
                  : { type: "shuffle-pattern" }
              )
            }
            className={cn(
              "flex items-center gap-1 rounded px-2 py-0.5 text-xs transition",
              isShufflePattern
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-background"
            )}
          >
            <ShuffleIcon className="h-3 w-3" />
            {t("settings.background.shuffleAll")}
          </button>
        </div>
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
                className={`h-24 rounded-lg ring-offset-2 transition ${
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
        <div className="flex items-center justify-between">
          <Label>{t("settings.background.section.images")}</Label>
          <button
            type="button"
            onClick={() =>
              setBackground(
                isShuffleImages
                  ? { type: "images", value: IMAGE_BACKGROUNDS[0].id }
                  : { type: "shuffle-images" }
              )
            }
            className={cn(
              "flex items-center gap-1 rounded px-2 py-0.5 text-xs transition",
              isShuffleImages
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-background"
            )}
          >
            <ShuffleIcon className="h-3 w-3" />
            {t("settings.background.shuffleAll")}
          </button>
        </div>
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
                className={`h-24 rounded-lg bg-cover bg-center ring-offset-2 transition ${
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
        <div className="flex items-center justify-between">
          <Label>{t("settings.background.section.color")}</Label>
          <button
            type="button"
            onClick={() =>
              setBackground(
                isShuffleColor
                  ? { type: "color", value: COLOR_BACKGROUNDS[0].value }
                  : { type: "shuffle-color" }
              )
            }
            className={cn(
              "flex items-center gap-1 rounded px-2 py-0.5 text-xs transition",
              isShuffleColor
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-background"
            )}
          >
            <ShuffleIcon className="h-3 w-3" />
            {t("settings.background.shuffleAll")}
          </button>
        </div>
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
                className={`h-12 w-12 rounded-full ring-offset-2 transition ${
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
