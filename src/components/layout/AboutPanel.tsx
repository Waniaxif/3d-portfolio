"use client";

import { useEffect } from "react";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { useSceneStore } from "@/store/sceneStore";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

/** Bottom "About me" bar + the full-screen panel that slides up. */
export function AboutPanel() {
  const open = useSceneStore((s) => s.aboutOpen);
  const setAbout = useSceneStore((s) => s.setAbout);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbout(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setAbout]);

  return (
    <>
      <button
        type="button"
        onClick={() => setAbout(true)}
        className="fixed inset-x-0 bottom-0 z-[5] cursor-pointer p-[18px] pb-[calc(18px+env(safe-area-inset-bottom))] text-center text-xs uppercase tracking-[.2em] text-mute transition-colors hover:text-fg"
      >
        About me ↓
      </button>

      <aside
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-[8] overflow-y-auto bg-bg/95 px-[8vw] py-[12vh] transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <h2 className="text-[clamp(36px,7vw,90px)] font-bold tracking-[-0.03em]">
          ABOUT ME
        </h2>
        <p className="mt-4 max-w-[560px] leading-relaxed text-mute">
          {profile.about}
        </p>
        <div className="mt-8 grid max-w-[1000px] gap-8 sm:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <h3 className="mb-3 text-[13px] uppercase tracking-[.14em] text-accent">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </div>
            </div>
          ))}
        </div>
        <Button onClick={() => setAbout(false)}>Back to presentation</Button>
      </aside>
    </>
  );
}
