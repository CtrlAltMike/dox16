"""Project the grain and incisions from each face onto the carved mesh.
Run in the tour root with tools/school-project on PYTHONPATH.
"""

import sys
from pathlib import Path

import numpy as np
from bake import pack, raster, sample
from carve import work
from check import preview
from export import export
from PIL import Image, ImageDraw, ImageOps
from relief import lettering
from scipy import ndimage

# Photo boundaries in a 900 unit long edge reference frame. These are guards
# against sampling the room through the open bill or along the wing edges.
traces = {
    116: [
        (139, 217),
        (140, 207),
        (154, 191),
        (177, 181),
        (211, 175),
        (260, 172),
        (280, 166),
        (302, 156),
        (340, 149),
        (375, 153),
        (405, 168),
        (424, 193),
        (439, 225),
        (442, 260),
        (437, 291),
        (417, 329),
        (387, 369),
        (362, 405),
        (361, 421),
        (401, 453),
        (433, 496),
        (451, 533),
        (468, 585),
        (474, 646),
        (464, 650),
        (474, 714),
        (445, 710),
        (441, 735),
        (445, 765),
        (437, 785),
        (404, 791),
        (300, 779),
        (230, 748),
        (294, 584),
        (270, 552),
        (246, 506),
        (241, 477),
        (242, 434),
        (249, 408),
        (275, 370),
        (311, 319),
        (321, 296),
        (320, 280),
        (312, 270),
        (260, 255),
        (213, 245),
        (146, 236),
        (164, 227),
        (191, 220),
        (221, 220),
        (281, 228),
        (303, 233),
        (264, 216),
        (222, 200),
        (196, 195),
        (174, 197),
        (151, 207),
    ],
    118: [
        (209, 277),
        (216, 235),
        (235, 204),
        (258, 186),
        (295, 177),
        (335, 180),
        (370, 193),
        (429, 194),
        (466, 200),
        (495, 211),
        (507, 223),
        (511, 236),
        (493, 223),
        (465, 215),
        (432, 216),
        (399, 223),
        (350, 246),
        (331, 254),
        (390, 244),
        (442, 239),
        (478, 243),
        (505, 254),
        (452, 260),
        (389, 271),
        (342, 288),
        (325, 298),
        (325, 317),
        (340, 345),
        (382, 393),
        (403, 429),
        (411, 460),
        (409, 496),
        (396, 535),
        (374, 569),
        (355, 589),
        (394, 671),
        (424, 732),
        (426, 766),
        (398, 811),
        (251, 797),
        (209, 776),
        (209, 747),
        (265, 655),
        (239, 674),
        (176, 759),
        (189, 699),
        (208, 651),
        (185, 664),
        (191, 587),
        (207, 535),
        (235, 493),
        (284, 447),
        (289, 429),
        (278, 408),
        (237, 351),
        (217, 316),
    ],
    117: [
        (306, 244),
        (311, 211),
        (324, 188),
        (347, 173),
        (369, 177),
        (391, 197),
        (399, 230),
        (394, 408),
        (416, 441),
        (429, 470),
        (422, 529),
        (405, 611),
        (422, 650),
        (416, 764),
        (387, 782),
        (382, 810),
        (350, 808),
        (318, 775),
        (246, 771),
        (268, 635),
        (261, 543),
        (267, 480),
        (284, 427),
        (313, 402),
        (316, 345),
    ],
    119: [
        (301, 200),
        (302, 169),
        (315, 151),
        (367, 154),
        (389, 185),
        (374, 299),
        (372, 348),
        (380, 412),
        (403, 430),
        (418, 469),
        (412, 514),
        (368, 586),
        (397, 632),
        (406, 719),
        (388, 777),
        (235, 762),
        (237, 648),
        (290, 590),
        (251, 516),
        (246, 450),
        (275, 425),
        (291, 346),
    ],
    120: [
        (277, 356),
        (298, 223),
        (482, 12),
        (603, 12),
        (715, 193),
        (744, 351),
        (747, 579),
        (626, 632),
        (546, 574),
        (524, 649),
        (352, 640),
        (292, 610),
    ],
}


def clamp(t):
    return np.clip(t, 0, 1)


def blend(t):
    a = clamp(t)
    return a * a * (3 - 2 * a)


def read(root, i):
    im = np.asarray(
        ImageOps.exif_transpose(Image.open(root / f"IMG_0{i}.JPG")).convert("RGB")
    )
    w, h = (900, 675) if i == 120 else (675, 900)
    assert im.shape[:2] == (round(h * 4.48), round(w * 4.48))
    mask = Image.new("L", (w * 2, h * 2))
    ImageDraw.Draw(mask).polygon([(x * 2, y * 2) for x, y in traces[i]], fill=1)
    bad = ndimage.distance_transform_edt(np.array(mask)) < 4
    safe = ndimage.distance_transform_edt(
        bad, return_indices=True, return_distances=False
    )
    return im, safe, bad


