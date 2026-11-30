import type { ShapeName } from "@/types";
import type { Vec3 } from "@/lib/math";
import { sphere } from "./sphere";
import { torus } from "./torus";
import { cube } from "./cube";
import { rings } from "./rings";
import { helix } from "./helix";
import { octa } from "./octa";
import { spiral } from "./spiral";
import { knot } from "./knot";
import { disc } from "./disc";

/** Every shape except "face", which is built from the photo map (see face.ts). */
export type StaticShapeName = Exclude<ShapeName, "face">;

type Generator = (index: number, count: number) => Vec3;

/** ADD A NEW SHAPE: write a generator file, add its name to ShapeName in
 *  src/types/index.ts, then register it here. */
const GENERATORS: Record<StaticShapeName, Generator> = {
  sphere,
  torus,
  cube,
  rings,
  helix,
  octa,
  spiral,
  knot,
  disc,
};

export const STATIC_SHAPES = Object.keys(GENERATORS) as StaticShapeName[];

/** Returns `count` points of the shape as a flat [x,y,z, x,y,z, ...] array. */
export function buildShape(name: StaticShapeName, count: number): Float32Array {
  const out = new Float32Array(count * 3);
  const generate = GENERATORS[name];
  for (let i = 0; i < count; i++) out.set(generate(i, count), i * 3);
  return out;
}
