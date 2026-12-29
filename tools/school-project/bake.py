"""Bake visible paint into one model UV atlas. No source photos needed at runtime."""

import gzip
import struct
import sys
from pathlib import Path

import numpy as np
from numba import njit
from PIL import Image, ImageOps
from scipy import ndimage
from shape import work
from survey import angles, axes, camera, corners, mask, project
from survey import base as plinth


@njit(cache=True)
def raster(p, t, w, h):
    z = np.full((h, w), 1000.0, np.float32)
    ix = np.full((h, w), -1, np.int32)
    weights = np.zeros((h, w, 3), np.float32)
    for i in range(len(t)):
        a, b, c = t[i]
        x0, y0, z0 = p[a]
        x1, y1, z1 = p[b]
        x2, y2, z2 = p[c]
        det = (x1 - x0) * (y2 - y0) - (y1 - y0) * (x2 - x0)
        if abs(det) < 1.0e-9:
            continue
        for y in range(max(0, int(min(y0, y1, y2))), min(h, int(max(y0, y1, y2)) + 1)):
            for x in range(
                max(0, int(min(x0, x1, x2))), min(w, int(max(x0, x1, x2)) + 1)
            ):
                b1 = ((x - x0) * (y2 - y0) - (y - y0) * (x2 - x0)) / det
                b2 = ((x1 - x0) * (y - y0) - (y1 - y0) * (x - x0)) / det
                b0 = 1.0 - b1 - b2
                if min(b0, b1, b2) < -1.0e-6:
                    continue
                depth = b0 * z0 + b1 * z1 + b2 * z2
                if depth < z[y, x]:
                    z[y, x] = depth
                    ix[y, x] = i
                    weights[y, x, 0] = b0
                    weights[y, x, 1] = b1
                    weights[y, x, 2] = b2
    return ix, weights, z


def load():
    return dict(np.load(work / "art.npz"))


def draw(model, out, paint=False):
    p, t, n, uv, cams = [model[k] for k in ("p", "t", "n", "uv", "cams")]
    if paint:
        atlas = np.asarray(Image.open(out / "school-project.jpg"))
    imgs = []
    for i in range(8):
        if i < 4:
            cam = cams[i]
        else:
            cam = [(i - 3.5) * np.pi / 2, 0.115, 0, 0, 0, 14, 1330]
        xy = project(p, cam)
        ix, b, _ = raster(xy, t, 675, 900)
        m = ix >= 0
        idx = t[ix[m]]
        v = (n[idx] * b[m, :, None]).sum(1) @ camera(cam)[0].T
        lit = np.clip(v @ [-0.5, 0.5, 0.72], 0, 1)[:, None]
        buf = np.full((900, 675, 3), 216, dtype="uint8")
        if paint:
            q = (uv[idx] * b[m, :, None]).sum(1)
            a, b2 = (q * (len(atlas) - 1)).astype(int).T
            col = atlas[b2, a] * (0.9 + 0.17 * lit)
        else:
            col = (0.54 + 0.46 * lit) * [185, 164, 137]
        buf[m] = np.clip(col, 0, 255)
        imgs.append(buf[:, 95:570])
    Image.fromarray(np.vstack([np.hstack(imgs[:4]), np.hstack(imgs[4:])])).save(
        work / ("paint.jpg" if paint else "clay.jpg"), quality=94
    )


def sample(src, x, y):
    return ndimage.map_coordinates(src, (y, x), order=1, mode="nearest")


def layers(model, source):
    p, t, base, cams, dims = [model[k] for k in ("p", "t", "base", "cams", "dims")]
    for i, c in enumerate(cams):
        fname = source / f"IMG_0{i + 121}.JPG"
        photo = np.asarray(ImageOps.exif_transpose(Image.open(fname)).convert("RGB"))
        field = mask(i)
        uv = project(p, c)
        uv[:, :2] *= 3.0
        _, _, depth = raster(uv, t[~base[t[:, 0]]], 2025, 2700)
        safe = ndimage.distance_transform_edt(
            field < 4.0, return_distances=False, return_indices=True
        )
        # Keep the plinth's own paint aligned independently of the soft bevels.
        cp = project(plinth(i, dims), c)[:, :2]
        delta = corners[i] - cp
        if i == 1 or i == 2:
            delta[2 - i] = delta[i - 1]
        yield c, field, safe, depth, photo, delta


def base_uv(points, normals, i, delta, uv, dims):
    x, y, z = (points @ axes(angles[i], 0, 0).T).T
    w, h, d = dims
    if i % 2:
        w, d = d, w
    u = x / w + 0.5
    v = z / d + 0.5

    def edge(a, b):
        return delta[a] + u[:, None] * (delta[b] - delta[a])

    val = np.where(
        (v > 0.98)[:, None],
        edge(4, 5) + (edge(2, 3) - edge(4, 5)) * (y / h)[:, None],
        edge(0, 1) + (edge(2, 3) - edge(0, 1)) * v[:, None],
    )
    side = normals[:, 1] < 0.55
    val[:, 0] += (0.5 - u) * 13.0 * np.maximum(0, 1 - 15 * np.minimum(u, 1 - u))
    val[:, 1] += np.where(
        side,
        (y / h - 0.5) * 11.0,
        (0.5 - v) * 13.0 * np.maximum(0, 1 - 15 * np.minimum(v, 1 - v)),
    )
    return uv + val


