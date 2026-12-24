#!/usr/bin/env python3
"""RetroUI demo: Drafting, a drawing program in the manner of 1984.

Where Easel (demo_easel.py) paints dots, Drafting keeps every line, box, oval,
arc, polygon and piece of text as a thing of its own, to be picked up, resized,
refilled, grouped, lined up and duplicated later.  It has rulers with a movable
zero point and custom scales, a grid, reduced and enlarged views, 38 patterns
for insides and outlines, and drawings of up to 60 pages.

    Shift            squares, circles, level and upright lines; add to the selection
    Command          keep the tool, and the selection, for the next shape
    Double-click     finish a polygon; edit a piece of text
    type             with one shape selected: words wrapped to fit inside it
    Command-D        duplicate; move the copy, and the next one keeps the step

Drawings save as .draft files (JSON).  Export makes PNG, PDF or, for Easel,
MacPaint pictures, and Copy and Paste carry shapes to Easel and Writer.

    python3 demo_drafting.py [theme] [drawing.draft]
    python3 demo_drafting.py --build-app [DIR]    # macOS "RetroUI Drafting.app"

Needs nothing beyond Tk.  Off macOS, Pillow (if installed) supplies the fonts.
"""

import copy
import functools
import json
import math
import os
import sys
import tkinter as tk

import retroui as ru
from retroui import bits as B
from retroui import deskacc
from retroui import draw as d
from retroui.bits import Bits

# app icon: a set square, a circle and a ruled line
ICON = ru.Icon.pixel_art([
    "KKKKKKKKKKKKKKKK",
    "KWWWWWWWWWWWWWWK",
    "KWKWWWWWWKKKKWWK",
    "KWKKWWWWKWWWWKWK",
    "KWKBKWWWKWWWWKWK",
    "KWKBBKWWKWWWWKWK",
    "KWKBWBKWWKKKKWWK",
    "KWKBWWBKWWWWWWWK",
    "KWKBWWWBKWWWWWWK",
    "KWKBBBBBBKWWWWWK",
    "KWKKKKKKKKKWWWWK",
    "KWWWWWWWWWWWWWWK",
    "KYYYYYYYYYYYYYYK",
    "KYKYKYKYKYKYKYKK",
    "KYKYYYKYYYKYYYKK",
    "KKKKKKKKKKKKKKKK",
], {"K": (0, 0, 0), "W": (255, 255, 255), "B": (120, 160, 210), "Y": (240, 210, 110)},
    plate=((215, 225, 235), (150, 170, 195)))
APP_OPTIONS = dict(name="RetroUI Drafting", icon=ICON,
                   documents=[("Drafting drawing", ["draft"])])

INCH, CM = 72.0, 72 / 2.54
PENS = (0, 1, 2, 4, 6)
MAX_COLS, MAX_ROWS = 12, 5
SPACINGS = (0.5, 1, 1.5, 2)
DIVISIONS = (1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 24, 32)
CLOSED = ("rect", "rrect", "oval", "poly", "free")
_MAC = sys.platform == "darwin"


def modifiers(e):
    """(shift, command) held during an event."""
    s = e.state if isinstance(e.state, int) else 0
    return bool(s & 1), bool(s & (8 if _MAC else 4))


# --------------------------------------------------------------------------
# Objects: plain dicts, so that a drawing is JSON as it stands.  Measurements
# are points (1/72 inch) from the drawing's top-left corner.
#
#   line               pts (two), arrow (0 none, 1 end, 2 start, 3 both)
#   rect rrect oval    box [x0, y0, x1, y1], r (corner radius)
#   arc                box of the whole ellipse, start, extent (degrees)
#   poly free          pts, closed, smooth
#   text               x, y, width (None: only breaks at returns), text, font,
#                      size, style, align, spacing
#   picture            box, bits, mask
#   group              items
#
# All but pictures and groups have pen and fill (pattern numbers or None) and
# w, the line width.
# --------------------------------------------------------------------------
@functools.lru_cache(maxsize=400)
def _layout(text, font, size, style, align, width, spacing):
    return B.TextLayout(text, font, size, style, align, width, spacing)


def layout(o):
    w = o["width"]
    return _layout(o["text"], o["font"], o["size"], tuple(sorted(o["style"])), o["align"],
                   None if w is None else max(8, int(round(w))), o["spacing"])


@functools.lru_cache(maxsize=100)
def _picture(bits, mask):
    b = Bits.from_json(json.loads(bits))
    return b, Bits.from_json(json.loads(mask)) if mask != "null" else Bits.solid(b.w, b.h)


def picture(o):
    return _picture(json.dumps(o["bits"], sort_keys=True), json.dumps(o.get("mask"), sort_keys=True))


def outline(o):
    """The points a line, arc, polygon or freehand shape is drawn through."""
    if o["k"] == "arc":
        return B.arc_points(*o["box"], o["start"], o["extent"])
    if o.get("smooth"):
        return B.smooth_points(o["pts"], o.get("closed"))
    return o["pts"]


def bounds(o):
    k = o["k"]
    if k == "group":
        return union(o["items"])
    if k == "text":
        t = layout(o)
        return (o["x"], o["y"], o["x"] + t.width, o["y"] + t.height)
    if k in ("rect", "rrect", "oval", "picture"):
        return tuple(o["box"])
    p = outline(o) if k == "arc" else o["pts"]
    xs, ys = [q[0] for q in p], [q[1] for q in p]
    return min(xs), min(ys), max(xs), max(ys)


def union(objs):
    bs = [bounds(o) for o in objs]
    return (min(b[0] for b in bs), min(b[1] for b in bs),
            max(b[2] for b in bs), max(b[3] for b in bs))


def each(objs):
    """Every object, those inside groups included, but not the groups."""
    for o in objs:
        if o["k"] == "group":
            yield from each(o["items"])
        else:
            yield o


def remap(o, sx, tx, sy, ty):
    """Move and scale: x becomes sx * x + tx, and y likewise.  Negative scales
    flip.  Text keeps its size and stays readable; only its width changes."""
    if o["k"] == "group":
        for i in o["items"]:
            remap(i, sx, tx, sy, ty)
        return
    if o["k"] == "text":
        x0, y0, x1, y1 = bounds(o)
        if o["width"] is not None:
            o["width"] = max(8, o["width"] * abs(sx))
        w, h = bounds(o)[2] - x0, bounds(o)[3] - y0
        o["x"] = sx * x0 + tx if sx > 0 else sx * (x0 + x1) / 2 + tx - w / 2
        o["y"] = sy * y0 + ty if sy > 0 else sy * (y0 + y1) / 2 + ty - h / 2
        return
    if "pts" in o:
        o["pts"] = [[sx * x + tx, sy * y + ty] for x, y in o["pts"]]
    if "box" in o:
        x0, y0, x1, y1 = o["box"]
        a, b = sorted((sx * x0 + tx, sx * x1 + tx))
        c, e = sorted((sy * y0 + ty, sy * y1 + ty))
        o["box"] = [a, c, b, e]
    if o["k"] == "arc":
        if sx < 0:
            o["start"], o["extent"] = 180 - o["start"], -o["extent"]
        if sy < 0:
            o["start"], o["extent"] = -o["start"], -o["extent"]
    if o["k"] == "picture" and (sx < 0 or sy < 0):
        b, m = picture(o)
        if sx < 0:
            b, m = b.flipped_h(), m.flipped_h()
        if sy < 0:
            b, m = b.flipped_v(), m.flipped_v()
        o["bits"], o["mask"] = b.to_json(), m.to_json()


def move(o, dx, dy):
    remap(o, 1, dx, 1, dy)


def rotate_left(o, cx, cy):
    turn = lambda x, y: [cx + y - cy, cy - (x - cx)]
    k = o["k"]
    if k == "group":
        for i in o["items"]:
            rotate_left(i, cx, cy)
    elif k == "text":                            # moves round, but stays upright
        x0, y0, x1, y1 = bounds(o)
        x, y = turn((x0 + x1) / 2, (y0 + y1) / 2)
        move(o, x - (x0 + x1) / 2, y - (y0 + y1) / 2)
    else:
        if "pts" in o:
            o["pts"] = [turn(*p) for p in o["pts"]]
        if "box" in o:
            (a, b), (c, e) = turn(*o["box"][:2]), turn(*o["box"][2:])
            o["box"] = [min(a, c), min(b, e), max(a, c), max(b, e)]
        if k == "arc":
            o["start"] += 90
        if k == "picture":
            b, m = picture(o)
            o["bits"], o["mask"] = b.rotated().to_json(), m.rotated().to_json()


