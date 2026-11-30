import { rnd, type Vec3 } from "@/lib/math";

/** Surface of an octahedron (crystal). */
export function octa(): Vec3 {
  const a = rnd();
  const b = rnd() * (1 - a);
  const c = 1 - a - b;
  const sign = () => (rnd() < 0.5 ? -1 : 1);
  return [sign() * a * 3, sign() * b * 3, sign() * c * 3];
}
