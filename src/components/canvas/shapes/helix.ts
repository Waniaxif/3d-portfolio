import { rnd, type Vec3 } from "@/lib/math";

/** Double helix with rungs between the two strands. */
export function helix(): Vec3 {
  const t = (rnd() * 2 - 1) * 2.6;
  const a = t * 2.2;
  if (rnd() < 0.2) {
    const f = 1 - 2 * rnd();
    return [Math.cos(a) * 1.3 * f, t * 1.1, Math.sin(a) * 1.3 * f];
  }
  const strand = rnd() < 0.5 ? 0 : Math.PI;
  return [
    Math.cos(a + strand) * 1.3 + (rnd() - 0.5) * 0.12,
    t * 1.1,
    Math.sin(a + strand) * 1.3 + (rnd() - 0.5) * 0.12,
  ];
}
