import type { BufferGeometry } from "three";
import type { ShapeName } from "@/types";
import { rnd } from "@/lib/math";
import { buildShape, STATIC_SHAPES } from "@/components/canvas/shapes";
import type { HeadData } from "@/components/canvas/shapes/face";

/** All the typed arrays that describe the particles. */
export interface ParticleData {
  count: number;
  /** current position of every particle (changes every frame) */
  positions: Float32Array;
  /** brightness used for face shading */
  tones: Float32Array;
  /** random number per particle */
  seeds: Float32Array;
  /** surface direction per particle (face only) */
  normals: Float32Array;
  /** how fast each particle moves toward its target */
  speeds: Float32Array;
  /** target positions for every shape */
  shapes: Record<ShapeName, Float32Array>;
}

export function createParticleData(
  count: number,
  start: ShapeName,
): ParticleData {
  const built = {} as Record<ShapeName, Float32Array>;
  for (const name of STATIC_SHAPES) built[name] = buildShape(name, count);
  // until the photo has loaded, the face is shown as a sphere
  built.face = built.sphere.slice();

  const tones = new Float32Array(count).fill(0.7);
  const seeds = new Float32Array(count);
  const speeds = new Float32Array(count);
  const normals = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    seeds[i] = rnd();
    speeds[i] = 0.025 + rnd() * 0.06;
    normals[i * 3 + 2] = 1;
  }

  return {
    count,
    positions: built[start].slice(),
    tones,
    seeds,
    normals,
    speeds,
    shapes: built,
  };
}

/** Swaps the placeholder sphere for the real head once the photo map is ready. */
export function applyHead(
  data: ParticleData,
  head: HeadData,
  geometry: BufferGeometry,
) {
  data.shapes.face.set(head.positions);
  data.tones.set(head.tones);
  data.normals.set(head.normals);
  geometry.attributes.aTone.needsUpdate = true;
  geometry.attributes.aNormal.needsUpdate = true;
}

/** Moves every particle a little toward the target shape. Called every frame. */
export function stepParticles(
  data: ParticleData,
  target: Float32Array,
  k: number,
) {
  const { positions, speeds } = data;
  for (let i = 0; i < positions.length; i++) {
    positions[i] +=
      (target[i] - positions[i]) * Math.min(1, speeds[(i / 3) | 0] * k);
  }
}
