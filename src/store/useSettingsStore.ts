import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  BackgroundSettings,
  FeatureKey,
  FeatureToggles,
  QuoteFrequency,
  QuoteSettings,
  ThemeMode,
  Thumbnail,
  ThumbnailGroup,
  ThumbnailSettings,
  VisibilitySettings,
} from "@/utilities/types";
import {
  DEFAULT_AI_AGENT_ID,
  DEFAULT_BACKGROUND,
  DEFAULT_FEATURE_TOGGLES,
  DEFAULT_VISIBILITY_SETTINGS,
  DEFAULT_QUOTES,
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
  visibility: VisibilitySettings;
  quotes: QuoteSettings;
  /** True once the first-run onboarding (bookmark import) has been handled. */
  onboarded: boolean;

  setSearchEngine: (id: string) => void;
  setAiAgent: (id: string) => void;
  setTheme: (theme: ThemeMode) => void;

  setThumbnailLayout: (patch: Partial<Pick<ThumbnailSettings, "columns" | "size" | "gap" | "hideAddButton" | "hideNewGroupButton">>) => void;
  addThumbnail: (thumbnail: Thumbnail) => void;
  updateThumbnail: (id: string, patch: Partial<Thumbnail>) => void;
  removeThumbnail: (id: string) => void;

  addGroup: (group: ThumbnailGroup) => void;
  updateGroup: (id: string, patch: Partial<Pick<ThumbnailGroup, "name">>) => void;
  removeGroup: (id: string) => void;
  addThumbnailToGroup: (groupId: string, thumbnail: Thumbnail) => void;
  updateThumbnailInGroup: (groupId: string, id: string, patch: Partial<Thumbnail>) => void;
  removeThumbnailFromGroup: (groupId: string, id: string) => void;

  /**
   * Merges imported ungrouped shortcuts and groups into the existing sets.
   * When `replace` is true, the existing shortcuts/groups are discarded first
   * (used on first-run onboarding so default seeds don't linger).
   */
  importThumbnails: (payload: {
    ungrouped?: Thumbnail[];
    groups?: ThumbnailGroup[];
    replace?: boolean;
  }) => void;
  setOnboarded: (value: boolean) => void;

  setBackground: (patch: Partial<BackgroundSettings>) => void;

  toggleFeature: (feature: FeatureKey, enabled: boolean) => void;
  setVisibility: (patch: Partial<VisibilitySettings>) => void;

  setQuotesHidden: (hidden: boolean) => void;
  setQuotesFrequency: (frequency: QuoteFrequency) => void;

  resetSettings: () => void;
}