def bake(model, path, N):
    p, t, n, uv, base, dims = [model[k] for k in ("p", "t", "n", "uv", "base", "dims")]
    tex = np.column_stack((uv * N - 0.5, np.zeros(len(p))))
    ix, b, _ = raster(tex, t, N, N)
    take = np.flatnonzero(ix >= 0)
    tris = t[ix.ravel()[take]]
    isbase = base[tris[:, 0]]
    b = b.reshape(-1, 3)[take]

    def interp(q):
        return np.einsum("ijk,ij->ik", q.astype("f")[tris], b)

    points = interp(p)
    normals = interp(n)
    normals /= np.maximum(0.0001, np.linalg.norm(normals, axis=1, keepdims=True))
    total = np.zeros((len(take), 4), "f")
    for i, (cam, M, safe, depth, photo, delta) in enumerate(layers(model, path)):
        print("baking", i, flush=True)
        _R, eye, _f = camera(cam)
        for j in range(0, len(take), 120000):
            sl = slice(j, j + 120000)
            P = points[sl]
            B = isbase[sl]
            ns = normals[sl]
            uv = project(P, cam)
            V = eye - P
            V = V / np.linalg.norm(V, axis=1)[:, None]
            facing = np.sum(ns * V, 1)
            x, y = uv[:, 0] * 3.0, uv[:, 1] * 3.0
            inset = sample(M, x, y)
            dz = uv[:, 2] - sample(depth, x, y)
            # The strongest, least oblique view retains the fine paint details.
            q = np.clip((inset + 0.5) / 10.0, 0, 1) * np.clip(
                (0.085 - dz) / 0.065, 0, 1
            )
            score = np.maximum(0.03, facing + 0.05) ** 5 * (0.04 + q)
            score *= np.where((dz > 0.11) | (inset < 0), 0.001, 1)
            # Occluded areas get colour from an adjacent surface, never the room.
            U = uv[:, :2].copy()
            edge = (inset < 4.0) & ~B
            U[edge] = safe[::-1, y[edge].astype(int), x[edge].astype(int)].T / 3.0
            if B.any():
                U[B] = base_uv(P[B], ns[B], i, delta, U[B], dims)
                distance = -sample(M, 3 * U[B, 0], 3 * U[B, 1])
                # The top is visible in all four photographs. Use the nearest
                # edge's photograph, with a narrow blend across each diagonal.
                reach = P[B] @ axes(angles[i], 0, 0)[2]
                score[B] = (
                    np.maximum(0.0, facing[B]) ** 4
                    * np.clip((distance - 2) / 12.0, 0, 1) ** 2
                )
                score[B] *= np.exp(np.clip(6 * reach, -4, 9))
            a = (U[:, 0] * photo.shape[1] / 675 - 0.5).astype("f")
            b2 = (U[:, 1] * photo.shape[0] / 900 - 0.5).astype("f")
            col = np.stack(
                [sample(channel, a, b2) for channel in photo.transpose(2, 0, 1)], 1
            ).astype("f")
            total[sl, :3] += col * score[:, None]
            total[sl, 3] += score
    norm = total[:, 3:4]
    paint = total[:, :3] / np.maximum(norm, 1.0e-10)
    rng = np.random.default_rng(16)
    fallback = np.array([29, 32, 54]) + rng.normal(0, 3.0, (len(take), 1))
    # On the undersides, borrow colour only from the same part of the mesh,
    # fading into the midnight ground deeper inside unobserved crevices.
    from scipy.spatial import cKDTree

    conf = np.clip(norm * 1800, 0, 1) ** 0.54
    for flag in [False, True]:
        low = np.flatnonzero((isbase == flag) & (conf[:, 0] < 1))
        high = np.flatnonzero((isbase == flag) & (conf[:, 0] == 1))[::4]
        tree = cKDTree(points[high])
        d, k = tree.query(points[low], k=4, workers=4)
        fade = np.exp(-d.mean(1)[:, None] * 9)
        fallback[low] += fade * (paint[high[k]].mean(1) * 0.91 - [29, 32, 54])
    paint = fallback + (paint - fallback) * conf
    buf = np.zeros((N, N, 3), np.uint8)
    buf.reshape(-1, 3)[take] = np.clip(paint, 0, 255).astype("uint8")
    # Dilate the charts to avoid colour bleeding from outside the UV islands.
    d, where = ndimage.distance_transform_edt(ix < 0, return_indices=True)
    out = buf[tuple(where)]
    out[d > 16] = [28, 32, 53]
    return out


def pack(model, out, filename="school-project.bin", center_y=4.0, units=6200):
    p = model["p"].copy()
    p[:, 1] -= center_y
    assert np.abs(p).max() * units <= 32767
    raw = struct.pack("<II", len(p), model["t"].size)
    for a, dtype, scale in (
        (p, "<i2", units),
        (model["n"], "i1", 127),
        (model["uv"], "<u2", 65535),
        (model["t"].reshape(-1, 1), "<i4", 1),
    ):
        data = np.ascontiguousarray(np.rint(a.astype("d") * scale), dtype=dtype)
        if dtype != "i1":
            data[1:] -= data[:-1]
        raw += data.view("u1").T.tobytes()
    (out / filename).write_bytes(gzip.compress(raw, mtime=0))


if __name__ == "__main__":
    if len(sys.argv) < 2:
        raise SystemExit("Supply the folder holding IMG_0121.JPG through IMG_0124.JPG")
    model = load()
    out = Path("docs/assets")
    draw(model, out)
    tex = bake(
        model, Path(sys.argv[1]), int(sys.argv[2]) if len(sys.argv) > 2 else 2304
    )
    Image.fromarray(tex).save(
        out / "school-project.jpg", quality=94, subsampling=0, optimize=True
    )
    pack(model, out)
    draw(model, out, True)
