import { useMemo } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import {
  COLOR_BACKGROUNDS,
  IMAGE_BACKGROUNDS,
  PATTERN_BACKGROUNDS,
  STANDARD_BACKGROUNDS,
} from "@/utilities/constants";
import type { BackgroundScale, BackgroundSettings } from "@/utilities/types";

function scaleToBackgroundSize(scale: BackgroundScale): string {
  switch (scale) {
    case "fit":
      return "contain";
    case "stretch":
      return "100% 100%";
    case "fill":
    default:
      return "cover";
  }
}

/** Picks a standard background, honoring the "random per new tab" behavior. */
function resolveStandardValue(background: BackgroundSettings): string {
  if (background.type === "random" || background.type === "shuffle-standard") {
    const pick =
      STANDARD_BACKGROUNDS[
        Math.floor(Math.random() * STANDARD_BACKGROUNDS.length)
      ];
    return pick?.value ?? STANDARD_BACKGROUNDS[0].value;
  }
  const match = STANDARD_BACKGROUNDS.find((bg) => bg.id === background.value);
  return match?.value ?? STANDARD_BACKGROUNDS[0].value;
}

/** Resolves the CSS for the selected pattern background. */
function resolvePatternStyle(background: BackgroundSettings): React.CSSProperties {
  const match =
    PATTERN_BACKGROUNDS.find((p) => p.id === background.value) ??
    PATTERN_BACKGROUNDS[0];
  return { background: match.value, backgroundSize: match.size };
}

/** Resolves the src for the selected bundled image background. */
function resolveImageSrc(background: BackgroundSettings): string {
  const match =
    IMAGE_BACKGROUNDS.find((img) => img.id === background.value) ??
    IMAGE_BACKGROUNDS[0];
  return match.src;
}

/**
 * Renders the full-screen background layer based on the current settings.
 * Random type resolve to a fresh value on each mount (new tab).
 */
export function BackgroundLayer() {
  const background = useSettingsStore((state) => state.background);

  const style = useMemo<React.CSSProperties>(() => {
    const backgroundSize = scaleToBackgroundSize(background.scale);
    const common: React.CSSProperties = {
      backgroundSize,
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };

    switch (background.type) {
      case "color":
        return { background: background.value };
      case "pattern":
        return resolvePatternStyle(background);
      case "images":
        return {
          ...common,
          backgroundImage: `url(${resolveImageSrc(background)})`,
        };
      case "upload":
        return background.uploadDataUrl
          ? { ...common, backgroundImage: `url(${background.uploadDataUrl})` }
          : { background: STANDARD_BACKGROUNDS[0].value };
      case "shuffle-pattern": {
        const pick =
          PATTERN_BACKGROUNDS[
            Math.floor(Math.random() * PATTERN_BACKGROUNDS.length)
          ] ?? PATTERN_BACKGROUNDS[0];
        return { background: pick.value, backgroundSize: pick.size };
      }
      case "shuffle-images": {
        const pick =
          IMAGE_BACKGROUNDS[
            Math.floor(Math.random() * IMAGE_BACKGROUNDS.length)
          ] ?? IMAGE_BACKGROUNDS[0];
        return { ...common, backgroundImage: `url(${pick.src})` };
      }
      case "shuffle-color": {
        const pick =
          COLOR_BACKGROUNDS[
            Math.floor(Math.random() * COLOR_BACKGROUNDS.length)
          ] ?? COLOR_BACKGROUNDS[0];
        return { background: pick.value };
      }
      case "shuffle-standard":
      case "standard":
      case "random":
      default:
        return { background: resolveStandardValue(background) };
    }
  }, [background]);

  return (
    <>
      <div
        aria-hidden
        className="fixed inset-0 -z-20 h-full w-full transition-opacity duration-700"
        style={style}
      />

      {/* Ambient floating light blobs add depth and gentle motion. */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-[36rem] w-[36rem] rounded-full bg-foreground-inverse/20 opacity-40 blur-3xl animate-float" />
        <div className="absolute -bottom-40 -right-24 h-[32rem] w-[32rem] rounded-full bg-accent/25 opacity-40 blur-3xl animate-float-slow" />
        <div className="absolute left-1/3 top-1/4 h-72 w-72 rounded-full bg-info/25 opacity-30 blur-3xl animate-float-slow" />
      </div>

      {/* Subtle vignette scrim improves foreground legibility. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-overlay/10 via-transparent to-overlay/40"
      />
    </>
  );
}
