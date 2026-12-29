"""Inch coordinates. Front = IMG_0121, y up, +z towards the chair.
Control points are in the 675 x 900 upright camera frames.
"""

from pathlib import Path

import numpy as np
from numba import njit
from PIL import Image, ImageDraw
from scipy import ndimage
from scipy.optimize import least_squares

# Clockwise traces of the bent fabric, excluding its base.
# fmt: off
traces = [
[(335,72),(349,73),(366,80),(378,91),(387,105),(394,127),(396,143),(394,183),(391,207),(388,220),(398,269),(405,300),(410,333),(422,354),(429,384),(428,401),(422,420),(436,444),(451,472),(463,508),(472,522),(501,538),(506,545),(503,550),(481,555),(466,578),(445,608),(433,638),(421,671),(415,697),(408,707),(387,705),(372,694),(352,671),(344,648),(320,644),(289,627),(296,588),(306,556),(316,530),(329,516),(317,519),(302,513),(282,495),(264,446),(245,402),(223,373),(200,352),(202,348),(210,345),(234,355),(245,356),(249,334),(244,317),(220,282),(202,275),(191,261),(185,238),(180,200),(183,177),(191,149),(199,134),(215,122),(242,109),(292,91),(321,77)],
[(306,77),(320,79),(339,88),(360,103),(378,116),(391,146),(400,176),(407,208),(408,240),(405,256),(397,278),(390,308),(380,341),(374,382),(373,414),(376,427),(373,439),(360,447),(372,474),(382,500),(404,513),(423,530),(434,553),(436,576),(432,606),(424,635),(425,687),(420,703),(411,713),(397,719),(361,711),(316,696),(305,666),(296,645),(257,605),(251,579),(254,541),(262,511),(275,499),(290,497),(296,484),(285,438),(276,398),(266,370),(250,355),(251,348),(276,307),(294,274),(308,209),(301,167),(300,129),(296,100),(297,84)],
[(318,43),(337,42),(353,46),(399,57),(449,70),(471,79),(488,91),(502,113),(513,143),(520,165),(521,192),(517,220),(507,243),(489,254),(463,280),(441,318),(464,313),(473,311),(482,316),(468,329),(452,357),(434,391),(416,445),(406,477),(379,516),(395,551),(401,580),(399,605),(405,639),(396,648),(358,674),(312,701),(281,710),(259,708),(236,690),(227,656),(205,607),(187,599),(177,585),(177,565),(190,526),(202,509),(225,494),(239,460),(256,432),(249,391),(251,367),(263,337),(269,279),(283,222),(273,189),(267,148),(269,101),(275,81),(286,66),(303,50)],
[(300,153),(308,152),(314,161),(310,186),(311,223),(303,271),(307,296),(324,348),(340,372),(357,400),(365,417),(366,432),(350,455),(333,502),(342,504),(348,514),(337,554),(330,602),(328,641),(324,668),(311,686),(294,692),(269,693),(244,681),(219,649),(218,572),(199,552),(201,547),(236,524),(253,474),(247,469),(247,435),(239,395),(224,334),(219,314),(220,279),(227,245),(239,212),(253,191),(267,181)]
]
# fmt: on
# Rear left/right and front left/right on the top, then front left/right on the bottom
corners = np.array(
    [
        [[248, 595], [474, 597], [208, 766], [539, 777], [212, 813], [535, 819]],
        [[185, 591], [394, 593], [139, 779], [466, 782], [144, 828], [458, 828]],
        [[211, 577], [449, 572], [166, 747], [482, 741], [179, 788], [476, 781]],
        [[211, 601], [407, 599], [181, 763], [465, 757], [185, 806], [465, 800]],
    ]
)
weight = np.array(
    [[1, 1, 1, 1, 1, 1], [1, 0, 1, 1, 1, 1], [0, 1, 1, 1, 1, 1], [0.65, 1, 1, 1, 1, 1]]
)
summits = np.array([[342, 72], [308, 77], [330, 42], [305, 152]])
angles = np.arange(4) * np.pi / 2
pp = np.array([337.5, 450.0])


def axes(yaw, pitch, roll):
    c, s = np.cos(yaw), np.sin(yaw)
    front = np.array([s * np.cos(pitch), np.sin(pitch), c * np.cos(pitch)])
    right = np.array([c, 0, -s])
    up = np.cross(front, right)
    return np.array(
        [
            right * np.cos(roll) + up * np.sin(roll),
            up * np.cos(roll) - right * np.sin(roll),
            front,
        ]
    )


def camera(cam):
    yaw, pitch, roll, a, b, d, f = cam
    basis = axes(yaw, pitch, roll)
    # Location relative to the middle of the 8 inch tall volume.
    center = np.array([0.0, 4.0, 0.0]) + np.array([a, b, d]) @ basis
    return basis, center, f


def project(p, cam):
    basis, center, f = camera(cam)
    x, y, z = np.moveaxis((p - center) @ basis.T, -1, 0)
    return np.stack((pp[0] - f * x / z, pp[1] + f * y / z, -z), axis=-1)


