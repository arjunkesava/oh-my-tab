import type {
  AiAgent,
  BackgroundSettings,
  FeatureToggles,
  PopularSite,
  PopularSiteCategory,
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

/**
 * Ordered list of popular-site categories. Drives section ordering in the
 * thumbnail picker; `POPULAR_SITES` is grouped and alphabetized to match.
 */
export const POPULAR_SITE_CATEGORIES: PopularSiteCategory[] = [
  "Productivity",
  "Developer",
  "Design",
  "Social",
  "Entertainment",
  "Shopping",
  "Food Delivery",
  "AI",
  "Search & Reference",
  "Finance",
];

export const POPULAR_SITES: PopularSite[] = [
  // Productivity
  { id: "atlassian", name: "Atlassian", url: "https://www.atlassian.com", color: "#0052CC", icon: "/thumbnails/atlassian.svg", category: "Productivity" },
  { id: "confluence", name: "Confluence", url: "https://www.atlassian.com/software/confluence", color: "#172B4D", icon: "/thumbnails/confluence-logo.svg", category: "Productivity" },
  { id: "excel", name: "Excel", url: "https://www.office.com/launch/excel", color: "#217346", icon: "/thumbnails/microsoft-excel-2013.svg", category: "Productivity" },
  { id: "gmail", name: "Gmail", url: "https://mail.google.com", color: "#EA4335", icon: "/thumbnails/gmail.svg", category: "Productivity" },
  { id: "google-drive", name: "Google Drive", url: "https://drive.google.com", color: "#1FA463", icon: "/thumbnails/google-drive.svg", category: "Productivity" },
  { id: "office", name: "Microsoft Office", url: "https://www.office.com", color: "#D83B01", icon: "/thumbnails/microsoft-office-2013.svg", category: "Productivity" },
  { id: "miro", name: "Miro", url: "https://miro.com", color: "#FFD02F", icon: "/thumbnails/miro.svg", category: "Productivity" },
  { id: "notion", name: "Notion", url: "https://www.notion.so", color: "#000000", icon: "/thumbnails/notion.svg", category: "Productivity" },
  { id: "outlook", name: "Outlook", url: "https://outlook.live.com", color: "#0078D4", icon: "/thumbnails/outlook.svg", category: "Productivity" },
  { id: "powerpoint", name: "PowerPoint", url: "https://www.office.com/launch/powerpoint", color: "#B7472A", icon: "/thumbnails/microsoft-powerpoint-2013.svg", category: "Productivity" },
  { id: "sharepoint", name: "SharePoint", url: "https://www.office.com/launch/sharepoint", color: "#038387", icon: "/thumbnails/microsoft-sharepoint.svg", category: "Productivity" },
  { id: "slack", name: "Slack", url: "https://slack.com", color: "#4A154B", icon: "/thumbnails/slack.svg", category: "Productivity" },
  { id: "trello", name: "Trello", url: "https://trello.com", color: "#0079BF", icon: "/thumbnails/trello-logo.svg", category: "Productivity" },
  { id: "word", name: "Word", url: "https://www.office.com/launch/word", color: "#2B579A", icon: "/thumbnails/microsoft-word-2013.svg", category: "Productivity" },
  { id: "zoom", name: "Zoom", url: "https://zoom.us", color: "#2D8CFF", icon: "/thumbnails/zoom.svg", category: "Productivity" },

  // Developer
  { id: "bitbucket", name: "Bitbucket", url: "https://bitbucket.org", color: "#0052CC", icon: "/thumbnails/bitbucket.svg", category: "Developer" },
  { id: "cloudflare", name: "Cloudflare", url: "https://www.cloudflare.com", color: "#F38020", icon: "/thumbnails/cloudflare.svg", category: "Developer" },
  { id: "digitalocean", name: "DigitalOcean", url: "https://www.digitalocean.com", color: "#0080FF", icon: "/thumbnails/digitalocean.svg", category: "Developer" },
  { id: "github", name: "GitHub", url: "https://github.com", color: "#181717", icon: "/thumbnails/github.svg", category: "Developer" },
  { id: "gitlab", name: "GitLab", url: "https://gitlab.com", color: "#FC6D26", icon: "/thumbnails/gitlab.svg", category: "Developer" },
  { id: "salesforce", name: "Salesforce", url: "https://www.salesforce.com", color: "#00A1E0", icon: "/thumbnails/salesforce.svg", category: "Developer" },

  // Design
  { id: "behance", name: "Behance", url: "https://www.behance.net", color: "#1769FF", icon: "/thumbnails/behance.svg", category: "Design" },
  { id: "canva", name: "Canva", url: "https://www.canva.com", color: "#00C4CC", icon: "/thumbnails/canva.svg", category: "Design" },
  { id: "dribbble", name: "Dribbble", url: "https://dribbble.com", color: "#EA4C89", icon: "/thumbnails/dribble.svg", category: "Design" },
  { id: "figma", name: "Figma", url: "https://www.figma.com", color: "#F24E1E", icon: "/thumbnails/figma-icon.svg", category: "Design" },

  // Social
  { id: "discord", name: "Discord", url: "https://discord.com", color: "#5865F2", icon: "/thumbnails/discord.svg", category: "Social" },
  { id: "facebook", name: "Facebook", url: "https://www.facebook.com", color: "#1877F2", icon: "/thumbnails/facebook-app-logo.svg", category: "Social" },
  { id: "instagram", name: "Instagram", url: "https://www.instagram.com", color: "#E4405F", icon: "/thumbnails/instagram.svg", category: "Social" },
  { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com", color: "#0A66C2", icon: "/thumbnails/linkedin.svg", category: "Social" },
  { id: "pinterest", name: "Pinterest", url: "https://www.pinterest.com", color: "#BD081C", icon: "/thumbnails/pinterest.svg", category: "Social" },
  { id: "reddit", name: "Reddit", url: "https://www.reddit.com", color: "#FF4500", icon: "/thumbnails/reddit.svg", category: "Social" },
  { id: "telegram", name: "Telegram", url: "https://web.telegram.org", color: "#26A5E4", icon: "/thumbnails/telegram.svg", category: "Social" },
  { id: "whatsapp", name: "WhatsApp Web", url: "https://web.whatsapp.com", color: "#25D366", icon: "/thumbnails/whatsapp.svg", category: "Social" },
  { id: "x", name: "X", url: "https://x.com", color: "#000000", icon: "/thumbnails/x.svg", category: "Social" },

  // Entertainment
  { id: "apple-tv", name: "Apple TV", url: "https://tv.apple.com", color: "#000000", icon: "/thumbnails/apple-tv-logo.svg", category: "Entertainment" },
  { id: "hbo", name: "HBO", url: "https://www.hbo.com", color: "#000000", icon: "/thumbnails/hbo.svg", category: "Entertainment" },
  { id: "hotstar", name: "Hotstar", url: "https://www.hotstar.com", color: "#1F80E0", category: "Entertainment" },
  { id: "hulu", name: "Hulu", url: "https://www.hulu.com", color: "#1CE783", icon: "/thumbnails/hulu-logo.svg", category: "Entertainment" },
  { id: "netflix", name: "Netflix", url: "https://www.netflix.com", color: "#E50914", icon: "/thumbnails/netflix.svg", category: "Entertainment" },
  { id: "soundcloud", name: "SoundCloud", url: "https://soundcloud.com", color: "#FF5500", icon: "/thumbnails/soundcloud.svg", category: "Entertainment" },
  { id: "spotify", name: "Spotify", url: "https://open.spotify.com", color: "#1DB954", icon: "/thumbnails/spotify.svg", category: "Entertainment" },
  { id: "twitch", name: "Twitch", url: "https://www.twitch.tv", color: "#9146FF", icon: "/thumbnails/twitch-logo-2019.svg", category: "Entertainment" },
  { id: "youtube", name: "YouTube", url: "https://www.youtube.com", color: "#FF0000", icon: "/thumbnails/youtube.svg", category: "Entertainment" },

  // Shopping
  { id: "airbnb", name: "Airbnb", url: "https://www.airbnb.com", color: "#FF5A5F", icon: "/thumbnails/airbnb.svg", category: "Shopping" },
  { id: "ajio", name: "Ajio", url: "https://www.ajio.com", color: "#435f74", icon: "/thumbnails/ajio-logo.svg", category: "Shopping" },
  { id: "amazon", name: "Amazon", url: "https://www.amazon.com", color: "#FF9900", icon: "/thumbnails/amazon.svg", category: "Shopping" },
  { id: "ebay", name: "eBay", url: "https://www.ebay.com", color: "#E53238", icon: "/thumbnails/ebay.svg", category: "Shopping" },
  { id: "etsy", name: "Etsy", url: "https://www.etsy.com", color: "#F16521", icon: "/thumbnails/etsy.svg", category: "Shopping" },
  { id: "flipkart", name: "Flipkart", url: "https://www.flipkart.com", color: "#2874F0", icon: "/thumbnails/flipkart.svg", category: "Shopping" },
  { id: "myntra", name: "Myntra", url: "https://www.myntra.com", color: "#F16700", icon: "/thumbnails/myntra.svg", category: "Shopping" },
  { id: "shopify", name: "Shopify", url: "https://www.shopify.com", color: "#96BF48", icon: "/thumbnails/shopify.svg", category: "Shopping" },
  { id: "target", name: "Target", url: "https://www.target.com", color: "#CC0000", icon: "/thumbnails/target.svg", category: "Shopping" },

  // Food Delivery
  { id: "swiggy", name: "Swiggy", url: "https://www.swiggy.com", color: "#FC8019", icon: "/thumbnails/swiggy.svg", category: "Food Delivery" },
  { id: "uber-eats", name: "Uber Eats", url: "https://www.ubereats.com", color: "#06C167", icon: "/thumbnails/uber-eats.svg", category: "Food Delivery" },
  { id: "zomato", name: "Zomato", url: "https://www.zomato.com", color: "#E23744", icon: "/thumbnails/zomato.svg", category: "Food Delivery" },

  // AI
  { id: "chatgpt", name: "ChatGPT", url: "https://chatgpt.com", color: "#10A37F", icon: "/thumbnails/chatgpt.svg", category: "AI" },
  { id: "claude", name: "Claude", url: "https://www.claude.com", color: "#d97757", icon: "/thumbnails/claude.svg", category: "AI" },

  // Search & Reference
  { id: "apple", name: "Apple", url: "https://www.apple.com", color: "#000000", icon: "/thumbnails/apple.svg", category: "Search & Reference" },
  { id: "bing", name: "Bing", url: "https://www.bing.com", color: "#008373", icon: "/thumbnails/bing.svg", category: "Search & Reference" },
  { id: "duckduckgo", name: "DuckDuckGo", url: "https://duckduckgo.com", color: "#DE5833", icon: "/thumbnails/duckduckgo.svg", category: "Search & Reference" },
  { id: "maps", name: "Maps", url: "https://maps.google.com", color: "#34A853", icon: "/thumbnails/google-maps-logo.svg", category: "Search & Reference" },
  { id: "wikipedia", name: "Wikipedia", url: "https://www.wikipedia.org", color: "#000000", icon: "/thumbnails/wikipedia.svg", category: "Search & Reference" },
  { id: "yandex", name: "Yandex", url: "https://yandex.com", color: "#FC3F1D", icon: "/thumbnails/yandex-2021.svg", category: "Search & Reference" },

  // Finance
  { id: "paypal", name: "PayPal", url: "https://www.paypal.com", color: "#003087", icon: "/thumbnails/paypal.svg", category: "Finance" },
  { id: "stripe", name: "Stripe", url: "https://stripe.com", color: "#635BFF", icon: "/thumbnails/stripe.svg", category: "Finance" },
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

/** Builds a default `Thumbnail` from a popular-site id. Throws in dev if the
 * id is unknown so the fixed default list can't silently drift. */
function popularThumbnail(id: string): Thumbnail {
  const site = POPULAR_SITES.find((s) => s.id === id);
  if (!site) {
    throw new Error(`Unknown popular site id in default thumbnails: ${id}`);
  }
  return { id: site.id, name: site.name, url: site.url, icon: site.icon };
}

export const DEFAULT_THUMBNAILS: ThumbnailSettings = {
  columns: 6,
  size: 120,
  gap: 24,
  hideAddButton: false,
  hideNewGroupButton: false,
  allowReposition: true,
  // Fixed default layout used on first install: a handful of top shortcuts
  // plus a "Chat" group. Kept intentionally stable across releases.
  list: ["youtube", "chatgpt", "gmail", "pinterest", "instagram", "netflix", "linkedin"].map(
    popularThumbnail
  ),
  groups: [
    {
      id: "chat",
      name: "Chat",
      thumbnails: ["whatsapp", "telegram", "x", "facebook"].map(popularThumbnail),
    },
  ],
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
