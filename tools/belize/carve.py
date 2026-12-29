"""Loft the bird in IMG_0116 profile coordinates. Units are 1/78 inch."""

import sys
from pathlib import Path

import numpy as np
from relief import engrave
from scipy.interpolate import PchipInterpolator
from scipy.ndimage import gaussian_filter
from shape import normals, surface, unwrap

work = Path("output/belize")
work.mkdir(exist_ok=True, parents=True)


def loft(coord, rows):
    a = np.array(rows)
    return [
        v.astype("f")
        for v in PchipInterpolator(a[:, 0], a[:, 1:], extrapolate=False)(
            np.clip(coord, a[0, 0], a[-1, 0])
        ).transpose(3, 0, 1, 2)
    ]


def blend(a, b, r):
    return np.maximum(a, b) + np.maximum(r - np.abs(a - b), 0) ** 2 / (4 * r)


def oval(x, z, w, d, p=2):
    return (1 - ((np.abs(x) / w) ** p + (np.abs(z) / d) ** p) ** (1 / p)) * np.minimum(
        d, w
    )


def neck(x, v, u):
    # Front, back, half breadth and bias measured against the frontal and rear views.
    l, r, w, offset = loft(
        v,
        [
            [148, 340, 342, 1, 6],
            [149, 318, 362, 13, 6],
            [153, 297, 382, 24, 6],
            [161, 279, 400, 34, 6],
            [175, 266, 414, 40, 6],
            [190, 263, 424, 43, 6],
            [209, 272, 433, 45, 6],
            [232, 288, 440, 46, 5],
            [251, 298, 443, 45, 4],
            [269, 312, 442, 44, 4],
            [285, 321, 440, 43, 3],
            [305, 316, 433, 42, 2],
            [330, 301, 419, 41, 2],
            [365, 274, 393, 42, 1],
            [397, 251, 368, 46, 0],
            [415, 244, 362, 49, 0],
            [429, 241, 369, 54, 0],
            [455, 239, 400, 62, 0],
            [486, 242, 424, 69, 0],
            [517, 253, 439, 71, 0],
            [546, 271, 446, 65, -1],
            [574, 297, 449, 51, -1],
            [594, 318, 445, 42, -1],
            [625, 353, 441, 33, 0],
            [656, 399, 438, 22, 0],
            [674, 424, 437, 9, 0],
            [679, 432, 434, 1, 0],
        ],
    )
    core = oval(x - offset, u - (l + r) * 0.5, w, (r - l) * 0.5, 2.15)
    return np.minimum(core, np.minimum(v - 147.92, 679 - v))


def bill(x, v, u, upper):
    rows = (
        [
            [138, 214, 218, 2],
            [140, 207, 218, 5],
            [146, 198, 212, 10],
            [157, 189, 205, 14],
            [178, 180, 197, 18],
            [199, 175, 197, 21],
            [224, 172, 201, 24],
            [247, 171, 209, 26],
            [269, 170, 219, 28],
            [289, 167, 227, 31],
            [312, 168, 236, 32],
            [339, 171, 237, 28],
        ]
        if upper
        else [
            [144, 234, 236, 2],
            [149, 231, 237, 7],
            [163, 225, 239, 13],
            [182, 220, 241, 17],
            [210, 218, 245, 21],
            [243, 221, 252, 24],
            [270, 224, 259, 26],
            [289, 227, 265, 28],
            [311, 235, 273, 30],
            [321, 236, 280, 31],
            [330, 238, 291, 31],
            [350, 239, 290, 28],
        ]
    )
    top, bottom, w = loft(u, rows)
    # Arched upper mandible, nearly flat inner surfaces, bevelled lower keel.
    s = np.abs(x - 6) / w
    if upper:
        top = top + (bottom - top) * (0.56 * s**2)
    else:
        bottom = bottom - (bottom - top) * (0.42 * s**2)
    return np.minimum(
        np.minimum(w * (1 - s), np.minimum(v - top, bottom - v)),
        np.minimum(u - rows[0][0], rows[-1][0] - u),
    )


