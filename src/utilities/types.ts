export type Tier = "free" | "pro";

export interface SearchEngine {
  id: string;
  name: string;
  /** URL template where {q} is replaced with the URL-encoded query. */
  queryUrl: string;
  tier: Tier;
}

export type AiPromptMode = "query" | "clipboard";

export interface AiAgent {
  id: string;
  name: string;
  /** Base URL opened for this agent. */
  url: string;
  /**
   * How the prompt is passed to the agent:
   * - "query": appended as a query param via {q} in queryUrl
   * - "clipboard": copied to clipboard, agent opened at its home page
   */
  promptMode: AiPromptMode;
  /** URL template with {q} placeholder, used when promptMode is "query". */
  queryUrl?: string;
  tier: Tier;
}

export type PopularSiteCategory =
  | "Productivity"
  | "Developer"
  | "Design"
  | "Social"
  | "Entertainment"
  | "Shopping"
  | "Food Delivery"
  | "AI"
  | "Search & Reference"
  | "Finance";

export interface PopularSite {
  id: string;
  name: string;
  url: string;
  /** Brand color used for the fallback monogram tile. */
  color: string;
  /** Bundled icon src (served from the public folder). */
  icon?: string;
  /** Grouping category used by the popular-sites picker. */
  category: PopularSiteCategory;
}

export interface Thumbnail {
  id: string;
  name: string;
  url: string;
  /** Image src (favicon URL or data URI). Empty means use monogram fallback. */
  icon?: string;
}

export interface ThumbnailGroup {
  id: string;
  name: string;
  thumbnails: Thumbnail[];
}

export type BackgroundType =
  | "color"
  | "standard"
  | "pattern"
  | "images"
  | "upload"
  | "random"
  | "shuffle-standard"
  | "shuffle-pattern"
  | "shuffle-images"
  | "shuffle-color";

export type BackgroundScale = "fit" | "fill" | "stretch";

export interface BackgroundSettings {
  type: BackgroundType;
  scale: BackgroundScale;
  /** For "color": a CSS color. For "standard"/"pattern"/"images": a background id. */
  value: string;
  /** For "upload": a data URI of the uploaded image. */
  uploadDataUrl?: string;
}

export type ThemeMode = "light" | "dark" | "system";

export interface ThumbnailSettings {
  columns: number;
  size: number;
  gap: number;
  hideAddButton: boolean;
  hideNewGroupButton: boolean;
  /** When true, thumbnails and groups can be reordered via drag-and-drop. */
  allowReposition: boolean;
  /** Ungrouped, top-level shortcuts (shown alongside group folders). */
  list: Thumbnail[];
  groups: ThumbnailGroup[];
  /**
   * Combined display order for the groups overview (list of IDs for both
   * ungrouped thumbnails and group folders). When absent the default order
   * is: all ungrouped thumbnails first, then all groups.
   */
  overviewOrder?: string[];
}

export type FeatureKey = "spotlight" | "search" | "aiAgent" | "thumbnails";

export type FeatureToggles = Record<FeatureKey, boolean>;

export interface VisibilitySettings {
  hideHistory: boolean;
  hideGreeting: boolean;
  hideDateTime: boolean;
  hideGroups: boolean;
}

export interface Quote {
  id: number;
  quote: string;
  author: string;
  category?: string;
  tags?: string[];
}

export type QuoteFrequency = "newtab" | "daily" | "weekly" | "monthly";

export interface QuoteSettings {
  /** When true, the quote card is hidden. Defaults to false (shown). */
  hidden: boolean;
  /** How often the displayed quote rotates. */
  frequency: QuoteFrequency;
}
