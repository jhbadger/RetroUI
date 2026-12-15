"""The paint demo's bitmap operations and PNG files."""

import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_paint as dp  # noqa: E402

K, W, R = dp.BLACK, dp.WHITE, (255, 0, 0)


def inked(b, color=K):
    return {(x, y) for y in range(b.h) for x in range(b.w) if b.get(x, y) == color}


def test_new_bitmap_is_white():
    b = dp.Bitmap(5, 4)
    assert len(b.px) == 5 * 4 * 3
    assert inked(b, W) == {(x, y) for x in range(5) for y in range(4)}


def test_set_get_and_clipping():
    b = dp.Bitmap(4, 4)
    assert b.set(1, 2, R) == (1, 2, 2, 3)
    assert b.get(1, 2) == R
    assert b.set(-1, 0, R) is None and b.set(4, 0, R) is None
    assert b.fill_rect(-5, -5, 2, 2, K) == (0, 0, 2, 2)
    assert inked(b) == {(0, 0), (1, 0), (0, 1), (1, 1)}
    assert b.fill_rect(10, 10, 20, 20, K) is None


def test_line_is_connected_and_ends_on_both_points():
    b = dp.Bitmap(20, 20)
    box = b.line(1, 2, 17, 9, 1, K)
    pts = inked(b)
    assert (1, 2) in pts and (17, 9) in pts
    assert len(pts) == 17                      # one pixel per column for a shallow line
    assert box == (1, 2, 18, 10)


def test_thick_round_brush():
    b = dp.Bitmap(20, 20)
    b.stamp(10, 10, 7, K)
    pts = inked(b)
    assert (10, 10) in pts and (7, 10) in pts and (10, 7) in pts
    assert (7, 7) not in pts                   # round, so the corners stay clear


def test_rect_outline_and_filled():
    b = dp.Bitmap(10, 10)
    b.rect(7, 6, 2, 1, 1, K)                   # corners in any order, inclusive
    pts = inked(b)
    assert (2, 1) in pts and (7, 6) in pts and (2, 6) in pts and (7, 1) in pts
    assert (4, 3) not in pts
    assert len(pts) == 2 * 6 + 2 * 4
    b.rect(2, 1, 7, 6, 1, R, filled=True)
    assert len(inked(b, R)) == 36


def _neighbours(p):
    x, y = p
    return {(x + dx, y + dy) for dx in (-1, 0, 1) for dy in (-1, 0, 1)} - {p}


@pytest.mark.parametrize("w,h", [(30, 18), (18, 30), (9, 9), (60, 7)])
def test_oval_outline_is_closed_and_symmetric(w, h):
    b = dp.Bitmap(w + 4, h + 4)
    b.oval(2, 2, w + 1, h + 1, 1, K)
    pts = inked(b)
    assert pts
    assert min(x for x, _ in pts) == 2 and max(x for x, _ in pts) == w + 1
    assert min(y for _, y in pts) == 2 and max(y for _, y in pts) == h + 1
    assert {(w + 3 - x, y) for x, y in pts} == pts             # mirror images
    assert {(x, h + 3 - y) for x, y in pts} == pts
    assert all(_neighbours(p) & pts for p in pts)              # no stray pixels
    # closed: filling the inside doesn't leak out to the corners
    b.flood(2 + w // 2, 2 + h // 2, R)
    assert b.get(0, 0) == W and b.get(w + 3, h + 3) == W


def test_filled_oval_inside_outline():
    a, b = dp.Bitmap(24, 16), dp.Bitmap(24, 16)
    a.oval(1, 1, 22, 14, 1, K)
    b.oval(1, 1, 22, 14, 1, K, filled=True)
    assert inked(a) <= inked(b)
    assert (12, 8) in inked(b) and (12, 8) not in inked(a)


def test_flood_fill_stays_inside():
    b = dp.Bitmap(12, 12)
    b.rect(2, 2, 9, 9, 1, K)
    box = b.flood(5, 5, R)
    assert box == (3, 3, 9, 9)
    assert len(inked(b, R)) == 36
    assert b.get(0, 0) == W
    assert b.flood(5, 5, R) is None             # same colour: nothing to do
    assert b.flood(50, 5, R) is None


def test_flood_fill_snakes_around_corners():
    b = dp.Bitmap(9, 7)
    for x in range(0, 7):
        b.set(x, 2, K)
    for x in range(2, 9):
        b.set(x, 4, K)
    b.flood(0, 0, R)
    assert b.get(0, 6) == R and b.get(8, 3) == R


def test_flip_and_invert():
    b = dp.Bitmap(3, 2)
    b.set(0, 0, R)
    b.flip_h()
    assert b.get(2, 0) == R
    b.flip_v()
    assert b.get(2, 1) == R
    b.invert()
    assert b.get(2, 1) == (0, 255, 255) and b.get(0, 0) == K


def test_ppm_round_trip_and_sub_rectangles():
    b = dp.Bitmap(6, 5)
    b.set(3, 2, R)
    c = dp.Bitmap.from_ppm(b.to_ppm())
    assert (c.w, c.h, c.px) == (6, 5, b.px)
    part = dp.Bitmap.from_ppm(b.to_ppm((2, 1, 5, 4)))
    assert (part.w, part.h) == (3, 3) and part.get(1, 1) == R
    assert dp.Bitmap.from_ppm(b"P6 # comment\n2 1\n255\n" + bytes(6)).get(1, 0) == K
    with pytest.raises(ValueError):
        dp.Bitmap.from_ppm(b"P6\n2 2\n255\n" + bytes(3))


def test_png_save_and_open(root, real_tk, tmp_path):
    if not real_tk:
        pytest.skip("needs real Tk")
    b = dp.Bitmap(7, 5)
    b.oval(0, 0, 6, 4, 1, R, filled=True)
    path = str(tmp_path / "pic.png")
    dp.write_image(root, b, path)
    assert open(path, "rb").read(8) == b"\x89PNG\r\n\x1a\n"
    c = dp.read_image(root, path)
    assert (c.w, c.h, c.px) == (b.w, b.h, b.px)


def test_window_draws(root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk")
    import retroui as ru
    app = ru.RetroApp(theme="system6")
    app.quit_on_last_close = False
    w = dp.PaintWindow(app)
    root.update()

    class Ev:
        state = 0

        def __init__(self, x, y):
            self.x, self.y = x, y

    w.set_tool("rect")
    w.press(Ev(18, 18))
    w.motion(Ev(48, 38))
    w.release(Ev(48, 38))
    assert w.bitmap.get(10, 10) == K and w.bitmap.get(40, 30) == K
    assert w.photo.get(10, 10) == (0, 0, 0)
    w.set_tool("fill")
    w.fg = R
    w.press(Ev(30, 30))
    assert w.bitmap.get(20, 20) == R and w.bitmap.get(5, 5) == W
    w.undo()
    assert w.bitmap.get(20, 20) == W
    w.redo()
    assert w.bitmap.get(20, 20) == R
    for name, _ in ru.available_themes():
        ru.set_theme(name)
        root.update()
    w.dirty = False
    w.close()