def wood(photo, safe, bad, a, b, i):
    u = np.rint(a * 2).clip(0, bad.shape[1] - 1).astype(int)
    v = np.rint(b * 2).clip(0, bad.shape[0] - 1).astype(int)
    guard = bad[v, u]
    b[guard], a[guard] = safe[:, v[guard], u[guard]] * 0.5
    a = a * 4.48 - 0.5
    b = b * 4.48 - 0.5
    rgb = np.stack([sample(c, a, b) for c in photo.transpose(2, 0, 1)], 1).astype("f")
    # Limit reflections from the original windows; moving highlights are
    # applied by the renderer. Retain the dark relief cut into the surface.
    bright = blend((rgb[:, 2:3] - 71) / 97)
    rgb = rgb * (1 - 0.54 * bright) + bright * [18, 6, 0]
    rgb = rgb * ([1.18, 1.14, 1.09] if i in (116, 117, 120) else [1.03, 1.0, 0.98]) + [
        6,
        3,
        1,
    ]
    if i == 120:
        low = ndimage.uniform_filter(photo[:, :, 1], size=31)
        high = sample(photo[:, :, 1], a, b).astype("f") - sample(low, a, b)
        rgb += np.clip(high[:, None] * 0.64, -29, 33)
    # Avoid spill of the pale room through the narrow mouth and
    # under the throat where the reference silhouette is foreshortened.
    if i in (116, 118):
        reflection = blend((rgb[:, 2] - 37) / 43) * blend(
            (62 - (rgb[:, 0] - rgb[:, 2])) / 38
        )
        rgb += reflection[:, None] * ([97, 51, 30] - rgb)
    return rgb


def coords(p, i):
    x = p[:, 0] * 78
    v = 772 - p[:, 1] * 78
    u = 337 - p[:, 2] * 78

    def interp(rows):
        return np.interp(v, *zip(*rows))

    if i == 116:
        a = u.copy()
        b = v + blend((v - 568) / 204) * (10 + (u - 336) * 0.145)
    elif i == 118:
        a = (
            interp(
                [
                    (148, 650),
                    (188, 642),
                    (264, 651),
                    (311, 650),
                    (415, 651),
                    (471, 654),
                    (557, 658),
                    (649, 657),
                    (772, 655),
                ]
            )
            - u
        )
        b = v + interp(
            [
                (148, 28),
                (188, 16),
                (235, 20),
                (316, 20),
                (440, 26),
                (540, 17),
                (668, -3),
                (772, 26),
            ]
        )
        a += blend((278 - u) / 70) * blend((296 - v) / 35) * 10
        b += blend((v - 600) / 172) * (336 - u) * 0.11
    elif i == 119:
        a = (
            interp([(148, 345), (320, 334), (436, 327), (584, 327), (772, 316)])
            + (x - 4) * 1.02
        )
        b = interp(
            [(148, 143), (272, 270), (423, 419), (546, 546), (582, 590), (772, 795)]
        )
    elif i == 117:
        a = (
            interp(
                [(148, 354), (372, 356), (449, 347), (572, 343), (680, 354), (772, 338)]
            )
            - x * 1.01
        )
        b = interp(
            [
                (148, 171),
                (268, 275),
                (395, 396),
                (434, 435),
                (550, 552),
                (664, 686),
                (751, 794),
                (772, 805),
            ]
        )
    else:
        a, b = lettering(x, v)
    return a, b


