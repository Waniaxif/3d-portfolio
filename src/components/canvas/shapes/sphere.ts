import { type Vec3 } from "@/lib/math";

/** Evenly spread points on a sphere (golden-angle spiral). */
export function sphere(i: number, n: number): Vec3 {
  const y = 1 - (i / (n - 1)) * 2;
  const r = Math.sqrt(1 - y * y);
  const t = i * 2.4;
  return [Math.cos(t) * r * 2.2, y * 2.2, Math.sin(t) * r * 2.2];
}
