"""Recreate the icon files from the logo in src/logo.mjs.

Run from the repo root:  python tools/icons.py
Needs Node, Pillow (pip install pillow) and Google Chrome, which draws the logo.

Writes:
  src/assets/img/icon-512.png          shield on a transparent background
  src/assets/img/apple-touch-icon.png  shield on the site's dark background (180 x 180)
  src/static/favicon.ico               16, 32 and 48 px
"""
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "src" / "assets" / "img"
DARK = "#101216"

CHROME_PATHS = [
    os.environ.get("CHROME", ""),
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    shutil.which("google-chrome") or "",
    shutil.which("chromium") or "",
]


def chrome():
    for p in CHROME_PATHS:
        if p and Path(p).exists():
            return p
    sys.exit("Google Chrome not found. Set the CHROME environment variable to its path.")


def render(svg, size, pad, background, out):
    """Draw the SVG centred on a square of `size` px, leaving `pad` px free on every side."""
    page = (
        f'<!doctype html><html><body style="margin:0;background:{background}">'
        f'<div style="width:{size}px;height:{size}px;display:grid;place-items:center">'
        f'<div style="height:{size - 2 * pad}px;aspect-ratio:120/123.5">{svg}</div></div></body></html>'
    )
    with tempfile.TemporaryDirectory() as tmp:
        html = Path(tmp) / "icon.html"
        html.write_text(page, encoding="utf-8")
        subprocess.run(
            [
                chrome(), "--headless=new", "--disable-gpu", "--hide-scrollbars",
                "--force-device-scale-factor=1", "--default-background-color=00000000",
                f"--screenshot={out}", f"--window-size={size},{size}", html.as_uri(),
            ],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )


def main():
    svg = subprocess.run(
        ["node", "-e", "import('./src/logo.mjs').then(m => process.stdout.write(m.iconSvg()))"],
        cwd=ROOT, check=True, capture_output=True, text=True, encoding="utf-8",
    ).stdout

    render(svg, 512, 14, "transparent", IMG / "icon-512.png")

    with tempfile.TemporaryDirectory() as tmp:
        touch = Path(tmp) / "touch.png"
        render(svg, 180, 22, DARK, touch)
        Image.open(touch).convert("RGB").save(IMG / "apple-touch-icon.png", optimize=True)

        big = Path(tmp) / "fav.png"
        render(svg, 256, 4, "transparent", big)
        Image.open(big).convert("RGBA").save(
            ROOT / "src" / "static" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)]
        )

    Image.open(IMG / "icon-512.png").save(IMG / "icon-512.png", optimize=True)
    for f in (IMG / "icon-512.png", IMG / "apple-touch-icon.png", ROOT / "src" / "static" / "favicon.ico"):
        print(f"{f.name:22} {f.stat().st_size / 1024:6.1f} KB")


if __name__ == "__main__":
    main()
