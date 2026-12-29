"""Compare the carved profile and intermediate angles in neutral lighting."""

import sys

import numpy as np
from bake import raster
from carve import work
from PIL import Image
from survey import camera, project


def preview(model, paint=False):
    p, t, n, uv = [model[k] for k in ("p", "t", "n", "uv")]
    atlas = np.asarray(Image.open("docs/assets/belize.jpg")) if paint else None
    imgs = []
    for i in [0, 2, 4, 6, 1, 3, 5, 7]:
        cam = [i * np.pi / 4, 0.045, 0, 0, 0, 23, 1760]
        ix, b, _ = raster(project(p, cam), t, 675, 900)
        m = ix >= 0
        idx = t[ix[m]]
        v = (n[idx] * b[m, :, None]).sum(1) @ camera(cam)[0].T
        lit = np.clip(v @ [-0.5, 0.5, 0.72], 0, 1)[:, None]
        buf = np.full((900, 675, 3), 213, dtype="uint8")
        if paint:
            q = (uv[idx] * b[m, :, None]).sum(1)
            a, b2 = (q * (len(atlas) - 1)).astype(int).T
            col = atlas[b2, a] * (0.9 + 0.17 * lit)
        else:
            col = (0.54 + 0.46 * lit) * [185, 164, 137]
        buf[m] = np.clip(col, 0, 255)
        imgs.append(buf[110:800, 123:552])
    Image.fromarray(np.vstack([np.hstack(imgs[:4]), np.hstack(imgs[4:])])).save(
        work / ("wood.jpg" if paint else "shape.jpg"), quality=95
    )


if __name__ == "__main__":
    preview(np.load(work / "bird.npz"), len(sys.argv) > 1)
