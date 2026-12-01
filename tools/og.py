"""Recreate the social preview image (src/assets/img/og.jpg) from the built home page.

Run from the repo root, after building:  node build.mjs  then  python tools/og.py
Needs Pillow (pip install pillow) and Google Chrome (set CHROME if it is not found).

Chrome opens dist/index.html in a 1200 px wide window, lets the trucks finish rolling
in, and takes a picture. The menu bar is cut off, which leaves the map, the headline
and the trucks: 1200 x 630, the size social networks show.
"""
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
from icons import chrome  # noqa: E402  (same Chrome lookup as the icons)

ROOT = Path(__file__).resolve().parent.parent
PAGE = ROOT / "dist" / "index.html"
OUT = ROOT / "src" / "assets" / "img" / "og.jpg"
HEADER = 76  # height of the menu bar, --header-h in style.css
W, H = 1200, 630


def main():
    if not PAGE.exists():
        sys.exit("dist/index.html not found. Run: node build.mjs")
    with tempfile.TemporaryDirectory() as tmp:
        shot = Path(tmp) / "page.png"
        subprocess.run(
            [
                chrome(), "--headless=new", "--disable-gpu", "--hide-scrollbars",
                "--force-device-scale-factor=1", "--allow-file-access-from-files",
                "--virtual-time-budget=6000", f"--window-size={W},{H + HEADER}",
                f"--screenshot={shot}", PAGE.as_uri(),
            ],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        img = Image.open(shot).convert("RGB").crop((0, HEADER, W, HEADER + H))
        img.save(OUT, "JPEG", quality=84, optimize=True, progressive=True)
    print(f"{OUT.name}  {OUT.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    main()
