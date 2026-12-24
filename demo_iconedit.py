#!/usr/bin/env python3
"""RetroUI demo: Icon Editor.

Draw a program icon pixel by pixel, the way every RetroUI program's own
``ICON`` is made: a 16, 24 or 32 pixel grid of colours, optionally on the
rounded "plate" the desktop puts behind it.  Pencil, eraser, line, rectangle,
ellipse, flood fill and colour picker; undo and redo; flip, rotate and
shift; a live preview at desktop and Dock sizes.

* Open or Save a picture as a PNG (PNG and GIF open; the picture is
  reduced to the nearest grid size).
* Open a Python file such as ``demo_mines.py`` to edit the ``ICON`` made
  with ``ru.Icon.pixel_art`` in it, and "Update ICON in File" to write your
  changes back into that definition (nothing else in the file is touched).
* "Copy Code" / "Show Code" give the ``pixel_art`` definition to paste into
  a program of your own.
* Export Icon writes a big PNG (what Builder and the desktop use) or a macOS
  ``.icns``, with the plate.

Left button draws with the current colour, the right button (or Shift-click,
or Control-click) erases.  The tools, grid and colours are drawn by the
current theme, so the editor re-skins live from the Theme menu.

    python3 demo_iconedit.py [theme] [file.png | file.py]
    python3 demo_iconedit.py --build-app [DIR]     # macOS "Icon Editor.app"
"""

import ast
import math
import os
import sys
import tkinter as tk

import retroui as ru
from retroui import draw as d

# app icon: a pencil over pixels
ICON = ru.Icon.pixel_art([
    "................",
    "..K.K.K.K.K.....",
    "..................",
    "................",
    "....KKKKKK.....K",
    "...KWWWWWWK...KY",
    "...KWWWWWWK..KYK",
    "...KKKKKKKK.KYK.",
    "............KYK.",
    ".KKK.KKK.KKKYK..",
    ".KRK.KBK.KGKK...",
    ".KKK.KKK.KKK....",
    "................",
    "................",
    "................",
    "................",
], {"K": (0, 0, 0), "W": (240, 240, 240), "R": (220, 60, 50), "B": (60, 100, 200),
    "G": (60, 170, 80), "Y": (240, 200, 60)},
    plate=((160, 120, 200), (90, 60, 140)))
APP_OPTIONS = dict(name="Icon Editor", icon=ICON)

SIZES = (16, 24, 32)
DEFAULT_PLATE = ((120, 150, 190), (60, 85, 130))
PREFERRED_CHARS = "KWGRBYCMOPSDTLNAEFHIJQUVXZ"
SPARE_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789"
MAX_HISTORY = 100

# the classic sixteen colours
BASIC_COLORS = [
    (0, 0, 0), (128, 128, 128), (192, 192, 192), (255, 255, 255),
    (128, 0, 0), (255, 0, 0), (128, 128, 0), (255, 255, 0),
    (0, 128, 0), (0, 255, 0), (0, 128, 128), (0, 255, 255),
    (0, 0, 128), (0, 0, 255), (128, 0, 128), (255, 0, 255),
]


def hexcolor(c):
    return "#%02x%02x%02x" % tuple(c)


def parse_hex(text):
    """'#rrggbb' -> (r, g, b), or None."""
    if isinstance(text, str) and len(text) == 7 and text[0] == "#":
        try:
            return tuple(int(text[i:i + 2], 16) for i in (1, 3, 5))
        except ValueError:
            return None
    return None


# --------------------------------------------------------------------------
# Drawing algorithms: each returns the (x, y) points to paint (no Tk, no document)
# --------------------------------------------------------------------------
def line_points(x0, y0, x1, y1):
    """Bresenham's line from (x0, y0) to (x1, y1), both ends included."""
    pts = []
    dx, dy = abs(x1 - x0), -abs(y1 - y0)
    sx = 1 if x0 < x1 else -1
    sy = 1 if y0 < y1 else -1
    err = dx + dy
    while True:
        pts.append((x0, y0))
        if x0 == x1 and y0 == y1:
            return pts
        e2 = 2 * err
        if e2 >= dy:
            err += dy
            x0 += sx
        if e2 <= dx:
            err += dx
            y0 += sy


def rect_points(x0, y0, x1, y1, filled=False):
    """A rectangle between two corners, outline or filled."""
    xa, xb = sorted((x0, x1))
    ya, yb = sorted((y0, y1))
    if filled:
        return [(x, y) for y in range(ya, yb + 1) for x in range(xa, xb + 1)]
    pts = []
    for x in range(xa, xb + 1):
        pts += [(x, ya), (x, yb)]
    for y in range(ya + 1, yb):
        pts += [(xa, y), (xb, y)]
    return list(dict.fromkeys(pts))


def ellipse_points(x0, y0, x1, y1, filled=False):
    """An ellipse fitting the box between two corners, outline or filled."""
    xa, xb = sorted((x0, x1))
    ya, yb = sorted((y0, y1))
    cx, cy = (xa + xb) / 2.0, (ya + yb) / 2.0
    rx, ry = (xb - xa) / 2.0 + 0.5, (yb - ya) / 2.0 + 0.5
    inside = set()
    for y in range(ya, yb + 1):
        for x in range(xa, xb + 1):
            if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1.0:
                inside.add((x, y))
    if filled:
        return sorted(inside, key=lambda p: (p[1], p[0]))
    edge = [(x, y) for (x, y) in sorted(inside, key=lambda p: (p[1], p[0]))
            if any((x + dx, y + dy) not in inside for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))]
    return edge


