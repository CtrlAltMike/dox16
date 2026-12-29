"""Register the wood on each part of the carving and bake a portable UV texture."""

import sys
from pathlib import Path

import numpy as np
from bake import pack, raster, sample
from carve import flipper, rim, smooth, stations, work
from check import preview
from export import export
from PIL import Image, ImageDraw, ImageOps
from scipy import ndimage

# Safe sampling regions for the overhead view and opposite side profiles.
boundaries = {
    109: [
        (86, 529),
        (82, 504),
        (83, 419),
        (93, 358),
        (107, 307),
        (129, 255),
        (147, 217),
        (158, 168),
        (183, 121),
        (211, 175),
        (270, 157),
        (306, 137),
        (344, 134),
        (407, 116),
        (434, 112),
        (509, 129),
        (558, 131),
        (585, 147),
        (604, 168),
        (652, 206),
        (685, 245),
        (697, 220),
        (721, 106),
        (739, 73),
        (757, 115),
        (778, 185),
        (786, 245),
        (786, 300),
        (780, 357),
        (766, 409),
        (745, 445),
        (722, 470),
        (684, 489),
        (646, 502),
        (600, 509),
        (520, 513),
        (480, 525),
        (418, 526),
        (331, 512),
        (291, 497),
        (241, 442),
        (211, 410),
        (197, 365),
        (181, 387),
        (143, 455),
        (102, 518),
    ],
    110: [
        (186, 292),
        (232, 317),
        (301, 324),
        (331, 341),
        (441, 335),
        (487, 320),
        (558, 326),
        (630, 273),
        (677, 204),
        (706, 240),
        (700, 325),
        (663, 361),
        (585, 395),
        (481, 421),
        (415, 431),
        (315, 427),
        (246, 399),
    ],
    113: [
        (270, 296),
        (294, 282),
        (357, 310),
        (478, 286),
        (519, 315),
        (600, 302),
        (670, 284),
        (708, 240),
        (747, 289),
        (712, 331),
        (657, 372),
        (617, 401),
        (565, 415),
        (483, 424),
        (386, 411),
        (310, 370),
    ],
}


def read(root, i):
    im = np.asarray(
        ImageOps.exif_transpose(Image.open(root / f"IMG_0{i}.JPG")).convert("RGB")
    )
    assert im.shape == (3024, 4032, 3)
    if i in boundaries:
        mask = Image.new("L", (1800, 1350))
        ImageDraw.Draw(mask).polygon([(x * 2, y * 2) for x, y in boundaries[i]], fill=1)
        safe = ndimage.distance_transform_edt(
            np.array(mask) == 0, return_distances=False, return_indices=True
        )
    else:
        safe = None
    return im, safe


def grain(source, a, b, gain=1):
    img, safe = source
    if safe is not None:
        dif = np.stack((b, a)) * 2
        idx = tuple(np.rint(dif).astype(int))
        ok = safe[:, idx[0], idx[1]]
        guard = (np.abs(ok - dif) > 1).any(0)
        b = np.where(guard, 0.5 * ok[0], b)
        a = np.where(guard, 0.5 * ok[1], a)
    c = np.column_stack(
        [
            sample(channel, a * 4.48 - 0.5, b * 4.48 - 0.5)
            for channel in img.transpose(2, 0, 1)
        ]
    ).astype("f")
    # Recover the warmer wood beneath broad window reflections. The material
    # supplies a view-dependent sheen, including on the dark underside.
    l = c[:, 1]
    t = smooth((l - 80) / 135)
    base = np.stack([l + 44, l, l * 0.69], 1)
    toned = c + (base - c) * (0.35 + 0.50 * t[:, None])
    return toned * (gain * (1 - 0.28 * t))[:, None] + [6, 4, 2]


def occlusion(p, n, t):
    # Soft contact darkening in the cuts and behind the outer fins.
    total = np.zeros(len(p))
    light = total.copy()
    for i in range(66):
        y = 2 * (i + 0.5) / 66 - 1
        r = np.sqrt(1 - y * y)
        a = i * 2.399963
        ray = np.array([r * np.sin(a), y, r * np.cos(a)])
        tangent = np.array([np.cos(a), 0, -np.sin(a)])
        q = p @ np.array([tangent, np.cross(ray, tangent), -ray]).T
        q[:, :2] = q[:, :2] * 64 + 510
        weight = np.maximum(0, n @ ray)
        _, _, z = raster(q, t, 1024, 1024)
        xx, yy = q[:, :2].round().astype(int).T
        depth = q[:, 2] - z[yy, xx]
        light += (
            weight
            * smooth((depth - 0.025) / 0.052)
            * (0.52 + 0.48 * np.exp(-0.93 * depth.clip(0, 15)))
        )
        total += weight
    return (1 - 0.74 * light / total).astype("f")


