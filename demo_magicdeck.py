#!/usr/bin/env python3
"""RetroUI demo: MagicDeck, a HyperCard-style stack builder with Python scripts.

A *stack* is a deck of *cards*.  Each card has a *background* (shared with the
other cards that use it) and holds *objects*: buttons, fields and graphics.
Browse the stack with the Browse tool; change it with the others:

* the **Tools** palette: pick a tool and drag out its shape on the card, or
  drag a tool straight from the palette *onto* the card (double-click a tool to
  drop one in the middle).  Object tools: Browse, Select, Button, Field, Rectangle,
  Rounded Rectangle, Oval, Line, Polygon, Text and Picture;
* the **Paint tools** (the lower half of the palette) draw pixels on the card's
  *paint layer*, which lies under the card's objects: Pencil, Brush, Eraser, Spray
  Can, Fill, Line, Rectangle, Oval (Shift keeps lines at 45 degrees and boxes
  square; "Fill shapes" fills them) and Select Pixels (drag a box, drag inside it to
  move the pixels, Delete clears them, Cmd+C / Cmd+X / Cmd+V copy, cut and paste
  them).  The palette sets the colour and brush size.  With Edit Background on,
  you paint on the background's layer instead, which shows on every card that
  shares the background.  Objects > Clear Paint Layer wipes the layer;
* the **Select** tool moves (drag), resizes (drag the black handles), nudges
  (arrow keys) and deletes objects; Shift-click or drag a box to select several.
  Double-click an object (or Objects > Info) for its name, look and **script**;
* **buttons** come in several styles: *transparent* (invisible: put one over a
  graphic and the graphic is the click target), opaque, rectangle, rounded,
  shadow, oval, system (drawn by the current theme), check box and radio button;
* **text** has a font, size, bold, italic, underline and colour on buttons, fields and
  text objects (Info, or the **Text** menu).  In a field you can style *part* of the
  text: edit the field, select some words and use the Text menu (Bold, Italic and
  Underline have Cmd+Shift+B / I / U), and scripts can use
  ``Field.style_range(start, end, bold=True, size=20, fore="#c02020")``;
* a **button** can show a picture: Info > Choose Icon… puts one beside the title,
  above it, or instead of it (``Button.icon = "path.png"`` in a script);
* the **Card Sorter** (Cmd+K) shows small pictures of every card.  Click one to go
  there, drag to reorder (Shift/Ctrl-click to pick several), double-click to go and
  close, right-click for Cut / Copy / Paste Card, Duplicate and Delete.  Card Info can
  move a card to a different background.  **Copy Card** and **Copy Background** (Edit
  menu) put copies on the clipboard, so you can paste them into the same stack or, after
  opening another stack (or in another MagicDeck window), into that one;
* the **Layout** menu lines up the selected objects (the last one picked is the
  one the others match), makes them the same size, centres them on the card and
  spaces them evenly;
* **visual effects** play when you arrive on a card: Card Info chooses one for a
  card, and scripts can ask for one (below).  Effects: wipe left / right / up /
  down, push left / right / up / down, iris open and iris close, at slow, normal
  or fast speed;
* **backgrounds**: Objects > Edit Background (Cmd+B) switches to the background
  layer, whose objects appear on every card that shares it.  Fields on a
  background keep their own text on each card;
* **scripts** are Python.  An object's script is a handful of plain functions
  named for the message they handle (no ``self``, no classes), and the other
  objects on the card are simply names::

      def mouse_up():                     # the button was clicked
          Count.value += 1                # .value reads numbers as numbers
          if Count.value >= 10:
              answer("That's plenty!")
              go("Home")                  # a card by name, number or "next"

      def open_card():                    # the card was just shown
          Count.text = "0"

  Messages travel up from the object: button/field -> card -> background ->
  stack, and stop at the first script that handles them (call
  ``pass_message()`` to let them go on).  Messages: ``mouse_down``,
  ``mouse_up``, ``mouse_double_click``, ``mouse_enter``, ``mouse_leave``,
  ``mouse_within`` (the pointer moved inside the object) and ``mouse_drag`` (it moved
  with the button down) for objects, ``mouse_move`` for the object or card under the
  pointer, ``open_field``, ``close_field``, ``text_change`` (the user typed in the
  field; ``F.text`` is already up to date), ``key_down(key)`` (also in fields: return
  ``False`` to throw the key away), ``open_card``, ``close_card``, ``new_card`` and
  ``delete_card`` (sent to the card), ``open_background``, ``close_background``,
  ``idle``, ``open_stack`` and ``close_stack``.  A handler may take the arguments it
  wants: ``mouse_up(x, y)`` gets the pointer position.  In every handler ``target`` is
  the object the message was first sent to (``me`` is the object whose script it is).
  Inside ``new_card`` / ``delete_card`` handlers the commands of the same name still work.

  In a script: ``me`` is the object the script belongs to; every object on the
  card and its background is a name (``Count``, ``Start``) with ``text``,
  ``value``, ``visible``, ``enabled``, ``hilite`` (``checked``), ``left``,
  ``top``, ``width``, ``height``, ``back``, ``fore``, ``show()``, ``hide()``,
  ``click()``, ``move(dx, dy)``, ``move_to(x, y)``...; fields also ``lines`` and
  ``append(text)``.  ``card``, ``bg``, ``stack`` describe where you are;
  ``cards["Home"]`` (or ``cards[3]``: card numbers count from 1) reaches
  other cards, and ``cards["Home"].Title.text = "Hi"`` their objects.
  Navigation: ``go(where)``, ``next_card()``, ``prev_card()``, ``first_card()``,
  ``last_card()``, ``back()``; each takes ``effect="iris close"`` (and ``speed="fast"``)
  to play a visual effect, or call ``effect("wipe left")`` before a plain ``go``.
  ``card.clear_paint()`` and ``bg.clear_paint()`` erase a paint layer.  Also ``answer(msg, *buttons)``, ``ask(prompt)``,
  ``beep()``, ``print()`` (to the Message box), ``after(seconds, fn)``,
  ``every(seconds, fn)``, ``cancel(timer)``, ``new_card()``, ``delete_card()``,
  ``add_button()``, ``add_field()``, ``g`` (shared by all scripts until the
  stack closes) and ``store`` (a dict saved with the stack).  ``random``,
  ``math`` and ``time`` are already imported.
* the **Message box** (Cmd+M) runs a line of Python as if from the card script;
* **sounds** live inside the stack: File > Sounds… imports WAV files (up to 3 MB each),
  and a script plays one with ``play("chime")`` (``stop_sound()`` stops it; ``sounds()``
  lists the names).  They are played by the system's own player, or the bell if it has
  none;
* **Find** (Edit > Find, Cmd+F) searches every card of the stack: the text of fields,
  buttons and text objects, all scripts (with line numbers) and names, optionally by
  whole word, case or regular expression.  Double-click a result to go there, and
  Replace / Replace All change the text (undoable; styled text keeps its styling).  The
  script editor has its own Find and Replace bar (Cmd+F, Cmd+G for the next match);
* the **debugger** is built into the script editor.  Click a line number (or press F9)
  to set a breakpoint; when the script reaches it the **Debugger** window shows the call
  stack, the variables and an Immediate line, and Continue (F5), Step Into (F8), Step
  Over (Shift+F8), Step Out and Stop carry on.  Debug > Pause at Next Script stops at
  the first line of whatever script runs next, and Debug > Break on Errors shows the
  variables where a script failed instead of just the error.  While a script is stopped
  the card ignores the mouse;
* scripts are real Python and can do anything you can, so MagicDeck asks
  before running the scripts of a stack it hasn't seen before.

Stacks are saved as ``.deck`` files (JSON, pictures included).

    python3 demo_magicdeck.py [theme] [stack.deck]
    python3 demo_magicdeck.py --build-app [DIR]     # macOS "MagicDeck.app"
"""

import base64
import copy
import hashlib
import inspect
import io
import json
import keyword
import math
import os
import random
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import time
import wave
import zlib
import traceback
import tkinter as tk
import uuid
from array import array
from collections import namedtuple
from fractions import Fraction
from tkinter import font as tkfont
from types import SimpleNamespace

import retroui as ru
from retroui import draw as d

HERE = os.path.dirname(os.path.abspath(__file__))

# app icon: a deck of cards with a wand
ICON = ru.Icon.pixel_art([
    "................",
    "..KKKKKKKKKKK...",
    "..KWWWWWWWWWK.Y.",
    ".KKKKKKKKKKWK...",
    ".KWWWWWWWWKWKY..",
    ".KWBBBBBBWKWK...",
    ".KWBWWWWBWKWK...",
    ".KWBWYYWBWKWK...",
    ".KWBWYYWBWKKK...",
    ".KWBWWWWBWK.....",
    ".KWBBBBBBWK.....",
    ".KWWWWWWWWK.....",
    ".KKKKKKKKKK.....",
    "................",
    "................",
    "................",
], {"K": (0, 0, 0), "W": (255, 255, 255), "B": (60, 70, 170), "Y": (250, 210, 60)},
    plate=((190, 170, 230), (100, 80, 160)))
APP_OPTIONS = dict(name="MagicDeck", icon=ICON,
                   documents=[("MagicDeck stack", ["deck"])])

FORMAT = 1
GRID = 8
DECK_TYPES = [("MagicDeck stacks", ".deck")]
IMAGE_TYPES = [("Pictures", ".png .gif")]
IMAGE_LIMIT = 768 * 1024
CARD_SIZES = [("Classic Mac (512 x 342)", (512, 342)), ("Small (640 x 400)", (640, 400)),
              ("VGA (640 x 480)", (640, 480)), ("SVGA (800 x 600)", (800, 600)),
              ("XGA (1024 x 768)", (1024, 768))]

BUTTON_STYLES = ("transparent", "opaque", "rectangle", "round", "shadow", "oval",
                 "system", "checkbox", "radio")
FIELD_STYLES = ("rect", "scroll", "transparent", "shadow")
SHAPES = ("rect", "round", "oval", "line", "poly", "pencil", "text", "image")
GRAPHICS = SHAPES
KIND_TITLES = dict(button="Button", field="Field", rect="Rectangle", round="Rounded Rectangle",
                   oval="Oval", line="Line", poly="Polygon", pencil="Pencil Drawing",
                   text="Text", image="Picture")
BASE_NAMES = dict(button="Button", field="Field", rect="Rect", round="Round", oval="Oval",
                  line="Line", poly="Poly", pencil="Pencil", text="Text", image="Picture")
DEFAULT_SIZE = dict(button=(96, 28), field=(160, 80), rect=(100, 60), round=(100, 60),
                    oval=(100, 60), line=(100, 60), poly=(90, 90), pencil=(100, 50),
                    text=(120, 24), image=(100, 80))
PER_CARD = ("text", "hilite", "runs")       # what an object on a background keeps for each card
OBJECT_TOOLS = ("browse", "select", "button", "field", "rect", "round", "oval", "line", "poly",
                "text", "image")
PAINT_TOOLS = ("p_pencil", "p_brush", "p_eraser", "p_spray", "p_fill", "p_line", "p_rect",
               "p_oval", "p_select")
TOOLS = OBJECT_TOOLS + PAINT_TOOLS
TOOL_TITLES = dict(browse="Browse", select="Select", button="Button", field="Field",
                   rect="Rectangle", round="Rounded Rectangle", oval="Oval", line="Line",
                   poly="Polygon", text="Text", image="Picture",
                   p_pencil="Paint: Pencil", p_brush="Paint: Brush", p_eraser="Paint: Eraser",
                   p_spray="Paint: Spray Can", p_fill="Paint: Fill", p_line="Paint: Line",
                   p_rect="Paint: Rectangle", p_oval="Paint: Oval",
                   p_select="Paint: Select Pixels")
BRUSH_SIZES = (1, 2, 3, 4, 6, 8, 12, 16)
EFFECTS = ("none", "wipe left", "wipe right", "wipe up", "wipe down", "push left", "push right",
           "push up", "push down", "iris open", "iris close")
EFFECT_SPEEDS = ("slow", "normal", "fast")
EFFECT_MS = dict(slow=900, normal=500, fast=250)
LAYOUTS = ("left", "right", "top", "bottom", "mid_x", "mid_y", "width", "height", "size",
           "card_x", "card_y", "space_x", "space_y")


def is_paint(tool):
    return tool.startswith("p_")

_POINTER = ("mouse_up", "mouse_down", "mouse_double_click", "mouse_enter", "mouse_leave",
            "mouse_within", "mouse_move", "mouse_drag")
HANDLERS = dict(
    button=_POINTER,
    field=_POINTER + ("open_field", "close_field", "text_change", "key_down"),
    card=("open_card", "close_card", "new_card", "delete_card", "mouse_up", "mouse_down",
          "mouse_double_click", "mouse_move", "mouse_drag", "key_down", "idle"),
    background=("open_background", "close_background", "open_card", "close_card", "new_card",
                "delete_card"),
    stack=("open_stack", "close_stack", "open_card", "close_card", "new_card", "delete_card",
           "key_down", "idle"))
HANDLER_ARGS = dict(mouse_up="x, y", mouse_down="x, y", mouse_double_click="x, y",
                    mouse_within="x, y", mouse_move="x, y", mouse_drag="x, y", key_down="key")

SHARED_NAMES = ("new_card", "delete_card")     # both a message and a command: the command wins
RESERVED = {"me", "target", "play", "stop_sound", "sounds", "effect", "card", "bg", "stack", "cards", "store", "g", "go", "next_card", "prev_card",
            "first_card", "last_card", "back", "new_card", "delete_card", "add_button",
            "add_field", "answer", "ask", "beep", "print", "after", "every", "cancel",
            "pass_message", "send", "random", "math", "time", "__builtins__"}


def is_name(s):
    """A usable object name: a plain Python identifier that no script function owns."""
    return bool(s) and s.isidentifier() and not keyword.iskeyword(s) and s not in RESERVED \
        and not s.startswith("__")


def alias(name):
    """The name a script uses for an object called ``name``."""
    s = re.sub(r"\W", "_", name or "")
    if s and s[0].isdigit():
        s = "_" + s
    return s


def fmt_number(v):
    if isinstance(v, float) and v == int(v) and abs(v) < 1e15:
        v = int(v)
    return str(v)


def to_number(s):
    """The number in ``s`` (an int if it reads as one), or ``s`` itself."""
    if isinstance(s, (int, float)):
        return s
    t = str(s).strip()
    try:
        return int(t)
    except ValueError:
        pass
    try:
        return float(t)
    except ValueError:
        return s


def is_colour(s):
    return bool(re.fullmatch(r"#[0-9a-fA-F]{6}", s or ""))


def wrap_lines(text, measure, width):
    """Break ``text`` into lines no wider than ``width`` (``measure(str) -> px``)."""
    out = []
    width = max(1, width)
    for para in text.split("\n"):
        if not para:
            out.append("")
            continue
        cur = ""
        for word in re.findall(r"\S+\s*", para) or [para]:
            if measure((cur + word).rstrip()) <= width:
                cur += word
                continue
            if cur:
                out.append(cur.rstrip())
                cur = ""
            while measure(word.rstrip()) > width and len(word) > 1:    # a word wider than the box
                k = len(word)
                while k > 1 and measure(word[:k]) > width:
                    k -= 1
                out.append(word[:k])
                word = word[k:]
            cur = word
        out.append(cur.rstrip())
    return out


def scale_ratio(target, source):
    """(zoom, subsample) whole numbers that scale ``source`` pixels to about ``target``."""
    if source <= 0 or target <= 0:
        return 1, 1
    f = Fraction(target, source).limit_denominator(8)
    z, s = f.numerator, f.denominator
    if z > 8:
        z, s = 8, 1
    return max(1, z), max(1, s)


def seg_distance(px, py, ax, ay, bx, by):
    dx, dy = bx - ax, by - ay
    if dx == dy == 0:
        return math.hypot(px - ax, py - ay)
    t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / float(dx * dx + dy * dy)))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))


# ==========================================================================
# Paint layers: a bitmap under the objects of every card and background
# ==========================================================================
_UNPACK = struct.Struct("=I").unpack
_MASKS = {}


def parse_colour(s, default=(0, 0, 0, 255)):
    """"#rrggbb" -> (r, g, b, 255)."""
    if is_colour(s):
        return (int(s[1:3], 16), int(s[3:5], 16), int(s[5:7], 16), 255)
    return default


def pack_rgba(c):
    """A pixel as the one integer the layer stores (0 for every transparent colour)."""
    r, g, b, a = c
    return _UNPACK(bytes((r, g, b, a)))[0] if a else 0


def brush_mask(size):
    """(dx, dy) offsets of a round brush ``size`` pixels across."""
    size = max(1, int(size))
    m = _MASKS.get(size)
    if m is None:
        c, r = (size - 1) / 2.0, size / 2.0
        m = _MASKS[size] = [(i, j) for j in range(size) for i in range(size)
                            if (i - c) ** 2 + (j - c) ** 2 <= r * r]
    return m


def png_encode(w, h, rgba):
    def chunk(tag, data):
        body = tag + data
        return struct.pack(">I", len(data)) + body + struct.pack(">I", zlib.crc32(body) & 0xffffffff)
    stride = w * 4
    raw = b"".join(b"\0" + bytes(rgba[y * stride:(y + 1) * stride]) for y in range(h))
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(raw, 1)) + chunk(b"IEND", b""))


