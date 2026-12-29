"""Reconstruct the sculpture from the intersection of four perspective cones."""

from pathlib import Path

import fast_simplification
import numpy as np
import xatlas
from scipy import ndimage
from skimage.measure import marching_cubes
from survey import mask, project

work = Path("output/art")


def normals(p, t):
    a, b, c = p[t].transpose(1, 0, 2)
    n = np.cross(b - a, c - a)
    summed = np.zeros_like(p)
    for j in t.T:
        np.add.at(summed, j, n)
    return summed / np.maximum(1.0e-10, np.linalg.norm(summed, axis=1, keepdims=True))


def surface(grid, field, count):
    step = np.array([v[1] - v[0] for v in grid])
    off = np.array([v[0] for v in grid])
    p, t, _, _ = marching_cubes(field, level=0, spacing=step, allow_degenerate=False)
    p, t = fast_simplification.simplify(
        p.astype("d") + off, t.astype("i"), target_count=count, agg=5.0
    )
    n = normals(p, t)
    if (p * n).sum() < 0:
        t = t[:, ::-1].copy()
    return p, t


def plinth(w, h, d):
    grid = [
        np.arange(-extent / 2 - 0.09, extent / 2 + 0.10, 0.024) for extent in (w, h, d)
    ]
    grid[1] += h / 2
    x, y, z = np.ix_(*grid)
    # Soft bevels along the wrapped edges.
    r = 0.057
    f = r - np.sqrt(
        np.maximum(0, np.abs(x) - w / 2 + r) ** 2
        + np.maximum(0, np.abs(y - h / 2) - h / 2 + r) ** 2
        + np.maximum(0, np.abs(z) - d / 2 + r) ** 2
    )
    p, t = surface(grid, f, 1960)
    p[:, 1] = p[:, 1].clip(0, h)
    return p, t


def contour(pts, c, M):
    uv = project(pts, c)
    return (
        ndimage.map_coordinates(M, (uv[..., 1] * 3, uv[..., 0] * 3), order=1, cval=-200)
        * uv[..., 2]
        / c[-1]
    )


def body(dims, cams):
    _w, h, _d = dims
    grid = [
        np.arange(start, stop, 0.026)
        for start, stop in ((-2.6, 2.5), (h - 0.18, 8.32), (-2.35, 2.15))
    ]
    shape = tuple(map(len, grid))
    field = np.full(shape, 20.0, dtype="f")
    for i, cam in enumerate(cams):
        M = mask(i)
        for start in range(0, shape[0], 12):
            sl = slice(start, start + 12)
            pts = np.stack(np.meshgrid(grid[0][sl], *grid[1:], indexing="ij"), -1)
            dist = contour(pts, cam, M)
            # Allow for the occlusion of the anchors at the bottom folds.
            if i % 2 == 1:
                dist += np.clip(1.31 - pts[..., 1], 0, 0.7) * 0.90
            field[sl] = np.minimum(field[sl], dist + 0.012)
    _x, y, _z = np.ix_(*grid)
    field = np.minimum(field, y - h + 0.051)
    # Form a continuous skin at the joins, leaving the small peaks sharp.
    f = ndimage.gaussian_filter(field, 1.7)
    f = np.maximum(f, ndimage.gaussian_filter(field, 3.6) + 0.029)
    p, t = surface(grid, f, 22500)
    print("mesh", p.shape, t.shape, p.min(0), p.max(0))
    p[:, 1] = h + (p[:, 1] - h) * (8 - h) / (p[:, 1].max() - h)
    return p, t


def unwrap(p, t, n, region):
    a = xatlas.Atlas()
    a.add_mesh(
        np.ascontiguousarray(p, dtype="f"), np.ascontiguousarray(t, dtype="uint32")
    )
    pack = xatlas.PackOptions()
    pack.resolution = 2048
    pack.padding = 10
    pack.bilinear = True
    a.generate(pack_options=pack)
    idx, faces, uv = a[0]
    print("charts", a.chart_count, "vertices", len(idx), "fill", a.utilization)
    return {"p": p[idx], "t": faces, "n": n[idx], "uv": uv, "base": region[idx]}


if __name__ == "__main__":
    data = np.load(work / "params1.npy")
    dims = data[:3]
    cams = data[3:].reshape(4, 7)
    pc, tc = body(dims, cams)
    pb, tb = plinth(*dims)
    p = np.vstack((pc, pb))
    t = np.vstack((tc, tb + len(pc)))
    n = normals(p, t)
    np.savez(
        work / "art.npz",
        dims=dims,
        cams=cams,
        **unwrap(p, t, n, np.arange(len(p)) >= len(pc)),
    )
