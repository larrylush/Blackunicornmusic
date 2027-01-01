#!/usr/bin/env python3
"""Toroidal v2 seamless processing, Elsewhere Batch4 upholstery follow-up B (4 of 6)."""
import os
import numpy as np
from PIL import Image

BASE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(BASE, "raw")
ITEMS = [
    ("upholstery_neutral_woven_01",
     "media-generation-photorealistic-seamless-tileab-0-3b8ee3d3-102e-4342-90e2-86d01d488d1a.webp",
     "Neutral woven upholstery"),
    ("upholstery_soft_linen_01",
     "media-generation-photorealistic-seamless-tileab-0-6be4ef83-b2e7-4eff-b7d0-8e2686600ce8.webp",
     "Soft linen"),
    ("upholstery_natural_oak_01",
     "media-generation-photorealistic-seamless-tileab-0-332dd759-7721-4089-9722-c02e73224e6f.webp",
     "Natural oak"),
    ("upholstery_dark_walnut_01",
     "media-generation-photorealistic-seamless-tileab-0-a081fbfd-950f-4b95-ab17-675dae1a4072.webp",
     "Dark walnut"),
]

def toroidal_v2(im):
    a = np.asarray(im.convert("RGB")).astype(np.float64)
    h, w = a.shape[:2]
    wy = np.sin(np.pi * np.arange(h) / h) ** 2
    wx = np.sin(np.pi * np.arange(w) / w) ** 2
    weight = np.outer(wy, wx)[..., None]
    rolled = np.roll(a, (h // 2, w // 2), axis=(0, 1))
    w2 = np.roll(weight, (h // 2, w // 2), axis=(0, 1))
    denom = weight + w2
    out = np.where(denom > 1e-12,
                   (a * weight + rolled * w2) / np.maximum(denom, 1e-12),
                   (a + rolled) / 2.0)
    return Image.fromarray(np.clip(np.round(out), 0, 255).astype(np.uint8), "RGB")

for name, raw, label in ITEMS:
    src = Image.open(os.path.join(RAW, raw))
    assert src.size == (2048, 2048), (name, src.size)
    out = toroidal_v2(src)
    assert out.size == (2048, 2048)
    path = os.path.join(BASE, name + ".webp")
    out.save(path, "WEBP", quality=92, method=6)
    tile = out.resize((512, 512), Image.LANCZOS)
    prev = Image.new("RGB", (1536, 1536))
    for r in range(3):
        for c in range(3):
            prev.paste(tile, (c * 512, r * 512))
    prev.save(os.path.join(BASE, name + "_3x3_preview.jpg"), quality=88)
    a = np.asarray(out).astype(int)
    dx = np.abs(a[:, 0] - a[:, -1]).mean()
    dy = np.abs(a[0, :] - a[-1, :]).mean()
    print(name, out.size, os.path.getsize(path), f"wrap_dx={dx:.3f} wrap_dy={dy:.3f}")
