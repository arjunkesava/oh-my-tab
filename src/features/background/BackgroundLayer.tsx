import { useMemo } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { STANDARD_BACKGROUNDS } from "@/utilities/constants";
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
  if (background.type === "random") {
    const pick =
      STANDARD_BACKGROUNDS[
        Math.floor(Math.random() * STANDARD_BACKGROUNDS.length)
      ];
    return pick?.value ?? STANDARD_BACKGROUNDS[0].value;
  }
  const match = STANDARD_BACKGROUNDS.find((bg) => bg.id === background.value);
  return match?.value ?? STANDARD_BACKGROUNDS[0].value;
}

/**
 * Renders the full-screen background layer based on the current settings.
 * Random and Unsplash types resolve to a fresh value on each mount (new tab).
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
      case "upload":
        return background.uploadDataUrl
          ? { ...common, backgroundImage: `url(${background.uploadDataUrl})` }
          : { background: STANDARD_BACKGROUNDS[0].value };
      case "unsplash": {
        const query = encodeURIComponent(background.unsplashQuery || "nature");
        // Keyless random photo endpoint; cache-busted per mount (new tab).
        const url = `https://source.unsplash.com/random/1920x1080/?${query}&sig=${Date.now()}`;
        return { ...common, backgroundImage: `url(${url})` };
      }
      case "standard":
      case "random":
      default:
        return { background: resolveStandardValue(background) };
    }
  }, [background]);

  return (
    <div
      aria-hidden
      className="fixed inset-0 -z-10 h-full w-full transition-opacity"
      style={style}
    />
  );
}
