"use client";

import dynamic from "next/dynamic";

// WebGL only exists in the browser, so this is never rendered on the server
const SceneCanvas = dynamic(() => import("@/components/canvas/SceneCanvas"), {
  ssr: false,
});

export function CanvasLayer() {
  return <SceneCanvas />;
}
