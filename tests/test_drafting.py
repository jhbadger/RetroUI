"""Drafting: objects, then the window through its own event handlers."""

import json
import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_drafting as dd  # noqa: E402
import retroui as ru  # noqa: E402
from retroui import bits as B  # noqa: E402
from retroui import deskacc  # noqa: E402
from retroui.bits import Bits  # noqa: E402

SHIFT, COMMAND = 1, 8 if sys.platform == "darwin" else 4
WHITE = B.PATTERNS.index(B.WHITE)


def rect(x0, y0, x1, y1, **kw):
    return dict(dict(k="rect", box=[x0, y0, x1, y1], pen=0, fill=None, w=1), **kw)


def words(text, **kw):
    return dict(dict(k="text", x=10, y=10, width=None, text=text, font="Geneva", size=12, style=[],
                     align="left", spacing=1, pen=0, fill=None, w=0), **kw)


SAMPLES = [
    rect(10, 10, 60, 40), rect(10, 10, 60, 40, k="rrect", r=9), rect(10, 10, 60, 40, k="oval", fill=3),
    dict(k="line", pts=[[10, 10], [60, 40]], arrow=3, pen=0, fill=None, w=2),
    dict(k="arc", box=[-40, 10, 60, 70], start=90, extent=-90, pen=0, fill=None, w=1),
    dict(k="poly", pts=[[10, 10], [60, 15], [30, 40]], closed=True, pen=0, fill=5, w=1),
    dict(k="free", pts=[[10, 10], [30, 40], [60, 12]], smooth=True, pen=0, fill=None, w=1),
    words("Hi there"),
    dict(k="picture", box=[10, 10, 26, 20], bits=Bits.from_art(["#..", ".#."]).to_json(), mask=None),
]


@pytest.mark.parametrize("o", SAMPLES, ids=lambda o: o["k"])
def test_every_kind_draws_moves_and_turns(o):
    o = json.loads(json.dumps(o))
    b = Bits(120, 120)
    dd.draw_object(b, o)
    assert b.count()
    was = dd.bounds(o)
    dd.move(o, 20, 30)
    assert dd.bounds(o)[:2] == pytest.approx((was[0] + 20, was[1] + 30))
    dd.move(o, -20, -30)
    cx, cy = (was[0] + was[2]) / 2, (was[1] + was[3]) / 2
    for _ in range(4):
        dd.rotate_left(o, cx, cy)
    assert dd.bounds(o) == pytest.approx(was)
    for _ in range(2):
        dd.remap(o, -1, 2 * cx, 1, 0)
        dd.remap(o, 1, 0, -1, 2 * cy)
    assert dd.bounds(o) == pytest.approx(was)
    c = Bits(120, 120)
    dd.draw_object(c, o)
    assert sum((p ^ q).bit_count() for p, q in zip(b.rows, c.rows)) < 12


def test_hollow_shapes_are_grabbed_by_the_edge():
    o = rect(10, 10, 60, 40)
    assert dd.touches(o, 10, 20) and not dd.touches(o, 30, 25)
    assert dd.touches(dict(o, fill=WHITE), 30, 25)


def test_paragraph_rewraps_when_resized():
    o = words("one two three four five six", width=200)
    h = dd.bounds(o)[3]
    dd.remap(o, 0.3, 0, 1, 0)
    assert o["width"] == 60 and dd.bounds(o)[3] > h


def test_ruler():
    r = dd.Ruler(major=1, minor=4, zero=[10, 0])
    assert r.step == 18 and r.snap(30, 30) == (28, 36)
    assert dd.Ruler(major=0.5, count=2).measure(72) == 4
    assert dd.Ruler(unit="cm").measure(72) == pytest.approx(2.54)


def test_align():
    a, b = rect(0, 0, 10, 10), rect(50, 30, 90, 50)
    dd.align([a, b], "centers", "bottoms")
    assert a["box"] == [40, 40, 50, 50] and b["box"] == [25, 30, 65, 50]


def test_print_leaves_out_blank_pages():
    q = dd.Drawing()
    q.cols, q.rows = 3, 2
    q.objs = [rect(700, 800, 760, 860), rect(570, 10, 590, 30)]
    pages = q.printout(72)
    assert len(pages) == 3
    big = q.printout(288)[0][0]
    assert (big[0].w, big[3]) == (2304, 576)


def test_damaged_files():
    for data in ([], {}, {"retroui": "drafting"},
                 dict(dd.Drawing().to_json(), objects=[{"k": "rect"}])):
        with pytest.raises(ValueError):
            dd.Drawing.from_json(data)


# ---- the window -------------------------------------------------------------
class Ev:
    def __init__(self, x, y, state=0, **kw):
        self.x, self.y, self.state = x + 1, y + 1, state
        self.__dict__.update(kw)


@pytest.fixture
def win(root, real_tk, monkeypatch):
    if not real_tk:
        pytest.skip("needs real Tk")
    held = {}
    monkeypatch.setattr(deskacc, "copy_item", lambda w, i: bool(held.update(i=i)) or True)
    monkeypatch.setattr(deskacc, "paste_item", lambda w: held.get("i"))
    app = ru.RetroApp(theme="system6")
    app.quit_on_last_close = False
    w = dd.DraftingWindow(app)
    root.update()
    yield w
    w.drawing.dirty = False
    if not w.closed:
        w.close()


