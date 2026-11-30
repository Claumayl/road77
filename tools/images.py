"""Prepare site images from the two source files in design/.

Run from the repo root:  python tools/images.py
Needs Pillow (pip install pillow). Output goes to src/assets/img/.

design/mockup-hero.jpg  - the homepage mockup. The menu at the top and the
                          city strip at the bottom are baked into the picture,
                          so both are cropped away and rebuilt as real HTML.
design/brand-banner.jpg - the 3D shield + "Road77.eu" on the yellow map paper.

The animated layer over the hero picture (src/scenes.mjs) is positioned on the
2048 x 870 crop made here, and on the phone crop below. Change either crop and
the pins and streaks have to be placed again.
"""
import random
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "design"
OUT = ROOT / "src" / "assets" / "img"
OUT.mkdir(parents=True, exist_ok=True)


def hero():
    full = Image.open(SRC / "mockup-hero.jpg").convert("RGB")
    img = full.crop((0, 150, 2048, 1020))  # 2048 x 870, no menu, no city strip
    px = img.load()

    # The tip of the baked-in logo survives the crop (x 82..278, y 0..60).
    # Paint it out by blending the sea colour found on either side of it.
    random.seed(7)
    x0, x1, yb = 82, 278, 60

    def avg(xs, y):
        cols = [px[x, y] for x in xs]
        return [sum(c[i] for c in cols) / len(cols) for i in range(3)]

    patch = Image.new("RGB", (x1 - x0, yb))
    pp = patch.load()
    for y in range(yb):
        left = avg(range(x0 - 14, x0 - 2), y)
        right = avg(range(x1 + 2, x1 + 14), y)
        for x in range(x0, x1):
            t = (x - x0) / (x1 - x0)
            n = random.uniform(-1.5, 1.5)
            pp[x - x0, y] = tuple(
                int(max(0, min(255, left[i] * (1 - t) + right[i] * t + n)))
                for i in range(3)
            )
    patch = patch.filter(ImageFilter.GaussianBlur(0.6))
    mask = Image.new("L", (x1 - x0, yb), 0)
    mp = mask.load()
    for y in range(yb):
        for x in range(x1 - x0):
            fx = min(x, x1 - x0 - 1 - x) / 8.0
            fy = (yb - 1 - y) / 8.0
            mp[x, y] = int(255 * max(0, min(1, fx, fy)))
    img.paste(patch, (x0, 0), mask)

    img.save(OUT / "hero-2048.webp", "WEBP", quality=80, method=6)
    img.resize((1280, 544), Image.LANCZOS).save(
        OUT / "hero-1280.webp", "WEBP", quality=80, method=6
    )
    img.resize((1600, 680), Image.LANCZOS).save(
        OUT / "hero-1600.jpg", "JPEG", quality=80, optimize=True, progressive=True
    )

    # Phones: a tighter crop on the orange truck, so it stays readable.
    mobile = img.crop((930, 250, 1900, 870))
    mobile.save(OUT / "hero-mobile.webp", "WEBP", quality=78, method=6)

    # Social preview (1200 x 630).
    og = img.resize((1483, 630), Image.LANCZOS).crop((283, 0, 1483, 630))
    og.save(OUT / "og.jpg", "JPEG", quality=82, optimize=True, progressive=True)


def brand():
    full = Image.open(SRC / "brand-banner.jpg").convert("RGB")

    # Shield + wordmark + tyre track, used in the "our story" section.
    full.crop((20, 540, 1600, 1160)).save(
        OUT / "brand-band.webp", "WEBP", quality=82, method=6
    )

    # Plain yellow map paper: the clean top of the banner, mirrored downwards
    # so the section background can be tall without a visible seam.
    top = full.crop((0, 0, 1600, 540))
    tex = Image.new("RGB", (1600, 1080))
    tex.paste(top, (0, 0))
    tex.paste(top.transpose(Image.FLIP_TOP_BOTTOM), (0, 540))
    tex.save(OUT / "paper.webp", "WEBP", quality=68, method=6)


if __name__ == "__main__":
    hero()
    brand()
    for f in sorted(OUT.iterdir()):
        print(f"{f.name:22} {f.stat().st_size / 1024:7.1f} KB")
