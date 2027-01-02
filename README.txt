Women and Words — restored WebGL book asset pack
================================================

Cover + pages 1–57 + plain back; 59 JPEG textures, all 1024×1448.
The original supplied cover and back cover are unchanged. Manifest and
page order are unchanged.

Restoration: page-by-page crop and perspective correction, local paper
illumination normalisation, neutral warm paper tone on monochrome interior
pages, reduced reverse-side print show-through, light sharpening.
No OCR, retyping, or generative reconstruction was used. Some original
curvature, edge marks and faint ghost text remain. The three approved sample
pages (1, 21, 47) are unchanged from the restoration test.

REPLACEMENT PHOTOS
Pages 14, 41, 44 and 53 were replaced with complete new photographs supplied
by Laurence on 1 January 2027, then processed using the same restoration
settings. Text and printed page numbers are now visible on all four.
Some older pages still have residual curvature or edge/shadow marks;
page 40 is particularly distorted.

ELSEWHERE / THREE.js
- Treat each file as a page face, pair pages using manifest.json as a guide.
- Use texture.colorSpace = THREE.SRGBColorSpace, mipmaps, and sensible
  anisotropic filtering.
- Load only nearby spreads; dispose of textures when no longer needed.
- Use a lower resolution cover for the physical book viewed from afar.
- Do not preload all 59 full-size textures into GPU memory.
- Keep publication pending approval.
