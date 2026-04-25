import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import { format } from "date-fns";
import type {
  MemoryEntry,
  MemoryDimension,
  UserProfile,
  MemorySearchResult,
} from "../types/memory";

interface MemoryStore {
  memories: MemoryEntry[];
  userProfile: UserProfile | null;
  searchQuery: string;
  isSearching: boolean;

  addMemory: (
    entry: Omit<MemoryEntry, "id" | "createdAt" | "updatedAt" | "lastAccessedAt" | "accessCount">
  ) => void;
  updateMemory: (id: string, updates: Partial<MemoryEntry>) => void;
  deleteMemory: (id: string) => void;
  pinMemory: (id: string) => void;
  searchMemories: (query: string) => MemorySearchResult[];
  getMemoriesByDimension: (dimension: MemoryDimension) => MemoryEntry[];
  setUserProfile: (profile: UserProfile) => void;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
  recordAccess: (id: string) => void;
  getRecentMemories: (limit?: number) => MemoryEntry[];
  clearAllMemories: () => void;
  setSearchQuery: (query: string) => void;
  setIsSearching: (v: boolean) => void;
}

export const useMemoryStore = create<MemoryStore>()(
  persist(
    (set, get) => ({
      memories: [],
      userProfile: null,
      searchQuery: "",
      isSearching: false,

      addMemory: (entryData) => {
        const now = format(new Date(), "yyyy-MM-dd'T'HH:mm:ss");
        const entry: MemoryEntry = {
          ...entryData,
          id: uuidv4(),
          createdAt: now,
          updatedAt: now,
          lastAccessedAt: now,
          accessCount: 0,
        };
        set((state) => ({ memories: [...state.memories, entry] }));
      },

      updateMemory: (id, updates) => {
        set((state) => ({
          memories: state.memories.map((m) =>
            m.id === id
              ? {
                  ...m,
                  ...updates,
                  updatedAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
                }
              : m
          ),
        }));
      },

      deleteMemory: (id) => {
        set((state) => ({
          memories: state.memories.filter((m) => m.id !== id),
        }));
      },

      pinMemory: (id) => {
        set((state) => ({
          memories: state.memories.map((m) =>
            m.id === id ? { ...m, isPinned: !m.isPinned } : m
          ),
        }));
      },

      searchMemories: (query) => {
        if (!query.trim()) return [];
        const lowerQuery = query.toLowerCase();
        const { memories } = get();

        return memories
          .map((entry) => {
            const contentMatch = entry.content.toLowerCase().includes(lowerQuery);
            const summaryMatch = entry.summary.toLowerCase().includes(lowerQuery);
            const tagMatch = entry.tags.some((t) => t.toLowerCase().includes(lowerQuery));
            const score = contentMatch ? 1 : summaryMatch ? 0.7 : tagMatch ? 0.5 : 0;
            return { entry, score };
          })
          .filter((r) => r.score > 0)
          .sort((a, b) => b.score - a.score);
      },

      getMemoriesByDimension: (dimension) => {
        return get().memories.filter((m) => m.dimension === dimension);
      },

      setUserProfile: (profile) => set({ userProfile: profile }),

      updateUserProfile: (updates) => {
        set((state) => ({
          userProfile: state.userProfile
            ? {
                ...state.userProfile,
                ...updates,
                updatedAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
              }
            : null,
        }));
      },

      recordAccess: (id) => {
        set((state) => ({
          memories: state.memories.map((m) =>
            m.id === id
              ? {
                  ...m,
                  accessCount: m.accessCount + 1,
                  lastAccessedAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
                }
              : m
          ),
        }));
      },

      getRecentMemories: (limit = 10) => {
        return [...get().memories]
          .sort((a, b) => new Date(b.lastAccessedAt).getTime() - new Date(a.lastAccessedAt).getTime())
          .slice(0, limit);
      },

      clearAllMemories: () => set({ memories: [] }),

      setSearchQuery: (query) => set({ searchQuery: query }),

      setIsSearching: (v) => set({ isSearching: v }),
    }),
    {
      name: "coderpet-memory-store",
      partialize: (state) => ({
        memories: state.memories,
        userProfile: state.userProfile,
      }),
    }
  )
);
