"""Tests for visuals/retouch.py: a region is filled from its surroundings and bad regions are refused.

They build small synthetic images in memory, so they need only Pillow and pytest, no rendered still.
Run them from visuals/ with uv run --no-project --with pillow --with pytest pytest -q test_retouch.py.
"""

import pytest
from PIL import Image, ImageDraw

from retouch import RetouchError, retouch, ring_median

BACKGROUND = (10, 20, 30)
MARK = (240, 240, 240)
SIZE = (60, 40)
BOX = (20, 15, 40, 25)


def marked_image() -> Image.Image:
    """A flat image with one bright rectangle where the box is."""
    img = Image.new("RGB", SIZE, BACKGROUND)
    ImageDraw.Draw(img).rectangle((BOX[0], BOX[1], BOX[2] - 1, BOX[3] - 1), fill=MARK)
    return img


def test_ring_median_ignores_the_box_itself() -> None:
    assert ring_median(marked_image(), BOX) == BACKGROUND


def test_retouch_removes_the_mark() -> None:
    out = retouch(marked_image(), [BOX])
    centre = ((BOX[0] + BOX[2]) // 2, (BOX[1] + BOX[3]) // 2)
    assert out.getpixel(centre) == BACKGROUND


def test_retouch_refuses_a_region_outside_the_image() -> None:
    with pytest.raises(RetouchError):
        retouch(marked_image(), [(50, 30, 70, 50)])


def test_retouch_refuses_an_empty_region() -> None:
    with pytest.raises(RetouchError):
        retouch(marked_image(), [(10, 10, 10, 20)])
