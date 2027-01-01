# Elsewhere Batch 4 — Lift A

Four photorealistic, flat orthographic lift-interior material textures
generated at **native 2048×2048** with `media.image_gen`. **No upscale was
applied**; 4096×4096 is not native for these assets.

| File | Material | Native size | Format |
|---|---|---|---|
| `lift_warm_brushed_brass_01.webp` | Warm brushed brass, fine vertical grain | 2048×2048 | WebP q92 |
| `lift_satin_stainless_steel_01.webp` | Satin stainless steel, fine vertical grain | 2048×2048 | WebP q92 |
| `lift_dark_architectural_metal_01.webp` | Dark architectural metal, near-black matte fine grain | 2048×2048 | WebP q92 |
| `lift_rich_timber_veneer_01.webp` | Rich timber veneer, dark walnut straight vertical grain | 2048×2048 | WebP q92 |

Each texture has a `<name>_3x3_preview.jpg` (3×3 tiling, 512×512 tiles,
1536×1536 total); all four appear labelled in `contact-sheet.jpg`.
Raw generations are kept in `raw/`. Processing script: `process.py`.
No ZIP created yet (per brief).

Prompts specified neutral diffuse lighting, albedo only, no baked
reflections/highlights, no panel seams/joints/rivets/buttons, no
book-matching or plank joints (timber), no perspective, no objects, no text.

## Seamless method (toroidal v2)

Each generated image is blended with a copy of itself rolled by half its
width and half its height, using periodic sin² weights:

```
wy = sin(pi*y)^2        # y in [0,1) over rows
wx = sin(pi*x)^2        # x in [0,1) over columns
weight = wy * wx
rolled = roll(image, half height, half width)
w2 = roll(weight, half height, half width)
out = (image*weight + rolled*w2) / (weight + w2)
```

At points where `weight + w2 = 0`, the blend falls back to the plain
average of image and rolled copy. Output is WebP q92 at native 2048×2048.
No upscaling.

## Caveats

- Toroidal blending overlays the half-rolled copy; with these uniform
  fine-grain materials ghosting is minimal, but timber grain lines can
  faintly double near tile edges/centre — check the 3×3 preview at
  intended repeat scale.
- Dark architectural metal is very dark by design; check against scene
  lighting — detail may crush to black without fill.
- Metals are albedo only: brushed-metal read in scene depends on the
  material's roughness/metalness settings, not baked reflections.

## Note on brass/steel flattening

The brass (and, mildly, steel) source generations carried a strong
low-frequency radial gradient; straight toroidal blending pinched it into
visible quilted creases in the 3×3 preview. Those two were therefore
low-frequency flattened first (periodic FFT Gaussian low-pass, sigma 96px,
subtracted and mean restored — fine brushed grain untouched), then given
the same toroidal v2 sin² blend. Faint pinch dots remain barely visible
on brass at tile edge-midpoints; negligible at normal repeat scale.
Dark metal and timber needed no flattening.
