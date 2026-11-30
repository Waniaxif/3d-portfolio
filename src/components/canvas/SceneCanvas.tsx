"use client";

import { Canvas } from "@react-three/fiber";
import { ParticleField } from "@/components/canvas/ParticleField";
import { useParticleCount } from "@/hooks/useParticleCount";

/** The 3D layer: fixed behind all page content. */
export default function SceneCanvas() {
  const count = useParticleCount();

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 55, near: 0.1, far: 100 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ParticleField count={count} />
      </Canvas>
    </div>
  );
}
