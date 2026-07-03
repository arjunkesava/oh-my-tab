# Oh My Tab

A customizable, privacy-first **new tab page** for Chrome (Manifest V3). Replace your browser's default new tab with a clean start page featuring web search, one-shot AI prompts, quick-link shortcuts, and fully customizable backgrounds — all stored locally on your device.

Built with **React 18**, **TypeScript**, **Vite 6**, **Tailwind CSS**, **Radix UI**, and **Zustand**.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
  - [1. Clone & install dependencies](#1-clone--install-dependencies)
  - [2. Generate icons](#2-generate-icons)
  - [3. Build the extension](#3-build-the-extension)
  - [4. Load it into Chrome](#4-load-it-into-chrome)
- [Development](#development)
- [Available Scripts](#available-scripts)
- [Usage](#usage)
- [Feature Details](#feature-details)
- [Privacy](#privacy)
- [Project Structure](#project-structure)
- [Configuration & Defaults](#configuration--defaults)

---

## Features

- **Web Search** — Search from the new tab using Google, Bing, DuckDuckGo, Yahoo, or Brave Search.
- **AI Agent Bar** — Send a one-shot prompt straight to ChatGPT, Claude, Perplexity, Gemini, Microsoft Copilot, or Grok.
- **Quick-link Shortcuts (Thumbnails)** — A configurable grid of site shortcuts with favicons or brand-colored monogram tiles. Add, edit, and remove your own.
- **Customizable Backgrounds** — Solid color, curated gradient presets, uploaded image, Unsplash search term, or a random background on every tab.
- **Theming** — Light, Dark, or System (follows your OS preference).
- **Feature Toggles** — Show or hide the search bar, AI bar, and shortcuts independently.
- **Privacy-first** — All settings are persisted in local browser storage. No accounts, no tracking, no servers.

---

## Tech Stack

| Area | Technology |
| --- | --- |
| UI framework | React 18 + TypeScript |
| Build tool | Vite 6 + `@crxjs/vite-plugin` |
| Styling | Tailwind CSS + `tailwindcss-animate` |
| Components | Radix UI primitives (dialog, select, slider, switch, tabs, etc.) |
| State | Zustand (with `persist` middleware) |
| Extension | Chrome Manifest V3 (`chrome_url_overrides.newtab`) |

---

## Prerequisites

- **Node.js** 18+ (Vite 6 requires a modern Node version)
- **npm** (bundled with Node)
- **Google Chrome** (or a Chromium-based browser such as Edge or Brave)

---

## Installation

### 1. Clone & install dependencies

```bash
git clone <your-repo-url>
cd oh-my-tab
npm install
```

### 2. Generate icons

The extension icons are generated from a script into `public/icons/`.

```bash
npm run gen:icons
```

### 3. Build the extension

```bash
npm run build
```

This runs a TypeScript project build (`tsc -b`) followed by `vite build`, producing a ready-to-load extension in the **`dist/`** folder.

### 4. Load it into Chrome

1. Open `chrome://extensions` in Chrome.
2. Enable **Developer mode** (toggle in the top-right corner).
3. Click **Load unpacked**.
4. Select the generated **`dist/`** folder.
5. Open a new tab — you should now see **Oh My Tab**. 🎉

> To update after code changes, run `npm run build` again and click the **refresh** icon on the extension card in `chrome://extensions`.

---

## Development

For a fast local iteration loop with hot-module reloading:

```bash
npm run dev
```

The `@crxjs/vite-plugin` serves the extension in development mode on `http://localhost:5173`. Load the generated `dist/` folder into Chrome as described above; the plugin will hot-reload changes as you edit source files.

---

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR for extension development. |
| `npm run build` | Type-check and produce a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run typecheck` | Run the TypeScript compiler without emitting output. |
| `npm run gen:icons` | Generate the extension icon set into `public/icons/`. |

---

## Usage

Once installed, every new tab opens Oh My Tab. From the page you can:

1. **Search the web** — Type in the search bar and press **Enter**. Change the default engine in **Settings → General** or via the selector on the bar.
2. **Ask an AI** — Type a prompt in the AI bar and press **Enter** (use **Shift+Enter** for a newline). The selected agent opens in a new tab with your prompt.
3. **Open shortcuts** — Click any tile in the grid to open that site. Add your own with the **Add shortcut** button.
4. **Customize** — Click the **settings** (gear) icon in the top-right corner to open the settings modal.

### Settings modal

The settings modal is organized into four tabs:

- **General** — Default search engine, default AI agent, and theme (Light / Dark / System).
- **Shortcuts** — Layout controls for columns per row, thumbnail size, and spacing.
- **Background** — Background type, image scaling, and per-type options.
- **Features** — Toggle the search bar, AI agent bar, and shortcuts on or off.

---

## Feature Details

### Web Search

Choose from five built-in engines. Each engine has a URL template where your query is URL-encoded and substituted.

| Engine | Default |
| --- | --- |
| Google | ✅ (default) |
| Bing | |
| DuckDuckGo | |
| Yahoo | |
| Brave Search | |

### AI Agent Bar

Send a single prompt directly to a hosted AI. Two delivery modes are supported per agent:

- **`query`** — The prompt is appended to the agent's URL as a query parameter and opened in a new tab (ChatGPT, Claude, Perplexity, Microsoft Copilot, Grok).
- **`clipboard`** — For agents without a reliable prompt URL, the prompt is copied to your clipboard and the agent's home page opens so you can paste it (Gemini).

Default agent: **ChatGPT**.

### Shortcuts (Thumbnails)

- Ships with a set of popular sites (Gmail, YouTube, Instagram, WhatsApp Web, Slack, Netflix, and more).
- Tiles render a favicon when available, otherwise a brand-colored monogram.
- Add a custom shortcut by URL and name; the extension can **fetch the favicon** automatically, or you can pick from a list of popular icons.
- Adjustable layout:

  | Setting | Min | Max | Step |
  | --- | --- | --- | --- |
  | Columns per row | 3 | 10 | 1 |
  | Thumbnail size (px) | 40 | 96 | 4 |
  | Spacing (px) | 8 | 48 | 4 |

### Backgrounds

Five background modes:

- **Solid color** — Any CSS color.
- **Standard** — Curated gradient presets (Aurora, Sunset, Ocean, Forest, Dusk, Midnight).
- **Upload** — Use your own image (stored locally on your device only).
- **Unsplash** — A fresh random photo based on a search term, loaded on each new tab.
- **Random** — A new standard gradient on every new tab.

Image scaling options: **fit**, **fill**, or **stretch**.

### Theming

Light, Dark, or System. In System mode the page follows your OS `prefers-color-scheme` and updates live when it changes.

---

## Privacy

Oh My Tab is **privacy-first**:

- All settings (search engine, AI agent, theme, shortcuts, background, feature toggles) are persisted in the browser's local storage under the key `oh-my-tab.settings`.
- Uploaded background images are stored locally on your device as data URIs — they never leave your machine.
- There is no backend, no account system, and no analytics/tracking.

---

## Project Structure

```
oh-my-tab/
├── index.html               # New tab entry HTML
├── manifest.json            # Chrome MV3 manifest (newtab override)
├── vite.config.ts           # Vite + CRXJS + path alias config
├── tailwind.config.js       # Tailwind configuration
├── scripts/
│   └── generate-icons.mjs   # Icon generation script
├── public/
│   ├── backgrounds/
│   └── icons/               # Generated extension icons
└── src/
    ├── App.tsx              # Root layout + theme handling
    ├── main.tsx             # React entry point
    ├── components/          # UI primitives (Radix-based) + icons
    ├── features/            # Feature modules
    │   ├── ai-agent/        # AI prompt bar
    │   ├── background/      # Background layer
    │   ├── search/          # Search bar
    │   ├── settings/        # Settings modal + tabbed sections
    │   └── thumbnails/      # Shortcut grid & editor
    ├── lib/                 # Shared helpers (cn, etc.)
    ├── locales/             # i18n strings (en.json)
    ├── store/               # Zustand stores (settings, entitlements)
    └── utilities/           # constants, types, url, favicon, i18n
```

---

## Configuration & Defaults

Defaults live in [src/utilities/constants.ts](src/utilities/constants.ts):

- **Default search engine:** Google
- **Default AI agent:** ChatGPT
- **Default theme:** System
- **Default background:** Aurora gradient (`fill` scaling)
- **Default shortcuts:** First 10 popular sites, 6 columns, 64px size, 24px gap
- **Default features:** Search, AI agent, and shortcuts all enabled

The project also includes an **entitlements seam** ([src/store/useEntitlements.ts](src/store/useEntitlements.ts)) for a future "Pro" tier. Today **every feature is free** — `canUse` always returns `true` and there is no paywall UI.

---

## License

This project is private (`"private": true` in `package.json`). Add a license here if you plan to distribute it.