# ---- drawing ------------------------------------------------------------------
def draw_object(b, o, s=1, ox=0, oy=0, solid=False):
    """Draw at scale ``s`` with the point (ox, oy) in the corner of ``b``.
    ``solid`` blackens everything the object covers, to make a mask."""
    k = o["k"]
    if k == "group":
        for i in o["items"]:
            draw_object(b, i, s, ox, oy, solid)
        return
    X, Y = (lambda x: int(round((x - ox) * s))), (lambda y: int(round((y - oy) * s)))
    if k == "picture":
        bits, mask = picture(o)
        x0, y0, x1, y1 = X(o["box"][0]), Y(o["box"][1]), X(o["box"][2]), Y(o["box"][3])
        w, h = max(1, x1 - x0), max(1, y1 - y0)
        if (w, h) != (bits.w, bits.h):
            bits, mask = bits.scaled(w, h), mask.scaled(w, h)
        b.blit(mask if solid else bits, x0, y0, mask=mask)
        return
    scale = max(1, int(s))
    origin = (int(round(-ox * s)), int(round(-oy * s)))

    def paint(spans, pattern):
        b.fill(spans if isinstance(spans, dict) else b.mask(spans),
               B.BLACK if solid else B.PATTERNS[pattern], origin=origin, scale=scale)
    fill, pen = o["fill"], o["pen"]
    n = max(1, int(round(o["w"] * s))) if o["w"] and pen is not None else 0
    if k == "text":
        x0, y0, x1, y1 = bounds(o)
        if fill is not None:
            paint(B.rect_spans(X(x0), Y(y0), X(x1), Y(y1)), fill)
        t = layout(o)
        if solid:
            part = Bits(b.w, b.h)
            t.draw(part, (x0 - ox) * s, (y0 - oy) * s, s)
            for style in ("outline", "shadow"):
                if style in o["style"]:
                    part = part.grown()
            b.blit(part, 0, 0, "or")
        else:
            t.draw(b, (x0 - ox) * s, (y0 - oy) * s, s)
        return
    if k in ("rect", "rrect", "oval"):
        x0, y0, x1, y1 = o["box"]
        box = X(x0), Y(y0), X(x1) + n, Y(y1) + n
        r = o.get("r", 0) * s

        def spans(inset):
            a, c, e, f = box[0] + inset, box[1] + inset, box[2] - inset, box[3] - inset
            if a >= e or c >= f:
                return []
            if k == "oval":
                return B.oval_spans(a, c, e, f)
            return B.round_rect_spans(a, c, e, f, r - inset) if k == "rrect" else \
                B.rect_spans(a, c, e, f)
        outer = b.mask(spans(0))
        inner = b.mask(spans(n)) if n else outer
        if n and k != "rect":                    # thin curves stay unbroken
            g = outer.get
            inner = {y: m & g(y, 0) << 1 & g(y, 0) >> 1 & g(y - 1, 0) & g(y + 1, 0)
                     for y, m in inner.items()}
        if fill is not None:
            paint(inner, fill)
        if n:
            paint({y: m & ~inner.get(y, 0) for y, m in outer.items()}, pen)
        return
    pts = [((x - ox) * s, (y - oy) * s) for x, y in outline(o)]
    if fill is not None and k != "line":
        inside = pts
        if k == "arc":
            q = o["box"]
            inside = pts + [(((q[0] + q[2]) / 2 - ox) * s, ((q[1] + q[3]) / 2 - oy) * s)]
        paint(B.poly_spans(inside), fill)
    if n:
        paint(B.stroke_spans(pts, n, bool(o.get("closed"))), pen)
        for end in (1, 2):
            if o.get("arrow", 0) & end:
                (xa, ya), (xb, yb) = (pts[-2], pts[-1]) if end == 1 else (pts[1], pts[0])
                size = (7 + 2.5 * o["w"]) * s
                a = math.atan2(yb - ya, xb - xa)
                h = n / 2
                paint(B.poly_spans([(xb + h, yb + h)] + [
                    (xb + h - size * math.cos(a + q), yb + h - size * math.sin(a + q))
                    for q in (0.38, -0.38)]), pen)


def render(objs, w, h, s=1, ox=0, oy=0, under=None):
    """A ``w`` x ``h`` picture of ``objs`` over ``under(bits)``."""
    b = Bits(w + 4, h + 4)                       # a margin, so clipped curves stay open
    ox, oy = ox - 2 / s, oy - 2 / s
    if under:
        under(b, ox, oy)
    for o in objs:
        x0, y0, x1, y1 = bounds(o)
        pad = 24 + 4 / s
        if x1 + pad >= ox and y1 + pad >= oy and x0 - pad <= ox + b.w / s and y0 - pad <= oy + b.h / s:
            draw_object(b, o, s, ox, oy)
    return b.crop(2, 2, w + 2, h + 2)


def snapshot(objs):
    """(bits, mask) of some objects at actual size, trimmed."""
    x0, y0, x1, y1 = union(objs)
    ox, oy = math.floor(x0) - 24, math.floor(y0) - 24
    w, h = min(4096, int(x1 - ox) + 26), min(4096, int(y1 - oy) + 26)
    bits, mask = render(objs, w, h, 1, ox, oy), Bits(w, h)
    for o in objs:
        draw_object(mask, o, 1, ox, oy, solid=True)
    mask.rows = [m | r for m, r in zip(mask.rows, bits.rows)]
    box = mask.bbox() or (0, 0, 1, 1)
    return bits.crop(*box), mask.crop(*box)


def touches(o, x, y, s=1):
    """Is (x, y) on the object?  The inside counts only if it is filled."""
    if o["k"] in ("text", "picture"):
        x0, y0, x1, y1 = bounds(o)
        return x0 - 1 <= x <= x1 + 1 and y0 - 1 <= y <= y1 + 1
    if o["k"] == "group":
        return any(touches(i, x, y, s) for i in o["items"])
    b = Bits(11, 11)
    q = o if o["w"] and o["pen"] is not None or o["fill"] is not None else dict(o, w=1, pen=0)
    draw_object(b, q, s, x - 5 / s, y - 5 / s, solid=True)
    return any(b.get(i, j) for i in range(3, 8) for j in range(3, 8))


# --------------------------------------------------------------------------
# Ruler and drawing (no Tk)
# --------------------------------------------------------------------------
class Ruler:
    """Units, divisions and the zero point.  ``step`` is the grid."""

    def __init__(self, **kw):
        self.unit, self.major, self.minor, self.count = "inch", 1, 8, 1
        self.zero, self.locked = [0.0, 0.0], False
        for k, v in kw.items():
            if k in self.__dict__:
                setattr(self, k, v)

    @property
    def big(self):
        return (INCH if self.unit == "inch" else CM) * self.major

    @property
    def step(self):
        return self.big / self.minor

    def snap(self, x, y):
        zx, zy = self.zero
        return (zx + round((x - zx) / self.step) * self.step,
                zy + round((y - zy) / self.step) * self.step)

    def measure(self, v):
        """A length in the ruler's own numbering."""
        return v / self.big * self.count


class Drawing:
    def __init__(self):
        self.objs, self.ruler = [], Ruler()
        self.cols, self.rows, self.wide = 1, 1, False
        self.done, self.undone = [], []
        self.dirty = False

    @property
    def page(self):
        return (B.PAGE_H, B.PAGE_W) if self.wide else (B.PAGE_W, B.PAGE_H)

    @property
    def size(self):
        return self.page[0] * self.cols, self.page[1] * self.rows

    def state(self):
        return copy.deepcopy(self.objs), (self.cols, self.rows, self.wide)

    def restore(self, state):
        self.objs, (self.cols, self.rows, self.wide) = state

    def checkpoint(self):
        self.done.append(self.state())
        del self.done[:-60]
        self.undone.clear()
        self.dirty = True

    def undo(self, back=True):
        a, b = (self.done, self.undone) if back else (self.undone, self.done)
        if a:
            b.append(self.state())
            self.restore(a.pop())
            self.dirty = True
        return bool(a or b)

    def to_json(self):
        return {"retroui": "drafting", "version": 1, "cols": self.cols, "rows": self.rows,
                "wide": self.wide, "ruler": self.ruler.__dict__, "objects": self.objs}

    @classmethod
    def from_json(cls, data):
        if not isinstance(data, dict) or data.get("retroui") != "drafting":
            raise ValueError("It isn't a Drafting drawing.")
        q = cls()
        try:
            q.cols = max(1, min(MAX_COLS, int(data["cols"])))
            q.rows = max(1, min(MAX_ROWS, int(data["rows"])))
            q.wide = bool(data["wide"])
            q.ruler = Ruler(**data["ruler"])
            q.objs = data["objects"]
            for o in q.objs:                     # anything missing shows up now
                draw_object(Bits(4, 4), o)
        except (KeyError, TypeError, IndexError, AttributeError) as e:
            raise ValueError("The drawing is damaged (%s)." % e) from None
        return q

    def printout(self, dpi=288):
        """[(Bits, x, y, w, h)] pages for ``make_pdf``, blank ones left out."""
        s, (pw, ph) = dpi / 72, self.page
        out = []
        for r in range(self.rows):
            for c in range(self.cols):
                b = render(self.objs, int(pw * s), int(ph * s), s, c * pw, r * ph)
                if b.count():
                    out.append([(b, 36 if self.wide else 18, 18 if self.wide else 36, pw, ph)])
        return out

    @property
    def paper(self):
        return (792, 612) if self.wide else (612, 792)


def align(objs, across=None, down=None):
    """Line objects up.  ``across``: left, centers, right; ``down``: tops,
    centers, bottoms; each against the edges of them all."""
    x0, y0, x1, y1 = union(objs)
    for o in objs:
        a, b, c, e = bounds(o)
        dx = {"left": x0 - a, "right": x1 - c, "centers": (x0 + x1 - a - c) / 2}.get(across, 0)
        dy = {"tops": y0 - b, "bottoms": y1 - e, "centers": (y0 + y1 - b - e) / 2}.get(down, 0)
        move(o, dx, dy)


# --------------------------------------------------------------------------
# Palettes
# --------------------------------------------------------------------------
TOOLS = [("arrow", "Pointer"), ("text", "Text"), ("hv", "Level and upright lines"),
         ("line", "Line"), ("rect", "Rectangle"), ("rrect", "Rounded rectangle"), ("oval", "Oval"),
         ("arc", "Arc"), ("free", "Freehand"), ("poly", "Polygon")]
_ARROW = """
K..........
KK.........
KKK........
KKKK.......
KKKKK......
KKKKKK.....
KKKKKKK....
KKKKKKKK...
KKKKKK.....
KK.KKK.....
K...KK.....
....KKK....
.....KK....""".split()
_LETTER = """
......KK......
......KK......
.....KKKK.....
.....K.KK.....
....K..KKK....
....K...KK....
...KKKKKKK....
...K....KKK...
..K......KK...
..K......KKK..
KKKK....KKKKKK""".split()


