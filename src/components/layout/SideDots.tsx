"use client";

import { SCENE_ORDER } from "@/config/scenes";
import { useSceneStore } from "@/store/sceneStore";

export function SideDots() {
  const index = useSceneStore((s) => s.index);
  const go = useSceneStore((s) => s.go);

  return (
    <nav
      aria-label="Pages"
      className="fixed right-[22px] top-1/2 z-[5] flex -translate-y-1/2 flex-col gap-3 max-md:right-2.5"
    >
      {SCENE_ORDER.map((id, i) => (
        <button
          key={id}
          type="button"
          aria-label={`Go to ${id}`}
          aria-current={i === index}
          onClick={() => go(i)}
          className={`h-2 w-2 cursor-pointer rounded-full p-0 transition ${
            i === index ? "scale-150 bg-accent" : "bg-line"
          }`}
        />
      ))}
    </nav>
  );
}
