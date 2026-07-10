#!/usr/bin/env python3
"""
Generate the Diggers' Museum PWA icons: a vinyl record with a terracotta label
on a warm-dark background. Drawn as concentric circles with PIL, supersampled
4x for smooth anti-aliased edges, then downscaled to each target size.
"""
from PIL import Image, ImageDraw
from pathlib import Path

OUT = Path(__file__).parent.parent / "public"
OUT.mkdir(exist_ok=True)

# brand palette
BG        = (14, 13, 11)     # #0e0d0b  warm near-black
VINYL     = (26, 23, 19)     # charcoal disc body
GROOVE    = (40, 35, 29)     # groove highlight rings
RIM       = (201, 163, 92)   # #c9a35c brass rim
LABEL     = (232, 84, 47)    # #e8542f needle-drop orange
LABEL_RING= (201, 163, 92)   # brass ring around label
SPINDLE   = (14, 13, 11)     # spindle hole (bg color)
SHEEN     = (60, 53, 44)     # subtle diagonal sheen on the disc

SS = 4  # supersample factor


def draw_icon(px, disc_frac=0.74):
    """Render one square icon at `px` pixels, disc diameter = disc_frac of side."""
    S = px * SS
    img = Image.new("RGB", (S, S), BG)
    d = ImageDraw.Draw(img)
    c = S / 2
    disc_r = S * disc_frac / 2

    def circle(r, fill=None, outline=None, width=1):
        d.ellipse([c - r, c - r, c + r, c + r], fill=fill, outline=outline, width=max(1, int(width)))

    # vinyl body
    circle(disc_r, fill=VINYL)
    # brass rim
    circle(disc_r, outline=RIM, width=S * 0.006)
    # grooves — concentric rings between label and rim
    label_r = disc_r * 0.40
    n = 16
    for i in range(n):
        t = i / (n - 1)
        r = label_r * 1.25 + t * (disc_r * 0.94 - label_r * 1.25)
        circle(r, outline=GROOVE, width=S * 0.0018)
    # center label
    circle(label_r, fill=LABEL)
    circle(label_r, outline=LABEL_RING, width=S * 0.006)
    # spindle hole
    circle(S * 0.018, fill=SPINDLE)

    return img.resize((px, px), Image.LANCZOS)


# standard icons (bold, full disc)
draw_icon(512).save(OUT / "icon-512.png")
draw_icon(192).save(OUT / "icon-192.png")
draw_icon(180).save(OUT / "apple-touch-icon.png")          # iOS Add to Home Screen
draw_icon(32).save(OUT / "favicon-32.png")

# maskable icon (smaller disc inside Android's circular safe zone)
draw_icon(512, disc_frac=0.56).save(OUT / "icon-maskable-512.png")

# favicon.ico (multi-size)
ico = draw_icon(64)
ico.save(OUT / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

print("Icons written to", OUT)
for p in sorted(OUT.glob("*")):
    print(" ", p.name)
