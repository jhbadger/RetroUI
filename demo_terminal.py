#!/usr/bin/env python3
"""RetroUI demo: a terminal.

Opens a real shell on the host system (your login shell, or ``--shell``) in
a pseudo-terminal and shows it in a themed window.  It understands enough of
xterm to run full-screen programs (vim, less, top, htop, nano, tmux...):
colours (16, 256 and true colour), cursor addressing, scroll regions, the
alternate screen, bracketed paste and so on.  Programs that ask for the mouse
(emacs with xterm-mouse-mode, vim with `set mouse=a`, tmux, htop, mc...) get
clicks, drags and the wheel; hold Shift to select text instead.  Pictures sent
with the kitty graphics protocol are shown inline (``chafa -f kitty``, ``timg
-pk``, or ``demo_terminal.py --icat FILE`` from inside the terminal); Sixel is
not supported.

Cmd+C / Cmd+V copy and paste (Ctrl+Shift+C / Ctrl+Shift+V off macOS, where
plain Ctrl+C has to reach the shell).  Select text with the mouse; the Font
menu makes the text bigger or smaller.  Needs a Unix-like system (macOS,
Linux, BSD) for the pseudo-terminal.

    python3 demo_terminal.py [theme] [--shell /bin/zsh] [--cwd DIR]
    python3 demo_terminal.py --icat PICTURE.png ...  # show pictures in this terminal
    python3 demo_terminal.py --build-app [DIR]     # macOS "RetroUI Terminal.app"
"""

import base64
import binascii
import codecs
import math
import os
import queue
import re
import signal
import struct
import subprocess
import sys
import threading
import tempfile
import unicodedata
import zlib
from fractions import Fraction
from functools import lru_cache

try:
    import fcntl
    import pty
    import termios
    HAVE_PTY = True
except ImportError:                      # Windows
    HAVE_PTY = False

import tkinter as tk
import tkinter.font as tkfont

import retroui as ru

MAC = sys.platform == "darwin"

# app icon: a little monitor showing a prompt
ICON = ru.Icon.pixel_art([
    "................",
    "DDDDDDDDDDDDDDDD",
    "DSSSSSSSSSSSSSSD",
    "DSKKKKKKKKKKKKSD",
    "DSKKKKKKKKKKKKSD",
    "DSKGKKKKKKKKKKSD",
    "DSKKGKKKKKKKKKSD",
    "DSKKKGKKKKKKKKSD",
    "DSKKGKKKKKKKKKSD",
    "DSKGKKKGGGGKKKSD",
    "DSKKKKKKKKKKKKSD",
    "DSKKKKKKKKKKKKSD",
    "DSSSSSSSSSSSSSSD",
    "DDDDDDDDDDDDDDDD",
    "................",
    "................",
], {"K": (0, 0, 0), "S": (205, 205, 205), "D": (95, 95, 95), "G": (90, 235, 110)},
    plate=((70, 90, 110), (30, 45, 60)))
APP_OPTIONS = dict(name="RetroUI Terminal", icon=ICON)

COLS, ROWS = 80, 24
# the answer to XTVERSION (CSI > q); picture programs such as timg pick the kitty
# graphics protocol when the name says "kitty"
XTVERSION = "RetroUI Terminal (kitty graphics)"
# colour schemes: name -> (title, background, foreground, selection, selected text);
# "theme" uses the current RetroUI theme's text colours
SCHEMES = {
    "theme": ("Theme Default", None, None, None, None),
    "dark": ("Dark", "#1e1e1e", "#d4d4d4", "#264f78", "#ffffff"),
    "light": ("Light", "#ffffff", "#1e1e1e", "#add6ff", "#000000"),
}
SCROLLBACK = 2000
MIN_COLS, MIN_ROWS = 10, 3
FONT_SIZES = (9, 10, 11, 12, 13, 14, 16, 18, 20, 24)
# Cmd+X on the Mac; Ctrl+Shift+X elsewhere (plain Ctrl+X belongs to the shell)
ACC = "Cmd" if MAC else "Cmd+Shift"


# ==========================================================================
# The terminal emulator: bytes in, a grid of cells out.  No Tk in here.
# ==========================================================================
BOLD, DIM, ITALIC, UNDERLINE, REVERSE = 1, 2, 4, 8, 16
DEFAULT = (None, None, 0)          # (foreground, background, flags)
BLANK = (" ", DEFAULT)             # a cell is (text, attribute)

# DEC special graphics (ESC ( 0), used by ncurses for boxes and lines
DEC_GRAPHICS = dict(zip("`abcdefghijklmnopqrstuvwxyz{|}~",
                        "◆▒␉␌␍␊°±␤␋┘┐┌└┼⎺⎻─⎼⎽├┤┴┬│≤≥π≠£·"))

_PRINTABLE = re.compile(r"[^\x00-\x1f\x7f]+")
GROUND, ESC, CSI, OSC, OSC_ESC, CHARSET, SKIP1, STRING, STRING_ESC, APC, APC_ESC = range(11)


@lru_cache(maxsize=4096)
def char_width(ch):
    """Columns a character takes: 0 (combining), 1 or 2 (East Asian wide)."""
    if ord(ch) < 0x300:
        return 1
    if unicodedata.combining(ch) or unicodedata.category(ch) in ("Mn", "Me", "Cf"):
        return 0
    return 2 if unicodedata.east_asian_width(ch) in ("W", "F") else 1


def _int(s, default=0):
    try:
        return int(s)
    except (TypeError, ValueError):
        return default


# ---- kitty graphics protocol ------------------------------------------------
# https://sw.kovidgoyal.net/kitty/graphics-protocol/  Programs send pictures as
# ESC _ G key=value,... ; base64 payload ESC \ .  The screen keeps the pictures
# (always as PNG, which Tk reads natively) and where they are placed; the view
# draws them over the text.
APC_MAX = 64 << 20                 # biggest escape sequence we will collect
IMAGE_MAX = 200 << 20              # biggest decoded picture (bytes)
IMAGES_TOTAL = 320 << 20           # all pictures kept, before the oldest unused go
PNG_SIG = b"\x89PNG\r\n\x1a\n"


def png_size(data):
    """(width, height) of PNG data, or None if it isn't PNG."""
    if len(data) < 24 or not data.startswith(PNG_SIG) or data[12:16] != b"IHDR":
        return None
    w, h = struct.unpack(">II", data[16:24])
    return (w, h) if w and h else None


def png_encode(width, height, raw, alpha):
    """Raw 8-bit RGB or RGBA rows -> PNG bytes."""
    stride = width * (4 if alpha else 3)
    rows = b"".join(b"\0" + raw[i:i + stride] for i in range(0, stride * height, stride))

    def chunk(kind, body):
        return (struct.pack(">I", len(body)) + kind + body
                + struct.pack(">I", zlib.crc32(kind + body) & 0xffffffff))
    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6 if alpha else 2, 0, 0, 0)
    return (PNG_SIG + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(rows, 6))
            + chunk(b"IEND", b""))


class GraphicsError(Exception):
    """A kitty graphics command we can't carry out: str() is the reply, e.g.
    "ENOENT:no such image"."""


def parse_graphics(body):
    """"a=T,f=100,i=3;payload" -> ({"a": "T", "f": 100, "i": 3}, "payload")."""
    control, _, payload = body.partition(";")
    keys = {}
    for item in control.split(","):
        k, eq, v = item.partition("=")
        if not eq or len(k) != 1:
            continue
        if v.lstrip("-").isdigit():
            keys[k] = int(v)
        else:
            keys[k] = v
    return keys, payload


def kitty_escape(keys, payload=b""):
    """A kitty graphics escape sequence (str) from keys and raw payload bytes."""
    control = ",".join("%s=%s" % kv for kv in keys.items())
    data = base64.standard_b64encode(payload).decode("ascii")
    return "\x1b_G%s%s%s\x1b\\" % (control, ";" if data else "", data)


class KittyImage:
    """A picture the program sent: PNG bytes and its size in pixels."""
    __slots__ = ("id", "number", "png", "width", "height", "serial")

    def __init__(self, id, number, png, width, height, serial):
        self.id, self.number, self.png = id, number, png
        self.width, self.height, self.serial = width, height, serial


class Placement:
    """Where a picture is shown: anchored at a cell (row ``y`` counts from the
    top of the screen and goes negative into the scrollback), ``cols`` x ``rows``
    cells, drawn ``px`` pixels big (at a ``cell`` size of (width, height))."""
    __slots__ = ("image", "pid", "x", "y", "cols", "rows", "src", "offset", "px",
                 "cell", "z", "serial")

    def __init__(self, image, pid, x, y, cols, rows, src, offset, px, cell, z, serial):
        self.image, self.pid, self.x, self.y = image, pid, x, y
        self.cols, self.rows, self.src, self.offset = cols, rows, src, offset
        self.px, self.cell, self.z, self.serial = px, cell, z, serial

    def covers(self, x=None, y=None):
        return ((x is None or self.x <= x < self.x + self.cols)
                and (y is None or self.y <= y < self.y + self.rows))