def paint(model, root, N):
    p, t, n, uv = [model[k] for k in ("p", "t", "n", "uv")]
    ix, wt, _ = raster(np.column_stack((uv * N - 0.5, np.zeros(len(p)))), t, N, N)
    take = np.flatnonzero(ix >= 0)
    tri = t[ix.ravel()[take]]
    W = wt.reshape(-1, 3)[take]

    P = np.einsum("ijk,ij->ik", p.astype("f")[tri], W)
    normals = np.einsum("ijk,ij->ik", n.astype("f")[tri], W)
    del tri, W, wt
    x, y, z = P.T
    u = 337 - 78 * z
    v = 772 - 78 * y
    # Compensate for the curvature where the bill meets the face and
    # the long undercut beneath the wing. The frontal close-up has its
    # own continuous projection spanning every letter on the plinth.
    nx, ny, nz = normals.T
    bill = blend((314 - u) / 43) * blend((301 - v) / 25)
    base = blend((v - 577) / 33) * blend((439 - u) / 48)
    front = blend((z - 0.32) / 0.44) * blend((v - 575) / 31)
    front *= 1 - blend((np.abs(x + 0.12) - 0.793) / 0.214)
    head = blend((422 - v) / 70)
    occluded = blend((320 - v) / 27)
    center = blend((1.06 - np.abs(x)) / 0.40)
    flank = (x - 0.068 * head) * 1.15 + nx * 0.41
    point = blend((u - 402) / 47) * blend((v - 430) / 110)
    rgb = np.zeros((len(P), 3), "f")
    total = np.zeros(len(P), "f")
    for i in (116, 118, 119, 117, 120):
        if i in (116, 118):
            side = 1 if i == 116 else -1
            weight = clamp(0.5 + side * flank * 1.8) * (
                0.018 + np.maximum(0.0, side * nx + 0.42 * np.abs(x)) ** 3 + bill * 1.8
            )
            weight *= 1 - 0.999 * front
        elif i == 119:
            weight = (
                (np.maximum(0, nz + 0.38 * z) ** 3 + 0.31 * center)
                * center
                * (1 - base)
                * (1 - occluded)
                * (1 - point)
            )
            weight *= blend((407 - u) / 61)
        elif i == 117:
            weight = (
                np.maximum(0, -nz + 0.24 * (u - 362) / 78) ** 3
                * blend((u - 309) / 83)
                * (1 - bill)
            )
            weight *= 1 - blend((v - 633) / 85) * blend((460 - u) / 30)
        else:
            weight = front * 3.1
        mask = weight > 0.00001
        print("Sampling", i, mask.sum(), flush=True)
        a, b = coords(P[mask], i)
        source = read(root, i)
        if i == 120:
            # Pull in the sloping shoulders to keep the upper edges of the
            # carving within the available close-up.
            a = 535 + (a - 535) * (1 - 0.51 * blend((212 - b) / 174))
            # At the lower right the photograph runs out just below the
            # handwriting. Continue the dark wood using the adjacent grain.
            lower = blend((v[mask] - 751) / 8) * blend((a - 523) / 41)
            plain = lower > 0
            grain = wood(
                *source,
                634 + np.abs((237 * x[mask][plain] + v[mask][plain] * 0.57) % 140 - 70),
                423 + (v[mask][plain] - 751) * 2.9,
                i,
            )
        c = wood(*source, a, b, i)
        if i == 120:
            c[plain] += lower[plain, None] * (grain * 0.86 - c[plain])
        rgb[mask] += c * weight[mask, None]
        total[mask] += weight[mask]
    rgb /= np.maximum(1e-7, total[:, None])
    # Continuous walnut grain on inner cheeks, out of view of the cameras.
    throat = (
        blend((u - 215) / 47)
        * blend((345 - u) / 45)
        * blend((v - 246) / 25)
        * blend((314 - v) / 31)
    )
    inner = blend((315 - u) / 50) * blend((v - 193) / 24) * blend((249 - v) / 25)
    warmth = clamp(throat + inner) * blend((rgb[:, 2] - 35) / 34)
    rgb += warmth[:, None] * ([76, 36, 21] - rgb)
    # Ray obscured strips underneath the wing tips and the outer base corners.
    under = (
        blend((v - 536) / 35) * blend((604 - v) / 34) * blend((np.abs(x) - 0.49) / 0.18)
    )
    rgb += under[:, None] * blend((rgb[:, 2:3] - 45) / 45) * ([91, 46, 23] - rgb)
    eye = np.sqrt((np.abs(x * 78 - 6) - 31) ** 2 + (u - 284) ** 2 + (v - 188) ** 2)
    ink = blend((9.4 - eye) / 1.5)
    rgb += ink[:, None] * ([23, 14, 13] - rgb)
    foot = blend((-ny - 0.65) / 0.3) * blend((0.045 - y) / 0.04)
    rgb += foot[:, None] * ([85, 39, 18] - rgb)
    buf = np.zeros((N, N, 3), np.uint8)
    buf.reshape(-1, 3)[take] = np.clip(rgb, 0, 255).astype("uint8")
    d, where = ndimage.distance_transform_edt(ix < 0, return_indices=True)
    out = buf[tuple(where)]
    out[d > 18] = [72, 38, 20]
    return out


if __name__ == "__main__":
    model = dict(np.load(work / "bird.npz"))
    out = Path("docs/assets")
    N = int(sys.argv[2]) if len(sys.argv) > 2 else 2560
    atlas = paint(model, Path(sys.argv[1]), N)
    Image.fromarray(atlas).save(
        out / "belize.jpg", quality=95, subsampling=0, optimize=True
    )
    pack(model, out, "belize.bin")
    export(model, "Belize", "belize.jpg", "Polished two-tone wood", 0.33)
    preview(model, True)