def color(q, n, photos):
    x, y, z = q.T
    u, v = 435 + 59.5 * x, 300 + 58.5 * z
    nx, ny, nz = n.T
    d, h = rim(u, v)
    # Complementary side views cover the dark stripe along the lip and foot.
    C = np.zeros((len(x), 3), "f")
    for side in [1, -1]:
        wt = smooth((side * (v - 310) + 65) / 130)
        ids = wt > 0
        X = side * x[ids]
        Y = np.clip(y[ids] / h[ids], 0, 1)
        if side == 1:
            face = grain(photos[115], 461 + X * 27, 425 - 71 * Y - 2 * X, 1.36)
            flank = grain(photos[110], 360 + X * 53, 408 - Y * 61 - 2.65 * X * X, 1.13)
        else:
            face = grain(photos[112], 504 + X * 24, 398 - 52 * Y - 0.9 * X, 1.24)
            flank = grain(photos[113], 454 + X * 49, 403 - Y * 92 - 1.86 * X * X, 1.09)
        w = 0.045 + 0.895 * smooth((X + 0.72) / 1.67)
        C[ids] += (face + w[:, None] * (flank - face)) * wt[ids, None]
    # Extend the grain through the flat bottom, for which there is no direct
    # photograph. Use a continuous sample from the bottom of the well.
    weight = smooth((0.52 - y) / 0.51)
    ids = weight > 0
    foot = grain(photos[109], 439 + 37 * x[ids], 303 + 39 * z[ids], 1.0)
    C[ids] += weight[ids, None] * (foot - C[ids])
    # Top projection follows the actual grain bands in IMG_0109. The left
    # and right reliefs have independent outlines and sweep directions.
    well = (
        smooth((d - 0.064) / 0.21)
        * smooth((y - 0.16) / 0.31)
        * smooth((ny + 0.15) / 0.62)
    )
    well = np.maximum(well, smooth((d + 0.052) / 0.17) * smooth((y - 1.98) / 0.62))
    facing = (nx * (440 - u) + nz * (310 - v)) / 230
    well = np.maximum(
        well,
        smooth((facing + 0.09) / 0.37)
        * smooth((d + 0.18) / 0.31)
        * smooth((y - 0.15) / 0.37)
        * smooth((ny + 0.15) / 0.48)
        * smooth((y - 0.86) / 0.96),
    )
    plan = grain(photos[109], u, v, 1.09)
    C += well[:, None] * (plan - C)
    fin = np.maximum(flipper(u, v, True), flipper(u, v, False))
    C *= 1 - 0.22 * np.exp(-(((fin + 1) / 2.4) ** 2))[:, None] * well[:, None]
    for side in [1, -1]:
        ids = np.flatnonzero((440 - u) * side > 0)
        X = (440 - u[ids]) * side
        Z = (v[ids] - 310) * side
        Y = y[ids]
        theta, _, cut, _, _, _, _ = stations(u[ids], v[ids], side)
        above = Y - cut
        # Register side grain along nose and gill line. Continue it down
        # the outer fin instead of projecting any of the room onto its tip.
        if side == 1:
            a = 463 + Z * 0.62 + 10 * above
            b = 330 - 15 * above - 0.046 * Z + 0.092 * (X - 275)
            outer = grain(photos[111], a, b, 1.02)
            blade = grain(
                photos[114], 505 + Z * 0.36, 397 - (Y - 0.5) * 26 + 0.156 * Z, 1.37
            )
            eye_t = 18.3
        else:
            a = 498 + Z * 0.56 + 7 * above
            b = 282 - 16 * above - 0.194 * Z + 0.083 * (X - 300)
            outer = grain(photos[114], a, b, 1.09)
            blade = grain(
                photos[111], 385 + Z * 0.32, 409 - (Y - 0.5) * 8 - 0.112 * Z, 1.38
            )
            eye_t = 21.8
        # Avoid stretching a profile into thin streaks on downward-facing surfaces.
        underside = smooth((-ny[ids] - 0.12) / 0.69)
        floor = grain(photos[109], 423 + Z * 0.41, 283 + 0.51 * (X - 262), 1.54)
        outer += underside[:, None] * (floor - outer)
        blade_weight = (
            smooth((2.16 - Y) / 1.06)
            * smooth((X - 252) / 46)
            * smooth((142 - abs(Z + 31)) / 53)
        )
        dark = smooth((0.03 - above) / 0.22)
        outer *= 1 - 0.355 * dark[:, None]
        outer += blade_weight[:, None] * (blade - outer)
        top = smooth((above + 0.022) / 0.63) * smooth((ny[ids] + 0.02) / 0.73)
        outer += 0.70 * top[:, None] * (plan[ids] - outer)
        eye = np.hypot((theta - eye_t) * 0.088, above + 0.083)
        outer *= 1 - 0.52 * np.exp(-(((eye - 0.122) / 0.036) ** 2))[:, None]
        outer += smooth((0.105 - eye) / 0.034)[:, None] * ([64, 36, 19] - outer)
        seam = np.exp(-(((above + 0.015) / 0.032) ** 2)) * smooth((theta + 27) / 25)
        outer *= 1 - 0.35 * seam[:, None]
        amount = smooth((0.16 - d[ids]) / 0.31) * smooth((X - 85) / 140)
        amount = np.maximum(amount, smooth((X - 216) / 43) * smooth((Y - 2.63) / 0.26))
        C[ids] += amount[:, None] * (outer - C[ids])
    # Continuous end grain on steep faces where the overhead photograph
    # is nearly tangent. Recover pores from two clear areas on the flank.
    a = (468 + 126 * np.sin(0.336 * x + 0.181 * z + 0.094 * y)) * 4.48
    b = (349 + 49 * np.sin(0.459 * z + 0.102 * x - 1.07 * y)) * 4.48
    detail = sample(photos[115][0][:, :, 1], a, b).astype("f")
    for delta in ((-3, -1), (-2, 3), (2, -3), (3, 1)):
        detail -= sample(photos[115][0][:, :, 1], a + delta[0], b + delta[1]) * 0.25
    C += np.clip(detail, -25, 25)[:, None] * (0.54 - 0.36 * well[:, None])
    return C


