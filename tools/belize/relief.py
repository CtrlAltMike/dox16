"""Small cutting depths, sampled in the same coordinates as the wood atlas."""

import numpy as np
from PIL import Image, ImageOps
from scipy.ndimage import gaussian_filter, map_coordinates


def lettering(x, v):
    # The bottom notch has a different projection in the macro photograph.
    a = 543 + 3.01 * x + 33 * np.clip((v - 730) / 30, 0, 1)
    a = np.where(a > 675, 675 + 54 * np.tanh((a - 675) / 54), a)
    a = np.where(a < 338, 338 + 42 * np.tanh((a - 338) / 42), a)
    b = np.interp(
        v, [567, 603, 641, 675, 710, 751, 772], [-14, 71, 197, 309, 428, 570, 633]
    )
    # Follow the notch on either bank, avoiding the table in its shadow.
    limit = np.interp(
        a,
        [290, 352, 495, 529, 536, 546, 599, 625, 737],
        [590, 627, 638, 635, 579, 573, 617, 621, 575],
    )
    b -= np.maximum(0, b - (limit - 14)) * 0.83
    return a, b


def relief(root, number, x, y):
    image = np.asarray(
        ImageOps.exif_transpose(Image.open(root / f"IMG_0{number}.JPG")).convert("L")
    )
    luma = (
        image.reshape(image.shape[0] // 4, 4, image.shape[1] // 4, 4)
        .mean(axis=(1, 3))
        .astype("f")
    )
    # Broad grain is retained as colour. Narrow troughs below it follow the
    # photographed chisel marks, including the individual hand-cut letters.
    local = gaussian_filter(luma, 6 if number == 120 else 3)
    fine = gaussian_filter(luma, 1.45 if number == 120 else 0.64)
    score = np.clip((local - fine - 4) / 18, 0, 1)
    return map_coordinates(score, (y * 1.12, x * 1.12), order=1)


def engrave(grid, field, root):
    X, V, U = grid[0], -grid[1], -grid[2]
    x, v = np.meshgrid(X, V, indexing="ij")
    a, b = lettering(x, v)
    cuts = relief(root, 120, a, b)
    cuts *= (a > 326) & (a < 682) & (b > 193) & (b < 598)
    # The dark cuts are typically less than half a millimetre deep.
    field[:, :, U < 294] -= cuts[:, :, None] * 1.56
    v, u = np.meshgrid(V, U, indexing="ij")
    for side in [1, -1]:
        if side > 0:
            a = u
            b = v
        else:
            a = np.interp(v, [415, 471, 557, 649], [651, 654, 658, 657]) - u
            b = v + np.interp(v, [440, 540, 668], [26, 17, -3])
        w = relief(root, 116 if side > 0 else 118, a, b)
        near = np.interp(
            v, [440, 484, 525, 565, 598, 627, 647], [299, 282, 294, 335, 376, 419, 451]
        )
        far = np.interp(
            v, [440, 484, 525, 565, 598, 627, 647], [334, 406, 436, 450, 457, 462, 465]
        )
        w *= (v > 440) & (v < 647) & (u > near) & (u < far)
        field[side * X > 36] -= 1.75 * w
