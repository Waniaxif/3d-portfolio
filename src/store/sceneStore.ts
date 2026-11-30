import { create } from "zustand";
import { SCENE_ORDER } from "@/config/scenes";

interface SceneState {
  /** index of the active page inside SCENE_ORDER */
  index: number;
  /** true while a transition is running (blocks fast repeated scrolling) */
  locked: boolean;
  aboutOpen: boolean;
  go: (index: number) => void;
  next: () => void;
  prev: () => void;
  setAbout: (open: boolean) => void;
}

const LOCK_MS = 800;

export const useSceneStore = create<SceneState>()((set, get) => ({
  index: 0,
  locked: false,
  aboutOpen: false,
  go: (target) => {
    const { index, locked } = get();
    if (locked || target === index) return;
    if (target < 0 || target >= SCENE_ORDER.length) return;
    set({ index: target, locked: true });
    setTimeout(() => set({ locked: false }), LOCK_MS);
  },
  next: () => get().go(get().index + 1),
  prev: () => get().go(get().index - 1),
  setAbout: (open) => set({ aboutOpen: open }),
}));