def plumage(x, v, u):
    # Wings are separate raised, tapering leaves meeting along the tail.
    a, b, w, c = loft(
        v,
        [
            [428, 297, 302, 3, 40],
            [433, 290, 332, 11, 46],
            [445, 282, 366, 21, 48],
            [465, 275, 397, 28, 52],
            [488, 276, 421, 32, 54],
            [513, 283, 439, 33, 54],
            [541, 301, 452, 32, 51],
            [570, 331, 462, 28, 47],
            [598, 370, 469, 23, 41],
            [622, 405, 472, 19, 36],
            [645, 434, 474, 14, 29],
            [664, 458, 474, 7, 24],
            [671, 471, 473, 1, 22],
        ],
    )
    cross = (u - (a + b) * 0.5) / ((b - a) * 0.5)
    wing = oval(np.abs(x) - c + 5 * cross, cross, w, 1, 2.25) * np.minimum(
        w, (b - a) * 0.5
    )
    wing = np.minimum(wing, np.minimum(v - 428, 671 - v))
    a, b, w = loft(
        v,
        [
            [532, 362, 418, 39],
            [576, 376, 445, 50],
            [619, 390, 455, 46],
            [654, 414, 466, 40],
            [685, 439, 475, 34],
            [720, 458, 479, 28],
            [746, 472, 481, 22],
            [750, 477, 479, 19],
        ],
    )
    flute = np.cos(0.48 * x + v * 0.031) * 1.35
    tail = oval(x + 3, u - (a + b) * 0.5, w, (b - a) * 0.5, 2.55) + flute
    tail = np.minimum(tail, np.minimum(v - 532, 750 - v))
    return blend(wing, tail, 3)


def base(x, v, u):
    a, b, w = loft(
        v,
        [
            [562, 316, 355, 21],
            [581, 298, 374, 38],
            [593, 291, 387, 47],
            [630, 275, 394, 74],
            [661, 263, 408, 82],
            [704, 244, 431, 85],
            [749, 227, 446, 87],
            [772, 225, 446, 86],
        ],
    )
    angle = np.arctan2(x, (a + b) * 0.5 - u)
    d = oval(x, u - (a + b) * 0.5, w, (b - a) * 0.5, 2.44)
    # Curving gouges fanning down the two flanks, shallow saw cuts at the foot.
    for target, drift, width in (
        (0.97, -0.1, 4),
        (-0.92, -0.15, 4),
        (1.23, 0.21, 3),
        (-1.19, -0.28, 3),
        (1.45, 0.48, 4),
        (-1.63, -0.4, 5),
        (2, 0.32, 3),
        (-2.2, -0.16, 4),
        (2.38, 0.44, 4),
    ):
        delta = angle - target - drift * (v - 580) / 191
        d -= width * np.maximum(0, 1 - np.abs(delta) * 17)
    notch = np.maximum(np.abs(x + 14 - 0.2 * (v - 751)) - (v - 751) * 0.45, u - 282)
    return np.minimum(np.minimum(d, notch), np.minimum(v - 562, 772 - v))


def mesh(root):
    # Restrict fine samples to each height range.
    grid = [
        np.arange(a, b, 1.22, dtype="f")
        for a, b in [(-98, 98), (-780, -140), (-485, -130)]
    ]
    field = np.full(tuple(map(len, grid)), -40, dtype="f")
    for start in range(0, len(grid[1]), 12):
        sl = slice(start, start + 12)
        x, v, u = np.ix_(grid[0], -grid[1][sl], -grid[2])
        core = neck(x, v, u)
        if v.min() < 309:
            jaws = np.maximum(bill(x, v, u, True), bill(x, v, u, False))
            core = blend(core, jaws, 10)
            # The pair of inset dark bead eyes.
            eye = 8.45 - np.sqrt(
                (np.abs(x - 6) - 30.8) ** 2 + (v - 188) ** 2 + (u - 284) ** 2
            )
            core = blend(core, eye, 0.55)
        if v.max() > 422:
            core = blend(core, plumage(x, v, u), 3)
        if v.max() > 555:
            core = blend(core, base(x, v, u), 4)
        field[:, sl] = core
    field = gaussian_filter(field, 0.94)
    engrave(grid, field, root)
    p, t = surface(grid, field, 77600)
    p[:, 0] /= 78
    p[:, 1] = (p[:, 1] - p[:, 1].min()) * 8 / np.ptp(p[:, 1])
    p[:, 2] = (337 + p[:, 2]) / 78
    return p, t


if __name__ == "__main__":
    p, t = mesh(Path(sys.argv[1]))
    n = normals(p, t)
    print(p.shape, t.shape, p.min(0), p.max(0), flush=True)
    # Reserve extra texel density on the inscribed face by enlarging the
    # lower rings just during chart generation. The mesh stays exactly 8 in.
    scaled = p.copy()
    weight = np.clip((2.76 - p[:, 1]) / 0.58, 0, 1)
    scaled[:, [0, 2]] *= (1 + weight * 0.93)[:, None]
    scaled[:, 1] -= 0.93 * np.maximum(0, 2.5 - p[:, 1])
    data = unwrap(scaled, t, n, np.arange(len(p)))
    data["p"] = p[data.pop("base")]
    np.savez(work / "bird.npz", **data)
