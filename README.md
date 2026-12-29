# Dox #16

[Visit the floating home on Lake Union](https://dox16.hendrick.net/)

From the dock, drag to look around, pick up the Buddha or select **Walk Inside**. Use the arrow keys or WASD to walk. Hold Shift while moving to pan. **Moorage** looks back along the pier. Inside, **More** opens the guided tour and saved views.

## Website

GitHub Pages serves the docs directory on main. The site runs in the browser. WebGL 2 powers the interactive walk. Saved views remain available if the 3D renderer cannot start.

To preview the published build locally, run the following command and open [localhost](http://localhost:8000/).

    python3 -m http.server --bind 127.0.0.1 --directory docs 8000

To rebuild docs/tour.js after editing the viewer or shaders in src, use Node.js and npm.

    npm ci
    npm run build

The geometry, light map, water, textures and gallery are static assets indexed by docs/scene.js. The mesh files are compressed binary streams. Serve them as files without adding a Content-Encoding header. No third-party services are needed at runtime.

For a standalone tour, run `node tools/offline.mjs` after the build. Open `output/Dox 16.html` in a WebGL 2 browser. It contains the viewer, scene, photos and fallback gallery.

## Lighting

The regular build uses three precomputed lighting assets. To rebake after changes to the model or window positions, run these steps in order.

1. Run `node tools/bounce.mjs` on macOS with Clang. It traces 128 sky directions per point against the published geometry and writes `docs/assets/transfer.bin`. The two channels store nearby visibility and diffuse daylight. Keep the surface bounds in `tools/bounce.cpp` and `src/material.glsl` aligned.
2. Run `node tools/bounce.mjs --daylight` to calculate light returning from the walls, floors and furniture. It traces 768 directions at each of 120,960 points, with up to three diffuse bounces, and saves six directional samples per point in `docs/assets/daylight.bin`. Keep the grid in `tools/daylight.cpp`, `src/real.js` and `src/material.glsl` aligned.
3. Run `node bake.mjs` and open `/bake.html` on the local server. The temporary viewer renders each room into six faces in both lighting modes and filters the results for different surface finishes. Select **Save room atlas** and save the result as `docs/assets/rooms.jpg`. The coordinates in `src/rooms.js` are in world metres.
4. Rebuild with `npm run build` and reload the viewer. Check the galley, piano, front step and waterline in both lighting modes.

The room maps approximate reflected light from a fixed layout. The vanity mirrors and lake use separate reflected cameras. Screen-space shading is recomputed with the geometry when the view changes, then reused for the animated water.

## Lake Union

The neighborhood and lake views are historical reconstructions. The distant shoreline uses Seattle’s [2015 building outlines](https://catalog.data.gov/dataset/building-outlines-2015), [shoreline](https://catalog.data.gov/dataset/seattle-shoreline), [2016 tree canopy](https://catalog.data.gov/dataset/tree-canopy-2016) and [bridge data](https://services.arcgis.com/ZOyb2t4B0UYuYNYH/arcgis/rest/services/Bridges_%28Active%29/FeatureServer/0). Terrain data © Mapzen, USGS 3DEP via [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) with [source credits](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). Building finishes, lighting, boats and small details are approximate.

The viewer includes Three.js under the MIT license. The notice is included in docs/tour.js.
