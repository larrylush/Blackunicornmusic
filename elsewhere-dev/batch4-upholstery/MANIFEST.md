# Elsewhere Batch 4 — Upholstery

Six photorealistic, flat orthographic material textures generated at
**native 2048×2048** with `media.image_gen`. **No upscale was applied**;
4096×4096 is not native for these assets.

| File | Material | Native size | Format |
|---|---|---|---|
| `upholstery_warm_brown_leather_01.webp` | Warm brown leather | 2048×2048 | WebP q92 |
| `upholstery_dark_cognac_leather_01.webp` | Dark cognac leather | 2048×2048 | WebP q92 |
| `upholstery_neutral_woven_01.webp` | Neutral woven upholstery | 2048×2048 | WebP q92 |
| `upholstery_soft_linen_01.webp` | Soft linen | 2048×2048 | WebP q92 |
| `upholstery_natural_oak_01.webp` | Natural oak | 2048×2048 | WebP q92 |
| `upholstery_dark_walnut_01.webp` | Dark walnut | 2048×2048 | WebP q92 |

Each texture has a `<name>_3x3_preview.jpg` (3×3 tiling, 512×512 tiles,
1536×1536 total); all six appear labelled in `contact-sheet.jpg`.
Raw generations are kept in `raw/`.

Prompts specified neutral diffuse lighting, albedo only, no baked
reflections, no perspective, no furniture/objects, no text.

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
No upscaling. Processing scripts: `process.py` (leathers),
`process_followup_b.py` (woven, linen, oak, walnut).

## Caveats

- Toroidal blending can ghost strong features; on these fine-grain
  materials it reads as gentle tonal variation. Check 3×3 previews at
  repeat scale, especially wood grain direction/repetition.
