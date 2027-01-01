# Elsewhere Batch 3 — FOLIAGE pack

Generated 2026-12-31 with media.image_gen at native 2048x2048 (no upscale, no resize of the PNGs).
Prompts demanded photorealistic isolated vegetation cutout, genuine transparent alpha, no pot/background/ground shadow/white halo, neutral diffuse light, irregular silhouette, billboard-ready, with a uniform solid magenta fallback if transparency was impossible.

## Alpha — honest provenance

The image model did **not** output transparency: all four generations arrived as RGB WebP (alpha extrema 255-255, 0% transparent) on a near-uniform magenta background (the prompted fallback), with no pot, ground or shadow. Alpha was therefore created locally by chroma keying, not claimed as native:
- Key colour sampled per image as the median of the four 80x80 corners.
- Alpha = min(distance-to-key alpha [smoothstep 25-110], magenta-excess alpha [min(R,B)-G]), smoothstep-feathered, 0.5px Gaussian feather, alpha <0.04 snapped to 0, >0.97 to 1.
- Foreground colour unmixed from the key (obs = alpha*fg + (1-alpha)*key) and residual magenta excess capped at 12, to remove pink fringe/halo.
- Verified with PIL/numpy after saving: mode RGBA, alpha min 0 / max 255, all four corners alpha 0, and visually on the checkerboard contact sheet (contact-sheet.jpg). No magenta halo visible at contact-sheet scale; ornamental-grass plumes retain a slight pink-beige tint and genuinely feathery semi-transparent edges.

## Files

| File | Subject | Size | Mode | Transparent | Semi-transparent | Opaque | Alpha bbox (x0,y0,x1,y1) | Key RGB | Bytes |
|---|---|---|---|---|---|---|---|---|---|
| sauna_ivy_alpha_01.png | Climbing ivy (trellis) | 2048x2048 | RGBA | 64.16% | 4.081% | 31.76% | (368, 35, 1685, 2018) | (254, 1, 228) | 4046429 |
| sauna_fern_alpha_01.png | Fern | 2048x2048 | RGBA | 56.99% | 5.907% | 37.1% | (42, 132, 2003, 1956) | (254, 1, 230) | 4745596 |
| sauna_shrub_alpha_01.png | Medium shrub | 2048x2048 | RGBA | 51.53% | 2.923% | 45.55% | (98, 204, 1949, 1840) | (253, 0, 195) | 4724704 |
| sauna_ornamental_grass_alpha_01.png | Ornamental grass | 2048x2048 | RGBA | 62.17% | 10.476% | 27.36% | (155, 34, 1903, 2047) | (247, 0, 159) | 5020490 |

- contact-sheet.jpg — 2x2 checkerboard proof sheet (1280x1352), labels included.
- MANIFEST.md — this file.
- Raw model WebP generations kept locally in raw/ for audit; not included in the ZIP.

## Quality caveats / billboard notes

- Ivy: tall narrow clump (bbox x 368-1685), vines/leaves only, no trellis structure — overlay on trellis geometry; base ends ~y2018.
- Fern: wide rosette, fronds droop well below the crown centre (bbox y 132-1956); plant the crown, not the image bottom, or fronds will sink below ground.
- Shrub: dense rounded bush, no visible trunk/ground line, bottom edge y~1840 — sink slightly into ground/planter to seat it.
- Ornamental grass: base cropped by the bottom image edge (bbox y to 2047), which suits ground planting; seed plumes are feathery/semi-transparent (10.48% semi pixels) and slightly pink-beige — use alphaTest ~0.35-0.5 or transparent blending with depthWrite off to avoid sorting artefacts. Same advice, milder, for fern/ivy fine stems.
- Transparent-pixel RGB is zeroed, so use premultiplied-aware filtering / alphaTest rather than linear blending at distance to avoid dark mip fringe.
- All four: neutral diffuse light, no cast/ground shadow baked in, irregular silhouettes, no white halo.
