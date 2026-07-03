import type {
  AiAgent,
  BackgroundSettings,
  FeatureToggles,
  PopularSite,
  SearchEngine,
  Thumbnail,
  ThumbnailSettings,
} from "@/utilities/types";

export const SEARCH_ENGINES: SearchEngine[] = [
  {
    id: "google",
    name: "Google",
    queryUrl: "https://www.google.com/search?q={q}",
    tier: "free",
  },
  {
    id: "bing",
    name: "Bing",
    queryUrl: "https://www.bing.com/search?q={q}",
    tier: "free",
  },
  {
    id: "duckduckgo",
    name: "DuckDuckGo",
    queryUrl: "https://duckduckgo.com/?q={q}",
    tier: "free",
  },
  {
    id: "yahoo",
    name: "Yahoo",
    queryUrl: "https://search.yahoo.com/search?p={q}",
    tier: "free",
  },
  {
    id: "brave",
    name: "Brave Search",
    queryUrl: "https://search.brave.com/search?q={q}",
    tier: "free",
  },
];

export const DEFAULT_SEARCH_ENGINE_ID = "google";

export const AI_AGENTS: AiAgent[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    url: "https://chatgpt.com/",
    promptMode: "query",
    queryUrl: "https://chatgpt.com/?q={q}",
    tier: "free",
  },
  {
    id: "claude",
    name: "Claude",
    url: "https://claude.ai/new",
    promptMode: "query",
    queryUrl: "https://claude.ai/new?q={q}",
    tier: "free",
  },
  {
    id: "perplexity",
    name: "Perplexity",
    url: "https://www.perplexity.ai/",
    promptMode: "query",
    queryUrl: "https://www.perplexity.ai/search?q={q}",
    tier: "free",
  },
  {
    id: "gemini",
    name: "Gemini",
    url: "https://gemini.google.com/app",
    promptMode: "clipboard",
    tier: "free",
  },
  {
    id: "copilot",
    name: "Microsoft Copilot",
    url: "https://copilot.microsoft.com/",
    promptMode: "query",
    queryUrl: "https://copilot.microsoft.com/?q={q}",
    tier: "free",
  },
  {
    id: "grok",
    name: "Grok",
    url: "https://grok.com/",
    promptMode: "query",
    queryUrl: "https://grok.com/?q={q}",
    tier: "free",
  },
];

export const DEFAULT_AI_AGENT_ID = "chatgpt";

export const POPULAR_SITES: PopularSite[] = [
  { id: "gmail", name: "Gmail", url: "https://mail.google.com", color: "#EA4335" },
  { id: "youtube", name: "YouTube", url: "https://www.youtube.com", color: "#FF0000" },
  { id: "instagram", name: "Instagram", url: "https://www.instagram.com", color: "#E4405F" },
  { id: "whatsapp", name: "WhatsApp Web", url: "https://web.whatsapp.com", color: "#25D366" },
  { id: "slack", name: "Slack", url: "https://slack.com", color: "#4A154B" },
  { id: "netflix", name: "Netflix", url: "https://www.netflix.com", color: "#E50914" },
  { id: "hotstar", name: "Hotstar", url: "https://www.hotstar.com", color: "#1F80E0" },
  { id: "hulu", name: "Hulu", url: "https://www.hulu.com", color: "#1CE783" },
  { id: "outlook", name: "Outlook", url: "https://outlook.live.com", color: "#0078D4" },
  { id: "github", name: "GitHub", url: "https://github.com", color: "#181717" },
  { id: "x", name: "X", url: "https://x.com", color: "#000000" },
  { id: "reddit", name: "Reddit", url: "https://www.reddit.com", color: "#FF4500" },
  { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com", color: "#0A66C2" },
  { id: "amazon", name: "Amazon", url: "https://www.amazon.com", color: "#FF9900" },
  { id: "spotify", name: "Spotify", url: "https://open.spotify.com", color: "#1DB954" },
  { id: "maps", name: "Maps", url: "https://maps.google.com", color: "#34A853" },
];

export const STANDARD_BACKGROUNDS: { id: string; name: string; value: string }[] = [
  { id: "aurora", name: "Aurora", value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
  { id: "sunset", name: "Sunset", value: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)" },
  { id: "ocean", name: "Ocean", value: "linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)" },
  { id: "forest", name: "Forest", value: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)" },
  { id: "dusk", name: "Dusk", value: "linear-gradient(135deg, #355c7d 0%, #6c5b7b 50%, #c06c84 100%)" },
  { id: "midnight", name: "Midnight", value: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)" },
];

export const DEFAULT_BACKGROUND: BackgroundSettings = {
  type: "standard",
  scale: "fill",
  value: "aurora",
  unsplashQuery: "nature",
};

export const DEFAULT_THUMBNAILS: ThumbnailSettings = {
  columns: 6,
  size: 64,
  gap: 24,
  list: POPULAR_SITES.slice(0, 10).map<Thumbnail>((site) => ({
    id: site.id,
    name: site.name,
    url: site.url,
  })),
};

export const DEFAULT_FEATURE_TOGGLES: FeatureToggles = {
  search: true,
  aiAgent: true,
  thumbnails: true,
};

export const THUMBNAIL_LIMITS = {
  columns: { min: 3, max: 10, step: 1 },
  size: { min: 40, max: 96, step: 4 },
  gap: { min: 8, max: 48, step: 4 },
};
