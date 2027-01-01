# Elsewhere Batch 4 — Underground Theatre Materials (COMPLETE: 6 of 6)

Photorealistic, flat orthographic material textures for the Elsewhere underground
theatre, generated at native 2048×2048 with media.image_gen. No upscale was
applied; 4096×4096 is **not** native for these assets — the native resolution
is 2048×2048.

**Status: COMPLETE.** All six theatre materials are present, with 3×3 previews
and a contact sheet, in `elsewhere-batch4-theatre.zip`.

## Files

| File | Material | Native size | Format |
|---|---|---|---|
| `theatre_charcoal_acoustic_panels_01.webp` | Charcoal acoustic wall panels | 2048×2048 | WebP q92 |
| `theatre_black_fabric_acoustic_01.webp` | Black fabric acoustic treatment | 2048×2048 | WebP q92 |
| `theatre_dark_industrial_ceiling_01.webp` | Dark painted industrial ceiling | 2048×2048 | WebP q92 |
| `theatre_black_stage_flooring_01.webp` | Black stage flooring (painted boards) | 2048×2048 | WebP q92 |
| `theatre_perforated_acoustic_metal_panels_01.webp` | Perforated acoustic metal panels | 2048×2048 | WebP q92 |
| `theatre_dark_concrete_01.webp` | Subtle dark concrete | 2048×2048 | WebP q92 |

Each texture also has a `<name>_3x3_preview.jpg` (3×3 tiling of 512×512 tiles,
1536×1536 total) and all six appear in `contact-sheet.jpg`. Raw generations
are kept in `raw/` in the working directory (not in the ZIP).

## Generation

- 4 images in the first pass, 2 in the follow-up pass (image tool cap is
  4 generations per response), one per material, at 2048×2048.
- Prompts specified: photorealistic seamless tileable flat orthographic material
  texture filling the square frame, neutral diffuse lighting, no baked
  directional light, no reflections, no perspective, no objects, no text.

## Seamless method (toroidal seamless v2)

Each generated image is blended with a copy of itself rolled by half its width
and half its height, using periodic sin² weights so opposite edges match
exactly (toroidal wrap):

```
wy = sin(pi*y)^2        # y in [0,1) over rows
wx = sin(pi*x)^2        # x in [0,1) over columns
weight = wy * wx
rolled = roll(image, half height, half width)
w2 = roll(weight, half height, half width)
out = (image*weight + rolled*w2) / (weight + w2)
```

Output saved as WebP quality 92 at the native 2048×2048. No upscaling;
4096×4096 would not be native detail. At the four cross points where
`weight + w2 = 0` (edge midpoints), the blend falls back to the plain average
of the image and its rolled copy. Processing script: `process.py` in the
working directory.

## Caveats

- Toroidal blending overlays the half-rolled copy, so strong regular features
  (acoustic-panel seams, ceiling panel seams/rivets, stage board joints,
  perforation holes) can ghost or double faintly, especially near tile
  edges/centre. On the perforated panels the hole grid is not exactly
  half-period aligned, so holes fade/ghost in soft vertical bands mid-panel;
  the panel seam grid itself stays continuous across tiles. Check the 3×3
  previews at intended repeat scale; these read best at large, low-repeat
  scale or where panel rhythm is not scrutinised.
- All six materials are very dark by design; check against scene lighting —
  detail may crush to black without fill.
- Panel/ceiling seam spacing in the source generations is not perfectly
  regular, so repeats will not form a precise architectural grid.