# --------------------------------------------------------------------------
# The document
# --------------------------------------------------------------------------
class IconDoc:
    """An icon: a square grid of colours ((r, g, b) or None for transparent)
    and an optional plate behind it (None, one colour, or a (top, bottom)
    pair).  Keeps an undo history."""

    def __init__(self, size=16, plate=DEFAULT_PLATE):
        if size not in SIZES:
            raise ValueError("size must be one of %s" % (SIZES,))
        self.size = size
        self.px = [[None] * size for _ in range(size)]
        self.plate = plate
        self.chars = {}                  # colour -> the letter it had in an imported file
        self.undos, self.redos = [], []

    # ---- access ------------------------------------------------------------------
    def inside(self, x, y):
        return 0 <= x < self.size and 0 <= y < self.size

    def get(self, x, y):
        return self.px[y][x] if self.inside(x, y) else None

    def set(self, x, y, color):
        """Paint one pixel (ignored outside the grid).  True if it changed."""
        if not self.inside(x, y):
            return False
        color = tuple(color) if color is not None else None
        if self.px[y][x] == color:
            return False
        self.px[y][x] = color
        return True

    def paint(self, points, color):
        """Paint several pixels; returns the ones that changed."""
        return [p for p in points if self.set(p[0], p[1], color)]

    def is_blank(self):
        return all(c is None for row in self.px for c in row)

    def copy_state(self):
        return ([row[:] for row in self.px], self.plate)

    def restore_state(self, state):
        self.px = [row[:] for row in state[0]]
        self.plate = state[1]
        self.size = len(self.px)

    # ---- undo ----------------------------------------------------------------------
    def checkpoint(self):
        """Remember the current picture so the next change can be undone."""
        self.undos.append(self.copy_state())
        del self.undos[:-MAX_HISTORY]
        self.redos = []

    def undo(self):
        if not self.undos:
            return False
        self.redos.append(self.copy_state())
        self.restore_state(self.undos.pop())
        return True

    def redo(self):
        if not self.redos:
            return False
        self.undos.append(self.copy_state())
        self.restore_state(self.redos.pop())
        return True

    # ---- whole-picture operations --------------------------------------------------------
    def clear(self):
        self.px = [[None] * self.size for _ in range(self.size)]

    def flip_horizontal(self):
        self.px = [row[::-1] for row in self.px]

    def flip_vertical(self):
        self.px = self.px[::-1]

    def rotate_clockwise(self):
        self.px = [list(row) for row in zip(*self.px[::-1])]

    def rotate_counterclockwise(self):
        self.px = [list(row) for row in zip(*self.px)][::-1]

    def shift(self, dx, dy):
        """Move everything by (dx, dy), wrapping round the edges."""
        n = self.size
        self.px = [[self.px[(y - dy) % n][(x - dx) % n] for x in range(n)] for y in range(n)]

    def fill(self, x, y, color):
        """Flood fill the region of identical colour around (x, y); returns
        the pixels changed."""
        if not self.inside(x, y):
            return []
        color = tuple(color) if color is not None else None
        target = self.px[y][x]
        if target == color:
            return []
        todo, seen = [(x, y)], set()
        while todo:
            px_, py_ = todo.pop()
            if (px_, py_) in seen or not self.inside(px_, py_) or self.px[py_][px_] != target:
                continue
            seen.add((px_, py_))
            todo += [(px_ + 1, py_), (px_ - 1, py_), (px_, py_ + 1), (px_, py_ - 1)]
        for px_, py_ in seen:
            self.px[py_][px_] = color
        return sorted(seen)

    def resized(self, size):
        """A copy at another grid size: the picture stays in the top-left
        corner, cropped or padded."""
        new = IconDoc(size, self.plate)
        for y in range(min(size, self.size)):
            for x in range(min(size, self.size)):
                new.px[y][x] = self.px[y][x]
        new.chars = dict(self.chars)
        return new

    # ---- colours ----------------------------------------------------------------------------
    def colors_used(self):
        """Distinct colours, in order of first appearance (top-left first)."""
        seen = []
        for row in self.px:
            for c in row:
                if c is not None and c not in seen:
                    seen.append(c)
        return seen

    def assign_chars(self):
        """{colour: letter} for the colours used: letters from an imported
        file are kept, black is K and white W where possible."""
        colors = self.colors_used()
        chars, used = {}, set()
        for c in colors:
            ch = self.chars.get(c)
            if ch and ch not in used and ch not in ". ":
                chars[c] = ch
                used.add(ch)
        spare = iter([ch for ch in PREFERRED_CHARS + SPARE_CHARS])
        for c in colors:
            if c in chars:
                continue
            want = "K" if c == (0, 0, 0) else "W" if c == (255, 255, 255) else None
            if want and want not in used:
                ch = want
            else:
                ch = next(ch for ch in spare if ch not in used)
            chars[c] = ch
            used.add(ch)
        return chars

    # ---- output ---------------------------------------------------------------------------------
    def rows_and_palette(self):
        """(rows of letters, {letter: (r, g, b)}) as pixel_art takes them."""
        chars = self.assign_chars()
        rows = ["".join(chars[c] if c is not None else "." for c in row) for row in self.px]
        palette = {ch: c for c, ch in chars.items()}
        return rows, palette

    def icon(self):
        """A ``retroui.Icon`` (rendered like the desktop does)."""
        rows, palette = self.rows_and_palette()
        return ru.Icon.pixel_art(rows, palette, plate=self.plate)

    def png(self, size=None):
        """PNG bytes of the picture itself at its own size (``size`` None), or
        the icon with its plate at ``size`` x ``size``."""
        if size is not None:
            return self.icon().png(size)
        rows = []
        for row in self.px:
            line = bytearray()
            for c in row:
                line += bytes(c) + b"\xff" if c is not None else b"\0\0\0\0"
            rows.append(line)
        return ru.macapp.encode_png(self.size, rows)

    def call_code(self):
        """The ``ru.Icon.pixel_art(...)`` expression for this icon."""
        rows, palette = self.rows_and_palette()
        lines = ["ru.Icon.pixel_art(["] + ['    "%s",' % r for r in rows]
        pairs = ['"%s": (%d, %d, %d)' % ((ch,) + tuple(c)) for ch, c in palette.items()]
        one = "], {" + ", ".join(pairs) + "}"
        if len(one) <= 76:
            lines.append(one)
        else:
            lines.append("], {")
            cur = "   "
            for i, p in enumerate(pairs):
                add = " " + p + ("," if i < len(pairs) - 1 else "}")
                if len(cur) + len(add) > 78:
                    lines.append(cur)
                    cur = "   "
                cur += add
            lines.append(cur)
        text = "\n".join(lines)
        if self.plate is not None:
            text += ",\n    plate=%s)" % plate_code(self.plate)
        else:
            text += ")"
        return text

    def code(self, name="ICON"):
        return "%s = %s" % (name, self.call_code())

    # ---- input ----------------------------------------------------------------------------------------
    @classmethod
    def from_pixels(cls, width, height, get, plate=None):
        """From any picture: ``get(x, y)`` returns (r, g, b, a).  It is reduced
        (nearest pixel) or padded to the smallest grid size that holds it."""
        side = max(width, height)
        size = next((s for s in SIZES if s >= side), SIZES[-1])
        doc = cls(size, plate)
        scale = max(1.0, side / float(size))
        for y in range(size):
            for x in range(size):
                sx, sy = int(x * scale), int(y * scale)
                if sx < width and sy < height:
                    r, g, b, a = get(sx, sy)
                    if a >= 128:
                        doc.px[y][x] = (r, g, b)
        return doc

    @classmethod
    def from_rows(cls, rows, palette, plate=None):
        """From pixel_art arguments; None if the grid is too big."""
        side = max(len(rows), max((len(r) for r in rows), default=0))
        if side == 0 or side > SIZES[-1]:
            return None
        size = next(s for s in SIZES if s >= side)
        doc = cls(size, plate)
        for y, row in enumerate(rows):
            for x, ch in enumerate(row):
                c = palette.get(ch)
                if c is not None and (len(c) < 4 or c[3] >= 128):
                    doc.px[y][x] = tuple(int(v) for v in c[:3])
                    doc.chars.setdefault(doc.px[y][x], ch)
        return doc


