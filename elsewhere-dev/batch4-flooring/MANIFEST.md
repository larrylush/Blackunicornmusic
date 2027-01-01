# Elsewhere Batch 4 — Gallery Flooring

Four photorealistic, flat orthographic flooring textures generated at
**native 2048×2048** with `media.image_gen`. **No upscale was applied**;
4096×4096 is not native for these assets.

| File | Material | Native size | Format |
|---|---|---|---|
| `flooring_premium_polished_concrete_01.webp` | Premium polished architectural concrete | 2048×2048 | WebP q92 |
| `flooring_light_grey_honed_concrete_01.webp` | Light grey honed concrete | 2048×2048 | WebP q92 |
| `flooring_dark_polished_concrete_underground_01.webp` | Dark polished concrete (underground) | 2048×2048 | WebP q92 |
| `flooring_warm_timber_library_01.webp` | Warm natural timber library flooring (oak planks) | 2048×2048 | WebP q92 |

Each texture has a `<name>_3x3_preview.jpg` (3×3 tiling, 512×512 tiles,
1536×1536 total); all four appear labelled in `contact-sheet.jpg`.
Raw generations are kept in `raw/`.

Prompts specified neutral diffuse lighting, albedo only, no baked
reflections, no exaggerated stains, no perspective, no objects, no text.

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
