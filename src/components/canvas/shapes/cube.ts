import { rnd, type Vec3 } from "@/lib/math";

/** Random points on the surface of a cube. */
export function cube(): Vec3 {
  const p: Vec3 = [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1];
  const axis = Math.floor(rnd() * 3);
  p[axis] = rnd() < 0.5 ? -1 : 1;
  return [p[0] * 1.8, p[1] * 1.8, p[2] * 1.8];
}
