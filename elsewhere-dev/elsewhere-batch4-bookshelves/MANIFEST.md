# Elsewhere Batch 4 — Library bookshelves (book-spine rows)

Six photographic rows of book spines, straight-on, each representing roughly
1 m of shelving. Books only — no shelf board, wall or props — so each row can
be dropped onto shelving in scene. Book bottoms are aligned to a common
baseline at **y = 900** in every file.

## Files

| File | Content | Size (px) | File size | Transparent | Semi-transparent edge | Opaque | Alpha bbox (x0,y0,x1,y1) |
|---|---|---|---|---|---|---|---|
| library_books_row_01_alpha.png | Old clothbound hardbacks, muted burgundy/green/navy/ochre, gilt bands, gap + horizontal stack of 3 at right | 2048×1024 | 1,966,040 B | 54.70% | 0.403% | 44.90% | 108,223 – 1946,900 |
| library_books_row_02_alpha.png | Modern paperbacks, bright geometric spine designs, one leaning book | 2048×1024 | 1,294,847 B | 53.83% | 0.331% | 45.84% | 52,359 – 1995,900 |
| library_books_row_03_alpha.png | Tall art/academic hardbacks, cream/charcoal/olive/rust, gap + horizontal stack of 2 at left | 2048×1024 | 1,614,109 B | 49.42% | 0.345% | 50.24% | 28,259 – 2013,900 |
| library_books_row_04_alpha.png | Antique leather-bound, raised bands, worn/scuffed, gaps + horizontal stack of 3 centre-left | 2048×1024 | 1,969,693 B | 56.44% | 0.361% | 43.20% | 36,342 – 2013,900 |
| library_books_row_05_alpha.png | Children's/illustrated books, bright patterns, gap + horizontal stack of 4 at right | 2048×1024 | 1,082,551 B | 54.22% | 0.301% | 45.48% | 66,227 – 2019,900 |
| library_books_row_06_alpha.png | Neutral minimalist cream/linen/sage/black, breathing gaps + horizontal stack of 3 at right | 2048×1024 | 1,093,634 B | 60.71% | 0.426% | 38.86% | 113,286 – 1937,900 |

Plus `contact_sheet.jpg` — every row composited on light, dark and checker
backgrounds (downscaled preview only; deliverable PNGs are full size).

## Provenance / alpha honesty

- Generated with `media.image_gen`. The model does not output transparency,
  so rows were generated on a solid magenta background and chroma-keyed
  locally. **Alpha is derived, not native.**
- Generation was done as four native **2048×2048** sheets, each containing
  two rows separated by an empty magenta band. The six delivered rows are
  2048×1024 halves split at y=1024 from those sheets (rows 01+06, 03+04
  share sheets; row 02 and row 05 are halves of the other two sheets, whose
  opposite halves were discarded because a horizontal stack was clipped by
  the frame edge). Raw sheets are retained in `raw/` in the working folder
  (not in the ZIP).
- **No upscaling and no resizing** of any deliverable: every pixel is at
  native generated resolution (longest edge 2048). The only geometric
  operation after keying was a pure integer translation to align book
  bottoms to y=900 (no resampling).
- The generated background was hot magenta rather than literal #FF00FF
  (sampled per sheet, e.g. RGB 200,10,120 to 229,0,166, green channel ≈ 0).
  Keying used magenta-ness = min(R,B) − G with a smoothstep alpha ramp,
  despill by unmixing semi-transparent edge pixels against the sampled
  background colour plus residual magenta suppression.
- Verified for every file: RGBA mode, all four corners alpha 0, genuine
  transparency above/between books (see transparent %), and **RGB zeroed
  (0,0,0) everywhere alpha = 0**, so no magenta can bleed back in filtering.

## Caveats

- Spine lettering is deliberately abstract/illegible pseudo-text (prompted
  that way to avoid fake titles). No readable titles or logos; a few
  glyph-like marks occur (e.g. a "7"-like mark in row 03) and gilt
  ornaments in rows 01/04 are decorative, not text.
- Mostly flat front elevation, but a slight top surface is visible on some
  taller books (rows 03, 05, 06) and the row 05 horizontal stack shows page
  edges at its right end — minor, reads as photographic rather than a
  perspective break.
- Rows 02 and 05 have bold graphic spine designs, so they read more
  "designed/illustrated" than the cloth/leather rows, though still rendered
  as physical books with paper/cloth texture.
- Book-height scale varies between rows (alpha bbox heights 542–678 px):
  paperbacks (02) and antique volumes (04) sit shorter than clothbound (01)
  and children's (05). Scale per row in scene if a uniform shelf height is
  needed; baselines already match at y=900.
- Pink/purple spines were avoided by design so the magenta key stays clean;
  burgundy/red spines keyed without holes.
- No shelf board is included in any row.
