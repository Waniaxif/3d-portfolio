"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE_ORDER, SCENES } from "@/config/scenes";
import { useSceneStore } from "@/store/sceneStore";
import { useFaceMap } from "@/hooks/useFaceMap";
import { usePointer } from "@/hooks/usePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { applyHead, createParticleData, stepParticles } from "@/lib/particles";
import { TAU } from "@/lib/math";
import { vertexShader } from "@/shaders/particle.vert";
import { fragmentShader } from "@/shaders/particle.frag";

const SHAPE_OFFSET_X = 1.9; // how far the shape sits from the center on wide screens

/** All particles: morphs between shapes and follows the active page. */
export function ParticleField({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const motion = useRef({ sx: 0, sy: 0, yaw: 0, gainY: 0, gainX: 0.45 });

  const pointer = usePointer();
  const reducedMotion = useReducedMotion();
  const head = useFaceMap(count);

  const startShape = SCENES[SCENE_ORDER[0]].shape;
  const data = useMemo(
    () => createParticleData(count, startShape),
    [count, startShape],
  );
  const colors = useMemo(
    () => SCENE_ORDER.map((id) => new THREE.Color(SCENES[id].color)),
    [],
  );
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPx: { value: 1 },
      uSize: { value: 5.5 },
      uFace: { value: 1 },
      uOpacity: { value: 0.95 },
      uColor: { value: new THREE.Color(SCENES[SCENE_ORDER[0]].color) },
    }),
    [],
  );

  // when the photo map is ready, replace the placeholder sphere with the real head
  useEffect(() => {
    if (head && geometryRef.current) applyHead(data, head, geometryRef.current);
  }, [head, data]);

  useFrame((state, delta) => {
    const points = pointsRef.current;
    const material = materialRef.current;
    if (!points || !material) return;

    const k = Math.min(delta * 60, 3); // keeps speed the same on 60 / 120 Hz screens
    const index = useSceneStore.getState().index;
    const scene = SCENES[SCENE_ORDER[index]];
    const isFace = scene.shape === "face";
    const target = data.shapes[scene.shape];

    // 1. move every particle toward its target position
    stepParticles(data, target, k);
    points.geometry.attributes.position.needsUpdate = true;

    // 2. shader values
    const u = material.uniforms;
    u.uTime.value = state.clock.elapsedTime;
    u.uPx.value = state.gl.getPixelRatio();
    (u.uColor.value as THREE.Color).lerp(colors[index], Math.min(1, 0.04 * k));
    u.uFace.value += ((isFace ? 1 : 0) - u.uFace.value) * Math.min(1, 0.05 * k);

    // 3. rotation: the face turns with the mouse, other shapes spin slowly
    const m = motion.current;
    const p = pointer.current;
    m.sx += (p.x - m.sx) * 0.06 * k;
    m.sy += (p.y - m.sy) * 0.06 * k;
    m.gainY += ((isFace ? 0 : 1.2) - m.gainY) * 0.05 * k;
    m.gainX += ((isFace ? 0.45 : 0.8) - m.gainX) * 0.05 * k;

    if (isFace) {
      m.yaw = ((((m.yaw + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
      const sway = Math.sin(state.clock.elapsedTime * 0.55) * 0.5;
      const goal = reducedMotion ? 0 : p.moved ? m.sx * 2.4 : sway;
      m.yaw += (goal - m.yaw) * 0.05 * k;
    } else if (!reducedMotion) {
      m.yaw += delta * 0.15;
    }
    points.rotation.y = m.yaw + m.sx * m.gainY;
    points.rotation.x = m.sy * m.gainX;

    // 4. sit on the opposite side from the text (centered on small screens)
    const wide = state.size.width >= 700;
    const side = wide
      ? index % 2 === 0
        ? SHAPE_OFFSET_X
        : -SHAPE_OFFSET_X
      : 0;
    points.position.x += (side - points.position.x) * 0.05 * k;
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute
          attach="attributes-position"
          args={[data.positions, 3]}
        />
        <bufferAttribute attach="attributes-aTone" args={[data.tones, 1]} />
        <bufferAttribute attach="attributes-aSeed" args={[data.seeds, 1]} />
        <bufferAttribute attach="attributes-aNormal" args={[data.normals, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
