import { TAU, rnd, type Vec3 } from "@/lib/math";

export function torus(): Vec3 {
  const u = rnd() * TAU;
  const v = rnd() * TAU;
  const ring = 2 + 0.7 * Math.cos(v);
  return [ring * Math.cos(u), 0.7 * Math.sin(v), ring * Math.sin(u)];
}
