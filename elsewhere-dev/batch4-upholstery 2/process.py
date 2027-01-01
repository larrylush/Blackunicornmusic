#!/usr/bin/env python3
"""Toroidal v2 seamless processing for Elsewhere Batch 4 upholstery (partial: 2 of 6)."""
import os
import numpy as np
from PIL import Image, ImageDraw

BASE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(BASE, "raw")

ITEMS = [
    ("upholstery_warm_brown_leather_01",
     "media-generation-photorealistic-seamless-tileab-0-06859e6c-1762-4577-8dec-f9e62ae599e3.webp",
     "Warm brown leather"),
    ("upholstery_dark_cognac_leather_01",
     "media-generation-photorealistic-seamless-tileab-0-5e93f561-71d9-4b69-a497-cbaabe0423d7.webp",
     "Dark cognac leather"),
]

def toroidal_v2(im):
    a = np.asarray(im.convert("RGB")).astype(np.float64)
    h, w = a.shape[:2]
    y = np.arange(h) / h
    x = np.arange(w) / w
    wy = np.sin(np.pi * y) ** 2
    wx = np.sin(np.pi * x) ** 2
    weight = np.outer(wy, wx)[..., None]
    rolled = np.roll(a, (h // 2, w // 2), axis=(0, 1))
    w2 = np.roll(weight, (h // 2, w // 2), axis=(0, 1))
    denom = weight + w2
    out = np.where(denom > 1e-12,
                   (a * weight + rolled * w2) / np.maximum(denom, 1e-12),
                   (a + rolled) / 2.0)
    return Image.fromarray(np.clip(np.round(out), 0, 255).astype(np.uint8), "RGB")

def edge_check(im):
    a = np.asarray(im).astype(int)
    dx = np.abs(a[:, 0] - a[:, -1]).mean()
    dy = np.abs(a[0, :] - a[-1, :]).mean()
    return float(dx), float(dy)

results = []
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
    dx, dy = edge_check(out)
    results.append((name, label, os.path.getsize(path), dx, dy))
    print(name, out.size, out.mode, os.path.getsize(path), f"wrap_dx={dx:.3f} wrap_dy={dy:.3f}")

cell, lab = 512, 36
rows = (len(results) + 1) // 2
sheet = Image.new("RGB", (cell * 2, (cell + lab) * rows), "white")
d = ImageDraw.Draw(sheet)
for i, (name, label, *_ ) in enumerate(results):
    im = Image.open(os.path.join(BASE, name + ".webp")).resize((cell, cell), Image.LANCZOS)
    x, y = (i % 2) * cell, (i // 2) * (cell + lab)
    d.text((x + 8, y + 10), f"{label}  ({name}.webp)", fill="black")
    sheet.paste(im, (x, y + lab))
sheet.save(os.path.join(BASE, "contact-sheet.jpg"), quality=88)
print("contact-sheet.jpg", sheet.size)
