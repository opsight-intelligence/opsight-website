"""Paints over the small regions listed under "retouch" in manifest.json, in rendered stills, before WebP conversion.

The image model sometimes draws invented lettering or emblems on hulls, cranes and tails, which the site's
no-text rule forbids; each region is filled with the median colour of a thin ring around it, then softened.
Usage: uv run --no-project --with pillow python visuals/retouch.py <render-dir>; it rewrites the PNGs in place.
"""

from __future__ import annotations

import json
import statistics
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

MANIFEST = Path(__file__).with_name("manifest.json")
RING_PX = 6
SOFTEN_RADIUS_PX = 3.0
Box = tuple[int, int, int, int]


class RetouchError(Exception):
    """Raised when a region lies outside the image or is empty."""


def ring_median(img: Image.Image, box: Box) -> tuple[int, int, int]:
    """Median RGB of the pixels in a RING_PX-wide frame just outside the box."""
    x0, y0, x1, y1 = box
    ox0, oy0 = max(0, x0 - RING_PX), max(0, y0 - RING_PX)
    ox1, oy1 = min(img.width, x1 + RING_PX), min(img.height, y1 + RING_PX)
    pixels = [
        img.getpixel((x, y))
        for y in range(oy0, oy1)
        for x in range(ox0, ox1)
        if not (x0 <= x < x1 and y0 <= y < y1)
    ]
    return tuple(int(statistics.median(p[c] for p in pixels)) for c in range(3))  # type: ignore[return-value]


def retouch(img: Image.Image, boxes: list[Box]) -> Image.Image:
    """Fill every box with its ring median, then soften the filled areas so no hard edge shows."""
    out = img.convert("RGB")
    mask = Image.new("L", out.size, 0)
    draw_mask = ImageDraw.Draw(mask)
    draw_img = ImageDraw.Draw(out)
    for box in boxes:
        x0, y0, x1, y1 = box
        if not (0 <= x0 < x1 <= out.width and 0 <= y0 < y1 <= out.height):
            raise RetouchError(f"region {box} is outside the {out.width}x{out.height} image or empty")
        draw_img.rectangle((x0, y0, x1 - 1, y1 - 1), fill=ring_median(out, box))
        draw_mask.rectangle((x0 - RING_PX, y0 - RING_PX, x1 + RING_PX, y1 + RING_PX), fill=255)
    softened = out.filter(ImageFilter.GaussianBlur(SOFTEN_RADIUS_PX))
    return Image.composite(softened, out, mask.filter(ImageFilter.GaussianBlur(SOFTEN_RADIUS_PX)))


def main(render_dir: Path) -> None:
    """Retouch every still in the manifest that lists regions and whose PNG is in render_dir."""
    stills = json.loads(MANIFEST.read_text())["stills"]
    for still in stills:
        boxes = [tuple(b) for b in still.get("retouch", [])]
        png = render_dir / f"{still['name']}.png"
        if not boxes or not png.exists():
            continue
        retouch(Image.open(png), boxes).save(png)  # type: ignore[arg-type]
        print(f"{still['name']}: {len(boxes)} region(s) retouched")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