def drag(w, *pts, state=0):
    w.press(Ev(*pts[0], state))
    for p in pts[1:]:
        w.motion(Ev(*p, state))
    w.release(Ev(*pts[-1], state))


def type_in(w, s):
    for c in s:
        w.key(Ev(0, 0, 0, char=c, keysym="Return" if c == "\n" else c))


def draw(w, tool, *pts, state=0):
    w.set_tool(tool)
    drag(w, *pts, state=state)
    return w.drawing.objs[-1]


def test_tools_and_grid(win):
    for tool in ("hv", "line", "rect", "rrect", "oval", "arc", "free"):
        o = draw(win, tool, (37, 35), (80, 60), (110, 73))
        assert win.tool == "arrow" and win.sel == [o]
        if tool != "free":
            assert dd.bounds(o)[:2] == pytest.approx((36, 36))
    assert len(win.drawing.objs) == 7
    win.undo(True)
    assert len(win.drawing.objs) == 6


def test_command_keeps_the_tool(win):
    draw(win, "rect", (36, 36), (72, 72), state=COMMAND)
    drag(win, (90, 36), (126, 72), state=COMMAND)
    assert win.tool == "rect" and len(win.sel) == 2
    win.set_attribute("fill", 3)
    assert [o["fill"] for o in win.drawing.objs] == [3, 3]


def test_move_resize_duplicate(win):
    o = draw(win, "rect", (36, 36), (72, 72))
    drag(win, (36, 44), (60, 44), (72, 44))
    assert o["box"] == [72, 36, 108, 72]
    drag(win, (108, 72), (144, 81))
    assert o["box"] == [72, 36, 144, 81]
    win.duplicate()
    drag(win, (81, 60), (90, 60), (162, 60))          # the copy, one step over
    a = win.sel[0]["box"][0]
    win.duplicate()
    assert win.sel[0]["box"][0] - a == a - 72
    win.select_all()
    win.group()
    assert len(win.drawing.objs) == 1
    win.turn("left")
    win.ungroup()
    assert len(win.sel) == 3


def test_polygon_reshape_smooth(win):
    win.set_tool("poly")
    for p in ((36, 36), (144, 36), (90, 108), (36, 36)):
        win.press(Ev(*p))
    o = win.drawing.objs[-1]
    assert o["closed"] and len(o["pts"]) == 3
    win.reshape()
    drag(win, (90, 108), (90, 144))
    assert o["pts"][2] == [90, 144]
    win.smooth(True)
    assert o["smooth"]


def test_text_in_a_shape(win):
    draw(win, "rect", (36, 36), (108, 144))
    type_in(win, "some words that wrap")
    t = win.drawing.objs[-1]
    assert t["text"] == "some words that wrap" and t["width"] == 62
    assert len(dd.layout(t).lines) > 1
    win.end_typing()
    win.set_tool("text")
    win.press(Ev(200, 200))
    win.release(Ev(200, 200))
    type_in(win, "Caption")
    win.size.set(24)
    win.restyle()
    win.press(Ev(300, 50))
    assert win.drawing.objs[-1]["size"] == 24 and win.typing is None and win.tool == "arrow"


def test_lock(win, monkeypatch):
    said = []
    monkeypatch.setattr(ru, "alert", lambda *a, **k: said.append(a))
    o = draw(win, "rect", (36, 36), (72, 72))
    win.lock(True)
    drag(win, (36, 50), (60, 50), (90, 50))
    win.clear()
    assert o["box"] == [36, 36, 72, 72] and len(said) == 2 and win.drawing.objs == [o]


def test_views_and_rulers(win):
    draw(win, "oval", (36, 36), (144, 144))
    win.rulers.set(1)
    win.lines.set(1)
    win.show_size.set(1)
    for f in (lambda: win.zoom(0.5), win.reduce_to_fit, lambda: win.zoom(4), lambda: win.zoom(1)):
        f()
    drag(win, (5, 5), (60, 60))                       # the zero point
    assert win.drawing.ruler.zero != [0, 0]


def test_files_clipboard_export(win, tmp_path):
    draw(win, "rrect", (36, 36), (108, 90))
    win.copy()
    win.paste()
    win.copy()
    win.paste(False)
    assert len(win.drawing.objs) == 3 and win.sel[0] is win.drawing.objs[0]
    want = json.loads(json.dumps(win.drawing.objs))
    p = str(tmp_path / "a.draft")
    assert win.write(p) and win.load(p) and win.drawing.objs == want
    for ext, magic in (("png", b"\x89PNG"), ("pdf", b"%PDF"), ("pntg", b"")):
        q = tmp_path / ("a." + ext)
        assert win.export(str(q)) and q.read_bytes().startswith(magic)
    assert B.read_macpaint((tmp_path / "a.pntg").read_bytes())[0].count()