def tool_icon(key):
    if key == "arrow":
        return _ARROW
    if key == "text":
        return _LETTER
    b = Bits(20, 15)
    style = dict(pen=0, fill=None, w=1)
    q = {"hv": [dict(k="line", pts=[[10, 1], [10, 13]]), dict(k="line", pts=[[3, 7], [17, 7]])],
         "line": [dict(k="line", pts=[[2, 1], [17, 13]])],
         "rect": [dict(k="rect", box=[2, 2, 17, 12])],
         "rrect": [dict(k="rrect", box=[2, 2, 17, 12], r=5)],
         "oval": [dict(k="oval", box=[2, 1, 17, 13])],
         "arc": [dict(k="arc", box=[-12, 2, 16, 24], start=90, extent=-90)],
         "free": [dict(k="free", pts=[[2, 10], [4, 0], [8, 14], [12, 1], [14, 14], [18, 5]],
                       smooth=True)],
         "poly": [dict(k="poly", pts=[[2, 5], [9, 1], [17, 4], [11, 7], [15, 13], [4, 13]],
                       closed=True)]}[key]
    for o in q:
        draw_object(b, dict(style, **o))
    return [format(r, "0%db" % b.w).replace("1", "K").replace("0", ".") for r in b.rows]


class ToolBox(tk.Canvas):
    W, H = 34, 25

    def __init__(self, master, owner):
        self.owner = owner
        super().__init__(master, highlightthickness=0, bd=0, width=self.W + 1,
                         height=len(TOOLS) * self.H + 1)
        self.icons = {k: tool_icon(k) for k, _ in TOOLS}
        ru.attach(self)
        self.apply_theme(ru.get_theme())
        self.bind("<ButtonPress-1>", self.press)

    def destroy(self):
        ru.detach(self)
        super().destroy()

    def apply_theme(self, theme):
        self.c = theme.colors
        self.configure(bg=self.c["window"])
        self.redraw()

    def redraw(self):
        c, w, h = self.c, self.W, self.H
        d.clear(self)
        d.fill(self, 0, 0, w, len(TOOLS) * h, c["border"])
        for i, (key, _) in enumerate(TOOLS):
            on, rows, y = key == self.owner.tool, self.icons[key], i * h
            d.fill(self, 1, y + 1, w - 1, y + h - 1, c["select"] if on else c["field"])
            d.art(self, 1 + (w - len(rows[0])) // 2, y + 1 + (h - len(rows)) // 2, rows,
                  {"K": c["select_fg"] if on else c["field_fg"]})

    def press(self, e):
        self.owner.set_tool(TOOLS[max(0, min(len(TOOLS) - 1, e.y // self.H))][0])


class PatternBar(tk.Canvas):
    """Fill and Pen boxes, line widths, then None and the patterns.  Click Fill
    or Pen to say which of them the patterns are for."""

    CW, CH, LEFT, LINES = 23, 19, 104, 5 * 25

    def __init__(self, master, owner):
        self.owner = owner
        self.x0 = self.LEFT + self.LINES
        super().__init__(master, highlightthickness=0, bd=0, width=self.x0 + 20 * self.CW + 1,
                         height=2 * self.CH + 1)
        self.photo = tk.PhotoImage(master=self, width=1, height=1)
        self.create_image(0, 0, image=self.photo, anchor="nw")
        self.bind("<ButtonPress-1>", self.press)

    def cells(self):
        """[(x, y, pattern or None)]"""
        out = [(self.x0 + 1, 1, None)]
        for i in range(len(B.PATTERNS)):
            k = i + 1 + (i >= 19)
            out.append((self.x0 + 1 + k % 20 * self.CW, 1 + k // 20 * self.CH, i))
        return out

    def redraw(self):
        a, cw, ch = self.owner.attributes(), self.CW, self.CH
        b = Bits(self.x0 + 20 * cw + 1, 2 * ch + 1)
        box = lambda x0, y0, x1, y1, p=B.BLACK: b.fill(b.mask(B.rect_spans(x0, y0, x1, y1)), p)
        text = lambda s, x, y, st=(): B.TextLayout(s, "Geneva", 10, st).draw(b, x, y)
        box(0, 0, b.w, b.h)
        for i, (key, label) in enumerate((("fill", "Fill"), ("pen", "Pen"))):
            x = 1 + i * 52
            box(x, 1, x + 51, b.h - 1, B.WHITE)
            on = self.owner.target == key
            if on:
                box(x, 1, x + 51, 15)
                part = Bits(51, 14)
                B.TextLayout(label, "Geneva", 10).draw(part, 14, 0)
                b.blit(part.inverted(), x, 1)
            else:
                text(label, x + 14, 1)
            box(x + 8, 18, x + 43, b.h - 3)
            box(x + 9, 19, x + 42, b.h - 4, B.WHITE if a[key] is None else B.PATTERNS[a[key]])
            if a[key] is None:
                text("N", x + 21, 20)
        for i, w in enumerate(PENS):
            x = self.LEFT + 1 + i * 25
            box(x, 1, x + 24, b.h - 1, B.WHITE)
            if w:
                box(x + 4, 13 - w // 2, x + 20, 13 - w // 2 + w)
            else:
                b.fill(b.mask([(13, j, j + 1) for j in range(x + 4, x + 20, 3)]))
            if a["w"] == w:
                box(x + 7, 28, x + 17, 31)
        for x, y, p in self.cells():
            box(x, y, x + cw - 1, y + ch - 1, B.WHITE if p is None else B.PATTERNS[p])
            if p is None:
                text("N", x + 7, y + 2)
        deskacc.show_bits(self.photo, b)

    def press(self, e):
        if e.x < self.LEFT:
            self.owner.target = "fill" if e.x < 52 else "pen"
            self.redraw()
        elif e.x < self.x0:
            self.owner.set_attribute("w", PENS[min(4, (e.x - self.LEFT) // 25)])
        else:
            for x, y, p in self.cells():
                if x <= e.x < x + self.CW and y <= e.y < y + self.CH:
                    self.owner.set_attribute(self.owner.target, p)


# --------------------------------------------------------------------------
# Dialogs
# --------------------------------------------------------------------------
class Dialog:
    """A modal dialog with OK and Cancel; ``result`` is None unless OK."""

    def __init__(self, parent, title):
        self.result, self.parent = None, parent
        self.win = ru.RWindow(parent.app, title, size=(10, 10), kind="dialog", resizable=False,
                              modal=True, owner=parent)
        self.body = ru.RFrame(self.win.body)
        self.body.pack(padx=16, pady=(14, 6))

    def radios(self, column, title, var, choices, row=0, across=1, command=None):
        ru.RLabel(self.body, text=title).grid(row=row, column=column, columnspan=across, sticky="w",
                                              pady=(0, 2), padx=(0, 18))
        for i, (v, label) in enumerate(choices):
            ru.RRadiobutton(self.body, text=label, variable=var, value=v, command=command).grid(
                row=row + 1 + i // across, column=column + i % across, sticky="w", padx=(0, 18))

    def run(self, ok):
        foot = ru.RFrame(self.win.body)
        foot.pack(fill="x", padx=16, pady=(6, 14))

        def done(e=None):
            self.result = ok()
            self.win.destroy()
        ru.RButton(foot, text="OK", default=True, min_width=60, command=done).pack(side="right")
        ru.RButton(foot, text="Cancel", min_width=60, command=self.win.destroy).pack(
            side="right", padx=10)
        self.win.bind("<Return>", done)
        self.win.bind("<Escape>", lambda e: self.win.destroy())
        self.win.fit()
        self.win.center(self.parent)
        self.win.wait_window()
        return self.result


def ask_ruler(parent, ruler):
    """The Custom Rulers dialog: a new Ruler, or None."""
    dlg = Dialog(parent, "Custom Rulers")
    unit = tk.StringVar(value=ruler.unit)
    lock = tk.IntVar(value=int(ruler.locked))
    major = tk.DoubleVar(value=ruler.major)
    minor, count = tk.IntVar(value=ruler.minor), tk.IntVar(value=ruler.count)
    dlg.radios(0, "Units", unit, (("inch", "Inches"), ("cm", "Centimeters")))
    dlg.radios(0, "Zero point", lock, ((0, "Unlocked"), (1, "Locked")), row=4)
    dlg.radios(1, "Major division", major, [(v, "%g" % v) for v in SPACINGS])
    dlg.radios(2, "Minor divisions", minor, [(v, str(v)) for v in DIVISIONS], across=2)
    dlg.radios(4, "Number by", count, [(v, str(v)) for v in DIVISIONS], across=2)

    def standard():
        major.set(1)
        minor.set(8 if unit.get() == "inch" else 10)
        count.set(1)
    ru.RButton(dlg.body, text="Standard", command=standard).grid(row=7, column=1, sticky="w")
    return dlg.run(lambda: Ruler(unit=unit.get(), locked=bool(lock.get()), major=major.get(),
                                 minor=minor.get(), count=count.get(), zero=list(ruler.zero)))


def ask_align(parent):
    dlg = Dialog(parent, "Align Objects")
    a, b = tk.StringVar(value=""), tk.StringVar(value="")
    dlg.radios(0, "Across", a, (("left", "Left sides"), ("centers", "Centers"),
                                ("right", "Right sides"), ("", "Leave alone")))
    dlg.radios(1, "Up and down", b, (("tops", "Tops"), ("centers", "Centers"),
                                     ("bottoms", "Bottoms"), ("", "Leave alone")))
    return dlg.run(lambda: (a.get(), b.get()))


def ask_corners(parent, r):
    dlg = Dialog(parent, "Round Corners")
    v = tk.IntVar(value=r)
    dlg.radios(0, "Corner radius", v, [(n, "%d point%s" % (n, "" if n == 1 else "s") if n else "Square")
                                       for n in (0, 4, 8, 12, 18, 27, 36, 54)], across=2)
    return dlg.run(v.get)


def ask_page(parent, wide):
    dlg = Dialog(parent, "Page Setup")
    v = tk.IntVar(value=int(wide))
    dlg.radios(0, "Orientation", v, ((0, "Tall"), (1, "Wide")))
    return dlg.run(v.get)


def ask_size(parent, drawing):
    """Click the bottom right page of the drawing: (columns, rows)."""
    dlg = Dialog(parent, "Drawing Size")
    size = [drawing.cols, drawing.rows]
    w, h = (30, 24) if drawing.wide else (24, 30)
    label = tk.StringVar()
    cv = tk.Canvas(dlg.body, width=MAX_COLS * w + 1, height=MAX_ROWS * h + 1, bg="white",
                   highlightthickness=0, bd=0)
    cv.pack()
    ru.RLabel(dlg.body, textvariable=label).pack(pady=(8, 0))

    def show():
        cv.delete("all")
        for r in range(MAX_ROWS):
            for c in range(MAX_COLS):
                cv.create_rectangle(c * w, r * h, (c + 1) * w, (r + 1) * h, outline="black",
                                    fill="gray60" if c < size[0] and r < size[1] else "white")
        label.set("%d page%s, %g × %g inches" % (
            size[0] * size[1], "" if size == [1, 1] else "s",
            size[0] * drawing.page[0] / 72, size[1] * drawing.page[1] / 72))

    def pick(e):
        size[:] = max(1, min(MAX_COLS, e.x // w + 1)), max(1, min(MAX_ROWS, e.y // h + 1))
        show()
    cv.bind("<ButtonPress-1>", pick)
    cv.bind("<B1-Motion>", pick)
    show()
    return dlg.run(lambda: tuple(size))


# --------------------------------------------------------------------------
# The window
# --------------------------------------------------------------------------
class DraftingWindow:
    count = 0
    docs = []
    RULER = 17

    def __init__(self, app, path=None):
        self.app, self.path = app, None
        self.drawing = Drawing()
        self.sel = []                            # the selected objects themselves
        self.tool, self.target, self.reshaping = "arrow", "fill", False
        self.style = dict(pen=0, fill=None, w=1)
        self.arrows = tk.IntVar(value=0)
        self.radius = 9
        self.s, self.ox, self.oy = 1, 0.0, 0.0
        self.drag = self.typing = self.poly = self.last_dup = None
        self.caret_on, self.closed = True, False
        DraftingWindow.count += 1
        self.untitled = "Untitled %d" % DraftingWindow.count
        n = len(DraftingWindow.docs)
        win = self.win = ru.RWindow(app, self.untitled, size=(760, 540), menubar=True,
                                    pos=(60 + 26 * n, 44 + 26 * n), on_close=self.close)
        DraftingWindow.docs.append(self)
        self.rulers, self.grid, self.lines = (tk.IntVar(value=v) for v in (0, 1, 0))
        self.show_size, self.breaks = tk.IntVar(value=0), tk.IntVar(value=1)
        self.font, self.size = tk.StringVar(value="Geneva"), tk.IntVar(value=12)
        self.styles = {k: tk.IntVar(value=0) for k in B.STYLES}
        self.align, self.spacing = tk.StringVar(value="left"), tk.DoubleVar(value=1)
        self.width_var = tk.IntVar(value=1)
        self.build_menus()

        foot = ru.RFrame(win.body)
        foot.pack(side="bottom", fill="x", padx=(8, 18), pady=(4, 6))
        self.bar = PatternBar(foot, self)
        self.bar.pack(anchor="w")
        self.status = tk.StringVar()
        ru.RLabel(foot, textvariable=self.status, font_key="small", anchor="w").pack(fill="x")
        left = ru.RFrame(win.body)
        left.pack(side="left", fill="y", padx=8, pady=8)
        self.tools = ToolBox(left, self)
        self.tools.pack()
        main = ru.RFrame(win.body)
        main.pack(fill="both", expand=True, pady=(8, 0), padx=(0, 1))
        main.rowconfigure(0, weight=1)
        main.columnconfigure(0, weight=1)
        self.canvas = cv = tk.Canvas(main, bg="white", highlightthickness=1, bd=0,
                                     highlightbackground="black")
        cv.grid(row=0, column=0, sticky="nsew")
        self.vbar = ru.RScrollbar(main, "vertical", command=lambda *a: self.scroll("y", *a))
        self.vbar.grid(row=0, column=1, sticky="ns")
        self.hbar = ru.RScrollbar(main, "horizontal", command=lambda *a: self.scroll("x", *a))
        self.hbar.grid(row=1, column=0, sticky="ew")
        self.photo = tk.PhotoImage(master=cv, width=1, height=1)
        cv.create_image(1, 1, image=self.photo, anchor="nw")

        cv.bind("<Configure>", lambda e: self.look_at())
        cv.bind("<ButtonPress-1>", self.press)
        cv.bind("<B1-Motion>", self.motion)
        cv.bind("<ButtonRelease-1>", self.release)
        cv.bind("<Double-Button-1>", self.double_click)
        cv.bind("<Motion>", self.hover)
        cv.bind("<KeyPress>", self.key)
        cv.bind("<MouseWheel>", self.wheel)
        cv.bind("<Shift-MouseWheel>", lambda e: self.wheel(e, True))
        self.menubar.bind_accelerators(cv)
        self.menubar.bind_accelerators(win)
        if path:
            self.load(path)
        self.set_tool("arrow")
        cv.focus_set()
        self.blink()

    # ---- menus ---------------------------------------------------------------
    def build_menus(self):
        bar = self.menubar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Drafting…", command=lambda: ru.about(
            "RetroUI Drafting", version=ru.__version__,
            text="Drawing with lines and shapes that stay movable.\n\nClick Fill or Pen below the "
                 "drawing, then a pattern.  Hold Command to keep a tool.", parent=self.win))
        deskacc.add_accessories(apple, self.app, self.win)

        f = bar.add_menu("File")
        f.add_command("New", lambda: DraftingWindow(self.app), accelerator="Cmd+N")
        f.add_command("Open…", self.open, accelerator="Cmd+O")
        f.add_command("Close", self.close, accelerator="Cmd+W")
        f.add_command("Save", self.save, accelerator="Cmd+S")
        f.add_command("Save As…", self.save_as, accelerator="Cmd+Shift+S")
        f.add_command("Revert", self.revert)
        f.add_command("Export…", self.export)
        f.add_separator()
        f.add_command("Page Setup…", self.page_setup)
        f.add_command("Print Draft…", lambda: self.print_drawing(72))
        f.add_command("Print…", lambda: self.print_drawing(288), accelerator="Cmd+P")
        f.add_separator()
        f.add_command("Quit", quit_all, accelerator="Cmd+Q")

        def item(menu, label, command, accel=""):
            menu.add_command(label, command, accelerator=accel)
        e = bar.add_menu("Edit")
        item(e, "Undo", lambda: self.undo(True), "Cmd+Z")
        item(e, "Redo", lambda: self.undo(False), "Cmd+Shift+Z")
        e.add_separator()
        item(e, "Cut", self.cut, "Cmd+X")
        item(e, "Copy", self.copy, "Cmd+C")
        item(e, "Paste", self.paste, "Cmd+V")
        item(e, "Clear", self.clear)
        e.add_separator()
        item(e, "Duplicate", self.duplicate, "Cmd+D")
        item(e, "Select All", self.select_all, "Cmd+A")
        e.add_separator()
        item(e, "Reshape", self.reshape, "Cmd+R")
        item(e, "Smooth", lambda: self.smooth(True))
        item(e, "Unsmooth", lambda: self.smooth(False))
        item(e, "Round Corners…", self.round_corners)
        e.add_separator()
        item(e, "Show Clipboard", lambda: deskacc.ClipboardWindow(self.app, self.win))

        def paragraph(m):
            for v, label in (("left", "Align Left"), ("center", "Align Middle"),
                             ("right", "Align Right"), ("full", "Align Both Sides")):
                m.add_radiobutton(label, self.align, v, command=self.restyle)
            m.add_separator()
            for v, label in ((1, "Single Space"), (1.5, "1½ Space"), (2, "Double Space")):
                m.add_radiobutton(label, self.spacing, v, command=self.restyle)
        deskacc.font_menus(bar, self.font, self.size, self.styles, self.restyle, paragraph)

        m = bar.add_menu("Layout")
        m.add_checkbutton("Show Rulers", self.rulers, self.look_at)
        item(m, "Custom Rulers…", self.custom_rulers)
        m.add_separator()
        item(m, "Normal Size", lambda: self.zoom(1))
        item(m, "Reduce To Fit", self.reduce_to_fit)
        item(m, "Reduce", lambda: self.zoom(self.s / 2), "Cmd+-")
        item(m, "Enlarge", lambda: self.zoom(self.s * 2), "Cmd+=")
        m.add_separator()
        m.add_checkbutton("Grid", self.grid, self.render, accelerator="Cmd+Y")
        m.add_checkbutton("Show Ruler Lines", self.lines, self.render)
        m.add_checkbutton("Show Size", self.show_size, self.render)
        m.add_checkbutton("Show Page Breaks", self.breaks, self.render)
        item(m, "Drawing Size…", self.drawing_size)

        a = bar.add_menu("Arrange")
        item(a, "Bring to Front", lambda: self.restack(True))
        item(a, "Send to Back", lambda: self.restack(False))
        item(a, "Paste in Front", lambda: self.paste(True))
        item(a, "Paste in Back", lambda: self.paste(False))
        a.add_separator()
        item(a, "Rotate Left", lambda: self.turn("left"))
        item(a, "Rotate Right", lambda: self.turn("right"))
        item(a, "Flip Horizontal", lambda: self.turn("h"))
        item(a, "Flip Vertical", lambda: self.turn("v"))
        a.add_separator()
        item(a, "Group", self.group, "Cmd+G")
        item(a, "Ungroup", self.ungroup, "Cmd+U")
        item(a, "Lock", lambda: self.lock(True))
        item(a, "Unlock", lambda: self.lock(False))
        a.add_separator()
        item(a, "Align to Grid", self.align_to_grid)
        item(a, "Align Objects…", self.align_objects, "Cmd+K")

        m = bar.add_menu("Lines")
        for w in PENS:
            m.add_radiobutton("No Line" if not w else "%d Point%s" % (w, "s"[:w > 1]),
                              self.width_var, w,
                              command=lambda w=w: self.set_attribute("w", w))
        m.add_separator()
        for v, label in ((0, "Plain Ends"), (1, "Arrow at End"), (2, "Arrow at Start"),
                         (3, "Arrows at Both Ends")):
            m.add_radiobutton(label, self.arrows, v,
                              command=lambda v=v: self.set_attribute("arrow", v))

        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))

    # ---- the view ---------------------------------------------------------------
    @property
    def edge(self):
        return self.RULER if self.rulers.get() else 0

    def view_size(self):
        """Pixels of drawing on show."""
        return (max(20, self.canvas.winfo_width() - 2 - self.edge),
                max(20, self.canvas.winfo_height() - 2 - self.edge))

    def look_at(self, ox=None, oy=None):
        ox, oy = self.ox if ox is None else ox, self.oy if oy is None else oy
        (w, h), (dw, dh) = self.view_size(), self.drawing.size
        whole = lambda v: round(v * self.s) / self.s
        self.ox = whole(max(0, min(dw + 8 / self.s - w / self.s, ox)))
        self.oy = whole(max(0, min(dh + 8 / self.s - h / self.s, oy)))
        self.hbar.set(self.ox / dw, min(1, (self.ox + w / self.s) / dw))
        self.vbar.set(self.oy / dh, min(1, (self.oy + h / self.s) / dh))
        self.render()

    def scroll(self, axis, what, amount, unit="units"):
        (w, h), (dw, dh) = self.view_size(), self.drawing.size
        at, total, seen = (self.ox, dw, w) if axis == "x" else (self.oy, dh, h)
        if what == "moveto":
            at = float(amount) * total
        else:
            at += int(amount) * (16 if unit.startswith("u") else seen - 32) / self.s
        self.look_at(**{"o" + axis: at})

    def wheel(self, e, sideways=False):
        n = -(e.delta if _MAC else e.delta / 30) * 4 / self.s
        self.look_at(self.ox + (n if sideways else 0), self.oy + (0 if sideways else n))

    def zoom(self, s):
        """Change scale, with the selection (or else the middle) kept central."""
        w, h = self.view_size()
        if self.sel:
            b = union(self.sel)
            cx, cy = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
        else:
            cx, cy = self.ox + w / 2 / self.s, self.oy + h / 2 / self.s
        self.s = max(1 / 16, min(8, s))
        if self.s >= 1:
            self.s = int(self.s)
        self.look_at(cx - w / 2 / self.s, cy - h / 2 / self.s)
        self.show_status()

    def reduce_to_fit(self):
        (w, h), (dw, dh) = self.view_size(), self.drawing.size
        self.s = min(1, (w - 8) / dw, (h - 8) / dh)
        self.look_at(0, 0)
        self.show_status()

    def under(self, b, ox, oy):
        """Ruler lines and page breaks, behind everything."""
        s, (dw, dh), r = self.s, self.drawing.size, self.drawing.ruler
        X, Y = (lambda x: int(round((x - ox) * s))), (lambda y: int(round((y - oy) * s)))

        def rule(xs, ys, pattern):
            sp = [(y, X(x), X(x) + 1) for x in xs for y in range(max(0, Y(0)), min(b.h, Y(dh)))]
            sp += [(Y(y), max(0, X(0)), X(dw)) for y in ys]
            org = (int(round(-ox * s)), int(round(-oy * s)))
            b.fill(b.mask(sp), pattern, "or", origin=org)
        if self.lines.get():
            def marks(zero, end):
                i = math.ceil(-zero / r.big)
                while zero + i * r.big <= end:
                    yield zero + i * r.big
                    i += 1
            rule(marks(r.zero[0], dw), (), bytes([255, 0, 0, 0] * 2))
            rule((), marks(r.zero[1], dh), bytes([0x88] * 8))
        if self.breaks.get():
            pw, ph = self.drawing.page
            rule([pw * i for i in range(1, self.drawing.cols)], (), bytes([255, 255, 0, 0] * 2))
            rule((), [ph * i for i in range(1, self.drawing.rows)], bytes([0xCC] * 8))
        grey = []                                # beyond the drawing
        for y in range(b.h):
            if y >= Y(dh):
                grey.append((y, 0, b.w))
            elif X(dw) < b.w:
                grey.append((y, X(dw), b.w))
        b.fill(b.mask(grey), B.GRAY)

    def handles(self, o):
        """[(name, x, y)] of the knobs to grab."""
        if o["k"] == "line":
            return [(0, *o["pts"][0]), (1, *o["pts"][1])]
        if self.reshaping and "pts" in o:
            return [(i, x, y) for i, (x, y) in enumerate(o["pts"])]
        if self.reshaping and o["k"] == "arc":
            p = outline(o)
            return [("start", *p[0]), ("end", *p[-1])]
        x0, y0, x1, y1 = bounds(o)
        return [((i, j), x0 + (x1 - x0) * i / 2, y0 + (y1 - y0) * j / 2)
                for i in range(3) for j in range(3) if (i, j) != (1, 1)]

    def render(self):
        if self.closed:
            return
        w, h = self.view_size()
        s, ox, oy = self.s, self.ox, self.oy
        b = render(self.drawing.objs, w, h, s, ox, oy, self.under)
        dr = self.drag or {}
        ghost = dr.get("ghost")
        if ghost:                                # not there yet: inverts what it crosses
            t = Bits(w, h)
            draw_object(t, dict(ghost, fill=None, pen=0, w=max(1, ghost.get("w", 1))), s, ox, oy,
                        solid=True)
            b.blit(t, 0, 0, "xor")
        if self.typing:
            o = self.typing["obj"]
            x, y, n = layout(o).caret(self.typing["at"])
            if self.caret_on:
                X, Y = round((o["x"] + x - ox) * s), round((o["y"] + y - oy) * s)
                b.fill(b.mask(B.rect_spans(X, Y, X + 1, Y + max(4, round(n * s)))), mode="xor")
        else:
            for o in self.sel:
                for _, x, y in self.handles(o):
                    X, Y = round((x - ox) * s), round((y - oy) * s)
                    b.fill(b.mask(B.rect_spans(X - 2, Y - 2, X + 3, Y + 3)),
                           B.GRAY if o.get("lock") else B.BLACK, "xor")
        if self.edge:
            b = self.with_rulers(b)
        deskacc.show_bits(self.photo, b)
        self.bar.redraw()
        self.show_dimensions()

    def with_rulers(self, view):
        n, r, s = self.edge, self.drawing.ruler, self.s
        out = Bits(view.w + n, view.h + n)
        out.blit(view, n, n)
        small, skip = r.step * s, 1
        while small * skip < 3:
            skip *= 2
        mark = 1
        while r.big * s * mark < 22:
            mark *= 2
        for axis, length, o in ((0, view.w, self.ox), (1, view.h, self.oy)):
            strip = Bits(length, n)
            strip.fill(strip.mask([(n - 1, 0, length)]))
            i = math.floor((o - r.zero[axis]) / r.step) - r.minor
            while True:
                p = int(round((r.zero[axis] + i * r.step - o) * s))
                if p > length:
                    break
                if i % r.minor == 0:
                    if i // r.minor % mark == 0:
                        strip.fill(strip.mask([(y, p, p + 1) for y in range(n)]))
                        t = B.TextLayout("%g" % (i // r.minor * r.count), "Geneva", 9)
                        if axis == 0:
                            t.draw(strip, p + 3, -1)
                        else:                    # kept upright on the turned ruler
                            part = Bits(t.width + 2, t.height)
                            t.draw(part, 0, 0)
                            part = part.rotated(False).flipped_h()
                            strip.blit(part, p + 3, 0, "or")
                elif i % skip == 0:
                    tall = 7 if r.minor % 2 == 0 and i % r.minor * 2 == r.minor else 4
                    strip.fill(strip.mask([(n - 1 - y, p, p + 1) for y in range(tall)]))
                i += 1
            if axis == 0:
                out.blit(strip, n, 0)
            else:                                # turn, then mirror: runs downwards
                out.blit(strip.rotated(False).flipped_h(), 0, n)
        out.fill(out.mask([(n // 2, 3, n - 3)] + [(y, n // 2, n // 2 + 1) for y in range(3, n - 3)]))
        return out

    def show_dimensions(self):
        cv, dr = self.canvas, self.drag
        cv.delete("size")
        if not (self.show_size.get() and dr and dr.get("tip")):
            return
        w, h, x, y = dr["tip"]
        r = self.drawing.ruler
        text = "%.2f × %.2f" % (r.measure(abs(w)), r.measure(abs(h)))
        x = (x - self.ox) * self.s + self.edge + 14
        y = (y - self.oy) * self.s + self.edge + 14
        i = cv.create_text(x, y, text=text, anchor="nw", tags="size", fill="black",
                           font=ru.get_theme().font("small"))
        q = cv.bbox(i)
        cv.create_rectangle(q[0] - 3, q[1] - 2, q[2] + 3, q[3] + 2, fill="white", outline="black",
                            tags="size")
        cv.tag_raise(i)

    def show_status(self, xy=None):
        bits = [dict(TOOLS)[self.tool]]
        if self.s != 1:
            bits.append("%g%%" % round(self.s * 100, 1))
        r = self.drawing.ruler
        if xy:
            bits.append("%.2f, %.2f" % tuple(r.measure(v - z) for v, z in zip(xy, r.zero)))
        if self.sel:
            x0, y0, x1, y1 = union(self.sel)
            bits.append("%d selected, %.2f × %.2f %s" % (
                len(self.sel), r.measure(x1 - x0), r.measure(y1 - y0),
                "in" if r.unit == "inch" and r.major == r.count == 1 else
                "cm" if r.unit == "cm" and r.major == r.count == 1 else "units"))
        self.status.set("    ".join(bits))

    def blink(self):
        if self.closed:
            return
        self.caret_on = not self.caret_on
        try:
            if self.typing:
                self.render()
            self.win.after(500, self.blink)
        except tk.TclError:
            pass

    # ---- attributes ------------------------------------------------------------------
    def attributes(self):
        o = next((o for o in each(self.sel) if "pen" in o), None)
        return o or self.style

    def set_attribute(self, key, value):
        """For what is selected, or else for shapes yet to be drawn."""
        targets = [o for o in each(self.unlocked()) if "pen" in o]
        if key == "arrow":
            targets = [o for o in targets if o["k"] == "line"]
        if self.sel:
            if targets:
                self.drawing.checkpoint()
        elif key != "arrow":
            self.style[key] = value
        for o in targets:
            o[key] = value
        self.width_var.set(self.attributes()["w"])
        self.canvas.focus_set()
        self.render()

    def text_style(self):
        return dict(font=self.font.get(), size=self.size.get(), align=self.align.get(),
                    spacing=self.spacing.get(),
                    style=[k for k, v in self.styles.items() if v.get()])

    def restyle(self):
        """A Font, FontSize or Style choice, for the selected text or the next."""
        texts = [self.typing["obj"]] if self.typing else [
            o for o in each(self.unlocked()) if o["k"] == "text"]
        if texts and not self.typing:
            self.drawing.checkpoint()
        for o in texts:
            o.update(self.text_style())
        self.canvas.focus_set()
        self.render()

    def adopt_style(self):
        """The menus show how the selected text looks."""
        o = next((o for o in each(self.sel) if o["k"] == "text"), None)
        if o:
            self.font.set(o["font"])
            self.size.set(o["size"])
            self.align.set(o["align"])
            self.spacing.set(o["spacing"])
            for k, v in self.styles.items():
                v.set(int(k in o["style"]))
        self.width_var.set(self.attributes()["w"])

    # ---- the mouse ---------------------------------------------------------------------
    def set_tool(self, key):
        self.end_typing()
        self.end_poly()
        self.tool = key
        self.canvas.configure(cursor={"arrow": "arrow", "text": "xterm"}.get(key, "crosshair"))
        self.tools.redraw()
        self.render()
        self.show_status()

    def at(self, e, snap=False):
        x = self.ox + (e.x - 1 - self.edge) / self.s
        y = self.oy + (e.y - 1 - self.edge) / self.s
        return self.drawing.ruler.snap(x, y) if snap and self.grid.get() else (x, y)

    def find(self, x, y):
        return next((o for o in reversed(self.drawing.objs) if touches(o, x, y, self.s)), None)

    def grabbed(self, x, y):
        for o in reversed(self.sel):
            for name, hx, hy in self.handles(o):
                if max(abs(hx - x), abs(hy - y)) * self.s <= 4:
                    return o, name
        return None

    def select(self, objs):
        self.sel = list(objs)
        self.adopt_style()
        self.render()
        self.show_status()

    def is_locked(self, objs):
        if any(o.get("lock") for o in objs):
            ru.alert("That is locked.  Choose Unlock from the Arrange menu to change it.",
                     title="Drafting", icon="caution", parent=self.win)
            return True
        return False

    def unlocked(self):
        return [o for o in self.sel if not o.get("lock")]

    def press(self, e):
        self.canvas.focus_set()
        shift, command = modifiers(e)
        ruler = self.drawing.ruler
        if self.edge and (e.x <= self.edge or e.y <= self.edge):
            if ruler.locked:
                self.win.bell()
            else:
                self.drag = dict(kind="zero", x=e.y <= self.edge, y=e.x <= self.edge)
            return
        x, y = self.at(e)
        if self.typing:
            o = self.typing["obj"]
            x0, y0, x1, y1 = bounds(o)
            if x0 - 2 <= x <= x1 + 2 and y0 <= y <= y1:
                self.typing["at"] = layout(o).index_at(x - o["x"], y - o["y"])
                self.caret_on = True
                return self.render()
            self.end_typing()
        if self.tool == "arrow":
            return self.press_arrow(x, y, shift)
        if self.tool == "text":
            o = self.find(x, y)
            if o and o["k"] == "text":
                if not self.is_locked([o]):
                    self.type_into(o, layout(o).index_at(x - o["x"], y - o["y"]))
                return
            x, y = self.at(e, True)
            self.drag = dict(kind="text", start=(x, y))
            return
        if not command:
            self.sel = []
        x, y = self.at(e, True)
        if self.tool == "poly":
            return self.press_poly(x, y, shift, command)
        self.drag = dict(kind="draw", start=(x, y))
        if self.tool == "free":
            self.drag["pts"] = [[x, y]]
        self.render()

    def press_arrow(self, x, y, shift):
        hit = self.grabbed(x, y)
        if hit:
            if not self.is_locked([hit[0]]):
                self.drawing.checkpoint()
                self.drag = dict(kind="handle", obj=hit[0], name=hit[1], was=copy.deepcopy(hit[0]),
                                 start=(x, y), moved=False)
            return
        o = self.find(x, y)
        if o is None:
            self.reshaping = False
            self.drag = dict(kind="marquee", start=(x, y), add=list(self.sel) if shift else [])
            return self.select(self.drag["add"])
        chosen = any(o is q for q in self.sel)
        if shift:
            self.select([q for q in self.sel if q is not o] if chosen else self.sel + [o])
        elif not chosen:
            self.reshaping = False
            self.select([o])
        if any(o is q for q in self.sel):
            self.drawing.checkpoint()
            self.drag = dict(kind="move", start=(x, y), at=(0, 0), axis=None, moved=False)

    def motion(self, e):
        dr = self.drag
        if not dr:
            return
        shift, _ = modifiers(e)
        kind = dr["kind"]
        x, y = self.at(e)
        if kind == "zero":
            z = self.drawing.ruler.zero
            if dr["x"]:
                z[0] = max(0, round(x))
            if dr["y"]:
                z[1] = max(0, round(y))
        elif kind == "marquee":
            (x0, y0) = dr["start"]
            box = [min(x0, x), min(y0, y), max(x0, x), max(y0, y)]
            dr["ghost"] = dict(k="rect", box=box, w=1 / max(1, self.s))
            self.sel = dr["add"] + [o for o in self.drawing.objs if not any(o is q for q in dr["add"])
                                    and self.inside(bounds(o), box)]
        elif kind == "move":
            self.drag_move(x, y, shift)
        elif kind == "handle":
            self.drag_handle(*self.at(e, True), shift)
        elif kind == "text":
            x, y = self.at(e, True)
            dr["ghost"] = dict(k="rect", box=self.box(*dr["start"], x, y), w=1)
        else:
            if self.tool == "free":
                px, py = dr["pts"][-1]
                if math.hypot(x - px, y - py) * self.s >= 3:
                    dr["pts"].append([x, y])
                dr["ghost"] = dict(k="free", pts=dr["pts"], w=self.style["w"])
            else:
                dr["ghost"] = self.shape(*dr["start"], *self.at(e, True), shift)
                b = bounds(dr["ghost"])
                dr["tip"] = b[2] - b[0], b[3] - b[1], x, y
        self.render()
        self.show_status((x, y))

    @staticmethod
    def inside(b, box):
        return b[0] >= box[0] and b[1] >= box[1] and b[2] <= box[2] and b[3] <= box[3]

    @staticmethod
    def box(x0, y0, x1, y1):
        return [min(x0, x1), min(y0, y1), max(x0, x1), max(y0, y1)]

    @staticmethod
    def level(x0, y0, x1, y1, diagonal=True):
        """Hold a line to level or upright, or 45 degrees if ``diagonal``."""
        dx, dy = x1 - x0, y1 - y0
        if abs(dx) > (2 * abs(dy) if diagonal else abs(dy)):
            return x1, y0
        if not diagonal or abs(dy) > 2 * abs(dx):
            return x0, y1
        n = max(abs(dx), abs(dy))
        return x0 + math.copysign(n, dx), y0 + math.copysign(n, dy)

    def shape(self, x0, y0, x1, y1, shift):
        """The object the current tool makes between two points."""
        t, base = self.tool, dict(self.style)
        if t in ("line", "hv"):
            if t == "hv" or shift:
                x1, y1 = self.level(x0, y0, x1, y1, t == "line")
            return dict(base, k="line", pts=[[x0, y0], [x1, y1]], arrow=self.arrows.get())
        if shift:
            n = max(abs(x1 - x0), abs(y1 - y0))
            x1, y1 = x0 + math.copysign(n, x1 - x0), y0 + math.copysign(n, y1 - y0)
        if t == "arc":                           # a quarter turn, starting out level
            rx, ry = abs(x1 - x0), abs(y1 - y0)
            top, right = y1 >= y0, x1 >= x0
            return dict(base, k="arc", box=[x0 - rx, y1 - ry, x0 + rx, y1 + ry],
                        start=90 if top else 270, extent=-90 if top == right else 90)
        o = dict(base, k=t, box=self.box(x0, y0, x1, y1))
        if t == "rrect":
            o["r"] = self.radius
        return o

    def drag_move(self, x, y, shift):
        dr = self.drag
        if any(o.get("lock") for o in self.sel):
            self.drag = None
            self.drawing.done.pop()
            self.is_locked(self.sel)
            return
        dx, dy = x - dr["start"][0], y - dr["start"][1]
        if not dr["moved"] and max(abs(dx), abs(dy)) * self.s < 3:
            return
        if shift:
            dr["axis"] = dr["axis"] or ("x" if abs(dx) >= abs(dy) else "y")
            dx, dy = (dx, 0) if dr["axis"] == "x" else (0, dy)
        if self.grid.get():
            g = self.drawing.ruler.step
            dx, dy = round(dx / g) * g, round(dy / g) * g
        dr["moved"] = True
        for o in self.sel:
            move(o, dx - dr["at"][0], dy - dr["at"][1])
        dr["at"] = dx, dy
        dr["tip"] = dx, dy, x, y

    def drag_handle(self, x, y, shift):
        dr = self.drag
        o, was, name = dr["obj"], dr["was"], dr["name"]
        dr["moved"] = True
        o.clear()
        o.update(copy.deepcopy(was))
        if isinstance(name, int):                # an end of a line, a corner of a polygon
            pts = o["pts"]
            if shift:
                x, y = self.level(*pts[name - 1], x, y)
            pts[name] = [x, y]
        elif name in ("start", "end"):           # of an arc
            x0, y0, x1, y1 = o["box"]
            a = math.degrees(math.atan2(-(y - (y0 + y1) / 2) / max(1, y1 - y0),
                                        (x - (x0 + x1) / 2) / max(1, x1 - x0)))
            stop, sign = o["start"] + o["extent"], 1 if o["extent"] >= 0 else -1
            if name == "start":
                o["start"], o["extent"] = a, ((stop - a) * sign % 360 or 360) * sign
            else:
                o["extent"] = ((a - o["start"]) * sign % 360 or 360) * sign
        else:
            x0, y0, x1, y1 = bounds(was)
            i, j = name
            w, h = max(x1 - x0, 1e-6), max(y1 - y0, 1e-6)
            nw = (x - x0 if i == 2 else x1 - x) if i != 1 else w
            nh = (y - y0 if j == 2 else y1 - y) if j != 1 else h
            nw, nh = max(1, nw), max(1, nh)
            if shift and i != 1 and j != 1:
                k = max(nw / w, nh / h)
                nw, nh = w * k, h * k
            if o["k"] == "text" and o["width"] is None and i != 1:
                o["width"] = w
            sx, sy = (nw / w if w > 1e-3 else 1), (nh / h if h > 1e-3 else 1)
            remap(o, sx, (x1 if i == 0 else x0) * (1 - sx), sy, (y1 if j == 0 else y0) * (1 - sy))
        b = bounds(o)
        dr["tip"] = b[2] - b[0], b[3] - b[1], x, y

    def release(self, e):
        dr, self.drag = self.drag, None
        if not dr:
            return
        kind, ghost = dr["kind"], dr.get("ghost")
        if kind in ("move", "handle") and not dr["moved"]:
            self.drawing.done.pop()              # a click, not a change
        elif kind == "text":
            x, y = dr["start"]
            width = None
            if ghost and ghost["box"][2] - ghost["box"][0] >= 16:
                x, y, width = ghost["box"][0], ghost["box"][1], ghost["box"][2] - ghost["box"][0]
            self.new_text(x, y - (0 if width else B.face(self.font.get(), self.size.get()).ascent),
                          width)
            return
        elif kind == "draw" and ghost:
            if ghost["k"] == "free":
                p = ghost["pts"]
                ghost = dict(self.style, k="free", pts=p, smooth=True,
                             closed=len(p) > 3 and math.dist(p[0], p[-1]) * self.s < 6)
            b = bounds(ghost)
            if max(b[2] - b[0], b[3] - b[1]) >= 1 and (ghost["k"] != "free" or len(ghost["pts"]) > 1):
                self.add(ghost, modifiers(e)[1])
        self.render()
        self.adopt_style()
        self.show_status()

    def add(self, o, keep=False):
        """Put in a new object.  Then it's back to the pointer, unless ``keep``."""
        self.drawing.checkpoint()
        self.drawing.objs.append(o)
        self.sel = self.sel + [o] if keep else [o]
        self.reshaping = False
        if not keep:
            self.set_tool("arrow")

    # ---- polygons ----------------------------------------------------------------------------
    def press_poly(self, x, y, shift, keep):
        p = self.poly
        if p is None:
            self.poly = dict(pts=[[x, y]], keep=keep)
            return
        pts = p["pts"]
        if shift:
            x, y = self.level(*pts[-1], x, y)
        p["keep"] = keep
        if len(pts) > 2 and math.dist((x, y), pts[0]) * self.s <= 4:
            self.end_poly(True)
        elif [x, y] != pts[-1]:
            pts.append([x, y])
            self.poly_tip(x, y)

    def poly_tip(self, x, y):
        pts = self.poly["pts"]
        self.drag = dict(kind="poly", ghost=dict(k="poly", pts=pts + [[x, y]], w=self.style["w"]),
                         tip=(x - pts[-1][0], y - pts[-1][1], x, y))
        self.render()
        self.drag = None

    def end_poly(self, closed=False):
        p, self.poly = self.poly, None
        if p and len(p["pts"]) > 1:
            self.add(dict(self.style, k="poly", pts=p["pts"], closed=closed), p["keep"])
        self.render()

    def hover(self, e):
        xy = self.at(e)
        if self.poly:
            x, y = self.at(e, True)
            if modifiers(e)[0]:
                x, y = self.level(*self.poly["pts"][-1], x, y)
            self.poly_tip(x, y)
        self.show_status(xy)

    def double_click(self, e):
        if self.poly:
            return self.end_poly()
        x, y = self.at(e)
        o = self.find(x, y)
        if self.tool == "arrow" and o and o["k"] == "text" and not o.get("lock"):
            self.drag = None
            return self.type_into(o, layout(o).index_at(x - o["x"], y - o["y"]))
        self.press(e)

    # ---- text ------------------------------------------------------------------------------------
    def new_text(self, x, y, width=None, fill=B.PATTERNS.index(B.WHITE), text=""):
        self.end_typing()
        o = dict(self.text_style(), k="text", x=x, y=y, width=width, text=text, pen=0, fill=fill, w=0)
        self.drawing.checkpoint()
        self.drawing.objs.append(o)
        self.typing = dict(obj=o, at=len(text), new=True)
        self.sel = [o]
        self.render()
        return o

    def type_into(self, o, at):
        self.end_typing()
        self.drawing.checkpoint()
        self.typing = dict(obj=o, at=at, new=False)
        self.select([o])

    def end_typing(self):
        t, self.typing = self.typing, None
        if not t:
            return
        if not t["obj"]["text"].strip():
            self.drawing.objs = [o for o in self.drawing.objs if o is not t["obj"]]
            self.sel = []
            if t["new"]:
                self.drawing.done.pop()
        elif self.tool == "text":
            self.set_tool("arrow")

    def key(self, e):
        _, command = modifiers(e)
        if command:
            return None
        t, k = self.typing, e.keysym
        printable = e.char and e.char.isprintable()
        if t is None:
            if k in ("BackSpace", "Delete"):
                self.clear()
            elif k == "Escape":
                self.poly = None
                self.render()
            elif k in ("Left", "Right", "Up", "Down") and self.unlocked():
                n = self.drawing.ruler.step if self.grid.get() else 1
                self.drawing.checkpoint()
                for o in self.unlocked():
                    move(o, {"Left": -n, "Right": n}.get(k, 0), {"Up": -n, "Down": n}.get(k, 0))
                self.render()
            elif printable and len(self.sel) == 1 and self.sel[0]["k"] in CLOSED:
                x0, y0, x1, y1 = bounds(self.sel[0])      # words inside the shape
                if x1 - x0 < 16:
                    return None
                n = 4 + self.sel[0]["w"]
                self.new_text(x0 + n, y0 + n, max(8, x1 - x0 - 2 * n), None)
                return self.key(e)
            else:
                return None
            return "break"
        o, at = t["obj"], t["at"]
        s = o["text"]
        if k == "BackSpace":
            if at:
                o["text"], t["at"] = s[:at - 1] + s[at:], at - 1
        elif k == "Escape":
            self.end_typing()
        elif k in ("Left", "Right"):
            t["at"] = max(0, min(len(s), at + (1 if k == "Right" else -1)))
        elif k in ("Up", "Down"):
            q = layout(o)
            x, y, h = q.caret(at)
            t["at"] = q.index_at(x, y + (h if k == "Down" else -h))
        elif printable or k in ("Return", "KP_Enter"):
            self.insert(e.char if printable else "\n")
        else:
            return None
        self.caret_on = True
        self.render()
        return "break"

    def insert(self, text):
        o, at = self.typing["obj"], self.typing["at"]
        o["text"] = o["text"][:at] + text + o["text"][at:]
        self.typing["at"] = at + len(text)

    # ---- the Edit menu -------------------------------------------------------------------------------
    def undo(self, back):
        self.typing = self.poly = self.drag = None
        self.drawing.undo(back)
        self.reshaping = False
        self.last_dup = None
        self.select([])

    def change(self, objs=None):
        """Get ready to alter the selection: False if there is nothing to alter."""
        self.end_typing()
        if not self.sel or self.is_locked(self.sel):
            return False
        self.drawing.checkpoint()
        return True

    def copy(self):
        if self.typing:
            return deskacc.copy_item(self.canvas, {"kind": "text", "text": self.typing["obj"]["text"]})
        if not self.sel:
            return False
        objs = [o for o in self.drawing.objs if any(o is q for q in self.sel)]
        bits, mask = snapshot(objs)
        return deskacc.copy_item(self.canvas, deskacc.picture_item(
            bits, mask, "lasso", objects=copy.deepcopy(objs)))

    def cut(self):
        self.end_typing()
        if self.sel and not self.is_locked(self.sel) and self.copy():
            self.clear()

    def clear(self):
        if self.change():
            self.drawing.objs = [o for o in self.drawing.objs if not any(o is q for q in self.sel)]
            self.select([])

    def paste(self, front=True):
        item = deskacc.paste_item(self.canvas)
        if not item:
            return
        (w, h) = self.view_size()
        cx, cy = self.ox + w / 2 / self.s, self.oy + h / 2 / self.s
        if item["kind"] == "text":
            if self.typing:
                self.insert(item["text"])
                self.render()
            else:
                self.new_text(cx - 100, cy - 20, 200, text=item["text"].expandtabs(4))
            return
        self.end_typing()
        try:
            objs = copy.deepcopy(item.get("objects"))
            if objs:
                for o in objs:
                    draw_object(Bits(4, 4), o)
            else:
                bits, mask = deskacc.item_picture(item)
                objs = [dict(k="picture", box=[0, 0, bits.w, bits.h], bits=item["bits"],
                             mask=item.get("mask"))]
            x0, y0, x1, y1 = union(objs)
        except (KeyError, TypeError, ValueError, IndexError):
            return
        dx, dy = round(cx - (x0 + x1) / 2), round(cy - (y0 + y1) / 2)
        if self.grid.get():
            gx, gy = self.drawing.ruler.snap(x0 + dx, y0 + dy)
            dx, dy = gx - x0, gy - y0
        self.drawing.checkpoint()
        for o in objs:
            o.pop("lock", None)
            move(o, dx, dy)
        self.drawing.objs[len(self.drawing.objs) if front else 0:0] = objs
        self.set_tool("arrow")
        self.select(objs)

    def duplicate(self):
        """A copy a little way off; or, after the last copy has been moved, one
        more the same step on."""
        self.end_typing()
        if not self.sel:
            return
        objs = [o for o in self.drawing.objs if any(o is q for q in self.sel)]
        x0, y0 = union(objs)[:2]
        n = self.drawing.ruler.step if self.grid.get() else 9
        step = n, n
        if self.last_dup and len(self.last_dup[0]) == len(objs) and all(
                a is b for a, b in zip(self.last_dup[0], objs)):
            step = x0 - self.last_dup[1][0], y0 - self.last_dup[1][1]
        self.drawing.checkpoint()
        new = copy.deepcopy(objs)
        for o in new:
            o.pop("lock", None)
            move(o, *step)
        self.drawing.objs += new
        self.last_dup = new, (x0, y0)
        self.select(new)

    def select_all(self):
        self.end_typing()
        self.set_tool("arrow")
        self.select(self.drawing.objs)

    def reshape(self):
        self.reshaping = not self.reshaping and any(
            "pts" in o or o["k"] == "arc" for o in self.sel)
        self.render()

    def smooth(self, on):
        shapes = [o for o in self.sel if o["k"] in ("poly", "free")]
        if shapes and self.change():
            for o in shapes:
                o["smooth"] = on
            self.render()

    def round_corners(self):
        boxes = [o for o in each(self.unlocked()) if o["k"] in ("rect", "rrect")]
        now = boxes[0].get("r", 0) if boxes else self.radius
        r = ask_corners(self.win, now)
        if r is None:
            return
        if not boxes:
            self.radius = r
            return
        self.drawing.checkpoint()
        for o in boxes:
            o["r"], o["k"] = r, "rrect" if r else "rect"
        self.render()

    # ---- Arrange -----------------------------------------------------------------------------------------
    def restack(self, front):
        if self.change():
            mine = [o for o in self.drawing.objs if any(o is q for q in self.sel)]
            rest = [o for o in self.drawing.objs if not any(o is q for q in self.sel)]
            self.drawing.objs = rest + mine if front else mine + rest
            self.render()

    def turn(self, how):
        if not self.change():
            return
        x0, y0, x1, y1 = union(self.sel)
        for o in self.sel:
            if how == "h":
                remap(o, -1, x0 + x1, 1, 0)
            elif how == "v":
                remap(o, 1, 0, -1, y0 + y1)
            else:
                for _ in range(1 if how == "left" else 3):
                    rotate_left(o, (x0 + x1) / 2, (y0 + y1) / 2)
        self.render()

    def group(self):
        if len(self.sel) > 1 and self.change():
            mine = [o for o in self.drawing.objs if any(o is q for q in self.sel)]
            at = max(i for i, o in enumerate(self.drawing.objs) if o is mine[-1])
            g = dict(k="group", items=mine)
            self.drawing.objs[at] = g
            self.drawing.objs = [o for o in self.drawing.objs if not any(o is q for q in mine)]
            self.select([g])

    def ungroup(self):
        if any(o["k"] == "group" for o in self.sel) and self.change():
            out, chosen = [], []
            for o in self.drawing.objs:
                mine = any(o is q for q in self.sel)
                parts = o["items"] if mine and o["k"] == "group" else [o]
                out += parts
                chosen += parts if mine else []
            self.drawing.objs = out
            self.select(chosen)

    def lock(self, on):
        self.end_typing()
        if self.sel:
            self.drawing.checkpoint()
            for o in self.sel:
                o["lock"] = on
            self.render()

    def align_to_grid(self):
        if self.change():
            for o in self.sel:
                x, y = bounds(o)[:2]
                gx, gy = self.drawing.ruler.snap(x, y)
                move(o, gx - x, gy - y)
            self.render()

    def align_objects(self):
        if len(self.sel) < 2:
            self.win.bell()
            return
        how = ask_align(self.win)
        if how and any(how) and self.change():
            align(self.sel, *how)
            self.render()

    # ---- Layout --------------------------------------------------------------------------------------------
    def custom_rulers(self):
        r = ask_ruler(self.win, self.drawing.ruler)
        if r:
            self.drawing.ruler = r
            self.rulers.set(1)
            self.drawing.dirty = True
            self.look_at()

    def drawing_size(self):
        size = ask_size(self.win, self.drawing)
        if size:
            self.drawing.checkpoint()
            self.drawing.cols, self.drawing.rows = size
            self.look_at()

    def page_setup(self):
        wide = ask_page(self.win, self.drawing.wide)
        if wide is not None:
            self.drawing.checkpoint()
            self.drawing.wide = bool(wide)
            self.look_at()

    # ---- files ------------------------------------------------------------------------------------------------
    def name(self):
        return os.path.basename(self.path) if self.path else self.untitled

    def trouble(self, what, path, e):
        ru.alert("Couldn't %s “%s”.\n\n%s" % (what, os.path.basename(path), e),
                 title=what.capitalize(), icon="stop", parent=self.win)

    def load(self, path):
        try:
            with open(path, encoding="utf-8") as f:
                drawing = Drawing.from_json(json.load(f))
        except (OSError, ValueError) as e:
            self.trouble("open", path, e)
            return False
        self.typing = self.poly = self.drag = self.last_dup = None
        self.drawing, self.path, self.sel = drawing, path, []
        self.win.title(self.name())
        self.look_at(0, 0)
        return True

    def open(self, path=None):
        path = path or ru.ask_open_filename(self.win, "Open Drawing", filetypes=[
            ("Drawings", ".draft"), ("All files", "*")])
        if path:
            if self.path or self.drawing.objs:
                DraftingWindow(self.app, path)
            else:
                self.load(path)

    def write(self, path):
        self.end_typing()
        self.end_poly()
        try:
            with open(path, "w", encoding="utf-8") as f:
                json.dump(self.drawing.to_json(), f, ensure_ascii=False)
        except OSError as e:
            self.trouble("save", path, e)
            return False
        self.path, self.drawing.dirty = path, False
        self.win.title(self.name())
        return True

    def save(self):
        return self.write(self.path) if self.path else self.save_as()

    def save_as(self):
        initial = self.path or os.path.join(os.path.expanduser("~"), self.untitled + ".draft")
        path = ru.ask_save_filename(self.win, "Save Drawing", initial=initial,
                                    filetypes=[("Drafting drawing", ".draft")])
        return self.write(path) if path else False

    def revert(self):
        if self.path and ru.confirm("Go back to the saved version of “%s”?" % self.name(),
                                    title="Revert", yes="Revert", parent=self.win):
            self.load(self.path)

    def export(self, path=None):
        """PNG and PDF hold the whole drawing; MacPaint its first page."""
        self.end_typing()
        if not self.drawing.objs:
            self.win.bell()
            return False
        stem = os.path.splitext(self.path or os.path.join(os.path.expanduser("~"), self.untitled))[0]
        path = path or ru.ask_save_filename(self.win, "Export", initial=stem + ".png", filetypes=[
            ("PNG picture", ".png"), ("PDF document", ".pdf"), ("MacPaint picture", ".pntg")])
        if not path:
            return False
        ext = os.path.splitext(path)[1].lower()
        if ext == ".pdf":
            data = B.make_pdf(self.drawing.printout(), self.drawing.paper)
        elif ext == ".pntg":
            data = B.write_macpaint(render(self.drawing.objs, B.PAGE_W, B.PAGE_H))
        else:
            data = snapshot(self.drawing.objs)[0].to_png()
        try:
            with open(path, "wb") as f:
                f.write(data)
        except OSError as e:
            self.trouble("export", path, e)
            return False
        return True

    def print_drawing(self, dpi):
        self.end_typing()
        pages = self.drawing.printout(dpi)
        if not pages:
            ru.alert("There is nothing to print yet.", title="Print", parent=self.win)
            return
        deskacc.print_pages(pages, os.path.splitext(self.name())[0], self.drawing.paper, self.win)

    def close(self):
        """Close the window, offering to save first.  Returns False if cancelled."""
        self.end_typing()
        if self.drawing.dirty and (self.drawing.objs or self.path):
            ans = ru.alert("Save changes to “%s” before closing?" % self.name(),
                           ("Don't Save", "Cancel", "Save"), title="Close",
                           icon="caution", default=2, cancel=1, parent=self.win)
            if ans == "Cancel" or (ans == "Save" and not self.save()):
                return False
        self.closed = True
        if self in DraftingWindow.docs:
            DraftingWindow.docs.remove(self)
        self.win.destroy()
        return True


def quit_all():
    for doc in list(reversed(DraftingWindow.docs)):
        if not doc.close():
            return
    ru.get_app().quit()


def main(theme=None, path=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("system6"), icon=ICON)
    DraftingWindow(app, os.path.abspath(path) if path else None)

    def open_files(paths):
        for p in paths:
            if DraftingWindow.docs:
                DraftingWindow.docs[-1].open(p)
            else:
                DraftingWindow(app, p)
    app.on_open_files(open_files)
    app.mainloop()


if __name__ == "__main__":
    args = sys.argv[1:]
    if ru.handle_app_args(args, __file__, **APP_OPTIONS):
        sys.exit()
    themes = {n for n, _ in ru.available_themes()}
    th = args.pop(0) if args and args[0] in themes else None
    main(th, args[0] if args else None)