def mask(i, k=3):
    im = Image.new("L", (675 * k, 900 * k))
    ImageDraw.Draw(im).polygon(
        [(round(x * k), round(y * k)) for x, y in traces[i]], fill=1
    )
    m = np.array(im, dtype=bool)
    return (
        (ndimage.distance_transform_edt(m) - ndimage.distance_transform_edt(~m)) / k
    ).astype("f")


def base(i, dims, order=1):
    w, h, d = dims
    corners = np.array(
        [[-1, 1, -1], [1, 1, -1], [-1, 1, 1], [1, 1, 1], [-1, 0, 1], [1, 0, 1]]
    )
    return (corners @ axes(angles[i] * order, 0, 0)) * [w / 2, h, d / 2]


def residual(x, order=1):
    dims = x[:3]
    w, h, d = dims
    cams = x[3:].reshape(4, 7)
    err = [(w - d) / 0.16, (h - 0.47) / 0.08]
    for i, cam in enumerate(cams):
        yaw, pitch, roll, _a, _b, _dist, f = cam
        pts = project(base(i, dims, order), cam)
        err.extend(((pts[:, :2] - corners[i]) * weight[i, :, None] / 3).ravel())
        err.extend(
            [
                (f - 635) / 40,
                (yaw - order * angles[i]) / 0.09,
                roll / 0.055,
                pitch / 0.28,
            ]
        )
        high = project([0.0, 8.0, 0.0], cam)
        err.append((high[1] - summits[i, 1]) / 37)
    return err


def initial(order):
    x = np.r_[
        [3.1, 0.45, 3.1],
        np.array([[ang * order, 0.14, 0, 0, 0, 7.6, 635] for ang in angles]).ravel(),
    ]
    return least_squares(residual, x, args=(order,)).x


@njit(cache=True)
def distances(m, x, y):
    i, j = int(x), int(y)
    if i < 0 or j < 0 or i >= m.shape[1] - 1 or j >= m.shape[0] - 1:
        return -250.0
    a, b = x - i, y - j
    return (m[j, i] * (1.0 - a) + m[j, i + 1] * a) * (1.0 - b) + (
        m[j + 1, i] * (1.0 - a) + m[j + 1, i + 1] * a
    ) * b


@njit(cache=True)
def fit(rays, mat, fields, h, scale):
    n = rays.shape[1]
    result = np.empty((4, n, 2))
    for i in range(4):
        for pixel in range(n):
            u, v, w = rays[i, pixel, 1, :]
            best = -1000.0
            depth = 0.0
            for step in range(129):
                t = (step - 64) * 0.04
                x, y, z = (
                    rays[i, pixel, 0, 0] + t * u,
                    rays[i, pixel, 0, 1] + t * v,
                    rays[i, pixel, 0, 2] + t * w,
                )
                d = min(y - h, 8 - y) * 90.0
                if d < best:
                    continue
                for j in range(4):
                    if j == i:
                        continue
                    p = mat[j]
                    r = p[2, 0] * x + p[2, 1] * y + p[2, 2] * z + p[2, 3]
                    a = (p[0, 0] * x + p[0, 1] * y + p[0, 2] * z + p[0, 3]) / r
                    b = (p[1, 0] * x + p[1, 1] * y + p[1, 2] * z + p[1, 3]) / r
                    d = min(d, distances(fields[j], a * scale, b * scale))
                    if d < best:
                        break
                if d > best:
                    best = d
                    depth = t
            result[i, pixel, 0] = best
            result[i, pixel, 1] = depth
    return result


def reproj(x, paths, fields):
    cams = x[3:].reshape(4, 7)
    rays = []
    mats = []
    for path, cam in zip(paths, cams):
        R, eye, f = camera(cam)
        M = np.array([[f, 0, -pp[0]], [0, -f, -pp[1]], [0, 0, -1]]) @ R
        mats.append(np.column_stack((M, -M @ eye)))
        D = np.column_stack(((path - pp) / [f, -f], -np.ones(len(path)))) @ R
        rays.append(np.stack([eye + cam[5] * D, D], 1))
    return fit(
        np.stack(rays), np.stack(mats), fields, x[1] - 0.05, fields.shape[2] / 675
    )


def sample(path, n):
    a = np.array(path + [path[0]])
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(a, axis=0), axis=1))]
    return np.column_stack([np.interp(np.arange(n) * s[-1] / n, s, c) for c in a.T])


def solve():
    paths = np.array([sample(path, 176) for path in traces])
    fields = np.stack([mask(i, 1) for i in range(4)])
    order = 1
    x = initial(order)

    def err(x):
        gap = reproj(x, paths, fields)[:, :, 0]
        return np.r_[residual(x, order), np.minimum(0, gap.ravel() - 1.3) / 9.0]

    print("Order", order, "initial", np.linalg.norm(err(x)))
    z = least_squares(err, x, ftol=0.0001, max_nfev=32, verbose=1)
    x = z.x
    print("score", np.linalg.norm(err(x)), x[:3], x[3:].reshape(4, 7).round(3))
    output = Path("output/art")
    output.mkdir(parents=True, exist_ok=True)
    np.save(output / "params1.npy", x)


if __name__ == "__main__":
    solve()
