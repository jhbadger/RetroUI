"""Easel: painting by way of the window's own event handlers."""

import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_easel as de  # noqa: E402
import retroui as ru  # noqa: E402
from retroui import bits as B  # noqa: E402
from retroui import deskacc  # noqa: E402
from retroui.bits import Bits  # noqa: E402

SHIFT = 1
OPTION, COMMAND = (16, 8) if sys.platform == "darwin" else (8, 4)


def page_with_square(x0=20, y0=20, x1=40, y1=40):
    p = de.Page()
    p.bits.fill(p.bits.mask(B.rect_spans(x0, y0, x1, y1)))
    return p


# ---- the page, no window -------------------------------------------------
def test_brushes():
    assert len(de.BRUSHES) == 32
    assert all(b.count() for b in de.BRUSHES)


def test_hollow_and_filled_shapes():
    for tool in ("rect", "rrect", "oval"):
        b = Bits(60, 60)
        de.draw_shape(b, tool, [(5, 5), (44, 34)], 2)
        assert b.bbox() == (5, 5, 45, 35) and not b.get(25, 20)
        de.draw_shape(b, tool, [(5, 5), (44, 34)], 0, B.BLACK)
        assert b.get(25, 20)
    b = Bits(60, 60)
    b.fill(b.mask(B.rect_spans(0, 0, 60, 60)))
    de.draw_shape(b, "rect", [(5, 5), (44, 34)], 1)     # hollow: what's under stays
    assert b.count() == 3600


def test_transparent_fill_keeps_what_is_below():
    b = Bits(40, 40)
    b.fill(b.mask(B.rect_spans(0, 0, 40, 40)))
    de.draw_shape(b, "rect", [(5, 5), (30, 30)], 0, B.GRAY, mode="or")
    assert b.count() == 1600
    de.draw_shape(b, "rect", [(5, 5), (30, 30)], 0, B.GRAY)
    assert b.count() < 1600


def test_constrain():
    assert de.constrain("line", 0, 0, 50, 4) == (50, 0)
    assert de.constrain("line", 0, 0, 30, 28) == (30, 30)
    assert de.constrain("rect", 10, 10, 0, 40) == (-20, 40)


def test_select_move_undo_redo():
    p = page_with_square()
    p.select_box(10, 10, 50, 50)
    p.checkpoint()
    p.sel.x += 100
    p.drop()
    assert p.bits.bbox() == (120, 20, 140, 40)
    p.flicker()
    assert p.composite().bbox() == (20, 20, 40, 40)
    p.flicker()
    assert p.composite().bbox() == (120, 20, 140, 40)


def test_shrinking_marquee():
    p = page_with_square()
    s = p.select_box(10, 10, 50, 50, shrink=True)
    assert (s.x, s.y, s.bits.w, s.bits.h) == (20, 20, 20, 20)
    p.drop()
    assert p.select_box(100, 100, 120, 120, shrink=True) is None


@pytest.mark.parametrize("what", ["invert", "fill", "trace", "shadow", "flip_h", "flip_v", "rotate"])
def test_edits_undo(what):
    p = page_with_square(20, 20, 45, 40)
    before = p.bits.copy()
    p.select_lasso([(10, 10), (60, 10), (60, 60), (10, 60)])
    assert p.edit(what, B.LIGHT_GRAY)
    if not what.startswith("flip"):
        assert p.composite() != before
    p.undo()
    p.drop()
    assert p.bits == before


def test_trail_spacing():
    p = de.Page()
    p.bits.set(10, 10)
    p.select_box(10, 10, 11, 11)
    p.trail(42, 10, 8)
    p.drop()
    assert [x for x in range(60) if p.bits.get(x, 10)] == [18 - 8, 18, 26, 34, 42]


def test_pattern_pick_up_and_mirrors():
    b = Bits(64, 64)
    b.fill(b.mask(B.rect_spans(0, 0, 64, 64)), B.PATTERNS[9])
    assert de.pick_up_pattern(b, 30, 33) == B.PATTERNS[9]
    assert de.mirror_points(3, 1, 0, 0, "|") == [(3, 1), (-3, 1)]
    assert len(de.mirror_points(3, 1, 0, 0, "|-/\\")) == 8


def test_catalog_pages():
    pages = de.catalog_pages([("a%d" % i, Bits(B.PAGE_W, B.PAGE_H)) for i in range(13)])
    assert [len(p) for p in pages] == [24, 2]


# ---- the window --------------------------------------------------------------
class Ev:
    def __init__(self, x, y, state=0, **kw):
        self.x, self.y, self.state = x, y, state
        self.__dict__.update(kw)


class Hand:
    """Drives a window in page coordinates (at actual size, scrolled to 0, 0)."""

    def __init__(self, w):
        self.w = w

    def drag(self, *pts, state=0):
        self.w.press(Ev(pts[0][0] + 1, pts[0][1] + 1, state))
        for x, y in pts[1:]:
            self.w.motion(Ev(x + 1, y + 1, state))
        self.w.release(Ev(pts[-1][0] + 1, pts[-1][1] + 1, state))

    def type(self, s):
        for c in s:
            self.w.key(Ev(0, 0, 0, char=c, keysym="Return" if c == "\n" else c))


