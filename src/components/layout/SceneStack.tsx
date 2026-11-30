"use client";

import { SCENE_ORDER, SCENES } from "@/config/scenes";
import { useSceneNavigation } from "@/hooks/useSceneNavigation";
import { useSceneStore } from "@/store/sceneStore";
import { SceneSection } from "@/components/layout/SceneSection";
import { SideDots } from "@/components/layout/SideDots";
import { TopBar } from "@/components/layout/TopBar";
import { AboutPanel } from "@/components/layout/AboutPanel";

/** Renders every page in SCENE_ORDER and the fixed navigation UI. */
export function SceneStack() {
  const index = useSceneStore((s) => s.index);
  useSceneNavigation();

  return (
    <>
      <TopBar />
      {SCENE_ORDER.map((id, i) => {
        const { Component } = SCENES[id];
        return (
          <SceneSection
            key={id}
            side={i % 2 === 0 ? "left" : "right"}
            active={i === index}
          >
            <Component />
          </SceneSection>
        );
      })}
      <SideDots />
      <AboutPanel />
    </>
  );
}