def png_decode(data):
    """(w, h, RGBA bytearray) of an 8-bit RGB or RGBA PNG."""
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError("not a PNG")
    pos, idat, head = 8, [], None
    while pos + 8 <= len(data):
        n, tag = struct.unpack(">I4s", data[pos:pos + 8])
        body = data[pos + 8:pos + 8 + n]
        pos += 12 + n
        if tag == b"IHDR":
            head = struct.unpack(">IIBBBBB", body)
        elif tag == b"IDAT":
            idat.append(body)
        elif tag == b"IEND":
            break
    if head is None or not idat:
        raise ValueError("damaged PNG")
    w, h, depth, ctype, _, _, interlace = head
    if depth != 8 or ctype not in (2, 6) or interlace:
        raise ValueError("unsupported PNG (need 8-bit RGB or RGBA, not interlaced)")
    bpp = 3 if ctype == 2 else 4
    raw = zlib.decompress(b"".join(idat))
    stride = w * bpp
    if len(raw) != h * (stride + 1):
        raise ValueError("damaged PNG")
    out = bytearray(w * h * 4)
    prev = bytearray(stride)
    for y in range(h):
        base = y * (stride + 1)
        kind, row = raw[base], bytearray(raw[base + 1:base + 1 + stride])
        if kind == 1:
            for i in range(bpp, stride):
                row[i] = (row[i] + row[i - bpp]) & 255
        elif kind == 2:
            for i in range(stride):
                row[i] = (row[i] + prev[i]) & 255
        elif kind == 3:
            for i in range(stride):
                left = row[i - bpp] if i >= bpp else 0
                row[i] = (row[i] + (left + prev[i]) // 2) & 255
        elif kind == 4:
            for i in range(stride):
                a = row[i - bpp] if i >= bpp else 0
                b = prev[i]
                c = prev[i - bpp] if i >= bpp else 0
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                row[i] = (row[i] + (a if pa <= pb and pa <= pc else b if pb <= pc else c)) & 255
        elif kind != 0:
            raise ValueError("damaged PNG")
        if bpp == 4:
            out[y * w * 4:(y + 1) * w * 4] = row
        else:
            for x in range(w):
                out[(y * w + x) * 4:(y * w + x) * 4 + 4] = row[x * 3:x * 3 + 3] + b"\xff"
        prev = row
    for i in range(0, len(out), 4):                    # keep "transparent" one colour
        if not out[i + 3]:
            out[i:i + 3] = b"\0\0\0"
    return w, h, out


def constrain_line(x0, y0, x1, y1):
    """Snap the end of a line to the nearest multiple of 45 degrees (Shift)."""
    dx, dy = x1 - x0, y1 - y0
    if abs(dx) > 2 * abs(dy):
        return x1, y0
    if abs(dy) > 2 * abs(dx):
        return x0, y1
    m = max(abs(dx), abs(dy))
    return x0 + (m if dx >= 0 else -m), y0 + (m if dy >= 0 else -m)


def constrain_square(x0, y0, x1, y1):
    """Make the box from (x0, y0) to (x1, y1) square (Shift)."""
    dx, dy = x1 - x0, y1 - y0
    m = max(abs(dx), abs(dy))
    return x0 + (m if dx >= 0 else -m), y0 + (m if dy >= 0 else -m)


class PaintLayer:
    """A transparent RGBA bitmap the size of the card.  Pixels are stored as one
    32-bit integer each (``v``) over a bytearray (``px``); every transparent pixel is
    all zeros so equal colours compare equal."""
    _seq = 0

    def __init__(self, w, h, px=None):
        PaintLayer._seq += 1
        self.uid = PaintLayer._seq
        self.w, self.h = int(w), int(h)
        self.px = px if px is not None else bytearray(self.w * self.h * 4)
        self.v = memoryview(self.px).cast("I")
        self.version = 0                  # bumps on every change (the view caches by it)
        self._snap = self._empty = None

    def touch(self):
        self.version += 1
        self._snap = self._empty = None

    @property
    def empty(self):
        if self._empty is None:
            self._empty = not any(self.px[3::4])
        return self._empty

    def get(self, x, y):
        if 0 <= x < self.w and 0 <= y < self.h:
            i = (y * self.w + x) * 4
            return tuple(self.px[i:i + 4])
        return None

    def _dot(self, x, y, val):
        if 0 <= x < self.w and 0 <= y < self.h:
            self.v[y * self.w + x] = val

    def _span(self, x0, x1, y, val):
        x0, x1 = max(0, x0), min(self.w - 1, x1)
        if 0 <= y < self.h and x0 <= x1:
            self.v[y * self.w + x0:y * self.w + x1 + 1] = array("I", [val]) * (x1 - x0 + 1)

    # ---- drawing -----------------------------------------------------------------
    def stamp(self, x, y, size, rgba, touch=True):
        val = pack_rgba(rgba)
        ox, oy = x - size // 2, y - size // 2
        for i, j in brush_mask(size):
            self._dot(ox + i, oy + j, val)
        if touch:
            self.touch()

    def line(self, x0, y0, x1, y1, size, rgba):
        dx, dy = abs(x1 - x0), -abs(y1 - y0)
        sx, sy = (1 if x0 < x1 else -1), (1 if y0 < y1 else -1)
        err = dx + dy
        while True:
            self.stamp(x0, y0, size, rgba, touch=False)
            if x0 == x1 and y0 == y1:
                break
            e2 = 2 * err
            if e2 >= dy:
                err += dy
                x0 += sx
            if e2 <= dx:
                err += dx
                y0 += sy
        self.touch()

    def fill_rect(self, x0, y0, x1, y1, rgba):
        """Fill the box with corners (x0, y0) and (x1, y1), both included."""
        x0, x1 = sorted((x0, x1))
        y0, y1 = sorted((y0, y1))
        val = pack_rgba(rgba)
        for y in range(max(0, y0), min(self.h - 1, y1) + 1):
            self._span(x0, x1, y, val)
        self.touch()

    def clear_rect(self, x, y, w, h):
        self.fill_rect(x, y, x + w - 1, y + h - 1, (0, 0, 0, 0))

    def rect(self, x0, y0, x1, y1, size, rgba, fill=None):
        x0, x1 = sorted((x0, x1))
        y0, y1 = sorted((y0, y1))
        if fill is not None:
            self.fill_rect(x0, y0, x1, y1, fill)
        for a in ((x0, y0, x1, y0), (x1, y0, x1, y1), (x1, y1, x0, y1), (x0, y1, x0, y0)):
            self.line(*a, size, rgba)

    def oval(self, x0, y0, x1, y1, size, rgba, fill=None):
        x0, x1 = sorted((x0, x1))
        y0, y1 = sorted((y0, y1))
        cx, cy = (x0 + x1) / 2.0, (y0 + y1) / 2.0
        rx, ry = (x1 - x0) / 2.0, (y1 - y0) / 2.0
        if fill is not None and rx > 0 and ry > 0:
            val = pack_rgba(fill)
            for y in range(max(0, y0), min(self.h - 1, y1) + 1):
                t = (y - cy) / ry
                if abs(t) <= 1:
                    half = rx * math.sqrt(1 - t * t)
                    self._span(int(round(cx - half)), int(round(cx + half)), y, val)
        n = max(24, int(2 * (rx + ry)))
        pts = [(int(round(cx + rx * math.cos(2 * math.pi * k / n))),
                int(round(cy + ry * math.sin(2 * math.pi * k / n)))) for k in range(n + 1)]
        for a, b in zip(pts, pts[1:]):
            self.line(*a, *b, size, rgba)
        self.touch()

    def spray(self, x, y, radius, rgba, rng=random, count=14):
        val = pack_rgba(rgba)
        for _ in range(count):
            a, r = rng.random() * 2 * math.pi, radius * math.sqrt(rng.random())
            self._dot(int(round(x + r * math.cos(a))), int(round(y + r * math.sin(a))), val)
        self.touch()

    def flood(self, x, y, rgba):
        """Fill the connected area of one colour around (x, y).  False if nothing changed."""
        w, h, v = self.w, self.h, self.v
        if not (0 <= x < w and 0 <= y < h):
            return False
        new, target = pack_rgba(rgba), v[y * w + x]
        if new == target:
            return False
        stack = [(x, y)]
        while stack:
            x, y = stack.pop()
            base = y * w
            if v[base + x] != target:
                continue
            a = x
            while a > 0 and v[base + a - 1] == target:
                a -= 1
            b = x
            while b < w - 1 and v[base + b + 1] == target:
                b += 1
            v[base + a:base + b + 1] = array("I", [new]) * (b - a + 1)
            for yy in (y - 1, y + 1):
                if 0 <= yy < h:
                    nb, run = yy * w, False
                    for xx in range(a, b + 1):
                        if v[nb + xx] == target:
                            if not run:
                                stack.append((xx, yy))
                                run = True
                        else:
                            run = False
        self.touch()
        return True

    # ---- pieces and copies ----------------------------------------------------------------
    def crop(self, x, y, w, h):
        """A new layer holding the pixels of the box, or None if it lies outside."""
        x0, y0 = max(0, x), max(0, y)
        x1, y1 = min(self.w, x + w), min(self.h, y + h)
        if x1 <= x0 or y1 <= y0:
            return None
        out = PaintLayer(x1 - x0, y1 - y0)
        for r in range(y1 - y0):
            src = ((y0 + r) * self.w + x0) * 4
            out.px[r * out.w * 4:(r + 1) * out.w * 4] = self.px[src:src + out.w * 4]
        return out

    def paste(self, src, x, y):
        """Lay ``src`` on this layer at (x, y); its transparent pixels leave this one alone."""
        for r in range(src.h):
            yy = y + r
            if not 0 <= yy < self.h:
                continue
            for c in range(src.w):
                s = src.v[r * src.w + c]
                if s and 0 <= x + c < self.w:
                    self.v[yy * self.w + x + c] = s
        self.touch()

    def copy(self):
        return PaintLayer(self.w, self.h, bytearray(self.px))

    def fit(self, w, h):
        """This layer cut or padded to a new card size."""
        if (w, h) == (self.w, self.h):
            return self
        out = PaintLayer(w, h)
        cw = min(w, self.w)
        for r in range(min(h, self.h)):
            out.px[r * w * 4:r * w * 4 + cw * 4] = self.px[r * self.w * 4:r * self.w * 4 + cw * 4]
        return out

    # ---- files and undo ---------------------------------------------------------------------
    def png_b64(self):
        return base64.b64encode(png_encode(self.w, self.h, self.px)).decode("ascii")

    def to_dict(self, undo=False):
        if undo:                       # an in-memory snapshot: compressed bytes, cached until changed
            if self._snap is None:
                self._snap = zlib.compress(bytes(self.px), 1)
            return dict(w=self.w, h=self.h, z=self._snap)
        return dict(w=self.w, h=self.h, png=self.png_b64())

    @classmethod
    def from_dict(cls, dd):
        if "z" in dd:
            return cls(dd["w"], dd["h"], bytearray(zlib.decompress(dd["z"])))
        w, h, px = png_decode(base64.b64decode(dd["png"]))
        return cls(w, h, px)


def load_layer(dd):
    """A PaintLayer from saved data (None when there is none); bad data is an error."""
    if not dd:
        return None
    try:
        return PaintLayer.from_dict(dd)
    except (zlib.error, struct.error, KeyError, TypeError) as ex:
        raise ValueError("a paint layer is damaged (%s)" % ex)


# ==========================================================================
# Sounds (WAV files kept inside the stack)
# ==========================================================================
SOUND_LIMIT = 3 * 1024 * 1024          # bytes of one sound: they are saved inside the stack
SOUND_TYPES = [("WAV sounds", ".wav")]


def wav_info(raw):
    """Facts about WAV file contents (``channels``, ``width``, ``rate``, ``frames``, ``ms``);
    ValueError if it isn't a WAV file the system's players can be expected to play."""
    try:
        with wave.open(io.BytesIO(raw), "rb") as w:
            channels, width, rate, frames = (w.getnchannels(), w.getsampwidth(),
                                             w.getframerate(), w.getnframes())
            plain = w.getcomptype() == "NONE"
    except (wave.Error, EOFError, struct.error, ValueError):
        raise ValueError("that isn't a WAV sound file")
    if not plain or rate <= 0 or frames <= 0 or channels <= 0:
        raise ValueError("that WAV file is empty or compressed (use plain PCM)")
    return dict(channels=channels, width=width, rate=rate, frames=frames,
                ms=int(frames * 1000.0 / rate))


def check_sound(raw):
    """ValueError unless ``raw`` is a WAV file small enough to keep in a stack."""
    if len(raw) > SOUND_LIMIT:
        raise ValueError("that sound is %d KB; the limit is %d KB because sounds are saved "
                         "inside the stack" % (len(raw) // 1024, SOUND_LIMIT // 1024))
    return wav_info(raw)


def synth_wav(notes, rate=22050):
    """WAV file contents for ``notes`` = ``[(frequency in Hz, milliseconds)]`` played one
    after another, each starting sharply and fading out."""
    samples = []
    for freq, ms in notes:
        n = max(1, int(rate * ms / 1000.0))
        attack = max(1, int(rate * 0.004))
        for i in range(n):
            env = (1.0 - i / float(n)) ** 2 * min(1.0, i / float(attack))
            samples.append(int(12000 * env * math.sin(2 * math.pi * freq * i / rate)))
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes(struct.pack("<%dh" % len(samples), *samples))
    return buf.getvalue()


def player_command(platform, path, which=shutil.which):
    """The command that plays the file ``path`` on this system, or None."""
    if platform == "darwin":
        return ["afplay", path] if which("afplay") else None
    if platform.startswith("linux"):
        for exe, args in (("paplay", []), ("aplay", ["-q"]), ("play", ["-q"]),
                          ("ffplay", ["-nodisp", "-autoexit", "-loglevel", "quiet"])):
            if which(exe):
                return [exe] + args + [path]
    return None


class SoundPlayer:
    """Plays WAV data with the system's own player (afplay, paplay / aplay, winsound)."""

    def __init__(self, platform=sys.platform, which=shutil.which):
        self.platform, self.which = platform, which
        self.proc = None
        self.dir = None

    def path_for(self, data):
        """A temporary file holding ``data`` (made once per distinct sound)."""
        if self.dir is None:
            self.dir = tempfile.mkdtemp(prefix="magicdeck-sounds-")
        path = os.path.join(self.dir, hashlib.sha1(data).hexdigest()[:16] + ".wav")
        if not os.path.exists(path):
            with open(path, "wb") as f:
                f.write(data)
        return path

    def play(self, data):
        """Start the sound (ending any still playing); True if something is playing."""
        self.stop()
        path = self.path_for(data)
        if self.platform == "win32":
            try:
                import winsound
                winsound.PlaySound(path, winsound.SND_FILENAME | winsound.SND_ASYNC)
                self.proc = "winsound"
                return True
            except Exception:
                return False
        cmd = player_command(self.platform, path, self.which)
        if cmd is None:
            return False
        try:
            self.proc = subprocess.Popen(cmd, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL,
                                         stderr=subprocess.DEVNULL)
        except OSError:
            self.proc = None
            return False
        return True

    def stop(self):
        proc, self.proc = self.proc, None
        if proc == "winsound":
            try:
                import winsound
                winsound.PlaySound(None, winsound.SND_PURGE)
            except Exception:
                pass
        elif proc is not None and proc.poll() is None:
            try:
                proc.terminate()
            except OSError:
                pass

    def cleanup(self):
        """Stop, and delete the temporary files."""
        self.stop()
        if self.dir:
            shutil.rmtree(self.dir, ignore_errors=True)
            self.dir = None


# ==========================================================================
# The stack: parts, cards, backgrounds
# ==========================================================================
def default_props(kind):
    if kind == "button":
        return dict(text="Button", style="round", hilite=False, enabled=True, show_name=True,
                    size=12, bold=False, italic=False, underline=False, font="", back="", fore="",
                    group="", icon="", icon_pos="left")
    if kind == "field":
        return dict(text="", style="rect", locked=False, size=12, bold=False, italic=False,
                    underline=False, font="", align="left", back="", fore="", runs=[])
    if kind in ("rect", "round", "oval"):
        return dict(fill="", outline="#000000", width=1)
    if kind == "line":
        return dict(outline="#000000", width=2, pts=[0.0, 0.0, 1.0, 1.0], arrow="")
    if kind == "poly":
        return dict(fill="", outline="#000000", width=1, closed=True,
                    pts=[0.5, 0.0, 1.0, 0.38, 0.81, 1.0, 0.19, 1.0, 0.0, 0.38])
    if kind == "pencil":
        return dict(outline="#000000", width=2, pts=[0.0, 0.5, 1.0, 0.5])
    if kind == "text":
        return dict(text="Text", size=16, bold=False, italic=False, underline=False, font="",
                    fore="#000000", align="left")
    if kind == "image":
        return dict(data="", stretch=True)
    raise ValueError("unknown kind %r" % kind)


class Part:
    """A button, field or graphic.  Geometry is in card pixels; ``p`` holds the
    kind-specific properties (see ``default_props``)."""

    def __init__(self, kind, pid, name, x=0, y=0, w=None, h=None, **props):
        dw, dh = DEFAULT_SIZE[kind]
        self.kind, self.id, self.name = kind, pid, name
        self.x, self.y = int(x), int(y)
        self.w, self.h = int(w or dw), int(h or dh)
        self.visible = True
        self.script = ""
        self.p = default_props(kind)
        self.p.update(props)

    @property
    def is_graphic(self):
        return self.kind in GRAPHICS

    @property
    def clickable(self):
        return self.kind in ("button", "field")

    @property
    def rect(self):
        return self.x, self.y, self.x + self.w, self.y + self.h

    def points(self):
        """Absolute points of a line, polygon or pencil drawing."""
        pts = self.p.get("pts", [])
        return [(self.x + pts[i] * self.w, self.y + pts[i + 1] * self.h)
                for i in range(0, len(pts) - 1, 2)]

    def hit(self, px, py, slop=0):
        if self.kind in ("line", "pencil"):
            pts = self.points()
            reach = max(slop, self.p.get("width", 1) / 2.0 + 3)
            return any(seg_distance(px, py, *a, *b) <= reach for a, b in zip(pts, pts[1:]))
        x1, y1, x2, y2 = self.rect
        return x1 - slop <= px <= x2 + slop and y1 - slop <= py <= y2 + slop

    def to_dict(self):
        return dict(kind=self.kind, id=self.id, name=self.name, x=self.x, y=self.y, w=self.w,
                    h=self.h, visible=self.visible, script=self.script, p=copy.deepcopy(self.p))

    @classmethod
    def from_dict(cls, dd):
        part = cls(dd["kind"], dd["id"], dd["name"], dd.get("x", 0), dd.get("y", 0),
                   dd.get("w"), dd.get("h"))
        part.visible = dd.get("visible", True)
        part.script = dd.get("script", "")
        part.p.update(dd.get("p", {}))
        return part

    def __repr__(self):
        return "<%s %s #%d>" % (self.kind, self.name, self.id)


class Background:
    def __init__(self, bid, name="Background", color="#ffffff"):
        self.id, self.name, self.color = bid, name, color
        self.script = ""
        self.parts = []
        self.paint = None         # a PaintLayer once something has been painted

    def to_dict(self, undo=False):
        dd = dict(id=self.id, name=self.name, color=self.color, script=self.script,
                  parts=[p.to_dict() for p in self.parts])
        if self.paint is not None and not self.paint.empty:
            dd["paint"] = self.paint.to_dict(undo)
        return dd

    @classmethod
    def from_dict(cls, dd):
        bg = cls(dd["id"], dd.get("name", "Background"), dd.get("color", "#ffffff"))
        bg.script = dd.get("script", "")
        bg.parts = [Part.from_dict(p) for p in dd.get("parts", [])]
        bg.paint = load_layer(dd.get("paint"))
        return bg


class Card:
    def __init__(self, cid, bg, name=""):
        self.id, self.bg, self.name = cid, bg, name
        self.script = ""
        self.parts = []
        self.data = {}            # background part id -> {"text":..., "hilite":...} for this card
        self.paint = None         # this card's own PaintLayer
        self.effect, self.effect_speed = "none", "normal"     # shown when arriving on the card

    @property
    def color(self):
        return self.bg.color

    def all_parts(self):
        """Every object showing on the card, bottom to top."""
        return list(self.bg.parts) + list(self.parts)

    def on_background(self, part):
        return any(p is part for p in self.bg.parts)

    def get(self, part, key):
        if key in PER_CARD and self.on_background(part):
            held = self.data.get(part.id)
            if held is not None and key in held:
                return held[key]
        return part.p.get(key, "" if key == "text" else [] if key == "runs" else False)

    def set(self, part, key, value):
        if key in PER_CARD and self.on_background(part):
            self.data.setdefault(part.id, {})[key] = value
        else:
            part.p[key] = value

    def find(self, name):
        for p in reversed(self.all_parts()):
            if p.name == name or alias(p.name) == name:
                return p
        return None

    def to_dict(self, undo=False):
        dd = dict(id=self.id, name=self.name, bg=self.bg.id, script=self.script,
                  parts=[p.to_dict() for p in self.parts],
                  data={str(k): v for k, v in self.data.items()})
        if self.effect != "none":
            dd.update(effect=self.effect, effect_speed=self.effect_speed)
        if self.paint is not None and not self.paint.empty:
            dd["paint"] = self.paint.to_dict(undo)
        return dd


class Stack:
    def __init__(self, name="Untitled", size=(640, 400)):
        self.id = 0
        self.uid = uuid.uuid4().hex          # tells a stack's own cards from another's when pasting
        self.name = name
        self.w, self.h = size
        self.script = ""
        self.store = {}
        self.sounds = {}                  # name -> base64 WAV file contents
        self.next_id = 1
        bg = Background(self.new_id())
        self.backgrounds = [bg]
        self.cards = [Card(self.new_id(), bg)]

    def new_id(self):
        self.next_id += 1
        return self.next_id - 1

    # ---- cards ----------------------------------------------------------
    def new_card(self, after=None, bg=None, name=""):
        """Add a card after card ``after`` (default: the last) on background ``bg``."""
        if bg is None:
            bg = after.bg if after is not None else self.backgrounds[-1]
        card = Card(self.new_id(), bg, name)
        i = self.cards.index(after) + 1 if after is not None else len(self.cards)
        self.cards.insert(i, card)
        return card

    def new_background(self, name="Background", color="#ffffff"):
        bg = Background(self.new_id(), name, color)
        self.backgrounds.append(bg)
        return bg

    def delete_card(self, card):
        if len(self.cards) <= 1:
            raise ValueError("a stack needs at least one card")
        self.cards.remove(card)
        if not any(c.bg is card.bg for c in self.cards):       # nobody uses the background now
            self.backgrounds.remove(card.bg)

    def number(self, card):
        return self.cards.index(card) + 1

    def move_cards(self, cards, index):
        """Move ``cards`` (kept in their present order) to just before the card now at
        position ``index`` (``len(cards)`` means the end)."""
        moving = [c for c in self.cards if c in cards]
        if not moving:
            return
        index = max(0, min(index, len(self.cards)))
        index -= sum(1 for c in self.cards[:index] if c in moving)
        rest = [c for c in self.cards if c not in moving]
        self.cards[:] = rest[:index] + moving + rest[index:]

    def set_background(self, card, bg):
        """Put ``card`` on another of the stack's backgrounds (an unused one is dropped)."""
        if bg not in self.backgrounds:
            raise ValueError("that background isn't in this stack")
        old = card.bg
        if old is bg:
            return
        for part in old.parts:                       # the old background's per-card text
            card.data.pop(part.id, None)
        card.bg = bg
        if not any(c.bg is old for c in self.cards):
            self.backgrounds.remove(old)

    # ---- copying cards and backgrounds, within a stack or between stacks ---------------------
    def export_cards(self, cards):
        """Plain data for ``cards`` and the backgrounds they use (for the clipboard)."""
        bgs = []
        for c in cards:
            if c.bg not in bgs:
                bgs.append(c.bg)
        return dict(magicdeck_clip="cards", stack=self.uid, w=self.w, h=self.h,
                    backgrounds=[b.to_dict() for b in bgs], cards=[c.to_dict() for c in cards])

    def export_background(self, bg):
        return dict(magicdeck_clip="background", stack=self.uid, w=self.w, h=self.h,
                    background=bg.to_dict())

    def _clone_background(self, dd):
        """A Background built from saved data, with ids of this stack's own."""
        bg = Background.from_dict(dd)
        bg.id = self.new_id()
        idmap = {}
        for part in bg.parts:
            old, part.id = part.id, self.new_id()
            idmap[old] = part.id
        return bg, idmap

    def import_background(self, payload):
        """Add a copy of a copied background; returns it."""
        try:
            if payload.get("magicdeck_clip") != "background":
                raise ValueError("that isn't a copied background")
            bg, _ = self._clone_background(payload["background"])
        except (KeyError, TypeError, AttributeError) as ex:
            raise ValueError("the copied background is damaged (%s)" % ex)
        self.backgrounds.append(bg)
        self.fit_paint()
        return bg

    def import_cards(self, payload, after=None):
        """Add copies of copied cards after ``after`` (default: at the end); returns them.
        Cards copied from this very stack stay on their own backgrounds; cards from
        another stack bring copies of theirs."""
        try:
            if payload.get("magicdeck_clip") != "cards":
                raise ValueError("those aren't copied cards")
            known = {b.id: b for b in self.backgrounds}
            same = payload.get("stack") == self.uid
            made = {}
            for bd in payload["backgrounds"]:
                if same and bd["id"] in known:
                    made[bd["id"]] = (known[bd["id"]], None)
                else:
                    bg, idmap = self._clone_background(bd)
                    self.backgrounds.append(bg)
                    made[bd["id"]] = (bg, idmap)
            out = []
            for cd in payload["cards"]:
                bg, idmap = made[cd["bg"]]
                card = Card(self.new_id(), bg, cd.get("name", ""))
                card.script = cd.get("script", "")
                card.effect = cd.get("effect", "none")
                card.effect_speed = cd.get("effect_speed", "normal")
                card.paint = load_layer(cd.get("paint"))
                for pd in cd.get("parts", []):
                    part = Part.from_dict(pd)
                    part.id = self.new_id()
                    card.parts.append(part)
                data = {int(k): v for k, v in cd.get("data", {}).items()}
                card.data = {(idmap.get(k, k) if idmap else k): v for k, v in data.items()}
                i = self.cards.index(after) + 1 if after in self.cards else len(self.cards)
                self.cards.insert(i, card)
                after = card
                out.append(card)
        except (KeyError, TypeError, AttributeError) as ex:
            raise ValueError("the copied cards are damaged (%s)" % ex)
        self.fit_paint()
        return out

    def find_card(self, where, current=None):
        """The card for a number (from 1), name, "next"/"prev"/"first"/"last", or card."""
        if isinstance(where, Card):
            return where if where in self.cards else None
        n = len(self.cards)
        if isinstance(where, bool):
            return None
        if isinstance(where, (int, float)):
            i = int(where)
            return self.cards[i - 1] if 1 <= i <= n else None
        if isinstance(where, str):
            w = where.strip().lower()
            cur = self.cards.index(current) if current in self.cards else 0
            if w == "next":
                return self.cards[(cur + 1) % n]
            if w in ("prev", "previous"):
                return self.cards[(cur - 1) % n]
            if w == "first":
                return self.cards[0]
            if w == "last":
                return self.cards[-1]
            for c in self.cards:
                if c.name.lower() == w:
                    return c
            if w.isdigit():
                return self.find_card(int(w))
        return None

    # ---- sounds ------------------------------------------------------------
    def add_sound(self, name, raw):
        """Keep WAV file contents ``raw`` as the sound ``name`` (replacing one of that name)."""
        name = (name or "").strip()
        if not name:
            raise ValueError("a sound needs a name")
        info = check_sound(raw)
        self.sounds[name] = base64.b64encode(raw).decode("ascii")
        return info

    def sound_bytes(self, name):
        return base64.b64decode(self.sounds[name])

    def sound_info(self, name):
        info = wav_info(self.sound_bytes(name))
        info["bytes"] = len(self.sound_bytes(name))
        return info

    def rename_sound(self, old, new):
        new = (new or "").strip()
        if not new:
            raise ValueError("a sound needs a name")
        if new != old and new in self.sounds:
            raise ValueError("there is already a sound called “%s”" % new)
        self.sounds = {(new if k == old else k): v for k, v in self.sounds.items()}

    def unique_sound_name(self, base):
        base = (base or "Sound").strip() or "Sound"
        name, i = base, 2
        while name in self.sounds:
            name = "%s %d" % (base, i)
            i += 1
        return name

    def find_owner(self, oid):
        """The stack, background, card or part with id ``oid`` (None if there isn't one)."""
        if oid == 0:
            return self
        for b in self.backgrounds:
            if b.id == oid:
                return b
            for p in b.parts:
                if p.id == oid:
                    return p
        for c in self.cards:
            if c.id == oid:
                return c
            for p in c.parts:
                if p.id == oid:
                    return p
        return None

    def card_of(self, part):
        for c in self.cards:
            if any(p is part for p in c.parts) or c.on_background(part):
                return c
        return None

    # ---- parts ----------------------------------------------------------
    def unique_name(self, kind, card):
        taken = {p.name for p in card.all_parts()}
        i = 1
        while "%s%d" % (BASE_NAMES[kind], i) in taken:
            i += 1
        return "%s%d" % (BASE_NAMES[kind], i)

    def make_part(self, kind, card, x=0, y=0, w=None, h=None, background=False, name=None,
                  **props):
        """Create a part and put it on top of the card's (or its background's) objects."""
        part = Part(kind, self.new_id(), name or self.unique_name(kind, card), x, y, w, h,
                    **props)
        (card.bg.parts if background else card.parts).append(part)
        return part

    def remove_part(self, part):
        for c in self.cards:
            for lst in (c.parts, c.bg.parts):
                for i, p in enumerate(lst):
                    if p is part:
                        del lst[i]
                        return True
        return False

    # ---- files ----------------------------------------------------------
    def to_dict(self, undo=False):
        """The stack as plain data.  ``undo=True`` makes a quick in-memory snapshot (paint
        layers kept compressed rather than as PNG); only ``save`` needs the default."""
        dd = dict(magicdeck=FORMAT, uid=self.uid, name=self.name, w=self.w, h=self.h,
                  script=self.script, store=copy.deepcopy(self.store), next_id=self.next_id,
                  backgrounds=[b.to_dict(undo) for b in self.backgrounds],
                  cards=[c.to_dict(undo) for c in self.cards])
        if self.sounds:
            dd["sounds"] = dict(self.sounds)
        return dd

    @classmethod
    def from_dict(cls, dd):
        if not isinstance(dd, dict) or "cards" not in dd or "backgrounds" not in dd:
            raise ValueError("not a MagicDeck stack")
        if dd.get("magicdeck", 1) > FORMAT:
            raise ValueError("this stack was made by a newer MagicDeck")
        st = cls.__new__(cls)
        st.id = 0
        st.uid = dd.get("uid") or uuid.uuid4().hex
        st.name = dd.get("name", "Untitled")
        st.w, st.h = int(dd.get("w", 640)), int(dd.get("h", 400))
        st.script = dd.get("script", "")
        st.store = dd.get("store", {})
        st.sounds = {}
        for name, data in (dd.get("sounds") or {}).items():
            try:
                wav_info(base64.b64decode(data))
            except (ValueError, TypeError) as ex:
                raise ValueError("the sound “%s” is damaged (%s)" % (name, ex))
            st.sounds[str(name)] = data
        st.backgrounds = [Background.from_dict(b) for b in dd["backgrounds"]]
        by_id = {b.id: b for b in st.backgrounds}
        st.cards = []
        for cd in dd["cards"]:
            bg = by_id.get(cd.get("bg"))
            if bg is None:
                raise ValueError("a card has no background")
            c = Card(cd["id"], bg, cd.get("name", ""))
            c.script = cd.get("script", "")
            c.parts = [Part.from_dict(p) for p in cd.get("parts", [])]
            c.data = {int(k): v for k, v in cd.get("data", {}).items()}
            c.effect = cd.get("effect", "none")
            c.effect_speed = cd.get("effect_speed", "normal")
            c.paint = load_layer(cd.get("paint"))
            st.cards.append(c)
        if not st.cards:
            raise ValueError("a stack needs at least one card")
        top = [st.name and 0] + [o.id for b in st.backgrounds for o in [b] + b.parts]
        top += [c.id for c in st.cards] + [p.id for c in st.cards for p in c.parts]
        st.next_id = max(int(dd.get("next_id", 1)), max(top) + 1)
        st.fit_paint()
        return st

    # ---- paint layers ---------------------------------------------------------
    def fit_paint(self):
        """Make every paint layer the size of the cards (after loading or resizing)."""
        for o in list(self.backgrounds) + list(self.cards):
            if o.paint is not None:
                o.paint = o.paint.fit(self.w, self.h)

    def layer(self, owner, create=False):
        """The PaintLayer of a card or background (made on request)."""
        if owner.paint is None and create:
            owner.paint = PaintLayer(self.w, self.h)
        elif owner.paint is not None and (owner.paint.w, owner.paint.h) != (self.w, self.h):
            owner.paint = owner.paint.fit(self.w, self.h)
        return owner.paint

    def save(self, path):
        data = json.dumps(self.to_dict(), indent=1)
        tmp = path + ".tmp"
        with open(tmp, "w", encoding="utf-8") as fh:
            fh.write(data)
        os.replace(tmp, path)

    @classmethod
    def load(cls, path):
        with open(path, encoding="utf-8") as fh:
            return cls.from_dict(json.load(fh))

    def scripts_digest(self):
        """A fingerprint of every script in the stack ("" when there are none)."""
        scripts = [self.script] + [o.script for b in self.backgrounds for o in [b] + b.parts]
        scripts += [o.script for c in self.cards for o in [c] + c.parts]
        scripts = [s for s in scripts if s.strip()]
        if not scripts:
            return ""
        return hashlib.sha256("\0".join(scripts).encode("utf-8")).hexdigest()


# ==========================================================================
# Scripts
# ==========================================================================
class Host:
    """What the script engine needs from the program around it.  The window
    implements it; this base class does nothing (and is what the tests use)."""

    def refresh(self): pass
    def card_changed(self, old=None, effect=None): pass
    def changed(self): pass
    def alert(self, message, buttons): return buttons[0]
    def ask(self, prompt, default): return None
    def beep(self): pass
    def log(self, text): pass
    def script_error(self, owner, message, line): pass
    def schedule(self, ms, fn): return None
    def cancel(self, handle): pass
    def focus(self, part): pass
    def debug_pause(self, info): return "continue"
    def play_sound(self, name, data): pass
    def stop_sound(self): pass


class Scope:
    """One object's compiled script and the names it runs in."""

    def __init__(self, source):
        self.source = source
        self.ns = {}
        self.defined = set()
        self.handlers = {}
        self.names = set()
        self.broken = False


class PartRef:
    """How scripts see a button, field or graphic."""
    __slots__ = ("_e", "_p", "_c")
    _GEOM = dict(left="x", top="y", width="w", height="h")

    def __init__(self, engine, part, card=None):
        object.__setattr__(self, "_e", engine)
        object.__setattr__(self, "_p", part)
        object.__setattr__(self, "_c", card)

    @property
    def _card(self):
        return self._c or self._e.card

    def _target(self):
        return self._p

    def __getattr__(self, n):
        p, card = self._p, self._card
        if n in self._GEOM:
            return getattr(p, self._GEOM[n])
        if n == "right":
            return p.x + p.w
        if n == "bottom":
            return p.y + p.h
        if n in ("name", "id", "kind", "visible", "script"):
            return getattr(p, n)
        if n == "text":
            return card.get(p, "text")
        if n == "value":
            return to_number(card.get(p, "text"))
        if n in ("hilite", "checked"):
            return bool(card.get(p, "hilite"))
        if n == "lines":
            return card.get(p, "text").split("\n")
        if n == "runs":
            return copy.deepcopy(card.get(p, "runs"))
        if n == "icon":
            return bool(p.p.get("icon"))
        if n in p.p:
            return p.p[n]
        raise AttributeError("%s %s has no property %r" % (p.kind, p.name, n))

    def __setattr__(self, n, v):
        e, p, card = self._e, self._p, self._card
        if n in self._GEOM:
            setattr(p, self._GEOM[n], int(v))
        elif n in ("name", "script"):
            if n == "name" and not is_name(v):
                raise ValueError("%r is not a usable name" % (v,))
            setattr(p, n, str(v))
        elif n == "visible":
            p.visible = bool(v)
        elif n == "text":
            card.set(p, "text", str(v))
        elif n == "value":
            card.set(p, "text", fmt_number(v) if isinstance(v, (int, float)) else str(v))
        elif n in ("hilite", "checked"):
            e.set_hilite(card, p, bool(v))
        elif n == "lines":
            card.set(p, "text", "\n".join(str(s) for s in v))
        elif n == "icon" and "icon" in p.p:
            p.p["icon"] = load_icon_data(v)
        elif n in p.p and n not in ("pts", "data", "runs", "icon"):
            old = p.p[n]
            p.p[n] = type(old)(v) if isinstance(old, (bool, int, float)) and v != "" else v
        else:
            raise AttributeError("%s %s has no property %r" % (p.kind, p.name, n))
        e.touch()

    # ---- methods ------------------------------------------------------------
    def show(self):
        self.visible = True

    def hide(self):
        self.visible = False

    def click(self):
        self._e.click_part(self._card, self._p)

    def move(self, dx, dy):
        self._p.x += int(dx)
        self._p.y += int(dy)
        self._e.touch()

    def move_to(self, x, y):
        self._p.x, self._p.y = int(x), int(y)
        self._e.touch()

    def append(self, s):
        self.text = self.text + str(s)

    def style_range(self, start, end, **change):
        """Style characters ``start``..``end`` (from 0) of a field: ``bold=True``,
        ``size=18``, ``fore="#c02020"``, ``underline=True``, ``italic``, ``font="Times"``;
        a value of ``None`` goes back to the field's own setting."""
        p, card = self._p, self._card
        if p.kind != "field":
            raise AttributeError("only fields can have styled text")
        bad = [k for k in change if k not in STYLE_KEYS]
        if bad:
            raise ValueError("style options are %s, not %s" % (", ".join(STYLE_KEYS), bad[0]))
        change = {k: (v if v is None else STYLE_TYPES[k](v)) for k, v in change.items()}
        text = card.get(p, "text")
        card.set(p, "runs", apply_style(card.get(p, "runs"), int(start), int(end), change,
                                        len(text)))
        self._e.touch()

    def plain(self):
        """Take all the styling off a field's text."""
        self._card.set(self._p, "runs", [])
        self._e.touch()

    def clear(self):
        self.text = ""

    def focus(self):
        self._e.host.focus(self._p)

    def to_front(self):
        self._e.restack(self._p, True)

    def to_back(self):
        self._e.restack(self._p, False)

    def delete(self):
        self._e.stack.remove_part(self._p)
        self._e.touch()

    def __eq__(self, other):
        return isinstance(other, PartRef) and other._p is self._p

    def __hash__(self):
        return id(self._p)

    def __repr__(self):
        return "<%s %s>" % (self._p.kind, self._p.name)


class _Named:
    """Mixin: ``obj.Name`` finds an object by name on a card or background."""

    def _find(self, n):
        raise NotImplementedError

    def __getattr__(self, n):
        if n.startswith("_"):
            raise AttributeError(n)
        found = self._find(n)
        if found is None:
            raise AttributeError("no object called %r" % n)
        return found


class CardRef(_Named):
    """A card as scripts see it; with no card given, whichever is showing now."""

    def __init__(self, engine, card=None):
        self.__dict__.update(_e=engine, _c=card)

    @property
    def _card(self):
        return self._c or self._e.card

    def _target(self):
        return self._card

    def _find(self, n):
        part = self._card.find(n)
        return PartRef(self._e, part, self._c) if part is not None else None

    @property
    def name(self):
        return self._card.name

    @name.setter
    def name(self, v):
        self._card.name = str(v)
        self._e.touch()

    @property
    def number(self):
        return self._e.stack.number(self._card)

    @property
    def parts(self):
        return [PartRef(self._e, p, self._c) for p in self._card.all_parts()]

    @property
    def script(self):
        return self._card.script

    @script.setter
    def script(self, v):
        self._card.script = str(v)

    def go(self):
        self._e.go(self._card)

    def clear_paint(self):
        """Erase this card's paint layer."""
        self._card.paint = None
        self._e.touch()

    def __eq__(self, other):
        return isinstance(other, CardRef) and other._card is self._card

    def __hash__(self):
        return id(self._card)

    def __repr__(self):
        return "<card %d %r>" % (self.number, self._card.name)


class BgRef(_Named):
    def __init__(self, engine):
        self.__dict__.update(_e=engine)

    @property
    def _bg(self):
        return self._e.card.bg

    def _target(self):
        return self._bg

    def _find(self, n):
        for p in reversed(self._bg.parts):
            if p.name == n or alias(p.name) == n:
                return PartRef(self._e, p)
        return None

    @property
    def name(self):
        return self._bg.name

    @name.setter
    def name(self, v):
        self._bg.name = str(v)

    @property
    def color(self):
        return self._bg.color

    @color.setter
    def color(self, v):
        self._bg.color = str(v)
        self._e.touch()

    def clear_paint(self):
        """Erase the background's paint layer."""
        self._bg.paint = None
        self._e.touch()


class StackRef:
    def __init__(self, engine):
        self.__dict__["_e"] = engine

    def _target(self):
        return self._e.stack

    @property
    def name(self):
        return self._e.stack.name

    @property
    def width(self):
        return self._e.stack.w

    @property
    def height(self):
        return self._e.stack.h

    @property
    def count(self):
        return len(self._e.stack.cards)

    @property
    def store(self):
        return self._e.stack.store


class Cards:
    """``cards["Home"]`` or ``cards[3]`` (numbers count from 1)."""

    def __init__(self, engine):
        self._e = engine

    def __getitem__(self, where):
        c = self._e.stack.find_card(where, self._e.card)
        if c is None:
            raise KeyError("no card %r" % (where,))
        return CardRef(self._e, c)

    def __len__(self):
        return len(self._e.stack.cards)

    def __iter__(self):
        return (CardRef(self._e, c) for c in list(self._e.stack.cards))

    def __contains__(self, where):
        return self._e.stack.find_card(where, self._e.card) is not None


class Engine:
    """Runs a stack's scripts: compiles them, delivers messages up the chain
    (object -> card -> background -> stack) and offers the scripts their API."""

    MAX_DEPTH = 40

    def __init__(self, stack, host=None, enabled=True):
        self.stack = stack
        self.host = host or Host()
        self.enabled = enabled
        self.card = stack.cards[0]
        self.history = []
        self.g = SimpleNamespace()
        self.scopes = {}
        self.timers = {}
        self.depth = 0
        self.dirty = False
        self.pending_effect = None
        self.last_return = None
        self.dbg = Debugger(self)
        self._removing = set()
        self._targets = []
        self._ctx = []
        self._seq = 0
        self._cards, self._bg, self._stack_ref = Cards(self), BgRef(self), StackRef(self)
        self._card_ref = CardRef(self)
        self.api = self._build_api()

    # ---- the names a script starts with --------------------------------------
    def _build_api(self):
        e = self
        return dict(
            card=self._card_ref, bg=self._bg, stack=self._stack_ref, cards=self._cards, g=self.g,
            go=e.go_to, next_card=lambda **kw: e.go_to("next", **kw),
            prev_card=lambda **kw: e.go_to("prev", **kw),
            first_card=lambda **kw: e.go_to("first", **kw),
            last_card=lambda **kw: e.go_to("last", **kw), back=e.back, effect=e.set_effect,
            new_card=e.api_new_card, delete_card=e.api_delete_card, add_button=e.add_button,
            add_field=e.add_field, answer=e.answer, ask=e.ask, beep=lambda: e.host.beep(),
            print=e.print, after=e.after, every=e.every, cancel=e.cancel,
            play=e.play, stop_sound=lambda: e.host.stop_sound(), sounds=lambda: sorted(e.stack.sounds),
            pass_message=e.pass_message, send=e.send_to, random=random, math=math, time=time)

    @property
    def store(self):
        return self.stack.store

    def rebind(self, stack, card_index=0):
        """Use another stack (after Undo, say): scripts are compiled afresh."""
        self.stack = stack
        self.card = stack.cards[max(0, min(card_index, len(stack.cards) - 1))]
        self.scopes.clear()
        self.history.clear()

    def touch(self):
        self.dirty = True

    # ---- compiling -------------------------------------------------------------
    def _owners_chain(self, owner):
        if isinstance(owner, Part):
            return [owner, self.card, self.card.bg, self.stack]
        if isinstance(owner, Card):
            return [owner, owner.bg, self.stack]
        if isinstance(owner, Background):
            return [owner, self.stack]
        return [owner]

    @staticmethod
    def kind_of(owner):
        if isinstance(owner, Part):
            return owner.kind
        return "card" if isinstance(owner, Card) else \
            "background" if isinstance(owner, Background) else "stack"

    def label(self, owner):
        k = self.kind_of(owner)
        nm = getattr(owner, "name", "") or ""
        return "%s %s" % (k, "\"%s\"" % nm if nm else "")

    def scope(self, owner):
        sc = self.scopes.get(owner.id)
        if sc is None or sc.source != owner.script:
            sc = self._compile(owner)
        return sc

    def _compile(self, owner):
        sc = Scope(owner.script)
        self.scopes[owner.id] = sc
        sc.ns = ns = dict(self.api)
        ns["__name__"] = "magicdeck_script"
        ns["store"] = self.stack.store
        ns["me"] = self.ref(owner)
        baseline = dict(ns)
        if owner.script.strip():
            fname = "<script %d>" % owner.id
            try:
                exec(compile(owner.script, fname, "exec"), ns)
            except Exception as ex:                     # a syntax error or a failing top level
                sc.broken = True
                self._report(owner, ex, fname)
        sc.defined = {k for k, v in ns.items() if k not in baseline or v is not baseline[k]}
        sc.handlers = {k: ns[k] for k in sc.defined if inspect.isfunction(ns[k])
                       and ns[k].__code__.co_filename.startswith("<script")}
        for k in SHARED_NAMES:           # def new_card(): must not hide the new_card() command
            if k in sc.handlers:
                ns[k] = self.api[k]
                sc.defined.discard(k)
        return sc

    def check(self, source):
        """None when ``source`` compiles; else (message, line)."""
        try:
            compile(source, "<script>", "exec")
        except SyntaxError as ex:
            return "%s" % (ex.msg,), ex.lineno or 1
        return None

    def ref(self, owner):
        if isinstance(owner, Part):
            return PartRef(self, owner)
        if isinstance(owner, Card):
            return CardRef(self, owner)
        if isinstance(owner, Background):
            return self._bg
        return self._stack_ref

    def _refresh(self, owner, sc):
        """Bring the names in ``owner``'s script up to date, and those of the scripts above it
        (their helper functions are called from here, and look up objects in their own names)."""
        for o in reversed(self._owners_chain(owner)[1:]):
            self._refresh_one(o, self.scope(o))
        self._refresh_one(owner, sc)

    def _refresh_one(self, owner, sc):
        ns = sc.ns
        for k, v in self.api.items():
            if k not in sc.defined:
                ns[k] = v
        if "store" not in sc.defined:
            ns["store"] = self.stack.store
        for n in sc.names:
            if n not in sc.defined:
                ns.pop(n, None)
        sc.names = set()
        for o in reversed(self._owners_chain(owner)[1:]):      # helpers from card/background/stack
            for k, fn in self.scope(o).handlers.items():
                if k not in sc.defined and k not in SHARED_NAMES:
                    ns[k] = fn
                    sc.names.add(k)
        where = owner if isinstance(owner, Card) else self.card     # a card's own script sees its own objects
        shown = None if where is self.card else where
        for part in where.all_parts():
            a = alias(part.name)
            if is_name(a) and a not in sc.defined:
                ns[a] = PartRef(self, part, shown)
                sc.names.add(a)
        if "me" not in sc.defined:
            ns["me"] = self.ref(owner)
        if "target" not in sc.defined:           # where the message was first sent
            ns["target"] = self.ref(self._targets[-1] if self._targets else owner)

    # ---- messages --------------------------------------------------------------
    def wants(self, owner, message):
        """True when some script in ``owner``'s chain handles ``message``."""
        return any(message in self.scope(o).handlers for o in self._owners_chain(owner))

    def send(self, owner, message, *args):
        """Deliver ``message`` to ``owner`` and up its chain; True if a script handled it."""
        if not self.enabled:
            return False
        handled = False
        ret = None
        self._targets.append(owner)
        for o in self._owners_chain(owner):
            sc = self.scope(o)
            fn = sc.handlers.get(message)
            if fn is None:
                continue
            handled = True
            ctx = {"pass": False}
            self._ctx.append(ctx)
            try:
                ret = self._call(o, sc, fn, args)
            finally:
                self._ctx.pop()
            if not ctx["pass"]:
                break
        self._targets.pop()
        self.last_return = ret              # what the last handler returned (False cancels a key)
        return handled

    def _call(self, owner, sc, fn, args):
        if self.depth >= self.MAX_DEPTH:
            return None
        result = None
        try:
            n = len([p for p in inspect.signature(fn).parameters.values()
                     if p.kind in (p.POSITIONAL_ONLY, p.POSITIONAL_OR_KEYWORD)])
            has_var = any(p.kind == p.VAR_POSITIONAL
                          for p in inspect.signature(fn).parameters.values())
            args = args if has_var else args[:n]
            self._refresh(owner, sc)
            self.depth += 1
            try:
                result = self.dbg.call(fn, args)
            finally:
                self.depth -= 1
        except Exception as ex:
            shown = self.dbg.break_on_error and self.dbg.post_mortem(ex)
            self._report(owner, ex, "<script %d>" % owner.id, quiet=shown)
        if self.depth == 0:
            self.flush()
        return result

    def flush(self):
        if self.dirty:
            self.dirty = False
            self.host.changed()
            self.host.refresh()

    def _report(self, owner, ex, fname, quiet=False):
        line = getattr(ex, "lineno", None) if isinstance(ex, SyntaxError) else None
        if line is None:
            for fr in reversed(traceback.extract_tb(ex.__traceback__)):
                if fr.filename == fname:
                    line = fr.lineno
                    break
        msg = "%s: %s" % (type(ex).__name__, getattr(ex, "msg", None) or ex)
        if quiet:                                  # the debugger has just shown it
            self.host.log("[%s, line %s] %s\n" % (self.label(owner), line, msg))
        else:
            self.host.script_error(owner, msg, line)

    def pass_message(self):
        if self._ctx:
            self._ctx[-1]["pass"] = True

    def send_to(self, message, *args, to=None):
        target = getattr(to, "_target", lambda: self.card)() if to is not None else self.card
        return self.send(target, message, *args)

    def run_snippet(self, text):
        """Run a line typed in the Message box as if from the card's script;
        returns (kind, text): ("value", repr) / ("ok", "") / ("error", message)."""
        sc = self.scope(self.card)
        self._refresh(self.card, sc)
        self.depth += 1
        try:
            try:
                code = compile(text, "<message>", "eval")
                value = self.dbg.call(lambda: eval(code, sc.ns))
                out = ("value", repr(value)) if value is not None else ("ok", "")
            except SyntaxError:
                code = compile(text, "<message>", "exec")
                self.dbg.call(lambda: exec(code, sc.ns))
                out = ("ok", "")
        except Exception as ex:
            out = ("error", "%s: %s" % (type(ex).__name__, ex))
        finally:
            self.depth -= 1
        self.flush()
        return out

    # ---- navigation --------------------------------------------------------------
    def set_effect(self, name, speed="normal"):
        """Choose the visual effect for the next change of card."""
        if name not in EFFECTS:
            raise ValueError("effect must be one of: %s" % ", ".join(EFFECTS))
        if speed not in EFFECT_SPEEDS:
            raise ValueError("speed must be one of: %s" % ", ".join(EFFECT_SPEEDS))
        self.pending_effect = (name, speed)         # "none" is kept: it overrides a card's own

    def go(self, where, remember=True, effect=None, speed="normal"):
        if effect:
            self.set_effect(effect, speed)
        target = self.stack.find_card(where, self.card)
        eff, self.pending_effect = self.pending_effect, None
        if target is None:
            raise ValueError("there is no card %r" % (where,))
        old = self.card
        if target is old:
            return
        if eff is not None and eff[0] == "none":
            eff = None
        elif eff is None and target.effect != "none":
            eff = (target.effect, target.effect_speed)
        self.send(old, "close_card")
        if old.bg is not target.bg:
            self.send(old.bg, "close_background")
        if remember:
            self.history.append(old)
            del self.history[:-50]
        self.card = target
        self.host.card_changed(old, eff)
        if old.bg is not target.bg:
            self.send(target.bg, "open_background")
        self.send(target, "open_card")
        self.flush()

    def go_to(self, where, effect=None, speed="normal"):
        if isinstance(where, CardRef):
            where = where._card
        self.go(where, effect=effect, speed=speed)

    def back(self, effect=None, speed="normal"):
        if effect:
            self.set_effect(effect, speed)
        while self.history:
            c = self.history.pop()
            if c in self.stack.cards:
                self.go(c, remember=False)
                return
        self.pending_effect = None

    def open_stack(self):
        self.send(self.stack, "open_stack")
        self.send(self.card.bg, "open_background")
        self.send(self.card, "open_card")
        self.flush()

    def close_stack(self):
        for h in list(self.timers.values()):
            self.host.cancel(h)
        self.timers.clear()
        self.send(self.stack, "close_stack")

    def idle(self):
        if self.enabled and self.depth == 0 and self.wants(self.card, "idle"):
            self.send(self.card, "idle")

    # ---- changing the stack from scripts -------------------------------------------
    def api_new_card(self, name=""):
        c = self.stack.new_card(after=self.card, name=str(name))
        self.touch()
        self.card_created(c)
        return CardRef(self, c)

    def api_delete_card(self, card=None):
        self.remove_card(self.card if card is None else card._target())

    def card_created(self, card):
        """Tell a card it has just been made (``new_card``)."""
        self.send(card, "new_card")

    def remove_card(self, card):
        """Delete a card, after telling it (``delete_card``).  Deleting the card being
        shown moves on to the next one first."""
        if len(self.stack.cards) <= 1:
            raise ValueError("a stack needs at least one card")
        if card.id not in self._removing:                 # (a handler may delete its own card)
            self._removing.add(card.id)
            try:
                self.send(card, "delete_card")
            finally:
                self._removing.discard(card.id)
        if card not in self.stack.cards:                 # a script got there first
            return
        if len(self.stack.cards) <= 1:
            raise ValueError("a stack needs at least one card")
        if card is self.card:
            self.go("next" if self.stack.cards.index(card) + 1 < len(self.stack.cards) else "prev")
        self.stack.delete_card(card)
        self.history = [h for h in self.history if h is not card]
        self.touch()

    def _add(self, kind, name, x, y, w, h, **props):
        if name and not is_name(name):
            raise ValueError("%r is not a usable name" % (name,))
        part = self.stack.make_part(kind, self.card, x, y, w, h, name=name or None, **props)
        self.touch()
        return PartRef(self, part)

    def add_button(self, name="", left=20, top=20, width=96, height=28, text="Button",
                   style="round", script=""):
        if style not in BUTTON_STYLES:
            raise ValueError("style must be one of %s" % ", ".join(BUTTON_STYLES))
        ref = self._add("button", name, left, top, width, height, text=text, style=style,
                        show_name=style != "transparent")
        ref._p.script = script
        return ref

    def add_field(self, name="", left=20, top=60, width=160, height=80, text="", style="rect"):
        if style not in FIELD_STYLES:
            raise ValueError("style must be one of %s" % ", ".join(FIELD_STYLES))
        return self._add("field", name, left, top, width, height, text=text, style=style)

    def restack(self, part, front):
        for lst in (self.card.parts, self.card.bg.parts):
            if part in lst:
                lst.remove(part)
                lst.insert(len(lst) if front else 0, part)
        self.touch()

    # ---- dialogs, printing, timers -----------------------------------------------------
    def answer(self, message, *buttons):
        return self.host.alert(str(message), tuple(str(b) for b in buttons) or ("OK",))

    def ask(self, prompt, default=""):
        return self.host.ask(str(prompt), str(default))

    def play(self, name):
        """Play one of the stack's sounds (File > Sounds… adds them)."""
        if name not in self.stack.sounds:
            have = sorted(self.stack.sounds)
            raise ValueError("there is no sound called %r (%s)" % (
                name, "the stack has: " + ", ".join(have) if have
                else "the stack has no sounds: add some with File > Sounds…"))
        self.host.play_sound(name, self.stack.sound_bytes(name))

    def print(self, *args, sep=" ", end="\n", **_):
        self.host.log(sep.join(str(a) for a in args) + end)

    def _timer(self, seconds, fn, repeat):
        self._seq += 1
        key = self._seq
        owner = self.card

        def fire():
            if key not in self.timers:
                return
            if repeat:
                self.timers[key] = self.host.schedule(max(20, int(seconds * 1000)), fire)
            else:
                self.timers.pop(key, None)
            self.depth += 1
            try:
                self.dbg.call(fn)
            except Exception as ex:
                self.timers.pop(key, None)
                self.host.script_error(owner, "%s: %s" % (type(ex).__name__, ex), None)
            finally:
                self.depth -= 1
            if self.depth == 0:
                self.flush()
        self.timers[key] = self.host.schedule(max(20, int(seconds * 1000)), fire)
        return key

    def after(self, seconds, fn):
        return self._timer(seconds, fn, False)

    def every(self, seconds, fn):
        return self._timer(seconds, fn, True)

    def cancel(self, key):
        h = self.timers.pop(key, None)
        if h is not None:
            self.host.cancel(h)

    # ---- object behaviour ------------------------------------------------------------------
    def set_hilite(self, card, part, on):
        card.set(part, "hilite", on)
        if on and part.kind == "button" and part.p.get("style") == "radio":
            for peer in card.all_parts():
                if (peer is not part and peer.kind == "button" and peer.p.get("style") == "radio"
                        and peer.p.get("group", "") == part.p.get("group", "")
                        and card.on_background(peer) == card.on_background(part)):
                    card.set(peer, "hilite", False)

    def click_part(self, card, part, x=0, y=0):
        """What a click on ``part`` does: toggle a check box or radio button, then
        send ``mouse_up``."""
        if part.kind == "button":
            if not part.p.get("enabled", True):
                return
            style = part.p.get("style")
            if style == "checkbox":
                self.set_hilite(card, part, not card.get(part, "hilite"))
            elif style == "radio":
                self.set_hilite(card, part, True)
            self.touch()
        self.send(part, "mouse_up", x, y)


# ==========================================================================
# Styled text: runs, and laying them out (Tk-free)
# ==========================================================================
STYLE_KEYS = ("font", "size", "bold", "italic", "underline", "fore")
STYLE_TYPES = dict(font=str, size=int, bold=bool, italic=bool, underline=bool, fore=str)


def style_tuple(d):
    """The look of some text as a hashable tuple (font, size, bold, italic, underline, colour)."""
    return (d.get("font") or "", int(d.get("size") or 12), bool(d.get("bold")),
            bool(d.get("italic")), bool(d.get("underline")), d.get("fore") or "")


def clip_runs(runs, n):
    """Tidy a list of ``[start, end, style]`` runs for a text of ``n`` characters:
    sorted, cut to the text, with empty runs and bad entries dropped."""
    out = []
    for r in runs or ():
        try:
            s, e, st = int(r[0]), int(r[1]), dict(r[2])
        except (TypeError, ValueError, IndexError):
            continue
        st = {k: v for k, v in st.items() if k in STYLE_KEYS}
        s, e = max(0, s), min(n, e)
        if e > s and st:
            out.append([s, e, st])
    out.sort(key=lambda r: r[0])
    return out


def apply_style(runs, start, end, change, n):
    """The runs after giving characters ``start``..``end`` the style ``change`` (a dict;
    a value of None takes that setting back to the field's own)."""
    runs = clip_runs(runs, n)
    start, end = max(0, min(start, end)), min(n, max(start, end))
    if end <= start:
        return runs
    cuts = sorted({0, n, start, end} | {r[0] for r in runs} | {r[1] for r in runs})
    out = []
    for a, b in zip(cuts, cuts[1:]):
        st = {}
        for s, e, d in runs:
            if s <= a and b <= e:
                st.update(d)
        if start <= a and b <= end:
            for k, v in change.items():
                if v is None:
                    st.pop(k, None)
                else:
                    st[k] = v
        if st:
            if out and out[-1][1] == a and out[-1][2] == st:
                out[-1][1] = b
            else:
                out.append([a, b, st])
    return out


def style_at(runs, i):
    """The overrides in force at character ``i``."""
    st = {}
    for s, e, d in runs or ():
        if s <= i < e:
            st.update(d)
    return st


def rich_lines(text, runs, base, measure, lineheight, width):
    """Wrap styled text to ``width`` pixels.  ``measure(text, style)`` gives a piece's
    width and ``lineheight(style)`` its line height (``style`` is a ``style_tuple``).
    Returns one dict per line: ``start``, ``end`` (character offsets), ``segments``
    (``[(text, style)]``, trailing spaces dropped), ``width`` and ``height``."""
    n, width = len(text), max(1, width)
    bt = style_tuple(base)
    styles = [bt] * n
    for s, e, st in clip_runs(runs, n):
        styles[s:e] = [style_tuple(dict(base, **st))] * (e - s)

    def span_width(a, b):
        w, i = 0, a
        while i < b:
            j = i
            while j < b and styles[j] == styles[i]:
                j += 1
            w += measure(text[i:j], styles[i])
            i = j
        return w

    lines, pos = [], 0
    for para in text.split("\n"):
        pend = pos + len(para)
        line_start = pos
        for m in re.finditer(r"\S+\s*", para):
            ws, we = pos + m.start(), pos + m.end()
            ce = ws + len(text[ws:we].rstrip())
            while True:
                if span_width(line_start, ce) <= width:
                    break
                if line_start < ws:                       # wrap before this word
                    lines.append((line_start, ws))
                    line_start = ws
                    continue
                k = line_start + 1                        # one word wider than the line
                while k < ce and span_width(line_start, k + 1) <= width:
                    k += 1
                lines.append((line_start, k))
                line_start = k
                if k >= ce:
                    break
        lines.append((line_start, pend))
        pos = pend + 1
    out = []
    for a, b in lines:
        end = a + len(text[a:b].rstrip())
        segs, i = [], a
        while i < end:
            j = i
            while j < end and styles[j] == styles[i]:
                j += 1
            segs.append((text[i:j], styles[i]))
            i = j
        out.append(dict(start=a, end=b, segments=segs,
                        width=sum(measure(t, s) for t, s in segs),
                        height=max([lineheight(s) for _, s in segs] or [lineheight(bt)])))
    return out


def fit_down(iw, ih, w, h):
    """The whole-number shrink factor that makes an ``iw`` x ``ih`` picture fit in ``w`` x ``h``."""
    k = 1
    while k < 64 and (-(-iw // k) > w or -(-ih // k) > h):
        k += 1
    return k


def load_icon_data(value):
    """Picture data (base64) for a button's icon from a file path ("" clears it)."""
    if not value:
        return ""
    if not isinstance(value, str) or not os.path.isfile(value):
        raise ValueError("icon must be the path of a PNG or GIF file (or '' for none)")
    with open(value, "rb") as fh:
        raw = fh.read()
    if len(raw) > IMAGE_LIMIT:
        raise ValueError("that picture is too big for an icon")
    return base64.b64encode(raw).decode("ascii")


# ==========================================================================
# Searching (Tk-free)
# ==========================================================================
Hit = namedtuple("Hit", "where card owner key start end line snippet")


def make_matcher(query, case=False, whole=False, regex=False):
    """A compiled pattern for a search; ValueError (with a message to show) if it can't be."""
    if not query:
        raise ValueError("Type something to look for.")
    pat = query if regex else re.escape(query)
    if whole:
        pat = r"\b(?:%s)\b" % pat
    try:
        return re.compile(pat, (0 if case else re.I) | (re.M if regex else 0))
    except re.error as ex:
        raise ValueError("That isn't a valid pattern: %s" % ex)


def find_matches(text, matcher):
    """``[(start, end)]`` of every (non-empty) match in ``text``."""
    return [(m.start(), m.end()) for m in matcher.finditer(text) if m.end() > m.start()]


def next_match(matches, pos, forward=True):
    """The match after (or, going back, before) character ``pos``, wrapping round; None if none."""
    if not matches:
        return None
    if forward:
        return next((m for m in matches if m[0] >= pos), matches[0])
    return next((m for m in reversed(matches) if m[1] <= pos), matches[-1])


def substitute(text, matcher, repl, regex=False, only=None):
    """Replace matches of ``matcher`` in ``text``; with ``only`` (a set of ``(start, end)``)
    just those.  Returns ``(new_text, edits)`` where ``edits`` is ``[(start, end, new_length)]``
    in the old text's positions.  In regex mode ``repl`` may use ``\\1`` and friends."""
    out, edits, last = [], [], 0
    for m in matcher.finditer(text):
        if m.end() == m.start() or (only is not None and (m.start(), m.end()) not in only):
            continue
        try:
            new = m.expand(repl) if regex else repl
        except (re.error, IndexError) as ex:
            raise ValueError("That replacement isn't valid: %s" % ex)
        out += [text[last:m.start()], new]
        edits.append((m.start(), m.end(), len(new)))
        last = m.end()
    out.append(text[last:])
    return "".join(out), edits


def shift_runs(runs, edits):
    """Move styled runs to follow the ``edits`` made to their text (see ``substitute``)."""
    def where(i):
        delta = 0
        for s, e, n in edits:
            if i <= s:
                break
            if i >= e:
                delta += n - (e - s)
            else:                                   # inside replaced text: collapse to its end
                return s + delta + n
        return i + delta
    out = []
    for s, e, st in runs or ():
        ns, ne = where(s), where(e)
        if ne > ns:
            out.append([ns, ne, dict(st)])
    return out


def _snippet(text, start, end, width=80):
    ls = text.rfind("\n", 0, start) + 1
    le = text.find("\n", end)
    le = len(text) if le < 0 else le
    line = text[ls:le]
    a = start - ls
    if len(line) > width:
        lo = max(0, a - width // 3)
        line = ("…" if lo else "") + line[lo:lo + width] + ("…" if lo + width < len(line) else "")
    return line.strip()


def search_stack(stack, matcher, scopes=("text", "scripts", "names")):
    """Every match in the stack as ``Hit``s, card by card: the text of fields, buttons and
    text objects (what each card shows, so background fields count once per card),
    scripts (with line numbers) and names.  Scripts of backgrounds and the stack come last."""
    hits = []

    def add(where, card, owner, key, text):
        for s, e in find_matches(text, matcher):
            hits.append(Hit(where, card, owner, key, s, e, text.count("\n", 0, s) + 1,
                            _snippet(text, s, e)))
    for card in stack.cards:
        if "names" in scopes:
            add("card name", card, card, "name", card.name)
        if "scripts" in scopes:
            add("card script", card, card, "script", card.script)
        for part in card.all_parts():
            if "names" in scopes:
                add("name of " + part.kind, card, part, "name", part.name)
            if "text" in scopes and part.kind in ("field", "button", "text"):
                add(part.kind, card, part, "text", card.get(part, "text"))
            if "scripts" in scopes and part.clickable and not card.on_background(part):
                add(part.kind + " script", card, part, "script", part.script)
    if "scripts" in scopes:
        for bg in stack.backgrounds:
            add("background script", None, bg, "script", bg.script)
            for part in bg.parts:
                if part.clickable:
                    add(part.kind + " script", None, part, "script", part.script)
        add("stack script", None, stack, "script", stack.script)
    return hits


def replace_hits(stack, hits, matcher, repl, regex=False):
    """Replace the text of ``hits`` (names are left alone).  Returns how many were replaced."""
    groups = {}
    for h in hits:
        if h.key != "name":
            groups.setdefault((id(h.owner), h.key, id(h.card)), []).append(h)
    count = 0
    for hs in groups.values():
        h = hs[0]
        owner, card = h.owner, h.card
        old = owner.script if h.key == "script" else card.get(owner, "text")
        new, edits = substitute(old, matcher, repl, regex, {(x.start, x.end) for x in hs})
        if not edits:
            continue
        if h.key == "script":
            owner.script = new
        else:
            card.set(owner, "text", new)
            if owner.kind == "field":
                card.set(owner, "runs", shift_runs(card.get(owner, "runs"), edits))
        count += len(edits)
    return count


# ==========================================================================
# The debugger (Tk-free: the program shows what it reports)
# ==========================================================================
class DebugStop(BaseException):
    """Raised inside a script when the debugger's Stop is pressed.  (Not an ``Exception``,
    so a script's own ``except Exception`` can't swallow it.)"""


def script_id(filename):
    """The object id in a script's pseudo file name (``<script 12>``), or None."""
    m = re.match(r"<script (\d+)>$", filename or "")
    return int(m.group(1)) if m else None


def frame_depth(frame):
    n = 0
    while frame is not None:
        n += 1
        frame = frame.f_back
    return n


def describe_value(v, limit=100):
    try:
        text = repr(v)
    except Exception as ex:                       # a broken __repr__ mustn't break the debugger
        text = "<%s while showing this>" % type(ex).__name__
    text = text.replace("\n", "\\n")
    return text if len(text) <= limit else text[:limit - 1] + "…"


def describe_variables(mapping, skip=()):
    """``[(name, text)]`` for the plain variables in ``mapping`` (no functions or modules)."""
    out = []
    for k in sorted(mapping, key=str):
        v = mapping[k]
        if str(k).startswith("__") or k in skip or inspect.isroutine(v) or inspect.ismodule(v) \
                or inspect.isclass(v):
            continue
        out.append((str(k), describe_value(v)))
    return out


class DebugInfo:
    """What the debugger tells the program when a script stops."""

    def __init__(self, frame, line, stack, post_mortem=False, error=""):
        self.frame, self.line, self.stack = frame, line, stack      # stack: [(func, owner id, line, frame)]
        self.post_mortem, self.error = post_mortem, error
        self.owner_id = script_id(frame.f_code.co_filename)
        self.func = frame.f_code.co_name


class Debugger:
    """Breakpoints and stepping for scripts, run in the same process with ``sys.settrace``
    (switched on only while there is something to stop at).  When a script stops, the
    engine's host is asked what to do (``host.debug_pause(info)``): "continue", "into",
    "over", "out" or "stop"."""

    def __init__(self, engine):
        self.engine = engine
        self.breakpoints = {}          # owner id -> set of line numbers
        self.pause_next = False        # stop on the first line of the next script that runs
        self.break_on_error = False    # look at the variables where a script failed
        self.mode = None               # None, "into", "over" or "out" while stepping
        self.ref_depth = 0
        self.nest = 0
        self.suspended = 0             # >0: ignore everything (evaluating in the Immediate pane)
        self.paused = False

    # ---- breakpoints -------------------------------------------------------------------
    def toggle(self, owner_id, line):
        """Set or clear a breakpoint; True if it is now set."""
        lines = self.breakpoints.setdefault(owner_id, set())
        if line in lines:
            lines.discard(line)
            if not lines:
                del self.breakpoints[owner_id]
            return False
        lines.add(line)
        return True

    def set_lines(self, owner_id, lines):
        if lines:
            self.breakpoints[owner_id] = set(lines)
        else:
            self.breakpoints.pop(owner_id, None)

    def clear(self):
        self.breakpoints.clear()

    def wanted(self):
        return bool(self.breakpoints) or self.pause_next or self.mode is not None

    # ---- running a script ----------------------------------------------------------------
    def call(self, fn, args=()):
        """Run ``fn(*args)``, with tracing on if there is anything to stop at."""
        if self.paused or self.suspended or not self.wanted():
            return fn(*args)
        old = sys.gettrace()
        sys.settrace(self._global)
        self.nest += 1
        try:
            return fn(*args)
        except DebugStop:
            self.engine.host.log("[the script was stopped from the debugger]\n")
            return None
        finally:
            sys.settrace(old)
            self.nest -= 1
            if self.nest == 0:
                self.mode = None

    def _global(self, frame, event, arg):
        if event == "call" and script_id(frame.f_code.co_filename) is not None \
                and frame.f_code.co_name != "<module>" and not self.suspended \
                and not self.paused:                       # (a script's top level is just its set-up)
            return self._local
        return None

    def _local(self, frame, event, arg):
        if event == "line" and not self.suspended and not self.paused and self._should_stop(frame):
            self._pause(frame)
        return self._local

    def _should_stop(self, frame):
        if self.pause_next:
            self.pause_next = False
            return True
        if self.mode == "into":
            return True
        depth = frame_depth(frame)
        if self.mode == "over" and depth <= self.ref_depth:
            return True
        if self.mode == "out" and depth < self.ref_depth:
            return True
        return frame.f_lineno in self.breakpoints.get(script_id(frame.f_code.co_filename), ())

    def snapshot(self, frame, line=None, **kw):
        stack, f = [], frame
        while f is not None:
            oid = script_id(f.f_code.co_filename)
            if oid is not None:
                stack.append((f.f_code.co_name, oid, f.f_lineno, f))
            f = f.f_back
        return DebugInfo(frame, line or frame.f_lineno, stack, **kw)

    def _pause(self, frame):
        self.paused = True
        try:
            action = self.engine.host.debug_pause(self.snapshot(frame)) or "continue"
        finally:
            self.paused = False
        if action == "stop":
            raise DebugStop()
        if action in ("into", "over", "out"):
            self.mode, self.ref_depth = action, frame_depth(frame)
        else:
            self.mode = None

    def post_mortem(self, ex):
        """Show the variables where ``ex`` happened (True if a script frame was found)."""
        last, tb = None, ex.__traceback__
        while tb is not None:
            if script_id(tb.tb_frame.f_code.co_filename) is not None:
                last = tb
            tb = tb.tb_next
        if last is None:
            return False
        info = self.snapshot(last.tb_frame, last.tb_lineno, post_mortem=True,
                             error="%s: %s" % (type(ex).__name__, ex))
        self.paused = True
        try:
            self.engine.host.debug_pause(info)
        finally:
            self.paused = False
        return True

    # ---- what the stopped script can be asked ------------------------------------------------
    def variables(self, frame):
        """(locals, globals) as ``[(name, text)]``; the globals are the script's own variables."""
        owner_id = script_id(frame.f_code.co_filename)
        sc = self.engine.scopes.get(owner_id)
        mine = {k: frame.f_globals[k] for k in (sc.defined if sc else ()) if k in frame.f_globals}
        return describe_variables(frame.f_locals), describe_variables(mine)

    def evaluate(self, frame, text):
        """Run ``text`` in the stopped script's frame: ("value", repr) / ("ok", "") / ("error", message)."""
        self.suspended += 1
        try:
            try:
                code = compile(text, "<immediate>", "eval")
                return ("value", describe_value(eval(code, frame.f_globals, frame.f_locals), 400))
            except SyntaxError:
                exec(compile(text, "<immediate>", "exec"), frame.f_globals, frame.f_locals)
                return ("ok", "")
        except Exception as ex:
            return ("error", "%s: %s" % (type(ex).__name__, ex))
        finally:
            self.suspended -= 1


# ==========================================================================
# Visual effects and layout (Tk-free arithmetic)
# ==========================================================================
def effect_geometry(name, p, w, h):
    """Where the overlay canvases of an effect sit when it is ``p`` (0..1) done.

    Returns ``{"old": (x, y, cw, ch, sx, sy), "new": ...}``: an overlay is ``cw`` x ``ch``
    pixels at (x, y) and shows the card scrolled by (sx, sy), so a card stays where it
    is while the overlay uncovers more or less of it.  "old" is the card being left
    (above the new card, which the window itself shows); "new" appears only for the
    effects where the arriving card has to move too."""
    p = max(0.0, min(1.0, p))
    kind, _, way = name.partition(" ")
    dx, dy = int(round(p * w)), int(round(p * h))
    full = (0, 0, w, h, 0, 0)
    if kind == "wipe":                 # the edge moves toward ``way``, uncovering the new card
        if way == "left":
            return {"old": (0, 0, max(1, w - dx), h, 0, 0)}
        if way == "right":
            return {"old": (dx, 0, max(1, w - dx), h, dx, 0)}
        if way == "up":
            return {"old": (0, 0, w, max(1, h - dy), 0, 0)}
        return {"old": (0, dy, w, max(1, h - dy), 0, dy)}
    if kind == "push":                 # the new card pushes the old one out toward ``way``
        if way == "left":
            return {"old": (-dx, 0, w, h, 0, 0), "new": (w - dx, 0, w, h, 0, 0)}
        if way == "right":
            return {"old": (dx, 0, w, h, 0, 0), "new": (dx - w, 0, w, h, 0, 0)}
        if way == "up":
            return {"old": (0, -dy, w, h, 0, 0), "new": (0, h - dy, w, h, 0, 0)}
        return {"old": (0, dy, w, h, 0, 0), "new": (0, dy - h, w, h, 0, 0)}
    if name == "iris close":           # the old card shrinks to its centre
        cw, ch = max(1, int(round(w * (1 - p)))), max(1, int(round(h * (1 - p))))
        x, y = (w - cw) // 2, (h - ch) // 2
        return {"old": (x, y, cw, ch, x, y)}
    if name == "iris open":            # the new card grows from the centre
        cw, ch = max(1, int(round(w * p))), max(1, int(round(h * p)))
        x, y = (w - cw) // 2, (h - ch) // 2
        return {"old": full, "new": (x, y, cw, ch, x, y)}
    return {}


def align_parts(parts, how, ref=None, area=(0, 0)):
    """Line up, size, centre or space ``parts`` (in place).  ``how``: left, right, top,
    bottom, mid_x, mid_y line them up with ``ref`` (default the last); width, height,
    size copy ``ref``'s size; card_x, card_y centre them in ``area``; space_x, space_y
    even out the gaps between the outermost two."""
    if not parts:
        return
    ref = ref or parts[-1]
    for c in parts:
        if how == "left":
            c.x = ref.x
        elif how == "right":
            c.x = ref.x + ref.w - c.w
        elif how == "mid_x":
            c.x = ref.x + (ref.w - c.w) // 2
        elif how == "top":
            c.y = ref.y
        elif how == "bottom":
            c.y = ref.y + ref.h - c.h
        elif how == "mid_y":
            c.y = ref.y + (ref.h - c.h) // 2
        elif how in ("width", "size"):
            c.w = ref.w
        if how in ("height", "size"):
            c.h = ref.h
        if how == "card_x":
            c.x = max(0, (area[0] - c.w) // 2)
        elif how == "card_y":
            c.y = max(0, (area[1] - c.h) // 2)
    if how in ("space_x", "space_y") and len(parts) > 2:
        pos, size = ("x", "w") if how == "space_x" else ("y", "h")
        order = sorted(parts, key=lambda c: getattr(c, pos))
        span = getattr(order[-1], pos) + getattr(order[-1], size) - getattr(order[0], pos)
        gap = (span - sum(getattr(c, size) for c in order)) / (len(order) - 1)
        at = getattr(order[0], pos)
        for c in order:
            setattr(c, pos, int(round(at)))
            at += getattr(c, size) + gap


# ==========================================================================
# The sample stack
# ==========================================================================
HOME_SCRIPT = '''\
def open_card():
    Visits.value += 1            # a field on this card; .value reads numbers

def mouse_up():
    pass                         # the card hears clicks nobody else wanted
'''

COUNTER_BUTTON = '''\
def mouse_up():
    play("click")
    Count.value += 1
    if Count.value == 10:
        answer("Ten already!  Time for a break?", "Not yet", "Go home")
        if answer("Back to the start?", "No", "Yes") == "Yes":
            go("Home")
'''

MOON_SCRIPT = '''\
def mouse_up():
    # an invisible button laid over the moon: the picture is the click target
    play("chime")
    n = Moon.value + 1
    Moon.value = n
    Note.text = "You poked the moon %d time%s." % (n, "" if n == 1 else "s")
    Star.visible = not Star.visible

def mouse_enter():
    Note.text = "Click the moon."
'''


def demo_icon(kind):
    """A little 18 x 18 button icon (base64 PNG), drawn with the paint-layer tools."""
    L = PaintLayer(18, 18)
    ink = (40, 40, 40, 255)
    if kind == "moon":
        L.oval(1, 1, 16, 16, 1, (150, 140, 60, 255), fill=(250, 235, 140, 255))
        L.oval(9, 3, 13, 7, 1, (200, 190, 110, 255), fill=(215, 205, 120, 255))
    else:                                                  # a paint brush
        L.line(3, 15, 11, 7, 3, (200, 60, 40, 255))
        L.line(11, 7, 15, 3, 2, (120, 80, 30, 255))
        L.stamp(3, 15, 3, ink)
    return L.png_b64()


def demo_stack():
    """A small stack that shows buttons, fields, graphics and scripts."""
    st = Stack("Welcome", (640, 400))
    st.add_sound("click", synth_wav([(1000, 35)]))
    st.add_sound("chime", synth_wav([(880, 150), (1320, 320)]))
    bg = st.backgrounds[0]
    bg.name, bg.color = "Plain", "#f4f0e0"
    home = st.cards[0]
    home.name = "Home"
    home.script = HOME_SCRIPT
    st.make_part("text", home, 40, 24, 560, 40, text="Welcome to MagicDeck", size=30, bold=True,
                 font="Times")
    st.make_part("text", home, 40, 70, 560, 50, text=(
        "A stack of cards you can browse, change and script in Python.  "
        "Pick a card to visit:"), size=14)
    menu = [("Counter", "A button, a field and a script"),
            ("Moon", "An invisible button over a picture"),
            ("Choices", "Check boxes, radio buttons, styles"),
            ("Scribbles", "Graphics: shapes, lines, polygons"),
            ("Paint", "A bitmap layer under the objects")]
    effects = dict(Counter="push left", Moon="iris open", Choices="wipe right",
                   Scribbles="wipe down", Paint="iris open")
    for i, (card, why) in enumerate(menu):
        y = 126 + i * 42
        b = st.make_part("button", home, 40, y, 150, 32, text=card, style="round",
                         name="Go%s" % card)
        b.script = "def mouse_up():\n    go(%r, effect=%r)\n" % (card, effects[card])
        if card in ("Moon", "Paint"):                      # a picture beside the title
            b.p.update(icon=demo_icon(card.lower()), icon_pos="left")
        st.make_part("text", home, 210, y + 6, 380, 24, text=why, size=14, name="Why%s" % card)
    st.make_part("text", home, 40, 340, 200, 24, text="Times you have been here:", size=12)
    st.make_part("field", home, 244, 338, 40, 24, text="0", style="rect", locked=True,
                 name="Visits", align="center")

    # a shared background with Back / Home / Next buttons
    nav_bg = st.new_background("Navigation", "#e8efff")
    counter = st.new_card(home, nav_bg, "Counter")
    moon = st.new_card(counter, nav_bg, "Moon")
    choices = st.new_card(moon, nav_bg, "Choices")
    scribbles = st.new_card(choices, nav_bg, "Scribbles")
    paint = st.new_card(scribbles, nav_bg, "Paint")
    for text, x, script in (("◀ Back", 20, "def mouse_up():\n    back(effect='push right')\n"),
                            ("Home", 100, "def mouse_up():\n    go('Home', effect='iris close')\n"),
                            ("Next ▶", 550, "def mouse_up():\n    next_card(effect='push left')\n")):
        b = st.make_part("button", counter, x, 360, 70, 26, text=text, style="system",
                         background=True, name={"◀ Back": "BackBtn", "Home": "HomeBtn",
                                                "Next ▶": "NextBtn"}[text])
        b.script = script
    st.make_part("text", counter, 190, 362, 260, 22, text="MagicDeck tour", size=12,
                 background=True, name="Heading", align="center")

    # Counter
    st.make_part("text", counter, 40, 24, 400, 36, text="Counter", size=26, bold=True)
    st.make_part("text", counter, 40, 70, 560, 40,
                 text="Each click runs the button's mouse_up() function.", size=14)
    st.make_part("field", counter, 40, 130, 120, 60, text="0", style="shadow", locked=True,
                 name="Count", size=36, align="center", back="#ffffff")
    b = st.make_part("button", counter, 180, 138, 110, 44, text="Count up", style="shadow",
                     name="Up")
    b.script = COUNTER_BUTTON
    st.make_part("button", counter, 300, 138, 110, 44, text="Reset", style="rectangle",
                 name="Reset").script = "def mouse_up():\n    Count.value = 0\n"
    st.make_part("text", counter, 40, 220, 560, 90, size=12, text=(
        "Count is a field; Count.value reads it as a number and sets it from one.\n"
        "answer() asks a question and returns the button pressed; go() visits a card."))

    # Moon
    st.make_part("text", moon, 40, 24, 400, 36, text="The Moon", size=26, bold=True)
    sky = st.make_part("rect", moon, 40, 80, 560, 260, fill="#101a40", outline="#000000")
    sky.name = "Sky"
    st.make_part("oval", moon, 420, 110, 120, 120, fill="#f6f1c8", outline="#d8d29a", width=2,
                 name="MoonPicture")
    st.make_part("oval", moon, 450, 140, 26, 26, fill="#dcd6a8", outline="", name="Crater1")
    st.make_part("oval", moon, 490, 176, 18, 18, fill="#dcd6a8", outline="", name="Crater2")
    st.make_part("poly", moon, 120, 130, 40, 40, fill="#ffe066", outline="#ffe066", name="Star")
    st.make_part("button", moon, 420, 110, 120, 120, style="transparent",
                 show_name=False, name="Moon", text="0").script = MOON_SCRIPT
    st.make_part("field", moon, 60, 290, 360, 30, text="Click the moon.", style="transparent",
                 locked=True, name="Note", fore="#ffffff", size=14)

    # Choices
    st.make_part("text", choices, 40, 24, 400, 36, text="Choices", size=26, bold=True)
    for i, (sty, label) in enumerate((("checkbox", "Bold"), ("checkbox", "Shout"))):
        st.make_part("button", choices, 40, 90 + i * 30, 140, 24, text=label, style=sty,
                     name="Opt" + label).script = "def mouse_up():\n    update()\n"
    for i, label in enumerate(("Red", "Green", "Blue")):
        st.make_part("button", choices, 220, 90 + i * 30, 140, 24, text=label, style="radio",
                     name="Colour" + label, group="colour", hilite=(i == 0)).script = \
            "def mouse_up():\n    update()\n"
    st.make_part("field", choices, 40, 200, 560, 90, style="scroll", locked=False,
                 name="Sample", text="Type here: this field is editable.", size=18)
    choices.script = '''\
def update():
    f = Sample
    f.bold = OptBold.checked
    f.size = 26 if OptShout.checked else 18
    f.fore = "#c02020" if ColourRed.checked else "#208020" if ColourGreen.checked else "#2040c0"

def open_card():
    update()
'''
    st.make_part("text", choices, 40, 310, 560, 40, size=12,
                 text="A card script can define its own helper functions, like update().")
    fancy = st.make_part("field", choices, 330, 80, 270, 100, style="shadow", locked=True,
                         name="Fancy", size=13, text=(
                             "One field can mix fonts, sizes, colours, bold, italic and "
                             "underline: select text while you edit and use the Text menu."))
    choices.set(fancy, "runs", [[22, 27, {"font": "Times", "size": 20}],
                                [29, 38, {"fore": "#c02020"}], [40, 44, {"bold": True}],
                                [46, 52, {"italic": True}], [57, 66, {"underline": True}]])

    # Scribbles
    st.make_part("text", scribbles, 40, 24, 400, 36, text="Scribbles", size=26, bold=True)
    st.make_part("rect", scribbles, 40, 80, 120, 80, fill="#ffd9d9", outline="#a02020", width=3)
    st.make_part("round", scribbles, 180, 80, 120, 80, fill="#d9ffd9", outline="#208020", width=2)
    st.make_part("oval", scribbles, 320, 80, 120, 80, fill="#d9d9ff", outline="#2020a0", width=2)
    st.make_part("poly", scribbles, 460, 80, 110, 90, fill="#ffeeb0", outline="#b08000", width=2)
    st.make_part("line", scribbles, 40, 200, 200, 100, outline="#444444", width=3, arrow="last")
    st.make_part("pencil", scribbles, 270, 200, 300, 100, outline="#8030a0", width=3,
                 pts=[0.0, 0.8, 0.1, 0.3, 0.2, 0.8, 0.3, 0.3, 0.4, 0.8, 0.5, 0.3, 0.6, 0.8,
                      0.7, 0.3, 0.8, 0.8, 0.9, 0.3, 1.0, 0.8])
    st.make_part("text", scribbles, 40, 316, 560, 30, size=12,
                 text="Graphics have no scripts: lay a transparent button over one to make it live.")

    # Paint: pixels, not objects (the buttons and text stay on top of them)
    st.make_part("text", paint, 40, 24, 400, 36, text="Paint", size=26, bold=True)
    st.make_part("text", paint, 40, 66, 300, 70, size=13, text=(
        "This picture is the card's paint layer.  Choose a Paint tool in the palette and draw "
        "on it; Edit Background (Cmd+B) paints on the background instead."))
    st.make_part("button", paint, 440, 300, 150, 32, text="Clear my painting", style="round",
                 name="Wipe").script = "def mouse_up():\n    card.clear_paint()\n"
    art = st.layer(paint, True)
    art.oval(60, 150, 340, 420, 1, (30, 140, 60, 255), fill=(60, 180, 80, 255))      # a hill
    art.oval(430, 60, 530, 160, 3, (230, 140, 20, 255), fill=(255, 210, 40, 255))   # the sun
    for k in range(12):
        a = k * math.pi / 6
        art.line(int(480 + 62 * math.cos(a)), int(110 + 62 * math.sin(a)),
                 int(480 + 86 * math.cos(a)), int(110 + 86 * math.sin(a)), 3,
                 (255, 190, 30, 255))
    art.oval(150, 190, 250, 290, 3, (0, 0, 0, 255), fill=(255, 225, 90, 255))         # a face
    art.stamp(185, 225, 8, (0, 0, 0, 255))
    art.stamp(215, 225, 8, (0, 0, 0, 255))
    art.line(172, 255, 185, 266, 3, (0, 0, 0, 255))
    art.line(185, 266, 215, 266, 3, (0, 0, 0, 255))
    art.line(215, 266, 228, 255, 3, (0, 0, 0, 255))
    ground = st.layer(nav_bg, True)                       # a line on the background's layer
    ground.fill_rect(0, 352, st.w - 1, 353, (120, 140, 200, 255))
    for c in st.cards:
        c.data = {}
    return st


# ==========================================================================
# Drawing and handling a card
# ==========================================================================
_FONTS = {}


def card_font(size, bold=False, italic=False, family="", underline=False):
    """A Font for card text; no ``family`` means the theme's UI font."""
    th = ru.get_theme()
    key = (th.name, int(size), bool(bold), bool(italic), family or "", bool(underline))
    f = _FONTS.get(key)
    if f is None:
        f = _FONTS[key] = tkfont.Font(
            family=family or th.font("ui").actual("family"), size=-max(6, int(size)),
            weight="bold" if bold else "normal", slant="italic" if italic else "roman",
            underline=bool(underline))
    return f


def part_font(p, size=12):
    """The Font a part's properties ask for."""
    return card_font(p.get("size", size), p.get("bold"), p.get("italic"), p.get("font", ""),
                     p.get("underline"))


def style_font(st):
    """The Font for a ``style_tuple``."""
    return card_font(st[1], st[2], st[3], st[0], st[4])


def rounded_points(x1, y1, x2, y2, r):
    r = max(0, min(r, (x2 - x1) // 2, (y2 - y1) // 2))
    return [x1 + r, y1, x2 - r, y1, x2, y1, x2, y1 + r, x2, y2 - r, x2, y2, x2 - r, y2,
            x1 + r, y2, x1, y2, x1, y2 - r, x1, y1 + r, x1, y1]


def normalise(points, box=None):
    """Absolute ``points`` -> (x, y, w, h, [fractions...]) for a part's ``pts``."""
    xs, ys = [p[0] for p in points], [p[1] for p in points]
    x, y = min(xs), min(ys)
    w, h = max(1, max(xs) - x), max(1, max(ys) - y)
    pts = []
    for px, py in points:
        pts += [round((px - x) / w, 4), round((py - y) / h, 4)]
    return int(x), int(y), int(w), int(h), pts


HANDLES = ("nw", "n", "ne", "e", "se", "s", "sw", "w")
HANDLE_CURSORS = dict(nw="top_left_corner", n="sb_v_double_arrow", ne="top_right_corner",
                      e="sb_h_double_arrow", se="bottom_right_corner", s="sb_v_double_arrow",
                      sw="bottom_left_corner", w="sb_h_double_arrow")
TOOL_CURSORS = dict(browse="arrow", select="arrow", pencil="pencil", text="xterm",
                    p_pencil="pencil", p_brush="pencil", p_eraser="dotbox", p_spray="spraycan",
                    p_fill="dotbox", p_select="crosshair")


def handle_points(part):
    x1, y1, x2, y2 = part.x, part.y, part.x + part.w, part.y + part.h
    mx, my = (x1 + x2) // 2, (y1 + y2) // 2
    return dict(nw=(x1, y1), n=(mx, y1), ne=(x2, y1), e=(x2, my), se=(x2, y2), s=(mx, y2),
                sw=(x1, y2), w=(x1, my))


def resized(rect, handle, dx, dy, snap, minimum=4):
    """The (x, y, w, h) a part gets when ``handle`` is dragged by (dx, dy)."""
    x, y, w, h = rect
    x1, y1, x2, y2 = x, y, x + w, y + h
    if "w" in handle:
        x1 = min(snap(x1 + dx), x2 - minimum)
    if "e" in handle:
        x2 = max(snap(x2 + dx), x1 + minimum)
    if "n" in handle:
        y1 = min(snap(y1 + dy), y2 - minimum)
    if "s" in handle:
        y2 = max(snap(y2 + dy), y1 + minimum)
    return x1, y1, x2 - x1, y2 - y1


class CardView:
    """The canvas that shows the current card, runs it (Browse tool) or edits it."""

    def __init__(self, deck, parent):
        self.deck = deck
        c = self.canvas = tk.Canvas(parent, highlightthickness=0, bd=0, takefocus=1)
        c.pack(fill="both", expand=True)
        self.pressed = None          # the object the mouse went down on (Browse)
        self.inside = False
        self.card_press = False
        self.drag = None
        self.hover = None
        self.edit = None             # {"part", "widget"} while a field is being typed in
        self.poly = None             # points of the polygon being drawn
        self.pointer = (0, 0)
        self.scroll = {}             # (card id, part id) -> first visible line of a scrolling field
        self.images = {}
        self.layer_images = {}       # paint layer uid -> (version, PhotoImage)
        self.effect_state = None     # a visual effect in progress
        self.last_sel = None         # (part, card, start, end) of the text selected when editing ended
        self.dbl = False             # the click in progress is the second of a double-click
        self.flashing = None         # an object picked out for a moment (a Find result)
        self.keep = []
        self._colours = {}
        c.bind("<ButtonPress-1>", self.on_press)
        c.bind("<B1-Motion>", self.on_motion)
        c.bind("<ButtonRelease-1>", self.on_release)
        c.bind("<Double-Button-1>", self.on_double)
        c.bind("<Motion>", self.on_hover)
        c.bind("<Leave>", lambda e: self.set_hover(None))
        c.bind("<ButtonPress-2>", self.on_context)
        c.bind("<ButtonPress-3>", self.on_context)
        c.bind("<MouseWheel>", self.on_wheel)
        c.bind("<KeyPress>", self.on_key)
        ru.attach(self)

    def apply_theme(self, theme):
        self._colours.clear()
        self.paint()

    # ---- helpers -------------------------------------------------------------
    def colour(self, value, default=""):
        """``value`` if Tk understands it as a colour, else ``default``."""
        if not value:
            return default
        ok = self._colours.get(value)
        if ok is None:
            try:
                self.canvas.winfo_rgb(value)
                ok = True
            except tk.TclError:
                ok = False
            self._colours[value] = ok
        return value if ok else default

    def snap(self, v):
        return int(round(v / float(GRID))) * GRID if self.deck.snap_on else int(v)

    def editable(self):
        card = self.deck.card
        return card.bg.parts if self.deck.edit_bg else card.parts

    def visible_parts(self, card=None, bg_only=None):
        card = card or self.deck.card
        if bg_only is None:
            bg_only = self.deck.edit_bg
        return list(card.bg.parts) + ([] if bg_only else list(card.parts))

    def hit(self, x, y, parts, slop=0, kinds=None):
        for part in reversed(parts):
            if kinds and part.kind not in kinds:
                continue
            if part.hit(x, y, slop):
                return part
        return None

    def hit_browse(self, x, y):
        parts = [p for p in self.visible_parts() if p.visible and p.clickable]
        return self.hit(x, y, parts)

    def hit_select(self, x, y):
        return self.hit(x, y, self.editable(), slop=2)

    def handle_at(self, part, x, y):
        for name, (hx, hy) in handle_points(part).items():
            if abs(hx - x) <= 5 and abs(hy - y) <= 5:
                return name
        return None

    # ---- painting ----------------------------------------------------------------
    def paint(self, card=None, canvas=None):
        """Redraw the card.  With ``card`` and ``canvas`` given, draw that card on that
        canvas as it looks when browsed (used by visual effects)."""
        deck = self.deck
        if getattr(deck, "engine", None) is None:
            return
        if canvas is None:
            return self._paint(card or deck.card, True)
        saved = self.canvas, self.keep, self.edit
        self.canvas, self.keep, self.edit = canvas, [], None
        try:
            self._paint(card, False)
            canvas._keep = self.keep                # keep the pictures alive with the canvas
        finally:
            self.canvas, self.keep, self.edit = saved

    def _paint(self, card, main):
        deck = self.deck
        c = self.canvas
        if main and self.edit:           # keep the embedded editor (deleting it would drop its focus)
            for item in c.find_all() or ():
                if "editor" not in c.gettags(item):
                    c.delete(item)
        else:
            c.delete("all")
        c.configure(bg=self.colour(card.color, "#ffffff"))
        if main:
            self.keep = []
        editing = self.edit["part"] if self.edit else None
        outlines = main and (deck.tool != "browse" or deck.show_buttons)
        bg_only = main and deck.edit_bg
        self.draw_layer(card.bg.paint)
        for part in card.bg.parts:
            self.draw_one(part, card, editing, outlines)
        if not bg_only:
            self.draw_layer(card.paint)
            for part in card.parts:
                self.draw_one(part, card, editing, outlines)
        if main and self.flashing is not None and self.flashing in card.all_parts():
            x1, y1, x2, y2 = self.flashing.rect
            c.create_rectangle(x1 - 4, y1 - 4, x2 + 4, y2 + 4, outline="#e02020", width=3,
                               tags=("flash",))
        if main:
            if is_paint(deck.tool):
                self.draw_paint_selection()
            elif deck.tool != "browse":
                self.draw_selection()
            self.draw_rubber()
            if self.edit:
                self._place_editor()

    def flash(self, part, ms=1600):
        """Ring ``part`` for a moment so the eye finds it."""
        self.flashing = part
        self.paint()
        self.canvas.after(ms, self._unflash)

    def _unflash(self):
        if self.flashing is not None:
            self.flashing = None
            self.paint()

    def draw_one(self, part, card, editing, outlines):
        if part.visible:
            self.draw_part(part, card, editing)
        if outlines and (not part.visible or (part.kind == "button"
                                              and part.p.get("style") == "transparent")):
            self.draw_hotspot(part)

    def draw_layer(self, layer):
        """Show a paint layer (nothing if it is empty)."""
        if layer is None or layer.empty:
            return
        held = self.layer_images.get(layer.uid)
        if held is None or held[0] != layer.version:
            if len(self.layer_images) > 24:
                self.layer_images.clear()
            held = self.layer_images[layer.uid] = (layer.version,
                                                   tk.PhotoImage(data=layer.png_b64()))
        self.keep.append(held[1])
        self.canvas.create_image(0, 0, image=held[1], anchor="nw", tags=("paintlayer",))

    def draw_part(self, part, card, editing=None):
        tags = ("part", "p%d" % part.id)
        getattr(self, "draw_" + ("shape" if part.kind in ("rect", "round", "oval") else part.kind)
                )(part, card, tags, editing)

    def draw_hotspot(self, part):
        x1, y1, x2, y2 = part.rect
        self.canvas.create_rectangle(x1, y1, x2, y2, outline="#3070d0" if part.visible else "#a0a0a0",
                                     dash=(4, 3), tags=("hot",))
        if not part.visible:
            self.canvas.create_text(x1 + 3, y1 + 2, text=part.name + " (hidden)", anchor="nw",
                                    fill="#808080", font=card_font(10), tags=("hot",))

    def label(self, text, x, y, anchor, font, fill, tags, width=0, justify="left"):
        opts = dict(text=text, anchor=anchor, font=font, fill=fill, tags=tags, justify=justify)
        if width:
            opts["width"] = width
        return self.canvas.create_text(x, y, **opts)

    def draw_button(self, part, card, tags, editing):
        c = self.canvas
        p = part.p
        th = ru.get_theme()
        col = th.colors
        style = p.get("style", "round")
        x1, y1, x2, y2 = part.x, part.y, part.x + part.w - 1, part.y + part.h - 1
        enabled = p.get("enabled", True)
        on = card.get(part, "hilite")
        pressed = self.pressed is part and self.inside and enabled
        font = part_font(p)
        text = p.get("text", "") if p.get("show_name", True) else ""
        cx, cy = (x1 + x2) // 2, (y1 + y2) // 2
        if style in ("checkbox", "radio"):
            ink = self.colour(p.get("fore"), "#000000") if enabled else "#808080"
            by = cy - 6
            box = self.colour(p.get("back"), "#ffffff")
            fill = ink if pressed else box
            if style == "radio":
                d.disc(c, x1 + 1, by, x1 + 13, by + 12, fill, ink, tags)
                if on:
                    d.disc(c, x1 + 5, by + 4, x1 + 9, by + 8, ink if not pressed else box, None, tags)
            else:
                d.fill(c, x1 + 1, by, x1 + 13, by + 12, ink, tags)
                d.fill(c, x1 + 2, by + 1, x1 + 12, by + 11, fill, tags)
                if on:
                    self.label("✓", x1 + 7, by + 6, "center", font, ink if not pressed else box, tags)
            if text:
                self.label(text, x1 + 20, cy, "w", font, ink, tags, part.w - 22)
            return
        if style == "transparent":
            self.button_content(part, text, font,
                                self.colour(p.get("fore"), "#000000") if enabled else "#808080",
                                tags, cx, cy)
            return              # no pressed look: a transparent button must leave the picture alone
        if style == "system":
            face = self.colour(p.get("back"), col["face"])
            ink = self.colour(p.get("fore"), col["fg"])
            lo, hi = col["shade"], col["light"]
            if pressed:
                lo, hi = hi, lo
            d.fill(c, x1, y1, x2, y2, col["border"], tags)
            d.fill(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, col["shade"] if pressed else face, tags)
            d.hline(c, x1 + 1, x2 - 2, y1 + 1, hi, tags)
            d.vline(c, x1 + 1, y1 + 1, y2 - 2, hi, tags)
            d.hline(c, x1 + 2, x2 - 1, y2 - 1, lo, tags)
            d.vline(c, x2 - 1, y1 + 2, y2 - 1, lo, tags)
            if on:
                d.frame(c, x1 + 3, y1 + 3, x2 - 3, y2 - 3, ink, 1, tags)
            self.button_content(part, text, font, ink if enabled else col["disabled"], tags,
                                cx + pressed, cy + pressed)
            return
        face = self.colour(p.get("back"), "#ffffff")
        ink = self.colour(p.get("fore"), "#000000")
        if on and style != "opaque":
            face, ink = ink, face                       # a highlighted button shows inverted
        if pressed:
            face, ink = ink, face
        if style == "opaque":
            c.create_rectangle(x1, y1, x2, y2, fill=face, outline=face, tags=tags)
        elif style == "rectangle":
            c.create_rectangle(x1, y1, x2, y2, fill=face, outline=ink, tags=tags)
        elif style == "shadow":
            c.create_rectangle(x1 + 3, y1 + 3, x2 + 2, y2 + 2, fill=ink, outline=ink, tags=tags)
            c.create_rectangle(x1, y1, x2, y2, fill=face, outline=ink, tags=tags)
        elif style == "oval":
            c.create_oval(x1, y1, x2, y2, fill=face, outline=ink, tags=tags)
        else:                                           # round
            c.create_polygon(rounded_points(x1, y1, x2, y2, 10), smooth=True, fill=face,
                             outline=ink, tags=tags)
        self.button_content(part, text, font, ink if enabled else "#808080", tags, cx, cy)

    def icon_photo(self, part):
        """The button's icon, shrunk to fit inside the button (cached), or None."""
        data = part.p.get("icon", "")
        if not data:
            return None
        key = ("icon", part.id, len(data), hash(data[:64]), part.w, part.h)
        img = self.images.get(key)
        if img is None:
            try:
                img = tk.PhotoImage(data=data)
                k = fit_down(img.width(), img.height(), part.w - 8, part.h - 8)
                if k > 1:
                    img = img.subsample(k, k)
            except tk.TclError:
                return None
            if len(self.images) > 40:
                self.images.clear()
            self.images[key] = img
        return img

    def button_content(self, part, text, font, fill, tags, cx, cy):
        """A button's picture and title, centred on (cx, cy)."""
        c, p = self.canvas, part.p
        img = self.icon_photo(part)
        pos = p.get("icon_pos", "left")
        if img is None:
            if text:
                self.label(text, cx, cy, "center", font, fill, tags, part.w - 12, "center")
            return
        self.keep.append(img)
        iw, ih = img.width(), img.height()
        if pos == "only" or not text:
            c.create_image(cx, cy, image=img, anchor="center", tags=tags)
        elif pos == "above":
            lh = font.metrics("linespace")
            top = cy - (ih + 3 + lh) // 2
            c.create_image(cx, top, image=img, anchor="n", tags=tags)
            self.label(text, cx, top + ih + 3, "n", font, fill, tags, part.w - 12, "center")
        else:
            tw = min(font.measure(text), max(10, part.w - iw - 16))
            left = cx - (iw + 6 + tw) // 2
            c.create_image(left, cy, image=img, anchor="w", tags=tags)
            self.label(text, left + iw + 6, cy, "w", font, fill, tags, tw)

    def draw_field(self, part, card, tags, editing):
        c = self.canvas
        p = part.p
        style = p.get("style", "rect")
        x1, y1, x2, y2 = part.x, part.y, part.x + part.w - 1, part.y + part.h - 1
        back = self.colour(p.get("back"), "" if style == "transparent" else "#ffffff")
        fore = self.colour(p.get("fore"), "#000000")
        if style == "shadow":
            c.create_rectangle(x1 + 3, y1 + 3, x2 + 2, y2 + 2, fill="#000000", outline="#000000",
                               tags=tags)
        if style != "transparent" or back:
            c.create_rectangle(x1, y1, x2, y2, fill=back, outline="#000000" if style != "transparent"
                               else "", tags=tags)
        if part is editing:
            return
        bar = 16 if style == "scroll" else 0
        key = (card.id, part.id)
        align = p.get("align", "left")
        runs = card.get(part, "runs")
        if runs:                                   # styled text: each run has its own font
            base = dict(font=p.get("font", ""), size=p.get("size", 12), bold=p.get("bold"),
                        italic=p.get("italic"), underline=p.get("underline"), fore=fore)
            rich = rich_lines(card.get(part, "text"), runs, base, self.measure_style,
                              self.height_style, part.w - 8 - bar)
            nlines, avail = len(rich), part.h - 6
            tail = used = 0                        # lines that fit on the last page
            for ln in reversed(rich):
                if used + ln["height"] > avail:
                    break
                used += ln["height"]
                tail += 1
            first = max(0, min(self.scroll.get(key, 0), nlines - max(1, tail)))
            self.scroll[key] = first
            y, fit = y1 + 3, 0
            for ln in rich[first:]:
                if fit and y + ln["height"] > y1 + 3 + avail:
                    break
                self.draw_rich_line(ln, x1 + 4, x2 - bar - 3, align, y, fore, tags)
                y += ln["height"]
                fit += 1
        else:
            font = part_font(p)
            lines = wrap_lines(card.get(part, "text"), font.measure, part.w - 8 - bar)
            lh = max(1, font.metrics("linespace"))
            fit = max(1, (part.h - 6) // lh)
            nlines = len(lines)
            first = max(0, min(self.scroll.get(key, 0), max(0, nlines - fit)))
            self.scroll[key] = first
            ax = {"left": x1 + 4, "center": (x1 + x2 - bar) // 2, "right": x2 - bar - 3}[align]
            anchor = {"left": "nw", "center": "n", "right": "ne"}[align]
            for i, line in enumerate(lines[first:first + fit]):
                if line:
                    self.label(line, ax, y1 + 3 + i * lh, anchor, font, fore, tags)
        if style == "scroll":
            sx = x2 - bar + 1
            c.create_rectangle(sx, y1, x2, y2, fill="#e0e0e0", outline="#000000", tags=tags)
            span = max(1, y2 - y1 - 2 * 14)
            thumb = span if nlines <= fit else max(10, span * fit // nlines)
            top = y1 + 14 + (0 if nlines <= fit else
                             (span - thumb) * first // max(1, nlines - fit))
            c.create_rectangle(sx + 1, top, x2 - 1, top + thumb, fill="#a0a0a0", outline="#000000",
                               tags=tags)
            self.label("▲", (sx + x2) // 2, y1 + 7, "center", card_font(8), "#000000", tags)
            self.label("▼", (sx + x2) // 2, y2 - 7, "center", card_font(8), "#000000", tags)

    @staticmethod
    def measure_style(text, st):
        return style_font(st).measure(text)

    @staticmethod
    def height_style(st):
        return max(1, style_font(st).metrics("linespace"))

    def draw_rich_line(self, ln, left, right, align, y, fore, tags):
        """One line of styled text: its pieces side by side, bottoms level."""
        x = left if align == "left" else right - ln["width"] if align == "right" \
            else (left + right - ln["width"]) // 2
        for text, st in ln["segments"]:
            self.label(text, x, y + ln["height"], "sw", style_font(st),
                       self.colour(st[5], fore), tags)
            x += self.measure_style(text, st)

    def draw_shape(self, part, card, tags, editing):
        c = self.canvas
        p = part.p
        x1, y1, x2, y2 = part.x, part.y, part.x + part.w, part.y + part.h
        fill, line = self.colour(p.get("fill")), self.colour(p.get("outline"), "")
        width = max(1, int(p.get("width", 1))) if line else 0
        if part.kind == "rect":
            c.create_rectangle(x1, y1, x2, y2, fill=fill, outline=line, width=width, tags=tags)
        elif part.kind == "oval":
            c.create_oval(x1, y1, x2, y2, fill=fill, outline=line, width=width, tags=tags)
        else:
            c.create_polygon(rounded_points(x1, y1, x2, y2, 14), smooth=True, fill=fill,
                             outline=line, width=width, tags=tags)

    def _coords(self, part):
        return [v for pt in part.points() for v in pt]

    def draw_line(self, part, card, tags, editing):
        p = part.p
        pts = self._coords(part)
        if len(pts) >= 4:
            self.canvas.create_line(*pts, fill=self.colour(p.get("outline"), "#000000"),
                                    width=max(1, int(p.get("width", 1))), tags=tags,
                                    arrow=p.get("arrow") or "none", capstyle="round")

    def draw_pencil(self, part, card, tags, editing):
        p = part.p
        pts = self._coords(part)
        if len(pts) >= 4:
            self.canvas.create_line(*pts, fill=self.colour(p.get("outline"), "#000000"),
                                    width=max(1, int(p.get("width", 1))), tags=tags,
                                    capstyle="round", joinstyle="round")

    def draw_poly(self, part, card, tags, editing):
        p = part.p
        pts = self._coords(part)
        if len(pts) < 4:
            return
        line = self.colour(p.get("outline"), "")
        width = max(1, int(p.get("width", 1)))
        if p.get("closed", True) and len(pts) >= 6:
            self.canvas.create_polygon(*pts, fill=self.colour(p.get("fill")), outline=line,
                                       width=width if line else 0, tags=tags)
        else:
            self.canvas.create_line(*pts, fill=line or "#000000", width=width, tags=tags)

    def draw_text(self, part, card, tags, editing):
        p = part.p
        font = part_font(p, 16)
        fore = self.colour(p.get("fore"), "#000000")
        lh = max(1, font.metrics("linespace"))
        align = p.get("align", "left")
        ax = {"left": part.x, "center": part.x + part.w // 2, "right": part.x + part.w}[align]
        anchor = {"left": "nw", "center": "n", "right": "ne"}[align]
        for i, line in enumerate(wrap_lines(p.get("text", ""), font.measure, part.w)):
            if line:
                self.label(line, ax, part.y + i * lh, anchor, font, fore, tags)

    def photo(self, part):
        """The picture of an image part scaled to its box (cached), or None."""
        data = part.p.get("data", "")
        if not data:
            return None
        key = (part.id, len(data), hash(data[:64]), part.w, part.h, bool(part.p.get("stretch")))
        img = self.images.get(key)
        if img is None:
            try:
                img = tk.PhotoImage(data=data)
                if part.p.get("stretch", True):
                    zx, sx = scale_ratio(part.w, img.width())
                    zy, sy = scale_ratio(part.h, img.height())
                    if (zx, sx, zy, sy) != (1, 1, 1, 1):
                        img = img.zoom(zx, zy).subsample(sx, sy)
            except tk.TclError:
                return None
            if len(self.images) > 40:
                self.images.clear()
            self.images[key] = img
        return img

    def draw_image(self, part, card, tags, editing):
        img = self.photo(part)
        x1, y1, x2, y2 = part.rect
        if img is None:
            self.canvas.create_rectangle(x1, y1, x2, y2, outline="#808080", dash=(2, 2), tags=tags)
            self.label("(picture)", (x1 + x2) // 2, (y1 + y2) // 2, "center", card_font(11),
                       "#808080", tags)
            return
        self.keep.append(img)
        self.canvas.create_image(x1, y1, image=img, anchor="nw", tags=tags)

    def draw_selection(self):
        deck = self.deck
        shown = {id(p) for p in self.editable()}
        c = self.canvas
        sel = [p for p in deck.sel if id(p) in shown]
        for p in sel:
            x1, y1, x2, y2 = p.rect
            c.create_rectangle(x1 - 1, y1 - 1, x2 + 1, y2 + 1, outline="#000000", dash=(3, 3),
                               tags=("sel",))
        if len(sel) == 1:
            for hx, hy in handle_points(sel[0]).values():
                c.create_rectangle(hx - 3, hy - 3, hx + 3, hy + 3, fill="#000000", outline="#ffffff",
                                   tags=("sel",))

    def draw_rubber(self):
        c = self.canvas
        dr = self.drag
        if dr and dr["mode"] in ("create", "marquee") and dr.get("moved"):
            x0, y0, x1, y1 = dr["x0"], dr["y0"], dr["x1"], dr["y1"]
            if dr["mode"] == "create" and dr["tool"] == "line":
                c.create_line(x0, y0, x1, y1, dash=(4, 3), tags=("rubber",))
            elif dr["mode"] == "create" and dr["tool"] in ("oval",):
                c.create_oval(x0, y0, x1, y1, dash=(4, 3), tags=("rubber",))
            else:
                c.create_rectangle(x0, y0, x1, y1, dash=(4, 3), tags=("rubber",))
        elif dr and dr["mode"] == "pencil" and len(dr["pts"]) > 1:
            c.create_line(*[v for pt in dr["pts"] for v in pt], fill="#3070d0", tags=("rubber",))
        elif dr and dr["mode"] == "pshape" and dr.get("moved"):
            x0, y0, x1, y1 = self.shape_ends(dr)
            kind = dr["tool"]
            opts = dict(outline="#3070d0", dash=(4, 3), tags=("rubber",))
            if kind == "p_line":
                c.create_line(x0, y0, x1, y1, fill="#3070d0", dash=(4, 3), tags=("rubber",))
            elif kind == "p_oval":
                c.create_oval(x0, y0, x1, y1, **opts)
            else:
                c.create_rectangle(x0, y0, x1, y1, **opts)
        elif dr and dr["mode"] == "psel" and dr.get("moved"):
            c.create_rectangle(dr["x0"], dr["y0"], dr["x1"], dr["y1"], outline="#000000",
                               dash=(4, 3), tags=("rubber",))
        elif dr and dr["mode"] == "pmove":
            x, y, w, h = dr["rect"]
            self.keep.append(dr["photo"])
            c.create_image(x + dr["dx"], y + dr["dy"], image=dr["photo"], anchor="nw",
                           tags=("rubber",))
            c.create_rectangle(x + dr["dx"], y + dr["dy"], x + dr["dx"] + w, y + dr["dy"] + h,
                               outline="#000000", dash=(4, 3), tags=("rubber",))
        if self.poly:
            pts = list(self.poly) + [self.pointer]
            c.create_line(*[v for pt in pts for v in pt], fill="#3070d0", dash=(4, 3),
                          tags=("rubber",))

    # ---- painting ---------------------------------------------------------------------------
    def shape_ends(self, dr):
        """The end points of a line / box being dragged out, Shift making it true."""
        x0, y0, x1, y1 = dr["x0"], dr["y0"], dr["x1"], dr["y1"]
        if dr.get("shift"):
            if dr["tool"] == "p_line":
                x1, y1 = constrain_line(x0, y0, x1, y1)
            else:
                x1, y1 = constrain_square(x0, y0, x1, y1)
        return x0, y0, x1, y1

    def apply_stroke(self, layer, tool, a, b):
        deck = self.deck
        rgba, size = deck.paint_rgba(), deck.paint_size
        if tool == "p_pencil":
            layer.line(a[0], a[1], b[0], b[1], 1, rgba)
        elif tool == "p_brush":
            layer.line(a[0], a[1], b[0], b[1], size, rgba)
        elif tool == "p_eraser":
            layer.line(a[0], a[1], b[0], b[1], max(6, size * 3), (0, 0, 0, 0))
        else:                                                   # spray can
            layer.spray(b[0], b[1], max(6, size * 3), rgba, count=10 + size * 2)

    def paint_press(self, e, tool):
        deck = self.deck
        x, y = e.x, e.y
        if tool == "p_select":
            sel = deck.paint_sel
            if sel and sel[0] <= x < sel[0] + sel[2] and sel[1] <= y < sel[1] + sel[3]:
                layer = deck.paint_layer(True)
                buf = layer.crop(*sel)
                if buf is not None:
                    deck.checkpoint()
                    layer.clear_rect(*sel)
                    self.drag = dict(mode="pmove", buf=buf, rect=sel, x0=x, y0=y, dx=0, dy=0,
                                     photo=tk.PhotoImage(data=buf.png_b64()))
                    self.paint()
                    return
            deck.paint_sel = None
            self.drag = dict(mode="psel", x0=x, y0=y, x1=x, y1=y, moved=False)
            self.paint()
            return
        layer = deck.paint_layer(True)
        if tool == "p_fill":
            deck.checkpoint()
            layer.flood(x, y, deck.paint_rgba())
            self.paint()
        elif tool in ("p_pencil", "p_brush", "p_eraser", "p_spray"):
            deck.checkpoint()
            self.drag = dict(mode="stroke", tool=tool, last=(x, y))
            self.apply_stroke(layer, tool, (x, y), (x, y))
            self.paint()
        else:
            self.drag = dict(mode="pshape", tool=tool, x0=x, y0=y, x1=x, y1=y, moved=False,
                             shift=bool(e.state & 1))

    def paint_motion(self, e):
        deck = self.deck
        dr = self.drag
        x, y = e.x, e.y
        mode = dr["mode"]
        if mode == "stroke":
            self.apply_stroke(deck.paint_layer(True), dr["tool"], dr["last"], (x, y))
            dr["last"] = (x, y)
        elif mode == "pmove":
            dr["dx"], dr["dy"] = x - dr["x0"], y - dr["y0"]
        else:
            dr["x1"], dr["y1"] = x, y
            dr["shift"] = bool(e.state & 1)
            dr["moved"] = dr["moved"] or abs(x - dr["x0"]) + abs(y - dr["y0"]) >= 3
        self.paint()

    def paint_release(self, e, dr):
        deck = self.deck
        mode = dr["mode"]
        if mode == "pmove":
            x, y, w, h = dr["rect"]
            deck.paint_layer(True).paste(dr["buf"], x + dr["dx"], y + dr["dy"])
            deck.paint_sel = (x + dr["dx"], y + dr["dy"], w, h)
        elif mode == "psel":
            x0, x1 = sorted((dr["x0"], dr["x1"]))
            y0, y1 = sorted((dr["y0"], dr["y1"]))
            x0, y0 = max(0, x0), max(0, y0)
            x1, y1 = min(deck.stack.w, x1), min(deck.stack.h, y1)
            deck.paint_sel = (x0, y0, x1 - x0, y1 - y0) if dr["moved"] and x1 > x0 and y1 > y0 \
                else None
        elif mode == "pshape" and dr["moved"]:
            layer = deck.paint_layer(True)
            deck.checkpoint()
            x0, y0, x1, y1 = self.shape_ends(dr)
            rgba, size = deck.paint_rgba(), deck.paint_size
            fill = rgba if deck.paint_fill else None
            if dr["tool"] == "p_line":
                layer.line(x0, y0, x1, y1, size, rgba)
            elif dr["tool"] == "p_rect":
                layer.rect(x0, y0, x1, y1, size, rgba, fill)
            else:
                layer.oval(x0, y0, x1, y1, size, rgba, fill)
        self.paint()

    def draw_paint_selection(self):
        sel = self.deck.paint_sel
        if sel and not (self.drag and self.drag["mode"] == "pmove"):
            x, y, w, h = sel
            self.canvas.create_rectangle(x, y, x + w, y + h, outline="#000000", dash=(4, 3),
                                         tags=("sel",))

    # ---- visual effects ------------------------------------------------------------------------
    def play_effect(self, old, effect):
        """Animate from ``old`` (the card just left) to the card now showing."""
        self.finish_effect()
        name, speed = effect
        deck = self.deck
        if name not in EFFECTS or name == "none" or deck.tool != "browse":
            return
        w, h = deck.stack.w, deck.stack.h
        c = self.canvas
        geo = effect_geometry(name, 0.0, w, h)
        overlays = {}
        for which in ("old", "new"):
            if which in geo:
                ov = tk.Canvas(c.master, highlightthickness=0, bd=0, width=w, height=h,
                               scrollregion=(0, 0, w, h))
                self.paint(old if which == "old" else deck.card, ov)
                overlays[which] = ov
        self.effect_state = dict(overlays=overlays, name=name, t0=time.monotonic(),
                                 ms=EFFECT_MS.get(speed, 500), handle=None)
        self._effect_frame()

    def _effect_frame(self):
        st = self.effect_state
        if st is None:
            return
        w, h = self.deck.stack.w, self.deck.stack.h
        p = (time.monotonic() - st["t0"]) * 1000.0 / st["ms"]
        if p >= 1:
            self.finish_effect()
            return
        for which, (x, y, cw, ch, sx, sy) in effect_geometry(st["name"], p, w, h).items():
            ov = st["overlays"][which]
            ov.place(in_=self.canvas, x=x, y=y, width=cw, height=ch)
            ov.xview_moveto(sx / float(w))
            ov.yview_moveto(sy / float(h))
        st["handle"] = self.canvas.after(15, self._effect_frame)

    def finish_effect(self):
        st, self.effect_state = self.effect_state, None
        if not st:
            return
        if st["handle"] is not None:
            try:
                self.canvas.after_cancel(st["handle"])
            except tk.TclError:
                pass
        for ov in st["overlays"].values():
            try:
                ov.destroy()
            except tk.TclError:
                pass

    # ---- field editing -----------------------------------------------------------------
    def begin_edit(self, part):
        card = self.deck.card
        if self.edit and self.edit["part"] is part:
            return
        self.end_edit()
        p = part.p
        font = part_font(p)
        back = self.colour(p.get("back"), "#ffffff")
        fore = self.colour(p.get("fore"), "#000000")
        t = tk.Text(self.canvas, wrap="word", bd=0, highlightthickness=0, relief="flat",
                    font=font, bg=back, fg=fore, insertbackground=fore, padx=2, pady=1, undo=True)
        t.insert("1.0", card.get(part, "text"))
        self.edit = dict(part=part, widget=t, card=card, styles={})
        self.last_sel = None
        self.write_runs(t, card.get(part, "runs"))
        t.edit_modified(False)
        t.bind("<<Modified>>", self._edit_modified)
        t.bind("<KeyPress>", self._edit_key)
        t.bind("<FocusOut>", lambda e: self.end_edit())
        t.bind("<Escape>", lambda e: (self.end_edit(), "break")[1])
        self.deck.engine.send(part, "open_field")
        self.paint()
        t.focus_set()
        t.mark_set("insert", "end")

    def _sync_to_model(self):
        """Let scripts see what has been typed so far."""
        e = self.edit
        text = e["widget"].get("1.0", "end-1c")
        if text != e["card"].get(e["part"], "text"):
            e["card"].set(e["part"], "text", text)
            self.deck.mark_dirty()

    def _sync_from_model(self):
        """Show in the editor what a script did to the field's text."""
        e = self.edit
        if not e:
            return
        t, part, card = e["widget"], e["part"], e["card"]
        text = card.get(part, "text")
        if text != t.get("1.0", "end-1c"):
            t.delete("1.0", "end")
            t.insert("1.0", text)
            self.write_runs(t, card.get(part, "runs"))
            t.edit_modified(False)
            t.mark_set("insert", "end")

    def _edit_key(self, e):
        """A key typed in a field: ``key_down`` (a handler returning False cancels the key)."""
        eng = self.deck.engine
        part = self.edit["part"]
        if not eng.wants(part, "key_down"):
            return None
        key = e.char if e.char and e.char.isprintable() else e.keysym
        self._sync_to_model()
        eng.send(part, "key_down", key)
        if eng.last_return is False:
            return "break"
        self._sync_from_model()
        return None

    def _edit_modified(self, ev=None):
        """The field's text changed: ``text_change``."""
        e = self.edit
        if not e or not e["widget"].edit_modified():
            return
        e["widget"].edit_modified(False)
        eng = self.deck.engine
        if eng.wants(e["part"], "text_change"):
            self._sync_to_model()
            eng.send(e["part"], "text_change")
            self._sync_from_model()

    @staticmethod
    def offset(t, index):
        """Character offset of a Text index."""
        return len(t.get("1.0", index))

    def write_runs(self, t, runs):
        """Show ``runs`` in the editor as tagged text."""
        styles = self.edit["styles"]
        for name in list(styles):
            t.tag_delete(name)
        styles.clear()
        part = self.edit["part"]
        p = part.p
        base = dict(font=p.get("font", ""), size=p.get("size", 12), bold=p.get("bold"),
                    italic=p.get("italic"), underline=p.get("underline"),
                    fore=self.colour(p.get("fore"), "#000000"))
        for s, e, st in clip_runs(runs, len(t.get("1.0", "end-1c"))):
            name = "sty%d" % len(styles)
            styles[name] = st
            merged = style_tuple(dict(base, **st))
            t.tag_configure(name, font=style_font(merged),
                            foreground=self.colour(merged[5], base["fore"]))
            t.tag_add(name, "1.0+%dc" % s, "1.0+%dc" % e)
        t.tag_raise("sel")

    def read_runs(self, t, e=None):
        """The styled runs the editor's tags describe."""
        e = e or self.edit
        out = []
        for name, st in e["styles"].items():
            rng = t.tag_ranges(name)
            for i in range(0, len(rng), 2):
                out.append([self.offset(t, rng[i]), self.offset(t, rng[i + 1]), dict(st)])
        return clip_runs(out, len(t.get("1.0", "end-1c")))

    def _selected_text(self):
        """What text is selected: (part, card, start, end, text, runs, widget), where
        ``widget`` is the editor (None if editing has just ended).  None if nothing is."""
        e = self.edit
        if e:
            t = e["widget"]
            sel = t.tag_ranges("sel")
            if not sel:
                return None
            return (e["part"], e["card"], self.offset(t, sel[0]), self.offset(t, sel[1]),
                    t.get("1.0", "end-1c"), self.read_runs(t), t)
        ls = self.last_sel
        if not ls or ls[1] is not self.deck.card or ls[0] not in ls[1].all_parts():
            return None
        part, card, s, en = ls
        return part, card, s, en, card.get(part, "text"), card.get(part, "runs"), None

    def selection_style(self):
        """The text style where the selection starts (a dict), or None if no text is selected."""
        got = self._selected_text()
        if got is None:
            return None
        part, card, s, en, text, runs, t = got
        p = part.p
        cur = dict(font=p.get("font", ""), size=p.get("size", 12), bold=p.get("bold"),
                   italic=p.get("italic"), underline=p.get("underline"), fore=p.get("fore", ""))
        cur.update(style_at(runs, s))
        return cur

    def style_selection(self, change):
        """Give the selected text (in the field being edited, or the one just left) the
        style ``change`` (a dict).  False when there is no selected text."""
        got = self._selected_text()
        if got is None:
            return False
        part, card, s, en, text, runs, t = got
        runs = apply_style(runs, s, en, change, len(text))
        if t is not None:
            self.write_runs(t, runs)
            t.tag_add("sel", "1.0+%dc" % s, "1.0+%dc" % en)
        else:
            card.set(part, "runs", runs)
            self.deck.mark_dirty()
            self.paint()
        return True

    def _place_editor(self):
        e = self.edit
        part = e["part"]
        bar = 16 if part.p.get("style") == "scroll" else 0
        c = self.canvas
        item = c.find_withtag("editor")
        if item:
            c.coords("editor", part.x + 2, part.y + 2)
            c.itemconfigure("editor", width=part.w - 4 - bar, height=part.h - 4)
            c.tag_raise("editor")
        else:
            c.create_window(part.x + 2, part.y + 2, anchor="nw", width=part.w - 4 - bar,
                            height=part.h - 4, window=e["widget"], tags=("editor",))

    def end_edit(self):
        e, self.edit = self.edit, None
        if not e:
            return
        part, t, card = e["part"], e["widget"], e["card"]
        try:
            text = t.get("1.0", "end-1c")
            runs = self.read_runs(t, e)
            sel = t.tag_ranges("sel")
            self.last_sel = ((part, card, self.offset(t, sel[0]), self.offset(t, sel[1]))
                             if sel else None)        # menus need it: they take the focus
        except tk.TclError:
            text, runs = None, None
        if text is not None and text != card.get(part, "text"):
            card.set(part, "text", text)
            self.deck.mark_dirty()
        if runs is not None and runs != clip_runs(card.get(part, "runs"), len(text)):
            card.set(part, "runs", runs)
            self.deck.mark_dirty()
        try:
            t.destroy()
        except tk.TclError:
            pass
        if card is self.deck.card:
            self.deck.engine.send(part, "close_field")
            self.paint()
            self.canvas.focus_set()

    # ---- events ----------------------------------------------------------------------------
    def blocked(self):
        """True while an effect plays or a script is stopped in the debugger."""
        return bool(self.effect_state) or self.deck.engine.dbg.paused

    def on_press(self, e):
        if self.blocked():
            return
        self.canvas.focus_set()
        if self.edit:
            self.end_edit()
        self.last_sel = None
        self.dbl = False
        tool = self.deck.tool
        self.pointer = (e.x, e.y)
        if tool == "browse":
            self.browse_press(e)
        elif tool == "select":
            self.select_press(e)
        elif is_paint(tool):
            self.paint_press(e, tool)
        else:
            self.create_press(e, tool)

    def on_motion(self, e):
        self.pointer = (e.x, e.y)
        tool = self.deck.tool
        if tool == "browse":
            self.browse_motion(e)
        elif self.drag:
            self.drag_motion(e)

    def on_release(self, e):
        if self.blocked():
            return
        tool = self.deck.tool
        if tool == "browse":
            self.browse_release(e)
        elif self.drag:
            self.drag_release(e)

    def on_double(self, e):
        deck = self.deck
        if deck.tool == "poly" and self.poly:
            self.finish_poly()
        elif deck.tool == "select":
            part = self.hit_select(e.x, e.y)
            if part:
                deck.select([part])
                deck.object_info(part)
        elif deck.tool != "select":
            self.on_press(e)             # a second click is an ordinary click for the others
            self.dbl = deck.tool == "browse"

    # ---- Browse ---------------------------------------------------------------------------------
    def browse_press(self, e):
        deck = self.deck
        part = self.hit_browse(e.x, e.y)
        self.drag = None
        self.pressed, self.inside, self.card_press = part, True, part is None
        if part is None:
            deck.engine.send(deck.card, "mouse_down", e.x, e.y)
            return
        if part.kind == "field" and part.p.get("style") == "scroll" and e.x >= part.x + part.w - 16:
            self.pressed = None
            self.scroll_click(part, e.y)
            return
        deck.engine.send(part, "mouse_down", e.x, e.y)
        self.paint()

    def browse_motion(self, e):
        part = self.pressed
        if part is not None:
            inside = part.hit(e.x, e.y)
            if inside != self.inside:
                self.inside = inside
                self.paint()
        eng = self.deck.engine
        target = part if part is not None else self.deck.card if self.card_press else None
        if target is not None and eng.wants(target, "mouse_drag"):
            eng.send(target, "mouse_drag", e.x, e.y)

    def browse_release(self, e):
        deck = self.deck
        part, self.pressed = self.pressed, None
        was_card, self.card_press = self.card_press, False
        dbl, self.dbl = self.dbl, False
        if part is None:
            if was_card:
                deck.engine.send(deck.card, "mouse_up", e.x, e.y)
                if dbl:
                    deck.engine.send(deck.card, "mouse_double_click", e.x, e.y)
            return
        if part not in deck.card.all_parts():       # a script moved us on
            self.paint()
            return
        if part.hit(e.x, e.y):
            if part.kind == "field" and not part.p.get("locked"):
                self.begin_edit(part)
                return
            deck.engine.click_part(deck.card, part, e.x, e.y)
            if dbl and part in deck.card.all_parts():
                deck.engine.send(part, "mouse_double_click", e.x, e.y)
        self.paint()

    def on_hover(self, e):
        self.pointer = (e.x, e.y)
        deck = self.deck
        if self.blocked():
            return
        if deck.tool == "browse":
            part = self.hit_browse(e.x, e.y)
            self.set_hover(part)
            eng = deck.engine
            if eng.enabled and self.pressed is None:
                target = part if part is not None else deck.card
                if eng.wants(target, "mouse_move"):
                    eng.send(target, "mouse_move", e.x, e.y)
                if part is not None and part in deck.card.all_parts() \
                        and eng.wants(part, "mouse_within"):
                    eng.send(part, "mouse_within", e.x, e.y)
            hand = part is not None and (part.kind == "button" or
                                         (part.kind == "field" and not part.p.get("locked")))
            self.canvas.configure(cursor="hand2" if part is not None and part.kind == "button"
                                  else "xterm" if hand else "arrow")
        elif deck.tool == "select" and len(deck.sel) == 1:
            h = self.handle_at(deck.sel[0], e.x, e.y)
            self.canvas.configure(cursor=HANDLE_CURSORS[h] if h else "arrow")
        elif self.poly:
            self.paint()

    def set_hover(self, part):
        if part is self.hover:
            return
        old, self.hover = self.hover, part
        deck = self.deck
        if old is not None and old in deck.card.all_parts():
            deck.engine.send(old, "mouse_leave")
        if part is not None and self.pressed is None:
            deck.engine.send(part, "mouse_enter")

    def scroll_click(self, part, y):
        key = (self.deck.card.id, part.id)
        self.scroll[key] = max(0, self.scroll.get(key, 0) + (-3 if y < part.y + part.h // 2 else 3))
        self.paint()

    def on_wheel(self, e):
        part = self.hit_browse(e.x, e.y)
        if part is not None and part.kind == "field" and part.p.get("style") == "scroll":
            key = (self.deck.card.id, part.id)
            self.scroll[key] = max(0, self.scroll.get(key, 0) + (-1 if e.delta > 0 else 1))
            self.paint()

    def on_key(self, e):
        deck = self.deck
        if self.blocked():
            return
        if deck.tool == "browse":
            key = e.char if e.char and e.char.isprintable() else e.keysym
            deck.engine.send(deck.card, "key_down", key)
            return
        if is_paint(deck.tool):
            if e.keysym in ("Delete", "BackSpace"):
                deck.delete_selection()
            elif e.keysym == "Escape":
                deck.paint_sel = None
                self.paint()
            return
        step = GRID if e.state & 1 else 1
        moves = dict(Left=(-step, 0), Right=(step, 0), Up=(0, -step), Down=(0, step))
        if e.keysym in moves and deck.sel:
            deck.nudge(*moves[e.keysym])
        elif e.keysym in ("Delete", "BackSpace") and deck.sel:
            deck.delete_selection()
        elif e.keysym == "Escape":
            self.poly = None
            deck.select([])
        elif e.keysym == "Return" and self.poly:
            self.finish_poly()

    # ---- Select ------------------------------------------------------------------------------------
    def select_press(self, e):
        deck = self.deck
        x, y = e.x, e.y
        shift = bool(e.state & 1)
        if len(deck.sel) == 1 and not shift:
            h = self.handle_at(deck.sel[0], x, y)
            if h:
                p = deck.sel[0]
                self.drag = dict(mode="resize", handle=h, part=p, x0=x, y0=y,
                                 rect=(p.x, p.y, p.w, p.h), moved=False)
                return
        part = self.hit_select(x, y)
        if part is not None:
            if shift:
                deck.select([q for q in deck.sel if q is not part] if part in deck.sel
                            else deck.sel + [part])
                return
            if part not in deck.sel:
                deck.select([part])
            self.drag = dict(mode="move", x0=x, y0=y, moved=False,
                             orig={id(q): (q.x, q.y) for q in deck.sel})
        else:
            if not shift:
                deck.select([])
            self.drag = dict(mode="marquee", x0=x, y0=y, x1=x, y1=y, moved=False)

    def create_press(self, e, tool):
        deck = self.deck
        x, y = e.x, e.y
        if tool == "poly":
            pt = (self.snap(x), self.snap(y))
            if self.poly and len(self.poly) >= 3 and \
                    math_dist(pt, self.poly[0]) < 8:          # back at the start: close it
                self.finish_poly()
                return
            self.poly = (self.poly or []) + [pt]
            self.paint()
            return
        if tool == "pencil":
            self.drag = dict(mode="pencil", pts=[(x, y)], moved=False)
            return
        self.drag = dict(mode="create", tool=tool, x0=self.snap(x), y0=self.snap(y),
                         x1=self.snap(x), y1=self.snap(y), moved=False)

    def drag_motion(self, e):
        deck = self.deck
        dr = self.drag
        x, y = e.x, e.y
        mode = dr["mode"]
        if mode in ("stroke", "pshape", "psel", "pmove"):
            return self.paint_motion(e)
        if mode == "move":
            if not dr["moved"] and abs(x - dr["x0"]) + abs(y - dr["y0"]) < 3:
                return
            if not dr["moved"]:
                deck.checkpoint()
                dr["moved"] = True
            for q in deck.sel:
                ox, oy = dr["orig"][id(q)]
                q.x, q.y = self.snap(ox + x - dr["x0"]), self.snap(oy + y - dr["y0"])
        elif mode == "resize":
            if not dr["moved"]:
                deck.checkpoint()
                dr["moved"] = True
            p = dr["part"]
            p.x, p.y, p.w, p.h = resized(dr["rect"], dr["handle"], x - dr["x0"], y - dr["y0"],
                                         self.snap)
        elif mode == "pencil":
            last = dr["pts"][-1]
            if abs(x - last[0]) + abs(y - last[1]) >= 3:
                dr["pts"].append((x, y))
                dr["moved"] = True
        else:                                                  # create / marquee
            if mode == "create":
                dr["x1"], dr["y1"] = self.snap(x), self.snap(y)
            else:
                dr["x1"], dr["y1"] = x, y
            dr["moved"] = dr["moved"] or abs(x - dr["x0"]) + abs(y - dr["y0"]) >= 3
        self.paint()

    def drag_release(self, e):
        deck = self.deck
        dr, self.drag = self.drag, None
        mode = dr["mode"]
        if mode in ("stroke", "pshape", "psel", "pmove"):
            return self.paint_release(e, dr)
        if mode == "marquee":
            x1, x2 = sorted((dr["x0"], dr["x1"]))
            y1, y2 = sorted((dr["y0"], dr["y1"]))
            if dr["moved"]:
                found = [p for p in self.editable()
                         if p.x < x2 and p.x + p.w > x1 and p.y < y2 and p.y + p.h > y1]
                deck.select(found)
                return
        elif mode == "create":
            deck.finish_create(dr)
            return
        elif mode == "pencil":
            if len(dr["pts"]) >= 2:
                deck.create_pencil(dr["pts"])
            return
        deck.select(deck.sel)                    # repaint, drop the rubber band

    def finish_poly(self):
        pts, self.poly = self.poly, None
        if pts and len(pts) >= 3:
            self.deck.create_polygon(pts)
        else:
            self.paint()

    def on_context(self, e):
        deck = self.deck
        if deck.tool == "browse" or is_paint(deck.tool):
            return None
        part = self.hit_select(e.x, e.y)
        if part is not None and part not in deck.sel:
            deck.select([part])
        return deck.context_menu(e, part)


def math_dist(a, b):
    return math.hypot(a[0] - b[0], a[1] - b[1])


# ==========================================================================
# The Tools palette
# ==========================================================================
def draw_tool_icon(c, tool, x, y, ink, paper):
    """A 24 x 20 picture of ``tool`` with its top-left at (x, y)."""
    if tool in ("p_line", "p_rect", "p_oval"):          # the shape, plus a pixel to say "bitmap"
        _draw_base_icon(c, tool[2:], x, y, ink, paper)
        c.create_rectangle(x + 19, y + 14, x + 23, y + 18, fill=ink, outline=ink)
    elif tool.startswith("p_"):
        _draw_paint_icon(c, tool, x, y, ink, paper)
    else:
        _draw_base_icon(c, tool, x, y, ink, paper)


def _draw_paint_icon(c, tool, x, y, ink, paper):
    def poly(pts, **kw):
        c.create_polygon(*[v + (x if i % 2 == 0 else y) for i, v in enumerate(pts)], **kw)
    if tool == "p_pencil":
        poly((4, 17, 5, 12, 16, 2, 20, 6, 9, 16), fill=paper, outline=ink)
    elif tool == "p_brush":
        poly((15, 2, 20, 7, 12, 14, 8, 10), fill=paper, outline=ink)
        poly((8, 10, 12, 14, 8, 18, 3, 18, 4, 13), fill=ink, outline=ink)
    elif tool == "p_eraser":
        poly((3, 13, 11, 4, 21, 9, 13, 18), fill=paper, outline=ink)
        poly((3, 13, 7, 15, 13, 18, 11, 12), fill=ink, outline=ink)
    elif tool == "p_spray":
        c.create_rectangle(x + 4, y + 8, x + 12, y + 18, fill=paper, outline=ink)
        c.create_rectangle(x + 6, y + 4, x + 10, y + 8, fill=ink, outline=ink)
        for dx, dy in ((15, 5), (18, 8), (16, 11), (20, 4), (19, 12), (14, 8)):
            c.create_rectangle(x + dx, y + dy, x + dx + 1, y + dy + 1, fill=ink, outline=ink)
    elif tool == "p_fill":
        poly((4, 9, 11, 2, 18, 9, 11, 16), fill=paper, outline=ink)
        poly((19, 11, 21, 15, 17, 15), fill=ink, outline=ink)
        c.create_line(x + 4, y + 9, x + 18, y + 9, fill=ink)
    else:                                                  # p_select: a box of marching ants
        c.create_rectangle(x + 3, y + 3, x + 21, y + 17, outline=ink, dash=(3, 2), fill=paper)


def _draw_base_icon(c, tool, x, y, ink, paper):
    def line(*pts, **kw):
        c.create_line(*[v + (x if i % 2 == 0 else y) for i, v in enumerate(pts)], fill=ink, **kw)

    def rect(x1, y1, x2, y2, fill="", **kw):
        c.create_rectangle(x + x1, y + y1, x + x2, y + y2, outline=ink, fill=fill, **kw)

    if tool == "browse":                                   # a pointing hand
        c.create_polygon(*[v + (x if i % 2 == 0 else y) for i, v in enumerate(
            (9, 1, 12, 1, 12, 8, 14, 8, 14, 9, 17, 9, 17, 10, 20, 10, 20, 16, 17, 19, 9, 19,
             5, 12, 7, 12, 9, 14))], fill=paper, outline=ink)
    elif tool == "select":                                 # an arrow
        c.create_polygon(*[v + (x if i % 2 == 0 else y) for i, v in enumerate(
            (6, 1, 6, 17, 10, 13, 13, 19, 15, 18, 12, 12, 17, 12))], fill=paper, outline=ink)
    elif tool == "button":
        c.create_polygon(*[v + (x if i % 2 == 0 else y) for i, v in enumerate(
            rounded_points(2, 4, 22, 16, 5))], smooth=True, fill=paper, outline=ink)
        line(8, 10, 16, 10)
    elif tool == "field":
        rect(2, 3, 22, 17, paper)
        line(5, 8, 19, 8)
        line(5, 12, 15, 12)
    elif tool == "rect":
        rect(3, 4, 21, 16, paper)
    elif tool == "round":
        c.create_polygon(*[v + (x if i % 2 == 0 else y) for i, v in enumerate(
            rounded_points(3, 4, 21, 16, 6))], smooth=True, fill=paper, outline=ink)
    elif tool == "oval":
        c.create_oval(x + 3, y + 3, x + 21, y + 17, outline=ink, fill=paper)
    elif tool == "line":
        line(4, 17, 20, 3, width=2)
    elif tool == "poly":
        c.create_polygon(*[v + (x if i % 2 == 0 else y) for i, v in enumerate(
            (12, 2, 21, 8, 17, 18, 7, 18, 3, 8))], fill=paper, outline=ink)
    elif tool == "pencil":
        c.create_polygon(*[v + (x if i % 2 == 0 else y) for i, v in enumerate(
            (4, 17, 5, 12, 16, 2, 20, 6, 9, 16))], fill=paper, outline=ink)
    elif tool == "text":
        c.create_text(x + 12, y + 10, text="A", fill=ink, font=card_font(16, True))
    elif tool == "image":
        rect(2, 3, 22, 17, paper)
        c.create_polygon(*[v + (x if i % 2 == 0 else y) for i, v in enumerate(
            (3, 16, 9, 8, 13, 13, 16, 10, 21, 16))], fill=ink, outline=ink)
        c.create_oval(x + 15, y + 5, x + 19, y + 9, outline=ink, fill=paper)


class ToolPalette:
    """The Tools window.  Click a tool to pick it, double-click to drop an object in
    the middle of the card, or drag an object tool off the palette and onto the card.
    The Paint section's colour, brush size and Fill setting live underneath."""
    COLS, CELL_W, CELL_H, GAP = 2, 42, 32, 10

    @classmethod
    def slots(cls):
        """``[(tool, x, y)]``: where every tile is."""
        out, y = [], 2
        for group in (OBJECT_TOOLS, PAINT_TOOLS):
            for i, tool in enumerate(group):
                out.append((tool, 2 + (i % cls.COLS) * cls.CELL_W, y + (i // cls.COLS) * cls.CELL_H))
            y += -(-len(group) // cls.COLS) * cls.CELL_H + cls.GAP
        return out

    @classmethod
    def canvas_size(cls):
        return cls.COLS * cls.CELL_W + 4, max(y for _, _, y in cls.slots()) + cls.CELL_H + 2

    def __init__(self, deck, pos):
        self.deck = deck
        cw, ch = self.canvas_size()
        self.win = ru.RWindow(deck.app, "Tools", size=(cw, ch + 96), pos=pos, resizable=False,
                              on_close=lambda: self.win.withdraw())
        body = self.win.body
        self.opts = ru.RFrame(body)
        self.opts.pack(side="bottom", fill="x", padx=4, pady=(2, 4))
        self.canvas = tk.Canvas(body, highlightthickness=0, bd=0, width=cw, height=ch)
        self.canvas.pack(side="top", fill="both", expand=True)
        self.down = None
        self.ghost = None
        self.start = (0, 0)
        row = ru.RFrame(self.opts)
        row.pack(fill="x", pady=1)
        self.swatch = tk.Canvas(row, width=22, height=18, highlightthickness=1, bd=0,
                                cursor="hand2")
        self.swatch.pack(side="left")
        self.swatch.bind("<ButtonPress-1>", lambda e: self.pick_colour())
        ru.RButton(row, text="Colour…", command=self.pick_colour).pack(side="left", padx=(4, 0))
        self.size = ru.PopupButton(self.opts, choices=["%d px" % n for n in BRUSH_SIZES],
                                   index=BRUSH_SIZES.index(deck.paint_size),
                                   command=self.pick_size)
        self.size.pack(fill="x", pady=1)
        self.fill_var = tk.IntVar(value=int(deck.paint_fill))
        ru.RCheckbutton(self.opts, text="Fill shapes", variable=self.fill_var,
                        command=lambda: setattr(deck, "paint_fill", bool(self.fill_var.get()))
                        ).pack(anchor="w", pady=1)
        c = self.canvas
        c.bind("<ButtonPress-1>", self.press)
        c.bind("<B1-Motion>", self.motion)
        c.bind("<ButtonRelease-1>", self.release)
        c.bind("<Double-Button-1>", self.double)
        c.bind("<Configure>", lambda e: self.redraw())
        self.win.fit()
        ru.attach(self)

    def apply_theme(self, theme):
        self.redraw()

    def pick_colour(self):
        got = ru.ask_color(self.deck.paint_color, parent=self.win)
        if got:
            self.deck.paint_color = got
            self.sync()

    def pick_size(self, i):
        self.deck.paint_size = BRUSH_SIZES[i]

    def sync(self):
        """Show the deck's current paint colour."""
        try:
            self.swatch.configure(bg=self.deck.paint_color,
                                  highlightbackground=ru.get_theme().colors["border"])
        except tk.TclError:
            pass

    def tool_at(self, x, y):
        for tool, tx, ty in self.slots():
            if tx <= x < tx + self.CELL_W - 1 and ty <= y < ty + self.CELL_H - 1:
                return tool
        return None

    def redraw(self):
        c = self.canvas
        th = ru.get_theme()
        col = th.colors
        d.clear(c)
        c.configure(bg=col["window"])
        for tool, x, y in self.slots():
            on = tool == self.deck.tool
            d.fill(c, x, y, x + self.CELL_W - 2, y + self.CELL_H - 2,
                   col["select"] if on else col["face"])
            d.frame(c, x, y, x + self.CELL_W - 2, y + self.CELL_H - 2, col["border"])
            draw_tool_icon(c, tool, x + 9, y + 6, col["select_fg"] if on else col["fg"],
                           col["select"] if on else col["field"])
        self.sync()

    def press(self, e):
        self.down = self.tool_at(e.x, e.y)
        self.start = (e.x_root, e.y_root)
        if self.down:
            self.deck.set_tool(self.down)

    def droppable(self, tool):
        return tool is not None and tool not in ("browse", "select") and not is_paint(tool)

    def motion(self, e):
        tool = self.down
        if not self.droppable(tool):
            return
        if self.ghost is None:
            if abs(e.x_root - self.start[0]) + abs(e.y_root - self.start[1]) < 8:
                return
            self.make_ghost(tool)
        try:
            self.ghost.geometry("+%d+%d" % (e.x_root + 6, e.y_root + 6))
        except tk.TclError:
            pass

    def make_ghost(self, tool):
        w, h = DEFAULT_SIZE.get(tool, (60, 40))
        g = self.ghost = tk.Toplevel(self.win)
        g.wm_overrideredirect(True)
        try:
            g.attributes("-topmost", True)
        except tk.TclError:
            pass
        cv = tk.Canvas(g, width=w, height=h, highlightthickness=0, bd=0, bg="#ffffff")
        cv.pack()
        cv.create_rectangle(0, 0, w - 1, h - 1, outline="#3070d0", dash=(4, 3))
        cv.create_text(w // 2, h // 2, text=TOOL_TITLES[tool], fill="#3070d0", font=card_font(12))

    def release(self, e):
        g, self.ghost = self.ghost, None
        tool, self.down = self.down, None
        if g is not None:
            try:
                g.destroy()
            except tk.TclError:
                pass
            if tool:
                self.deck.drop_tool(tool, e.x_root, e.y_root)

    def double(self, e):
        tool = self.tool_at(e.x, e.y)
        if self.droppable(tool):
            self.deck.drop_tool_in_middle(tool)


# ==========================================================================
# The card sorter
# ==========================================================================
SORTER_TILE, SORTER_PAD, SORTER_LABEL = 128, 14, 18


def sorter_layout(n, stack_w, stack_h, avail_w):
    """Where the sorter puts ``n`` card pictures: a dict with ``k`` (the shrink factor),
    ``tw`` / ``th`` (picture size), ``cell_w`` / ``cell_h``, ``cols``, ``slots`` (the
    top-left of each picture) and ``height`` of the whole grid."""
    k = max(1, int(round(stack_w / float(SORTER_TILE))))
    tw, th = -(-stack_w // k), -(-stack_h // k)
    cell_w, cell_h = tw + SORTER_PAD, th + SORTER_PAD + SORTER_LABEL
    cols = max(1, (int(avail_w) - SORTER_PAD) // cell_w)
    slots = [(SORTER_PAD + (i % cols) * cell_w, SORTER_PAD + (i // cols) * cell_h)
             for i in range(n)]
    rows = -(-n // cols) if n else 0
    return dict(k=k, tw=tw, th=th, cell_w=cell_w, cell_h=cell_h, cols=cols, slots=slots,
                height=SORTER_PAD + rows * cell_h)


def sorter_tile_at(lay, x, y):
    """Index of the picture at (x, y), or None."""
    for i, (sx, sy) in enumerate(lay["slots"]):
        if sx <= x < sx + lay["tw"] and sy <= y < sy + lay["th"] + SORTER_LABEL:
            return i
    return None


def sorter_insertion(lay, n, x, y):
    """Where a dragged card would go if dropped at (x, y): an index from 0 to ``n``."""
    if n == 0:
        return 0
    rows = -(-n // lay["cols"])
    row = max(0, min(rows - 1, int((y - SORTER_PAD // 2) // lay["cell_h"])))
    base = row * lay["cols"]
    col = 0
    for col in range(min(lay["cols"], n - base)):
        if x <= SORTER_PAD + col * lay["cell_w"] + lay["tw"] / 2.0:
            return base + col
    return base + min(lay["cols"], n - base)


def draw_thumbnail(c, card, x, y, tw, th, k, images, keep, colour):
    """A small picture of ``card`` at (x, y): its paint at 1/``k`` size and wireframes of
    its objects.  ``colour(value, default)`` checks colour names."""
    c.create_rectangle(x, y, x + tw, y + th, fill=colour(card.color, "#ffffff"), outline="")

    def paint(layer):
        if layer is None or layer.empty:
            return
        held = images.get(layer.uid)
        if held is None or held[0] != layer.version or held[1] != k:
            if len(images) > 40:
                images.clear()
            img = tk.PhotoImage(data=layer.png_b64())
            if k > 1:
                img = img.subsample(k, k)
            held = images[layer.uid] = (layer.version, k, img)
        keep.append(held[2])
        c.create_image(x, y, image=held[2], anchor="nw")

    def part(p):
        if not p.visible:
            return
        x1, y1, x2, y2 = (x + p.x / float(k), y + p.y / float(k),
                          x + (p.x + p.w) / float(k), y + (p.y + p.h) / float(k))
        pp, kind = p.p, p.kind
        grey = "#707070"
        if kind == "button":
            st = pp.get("style")
            if st == "transparent":
                return
            if st in ("checkbox", "radio"):
                c.create_rectangle(x1, (y1 + y2) / 2 - 2, x1 + 4, (y1 + y2) / 2 + 2,
                                   outline="#000000", fill="#ffffff")
                return
            opts = dict(fill=colour(pp.get("back"), "#e8e8e8" if st == "system" else "#ffffff"),
                        outline="#404040")
            (c.create_oval if st == "oval" else c.create_rectangle)(x1, y1, x2, y2, **opts)
            c.create_line(x1 + 3, (y1 + y2) / 2, x2 - 3, (y1 + y2) / 2, fill=grey)
        elif kind == "field":
            c.create_rectangle(x1, y1, x2, y2, outline=grey,
                               fill=colour(pp.get("back"), "#ffffff"))
            for i, line in enumerate(card.get(p, "text").split("\n")[:3]):
                if line.strip() and y1 + 3 + i * 3 < y2:
                    c.create_line(x1 + 2, y1 + 3 + i * 3, min(x2 - 2, x1 + 2 + len(line) * 1.5),
                                  y1 + 3 + i * 3, fill=grey)
        elif kind in ("rect", "round", "oval"):
            (c.create_oval if kind == "oval" else c.create_rectangle)(
                x1, y1, x2, y2, fill=colour(pp.get("fill")),
                outline=colour(pp.get("outline"), ""))
        elif kind in ("line", "pencil", "poly"):
            pts = [v for pt in p.points() for v in (x + pt[0] / float(k), y + pt[1] / float(k))]
            if len(pts) >= 4:
                if kind == "poly" and pp.get("closed", True) and len(pts) >= 6:
                    c.create_polygon(*pts, fill=colour(pp.get("fill")),
                                     outline=colour(pp.get("outline"), ""))
                else:
                    c.create_line(*pts, fill=colour(pp.get("outline"), "#000000"))
        elif kind == "text":
            h = max(1, pp.get("size", 16) / (2.0 * k))
            w = min(p.w, len(pp.get("text", "")) * pp.get("size", 16) * 0.5) / float(k)
            c.create_line(x1, y1 + h, x1 + max(2, w), y1 + h, fill=colour(pp.get("fore"), "#000000"),
                          width=max(1, int(h)))
        elif kind == "image":
            c.create_rectangle(x1, y1, x2, y2, outline="#999999")
            c.create_line(x1, y1, x2, y2, fill="#999999")
    paint(card.bg.paint)
    for p in card.bg.parts:
        part(p)
    paint(card.paint)
    for p in card.parts:
        part(p)


class CardSorter:
    """A window of small pictures of every card.  Click one to go there, drag to
    reorder (Shift- or Ctrl-click to pick several), double-click to go there and close,
    right-click for the card commands."""

    def __init__(self, deck, pos):
        self.deck = deck
        self.win = ru.RWindow(deck.app, "Cards", size=(560, 400), pos=pos,
                              on_close=lambda: self.win.withdraw())
        body = self.win.body
        self.canvas = c = tk.Canvas(body, highlightthickness=0, bd=0)
        self.bar = ru.RScrollbar(body, orient="vertical", command=c.yview)
        self.bar.pack(side="right", fill="y")
        c.pack(side="left", fill="both", expand=True)
        c.configure(yscrollcommand=self.bar.set)
        self.picked = []
        self.drag = None
        self.lay = None
        self.images = {}
        self.keep = []
        self._colours = {}
        c.bind("<Configure>", lambda e: self.redraw())
        c.bind("<ButtonPress-1>", self.press)
        c.bind("<B1-Motion>", self.motion)
        c.bind("<ButtonRelease-1>", self.release)
        c.bind("<Double-Button-1>", self.double)
        c.bind("<ButtonPress-2>", self.context)
        c.bind("<ButtonPress-3>", self.context)
        c.bind("<MouseWheel>", lambda e: c.yview_scroll(-1 if e.delta > 0 else 1, "units"))
        c.bind("<KeyPress-Delete>", lambda e: deck.delete_cards(self.picked))
        c.bind("<KeyPress-BackSpace>", lambda e: deck.delete_cards(self.picked))
        self.win.bind("<FocusIn>", lambda e: self.redraw(), add="+")
        ru.attach(self)

    def apply_theme(self, theme):
        self.redraw()

    def colour(self, value, default=""):
        if not value:
            return default
        ok = self._colours.get(value)
        if ok is None:
            try:
                self.canvas.winfo_rgb(value)
                ok = True
            except tk.TclError:
                ok = False
            self._colours[value] = ok
        return value if ok else default

    def _xy(self, e):
        """The pointer in canvas coordinates (the picture list scrolls)."""
        cx, cy = self.canvas.canvasx(e.x), self.canvas.canvasy(e.y)
        return (e.x if cx is None else cx), (e.y if cy is None else cy)

    def redraw(self):
        deck = self.deck
        if getattr(deck, "engine", None) is None:
            return
        c = self.canvas
        th = ru.get_theme()
        col = th.colors
        st = deck.stack
        cards = st.cards
        lay = self.lay = sorter_layout(len(cards), st.w, st.h, max(1, c.winfo_width()))
        c.delete("all")
        c.configure(bg=col["window"], scrollregion=(0, 0, 1, lay["height"]))
        self.keep = []
        self.picked = [p for p in self.picked if p in cards]
        for i, card in enumerate(cards):
            x, y = lay["slots"][i]
            mine = card is deck.card
            if card in self.picked:
                d.fill(c, x - 4, y - 4, x + lay["tw"] + 3, y + lay["th"] + SORTER_LABEL, col["select"])
            draw_thumbnail(c, card, x, y, lay["tw"], lay["th"], lay["k"], self.images, self.keep,
                           self.colour)
            c.create_rectangle(x, y, x + lay["tw"], y + lay["th"], outline=col["fg"],
                               width=3 if mine else 1)
            label = "%d  %s" % (i + 1, card.name) if card.name else "%d" % (i + 1)
            c.create_text(x + lay["tw"] // 2, y + lay["th"] + 3, text=label, anchor="n",
                          font=th.font("small"),
                          fill=col["select_fg"] if card in self.picked else col["fg"])
        self.win.title("Cards - %s (%d)" % (st.name, len(cards)))

    def card_at(self, x, y):
        if self.lay is None:
            return None
        i = sorter_tile_at(self.lay, x, y)
        return self.deck.stack.cards[i] if i is not None else None

    def press(self, e):
        self.canvas.focus_set()
        x, y = self._xy(e)
        card = self.card_at(x, y)
        extend = bool(e.state & 0x5)                       # Shift or Control
        if card is None:
            if not extend:
                self.picked = []
            self.redraw()
            self.drag = None
            return
        if extend:
            self.picked = [p for p in self.picked if p is not card] if card in self.picked \
                else self.picked + [card]
        elif card not in self.picked:
            self.picked = [card]
        self.drag = dict(cards=list(self.picked), x0=x, y0=y, moved=False, plain=not extend,
                         hit=card)
        self.redraw()

    def motion(self, e):
        dr = self.drag
        if not dr or not dr["cards"]:
            return
        x, y = self._xy(e)
        if not dr["moved"] and abs(x - dr["x0"]) + abs(y - dr["y0"]) < 6:
            return
        dr["moved"] = True
        idx = sorter_insertion(self.lay, len(self.deck.stack.cards), x, y)
        c = self.canvas
        c.delete("marker")
        sx, sy = self.lay["slots"][min(idx, len(self.lay["slots"]) - 1)]
        bx = sx - 6 if idx < len(self.lay["slots"]) else sx + self.lay["tw"] + 6
        c.create_line(bx, sy - 2, bx, sy + self.lay["th"] + 2, width=3,
                      fill=ru.get_theme().colors["accent"], tags=("marker",))
        dr["index"] = idx

    def release(self, e):
        dr, self.drag = self.drag, None
        if not dr:
            return
        if dr["moved"] and "index" in dr:
            self.deck.move_cards(dr["cards"], dr["index"])
        elif dr["plain"] and len(self.picked) == 1 and dr["hit"] in self.deck.stack.cards:
            self.deck.engine.go(dr["hit"])
        self.redraw()

    def double(self, e):
        card = self.card_at(*self._xy(e))
        if card is not None:
            self.drag = None
            self.deck.engine.go(card)
            self.win.withdraw()

    def context(self, e):
        x, y = self._xy(e)
        card = self.card_at(x, y)
        if card is not None and card not in self.picked:
            self.picked = [card]
            self.redraw()
        cards = list(self.picked)
        deck = self.deck
        m = ru.RMenu()
        if card is not None:
            m.add_command("Go to Card", command=lambda: deck.engine.go(card))
            m.add_command("Card Info…", command=lambda: (deck.engine.go(card), deck.card_info()))
            m.add_separator()
            m.add_command("Cut Card", command=lambda: deck.cut_card(cards))
            m.add_command("Copy Card", command=lambda: deck.copy_card(cards))
        m.add_command("Paste Card", command=lambda: deck.paste_card(card),
                      state="normal" if deck.get_clip("cards") else "disabled")
        if card is not None:
            m.add_command("Duplicate Card", command=lambda: deck.duplicate_cards(cards))
            m.add_separator()
            m.add_command("Delete Card", command=lambda: deck.delete_cards(cards))
        m.popup(self.canvas, e)
        return "break"


# ==========================================================================
# Dialogs
# ==========================================================================
class FormDialog:
    """A modal dialog of labelled settings.  ``rows`` are ``(key, label, kind, arg)``:
    kind "text", "int", "multi", "check", "choice" (arg: the choices) or "color".
    ``run()`` returns the values as a dict, or None if cancelled; ``extra`` holds
    the label of an extra button that closed it."""

    def __init__(self, deck, title, rows, values, extra=(), check=None):
        self.rows, self.values, self.check = rows, dict(values), check
        self.extra = None
        self.result = None
        self.deck = deck
        win = self.win = ru.RWindow(deck.app, title=title, size=(10, 10), kind="dialog",
                                    resizable=False, modal=True, owner=deck.win)
        win.body.configure(padx=16, pady=14)
        grid = ru.RFrame(win.body)
        grid.pack(fill="x")
        self.vars, self.widgets = {}, {}
        for r, (key, label, kind, arg) in enumerate(rows):
            v = self.values.get(key)
            if kind != "check":
                ru.RLabel(grid, text=label, anchor="e").grid(row=r, column=0, sticky="ne",
                                                             padx=(0, 8), pady=3)
            if kind in ("text", "int"):
                var = self.vars[key] = tk.StringVar(value="" if v is None else str(v))
                w = ru.REntry(grid, width=arg if isinstance(arg, int) else 28, textvariable=var)
                w.grid(row=r, column=1, sticky="we", pady=3)
            elif kind == "multi":
                w = ru.RText(grid, width=34, height=4, wrap="word")
                w.insert("1.0", v or "")
                w.grid(row=r, column=1, sticky="we", pady=3)
            elif kind == "font":
                var = self.vars[key] = tk.StringVar(value=v or "")
                w = ru.RFrame(grid)
                ru.REntry(w, width=16, textvariable=var).pack(side="left")
                ru.RButton(w, text="Choose…", command=lambda k=key: self.pick_font(k)).pack(
                    side="left", padx=(6, 0))
                ru.RButton(w, text="Default", command=lambda k=key: self.vars[k].set("")).pack(
                    side="left", padx=(6, 0))
                w.grid(row=r, column=1, sticky="w", pady=3)
            elif kind == "check":
                var = self.vars[key] = tk.IntVar(value=int(bool(v)))
                w = ru.RCheckbutton(grid, text=label, variable=var)
                w.grid(row=r, column=1, sticky="w", pady=2)
            elif kind == "choice":
                idx = list(arg).index(v) if v in arg else 0
                self.values[key] = arg[idx]
                w = ru.PopupButton(grid, choices=list(arg), index=idx,
                                   command=lambda i, k=key, a=arg: self.values.__setitem__(k, a[i]))
                w.grid(row=r, column=1, sticky="w", pady=3)
            else:                                                     # colour
                var = self.vars[key] = tk.StringVar(value=v or "")
                w = ru.RFrame(grid)
                ru.REntry(w, width=10, textvariable=var).pack(side="left")
                ru.RButton(w, text="Choose…", command=lambda k=key: self.pick(k)).pack(
                    side="left", padx=(6, 0))
                ru.RButton(w, text="None", command=lambda k=key: self.vars[k].set("")).pack(
                    side="left", padx=(6, 0))
                w.grid(row=r, column=1, sticky="w", pady=3)
            self.widgets[key] = w
        row = ru.RFrame(win.body)
        row.pack(fill="x", pady=(14, 0))
        ru.RButton(row, text="OK", default=True, min_width=64, command=self.ok).pack(
            side="right", padx=(8, 0))
        ru.RButton(row, text="Cancel", min_width=64, command=win.destroy).pack(side="right")
        for label in extra:
            ru.RButton(row, text=label, command=lambda l=label: self.ok(l)).pack(
                side="left", padx=(0, 8))
        win.bind("<Escape>", lambda e: win.destroy())

    def pick_font(self, key):
        """Choose a font; its size and style go to the rows beside it."""
        def num(k, default):
            try:
                return int(float(self.vars[k].get()))
            except (KeyError, ValueError):
                return default

        def flag(k):
            return bool(self.vars[k].get()) if k in self.vars else False
        family = self.vars[key].get().strip() or ru.get_theme().font("ui").actual("family")
        got = ru.ask_font(ru.FontSpec(family, num("size", 12), flag("bold"), flag("italic"),
                                      flag("underline")), parent=self.win)
        if not got:
            return
        self.vars[key].set(got.family)
        if "size" in self.vars:
            self.vars["size"].set(str(got.size))
        for k, on in (("bold", got.bold), ("italic", got.italic), ("underline", got.underline)):
            if k in self.vars:
                self.vars[k].set(int(on))

    def pick(self, key):
        cur = self.vars[key].get()
        got = ru.ask_color(cur if is_colour(cur) else "#000000", parent=self.win)
        if got:
            self.vars[key].set(got)

    def collect(self):
        out = dict(self.values)
        for key, label, kind, arg in self.rows:
            if kind in ("text", "color", "font"):
                out[key] = (self.vars[key].get().strip() if kind in ("color", "font")
                            else self.vars[key].get())
            elif kind == "check":
                out[key] = bool(self.vars[key].get())
            elif kind == "multi":
                out[key] = self.widgets[key].get("1.0", "end-1c")
            elif kind == "int":
                try:
                    out[key] = int(float(self.vars[key].get()))
                except ValueError:
                    return "%s must be a whole number." % label
            if kind == "color" and out[key] and not self.deck.view.colour(out[key]):
                return "“%s” is not a colour (try #rrggbb)." % out[key]
        return out

    def ok(self, extra=None):
        got = self.collect()
        if isinstance(got, str):
            ru.alert(got, title="MagicDeck", icon="caution", parent=self.win)
            return
        if self.check:
            problem = self.check(got)
            if problem:
                ru.alert(problem, title="MagicDeck", icon="caution", parent=self.win)
                return
        self.result, self.extra = got, extra
        self.win.destroy()

    def run(self):
        win = self.win
        win.fit()
        win.center(self.deck.win)
        for key, label, kind, arg in self.rows:
            if kind in ("text", "int"):
                self.widgets[key].focus_set()
                self.widgets[key].select_range(0, "end")
                break
        win.wait_window()
        return self.result


# ==========================================================================
# Script editor and Message box
# ==========================================================================
SYNTAX = re.compile(
    r"(?P<string>[rRbBuUfF]{0,2}(?:'''[\s\S]*?(?:'''|\Z)|\"\"\"[\s\S]*?(?:\"\"\"|\Z)"
    r"|'(?:\\.|[^'\\\n])*'?|\"(?:\\.|[^\"\\\n])*\"?))"
    r"|(?P<comment>#[^\n]*)"
    r"|(?P<defname>(?<=\bdef )[A-Za-z_]\w*)"
    r"|(?P<keyword>\b(?:%s)\b)" % "|".join(keyword.kwlist + ["True", "False", "None"]))


class ScriptEditor:
    """Edits the script of one object (a button, a card, the stack...), with line numbers,
    breakpoints (click a number, or F9), and Find / Replace (Cmd+F)."""

    def __init__(self, deck, owner, pos=None):
        self.deck, self.owner = deck, owner
        eng = deck.engine
        self.win = ru.RWindow(deck.app, "Script of %s" % eng.label(owner), size=(600, 440),
                              pos=pos, on_close=self.cancel)
        body = self.win.body
        top = ru.RFrame(body)
        top.pack(fill="x", padx=6, pady=(6, 4))
        ru.RLabel(top, text="Add handler:").pack(side="left")
        self.names = list(HANDLERS[eng.kind_of(owner)])
        self.menu = ru.PopupButton(top, choices=self.names, command=self.add_handler)
        self.menu.pack(side="left", padx=(4, 12))
        ru.RButton(top, text="Check", command=self.check).pack(side="left")
        ru.RButton(top, text="Find…", command=self.show_find).pack(side="left", padx=(8, 0))
        self.status = tk.StringVar()
        row = ru.RFrame(body)
        row.pack(side="bottom", fill="x", padx=6, pady=6)
        ru.RButton(row, text="OK", default=True, min_width=64, command=self.ok).pack(side="right")
        ru.RButton(row, text="Apply", min_width=64, command=self.apply).pack(side="right", padx=6)
        ru.RButton(row, text="Cancel", min_width=64, command=self.cancel).pack(side="right")
        ru.RLabel(row, textvariable=self.status, font_key="small", anchor="w").pack(
            side="left", fill="x", expand=True)
        self.holder = holder = ru.RFrame(body)
        holder.pack(fill="both", expand=True)
        self.gutter = g = ru.RText(holder, width=5, wrap="none", cursor="arrow", takefocus=0,
                                   state="disabled")
        g.pack(side="left", fill="y")
        self.st = ru.ScrolledText(holder, wrap="none", undo=True, hscroll=True, height=8)
        self.st.pack(side="left", fill="both", expand=True)
        self.text = t = self.st.text
        t.insert("1.0", owner.script)
        t.edit_reset()
        t.edit_modified(False)
        vbar_set = self.st.vbar.set

        def scrolled(first, last):                      # the numbers scroll with the code
            vbar_set(first, last)
            g.yview_moveto(first)
        t.configure(yscrollcommand=scrolled)
        g.bind("<Button-1>", self._gutter_click)
        g.bind("<B1-Motion>", lambda e: "break")
        g.bind("<Double-Button-1>", lambda e: "break")
        g.bind("<MouseWheel>", lambda e: (t.yview_scroll(-1 if e.delta > 0 else 1, "units"),
                                          "break")[1])
        t.bind("<Return>", self._return)
        t.bind("<Tab>", self._tab)
        t.bind("<<Modified>>", self._modified)
        t.bind("<F9>", lambda e: (self.toggle_breakpoint(), "break")[1])
        t.bind("<FocusIn>", lambda e: setattr(deck, "last_editor", self))
        t.bind(ru.accel_sequence("Cmd+S"), lambda e: (self.apply(), "break")[1])
        t.bind(ru.accel_sequence("Cmd+F"), lambda e: (self.show_find(), "break")[1])
        t.bind(ru.accel_sequence("Cmd+G"), lambda e: (self.find_next(True), "break")[1])
        t.bind(ru.accel_sequence("Cmd+Shift+G"), lambda e: (self.find_next(False), "break")[1])
        self._pending = None
        self._numbered = 0
        self.current = None
        self.findbar = None
        self.find_var, self.repl_var = tk.StringVar(), tk.StringVar()
        self.case_var, self.word_var, self.regex_var = tk.IntVar(), tk.IntVar(), tk.IntVar()
        ru.attach(self)
        self.apply_theme(ru.get_theme())
        self.number_lines()
        self.set_breakpoint_lines(deck.engine.dbg.breakpoints.get(owner.id, ()))
        self.highlight()

    def apply_theme(self, theme):
        c = theme.colors
        mono = c["shade"].lower() == c["field"].lower() or c["fg"].lower() == c["window"].lower()
        fam, size = theme.font("text").actual("family"), theme.font("text").actual("size")
        t, g = self.text, self.gutter
        t.tag_configure("keyword", foreground=c["fg"] if mono else "#1c3fa8", font=(fam, size, "bold"))
        t.tag_configure("defname", foreground=c["fg"] if mono else "#8a2a8a", font=(fam, size, "bold"))
        t.tag_configure("string", foreground=c["fg"] if mono else "#a2421c")
        t.tag_configure("comment", foreground=c["fg"] if mono else "#2f7d32",
                        font=(fam, size, "italic"))
        t.tag_configure("error", background="#ffd0d0")
        t.tag_configure("bp", background=c["shade"] if mono else "#f4c6c6")
        t.tag_configure("current", background=c["select"] if mono else "#fff2a8",
                        foreground=c["select_fg"] if mono else c["fg"])
        t.tag_configure("found", background="#ffe680")
        g.tag_configure("num", justify="right", foreground=c["fg"] if mono else "#707070")
        g.tag_configure("gbp", background=c["shade"] if mono else "#e07070",
                        foreground="#ffffff" if not mono else c["fg"])
        g.tag_configure("gcur", background=c["select"] if mono else "#ffe070",
                        foreground=c["select_fg"] if mono else c["fg"])
        t.tag_raise("current")
        t.tag_raise("sel")

    # ---- line numbers, breakpoints, the line being run ------------------------------------------
    def number_lines(self):
        n = int(self.text.index("end-1c").split(".")[0])
        if n != self._numbered:
            g = self.gutter
            g.configure(state="normal")
            g.delete("1.0", "end")
            g.insert("1.0", "\n".join(str(i) for i in range(1, n + 1)), "num")
            g.configure(state="disabled")
            self._numbered = n
        self.mark_gutter()

    def breakpoint_lines(self):
        r = self.text.tag_ranges("bp")
        return {int(str(r[i]).split(".")[0]) for i in range(0, len(r), 2)}

    def set_breakpoint_lines(self, lines):
        t = self.text
        t.tag_remove("bp", "1.0", "end")
        last = int(t.index("end-1c").split(".")[0])
        for line in lines:
            if 1 <= line <= last:
                t.tag_add("bp", "%d.0" % line, "%d.0 lineend" % line)
        self.mark_gutter()

    def mark_gutter(self):
        g = self.gutter
        g.tag_remove("gbp", "1.0", "end")
        g.tag_remove("gcur", "1.0", "end")
        for line in self.breakpoint_lines():
            g.tag_add("gbp", "%d.0" % line, "%d.0 lineend" % line)
        if self.current:
            g.tag_add("gcur", "%d.0" % self.current, "%d.0 lineend" % self.current)
        g.tag_raise("gcur")

    def toggle_breakpoint(self, line=None):
        line = line or int(self.text.index("insert").split(".")[0])
        lines = self.breakpoint_lines()
        lines ^= {line}
        self.set_breakpoint_lines(lines)
        self.sync_breakpoints()

    def sync_breakpoints(self):
        """Tell the debugger where this script's breakpoints are."""
        self.deck.engine.dbg.set_lines(self.owner.id, self.breakpoint_lines())
        if self.breakpoint_lines() and self.get() != self.owner.script:
            self.status.set("Breakpoints count lines of the saved script: press Apply.")

    def _gutter_click(self, e):
        self.toggle_breakpoint(int(self.gutter.index("@%d,%d" % (e.x, e.y)).split(".")[0]))
        return "break"

    def show_current(self, line):
        """Mark the line a stopped script is on (None clears it)."""
        t = self.text
        t.tag_remove("current", "1.0", "end")
        self.current = line
        if line:
            t.tag_add("current", "%d.0" % line, "%d.0 lineend" % line)
            t.see("%d.0" % line)
        self.mark_gutter()

    # ---- editing helpers -------------------------------------------------------------------
    def _modified(self, e):
        if self.text.edit_modified():
            self.text.edit_modified(False)
            self.number_lines()
            if self._pending is None:
                self._pending = self.win.after(120, self.highlight)

    def highlight(self):
        self._pending = None
        t = self.text
        for tag in ("keyword", "defname", "string", "comment"):
            t.tag_remove(tag, "1.0", "end")
        code = t.get("1.0", "end-1c")
        for m in SYNTAX.finditer(code):
            t.tag_add(m.lastgroup, "1.0+%dc" % m.start(), "1.0+%dc" % m.end())

    def _return(self, e):
        t = self.text
        line = t.get("insert linestart", "insert")
        indent = re.match(r"[ \t]*", line).group(0)
        if line.rstrip().endswith(":"):
            indent += "    "
        t.insert("insert", "\n" + indent)
        t.see("insert")
        return "break"

    def _tab(self, e):
        self.text.insert("insert", "    ")
        return "break"

    def get(self):
        return self.text.get("1.0", "end-1c")

    def goto(self, line):
        if not line:
            return
        t = self.text
        t.tag_remove("error", "1.0", "end")
        t.tag_add("error", "%d.0" % line, "%d.0 lineend" % line)
        t.mark_set("insert", "%d.0" % line)
        t.see("%d.0" % line)
        t.focus_set()

    def add_handler(self, i):
        name = self.names[i]
        code = self.get()
        if re.search(r"^def %s\b" % name, code, re.M):
            m = re.search(r"^def %s\b" % name, code, re.M)
            self.goto(code[:m.start()].count("\n") + 1)
            return
        sep = "" if not code.strip() else "\n\n" if code.endswith("\n") else "\n\n\n"
        stub = "%sdef %s(%s):\n    pass\n" % (sep, name, HANDLER_ARGS.get(name, ""))
        self.text.insert("end-1c", stub)
        self.goto(int(self.text.index("end-1c").split(".")[0]) - 1)

    def check(self):
        self.text.tag_remove("error", "1.0", "end")
        err = self.deck.engine.check(self.get())
        if err:
            self.status.set("Line %d: %s" % (err[1], err[0]))
            self.goto(err[1])
            return False
        self.status.set("No syntax errors.")
        return True

    def apply(self):
        if not self.check():
            return False
        src = self.get()
        if src != self.owner.script:
            self.deck.checkpoint()
            self.owner.script = src
            self.deck.script_changed()
        self.sync_breakpoints()
        self.status.set("Script saved.")
        return True

    def ok(self):
        if self.apply():
            self.close()

    def cancel(self):
        if self.get() != self.owner.script and not ru.confirm(
                "Throw away the changes to this script?", title="MagicDeck", yes="Discard",
                parent=self.win):
            return
        self.close()

    def close(self):
        self.deck.editors.pop(id(self.owner), None)
        self.win.destroy()

    # ---- find and replace ------------------------------------------------------------------------
    def show_find(self):
        if self.findbar is None:
            bar = self.findbar = ru.RFrame(self.win.body)
            r1, r2 = ru.RFrame(bar), ru.RFrame(bar)
            r1.pack(fill="x", pady=1)
            r2.pack(fill="x", pady=1)
            ru.RLabel(r1, text="Find:", width=8, anchor="e").pack(side="left")
            self.find_entry = ru.REntry(r1, width=22, textvariable=self.find_var)
            self.find_entry.pack(side="left", padx=4)
            self.find_entry.bind("<Return>", lambda e: self.find_next(True))
            ru.RButton(r1, text="Next", command=lambda: self.find_next(True)).pack(side="left")
            ru.RButton(r1, text="Previous", command=lambda: self.find_next(False)).pack(
                side="left", padx=4)
            ru.RCheckbutton(r1, text="Case", variable=self.case_var).pack(side="left", padx=2)
            ru.RCheckbutton(r1, text="Word", variable=self.word_var).pack(side="left", padx=2)
            ru.RCheckbutton(r1, text="Regex", variable=self.regex_var).pack(side="left", padx=2)
            ru.RLabel(r2, text="Replace:", width=8, anchor="e").pack(side="left")
            ru.REntry(r2, width=22, textvariable=self.repl_var).pack(side="left", padx=4)
            ru.RButton(r2, text="Replace", command=self.replace_one).pack(side="left")
            ru.RButton(r2, text="Replace All", command=self.replace_all).pack(side="left", padx=4)
            ru.RButton(r2, text="Close", command=self.hide_find).pack(side="left")
        if not self.findbar.winfo_manager():
            self.findbar.pack(side="bottom", fill="x", padx=6, pady=(0, 2), before=self.holder)
        sel = self.text.tag_ranges("sel")
        if sel:
            word = self.text.get(sel[0], sel[1])
            if word and "\n" not in word:
                self.find_var.set(word)
        self.find_entry.focus_set()
        self.find_entry.select_range(0, "end")

    def hide_find(self):
        if self.findbar is not None:
            self.findbar.pack_forget()
        self.text.focus_set()

    def _matcher(self):
        try:
            return make_matcher(self.find_var.get(), bool(self.case_var.get()),
                                bool(self.word_var.get()), bool(self.regex_var.get()))
        except ValueError as ex:
            self.status.set(str(ex))
            return None

    def _offset(self, index):
        return len(self.text.get("1.0", index))

    def _select(self, a, b):
        t = self.text
        t.tag_remove("sel", "1.0", "end")
        t.tag_add("sel", "1.0+%dc" % a, "1.0+%dc" % b)
        t.mark_set("insert", "1.0+%dc" % b)
        t.see("1.0+%dc" % a)

    def find_next(self, forward=True):
        matcher = self._matcher()
        if matcher is None:
            return False
        matches = find_matches(self.get(), matcher)
        t = self.text
        sel = t.tag_ranges("sel")
        pos = self._offset(sel[1] if forward else sel[0]) if sel else self._offset("insert")
        m = next_match(matches, pos, forward)
        if m is None:
            self.status.set("Not found.")
            return False
        self._select(*m)
        self.status.set("%d match%s." % (len(matches), "" if len(matches) == 1 else "es"))
        return True

    def replace_one(self):
        matcher = self._matcher()
        t = self.text
        sel = t.tag_ranges("sel")
        if matcher is None or not sel:
            return self.find_next(True) if matcher else False
        a, b = self._offset(sel[0]), self._offset(sel[1])
        text = self.get()
        if (a, b) not in find_matches(text, matcher):          # not on a match yet: just find one
            return self.find_next(True)
        try:
            new, _ = substitute(text, matcher, self.repl_var.get(), bool(self.regex_var.get()),
                                {(a, b)})
        except ValueError as ex:
            self.status.set(str(ex))
            return False
        rep = new[a:len(new) - (len(text) - b)]
        t.delete("1.0+%dc" % a, "1.0+%dc" % b)
        t.insert("1.0+%dc" % a, rep)
        t.mark_set("insert", "1.0+%dc" % (a + len(rep)))
        t.tag_remove("sel", "1.0", "end")
        self.find_next(True)
        return True

    def replace_all(self):
        matcher = self._matcher()
        if matcher is None:
            return 0
        text = self.get()
        try:
            new, edits = substitute(text, matcher, self.repl_var.get(), bool(self.regex_var.get()))
        except ValueError as ex:
            self.status.set(str(ex))
            return 0
        if not edits:
            self.status.set("Not found.")
            return 0
        t = self.text
        t.edit_separator()
        t.delete("1.0", "end-1c")
        t.insert("1.0", new)
        t.edit_separator()
        self.status.set("Replaced %d." % len(edits))
        return len(edits)


class MessageBox:
    """Type a line of Python (Return runs it); ``print()`` from scripts lands here too."""

    def __init__(self, deck, pos):
        self.deck = deck
        self.win = ru.RWindow(deck.app, "Message Box", size=(440, 220), pos=pos,
                              on_close=lambda: self.win.withdraw())
        self.history, self.at = [], 0
        self.entry = ru.REntry(self.win.body)
        self.entry.pack(side="bottom", fill="x", padx=4, pady=4)
        self.st = ru.ScrolledText(self.win.body, wrap="word", height=6)
        self.st.pack(fill="both", expand=True)
        self.entry.bind("<Return>", self.run)
        self.entry.bind("<Up>", lambda e: self.recall(-1))
        self.entry.bind("<Down>", lambda e: self.recall(1))

    def write(self, text):
        t = self.st.text
        t.insert("end", text)
        t.see("end")

    def run(self, e=None):
        line = self.entry.get()
        if not line.strip():
            return
        self.history.append(line)
        self.at = len(self.history)
        self.entry.delete(0, "end")
        self.write(">>> %s\n" % line)
        if not self.deck.scripts_on:
            self.write("Scripts are off for this stack.\n")
            return
        kind, out = self.deck.engine.run_snippet(line)
        if out:
            self.write(out + "\n")

    def recall(self, step):
        if not self.history:
            return
        self.at = max(0, min(len(self.history), self.at + step))
        self.entry.delete(0, "end")
        if self.at < len(self.history):
            self.entry.insert(0, self.history[self.at])


class FindWindow:
    """Find text anywhere in the stack (fields, buttons, text objects, scripts, names) and
    replace it.  Double-click a result to go there."""

    def __init__(self, deck, pos):
        self.deck = deck
        self.hits, self.at = [], -1
        self.win = ru.RWindow(deck.app, "Find", size=(580, 460), pos=pos,
                              on_close=lambda: self.win.withdraw())
        body = self.win.body
        self.find_var, self.repl_var = tk.StringVar(), tk.StringVar()
        self.opt = dict(case=tk.IntVar(), whole=tk.IntVar(), regex=tk.IntVar(),
                        text=tk.IntVar(value=1), scripts=tk.IntVar(value=1), names=tk.IntVar())
        grid = ru.RFrame(body)
        grid.pack(fill="x", padx=8, pady=(8, 2))
        for r, (label, var) in enumerate((("Find:", self.find_var), ("Replace with:", self.repl_var))):
            ru.RLabel(grid, text=label, anchor="e").grid(row=r, column=0, sticky="e", padx=(0, 6), pady=2)
            e = ru.REntry(grid, width=40, textvariable=var)
            e.grid(row=r, column=1, sticky="we", pady=2)
            if r == 0:
                self.find_entry = e
                e.bind("<Return>", lambda ev: self.find_all())
        grid.columnconfigure(1, weight=1)
        row = ru.RFrame(body)
        row.pack(fill="x", padx=8)
        for label, key in (("Match case", "case"), ("Whole words", "whole"),
                           ("Regular expression", "regex")):
            ru.RCheckbutton(row, text=label, variable=self.opt[key]).pack(side="left", padx=(0, 10))
        row = ru.RFrame(body)
        row.pack(fill="x", padx=8, pady=(2, 4))
        ru.RLabel(row, text="Look in:").pack(side="left", padx=(0, 6))
        for label, key in (("Text", "text"), ("Scripts", "scripts"), ("Names", "names")):
            ru.RCheckbutton(row, text=label, variable=self.opt[key]).pack(side="left", padx=(0, 10))
        row = ru.RFrame(body)
        row.pack(fill="x", padx=8, pady=(0, 4))
        ru.RButton(row, text="Find All", default=True, command=self.find_all).pack(side="left")
        ru.RButton(row, text="Next", command=lambda: self.next(1)).pack(side="left", padx=4)
        ru.RButton(row, text="Previous", command=lambda: self.next(-1)).pack(side="left")
        ru.RButton(row, text="Replace All", command=self.replace_all).pack(side="right")
        ru.RButton(row, text="Replace", command=self.replace_selected).pack(side="right", padx=4)
        self.status = tk.StringVar()
        ru.RLabel(body, textvariable=self.status, font_key="small", anchor="w").pack(
            side="bottom", fill="x", padx=8, pady=3)
        self.results = ru.ScrolledListbox(body)
        self.results.pack(fill="both", expand=True, padx=4, pady=2)
        lb = self.results.listbox
        lb.bind("<Double-Button-1>", lambda e: self.reveal(self._clicked()))
        lb.bind("<<ListboxSelect>>", lambda e: self._select())

    # ---- searching -------------------------------------------------------------------------
    def matcher(self):
        try:
            return make_matcher(self.find_var.get(), bool(self.opt["case"].get()),
                                bool(self.opt["whole"].get()), bool(self.opt["regex"].get()))
        except ValueError as ex:
            self.status.set(str(ex))
            return None

    def scopes(self):
        return tuple(k for k in ("text", "scripts", "names") if self.opt[k].get())

    def find_all(self):
        """Search the whole stack and list every match."""
        matcher = self.matcher()
        lb = self.results.listbox
        lb.delete(0, "end")
        self.hits, self.at = [], -1
        if matcher is None:
            return None
        st = self.deck.stack
        self.hits = search_stack(st, matcher, self.scopes())
        for h in self.hits:
            where = "card %d" % st.number(h.card) if h.card is not None else "stack"
            lb.insert("end", "%-8s %-18s %s" % (where, h.where, h.snippet))
        cards = len({id(h.card) for h in self.hits if h.card is not None})
        self.status.set("%d match%s%s." % (len(self.hits), "" if len(self.hits) == 1 else "es",
                                           " on %d card%s" % (cards, "" if cards == 1 else "s")
                                           if cards else ""))
        return matcher

    def next(self, step=1):
        """Go to the next (or previous) match, searching first if need be."""
        if not self.hits:
            self.find_all()
        if self.hits:
            self.reveal((self.at + step) % len(self.hits))

    def _clicked(self):
        sel = self.results.listbox.curselection()
        return int(sel[0]) if sel else None

    def _select(self):
        i = self._clicked()
        if i is not None:
            self.at = i

    def reveal(self, i):
        """Show where match ``i`` is: its card (the object flashes) or its script (at the line)."""
        if i is None or not 0 <= i < len(self.hits):
            return
        h, deck = self.hits[i], self.deck
        self.at = i
        lb = self.results.listbox
        lb.selection_clear(0, "end")
        lb.selection_set(i)
        lb.see(i)
        if h.key == "script":
            deck.open_script(h.owner, h.line)
            return
        if h.card is not None and h.card is not deck.card:
            deck.engine.go(h.card, remember=False)
        if isinstance(h.owner, Part):
            deck.view.flash(h.owner)

    # ---- replacing ---------------------------------------------------------------------------
    def _replace(self, hits):
        matcher = self.matcher()
        hits = [h for h in hits if h.key != "name"]
        if matcher is None or not hits:
            return 0
        deck = self.deck
        deck.checkpoint()
        try:
            n = replace_hits(deck.stack, hits, matcher, self.repl_var.get(),
                             bool(self.opt["regex"].get()))
        except ValueError as ex:
            self.status.set(str(ex))
            return 0
        scripts = {id(h.owner): h.owner for h in hits if h.key == "script"}
        broken = [o for o in scripts.values() if deck.engine.check(o.script)]
        deck.script_changed()
        deck.view.paint()
        deck.cards_changed()
        keep = self.at
        self.find_all()
        self.at = min(keep, len(self.hits) - 1)
        self.status.set("Replaced %d." % n + ("  %d script%s no longer compile%s." % (
            len(broken), "" if len(broken) == 1 else "s", "s" if len(broken) == 1 else "")
            if broken else ""))
        return n

    def replace_selected(self):
        i = self._clicked() if self._clicked() is not None else self.at
        if i is None or not 0 <= i < len(self.hits):
            self.status.set("Pick a result to replace first (Find All).")
            return
        if self.hits[i].key == "name":
            self.status.set("Names aren't replaced here: rename the object (Info) instead.")
            return
        self._replace([self.hits[i]])

    def replace_all(self):
        if self.find_all() is None:
            return
        todo = [h for h in self.hits if h.key != "name"]
        if not todo:
            self.status.set("Nothing to replace.")
            return
        places = len({(id(h.owner), h.key, id(h.card)) for h in todo})
        if ru.confirm("Replace %d match%s in %d place%s?  You can undo it with Edit > Undo."
                      % (len(todo), "" if len(todo) == 1 else "es", places,
                         "" if places == 1 else "s"), title="Find", yes="Replace All",
                      parent=self.win):
            self._replace(todo)


class DebugWindow:
    """Where a script stops: its call stack, variables and an Immediate line, with the
    buttons that carry on (Continue F5, Step Into F8, Step Over Shift+F8, Step Out) or end it."""

    def __init__(self, deck, pos):
        self.deck = deck
        self.var = tk.StringVar()
        self.waiting = False
        self.frames, self.frame = [], None
        self.win = ru.RWindow(deck.app, "Debugger", size=(500, 520), pos=pos, on_close=self.closed)
        body = self.win.body
        self.status = tk.StringVar()
        ru.RLabel(body, textvariable=self.status, anchor="w", justify="left",
                  wraplength=470).pack(fill="x", padx=8, pady=(6, 2))
        row = ru.RFrame(body)
        row.pack(fill="x", padx=8, pady=2)
        self.buttons = {}
        for label, act in (("Continue", "continue"), ("Step Into", "into"),
                           ("Step Over", "over"), ("Step Out", "out"), ("Stop", "stop")):
            b = self.buttons[act] = ru.RButton(row, text=label, command=lambda a=act: self.act(a))
            b.pack(side="left", padx=(0, 4))
        ru.RLabel(body, text="Call stack", anchor="w").pack(fill="x", padx=8, pady=(6, 0))
        self.stack_list = ru.ScrolledListbox(body, height=4)
        self.stack_list.pack(fill="x", padx=4)
        self.stack_list.listbox.bind("<<ListboxSelect>>", lambda e: self.pick_frame())
        ru.RLabel(body, text="Variables", anchor="w").pack(fill="x", padx=8, pady=(6, 0))
        self.vars_list = ru.ScrolledListbox(body, height=9)
        self.vars_list.pack(fill="both", expand=True, padx=4)
        ru.RLabel(body, text="Immediate (Return runs it in the chosen frame)",
                  anchor="w").pack(fill="x", padx=8, pady=(6, 0))
        self.entry = ru.REntry(body)
        self.entry.pack(fill="x", padx=8, pady=2)
        self.entry.bind("<Return>", self.immediate)
        self.out = ru.ScrolledText(body, wrap="word", height=4)
        self.out.pack(fill="x", padx=4, pady=(0, 4))
        for seq, act in (("F5", "continue"), ("F8", "into"), ("Shift+F8", "over"),
                         ("Cmd+Shift+F8", "out")):
            self.win.bind(ru.accel_sequence(seq), lambda e, a=act: (self.act(a), "break")[1])

    def act(self, action):
        if self.waiting and (action in ("continue", "stop") or not self.info.post_mortem):
            self.var.set(action)

    def closed(self):
        if self.waiting:
            self.var.set("continue")
        self.win.withdraw()

    def run(self, info):
        """Show a stopped script and wait until the user says what next."""
        deck = self.deck
        self.info = info
        self.frames = info.stack or [(info.func, info.owner_id, info.line, info.frame)]
        if info.post_mortem:
            self.frames[0] = (self.frames[0][0], self.frames[0][1], info.line, self.frames[0][3])
        lb = self.stack_list.listbox
        lb.delete(0, "end")
        for func, oid, line, _ in self.frames:
            owner = deck.stack.find_owner(oid)
            lb.insert("end", "%s  (%s, line %d)" % (func, deck.engine.label(owner) if owner else "?", line))
        lb.selection_set(0)
        self.show_frame(0)
        owner = deck.stack.find_owner(info.owner_id)
        where = "%s in the script of %s, line %d" % (info.func, deck.engine.label(owner)
                                                     if owner else "?", info.line)
        self.status.set(("It stopped with %s (%s).\nThe variables are as they were then."
                         % (info.error, where)) if info.post_mortem else "Stopped: " + where)
        for act in ("into", "over", "out"):
            self.buttons[act].configure(state="disabled" if info.post_mortem else "normal")
        self.buttons["continue"].configure(text="Close" if info.post_mortem else "Continue")
        self.win.deiconify()
        self.win.activate()
        self.var.set("")
        self.waiting = True
        try:
            deck.win.wait_variable(self.var)
        finally:
            self.waiting = False
        return self.var.get() or "continue"

    def pick_frame(self):
        sel = self.stack_list.listbox.curselection()
        if sel:
            self.show_frame(int(sel[0]))

    def show_frame(self, i):
        func, oid, line, frame = self.frames[i]
        self.frame = frame
        self.refresh_vars()
        self.deck.show_debug_line(oid, line)

    def refresh_vars(self):
        lb = self.vars_list.listbox
        lb.delete(0, "end")
        local, mine = self.deck.engine.dbg.variables(self.frame)
        lb.insert("end", "— in this function —")
        for k, v in local or [("(none)", "")]:
            lb.insert("end", "  %s = %s" % (k, v) if v else "  " + k)
        lb.insert("end", "— this script's variables —")
        for k, v in mine or [("(none)", "")]:
            lb.insert("end", "  %s = %s" % (k, v) if v else "  " + k)

    def immediate(self, e=None):
        text = self.entry.get().strip()
        if not text or self.frame is None:
            return
        self.entry.delete(0, "end")
        kind, out = self.deck.engine.dbg.evaluate(self.frame, text)
        t = self.out.text
        t.insert("end", ">>> %s\n%s" % (text, out + "\n" if out else ""))
        t.see("end")
        self.refresh_vars()


class SoundManager:
    """File > Sounds…: the WAV sounds stored in the stack, for scripts to ``play("name")``."""

    def __init__(self, deck, pos):
        self.deck = deck
        self.names = []
        self.win = ru.RWindow(deck.app, "Sounds", size=(460, 330), pos=pos,
                              on_close=lambda: self.win.withdraw())
        body = self.win.body
        self.status = tk.StringVar()
        ru.RLabel(body, textvariable=self.status, font_key="small", anchor="w").pack(
            side="bottom", fill="x", padx=8, pady=3)
        row = ru.RFrame(body)
        row.pack(side="bottom", fill="x", padx=6, pady=(4, 0))
        for label, cmd in (("Import…", self.import_sound), ("Play", self.play), ("Stop", self.stop),
                           ("Rename…", self.rename), ("Delete", self.delete)):
            ru.RButton(row, text=label, command=cmd).pack(side="left", padx=(0, 4))
        self.results = ru.ScrolledListbox(body)
        self.results.pack(fill="both", expand=True, padx=4, pady=4)
        self.results.listbox.bind("<Double-Button-1>", lambda e: self.play())

    def redraw(self):
        st = self.deck.stack
        lb = self.results.listbox
        keep = self.selected()
        lb.delete(0, "end")
        self.names = sorted(st.sounds, key=str.lower)
        for name in self.names:
            info = st.sound_info(name)
            lb.insert("end", "%s    %.1f s, %s, %s kHz, %d KB" % (
                name, info["ms"] / 1000.0, "stereo" if info["channels"] == 2 else "mono",
                ("%.1f" % (info["rate"] / 1000.0)).rstrip("0").rstrip("."),
                max(1, info["bytes"] // 1024)))
        if keep in self.names:
            lb.selection_set(self.names.index(keep))
        self.status.set("%d sound%s.  In a script: play(\"name\")" % (
            len(self.names), "" if len(self.names) == 1 else "s") if self.names else
            "No sounds yet.  Import a WAV file, then use play(\"name\") in a script.")

    def selected(self):
        sel = self.results.listbox.curselection()
        return self.names[int(sel[0])] if sel and int(sel[0]) < len(self.names) else None

    def _need(self):
        name = self.selected()
        if name is None:
            self.status.set("Pick a sound in the list first.")
        return name

    def import_sound(self):
        deck, st = self.deck, self.deck.stack
        path = ru.ask_open_filename(self.win, "Import Sound", filetypes=SOUND_TYPES)
        if not path:
            return
        try:
            with open(path, "rb") as fh:
                raw = fh.read()
            check_sound(raw)
        except (OSError, ValueError) as ex:
            ru.alert("Can't use that sound:\n%s" % ex, title="Sounds", icon="caution",
                     parent=self.win)
            return
        stem = os.path.splitext(os.path.basename(path))[0]
        name = ru.ask_string("Name for this sound:", title="Sounds",
                             initial=st.unique_sound_name(stem), parent=self.win)
        if name is None or not name.strip():
            return
        name = name.strip()
        if name in st.sounds and not ru.confirm("Replace the sound “%s”?" % name, title="Sounds",
                                                yes="Replace", parent=self.win):
            return
        deck.checkpoint()
        st.add_sound(name, raw)
        self.redraw()
        self.results.listbox.selection_set(self.names.index(name))

    def play(self):
        name = self._need()
        if name:
            self.deck.play_sound(name, self.deck.stack.sound_bytes(name))

    def stop(self):
        self.deck.stop_sound()

    def rename(self):
        name = self._need()
        if not name:
            return
        new = ru.ask_string("New name for “%s”:" % name, title="Sounds", initial=name,
                            parent=self.win)
        if new is None or new.strip() == name:
            return
        self.deck.checkpoint()
        try:
            self.deck.stack.rename_sound(name, new)
        except ValueError as ex:
            self.deck.history.pop()
            ru.alert(str(ex), title="Sounds", icon="caution", parent=self.win)
            return
        self.redraw()

    def delete(self):
        name = self._need()
        if name and ru.confirm("Delete the sound “%s”?  Scripts that play it will stop working."
                               % name, title="Sounds", yes="Delete", parent=self.win):
            self.deck.checkpoint()
            del self.deck.stack.sounds[name]
            self.redraw()


# ==========================================================================
# The program
# ==========================================================================
def part_rows(part):
    """The Info dialog's rows for a part."""
    geometry = [("x", "Left", "int", 6), ("y", "Top", "int", 6),
                ("w", "Width", "int", 6), ("h", "Height", "int", 6)]
    name = [("name", "Name", "text", 28)]
    vis = [("visible", "Visible", "check", None)]
    k = part.kind
    if k == "button":
        return name + [
            ("text", "Title", "text", 28), ("style", "Style", "choice", BUTTON_STYLES),
            ("show_name", "Show title", "check", None), ("enabled", "Enabled", "check", None),
            ("hilite", "Highlighted / checked", "check", None),
            ("group", "Radio group", "text", 16), ("font", "Font", "font", None),
            ("size", "Text size", "int", 6), ("bold", "Bold", "check", None),
            ("italic", "Italic", "check", None), ("underline", "Underline", "check", None),
            ("icon_pos", "Icon position", "choice", ("left", "above", "only")),
            ("fore", "Text colour", "color", None), ("back", "Fill colour", "color", None)
        ] + vis + geometry
    if k == "field":
        return name + [
            ("text", "Text", "multi", None), ("style", "Style", "choice", FIELD_STYLES),
            ("locked", "Locked (can't be typed in)", "check", None),
            ("font", "Font", "font", None), ("size", "Text size", "int", 6),
            ("bold", "Bold", "check", None), ("italic", "Italic", "check", None),
            ("underline", "Underline", "check", None),
            ("align", "Align", "choice", ("left", "center", "right")),
            ("fore", "Text colour", "color", None), ("back", "Fill colour", "color", None)
        ] + vis + geometry
    if k in ("rect", "round", "oval"):
        return name + [("fill", "Fill colour", "color", None),
                       ("outline", "Line colour", "color", None),
                       ("width", "Line width", "int", 6)] + vis + geometry
    if k == "line":
        return name + [("outline", "Line colour", "color", None), ("width", "Line width", "int", 6),
                       ("arrow", "Arrow head", "choice", ("none", "first", "last", "both"))
                       ] + vis + geometry
    if k == "poly":
        return name + [("fill", "Fill colour", "color", None),
                       ("outline", "Line colour", "color", None), ("width", "Line width", "int", 6),
                       ("closed", "Closed", "check", None)] + vis + geometry
    if k == "pencil":
        return name + [("outline", "Line colour", "color", None),
                       ("width", "Line width", "int", 6)] + vis + geometry
    if k == "text":
        return name + [("text", "Text", "multi", None), ("font", "Font", "font", None),
                       ("size", "Text size", "int", 6),
                       ("bold", "Bold", "check", None), ("italic", "Italic", "check", None),
                       ("underline", "Underline", "check", None),
                       ("align", "Align", "choice", ("left", "center", "right")),
                       ("fore", "Text colour", "color", None)] + vis + geometry
    return name + [("stretch", "Stretch to fit", "check", None)] + vis + geometry


class Deck:
    """The MagicDeck program: the card window, the tools, the menus, files and
    undo.  It is also the script engine's host."""

    def __init__(self, app, path=None):
        self.app = app
        self.path = None
        self.dirty = False
        self.tool = "browse"
        self.edit_bg = False
        self.sel = []
        self.snap_on = True
        self.show_buttons = False
        self.scripts_on = True
        self.paint_color, self.paint_size, self.paint_fill = "#000000", 2, False
        self.paint_sel, self.paint_clip = None, None
        self.card_clip = None
        self.history, self.future = [], []
        self.clipboard = []
        self.editors = {}
        self.engine = None
        self.errors = 0
        self.idle_ok = True
        self._in_error = False
        stack = demo_stack()
        top = app.top_margin() + 30
        self.win = ru.RWindow(app, "MagicDeck", size=(stack.w, stack.h), menubar=True,
                              pos=(150, top), on_close=self.quit, resizable=False)
        self.view = CardView(self, self.win.body)
        self.palette = ToolPalette(self, (16, top))
        self.messages = MessageBox(self, (200, top + stack.h + 60))
        self.messages.win.withdraw()
        self.sorter = CardSorter(self, (180, top + 40))
        self.sorter.win.withdraw()
        self.finder = FindWindow(self, (220, top + 80))
        self.finder.win.withdraw()
        self.player = SoundPlayer()
        self.sound_win = SoundManager(self, (240, top + 100))
        self.sound_win.win.withdraw()
        self.debug_win = None
        self.last_editor = None
        self.tool_var = tk.StringVar(value="browse")
        self.build_menus()
        for w in (self.win, self.palette.win, self.view.canvas, self.messages.win, self.sorter.win,
                  self.finder.win):
            self.bar.bind_accelerators(w)
        self.load_stack(stack, None, True)
        self.win.after(250, self._tick)
        if path:
            self.open(path)

    # ---- the stack being shown ----------------------------------------------------------
    @property
    def stack(self):
        return self.engine.stack

    @property
    def card(self):
        return self.engine.card

    def load_stack(self, stack, path, scripts):
        if self.engine is not None:
            self.view.end_edit()
            self.engine.close_stack()
            for ed in list(self.editors.values()):
                ed.close()
        self.engine = Engine(stack, self, scripts)
        self.scripts_on = scripts
        self.path = path
        self.dirty = False
        self.history, self.future = [], []
        self.sel, self.edit_bg = [], False
        self.errors, self.idle_ok = 0, True
        self.break_var.set(0)
        self.fit_window()
        self.view.scroll.clear()
        self.set_tool("browse")
        self.update_title()
        self.engine.open_stack()
        self.dirty = False                   # whatever the open handlers did isn't the user's edit
        self.update_title()
        self.view.paint()
        self.sorter.picked = []
        self.cards_changed()
        self.player.stop()
        self.sounds_changed()

    def fit_window(self):
        st = self.stack
        self.view.canvas.configure(width=st.w, height=st.h)
        self.win.set_client_size(st.w, st.h + (ru.get_theme().menubar_height()
                                               if self.win.menubar.winfo_manager() else 0))

    def update_title(self):
        st = self.stack
        title = "MagicDeck - %s (card %d of %d)" % (
            os.path.basename(self.path) if self.path else st.name, st.number(self.card),
            len(st.cards))
        if self.edit_bg:
            title += " - background"
        if not self.scripts_on:
            title += " - scripts off"
        self.win.title(title + (" •" if self.dirty else ""))

    def mark_dirty(self):
        if not self.dirty:
            self.dirty = True
            self.update_title()

    # ---- Host: what scripts can ask of the program ------------------------------------------
    def refresh(self):
        self.view.paint()

    def card_changed(self, old=None, effect=None):
        self.view.finish_effect()
        self.view.end_edit()
        self.view.set_hover(None)
        self.sel = [p for p in self.sel if p in self.card.all_parts()]
        self.paint_sel = None
        self.idle_ok = True
        self.update_title()
        self.view.paint()
        self.cards_changed()
        if effect and old is not None:
            self.view.play_effect(old, effect)

    def changed(self):
        if self.path:                        # scripts changing a saved stack: it needs saving
            self.mark_dirty()

    def alert(self, message, buttons):
        ans = ru.alert(message, buttons, title=self.stack.name, icon="note",
                       default=len(buttons) - 1, parent=self.win)
        return ans if ans in buttons else buttons[-1]

    def ask(self, prompt, default):
        return ru.ask_string(prompt, title=self.stack.name, initial=default, parent=self.win)

    def beep(self):
        self.win.bell()

    def play_sound(self, name, data):
        if not self.player.play(data):             # no player on this system: ring the bell
            self.win.bell()

    def stop_sound(self):
        self.player.stop()

    def sounds_changed(self):
        if self.sound_win.win.winfo_viewable():
            self.sound_win.redraw()

    def show_sounds(self):
        self.sound_win.win.deiconify()
        self.sound_win.win.activate()
        self.sound_win.redraw()

    def log(self, text):
        self.messages.write(text)

    def schedule(self, ms, fn):
        return self.win.after(ms, fn)

    def cancel(self, handle):
        try:
            self.win.after_cancel(handle)
        except tk.TclError:
            pass

    def focus(self, part):
        if part.kind == "field" and part in self.card.all_parts():
            self.view.begin_edit(part)

    def script_error(self, owner, message, line):
        self.errors += 1
        where = self.engine.label(owner)
        text = "%s%s\n\n%s" % ("In the script of %s" % where, ", line %d:" % line if line else ":",
                               message)
        self.messages.write("[%s] %s\n" % (where, message))
        if self._in_error:
            return
        self._in_error = True
        try:
            ans = ru.alert(text, ("OK", "Edit Script"), title="Script Error", icon="caution",
                           default=1, cancel=0, parent=self.win)
        finally:
            self._in_error = False
        if ans == "Edit Script":
            self.open_script(owner, line)

    def _tick(self):
        try:
            if self.tool == "browse" and self.scripts_on and self.idle_ok and not self._in_error \
                    and not self.engine.dbg.paused:
                before = self.errors
                self.engine.idle()
                if self.errors != before:
                    self.idle_ok = False             # a failing idle handler stops until edited
            self.win.after(200, self._tick)
        except tk.TclError:
            pass

    # ---- tools and selection ---------------------------------------------------------------------
    def set_tool(self, tool):
        v = self.view
        v.poly, v.drag = None, None
        v.end_edit()
        self.tool = tool
        self.tool_var.set(tool)
        if tool == "browse":
            self.sel = []
        if tool != "p_select":
            self.paint_sel = None
        v.canvas.configure(cursor=TOOL_CURSORS.get(tool, "crosshair"))
        self.palette.redraw()
        v.paint()

    def select(self, parts):
        self.sel = list(parts)
        self.view.drag = None
        self.view.paint()

    def select_all(self):
        if self.view.edit:
            return self.view.edit["widget"].event_generate("<<SelectAll>>")
        if self.tool == "p_select":
            self.paint_sel = (0, 0, self.stack.w, self.stack.h)
            return self.view.paint()
        if self.tool == "browse":
            self.set_tool("select")
        elif is_paint(self.tool):
            self.set_tool("select")
        self.select(self.view.editable())

    def toggle_background(self):
        self.edit_bg = not self.edit_bg
        self.bg_var.set(int(self.edit_bg))
        self.sel = []
        self.paint_sel = None
        if self.edit_bg and self.tool == "browse":
            self.set_tool("select")
        self.update_title()
        self.view.paint()

    # ---- painting ---------------------------------------------------------------------------------------
    def paint_rgba(self):
        return parse_colour(self.paint_color)

    def paint_layer(self, create=False):
        """The paint layer being edited: the background's or the card's."""
        owner = self.card.bg if self.edit_bg else self.card
        return self.stack.layer(owner, create)

    def clear_paint(self):
        owner = self.card.bg if self.edit_bg else self.card
        if owner.paint is None or owner.paint.empty:
            return
        self.checkpoint()
        owner.paint = None
        self.paint_sel = None
        self.view.paint()

    # ---- text styles ------------------------------------------------------------------------------------
    def text_style(self, how, value=None):
        """The Text menu: style the selected text of a field, or else the text of the
        selected objects.  ``how``: bold, italic, underline, size, bigger, smaller, font,
        color, plain."""
        v = self.view
        cur = v.selection_style()
        targets = []
        if cur is None:
            targets = [p for p in self.sel if p.kind in ("button", "field", "text")]
            if not targets:
                return
            cur = {k: targets[0].p.get(k) for k in STYLE_KEYS}
        size = int(cur.get("size") or 12)
        if how in ("bold", "italic", "underline"):
            change = {how: not cur.get(how)}
        elif how == "size":
            change = {"size": int(value)}
        elif how in ("bigger", "smaller"):
            change = {"size": max(6, size + (2 if how == "bigger" else -2))}
        elif how == "color":
            now = cur.get("fore")
            got = ru.ask_color(now if is_colour(now) else "#000000", parent=self.win)
            if not got:
                return
            change = {"fore": got}
        elif how == "font":
            family = cur.get("font") or ru.get_theme().font("ui").actual("family")
            got = ru.ask_font(ru.FontSpec(family, size, bool(cur.get("bold")),
                                          bool(cur.get("italic")), bool(cur.get("underline"))),
                              parent=self.win)
            if not got:
                return
            change = dict(font=got.family, size=got.size, bold=got.bold, italic=got.italic,
                          underline=got.underline)
        else:                                                   # plain
            change = {k: None for k in STYLE_KEYS}
        if not targets:
            self.checkpoint()
            v.style_selection(change)
            return
        self.checkpoint()
        for p in targets:
            for k, val in change.items():
                p.p[k] = val if val is not None else (
                    False if STYLE_TYPES[k] is bool else 12 if k == "size" else "")
            if how == "plain" and p.kind == "field":
                self.card.set(p, "runs", [])
        v.paint()

    def text_align(self, how):
        v = self.view
        part = v.edit["part"] if v.edit else v.last_sel[0] if v.last_sel else None
        targets = [part] if part is not None else [p for p in self.sel if p.kind in ("field", "text")]
        if not targets:
            return
        self.checkpoint()
        for p in targets:
            p.p["align"] = how
        v.paint()

    # ---- layout ---------------------------------------------------------------------------------------------
    def apply_layout(self, how):
        """Align, size, centre or space the selected objects (the last one picked is the
        reference they line up with)."""
        need = 3 if how.startswith("space") else 1 if how.startswith("card") else 2
        if len(self.sel) < need:
            return
        self.checkpoint()
        align_parts(self.sel, how, self.sel[-1], (self.stack.w, self.stack.h))
        self.view.paint()

    # ---- undo ------------------------------------------------------------------------------------------
    def checkpoint(self):
        self.history.append((self.stack.to_dict(True), self.stack.cards.index(self.card)))
        del self.history[:-40]
        self.future.clear()
        self.mark_dirty()

    def _restore(self, state):
        self.view.end_edit()
        stack = Stack.from_dict(state[0])
        self.engine.rebind(stack, state[1])
        self.sel = []
        self.paint_sel = None
        self.fit_window()
        self.update_title()
        self.view.paint()
        self.cards_changed()
        self.sounds_changed()

    def undo(self):
        if self.view.edit:
            return self.view.edit["widget"].event_generate("<<Undo>>")
        if self.history:
            self.future.append((self.stack.to_dict(True), self.stack.cards.index(self.card)))
            self._restore(self.history.pop())
            self.mark_dirty()

    def redo(self):
        if self.future:
            self.history.append((self.stack.to_dict(True), self.stack.cards.index(self.card)))
            self._restore(self.future.pop())
            self.mark_dirty()

    # ---- making objects -----------------------------------------------------------------------------
    def add_part(self, kind, x, y, w=None, h=None, **props):
        self.checkpoint()
        part = self.stack.make_part(kind, self.card, x, y, w, h, background=self.edit_bg, **props)
        self.set_tool("select")
        self.select([part])
        return part

    def pick_image(self, title="Choose a Picture"):
        path = ru.ask_open_filename(self.win, title, filetypes=IMAGE_TYPES)
        if not path:
            return None
        try:
            with open(path, "rb") as fh:
                raw = fh.read()
            if len(raw) > IMAGE_LIMIT:
                ru.alert("That picture is %d KB; the limit is %d KB because pictures are "
                         "saved inside the stack." % (len(raw) // 1024, IMAGE_LIMIT // 1024),
                         title="MagicDeck", icon="caution", parent=self.win)
                return None
            data = base64.b64encode(raw).decode("ascii")
            tk.PhotoImage(data=data)                       # make sure Tk can read it
            return data
        except (OSError, tk.TclError) as ex:
            ru.alert("Can't use that picture:\n%s" % ex, title="MagicDeck", icon="caution",
                     parent=self.win)
            return None

    def image_size(self, data):
        try:
            img = tk.PhotoImage(data=data)
            return min(img.width(), self.stack.w), min(img.height(), self.stack.h)
        except (tk.TclError, AttributeError):
            return DEFAULT_SIZE["image"]

    def finish_create(self, dr):
        """A rectangle was dragged out with a creation tool."""
        tool = dr["tool"]
        x1, x2 = sorted((dr["x0"], dr["x1"]))
        y1, y2 = sorted((dr["y0"], dr["y1"]))
        w, h = x2 - x1, y2 - y1
        click = w < 6 and h < 6
        props = {}
        if tool == "text":
            text = ru.ask_string("Text:", title="Text", initial="Text", parent=self.win)
            if not text:
                return self.view.paint()
            props["text"] = text
        elif tool == "image":
            data = self.pick_image()
            if not data:
                return self.view.paint()
            props["data"] = data
            if click:
                w, h = self.image_size(data)
        if click and tool != "image":
            w, h = DEFAULT_SIZE[tool]
        if tool == "line" and not click:
            _, _, _, _, pts = normalise([(dr["x0"], dr["y0"]), (dr["x1"], dr["y1"])])
            props["pts"] = pts
            w, h = max(1, w), max(1, h)
        self.add_part(tool, x1, y1, w, h, **props)

    def create_default(self, tool, cx, cy):
        """Drop a ready-made object of kind ``tool`` centred on (cx, cy)."""
        w, h = DEFAULT_SIZE[tool]
        props = {}
        if tool == "text":
            text = ru.ask_string("Text:", title="Text", initial="Text", parent=self.win)
            if not text:
                return
            props["text"] = text
        elif tool == "image":
            data = self.pick_image()
            if not data:
                return
            props["data"] = data
            w, h = self.image_size(data)
        x = max(0, min(self.stack.w - w, self.view.snap(cx - w // 2)))
        y = max(0, min(self.stack.h - h, self.view.snap(cy - h // 2)))
        return self.add_part(tool, x, y, w, h, **props)

    def drop_tool(self, tool, rx, ry):
        """A tool was dragged off the palette and released at screen position (rx, ry)."""
        cv = self.view.canvas
        cx, cy = rx - cv.winfo_rootx(), ry - cv.winfo_rooty()
        if 0 <= cx < self.stack.w and 0 <= cy < self.stack.h:
            self.create_default(tool, cx, cy)
        else:
            self.set_tool("select")

    def drop_tool_in_middle(self, tool):
        self.create_default(tool, self.stack.w // 2, self.stack.h // 2)

    def create_pencil(self, pts):
        x, y, w, h, fr = normalise(pts)
        self.add_part("pencil", x, y, w, h, pts=fr)

    def create_polygon(self, pts):
        x, y, w, h, fr = normalise(pts)
        self.add_part("poly", x, y, w, h, pts=fr)

    def new_part(self, kind):
        """Objects > New Button / New Field: one in the middle of the card."""
        self.create_default(kind, self.stack.w // 2, self.stack.h // 2)

    # ---- editing objects ----------------------------------------------------------------------------
    def layer(self):
        return self.view.editable()

    def delete_selection(self):
        if self.view.edit:
            return self.view.edit["widget"].event_generate("<<Clear>>")
        if self.tool == "p_select":
            layer = self.paint_layer()
            if self.paint_sel and layer is not None:
                self.checkpoint()
                layer.clear_rect(*self.paint_sel)
                self.view.paint()
            return
        if not self.sel:
            return
        self.checkpoint()
        for p in self.sel:
            self.stack.remove_part(p)
        self.select([])

    def nudge(self, dx, dy):
        self.checkpoint()
        for p in self.sel:
            p.x, p.y = p.x + dx, p.y + dy
        self.view.paint()

    def copy(self):
        if self.view.edit:
            return self.view.edit["widget"].event_generate("<<Copy>>")
        if self.tool == "p_select":
            layer = self.paint_layer()
            if self.paint_sel and layer is not None:
                self.paint_clip = layer.crop(*self.paint_sel)
            return
        if self.sel:
            self.clipboard = [p.to_dict() for p in self.sel]

    def cut(self):
        if self.view.edit:
            return self.view.edit["widget"].event_generate("<<Cut>>")
        self.copy()
        self.delete_selection()

    def paste(self):
        if self.view.edit:
            return self.view.edit["widget"].event_generate("<<Paste>>")
        if self.tool == "p_select":
            if self.paint_clip is not None:
                self.checkpoint()
                x, y = (self.paint_sel[0] + 16, self.paint_sel[1] + 16) if self.paint_sel \
                    else (0, 0)
                self.paint_layer(True).paste(self.paint_clip, x, y)
                self.paint_sel = (x, y, self.paint_clip.w, self.paint_clip.h)
                self.view.paint()
            return
        if not self.clipboard:
            return
        self.checkpoint()
        made = []
        for dd in self.clipboard:
            p = Part.from_dict(dd)
            p.id = self.stack.new_id()
            taken = {q.name for q in self.card.all_parts()}
            if p.name in taken:
                p.name = self.stack.unique_name(p.kind, self.card)
            p.x, p.y = p.x + 16, p.y + 16
            self.layer().append(p)
            made.append(p)
        self.clipboard = [p.to_dict() for p in made]       # the next paste steps further
        if self.tool == "browse":
            self.set_tool("select")
        self.select(made)

    def duplicate(self):
        saved, self.clipboard = self.clipboard, [p.to_dict() for p in self.sel]
        if self.clipboard:
            self.paste()
        self.clipboard = saved

    def restack(self, front):
        if not self.sel:
            return
        self.checkpoint()
        lst = self.layer()
        for p in (self.sel if front else reversed(self.sel)):
            if p in lst:
                lst.remove(p)
                lst.insert(len(lst) if front else 0, p)
        self.view.paint()

    # ---- cards ---------------------------------------------------------------------------------------
    def new_card(self):
        self.checkpoint()
        c = self.stack.new_card(after=self.card)
        self.engine.go(c)
        self.engine.card_created(c)

    def duplicate_card(self):
        self.checkpoint()
        old = self.card
        c = self.stack.new_card(after=old, name=("%s copy" % old.name) if old.name else "")
        c.script = old.script
        c.data = copy.deepcopy(old.data)
        c.effect, c.effect_speed = old.effect, old.effect_speed
        c.paint = old.paint.copy() if old.paint is not None else None
        for p in old.parts:
            q = Part.from_dict(p.to_dict())
            q.id = self.stack.new_id()
            c.parts.append(q)
        self.engine.go(c)
        self.engine.card_created(c)

    def cards_changed(self):
        """The set or order of cards changed (or the card did): refresh the sorter."""
        if self.sorter.win.winfo_viewable():
            self.sorter.redraw()

    def delete_card(self):
        if len(self.stack.cards) <= 1:
            ru.alert("A stack needs at least one card.", title="MagicDeck", icon="caution",
                     parent=self.win)
            return
        if ru.confirm("Delete this card?  You can undo it with Edit > Undo.",
                      title="MagicDeck", yes="Delete", parent=self.win):
            self.delete_cards([self.card])

    def delete_cards(self, cards):
        cards = [c for c in cards if c in self.stack.cards]
        if not cards:
            return
        if len(cards) >= len(self.stack.cards):
            ru.alert("A stack needs at least one card.", title="MagicDeck", icon="caution",
                     parent=self.win)
            return
        self.checkpoint()
        if self.card in cards:                     # leave for the next card that's staying
            i = self.stack.cards.index(self.card)
            order = self.stack.cards[i + 1:] + self.stack.cards[:i][::-1]
            self.engine.go(next(c for c in order if c not in cards), remember=False)
        for c in cards:
            self.engine.remove_card(c)
        self.sorter.picked = []
        self.update_title()
        self.cards_changed()

    def move_cards(self, cards, index):
        before = list(self.stack.cards)
        self.stack.move_cards(cards, index)
        if self.stack.cards == before:
            return
        self.stack.cards[:] = before                # record the old order for undo, then redo it
        self.checkpoint()
        self.stack.move_cards(cards, index)
        self.update_title()
        self.cards_changed()

    def duplicate_cards(self, cards):
        here = self.card
        for c in [c for c in self.stack.cards if c in cards]:
            self.engine.go(c, remember=False)
            self.duplicate_card()
        self.engine.go(here, remember=False) if here in self.stack.cards else None

    # ---- copying cards and backgrounds -----------------------------------------------------------------
    CLIP_PREFIX = "magicdeck-clip:"

    def set_clip(self, payload):
        """Keep ``payload`` for Paste, in the program and on the system clipboard (so another
        MagicDeck window can paste it too)."""
        self.card_clip = payload
        try:
            self.win.clipboard_clear()
            self.win.clipboard_append(self.CLIP_PREFIX + json.dumps(payload))
        except tk.TclError:
            pass

    def get_clip(self, kind):
        """The copied cards (``kind`` "cards") or background ("background"), or None."""
        try:
            text = self.win.clipboard_get()
            if isinstance(text, str) and text.startswith(self.CLIP_PREFIX):
                got = json.loads(text[len(self.CLIP_PREFIX):])
                if isinstance(got, dict) and got.get("magicdeck_clip") == kind:
                    return got
        except (tk.TclError, ValueError):
            pass
        got = self.card_clip
        return got if isinstance(got, dict) and got.get("magicdeck_clip") == kind else None

    def copy_card(self, cards=None):
        cards = [c for c in self.stack.cards if c in (cards or [self.card])]
        if cards:
            self.set_clip(self.stack.export_cards(cards))

    def cut_card(self, cards=None):
        cards = cards or [self.card]
        self.copy_card(cards)
        self.delete_cards(cards)

    def paste_card(self, after=None):
        payload = self.get_clip("cards")
        if payload is None:
            return
        self.checkpoint()
        try:
            made = self.stack.import_cards(payload, after=after or self.card)
        except ValueError as ex:
            ru.alert(str(ex), title="MagicDeck", icon="caution", parent=self.win)
            return
        if made:
            self.engine.go(made[0])
            for c in made:
                self.engine.card_created(c)
        self.cards_changed()

    def copy_background(self):
        self.set_clip(self.stack.export_background(self.card.bg))

    def paste_background(self):
        payload = self.get_clip("background")
        if payload is None:
            return
        self.checkpoint()
        try:
            bg = self.stack.import_background(payload)
        except ValueError as ex:
            ru.alert(str(ex), title="MagicDeck", icon="caution", parent=self.win)
            return
        c = self.stack.new_card(after=self.card, bg=bg)
        self.engine.go(c)
        self.engine.card_created(c)
        self.cards_changed()

    def new_background(self):
        self.checkpoint()
        bg = self.stack.new_background("Background %d" % (len(self.stack.backgrounds) + 1))
        c = self.stack.new_card(after=self.card, bg=bg)
        self.engine.go(c)

    def go_to_dialog(self):
        got = ru.ask_string("Go to card (a name or a number):", title="Go", parent=self.win)
        if got is None or not got.strip():
            return
        if self.stack.find_card(got.strip(), self.card) is None:
            ru.alert("There is no card “%s”." % got.strip(), title="Go", icon="caution",
                     parent=self.win)
            return
        self.engine.go(got.strip())

    # ---- Info dialogs and scripts ----------------------------------------------------------------------
    def part_values(self, part):
        card = self.card
        vals = dict(name=part.name, visible=part.visible, x=part.x, y=part.y, w=part.w, h=part.h)
        for k, v in part.p.items():
            vals[k] = v
        for k in PER_CARD:
            if k in part.p:
                vals[k] = card.get(part, k)
        if part.kind == "line":
            vals["arrow"] = part.p.get("arrow") or "none"
        return vals

    def object_info(self, part=None):
        part = part or (self.sel[0] if self.sel else None)
        if part is None:
            return self.card_info()
        taken = {p.name for p in self.card.all_parts() if p is not part}

        def check(v):
            if not is_name(v["name"]):
                return ("“%s” won't do as a name: use letters, digits and underscores, "
                        "not starting with a digit, and nothing a script already uses."
                        % v["name"])
            if v["name"] in taken:
                return "Another object on this card is already called “%s”." % v["name"]
            return None
        extra = (["Script…"] if part.clickable else []) + (
            ["Change Picture…"] if part.kind == "image" else []) + (
            ["Choose Icon…"] + (["Remove Icon"] if part.p.get("icon") else [])
            if part.kind == "button" else [])
        dlg = FormDialog(self, "%s Info" % KIND_TITLES[part.kind], part_rows(part),
                         self.part_values(part), extra, check)
        got = dlg.run()
        if got is None:
            return
        self.checkpoint()
        for k, v in got.items():
            if k in ("x", "y", "w", "h"):
                setattr(part, k, max(1, v) if k in ("w", "h") else v)
            elif k == "name":
                part.name = v
            elif k == "visible":
                part.visible = v
            elif k in PER_CARD and k in part.p:
                self.card.set(part, k, v)
            elif k == "arrow":
                part.p["arrow"] = "" if v == "none" else v
            elif k in part.p:
                part.p[k] = v
        self.select([part] if part in self.layer() else [])
        if dlg.extra == "Script…":
            self.open_script(part)
        elif dlg.extra == "Change Picture…":
            data = self.pick_image()
            if data:
                part.p["data"] = data
                self.view.paint()
        elif dlg.extra == "Choose Icon…":
            data = self.pick_image("Choose an Icon")
            if data:
                part.p["icon"] = data
                self.view.paint()
        elif dlg.extra == "Remove Icon":
            part.p["icon"] = ""
            self.view.paint()

    def card_info(self):
        card = self.card
        labels = ["%d: %s" % (i + 1, b.name or "Background")
                  for i, b in enumerate(self.stack.backgrounds)]
        dlg = FormDialog(self, "Card Info",
                         [("name", "Name", "text", 28),
                          ("background", "Background", "choice", labels),
                          ("effect", "Effect on arrival", "choice", EFFECTS),
                          ("effect_speed", "Effect speed", "choice", EFFECT_SPEEDS)],
                         dict(name=card.name, effect=card.effect, effect_speed=card.effect_speed,
                              background=labels[self.stack.backgrounds.index(card.bg)]),
                         ["Script…"])
        got = dlg.run()
        if got is not None:
            self.checkpoint()
            card.name = got["name"].strip()
            card.effect, card.effect_speed = got["effect"], got["effect_speed"]
            target = self.stack.backgrounds[labels.index(got["background"])]
            if target is not card.bg:
                self.stack.set_background(card, target)
                self.sel, self.paint_sel = [], None
                self.view.paint()
            self.update_title()
            self.cards_changed()
            if dlg.extra == "Script…":
                self.open_script(card)

    def background_info(self):
        bg = self.card.bg
        used = sum(1 for c in self.stack.cards if c.bg is bg)
        dlg = FormDialog(self, "Background Info (used by %d card%s)" % (used, "" if used == 1 else "s"),
                         [("name", "Name", "text", 28), ("color", "Colour", "color", None)],
                         dict(name=bg.name, color=bg.color), ["Script…"])
        got = dlg.run()
        if got is not None:
            self.checkpoint()
            bg.name, bg.color = got["name"].strip(), got["color"] or "#ffffff"
            self.view.paint()
            if dlg.extra == "Script…":
                self.open_script(bg)

    def stack_info(self):
        st = self.stack
        presets = ", ".join("%dx%d" % s for _, s in CARD_SIZES)
        dlg = FormDialog(self, "Stack Info",
                         [("name", "Name", "text", 28), ("w", "Card width", "int", 6),
                          ("h", "Card height", "int", 6)], dict(name=st.name, w=st.w, h=st.h),
                         ["Script…"],
                         check=lambda v: None if 160 <= v["w"] <= 1600 and 120 <= v["h"] <= 1200
                         else "Cards can be 160x120 up to 1600x1200 (classic sizes: %s)." % presets)
        got = dlg.run()
        if got is not None:
            self.checkpoint()
            st.name = got["name"].strip() or "Untitled"
            st.w, st.h = got["w"], got["h"]
            st.fit_paint()
            self.fit_window()
            self.update_title()
            self.view.paint()
            if dlg.extra == "Script…":
                self.open_script(st)

    def edit_script(self):
        self.open_script(self.sel[0] if self.sel else self.card)

    def open_script(self, owner, line=None):
        ed = self.editors.get(id(owner))
        if ed is None:
            x = self.win.winfo_x() + 30 + 20 * len(self.editors)
            ed = self.editors[id(owner)] = ScriptEditor(self, owner,
                                                        (x, self.win.winfo_y() + 50))
        ed.win.deiconify()
        ed.win.activate()
        if line:
            ed.goto(line)

    # ---- find and the debugger ------------------------------------------------------------------------
    def show_find(self):
        self.finder.win.deiconify()
        self.finder.win.activate()
        self.finder.find_entry.focus_set()
        self.finder.find_entry.select_range(0, "end")

    def find_again(self):
        if not self.finder.find_var.get():
            return self.show_find()
        self.finder.next(1)

    def debug_pause(self, info):
        """The engine's host hook: a script has stopped; wait for the debugger window."""
        if self.debug_win is None:
            self.debug_win = DebugWindow(self, (self.win.winfo_x() + 40, self.win.winfo_y() + 60))
        try:
            return self.debug_win.run(info)
        finally:
            for ed in self.editors.values():
                ed.show_current(None)

    def show_debug_line(self, owner_id, line):
        """Open the script a stopped program is in and mark its current line."""
        owner = self.stack.find_owner(owner_id)
        if owner is None:
            return
        for ed in self.editors.values():
            ed.show_current(None)
        self.open_script(owner)
        self.editors[id(owner)].show_current(line)

    def toggle_breakpoint(self):
        ed = self.last_editor if self.last_editor and id(self.last_editor.owner) in self.editors \
            else next(iter(self.editors.values()), None)
        if ed is None:
            ru.alert("Open a script (Cmd+E) and click a line number, or press F9 in it, to set a "
                     "breakpoint.", title="MagicDeck", parent=self.win)
        else:
            ed.toggle_breakpoint()

    def clear_breakpoints(self):
        self.engine.dbg.clear()
        for ed in self.editors.values():
            ed.set_breakpoint_lines(())

    def script_changed(self):
        self.idle_ok = True
        self.mark_dirty()

    def context_menu(self, e, part):
        m = ru.RMenu()
        if part is not None:
            m.add_command("Info…", command=lambda: self.object_info(part))
            if part.clickable:
                m.add_command("Script…", command=lambda: self.open_script(part))
            m.add_separator()
            m.add_command("Cut", command=self.cut)
            m.add_command("Copy", command=self.copy)
            m.add_command("Duplicate", command=self.duplicate)
            m.add_command("Delete", command=self.delete_selection)
            m.add_separator()
            m.add_command("Bring to Front", command=lambda: self.restack(True))
            m.add_command("Send to Back", command=lambda: self.restack(False))
        else:
            m.add_command("Paste", command=self.paste,
                          state="normal" if self.clipboard else "disabled")
            m.add_command("Card Info…", command=self.card_info)
            m.add_command("Card Script…", command=lambda: self.open_script(self.card))
        m.popup(self.view.canvas, e)
        return "break"

    # ---- files -----------------------------------------------------------------------------------------------
    def ask_save_changes(self):
        if not self.dirty:
            return True
        name = os.path.basename(self.path) if self.path else self.stack.name
        ans = ru.alert("Save changes to “%s” first?" % name, ("Don't Save", "Cancel", "Save"),
                       title="MagicDeck", icon="caution", default=2, cancel=1, parent=self.win)
        return ans == "Don't Save" or (ans == "Save" and self.save())

    def new(self):
        if self.ask_save_changes():
            self.load_stack(Stack(), None, True)

    def trusted(self):
        got = ru.load_config().get("magicdeck_trusted", [])
        return got if isinstance(got, list) else []

    def trust(self, digest):
        if digest and digest not in self.trusted():
            ru.save_config(magicdeck_trusted=(self.trusted() + [digest])[-200:])

    def ask_scripts(self, stack):
        """Should this stack's scripts run?  None means "don't open it at all"."""
        digest = stack.scripts_digest()
        if not digest or digest in self.trusted():
            return True
        ans = ru.alert(
            "“%s” contains scripts.\n\nScripts are Python programs: they can do anything you "
            "can, such as read or delete your files.  Only run them if you trust where this "
            "stack came from." % stack.name,
            ("Cancel", "Browse Without Scripts", "Run Scripts"), title="MagicDeck",
            icon="caution", default=1, cancel=0, parent=self.win)
        if ans == "Run Scripts":
            self.trust(digest)
            return True
        return False if ans == "Browse Without Scripts" else None

    def open(self, path=None):
        if not self.ask_save_changes():
            return
        if not path:
            path = ru.ask_open_filename(self.win, "Open Stack", filetypes=DECK_TYPES)
        if not path:
            return
        try:
            stack = Stack.load(path)
        except (OSError, ValueError, KeyError, TypeError) as ex:
            ru.alert("Can't open that stack:\n%s" % ex, title="MagicDeck", icon="caution",
                     parent=self.win)
            return
        scripts = self.ask_scripts(stack)
        if scripts is not None:
            self.load_stack(stack, path, scripts)

    def save(self):
        if not self.path:
            return self.save_as()
        return self._write(self.path)

    def save_as(self):
        path = ru.ask_save_filename(self.win, "Save Stack", initial=self.stack.name + ".deck",
                                    filetypes=DECK_TYPES, default_ext=".deck")
        return bool(path) and self._write(path)

    def _write(self, path):
        self.view.end_edit()
        try:
            self.stack.save(path)
        except OSError as ex:
            ru.alert("Can't save the stack:\n%s" % ex, title="MagicDeck", icon="caution",
                     parent=self.win)
            return False
        self.path, self.dirty = path, False
        if self.scripts_on:
            self.trust(self.stack.scripts_digest())
        self.update_title()
        return True

    def quit(self):
        if self.debug_win is not None and self.debug_win.waiting:
            self.debug_win.var.set("stop")                 # let the stopped script finish first
        if not self.ask_save_changes():
            return
        self.engine.close_stack()
        self.player.cleanup()
        self.app.quit()

    def toggle_scripts(self):
        if self.scripts_on:
            self.engine.enabled = self.scripts_on = False
        else:
            ans = ru.confirm("Run this stack's scripts?  They can do anything you can.",
                             title="MagicDeck", yes="Run Scripts", parent=self.win)
            if not ans:
                self.scripts_var.set(0)
                return
            self.engine.enabled = self.scripts_on = True
        self.scripts_var.set(int(self.scripts_on))
        self.update_title()

    # ---- menus ----------------------------------------------------------------------------------------------------
    def build_menus(self):
        bar = self.bar = self.win.menubar
        self.bg_var = tk.IntVar(value=0)
        self.snap_var = tk.IntVar(value=1)
        self.buttons_var = tk.IntVar(value=0)
        self.scripts_var = tk.IntVar(value=1)
        bar.add_menu(ru.APPLE).add_command("About MagicDeck…", command=lambda: ru.about(
            "MagicDeck", version=ru.__version__,
            text="A stack of cards you can script in Python.\n\nDrag buttons, fields and "
                 "graphics onto the cards, then double-click one to give it a script.",
            parent=self.win))
        f = bar.add_menu("File")
        f.add_command("New Stack", accelerator="Cmd+Shift+N", command=self.new)
        f.add_command("Open Stack…", accelerator="Cmd+O", command=self.open)
        f.add_separator()
        f.add_command("Save", accelerator="Cmd+S", command=self.save)
        f.add_command("Save As…", accelerator="Cmd+Shift+S", command=self.save_as)
        f.add_separator()
        f.add_command("Stack Info…", command=self.stack_info)
        f.add_command("Sounds…", command=self.show_sounds)
        f.add_separator()
        f.add_command("Quit", accelerator="Cmd+Q", command=self.quit)
        e = bar.add_menu("Edit")
        e.add_command("Undo", accelerator="Cmd+Z", command=self.undo)
        e.add_command("Redo", accelerator="Cmd+Shift+Z", command=self.redo)
        e.add_separator()
        e.add_command("Cut", accelerator="Cmd+X", command=self.cut)
        e.add_command("Copy", accelerator="Cmd+C", command=self.copy)
        e.add_command("Paste", accelerator="Cmd+V", command=self.paste)
        e.add_command("Clear", command=self.delete_selection)
        e.add_command("Duplicate", accelerator="Cmd+D", command=self.duplicate)
        e.add_command("Select All", accelerator="Cmd+A", command=self.select_all)
        e.add_separator()
        e.add_command("Find…", accelerator="Cmd+F", command=self.show_find)
        e.add_command("Find Again", accelerator="Cmd+Shift+G", command=self.find_again)
        e.add_separator()
        e.add_command("New Card", accelerator="Cmd+N", command=self.new_card)
        e.add_command("Duplicate Card", command=self.duplicate_card)
        e.add_command("Delete Card", command=self.delete_card)
        e.add_separator()
        e.add_command("Cut Card", command=lambda: self.cut_card())
        e.add_command("Copy Card", command=lambda: self.copy_card())
        e.add_command("Paste Card", command=lambda: self.paste_card())
        e.add_command("Copy Background", command=self.copy_background)
        e.add_command("Paste Background", command=self.paste_background)
        g = bar.add_menu("Go")
        g.add_command("Back", accelerator="Cmd+Left", command=lambda: self.engine.back())
        g.add_separator()
        g.add_command("First", accelerator="Cmd+1", command=lambda: self.engine.go("first"))
        g.add_command("Previous", accelerator="Cmd+2", command=lambda: self.engine.go("prev"))
        g.add_command("Next", accelerator="Cmd+3", command=lambda: self.engine.go("next"))
        g.add_command("Last", accelerator="Cmd+4", command=lambda: self.engine.go("last"))
        g.add_separator()
        g.add_command("Go to Card…", accelerator="Cmd+G", command=self.go_to_dialog)
        t = bar.add_menu("Tools")
        for tool in TOOLS:
            if tool == PAINT_TOOLS[0]:
                t.add_separator()
            t.add_radiobutton(TOOL_TITLES[tool], self.tool_var, tool,
                              command=lambda tl=tool: self.set_tool(tl))
        o = bar.add_menu("Objects")
        o.add_command("Object Info…", accelerator="Cmd+I", command=self.object_info)
        o.add_command("Edit Script…", accelerator="Cmd+E", command=self.edit_script)
        o.add_separator()
        o.add_command("Card Info…", command=self.card_info)
        o.add_command("Background Info…", command=self.background_info)
        o.add_separator()
        o.add_command("New Button", command=lambda: self.new_part("button"))
        o.add_command("New Field", command=lambda: self.new_part("field"))
        o.add_command("New Background", command=self.new_background)
        o.add_separator()
        o.add_command("Bring to Front", command=lambda: self.restack(True))
        o.add_command("Send to Back", command=lambda: self.restack(False))
        o.add_separator()
        o.add_command("Clear Paint Layer", command=self.clear_paint)
        o.add_separator()
        o.add_checkbutton("Edit Background", self.bg_var, accelerator="Cmd+B",
                          command=self.toggle_background)
        self.break_var = tk.IntVar(value=0)
        db = bar.add_menu("Debug")
        db.add_command("Pause at Next Script", command=self.pause_next_script)
        db.add_checkbutton("Break on Errors", self.break_var, command=self.toggle_break_on_errors)
        db.add_separator()
        db.add_command("Toggle Breakpoint", accelerator="F9", command=self.toggle_breakpoint)
        db.add_command("Clear All Breakpoints", command=self.clear_breakpoints)
        tx = bar.add_menu("Text")
        tx.add_command("Font…", command=lambda: self.text_style("font"))
        sizes = ru.RMenu("Size")
        for n in (9, 10, 12, 14, 18, 24, 36, 48):
            sizes.add_command(str(n), command=lambda n=n: self.text_style("size", n))
        tx.add_cascade("Size", sizes)
        tx.add_command("Bigger", command=lambda: self.text_style("bigger"))
        tx.add_command("Smaller", command=lambda: self.text_style("smaller"))
        tx.add_command("Colour…", command=lambda: self.text_style("color"))
        tx.add_separator()
        tx.add_command("Bold", accelerator="Cmd+Shift+B", command=lambda: self.text_style("bold"))
        tx.add_command("Italic", accelerator="Cmd+Shift+I",
                       command=lambda: self.text_style("italic"))
        tx.add_command("Underline", accelerator="Cmd+Shift+U",
                       command=lambda: self.text_style("underline"))
        tx.add_separator()
        for how in ("left", "center", "right"):
            tx.add_command("Align " + how.title(), command=lambda h=how: self.text_align(h))
        tx.add_separator()
        tx.add_command("Plain Text", command=lambda: self.text_style("plain"))
        lay = bar.add_menu("Layout")
        for item in (("Align Left", "left"), ("Align Right", "right"), ("Align Top", "top"),
                     ("Align Bottom", "bottom"), ("Align Horizontal Centres", "mid_x"),
                     ("Align Vertical Centres", "mid_y"), None,
                     ("Make Same Width", "width"), ("Make Same Height", "height"),
                     ("Make Same Size", "size"), None,
                     ("Centre Horizontally on Card", "card_x"),
                     ("Centre Vertically on Card", "card_y"), None,
                     ("Space Evenly Across", "space_x"), ("Space Evenly Down", "space_y")):
            if item is None:
                lay.add_separator()
            else:
                lay.add_command(item[0], command=lambda how=item[1]: self.apply_layout(how))
        v = bar.add_menu("View")
        v.add_command("Tools", command=lambda: (self.palette.win.deiconify(),
                                               self.palette.win.activate()))
        v.add_command("Card Sorter", accelerator="Cmd+K", command=self.show_sorter)
        v.add_command("Debugger", command=lambda: self.debug_win and self.debug_win.win.deiconify())
        v.add_command("Message Box", accelerator="Cmd+M", command=self.show_messages)
        v.add_separator()
        v.add_checkbutton("Show Buttons", self.buttons_var, command=self.toggle_buttons)
        v.add_checkbutton("Snap to Grid", self.snap_var, command=self.toggle_snap)
        v.add_checkbutton("Scripts Enabled", self.scripts_var, command=self.toggle_scripts)
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))

    def pause_next_script(self):
        if not self.scripts_on:
            ru.alert("Scripts are switched off for this stack (View > Scripts Enabled).",
                     title="MagicDeck", parent=self.win)
            return
        self.engine.dbg.pause_next = True
        self.set_tool("browse")                 # now click something that has a script

    def toggle_break_on_errors(self):
        self.engine.dbg.break_on_error = bool(self.break_var.get())

    def show_sorter(self):
        self.sorter.win.deiconify()
        self.sorter.win.activate()
        self.sorter.redraw()

    def show_messages(self):
        self.messages.win.deiconify()
        self.messages.win.activate()
        self.messages.entry.focus_set()

    def toggle_buttons(self):
        self.show_buttons = bool(self.buttons_var.get())
        self.view.paint()

    def toggle_snap(self):
        self.snap_on = bool(self.snap_var.get())


def main(theme=None, path=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("win31"), icon=ICON)
    deck = Deck(app, os.path.abspath(path) if path else None)
    app.on_open_files(lambda paths: deck.open(paths[-1]) if paths else None)
    app.mainloop()


if __name__ == "__main__":
    args = sys.argv[1:]
    if ru.handle_app_args(args, __file__, **APP_OPTIONS):
        sys.exit()
    themes = {n for n, _ in ru.available_themes()}
    th = args.pop(0) if args and args[0] in themes else None
    main(th, args[0] if args else None)
