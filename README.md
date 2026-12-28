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

## Lake Union

The neighborhood and lake views are historical reconstructions. The distant shoreline uses Seattle’s [2015 building outlines](https://catalog.data.gov/dataset/building-outlines-2015), [shoreline](https://catalog.data.gov/dataset/seattle-shoreline), [2016 tree canopy](https://catalog.data.gov/dataset/tree-canopy-2016) and [bridge data](https://services.arcgis.com/ZOyb2t4B0UYuYNYH/arcgis/rest/services/Bridges_%28Active%29/FeatureServer/0). Terrain data © Mapzen, USGS 3DEP via [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) with [source credits](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). Building finishes, lighting, boats and small details are approximate.

The viewer includes Three.js under the MIT license. The notice is included in docs/tour.js.
