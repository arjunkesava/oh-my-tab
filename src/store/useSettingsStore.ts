import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  BackgroundSettings,
  FeatureKey,
  FeatureToggles,
  ThemeMode,
  Thumbnail,
  ThumbnailSettings,
} from "@/utilities/types";
import {
  DEFAULT_AI_AGENT_ID,
  DEFAULT_BACKGROUND,
  DEFAULT_FEATURE_TOGGLES,
  DEFAULT_SEARCH_ENGINE_ID,
  DEFAULT_THUMBNAILS,
} from "@/utilities/constants";

interface SettingsState {
  searchEngineId: string;
  aiAgentId: string;
  theme: ThemeMode;
  thumbnails: ThumbnailSettings;
  background: BackgroundSettings;
  features: FeatureToggles;

  setSearchEngine: (id: string) => void;
  setAiAgent: (id: string) => void;
  setTheme: (theme: ThemeMode) => void;

  setThumbnailLayout: (patch: Partial<Pick<ThumbnailSettings, "columns" | "size" | "gap">>) => void;
  addThumbnail: (thumbnail: Thumbnail) => void;
  updateThumbnail: (id: string, patch: Partial<Thumbnail>) => void;
  removeThumbnail: (id: string) => void;

  setBackground: (patch: Partial<BackgroundSettings>) => void;

  toggleFeature: (feature: FeatureKey, enabled: boolean) => void;
}

const STORAGE_KEY = "oh-my-tab.settings";

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      searchEngineId: DEFAULT_SEARCH_ENGINE_ID,
      aiAgentId: DEFAULT_AI_AGENT_ID,
      theme: "system",
      thumbnails: DEFAULT_THUMBNAILS,
      background: DEFAULT_BACKGROUND,
      features: DEFAULT_FEATURE_TOGGLES,

      setSearchEngine: (id) => set({ searchEngineId: id }),
      setAiAgent: (id) => set({ aiAgentId: id }),
      setTheme: (theme) => set({ theme }),

      setThumbnailLayout: (patch) =>
        set((state) => ({ thumbnails: { ...state.thumbnails, ...patch } })),

      addThumbnail: (thumbnail) =>
        set((state) => ({
          thumbnails: {
            ...state.thumbnails,
            list: [...state.thumbnails.list, thumbnail],
          },
        })),

      updateThumbnail: (id, patch) =>
        set((state) => ({
          thumbnails: {
            ...state.thumbnails,
            list: state.thumbnails.list.map((item) =>
              item.id === id ? { ...item, ...patch } : item
            ),
          },
        })),

      removeThumbnail: (id) =>
        set((state) => ({
          thumbnails: {
            ...state.thumbnails,
            list: state.thumbnails.list.filter((item) => item.id !== id),
          },
        })),

      setBackground: (patch) =>
        set((state) => ({ background: { ...state.background, ...patch } })),

      toggleFeature: (feature, enabled) =>
        set((state) => ({
          features: { ...state.features, [feature]: enabled },
        })),
    }),
    {
      name: STORAGE_KEY,
      version: 2,
      migrate: (persisted, version) => {
        const state = persisted as SettingsState;
        if (version < 2 && state?.features) {
          // Seed feature toggles added after v1 (e.g. spotlight) as enabled.
          state.features = { ...DEFAULT_FEATURE_TOGGLES, ...state.features };
        }
        return state;
      },
    }
  )
);