class Screen:
    """A character-cell screen with a cursor and scrollback, driven by the
    escape sequences an xterm-compatible terminal understands.

    ``feed(text)`` takes decoded output of the program.  Rows that changed are
    collected in ``dirty`` for the view.  ``reply`` (a callable taking bytes)
    receives the answers to status queries; ``on_title`` the window titles.
    """

    def __init__(self, cols=COLS, rows=ROWS, scrollback=SCROLLBACK):
        self.cols, self.rows = cols, rows
        self.max_scrollback = scrollback
        self.reply = None
        self.on_title = None
        self.title = ""
        self.epoch = 0                    # bumped when the view must redraw it all
        self.cell_px = (8, 16)            # pixel size of a cell, set by the view
        self.graphics = 0                 # bumped when pictures come, go or move
        self._serial = 0
        self.reset()

    # ---- state ------------------------------------------------------------
    def reset(self):
        self.attr = DEFAULT
        self.lines = [self._blank_line() for _ in range(self.rows)]
        self.main_lines = None            # the saved main screen while on the alt one
        self.alt = False
        self.scrollback = []
        self.pushed = 0                   # lines ever pushed to scrollback
        self.epoch += 1
        self.x = self.y = 0
        self.top, self.bottom = 0, self.rows - 1
        self.wrap_pending = False
        self.autowrap = True
        self.insert_mode = False
        self.app_cursor = False
        self.bracketed_paste = False
        self.cursor_visible = True
        self.mouse_mode = 0               # 0 off, else 9, 1000 (clicks), 1002 (+drags), 1003 (+motion)
        self.mouse_encoding = "x10"       # or "sgr" (1006) / "urxvt" (1015)
        self.saved = (0, 0, DEFAULT, False, ["B", "B"], 0)
        self.charsets, self.gl = ["B", "B"], 0
        self.dirty = set(range(self.rows))
        self._state = GROUND
        self._buf = ""
        self._last = " "
        self._cs_target = 0
        self.images = {}                  # kitty graphics: id -> KittyImage
        self.placements = []              # ...and where they are on this screen
        self.main_placements = None       # the main screen's, while on the alt one
        self._apc, self._apc_len = [], 0
        self._chunks = None               # (keys, [payload, ...]) of a picture in parts
        self.graphics += 1

    def _blank(self):
        bg = self.attr[1]
        return BLANK if bg is None else (" ", (None, bg, 0))

    def _blank_line(self):
        return [self._blank()] * self.cols

    @property
    def first_scrollback(self):
        """Serial number of the oldest scrollback line still kept."""
        return self.pushed - len(self.scrollback)

    def take_dirty(self):
        d, self.dirty = self.dirty, set()
        return d

    def clear_scrollback(self):
        self.scrollback = []
        self.epoch += 1

    def row_text(self, y):
        return "".join(c[0] for c in self.lines[y]).rstrip()

    def text(self):
        """The visible screen as plain text (handy in tests)."""
        return "\n".join(self.row_text(y) for y in range(self.rows))

    # ---- resize -----------------------------------------------------------
    def resize(self, cols, rows):
        cols, rows = max(1, cols), max(1, rows)
        if (cols, rows) == (self.cols, self.rows):
            return
        pad = [BLANK] * max(0, cols - self.cols)
        for buf in (self.lines, self.main_lines or []):
            for i, line in enumerate(buf):
                buf[i] = (line + pad)[:cols] if len(line) != cols else line
        self.scrollback = [(ln + pad)[:cols] for ln in self.scrollback]
        self.cols = cols
        while len(self.lines) > rows:
            if self.y < len(self.lines) - 1 and all(c == BLANK for c in self.lines[-1]):
                self.lines.pop()
            else:
                line = self.lines.pop(0)
                if not self.alt:
                    self._push_scrollback(line)
                self.y = max(0, self.y - 1)
                self._move_placements(self.placements, 0, len(self.lines), -1,
                                      keep_above=not self.alt)
        while len(self.lines) < rows:
            self.lines.append(self._blank_line())
        if self.main_lines is not None:
            while len(self.main_lines) > rows:
                self.main_lines.pop(0)
                self._move_placements(self.main_placements, 0, len(self.main_lines), -1)
            while len(self.main_lines) < rows:
                self.main_lines.append(self._blank_line())
        self.rows = rows
        self.top, self.bottom = 0, rows - 1
        self.x = min(self.x, cols - 1)
        self.y = min(self.y, rows - 1)
        self.wrap_pending = False
        self.epoch += 1
        self.dirty = set(range(rows))

    # ---- feeding ----------------------------------------------------------
    def feed(self, text):
        i, n = 0, len(text)
        while i < n:
            st = self._state
            if st == APC:                       # a picture: take it in big slices
                j = text.find("\x1b", i)
                k = text.find("\x07", i)
                end = n if j < 0 and k < 0 else min(x for x in (j, k) if x >= 0)
                if self._apc_len <= APC_MAX:
                    self._apc.append(text[i:end])
                    self._apc_len += end - i
                if end < n:
                    if text[end] == "\x07":
                        self._apc_done()
                    else:
                        self._state = APC_ESC
                i = end + 1
                continue
            if st == GROUND:
                m = _PRINTABLE.match(text, i)
                if m:
                    self._print(m.group())
                    i = m.end()
                else:
                    self._control(text[i])
                    i += 1
                continue
            c = text[i]
            i += 1
            if st == ESC:
                self._esc(c)
            elif st == CSI:
                o = ord(c)
                if 0x20 <= o <= 0x3f:
                    self._buf += c
                elif 0x40 <= o <= 0x7e:
                    self._state = GROUND
                    self._csi(c)
                elif c == "\x1b":
                    self._state = ESC
                elif c in "\x18\x1a":
                    self._state = GROUND
                else:
                    self._control(c)
            elif st == OSC:
                if c == "\x07":
                    self._osc_done()
                elif c == "\x1b":
                    self._state = OSC_ESC
                elif c in "\x18\x1a":
                    self._state = GROUND
                elif len(self._buf) < 4096:
                    self._buf += c
            elif st == OSC_ESC:
                self._osc_done()
                if c != "\\":
                    self._state = ESC
                    i -= 1
            elif st == CHARSET:
                self.charsets[self._cs_target] = c
                self._state = GROUND
            elif st == SKIP1:
                self._state = GROUND
            elif st == STRING:                 # DCS / APC / PM: ignored up to ST
                if c == "\x1b":
                    self._state = STRING_ESC
                elif c == "\x07":
                    self._state = GROUND
            elif st == STRING_ESC:
                self._state = GROUND
            elif st == APC_ESC:
                self._apc_done()
                if c != "\\":
                    self._state = ESC
                    i -= 1

    # ---- characters -------------------------------------------------------
    def _print(self, s):
        for ch in s:
            if self.charsets[self.gl] == "0":
                ch = DEC_GRAPHICS.get(ch, ch)
            w = char_width(ch)
            if w == 0:                          # combining mark: join the previous cell
                x = self.x if self.wrap_pending else self.x - 1
                if x >= 0:
                    row = self.lines[self.y]
                    row[x] = (row[x][0] + ch, row[x][1])
                    self.dirty.add(self.y)
                continue
            if self.wrap_pending or (w == 2 and self.x == self.cols - 1):
                if self.autowrap:
                    self.x = 0
                    self._linefeed()
                self.wrap_pending = False
            row = self.lines[self.y]
            x = self.x
            if x + w > self.cols:
                continue
            if row[x][0] == "" and x > 0:       # overwriting half of a wide character
                row[x - 1] = BLANK
            if x + w < self.cols and row[x + w][0] == "":
                row[x + w] = BLANK
            if self.insert_mode:
                row[x:x] = [BLANK] * w
                del row[self.cols:]
            row[x] = (ch, self.attr)
            if w == 2:
                row[x + 1] = ("", self.attr)
            self.dirty.add(self.y)
            self._last = ch
            if x + w >= self.cols:
                self.x = self.cols - 1
                self.wrap_pending = self.autowrap
            else:
                self.x = x + w

    def _control(self, c):
        if c == "\x1b":
            self._state = ESC
        elif c == "\x08":
            self.x = max(0, self.x - 1)
            self.wrap_pending = False
        elif c == "\t":
            self.x = min(self.cols - 1, (self.x // 8 + 1) * 8)
            self.wrap_pending = False
        elif c in "\n\x0b\x0c":
            self._linefeed()
        elif c == "\r":
            self.x = 0
            self.wrap_pending = False
        elif c == "\x0e":
            self.gl = 1
        elif c == "\x0f":
            self.gl = 0

    def _linefeed(self):
        if self.y == self.bottom:
            self._scroll_up(1)
        elif self.y < self.rows - 1:
            self.y += 1

    def _reverse_index(self):
        if self.y == self.top:
            self._scroll_down(1)
        elif self.y > 0:
            self.y -= 1

    # ---- scrolling --------------------------------------------------------
    def _push_scrollback(self, line):
        self.scrollback.append(line)
        self.pushed += 1
        if len(self.scrollback) > self.max_scrollback:
            del self.scrollback[0]
            if self.placements:                  # pictures that scrolled out of the history
                self._drop(p for p in self.placements
                           if p.y + p.rows <= -len(self.scrollback))

    def _move_placements(self, placements, top, end, dy, keep_above=False):
        """Rows top..end-1 moved by dy: pictures anchored there go with them;
        those pushed out of the rows go too, unless (keep_above) they went up
        into the scrollback, whose own pictures then move up too."""
        if not placements:
            return
        gone = []
        for p in placements:
            if keep_above and p.y < top:
                p.y += dy
            elif top <= p.y < end:
                p.y += dy
                if p.y >= end or (p.y < top and not keep_above):
                    gone.append(p)
        if gone:
            self._drop(gone, placements)
        self.graphics += 1

    def _scroll_up(self, n):
        n = min(n, self.bottom - self.top + 1)
        for _ in range(n):
            line = self.lines.pop(self.top)
            if self.top == 0 and not self.alt:
                self._push_scrollback(line)
            self.lines.insert(self.bottom, self._blank_line())
        self.dirty.update(range(self.top, self.bottom + 1))
        self._move_placements(self.placements, self.top, self.bottom + 1, -n,
                              keep_above=self.top == 0 and not self.alt)

    def _scroll_down(self, n):
        n = min(n, self.bottom - self.top + 1)
        for _ in range(n):
            self.lines.pop(self.bottom)
            self.lines.insert(self.top, self._blank_line())
        self.dirty.update(range(self.top, self.bottom + 1))
        self._move_placements(self.placements, self.top, self.bottom + 1, n)

    def _insert_lines(self, n):
        if not self.top <= self.y <= self.bottom:
            return
        n = min(n, self.bottom - self.y + 1)
        for _ in range(n):
            self.lines.pop(self.bottom)
            self.lines.insert(self.y, self._blank_line())
        self.dirty.update(range(self.y, self.bottom + 1))
        self._move_placements(self.placements, self.y, self.bottom + 1, n)
        self.x, self.wrap_pending = 0, False

    def _delete_lines(self, n):
        if not self.top <= self.y <= self.bottom:
            return
        n = min(n, self.bottom - self.y + 1)
        for _ in range(n):
            self.lines.pop(self.y)
            self.lines.insert(self.bottom, self._blank_line())
        self.dirty.update(range(self.y, self.bottom + 1))
        self._move_placements(self.placements, self.y, self.bottom + 1, -n)
        self.x, self.wrap_pending = 0, False

    # ---- erasing ----------------------------------------------------------
    def _erase(self, y, x1, x2):
        """Blank cells x1..x2-1 of row y."""
        row = self.lines[y]
        x1, x2 = max(0, x1), min(self.cols, x2)
        if x1 < x2:
            b = self._blank()
            row[x1:x2] = [b] * (x2 - x1)
            self.dirty.add(y)

    def _erase_display(self, mode):
        if mode == 0:
            self._erase(self.y, self.x, self.cols)
            for y in range(self.y + 1, self.rows):
                self._erase(y, 0, self.cols)
        elif mode == 1:
            for y in range(self.y):
                self._erase(y, 0, self.cols)
            self._erase(self.y, 0, self.x + 1)
        elif mode == 2:
            for y in range(self.rows):
                self._erase(y, 0, self.cols)
            self._drop(p for p in self.placements if p.y + p.rows > 0)
        elif mode == 3:
            self.clear_scrollback()
            self._drop(p for p in self.placements if p.y < 0)

    def _erase_line(self, mode):
        if mode == 0:
            self._erase(self.y, self.x, self.cols)
        elif mode == 1:
            self._erase(self.y, 0, self.x + 1)
        elif mode == 2:
            self._erase(self.y, 0, self.cols)

    # ---- escape sequences -------------------------------------------------
    def _esc(self, c):
        self._state = GROUND
        if c == "[":
            self._state, self._buf = CSI, ""
        elif c == "]":
            self._state, self._buf = OSC, ""
        elif c == "_":
            self._state, self._apc, self._apc_len = APC, [], 0
        elif c in "P^X":
            self._state = STRING
        elif c in "()*+":
            self._state, self._cs_target = CHARSET, 1 if c == ")" else 0
        elif c in "# %":
            self._state = SKIP1
        elif c == "7":
            self._save_cursor()
        elif c == "8":
            self._restore_cursor()
        elif c == "M":
            self._reverse_index()
        elif c == "D":
            self._linefeed()
        elif c == "E":
            self.x, self.wrap_pending = 0, False
            self._linefeed()
        elif c == "c":
            self.reset()
        elif c == "\x1b":
            self._state = ESC
        elif c in "\x18\x1a":
            pass
        elif ord(c) < 0x20:
            self._control(c)

    def _osc_done(self):
        self._state = GROUND
        code, _, arg = self._buf.partition(";")
        if code in ("0", "2"):
            self.title = arg
            if self.on_title:
                self.on_title(arg)

    # ---- kitty graphics ---------------------------------------------------
    def _apc_done(self):
        self._state = GROUND
        too_big = self._apc_len > APC_MAX
        body = "".join(self._apc) if not too_big else self._apc[0][:4096]
        self._apc, self._apc_len = [], 0
        if not body.startswith("G"):
            return
        if too_big:
            self._chunks = None
            self._graphics_reply(parse_graphics(body[1:])[0], "EFBIG:too much data")
            return
        self._graphics(body[1:])

    def _graphics(self, body):
        keys, payload = parse_graphics(body)
        if self._chunks is not None:                 # the next part of a picture
            first, parts = self._chunks
            parts.append(payload)
            if keys.get("m") == 1:
                if sum(map(len, parts)) > APC_MAX:
                    self._chunks = None
                    self._graphics_reply(first, "EFBIG:too much data")
                return
            self._chunks = None
            if "q" in keys:
                first["q"] = keys["q"]
            keys, payload = first, "".join(parts)
        elif keys.get("m") == 1 and keys.get("a", "t") in "tTq":
            self._chunks = (keys, [payload])
            return
        try:
            if self._graphics_command(keys, payload):
                self._graphics_reply(keys, "OK")
        except GraphicsError as e:
            self._graphics_reply(keys, str(e))

    def _graphics_reply(self, keys, message):
        quiet = keys.get("q", 0)
        if quiet >= 2 or (quiet == 1 and message == "OK"):
            return
        ids = ["%s=%d" % (k, keys[k]) for k in "iIp"
               if isinstance(keys.get(k), int) and keys[k]]
        if ids and (keys.get("i") or keys.get("I")):
            self._say("\x1b_G%s;%s\x1b\\" % (",".join(ids), message))

    def _graphics_command(self, keys, payload):
        """Carry out one command; True if it earns an "OK"."""
        action = keys.get("a", "t")
        if action == "d":
            self._graphics_delete(keys)
            return False
        if action in ("t", "T", "q"):
            image = self._load_image(keys, payload)
            if action == "q":
                return True
            self._store(image)
            if keys.get("I"):                        # tell the program the id we chose
                keys["i"] = image.id
            if action == "T":
                self._put(image, keys)
            return True
        if action == "p":
            self._put(self._find_image(keys), keys)
            return True
        if action in ("f", "a", "c"):
            raise GraphicsError("EINVAL:animation is not supported")
        raise GraphicsError("EINVAL:unknown action %s" % action)

    def _find_image(self, keys):
        if keys.get("i"):
            image = self.images.get(keys["i"])
        elif keys.get("I"):
            found = [im for im in self.images.values() if im.number == keys["I"]]
            image = max(found, key=lambda im: im.serial) if found else None
        else:
            image = None
        if image is None:
            raise GraphicsError("ENOENT:no such image")
        if keys.get("I"):
            keys["i"] = image.id
        return image

    def _load_image(self, keys, payload):
        """Decode a transmitted picture into a KittyImage (not yet stored)."""
        try:
            data = base64.b64decode(payload + "=" * (-len(payload) % 4))
        except (binascii.Error, ValueError):
            raise GraphicsError("EINVAL:bad base64 data") from None
        medium = keys.get("t", "d")
        if medium in ("f", "t"):
            data = self._read_file(data.decode("utf-8", "replace"), keys, medium == "t")
        elif medium != "d":
            raise GraphicsError("EINVAL:transmission medium %s is not supported" % medium)
        if keys.get("o") == "z":
            try:
                z = zlib.decompressobj()
                data = z.decompress(data, IMAGE_MAX)
            except zlib.error:
                raise GraphicsError("EINVAL:bad zlib data") from None
            if z.unconsumed_tail:
                raise GraphicsError("EFBIG:picture too big")
        fmt = keys.get("f", 32)
        if fmt == 100:
            size = png_size(data)
            if size is None:
                raise GraphicsError("EBADPNG:not a PNG")
            w, h = size
            png = data
        elif fmt in (24, 32):
            w, h, depth = keys.get("s", 0), keys.get("v", 0), fmt // 8
            if not (isinstance(w, int) and isinstance(h, int) and w > 0 and h > 0):
                raise GraphicsError("EINVAL:width and height (s, v) are needed")
            if len(data) < w * h * depth:
                raise GraphicsError("ENODATA:need %d bytes, got %d" % (w * h * depth, len(data)))
            png = None
        else:
            raise GraphicsError("EINVAL:unknown format %s" % fmt)
        if w * h * 4 > IMAGE_MAX:
            raise GraphicsError("EFBIG:picture too big")
        if png is None:
            png = png_encode(w, h, data[:w * h * depth], fmt == 32)
        if keys.get("i"):
            image_id = keys["i"]
        else:
            image_id = max(self.images, default=0x7fff0000) + 1
        self._serial += 1
        return KittyImage(image_id, keys.get("I", 0), png, w, h, self._serial)

    def _read_file(self, path, keys, temporary):
        real = os.path.realpath(path)
        if real.startswith(("/proc/", "/sys/", "/dev/")) or not os.path.isfile(real):
            raise GraphicsError("EBADF:not a regular file")
        try:
            with open(real, "rb") as f:
                f.seek(max(0, keys.get("O", 0)))
                size = keys.get("S", 0)
                data = f.read(size if size > 0 else IMAGE_MAX + 1)
        except OSError as e:
            raise GraphicsError("EBADF:%s" % e.strerror) from None
        if temporary and "tty-graphics-protocol" in real and real.startswith(
                (os.path.realpath(tempfile.gettempdir()), "/tmp/", "/private/tmp/",
                 "/var/tmp/", "/dev/shm/")):
            try:
                os.unlink(real)
            except OSError:
                pass
        return data

    def _store(self, image):
        old = self.images.get(image.id)
        if old is not None:                          # a new picture under an old id
            self._drop(p for p in self.placements if p.image == image.id)
            if self.main_placements:
                self._drop((p for p in self.main_placements if p.image == image.id),
                           self.main_placements)
        self.images[image.id] = image
        total = sum(len(im.png) for im in self.images.values())
        if total > IMAGES_TOTAL:                     # forget the oldest unused pictures
            used = self._used_images()
            for im in sorted(self.images.values(), key=lambda im: im.serial):
                if total <= IMAGES_TOTAL:
                    break
                if im.id not in used and im is not image:
                    total -= len(im.png)
                    del self.images[im.id]

    def _used_images(self):
        return {p.image for p in self.placements + (self.main_placements or [])}

    def _put(self, image, keys):
        if keys.get("U"):
            raise GraphicsError("EINVAL:unicode placeholders are not supported")
        cw, ch = self.cell_px
        x0 = max(0, min(image.width - 1, keys.get("x", 0)))
        y0 = max(0, min(image.height - 1, keys.get("y", 0)))
        sw = keys.get("w", 0) or image.width - x0
        sh = keys.get("h", 0) or image.height - y0
        sw, sh = max(1, min(sw, image.width - x0)), max(1, min(sh, image.height - y0))
        ox = max(0, min(cw - 1, keys.get("X", 0)))
        oy = max(0, min(ch - 1, keys.get("Y", 0)))
        c, r = max(0, keys.get("c", 0)), max(0, keys.get("r", 0))
        if c and r:
            dw, dh = c * cw, r * ch
        elif c:
            dw = c * cw
            dh = max(1, round(sh * dw / sw))
        elif r:
            dh = r * ch
            dw = max(1, round(sw * dh / sh))
        else:
            dw, dh = sw, sh
        cols = c or max(1, math.ceil((dw + ox) / cw))
        rows = r or max(1, math.ceil((dh + oy) / ch))
        pid = keys.get("p", 0)
        if pid:
            self._drop(p for p in self.placements if p.image == image.id and p.pid == pid)
        self._serial += 1
        self.placements.append(Placement(image.id, pid, self.x, self.y, cols, rows,
                                         (x0, y0, sw, sh), (ox, oy), (dw, dh), (cw, ch),
                                         keys.get("z", 0), self._serial))
        self.graphics += 1
        if keys.get("C") != 1:                       # the cursor goes past the picture
            self.wrap_pending = False
            for _ in range(rows - 1):
                self._linefeed()
            self.x += cols
            if self.x >= self.cols:
                self.x = 0
                self._linefeed()

    def _graphics_delete(self, keys):
        what = keys.get("d", "a")
        what = what if isinstance(what, str) and what else "a"
        free, what = what.isupper(), what.lower()
        P = self.placements
        x, y = keys.get("x", 0) - 1, keys.get("y", 0) - 1
        freeing = set()
        if what == "a":
            victims = [p for p in P if p.y + p.rows > 0]
        elif what in ("i", "n"):
            try:
                image = self._find_image({"i": keys.get("i")} if what == "i"
                                         else {"I": keys.get("I")})
            except GraphicsError:
                return
            pid = keys.get("p", 0)
            victims = [p for p in P if p.image == image.id and (not pid or p.pid == pid)]
            freeing.add(image.id)
        elif what == "c":
            victims = [p for p in P if p.covers(self.x, self.y)]
        elif what in ("p", "q"):
            victims = [p for p in P if p.covers(x, y)
                       and (what == "p" or p.z == keys.get("z", 0))]
        elif what == "x":
            victims = [p for p in P if p.covers(x=x)]
        elif what == "y":
            victims = [p for p in P if p.covers(y=y)]
        elif what == "z":
            victims = [p for p in P if p.z == keys.get("z", 0)]
        elif what == "r":
            victims = [p for p in P if keys.get("x", 0) <= p.image <= keys.get("y", 0)]
        else:
            return
        self._drop(victims)
        if free:
            used = self._used_images()
            for image_id in freeing | {p.image for p in victims}:
                if image_id not in used:
                    self.images.pop(image_id, None)

    def _drop(self, victims, placements=None):
        """Take placements off the screen (or off ``placements``)."""
        placements = self.placements if placements is None else placements
        victims = set(victims)
        if victims:
            placements[:] = [p for p in placements if p not in victims]
            self.graphics += 1

    def _save_cursor(self):
        self.saved = (self.x, self.y, self.attr, self.wrap_pending,
                      list(self.charsets), self.gl)

    def _restore_cursor(self):
        self.x, self.y, self.attr, self.wrap_pending, cs, self.gl = self.saved
        self.charsets = list(cs)
        self.x, self.y = min(self.x, self.cols - 1), min(self.y, self.rows - 1)

    def _say(self, s):
        if self.reply:
            self.reply(s.encode())

    def _csi(self, final):
        buf, self._buf = self._buf, ""
        priv = buf[0] if buf and buf[0] in "?<=>" else ""
        rest = buf[len(priv):]
        inter = "".join(ch for ch in rest if ch in " !\"#$%&'")
        body = "".join(ch for ch in rest if ch not in " !\"#$%&'")
        if priv == "?":
            if final in "hl":
                for p in body.split(";"):
                    self._set_private(_int(p), final == "h")
            return
        if priv:
            if priv == ">" and final == "c":
                self._say("\x1b[>0;0;0c")
            elif priv == ">" and final == "q":         # XTVERSION: who we are
                self._say("\x1bP>|%s\x1b\\" % XTVERSION)
            return
        if inter:
            if inter == "!" and final == "p":          # soft reset
                self.attr, self.autowrap, self.insert_mode = DEFAULT, True, False
                self.app_cursor = False
                self.top, self.bottom = 0, self.rows - 1
            return
        if final == "m":
            self._sgr(body)
            return
        ps = [_int(p, 0) for p in body.split(";")] if body else []
        p0 = ps[0] if ps else 0
        n = max(1, p0)
        self.wrap_pending = False if final in "ABCDEFGHf`d" else self.wrap_pending
        if final == "A":
            self.y = max(self.top if self.y >= self.top else 0, self.y - n)
        elif final == "B":
            self.y = min(self.bottom if self.y <= self.bottom else self.rows - 1, self.y + n)
        elif final == "C":
            self.x = min(self.cols - 1, self.x + n)
        elif final == "D":
            self.x = max(0, self.x - n)
        elif final == "E":
            self.y, self.x = min(self.rows - 1, self.y + n), 0
        elif final == "F":
            self.y, self.x = max(0, self.y - n), 0
        elif final in "G`":
            self.x = min(self.cols - 1, n - 1)
        elif final in "Hf":
            self.y = min(self.rows - 1, max(1, p0) - 1)
            self.x = min(self.cols - 1, max(1, ps[1] if len(ps) > 1 else 1) - 1)
        elif final == "d":
            self.y = min(self.rows - 1, n - 1)
        elif final == "I":
            for _ in range(n):
                self.x = min(self.cols - 1, (self.x // 8 + 1) * 8)
        elif final == "Z":
            for _ in range(n):
                self.x = (self.x - 1) // 8 * 8 if self.x else 0
        elif final == "J":
            self._erase_display(p0)
        elif final == "K":
            self._erase_line(p0)
        elif final == "L":
            self._insert_lines(n)
        elif final == "M":
            self._delete_lines(n)
        elif final == "P":
            n = min(n, self.cols - self.x)
            row = self.lines[self.y]
            del row[self.x:self.x + n]
            row.extend([self._blank()] * n)
            self.dirty.add(self.y)
        elif final == "@":
            n = min(n, self.cols - self.x)
            row = self.lines[self.y]
            row[self.x:self.x] = [self._blank()] * n
            del row[self.cols:]
            self.dirty.add(self.y)
        elif final == "X":
            self._erase(self.y, self.x, self.x + n)
        elif final == "S":
            self._scroll_up(n)
        elif final == "T":
            self._scroll_down(n)
        elif final == "b":
            self._print(self._last * min(n, 4096))
        elif final == "r":
            top = (ps[0] if ps and ps[0] else 1) - 1
            bottom = (ps[1] if len(ps) > 1 and ps[1] else self.rows) - 1
            if 0 <= top < bottom < self.rows:
                self.top, self.bottom = top, bottom
            self.x = self.y = 0
        elif final == "s":
            self._save_cursor()
        elif final == "u":
            self._restore_cursor()
        elif final == "h" or final == "l":
            for p in ps:
                if p == 4:
                    self.insert_mode = final == "h"
        elif final == "n":
            if p0 == 5:
                self._say("\x1b[0n")
            elif p0 == 6:
                self._say("\x1b[%d;%dR" % (self.y + 1, self.x + 1))
        elif final == "c":
            self._say("\x1b[?1;2c")
        elif final == "t" and p0 == 18:
            self._say("\x1b[8;%d;%dt" % (self.rows, self.cols))
        elif final == "t" and p0 == 14:            # text area in pixels
            cw, ch = self.cell_px
            self._say("\x1b[4;%d;%dt" % (self.rows * ch, self.cols * cw))
        elif final == "t" and p0 == 16:            # a cell in pixels
            self._say("\x1b[6;%d;%dt" % (self.cell_px[1], self.cell_px[0]))

    def _set_private(self, mode, on):
        if mode == 1:
            self.app_cursor = on
        elif mode == 7:
            self.autowrap = on
        elif mode == 25:
            self.cursor_visible = on
        elif mode == 2004:
            self.bracketed_paste = on
        elif mode in (9, 1000, 1002, 1003):
            if on:
                self.mouse_mode = mode
            elif self.mouse_mode == mode:
                self.mouse_mode = 0
        elif mode in (1006, 1015):
            name = "sgr" if mode == 1006 else "urxvt"
            if on:
                self.mouse_encoding = name
            elif self.mouse_encoding == name:
                self.mouse_encoding = "x10"
        elif mode in (47, 1047, 1049):
            if on:
                if mode == 1049:
                    self._save_cursor()
                self._enter_alt()
            else:
                self._leave_alt()
                if mode == 1049:
                    self._restore_cursor()
        elif mode == 1048:
            self._save_cursor() if on else self._restore_cursor()

    def _enter_alt(self):
        if self.alt:
            return
        self.main_lines, self.alt = self.lines, True
        self.main_placements, self.placements = self.placements, []
        self.graphics += 1
        self.lines = [self._blank_line() for _ in range(self.rows)]
        self.top, self.bottom = 0, self.rows - 1
        self.dirty = set(range(self.rows))

    def _leave_alt(self):
        if not self.alt:
            return
        self.lines, self.main_lines, self.alt = self.main_lines, None, False
        self.placements, self.main_placements = self.main_placements or [], None
        self.graphics += 1
        self.top, self.bottom = 0, self.rows - 1
        self.dirty = set(range(self.rows))

    # ---- colours and styles -----------------------------------------------
    @staticmethod
    def _extended_color(kind, vals):
        """38/48 arguments -> palette index, "#rrggbb" or None."""
        if kind == 5 and vals:
            return max(0, min(255, vals[0]))
        if kind == 2 and len(vals) >= 3:
            r, g, b = (max(0, min(255, v)) for v in vals[-3:])
            return "#%02x%02x%02x" % (r, g, b)
        return None

    def _sgr(self, body):
        fg, bg, fl = self.attr
        items = body.split(";") if body else ["0"]
        i = 0
        while i < len(items):
            it = items[i]
            i += 1
            if ":" in it:                         # 38:2::r:g:b, 38:5:n, 4:3
                sub = [_int(s) for s in it.split(":")]
                if sub[0] in (38, 48) and len(sub) > 1:
                    col = self._extended_color(sub[1], sub[2:])
                    if col is not None:
                        if sub[0] == 38:
                            fg = col
                        else:
                            bg = col
                elif sub[0] == 4:
                    fl = fl & ~UNDERLINE if sub[1:2] == [0] else fl | UNDERLINE
                continue
            c = _int(it)
            if c == 0:
                fg, bg, fl = None, None, 0
            elif c == 1:
                fl |= BOLD
            elif c == 2:
                fl |= DIM
            elif c == 3:
                fl |= ITALIC
            elif c == 4:
                fl |= UNDERLINE
            elif c == 7:
                fl |= REVERSE
            elif c == 22:
                fl &= ~(BOLD | DIM)
            elif c == 23:
                fl &= ~ITALIC
            elif c == 24:
                fl &= ~UNDERLINE
            elif c == 27:
                fl &= ~REVERSE
            elif 30 <= c <= 37:
                fg = c - 30
            elif c == 39:
                fg = None
            elif 40 <= c <= 47:
                bg = c - 40
            elif c == 49:
                bg = None
            elif 90 <= c <= 97:
                fg = c - 90 + 8
            elif 100 <= c <= 107:
                bg = c - 100 + 8
            elif c in (38, 48) and i < len(items):
                kind = _int(items[i])
                need = 1 if kind == 5 else 3 if kind == 2 else 0
                col = self._extended_color(kind, [_int(v) for v in items[i + 1:i + 1 + need]])
                i += 1 + need
                if col is not None:
                    if c == 38:
                        fg = col
                    else:
                        bg = col
        self.attr = (fg, bg, fl)


# ==========================================================================
# Keyboard: Tk key events -> the bytes a terminal sends
# ==========================================================================
_MODIFIER_KEYS = {
    "Shift_L", "Shift_R", "Control_L", "Control_R", "Alt_L", "Alt_R", "Meta_L", "Meta_R",
    "Super_L", "Super_R", "Hyper_L", "Hyper_R", "Caps_Lock", "Num_Lock", "Scroll_Lock",
    "Mode_switch", "ISO_Level3_Shift", "ISO_Level5_Shift", "Multi_key", "Command", "Option",
}
_ARROWS = {"Up": "A", "Down": "B", "Right": "C", "Left": "D", "Home": "H", "End": "F"}
_TILDE = {"Insert": 2, "Delete": 3, "Prior": 5, "Next": 6,
          "F5": 15, "F6": 17, "F7": 18, "F8": 19, "F9": 20, "F10": 21, "F11": 23, "F12": 24}
_SS3 = {"F1": "P", "F2": "Q", "F3": "R", "F4": "S"}
_SIMPLE = {"Return": "\r", "KP_Enter": "\r", "Tab": "\t", "ISO_Left_Tab": "\x1b[Z",
           "BackSpace": "\x7f", "Escape": "\x1b"}
_SHIFT, _CONTROL = 0x1, 0x4
_ALT_MASK = 0x20000 if sys.platform == "win32" else 0x8


# keysyms Tk gives punctuation, as the character a Ctrl combination is based on
_KEYSYM_CHARS = {"space": " ", "at": "@", "bracketleft": "[", "backslash": "\\",
                 "bracketright": "]", "asciicircum": "^", "underscore": "_", "slash": "/",
                 "question": "?", "minus": "-", "grave": "`", "quoteleft": "`"}
# Ctrl + digit / punctuation, as xterm sends them
_CTRL_OTHER = {"@": 0x00, "2": 0x00, "3": 0x1b, "4": 0x1c, "5": 0x1d, "6": 0x1e, "7": 0x1f,
               "8": 0x7f, "?": 0x7f, "/": 0x1f, "-": 0x1f, " ": 0x00, "`": 0x00}
# macOS virtual key codes of the US layout: what Option+key would have typed unmodified
_MAC_KEYS = dict(zip(
    (0, 11, 8, 2, 14, 3, 5, 4, 34, 38, 40, 37, 46, 45, 31, 35, 12, 15, 1, 17, 32, 9, 13, 7,
     16, 6),
    "abcdefghijklmnopqrstuvwxyz"))
_MAC_KEYS.update({18: "1", 19: "2", 20: "3", 21: "4", 23: "5", 22: "6", 26: "7", 28: "8",
                  25: "9", 29: "0", 27: "-", 24: "=", 33: "[", 30: "]", 42: "\\", 41: ";",
                  39: "'", 43: ",", 47: ".", 44: "/"})
_SHIFTED = dict(zip("1234567890-=[]\\;',./", '!@#$%^&*()_+{}|:"<>?'))


def _ctrl_byte(base):
    """The control code for Ctrl + ``base`` (a one-character string), or None."""
    up = base.upper()
    if "A" <= up <= "Z" or up in "[\\]^_":
        return bytes([ord(up) & 0x1f])
    if base in _CTRL_OTHER:
        return bytes([_CTRL_OTHER[base]])
    return None


def key_bytes(keysym, char, state, app_cursor=False, mac=MAC, keycode=0, option_meta=False):
    """Bytes to send for a key press, or None when the key isn't ours (the
    Command key on the Mac belongs to the menus).  ``b""`` means swallow it.

    Ctrl combinations are worked out from the key's name as well as from
    ``char``, because Tk doesn't always fill ``char`` in for them.  On the Mac
    ``option_meta`` makes Option act as Meta (sends Escape first) instead of
    typing symbols; the unmodified key is found from ``keycode``."""
    if keysym in _MODIFIER_KEYS:
        return b""
    if mac and state & 0x8:                    # Command: the menus' business
        return None
    shift, ctrl = bool(state & _SHIFT), bool(state & _CONTROL)
    opt = mac and option_meta and bool(state & 0x10)
    alt = (bool(state & _ALT_MASK) and not mac) or opt
    mod = 1 + shift + 2 * alt + 4 * ctrl
    if keysym.startswith("KP_") and (keysym[3:] in _ARROWS or keysym[3:] in _TILDE):
        keysym = keysym[3:]                    # the keypad's arrows and friends
    if keysym in _ARROWS:
        letter = _ARROWS[keysym]
        if mod > 1:
            return ("\x1b[1;%d%s" % (mod, letter)).encode()
        return (("\x1bO" if app_cursor else "\x1b[") + letter).encode()
    if keysym in _TILDE:
        return ("\x1b[%d%s~" % (_TILDE[keysym], ";%d" % mod if mod > 1 else "")).encode()
    if keysym in _SS3:
        if mod > 1:
            return ("\x1b[1;%d%s" % (mod, _SS3[keysym])).encode()
        return ("\x1bO" + _SS3[keysym]).encode()
    if keysym in _SIMPLE:
        s = _SIMPLE[keysym]
        if alt and keysym != "ISO_Left_Tab":
            s = "\x1b" + s
        return s.encode()

    # the unmodified character this key stands for
    base = None
    if opt:                                    # Option composed something else: undo that
        base = _MAC_KEYS.get(keycode & 0xFF)
        if base and shift:
            base = _SHIFTED.get(base, base.upper())
    if base is None and len(char) == 1 and ord(char) >= 0x20 and ord(char) != 0x7f:
        base = char
    if base is None and len(keysym) == 1 and ord(keysym) < 0x80:
        base = keysym
    if base is None:
        base = _KEYSYM_CHARS.get(keysym)
    if ctrl:
        if len(char) == 1 and ord(char) < 0x20:
            code = char.encode()               # Tk already made it a control character
        else:
            code = _ctrl_byte(base) if base else None
        if code is not None:
            return b"\x1b" + code if alt else code
        if len(char) == 1 and ord(char) == 0x7f:
            return b"\x7f"
    if base is None:
        base = char if char and ord(char[0]) >= 0x20 else None
    if base is None:
        return b""
    data = base.encode("utf-8", "replace")
    return b"\x1b" + data if alt else data


WHEEL_UP, WHEEL_DOWN = 64, 65


def mouse_report(button, col, row, mods=0, motion=False, release=False, encoding="x10"):
    """The escape sequence (bytes) for a mouse event, or None if it can't be
    expressed.  ``button`` is 0 left, 1 middle, 2 right, 64/65 wheel up/down
    (or 3 for motion with no button down); ``col`` and ``row`` start at 1;
    ``mods`` is 4 (shift), 8 (meta) and 16 (ctrl) added together."""
    cb = button
    if release and encoding != "sgr":
        cb = 3                                  # the old encodings don't say which button
    cb += mods + (32 if motion else 0)
    if encoding == "sgr":
        return ("\x1b[<%d;%d;%d%s" % (cb, col, row, "m" if release else "M")).encode()
    if encoding == "urxvt":
        return ("\x1b[%d;%d;%dM" % (cb + 32, col, row)).encode()
    if col > 223 or row > 223 or cb > 223:
        return None
    return b"\x1b[M" + bytes([32 + cb, 32 + col, 32 + row])


# ==========================================================================
# The shell on a pseudo-terminal
# ==========================================================================
def default_shell():
    """The user's shell: $SHELL, else the login shell in the password file."""
    cands = [os.environ.get("SHELL")]
    try:
        import pwd
        cands.append(pwd.getpwuid(os.getuid()).pw_shell)
    except (ImportError, KeyError):
        pass
    cands += ["/bin/zsh", "/bin/bash", "/bin/sh"]
    for c in cands:
        if c and os.path.isfile(c) and os.access(c, os.X_OK):
            return c
    return "/bin/sh"


def _become_controlling_tty():
    fcntl.ioctl(0, termios.TIOCSCTTY, 0)


class PtySession:
    """A program (by default a login shell) running on a pty.

    Output arrives on ``output`` (a queue of ``bytes``; finally an ``int``
    exit status).  ``write(bytes)`` sends keystrokes; ``resize(cols, rows)``
    tells the program the new window size; ``close()`` hangs it up.
    """

    def __init__(self, shell=None, args=(), cwd=None, cols=COLS, rows=ROWS, login=True,
                 env=None, xpixels=0, ypixels=0):
        if not HAVE_PTY:
            raise OSError("terminal windows need a Unix-like system")
        self.shell = shell or default_shell()
        master, slave = pty.openpty()
        try:
            fcntl.ioctl(slave, termios.TIOCSWINSZ,
                        struct.pack("HHHH", rows, cols, xpixels, ypixels))
            argv0 = ("-" if login else "") + os.path.basename(self.shell)
            e = dict(os.environ if env is None else env)
            e.update(TERM="xterm-256color", COLORTERM="truecolor", TERM_PROGRAM="RetroUI")
            for k in ("COLUMNS", "LINES", "__PYVENV_LAUNCHER__", "TERMCAP"):
                e.pop(k, None)
            self.proc = subprocess.Popen(
                [argv0, *args], executable=self.shell, stdin=slave, stdout=slave,
                stderr=slave, cwd=cwd or os.path.expanduser("~"), env=e,
                start_new_session=True, preexec_fn=_become_controlling_tty)
        except BaseException:
            os.close(master)
            raise
        finally:
            os.close(slave)
        self.fd = master
        self.output = queue.SimpleQueue()
        self.returncode = None
        self._input = queue.SimpleQueue()
        self._closing = False
        threading.Thread(target=self._reader, daemon=True).start()
        threading.Thread(target=self._writer, daemon=True).start()

    def _reader(self):
        try:
            while True:
                try:
                    data = os.read(self.fd, 65536)
                except OSError:
                    break
                if not data:
                    break
                self.output.put(data)
        finally:
            self._input.put(None)
            try:
                os.close(self.fd)
            except OSError:
                pass
        self.output.put(self.proc.wait())

    def _writer(self):
        while True:
            data = self._input.get()
            if data is None:
                return
            try:
                while data:
                    data = data[os.write(self.fd, data):]
            except OSError:
                return

    def write(self, data):
        if not self._closing:
            self._input.put(bytes(data))

    def resize(self, cols, rows, xpixels=0, ypixels=0):
        """New size in cells, and in pixels (which picture-showing programs use)."""
        try:
            fcntl.ioctl(self.fd, termios.TIOCSWINSZ,
                        struct.pack("HHHH", rows, cols, min(xpixels, 65535), min(ypixels, 65535)))
        except OSError:
            pass

    @property
    def alive(self):
        return self.proc.poll() is None

    def busy(self):
        """True while something other than the shell itself is running in the
        foreground (so closing the window would kill it)."""
        try:
            return self.alive and os.tcgetpgrp(self.fd) != self.proc.pid
        except OSError:
            return False

    def close(self):
        """Hang up on the program, killing it if it will not go."""
        if self._closing:
            return
        self._closing = True
        self._input.put(None)
        if self.proc.poll() is None:
            self._signal(signal.SIGHUP)
            threading.Thread(target=self._reap, daemon=True).start()

    def _signal(self, sig):
        try:
            os.killpg(self.proc.pid, sig)
        except OSError:
            try:
                self.proc.send_signal(sig)
            except OSError:
                pass

    def _reap(self):
        try:
            self.proc.wait(2)
        except subprocess.TimeoutExpired:
            self._signal(signal.SIGKILL)
            self.proc.wait()


# ==========================================================================
# A terminal window
# ==========================================================================
def _mix(a, b, t):
    """Colour ``t`` of the way from a to b, both "#rrggbb"."""
    try:
        ca = [int(a[i:i + 2], 16) for i in (1, 3, 5)]
        cb = [int(b[i:i + 2], 16) for i in (1, 3, 5)]
    except (ValueError, TypeError):
        return a
    return "#%02x%02x%02x" % tuple(round(x + (y - x) * t) for x, y in zip(ca, cb))


PALETTE_ON_DARK = ("#000000 #cd3131 #0dbc79 #e5e510 #2472c8 #bc3fbc #11a8cd #e5e5e5 "
                   "#666666 #f14c4c #23d18b #f5f543 #3b8eea #d670d6 #29b8db #ffffff").split()
PALETTE_ON_LIGHT = ("#000000 #cd3131 #00a000 #949800 #0451a5 #bc05bc #0598bc #555555 "
                    "#666666 #cd3131 #14ce14 #b5ba00 #0451a5 #bc05bc #0598bc #a5a5a5").split()


def xterm_color(index, palette):
    """Palette index 0-255 -> "#rrggbb"."""
    if index < 16:
        return palette[index]
    if index < 232:
        i = index - 16
        steps = (0, 95, 135, 175, 215, 255)
        return "#%02x%02x%02x" % (steps[i // 36], steps[i // 6 % 6], steps[i % 6])
    g = 8 + 10 * (index - 232)
    return "#%02x%02x%02x" % (g, g, g)


def make_photo(master, image, src, width, height):
    """A Tk PhotoImage of part ``src`` (x, y, w, h) of a KittyImage, scaled to
    about width x height (Tk scales by whole-number ratios only)."""
    photo = tk.PhotoImage(master=master, format="png",
                          data=base64.standard_b64encode(image.png).decode("ascii"))
    x0, y0, sw, sh = src
    if (x0, y0, sw, sh) != (0, 0, image.width, image.height):
        part = tk.PhotoImage(master=master, width=sw, height=sh)
        part.tk.call(part.name, "copy", photo.name, "-from", x0, y0, x0 + sw, y0 + sh)
        photo = part
    if (width, height) == (sw, sh):
        return photo
    fx = Fraction(width, sw).limit_denominator(12)
    fy = Fraction(height, sh).limit_denominator(12)
    if sw * sh * fx.numerator * fy.numerator > 40_000_000:      # too big to zoom first
        fx = Fraction(1, max(1, round(sw / width))) if width < sw else Fraction(round(width / sw))
        fy = Fraction(1, max(1, round(sh / height))) if height < sh else Fraction(round(height / sh))
    if fx.numerator > 1 or fy.numerator > 1:
        photo = photo.zoom(fx.numerator, fy.numerator)
    if fx.denominator > 1 or fy.denominator > 1:
        photo = photo.subsample(fx.denominator, fy.denominator)
    return photo


class Terminal:
    """One terminal window and the shell running in it."""

    terms = []
    shell = None                  # command-line overrides
    scheme = "theme"
    option_meta = True
    mouse_enabled = True          # pass the mouse to programs that ask for it
    mouse_held = None             # {Tk button: terminal button} while pressed and reported
    mouse_last = None
    _cursor_name = None
    cwd = None

    def __init__(self, app, cwd=None):
        self.app = app
        Terminal.terms.append(self)
        n = len(Terminal.terms) - 1
        cfg = ru.load_config()
        self.size_px = cfg.get("terminal_font_px")
        self.scheme = cfg.get("terminal_scheme", "theme")
        if self.scheme not in SCHEMES:
            self.scheme = "theme"
        self.option_meta = bool(cfg.get("terminal_option_meta", True))
        self.mouse_enabled = bool(cfg.get("terminal_mouse", True))
        self.mouse_held = {}
        self._make_fonts()
        cw, lh = self.metrics()
        cfg_cols, cfg_rows = COLS, ROWS
        self.win = win = ru.RWindow(
            app, "Terminal", size=(cfg_cols * cw + 28, cfg_rows * lh + 40), menubar=True,
            pos=(60 + 26 * (n % 8), 50 + 26 * (n % 8)), on_close=self.close)
        self.build_menus()

        self.view = ru.ScrolledText(win.body, wrap="none", font=self.fonts[""],
                                    padx=4, pady=2, insertwidth=0, undo=False,
                                    state="disabled")
        self.view.pack(fill="both", expand=True)
        self.text = t = self.view.text
        self.menubar.bind_accelerators(t)
        t.bind("<Key>", self.on_key)
        for n in (1, 2, 3):
            t.bind("<Button-%d>" % n, lambda e, n=n: self.mouse_press(e, n))
            t.bind("<ButtonRelease-%d>" % n, lambda e, n=n: self.mouse_release(e, n))
            t.bind("<B%d-Motion>" % n, self.mouse_motion)
        if MAC:
            t.bind("<Control-Button-1>", lambda e: self.mouse_press(e, 1))
        t.bind("<Motion>", self.mouse_motion)
        t.bind("<MouseWheel>", self.on_wheel)
        if sys.platform not in ("darwin", "win32"):          # X11 wheels are buttons 4 and 5
            t.bind("<Button-4>", lambda e: self.on_wheel(e, 1))
            t.bind("<Button-5>", lambda e: self.on_wheel(e, -1))
        t.bind("<FocusIn>", lambda e: self.focus_changed(True))
        t.bind("<FocusOut>", lambda e: self.focus_changed(False))
        t.bind("<Configure>", self.on_configure)
        t.bind("<<Paste>>", lambda e: "break")
        t.configure(yscrollcommand=self.on_yscroll)

        self.screen = Screen(cfg_cols, cfg_rows)
        self.screen.on_title = self.set_title
        self.screen.cell_px = (cw, lh)
        self.overlays = {}                    # kitty picture placement -> Label over the text
        self.photos = {}                      # (picture, crop, size) -> PhotoImage
        self.drawn_graphics = None
        self.decoder = codecs.getincrementaldecoder("utf-8")("replace")
        self.session = None
        self.exited = False
        self.focused = True
        self.tag_cache = {}
        self.sb_first = self.sb_seen = 0      # scrollback lines held in the widget
        self.drawn_epoch = None
        self.drawn_rows = None
        self.cursor_at = None
        self.full_redraw = True
        self._resize_job = self._pump_job = None
        self.follow = True
        self.apply_colors()
        self.setup_tags()
        ru.attach(self)

        try:
            self.session = PtySession(shell=Terminal.shell, cwd=cwd or Terminal.cwd,
                                      cols=cfg_cols, rows=cfg_rows,
                                      xpixels=cfg_cols * cw, ypixels=cfg_rows * lh)
        except OSError as e:
            ru.alert("Can't start a shell:\n%s" % e, title="Terminal", parent=win)
            self.exited = True
        else:
            self.screen.reply = self.session.write
            self.set_title(os.path.basename(self.session.shell))
        win.activate()
        t.focus_set()
        self.pump()

    # ---- fonts, colours, tags --------------------------------------------------
    def _make_fonts(self):
        base = ru.get_theme().font("text")
        try:
            theme_px = abs(int(base.actual("size")))
        except (TypeError, ValueError):
            theme_px = 12
        self.px = max(6, min(48, self.size_px or theme_px))
        fam = base.actual("family")
        self.fonts = {}
        for key, w, s in (("", "normal", "roman"), ("b", "bold", "roman"),
                          ("i", "normal", "italic"), ("bi", "bold", "italic")):
            self.fonts[key] = tkfont.Font(family=fam, size=-self.px, weight=w, slant=s)

    def metrics(self):
        f = self.fonts[""]
        return max(1, f.measure("0")), max(1, f.metrics("linespace"))

    def colours(self):
        """(background, foreground) of the text: the scheme's, else the theme's."""
        _, bg, fg, _, _ = SCHEMES[self.scheme]
        if bg:
            return bg, fg
        c = ru.get_theme().colors
        return c["field"], c["field_fg"]

    _SCHEME_OPTIONS = ("bg", "fg", "insertbackground", "selectbackground", "selectforeground")

    def apply_colors(self):
        """Give the text widget the scheme's colours (or hand it back to the theme)."""
        t = self.text
        _, bg, fg, sel, selfg = SCHEMES[self.scheme]
        if bg:
            t._explicit.update(self._SCHEME_OPTIONS)      # keep the theme's hands off
            t.configure(bg=bg, fg=fg, insertbackground=fg,
                        selectbackground=sel, selectforeground=selfg)
        else:
            t._explicit.difference_update(self._SCHEME_OPTIONS)
            t.apply_theme(ru.get_theme())

    def _hex(self, color):
        try:
            r, g, b = self.win.winfo_rgb(color)
            return "#%02x%02x%02x" % (r >> 8, g >> 8, b >> 8)
        except (TypeError, ValueError, tk.TclError):
            return color

    def palette(self):
        bg, _ = self.colours()
        bgc = self._hex(bg)
        try:
            lum = sum(int(bgc[i:i + 2], 16) for i in (1, 3, 5)) / 3
        except (ValueError, TypeError):
            lum = 255
        return PALETTE_ON_LIGHT if lum > 128 else PALETTE_ON_DARK

    def setup_tags(self):
        t = self.text
        for name in list(self.tag_cache.values()):
            t.tag_delete(name)
        self.tag_cache = {}
        self.cursor_tag()
        self._palette = self.palette()
        bg, fg = self.colours()
        self._bg, self._fg = self._hex(bg), self._hex(fg)
        for lab in getattr(self, "overlays", {}).values():
            lab.configure(bg=self._bg)

    def cursor_tag(self):
        """A solid block while the window has the keyboard, an outline otherwise."""
        t = self.text
        bg, fg = self.colours()
        if self.focused:
            t.tag_configure("cursor", background=fg, foreground=bg, relief="flat",
                            borderwidth=0)
        else:
            t.tag_configure("cursor", background=bg, foreground=fg, relief="solid",
                            borderwidth=1)
        t.tag_raise("cursor")

    def _colour(self, value, default):
        if value is None:
            return default
        if isinstance(value, int):
            return xterm_color(value, self._palette)
        return value

    def tag_for(self, attr):
        """Tag name for a cell attribute (None for the plain default)."""
        if attr == DEFAULT:
            return None
        name = self.tag_cache.get(attr)
        if name:
            return name
        fg, bg, fl = attr
        fgc, bgc = self._colour(fg, self._fg), self._colour(bg, self._bg)
        if fl & REVERSE:
            fgc, bgc = bgc, fgc
        opts = {}
        if fg is not None or fl & (REVERSE | DIM):
            opts["foreground"] = _mix(fgc, bgc, 0.5) if fl & DIM else fgc
        if bg is not None or fl & REVERSE:
            opts["background"] = bgc
        if fl & UNDERLINE:
            opts["underline"] = True
        key = ("b" if fl & BOLD else "") + ("i" if fl & ITALIC else "")
        if key:
            opts["font"] = self.fonts[key]
        name = "a%d" % len(self.tag_cache)
        self.text.tag_configure(name, **opts)
        self.text.tag_lower(name, "cursor")
        self.tag_cache[attr] = name
        return name

    def apply_theme(self, theme):
        """Called by RetroUI after a theme change."""
        self._make_fonts()
        self.text.configure(font=self.fonts[""])
        self.apply_colors()
        self.setup_tags()
        self.full_redraw = True
        self.win.after_idle(self.after_font_change)

    def after_font_change(self):
        try:
            self.apply_colors()               # the text widget restyles after us
            self.setup_tags()
            self.full_redraw = True
            self.fit_grid()
            self.render()
        except tk.TclError:
            pass

    # ---- menus ---------------------------------------------------------------
    def build_menus(self):
        self.menubar = bar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Terminal…", command=lambda: ru.about(
            "Terminal", version=ru.__version__,
            text="A RetroUI demo.\n\nA terminal emulator: it opens your shell "
                 "on this computer, with colour and the cursor keys, and runs "
                 "full-screen programs such as vim, less and top.", parent=self.win))
        f = bar.add_menu("Shell")
        f.add_command("New Window", accelerator="%s+N" % ACC, command=self.new_window)
        f.add_command("Close", accelerator="%s+W" % ACC, command=self.close)
        f.add_separator()
        f.add_command("Send Interrupt (^C)", command=lambda: self.send(b"\x03"))
        f.add_command("Send End of File (^D)", command=lambda: self.send(b"\x04"))
        f.add_command("Hang Up Shell", command=self.hangup)
        f.add_separator()
        if MAC:
            self.meta_var = tk.IntVar(value=int(self.option_meta))
            f.add_checkbutton("Option Key as Meta", self.meta_var, command=self.toggle_meta)
            f.add_separator()
        f.add_command("Quit", accelerator="%s+Q" % ACC, command=quit_all)

        e = bar.add_menu("Edit")
        e.add_command("Copy", accelerator="%s+C" % ACC, command=self.copy)
        e.add_command("Paste", accelerator="%s+V" % ACC, command=self.paste)
        e.add_command("Select All", accelerator="%s+A" % ACC, command=self.select_all)
        e.add_separator()
        e.add_command("Clear Scrollback", accelerator="%s+K" % ACC, command=self.clear)
        e.add_command("Reset Terminal", command=self.reset_terminal)

        fm = bar.add_menu("View")
        self.scheme_var = tk.StringVar(value=self.scheme)
        for key, (title, *_) in SCHEMES.items():
            fm.add_radiobutton(title if key != "theme" else "Colors: " + title,
                               self.scheme_var, key,
                               command=lambda k=key: Terminal.set_scheme_everywhere(k))
        fm.add_separator()
        fm.add_command("Bigger Text", command=lambda: self.step_font(1))
        fm.add_command("Smaller Text", command=lambda: self.step_font(-1))
        fm.add_command("Default Text Size", command=lambda: self.set_font_px(None))
        fm.add_separator()
        self.mouse_var = tk.IntVar(value=int(self.mouse_enabled))
        fm.add_checkbutton("Mouse Reporting", self.mouse_var, command=self.toggle_mouse)

        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))
        bar.bind_accelerators(self.win)
        self.ctx = ru.RMenu("")
        self.ctx.add_command("Copy", command=self.copy)
        self.ctx.add_command("Paste", command=self.paste)
        self.ctx.add_command("Select All", command=self.select_all)
        self.ctx.add_separator()
        self.ctx.add_command("Clear Scrollback", command=self.clear)

    def context_menu(self, event):
        self.text.focus_set()
        self.ctx.popup(self.text, event)
        return "break"

    # ---- keyboard ------------------------------------------------------------
    def send(self, data):
        if self.session and not self.exited:
            self.session.write(data)
            self.follow = True
            self.text.yview_moveto(1.0)

    # ---- mouse ---------------------------------------------------------------
    # Tk numbers the buttons left, middle, right everywhere except on the Mac
    # (left, right, middle).  Terminal buttons are 0 left, 1 middle, 2 right.
    TK_BUTTONS = {1: 0, 2: 2, 3: 1} if MAC else {1: 0, 2: 1, 3: 2}
    RIGHT = 2 if MAC else 3

    def reporting(self, event=None):
        """Is the program taking the mouse?  Shift always means "select text"."""
        if not (self.mouse_enabled and self.screen.mouse_mode) or self.exited:
            return False
        return not (event is not None and event.state & _SHIFT)

    def cell_at(self, event):
        """(column, row) of the screen cell under the pointer, 0-based, or None
        when it's over the scrollback."""
        t = self.text
        try:
            line = int(t.index("@%d,%d" % (event.x, event.y)).split(".")[0])
            ix = int(t.cget("bd")) + int(t.cget("highlightthickness")) + int(t.cget("padx"))
        except (tk.TclError, ValueError):
            return None
        row = line - 1 - (self.sb_seen - self.sb_first)
        if not 0 <= row < self.screen.rows:
            return None
        col = (event.x - ix) // self.metrics()[0]
        return max(0, min(self.screen.cols - 1, col)), row

    def send_mouse(self, button, cell, event, motion=False, release=False):
        s = self.screen
        mods = 0
        if s.mouse_mode != 9:                       # the oldest mode sends no modifiers
            if event.state & _CONTROL:
                mods += 16
            if event.state & (0x10 if MAC else 0x8):
                mods += 8
        data = mouse_report(button, cell[0] + 1, cell[1] + 1, mods, motion, release,
                            s.mouse_encoding)
        if data and self.session:
            self.session.write(data)

    def mouse_press(self, event, n):
        self.text.focus_set()
        if self.reporting(event):
            cell = self.cell_at(event)
            if cell:
                button = self.TK_BUTTONS[n]
                self.mouse_held[n] = button
                self.mouse_last = (cell, button)
                self.send_mouse(button, cell, event)
            return "break"
        if n == self.RIGHT or (MAC and n == 1 and event.state & _CONTROL):
            return self.context_menu(event)
        return None                                 # let the text widget select

    def mouse_release(self, event, n):
        button = self.mouse_held.pop(n, None)
        if button is None:
            return None                             # the end of a text selection
        if self.screen.mouse_mode != 9:
            cell = self.cell_at(event) or (self.mouse_last or ((0, 0), 0))[0]
            self.send_mouse(button, cell, event, release=True)
        self.mouse_last = None
        return "break"

    def mouse_motion(self, event):
        mode = self.screen.mouse_mode
        if mode not in (1002, 1003) or not self.reporting(event) and not self.mouse_held:
            return None
        if self.mouse_held:
            button = next(iter(self.mouse_held.values()))
        elif mode == 1003:
            button = 3                              # moving with nothing pressed
        else:
            return None
        cell = self.cell_at(event)
        if cell is None:
            return "break" if self.mouse_held else None
        if self.mouse_last != (cell, button):       # once per cell, not per pixel
            self.mouse_last = (cell, button)
            self.send_mouse(button, cell, event, motion=True)
        return "break"

    def on_wheel(self, event, direction=None):
        if direction is None:
            if not getattr(event, "delta", 0):
                return None
            direction = 1 if event.delta > 0 else -1
        if self.reporting(event):
            cell = self.cell_at(event)
            if cell:
                self.send_mouse(WHEEL_UP if direction > 0 else WHEEL_DOWN, cell, event)
            return "break"
        s = self.screen
        if s.alt and not s.mouse_mode and not self.exited:
            # full-screen programs such as less and man: the wheel scrolls them
            arrow = ("\x1bO" if s.app_cursor else "\x1b[") + ("A" if direction > 0 else "B")
            self.session.write(arrow.encode() * (1 if MAC else 3))
            return "break"
        return None

    def update_mouse_cursor(self):
        want = "arrow" if self.reporting() else "xterm"
        if want != self._cursor_name:
            self._cursor_name = want
            try:
                self.text.configure(cursor=want)
            except tk.TclError:
                pass

    def toggle_mouse(self):
        on = bool(self.mouse_var.get())
        ru.save_config(terminal_mouse=on)
        for t in Terminal.terms:
            t.mouse_enabled = on
            t.mouse_var.set(int(on))
            t.mouse_held.clear()
            t.update_mouse_cursor()

    def on_key(self, event):
        if self.exited:                         # shell is gone: Return closes the window
            if event.keysym in ("Return", "KP_Enter", "Escape"):
                self.shutdown()
            return "break"
        data = key_bytes(event.keysym, event.char, event.state, self.screen.app_cursor,
                         keycode=event.keycode, option_meta=self.option_meta)
        if data is None:
            return None
        if data:
            self.send(data)
        return "break"

    def paste(self):
        try:
            data = self.text.clipboard_get()
        except tk.TclError:
            return
        if not data:
            return
        data = data.replace("\r\n", "\n").replace("\n", "\r")
        if self.screen.bracketed_paste:
            data = "\x1b[200~" + data.replace("\x1b", "") + "\x1b[201~"
        self.send(data.encode("utf-8", "replace"))

    def copy(self):
        try:
            sel = self.text.get("sel.first", "sel.last")
        except tk.TclError:
            return
        if sel:
            self.text.clipboard_clear()
            self.text.clipboard_append(sel)

    def select_all(self):
        self.text.tag_add("sel", "1.0", "end-1c")

    def clear(self):
        self.screen.clear_scrollback()
        self.render()

    def reset_terminal(self):
        self.screen.reset()
        self.send(b"\x0c")                      # ask the shell to repaint
        self.render()

    def hangup(self):
        if self.session:
            self.session.close()

    # ---- colours and keys ----------------------------------------------------
    @classmethod
    def set_scheme_everywhere(cls, name):
        """Switch every terminal window, and new ones, to a colour scheme."""
        ru.save_config(terminal_scheme=name)
        cls.scheme = name
        for t in cls.terms:
            t.scheme = name
            t.scheme_var.set(name)
            t.apply_theme(ru.get_theme())

    def toggle_meta(self):
        on = bool(self.meta_var.get())
        ru.save_config(terminal_option_meta=on)
        for t in Terminal.terms:
            t.option_meta = on
            if hasattr(t, "meta_var"):
                t.meta_var.set(int(on))

    # ---- fonts ---------------------------------------------------------------
    def step_font(self, d):
        sizes = list(FONT_SIZES)
        if self.px not in sizes:
            sizes = sorted(set(sizes + [self.px]))
        i = max(0, min(len(sizes) - 1, sizes.index(self.px) + d))
        self.set_font_px(sizes[i])

    def set_font_px(self, px):
        self.size_px = px
        ru.save_config(terminal_font_px=px)
        self.apply_theme(ru.get_theme())

    # ---- size ----------------------------------------------------------------
    def on_configure(self, event):
        if self._resize_job:
            try:
                self.win.after_cancel(self._resize_job)
            except tk.TclError:
                pass
        self._resize_job = self.win.after(40, self.fit_grid)

    def fit_grid(self):
        self._resize_job = None
        t = self.text
        try:
            inset = lambda k: int(t.cget(k))          # noqa: E731
            ix = inset("bd") + inset("highlightthickness") + inset("padx")
            iy = inset("bd") + inset("highlightthickness") + inset("pady")
            w, h = t.winfo_width(), t.winfo_height()
        except (tk.TclError, ValueError):
            return
        cw, lh = self.metrics()
        cols = max(MIN_COLS, (w - 2 * ix) // cw)
        rows = max(MIN_ROWS, (h - 2 * iy) // lh)
        if w < 30 or h < 30:
            return
        same = (cols, rows) == (self.screen.cols, self.screen.rows)
        if same and self.screen.cell_px == (cw, lh):
            return
        self.screen.cell_px = (cw, lh)
        self.screen.resize(cols, rows)
        if self.session and not self.exited:
            self.session.resize(cols, rows, cols * cw, rows * lh)
        self.render()

    # ---- output --------------------------------------------------------------
    def pump(self):
        """Move the shell's output into the screen and show it."""
        self._pump_job = None
        if self.session is None:
            return
        got = False
        try:
            for _ in range(8):
                item = self.session.output.get_nowait()
                if isinstance(item, int):
                    self.shell_exited(item)
                    break
                self.screen.feed(self.decoder.decode(item))
                got = True
        except queue.Empty:
            pass
        if got:
            self.update_mouse_cursor()
        if got or self.full_redraw or self.screen.dirty:
            try:
                self.render()
            except tk.TclError:
                return
        if self.session is not None and not self.exited:
            try:
                self._pump_job = self.win.after(5 if got else 25, self.pump)
            except tk.TclError:
                pass

    def shell_exited(self, status):
        self.exited = True
        if status == 0 or status == -signal.SIGHUP:
            self.win.after_idle(self.shutdown)
            return
        why = ("exited with status %d" % status if status > 0
               else "ended by signal %d" % -status)
        self.screen.x = 0
        self.screen.feed("\r\n[Process %s - press Return to close]\r\n" % why)

    def set_title(self, title):
        self.win.set_title(title or "Terminal")

    def focus_changed(self, on):
        self.focused = on
        self.cursor_tag()

    # ---- drawing -------------------------------------------------------------
    def runs(self, row, cursor_x=None):
        """A screen row as (text, tags) runs for the text widget."""
        last = len(row) - 1
        while last >= 0 and row[last] == BLANK:
            last -= 1
        if cursor_x is not None:
            last = max(last, cursor_x)
        runs, buf, cur = [], [], None
        for i in range(last + 1):
            ch, attr = row[i]
            if ch == "":
                continue
            if i == cursor_x:
                if buf:
                    runs.append(("".join(buf), (cur,) if cur else ()))
                    buf = []
                tag = self.tag_for(attr)
                runs.append((ch, (tag, "cursor") if tag else ("cursor",)))
                cur = None
                continue
            tag = self.tag_for(attr)
            if buf and tag != cur:
                runs.append(("".join(buf), (cur,) if cur else ()))
                buf = []
            cur = tag
            buf.append(ch)
        if buf:
            runs.append(("".join(buf), (cur,) if cur else ()))
        return runs

    def at_bottom(self):
        try:
            return self.text.yview()[1] >= 0.999
        except tk.TclError:
            return True

    def cursor_cell(self):
        s = self.screen
        return (s.x, s.y) if s.cursor_visible and not self.exited else None

    def put_row(self, index, row, cursor_x=None):
        t = self.text
        t.delete("%d.0" % index, "%d.end" % index)
        pos = "%d.0" % index
        for s, tags in self.runs(row, cursor_x):
            t.insert(pos, s, tags)
            pos = "%d.end" % index

    def render(self):
        t, s = self.text, self.screen
        follow = self.follow or self.at_bottom()
        cur = self.cursor_cell()
        t.configure(state="normal")
        try:
            if (self.full_redraw or s.epoch != self.drawn_epoch or s.rows != self.drawn_rows):
                self.rebuild()
            else:
                self.sync_scrollback()
                rows = set(s.take_dirty())
                if self.cursor_at and self.cursor_at != cur:
                    rows.add(self.cursor_at[1])
                if cur:
                    rows.add(cur[1])
                base = self.sb_seen - self.sb_first
                for r in sorted(rows):
                    if 0 <= r < s.rows:
                        self.put_row(base + r + 1, s.lines[r], cur[0] if cur and cur[1] == r else None)
            self.cursor_at = cur
        finally:
            t.configure(state="disabled")
        if follow:
            t.yview_moveto(1.0)
        self.follow = False
        if s.placements or self.overlays:
            self.place_images()

    def sync_scrollback(self):
        s, t = self.screen, self.text
        gone = s.first_scrollback - self.sb_first
        if gone > 0:
            gone = min(gone, self.sb_seen - self.sb_first)
            if gone > 0:
                t.delete("1.0", "%d.0" % (gone + 1))
            self.sb_first = max(self.sb_first + gone, s.first_scrollback)
            self.sb_seen = max(self.sb_seen, self.sb_first)
        if s.pushed > self.sb_seen:
            start = max(self.sb_seen, s.first_scrollback)
            lineno = self.sb_seen - self.sb_first + 1       # first line of the screen
            for serial in range(start, s.pushed):
                t.insert("%d.0" % lineno, "\n")               # a new empty line...
                for text, tags in self.runs(s.scrollback[serial - s.first_scrollback]):
                    t.insert("%d.end" % lineno, text, tags)   # ...then fill it
                lineno += 1
            self.sb_seen = s.pushed

    def rebuild(self):
        """Redraw scrollback and screen from scratch."""
        t, s = self.text, self.screen
        t.delete("1.0", "end")
        cur = self.cursor_cell()
        for line in s.scrollback:
            for text, tags in self.runs(line):
                t.insert("end", text, tags)
            t.insert("end", "\n")
        for r in range(s.rows):
            for text, tags in self.runs(s.lines[r], cur[0] if cur and cur[1] == r else None):
                t.insert("end", text, tags)
            if r < s.rows - 1:
                t.insert("end", "\n")
        s.take_dirty()
        self.sb_first, self.sb_seen = s.first_scrollback, s.pushed
        self.drawn_epoch, self.drawn_rows = s.epoch, s.rows
        self.full_redraw = False

    # ---- pictures (kitty graphics) -------------------------------------------
    def on_yscroll(self, first, last):
        self.view.vbar.set(first, last)
        if self.overlays:
            self.place_images()

    def place_images(self):
        """Put a Label over the text for each picture on the screen (or in the
        scrollback), lined up with the cells it is anchored to."""
        s, t = self.screen, self.text
        live = set(s.placements)
        for p in [p for p in self.overlays if p not in live]:
            self.overlays.pop(p).destroy()
        if not live:
            self.photos.clear()
            return
        try:
            top = t.index("@0,0")
            info = t.dlineinfo(top)
            height = t.winfo_height()
        except tk.TclError:
            return
        if not info:
            return
        top_line, lx, ly, lh = int(top.split(".")[0]), info[0], info[1], info[3]
        cw = self.metrics()[0]
        base = self.sb_seen - self.sb_first          # widget lines above the screen
        wanted, fresh = set(), False
        for p in s.placements:
            photo, key = self.photo_for(p)
            if photo is None:
                continue
            wanted.add(key)
            x = lx + p.x * cw + p.offset[0]
            y = ly + (base + p.y + 1 - top_line) * lh + p.offset[1]
            lab = self.overlays.get(p)
            if y + photo.height() <= 0 or y >= height or base + p.y + 1 < 1:
                if lab is not None and lab.winfo_ismapped():
                    lab.place_forget()
                continue
            if lab is None:
                lab = tk.Label(t, bd=0, highlightthickness=0, padx=0, pady=0,
                               bg=self._bg, cursor="arrow")
                self.forward_mouse(lab)
                self.overlays[p] = lab
                fresh = True
            if getattr(lab, "key", None) != key:
                lab.configure(image=photo)
                lab.key, lab.photo = key, photo
            if getattr(lab, "at", None) != (x, y) or not lab.winfo_ismapped():
                lab.place(x=x, y=y)
                lab.at = (x, y)
        if fresh:                                     # stack by z-index, then age
            for p in sorted(self.overlays, key=lambda p: (p.z, p.serial)):
                self.overlays[p].lift()
        for key in [k for k in self.photos if k not in wanted]:
            del self.photos[key]

    def photo_for(self, p):
        """The PhotoImage a placement shows, at the current font size."""
        image = self.screen.images.get(p.image)
        if image is None:
            return None, None
        cw, ch = self.metrics()
        dw = max(1, round(p.px[0] * cw / p.cell[0]))
        dh = max(1, round(p.px[1] * ch / p.cell[1]))
        key = (image.id, image.serial, p.src, dw, dh)
        if key not in self.photos:
            try:
                self.photos[key] = make_photo(self.text, image, p.src, dw, dh)
            except tk.TclError:
                self.photos[key] = None
        return self.photos[key], key

    def forward_mouse(self, lab):
        """Clicks and the wheel over a picture go where they would over the text."""
        def shifted(handler, *args):
            def call(e):
                e.x += lab.winfo_x()
                e.y += lab.winfo_y()
                return handler(e, *args)
            return call
        lab.bind("<MouseWheel>", shifted(self.on_wheel))
        if sys.platform not in ("darwin", "win32"):
            lab.bind("<Button-4>", shifted(self.on_wheel, 1))
            lab.bind("<Button-5>", shifted(self.on_wheel, -1))
        for n in (1, 2, 3):
            lab.bind("<Button-%d>" % n, shifted(self.mouse_press, n))
            lab.bind("<ButtonRelease-%d>" % n, shifted(self.mouse_release, n))
        lab.bind("<Motion>", shifted(self.mouse_motion))

    # ---- windows -------------------------------------------------------------
    def new_window(self):
        cwd = None
        if self.session:
            try:                                   # open where this one is, where we can tell
                cwd = os.readlink("/proc/%d/cwd" % self.session.proc.pid)
            except OSError:
                cwd = None
        Terminal(self.app, cwd=cwd)

    def close(self):
        if self.session and not self.exited and self.session.busy():
            if not ru.confirm("A program is still running in this window.\n"
                              "Closing it will end that program.",
                              title="Close Terminal", parent=self.win, yes="Close"):
                return
        self.shutdown()

    def shutdown(self):
        if self not in Terminal.terms:
            return
        Terminal.terms.remove(self)
        if self._pump_job:
            try:
                self.win.after_cancel(self._pump_job)
            except tk.TclError:
                pass
        if self.session:
            self.session.close()
            self.session = None
        ru.detach(self)
        try:
            self.win.destroy()
        except tk.TclError:
            pass


def icat(paths, out=None):
    """Show PNG pictures in the terminal this runs in, with the kitty graphics
    protocol, shrunk to the terminal's width.  Returns the number that failed."""
    out = out or sys.stdout
    cols = xpix = 0
    try:
        _, cols, xpix, _ = struct.unpack("HHHH", fcntl.ioctl(
            out.fileno(), termios.TIOCGWINSZ, b"\0" * 8))
    except (OSError, NameError, AttributeError, ValueError):
        pass
    failed = 0
    for path in paths:
        try:
            with open(path, "rb") as f:
                data = f.read()
        except OSError as e:
            print("%s: %s" % (path, e.strerror), file=sys.stderr)
            failed += 1
            continue
        size = png_size(data)
        if size is None:
            print("%s: not a PNG picture" % path, file=sys.stderr)
            failed += 1
            continue
        keys = {"a": "T", "f": 100, "q": 2}
        if cols and xpix and size[0] > xpix:
            keys["c"] = cols
        b64 = base64.standard_b64encode(data).decode("ascii")
        parts = [b64[i:i + 4096] for i in range(0, len(b64), 4096)] or [""]
        for n, part in enumerate(parts):
            more = 1 if n < len(parts) - 1 else 0
            control = (",".join("%s=%s" % kv for kv in keys.items()) + ",m=%d" % more
                       if n == 0 else "m=%d" % more)
            out.write("\x1b_G%s;%s\x1b\\" % (control, part))
        out.write("\n")
        out.flush()
    return failed


def quit_all():
    busy = [t for t in Terminal.terms if t.session and not t.exited and t.session.busy()]
    if busy and not ru.confirm("Programs are still running in %d window%s.\nQuitting will "
                               "end them." % (len(busy), "" if len(busy) == 1 else "s"),
                               title="Quit Terminal", yes="Quit"):
        return
    for t in list(Terminal.terms):
        if t.session:
            t.session.close()
    ru.get_app().quit()


def main(theme=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("system6"), icon=ICON)
    if not HAVE_PTY:
        app.quit_on_last_close = False
        ru.alert("Terminal needs a Unix-like system (macOS or Linux) to run a shell.",
                 title="Terminal")
        return
    Terminal(app)
    try:
        app.mainloop()
    finally:
        for t in list(Terminal.terms):
            if t.session:
                t.session.close()


if __name__ == "__main__":
    args = sys.argv[1:]
    if args[:1] == ["--icat"]:
        sys.exit(1 if icat(args[1:]) else 0)
    if ru.handle_app_args(args, __file__, **APP_OPTIONS):
        sys.exit()
    themes = {n for n, _ in ru.available_themes()}
    th = None
    while args:
        a = args.pop(0)
        if a in themes:
            th = a
        elif a == "--shell" and args:
            Terminal.shell = args.pop(0)
        elif a == "--cwd" and args:
            Terminal.cwd = os.path.abspath(os.path.expanduser(args.pop(0)))
        else:
            sys.exit("usage: demo_terminal.py [theme] [--shell PATH] [--cwd DIR]")
    main(th)
