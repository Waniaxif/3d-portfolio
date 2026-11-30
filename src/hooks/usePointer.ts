"use client";

import { useEffect, useRef } from "react";

export interface PointerState {
  /** -0.5 (left) to 0.5 (right) */
  x: number;
  /** -0.5 (top) to 0.5 (bottom) */
  y: number;
  /** becomes true after the first mouse or touch movement */
  moved: boolean;
}

/** Tracks the pointer without re-rendering. Read `.current` inside useFrame. */
export function usePointer() {
  const state = useRef<PointerState>({ x: 0, y: 0, moved: false });

  useEffect(() => {
    const update = (clientX: number, clientY: number) => {
      state.current.x = clientX / window.innerWidth - 0.5;
      state.current.y = clientY / window.innerHeight - 0.5;
      state.current.moved = true;
    };
    const onMouse = (e: MouseEvent) => update(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) =>
      update(e.touches[0].clientX, e.touches[0].clientY);

    window.addEventListener("mousemove", onMouse);
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  return state;
}