def plate_code(plate):
    if plate and isinstance(plate[0], (tuple, list)):
        return "((%d, %d, %d), (%d, %d, %d))" % (tuple(plate[0]) + tuple(plate[1]))
    return "(%d, %d, %d)" % tuple(plate)


# --------------------------------------------------------------------------
# Finding and replacing ICON definitions in Python source
# --------------------------------------------------------------------------
class Found:
    """A ``pixel_art`` call found in a source file."""

    def __init__(self, name, doc, start, end):
        self.name, self.doc, self.start, self.end = name, doc, start, end   # offsets into the text

    def __repr__(self):
        return "Found(%r, %s)" % (self.name, self.start)


def _offsets(text):
    """Offset of the start of each (1-based) line, for ast's (line, column)."""
    out, pos = [0], 0
    for line in text.splitlines(True):
        pos += len(line.encode("utf-8"))
        out.append(pos)
    return out


def find_pixel_art(text):
    """Every ``....pixel_art(rows, palette, plate=...)`` call in Python source
    whose arguments are plain literals, as a list of :class:`Found`."""
    try:
        tree = ast.parse(text)
    except (SyntaxError, ValueError):
        return []
    data = text.encode("utf-8")
    starts = _offsets(text)
    names = {}
    for node in ast.walk(tree):
        if isinstance(node, ast.Assign) and len(node.targets) == 1 and \
                isinstance(node.targets[0], ast.Name):
            names[id(node.value)] = node.targets[0].id
    found = []
    for node in ast.walk(tree):
        if not (isinstance(node, ast.Call) and isinstance(node.func, ast.Attribute)
                and node.func.attr == "pixel_art" and len(node.args) >= 2):
            continue
        try:
            rows = ast.literal_eval(node.args[0])
            palette = ast.literal_eval(node.args[1])
            plate = None
            if len(node.args) >= 3:
                plate = ast.literal_eval(node.args[2])
            for kw in node.keywords:
                if kw.arg == "plate":
                    plate = ast.literal_eval(kw.value)
        except (ValueError, SyntaxError):
            continue
        if not (isinstance(rows, list) and all(isinstance(r, str) for r in rows)
                and isinstance(palette, dict)):
            continue
        try:
            plate = _norm_plate(plate)
            doc = IconDoc.from_rows(rows, {k: tuple(v) for k, v in palette.items()}, plate)
        except (TypeError, ValueError):
            continue
        if doc is None:
            continue
        start = starts[node.lineno - 1] + node.col_offset
        end = starts[node.end_lineno - 1] + node.end_col_offset
        # offsets are bytes; convert to characters for slicing the str
        start = len(data[:start].decode("utf-8", "ignore"))
        end = len(data[:end].decode("utf-8", "ignore"))
        found.append(Found(names.get(id(node)) or "icon at line %d" % node.lineno, doc, start, end))
    found.sort(key=lambda f: f.start)
    return found


def _norm_plate(plate):
    if plate is None:
        return None
    if isinstance(plate[0], (tuple, list)):
        return (tuple(int(v) for v in plate[0][:3]), tuple(int(v) for v in plate[1][:3]))
    return tuple(int(v) for v in plate[:3])


def replace_pixel_art(text, found, doc):
    """``text`` with the call that ``found`` describes replaced by ``doc``'s
    definition.  Nothing else changes."""
    return text[:found.start] + doc.call_code() + text[found.end:]


# --------------------------------------------------------------------------
# The editing canvas
# --------------------------------------------------------------------------
CELL_FOR = {16: 20, 24: 13, 32: 10}          # screen pixels per icon pixel
CHECK_LIGHT, CHECK_DARK = "#ffffff", "#d4d4d4"
GRID_COLOR = "#9a9a9a"


