#!/usr/bin/env python3
"""RetroUI demo: Easel, black-and-white painting in the manner of 1984.

A page of 576 x 720 square dots, 38 patterns and twenty tools: lasso, marquee,
hand, text, paint can, spray can, brush, pencil, line, eraser, and hollow and
filled rectangles, round-cornered rectangles, ovals, freehand shapes and
polygons.  The combinations are the point:

    Shift            straight lines, squares, circles; one direction only
    Option           borders in the pattern; drag a copy of the selection
    Command          paint see-through; stretch the selection
    Option-Command   drag to leave a trail of copies (line width sets spacing)
    ` (or ~)         undo, and again to redo
    Command-pencil   in and out of FatBits; Option there is the hand

Double-click the marquee to select the window, the eraser to clear it, the
hand to see the page, the pencil for FatBits, the brush for brush shapes and
a pattern to edit it.  (Elsewhere than on a Mac, Command is Control and
Option is Alt.)  Pictures save as MacPaint documents, patterns included, or
PNG.  "Digitize Picture" turns a photograph into dots, and "Tracing Sheet"
lays one under the page to draw over.  Goes with Drafting (demo_drafting.py)
and Writer, which share its Clipboard and Scrapbook.

    python3 demo_easel.py [theme] [picture.pntg | picture.png]
    python3 demo_easel.py --build-app [DIR]      # macOS "RetroUI Easel.app"

Needs nothing beyond Tk.  Off macOS, Pillow (if installed) supplies the fonts.
"""

import math
import os
import random
import subprocess
import sys
import tempfile
import tkinter as tk

import retroui as ru
from retroui import bits as B
from retroui import deskacc
from retroui import draw as d
from retroui.bits import Bits

# app icon: a canvas on an easel
ICON = ru.Icon.pixel_art([
    ".......KK.......",
    ".......KK.......",
    ".KKKKKKKKKKKKKK.",
    ".KWWWWWWWWWWWWK.",
    ".KWWWWWKKWWWWWK.",
    ".KWWWWKWWKWWWWK.",
    ".KWKKKKWWKWWWWK.",
    ".KWKGKGKKGWWWWK.",
    ".KWKKGKGKGKKKWK.",
    ".KWWWKGKGKGKGKK.",
    ".KWWWKKKKKKKKKK.",
    ".KKKKKKKKKKKKKK.",
    "...KK..KK..KK...",
    "..KK...KK...KK..",
    ".KK....KK....KK.",
    "KK............KK",
], {"K": (0, 0, 0), "W": (255, 255, 255), "G": (150, 150, 150)},
    plate=((225, 225, 215), (170, 170, 160)))
APP_OPTIONS = dict(name="RetroUI Easel", icon=ICON,
                   documents=[("MacPaint picture", ["pntg", "mac", "macp"]),
                              ("PNG picture", ["png"])])

W, H = B.PAGE_W, B.PAGE_H
FAT = 8
WIDTHS = (0, 1, 2, 4, 8)
GAPS = {0: 1, 1: 2, 2: 4, 4: 8, 8: 16}           # between copies in a trail
UNDO_LEVELS = 40
_MAC = sys.platform == "darwin"


def modifiers(e):
    """(shift, option, command) held during an event."""
    s = e.state if isinstance(e.state, int) else 0
    if _MAC:
        return bool(s & 1), bool(s & 16), bool(s & 8)
    return bool(s & 1), bool(s & 8 or s & 0x20000), bool(s & 4)


