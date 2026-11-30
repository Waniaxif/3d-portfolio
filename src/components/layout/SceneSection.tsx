import type { ReactNode } from "react";
import type { Side } from "@/types";

interface SceneSectionProps {
  side: Side;
  active: boolean;
  children: ReactNode;
}

/** Full-screen wrapper for one page. Handles side alignment and fade/slide. */
export function SceneSection({ side, active, children }: SceneSectionProps) {
  const align =
    side === "right" ? "items-end text-right" : "items-start text-left";
  const state = active
    ? "translate-y-0 opacity-100"
    : "pointer-events-none translate-y-8 opacity-0";

  return (
    <section
      data-side={side}
      aria-hidden={!active}
      inert={!active}
      className={`group/scene fixed inset-0 z-[2] flex flex-col justify-center px-[8vw] transition-all duration-700 ${align} ${state}`}
    >
      {children}
    </section>
  );
}