class PixelCanvas(tk.Canvas):
    """The enlarged picture.  Mouse events are passed to ``owner`` as
    ``press(x, y, button)``, ``drag(x, y)``, ``release(x, y)`` and
    ``hover(x, y)`` in icon pixels (button 1 draws, 3 erases)."""

    def __init__(self, master, doc, owner):
        super().__init__(master, highlightthickness=0, bd=0)
        self.doc, self.owner = doc, owner
        self.show_grid = True
        self.cells = {}
        ru.attach(self)
        for seq, button in (("<ButtonPress-1>", 1), ("<ButtonPress-3>", 3),
                            ("<Shift-ButtonPress-1>", 3), ("<Control-ButtonPress-1>", 3)):
            self.bind(seq, lambda e, b=button: self._down(e, b))
        try:
            aqua = self.tk.call("tk", "windowingsystem") == "aqua"
        except Exception:
            aqua = False
        if aqua:                                                      # Aqua's right button
            self.bind("<ButtonPress-2>", lambda e: self._down(e, 3))
        self.bind("<B1-Motion>", self._move)
        self.bind("<B3-Motion>", self._move)
        self.bind("<B2-Motion>", self._move)
        self.bind("<ButtonRelease-1>", self._up)
        self.bind("<ButtonRelease-3>", self._up)
        self.bind("<ButtonRelease-2>", self._up)
        self.bind("<Motion>", lambda e: self.owner.hover(*self.cell_at(e, clip=False)))
        self.bind("<Leave>", lambda e: self.owner.hover(None, None))
        self.set_doc(doc)

    @property
    def cell(self):
        return CELL_FOR[self.doc.size]

    def apply_theme(self, theme):
        self.configure(bg=theme.colors["window"])

    def set_doc(self, doc):
        self.doc = doc
        n = doc.size * self.cell + 1
        self.configure(width=n, height=n)
        self.rebuild()

    def color_of(self, x, y):
        c = self.doc.get(x, y)
        if c is not None:
            return hexcolor(c)
        return CHECK_LIGHT if (x + y) % 2 == 0 else CHECK_DARK

    def rebuild(self):
        self.delete("all")
        self.cells = {}
        n, k = self.doc.size, self.cell
        outline = GRID_COLOR if self.show_grid else ""
        for y in range(n):
            for x in range(n):
                self.cells[(x, y)] = self.create_rectangle(
                    x * k, y * k, x * k + k, y * k + k, fill=self.color_of(x, y), outline=outline)

    def refresh(self, points=None):
        """Redraw some cells (or all of them)."""
        if points is None:
            points = list(self.cells)
        for p in points:
            item = self.cells.get(p)
            if item is not None:
                self.itemconfigure(item, fill=self.color_of(*p))

    def set_grid(self, on):
        self.show_grid = bool(on)
        outline = GRID_COLOR if self.show_grid else ""
        for item in self.cells.values():
            self.itemconfigure(item, outline=outline)

    # rubber-band preview of a shape being dragged
    def ghost(self, points, color):
        self.delete("ghost")
        k = self.cell
        fill = hexcolor(color) if color is not None else ""
        for x, y in points:
            if self.doc.inside(x, y):
                self.create_rectangle(x * k + 2, y * k + 2, x * k + k - 2, y * k + k - 2,
                                      fill=fill, outline="#d03030" if color is None else "#202020",
                                      tags="ghost")

    def clear_ghost(self):
        self.delete("ghost")

    def cell_at(self, e, clip=True):
        k, n = self.cell, self.doc.size
        x, y = int(self.canvasx(e.x)) // k, int(self.canvasy(e.y)) // k
        if clip:
            return max(0, min(n - 1, x)), max(0, min(n - 1, y))
        return (x, y) if (0 <= x < n and 0 <= y < n) else (None, None)

    def _down(self, e, button):
        self.focus_set()
        x, y = self.cell_at(e, clip=False)
        if x is not None:
            self.owner.press(x, y, button)
        return "break"

    def _move(self, e):
        self.owner.drag(*self.cell_at(e))

    def _up(self, e):
        self.owner.release(*self.cell_at(e))


