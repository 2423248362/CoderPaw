import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PetEmotion, PetPosition } from "../types/pet";

interface PetStore {
  id: string;
  name: string;
  position: PetPosition;
  emotion: PetEmotion;
  isPerceiving: boolean;
  bubbleMessage: string | null;
  bubbleVisible: boolean;
  bubbleTimeout?: ReturnType<typeof setTimeout>;
  isDragging: boolean;
  experience: number;
  level: number;
  isInitialized: boolean;

  setPosition: (pos: PetPosition) => void;
  setEmotion: (emotion: PetEmotion) => void;
  setPerceiving: (v: boolean) => void;
  showBubble: (msg: string, duration?: number) => void;
  hideBubble: () => void;
  setDragging: (v: boolean) => void;
  addExperience: (amount: number) => void;
  initializePet: (name: string) => void;
  resetPet: () => void;
}

const DEFAULT_POSITION: PetPosition = { x: 100, y: 100 };

export const usePetStore = create<PetStore>()(
  persist(
    (set, get) => ({
      id: "pet-default",
      name: "小P",
      position: DEFAULT_POSITION,
      emotion: "calm",
      isPerceiving: false,
      bubbleMessage: null,
      bubbleVisible: false,
      isDragging: false,
      experience: 0,
      level: 1,
      isInitialized: false,

      setPosition: (pos) => set({ position: pos }),

      setEmotion: (emotion) => set({ emotion }),

      setPerceiving: (v) => set({ isPerceiving: v }),

      showBubble: (msg, duration = 3000) => {
        const existing = get().bubbleTimeout;
        if (existing) clearTimeout(existing);

        set({ bubbleMessage: msg, bubbleVisible: true });

        const timeout = setTimeout(() => {
          set({ bubbleVisible: false, bubbleMessage: null });
        }, duration);

        set({ bubbleTimeout: timeout });
      },

      hideBubble: () => {
        const existing = get().bubbleTimeout;
        if (existing) clearTimeout(existing);
        set({ bubbleVisible: false, bubbleMessage: null });
      },

      setDragging: (v) => set({ isDragging: v }),

      addExperience: (amount) => {
        const current = get();
        const newExp = current.experience + amount;
        const newLevel = Math.floor(newExp / 100) + 1;
        set({ experience: newExp, level: newLevel });
      },

      initializePet: (name) =>
        set({
          name,
          isInitialized: true,
          emotion: "calm",
          position: DEFAULT_POSITION,
        }),

      resetPet: () =>
        set({
          id: "pet-default",
          name: "小P",
          position: DEFAULT_POSITION,
          emotion: "calm",
          isPerceiving: false,
          bubbleMessage: null,
          bubbleVisible: false,
          isDragging: false,
          experience: 0,
          level: 1,
          isInitialized: false,
        }),
    }),
    {
      name: "coderpet-pet-store",
      partialize: (state) => ({
        id: state.id,
        name: state.name,
        position: state.position,
        experience: state.experience,
        level: state.level,
        isInitialized: state.isInitialized,
      }),
    }
  )
);
