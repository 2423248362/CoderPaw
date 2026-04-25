import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserSettings } from "../types/settings";
import { DEFAULT_SETTINGS } from "../types/settings";

interface SettingsStore {
  settings: UserSettings;
  isLoaded: boolean;

  updateSettings: (updates: Partial<UserSettings>) => void;
  updatePetSettings: (updates: Partial<UserSettings["petSettings"]>) => void;
  updatePanelSettings: (updates: Partial<UserSettings["panelSettings"]>) => void;
  updatePerceptionSettings: (updates: Partial<UserSettings["perceptionSettings"]>) => void;
  updateApiConfig: (updates: Partial<UserSettings["apiConfig"]>) => void;
  resetSettings: () => void;
  completeFirstLaunch: () => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      settings: DEFAULT_SETTINGS,
      isLoaded: false,

      updateSettings: (updates) =>
        set((state) => ({
          settings: { ...state.settings, ...updates },
        })),

      updatePetSettings: (updates) =>
        set((state) => ({
          settings: {
            ...state.settings,
            petSettings: { ...state.settings.petSettings, ...updates },
          },
        })),

      updatePanelSettings: (updates) =>
        set((state) => ({
          settings: {
            ...state.settings,
            panelSettings: { ...state.settings.panelSettings, ...updates },
          },
        })),

      updatePerceptionSettings: (updates) =>
        set((state) => ({
          settings: {
            ...state.settings,
            perceptionSettings: {
              ...state.settings.perceptionSettings,
              ...updates,
            },
          },
        })),

      updateApiConfig: (updates) =>
        set((state) => ({
          settings: {
            ...state.settings,
            apiConfig: { ...state.settings.apiConfig, ...updates },
          },
        })),

      resetSettings: () => set({ settings: DEFAULT_SETTINGS }),

      completeFirstLaunch: () =>
        set((state) => ({
          settings: { ...state.settings, firstLaunch: false },
        })),
    }),
    {
      name: "coderpet-settings-store",
    }
  )
);
