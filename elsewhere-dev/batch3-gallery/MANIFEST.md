# Elsewhere Batch 3 — Gallery Materials

Four photorealistic, flat orthographic material textures for the Elsewhere gallery,
generated at native 2048×2048 with media.image_gen. No upscale was applied;
4096×4096 is **not** native for these assets — the native resolution is 2048×2048.

## Files

| File | Material | Native size | Format |
|---|---|---|---|
| `gallery_interior_plaster_01.webp` | Premium white interior gallery plaster | 2048×2048 | WebP q92 |
| `gallery_polished_concrete_floor_01.webp` | Polished concrete flooring | 2048×2048 | WebP q92 |
| `gallery_charcoal_theatre_01.webp` | Dark charcoal theatre wall | 2048×2048 | WebP q92 |
| `gallery_library_timber_floor_01.webp` | Library timber flooring (oak planks) | 2048×2048 | WebP q92 |

Each texture also has a `<name>_3x3_preview.jpg` (3×3 tiling of 512×512 tiles,
1536×1536 total) and all four appear in `contact-sheet.jpg`.

## Generation

- Exactly 4 images generated, one per material, at 2048×2048.
- Prompts specified: photorealistic seamless tileable flat orthographic material
  texture filling the square frame, neutral diffuse lighting, no baked directional
  light, no reflections, no perspective, no objects, no text.

## Seamless method (toroidal seamless v2)

Same method as `~/workspace/elsewhere-assets/terrain`: each generated image is
blended with a copy of itself rolled by half its width and half its height,
using periodic sin² weights so opposite edges match exactly (toroidal wrap):

```
wy = sin(pi*y)^2        # y in [0,1) over rows
wx = sin(pi*x)^2        # x in [0,1) over columns
weight = wy * wx
rolled = roll(image, half height, half width)
w2 = roll(weight, half height, half width)   # rolled weight shifted half
out = (image*weight + rolled*w2) / (weight + w2)
```

Output saved as WebP quality 92 at the native 2048×2048. No upscaling;
4096×4096 would not be native detail.

Note: at the four cross points where `weight + w2 = 0` (edge midpoints), the
blend falls back to the plain average of the image and its rolled copy.
