"""Render from the same sides as the reference photographs."""

import sys

import numpy as np
from bake import raster
from carve import work
from PIL import Image
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import connected_components


def preview(model, paint=False):
    p, t, n, uv = [model[k] for k in ("p", "t", "n", "uv")]
    unique, mapping = np.unique(p, axis=0, return_inverse=True)
    f = mapping.reshape(-1)[t]
    edges = np.concatenate([f[:, [i, (i + 1) % 3]] for i in range(3)])
    graph = csr_matrix((np.ones(len(edges)), edges.T), shape=(len(unique), len(unique)))
    count, labels = connected_components(graph, directed=False)
    e, c = np.unique(np.sort(edges, axis=1), axis=0, return_counts=True)
    print(
        "components",
        count,
        "Euler",
        len(unique) - len(e) + len(f),
        "bad edges",
        np.sum(c != 2),
        "extents",
        np.ptp(p, axis=0),
    )
    if count > 1:
        for k in range(min(8, count)):
            print(k, unique[labels == k].min(0), unique[labels == k].max(0))
    tex = np.asarray(Image.open("docs/assets/hawaii.jpg")) if paint else None
    ims = []
    for deg, tilt, w, h, dist in [
        (0, 90, 792, 550, 600),
        (180, 12, 792, 360, 27),
        (0, 22, 792, 400, 26),
        (-90, 9, 792, 400, 27),
        (90, 10, 792, 400, 25),
        (-46, 17, 792, 400, 24),
        (143, 19, 792, 400, 24),
        (0, -80, 792, 550, 200),
    ]:
        az, el = np.radians([deg, tilt])
        s, c = np.sin(az), np.cos(az)
        l, r = np.sin(el), np.cos(el)
        frame = np.array([[c, 0, -s], [s * l, -r, l * c], [-s * r, -l, -r * c]])
        pts = (p - [0, 1.97, 0]) @ frame.T
        pts[:, 2] += dist
        pts[:, :2] *= 60 * dist / pts[:, 2, None]
        pts[:, :2] += [w / 2, h / 2]
        ix, b, z = raster(pts, t, w, h)
        mask = ix >= 0
        idx = t[ix[mask]]
        normals = (n[idx] * b[mask, :, None]).sum(1) @ frame.T
        light = np.clip(normals @ [-0.54, -0.63, -0.55], 0, 1)
        from scipy.ndimage import gaussian_filter

        za = np.minimum(z, dist + 8)
        ao = np.clip((za - gaussian_filter(za, 5))[mask] * 1.14, 0, 0.40)
        if paint:
            q = (uv[idx] * b[mask, :, None]).sum(1)
            a, b2 = (q * (len(tex) - 1)).astype(int).T
            clr = tex[b2, a] * (0.81 + 0.26 * light - ao)[:, None]
        else:
            clr = (0.53 + 0.52 * light - ao)[:, None] * [212, 175, 131]
        img = np.full((h, w, 3), 229, np.uint8)
        img[mask] = np.clip(clr, 0, 255)
        ims.append(img)
    a, b, c, d, e, f, g, h = ims
    Image.fromarray(
        np.vstack(
            (
                np.hstack((a, h)),
                np.hstack((b, c[20:-20])),
                np.hstack((d, e)),
                np.hstack((f, g)),
            )
        )
    ).save(work / ("wood.jpg" if paint else "shape.jpg"), quality=93)


if __name__ == "__main__":
    preview(np.load(work / "dish.npz"), len(sys.argv) > 1)
