#!/usr/bin/env python3
"""RetroUI demo: a simple paint program.

A tool palette in the classic style (pencil, brush, eraser, line, rectangle,
filled rectangle, oval, filled oval, paint bucket and colour picker), five
line sizes and a 28-colour palette: click a colour for the foreground, right-
click (or Control-click) it for the background, which is what the eraser
paints.  Hold Shift to draw squares and circles.  Undo, flip and invert, and
Open / Save PNG (GIF and PPM open too).  The palettes and the window follow
the current theme; the picture keeps its own colours.

    python3 demo_paint.py [theme] [picture.png]
    python3 demo_paint.py --build-app [DIR]      # macOS "RetroUI Paint.app"

Needs nothing beyond Tk 8.6 or later, which reads and writes PNG itself.
"""

import math
import os
import tkinter as tk

import retroui as ru
from retroui import draw as d

WHITE, BLACK = (255, 255, 255), (0, 0, 0)
NEW_SIZE = (480, 320)
SIZES = (1, 2, 4, 7, 11)
UNDO_LEVELS = 24
PALETTE = [
    "000000", "808080", "800000", "808000", "008000", "008080", "000080",
    "800080", "808040", "004040", "0080ff", "004080", "8000ff", "804000",
    "ffffff", "c0c0c0", "ff0000", "ffff00", "00ff00", "00ffff", "0000ff",
    "ff00ff", "ffff80", "00ff80", "80ffff", "8080ff", "ff0080", "ff8040",
]

# app icon: a brush over a palette of paint
ICON = ru.Icon.pixel_art([
    "...............KK",
    "..............KYK",
    ".............KYK.",
    "....KKKKKK..KYK..",
    "..KKWWWWWWKKYK...",
    ".KWWRRWWWWKYKK...",
    ".KWRRRWWBBKKKWK..",
    "KWWWRWWBBBKKKWWK.",
    "KWWWWWWWBWKKWWWK.",
    "KWGGWWWWWWWWWWWK.",
    "KWGGGWWWWWWWWYWK.",
    ".KWGWWWWWKKWYYYK.",
    ".KWWWWWWKKKWWYWK.",
    "..KKWWWWWKKWWWK..",
    "....KKKWWWWWKK...",
    ".......KKKKK.....",
], {"K": (0, 0, 0), "W": (255, 255, 255), "R": (220, 40, 40), "B": (40, 80, 220),
    "G": (40, 170, 70), "Y": (240, 200, 60)},
    plate=((235, 220, 235), (190, 160, 190)))
APP_OPTIONS = dict(name="RetroUI Paint", icon=ICON,
                   documents=[("PNG image", ["png"])])


def hex_rgb(s):
    s = s.lstrip("#")
    return int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16)


def rgb_hex(c):
    return "#%02x%02x%02x" % tuple(c)


# --------------------------------------------------------------------------
# The picture: a plain RGB pixel buffer, with drawing operations.
# Each operation returns the rectangle it changed, (x0, y0, x1, y1) with
# x1/y1 exclusive, or None.  No Tk in here, so it's easy to test.
# --------------------------------------------------------------------------
def _union(a, b):
    if a is None:
        return b
    if b is None:
        return a
    return min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3])


def _disc_spans(size):
    """Row spans (dy, x_from, x_to) of a round brush ``size`` pixels across."""
    r = size / 2.0
    out = []
    for j in range(size):
        dy = j + 0.5 - r
        half = math.sqrt(max(0.0, r * r - dy * dy))
        x0 = int(round(r - half))
        x1 = int(round(r + half))
        if x1 > x0:
            out.append((j, x0, x1))
    return out


