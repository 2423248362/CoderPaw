import { create } from "zustand";

export type PanelTab = "home" | "tools" | "tasks" | "memory" | "settings";

interface PanelStore {
  isOpen: boolean;
  searchQuery: string;
  selectedText: string | null;
  activeTab: PanelTab;
  searchHistory: string[];
  isPerceptionActive: boolean;
  perceptionResultId: string | null;

  openPanel: () => void;
  closePanel: () => void;
  togglePanel: () => void;
  setSearchQuery: (query: string) => void;
  setSelectedText: (text: string | null) => void;
  setActiveTab: (tab: PanelTab) => void;
  addToSearchHistory: (query: string) => void;
  clearSearchHistory: () => void;
  setPerceptionActive: (v: boolean) => void;
  setPerceptionResultId: (id: string | null) => void;
}

export const usePanelStore = create<PanelStore>()((set, get) => ({
  isOpen: false,
  searchQuery: "",
  selectedText: null,
  activeTab: "home",
  searchHistory: [],
  isPerceptionActive: false,
  perceptionResultId: null,

  openPanel: () => set({ isOpen: true }),

  closePanel: () =>
    set({
      isOpen: false,
      searchQuery: "",
      selectedText: null,
    }),

  togglePanel: () => {
    const isOpen = get().isOpen;
    if (isOpen) {
      set({ isOpen: false, searchQuery: "" });
    } else {
      set({ isOpen: true });
    }
  },

  setSearchQuery: (query) => set({ searchQuery: query }),

  setSelectedText: (text) => set({ selectedText: text }),

  setActiveTab: (tab) => set({ activeTab: tab }),

  addToSearchHistory: (query) => {
    const history = get().searchHistory.filter((q) => q !== query);
    const newHistory = [query, ...history].slice(0, 20);
    set({ searchHistory: newHistory });
  },

  clearSearchHistory: () => set({ searchHistory: [] }),

  setPerceptionActive: (v) => set({ isPerceptionActive: v }),

  setPerceptionResultId: (id) => set({ perceptionResultId: id }),
}));
