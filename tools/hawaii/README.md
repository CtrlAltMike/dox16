# Rebuilding the Hawaii candy dish

The family’s seven photographs, IMG_0109.JPG through IMG_0115.JPG, show the empty dish from above, across both sides and around the two ends. The model uses the stated 12 by 8 inches for the maximum outside spans, including the sharks. The height of about 3.94 inches, well depth, wall thickness and underside are estimates. The unseen foot continues the grain from the well.

The plan follows IMG_0109. Separate sections for the two sharks capture the different nose and fin angles. The scalloped shell, raised flippers inside the bowl, dorsal fins, outer flippers, eyes and tail relief form one closed surface. The top view supplies the main grain bands. The side and oblique views supply the exterior wood and the detail on the fins. Only the surface texture and geometry are needed by the tour.

From the tour root, use Python 3.12 with NumPy, SciPy, Numba, Pillow, scikit-image, fast-simplification and xatlas. The shared geometry, atlas and glTF helpers live in `tools/school-project`.

    export PYTHONPATH="tools/school-project:$PYTHONPATH"
    python3 tools/hawaii/carve.py
    python3 tools/hawaii/check.py
    python3 tools/hawaii/wood.py "/path/to/photos"

Review the profiles in `output/hawaii/shape.jpg` and `output/hawaii/wood.jpg`. The check reports a single component, Euler characteristic 2 and zero open or nonmanifold edges. The portable file is `output/Hawaii.glb`, in metres with its origin on the tabletop. For the tour, the same surface is centred vertically at 1.97 inches and quantized at 5,000 units per inch. The white tabletop centre is at (−7.141464, 0.781179, −2.669134) metres.
