"""Prepare site images from the brand banner in design/.

Run from the repo root:  python tools/images.py
Needs Pillow (pip install pillow). Output goes to src/assets/img/.

design/brand-banner.jpg - the 3D shield + "Road77.eu" on the yellow map paper.

The top of the home page is no longer a photo: the map is drawn by tools/map.mjs and
the trucks by src/scenes.mjs. design/mockup-hero.jpg (the picture it used to be) is
kept only for reference. The social preview image (og.jpg) is made by tools/og.py.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "design"
OUT = ROOT / "src" / "assets" / "img"
OUT.mkdir(parents=True, exist_ok=True)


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
    brand()
    for f in sorted(OUT.iterdir()):
        print(f"{f.name:22} {f.stat().st_size / 1024:7.1f} KB")
