# Elsewhere Batch 4 — Architectural Detailing

Four photorealistic, flat orthographic architectural material textures
generated at **native 2048×2048** with `media.image_gen` (follow-up C,
31 Dec 2026). **No upscale was applied**; 4096×4096 is not native for
these assets. Seamless via toroidal v2 (see below), WebP q92.

| File | Material | Native size | Format |
|---|---|---|---|
| `architectural_brushed_steel_01.webp` | Architectural brushed stainless steel, fine vertical grain | 2048×2048 | WebP q92 |
| `architectural_powder_coated_frame_01.webp` | Dark charcoal powder-coated window frame, fine orange-peel | 2048×2048 | WebP q92 |
| `architectural_rubber_window_seal_01.webp` | Black EPDM rubber window seal, matte fine grain | 2048×2048 | WebP q92 |
| `architectural_anodised_aluminium_01.webp` | Anodised aluminium, pale satin silver-grey | 2048×2048 | WebP q92 |

Each texture has a `<name>_3x3_preview.jpg` (3×3 tiling, 512×512 tiles,
1536×1536 total); all four appear labelled in `contact-sheet.jpg`.
Raw generations are kept in `raw/`; processing script is `process.py`.

Prompts specified neutral diffuse lighting, albedo only, no baked
reflections, no seams/joints/rivets/profile shapes, no perspective,
no objects, no text.

## Still outstanding

- Fine architectural metal mesh, genuine alpha (magenta chroma-key) —
  handled separately; `architectural_metal_mesh_alpha_01.png` /
  `process_mesh.py` may already be present from that pass.
- ZIP `elsewhere-batch4-architectural.zip` — not yet made (mesh pending
  at time of this pass).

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
