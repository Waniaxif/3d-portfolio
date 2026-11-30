import { TAU, rnd, type Vec3 } from "@/lib/math";

/** Cone-shaped spiral that narrows toward the top. */
export function spiral(): Vec3 {
  const t = rnd();
  const a = t * TAU * 3;
  const r = (1 - t) * 2.3 + 0.1;
  return [
    Math.cos(a) * r + (rnd() - 0.5) * 0.1,
    (t - 0.5) * -4.2,
    Math.sin(a) * r + (rnd() - 0.5) * 0.1,
  ];
}