# --------------------------------------------------------------------------
# Brushes
# --------------------------------------------------------------------------
def _brushes():
    out = []

    def add(spans):
        b = Bits(16, 16)
        b.fill(b.mask(spans))
        out.append(b)
    for n in (16, 12, 8, 4):
        a = 8 - n // 2
        add(B.rect_spans(a, a, a + n, a + n))
    for n in (15, 11, 7, 5):
        a = 8 - (n + 1) // 2
        add(B.oval_spans(a, a, a + n, a + n))
    for n in (16, 12, 8, 4):                     # upright and level lines
        add(B.rect_spans(8, 8 - n // 2, 9, 8 + n // 2))
    for n in (16, 12, 8, 4):
        add(B.rect_spans(8 - n // 2, 8, 8 + n // 2, 9))
    for sign in (1, -1):                         # broad-nib slants
        for n in (15, 11, 7, 3):
            k = n // 2
            add(B.stroke_spans([(8 - k, 8 + sign * k), (8 + k, 8 - sign * k)], 1))
    for step, n in ((2, 14), (3, 15), (4, 12), (5, 15)):        # rows of dots
        add([(8, x, x + 1) for x in range(8 - n // 2, 8 + n // 2 + 1, step)])
    for step in (3, 4, 5, 7):                    # scattered dots
        add([(y, x, x + 1) for y in range(1, 16, step) for x in range(1, 16, step)])
    return out


BRUSHES = _brushes()


# --------------------------------------------------------------------------
# Shapes
# --------------------------------------------------------------------------
def shape_spans(tool, x0, y0, x1, y1, inset=0):
    """Rectangle, round rectangle or oval between two corners, both included."""
    a, b = min(x0, x1) + inset, max(x0, x1) + 1 - inset
    c, e = min(y0, y1) + inset, max(y0, y1) + 1 - inset
    if a >= b or c >= e:
        return []
    if tool == "rect":
        return B.rect_spans(a, c, b, e)
    if tool == "rrect":
        return B.round_rect_spans(a, c, b, e, max(1, 8 - inset))
    return B.oval_spans(a, c, b, e)


def draw_shape(page, tool, points, width, fill=None, border=B.BLACK, mode="copy", closed=True):
    """Draw a shape: ``tool`` is rect, rrect, oval, free or poly.  ``fill`` is
    a pattern or None for a hollow one; ``width`` 0 has no border."""
    if tool in ("rect", "rrect", "oval"):
        (x0, y0), (x1, y1) = points[0], points[-1]
        outer = page.mask(shape_spans(tool, x0, y0, x1, y1))
        inner = page.mask(shape_spans(tool, x0, y0, x1, y1, width)) if width else outer
        if width and tool != "rect":
            # keep thin curves unbroken: the rim always belongs to the border
            get = outer.get
            inner = {y: m & get(y, 0) << 1 & get(y, 0) >> 1 & get(y - 1, 0) & get(y + 1, 0)
                     for y, m in inner.items()}
        if fill is not None:
            page.fill(outer if mode == "copy" else inner, fill, mode)
        if width:
            page.fill({y: m & ~inner.get(y, 0) for y, m in outer.items()}, border, mode)
        return
    if fill is not None:
        page.fill(page.mask(B.poly_spans(points)), fill, mode)
    if width:
        page.fill(page.mask(B.stroke_spans(points, width, closed)), border, mode)


def constrain(tool, x0, y0, x, y):
    """What Shift does to the moving end of a line or shape."""
    dx, dy = x - x0, y - y0
    if tool in ("line", "poly"):
        if abs(dx) > 2 * abs(dy):
            return x, y0
        if abs(dy) > 2 * abs(dx):
            return x0, y
    n = max(abs(dx), abs(dy))
    return x0 + (n if dx >= 0 else -n), y0 + (n if dy >= 0 else -n)


# --------------------------------------------------------------------------
# The page and its selection (no Tk)
# --------------------------------------------------------------------------
class Selection:
    """Part of the picture lifted off the page: ``bits`` where ``mask`` is set."""

    def __init__(self, bits, mask, x, y, mode="marquee"):
        self.bits, self.mask, self.x, self.y, self.mode = bits, mask, x, y, mode

    def copy(self):
        return Selection(self.bits.copy(), self.mask.copy(), self.x, self.y, self.mode)

    def replace(self, bits, mask, keep_centre=False):
        if keep_centre:
            self.x += (self.bits.w - bits.w) // 2
            self.y += (self.bits.h - bits.h) // 2
        self.bits, self.mask = bits, mask

    def near(self, x, y, reach=0):
        x, y = x - self.x, y - self.y
        return any(self.mask.get(x + i, y + j)
                   for i in range(-reach, reach + 1) for j in range(-reach, reach + 1))

    def stamp(self, page):
        page.blit(self.bits, self.x, self.y, mask=self.mask)


class Page:
    def __init__(self, bits=None):
        self.bits = bits or Bits(W, H)
        self.sel = None
        self.undone, self.done = [], []
        self.last_was_undo = False
        self.dirty = False

    # ---- undo ----------------------------------------------------------------
    def state(self):
        return self.bits.copy(), self.sel.copy() if self.sel else None

    def checkpoint(self):
        self.done.append(self.state())
        del self.done[:-UNDO_LEVELS]
        self.undone.clear()
        self.last_was_undo = False
        self.dirty = True

    def undo(self):
        if self.done:
            self.undone.append(self.state())
            self.bits, self.sel = self.done.pop()
            self.last_was_undo = self.dirty = True

    def redo(self):
        if self.undone:
            self.done.append(self.state())
            self.bits, self.sel = self.undone.pop()
            self.last_was_undo = False
            self.dirty = True

    def flicker(self):
        """The tilde key: undo the last change, or put it back."""
        (self.redo if self.last_was_undo and self.undone else self.undo)()

    # ---- selecting ---------------------------------------------------------------
    def composite(self):
        b = self.bits.copy()
        if self.sel:
            self.sel.stamp(b)
        return b

    def drop(self):
        """Put the selection down where it is."""
        if self.sel:
            self.sel.stamp(self.bits)
            self.sel = None

    def _lift(self, mask, box, mode):
        x0, y0, x1, y1 = box
        bits, m = self.bits.crop(*box), mask.crop(*box)
        bits.rows = [r & k for r, k in zip(bits.rows, m.rows)]
        self.sel = Selection(bits, m, x0, y0, mode)
        self.bits.blit(m, x0, y0, "clear")
        return self.sel

    def select_box(self, x0, y0, x1, y1, shrink=False):
        """Marquee: corners in any order, ends exclusive.  ``shrink`` pulls it
        in around the black it holds."""
        self.drop()
        x0, x1 = sorted((max(0, min(W, x0)), max(0, min(W, x1))))
        y0, y1 = sorted((max(0, min(H, y0)), max(0, min(H, y1))))
        if shrink:
            b = self.bits.crop(x0, y0, x1, y1).bbox()
            if not b:
                return None
            x0, y0, x1, y1 = x0 + b[0], y0 + b[1], x0 + b[2], y0 + b[3]
        if x1 <= x0 or y1 <= y0:
            return None
        return self._lift(Bits.solid(W, H), (x0, y0, x1, y1), "marquee")

    def select_lasso(self, points):
        self.drop()
        m = self.bits.lasso(points)
        if m is None:
            return None
        return self._lift(m, m.bbox(), "lasso")

    def paste(self, bits, mask, x, y, mode):
        self.drop()
        bits = bits.copy()
        bits.rows = [r & k for r, k in zip(bits.rows, mask.rows)]
        self.sel = Selection(bits, mask, x, y, mode)

    # ---- the Edit menu ---------------------------------------------------------------
    def edit(self, what, pattern=B.BLACK):
        """Change the selection: invert, fill, trace, shadow, flip_h, flip_v or
        rotate."""
        s = self.sel
        if not s:
            return False
        self.checkpoint()
        b, m = s.bits, s.mask
        if what == "invert":
            b.rows = [r ^ k for r, k in zip(b.rows, m.rows)]
        elif what == "fill":
            b.fill({y: r for y, r in enumerate(m.rows) if r}, pattern, origin=(-s.x, -s.y))
        elif what in ("trace", "shadow"):
            if s.mode == "lasso":                # room for the outline to grow into
                n = 2 if what == "shadow" else 1
                b, m = b.crop(-n, -n, b.w + n, b.h + n), m.crop(-n, -n, m.w + n, m.h + n)
                s.x, s.y = s.x - n, s.y - n
                for _ in range(n):
                    m = m.grown()
            s.replace(b.traced(what == "shadow"), m)
            s.bits.rows = [r & k for r, k in zip(s.bits.rows, s.mask.rows)]
        elif what == "flip_h":
            s.replace(b.flipped_h(), m.flipped_h())
        elif what == "flip_v":
            s.replace(b.flipped_v(), m.flipped_v())
        elif what == "rotate":
            s.replace(b.rotated(), m.rotated(), keep_centre=True)
        return True

    def clear(self):
        if self.sel:
            self.checkpoint()
            self.sel = None

    def trail(self, x, y, gap):
        """Leave copies of the selection every ``gap`` dots on the way to (x, y)."""
        s = self.sel
        while max(abs(x - s.x), abs(y - s.y)) >= gap:
            dx, dy = x - s.x, y - s.y
            n = max(abs(dx), abs(dy))
            s.stamp(self.bits)
            s.x += int(round(dx * gap / n))
            s.y += int(round(dy * gap / n))


def pick_up_pattern(page, x, y):
    """The 8 x 8 pattern found around (x, y), lined up as painting would lay it."""
    out = [0] * 8
    for j in range(y - 4, y + 4):
        for i in range(x - 4, x + 4):
            if page.get(i, j):
                out[j % 8] |= 0x80 >> i % 8
    return bytes(out)


def mirror_points(x, y, cx, cy, axes):
    """(x, y) and its reflections.  ``axes``: any of "|", "-", "/" and "\\"."""
    pts = [(x, y)]
    for a in axes:
        for px, py in list(pts):
            q = {"|": (2 * cx - px, py), "-": (px, 2 * cy - py),
                 "\\": (cx + py - cy, cy + px - cx), "/": (cx - py + cy, cy - px + cx)}[a]
            if q not in pts:
                pts.append(q)
    return pts


# --------------------------------------------------------------------------
# Pictures from outside
# --------------------------------------------------------------------------
def load_grey(widget, path, limit=1200):
    """Any picture this machine can read, as a GreyPicture.  Raises OSError,
    TclError or ValueError."""
    tmp = None
    if os.path.splitext(path)[1].lower() not in (".png", ".gif", ".ppm", ".pgm"):
        if _MAC:
            fd, tmp = tempfile.mkstemp(suffix=".png")
            os.close(fd)
            r = subprocess.run(["sips", "-s", "format", "png", "-Z", str(limit), path, "--out", tmp],
                               capture_output=True)
            if r.returncode or not os.path.getsize(tmp):
                os.unlink(tmp)
                raise ValueError("this Mac can't read the picture")
        else:
            try:
                from PIL import Image
            except ImportError:
                raise ValueError("only PNG, GIF and PPM open without Pillow installed") from None
            with Image.open(path) as im:
                im = im.convert("L")
                return B.GreyPicture(im.width, im.height, im.tobytes())
    img = tk.PhotoImage(master=widget, file=tmp or path)
    try:
        k = max(1, max(img.width(), img.height()) // limit)
        if k > 1:
            img = img.subsample(k, k)
        data = widget.tk.call(img, "data", "-format", "ppm", "-background", "white")
    finally:
        if tmp:
            os.unlink(tmp)
    return B.GreyPicture.from_pnm(data if isinstance(data, bytes) else data.encode("latin-1"))


class Digitizer:
    """Turn a grey picture into dots: size, brightness, contrast and method."""

    def __init__(self, parent, grey, title="Digitize Picture"):
        self.grey, self.result = grey, None
        win = self.win = ru.RWindow(parent.app, title, size=(10, 10), resizable=False,
                                    modal=True, owner=parent)
        body = ru.RFrame(win.body)
        body.pack(padx=12, pady=10)
        self.view = tk.Canvas(body, width=300, height=300, bg="white", highlightthickness=1,
                              highlightbackground="black")
        self.view.grid(row=0, column=0, rowspan=20, padx=(0, 14))
        self.photo = tk.PhotoImage(master=win, width=1, height=1)
        self.view.create_image(151, 151, image=self.photo)
        self.method = tk.StringVar(value="line" if grey.is_two_tone() else "dither")
        row = 0
        for key, label in (("dither", "Scattered dots"), ("halftone", "Even screen"),
                           ("line", "Black and white only")):
            ru.RRadiobutton(body, text=label, variable=self.method, value=key,
                            command=self.soon).grid(row=row, column=1, sticky="w")
            row += 1
        biggest = max(10, int(min(W / grey.w, H / grey.h, 4) * 100))
        start = max(10, min(biggest, int(min(440 / grey.w, 330 / grey.h, 1) * 100)))
        self.sliders = {}
        for key, label, lo, hi, v in (("size", "Size", max(1, biggest // 20), biggest, start),
                                      ("brightness", "Brightness", -100, 100, 0),
                                      ("contrast", "Contrast", -100, 100, 0)):
            ru.RLabel(body, text=label).grid(row=row, column=1, sticky="w", pady=(8, 0))
            s = ru.Slider(body, minimum=lo, maximum=hi, value=v, step=2, page=10,
                          command=lambda v: self.soon(), width=180)
            s.grid(row=row + 1, column=1, sticky="ew")
            self.sliders[key] = s
            row += 2
        self.info = tk.StringVar()
        ru.RLabel(body, textvariable=self.info, font_key="small").grid(row=row, column=1, sticky="w",
                                                                       pady=(8, 0))
        foot = ru.RFrame(win.body)
        foot.pack(fill="x", padx=12, pady=(0, 12))
        ru.RButton(foot, text="OK", default=True, min_width=60, command=self.ok).pack(side="right")
        ru.RButton(foot, text="Cancel", min_width=60, command=win.destroy).pack(side="right", padx=10)
        win.bind("<Return>", lambda e: self.ok())
        win.bind("<Escape>", lambda e: win.destroy())
        self._job = None
        self.update()
        win.fit()
        win.center(parent)

    def soon(self):
        if self._job is None:
            self._job = self.win.after(120, self.update)

    def update(self):
        self._job = None
        k = self.sliders["size"].value / 100
        g = self.grey.resized(max(1, min(W, round(self.grey.w * k))),
                              max(1, min(H, round(self.grey.h * k))))
        self.bits = g.to_bits(self.method.get(), self.sliders["brightness"].value,
                              self.sliders["contrast"].value)
        b = self.bits
        self.info.set("%d × %d dots, %.2f × %.2f inches" % (b.w, b.h, b.w / 72, b.h / 72))
        if b.w > 300 or b.h > 300:
            b = b.crop((b.w - 300) // 2 if b.w > 300 else 0, (b.h - 300) // 2 if b.h > 300 else 0,
                       (b.w + 300) // 2 if b.w > 300 else b.w,
                       (b.h + 300) // 2 if b.h > 300 else b.h)
        deskacc.show_bits(self.photo, b)

    def ok(self):
        if self._job is not None:
            self.win.after_cancel(self._job)
            self.update()
        self.result = self.bits
        self.win.destroy()

    def run(self):
        self.win.wait_window()
        return self.result


# --------------------------------------------------------------------------
# Tool palette
# --------------------------------------------------------------------------
_ART = {
    "lasso": """
.......KKKKKK...
....KKK......KK.
..KK...........K
.K.............K
.K............K.
.K..........KK..
..KK.....KKK....
...KKKKKK.......
..K..K..........
..K..K..........
...KK...........
...K............
..K.............""",
    "hand": """
......KK.KK.....
...KKK..K..KKK..
..K..K..K..K..K.
...K..K.K..K..K.
...K..K.K..K..KK
.KK.K.........K.K
K..KK.........K.K
K...K...........K
.K..............K
..K............K
...K...........K
....K.........K.
.....K........K.""",
    "text": """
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
KKKK....KKKKKK""",
    "fill": """
......KKK.......
.....K...K......
.....K.KKK......
.....KK..KK.....
....KK...K.KK...
...K.K..K...KKK.
..K...KK.....KKK
.K...........KKK
K...........K.KK
.K.........K..KK
..K.......K...KK
...K.....K....K.
....K...K.......
.....KKK........""",
    "spray": """
K..K...........
..K..K.KKK.....
K..K..KK.K.....
..K..K.KKK.....
K..K...KKKKK...
......K.....K..
......K.KKK.K..
......K.K.K.K..
......K.K.K.K..
......K.KKK.K..
......K.....K..
......K.....K..
......KKKKKKK..""",
    "brush": """
......KKK....
......K.K....
......K.K....
......K.K....
......K.K....
....KKK.KKK..
....K.....K..
....KKKKKKK..
....K.K.K.K..
....K.K.K.K..
....K.K.K.K..
....KKKKKKK..""",
    "pencil": """
........KKK..
.......K...K.
......KKK..K.
......K..KKK.
.....K...K...
.....K...K...
....K...K....
....K...K....
...K...K.....
...KK..K.....
...KKKK......
...KKK.......
...K.........""",
    "eraser": """
.......KKKKKKKK
......K......KK
.....K......K.K
....K......K..K
...K......K..K.
..K......K..K..
.KKKKKKKK..K...
.K......K.K....
.K......KK.....
.KKKKKKKK......""",
}
TOOLS = [("lasso", "Lasso"), ("marquee", "Marquee"), ("hand", "Hand"), ("text", "Text"),
         ("fill", "Paint can"), ("spray", "Spray can"), ("brush", "Brush"), ("pencil", "Pencil"),
         ("line", "Line"), ("eraser", "Eraser"), ("rect", "Rectangle"), ("frect", "Filled rectangle"),
         ("rrect", "Rounded rectangle"), ("frrect", "Filled rounded rectangle"),
         ("oval", "Oval"), ("foval", "Filled oval"), ("free", "Freehand shape"),
         ("ffree", "Filled freehand shape"), ("poly", "Polygon"), ("fpoly", "Filled polygon")]
SHAPES = {"rect", "rrect", "oval", "free", "poly"}
_POLY = [(1, 3), (9, 1), (7, 6), (16, 5), (16, 12), (1, 12)]
_FREE = [(1, 5), (4, 1), (8, 4), (12, 1), (16, 4), (15, 9), (9, 13), (3, 11)]


def tool_icon(key):
    if key in _ART:
        return _ART[key].split()
    b = Bits(18, 14)
    if key == "marquee":
        b.fill(b.mask(shape_spans("rect", 1, 1, 16, 12)))
        b.fill(b.mask(shape_spans("rect", 1, 1, 16, 12, 1)), B.WHITE)
        for i in range(0, 18, 4):
            b.fill(b.mask([(y, i + 3, i + 4) for y in (1, 12)] + [(i + 3, x, x + 1) for x in (1, 16)]),
                   B.WHITE)
    elif key == "line":
        b.fill(b.mask(B.stroke_spans([(1, 1), (16, 12)])))
    else:
        kind = key[1:] if key[1:] in SHAPES and key != "free" else key
        pts = {"poly": _POLY, "free": B.smooth_points(_FREE, True)}.get(kind, [(1, 1), (16, 12)])
        draw_shape(b, kind, pts, 1, B.GRAY if kind != key else None)
    return [format(r, "0%db" % b.w).replace("1", "K").replace("0", ".") for r in b.rows]


class ToolBox(tk.Canvas):
    CELL_W, CELL_H, ROW_H = 28, 23, 15

    def __init__(self, master, owner):
        self.owner = owner
        self.top = (len(TOOLS) // 2) * self.CELL_H + 8
        super().__init__(master, highlightthickness=0, bd=0, width=2 * self.CELL_W + 1,
                         height=self.top + len(WIDTHS) * self.ROW_H + 9)
        self.icons = {k: tool_icon(k) for k, _ in TOOLS}
        ru.attach(self)
        self.apply_theme(ru.get_theme())
        self.bind("<ButtonPress-1>", self.press)
        self.bind("<Double-Button-1>", self.double)

    def destroy(self):
        ru.detach(self)
        super().destroy()

    def apply_theme(self, theme):
        self.c = theme.colors
        self.configure(bg=self.c["window"])
        self.redraw()

    def redraw(self):
        c, cw, ch = self.c, self.CELL_W, self.CELL_H
        d.clear(self)
        for i, (key, _) in enumerate(TOOLS):
            x, y = (i % 2) * cw, (i // 2) * ch
            on = key == self.owner.tool
            d.fill(self, x, y, x + cw, y + ch, c["border"])
            d.fill(self, x + 1, y + 1, x + cw - 1, y + ch - 1, c["select"] if on else c["field"])
            rows = self.icons[key]
            d.art(self, x + 1 + (cw - len(max(rows, key=len))) // 2, y + 1 + (ch - len(rows)) // 2,
                  rows, {"K": c["select_fg"] if on else c["field_fg"]})
        w, t = 2 * cw, self.top
        d.fill(self, 0, t, w, t + len(WIDTHS) * self.ROW_H + 8, c["border"])
        d.fill(self, 1, t + 1, w - 1, t + len(WIDTHS) * self.ROW_H + 7, c["field"])
        for j, n in enumerate(WIDTHS):
            y = t + 4 + j * self.ROW_H + self.ROW_H // 2
            if n:
                d.fill(self, 17, y - n // 2, w - 6, y - n // 2 + n - 1, c["field_fg"])
            else:
                for x in range(17, w - 5, 3):
                    d.fill(self, x, y, x, y, c["field_fg"])
            if n == self.owner.width:
                d.art(self, 4, y - 4, ["......KK", ".....KK.", "K...KK..", "KK.KK...", ".KKK....",
                                       "..K....."], {"K": c["field_fg"]})

    def hit(self, e):
        if e.y < self.top - 8:
            i = e.y // self.CELL_H * 2 + min(1, max(0, e.x // self.CELL_W))
            return TOOLS[i][0] if 0 <= i < len(TOOLS) else None
        j = (e.y - self.top - 4) // self.ROW_H
        return WIDTHS[j] if 0 <= j < len(WIDTHS) else None

    def press(self, e):
        k = self.hit(e)
        if isinstance(k, str):
            self.owner.set_tool(k)
        elif k is not None:
            self.owner.width = k
            self.redraw()

    def double(self, e):
        k = self.hit(e)
        if isinstance(k, str):
            self.owner.tool_double(k)


class PatternBar(tk.Canvas):
    """The current pattern, then the 38 to choose from."""

    CW, CH, LEFT = 25, 19, 58

    def __init__(self, master, owner):
        self.owner = owner
        super().__init__(master, highlightthickness=0, bd=0, width=self.LEFT + 19 * self.CW + 1,
                         height=2 * self.CH + 1)
        self.photo = tk.PhotoImage(master=self, width=1, height=1)
        self.create_image(0, 0, image=self.photo, anchor="nw")
        self.bind("<ButtonPress-1>", self.press)
        self.bind("<Double-Button-1>", lambda e: self.hit(e) is not None and owner.edit_pattern())
        self.redraw()

    def redraw(self):
        b = Bits(self.LEFT + 19 * self.CW + 1, 2 * self.CH + 1)
        b.fill(b.mask(B.rect_spans(0, 0, b.w, b.h)))
        b.fill(b.mask(B.rect_spans(1, 1, self.LEFT, b.h - 1)), B.WHITE)
        b.fill(b.mask(B.rect_spans(9, 6, self.LEFT - 8, b.h - 6)))
        b.fill(b.mask(B.rect_spans(10, 7, self.LEFT - 9, b.h - 7)), self.owner.pattern)
        for i, p in enumerate(self.owner.patterns):
            x, y = self.LEFT + i % 19 * self.CW, i // 19 * self.CH
            b.fill(b.mask(B.rect_spans(x + 1, y + 1, x + self.CW, y + self.CH)), p)
        deskacc.show_bits(self.photo, b)

    def hit(self, e):
        i, j = (e.x - self.LEFT) // self.CW, e.y // self.CH
        return j * 19 + i if e.x >= self.LEFT and 0 <= i < 19 and 0 <= j < 2 else None

    def press(self, e):
        i = self.hit(e)
        if i is not None:
            self.owner.pattern_index = i
            self.redraw()
            if self.owner.pattern_editor:
                self.owner.pattern_editor.load(i)


# --------------------------------------------------------------------------
# Small windows
# --------------------------------------------------------------------------
class PatternEditor:
    """Edit a pattern dot by dot, or click on the picture to pick one up."""

    CELL = 14

    def __init__(self, owner):
        self.owner = owner
        win = self.win = ru.RWindow(owner.app, "Edit Pattern", size=(10, 10), resizable=False,
                                    owner=owner.win, on_close=self.close)
        body = ru.RFrame(win.body)
        body.pack(padx=12, pady=10)
        n = 8 * self.CELL
        self.cv = tk.Canvas(body, width=2 * n + 14, height=n + 2, highlightthickness=0, bg="white",
                            bd=0)
        self.cv.grid(row=0, column=0, columnspan=2)
        self.photo = tk.PhotoImage(master=win, width=1, height=1)
        self.cv.create_image(0, 0, image=self.photo, anchor="nw")
        ru.RLabel(body, text="Click dots, or click anywhere\nin the picture to pick up its pattern.",
                  font_key="small", justify="left").grid(row=1, column=0, columnspan=2, pady=8,
                                                          sticky="w")
        ru.RButton(body, text="Cancel", min_width=60, command=self.close).grid(row=2, column=0)
        ru.RButton(body, text="OK", min_width=60, default=True, command=self.ok).grid(row=2, column=1)
        self.cv.bind("<ButtonPress-1>", self.press)
        self.cv.bind("<B1-Motion>", self.motion)
        win.bind("<Return>", lambda e: self.ok())
        win.bind("<Escape>", lambda e: self.close())
        self.load(owner.pattern_index)
        win.fit()
        x = owner.win.winfo_rootx() + owner.win.winfo_width()
        win.geometry("+%d+%d" % (min(x + 8, win.winfo_screenwidth() - win.winfo_reqwidth() - 8),
                                 owner.win.winfo_rooty() + 40))

    def load(self, i):
        self.index = i
        self.set(self.owner.patterns[i])

    def set(self, pattern):
        self.pattern = bytes(pattern)
        n = 8 * self.CELL
        b = Bits(2 * n + 14, n + 2)
        for x0 in (0, n + 12):
            b.fill(b.mask(B.rect_spans(x0, 0, x0 + n + 2, n + 2)))
            b.fill(b.mask(B.rect_spans(x0 + 1, 1, x0 + n + 1, n + 1)), B.WHITE)
        for y in range(8):
            for x in range(8):
                if self.pattern[y] >> (7 - x) & 1:
                    b.fill(b.mask(B.rect_spans(1 + x * self.CELL, 1 + y * self.CELL,
                                               (x + 1) * self.CELL, (y + 1) * self.CELL)))
        b.fill(b.mask(B.rect_spans(n + 13, 1, 2 * n + 13, n + 1)), self.pattern)
        deskacc.show_bits(self.photo, b)

    def cell(self, e):
        x, y = (e.x - 1) // self.CELL, (e.y - 1) // self.CELL
        return (x, y) if 0 <= x < 8 and 0 <= y < 8 else None

    def dot(self, x, y, on):
        p = bytearray(self.pattern)
        p[y] = p[y] | 0x80 >> x if on else p[y] & ~(0x80 >> x)
        self.set(p)

    def press(self, e):
        c = self.cell(e)
        if c:
            self.on = not self.pattern[c[1]] >> (7 - c[0]) & 1
            self.dot(*c, self.on)

    def motion(self, e):
        c = self.cell(e)
        if c and hasattr(self, "on"):
            self.dot(*c, self.on)

    def ok(self):
        self.owner.patterns[self.index] = self.pattern
        self.owner.bar.redraw()
        self.owner.page.dirty = True
        self.close()

    def close(self):
        self.owner.pattern_editor = None
        self.win.destroy()


def choose_brush(owner):
    win = ru.RWindow(owner.app, "Brush Shape", size=(10, 10), resizable=False, modal=True,
                     owner=owner.win)
    cell = 26
    cv = tk.Canvas(win.body, width=8 * cell + 1, height=4 * cell + 1, highlightthickness=0, bd=0,
                   bg="white")
    cv.pack(padx=10, pady=10)
    b = Bits(8 * cell + 1, 4 * cell + 1)
    for i, br in enumerate(BRUSHES):
        x, y = i % 8 * cell, i // 8 * cell
        if i == owner.brush:
            b.fill(b.mask(shape_spans("rect", x + 1, y + 1, x + cell - 1, y + cell - 1)))
            b.fill(b.mask(shape_spans("rect", x + 1, y + 1, x + cell - 1, y + cell - 1, 2)), B.WHITE)
        b.blit(br, x + 5, y + 5, "or")
    win.photo = tk.PhotoImage(master=win, width=1, height=1)
    deskacc.show_bits(win.photo, b)
    cv.create_image(0, 0, image=win.photo, anchor="nw")

    def pick(e):
        i = min(3, e.y // cell) * 8 + min(7, e.x // cell)
        owner.brush = max(0, i)
        owner.set_tool("brush")
        win.destroy()
    cv.bind("<ButtonRelease-1>", pick)
    win.bind("<Escape>", lambda e: win.destroy())
    win.fit()
    win.center(owner.win)
    return win


def choose_mirrors(owner):
    win = ru.RWindow(owner.app, "Brush Mirrors", size=(10, 10), resizable=False, modal=True,
                     owner=owner.win)
    vs = {}
    for a, label in (("|", "Left and right"), ("-", "Top and bottom"),
                     ("/", "Across the rising diagonal"), ("\\", "Across the falling diagonal")):
        vs[a] = tk.IntVar(value=int(a in owner.mirrors))
        ru.RCheckbutton(win.body, text=label, variable=vs[a]).pack(anchor="w", padx=14, pady=(8, 0))
    ru.RLabel(win.body, text="Mirrors stand in the middle of the window.",
              font_key="small").pack(padx=14, pady=8)

    def ok():
        owner.mirrors = "".join(a for a in vs if vs[a].get())
        owner.set_tool("brush")
        win.destroy()
    ru.RButton(win.body, text="OK", default=True, min_width=60, command=ok).pack(pady=(0, 12))
    win.bind("<Return>", lambda e: ok())
    win.bind("<Escape>", lambda e: win.destroy())
    win.fit()
    win.center(owner.win)
    return win


class ShowPage:
    """The whole page at half size.  Drag inside the dotted frame to move the
    window over the page, outside it to slide the picture itself; what slides
    off the edge is gone once you click OK."""

    def __init__(self, owner):
        self.owner = owner
        win = self.win = ru.RWindow(owner.app, "Show Page", size=(10, 10), resizable=False,
                                    modal=True, owner=owner.win)
        self.cv = tk.Canvas(win.body, width=W // 2 + 2, height=H // 2 + 2, bg="black", bd=0,
                            highlightthickness=0, cursor="hand2")
        self.cv.pack(side="left", padx=(40, 16), pady=12)
        side = ru.RFrame(win.body)
        side.pack(side="left", fill="y", padx=(0, 14), pady=12)
        ru.RLabel(side, text="Drag the frame to move\nthe window, or drag\noutside it to slide the\n"
                  "picture on the page.", font_key="small", justify="left").pack(anchor="nw")
        ru.RButton(side, text="Cancel", min_width=60, command=win.destroy).pack(side="bottom")
        ru.RButton(side, text="OK", min_width=60, default=True, command=self.ok).pack(
            side="bottom", pady=8)
        self.photo = tk.PhotoImage(master=win, width=1, height=1)
        self.cv.create_image(1, 1, image=self.photo, anchor="nw")
        owner.finish()
        b = owner.page.bits
        small = Bits(W, H, [r | r << 1 & b.full for r in b.rows])
        small.rows = [small.rows[y] | small.rows[min(H - 1, y + 1)] for y in range(H)]
        self.small = small.scaled(W // 2, H // 2)
        self.at, self.shift = [owner.ox, owner.oy], [0, 0]
        self.cv.bind("<ButtonPress-1>", self.press)
        self.cv.bind("<B1-Motion>", self.motion)
        win.bind("<Return>", lambda e: self.ok())
        win.bind("<Escape>", lambda e: win.destroy())
        self.redraw()
        win.fit()
        win.center(owner.win)

    def redraw(self):
        b = Bits(W // 2, H // 2)
        b.blit(self.small, self.shift[0] // 2, self.shift[1] // 2)
        vw, vh = self.owner.view_size()
        x, y = self.at[0] // 2, self.at[1] // 2
        box = [(x, y), (min(W, self.at[0] + vw) // 2 - 1, min(H, self.at[1] + vh) // 2 - 1)]
        draw_shape(b, "rect", box, 1, None, B.GRAY)
        deskacc.show_bits(self.photo, b)

    def press(self, e):
        vw, vh = self.owner.view_size()
        x, y = e.x * 2, e.y * 2
        inside = self.at[0] <= x < self.at[0] + vw and self.at[1] <= y < self.at[1] + vh
        self.moving = self.at if inside else self.shift
        self.start = (x, y, self.moving[0], self.moving[1])

    def motion(self, e):
        x, y, a, b = self.start
        self.moving[0], self.moving[1] = a + e.x * 2 - x, b + e.y * 2 - y
        if self.moving is self.at:
            vw, vh = self.owner.view_size()
            self.at[0] = max(0, min(W - vw, self.at[0]))
            self.at[1] = max(0, min(H - vh, self.at[1]))
        self.redraw()

    def ok(self):
        o, (dx, dy) = self.owner, self.shift
        if dx or dy:
            o.page.checkpoint()
            o.page.bits = o.page.bits.crop(-dx, -dy, W - dx, H - dy)
        self.win.destroy()
        o.scroll_to(*self.at)


SHORT_CUTS = """\
Shift\tstraight lines, squares, circles; drag one way only
Option\tborders in the pattern; drag a copy
Command\tpaint see-through; stretch a selection
Option-Command\tdrag a trail of copies, spaced by the line width
` or ~\tundo, then redo
Backspace\tclear the selection
Arrow keys\tnudge the selection one dot

Double-click:
Marquee\tselect the whole window
Eraser\tclear the window
Hand\tshow the page
Pencil\tFatBits
Brush\tbrush shapes
A pattern\tedit it

In FatBits, Option is the hand, and a click in the small
picture (or Command-click with the pencil) goes back."""


# --------------------------------------------------------------------------
# The window
# --------------------------------------------------------------------------
class EaselWindow:
    count = 0
    docs = []

    def __init__(self, app, path=None):
        self.app, self.path = app, None
        self.page = Page()
        self.patterns = list(B.PATTERNS)
        self.pattern_index = 0
        self.tool, self.width, self.brush, self.mirrors = "pencil", 1, 5, ""
        self.ox = self.oy = 0
        self.fat, self.under = False, None
        self.drag = self.preview = self.poly = self.text = self.pattern_editor = None
        self.phase = 0
        self.closed = False
        EaselWindow.count += 1
        self.untitled = "Untitled %d" % EaselWindow.count
        n = len(EaselWindow.docs)
        win = self.win = ru.RWindow(app, self.untitled, size=(646, 480), menubar=True,
                                    pos=(50 + 26 * n, 40 + 26 * n), on_close=self.close)
        EaselWindow.docs.append(self)
        self.grid, self.double = tk.IntVar(value=0), tk.IntVar(value=0)
        self.fat_var, self.trace_var = tk.IntVar(value=0), tk.IntVar(value=1)
        self.font, self.size = tk.StringVar(value="Geneva"), tk.IntVar(value=12)
        self.styles = {k: tk.IntVar(value=0) for k in B.STYLES}
        self.align = tk.StringVar(value="left")
        self.build_menus()

        main = ru.RFrame(win.body)
        main.pack(fill="both", expand=True)
        left = ru.RFrame(main)
        left.pack(side="left", fill="y", padx=8, pady=8)
        self.tools = ToolBox(left, self)
        self.tools.pack()
        foot = ru.RFrame(main)
        foot.pack(side="bottom", fill="x", padx=(0, 18), pady=(4, 6))
        self.bar = PatternBar(foot, self)
        self.bar.pack(anchor="w")
        self.status = tk.StringVar()
        ru.RLabel(foot, textvariable=self.status, font_key="small", anchor="w").pack(fill="x")
        self.canvas = cv = tk.Canvas(main, bg="white", highlightthickness=1, bd=0,
                                     highlightbackground="black", cursor="crosshair")
        cv.pack(fill="both", expand=True, padx=(0, 10), pady=(8, 0))
        self.photo = tk.PhotoImage(master=cv, width=1, height=1)
        cv.create_image(1, 1, image=self.photo, anchor="nw")
        self.small = tk.PhotoImage(master=cv, width=1, height=1)
        self.small_item = cv.create_image(1, 1, image=self.small, anchor="nw", state="hidden")

        cv.bind("<Configure>", lambda e: self.scroll_to(self.ox, self.oy))
        cv.bind("<ButtonPress-1>", self.press)
        cv.bind("<B1-Motion>", self.motion)
        cv.bind("<ButtonRelease-1>", self.release)
        cv.bind("<Double-Button-1>", self.double_click)
        cv.bind("<Motion>", self.hover)
        cv.bind("<Leave>", lambda e: self.show_status())
        cv.bind("<KeyPress>", self.key)
        cv.bind("<MouseWheel>", self.wheel)
        cv.bind("<Shift-MouseWheel>", lambda e: self.wheel(e, True))
        self.menubar.bind_accelerators(cv)
        self.menubar.bind_accelerators(win)
        if path:
            self.load(path)
        cv.focus_set()
        self.tick()

    # ---- menus ------------------------------------------------------------------
    def build_menus(self):
        bar = self.menubar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Easel…", command=lambda: ru.about(
            "RetroUI Easel", version=ru.__version__,
            text="Black-and-white painting, one dot at a time.\n\nGoodies > Short Cuts lists what "
                 "the Shift, Option and Command keys do.", parent=self.win))
        deskacc.add_accessories(apple, self.app, self.win)

        f = bar.add_menu("File")
        f.add_command("New", lambda: EaselWindow(self.app), accelerator="Cmd+N")
        f.add_command("Open…", self.open, accelerator="Cmd+O")
        f.add_command("Close", self.close, accelerator="Cmd+W")
        f.add_command("Save", self.save, accelerator="Cmd+S")
        f.add_command("Save As…", self.save_as, accelerator="Cmd+Shift+S")
        f.add_command("Revert", self.revert)
        f.add_separator()
        f.add_command("Digitize Picture…", self.digitize)
        f.add_command("Tracing Sheet…", self.tracing_sheet)
        f.add_checkbutton("Show Tracing Sheet", self.trace_var, self.render)
        f.add_separator()
        f.add_command("Print Draft…", lambda: self.print_page(False))
        f.add_command("Print Final…", lambda: self.print_page(True), accelerator="Cmd+P")
        f.add_command("Print Catalog…", self.print_catalog)
        f.add_separator()
        f.add_command("Quit", quit_all, accelerator="Cmd+Q")

        e = bar.add_menu("Edit")
        e.add_command("Undo", self.undo, accelerator="Cmd+Z")
        e.add_command("Redo", self.redo, accelerator="Cmd+Shift+Z")
        e.add_separator()
        e.add_command("Cut", self.cut, accelerator="Cmd+X")
        e.add_command("Copy", self.copy, accelerator="Cmd+C")
        e.add_command("Paste", self.paste, accelerator="Cmd+V")
        e.add_command("Clear", self.clear)
        e.add_separator()
        for label, what, acc in (("Invert", "invert", ""), ("Fill", "fill", ""),
                                 ("Trace Edges", "trace", "Cmd+E"),
                                 ("Trace with Shadow", "shadow", "Cmd+Shift+E"),
                                 ("Flip Horizontal", "flip_h", ""), ("Flip Vertical", "flip_v", ""),
                                 ("Rotate", "rotate", "")):
            e.add_command(label, lambda w=what: self.edit(w), accelerator=acc)
        e.add_separator()
        e.add_command("Show Clipboard", lambda: deskacc.ClipboardWindow(self.app, self.win))

        g = bar.add_menu("Goodies")
        g.add_checkbutton("Grid", self.grid, self.show_status, accelerator="Cmd+G")
        g.add_checkbutton("FatBits", self.fat_var, lambda: self.set_fat(self.fat_var.get()),
                          accelerator="Cmd+F")
        g.add_command("Show Page", lambda: ShowPage(self))
        g.add_command("Edit Pattern", self.edit_pattern)
        g.add_command("Brush Shape", lambda: choose_brush(self))
        g.add_command("Brush Mirrors", lambda: choose_mirrors(self))
        g.add_separator()
        g.add_checkbutton("Double Size", self.double, lambda: self.scroll_to(self.ox, self.oy),
                          accelerator="Cmd+D")
        g.add_command("Short Cuts", self.short_cuts)

        def alignment(m):
            for k, label in (("left", "Align Left"), ("center", "Align Middle"),
                             ("right", "Align Right")):
                m.add_radiobutton(label, self.align, k, command=self.restyle)
        deskacc.font_menus(bar, self.font, self.size, self.styles, self.restyle, alignment)

        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))

    def short_cuts(self):
        win = ru.RWindow(self.app, "Short Cuts", size=(10, 10), resizable=False, owner=self.win)
        body = ru.RFrame(win.body)
        body.pack(padx=14, pady=12)
        for i, line in enumerate(SHORT_CUTS.split("\n")):
            a, tab, b = line.partition("\t")
            if tab:
                ru.RLabel(body, text=a).grid(row=i, column=0, sticky="w", padx=(0, 14))
                ru.RLabel(body, text=b).grid(row=i, column=1, sticky="w")
            else:
                ru.RLabel(body, text=a or " ").grid(row=i, column=0, columnspan=2, sticky="w")
        win.bind("<Escape>", lambda e: win.destroy())
        win.fit()
        win.center(self.win)

    # ---- looking at the page ----------------------------------------------------------
    @property
    def pattern(self):
        return self.patterns[self.pattern_index]

    @property
    def zoom(self):
        return FAT if self.fat else 2 if self.double.get() else 1

    def view_size(self):
        """How much of the page the window shows, in dots."""
        z = self.zoom
        w, h = self.canvas.winfo_width() - 2, self.canvas.winfo_height() - 2
        return max(8, min(W, w // z)), max(8, min(H, h // z))

    def scroll_to(self, x, y):
        w, h = self.view_size()
        self.ox, self.oy = max(0, min(W - w, int(x))), max(0, min(H - h, int(y)))
        self.render()
        self.show_status()

    def wheel(self, e, sideways=False):
        n = -(e.delta if _MAC else e.delta // 30)
        n = n * 4 // self.zoom or (1 if n > 0 else -1)
        self.scroll_to(self.ox + (n if sideways else 0), self.oy + (0 if sideways else n))

    def set_fat(self, on, x=None, y=None):
        """In or out of FatBits, keeping (x, y) (or the selection) in sight."""
        w, h = self.view_size()
        s = self.page.sel
        if x is None:
            x, y = (s.x + s.bits.w // 2, s.y + s.bits.h // 2) if s else (
                self.ox + w // 2, self.oy + h // 2)
        self.fat = bool(on)
        self.fat_var.set(int(self.fat))
        w, h = self.view_size()
        self.scroll_to(x - w // 2, y - h // 2)

    def picture(self):
        """The page as it looks now, unfinished shape and text included."""
        b = self.page.composite()
        if self.preview:
            self.preview(b)
        if self.text:
            self.draw_text(b)
        return b

    def render(self):
        if self.closed:
            return
        b = self.picture()
        w, h = self.view_size()
        x0, y0 = self.ox, self.oy
        s = self.page.sel
        if s and not (self.drag and self.drag["kind"] == "trail"):
            edge = Bits(s.mask.w, s.mask.h, [a & ~e for a, e in zip(s.mask.rows, s.mask.eroded().rows)])
            ants = bytes(0xF0F0 >> (i + self.phase) % 8 & 255 for i in range(8))
            b.fill(edge.as_mask(s.x, s.y, W, H), ants)
        if self.text and self.phase & 4:
            x, y, n = self.caret()
            b.fill(b.mask(B.rect_spans(x, y, x + 1, y + n)), mode="xor")
        view = b.crop(x0, y0, x0 + w, y0 + h)
        under = None
        if self.under is not None and self.trace_var.get():
            under = self.under.crop(x0, y0, x0 + w, y0 + h)
        deskacc.show_bits(self.photo, view, self.zoom, grid=self.fat, under=under)
        if self.fat:
            c = Bits(w + 2, h + 2)
            c.fill(c.mask(B.rect_spans(0, 0, w + 2, h + 2)))
            c.blit(view, 1, 1)
            deskacc.show_bits(self.small, c)
        self.canvas.itemconfigure(self.small_item, state="normal" if self.fat else "hidden")

    def tick(self):
        if self.closed:
            return
        self.phase = (self.phase + 1) % 8
        try:
            if self.page.sel or self.text:
                self.render()
            if self.drag and self.drag["kind"] == "spray":
                self.spray(*self.drag["last"])
            self.win.after(110, self.tick)
        except tk.TclError:
            pass

    def show_status(self, xy=None, size=None):
        name = dict(TOOLS)[self.tool]
        bits = [name] + (["Grid"] if self.grid.get() else [])
        if xy:
            bits.append("%d, %d" % xy)
        if size:
            bits.append("%d × %d dots  (%.2f × %.2f in)" % (size + (size[0] / 72, size[1] / 72)))
        self.status.set("    ".join(bits))

    def to_page(self, e, snap=False):
        z = self.zoom
        x, y = self.ox + (e.x - 1) // z, self.oy + (e.y - 1) // z
        if snap and self.grid.get():
            x, y = (x + 4) // 8 * 8, (y + 4) // 8 * 8
        return x, y

    # ---- tools --------------------------------------------------------------------------
    def finish(self):
        """Put down whatever is in hand: text, half a polygon, the selection."""
        self.end_text()
        self.end_poly()
        self.page.drop()

    def set_tool(self, key):
        self.end_text()
        self.end_poly()
        if key not in ("lasso", "marquee", "hand"):
            self.page.drop()
        self.tool = key
        self.canvas.configure(cursor={"hand": "hand2", "text": "xterm", "pencil": "pencil"}.get(
            key, "crosshair"))
        self.tools.redraw()
        self.render()
        self.show_status()

    def tool_double(self, key):
        w, h = self.view_size()
        if key == "marquee":
            self.page.select_box(self.ox, self.oy, self.ox + w, self.oy + h)
        elif key == "eraser":
            self.page.checkpoint()
            self.page.bits.fill(self.page.bits.mask(
                B.rect_spans(self.ox, self.oy, self.ox + w, self.oy + h)), B.WHITE)
        elif key == "hand":
            return ShowPage(self)
        elif key == "pencil":
            self.set_fat(not self.fat)
        elif key == "brush":
            return choose_brush(self)
        self.render()

    def edit_pattern(self):
        if self.pattern_editor:
            self.pattern_editor.win.activate()
        else:
            self.pattern_editor = PatternEditor(self)

    def press(self, e):
        self.canvas.focus_set()
        shift, option, command = modifiers(e)
        x, y = self.to_page(e)
        page, tool = self.page, self.tool
        if self.pattern_editor:
            self.pattern_editor.set(pick_up_pattern(self.picture(), x, y))
            return
        if self.fat:
            w, h = self.view_size()
            if e.x <= w + 2 and e.y <= h + 2:
                self.set_fat(False)
                return
        if tool == "pencil" and command:
            self.set_fat(not self.fat, x, y)
            return
        if tool == "hand" or (self.fat and option and tool == "pencil"):
            self.drag = dict(kind="hand", start=(e.x, e.y), at=(self.ox, self.oy))
            return
        if tool in ("lasso", "marquee"):
            return self.press_select(e, x, y, shift, option, command)
        if tool == "text":
            self.end_text()
            x, y = self.to_page(e, True)
            f = B.face(self.font.get(), self.size.get())
            self.text = dict(x=x, y=y - f.ascent, s="")
            self.phase = 4
            self.render()
            return
        page.drop()
        if tool in ("poly", "fpoly"):
            return self.press_poly(e, x, y, shift, option, command)
        page.checkpoint()
        mode = "or" if command else "copy"
        if tool == "fill":
            page.bits.fill(page.bits.flood(x, y), self.pattern, mode)
            self.render()
            return
        dr = self.drag = dict(kind=tool, start=(x, y), last=(x, y), mode=mode, axis=None,
                              border=self.pattern if option else B.BLACK)
        if tool == "pencil":
            dr["ink"] = 0 if page.bits.get(x, y) else 1
        elif tool == "brush":
            w, h = self.view_size()
            dr["centre"] = self.ox + w // 2, self.oy + h // 2
        elif tool in ("line", "rect", "frect", "rrect", "frrect", "oval", "foval"):
            dr["start"] = self.to_page(e, True)
        elif tool in ("free", "ffree"):
            dr["points"] = [(x, y)]
        if tool in ("pencil", "brush", "eraser", "spray"):
            self.freehand(e, x, y)

    def freehand(self, e, x, y):
        """Pencil, brush, eraser and spray can, from the last point to here."""
        dr, b = self.drag, self.page.bits
        lx, ly = dr["last"]
        if modifiers(e)[0]:                      # Shift: stay on one line
            sx, sy = dr["start"]
            if dr["axis"] is None and max(abs(x - sx), abs(y - sy)) > 2:
                dr["axis"] = "x" if abs(x - sx) >= abs(y - sy) else "y"
            x, y = (x if dr["axis"] == "x" else sx), (y if dr["axis"] == "y" else sy)
        kind = dr["kind"]
        path = B.line_points(lx, ly, x, y)
        if kind == "pencil":
            b.fill(b.mask([(py, px, px + 1) for px, py in path]), B.BLACK if dr["ink"] else B.WHITE)
        elif kind == "eraser":
            spans = []
            for px, py in path:
                px, py = px - 8, py - 8
                if self.grid.get():
                    px, py = (px + 4) // 8 * 8, (py + 4) // 8 * 8
                spans += B.rect_spans(px, py, px + 16, py + 16)
            b.fill(b.mask(set(spans)), B.WHITE)
        elif kind == "spray":
            for px, py in path[::3]:
                self.spray(px, py)
        else:
            m, rows, full = {}, BRUSHES[self.brush].rows, b.full
            if self.grid.get():
                path = [((px + 4) // 8 * 8, (py + 4) // 8 * 8) for px, py in path]
            pts = set()
            for p in path:
                pts.update(mirror_points(*p, *dr["centre"], self.mirrors) if self.mirrors else (p,))
            for px, py in pts:
                sh = W - (px - 8) - 16
                for j, r in enumerate(rows):
                    k = py - 8 + j
                    if r and 0 <= k < H:
                        m[k] = m.get(k, 0) | (r << sh if sh >= 0 else r >> -sh) & full
            b.fill(m, self.pattern, dr["mode"])
        dr["last"] = (x, y)
        self.render()

    def spray(self, x, y):
        b, spans = self.page.bits, []
        for _ in range(14):
            a, r = random.random() * 2 * math.pi, 8 * math.sqrt(random.random())
            px = int(x + r * math.cos(a))
            spans.append((int(y + r * math.sin(a)), px, px + 1))
        b.fill(b.mask(spans), self.pattern, self.drag["mode"])
        self.render()

    def motion(self, e):
        dr = self.drag
        if not dr:
            return
        kind = dr["kind"]
        x, y = self.to_page(e)
        if kind == "hand":
            z = self.zoom
            self.scroll_to(dr["at"][0] - (e.x - dr["start"][0]) // z,
                           dr["at"][1] - (e.y - dr["start"][1]) // z)
        elif kind in ("pencil", "brush", "eraser", "spray"):
            self.freehand(e, x, y)
            self.show_status((x, y))
        elif kind in ("free", "ffree", "lasso"):
            if (x, y) != dr["points"][-1]:
                dr["points"].append((x, y))
            pts = dr["points"]
            if kind == "lasso":
                self.preview = lambda b: b.fill(b.mask(B.stroke_spans(pts)), mode="xor")
            else:
                self.preview = lambda b: b.fill(b.mask(B.stroke_spans(
                    pts, max(1, self.width))), dr["border"])
            self.render()
        elif kind == "marquee":
            sx, sy = dr["start"]
            if modifiers(e)[0]:
                x, y = constrain("rect", sx, sy, x, y)
            dr["end"] = (x, y)
            box = [(sx, sy), (x, y)]
            self.preview = lambda b: draw_shape(b, "rect", box, 1, None, B.GRAY)
            self.show_status((x, y), (abs(x - sx), abs(y - sy)))
            self.render()
        elif kind in ("move", "trail", "stretch"):
            self.drag_selection(e, x, y)
        else:
            self.drag_shape(e)

    def drag_shape(self, e):
        dr = self.drag
        x, y = self.to_page(e, True)
        x0, y0 = dr["start"]
        kind = dr["kind"]
        if modifiers(e)[0]:
            x, y = constrain(kind, x0, y0, x, y)
        dr["last"] = (x, y)
        if kind == "line":
            self.preview = lambda b: b.fill(b.mask(B.stroke_spans(
                [(x0, y0), (x, y)], max(1, self.width))), dr["border"], dr["mode"])
        else:
            hollow = kind in SHAPES
            self.preview = lambda b: draw_shape(
                b, kind if hollow else kind[1:], [(x0, y0), (x, y)], self.width,
                None if hollow else self.pattern, dr["border"], dr["mode"])
        self.show_status((x, y), (abs(x - x0) + 1, abs(y - y0) + 1))
        self.render()

    def release(self, e):
        dr, self.drag = self.drag, None
        if not dr:
            return
        kind, page = dr["kind"], self.page
        preview, self.preview = self.preview, None
        if kind in ("line", "rect", "frect", "rrect", "frrect", "oval", "foval"):
            if preview:
                preview(page.bits)
            else:                                # a click leaves a dot
                x, y = dr["start"]
                page.bits.fill(page.bits.mask([(y, x, x + 1)]), dr["border"], dr["mode"])
        elif kind in ("free", "ffree"):
            draw_shape(page.bits, "free", dr["points"], self.width,
                       self.pattern if kind == "ffree" else None, dr["border"], dr["mode"],
                       closed=False)
        elif kind == "lasso":
            page.select_lasso(dr["points"])
        elif kind == "marquee" and "end" in dr:
            (x0, y0), (x1, y1) = dr["start"], dr["end"]
            page.select_box(x0, y0, x1, y1, shrink=dr["shrink"])
        self.render()

    # ---- polygons: a click for each corner --------------------------------------------------
    def press_poly(self, e, x, y, shift, option, command):
        x, y = self.to_page(e, True)
        p = self.poly
        if p is None:
            self.poly = dict(points=[(x, y)], filled=self.tool == "fpoly",
                             border=self.pattern if option else B.BLACK,
                             mode="or" if command else "copy")
            return
        if shift:
            x, y = constrain("poly", *p["points"][-1], x, y)
        x0, y0 = p["points"][0]
        if len(p["points"]) > 2 and max(abs(x - x0), abs(y - y0)) <= 3:
            p["points"].append((x0, y0))
            self.end_poly()
        elif (x, y) == p["points"][-1]:
            self.end_poly()
        else:
            p["points"].append((x, y))
            self.poly_preview((x, y))

    def poly_preview(self, tip):
        p = self.poly
        pts = p["points"] + [tip]
        self.preview = lambda b: b.fill(b.mask(B.stroke_spans(pts, max(1, self.width))), p["border"])
        self.render()

    def end_poly(self):
        p, self.poly = self.poly, None
        if p is None:
            return
        self.preview = None
        if len(p["points"]) > 1:
            self.page.checkpoint()
            draw_shape(self.page.bits, "poly", p["points"], self.width,
                       self.pattern if p["filled"] else None, p["border"], p["mode"],
                       closed=p["filled"])
        self.render()

    def double_click(self, e):
        if self.poly:
            self.end_poly()
        else:
            self.press(e)

    def hover(self, e):
        x, y = self.to_page(e)
        if self.poly:
            x, y = self.to_page(e, True)
            if modifiers(e)[0]:
                x, y = constrain("poly", *self.poly["points"][-1], x, y)
            self.poly_preview((x, y))
        s = self.page.sel
        if self.tool in ("lasso", "marquee"):
            self.canvas.configure(cursor="arrow" if s and s.near(x, y, 3) else "crosshair")
        self.show_status((x, y), (s.bits.w, s.bits.h) if s else None)

    # ---- the selection ---------------------------------------------------------------------------
    def press_select(self, e, x, y, shift, option, command):
        page, s = self.page, self.page.sel
        if s and s.near(x, y, 3):
            page.checkpoint()
            kind = "trail" if option and command else "stretch" if command else "move"
            self.drag = dict(kind=kind, start=(x, y), at=(s.x, s.y), axis=None)
            if kind == "stretch":
                self.drag.update(bits=s.bits, mask=s.mask, box=(s.x, s.y, s.bits.w, s.bits.h),
                                 # which edges move: those of the third grabbed
                                 left=(x - s.x) * 3 < s.bits.w, top=(y - s.y) * 3 < s.bits.h,
                                 midx=s.bits.w <= (x - s.x) * 3 <= 2 * s.bits.w,
                                 midy=s.bits.h <= (y - s.y) * 3 <= 2 * s.bits.h)
            elif option:
                s.stamp(page.bits)               # the copy left behind
            return
        page.drop()
        if self.tool == "marquee":
            self.drag = dict(kind="marquee", start=(x, y), shrink=command)
        else:
            self.drag = dict(kind="lasso", points=[(x, y)])
        self.render()

    def drag_selection(self, e, x, y):
        dr, s = self.drag, self.page.sel
        shift = modifiers(e)[0]
        dx, dy = x - dr["start"][0], y - dr["start"][1]
        if dr["kind"] == "stretch":
            return self.stretch(dx, dy, shift)
        if shift:
            if dr["axis"] is None and max(abs(dx), abs(dy)) > 2:
                dr["axis"] = "x" if abs(dx) >= abs(dy) else "y"
            dx, dy = (dx if dr["axis"] == "x" else 0), (dy if dr["axis"] == "y" else 0)
        if self.grid.get():
            dx, dy = round(dx / 8) * 8, round(dy / 8) * 8
        nx, ny = dr["at"][0] + dx, dr["at"][1] + dy
        if dr["kind"] == "trail":
            gap = GAPS[self.width]
            if self.grid.get():
                gap = max(8, gap)
            self.page.trail(nx, ny, gap)
        else:
            s.x, s.y = nx, ny
        self.show_status((s.x, s.y), (s.bits.w, s.bits.h))
        self.render()

    def stretch(self, dx, dy, proportional):
        dr, s = self.drag, self.page.sel
        x, y, w, h = dr["box"]
        both = dr["midx"] and dr["midy"]         # from the middle: as the lower right corner
        dw = 0 if dr["midx"] and not both else -dx if dr["left"] else dx
        dh = 0 if dr["midy"] and not both else -dy if dr["top"] else dy
        if self.grid.get():
            dw, dh = round(dw / 8) * 8, round(dh / 8) * 8
        if proportional:
            k = max(1 / max(w, h), (1 + dw / w) if abs(dw / w) >= abs(dh / h) else (1 + dh / h))
            nw, nh = round(w * k), round(h * k)
        else:
            nw, nh = w + dw, h + dh
        nw, nh = max(1, min(2 * W, nw)), max(1, min(2 * H, nh))
        s.bits, s.mask = dr["bits"].scaled(nw, nh), dr["mask"].scaled(nw, nh)
        s.x = x + w - nw if dr["left"] else x
        s.y = y + h - nh if dr["top"] else y
        self.show_status((s.x, s.y), (nw, nh))
        self.render()

    def edit(self, what):
        self.end_text()
        if not self.page.edit(what, self.pattern):
            self.status.set("Select something with the lasso or marquee first.")
            self.win.bell()
        self.render()

    def item(self):
        s = self.page.sel
        return deskacc.picture_item(s.bits, s.mask if s.mode == "lasso" else None, s.mode)

    def copy(self):
        if self.page.sel:
            return deskacc.copy_item(self.canvas, self.item())
        return False

    def cut(self):
        if self.copy():
            self.clear()

    def clear(self):
        self.page.clear()
        self.render()

    def paste(self):
        item = deskacc.paste_item(self.canvas)
        if not item:
            return
        w, h = self.view_size()
        cx, cy = self.ox + w // 2, self.oy + h // 2
        if item["kind"] == "text":
            if not self.text:
                self.set_tool("text")
                t = B.TextLayout(item["text"], self.font.get(), self.size.get())
                self.text = dict(x=max(0, cx - t.width // 2), y=max(0, cy - t.height // 2), s="")
            self.text["s"] += item["text"].expandtabs(4)
            self.render()
            return
        try:
            bits, mask = deskacc.item_picture(item)
        except (KeyError, TypeError, ValueError):
            return
        self.finish()
        self.page.checkpoint()
        mode = "lasso" if item.get("mode") == "lasso" else "marquee"
        self.set_tool(mode)
        self.page.paste(bits, mask, cx - bits.w // 2, cy - bits.h // 2, mode)
        self.render()

    def undo(self):
        if self.text or self.poly:
            self.text = self.poly = self.preview = None
        else:
            self.page.undo()
        self.render()

    def redo(self):
        self.page.redo()
        self.render()

    # ---- text ---------------------------------------------------------------------------------------
    def layout(self):
        return B.TextLayout(self.text["s"], self.font.get(), self.size.get(),
                            [k for k, v in self.styles.items() if v.get()], self.align.get())

    def text_origin(self, t):
        shift = {"left": 0, "center": t.width // 2, "right": t.width}[self.align.get()]
        return self.text["x"] - shift, self.text["y"]

    def draw_text(self, b):
        t = self.layout()
        t.draw(b, *self.text_origin(t), opaque=False)

    def caret(self):
        t = self.layout()
        x, y = self.text_origin(t)
        cx, cy, h = t.caret(len(self.text["s"]))
        return x + cx, y + cy, h

    def restyle(self):
        """A Font, FontSize or Style choice applies to the text being typed."""
        self.canvas.focus_set()
        self.render()

    def end_text(self):
        t = self.text
        if t and t["s"].strip():
            self.page.checkpoint()
            self.draw_text(self.page.bits)
        self.text = None

    def key(self, e):
        _, _, command = modifiers(e)
        if command:
            return None
        if self.text is not None:
            if e.keysym == "BackSpace":
                self.text["s"] = self.text["s"][:-1]
            elif e.keysym in ("Return", "KP_Enter"):
                self.text["s"] += "\n"
            elif e.keysym == "Escape":
                self.end_text()
            elif e.char and e.char.isprintable():
                self.text["s"] += e.char
            else:
                return None
            self.phase = 4
            self.render()
            return "break"
        s = self.page.sel
        if e.char in ("`", "~"):
            if self.poly:
                self.undo()
            self.page.flicker()
        elif e.keysym in ("BackSpace", "Delete"):
            self.page.clear()
        elif e.keysym == "Escape":
            self.end_poly()
            self.page.drop()
        elif s and e.keysym in ("Left", "Right", "Up", "Down"):
            self.page.checkpoint()
            n = 8 if self.grid.get() else 1
            s.x += {"Left": -n, "Right": n}.get(e.keysym, 0)
            s.y += {"Up": -n, "Down": n}.get(e.keysym, 0)
        else:
            return None
        self.render()
        return "break"

    # ---- originals --------------------------------------------------------------------------------------
    def ask_original(self, title):
        path = ru.ask_open_filename(self.win, title, filetypes=[
            ("Pictures", ".png .jpg .jpeg .gif .tif .tiff .heic .bmp .webp .ppm .pgm")])
        if not path:
            return None
        try:
            grey = load_grey(self.canvas, path)
        except (OSError, tk.TclError, ValueError) as e:
            ru.alert("Couldn't read “%s”.\n\n%s" % (os.path.basename(path), e), title=title,
                     icon="stop", parent=self.win)
            return None
        return Digitizer(self.win, grey, title).run()

    def place(self, bits):
        """Put a new picture on the page, selected, at the middle of the window."""
        self.finish()
        self.page.checkpoint()
        self.set_tool("marquee")
        w, h = self.view_size()
        x = max(0, min(W - bits.w, self.ox + (w - bits.w) // 2))
        y = max(0, min(H - bits.h, self.oy + (h - bits.h) // 2))
        self.page.paste(bits, Bits.solid(bits.w, bits.h), x, y, "marquee")
        self.render()

    def digitize(self):
        bits = self.ask_original("Digitize Picture")
        if bits:
            self.place(bits)

    def tracing_sheet(self):
        """Lay a picture under the page, in grey, to trace.  It never prints."""
        bits = self.ask_original("Tracing Sheet")
        if bits:
            self.under = Bits(W, H)
            self.under.blit(bits, max(0, min(W - bits.w, self.ox)), max(0, min(H - bits.h, self.oy)))
            self.trace_var.set(1)
            self.render()

    # ---- files -------------------------------------------------------------------------------------------------
    def name(self):
        return os.path.basename(self.path) if self.path else self.untitled

    def load(self, path):
        try:
            with open(path, "rb") as f:
                data = f.read()
            if path.lower().endswith(".png") or data[:4] == b"\x89PNG":
                grey = load_grey(self.canvas, path)
                if grey.is_two_tone() and grey.w <= W and grey.h <= H:
                    page, pats = Bits(W, H), None
                    page.blit(grey.to_bits("line"), 0, 0)
                else:
                    bits = Digitizer(self.win, grey, "Open Picture").run()
                    if bits:
                        self.place(bits)
                    return bits is not None
            elif B.is_macpaint(data):
                page, pats = B.read_macpaint(data)
            else:
                raise ValueError("It isn't a MacPaint or PNG picture.")
        except (OSError, tk.TclError, ValueError) as e:
            ru.alert("Couldn't open “%s”.\n\n%s" % (os.path.basename(path), e), title="Open",
                     icon="stop", parent=self.win)
            return False
        self.text = self.poly = self.preview = None
        self.page = Page(page)
        self.patterns = list(pats or B.PATTERNS)
        self.path = path
        self.win.title(self.name())
        self.bar.redraw()
        self.scroll_to(0, 0)
        return True

    def open(self, path=None):
        path = path or ru.ask_open_filename(self.win, "Open Picture", filetypes=[
            ("Pictures", ".pntg .mac .macp .png"), ("MacPaint pictures", ".pntg .mac .macp"),
            ("All files", "*")])
        if not path:
            return
        if self.path or self.page.dirty or self.page.done:
            EaselWindow(self.app, path)
        else:
            self.load(path)

    def write(self, path):
        self.end_text()
        self.end_poly()
        bits = self.page.composite()
        data = bits.to_png() if path.lower().endswith(".png") else B.write_macpaint(bits, self.patterns)
        try:
            with open(path, "wb") as f:
                f.write(data)
        except OSError as e:
            ru.alert("Couldn't save “%s”.\n\n%s" % (os.path.basename(path), e), title="Save",
                     icon="stop", parent=self.win)
            return False
        self.path = path
        self.page.dirty = False
        self.win.title(self.name())
        return True

    def save(self):
        return self.write(self.path) if self.path else self.save_as()

    def save_as(self):
        initial = self.path or os.path.join(os.path.expanduser("~"), self.untitled + ".pntg")
        path = ru.ask_save_filename(self.win, "Save Picture", initial=initial, filetypes=[
            ("MacPaint picture", ".pntg"), ("PNG picture", ".png")])
        return self.write(path) if path else False

    def revert(self):
        if self.path and ru.confirm("Go back to the saved version of “%s”?" % self.name(),
                                    title="Revert", yes="Revert", parent=self.win):
            self.load(self.path)

    # ---- printing ------------------------------------------------------------------------------------------------
    def print_page(self, final):
        b = self.picture()
        if final:
            b = B.smoothed(b)
        deskacc.print_pages([[(b, 18, 36, W, H)]], os.path.splitext(self.name())[0], parent=self.win)

    def print_catalog(self):
        """Small versions of every picture in a folder, with their names."""
        folder = ru.ask_directory(self.win, "Print Catalog of",
                                  os.path.dirname(self.path) if self.path else None)
        if not folder:
            return
        found = []
        for name in sorted(os.listdir(folder), key=str.lower):
            if not name.lower().endswith((".pntg", ".mac", ".macp")):
                continue
            try:
                with open(os.path.join(folder, name), "rb") as f:
                    found.append((name, B.read_macpaint(f.read())[0]))
            except (OSError, ValueError):
                continue
        if not found:
            ru.alert("There are no MacPaint pictures in that folder.", title="Print Catalog",
                     parent=self.win)
            return
        deskacc.print_pages(catalog_pages(found), "Catalog of " + os.path.basename(folder),
                            parent=self.win)

    def close(self):
        """Close the window, offering to save first.  Returns False if cancelled."""
        self.end_text()
        if self.page.dirty:
            ans = ru.alert("Save changes to “%s” before closing?" % self.name(),
                           ("Don't Save", "Cancel", "Save"), title="Close",
                           icon="caution", default=2, cancel=1, parent=self.win)
            if ans == "Cancel" or (ans == "Save" and not self.save()):
                return False
        self.closed = True
        if self.pattern_editor:
            self.pattern_editor.close()
        if self in EaselWindow.docs:
            EaselWindow.docs.remove(self)
        self.win.destroy()
        return True


def catalog_pages(pictures):
    """PDF pages of (name, Bits) pictures, twelve to a page."""
    pages = []
    for i, (name, b) in enumerate(pictures):
        if i % 12 == 0:
            pages.append([])
        x, y = 48 + i % 3 * 180, 40 + i % 12 // 3 * 184
        t = B.TextLayout(name, "Geneva", 18)
        label = Bits(min(320, t.width + 8), t.height)
        t.draw(label, 2, 0)
        frame = Bits(W + 8, H + 8)
        frame.fill(frame.mask(B.rect_spans(0, 0, W + 8, H + 8)))
        frame.blit(b, 4, 4)
        pages[-1] += [(frame, x, y, 126, 157), (label, x, y + 160, label.w / 2, label.h / 2)]
    return pages


def quit_all():
    for doc in list(reversed(EaselWindow.docs)):
        if not doc.close():
            return
    ru.get_app().quit()


def main(theme=None, path=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("system6"), icon=ICON)
    EaselWindow(app, os.path.abspath(path) if path else None)

    def open_files(paths):
        for p in paths:
            if EaselWindow.docs:
                EaselWindow.docs[-1].open(p)
            else:
                EaselWindow(app, p)
    app.on_open_files(open_files)
    app.mainloop()


if __name__ == "__main__":
    args = sys.argv[1:]
    if ru.handle_app_args(args, __file__, **APP_OPTIONS):
        sys.exit()
    themes = {n for n, _ in ru.available_themes()}
    th = args.pop(0) if args and args[0] in themes else None
    main(th, args[0] if args else None)
