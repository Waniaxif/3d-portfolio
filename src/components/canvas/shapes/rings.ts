import { TAU, rnd, type Vec3 } from "@/lib/math";

/** Three crossing rings (gyroscope). */
export function rings(i: number): Vec3 {
  const a = rnd() * TAU;
  const c = Math.cos(a) * 2.3;
  const s = Math.sin(a) * 2.3;
  const j = (rnd() - 0.5) * 0.08;
  const ring = i % 3;
  if (ring === 0) return [c, s, j];
  if (ring === 1) return [j, c, s];
  return [c, j, s];
}
