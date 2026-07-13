import type {
  AiAgent,
  BackgroundSettings,
  FeatureToggles,
  PopularSite,
  QuoteSettings,
  SearchEngine,
  Thumbnail,
  ThumbnailSettings,
  VisibilitySettings,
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
  { id: "gmail", name: "Gmail", url: "https://mail.google.com", color: "#EA4335", icon: "/thumbnails/gmail.svg" },
  { id: "youtube", name: "YouTube", url: "https://www.youtube.com", color: "#FF0000", icon: "/thumbnails/youtube.svg" },
  { id: "instagram", name: "Instagram", url: "https://www.instagram.com", color: "#E4405F", icon: "/thumbnails/instagram.svg" },
  { id: "whatsapp", name: "WhatsApp Web", url: "https://web.whatsapp.com", color: "#25D366", icon: "/thumbnails/whatsapp.svg" },
  { id: "slack", name: "Slack", url: "https://slack.com", color: "#4A154B", icon: "/thumbnails/slack.svg" },
  { id: "netflix", name: "Netflix", url: "https://www.netflix.com", color: "#E50914", icon: "/thumbnails/netflix.svg" },
  { id: "hotstar", name: "Hotstar", url: "https://www.hotstar.com", color: "#1F80E0" },
  { id: "hulu", name: "Hulu", url: "https://www.hulu.com", color: "#1CE783" },
  { id: "outlook", name: "Outlook", url: "https://outlook.live.com", color: "#0078D4" },
  { id: "github", name: "GitHub", url: "https://github.com", color: "#181717", icon: "/thumbnails/github.svg" },
  { id: "x", name: "X", url: "https://x.com", color: "#000000", icon: "/thumbnails/x.svg" },
  { id: "reddit", name: "Reddit", url: "https://www.reddit.com", color: "#FF4500", icon: "/thumbnails/reddit.svg" },
  { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com", color: "#0A66C2", icon: "/thumbnails/linkedin.svg" },
  { id: "amazon", name: "Amazon", url: "https://www.amazon.com", color: "#FF9900", icon: "/thumbnails/amazon.svg" },
  { id: "spotify", name: "Spotify", url: "https://open.spotify.com", color: "#1DB954", icon: "/thumbnails/spotify.svg" },
  { id: "maps", name: "Maps", url: "https://maps.google.com", color: "#34A853" },
];

export const STANDARD_BACKGROUNDS: { id: string; name: string; value: string }[] = [
  { id: "aurora", name: "Aurora", value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
  { id: "sunset", name: "Sunset", value: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)" },
  { id: "ocean", name: "Ocean", value: "linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)" },
  { id: "forest", name: "Forest", value: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)" },
  { id: "dusk", name: "Dusk", value: "linear-gradient(135deg, #355c7d 0%, #6c5b7b 50%, #c06c84 100%)" },
  { id: "midnight", name: "Midnight", value: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)" },
  { id: "lavender", name: "Lavender", value: "linear-gradient(135deg, #8e9eab 0%, #eef2f3 100%)" },
  { id: "cosmos", name: "Cosmos", value: "linear-gradient(135deg, #4e54c8 0%, #8f94fb 100%)" },
  { id: "ember", name: "Ember", value: "linear-gradient(135deg, #ff6a00 0%, #ee0979 100%)" },
];

export const COLOR_BACKGROUNDS: { id: string; name: string; value: string }[] = [
  { "id": "muted-periwinkle", "name": "Muted Periwinkle", "value": "#6867aa" },
  { "id": "sky-blue", "name": "Sky Blue", "value": "#51accc" },
  { "id": "dusty-rose", "name": "Dusty Rose", "value": "#d1747b" },
  { "id": "royal-blue", "name": "Royal Blue", "value": "#4553ce" },
  { "id": "peach-cream", "name": "Peach Cream", "value": "#f7dccc" },
  { "id": "warm-ivory", "name": "Warm Ivory", "value": "#f0dfcb" },
  { "id": "sand-gold", "name": "Sand Gold", "value": "#cda863" },
  { "id": "raspberry-pink", "name": "Raspberry Pink", "value": "#be5491" },
  { "id": "vermilion", "name": "Vermilion", "value": "#d84d33" },
  { "id": "pale-blush", "name": "Pale Blush", "value": "#f0d4cf" },
  { "id": "light-gray", "name": "Light Gray", "value": "#e3e4e5" },
  { "id": "baby-pink", "name": "Baby Pink", "value": "#f7dee5" },
  { "id": "slate-gray", "name": "Slate Gray", "value": "#7a7b80" },
  { "id": "silver-gray", "name": "Silver Gray", "value": "#bebfc4" },
  { "id": "charcoal-gray", "name": "Charcoal Gray", "value": "#545554" },
  { "id": "teal", "name": "Teal", "value": "#347773" },
  { "id": "seafoam-green", "name": "Seafoam Green", "value": "#80c2a4" },
  { "id": "marigold", "name": "Marigold", "value": "#f3bb44" } 
];

/**
 * Pure-CSS geometric patterns. Each entry carries a fully-resolved `background`
 * shorthand (no CSS variables) and, where the source relied on a separate
 * `background-size`, a `size` value. Patterns tile via the default repeat.
 */
export const PATTERN_BACKGROUNDS: {
  id: string;
  name: string;
  value: string;
  size?: string;
}[] = [
  {
    id: "checks",
    name: "Checks",
    value:
      "conic-gradient(from 90deg at 2px 2px,#0000 90deg,#336666 0),conic-gradient(from 90deg at 1px 1px,#0000 90deg,#336666 0),#ffffff",
    size: "100px 100px, 20px 20px",
  },
  {
    id: "dots",
    name: "Dots",
    value: "radial-gradient(circle, #336677 1.2px, transparent 1.2px)",
    size: "3rem 3rem",
  },
  {
    id: "waves",
    name: "Waves",
    value: "repeating-radial-gradient( circle at 0 0, transparent 0, #E5E5F7 2rem ), repeating-linear-gradient( #8d8fb355, #6b6c87 )",
  },
  {
    id: "mosaic",
    name: "Mosaic",
    value:
      "conic-gradient(from 30deg at 50% 25%,#0000 300deg,#cd2942 0) calc(0.2885*162px) calc(7*162px/12)," +
      "conic-gradient(from 30deg at 50% 25%,#0000 300deg,#cd2942 0) 0 calc(162px/12)," +
      "conic-gradient(from 120deg at 50% calc(250%/3),#62928c 120deg,#0000 0)," +
      "repeating-conic-gradient(from 30deg,#0000 0 60deg,#e8cba9 0 120deg)," +
      "repeating-conic-gradient(#33152e 0 60deg,#62928c 0 120deg,#414352 0 180deg)",
    size: "93px 162px",
  },
  {
    id: "dots-diagonal",
    name: "Diagonal Dots",
    value:
      "radial-gradient(calc(34px/2),#ffffff 97%,#0000)," +
      "radial-gradient(calc(34px/2),#ffffff 97%,#0000) calc(2*34px) calc(2*34px)," +
      "repeating-conic-gradient(from 45deg,#0000 0 25%,#7e1121 0 50%) calc(-.707*34px) calc(-.707*34px)," +
      "repeating-linear-gradient(135deg,#ffffff calc(34px/-2) calc(34px/2),#7e1121 0 calc(2.328*34px))",
    size: "calc(4*34px) calc(4*34px)",
  },
  {
    id: "cubes",
    name: "Cubes",
    value:
      "conic-gradient(from 120deg at 50% 87.5%,#f6edb3 120deg,#0000 0)," +
      "conic-gradient(from 120deg at 50% 87.5%,#f6edb3 120deg,#0000 0) 0 calc(194px/2)," +
      "conic-gradient(from 180deg at 75%,#acc4a3 60deg,#0000 0)," +
      "conic-gradient(from 60deg at 75% 75%,#f6edb3 0 60deg,#0000 0)," +
      "linear-gradient(150deg,#0000 calc(25%/3),#f6edb3 0 25%,#0000 0) 0 calc(194px/2)," +
      "conic-gradient(at 25% 25%,#0000 50%,#acc4a3 0 240deg,#f6edb3 0 300deg,#acc4a3 0)," +
      "linear-gradient(-150deg,#0000 calc(25%/3),#f6edb3 0 25%,#0000 0) #55897c",
    size: "calc(0.866*194px) 194px",
  },
  {
    id: "argyle",
    name: "Argyle",
    value:
      "linear-gradient(-45deg,#0000 1.3%,#542437 0 32%,#0000 0)," +
      "linear-gradient(45deg,#0000 48%,#ecd078 0 52%,#0000 0)," +
      "linear-gradient(45deg,#0000 1.3%,#542437 0 32%,#0000 0) calc(65px/2) calc(65px/2)," +
      "linear-gradient(-45deg,#0000 48%,#ecd078 0 52%,#0000 0) #542437",
    size: "calc(2*65px) 65px,65px 65px",
  },
  {
    id: "scales",
    name: "Scales",
    value:
      "radial-gradient(50px at 100% 100%,#9d2053 99%,#0000 101%)," +
      "radial-gradient(50px at 100% 0,#9d2053 99%,#0000 101%) calc(3*50px/2) 0," +
      "radial-gradient(50px at 0 100%,#9d2053 99%,#0000 101%) calc(50px/2) 0," +
      "radial-gradient(50px at 0 0,#9d2053 99%,#0000 101%) calc(2*50px) 0 #f5f3b8",
    size: "calc(3*50px) calc(5*50px/2)",
  },
  {
    id: "seigaiha",
    name: "Seigaiha",
    value: 
      "radial-gradient(circle at 100% 150%, silver 24%, white 24%, white 28%, silver 28%, silver 36%, white 36%, white 40%, transparent 40%, transparent)," +
      "radial-gradient(circle at 0    150%, silver 24%, white 24%, white 28%, silver 28%, silver 36%, white 36%, white 40%, transparent 40%, transparent)," +
      "radial-gradient(circle at 50%  100%, white 10%, silver 10%, silver 23%, white 23%, white 30%, silver 30%, silver 43%, white 43%, white 50%, silver 50%, silver 63%, white 63%, white 71%, transparent 71%, transparent)," +
      "radial-gradient(circle at 100% 50%, white 5%, silver 5%, silver 15%, white 15%, white 20%, silver 20%, silver 29%, white 29%, white 34%, silver 34%, silver 44%, white 44%, white 49%, transparent 49%, transparent)," +
      "radial-gradient(circle at 0    50%, white 5%, silver 5%, silver 15%, white 15%, white 20%, silver 20%, silver 29%, white 29%, white 34%, silver 34%, silver 44%, white 44%, white 49%, transparent 49%, transparent)",
    size: "100px 50px",
  },
];

export const IMAGE_BACKGROUNDS: { id: string; name: string; src: string }[] = [
  {
    id: "mesh-gradient",
    name: "Mesh Gradient",
    src: "/backgrounds/colorFlow.webp",
  },
  {
    id: "andrew-ridley",
    name: "Andrew Ridley",
    src: "/backgrounds/andrew-ridley-jR4Zf-riEjI-unsplash.jpg",
  },
  {
    id: "jeremy-thomas",
    name: "Jeremy Thomas",
    src: "/backgrounds/jeremy-thomas-4dpAqfTbvKA-unsplash.jpg",
  },
  {
    id: "jonatan-pie-3l3RwQdHRHg",
    name: "Jonatan Pie",
    src: "/backgrounds/jonatan-pie-3l3RwQdHRHg-unsplash.jpg",
  },
  {
    id: "mitchell-luo",
    name: "Mitchell Luo",
    src: "/backgrounds/mitchell-luo-xREzOtWzDrQ-unsplash.jpg",
  },
  {
    id: "patrick-tomasso",
    name: "Patrick Tomasso",
    src: "/backgrounds/patrick-tomasso-5hvn-2WW6rY-unsplash.jpg",
  },
  {
    id: "shur-shu",
    name: "Shur Shu",
    src: "/backgrounds/shur-shu-kKvQJ6rK6S4-unsplash.jpg",
  },
  {
    id: "simon",
    name: "Simon",
    src: "/backgrounds/simon-twukN12EN7c-unsplash.jpg",
  },
  {
    id: "xinyi-wen",
    name: "Xinyi Wen",
    src: "/backgrounds/xinyi-wen-qjCHPZbeXCQ-unsplash.jpg",
  },
  {
    id: "daniel-leone",
    name: "Daniel Leone",
    src: "/backgrounds/daniel-leone-v7daTKlZzaw-unsplash.jpg",
  },
  {
    id: "jonatan-pie-h8nxGssjQXs",
    name: "Jonatan Pie",
    src: "/backgrounds/jonatan-pie-h8nxGssjQXs-unsplash.jpg",
  },
  {
    id: "madison-bracagila",
    name: "Madison Bracagila",
    src: "/backgrounds/madison-bracaglia-fcWAwPKpkTU-unsplash.jpg",
  },
  {
    id: "qingbao-meng",
    name: "Qingbao Meng",
    src: "/backgrounds/qingbao-meng-01_igFr7hd4-unsplash.jpg",
  },
  {
    id: "retrosupply",
    name: "Retrosupply",
    src: "/backgrounds/retrosupply-jLwVAUtLOAQ-unsplash.jpg",
  },
  {
    id: "pastel-background",
    name: "Pastel Background",
    src: "/backgrounds/pastel-background-goo.jpg",
  },
];

export const DEFAULT_BACKGROUND: BackgroundSettings = {
  type: "images",
  scale: "fill",
  value: "simon",
};

export const DEFAULT_THUMBNAILS: ThumbnailSettings = {
  columns: 6,
  size: 120,
  gap: 24,
  hideAddButton: false,
  hideNewGroupButton: false,
  // Seed the popular sites as ungrouped shortcuts; groups start empty so the
  // user is free to organize (or not) however they like.
  list: POPULAR_SITES.slice(0, 10).map<Thumbnail>((site) => ({
    id: site.id,
    name: site.name,
    url: site.url,
    icon: site.icon,
  })),
  groups: [],
};

export const DEFAULT_FEATURE_TOGGLES: FeatureToggles = {
  spotlight: true,
  search: false,
  aiAgent: false,
  thumbnails: true,
};

export const DEFAULT_VISIBILITY_SETTINGS: VisibilitySettings = {
  hideHistory: false,
  hideGreeting: false,
  hideDateTime: false,
  hideGroups: false,
};

export const DEFAULT_QUOTES: QuoteSettings = {
  hidden: false,
  frequency: "daily",
};

export const THUMBNAIL_LIMITS = {
  columns: { min: 2, max: 10, step: 1 },
  size: { min: 64, max: 256, step: 4 },
  gap: { min: 8, max: 48, step: 4 },
};
