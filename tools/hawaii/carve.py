"""One hollow carving in inches. The plan uses the long edge of IMG_0109 as 900 units."""

from pathlib import Path

import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.ndimage import binary_fill_holes, gaussian_filter
from shape import normals, surface, unwrap

work = Path("output/hawaii")
work.mkdir(exist_ok=True, parents=True)


def loft(coord, rows):
    a = np.array(rows)
    return np.moveaxis(
        PchipInterpolator(a[:, 0], a[:, 1:])(np.clip(coord, a[0, 0], a[-1, 0])).astype(
            "f"
        ),
        -1,
        0,
    )


def join(a, b, r):
    return np.maximum(a, b) + np.maximum(r - np.abs(a - b), 0) ** 2 / (4 * r)


def smooth(x):
    t = np.clip(x, 0, 1)
    return t * t * (3 - 2 * t)


def rim(u, v):
    # Trace the inner opening and scallops separately from the overhanging fins.
    phi = np.degrees(np.arctan2(v - 310, u - 440))
    radius, height = loft(
        phi,
        [
            [-180, 239, 2.65],
            [-167, 237, 2.75],
            [-156, 225, 2.57],
            [-149, 221, 2.50],
            [-140, 222, 2.82],
            [-129, 221, 2.65],
            [-117, 203, 2.54],
            [-105, 197, 2.68],
            [-93, 201, 2.74],
            [-79, 194, 2.56],
            [-70, 195, 2.47],
            [-59, 212, 2.71],
            [-53, 219, 2.76],
            [-42, 218, 2.48],
            [-31, 228, 2.67],
            [-24, 235, 2.71],
            [-13, 245, 2.55],
            [0, 248, 2.64],
            [12, 243, 2.69],
            [23, 241, 2.46],
            [31, 237, 2.55],
            [40, 234, 2.75],
            [53, 230, 2.49],
            [64, 219, 2.57],
            [78, 208, 2.69],
            [89, 214, 2.55],
            [102, 214, 2.64],
            [115, 224, 2.48],
            [123, 229, 2.55],
            [135, 223, 2.73],
            [146, 221, 2.5],
            [156, 239, 2.59],
            [163, 247, 2.76],
            [172, 242, 2.62],
            [180, 239, 2.65],
        ],
    )
    return (1 - np.hypot(u - 440, v - 310) / radius) * 3.77, height


def flipper(u, v, right):
    # Relief inside each wall. These two swept pectorals are quite different.
    if right:
        a, b = loft(
            u,
            [
                [585, 415, 417],
                [607, 373, 399],
                [646, 312, 371],
                [678, 277, 351],
                [699, 268, 295],
            ],
        )
        r = np.minimum(u - 585, 699 - u)
    else:
        a, b = loft(
            u,
            [
                [190, 301, 361],
                [211, 281, 347],
                [260, 270, 314],
                [300, 258, 277],
                [319, 253, 254],
            ],
        )
        r = np.minimum(u - 190, 319 - u)
    return np.minimum(r, np.minimum(v - a, b - v))


def bowl(u, y, v, d, h):
    # Section measured from the foot through the flared wall, around the
    # narrow lip and back down to the bottom of the well.
    (outer,) = loft(
        y,
        [
            [0, 1.23],
            [0.08, 1.06],
            [0.45, 0.76],
            [1, 0.46],
            [1.65, 0.213],
            [2.3, 0.045],
            [2.85, -0.05],
        ],
    )
    (inner,) = loft(
        y,
        [
            [0.335, 3.8],
            [0.38, 2.57],
            [0.49, 1.83],
            [0.72, 1.29],
            [1, 0.93],
            [1.6, 0.51],
            [2.25, 0.24],
            [2.9, 0.067],
        ],
    )
    fin = np.maximum(flipper(u, v, False), flipper(u, v, True))
    inner = (
        inner
        + 0.126 * smooth((fin + 1) / 11)
        - 0.028 * np.exp(-(((fin + 1) / 2.3) ** 2))
    )
    # Light incisions immediately beside the two tail lobes.
    for side in (1, -1):
        xx = side * (u - 440)
        line = np.abs(
            xx - (7 if side == 1 else 27) + 10 * (y - 1.4) + 2 * np.sin(y * 4.2)
        )
        outer = outer + 0.061 * smooth((5 - line) / 4) * smooth(
            (side * (v - 310) - 105) / 30
        )
    outside = np.minimum(d - outer, y)
    void = np.minimum(d - inner, y - 0.34)
    return np.minimum(-join(-outside, void, 0.07), h - y)


