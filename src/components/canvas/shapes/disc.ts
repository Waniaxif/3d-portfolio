import { TAU, rnd, type Vec3 } from "@/lib/math";

/** Flat galaxy-like disc. */
export function disc(): Vec3 {
  const a = rnd() * TAU;
  const d = Math.sqrt(rnd()) * 3;
  return [Math.cos(a) * d, (rnd() - 0.5) * 0.3, Math.sin(a) * d];
}
