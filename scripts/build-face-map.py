"""
Turns a portrait photo into public/textures/face-map.jpg (the map the 3D head is built from).

Setup (once):   pip install pillow numpy scipy
Run:            python scripts/build-face-map.py path/to/your-photo.jpg

If you use a different photo, adjust CROP so it frames the head and a little of the
shoulders: (left, top, right, bottom) in pixels of the original photo.
The cut-out assumes a plain, dark, blue-green background behind you.
"""
import io
import sys
import numpy as np
from PIL import Image, ImageFilter, ImageOps
from scipy.ndimage import distance_transform_edt, gaussian_filter

CROP = (270, 45, 570, 505)   # left, top, right, bottom (for the 800x800 photo used in the prototype)
W, H = 150, 230              # map resolution (keep the same aspect ratio as CROP)
OUT = "public/textures/face-map.jpg"

if len(sys.argv) < 2:
    sys.exit("Usage: python scripts/build-face-map.py path/to/photo.jpg")

im = Image.open(sys.argv[1]).convert("RGB")
a = np.asarray(im).astype(float)

# foreground = warm / neutral pixels (skin, hair, beard, shirt); the teal background is dropped
fg = (a[..., 0] >= a[..., 1] - 3).astype("uint8") * 255
mask_img = (
    Image.fromarray(fg)
    .filter(ImageFilter.MedianFilter(7))
    .filter(ImageFilter.MaxFilter(5))
    .filter(ImageFilter.MinFilter(5))
)
mask = (np.asarray(mask_img.crop(CROP).resize((W, H), Image.LANCZOS)).astype(float) / 255 > 0.5).astype(float)

gray = ImageOps.autocontrast(im.convert("L").crop(CROP), cutoff=1).resize((W, H), Image.LANCZOS)
L = np.asarray(gray).astype(float) / 255

rows = np.arange(H)[:, None] / H * np.ones((1, W))
Lc = np.where(rows > 0.78, np.minimum(L, 0.5), L)            # tame the bright shirt

# tone: local contrast brings out eyes, brows, lips and hair texture
Ln = np.clip(0.5 + (Lc - gaussian_filter(Lc, 9)) * 2.6, 0, 1)
tone = np.clip(0.5 * Lc + 0.5 * Ln, 0, 1) ** 1.1
fine = np.clip(Lc - gaussian_filter(Lc, 1.6), 0, 1)
gx = np.abs(np.gradient(Lc, axis=1))
gy = np.abs(np.gradient(Lc, axis=0))
edge = np.clip((gx + gy) * 5, 0, 1)

eroded = np.asarray(Image.fromarray((mask * 255).astype("uint8")).filter(ImageFilter.MinFilter(5))).astype(float) / 255
rim5 = mask * (1 - eroded)
fade = np.clip((0.99 - rows) / 0.17, 0, 1) ** 1.3             # shoulders dissolve at the bottom

density = np.clip(0.18 + 0.95 * tone**1.4 + 2.0 * fine + 0.4 * edge + 0.55 * rim5, 0, 1) * mask * fade
relief = np.clip(gaussian_filter(Lc, 4), 0, 1)

# volume maps: dome depth from the distance to the silhouette edge, plus an edge band
dist = distance_transform_edt(mask > 0.5)
dome = gaussian_filter(np.clip(dist / 52.0, 0, 1), 1.5) * mask
dome = np.sqrt(np.clip(1 - (1 - dome) ** 2, 0, 1))
rim = np.clip(1 - dist / 10.0, 0, 1) * mask
coverage = mask * fade

top = np.stack([density, relief, tone], -1)
bottom = np.stack([coverage, dome, rim], -1)
out = Image.fromarray((np.concatenate([top, bottom], 0) * 255).astype("uint8"))
buf = io.BytesIO()
out.save(buf, "JPEG", quality=90, subsampling=0)
open(OUT, "wb").write(buf.getvalue())
print(f"Saved {OUT} ({len(buf.getvalue()) // 1024} KB)")