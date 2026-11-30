import { TAU, rnd, type Vec3 } from "@/lib/math";

/** Torus knot (2,3). */
export function knot(): Vec3 {
  const t = rnd() * TAU;
  const r = Math.cos(3 * t) + 2;
  return [
    r * Math.cos(2 * t) * 0.8 + (rnd() - 0.5) * 0.15,
    r * Math.sin(2 * t) * 0.8 + (rnd() - 0.5) * 0.15,
    -Math.sin(3 * t) * 0.8 + (rnd() - 0.5) * 0.15,
  ];
}
