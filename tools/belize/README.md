# Rebuilding the Belize keepsake

The tour uses the prebuilt mesh and wood texture in `docs/assets`. To rebuild them, use Python 3.12 with NumPy, SciPy, Numba, Pillow, scikit-image, fast-simplification and xatlas. From the tour root, run these commands with the folder containing the five original photographs.

    export PYTHONPATH="tools/school-project:$PYTHONPATH"
    python3 tools/belize/carve.py "/path/to/photos"
    python3 tools/belize/wood.py "/path/to/photos"

The carving uses the profile of IMG_0116 and the front and rear widths in IMG_0119 and IMG_0117. IMG_0118 shows the other wing and the lighter nape. The two halves of the beak meet at the face. The opening, eyes, raised wings, grooved base and tail are part of the mesh. A narrow relief pass estimates shallow cuts from the darker feather lines and the original inscription in IMG_0120. The lettering keeps its photographed form.

The model measures 8 inches from the foot to the crown. The other dimensions, cut depths, underside and surfaces hidden behind the wings are estimates. Each side retains its own wood pattern. Only the mapped surface and geometry go into the tour.

The scripts use the mesh, texture and glTF helpers from `tools/school-project`. The standalone model is `output/Belize.glb`, in metres with the origin at the foot. Review the eight angles in `output/belize/wood.jpg`. The tour uses the same geometry centred vertically for inspection.
