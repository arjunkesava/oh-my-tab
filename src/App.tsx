import { useEffect, useState } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { BackgroundLayer } from "@/features/background/BackgroundLayer";
import { Spotlight } from "@/features/spotlight/Spotlight";
import { SearchBar } from "@/features/search/SearchBar";
import { AiAgentBar } from "@/features/ai-agent/AiAgentBar";
import { ThumbnailGroupsContainer } from "@/features/thumbnails/ThumbnailGroupsContainer";
import { BookmarkImportModal } from "@/features/thumbnails/BookmarkImportModal";
import { SettingsModal } from "@/features/settings/SettingsModal";
import { HistoryButton } from "@/features/history/HistoryButton";
import { HistoryDrawer } from "@/features/history/HistoryDrawer";
import { QuoteCard } from "@/features/quotes/QuoteCard";
import { GreetingHeadline } from "@/components/GreetingHeadline";
import { requestPermission } from "@/utilities/permissions";

/** Applies the theme class to the document root based on settings. */
function useTheme() {
  const theme = useSettingsStore((state) => state.theme);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const apply = () => {
      const isDark = theme === "dark" || (theme === "system" && media.matches);
      root.classList.toggle("dark", isDark);
    };

    apply();
    if (theme === "system") {
      media.addEventListener("change", apply);
      return () => media.removeEventListener("change", apply);
    }
    return undefined;
  }, [theme]);
}

function formatHeaderDateTime(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).formatToParts(date);

  const getPart = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${getPart("weekday")} ${getPart("month")} ${getPart("day")} | ${getPart(
    "hour"
  )}:${getPart("minute")} ${getPart("dayPeriod")}`;
}

function HeaderDateTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <time
      dateTime={now.toISOString()}
      className="text-sm font-medium tabular-nums text-foreground-inverse/90 drop-shadow-sm sm:text-base"
    >
      {formatHeaderDateTime(now)}
    </time>
  );
}

function App() {
  const features = useSettingsStore((state) => state.features);
  const visibility = useSettingsStore((state) => state.visibility);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [spotlightActive, setSpotlightActive] = useState(false);
  useTheme();

  useEffect(() => {
    if (visibility.hideHistory) setHistoryOpen(false);
  }, [visibility.hideHistory]);

  function onSpotlightActiveChange(active: boolean): void {
    setSpotlightActive(active);
    if (active) setHistoryOpen(false);
  }

  // Request the optional `history` permission (from this click gesture) before
  // opening the drawer. If denied, the drawer still opens and shows the
  // "unavailable" state.
  function openHistory(): void {
    void requestPermission("history").finally(() => setHistoryOpen(true));
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <BackgroundLayer />

      {/* Full-viewport "lights off" scrim shown while the spotlight is engaged. */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-overlay/70 transition-opacity duration-300 ${
          spotlightActive ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <header className="flex justify-between p-4 animate-fade-in">
        <div>
          {!visibility.hideHistory ? (
            <HistoryButton onClick={openHistory} />
          ) : null}
        </div>

        <div className="flex items-center gap-6">
          {!visibility.hideDateTime ? <HeaderDateTime /> : null}
          <SettingsModal />
        </div>
      </header>

      {!visibility.hideHistory ? (
        <HistoryDrawer open={historyOpen} onClose={() => setHistoryOpen(false)} />
      ) : null}

      <main className="flex flex-1 flex-col items-center justify-center gap-10 px-4 pb-20">
        {!visibility.hideGreeting ? <GreetingHeadline /> : null}
        {features.spotlight ? (
          <div className="relative z-50 w-full animate-fade-in-up">
            <Spotlight onActiveChange={onSpotlightActiveChange} />
          </div>
        ) : null}

        <div className="flex w-full max-w-4xl flex-col gap-4">
          {features.search ? (
            <div className="animate-fade-in-up [animation-delay:80ms]">
              <SearchBar />
            </div>
          ) : null}
          {features.aiAgent ? (
            <div className="animate-fade-in-up [animation-delay:180ms]">
              <AiAgentBar />
            </div>
          ) : null}
        </div>

        {features.thumbnails ? (
          <section className="w-full max-w-4xl animate-fade-in-up [animation-delay:280ms]">
            <ThumbnailGroupsContainer />
          </section>
        ) : null}
      </main>

      <QuoteCard />

      <BookmarkImportModal />

      {/* Feedback button */}
      <a
        href="https://forms.gle/1toCPanV36W6dkBHA"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 z-50 rounded-full bg-black/40 px-3 py-1.5 text-xs font-medium text-white/80 backdrop-blur-sm transition-colors hover:bg-black/60 hover:text-white"
      >
        Provide feedback on "Oh My Tab" extension
      </a>
    </div>
  );
}

export default App;