def paint(model, root, N):
    p, t, n, uv = [model[k] for k in ("p", "t", "n", "uv")]
    ao = occlusion(p, n, t)
    ix, wt, _ = raster(np.column_stack((uv * N - 0.5, np.zeros(len(p)))), t, N, N)
    take = np.flatnonzero(ix >= 0)
    data = np.column_stack([p / model["scale"] + model["offset"], n, ao]).astype("f")
    atlas = np.zeros((N * N, 3), np.uint8)
    photos = {i: read(root, i) for i in range(109, 116)}
    print("Sampling", len(take), "texels", flush=True)
    for start in range(0, len(take), 290000):
        idx = take[start : start + 290000]
        tri = t[ix.ravel()[idx]]
        out = np.einsum("ijk,ij->ik", data[tri], wt.reshape(-1, 3)[idx])
        rgb = color(out[:, :3], out[:, 3:6], photos) * out[:, 6:]
        atlas[idx] = np.clip(rgb, 0, 255).astype("uint8")
    d, k = ndimage.distance_transform_edt(ix < 0, return_indices=True)
    out = atlas.reshape(N, N, 3)[tuple(k)]
    out[d > 16] = [120, 76, 42]
    return out


if __name__ == "__main__":
    model = dict(np.load(work / "dish.npz"))
    out = Path("docs/assets")
    tex = paint(
        model, Path(sys.argv[1]), int(sys.argv[2]) if len(sys.argv) > 2 else 2816
    )
    Image.fromarray(tex).save(
        out / "hawaii.jpg", quality=95, subsampling=0, optimize=True
    )
    pack(model, out, "hawaii.bin", center_y=1.97, units=5000)
    export(model, "Hawaii", "hawaii.jpg", "Carved wood", 0.45, (12, None, 8))
    preview(model, True)
