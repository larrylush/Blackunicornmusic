# Elsewhere Environment V9 — isolated development preview

Baseline: Textures V8.2, cc518117 (development branch), c2c1d5c5 (preview host).
Public gallery entry point and existing V8.2 files are unchanged.

Preview: elsewhere-gallery-v9-dev.html (module elsewhere-gallery-v9-dev.js).

## Changes
- True exterior rendered once to an isolated scene plate, in world space with the existing sky, terrain and real foreground geometry for positional parallax. Re-bakes only on nearby lighting/time changes, not every frame. Uses the original museum geometry and deliberately excludes the front pond and meditation iframe.
- Isolated sauna camera stays isolated while the visitor is inside; main scene is restored on stepping outside. No extra live reflection from sauna. Deck map/normal UV rotation and feathered grass verge.
- Five-metre supplied walk-through sculpture, conservative head-height collision grid, no plinth. Four sofas, corner table, three-quarter height relief lift panel; table at library balcony; seven plant varieties around sauna and sparse elsewhere.
- Fountain source figures and architecture retained, 19,326 static triangles; 420 GPU points replace 13,592 original water particle objects. Shared pond sound and night glow. Closed welded cement coping.
- New arched door leaves use supplied WebP maps, original door pivot and collision; gallery skylights use supplied alpha-converted frame/glass map.
- Theatre relief baked directly from supplied OBJ into a single shared texture; eight two-triangle instances.
- Original sofa image maps were not supplied in the OBJ/MTL bundle. Existing library woven texture and palette used instead. Missing table textures replaced by understated timber/metal finishes.
- The development geometry positions are proposed placement coordinates, requiring visual verification in the actual gallery.

## Verification
- Node syntax check performed.
- All source GLBs inspected for valid aligned JSON/BIN chunks and triangle counts; texture package verified.
- Browser/mobile regression and actual frame-rate measurements remain mandatory before public promotion.

## V9.1 — Atrium corrections
- Replaced the source sculpture with a separately prepared 8.7m tall satin-steel GLB. Actual tube surfaces offset inward by 22mm, preserving the original truss composition and triangle count. Centred exactly at (0,0); protrudes 1.05m through the upper gallery floor level into the central void, with full geometric clearance from the rail.
- Removed all sculpture navigation collision code, kept all architectural collision, and moved atrium spawn and guide destination to (0,5.6), over 3m outside the sculpture footprint. Dev visit persistence is now separate from the public build.
- Baked actual sculpture geometry onto a 768px alpha WebP floor shadow. Existing static environment reflection only; no new rendering passes.
- Removed the four imported atrium sofas; the original designed library sofa remains.
- Lift relief reduced to 3.40m high, 1.63m wide, back aligned with lift pier face. Checked against shop wall and ceiling bounds.
- Tripled scale of the eight indoor pot plants and moved them toward the atrium and shop corners / library perimeter; sauna plant sizes unchanged to preserve the trellis and doors.
- Node module syntax and measured source-model bounds verified. Full interactive WebGL/device smoke test still required.

## V9.1.1 — Table orientation
- Rotated the atrium slatted table -90 degrees about its local X axis, re-normalized to 0.76m high and floor-grounded by its angled leg. Confirmed orientation with the offline model render.
- Removed two unrelated scene/backdrop meshes from the round library table asset; actual pedestal, base and tabletop remain, upright and floor-grounded.
- All four imported black sofas remain removed.

## V9.1.2 — Replacement atrium seating
- Three copies of the supplied curved ODESD2 B1 bench, 2.0m wide (0.50m high). The two west-wall positions and one north-wall position preserve portal and elevator routes; nothing placed near the lift. The source MTL image files were missing, so the two original material regions use warm oak and satin aluminium.
- Original 37,380 triangles reduced to 6,500 per shared bench, with weighted normals. No extra light or shadow render pass; shared contact shadow and bench footprint colliders only.

## V9.1.3 — Walkthrough refinements
- Theatre: eight relief panels now sit forward of a warm 2700K baked LED perimeter wash and dark shadow gap. House/show/blackout and the global dimmer control the shared effect, with no added live lights.
- Library: upright round table now has a clear glass top, glossy black metal pedestal and base; adjusted the adjacent plant and left an empty tabletop for the book.
- Atrium: reduced the corner table to half its former size; increased curved seats to 3m wide (150% of V9.1.2) and placed them against the walls. Added one curved bench to the upper gallery near the lift, clear of the lift doorway.
- Entrance: a moving opaque overlapping meeting stile closes the central gap, and the leaves settle exactly closed.
- Fountain: existing marble texture with world-space mapping; continuous flowing water arcs replace the detached dots. Rippling water surfaces fill both raised basins without an added reflection render.
- Outdoor seating: replaced the three original garden benches with the supplied Burri Maro OBJ geometry (31,040 to 4,800 triangles, one shared 149 KiB GLB). Original image maps were absent; weathered timber and charcoal metal material regions substituted. Original bench locations retained, facing the pond. Procedural fallback remains if the new asset cannot load.
- Source syntax and offline bench geometry verified; actual in-browser rendering, navigation, and on-device performance still require a walkthrough.

## V9.1.4 — The three fountain figures
- Three warm recessed spotlights, one directed upward at each of the supplied figures. Fixture positions are based on inspected figure bounds and the upper basin geometry.
- Local cone falloff and surface-normal shading are applied only in the marble material; the three small fixture lenses warm up at night and follow the building-light dimmer. No additional scene lights, shadow maps or render passes.
- Source syntax checked. Actual visual intensity requires a live gallery walkthrough.