export const STORAGE_KEY = "oh-my-tab.settings";

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      searchEngineId: DEFAULT_SEARCH_ENGINE_ID,
      aiAgentId: DEFAULT_AI_AGENT_ID,
      theme: "light",
      thumbnails: DEFAULT_THUMBNAILS,
      background: DEFAULT_BACKGROUND,
      features: DEFAULT_FEATURE_TOGGLES,
      visibility: DEFAULT_VISIBILITY_SETTINGS,
      quotes: DEFAULT_QUOTES,
      onboarded: false,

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

      addGroup: (group) =>
        set((state) => ({
          thumbnails: {
            ...state.thumbnails,
            groups: [...state.thumbnails.groups, group],
          },
        })),

      updateGroup: (id, patch) =>
        set((state) => ({
          thumbnails: {
            ...state.thumbnails,
            groups: state.thumbnails.groups.map((g) =>
              g.id === id ? { ...g, ...patch } : g
            ),
          },
        })),

      removeGroup: (id) =>
        set((state) => ({
          thumbnails: {
            ...state.thumbnails,
            groups: state.thumbnails.groups.filter((g) => g.id !== id),
          },
        })),

      addThumbnailToGroup: (groupId, thumbnail) =>
        set((state) => ({
          thumbnails: {
            ...state.thumbnails,
            groups: state.thumbnails.groups.map((g) =>
              g.id === groupId
                ? { ...g, thumbnails: [...g.thumbnails, thumbnail] }
                : g
            ),
          },
        })),

      updateThumbnailInGroup: (groupId, id, patch) =>
        set((state) => ({
          thumbnails: {
            ...state.thumbnails,
            groups: state.thumbnails.groups.map((g) =>
              g.id === groupId
                ? {
                    ...g,
                    thumbnails: g.thumbnails.map((item) =>
                      item.id === id ? { ...item, ...patch } : item
                    ),
                  }
                : g
            ),
          },
        })),

      removeThumbnailFromGroup: (groupId, id) =>
        set((state) => ({
          thumbnails: {
            ...state.thumbnails,
            groups: state.thumbnails.groups.map((g) =>
              g.id === groupId
                ? { ...g, thumbnails: g.thumbnails.filter((item) => item.id !== id) }
                : g
            ),
          },
        })),

      importThumbnails: ({ ungrouped = [], groups = [], replace = false }) =>
        set((state) => ({
          thumbnails: {
            ...state.thumbnails,
            list: replace ? ungrouped : [...state.thumbnails.list, ...ungrouped],
            groups: replace
              ? groups
              : [...state.thumbnails.groups, ...groups],
          },
        })),

      setOnboarded: (value) => set({ onboarded: value }),

      setBackground: (patch) =>
        set((state) => ({ background: { ...state.background, ...patch } })),

      toggleFeature: (feature, enabled) =>
        set((state) => ({
          features: { ...state.features, [feature]: enabled },
        })),

      setVisibility: (patch) =>
        set((state) => ({
          visibility: { ...state.visibility, ...patch },
        })),

      setQuotesHidden: (hidden) =>
        set((state) => ({ quotes: { ...state.quotes, hidden } })),

      setQuotesFrequency: (frequency) =>
        set((state) => ({ quotes: { ...state.quotes, frequency } })),

      resetSettings: () =>
        set({
          searchEngineId: DEFAULT_SEARCH_ENGINE_ID,
          aiAgentId: DEFAULT_AI_AGENT_ID,
          theme: "light",
          thumbnails: DEFAULT_THUMBNAILS,
          background: DEFAULT_BACKGROUND,
          features: DEFAULT_FEATURE_TOGGLES,
          visibility: DEFAULT_VISIBILITY_SETTINGS,
          quotes: DEFAULT_QUOTES,
          onboarded: true,
        }),
    }),
    {
      name: STORAGE_KEY,
      version: 6,
      migrate: (persisted, version) => {
        const state = persisted as SettingsState;
        if (version < 2 && state?.features) {
          // Seed feature toggles added after v1 (e.g. spotlight) as enabled.
          state.features = { ...DEFAULT_FEATURE_TOGGLES, ...state.features };
        }
        if (version < 3 && state?.thumbnails) {
          // Migrate flat thumbnail list into the new groups model.
          if (!state.thumbnails.groups) {
            const legacyList: Thumbnail[] = state.thumbnails.list ?? [];
            state.thumbnails.groups = legacyList.length
              ? [{ id: "default", name: "Shortcuts", thumbnails: legacyList }]
              : [];
          }
          state.thumbnails.list = [];
        }
        if (version < 4 && state?.thumbnails) {
          // Ungrouped shortcuts are now first-class again. Flatten the
          // auto-seeded default group back into the top-level list so users
          // aren't forced to keep a group. User-created groups are preserved.
          const ts = state.thumbnails;
          if (!Array.isArray(ts.list)) ts.list = [];
          if (!Array.isArray(ts.groups)) ts.groups = [];
          const defaultIndex = ts.groups.findIndex((g) => g.id === "default");
          if (defaultIndex !== -1) {
            const [defaultGroup] = ts.groups.splice(defaultIndex, 1);
            ts.list = [...ts.list, ...(defaultGroup.thumbnails ?? [])];
          }
          // Existing users have already curated their shortcuts — skip onboarding.
          state.onboarded = true;
        }
        if (version < 5 && !state?.quotes) {
          // Seed quote settings added in v5.
          state.quotes = DEFAULT_QUOTES;
        }
        if (version < 6) {
          state.visibility = {
            ...DEFAULT_VISIBILITY_SETTINGS,
            ...(state?.visibility ?? {}),
          };
        }
        return state;
      },
    }
  )
);