# Polar stations around the basin. Each gives the inner and outer silhouettes,
# height of the side cut, and the heights above and below that cut.
left = [
    [-86, 166, 180, 1.14, 0.08, 0.11],
    [-76, 175, 201, 1.32, 0.31, 0.41],
    [-62, 178, 210, 1.39, 0.44, 0.47],
    [-49, 184, 221, 1.49, 0.61, 0.56],
    [-39, 185, 246, 1.72, 0.74, 0.67],
    [-31, 188, 276, 1.91, 0.77, 0.77],
    [-23, 206, 299, 2.09, 0.78, 0.81],
    [-14, 222, 311, 2.19, 0.77, 0.87],
    [-6, 233, 324, 2.29, 0.77, 0.88],
    [5, 244, 346, 2.45, 0.73, 0.82],
    [15, 257, 371, 2.68, 0.64, 0.76],
    [21, 278, 390, 2.91, 0.53, 0.68],
    [26, 316, 406, 3.17, 0.36, 0.5],
    [30, 367, 415, 3.41, 0.201, 0.295],
    [31.8, 400, 419, 3.57, 0.105, 0.145],
    [32.4, 412, 418, 3.65, 0.05, 0.05],
]
right = [
    [-89, 177, 205, 1.3, 0.12, 0.19],
    [-81, 184, 214, 1.39, 0.34, 0.44],
    [-68, 193, 225, 1.43, 0.39, 0.48],
    [-57, 196, 246, 1.51, 0.54, 0.58],
    [-45, 202, 280, 1.68, 0.67, 0.69],
    [-33, 219, 314, 1.96, 0.78, 0.78],
    [-24, 234, 339, 2.12, 0.8, 0.85],
    [-16, 239, 344, 2.23, 0.81, 0.91],
    [-6, 245, 349, 2.32, 0.74, 0.89],
    [6, 248, 352, 2.45, 0.74, 0.89],
    [15, 255, 359, 2.62, 0.71, 0.81],
    [22, 271, 365, 2.81, 0.63, 0.76],
    [28, 294, 374, 3.05, 0.53, 0.64],
    [33, 319, 381, 3.31, 0.39, 0.47],
    [37, 347, 386, 3.56, 0.22, 0.3],
    [39, 374, 388, 3.72, 0.095, 0.135],
    [39.5, 382, 387, 3.78, 0.04, 0.05],
]


def stations(u, v, side):
    theta = np.degrees(np.arctan2((v - 310) * side, (440 - u) * side))
    rows = left if side == 1 else right
    a, b, h, up, down = loft(theta, rows)
    a -= 12 * np.exp(-(((theta - 14) / 10) ** 2)) * smooth((rows[-1][0] - theta) / 9)
    h -= 0.21 * smooth((theta - 12) / 16)
    down += 0.08 * smooth((theta - 4) / 12) * smooth((rows[-1][0] - theta) / 8)
    s = (np.hypot(u - 440, v - 310) - 0.5 * (a + b)) / (0.5 * (b - a))
    return (
        theta,
        s,
        h,
        up,
        down,
        b - a,
        np.minimum(theta - rows[0][0], rows[-1][0] - theta),
    )


