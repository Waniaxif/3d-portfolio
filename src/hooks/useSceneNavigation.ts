"use client";

import { useEffect } from "react";
import { useSceneStore } from "@/store/sceneStore";

const WHEEL_THRESHOLD = 20;
const SWIPE_THRESHOLD = 40;

/** Wheel, arrow keys and touch swipe move between pages. */
export function useSceneNavigation() {
  useEffect(() => {
    const { next, prev } = useSceneStore.getState();
    const aboutOpen = () => useSceneStore.getState().aboutOpen;
    let startY = 0;

    const onWheel = (e: WheelEvent) => {
      if (aboutOpen() || Math.abs(e.deltaY) < WHEEL_THRESHOLD) return;
      if (e.deltaY > 0) next();
      else prev();
    };

    const onKey = (e: KeyboardEvent) => {
      if (aboutOpen()) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") next();
      if (e.key === "ArrowUp" || e.key === "PageUp") prev();
    };

    const onTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (aboutOpen()) return;
      const delta = startY - e.changedTouches[0].clientY;
      if (Math.abs(delta) < SWIPE_THRESHOLD) return;
      if (delta > 0) next();
      else prev();
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);
}