class Bitmap:
    def __init__(self, w, h, color=WHITE):
        self.w, self.h = w, h
        self.px = bytearray(bytes(color) * (w * h))

    def copy(self):
        b = Bitmap.__new__(Bitmap)
        b.w, b.h, b.px = self.w, self.h, bytearray(self.px)
        return b

    # ---- pixels ----------------------------------------------------------
    def get(self, x, y):
        i = (y * self.w + x) * 3
        return tuple(self.px[i:i + 3])

    def set(self, x, y, c):
        if 0 <= x < self.w and 0 <= y < self.h:
            i = (y * self.w + x) * 3
            self.px[i:i + 3] = bytes(c)
            return x, y, x + 1, y + 1
        return None

    def fill_rect(self, x0, y0, x1, y1, c):
        x0, x1 = max(0, min(x0, x1)), min(self.w, max(x0, x1))
        y0, y1 = max(0, min(y0, y1)), min(self.h, max(y0, y1))
        if x0 >= x1 or y0 >= y1:
            return None
        run = bytes(c) * (x1 - x0)
        for y in range(y0, y1):
            i = (y * self.w + x0) * 3
            self.px[i:i + len(run)] = run
        return x0, y0, x1, y1

    def clear(self, c):
        self.px[:] = bytes(c) * (self.w * self.h)
        return 0, 0, self.w, self.h

    # ---- brushes and shapes ------------------------------------------------
    def stamp(self, x, y, size, c, round_=True):
        """A brush mark centred on (x, y)."""
        if size <= 1:
            return self.set(x, y, c)
        x0, y0 = x - size // 2, y - size // 2
        if not round_ or size <= 2:
            return self.fill_rect(x0, y0, x0 + size, y0 + size, c)
        box = None
        for j, a, b in _disc_spans(size):
            box = _union(box, self.fill_rect(x0 + a, y0 + j, x0 + b, y0 + j + 1, c))
        return box

    def line(self, x0, y0, x1, y1, size, c, round_=True):
        """Bresenham, stamping the brush at every step."""
        box = None
        dx, dy = abs(x1 - x0), -abs(y1 - y0)
        sx, sy = (1 if x0 < x1 else -1), (1 if y0 < y1 else -1)
        err = dx + dy
        while True:
            box = _union(box, self.stamp(x0, y0, size, c, round_))
            if x0 == x1 and y0 == y1:
                return box
            e2 = 2 * err
            if e2 >= dy:
                err += dy
                x0 += sx
            if e2 <= dx:
                err += dx
                y0 += sy

    def rect(self, x0, y0, x1, y1, size, c, filled=False):
        """Rectangle with corners (x0, y0) and (x1, y1), both inclusive."""
        x0, x1 = sorted((x0, x1))
        y0, y1 = sorted((y0, y1))
        x1 += 1
        y1 += 1
        if filled:
            return self.fill_rect(x0, y0, x1, y1, c)
        s = max(1, min(size, (x1 - x0 + 1) // 2, (y1 - y0 + 1) // 2))
        box = self.fill_rect(x0, y0, x1, y0 + s, c)
        box = _union(box, self.fill_rect(x0, y1 - s, x1, y1, c))
        box = _union(box, self.fill_rect(x0, y0, x0 + s, y1, c))
        return _union(box, self.fill_rect(x1 - s, y0, x1, y1, c))

    def oval(self, x0, y0, x1, y1, size, c, filled=False):
        """Ellipse inside the box (x0, y0)-(x1, y1), corners inclusive."""
        x0, x1 = sorted((x0, x1))
        y0, y1 = sorted((y0, y1))
        x1 += 1
        y1 += 1
        cx, cy = (x0 + x1) / 2.0, (y0 + y1) / 2.0
        rx, ry = (x1 - x0) / 2.0, (y1 - y0) / 2.0
        irx, iry = rx - size, ry - size
        box = None

        def span(r_x, r_y, yc):
            t = (yc - cy) / r_y
            if abs(t) > 1:
                return None
            half = r_x * math.sqrt(1 - t * t)
            return int(round(cx - half)), int(round(cx + half))

        rows = {}
        for y in range(y0, y1):
            o = span(rx, ry, y + 0.5)
            if o is not None and o[1] > o[0]:
                rows[y] = o
        for y, (ol, orr) in rows.items():
            inner = None if filled or irx <= 0 or iry <= 0 else span(irx, iry, y + 0.5)
            if inner is None or inner[1] <= inner[0]:
                box = _union(box, self.fill_rect(ol, y, orr, y + 1, c))
                continue
            # reach in far enough to meet the rows above and below, so steep
            # sides of thin outlines don't break up
            adj = [rows[k] for k in (y - 1, y + 1) if k in rows]
            left_end = max([inner[0]] + [a[0] for a in adj])
            right_start = min([inner[1]] + [a[1] for a in adj])
            if left_end >= right_start:
                box = _union(box, self.fill_rect(ol, y, orr, y + 1, c))
            else:
                box = _union(box, self.fill_rect(ol, y, left_end, y + 1, c))
                box = _union(box, self.fill_rect(right_start, y, orr, y + 1, c))
        return box

    def flood(self, x, y, c):
        """Fill the area of (x, y)'s colour that touches it with ``c``."""
        if not (0 <= x < self.w and 0 <= y < self.h):
            return None
        target = bytes(self.get(x, y))
        new = bytes(c)
        if target == new:
            return None
        px, w, h = self.px, self.w, self.h
        box = [x, y, x + 1, y + 1]
        stack = [(x, y)]
        while stack:
            x, y = stack.pop()
            row = y * w
            if px[(row + x) * 3:(row + x) * 3 + 3] != target:
                continue
            lo = x
            while lo > 0 and px[(row + lo - 1) * 3:(row + lo) * 3] == target:
                lo -= 1
            hi = x + 1
            while hi < w and px[(row + hi) * 3:(row + hi + 1) * 3] == target:
                hi += 1
            px[(row + lo) * 3:(row + hi) * 3] = new * (hi - lo)
            box = [min(box[0], lo), min(box[1], y), max(box[2], hi), max(box[3], y + 1)]
            for ny in (y - 1, y + 1):
                if 0 <= ny < h:
                    nrow = ny * w
                    inside = False
                    for nx in range(lo, hi):
                        i = (nrow + nx) * 3
                        if px[i:i + 3] == target:
                            if not inside:
                                stack.append((nx, ny))
                                inside = True
                        else:
                            inside = False
        return tuple(box)

    # ---- whole-picture changes ---------------------------------------------
    def flip_h(self):
        w = self.w
        for y in range(self.h):
            row = self.px[y * w * 3:(y + 1) * w * 3]
            pixels = [row[i:i + 3] for i in range(0, len(row), 3)]
            self.px[y * w * 3:(y + 1) * w * 3] = b"".join(reversed(pixels))
        return 0, 0, self.w, self.h

    def flip_v(self):
        n = self.w * 3
        rows = [self.px[y * n:(y + 1) * n] for y in range(self.h)]
        self.px[:] = b"".join(reversed(rows))
        return 0, 0, self.w, self.h

    def invert(self):
        self.px[:] = self.px.translate(bytes(range(255, -1, -1)))
        return 0, 0, self.w, self.h

    # ---- PPM, which Tk's photo images read and write directly ------------------
    def to_ppm(self, box=None):
        x0, y0, x1, y1 = box or (0, 0, self.w, self.h)
        head = b"P6\n%d %d\n255\n" % (x1 - x0, y1 - y0)
        if (x0, x1) == (0, self.w):
            return head + bytes(self.px[y0 * self.w * 3:y1 * self.w * 3])
        rows = [self.px[(y * self.w + x0) * 3:(y * self.w + x1) * 3] for y in range(y0, y1)]
        return head + b"".join(rows)

    @classmethod
    def from_ppm(cls, data):
        if isinstance(data, str):
            data = data.encode("latin-1")
        # header: magic, width, height, maxval, separated by whitespace / comments
        fields, i = [], 0
        while len(fields) < 4:
            while data[i:i + 1].isspace():
                i += 1
            if data[i:i + 1] == b"#":
                while data[i:i + 1] not in (b"\n", b""):
                    i += 1
                continue
            j = i
            while not data[j:j + 1].isspace():
                j += 1
            fields.append(data[i:j])
            i = j
        i += 1
        if fields[0] != b"P6" or int(fields[3]) != 255:
            raise ValueError("not an 8-bit binary PPM")
        w, h = int(fields[1]), int(fields[2])
        b = cls.__new__(cls)
        b.w, b.h = w, h
        b.px = bytearray(data[i:i + w * h * 3])
        if len(b.px) != w * h * 3:
            raise ValueError("truncated PPM")
        return b


def read_image(widget, path):
    """Any picture Tk can read (PNG, GIF, PPM) as a Bitmap on white."""
    img = tk.PhotoImage(master=widget, file=path)
    try:
        data = widget.tk.call(img, "data", "-format", "ppm", "-background", "white")
    finally:
        img.tk.call("image", "delete", img.name)
    return Bitmap.from_ppm(data)


def write_image(widget, bitmap, path):
    img = tk.PhotoImage(master=widget, width=bitmap.w, height=bitmap.h)
    try:
        img.tk.call(img, "put", bitmap.to_ppm(), "-format", "ppm")
        fmt = "ppm" if path.lower().endswith((".ppm", ".pnm")) else (
            "gif" if path.lower().endswith(".gif") else "png")
        img.write(path, format=fmt)
    finally:
        img.tk.call("image", "delete", img.name)


# --------------------------------------------------------------------------
# Tool palette
# --------------------------------------------------------------------------
TOOL_ICONS = {
    "pencil": [
        "..........KK.",
        ".........K.KK",
        "........K.K.K",
        ".......K.K.K.",
        "......K.K.K..",
        ".....K.K.K...",
        "....K.K.K....",
        "...K.K.K.....",
        "..KK.K.K.....",
        "..KKK.K......",
        "..KKKK.......",
        ".KK..........",
        "K............",
    ],
    "brush": [
        "...........KK",
        "..........K.K",
        ".........K.K.",
        "........K.K..",
        ".......K.K...",
        "......K.K....",
        ".....KKK.....",
        "...KKKKK.....",
        "..KKKKKK.....",
        "..KKKKK......",
        ".KKKK........",
        ".KK..........",
        "K............",
    ],
    "eraser": [
        ".............",
        ".............",
        "......KKKKKKK",
        ".....K.....KK",
        "....K.....K.K",
        "...K.....K..K",
        "..K.....K..K.",
        ".KKKKKKK..K..",
        ".K.....K.K...",
        ".K.....KK....",
        ".KKKKKKK.....",
        ".............",
        ".............",
    ],
    "line": [
        "K............",
        ".K...........",
        "..K..........",
        "...K.........",
        "....K........",
        ".....K.......",
        "......K......",
        ".......K.....",
        "........K....",
        ".........K...",
        "..........K..",
        "...........K.",
        "............K",
    ],
    "rect": [
        ".............",
        ".............",
        "KKKKKKKKKKKKK",
        "K...........K",
        "K...........K",
        "K...........K",
        "K...........K",
        "K...........K",
        "K...........K",
        "K...........K",
        "KKKKKKKKKKKKK",
        ".............",
        ".............",
    ],
    "frect": [
        ".............",
        ".............",
        "KKKKKKKKKKKKK",
        "KGGGGGGGGGGGK",
        "KGGGGGGGGGGGK",
        "KGGGGGGGGGGGK",
        "KGGGGGGGGGGGK",
        "KGGGGGGGGGGGK",
        "KGGGGGGGGGGGK",
        "KGGGGGGGGGGGK",
        "KKKKKKKKKKKKK",
        ".............",
        ".............",
    ],
    "oval": [
        ".............",
        ".............",
        "....KKKKK....",
        "..KK.....KK..",
        ".K.........K.",
        "K...........K",
        "K...........K",
        "K...........K",
        ".K.........K.",
        "..KK.....KK..",
        "....KKKKK....",
        ".............",
        ".............",
    ],
    "foval": [
        ".............",
        ".............",
        "....KKKKK....",
        "..KKGGGGGKK..",
        ".KGGGGGGGGGK.",
        "KGGGGGGGGGGGK",
        "KGGGGGGGGGGGK",
        "KGGGGGGGGGGGK",
        ".KGGGGGGGGGK.",
        "..KKGGGGGKK..",
        "....KKKKK....",
        ".............",
        ".............",
    ],
    "fill": [
        ".....K.......",
        "....K.K......",
        "...K...K.....",
        "..K.....K....",
        ".K.......K...",
        "K.........K..",
        ".K.......KKK.",
        "..K.....KKKKK",
        "...K...K.KKKK",
        "....K.K...KKK",
        ".....K.....KK",
        "...........K.",
        ".............",
    ],
    "picker": [
        "..........KK.",
        ".........KKKK",
        ".......KKKKKK",
        "........KKKK.",
        ".......K.KK..",
        "......K.K....",
        ".....K.K.....",
        "....K.K......",
        "...K.K.......",
        "..K.K........",
        ".K.K.........",
        ".KK..........",
        "K............",
    ],
}
TOOLS = [("pencil", "Pencil"), ("brush", "Brush"), ("eraser", "Eraser"),
         ("line", "Line"), ("rect", "Rectangle"), ("frect", "Filled rectangle"),
         ("oval", "Oval"), ("foval", "Filled oval"), ("fill", "Paint bucket"),
         ("picker", "Colour picker")]
SHAPES = {"line", "rect", "frect", "oval", "foval"}


class ToolBox(tk.Canvas):
    """Two columns of tool buttons, and the line sizes below them."""

    CELL = 26
    SIZE_H = 16

    def __init__(self, master, doc):
        super().__init__(master, highlightthickness=0, bd=0,
                         width=2 * self.CELL + 1,
                         height=(len(TOOLS) + 1) // 2 * self.CELL + 10
                         + len(SIZES) * self.SIZE_H + 6)
        self.doc = doc
        ru.attach(self)
        self.apply_theme(ru.get_theme())
        self.bind("<ButtonPress-1>", self._click)

    def destroy(self):
        ru.detach(self)
        super().destroy()

    def apply_theme(self, theme):
        self.c = theme.colors
        self.configure(bg=self.c["window"])
        self.redraw()

    def sizes_top(self):
        return (len(TOOLS) + 1) // 2 * self.CELL + 10

    def redraw(self):
        c, cell = self.c, self.CELL
        d.clear(self)
        for i, (key, _) in enumerate(TOOLS):
            x, y = (i % 2) * cell, (i // 2) * cell
            on = key == self.doc.tool
            bg, fg = (c["select"], c["select_fg"]) if on else (c["field"], c["field_fg"])
            d.fill(self, x, y, x + cell + 1, y + cell + 1, c["border"])
            d.fill(self, x + 1, y + 1, x + cell, y + cell, bg)
            grey = c["shade"] if not on else c["select_fg"]
            d.art(self, x + (cell - 13) // 2 + 1, y + (cell - 13) // 2 + 1,
                  TOOL_ICONS[key], {"K": fg, "G": grey})
        top = self.sizes_top()
        w = 2 * cell + 1
        d.fill(self, 0, top, w, top + len(SIZES) * self.SIZE_H + 2, c["border"])
        d.fill(self, 1, top + 1, w - 1, top + len(SIZES) * self.SIZE_H + 1, c["field"])
        for j, s in enumerate(SIZES):
            y = top + 1 + j * self.SIZE_H
            on = s == self.doc.size
            if on:
                d.fill(self, 1, y, w - 1, y + self.SIZE_H, c["select"])
            ink = c["select_fg"] if on else c["field_fg"]
            mid = y + self.SIZE_H // 2
            d.fill(self, 8, mid - s // 2, w - 8, mid - s // 2 + s, ink)

    def _click(self, e):
        cell = self.CELL
        if e.y < (len(TOOLS) + 1) // 2 * cell:
            i = (e.y // cell) * 2 + min(1, e.x // cell)
            if i < len(TOOLS):
                self.doc.set_tool(TOOLS[i][0])
            return
        j = (e.y - self.sizes_top() - 1) // self.SIZE_H
        if 0 <= j < len(SIZES):
            self.doc.size = SIZES[j]
            self.redraw()


class ColourBar(tk.Canvas):
    """The current colours and the palette."""

    SW = 16
    LEFT = 40

    def __init__(self, master, doc):
        super().__init__(master, highlightthickness=0, bd=0,
                         width=self.LEFT + 14 * self.SW + 1, height=2 * self.SW + 1)
        self.doc = doc
        ru.attach(self)
        self.apply_theme(ru.get_theme())
        self.bind("<ButtonPress-1>", lambda e: self._click(e, "fg"))
        for seq in ("<ButtonPress-2>", "<ButtonPress-3>", "<Control-ButtonPress-1>"):
            self.bind(seq, lambda e: self._click(e, "bg"))
        self.bind("<Double-Button-1>", self._double)

    def destroy(self):
        ru.detach(self)
        super().destroy()

    def apply_theme(self, theme):
        self.c = theme.colors
        self.configure(bg=self.c["window"])
        self.redraw()

    def redraw(self):
        c, sw = self.c, self.SW
        d.clear(self)
        # foreground over background, the classic way
        d.fill(self, 12, 10, 34, 32, c["border"])
        d.fill(self, 13, 11, 33, 31, rgb_hex(self.doc.bg))
        d.fill(self, 2, 1, 24, 23, c["border"])
        d.fill(self, 3, 2, 23, 22, rgb_hex(self.doc.fg))
        for i, col in enumerate(PALETTE):
            x, y = self.LEFT + (i % 14) * sw, (i // 14) * sw
            d.fill(self, x, y, x + sw + 1, y + sw + 1, c["border"])
            d.fill(self, x + 1, y + 1, x + sw, y + sw, "#" + col)

    def _click(self, e, which):
        i = (e.x - self.LEFT) // self.SW
        j = e.y // self.SW
        if e.x >= self.LEFT and 0 <= i < 14 and 0 <= j < 2:
            col = hex_rgb(PALETTE[j * 14 + i])
            if which == "fg":
                self.doc.fg = col
            else:
                self.doc.bg = col
            self.redraw()
        return "break"

    def _double(self, e):
        """Double-click a colour to mix a new one in the Colour dialog: the
        current foreground / background, or a palette swatch."""
        if e.x < self.LEFT:
            which = "fg" if e.x <= 24 and e.y <= 23 else "bg"
            self.doc.edit_colour(which)
            return "break"
        i, j = (e.x - self.LEFT) // self.SW, e.y // self.SW
        if 0 <= i < 14 and 0 <= j < 2:
            k = j * 14 + i
            col = ru.ask_color("#" + PALETTE[k], parent=self.doc.win, title="Edit Colour")
            if col:
                PALETTE[k] = col[1:]
                self.doc.fg = hex_rgb(PALETTE[k])
                for doc in PaintWindow.docs:
                    doc.colours.redraw()
        return "break"


# --------------------------------------------------------------------------
# Document window
# --------------------------------------------------------------------------
class PaintWindow:
    count = 0
    docs = []

    def __init__(self, app, path=None):
        self.app = app
        self.path = path
        self.bitmap = Bitmap(*NEW_SIZE)
        self.tool, self.size = "pencil", SIZES[1]
        self.fg, self.bg = BLACK, WHITE
        self.undo_stack, self.redo_stack = [], []
        self.dirty = False
        self.drag = None
        PaintWindow.count += 1
        self.untitled = "Untitled %d" % PaintWindow.count
        n = len(PaintWindow.docs)
        self.win = win = ru.RWindow(app, self.name(), size=(600, 460), menubar=True,
                                    pos=(50 + 26 * n, 40 + 26 * n), on_close=self.close)
        PaintWindow.docs.append(self)
        self.build_menus()

        main = ru.RFrame(win.body)
        main.pack(fill="both", expand=True)
        left = ru.RFrame(main)
        left.pack(side="left", fill="y", padx=6, pady=6)
        self.tools = ToolBox(left, self)
        self.tools.pack(side="top")

        area = ru.RFrame(main)
        area.pack(side="left", fill="both", expand=True)
        self.canvas = cv = tk.Canvas(area, highlightthickness=0, bd=0, cursor="crosshair",
                                     width=NEW_SIZE[0] + 16, height=NEW_SIZE[1] + 16)
        self.vbar = ru.RScrollbar(area, "vertical", command=cv.yview, borders="l")
        self.hbar = ru.RScrollbar(area, "horizontal", command=cv.xview, borders="t")
        cv.configure(yscrollcommand=self.vbar.set, xscrollcommand=self.hbar.set)
        cv.grid(row=0, column=0, sticky="nsew")
        self.vbar.grid(row=0, column=1, sticky="ns")
        self.hbar.grid(row=1, column=0, sticky="ew")
        ru.RFrame(area).grid(row=1, column=1, sticky="nsew")
        area.grid_rowconfigure(0, weight=1)
        area.grid_columnconfigure(0, weight=1)

        ru.RSeparator(win.body).pack(fill="x")
        bottom = ru.RFrame(win.body)
        bottom.pack(fill="x", padx=6, pady=5)
        self.colours = ColourBar(bottom, self)
        self.colours.pack(side="left")
        self.status = tk.StringVar()
        ru.RLabel(bottom, textvariable=self.status, font_key="small", anchor="e").pack(
            side="right", fill="x", expand=True)

        self.photo = tk.PhotoImage(master=cv, width=1, height=1)
        self.image_item = cv.create_image(8, 8, image=self.photo, anchor="nw")
        ru.attach(self)
        self.apply_theme(ru.get_theme())

        cv.bind("<ButtonPress-1>", self.press)
        cv.bind("<B1-Motion>", self.motion)
        cv.bind("<ButtonRelease-1>", self.release)
        cv.bind("<Motion>", self.hover)
        cv.bind("<Leave>", lambda e: self.show_status())
        cv.bind("<MouseWheel>", lambda e: cv.yview_scroll(-1 if e.delta > 0 else 1, "units"))
        self.menubar.bind_accelerators(win)
        self.menubar.bind_accelerators(cv)

        if not (path and self.load(path)):
            self.path = None
            self.show_bitmap()
        cv.focus_set()

    # ---- theme ---------------------------------------------------------------
    def apply_theme(self, theme):
        # the page sits on the theme's desktop colour, like a document on a pasteboard
        try:
            self.canvas.configure(bg=theme.colors["shade"])
        except tk.TclError:
            ru.detach(self)

    # ---- menus ----------------------------------------------------------------
    def build_menus(self):
        bar = self.menubar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Paint…", command=lambda: ru.about(
            "RetroUI Paint", version=ru.__version__,
            text="A simple paint program built with RetroUI.\n\n"
                 "Click a colour for the foreground; right-click (or Control-click) it "
                 "for the background, and double-click it to mix a new one.  Hold Shift "
                 "for squares and circles.", parent=self.win))

        f = bar.add_menu("File")
        f.add_command("New", accelerator="Cmd+N", command=lambda: PaintWindow(self.app))
        f.add_command("Open…", accelerator="Cmd+O", command=self.open)
        f.add_separator()
        f.add_command("Close", accelerator="Cmd+W", command=self.close)
        f.add_command("Save", accelerator="Cmd+S", command=self.save)
        f.add_command("Save As…", accelerator="Cmd+Shift+S", command=self.save_as)
        f.add_separator()
        f.add_command("Quit", accelerator="Cmd+Q", command=quit_all)

        e = bar.add_menu("Edit")
        e.add_command("Undo", accelerator="Cmd+Z", command=self.undo)
        e.add_command("Redo", accelerator="Cmd+Shift+Z", command=self.redo)
        e.add_separator()
        e.add_command("Clear Picture", command=lambda: self.change(
            lambda b: b.clear(self.bg)))

        co = bar.add_menu("Colours")
        co.add_command("Foreground Colour…", command=lambda: self.edit_colour("fg"))
        co.add_command("Background Colour…", command=lambda: self.edit_colour("bg"))
        co.add_separator()
        co.add_command("Swap Colours", accelerator="Cmd+K", command=self.swap_colours)

        im = bar.add_menu("Image")
        im.add_command("Flip Horizontal", command=lambda: self.change(Bitmap.flip_h))
        im.add_command("Flip Vertical", command=lambda: self.change(Bitmap.flip_v))
        im.add_command("Invert Colours", accelerator="Cmd+I",
                       command=lambda: self.change(Bitmap.invert))

        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))

    def name(self):
        return os.path.basename(self.path) if self.path else self.untitled

    # ---- colours ---------------------------------------------------------------
    def edit_colour(self, which):
        old = self.fg if which == "fg" else self.bg
        col = ru.ask_color(rgb_hex(old), parent=self.win, title="Foreground Colour"
                           if which == "fg" else "Background Colour")
        if col:
            setattr(self, which, hex_rgb(col[1:]))
            self.colours.redraw()

    def swap_colours(self):
        self.fg, self.bg = self.bg, self.fg
        self.colours.redraw()

    # ---- picture <-> screen -----------------------------------------------------
    def show_bitmap(self):
        """Show the whole picture (after a new size, open, undo...)."""
        b = self.bitmap
        self.photo.configure(width=b.w, height=b.h)
        self.push((0, 0, b.w, b.h))
        self.canvas.configure(scrollregion=(0, 0, b.w + 16, b.h + 16))
        self.show_status()

    def push(self, box):
        """Copy the changed rectangle of the bitmap to the photo image."""
        if box is None:
            return
        x0, y0, x1, y1 = box
        if x1 <= x0 or y1 <= y0:
            return
        self.photo.tk.call(self.photo, "put", self.bitmap.to_ppm(box), "-format", "ppm",
                           "-to", x0, y0)

    def to_image(self, e):
        x = int(self.canvas.canvasx(e.x)) - 8
        y = int(self.canvas.canvasy(e.y)) - 8
        return x, y

    def show_status(self, xy=None):
        b = self.bitmap
        tool = dict(TOOLS)[self.tool]
        if xy and 0 <= xy[0] < b.w and 0 <= xy[1] < b.h:
            self.status.set("%s    %d, %d" % (tool, xy[0], xy[1]))
        else:
            self.status.set("%s    %d × %d" % (tool, b.w, b.h))

    # ---- tools ------------------------------------------------------------------
    def set_tool(self, key):
        self.tool = key
        self.tools.redraw()
        self.show_status()

    def checkpoint(self):
        self.undo_stack.append(self.bitmap.copy())
        del self.undo_stack[:-UNDO_LEVELS]
        self.redo_stack.clear()
        self.dirty = True

    def change(self, op):
        """Run a whole-picture operation, with undo."""
        self.checkpoint()
        op(self.bitmap)
        self.show_bitmap()

    def press(self, e):
        self.canvas.focus_set()
        x, y = self.to_image(e)
        b, tool = self.bitmap, self.tool
        if tool == "picker":
            if 0 <= x < b.w and 0 <= y < b.h:
                self.fg = b.get(x, y)
                self.colours.redraw()
            return
        self.checkpoint()
        if tool == "fill":
            self.push(b.flood(x, y, self.fg))
            return
        ink = self.fg
        if tool == "pencil" and 0 <= x < b.w and 0 <= y < b.h and b.get(x, y) == tuple(self.fg):
            ink = self.bg                    # MacPaint's pencil: start on ink to erase
        self.drag = dict(start=(x, y), last=(x, y), ink=ink, preview=None)
        if tool in ("pencil", "brush", "eraser"):
            self.paint_to(x, y)

    def brush(self):
        if self.tool == "pencil":
            return 1, False
        if self.tool == "eraser":
            return self.size * 2 + 6, False
        return self.size, True

    def paint_to(self, x, y):
        dr = self.drag
        size, round_ = self.brush()
        ink = self.bg if self.tool == "eraser" else dr["ink"]
        lx, ly = dr["last"]
        self.push(self.bitmap.line(lx, ly, x, y, size, ink, round_))
        dr["last"] = (x, y)

    def shape_end(self, e, start, x, y):
        sx, sy = start
        if e.state & 0x1 and self.tool != "line":       # Shift: squares and circles
            side = max(abs(x - sx), abs(y - sy))
            x = sx + (side if x >= sx else -side)
            y = sy + (side if y >= sy else -side)
        return x, y

    def motion(self, e):
        if not self.drag:
            return
        x, y = self.to_image(e)
        self.show_status((x, y))
        if self.tool in ("pencil", "brush", "eraser"):
            self.paint_to(x, y)
        elif self.tool in SHAPES:
            x, y = self.shape_end(e, self.drag["start"], x, y)
            sx, sy = self.drag["start"]
            cv = self.canvas
            if self.drag["preview"]:
                cv.delete(self.drag["preview"])
            ink = rgb_hex(self.fg)
            w = self.size
            pts = (sx + 8, sy + 8, x + 8, y + 8)
            if self.tool == "line":
                item = cv.create_line(*pts, fill=ink, width=w, capstyle="round")
            elif self.tool in ("rect", "frect"):
                item = cv.create_rectangle(*pts, outline=ink, width=w,
                                           fill=ink if self.tool == "frect" else "")
            else:
                item = cv.create_oval(*pts, outline=ink, width=w,
                                      fill=ink if self.tool == "foval" else "")
            self.drag["preview"] = item

    def release(self, e):
        dr, self.drag = self.drag, None
        if not dr:
            return
        if dr["preview"]:
            self.canvas.delete(dr["preview"])
        if self.tool not in SHAPES:
            return
        dr_tool = self.tool
        x, y = self.shape_end(e, dr["start"], *self.to_image(e))
        sx, sy = dr["start"]
        b, ink = self.bitmap, self.fg
        if dr_tool == "line":
            box = b.line(sx, sy, x, y, self.size, ink)
        elif dr_tool in ("rect", "frect"):
            box = b.rect(sx, sy, x, y, self.size, ink, filled=dr_tool == "frect")
        else:
            box = b.oval(sx, sy, x, y, self.size, ink, filled=dr_tool == "foval")
        self.push(box)

    def hover(self, e):
        if not self.drag:
            self.show_status(self.to_image(e))

    # ---- undo -----------------------------------------------------------------
    def undo(self):
        if self.undo_stack:
            self.redo_stack.append(self.bitmap)
            self.bitmap = self.undo_stack.pop()
            self.dirty = True
            self.show_bitmap()

    def redo(self):
        if self.redo_stack:
            self.undo_stack.append(self.bitmap)
            self.bitmap = self.redo_stack.pop()
            self.dirty = True
            self.show_bitmap()

    # ---- files ----------------------------------------------------------------
    def load(self, path):
        try:
            bitmap = read_image(self.canvas, path)
        except (OSError, tk.TclError, ValueError) as e:
            ru.alert("Couldn't open “%s”.\n\n%s" % (os.path.basename(path), e),
                     title="Open", icon="stop", parent=self.win)
            return False
        self.bitmap = bitmap
        self.path = path
        self.dirty = False
        self.undo_stack.clear()
        self.redo_stack.clear()
        self.win.title(self.name())
        self.show_bitmap()
        return True

    def open(self, path=None):
        path = path or ru.ask_open_filename(self.win, "Open Picture", filetypes=[
            ("Pictures", ".png .gif .ppm"), ("PNG pictures", ".png")])
        if not path:
            return
        if not self.path and not self.dirty:
            self.load(path)
        else:
            PaintWindow(self.app, path)

    def write(self, path):
        if not os.path.splitext(path)[1]:
            path += ".png"
        try:
            write_image(self.canvas, self.bitmap, path)
        except (OSError, tk.TclError) as e:
            ru.alert("Couldn't save “%s”.\n\n%s" % (os.path.basename(path), e),
                     title="Save", icon="stop", parent=self.win)
            return False
        self.path = path
        self.dirty = False
        self.win.title(self.name())
        return True

    def save(self):
        return self.write(self.path) if self.path else self.save_as()

    def save_as(self):
        initial = self.path or os.path.join(os.path.expanduser("~"), self.untitled + ".png")
        path = ru.ask_save_filename(self.win, "Save Picture", initial=initial,
                                    filetypes=[("PNG picture", ".png")])
        return self.write(path) if path else False

    def close(self):
        """Close the window, offering to save first.  Returns False if cancelled."""
        if self.dirty:
            ans = ru.alert("Save changes to “%s” before closing?" % self.name(),
                           ("Don't Save", "Cancel", "Save"), title="Close",
                           icon="caution", default=2, cancel=1, parent=self.win)
            if ans == "Cancel" or (ans == "Save" and not self.save()):
                return False
        if self in PaintWindow.docs:
            PaintWindow.docs.remove(self)
        ru.detach(self)
        self.win.destroy()
        return True


def quit_all():
    for doc in list(reversed(PaintWindow.docs)):
        if not doc.close():
            return
    ru.get_app().quit()


def main(theme=None, path=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("system6"), icon=ICON)
    PaintWindow(app, os.path.abspath(path) if path else None)

    def open_files(paths):       # dropped on the Dock icon / opened in Finder
        for p in paths:
            if PaintWindow.docs:
                PaintWindow.docs[-1].open(p)
            else:
                PaintWindow(app, p)
    app.on_open_files(open_files)
    app.mainloop()


if __name__ == "__main__":
    import sys
    args = sys.argv[1:]
    if ru.handle_app_args(args, __file__, **APP_OPTIONS):
        sys.exit()
    themes = {n for n, _ in ru.available_themes()}
    th = args.pop(0) if args and args[0] in themes else None
    main(th, args[0] if args else None)