def shark(u, y, v, side, d):
    theta, s, h, up, down, width, limits = stations(u, v, side)
    X = (440 - u) * side
    Z = (v - 310) * side
    # Flattened crown, V-shaped keel and a crisp ridge running through the eye.
    offset = y - h
    high = np.where(offset >= 0, up, down)
    ridge = 1 - (abs(s) ** 1.64 + abs(offset / high) ** 1.38) ** (1 / 1.56)
    body = np.minimum(ridge * np.minimum(width / 119, high), limits * 0.077)
    # Fit the inner surface flush with the inner wall, easing into the keel beneath.
    back = 0.088 + 0.88 * smooth((2.53 - y) / 2.22)
    body = np.minimum(body, back - d + 0.044 * smooth((y - 2.2) / 0.5))
    body -= (
        0.042 * np.exp(-(((offset + 0.017) / 0.04) ** 2)) * smooth((theta + 28) / 28)
    )
    # Circular scoops with a bead left in the middle of each eye.
    eye_t = 18.3 if side == 1 else 21.8
    eye = np.hypot((theta - eye_t) * 0.088, offset + 0.083)
    body -= 0.054 * np.exp(-(((eye - 0.124) / 0.032) ** 2))
    body = join(body, 0.082 - np.sqrt(eye**2 + ((abs(s) - 0.909) * 0.95) ** 2), 0.020)
    # Tapered dorsal fins sweep back towards the tails.
    if side == 1:
        end = 3.81
        a, b, w = loft(
            y,
            [
                [2.08, -129, -48, 19],
                [2.89, -155, -69, 14],
                [3.39, -167, -114, 10],
                [3.73, -186, -165, 6],
                [3.81, -191, -184, 4],
            ],
        )
        center = 256 + 0.375 * (Z + 85) + 25 * (y - 2.78)
    else:
        end = 3.93
        a, b, w = loft(
            y,
            [
                [2.26, -129, -11, 18],
                [2.99, -131, -34, 14],
                [3.47, -128, -78, 10],
                [3.83, -139, -117, 7],
                [3.93, -140, -133, 5],
            ],
        )
        center = 283 + 0.301 * (Z + 80) + 15 * (y - 2.98)
    dorsal = np.minimum(
        np.minimum((Z - a) / 85, (b - Z) / 85), (w - abs(X - center)) / 59
    )
    dorsal = np.minimum(dorsal, np.minimum(y - 2.06, end - y))
    body = join(body, dorsal, 0.123)
    # Sloping outer flipper shown edge-on in the two profile photographs.
    a, b, w = loft(
        y,
        [
            [0.50, -112, -102, 3],
            [0.59, -117, -83, 6],
            [0.89, -112, -43, 7],
            [1.34, -83, 4, 9],
            [1.77, -61, 30, 11],
            [2.17, -34, 34, 12],
            [2.37, -20, 15, 6],
        ],
    )
    center = (312 if side == 1 else 334) + 0.186 * Z + 0.11 * (1.9 - y) * 59
    blade = np.minimum(
        np.minimum((Z - a) * 0.012, (b - Z) * 0.012), (w - abs(X - center)) / 59
    )
    blade = np.minimum(blade, np.minimum(y - 0.5, 2.37 - y))
    body = join(body, blade, 0.046)
    # Forked tail in low relief along the outside. The near one has a
    # chipped upper tip. The lower lobe descends all the way to the foot.
    shift = 27 if side == 1 else 7
    p = (X - shift) / 59
    a, b = loft(
        y,
        [
            [0, 0.36, 0.62],
            [0.31, 0.32, 0.85],
            [1.01, 0.19, 1.37],
            [1.52, 0.13, 1.64],
            [1.9, 0.04, 1.28],
            [2.46, -0.066, 0.66],
            [2.94, 0.065, 0.33],
        ],
    )
    lip = 2.94 if side == 1 else 2.56
    tail = np.minimum(np.minimum(p - a, b - p), np.minimum(y, lip - y))
    (fall,) = loft(
        y,
        [
            [0, 1.04],
            [0.38, 0.73],
            [1, 0.39],
            [1.42, 0.246],
            [1.86, 0.117],
            [2.6, -0.075],
            [2.83, -0.1],
        ],
    )
    tail = np.minimum(tail, np.minimum(d - fall + 0.095, 0.181 + fall - d))
    tail = np.minimum(tail, (-Z - 100) / 59)
    body = join(body, tail, 0.047)
    # Small secondary fin.
    toe = np.minimum(0.105 - abs(p - 2.07 + 0.48 * (y - 2)), 0.118 - abs(d + 0.02))
    toe = np.minimum(toe, np.minimum(np.minimum(y - 1.34, 2.16 - y), (-Z - 106) / 59))
    return join(body, toe, 0.082)


def mesh():
    grid = [
        np.arange(start, end, 0.0305, dtype="f")
        for start, end in [(-6.24, 6.25), (-0.19, 4.14), (-4.37, 4.34)]
    ]
    field = np.empty(tuple(map(len, grid)), dtype="f")
    for start in range(0, len(grid[0]), 22):
        sl = slice(start, start + 22)
        x, y, z = np.ix_(grid[0][sl], grid[1], grid[2])
        u, v = 435 + 59.5 * x, 300 + 58.5 * z
        d, h = rim(u, v)
        d = d + (0.4 * smooth((1.31 - y) / 1.32)) * (
            3.77 - d - 3.77 * np.hypot((u - 440) / 245, (v - 310) / 215)
        )
        value = bowl(u, y, v, d, h)
        for side in (1, -1):
            if np.max((440 - u) * side) > -8:
                value = join(value, shark(u, y, v, side, d), 0.052)
        field[sl] = value
    field = gaussian_filter(field, 0.82)
    # Close inaccessible pockets at the undercut ends of the fins.
    inside = binary_fill_holes(field > 0)
    field[inside & (field < 0)] = 0.008
    p, t = surface(grid, field, 82400)
    p[:, 1] -= p[:, 1].min()
    p[p[:, 1] < 0.004, 1] = 0
    offset = (p.min(0) + p.max(0)) * 0.5
    offset[1] = 0
    scale = np.array([12 / np.ptp(p[:, 0]), 1, 8 / np.ptp(p[:, 2])])
    print(p.min(0), p.max(0), len(p), len(t), flush=True)
    # Preserve the light carving marks on the scalloped edge, fading to a
    # flat foot. Vary the cut slightly along the grain instead of a lathed rim.
    x, y, z = p.T.copy()
    d, h = rim(435 + 59.5 * x, 300 + 58.5 * z)
    wear = (
        0.009 * np.sin(x * 11 + z * 7.7)
        + 0.006 * np.cos(x * 24 - z * 14)
        + 0.0028 * np.cos(x * 41 + z * 20)
    )
    p[:, 1] += wear * smooth((y - h + 0.3) / 0.25) * smooth((0.34 - abs(d)) / 0.25)
    p = (p - offset) * scale
    n = normals(p, t)
    data = unwrap(p, t, n, np.arange(len(p)))
    del data["base"]
    np.savez(work / "dish.npz", **data, offset=offset, scale=scale)


if __name__ == "__main__":
    mesh()
