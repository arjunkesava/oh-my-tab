import { useEffect } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { BackgroundLayer } from "@/features/background/BackgroundLayer";
import { SearchBar } from "@/features/search/SearchBar";
import { AiAgentBar } from "@/features/ai-agent/AiAgentBar";
import { ThumbnailGrid } from "@/features/thumbnails/ThumbnailGrid";
import { SettingsModal } from "@/features/settings/SettingsModal";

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

function App() {
  const features = useSettingsStore((state) => state.features);
  useTheme();

  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <BackgroundLayer />

      <header className="flex justify-end p-4 animate-fade-in">
        <SettingsModal />
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-10 px-4 pb-20">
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
            <ThumbnailGrid />
          </section>
        ) : null}
      </main>
    </div>
  );
}

export default App;
