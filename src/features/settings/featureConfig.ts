import type { FeatureKey } from "@/utilities/types";

/** Feature toggle definitions shown in the settings Features tab. */
export const FEATURE_KEYS: { key: FeatureKey; labelKey: string }[] = [
  { key: "spotlight", labelKey: "settings.features.spotlight" },
  { key: "search", labelKey: "settings.features.search" },
  { key: "aiAgent", labelKey: "settings.features.aiAgent" },
  { key: "thumbnails", labelKey: "settings.features.thumbnails" },
];