@pytest.fixture
def easel(root, real_tk, monkeypatch):
    if not real_tk:
        pytest.skip("needs real Tk")
    held = {}
    monkeypatch.setattr(deskacc, "copy_item", lambda w, i: bool(held.update(i=i)) or True)
    monkeypatch.setattr(deskacc, "paste_item", lambda w: held.get("i"))
    app = ru.RetroApp(theme="system6")
    app.quit_on_last_close = False
    w = de.EaselWindow(app)
    root.update()
    yield w
    w.page.dirty = False
    if not w.closed:
        w.close()


def test_drawing_tools(easel):
    w, h = easel, Hand(easel)
    for tool in ("line", "rect", "frect", "rrect", "frrect", "oval", "foval", "free", "ffree",
                 "brush", "pencil", "spray"):
        w.page = de.Page()
        w.set_tool(tool)
        h.drag((40, 40), (80, 50), (90, 90))
        assert w.page.bits.count(), tool
        w.undo()
        assert not w.page.bits.count(), tool


def test_shift_squares_and_pencil_inverts(easel):
    w, h = easel, Hand(easel)
    w.set_tool("rect")
    h.drag((40, 40), (100, 60), state=SHIFT)
    assert w.page.bits.bbox() == (40, 40, 101, 101)
    w.set_tool("pencil")
    h.drag((40, 40), (40, 60))
    assert not w.page.bits.get(40, 50)


def test_polygon(easel):
    w, h = easel, Hand(easel)
    w.pattern_index = 0
    w.set_tool("fpoly")
    for p in ((50, 50), (150, 50), (100, 120), (50, 50)):
        w.press(Ev(p[0] + 1, p[1] + 1))
        w.release(Ev(p[0] + 1, p[1] + 1))
    assert w.poly is None and w.page.bits.get(100, 80)
    w.set_tool("poly")
    for p in ((200, 50), (250, 50), (250, 90)):
        w.press(Ev(p[0] + 1, p[1] + 1))
    w.double_click(Ev(251, 91))                        # left open
    assert w.poly is None and not w.page.bits.get(225, 70)


def test_option_copies_command_stretches(easel):
    w, h = easel, Hand(easel)
    w.pattern_index = 0
    w.set_tool("frect")
    h.drag((40, 40), (59, 59))
    w.set_tool("marquee")
    h.drag((40, 40), (60, 60))
    h.drag((50, 50), (150, 50), state=OPTION)
    w.page.drop()
    assert w.page.bits.count() == 800
    h.drag((40, 40), (60, 60))
    h.drag((59, 59), (79, 69), state=COMMAND)
    s = w.page.sel
    assert (s.x, s.y, s.bits.w, s.bits.h) == (40, 40, 40, 30)
    w.width = 8
    n = w.picture().count()
    h.drag((60, 60), (60, 200), state=OPTION | COMMAND)
    assert w.picture().count() > n


def test_text_restyles_until_put_down(easel):
    w, h = easel, Hand(easel)
    w.set_tool("text")
    w.press(Ev(100, 100))
    h.type("Hi\nyou")
    n = w.picture().count()
    w.styles["bold"].set(1)
    w.size.set(24)
    w.restyle()
    assert w.picture().count() > n and not w.page.bits.count()
    w.end_text()
    assert w.page.bits.count() > n


def test_fatbits_and_double_clicks(easel):
    w = easel
    w.set_tool("pencil")
    w.press(Ev(200, 200, COMMAND))
    assert w.fat and w.zoom == 8
    w.press(Ev(300, 300))
    w.release(Ev(300, 300))
    assert w.page.bits.count() == 1
    w.press(Ev(5, 5))                                  # the small picture
    assert not w.fat
    w.tool_double("marquee")
    assert (w.page.sel.bits.w, w.page.sel.bits.h) == w.view_size()
    w.tool_double("eraser")


def test_clipboard_and_files(easel, tmp_path):
    w, h = easel, Hand(easel)
    w.set_tool("frect")
    h.drag((40, 40), (90, 90))
    w.set_tool("lasso")
    h.drag((30, 30), (100, 30), (100, 100), (30, 100), (30, 30))
    w.copy()
    w.paste()
    assert w.page.sel.mode == "lasso" and w.tool == "lasso"
    w.patterns[3] = bytes(range(8))
    want = w.page.composite()
    for name in ("a.pntg", "a.png"):
        assert w.write(str(tmp_path / name)) and w.load(str(tmp_path / name))
        assert w.page.bits == want
        assert not w.page.dirty
    w.load(str(tmp_path / "a.pntg"))
    assert w.patterns[3] == bytes(range(8))


def test_little_windows(easel, root):
    w, h = easel, Hand(easel)
    w.set_tool("frect")
    w.pattern_index = 9
    h.drag((40, 40), (90, 90))
    w.pattern_index = 0
    w.edit_pattern()
    w.press(Ev(60, 60))                                # picks the pattern up
    w.pattern_editor.ok()
    assert w.patterns[0] == B.PATTERNS[9] and w.pattern_editor is None
    p = de.ShowPage(w)
    p.press(Ev(280, 350))
    p.motion(Ev(290, 350))
    p.ok()
    assert w.page.bits.bbox()[0] == 60
    for win in (de.choose_brush(w), de.choose_mirrors(w)):
        root.update()
        win.destroy()
    w.short_cuts()
    d = de.Digitizer(w.win, B.GreyPicture(40, 30, bytes(range(120)) * 10))
    d.ok()
    assert d.result.w and d.result.h
