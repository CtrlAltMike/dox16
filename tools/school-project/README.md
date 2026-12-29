# Rebuilding the desk sculpture

The tour uses the prebuilt files in `docs/assets`. To rebuild them, use Python 3.12 with NumPy, SciPy, Numba, Pillow, scikit-image, fast-simplification and xatlas. From the project root, run the following commands with the folder containing the original `IMG_0121.JPG` through `IMG_0124.JPG`.

    python3 tools/school-project/survey.py
    python3 tools/school-project/shape.py
    python3 tools/school-project/bake.py "/path/to/photos"
    python3 tools/school-project/export.py

The survey fits four perspectives to the corners of the base and the outlines of the sculpture. The shape step intersects those silhouettes, softens the joins and adds a bevelled base. The total height is fixed at 8 inches. The depth of the folds and the other dimensions are estimates.

The bake uses visibility and surface angle to select the clearest view of each mark. Unseen recesses fade to the navy ground. Only the mesh and its painted surface are needed in the tour. The four source photographs stay outside the site.

The review renders are in `output/art`. The final step creates `output/School Project.glb` in metres with its origin at the bottom of the base. The tour version uses a centred pivot for rotation and stores its mesh in a compressed file with a two-integer header for vertex and index counts.
