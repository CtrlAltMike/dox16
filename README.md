# Dox #16

[Visit the floating home on Lake Union](https://dox16.hendrick.net/)

From the dock, tap the door or choose **Walk inside** to stop in the living room. **Guided tour** takes you through the house to the upper deck. **Moorage** looks back along the pier.

## Exploring the house

- Click or tap open space to turn and walk up to about 6½ feet. Aim at the floor close to you for a shorter step. Click again to redirect, drag to look around or press **Esc** to stop. The stairs guide you around the turn at the landing.
- Tap an object during a walk. The walk waits while you examine it, play the piano, browse stamps or read the note. When you finish, a running walk continues and a paused walk stays paused.
- You can also walk with the arrow keys, WASD or touch arrows. Hold Shift while moving to pan. Exploring on your own pauses the guide. **Resume** takes you back to the route.
- Select the room name in the tour bar to jump to another stop. **Page Up** and **Page Down** also move between stops. **Skip walk** goes straight to the destination on a short walk.
- Open **Menu** for nearby activities, room shortcuts, saved views and lighting. Choose a different room or close the tour bar to explore independently. **Resume tour** returns to your place, even after a side trip. This bookmark lasts until you finish, start a new guided tour or reload the page.

Run `node tools/check-walking.mjs` to check short steps, obstacle clearance, the dock, the front door and both flights of stairs.

Choose **Stair landing** to see how the oak rail meets the upstairs post. **Upstairs office / bedroom** shows the round interior window above the daybed. **Living room overlook** looks through it toward the sofa and coffee table downstairs. The drywall continues around the inside of the opening, flush with both walls. Its diameter is estimated from the earlier model.

Run `node tools/check-home.mjs` to check the landing rail joints, round window opening, kitchen and vanity clearances, bedroom furniture bases and fenders alongside the tender. The viewer and the lighting tools both apply the adjustments in `src/home-fit.mjs` to the exported mesh.

## Lake traffic

From the upper deck, choose **Lake traffic** (`#lake-traffic`). Tap a moving boat to follow it for 22 seconds through a long lens. Look for Seattle Police Harbor Patrol, the green trawler *Fairview*, a blue sloop with a numbered mainsail and a timber-trimmed ketch with tanbark sails. They and the floatplanes also pass during the regular daytime tour. Drag to take over the camera. **Wide view** or Escape returns to the lake while traffic keeps moving.

Choose **Harbor Patrol** (`#harbor-patrol`) for a 32-second pass by Patrol 2 with its red firefighting monitor and open rescue deck. **Watch Patrol 9** switches to the larger response boat heading north. These models approximate the hulls and gear in [Vigor’s fleet photograph](https://www.vigormarine.com/projects/rb-m-tactical) and the [Seattle Harbor Patrol photo collection](https://www.usfirepolice.net/wa_washington/wa_seattle_police_harbor.html). In the regular tour the two police boats and *Fairview* take turns on a simulated route. The police boats each leave a twin waterjet trail.

After your first departure, choose **Tinuviel** for a 41-second pass from the upper deck. Leave the camera on automatic for a close look at the stern about 30 seconds in. **Hull detail** and **Full sail** let you hold either framing. **Return pass** brings her back on the opposite tack. Reloading the page resets your discoveries.

Her navy hull, silver scrolls, lettering and cockpit gear follow the family photographs. The swim platform, locker lids, grab rails and folding ladder follow the [Hunter 41 deck plan](https://sbo.sailboatowners.com/downloads/Hunter_41_94116216.pdf#page=46). The dimensions come from [Sailboatdata’s Hunter 41 AC](https://sailboatdata.com/sailboat/hunter-41-ac/) and the furling sail plan in the [Hunter 41 manual](https://sbo.sailboatowners.com/downloads/Hunter_41_94116216.pdf#page=44). The 19.15 m mast height above the water matches the furling option. The hull sections, sail curvature and smaller fittings are approximations.

The cockpit and interior use the two-cabin Hunter 41 Aft Cockpit drawing and reference photos from 2004 and 2006 boats. The ivory wheel and navy canvas reflect Tinuviel’s own fittings. The soft furnishings and instrument models are interpretations of the reference boats. From the helm, tap the instrument pod for the compass and tap again to return. The onboard view selector includes the companionway, saloon, galley, dinette, chart table, cabins and heads.

Every flight uses the [Kenmore Air Lake Union terminal on Westlake](https://kenmoreair.com/Terminals/). Choose **Kenmore Air** (`#kenmore-air`) for a view of the float. Its placement uses the [W55 airport reference point](https://www.airnav.com/airport/LKE), with an illustrative pier, building and berths. In the ordinary tour the plane taxis all the way in, stops for 34 seconds and heads out from the same berth. **Watch landing** and **Watch takeoff** follow the plane from the deck, including the dock and pilot signal. These replays skip the middle of the taxi while leaving boat and wake timing alone.

The tour shows the summer buoy installation. The five positions, white spars with orange markings, four-second white flashes and quick yellow warnings come from the [Coast Guard Light List, Volume VI, entries 18215.1–18215.5](https://www.navcen.uscg.gov/sites/default/files/pdf/lightLists/LightList_V6_2025.pdf#page=126). The [FAA Chart Supplement for W55](https://aeronav.faa.gov/afd/22JAN2026/NW_268_22JAN2026.pdf#page=2) describes five microphone clicks on 122.9 MHz and a 60-second warning. The tour simulates those clicks locally. The aircraft is modeled after [Kenmore Air’s DHC-2 Beaver](https://kenmoreair.com/fleet/). Times, courses and wake strengths are illustrative.

The boats travel east of the buoy line. Their wakes follow the hulls at a 19.5° half-angle and keep spreading while the boats are out of view. Each powerboat’s wake reaches the house about 55 seconds after it passes. Run `node tools/check-lake-traffic.mjs` to check the marker spacing, warning timing, patrol rotation, clearances and wake arrivals.

The float home and dock rock gently as a breeze crosses the slips or a boat or seaplane wake arrives. The dock responds faster. From the front door, watch the house move against the fixed piles. On the upper deck, look across the water as the rail rises and falls. Turn on **Reduce Motion** in your system settings for a steady view. Run `node tools/check-float-motion.mjs` to check timing, movement and camera alignment.

Choose **Forward cabin** to look aft from the bow. The port berth tucks into a shallow recess under the curved locker beside the saloon doorway. The hanging locker, extinguisher and vanity are opposite. **Forward head** turns toward the folding teak shower seat. The size of the berth recess and the placement of fittings are estimated from the photos.

Choose **Companionway** below or **Sliding hatch** in the cockpit. Tap the smoked panel or its handle to slide it along the rails. Tap again to close it. The two louvered teak doors stay shut. **Top of steps** looks down into the saloon.

From **Dinette**, watch the sunlight coming through the starboard ports move across the cushions as the boat rolls. In **Aft head**, the rectangular mirror looks back through the doorway toward the steps and stove. The small round mirror faces the nearby wall.

In **Galley**, the Hunter 41’s two stainless bowls share one opening under the counter. The larger bowl sits beside the stove, under the spray head. Run `node tools/check-cabin.mjs` to check the sink, lighting and mirror projections.

Tinuviel rides those same gusts and wakes, even tied up with the engine off. Try **Port deck** to watch the gap between the rail and the house change, or **Saloon** to see the cabin tilt around you. Your position moves with the boat while your gaze compensates for part of the roll and pitch. **Reduce Motion** turns off wave motion at the dock and under sail. Run `node tools/check-yacht-motion.mjs` to check wake arrivals, heading changes and camera balance.

Under sail, watch the horizon and the knot reading from **Helm**. A gust heels Tinuviel to leeward first. She builds speed more slowly and carries it as the breeze eases. The sails lose drive as she turns through the wind. The shore view uses the same response. Run `node tools/check-sail-wind.mjs` to check the timing on both tacks.

After the first tap or keystroke, water laps against the floats while you’re outside. It fades to silence when you step inside and returns on the deck or dock. A stronger wake can make a timber joint creak, with the sound muffled indoors. **Menu → Lake sounds** switches these effects on or off independently of the bell, piano and fireworks.

## Upstairs iMac

Choose **iMac desk** (`#imac-desk`) and tap the screen. Look downstairs for a small handwritten clue. Pick it up to read it, then enter the game password exactly as written and press **Return** or the arrow.

The iMac opens Mail with a single Christmas Eve reply from Santa and the original message from ctrl_alt_mike. The conversation is read-only. **Back to tour**, the red close button or **Esc** returns to the desk and locks the iMac again. The puzzle runs locally and never saves or sends guesses.

## New Year’s Eve

Choose **Menu → New Year’s Eve** from anywhere in the 3D walk. The lights switch to night and the countdown starts where you’re standing. A guided walk pauses in place. Walk, drag to look around, change rooms or resume the guide while the show continues. The shortcut `#new-years-eve` starts the show on the lower deck beside the swim ladder.

Choose **Views → Face the Needle from here** to turn in place. Walls still block the view. The same list has clear sightlines through the living room and upstairs windows, from either deck and through the close-up lens.

The simulated clock starts at 11:59:45 PM on December 31. At midnight the Space Needle launches a display lasting about 43 seconds. The first boom reaches the deck about 7½ seconds after midnight. The last echoes continue as the sky clears. Choose **Enable sound** if the browser needs a tap. **Mute** quiets the show. **Replay** restarts the countdown. **Done** stops the show and restores the usual lighting at your current location.

The Space Needle is about 2,500 metres from the deck in the model. `src/firework-audio.js` uses the position and time of each launch, aerial burst and gold curtain from `src/fireworks.js`. It calculates the travel time through still air at 5 °C, then mixes the stereo effects in `docs/assets/fireworks.wav` for playback. The direction and delay follow the listener. The booms sound softer and less sharp indoors.

The original sequence draws on [FOX 13 Seattle’s 2025 fireworks video](https://www.fox13seattle.com/video/1570011) and waterfront photographs from [SeattlePI](https://www.seattlepi.com/local/seattleentertainment/article/no-events-at-the-space-needle-this-year-years-eve-16703572.php) and [West Seattle Blog](https://westseattleblog.com/2022/12/new-years-eve-space-needles-plan-for-welcoming-2023-fireworks-lights-and-drones/). The deck view uses the tour’s houseboat, night skyline and moving water. In `src/fireworks.js`, heights are metres above the lake and times are seconds from midnight. The clock and particles share one timeline, which pauses while the tab is hidden.

## Ship’s bell

Tap the brass bell or its clapper above the green notes by the kitchen. Choose **Ship’s bell** (`#ships-bell`) for a close look. The **Ring bell** button also works with the keyboard. Each tap produces one strike, synthesized locally so the bell works offline. The sound still plays in saved views and with reduced motion enabled.

## Refrigerator magnets

Choose **Refrigerator magnets** (`#refrigerator-magnets`) or walk up to the fridge in the galley. Tap a photo or its magnet to lift the 4 × 6 inch matte print off the door. Drag or use the arrow keys to turn it. Tap the print or choose **Zoom in** to examine it, then drag to pan. **Front** resets the view. **Put back** or **Esc** slips the photo back under its magnet.

The freezer holds the three Disney photos and the New Year card. The family, sailing and tennis pictures hang on the lower door. The five original magnets are joined by a gold star and a red heart. Each print and its magnet stay on one door, clear of the seam and handles.

## Hawaii candy dish

The carved candy dish sits in the middle of the white dining table by the round window. From **Dining room** or **Candy dish** (`#candy-dish`), tap it or choose **Pick up dish**. Drag or use the arrow keys to turn it all the way over. **Top** shows the well, **Base** shows the underside, and **Front** restores the starting angle. **Put back** or **Esc** returns it to the centre of the table.

The model spans 12 by 8 inches including the sharks. The [reconstruction notes](tools/hawaii/README.md) describe the seven photos and how the unseen underside was estimated.

## Belize keepsake

The carved bird from Belize stands at the right end of the upright piano. Choose **Belize keepsake** (`#belize-keepsake`) for a closer look. Tap the bird or choose **Pick up bird**. Drag or use the arrow keys to turn it. **Inscription** brings the hand-carved lettering into view. **Whole bird** returns to your previous angle, and **Put back** places the bird on the piano.

The bird measures 8 inches including its base. See the [reconstruction notes](tools/belize/README.md) for the five photographic views and the estimated dimensions.

## School project

The painted sculpture sits between the lamp and the iMac on the upstairs desk. Choose **School project** (`#school-project`) for a close look, or **iMac desk** to see it in the room. Tap the sculpture or choose **Pick up sculpture**. Drag or use the arrow keys to turn and tilt it. **Front** restores the angle of the first family photograph. **Put back** or **Esc** returns it to the desk.

The sculpture is 8 inches tall including the base. Four photographs supply the profiles and painted surfaces. The underside and hidden creases are approximations. See [the reconstruction notes](tools/school-project/README.md) to regenerate the model.

## The Grinch

Look for the green plush doll on the dark leather couch in the living room, or choose **Grinch** in the view menu (`#grinch`). Tap the doll or choose **Pick up the Grinch**. His legs unfold as you lift him. Drag or use the arrow keys to turn him. **Put back** or **Esc** returns him to his spot between the pillows.

Picking him up wakes the googly eyes on the Christmas tree for the rest of the 3D tour. Look through the dining room windows or visit **Deck tree** and **Christmas tree**. The eyes follow your position and blink occasionally. With **Reduce Motion** on, the eyes follow without easing or blinking. Reloading the tour resets them.

The tree decorations respond to the lake breeze from the start of the tour. The baubles swing from their hooks and the ribbon tails flutter below the bow. **Reduce Motion** keeps them still.

The 3D model uses the family photos as references and measures about 21 inches from the crown tuft to the tips of the feet. Its fabric, fur and little lock are built locally. The lock has decorative dial markings.

## Stamp albums

Tap a book on the living room coffee table, or choose **Stamp albums** in the view menu (`#stamp-albums`). Use the volume menu to switch books. Swipe, tap a page edge or use the arrow keys to turn pages. Each book keeps its place until you reload the tour.

Tap a stamp to lift it out. Pinch, scroll, tap the stamp or use **+** and **−** to zoom. Drag to see the details. **Put back** returns the stamp to its mount and **Done** returns you to the room. **Esc** backs out one step at a time.

The five stockbooks contain 301 stamps. Three follow U.S. issues from an 1846 Providence provisional through 2026. The other two feature international stamps and former countries. [The catalog](STAMPS.md) lists 271 historical scans, 29 illustrations of recent U.S. themes and one original family portrait. The magnified view identifies illustrations.

## A note from Dad

In the 3D **Stamp albums** view, tap either pen or the green notepad on the coffee table. The black and burgundy pens write in matching ink. The notepad and **Pick up pen** button use the black pen. Choose **Finish now** to see the message immediately or **Write again** to replay it. After the signature, the sheet slides off the pad and stays on the table. Tap the sheet to read it again and choose **Put back** when you're done. The browser remembers the last completed note's ink color when local storage is available. With reduced motion enabled, the note opens already written.

## Upright piano

Click the upright or its bench in the family room, or choose **Piano** in the view menu and select **Play piano**. Tap or drag over the keys, or play the white keys with **A S D F G H J K** and the black keys with **W E T Y U**. Hold **Shift** for a stronger strike. **Z** and **X** move the keyboard range down and up by an octave. Hold **Space** or toggle **Sustain** to let notes ring. **Done** or **Esc** returns you to the same spot in the house.

The 88 keys use the original keyboard geometry. The browser synthesizes each strike locally with consistent pitch offsets for the individual keys and strings. No sound files or external services are required.

## Website

GitHub Pages serves the docs directory on main. WebGL 2 powers the interactive walk. The tour retries interrupted downloads individually. If the browser resets its graphics while you explore, the tour pauses, rebuilds the view at your current position and uses lighter graphics settings for the rest of that visit.

If 3D cannot start or the interruption lasts ten seconds with the tab visible, you can browse saved views. Choose **Try 3D again** to reload the tour at the selected room.

To preview the published build locally, run the following command and open [localhost](http://localhost:8000/).

    python3 -m http.server --bind 127.0.0.1 --directory docs 8000

To rebuild docs/tour.js after editing the viewer or shaders in src, use Node.js and npm.

    npm ci
    npm run build

You can also open **docs/index.html** directly in Chrome after building. Keep the generated **output/local-assets.js** next to the docs folder in its original location. Chrome blocks direct reads of neighboring 3D files on local pages, so this companion supplies the models, textures and sound. The website still loads individual files from the server. Rebuild after changing assets.

To check the local loading path, open the file in Chrome with Playwright CLI and run the local check.

    playwright-cli open "file://$PWD/docs/index.html" --browser chrome
    playwright-cli run-code --filename=tools/check-local.js

To exercise recovery with Playwright CLI, open the local preview and run the check from the project directory. It deliberately interrupts two asset requests and simulates three graphics resets in Chrome, in the aft head, while following Tinuviel and while holding the candy dish.

    playwright-cli open http://localhost:8000/ --browser chrome
    playwright-cli run-code --filename=tools/check-recovery.js

The geometry, light map, water, textures and gallery are static assets indexed by docs/scene.js. The mesh files are compressed binary streams. Serve them as files without adding a Content-Encoding header. No third-party services are needed at runtime.

For a standalone tour, run `node tools/offline.mjs` after the build. Open `output/Dox 16.html` in a WebGL 2 browser. It contains the viewer, scene, photos and fallback gallery.

## Lighting

Tinuviel has separate lighting for the deck and the cabin. After changing the yacht geometry, run `node tools/yacht-light.mjs` on macOS with Clang, then `npm run build`. Pass `deck` or `cabin` to regenerate just that area. Each grid stores diffuse light and local visibility in boat coordinates. Sun shadows update as the boat turns.

The house uses three precomputed lighting assets. To rebake after changes to the model or window positions, run these steps in order.

1. Run `node tools/bounce.mjs` on macOS with Clang. It traces 128 sky directions per point against the published geometry and writes `docs/assets/transfer.bin`. The two channels store nearby visibility and diffuse daylight. Keep the surface bounds in `tools/bounce.cpp` and `src/material.glsl` aligned.
2. Run `node tools/bounce.mjs --daylight` to calculate light returning from the walls, floors and furniture. It traces 768 directions at each of 120,960 points, with up to three diffuse bounces, and saves six directional samples per point in `docs/assets/daylight.bin`. Keep the grid in `tools/daylight.cpp`, `src/real.js` and `src/material.glsl` aligned.
3. Run `node bake.mjs` and open `/bake.html` on the local server. The temporary viewer renders each room into six faces in both lighting modes and filters the results for different surface finishes. Select **Save room atlas** and save the result as `docs/assets/rooms.jpg`. The coordinates in `src/rooms.js` are in world metres.
4. Rebuild with `npm run build` and reload the viewer. Check the galley, piano, front step and waterline in both lighting modes.

The room maps approximate reflected light from a fixed layout. The vanity mirrors and lake use separate reflected cameras. Screen-space shading is recomputed with the geometry when the view changes, then reused for the animated water.

## Lake Union

The neighborhood and lake views are historical reconstructions. The distant shoreline uses Seattle’s [2015 building outlines](https://catalog.data.gov/dataset/building-outlines-2015), [shoreline](https://catalog.data.gov/dataset/seattle-shoreline), [2016 tree canopy](https://catalog.data.gov/dataset/tree-canopy-2016) and [bridge data](https://services.arcgis.com/ZOyb2t4B0UYuYNYH/arcgis/rest/services/Bridges_%28Active%29/FeatureServer/0). Terrain data © Mapzen, USGS 3DEP via [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) with [source credits](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). Building finishes, lighting, boats and small details are approximate.

The scene aims for the mid-2010s. The outlines give the elevation of the highest point on each roof. The renderer separates prominent towers from their lower floors and treats covered marina slips as open structures. The shoreline and the trees are sampled from the survey data.

The [USDA aerial imagery](https://imagery.geoplatform.gov/iipp/rest/services/NAIP/NAIP_plus/ImageServer) informed the Westlake piers and slip layouts. The landmark models use the [AGC Building survey](https://web.seattle.gov/DPD/HistoricalSite/QueryResult.aspx?ID=2147012448), [Lake Union Building photographs](https://cairnwest.com/The-Lake-Union-Building), [Space Needle dimensions](https://www.spaceneedle.com/about/), [Queen Anne tower locations](https://www.rabbitears.info/map.php?location=Queen+Anne+Hill+%28WA%29&request=location&type=location), [Aurora Bridge history](https://www.historylink.org/File/5418) and [Seattle Parks drawings of Gas Works Park](https://www.seattle.gov/Documents/Departments/ParksAndRecreation/Projects/Gas%20Works/Presentation-Landmarks_June2017.pdf). The family photograph through the round window and an overhead view guided the west wing of Union Harbor. Boats, facade finishes and the pattern of lit rooms are estimates. The historical data and visual references come from different years.

### Union Harbor and the southwest breeze

Choose **Union Harbor close-up** (`#union-harbor-close-up`) for the view across the water, **Marina** for the wider view, or **Union Harbor** to orbit from above. The three wings follow the existing pile deck. The family photo through the round window guided the stepped corners, windows, ladder and balcony arrangement. Details outside the photo, furnishings and apartment lighting are estimates. A separate shadow map covers the building, walkways and water below.

In the interactive tour, occasional light breezes move from southwest to northeast at about 2.8 m/s. Watch the boat reflections in **Marina** break up and settle while the longer wakes continue. This is simulated weather. The waves and reflected sunlight share the same timing in `src/swell.glsl`. Reduced motion holds the water still.

### Space Needle

Click or tap the Space Needle on the skyline to zoom in from your current vantage point. Click it again, choose **Zoom out**, or press **Esc** to return to the previous framing. You can also choose **Space Needle** directly after **Deck to downtown** in the view menu, then click the tower for a closer look at the observation deck. Switch to night to see the restaurant and tower lights.

The tower uses the [city landmark designation](https://www.seattle.gov/Documents/Departments/Neighborhoods/HistoricPreservation/Landmarks/RelatedDocuments/space-needle-designation.pdf) for the stance and steel supports and [Olson Kundig's section and north elevation, sheet A3.01](https://www.seattle.gov/documents/Departments/Neighborhoods/HistoricPreservation/Landmarks/LandmarksPreservationBoard/MeetingDocuments/2023/LPB101823SpaceNeedlePP.pdf#page=4) for the levels. The 2017 deck photograph establishes its position beside the AGC Building. The roof, railings, lighting and details of the glazing approximate its appearance before the renovation.

The gold elevator facing the lake runs automatically, with lit windows at night. Its timing follows the Space Needle's [41-second ride to 520 feet](https://www.spaceneedle.com/faq/). The four-second stops are an estimate. The car disappears inside the observation deck and behind the waterfront buildings. Reduced motion keeps it parked in view.

The renderer in `tools/lake/needle.hpp` projects the tower at six times the city resolution. Keep the tower separate from the city sky so that walking moves the two layers at different rates. The first two quarters of `needle.png` store premultiplied daylight and night colors, respectively. The third stores tower coverage in red and foreground occlusion in green and blue. The latter channels span 192 and 768 skyline pixels around column 5616. The fourth stores the visible front, side and trim of the elevator along the guides. Keep this layout and the 2,501 m radius in sync with `src/boat.glsl`. The fallback still at `docs/assets/views/space-needle.jpg` is a daylight capture of the interactive view with controls hidden.

### Queen Anne Hill and Westlake

Choose **Queen Anne Hill** (`#queen-anne-hill`) to see the ridge and broadcast towers from the upper deck, or **Westlake marinas** (`#westlake-marinas`) for the slips and floating homes. Both views have a **Sleepless in Seattle** button. Tap the house itself from any clear view to zoom in. Tap it again, choose **Zoom out**, or press **Esc** to return. Opening **Sleepless in Seattle** directly (`#sleepless-in-seattle`) returns to the marinas on zoom out.

[Lake Life Seattle’s dock guide](https://lake-life-seattle.com/lake-union/westlake/2460-dock/) identifies the end float. [Brian Teutsch’s 2006 photograph](https://commons.wikimedia.org/wiki/File:%22Sleepless_in_Seattle%22_houseboat_%28217224278%29.jpg) and [a more recent view from the lake](https://lake-life-seattle.com/sleepless-in-seattle-floating-home/) informed the asymmetric gable, shingles, trim and deck. The model combines details from different years. The position follows the survey footprint. Boats, lighting and furnishings are estimates.

The hillside uses the original lot orientations, roof heights and canopy. `tools/lake/westdetail.hpp` renders overlapping stretches of shore at twice the skyline resolution and the end float at 16 times the resolution. The daylight and night views share a 4,096 × 4,096 image. Keep the 754 m reference distance and column 8,901 aligned with `src/boat.glsl` and `src/landmarks.js`.

### Gas Works Park

Choose **Gas Works Park** in the view menu to look northwest from the upper deck. Click or tap the park from any unobstructed view to zoom in on the generators. Click again, choose **Zoom out** or press **Esc** to restore the previous framing. The light stays the same throughout.

The city survey locates the towers. The [National Register nomination](https://www.tclf.org/sites/default/files/2025-10/GAS%20WORKS%20PARK%20NATIONAL%20REGISTER%20NOMINATION.pdf#page=8) gives the generator heights and describes the Prow. The [Seattle Parks tower photographs, plan and elevations](https://www.seattle.gov/documents/Departments/Neighborhoods/HistoricPreservation/Landmarks/2025/LPB101525GasWorksParkPPrev.pdf#page=21) inform the domes, stairs, galleries and stacks. The model keeps the walkways shown before the proposed removals. Colors, corrosion patterns, small fittings, visitors, landscaping and night lighting are approximations.

`tools/lake/gasworks.hpp` builds the structures. The extra render in `parkdetail.hpp` includes the distant buildings and canopy in the same depth pass. The 4,096 × 3,584 texture packs daytime above night, with eight samples per skyline texel around the plant and two horizontally at the edges. Keep the 705 m projection and angular bounds in `src/boat.glsl` and `src/landmarks.js` aligned. The fallback image is a daylight capture of the Gas Works Park preset with controls hidden.

### Aurora Bridge

Choose **Aurora Bridge** after **Gas Works Park** for the view from the upper deck. Click or tap the bridge from anywhere you can see it to frame the cantilevers over the Fremont Cut. Drag to inspect the steelwork. Click the bridge again, select **Zoom out** or press **Esc** to return to your previous view. The lighting stays as you set it.

The [Historic American Engineering Record, WA-107](https://tile.loc.gov/storage-services/master/pnp/habshaer/wa/wa0400/wa0440/data/wa0440data.pdf#page=5) and [WSDOT elevation, slide 70](https://pavementvideo.s3.amazonaws.com/2016_WBPP/10_Domestic%20Scan_Advances%20in%20FRP%20Composites_Wilson.pdf#page=70) describe the graded deck, 25-foot panels, 40-foot truss spacing, unequal anchor arms and 150-foot suspended span between two 325-foot cantilevers. The [approach photographs](https://rosap.ntl.bts.gov/view/dot/18456/dot_18456_DS1.pdf#page=16) show how the piers taper. The [Fremont Bridge history](https://www.historylink.org/File/20374) and [view west through both crossings](https://commons.wikimedia.org/wiki/File:Seattle_-_Fremont_Cut_from_Eliza_Ferry_Leary_House_01.jpg) informed the drawbridge and canal. The model approximates individual steel sections, paint, road traffic, moorings and lights. The mountains follow Terrain Tiles elevation profiles from the lake.

`tools/lake/aurora.hpp` builds both bridges. `auroradetail.hpp` renders them with the shoreline, in a 4,096 × 3,840 daylight and night image centered on column 9,688. The central 384 columns get eight times the horizontal resolution of the main skyline. Keep the 1,468 m reference range and hit zones aligned with `src/boat.glsl` and `src/landmarks.js`. The fallback is a daylight capture of the upper-deck preset.

### Rebuilding the waterfront

The regular build uses the finished images in `docs/assets/textures` and the Eastlake footprints in `src/eastlake.json`. To regenerate them on macOS, install Clang and Python 3 with NumPy, Pillow, Requests, SciPy and Shapely 2. Run the following from the project root. The first run downloads public survey data and terrain tiles into `output/lake/geo`. Keep this cache for repeat runs.

    ( set -e
    root="$PWD"
    mkdir -p output/lake/geo
    cd output/lake/geo
    python3 "$root/tools/lake/sources.py" bldg shore trees
    python3 "$root/tools/lake/district.py"
    python3 "$root/tools/lake/ridge.py"
    python3 "$root/tools/lake/olympics.py"
    python3 "$root/tools/lake/hillside.py" > ../eastlake.json
    cd ..
    clang++ -std=c++17 -O3 -mcpu=native "$root/tools/lake/lakeworld.cpp" -framework CoreGraphics -framework ImageIO -framework CoreFoundation -o render
    ./render
    cp eastlake.json "$root/src/eastlake.json"
    cp Daylight.jpg "$root/docs/assets/textures/day.jpg"
    cp Evening.jpg "$root/docs/assets/textures/night.jpg"
    cp Needle.png "$root/docs/assets/textures/needle.png"
    cp GasWorks.jpg "$root/docs/assets/textures/gas-works.jpg"
    cp Aurora.jpg "$root/docs/assets/textures/aurora.jpg"
    cp Westlake.jpg "$root/docs/assets/textures/westlake.jpg"
    cp Kenmore.jpg "$root/docs/assets/textures/kenmore.jpg"
    cd "$root"
    npm run build
    node tools/offline.mjs
    )

The local origin is 47.63913° N, 122.33070° W. In `tools/lake`, x points east, y north and z up from lake level. The reference eye sits 17.3 m west and 14.7 m north of the origin. Both 16,384 × 960 images start facing east, turn clockwise through 360° and place lake level on row 640. Keep the projection in `src/boat.glsl` and reflection sampling in `src/water.glsl` aligned with those dimensions. The nearby Eastlake hillside and Union Harbor are separate 3D meshes in the interactive viewer.

The viewer includes Three.js under the MIT license. The notice is included in docs/tour.js.