class Swatches(tk.Canvas):
    """A grid of colour chips: "no colour" first, then the basic sixteen, then
    the colours the picture uses.  ``on_pick(colour)`` gets the one clicked."""

    CHIP, PER_ROW, ROWS = 20, 8, 5

    def __init__(self, master, on_pick):
        w, h = self.CHIP * self.PER_ROW + 1, self.CHIP * self.ROWS + 1
        super().__init__(master, width=w, height=h, highlightthickness=0, bd=0)
        self.on_pick = on_pick
        self.used = []
        self.current = BASIC_COLORS[0]
        ru.attach(self)
        self.bind("<ButtonPress-1>", self._click)
        self.apply_theme(ru.get_theme())

    def apply_theme(self, theme):
        self.theme = theme
        self.configure(bg=theme.colors["window"])
        self.redraw()

    def entries(self):
        extra = [c for c in self.used if c not in BASIC_COLORS]
        return ([None] + BASIC_COLORS + extra)[:self.PER_ROW * self.ROWS]

    def set_used(self, colors):
        self.used = list(colors)
        self.redraw()

    def set_current(self, color):
        self.current = color
        self.redraw()

    def redraw(self):
        d.clear(self)
        k, ink = self.CHIP, self.theme.colors["fg"]
        for i, c in enumerate(self.entries()):
            x, y = (i % self.PER_ROW) * k, (i // self.PER_ROW) * k
            if c is None:
                self.create_rectangle(x + 1, y + 1, x + k - 1, y + k - 1, fill=CHECK_LIGHT, outline=ink)
                self.create_line(x + 3, y + k - 3, x + k - 3, y + 3, fill="#d03030", width=2)
            else:
                self.create_rectangle(x + 1, y + 1, x + k - 1, y + k - 1, fill=hexcolor(c), outline=ink)
            if c == self.current:
                self.create_rectangle(x + 3, y + 3, x + k - 3, y + k - 3, fill="",
                                      outline=hexcolor((255, 255, 255)) if c and sum(c) < 300 else ink,
                                      width=2)

    def _click(self, e):
        i = (e.y // self.CHIP) * self.PER_ROW + e.x // self.CHIP
        entries = self.entries()
        if 0 <= e.x // self.CHIP < self.PER_ROW and 0 <= i < len(entries):
            self.on_pick(entries[i])


class PreviewBox(tk.Frame):
    """The icon at 64, 32 and 16 pixels on the theme's desktop colour."""

    SIZES = (64, 32, 16)

    def __init__(self, master):
        super().__init__(master, bd=0, highlightthickness=0)
        self.labels = []
        for size in self.SIZES:
            lab = tk.Label(self, bd=0, highlightthickness=0)
            lab.pack(side="left", padx=6, pady=6, anchor="s")
            self.labels.append(lab)
        ru.attach(self)
        self.apply_theme(ru.get_theme())

    def apply_theme(self, theme):
        bg = theme.colors["desktop"]
        self.configure(bg=bg)
        for lab in self.labels:
            lab.configure(bg=bg)

    def show(self, icon):
        for lab, size in zip(self.labels, self.SIZES):
            try:
                photo = icon.photo(self, size)
            except Exception:              # no PNG support (Tk 8.5), stub Tk...
                continue
            lab.configure(image=photo)
            lab.image = photo


# --------------------------------------------------------------------------
# Small dialogs
# --------------------------------------------------------------------------
def _dialog(parent, title):
    win = ru.RWindow(parent.app, title=title, size=(10, 10), kind="dialog",
                     resizable=False, modal=True, owner=parent)
    win.body.configure(padx=14, pady=12)
    return win


def _finish(win, parent):
    win.fit()
    win.center(parent)
    win.wait_window()


def ask_size(parent, current=16):
    """Ask for a grid size; returns 16, 24 or 32, or None."""
    win = _dialog(parent, "New Icon")
    out, var = {"v": None}, tk.StringVar(value=str(current))
    ru.RLabel(win.body, text="Grid size:", anchor="w").pack(fill="x", pady=(0, 4))
    for s in SIZES:
        ru.RRadiobutton(win.body, text="%d × %d pixels" % (s, s), variable=var,
                        value=str(s)).pack(anchor="w", pady=1)
    row = ru.RFrame(win.body)
    row.pack(fill="x", pady=(12, 0))

    def ok():
        out["v"] = int(var.get())
        win.destroy()

    ru.RButton(row, text="OK", default=True, min_width=60, command=ok).pack(side="right", padx=(8, 0))
    ru.RButton(row, text="Cancel", min_width=60, command=win.destroy).pack(side="right")
    win.bind("<Return>", lambda e: ok())
    win.bind("<Escape>", lambda e: win.destroy())
    _finish(win, parent)
    return out["v"]


def choose_one(parent, title, prompt, names):
    """Pick one of ``names``; returns its index or None."""
    win = _dialog(parent, title)
    out = {"v": None}
    ru.RLabel(win.body, text=prompt, anchor="w", justify="left").pack(fill="x", pady=(0, 4))
    lb = ru.RListbox(win.body, height=min(10, len(names)), width=36, exportselection=False,
                     selectmode="browse")
    lb.pack(fill="x")
    for n in names:
        lb.insert("end", n)
    lb.selection_set(0)
    row = ru.RFrame(win.body)
    row.pack(fill="x", pady=(12, 0))

    def ok():
        sel = lb.curselection()
        out["v"] = sel[0] if sel else 0
        win.destroy()

    ru.RButton(row, text="Open", default=True, min_width=60, command=ok).pack(side="right", padx=(8, 0))
    ru.RButton(row, text="Cancel", min_width=60, command=win.destroy).pack(side="right")
    lb.bind("<Double-Button-1>", lambda e: ok())
    win.bind("<Return>", lambda e: ok())
    win.bind("<Escape>", lambda e: win.destroy())
    _finish(win, parent)
    return out["v"]


# --------------------------------------------------------------------------
# The window
# --------------------------------------------------------------------------
TOOLS = [("pencil", "Pencil", "p"), ("eraser", "Eraser", "e"), ("line", "Line", "l"),
         ("rect", "Rectangle", "r"), ("ellipse", "Ellipse", "o"), ("fill", "Fill", "f"),
         ("pick", "Picker", "k")]
SHAPES = {"line": lambda a, b, filled: line_points(*a, *b),
          "rect": lambda a, b, filled: rect_points(*a, *b, filled=filled),
          "ellipse": lambda a, b, filled: ellipse_points(*a, *b, filled=filled)}


def read_picture(widget, path):
    """A PNG or GIF (anything Tk can read) as an IconDoc."""
    img = tk.PhotoImage(master=widget, file=path)
    try:
        w, h = img.width(), img.height()

        def get(x, y):
            v = img.get(x, y)
            if isinstance(v, str):
                v = tuple(int(n) for n in v.split())
            try:
                clear = bool(img.tk.call(img.name, "transparency", "get", x, y))
            except tk.TclError:
                clear = False
            return (v[0], v[1], v[2], 0 if clear else 255)

        return IconDoc.from_pixels(w, h, get)
    finally:
        img.tk.call("image", "delete", img.name)


class IconEditor:
    def __init__(self, app, path=None):
        self.app = app
        self.doc = IconDoc(16)
        self.path = None                     # the PNG this was opened from / saved to
        self.source = None                   # (python file, name) it was opened from
        self.dirty = False
        self.color = BASIC_COLORS[0]         # None means "transparent"
        self.stroke = None
        self.plate_top, self.plate_bottom = DEFAULT_PLATE
        self._preview_job = None
        self.win = win = ru.RWindow(app, "Icon Editor", size=(660, 430), menubar=True,
                                    resizable=False, on_close=self.close)
        self.tool_var = tk.StringVar(value="pencil")
        self.fill_var = tk.IntVar(value=0)
        self.grid_var = tk.IntVar(value=1)
        self.size_var = tk.StringVar(value="16")
        self.plate_var = tk.StringVar(value="gradient")
        self.build_menus()
        self.build_body()
        for key, _, letter in TOOLS:
            win.bind("<KeyPress-%s>" % letter, lambda e, k=key: self.tool_var.set(k))
        self.pick_color(self.color)
        self.changed(full=True)
        win.fit()
        if path:
            self.open(path)

    # ---- layout ------------------------------------------------------------------------
    def build_body(self):
        body = ru.RFrame(self.win.body)
        body.pack(fill="both", expand=True, padx=8, pady=8)
        left = ru.RFrame(body)
        left.pack(side="left", fill="y", padx=(0, 8))
        g = ru.RGroup(left, text="Tools")
        g.pack(fill="x")
        for key, label, _ in TOOLS:
            ru.RRadiobutton(g.body, text=label, variable=self.tool_var, value=key).pack(
                anchor="w", pady=1)
        ru.RCheckbutton(g.body, text="Filled", variable=self.fill_var).pack(anchor="w", pady=(6, 0))

        centre = ru.RFrame(body)
        centre.pack(side="left", fill="both", expand=True)
        self.canvas = PixelCanvas(centre, self.doc, self)
        self.canvas.pack(anchor="n")
        self.status = tk.StringVar()
        ru.RLabel(centre, textvariable=self.status, font_key="small", anchor="w").pack(
            fill="x", pady=(6, 0))

        right = ru.RFrame(body)
        right.pack(side="left", fill="y", padx=(8, 0))
        g = ru.RGroup(right, text="Preview")
        g.pack(fill="x")
        self.preview = PreviewBox(g.body)
        self.preview.pack(fill="x", padx=4, pady=4)
        g = ru.RGroup(right, text="Colour")
        g.pack(fill="x", pady=(6, 0))
        self.swatches = Swatches(g.body, self.pick_color)
        self.swatches.pack(padx=4, pady=(4, 2))
        row = ru.RFrame(g.body)
        row.pack(fill="x", padx=4, pady=(2, 4))
        self.chip = tk.Canvas(row, width=34, height=20, highlightthickness=1, bd=0)
        ru.adopt(self.chip, "canvas")
        self.chip.configure(highlightthickness=1)
        self.chip.pack(side="left", padx=(0, 6))
        ru.RButton(row, text="Custom…", min_width=70, command=self.custom_color).pack(side="left")
        g = ru.RGroup(right, text="Plate")
        g.pack(fill="x", pady=(6, 0))
        for value, label in (("none", "None"), ("solid", "Solid"), ("gradient", "Gradient")):
            ru.RRadiobutton(g.body, text=label, variable=self.plate_var, value=value,
                            command=self.plate_mode).pack(anchor="w", pady=1)
        row = ru.RFrame(g.body)
        row.pack(fill="x", pady=(2, 2))
        self.plate_chips = []
        for which in ("top", "bottom"):
            chip = tk.Canvas(row, width=34, height=20, highlightthickness=1, bd=0)
            ru.adopt(chip, "canvas")
            chip.configure(highlightthickness=1)
            chip.pack(side="left", padx=(0, 6))
            chip.bind("<ButtonPress-1>", lambda e, w=which: self.plate_color(w))
            self.plate_chips.append(chip)

    # ---- menus ----------------------------------------------------------------------------
    def build_menus(self):
        bar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Icon Editor…", command=lambda: ru.about(
            "Icon Editor", version=ru.__version__,
            text="A RetroUI demo.\n\nDraw program icons pixel by pixel, preview them on "
                 "their plate, and edit the ICON in any RetroUI program's source.",
            parent=self.win))
        f = bar.add_menu("File")
        f.add_command("New…", accelerator="Cmd+N", command=self.new)
        f.add_command("Open…", accelerator="Cmd+O", command=self.open)
        f.add_separator()
        f.add_command("Save", accelerator="Cmd+S", command=self.save)
        f.add_command("Save As…", accelerator="Cmd+Shift+S", command=self.save_as)
        f.add_command("Export Icon…", command=self.export)
        f.add_separator()
        f.add_command("Update ICON in File", command=self.update_source)
        f.add_separator()
        f.add_command("Close Window", accelerator="Cmd+W", command=self.close)
        f.add_command("Quit", accelerator="Cmd+Q", command=self.app.quit)
        e = bar.add_menu("Edit")
        e.add_command("Undo", accelerator="Cmd+Z", command=self.undo)
        e.add_command("Redo", accelerator="Cmd+Shift+Z", command=self.redo)
        e.add_separator()
        e.add_command("Copy Code", accelerator="Cmd+C", command=self.copy_code)
        e.add_command("Show Code…", command=self.show_code)
        e.add_separator()
        e.add_command("Clear", command=lambda: self.apply_op(IconDoc.clear))
        e.add_command("Flip Horizontal", command=lambda: self.apply_op(IconDoc.flip_horizontal))
        e.add_command("Flip Vertical", command=lambda: self.apply_op(IconDoc.flip_vertical))
        e.add_command("Rotate Right", command=lambda: self.apply_op(IconDoc.rotate_clockwise))
        e.add_command("Rotate Left", command=lambda: self.apply_op(IconDoc.rotate_counterclockwise))
        for label, dx, dy in (("Shift Left", -1, 0), ("Shift Right", 1, 0),
                              ("Shift Up", 0, -1), ("Shift Down", 0, 1)):
            e.add_command(label, command=lambda dx=dx, dy=dy: self.apply_op(
                lambda doc: doc.shift(dx, dy)))
        v = bar.add_menu("View")
        v.add_checkbutton("Grid", self.grid_var, command=self.toggle_grid)
        v.add_separator()
        for s in SIZES:
            v.add_radiobutton("%d × %d pixels" % (s, s), self.size_var, str(s),
                              command=lambda s=s: self.resize(s))
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))
        bar.bind_accelerators(self.win)

    # ---- status, preview, colours -------------------------------------------------------
    def name(self):
        if self.source:
            return "%s: %s" % (os.path.basename(self.source[0]), self.source[1])
        return os.path.basename(self.path) if self.path else "Untitled Icon"

    def changed(self, points=None, full=False):
        """Something about the picture changed: redraw what shows it."""
        if full:
            self.canvas.set_doc(self.doc)
            self.canvas.set_grid(self.grid_var.get())
        else:
            self.canvas.refresh(points)
        self.swatches.set_used(self.doc.colors_used())
        self.update_plate_chips()
        self.size_var.set(str(self.doc.size))
        self.schedule_preview()
        self.update_status()

    def update_status(self, x=None, y=None):
        pos = "" if x is None else "%d, %d   " % (x, y)
        col = "no colour" if self.color is None else hexcolor(self.color)
        self.status.set("%s%s   %d × %d%s" % (pos, col, self.doc.size, self.doc.size,
                                              "   (edited)" if self.dirty else ""))
        try:
            self.win.title(self.name() + (" •" if self.dirty else ""))
        except tk.TclError:
            pass

    def schedule_preview(self):
        if self._preview_job is None:
            self._preview_job = self.win.after(40, self.draw_preview)

    def draw_preview(self):
        self._preview_job = None
        self.preview.show(self.doc.icon())

    def pick_color(self, color):
        self.color = color
        self.swatches.set_current(color)
        self.chip.delete("all")
        if color is not None:
            self.chip.create_rectangle(0, 0, 34, 20, fill=hexcolor(color), outline="")
        else:
            self.chip.create_rectangle(0, 0, 34, 20, fill=CHECK_LIGHT, outline="")
            self.chip.create_line(4, 17, 30, 3, fill="#d03030", width=2)
        self.update_status()

    def custom_color(self):
        start = hexcolor(self.color) if self.color is not None else "#000000"
        got = parse_hex(ru.ask_color(start, parent=self.win, title="Colour"))
        if got:
            self.pick_color(got)

    # ---- the plate ------------------------------------------------------------------------
    def plate_mode_of(self):
        p = self.doc.plate
        if p is None:
            return "none"
        return "gradient" if isinstance(p[0], (tuple, list)) else "solid"

    def update_plate_chips(self):
        self.plate_var.set(self.plate_mode_of())
        p = self.doc.plate
        if p is not None:
            if isinstance(p[0], (tuple, list)):
                self.plate_top, self.plate_bottom = tuple(p[0]), tuple(p[1])
            else:
                self.plate_top = tuple(p)
        mode = self.plate_var.get()
        for chip, color, shown in zip(self.plate_chips, (self.plate_top, self.plate_bottom),
                                      (mode != "none", mode == "gradient")):
            chip.delete("all")
            if shown:
                chip.create_rectangle(0, 0, 34, 20, fill=hexcolor(color), outline="")

    def set_plate(self, plate):
        if plate == self.doc.plate:
            return
        self.doc.checkpoint()
        self.doc.plate = plate
        self.dirty = True
        self.changed()

    def plate_mode(self):
        mode = self.plate_var.get()
        self.set_plate(None if mode == "none" else self.plate_top if mode == "solid"
                       else (self.plate_top, self.plate_bottom))

    def plate_color(self, which):
        mode = self.plate_var.get()
        if mode == "none" or (which == "bottom" and mode != "gradient"):
            return
        cur = self.plate_top if which == "top" else self.plate_bottom
        got = parse_hex(ru.ask_color(hexcolor(cur), parent=self.win, title="Plate Colour"))
        if not got:
            return
        if which == "top":
            self.plate_top = got
        else:
            self.plate_bottom = got
        self.plate_mode_force()

    def plate_mode_force(self):
        mode = self.plate_var.get()
        self.set_plate(self.plate_top if mode == "solid" else (self.plate_top, self.plate_bottom))

    # ---- drawing -------------------------------------------------------------------------------
    def hover(self, x, y):
        self.update_status(x, y)

    def stroke_color(self, button):
        tool = self.tool_var.get()
        return None if (button == 3 or tool == "eraser") else self.color

    def press(self, x, y, button):
        tool, doc = self.tool_var.get(), self.doc
        if tool == "pick":
            c = doc.get(x, y)
            self.pick_color(c)
            return
        color = self.stroke_color(button)
        doc.checkpoint()
        self.stroke = {"button": button, "start": (x, y), "last": (x, y), "tool": tool,
                       "color": color, "changed": False}
        if tool == "fill":
            pts = doc.fill(x, y, color)
            self.finish(pts)
        elif tool in ("pencil", "eraser"):
            self.mark(doc.paint([(x, y)], color))

    def drag(self, x, y):
        s = self.stroke
        if s is None:
            return
        if s["tool"] in ("pencil", "eraser"):
            self.mark(self.doc.paint(line_points(*s["last"], x, y), s["color"]))
            s["last"] = (x, y)
        elif s["tool"] in SHAPES:
            self.canvas.ghost(SHAPES[s["tool"]](s["start"], (x, y), bool(self.fill_var.get())),
                              s["color"])
        self.update_status(x, y)

    def release(self, x, y):
        s = self.stroke
        if s is None:
            return
        if s["tool"] in SHAPES:
            self.canvas.clear_ghost()
            pts = SHAPES[s["tool"]](s["start"], (x, y), bool(self.fill_var.get()))
            self.mark(self.doc.paint(pts, s["color"]))
        self.finish()

    def mark(self, points):
        """Pixels were painted: show them."""
        if points:
            self.canvas.refresh(points)
            self.stroke["changed"] = True
            self.dirty = True
            self.schedule_preview()

    def finish(self, points=None):
        s, self.stroke = self.stroke, None
        if points:
            self.canvas.refresh(points)
            self.dirty = True
        elif s is not None and not s["changed"] and not points:
            if self.doc.undos:                  # nothing changed: forget the checkpoint
                self.doc.undos.pop()
        self.changed()

    # ---- editing commands ------------------------------------------------------------------------
    def apply_op(self, op):
        self.doc.checkpoint()
        op(self.doc)
        self.dirty = True
        self.changed(full=True)

    def undo(self):
        if self.doc.undo():
            self.dirty = True
            self.changed(full=True)

    def redo(self):
        if self.doc.redo():
            self.dirty = True
            self.changed(full=True)

    def resize(self, size):
        if size == self.doc.size:
            return
        self.doc.checkpoint()
        self.doc.restore_state(self.doc.resized(size).copy_state())
        self.dirty = True
        self.changed(full=True)
        self.win.fit()

    def toggle_grid(self):
        self.canvas.set_grid(self.grid_var.get())

    # ---- files --------------------------------------------------------------------------------------
    def confirm_discard(self):
        """True if it is fine to replace the picture (saving first if asked)."""
        if not self.dirty:
            return True
        ans = ru.alert("Save changes to “%s” first?" % self.name(),
                       ("Don't Save", "Cancel", "Save"), title="Icon Editor", icon="caution",
                       default=2, cancel=1, parent=self.win)
        if ans == "Save":
            return self.save()
        return ans == "Don't Save"

    def load_doc(self, doc, path=None, source=None):
        self.doc = doc
        self.path, self.source = path, source
        self.dirty = False
        self.changed(full=True)
        self.win.fit()

    def new(self):
        if not self.confirm_discard():
            return
        size = ask_size(self.win, self.doc.size)
        if size:
            self.load_doc(IconDoc(size))

    def open(self, path=None):
        if not self.confirm_discard():
            return
        path = path or ru.ask_open_filename(self.win, "Open Icon", filetypes=[
            ("Icons, pictures and Python files", ".png .gif .py"), ("Python files", ".py"),
            ("Pictures", ".png .gif")])
        if not path:
            return
        try:
            if path.lower().endswith(".py"):
                self.open_source(path)
            else:
                self.load_doc(read_picture(self.win, path), path=path)
        except (OSError, tk.TclError, ValueError) as e:
            ru.alert("Couldn't open “%s”.\n\n%s" % (os.path.basename(path), e),
                     title="Open", icon="stop", parent=self.win)

    def open_source(self, path):
        with open(path, encoding="utf-8", newline="") as fh:
            found = find_pixel_art(fh.read())
        if not found:
            ru.alert("There is no icon made with ru.Icon.pixel_art in “%s” that I can edit "
                     "(it must be written out as plain rows and colours)."
                     % os.path.basename(path), title="Open", icon="note", parent=self.win)
            return
        pick = 0
        if len(found) > 1:
            pick = choose_one(self.win, "Open Icon", "Which icon in %s?" % os.path.basename(path),
                              ["%s  (%d × %d)" % (f.name, f.doc.size, f.doc.size) for f in found])
            if pick is None:
                return
        self.load_doc(found[pick].doc, source=(path, found[pick].name))

    def write_png(self, path):
        try:
            with open(path, "wb") as fh:
                fh.write(self.doc.png())
        except OSError as e:
            ru.alert("Couldn't save “%s”.\n\n%s" % (os.path.basename(path), e),
                     title="Save", icon="stop", parent=self.win)
            return False
        self.path, self.source = path, None
        self.dirty = False
        self.update_status()
        return True

    def save(self):
        if self.path:
            return self.write_png(self.path)
        return self.save_as()

    def save_as(self):
        initial = self.path or os.path.join(os.path.expanduser("~"), "icon.png")
        path = ru.ask_save_filename(self.win, "Save Icon", initial=initial,
                                    filetypes=[("PNG picture", ".png")], default_ext=".png")
        return self.write_png(path) if path else False

    def export(self):
        initial = os.path.join(os.path.expanduser("~"), "icon.png")
        path = ru.ask_save_filename(self.win, "Export Icon", initial=initial, default_ext=".png",
                                    filetypes=[("PNG icon (512 pixels)", ".png"),
                                               ("macOS icon", ".icns")])
        if not path:
            return
        try:
            icon = self.doc.icon()
            if path.lower().endswith(".icns"):
                icon.save_icns(path)
            else:
                icon.save_png(path, 512)
        except (OSError, ValueError, RuntimeError) as e:
            ru.alert("Couldn't export “%s”.\n\n%s" % (os.path.basename(path), e),
                     title="Export", icon="stop", parent=self.win)

    def update_source(self):
        """Write the picture back as the ICON it was opened from."""
        if not self.source:
            ru.alert("Open a Python file first (File > Open), pick its icon, edit it, "
                     "then use this to write it back.", title="Update ICON", icon="note",
                     parent=self.win)
            return
        path, name = self.source
        try:
            with open(path, encoding="utf-8", newline="") as fh:
                text = fh.read()
        except OSError as e:
            ru.alert("Couldn't read “%s”.\n\n%s" % (os.path.basename(path), e),
                     title="Update ICON", icon="stop", parent=self.win)
            return
        match = next((f for f in find_pixel_art(text) if f.name == name), None)
        if match is None:
            ru.alert("“%s” no longer has an icon called %s that I can replace." % (
                os.path.basename(path), name), title="Update ICON", icon="stop", parent=self.win)
            return
        if not ru.confirm("Replace the definition of %s in “%s” with this picture?\n\n"
                          "Nothing else in the file is changed." % (name, os.path.basename(path)),
                          title="Update ICON", yes="Replace", parent=self.win):
            return
        try:
            with open(path, "w", encoding="utf-8", newline="") as fh:
                fh.write(replace_pixel_art(text, match, self.doc))
        except OSError as e:
            ru.alert("Couldn't write “%s”.\n\n%s" % (os.path.basename(path), e),
                     title="Update ICON", icon="stop", parent=self.win)
            return
        self.dirty = False
        self.update_status()

    # ---- code ----------------------------------------------------------------------------------------
    def code(self):
        return self.doc.code(self.source[1] if self.source else "ICON")

    def copy_code(self):
        self.win.clipboard_clear()
        self.win.clipboard_append(self.code() + "\n")

    def show_code(self):
        win = ru.RWindow(self.app, title="Icon Code", size=(520, 420), owner=self.win)
        st = ru.ScrolledText(win.body, wrap="none", hscroll=True)
        st.pack(fill="both", expand=True, padx=4, pady=4)
        st.widget.insert("1.0", self.code() + "\n")
        st.widget.configure(state="disabled")
        win.center(self.win)

    # ---- closing ---------------------------------------------------------------------------------------
    def close(self):
        if self.confirm_discard():
            self.win.destroy()


def main(theme=None, path=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("platinum"), icon=ICON)
    IconEditor(app, path)
    app.mainloop()


if __name__ == "__main__":
    if ru.handle_app_args(sys.argv[1:], __file__, **APP_OPTIONS):
        sys.exit()
    names = {n for n, _ in ru.available_themes()}
    args = sys.argv[1:]
    theme = next((a for a in args if a in names), None)
    path = next((a for a in args if a not in names and os.path.isfile(a)), None)
    main(theme, path)
