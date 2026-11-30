import { rnd } from "@/lib/math";

/**
 * The face map is one JPEG made by scripts/build-face-map.py.
 * Top half    : R = particle density, G = relief, B = tone (brightness)
 * Bottom half : R = coverage,         G = dome depth, B = rim (edge band)
 */
export interface FaceMap {
  width: number;
  height: number;
  data: Uint8ClampedArray;
}

export interface HeadData {
  positions: Float32Array;
  tones: Float32Array;
  normals: Float32Array;
}

const WIDTH = 3.0; // head width in 3D units
const HEIGHT = 4.6; // head height in 3D units
const FRONT_DEPTH = 1.5;
const BACK_DEPTH = 1.7;
const FRONT_COUNT_SHARE = 0.57; // share of particles used for the photo (front)

export function loadFaceMap(url: string): Promise<FaceMap> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("2D canvas is not available"));
        return;
      }
      ctx.drawImage(img, 0, 0);
      const d = ctx.getImageData(0, 0, img.width, img.height);
      resolve({ width: d.width, height: d.height, data: d.data });
    };
    img.onerror = () => reject(new Error(`Could not load ${url}`));
    img.src = url;
  });
}

interface Cdf {
  cells: number[];
  cumulative: number[];
  total: number;
}

/** Turns a weight per pixel into a table we can sample from. */
function buildCdf(
  w: number,
  h: number,
  weightAt: (c: number, r: number) => number,
): Cdf {
  const cells: number[] = [];
  const cumulative: number[] = [];
  let total = 0;
  for (let k = 0; k < w * h; k++) {
    const weight = weightAt(k % w, Math.floor(k / w));
    if (weight > 0) {
      total += weight;
      cells.push(k);
      cumulative.push(total);
    }
  }
  return { cells, cumulative, total };
}

function pick(cdf: Cdf): number {
  const q = rnd() * cdf.total;
  let lo = 0;
  let hi = cdf.cumulative.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (cdf.cumulative[mid] < q) lo = mid + 1;
    else hi = mid;
  }
  return cdf.cells[lo];
}

/** Builds a full 3D head: photo on the front, hair-covered back and sides. */
export function buildHead(map: FaceMap, count: number): HeadData {
  const W = map.width;
  const H = map.height / 2;
  const px = (c: number, r: number, ch: number) =>
    map.data[(r * W + c) * 4 + ch] / 255;

  const front = buildCdf(W, H, (c, r) => {
    const w = px(c, r, 0);
    return w > 0.04 ? Math.pow(w, 1.6) + 0.02 : 0;
  });
  const shell = buildCdf(W, H, (c, r) => {
    const cover = px(c, r + H, 0);
    const rim = px(c, r + H, 2);
    return cover > 0.04 ? cover * (0.25 + 5 * rim * rim) : 0;
  });

  const positions = new Float32Array(count * 3);
  const tones = new Float32Array(count);
  const normals = new Float32Array(count * 3);
  const frontCount = Math.floor(count * FRONT_COUNT_SHARE);

  for (let i = 0; i < count; i++) {
    const isShell = i >= frontCount;
    const k = pick(isShell ? shell : front);
    const gx = k % W;
    const gy = Math.floor(k / W);

    const x = ((gx + rnd()) / W - 0.5) * WIDTH;
    const y = -((gy + rnd()) / H - 0.5) * HEIGHT;
    const dome = px(gx, gy + H, 1);
    const photoTone = px(gx, gy, 2);
    const relief = px(gx, gy, 1);

    let z: number;
    let tone: number;
    if (!isShell) {
      z = dome * FRONT_DEPTH + (relief - 0.45) * 0.6 * dome;
      tone = photoTone;
    } else {
      const rim = px(gx, gy + H, 2);
      const wall = rnd() < rim;
      const frontSide = !wall && rnd() < 0.3 && dome < 0.75;
      const zFront = dome * FRONT_DEPTH;
      const zBack = -dome * BACK_DEPTH;
      z = wall ? zBack + (zFront - zBack) * rnd() : frontSide ? zFront : zBack;
      const strand = 0.5 + 0.5 * Math.sin(x * 9 + Math.sin(y * 3.1) * 1.7);
      const usePhoto = frontSide || (wall && dome < 0.4 && rnd() < 0.5);
      tone = usePhoto
        ? photoTone
        : 0.1 + 0.2 * strand + 0.14 * rnd() + (y < -1.7 ? 0.22 : 0);
    }
    z += (rnd() - 0.5) * 0.03;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    tones[i] = tone;

    // approximate surface direction (used to hide particles facing away)
    const nx = x / 2.25;
    const ny = (y / 5.29) * 0.6;
    const nz = z / 2.9;
    const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    normals[i * 3] = nx / len;
    normals[i * 3 + 1] = ny / len;
    normals[i * 3 + 2] = nz / len;
  }

  return { positions, tones, normals };
}
