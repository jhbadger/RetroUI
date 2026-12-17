#!/usr/bin/env python3
"""RetroUI demo: Desktop Buddy, a little character that lives on your desktop.

Launch it and a small pixel-art friend appears on top of everything else.  It
wanders along the bottom of the screen, sits down, washes, yawns, naps, waves,
dances and now and then says something.  Pet it with a click, pick it up and
put it down somewhere else (it walks along whatever line you drop it on, a
window's title bar for instance), or right-click / Control-click it for the menu.

Six characters to start with: Stripes, a striped kitten; Kana, an anime girl in
a blouse, plaid skirt and Mary Janes; Toasty, a slice of toast with a face;
Germy, a friendly Gram-negative rod; Bonzo, a purple gorilla (an homage to a
certain 1999 desktop assistant, but, as he will tell you, benign); and Clippo,
a paperclip with opinions (a parody of a certain Office assistant, and not, he
insists, called Clippy).  All are drawn from code, pixel by pixel, so there are
no image files.

It can be useful too: it tells the time, sets reminders ("10 stand up",
"1h30 call mum", "15:30 stand-up meeting"), runs a Pomodoro timer, nudges you to
rest your eyes and drink water, and can announce the hour.

    python3 demo_buddy.py [stripes|kana|toast|germ|bonzo|clippo] [theme] [--solid]
    python3 demo_buddy.py --build-app [DIR]     # macOS "Desktop Buddy.app"

The window is see-through on macOS and Windows.  On other systems, or with
--solid, a plain rectangle is shown behind the character.
"""

import base64
import ctypes
import ctypes.util
import math
import random
import re
import struct
import sys
import time
import tkinter as tk
import tkinter.font as tkfont
import zlib

import retroui as ru

# app icon: a cat face
ICON = ru.Icon.pixel_art([
    "................",
    "..KK........KK..",
    "..KOK......KOK..",
    "..KOOK....KOOK..",
    "..KOPOKKKKOPOK..",
    "..KOOOOOOOOOOK..",
    ".KOOKOOOOOOKOOK.",
    ".KOOKKOOOOKKOOK.",
    ".KOOOOOOOOOOOOK.",
    ".KOOOOOPPOOOOOK.",
    ".KOOOOKOOKOOOOK.",
    "..KOOOOKKOOOOK..",
    "..KKOOOOOOOOKK..",
    "....KKKKKKKK....",
    "................",
    "................",
], {"K": (60, 34, 30), "O": (240, 168, 88), "P": (250, 160, 170)},
    plate=((255, 225, 235), (240, 170, 200)))
APP_OPTIONS = dict(name="Desktop Buddy", icon=ICON)


# ---------------------------------------------------------------------------
# Pixel drawing (no Tk): a grid of RGB tuples or None, with a few shapes
# ---------------------------------------------------------------------------
class Pixmap:
    """A small grid of pixels.  ``None`` is see-through.

    Shapes take ``onto=True`` to paint only where something is already drawn,
    which is how stripes, plaid and blush are kept inside the body they decorate.
    """

    def __init__(self, w, h):
        self.w, self.h = w, h
        self.rows = [[None] * w for _ in range(h)]

    def get(self, x, y):
        return self.rows[y][x] if 0 <= x < self.w and 0 <= y < self.h else None

    def put(self, x, y, color, onto=False):
        x, y = int(round(x)), int(round(y))
        if 0 <= x < self.w and 0 <= y < self.h:
            if onto and self.rows[y][x] is None:
                return
            self.rows[y][x] = color

    def rect(self, x0, y0, x1, y1, color, onto=False):
        """Fill x0..x1, y0..y1 inclusive."""
        for y in range(int(y0), int(y1) + 1):
            for x in range(int(x0), int(x1) + 1):
                self.put(x, y, color, onto)

    def ellipse(self, cx, cy, rx, ry, color, onto=False):
        for y in range(int(math.floor(cy - ry)), int(math.ceil(cy + ry)) + 1):
            for x in range(int(math.floor(cx - rx)), int(math.ceil(cx + rx)) + 1):
                if ((x - cx) / (rx + .35)) ** 2 + ((y - cy) / (ry + .35)) ** 2 <= 1:
                    self.put(x, y, color, onto)

    def line(self, x0, y0, x1, y1, color, th=1, onto=False):
        x0, y0, x1, y1 = (int(round(v)) for v in (x0, y0, x1, y1))
        dx, dy = abs(x1 - x0), -abs(y1 - y0)
        sx, sy = (1 if x0 < x1 else -1), (1 if y0 < y1 else -1)
        err = dx + dy
        lo, hi = -(th // 2), th - th // 2
        while True:
            for j in range(lo, hi):
                for i in range(lo, hi):
                    self.put(x0 + i, y0 + j, color, onto)
            if (x0, y0) == (x1, y1):
                break
            e2 = 2 * err
            if e2 >= dy:
                err += dy
                x0 += sx
            if e2 <= dx:
                err += dx
                y0 += sy

    def polyline(self, points, color, th=1, onto=False):
        for a, b in zip(points, points[1:]):
            self.line(a[0], a[1], b[0], b[1], color, th, onto)

    def polygon(self, points, color, onto=False):
        ys = [p[1] for p in points]
        for y in range(int(math.floor(min(ys))), int(math.ceil(max(ys))) + 1):
            xs = []
            for (ax, ay), (bx, by) in zip(points, points[1:] + points[:1]):
                if ay == by or not (min(ay, by) <= y < max(ay, by)):
                    continue
                xs.append(ax + (y - ay) * (bx - ax) / (by - ay))
            xs.sort()
            for i in range(0, len(xs) - 1, 2):
                for x in range(int(math.ceil(xs[i] - .01)), int(math.floor(xs[i + 1] + .01)) + 1):
                    self.put(x, y, color, onto)

    def paint(self, fn, onto=True):
        """Colour every pixel with ``fn(x, y, old)``; None leaves it alone."""
        for y in range(self.h):
            for x in range(self.w):
                if onto and self.rows[y][x] is None:
                    continue
                c = fn(x, y, self.rows[y][x])
                if c is not None:
                    self.rows[y][x] = c

    def erase_where(self, fn):
        for y in range(self.h):
            for x in range(self.w):
                if self.rows[y][x] is not None and fn(x, y):
                    self.rows[y][x] = None

    def outlined(self, color):
        """A copy with a one-pixel outline round everything drawn."""
        out = Pixmap(self.w, self.h)
        out.rows = [r[:] for r in self.rows]
        for y in range(self.h):
            for x in range(self.w):
                if self.rows[y][x] is None and any(
                        self.get(x + i, y + j) is not None
                        for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                    out.rows[y][x] = color
        return out

    def paste(self, other, dx=0, dy=0):
        for y in range(other.h):
            for x in range(other.w):
                c = other.rows[y][x]
                if c is not None:
                    self.put(x + dx, y + dy, c)

    def flipped(self):
        out = Pixmap(self.w, self.h)
        out.rows = [r[::-1] for r in self.rows]
        return out

    def blank(self):
        return all(c is None for r in self.rows for c in r)

    def bounds(self):
        pts = [(x, y) for y, r in enumerate(self.rows) for x, c in enumerate(r) if c is not None]
        if not pts:
            return None
        xs, ys = [p[0] for p in pts], [p[1] for p in pts]
        return min(xs), min(ys), max(xs), max(ys)

    def png(self, scale=1, key=None):
        """PNG bytes, each pixel ``scale`` squares wide.  See-through pixels get
        alpha 0, or, when ``key`` is a colour, are filled with it (for window
        systems that treat one colour as clear)."""
        rows = []
        for r in self.rows:
            line = bytearray()
            for c in r:
                px = (bytes(c) + b"\xff") if c is not None else (
                    (bytes(key) + b"\xff") if key else b"\0\0\0\0")
                line += px * scale
            rows += [bytes(line)] * scale
        return encode_png(self.w * scale, self.h * scale, rows)


def encode_png(w, h, rgba_rows):
    def chunk(tag, data):
        return (struct.pack(">I", len(data)) + tag + data +
                struct.pack(">I", zlib.crc32(tag + data) & 0xffffffff))
    raw = b"".join(b"\0" + r for r in rgba_rows)
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0)) +
            chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b""))


def stack(canvas, outline, *draws):
    """Draw each part on its own layer, outline it, and put it on ``canvas``, so
    every part (tail, head, ear, shoe) gets a little outline of its own."""
    for draw in draws:
        layer = Pixmap(canvas.w, canvas.h)
        draw(layer)
        canvas.paste(layer.outlined(outline))


# little symbols floated beside a character (drawn 1 pixel = 1 sprite pixel)
GLYPHS = {
    "heart": (["..#.#..", ".#####.", ".#####.", "..###..", "...#..."], (244, 84, 120)),
    "z": (["#####", "...#.", "..#..", ".#...", "#####"], (255, 255, 255)),
    "!": (["#", "#", "#", "#", ".", "#"], (255, 214, 60)),
    "?": (["###", "..#", ".##", ".#.", "...", ".#."], (255, 255, 255)),
    "note": (["..###", "..#..", "..#..", ".##..", "###..", ".#..."], (255, 255, 255)),
    "spark": (["..#..", "..#..", "#####", "..#..", "..#.."], (255, 238, 120)),
    "sweat": (["..#.", ".###", ".###", "..#."], (130, 200, 255)),
    "bulb": ([".###.", "#...#", "#...#", ".###.", ".###.", "..#.."], (255, 226, 80)),
}


def draw_glyph(pm, name, x, y, outline):
    rows, color = GLYPHS[name]
    layer = Pixmap(pm.w, pm.h)
    for j, row in enumerate(rows):
        for i, ch in enumerate(row):
            if ch == "#":
                layer.put(x + i, y + j, color)
    pm.paste(layer.outlined(outline))


# ---------------------------------------------------------------------------
# The kitten: orange tabby, 56 x 42 pixels, drawn facing right
# ---------------------------------------------------------------------------
K_OUT = (74, 42, 34)
K_FUR = (240, 168, 86)
K_DARK = (196, 110, 46)
K_FAR = (214, 140, 66)
K_CREAM = (255, 238, 208)
K_PINK = (248, 154, 166)
K_EYE = (46, 30, 42)
WHITE = (255, 255, 255)


def kitten_head(pm, cx, cy, eyes="open", mouth="smile"):
    """The head, always seen from the front.  Ears, then the face."""
    def ears(p):
        p.polygon([(cx - 12, cy - 3), (cx - 10, cy - 15), (cx - 2, cy - 8)], K_FUR)
        p.polygon([(cx + 12, cy - 3), (cx + 10, cy - 15), (cx + 2, cy - 8)], K_FUR)
        p.polygon([(cx - 10, cy - 6), (cx - 9, cy - 12), (cx - 5, cy - 8)], K_PINK)
        p.polygon([(cx + 10, cy - 6), (cx + 9, cy - 12), (cx + 5, cy - 8)], K_PINK)

    def face(p):
        p.ellipse(cx, cy, 12, 9.5, K_FUR)
        p.ellipse(cx, cy + 4, 6, 3.5, K_CREAM, onto=True)
        for dx in (-3, 0, 3):                                    # forehead stripes
            p.line(cx + dx, cy - 9, cx + dx, cy - 6 - (dx == 0), K_DARK, onto=True)
        for s in (-1, 1):                                        # cheek stripes
            p.line(cx + s * 12, cy, cx + s * 9, cy, K_DARK, onto=True)
            p.line(cx + s * 12, cy + 3, cx + s * 9, cy + 2, K_DARK, onto=True)

    stack(pm, K_OUT, ears, face)
    for s in (-1, 1):
        ex = cx + s * 6
        if eyes == "open":
            pm.ellipse(ex, cy, 3, 3.5, K_EYE)
            pm.rect(ex - 2, cy - 2, ex - 1, cy - 1, WHITE)
            pm.put(ex + 1, cy + 2, WHITE)
        elif eyes == "wide":
            pm.ellipse(ex, cy, 3.5, 4, WHITE)
            pm.ellipse(ex, cy, 2, 2.5, K_EYE)
            pm.put(ex - 1, cy - 1, WHITE)
        elif eyes == "happy":                                    # ^ ^
            for i, j in ((-3, 2), (-2, 1), (-1, 0), (0, 0), (1, 0), (2, 1), (3, 2)):
                pm.put(ex + i, cy + j, K_EYE)
        elif eyes == "half":                                     # sleepy
            pm.ellipse(ex, cy + 1, 3, 2, K_EYE)
            pm.rect(ex - 3, cy - 1, ex + 3, cy, K_FUR)
            pm.line(ex - 3, cy, ex + 3, cy, K_EYE)
            pm.put(ex - 1, cy + 1, WHITE)
        else:                                                    # closed
            pm.line(ex - 3, cy + 1, ex + 3, cy + 1, K_EYE)
            pm.put(ex - 3, cy, K_EYE)
            pm.put(ex + 3, cy, K_EYE)
        pm.rect(cx + s * 10 - 1, cy + 3, cx + s * 10 + 1, cy + 3, (252, 168, 160), onto=True)
        pm.line(cx + s * 16, cy + 3, cx + s * 12, cy + 4, (120, 84, 70))      # whiskers
        pm.line(cx + s * 16, cy + 6, cx + s * 12, cy + 5, (120, 84, 70))
    pm.rect(cx - 1, cy + 3, cx + 1, cy + 3, K_PINK)
    pm.put(cx, cy + 4, K_PINK)
    if mouth == "open":
        pm.ellipse(cx, cy + 7, 2, 2, K_EYE)
        pm.put(cx, cy + 8, K_PINK)
    elif mouth == "flat":
        pm.line(cx - 2, cy + 6, cx + 2, cy + 6, K_EYE)
    else:
        for i, j in ((0, 5), (-1, 6), (-2, 6), (-3, 5), (1, 6), (2, 6), (3, 5)):
            pm.put(cx + i, cy + j, K_EYE)


def kitten_leg(p, hx, hy, fx, fy, color, paw):
    p.line(hx, hy, fx, fy - 1, color, 4)
    p.ellipse(fx, fy, 2.6, 1.8, paw)


def kitten_side(pm, t=0.0, rise=0, legs=None, tail=0, eyes="open", mouth="smile", bob=0):
    """Walking, seen from the side.  ``t`` is the walk cycle 0..1; ``legs`` is
    four (dx, lift) pairs (near front, near back, far front, far back)."""
    if legs is None:
        legs = []
        for off in (0, .5, .5, 0):
            a = 2 * math.pi * (t + off)
            legs.append((round(4 * math.sin(a)), max(0, round(3 * math.cos(a)))))
    nf, nb, ff, fb = legs
    y0 = 26 - rise
    tip = (6 + tail, 9 - rise)

    def tail_part(p):
        p.polyline([(9, y0), (5, y0 - 5), (4 + tail // 2, y0 - 11), tip], K_FUR, 3)
        p.line(tip[0] - 1, tip[1] + 3, tip[0], tip[1], K_DARK, 3, onto=True)

    def far_legs(p):
        kitten_leg(p, 29, y0 + 4, 29 + ff[0], 38 - ff[1] - rise, K_FAR, K_FAR)
        kitten_leg(p, 15, y0 + 4, 15 + fb[0], 38 - fb[1] - rise, K_FAR, K_FAR)

    def body(p):
        p.ellipse(21, y0, 15, 8.5, K_FUR)
        for x in (13, 18, 23, 28):
            p.line(x, y0 - 9, x, y0 - 3, K_DARK, 2, onto=True)
        p.ellipse(23, y0 + 5, 10, 3.5, K_CREAM, onto=True)

    def near_legs(p):
        kitten_leg(p, 33, y0 + 4, 33 + nf[0], 38 - nf[1] - rise, K_FUR, K_CREAM)
        kitten_leg(p, 11, y0 + 4, 11 + nb[0], 38 - nb[1] - rise, K_FUR, K_CREAM)

    stack(pm, K_OUT, tail_part, far_legs, body, near_legs)
    kitten_head(pm, 39, 17 - rise + bob, eyes, mouth)


def kitten_sit(pm, tail=0, eyes="open", mouth="smile", paw=None, bob=0):
    """Sitting up, seen from the front.  ``paw`` is None, or (x, y) of a raised paw."""
    def tail_part(p):
        p.polyline([(34, 37), (42, 38), (46 + tail // 2, 32), (45 + tail, 25)], K_FUR, 3)
        p.line(45 + tail, 25, 45 + tail, 28, K_DARK, 3, onto=True)

    def haunch(p):
        p.ellipse(19, 35, 5.5, 5, K_FUR)
        p.ellipse(37, 35, 5.5, 5, K_FUR)

    def body(p):
        p.ellipse(28, 31, 9, 9.5, K_FUR)
        for y in (26, 30, 34):
            p.line(19, y, 22, y, K_DARK, onto=True)
            p.line(34, y, 37, y, K_DARK, onto=True)
        p.ellipse(28, 34, 5.5, 6, K_CREAM, onto=True)

    def front(p):
        p.line(24, 31, 24, 37, K_FUR, 4)
        p.ellipse(24, 38, 2.6, 2, K_CREAM)
        if paw is None:
            p.line(32, 31, 32, 37, K_FUR, 4)
            p.ellipse(32, 38, 2.6, 2, K_CREAM)

    stack(pm, K_OUT, tail_part, haunch, body, front)
    kitten_head(pm, 28, 18 + bob, eyes, mouth)
    if paw is not None:
        stack(pm, K_OUT, lambda p: (p.line(33, 31, paw[0], paw[1] + 2, K_FUR, 4),
                                    p.ellipse(paw[0], paw[1], 3, 2.6, K_CREAM)))


def kitten_sleep(pm, breath=0, tail=0):
    def tail_part(p):
        p.polyline([(44, 37), (31, 39), (17, 38), (9, 33 + tail)], K_FUR, 3)
        p.line(9, 33 + tail, 11, 36 + tail, K_DARK, 3, onto=True)

    def body(p):
        p.ellipse(26, 31 - breath, 18, 9 + breath, K_FUR)
        for x in (14, 19, 24, 29):
            p.line(x, 22 - breath, x, 27 - breath, K_DARK, 2, onto=True)

    stack(pm, K_OUT, tail_part, body,
          lambda p: (p.ellipse(15, 37, 3.5, 2.4, K_CREAM), p.ellipse(22, 38, 3.5, 2.4, K_CREAM)))
    kitten_head(pm, 37, 30, "closed", "flat")


def kitten_dangle(pm, swing=0):
    def tail_part(p):
        p.polyline([(28, 30), (31, 36), (33 + swing, 40)], K_FUR, 3)

    def body(p):
        p.ellipse(28, 25, 6.5, 9, K_FUR)
        for y in (21, 25, 29):
            p.line(22, y, 25, y, K_DARK, onto=True)
            p.line(31, y, 34, y, K_DARK, onto=True)
        p.ellipse(28, 27, 3.5, 6, K_CREAM, onto=True)

    def legs(p):
        for x, s in ((23, -1), (33, 1)):
            p.line(x, 27, x + s * 2 + swing // 2, 36, K_FUR, 3)
            p.ellipse(x + s * 2 + swing // 2, 37, 2.4, 2, K_CREAM)
        for x, s in ((25, -1), (31, 1)):
            p.line(x, 31, x + s * 2 - swing // 2, 40, K_FUR, 3)

    stack(pm, K_OUT, tail_part, body, legs)
    kitten_head(pm, 28, 10, "wide", "open")


# ---------------------------------------------------------------------------
# The girl: chestnut twin-tails, big eyes, blouse, plaid skirt, Mary Janes.
# 48 x 80 pixels, seen from the front
# ---------------------------------------------------------------------------
G_OUT = (66, 36, 50)
G_HAIR = (122, 72, 58)
G_HAIR_L = (176, 112, 88)
G_HAIR_D = (90, 50, 44)
G_SKIN = (255, 228, 208)
G_SKIN_D = (240, 196, 176)
G_BLOUSE = (252, 252, 255)
G_BLOUSE_D = (210, 220, 240)
G_RIBBON = (222, 52, 78)
G_SKIRT = (184, 38, 56)
G_NAVY = (46, 46, 112)
G_LINE = (238, 214, 150)
G_SOCK = (250, 250, 252)
G_SHOE = (56, 38, 66)
G_SHOE_L = (132, 112, 150)
G_GOLD = (244, 212, 120)
G_EYE = (64, 34, 58)
G_IRIS = (74, 160, 214)
G_IRIS_L = (156, 220, 244)
G_MOUTH = (186, 72, 86)

# an arm is (elbow, hand) relative to nothing: absolute points for the left (viewer's
# left) arm; the right arm mirrors it about x = 24
ARMS = {
    "down": ((11, 46), (11, 52)),
    "back": ((12, 46), (13, 52)),
    "fwd": ((10, 46), (9, 50)),
    "hip": ((8, 45), (15, 50)),
    "up": ((8, 34), (8, 26)),
    "wave": ((6, 36), (6, 28)),
    "out": ((6, 42), (3, 46)),
    "hug": ((11, 48), (19, 56)),
    "chin": ((12, 42), (19, 33)),
}


def girl_eyes(pm, cy, eyes):
    for s in (-1, 1):
        ec = 24 + s * 7
        out = -s                                      # which way is "outer" (-1 = left)
        if eyes == "open" or eyes == "wide":
            big = eyes == "wide"
            pm.ellipse(ec, cy, 4, 5.5, G_EYE)
            if big:
                pm.ellipse(ec, cy, 3.4, 5, WHITE)
                pm.ellipse(ec, cy, 2, 3, G_EYE)
                pm.put(ec - 1, cy - 1, WHITE)
            else:
                pm.ellipse(ec, cy + .5, 3.4, 4.8, G_IRIS)
                pm.ellipse(ec, cy + 2.6, 3, 2.2, G_IRIS_L, onto=True)
                pm.ellipse(ec, cy + .5, 1.8, 2.8, G_EYE)
                pm.rect(ec - 2, cy - 3, ec - 1, cy - 2, WHITE)
                pm.put(ec + 1, cy + 2, WHITE)
                pm.put(ec + 2, cy + 3, WHITE)
            pm.polyline([(ec - 4, cy - 3), (ec - 2, cy - 5), (ec + 1, cy - 6), (ec + 3, cy - 5)],
                        G_EYE, 2)
            pm.put(ec + out * 5, cy - 4, G_EYE)
            pm.put(ec + out * 5, cy - 5, G_EYE)
        elif eyes == "happy":
            for i, j in ((-3, 3), (-2, 2), (-1, 1), (0, 1), (1, 1), (2, 2), (3, 3)):
                pm.put(ec + i, cy + j - 1, G_EYE)
                pm.put(ec + i, cy + j, G_EYE)
            pm.put(ec + out * 4, cy + 1, G_EYE)
        else:                                          # closed (blink, sleep)
            for i, j in ((-3, -1), (-2, 0), (-1, 1), (0, 1), (1, 1), (2, 0), (3, -1)):
                pm.put(ec + i, cy + j + 1, G_EYE)
            pm.put(ec + out * 4, cy, G_EYE)
            pm.put(ec + out * 4, cy - 1, G_EYE)


def tartan(x, y, old):
    bx, by = x % 6, y % 6
    if bx in (0, 1) and by in (0, 1):
        return (30, 24, 70)
    if bx in (0, 1) or by in (0, 1):
        return G_NAVY
    if bx == 4 or by == 4:
        return G_LINE
    if bx == 3 and by % 2 == 0:
        return (160, 28, 46)
    return G_SKIRT


def girl(pm, dy=0, dx=0, eyes="open", mouth="smile", arms=("down", "down"), sway=0,
         legs="stand", lift=(0, 0), step=(0, 0), tilt=0):
    """``dy`` lowers the figure above the legs (sitting) and ``dx`` shifts it;
    ``sway`` swings the twin-tails; ``tilt`` leans the head."""
    def X(v):
        return v + dx

    def Y(v):
        return v + dy

    hx = tilt                                             # head offset

    # twin-tails first, behind everything
    def tails(p):
        for s in (-1, 1):
            root = (24 + s * 15 + hx, Y(15))
            mid = (24 + s * 19 + hx + sway // 2, Y(28))
            end = (24 + s * 18 + hx + sway, Y(44))
            p.polyline([root, mid, end], G_HAIR, 6)
            p.line(mid[0], mid[1], end[0], end[1], G_HAIR_D, 2, onto=True)
            p.ellipse(end[0], end[1] + 1, 2.5, 2, G_HAIR)
            p.line(root[0] + s, root[1] + 1, mid[0] + s, mid[1], G_HAIR_L, 1, onto=True)

    # legs, socks and shoes (stand / walk); sitting draws just the shoes
    def legs_part(p):
        if legs == "sit":
            for s in (-1, 1):
                sx = 24 + s * 11
                p.ellipse(sx + s, 74, 4.5, 2.8, G_SHOE)
                p.line(sx + s - 2, 72, sx + s + 2, 72, G_SHOE_L)
                p.put(sx + s * 4, 73, G_GOLD)
            return
        for i, s in enumerate((-1, 1)):
            lx = X(24 + s * 4) + step[i]
            top = Y(61)
            foot = 70 - lift[i]
            p.rect(lx - 1, top, lx + 1, foot - 6, G_SKIN)
            p.rect(lx - 1, foot - 6, lx + 1, foot, G_SOCK)
            p.line(lx - 1, foot - 6, lx + 1, foot - 6, G_BLOUSE_D)
            p.ellipse(lx, foot + 3, 4, 2.6, G_SHOE)
            p.line(lx - 2, foot + 2, lx + 2, foot + 2, G_SHOE_L)
            p.put(lx + 3 * (1 if s > 0 else -1), foot + 3, G_GOLD)

    def neck(p):
        p.rect(X(22), Y(32), X(26), Y(38), G_SKIN_D)

    def torso(p):
        p.polygon([(X(16), Y(36)), (X(32), Y(36)), (X(31), Y(50)), (X(17), Y(50))], G_BLOUSE)
        p.line(X(24), Y(40), X(24), Y(49), G_BLOUSE_D, onto=True)
        for y in (43, 46):
            p.put(X(24), Y(y), (170, 180, 210))

    def skirt(p):
        wide = 12 if legs == "sit" else 13
        p.polygon([(X(17), Y(48)), (X(31), Y(48)), (X(24 + wide), Y(61)),
                   (X(24 - wide), Y(61))], G_SKIRT)
        p.erase_where(lambda x, y: y > Y(60) + (1 if (x // 2) % 2 == 0 else 0))
        p.paint(tartan)
        p.rect(X(17), Y(48), X(31), Y(49), (34, 30, 86), onto=True)

    def arm_parts(p):
        for s in (-1, 1):
            name = arms[0 if s < 0 else 1]
            elbow, hand = ARMS[name]
            sh = (X(24 + s * 11), Y(39))
            e = (X(24 + s * (24 - elbow[0])), Y(elbow[1]) if name not in ("up", "wave", "chin")
                 else elbow[1] + dy // 2)
            h = (X(24 + s * (24 - hand[0])), Y(hand[1]) if name not in ("up", "wave", "chin")
                 else hand[1] + dy // 2)
            p.polyline([sh, e, h], G_SKIN, 3)
            p.ellipse(h[0], h[1], 2, 2, G_SKIN)

    def sleeves(p):
        for s in (-1, 1):
            p.ellipse(X(24 + s * 11), Y(39), 3.5, 3.2, G_BLOUSE)
            p.line(X(24 + s * 13), Y(41), X(24 + s * 9), Y(41), G_BLOUSE_D, onto=True)

    def collar(p):
        for s in (-1, 1):
            p.ellipse(X(24 + s * 3), Y(37), 3, 2.2, G_BLOUSE_D)
        p.polygon([(X(24), Y(38)), (X(20), Y(36)), (X(20), Y(41))], G_RIBBON)
        p.polygon([(X(24), Y(38)), (X(28), Y(36)), (X(28), Y(41))], G_RIBBON)
        p.rect(X(23), Y(37), X(25), Y(39), (160, 30, 56))

    def hair_back(p):
        p.ellipse(24 + hx, Y(19), 16, 15, G_HAIR)

    def head(p):
        p.ellipse(24 + hx, Y(21), 13, 12, G_SKIN)
        p.ellipse(24 + hx, Y(28), 9.5, 6, G_SKIN)

    def bangs(p):
        p.ellipse(24 + hx, Y(14), 14.5, 9, G_HAIR)
        # a ragged fringe: cut each column off at its own height
        fringe = [18, 17, 16, 18, 19, 17, 15, 17, 19, 18, 16, 17, 19, 17, 15, 17, 19, 18, 16,
                  17, 19, 17, 15, 18, 19, 17, 16, 17]
        p.erase_where(lambda x, y: y > Y(fringe[(x - hx) % len(fringe)]) if 11 <= x - hx <= 37
                      else y > Y(13))
        p.polyline([(18 + hx, Y(8)), (22 + hx, Y(7)), (27 + hx, Y(8))], G_HAIR_L, 1, onto=True)
        p.line(24 + hx, Y(5), 26 + hx, Y(2), G_HAIR, 2)                  # ahoge
        p.line(26 + hx, Y(2), 29 + hx, Y(3), G_HAIR, 2)

    def bows(p):
        for s in (-1, 1):
            c = (24 + s * 15 + hx, Y(15))
            p.polygon([c, (c[0] + s * 5, c[1] - 4), (c[0] + s * 5, c[1] + 4)], G_RIBBON)
            p.polygon([c, (c[0] - s * 3, c[1] - 4), (c[0] - s * 3, c[1] + 4)], G_RIBBON)

    stack(pm, G_OUT, tails, legs_part, neck, torso, skirt, arm_parts, sleeves, collar,
          hair_back, head, bangs, bows)
    # face
    girl_eyes_at(pm, hx, Y(24), eyes)
    for s in (-1, 1):
        pm.ellipse(24 + hx + s * 10, Y(27), 2.2, 1, (255, 166, 166), onto=True)
    pm.put(24 + hx, Y(26), (226, 164, 146))
    mx, my = 24 + hx, Y(29)
    if mouth == "open":
        pm.ellipse(mx, my, 2, 1.6, G_MOUTH)
        pm.put(mx, my + 1, (255, 150, 160))
    elif mouth == "cat":
        for i, j in ((0, 0), (-1, 1), (-2, 1), (-3, 0), (1, 1), (2, 1), (3, 0)):
            pm.put(mx + i, my + j - 1, G_MOUTH)
    elif mouth == "flat":
        pm.line(mx - 1, my, mx + 1, my, G_MOUTH)
    else:
        for i, j in ((-2, -1), (-1, 0), (0, 0), (1, 0), (2, -1)):
            pm.put(mx + i, my + j, G_MOUTH)


def girl_eyes_at(pm, hx, cy, eyes):
    """The eyes, shifted with the head."""
    layer = Pixmap(pm.w, pm.h)
    girl_eyes(layer, cy, eyes)
    pm.paste(layer, hx, 0)


# ---------------------------------------------------------------------------
# Toasty: a slice of toast with a face, arms and legs.  52 x 62 pixels
# ---------------------------------------------------------------------------
T_OUT = (88, 48, 30)
T_CRUST = (184, 108, 52)
T_CRUST_L = (210, 140, 74)
T_CRUMB = (250, 220, 160)
T_TOAST = (238, 192, 118)
T_EYE = (56, 32, 26)
T_BLUSH = (248, 152, 132)
T_BUTTER = (255, 222, 96)
T_BUTTER_L = (255, 245, 170)
T_FOOT = (116, 64, 36)
T_MOUTH = (150, 56, 48)
TCX, TOY = 26, 6                       # centre column; room above for steam and jumps

TOAST_ARMS = {                         # (elbow, hand) from the left shoulder; the right mirrors
    "down": ((-3, 4), (-4, 9)),
    "out": ((-4, 0), (-8, -1)),
    "up": ((-4, -5), (-5, -12)),
    "wave": ((-5, -4), (-7, -11)),
    "hip": ((-3, 5), (2, 9)),
    "mouth": ((0, 5), (8, 2)),
}


def toast_slice(p, color, inset):
    """The slice: two lobes on top of a slightly narrower body."""
    i = inset
    for s in (-1, 1):
        p.ellipse(TCX + s * 7, 15 + TOY, 10 - i, 9.5 - i, color)
    p.rect(TCX - 14 + i, 15 + TOY, TCX + 14 - i, 42 + TOY - i, color)
    p.rect(TCX - 12 + i, 15 + TOY, TCX + 12 - i, 45 + TOY - i, color)


def lean_rows(pm, lean, pivot):
    """Shear the picture sideways: the top moves ``lean`` * 1 pixels per 40 rows above ``pivot``."""
    out = Pixmap(pm.w, pm.h)
    for y in range(pm.h):
        sh = int(round(lean * (pivot - y) / 40.0))
        for x in range(pm.w):
            c = pm.rows[y][x]
            if c is not None and 0 <= x + sh < pm.w:
                out.rows[y][x + sh] = c
    return out


def toast_face(pm, eyes, mouth, look):
    cx, ey, my = TCX + look, 27 + TOY, 33 + TOY
    for s in (-1, 1):
        ex = cx + s * 7
        if eyes == "open":
            pm.ellipse(ex, ey, 2, 2.6, T_EYE)
            pm.rect(ex - 1, ey - 2, ex - 1, ey - 1, WHITE)
            pm.put(ex + 1, ey + 1, WHITE)
        elif eyes == "wide":
            pm.ellipse(ex, ey, 3, 3.4, WHITE)
            pm.ellipse(ex, ey, 1.6, 2, T_EYE)
            pm.put(ex - 1, ey - 1, WHITE)
        elif eyes == "happy":
            for i, j in ((-2, 1), (-1, 0), (0, -1), (1, 0), (2, 1)):
                pm.put(ex + i, ey + j, T_EYE)
                pm.put(ex + i, ey + j + 1, T_EYE)
        elif eyes == "half":
            pm.ellipse(ex, ey + 1, 2, 1.6, T_EYE)
            pm.line(ex - 2, ey, ex + 2, ey, T_EYE)
        else:                                            # closed
            for i, j in ((-2, 0), (-1, 1), (0, 1), (1, 1), (2, 0)):
                pm.put(ex + i, ey + j, T_EYE)
        pm.ellipse(cx + s * 11, my - 1, 2.2, 1.1, T_BLUSH, onto=True)
    if mouth == "open":
        pm.ellipse(cx, my + 1, 2.4, 2.2, T_MOUTH)
        pm.put(cx, my + 2, (250, 150, 150))
    elif mouth == "flat":
        pm.line(cx - 2, my, cx + 2, my, T_MOUTH)
    elif mouth == "grin":
        for i, j in ((-3, -1), (-2, 0), (-1, 1), (0, 1), (1, 1), (2, 0), (3, -1)):
            pm.put(cx + i, my + j, T_MOUTH)
        pm.rect(cx - 1, my + 2, cx + 1, my + 2, T_MOUTH)
    else:                                                # smile
        for i, j in ((-2, -1), (-1, 0), (0, 0), (1, 0), (2, -1)):
            pm.put(cx + i, my + j, T_MOUTH)


def toast(pm, dy=0, eyes="open", mouth="smile", arms=("down", "down"), tilt=0, look=0,
          lift=(0, 0), step=(0, 0), butter=False, steam=0):
    """Toasty from the front.  ``dy`` moves the body up or down (crouching,
    jumping); ``tilt`` leans it; ``lift`` raises each foot; ``steam`` is 0-2."""
    cx = TCX
    pivot = 48 + TOY

    def shear_x(y):
        return int(round(tilt * (pivot - y) / 40.0))

    # legs first, behind the body
    def legs(p):
        for i, s in enumerate((-1, 1)):
            lx = cx + s * 6 + step[i]
            foot = 50 + TOY + min(dy, 0) - lift[i]
            p.line(lx, 42 + TOY + dy, lx, foot - 1, T_CRUST, 3)
            p.ellipse(lx + s, foot, 3.8, 2.3, T_FOOT)
            p.put(lx + s - 1, foot - 1, (170, 110, 80))

    # body: crust, crumb with toasted flecks, butter; outlined as one shape
    body = Pixmap(pm.w, pm.h)
    toast_slice(body, T_CRUST, 0)
    body.line(cx - 15, 14 + TOY, cx - 9, 8 + TOY, T_CRUST_L, 1, onto=True)
    toast_slice(body, T_CRUMB, 3)
    body.paint(lambda x, y, old: T_TOAST if old == T_CRUMB and (x * 7 + y * 13) % 11 == 0 else None)
    body.paint(lambda x, y, old: T_TOAST if old == T_CRUMB and y > 38 + TOY and (x + y) % 2 == 0
               else None)
    if butter:
        body.polygon([(cx - 6, 8 + TOY), (cx - 3, 4 + TOY), (cx + 7, 4 + TOY), (cx + 4, 8 + TOY)],
                     T_BUTTER_L)
        body.rect(cx - 6, 8 + TOY, cx + 4, 11 + TOY, T_BUTTER)
    body = body.outlined(T_OUT)
    toast_face(body, eyes, mouth, look)
    body = lean_rows(body, tilt, pivot)

    def arm(p, s):
        elbow, hand = TOAST_ARMS[arms[0 if s < 0 else 1]]
        sy = 30 + TOY + dy
        pts = [(cx + s * 14, sy)] + [(cx + s * 14 - s * dx, sy + dyy) for dx, dyy in (elbow, hand)]
        pts = [(x + shear_x(y - dy), y) for x, y in pts]
        p.polyline(pts, T_CRUST, 3)
        p.ellipse(pts[-1][0], pts[-1][1], 2.2, 2.2, T_CRUMB)

    stack(pm, T_OUT, legs)
    pm.paste(body, 0, dy)
    stack(pm, T_OUT, lambda p: arm(p, -1), lambda p: arm(p, 1))
    for k in range(steam):                               # wisps of warmth
        sx = cx + (-6 if k == 0 else 6) + shear_x(8)
        for j in range(5):
            pm.put(sx + (1 if j % 2 else 0), 1 + TOY - 2 * (j - 2) - 2 + dy, (244, 248, 255))
            pm.put(sx + (1 if j % 2 else 0), 2 + TOY - 2 * (j - 2) - 2 + dy, (244, 248, 255))


# ---------------------------------------------------------------------------
# Germy: a friendly Gram-negative rod (think E. coli, lab strain) in safranin
# pink: flagella to swim with, pili to walk on, a nucleoid inside.  64 x 44 pixels
# ---------------------------------------------------------------------------
B_OUT = (112, 30, 66)
B_BODY = (244, 150, 178)
B_HI = (255, 204, 220)
B_RIM = (252, 182, 204)
B_NUC = (190, 80, 124)
B_RIB = (222, 116, 150)
B_FLAG = (186, 80, 120)
B_EYE = (58, 24, 44)
B_MOUTH = (124, 32, 66)
B_BLUSH = (230, 86, 120)
B_FOOT = (226, 126, 158)
B_SPORE = (232, 206, 162)
B_SPORE_D = (190, 158, 108)
B_FOOD = (255, 240, 150)
BCX, BCY, BR, BH = 38, 26, 9, 9           # centre, radius and half-length of the rod


def capsule(p, a, b, r, color, onto=False):
    """A rod with round ends: everything within ``r`` of the segment a-b."""
    (ax, ay), (bx, by) = a, b
    dx, dy = bx - ax, by - ay
    ll = dx * dx + dy * dy
    for y in range(int(min(ay, by) - r) - 1, int(max(ay, by) + r) + 2):
        for x in range(int(min(ax, bx) - r) - 1, int(max(ax, bx) + r) + 2):
            t = 0 if ll == 0 else clamp(((x - ax) * dx + (y - ay) * dy) / ll, 0, 1)
            if (x - ax - t * dx) ** 2 + (y - ay - t * dy) ** 2 <= (r + .3) ** 2:
                p.put(x, y, color, onto)


def germy(pm, ang=0, dy=0, eyes="open", mouth="smile", phase=0.0, spread=0.0, lift=(0, 0),
          reach=0, grow=0, split=0, spore=False, food=0):
    """Germy side-on, facing right.  ``ang`` tilts the rod (degrees, nose down is
    positive); ``phase`` is where the flagella are in their wave; ``spread`` splays
    them (tumbling); ``lift`` raises each foot; ``reach`` raises 1 or 2 flagella
    like arms; ``grow`` lengthens the cell and ``split`` (1-3) is binary fission;
    ``spore`` is the sleeping endospore; ``food`` (1-3) is a bit of sugar."""
    th = math.radians(ang)
    d, n = (math.cos(th), math.sin(th)), (-math.sin(th), math.cos(th))

    def pt(u, v):
        return (BCX + u * d[0] + v * n[0], BCY + u * d[1] + v * n[1])

    r = 11 if spore else BR
    h = BH + grow
    if spore:
        cells = [(-2, 2)]
    elif split:
        g = (6, 8, 10.5)[split - 1]
        cells = [(-g - 5, -g), (g, g + 5)]
    else:
        cells = [(-h, h)]

    def filament(ou, ov, rel, length, amp, ph, layer):
        a = math.radians(rel)
        pts = []
        for s in range(length + 1):
            w = amp * math.sin(2 * math.pi * (s / 9.0 - ph)) * min(1.0, s / 6.0)
            pts.append(pt(ou + s * math.cos(a) - w * math.sin(a),
                          ov + s * math.sin(a) + w * math.cos(a)))
        layer.polyline(pts, B_FLAG, 1)

    up = Pixmap(pm.w, pm.h)
    back = cells[0][0] - r + 2
    if not spore:
        for k, v in enumerate((-3, 0, 3)):               # the tail bundle
            filament(back, v, 180 + (k - 1) * spread * 32, 15, 2.4, phase + k * .33, up)
        if not split:
            filament(cells[0][0] + 2, -r + 2, -135 - spread * 20, 9, 1.8, phase + .2, up)
            filament(cells[0][0] + 9, -r + 2, -115 - spread * 20, 8, 1.6, phase + .6, up)
            for u in range(-h + 2, h - 1, 6):            # pili, short hairs
                up.line(*pt(u, -r + 1), *pt(u + 1, -r - 3), B_FLAG)
        if reach:
            tip = cells[-1][1] + r
            filament(tip - 6, -r + 2, -78, 12, 3, phase, up)
            if reach > 1:
                filament(cells[-1][0] + 2, -r + 2, -102, 12, 3, phase + .5, up)

    body = Pixmap(pm.w, pm.h)
    for a, b in cells:
        if spore:
            capsule(body, pt(a, 0), pt(b, 0), r, B_SPORE)
            capsule(body, pt(a, 0), pt(b, 0), r - 2, B_SPORE_D)
            capsule(body, pt(a, 0), pt(b, 0), r - 3, B_BODY)
            capsule(body, pt(a, 0), pt(b, 0), 3, B_RIM)
        else:
            capsule(body, pt(a, 0), pt(b, 0), r, B_RIM)
            capsule(body, pt(a, 0), pt(b, 0), r - 2, B_BODY)
            capsule(body, pt(a + 3, -r + 4), pt(b - 3, -r + 4), 1, B_HI, onto=True)
            nu = pt(a - 2, 0)                              # the nucleoid, at the back
            body.polyline([pt(a - 2, 1), pt(a, -2), pt(a + 2, 1), pt(a + 4, 3), pt(a + 6, 0),
                           pt(a + 8, -2), pt(a + 10, 1)], B_NUC, 2, onto=True)
            for du, v in ((0, 4), (6, 5), (3, -5), (-3, -3)):
                body.put(*pt(a + du, v), B_RIB)
    body = body.outlined(B_OUT)

    for k, (a, b) in enumerate(cells):                     # a face on each cell
        if split in (1, 2) and k == 0:
            continue                                       # still joined: one face
        tip = b + r
        for s in (0, 1):
            ex, ey = pt(tip - (12 if s == 0 else 4) if not spore else (-4 if s == 0 else 4),
                        -2 if not spore else 0)
            if eyes == "open" and not spore:
                body.ellipse(ex, ey, 2.2, 3, B_EYE)
                body.put(ex - 1, ey - 1, WHITE)
                body.put(ex + 1, ey + 1, WHITE)
            elif eyes == "wide" and not spore:
                body.ellipse(ex, ey, 2.8, 3.4, WHITE)
                body.ellipse(ex, ey, 1.5, 2, B_EYE)
            elif eyes == "happy":
                for i, j in ((-2, 1), (-1, 0), (0, -1), (1, 0), (2, 1)):
                    body.put(ex + i, ey + j, B_EYE)
            elif eyes == "half" and not spore:
                body.ellipse(ex, ey + 1, 2.2, 1.8, B_EYE)
                body.line(ex - 2, ey, ex + 2, ey, B_EYE)
            else:                                           # closed
                for i, j in ((-2, 0), (-1, 1), (0, 1), (1, 1), (2, 0)):
                    body.put(ex + i, ey + j, B_EYE)
        mx, my = pt(tip - 8 if not spore else 0, 4 if not spore else 4)
        for u in ((-12, -4) if not spore else (-6, 6)):
            body.ellipse(*pt(tip + u * 1 if not spore else u, 3 if not spore else 3), 1.8, 1,
                         B_BLUSH, onto=True)
        if mouth == "open":
            body.ellipse(mx, my, 1.8, 1.8, B_MOUTH)
        elif mouth == "flat":
            body.line(mx - 1, my, mx + 1, my, B_MOUTH)
        elif mouth == "grin":
            for i, j in ((-3, -1), (-2, 0), (-1, 1), (0, 1), (1, 1), (2, 0), (3, -1)):
                body.put(mx + i, my + j, B_MOUTH)
        else:
            for i, j in ((-2, -1), (-1, 0), (0, 0), (1, 0), (2, -1)):
                body.put(mx + i, my + j, B_MOUTH)
    if food:
        fx, fy = pt(cells[-1][1] + r + 4, 3)
        body.rect(fx - food + 1, fy - food + 1, fx + food - 1, fy + food - 1, B_FOOD)

    def feet(p):
        if spore:
            return
        for i, u in enumerate((-6, 6)):
            top, tip_ = pt(u, r - 3), pt(u, r + 5 - lift[i])
            p.line(top[0], top[1], tip_[0], tip_[1], B_FOOT, 3)
            p.ellipse(tip_[0], tip_[1], 2, 1.6, B_FOOT)

    stack(pm, B_OUT, feet)
    shifted = Pixmap(pm.w, pm.h)
    shifted.paste(up)
    shifted.paste(body)
    pm.paste(shifted, 0, dy)


# ---------------------------------------------------------------------------
# Bonzo: a purple gorilla (an homage to a certain 1999 desktop assistant, but
# benign), with a green "benign" badge on his chest.  56 x 64 pixels
# ---------------------------------------------------------------------------
Z_OUT = (48, 26, 74)
Z_FUR = (132, 88, 184)
Z_FUR_L = (164, 122, 214)
Z_FUR_D = (92, 56, 136)
Z_FACE = (206, 186, 232)
Z_MUZZLE = (226, 210, 244)
Z_EYE = (44, 22, 60)
Z_BLUSH = (232, 150, 196)
Z_MOUTH = (96, 28, 64)
Z_BADGE = (70, 190, 110)
Z_BANANA = (252, 216, 72)
Z_BANANA_D = (150, 108, 34)
ZCX, ZOY = 28, 7

GORILLA_ARMS = {                       # (elbow, hand) from the left shoulder; the right mirrors
    "down": ((-2, 10), (-4, 20)),
    "out": ((-7, 3), (-11, 6)),
    "up": ((-6, -6), (-6, -17)),
    "wave": ((-6, -4), (-8, -15)),
    "thump": ((0, 9), (11, 1)),        # a fist on the chest
    "mouth": ((-1, 4), (9, -6)),
    "scratch": ((-6, -8), (-2, -17)),
}


def gorilla(pm, dy=0, eyes="open", mouth="smile", arms=("down", "down"), tilt=0, look=0,
            lift=(0, 0), hlift=(0, 0), banana=0):
    """Bonzo from the front.  ``dy`` moves him up or down; ``tilt`` leans him; ``lift``
    raises each foot and ``hlift`` each hand; ``banana`` (1-3) is what is left of one."""
    cx = ZCX
    pivot = 58 + ZOY

    def Y(v):
        return v + ZOY

    def shear_x(y):
        return int(round(tilt * (pivot - y) / 40.0))

    def legs(p):
        for i, s in enumerate((-1, 1)):
            lx = cx + s * 7
            foot = Y(51) + min(dy, 0) - lift[i]
            p.line(lx, Y(41) + dy, lx, foot - 1, Z_FUR, 6)
            p.ellipse(lx + s, foot, 4.8, 2.8, Z_FUR_D)

    def torso(p):
        p.ellipse(cx, Y(33), 14, 12, Z_FUR)
        p.ellipse(cx, Y(34), 8.5, 8.5, Z_FACE, onto=True)
        p.line(cx - 12, Y(30), cx - 9, Y(26), Z_FUR_L, 1, onto=True)

    def head(p):
        p.ellipse(cx - 11, Y(14), 2.8, 2.8, Z_FUR_D)             # ears
        p.ellipse(cx + 11, Y(14), 2.8, 2.8, Z_FUR_D)
        p.ellipse(cx, Y(6), 6, 3.5, Z_FUR_L)                      # the crest
        p.ellipse(cx, Y(14), 11.5, 9.5, Z_FUR)
        p.ellipse(cx, Y(16), 8.8, 6.8, Z_FACE, onto=True)
        p.ellipse(cx, Y(20), 5.8, 3.6, Z_MUZZLE, onto=True)
        p.rect(cx - 9, Y(11), cx + 9, Y(11), Z_FUR_D, onto=True)  # the brow ridge

    upper = Pixmap(pm.w, pm.h)
    stack(upper, Z_OUT, torso, head)
    # the badge: a green disc with a white tick, so everyone knows
    upper.ellipse(cx + 7, Y(36), 4, 4, Z_BADGE)
    for i, j in ((-2, 0), (-1, 1), (0, 2), (1, 1), (2, 0), (3, -1), (4, -2)):
        upper.put(cx + 5 + i, Y(35) + j, WHITE)
    fx = cx + look
    for s in (-1, 1):
        ex, ey = fx + s * 4, Y(15)
        if eyes == "open":
            upper.ellipse(ex, ey, 1.9, 2.4, Z_EYE)
            upper.put(ex - 1, ey - 1, WHITE)
            upper.put(ex + 1, ey + 1, WHITE)
        elif eyes == "wide":
            upper.ellipse(ex, ey, 2.6, 3, WHITE)
            upper.ellipse(ex, ey, 1.4, 1.8, Z_EYE)
        elif eyes == "happy":
            for i, j in ((-2, 1), (-1, 0), (0, -1), (1, 0), (2, 1)):
                upper.put(ex + i, ey + j, Z_EYE)
        elif eyes == "half":
            upper.ellipse(ex, ey + 1, 1.9, 1.5, Z_EYE)
            upper.line(ex - 2, ey, ex + 2, ey, Z_EYE)
        else:
            for i, j in ((-2, 0), (-1, 1), (0, 1), (1, 1), (2, 0)):
                upper.put(ex + i, ey + j, Z_EYE)
        upper.ellipse(fx + s * 7, Y(19), 1.8, 1, Z_BLUSH, onto=True)
    upper.put(fx - 1, Y(19), Z_FUR_D)                             # nostrils
    upper.put(fx + 1, Y(19), Z_FUR_D)
    my = Y(22)
    if mouth == "open":
        upper.ellipse(fx, my, 3, 1.9, Z_MOUTH)
        upper.put(fx, my + 1, (250, 150, 160))
    elif mouth == "flat":
        upper.line(fx - 2, my, fx + 2, my, Z_MOUTH)
    elif mouth == "grin":
        upper.line(fx - 3, my, fx + 3, my, Z_MOUTH)
        upper.line(fx - 2, my + 1, fx + 2, my + 1, WHITE)
        upper.put(fx - 4, my - 1, Z_MOUTH)
        upper.put(fx + 4, my - 1, Z_MOUTH)
    else:
        for i, j in ((-3, -1), (-2, 0), (-1, 0), (0, 0), (1, 0), (2, 0), (3, -1)):
            upper.put(fx + i, my + j, Z_MOUTH)
    upper = lean_rows(upper, tilt, pivot)

    def arm(p, s):
        elbow, hand = GORILLA_ARMS[arms[0 if s < 0 else 1]]
        h_up = hlift[0 if s < 0 else 1]
        sy = Y(28) + dy
        pts = [(cx + s * 13, sy)]
        for k, (ox, oy) in enumerate((elbow, hand)):
            pts.append((cx + s * 13 - s * ox, sy + oy - (h_up if k else h_up // 2)))
        pts = [(x + shear_x(y - dy), y) for x, y in pts]
        p.polyline(pts, Z_FUR, 6)
        p.ellipse(pts[-1][0], pts[-1][1], 3.6, 3.2, Z_FUR_D)

    stack(pm, Z_OUT, legs)
    pm.paste(upper, 0, dy)
    stack(pm, Z_OUT, lambda p: arm(p, -1), lambda p: arm(p, 1))
    if banana:                                                    # held to his mouth
        span = (0, 4, 8, 12)[banana]
        bx0, by0 = fx - span // 2, Y(24) + dy
        pts = [(bx0 + k * span / 4.0, by0 - 3 * math.sin(math.pi * k / 4.0)) for k in range(5)]
        stack(pm, Z_BANANA_D, lambda p: p.polyline(pts, Z_BANANA, 3))


# ---------------------------------------------------------------------------
# Clippo: a paperclip with googly eyes and opinions (a parody of a certain
# Office assistant).  52 x 62 pixels
# ---------------------------------------------------------------------------
C_OUT = (40, 48, 76)
C_WIRE = (160, 180, 210)
C_WIRE_L = (222, 232, 248)
C_WIRE_D = (100, 118, 158)
C_EYE = (26, 26, 36)
C_BROW = (44, 34, 34)
C_PAPER = (252, 252, 248)
C_PAPER_L = (170, 190, 220)
CCX, COY = 26, 6


def arc(cx, cy, r, a0, a1, n=14):
    return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * k / n)),
             cy + r * math.sin(math.radians(a0 + (a1 - a0) * k / n))) for k in range(n + 1)]


def clip_path():
    """One wire, wound outward: up the inside, over a small top loop, down, round a big
    bottom loop, up the left, and over a big top loop (before the +3, +6 shift)."""
    path = [(18, 42), (18, 24)] + arc(23, 24, 5, 180, 360) + [(28, 46)]
    path += arc(20, 46, 8, 0, 180) + [(12, 20)] + arc(23, 20, 11, 180, 360) + [(34, 42)]
    return [(x + CCX - 23, y + COY) for x, y in path]


def clippo(pm, dy=0, eyes="open", brows="neutral", look=0, tilt=0, paper=0):
    """The clip from the front.  ``brows`` is neutral, up, flat, angry, sad or skeptic;
    ``paper`` (1-3) is a sheet of paper he is nibbling."""
    pivot = 54 + COY

    wire = Pixmap(pm.w, pm.h)
    path = clip_path()
    wire.polyline(path, C_WIRE_D, 4)
    wire.polyline(path, C_WIRE, 3)
    wire.polyline([(x - 1, y - 1) for x, y in path], C_WIRE_L, 1, onto=True)
    wire.ellipse(*path[0], 1.8, 1.8, C_WIRE)
    wire.ellipse(*path[-1], 1.8, 1.8, C_WIRE)
    body = wire.outlined(C_OUT)

    ey = 28 + COY
    raised = {"up": -4, "neutral": 0, "flat": 1, "angry": 0, "sad": 2, "skeptic": 0}
    for s in (-1, 1):
        ex = CCX + s * 5.5 + look
        wide = eyes == "wide"
        rx, ry = (5.4, 6.4) if wide else (4.6, 5.6)
        # every eye is a white ball with a dark rim, so it shows on light and dark desktops;
        # closed and happy eyes are a lid line across that ball
        eye = Pixmap(pm.w, pm.h)
        eye.ellipse(ex, ey, rx + 1.2, ry + 1.2, C_EYE)
        eye.ellipse(ex, ey, rx, ry, WHITE)
        if eyes == "happy":                              # ^
            eye.polyline([(ex - 3, ey + 2), (ex - 1, ey - 1), (ex, ey - 1), (ex + 1, ey - 1),
                          (ex + 3, ey + 2)], C_EYE, 2)
        elif eyes == "closed":                           # a lid shut over the ball
            eye.polyline([(ex - 4, ey - 1), (ex - 2, ey + 1), (ex, ey + 2), (ex + 2, ey + 1),
                          (ex + 4, ey - 1)], C_EYE, 2)
        else:
            px = ex + look * 1.5
            eye.ellipse(px, ey + 1, 2.4 if not wide else 1.8, 3 if not wide else 2.2, C_EYE)
            eye.put(px - 1, ey - 1, WHITE)
            if eyes == "half":                           # heavy lids
                eye.paint(lambda x, y, old: C_WIRE if y < ey else None)
                eye.line(ex - 5, ey, ex + 5, ey, C_EYE, 2)
        body.paste(eye)
        by = ey - 12                                      # the brow, thick and expressive
        h = raised.get(brows, 0) - (3 if brows == "skeptic" and s < 0 else 0)
        inner = {"angry": 4, "sad": -4}.get(brows, 0)     # the inner end lower / higher
        outer_x, inner_x = ex - s * 3.8, ex + s * 3.8
        brow = Pixmap(pm.w, pm.h)
        brow.line(outer_x, by + h, inner_x, by + h + inner, C_BROW, 2)
        body.paste(brow.outlined(C_WIRE_L))               # a pale halo: dark brows vanish on dark desktops
    body = lean_rows(body, tilt, pivot)

    if paper:                                             # a sheet of paper to nibble
        sheet = Pixmap(pm.w, pm.h)
        w, h = (0, 6, 9, 12)[paper], (0, 7, 10, 14)[paper]
        sheet.rect(CCX + 12, 58 + COY - h, CCX + 12 + w, 58 + COY, C_PAPER)
        for y in range(58 + COY - h + 2, 58 + COY, 3):
            sheet.line(CCX + 13, y, CCX + 11 + w, y, C_PAPER_L)
        pm.paste(sheet.outlined(C_OUT))
    pm.paste(body, 0, dy)


# ---------------------------------------------------------------------------
# Characters: how to draw each pose, and its animations
# ---------------------------------------------------------------------------
class Character:
    """A drawable character.  ``anims`` maps an animation name to a list of
    ``(pose, milliseconds)``; a pose is a dict for the character's draw function."""

    def __init__(self, key, title, size, scale, render, anims, lines, flips=True,
                 glyph_at=(0, 0), play="chase"):
        self.key, self.title = key, title
        self.w, self.h = size
        self.scale = scale                  # screen pixels per sprite pixel, at "Medium"
        self._render = render
        self.anims = anims
        self.lines = lines                  # what it says, by occasion
        self.flips = flips                  # mirror the picture to face left
        self.glyph_at = glyph_at
        self.play = play                    # "chase" the pointer, or "dance"
        self._cache = {}

    def pose_for(self, anim, t, facing):
        """The pose ``t`` milliseconds into ``anim``."""
        frames = self.anims.get(anim) or self.anims["idle"]
        total = sum(ms for _, ms in frames)
        t = t % total
        for pose, ms in frames:
            if t < ms:
                break
            t -= ms
        pose = dict(pose)
        if not self.flips:                  # front view: lean toward where it is going
            if "forward" in pose:
                pose["tilt"] = pose.pop("forward") * facing
            else:
                pose.setdefault("tilt", facing)
        return pose

    def draw(self, pose, facing=1):
        key = (tuple(sorted(pose.items())), facing if self.flips else 1)
        pm = self._cache.get(key)
        if pm is None:
            pm = Pixmap(self.w, self.h)
            kw = {k: v for k, v in pose.items() if k not in ("glyph", "gx", "gy", "kind")}
            self._render(pm, pose.get("kind"), kw)
            if pose.get("glyph"):
                draw_glyph(pm, pose["glyph"], pose.get("gx", self.glyph_at[0]),
                           pose.get("gy", self.glyph_at[1]), self.outline)
            if self.flips and facing < 0:
                pm = pm.flipped()
            self._cache[key] = pm
        return pm

    outline = K_OUT


def _kitten_render(pm, kind, kw):
    {"side": kitten_side, "sit": kitten_sit, "sleep": kitten_sleep,
     "dangle": kitten_dangle}[kind or "sit"](pm, **kw)


def _girl_render(pm, kind, kw):
    girl(pm, **kw)


def _germ_render(pm, kind, kw):
    germy(pm, **kw)


def _gorilla_render(pm, kind, kw):
    gorilla(pm, **kw)


def _clip_render(pm, kind, kw):
    clippo(pm, **kw)


def _toast_render(pm, kind, kw):
    toast(pm, **kw)


def _walk(n, ms, **kw):
    return [({"kind": "side", "t": i / n, "bob": i % 2, **kw}, ms) for i in range(n)]


def _sit(ms, **kw):
    return ({"kind": "sit", **kw}, ms)


KITTEN_ANIMS = {
    "idle": [_sit(1500), _sit(700, tail=3), _sit(130, eyes="closed"), _sit(900, tail=-2),
             _sit(1200), _sit(130, eyes="closed")],
    "rest": [_sit(1600, eyes="half"), _sit(1200, eyes="closed", tail=2), _sit(900, eyes="half")],
    "walk": _walk(4, 110),
    "run": _walk(4, 65, tail=3),
    "fidget": [_sit(220, eyes="closed", paw=(36, 23)), _sit(220, eyes="closed", paw=(36, 19)),
               _sit(220, eyes="closed", paw=(37, 22)), _sit(220, eyes="happy", paw=(36, 19))],
    "wave": [_sit(260, eyes="happy", paw=(39, 12)), _sit(260, eyes="happy", paw=(41, 14))],
    "yawn": [_sit(500, eyes="half"), _sit(900, eyes="closed", mouth="open"),
             _sit(700, eyes="closed", mouth="open", bob=1), _sit(500, eyes="half", mouth="flat")],
    "jump": [({"kind": "side", "legs": ((-1, 0), (1, 0), (-1, 0), (1, 0)), "bob": 3,
               "mouth": "flat"}, 220),
             ({"kind": "side", "rise": 7, "legs": ((6, 3), (-6, 3), (5, 3), (-5, 3)),
               "eyes": "wide", "tail": 3}, 160),
             ({"kind": "side", "rise": 9, "legs": ((6, 3), (-6, 3), (5, 3), (-5, 3)),
               "eyes": "happy", "tail": 3}, 160),
             ({"kind": "side", "rise": 4, "legs": ((4, 1), (-4, 1), (3, 1), (-3, 1)),
               "eyes": "wide", "tail": -2}, 160),
             ({"kind": "side", "legs": ((-1, 0), (1, 0), (-1, 0), (1, 0)), "bob": 2}, 140)],
    "sleep": [({"kind": "sleep", "glyph": "z", "gx": 46, "gy": 6}, 1000),
              ({"kind": "sleep", "breath": 1, "tail": 1, "glyph": "z", "gx": 47, "gy": 2}, 1000)],
    "show": [({"kind": "side", "legs": ((7, 0), (-7, 0), (6, 0), (-6, 0)), "bob": 3,
               "eyes": "closed", "mouth": "open"}, 800),
             _sit(300, eyes="happy"), _sit(300, eyes="happy", tail=3), _sit(300, eyes="happy")],
    "happy": [_sit(300, eyes="happy", glyph="heart", gx=45, gy=3, bob=1),
              _sit(300, eyes="happy", glyph="heart", gx=46, gy=0, tail=2)],
    "munch": [_sit(180, eyes="happy", mouth="open"), _sit(180, eyes="happy")],
    "dangle": [({"kind": "dangle", "swing": -2}, 350), ({"kind": "dangle", "swing": 2}, 350)],
    "alert": [_sit(200, eyes="wide", mouth="open", glyph="!", gx=47, gy=4),
              _sit(200, eyes="wide", mouth="open", glyph="!", gx=47, gy=4, tail=3, bob=1)],
}


def _g(ms, **kw):
    return (kw, ms)


_WALK_ARMS = (("back", "fwd"), ("down", "down"), ("fwd", "back"), ("down", "down"))
_WALK_LIFT = ((3, 0), (0, 0), (0, 3), (0, 0))
_WALK_STEP = ((-1, 1), (0, 0), (1, -1), (0, 0))


def _girl_walk(ms, run=False):
    return [_g(ms, arms=_WALK_ARMS[i], lift=_WALK_LIFT[i], step=_WALK_STEP[i],
               dy=(1 if i % 2 else 0) * (2 if run else 1), sway=(1, 0, -1, 0)[i] * (2 if run else 1),
               mouth="open" if run else "smile") for i in range(4)]


_SIT = dict(dy=10, legs="sit", arms=("hug", "hug"))
GIRL_ANIMS = {
    "idle": [_g(1800), _g(120, eyes="closed"), _g(1500, arms=("hip", "hip")),
             _g(120, eyes="closed", arms=("hip", "hip")), _g(1200, tilt=1, sway=1),
             _g(120, eyes="closed", tilt=1, sway=1)],
    "rest": [_g(1700, **_SIT), _g(130, eyes="closed", **_SIT), _g(1300, tilt=1, sway=1, **_SIT)],
    "walk": _girl_walk(130),
    "run": _girl_walk(80, run=True),
    "fidget": [_g(900, arms=("down", "chin"), glyph="?"),
               _g(140, arms=("down", "chin"), eyes="closed", glyph="?"),
               _g(900, arms=("down", "chin"), tilt=2, glyph="?"),
               _g(900, arms=("down", "chin"), tilt=-2, glyph="?")],
    "wave": [_g(260, arms=("down", "wave"), eyes="happy", mouth="open"),
             _g(260, arms=("down", "up"), eyes="happy", mouth="open")],
    "yawn": [_g(900, eyes="closed", mouth="open", arms=("down", "chin")),
             _g(700, eyes="closed", mouth="flat", arms=("down", "down"), tilt=1)],
    "jump": [_g(220, dy=3, arms=("back", "back"), eyes="closed"),
             _g(180, dy=-6, lift=(6, 6), arms=("up", "up"), eyes="happy", mouth="open"),
             _g(160, dy=-9, lift=(6, 6), arms=("up", "up"), eyes="happy", mouth="open", sway=2),
             _g(160, dy=-4, lift=(5, 5), arms=("out", "out"), eyes="happy", sway=-2),
             _g(140, dy=2, arms=("back", "back"))],
    "sleep": [_g(1000, eyes="closed", mouth="flat", glyph="z", gx=40, gy=6, **_SIT),
              _g(1000, eyes="closed", mouth="flat", glyph="z", gx=41, gy=2, tilt=1, sway=1, **_SIT)],
    "show": [_g(230, arms=("up", "hip"), dx=-1, sway=2, eyes="happy", mouth="open"),
             _g(230, arms=("hip", "up"), dx=1, sway=-2, eyes="happy", mouth="open"),
             _g(230, arms=("up", "up"), eyes="happy", glyph="note", gx=40, gy=2),
             _g(230, arms=("hip", "hip"), dx=-1, sway=2, eyes="happy", mouth="open"),
             _g(230, arms=("hip", "up"), dx=1, sway=-2, eyes="happy", mouth="open"),
             _g(230, arms=("up", "up"), eyes="happy", glyph="note", gx=40, gy=2)],
    "happy": [_g(300, arms=("hip", "hip"), eyes="happy", mouth="open", glyph="heart", gx=40, gy=2),
              _g(300, arms=("up", "up"), eyes="happy", dy=-1, glyph="heart", gx=41, gy=0)],
    "munch": [_g(200, arms=("chin", "chin"), eyes="happy", mouth="open"),
              _g(200, arms=("chin", "chin"), eyes="happy")],
    "dangle": [_g(300, arms=("out", "out"), eyes="wide", mouth="open", lift=(2, 0), step=(-1, 1)),
               _g(300, arms=("out", "out"), eyes="wide", mouth="open", lift=(0, 2), step=(1, -1))],
    "alert": [_g(220, arms=("up", "wave"), eyes="wide", mouth="open", glyph="!", gx=42, gy=3),
              _g(220, arms=("wave", "up"), eyes="wide", mouth="open", glyph="!", gx=42, gy=3)],
}

KITTEN_LINES = {
    "idle": ["Mew!", "Prrr...", "Mrrp?", "Is it dinner time?", "I'm watching your cursor.",
             "Did you save your work? Mew.", "Nice day for a nap.", "Mrow."],
    "pet": ["Purr purr purr...", "Mrrr!", "More pets please!", "Right behind the ears!"],
    "treat": ["Nom nom nom!", "Tuna?!", "Yum!"],
    "wake": ["Mrrow?", "...five more minutes."],
    "pickup": ["Mew?!", "Put me down!", "Wheee?"],
    "drop": ["Mrrp.", "I meant to do that.", "This is my spot now."],
    "play": ["Is that a pointer? Pounce!", "Chase!"],
    "bye": ["Bye bye! Mew!"],
    "tell": ["Cats sleep around 13 to 16 hours a day. I'm just getting started.",
             "A group of kittens is called a kindle.",
             "A cat's purr is about 25 to 150 vibrations a second.",
             "Tip: Ctrl-S (or Cmd-S) saves your work. Do it now. Mew."],
}
GIRL_LINES = {
    "idle": ["Hi hi! Let's do our best today!", "Hehe~", "Did you drink some water?",
             "Ooh, what are you working on?", "Ganbatte!", "Don't forget to stretch!",
             "I'll be right here if you need me.", "Nice work so far!"],
    "pet": ["Eh? Hehe, that tickles!", "Kyaa~!", "You're so nice!", "Again, again!"],
    "treat": ["Ooh, sweets! Thank you!", "Itadakimasu!", "Mmm, delicious!"],
    "wake": ["Mmm... oh! I wasn't sleeping!", "Huh? Ah, good morning!"],
    "pickup": ["Wah! Put me down!", "Eeek, my skirt!", "Whoaaa!"],
    "drop": ["Phew. Nice view from here.", "I'll stay right here, okay?"],
    "play": ["Let's dance!", "One, two, three, go!"],
    "bye": ["See you later! Bye bye!"],
    "tell": ["Take a break! Look at something far away for 20 seconds.",
             "You're doing better than you think.",
             "Tip: Ctrl-S (or Cmd-S) saves your work. Do it now, okay?",
             "Octopuses have three hearts. Isn't that amazing?"],
}


def _t(ms, **kw):
    return (kw, ms)


_T_LIFT = ((3, 0), (0, 0), (0, 3), (0, 0))
_T_STEP = ((-1, 1), (0, 0), (1, -1), (0, 0))
_T_ARMS = (("out", "down"), ("down", "down"), ("down", "out"), ("down", "down"))


def _toast_walk(ms, lean, run=False):
    return [_t(ms, lift=_T_LIFT[i], step=_T_STEP[i], arms=_T_ARMS[i], forward=lean,
               dy=-1 if i % 2 == 0 else 0, mouth="grin" if run else "smile") for i in range(4)]


TOAST_ANIMS = {
    "idle": [_t(1500), _t(120, eyes="closed"), _t(1200, tilt=1), _t(700, look=-1),
             _t(700, look=1), _t(120, eyes="closed")],
    "rest": [_t(1600, eyes="half", steam=1), _t(1200, eyes="closed", steam=2, mouth="flat"),
             _t(900, eyes="half", steam=1)],
    "walk": _toast_walk(130, 1),
    "run": _toast_walk(80, 3, run=True),
    "fidget": [_t(900, look=-1, glyph="?"), _t(140, eyes="closed", glyph="?"),
               _t(900, look=1, glyph="?"), _t(900, look=0, tilt=2, glyph="?")],
    "wave": [_t(260, arms=("down", "wave"), eyes="happy", mouth="open"),
             _t(260, arms=("down", "up"), eyes="happy", mouth="open")],
    "yawn": [_t(900, eyes="closed", mouth="open", arms=("down", "mouth")),
             _t(700, eyes="closed", mouth="flat", tilt=1)],
    "jump": [_t(220, dy=3, eyes="closed", arms=("hip", "hip")),
             _t(180, dy=-8, lift=(5, 5), arms=("up", "up"), eyes="happy", mouth="open"),
             _t(160, dy=-10, lift=(5, 5), arms=("up", "up"), eyes="happy", mouth="open", tilt=2),
             _t(160, dy=-4, lift=(3, 3), arms=("out", "out"), eyes="happy", tilt=-2),
             _t(140, dy=2, arms=("hip", "hip"))],
    "sleep": [_t(1000, eyes="closed", mouth="flat", tilt=4, dy=2, steam=1, glyph="z", gx=42, gy=8),
              _t(1000, eyes="closed", mouth="flat", tilt=5, dy=2, steam=2, glyph="z", gx=43, gy=3)],
    "show": [_t(230, tilt=5, arms=("up", "up"), eyes="happy", mouth="open"),
             _t(230, tilt=-5, arms=("up", "up"), eyes="happy", mouth="open"),
             _t(230, tilt=5, arms=("hip", "up"), eyes="happy", mouth="grin", dy=-3),
             _t(230, tilt=-5, arms=("up", "hip"), eyes="happy", mouth="grin", dy=-3, glyph="note",
                gx=42, gy=3)],
    "happy": [_t(300, eyes="happy", mouth="open", butter=True, arms=("hip", "hip"), glyph="heart",
                 gx=42, gy=3),
              _t(300, eyes="happy", butter=True, arms=("up", "up"), dy=-2, glyph="heart", gx=43,
                 gy=1)],
    "munch": [_t(200, eyes="happy", mouth="open", butter=True, arms=("mouth", "mouth")),
              _t(200, eyes="happy", butter=True, arms=("mouth", "mouth"))],
    "dangle": [_t(300, eyes="wide", mouth="open", arms=("up", "up"), lift=(2, 0), step=(-1, 1),
                  tilt=1),
               _t(300, eyes="wide", mouth="open", arms=("up", "up"), lift=(0, 2), step=(1, -1),
                  tilt=-1)],
    "alert": [_t(220, eyes="wide", mouth="open", arms=("up", "wave"), glyph="!", gx=43, gy=4),
              _t(220, eyes="wide", mouth="open", arms=("wave", "up"), glyph="!", gx=43, gy=4)],
}

TOAST_LINES = {
    "idle": ["Warm. Crispy. Content.", "Is that butter I smell?", "I'm toast! In a good way.",
             "Please keep me away from the toaster.", "Crumbs are just love that fell off.",
             "Jam later? Just asking.", "Did you have breakfast?", "Stay crispy!"],
    "pet": ["Aww, you're warm too!", "Hehe, careful with the crust!", "Pats make me toastier!",
            "Again, again!"],
    "treat": ["Butter! Yes yes yes!", "Jam time!", "Marmalade?! You shouldn't have!"],
    "wake": ["Was I... toasting?", "Mmm, five more minutes of warmth."],
    "pickup": ["Not butter-side down!!", "Eek! Mind the crust!", "Whoaaa, I'm airborne!"],
    "drop": ["Phew. Still crispy.", "Landed butter-side up!", "This is my spot now."],
    "play": ["Let's get toasty!", "Pop! Pop! Pop!"],
    "bye": ["See you later! Stay crispy!"],
    "tell": ["The word toast comes from Latin tostare, 'to scorch'.",
             "The pop-up toaster was invented around 1919 by Charles Strite.",
             "Tip: Ctrl-S (or Cmd-S) saves your work. Do it now, I'll wait. I'm warm.",
             "Butter melts best on toast that is still warm. Just saying."],
}


def _b(ms, **kw):
    return (kw, ms)


_B_LIFT = ((3, 0), (0, 0), (0, 3), (0, 0))


def _germ_swim(ms, run=False):
    return [_b(ms, phase=i / 4.0, lift=_B_LIFT[i], dy=-1 if i % 2 == 0 else 0,
               ang=4 if run else 0, mouth="grin" if run else "smile") for i in range(4)]


GERM_ANIMS = {
    # flagella wave all the time; the blink is one frame in twelve
    "idle": [_b(160, phase=k / 12.0, eyes="closed" if k == 7 else "open") for k in range(12)],
    "rest": [_b(260, phase=k / 8.0, eyes="half", mouth="smile" if k < 5 else "flat")
             for k in range(8)],
    "walk": _germ_swim(130),
    "run": _germ_swim(70, run=True),
    # run and tumble: the flagella fly apart and the cell spins about
    "fidget": [_b(200, ang=0, spread=1, phase=.1, glyph="?"),
               _b(200, ang=28, spread=1, phase=.4, dy=-3, eyes="wide", glyph="?"),
               _b(200, ang=-30, spread=1, phase=.7, dy=-4, eyes="wide", glyph="?"),
               _b(200, ang=18, spread=1, phase=.2, dy=-2, glyph="?"),
               _b(200, ang=0, spread=.4, phase=.5)],
    "wave": [_b(220, reach=1, phase=k / 4.0, eyes="happy", mouth="open") for k in range(4)],
    "yawn": [_b(900, eyes="closed", mouth="open", grow=1, phase=.1),
             _b(700, eyes="closed", mouth="flat", phase=.5)],
    "jump": [_b(220, dy=2, eyes="closed", lift=(-1, -1)),
             _b(180, dy=-8, lift=(5, 5), spread=.6, ang=-6, eyes="happy", mouth="open", phase=.2),
             _b(160, dy=-10, lift=(5, 5), spread=.8, eyes="happy", mouth="open", phase=.5),
             _b(160, dy=-4, lift=(3, 3), spread=.4, ang=6, eyes="happy", phase=.8),
             _b(140, dy=1)],
    # sleeping as an endospore
    "sleep": [_b(1000, spore=True, eyes="closed", mouth="flat", glyph="z", gx=54, gy=6),
              _b(1000, spore=True, eyes="closed", mouth="flat", dy=1, glyph="z", gx=55, gy=2)],
    # binary fission, every twenty minutes or so (this one is quicker)
    "show": [_b(450), _b(350, grow=2, eyes="happy"), _b(350, grow=4, eyes="happy"),
             _b(450, split=1, eyes="happy"), _b(450, split=2, eyes="happy", mouth="open"),
             _b(900, split=3, eyes="happy", mouth="open", glyph="heart", gx=52, gy=3),
             _b(500, split=3, eyes="happy", mouth="grin", glyph="heart", gx=53, gy=1)],
    "happy": [_b(300, eyes="happy", mouth="open", reach=2, phase=.1, glyph="heart", gx=52, gy=3),
              _b(300, eyes="happy", mouth="open", reach=2, phase=.6, dy=-2, glyph="heart", gx=53,
                 gy=1)],
    "munch": [_b(250, food=3, mouth="open"), _b(250, food=2, mouth="open", phase=.3),
              _b(250, food=1, mouth="grin", eyes="happy", phase=.6), _b(250, eyes="happy",
                                                                       phase=.9)],
    "dangle": [_b(300, ang=22, eyes="wide", mouth="open", spread=1, lift=(3, 0), phase=.2),
               _b(300, ang=-22, eyes="wide", mouth="open", spread=1, lift=(0, 3), phase=.7)],
    "alert": [_b(220, reach=2, eyes="wide", mouth="open", phase=.1, glyph="!", gx=54, gy=4),
              _b(220, reach=2, eyes="wide", mouth="open", phase=.6, glyph="!", gx=54, gy=4)],
}

GERM_LINES = {
    "idle": ["I'm a friendly lab strain, promise!", "Binary fission is my love language.",
             "Is that LB? I smell LB.", "Please don't autoclave me.", "Gram-negative and proud!",
             "Keep me away from the bleach, okay?", "Wash your hands! (Not because of me.)",
             "Swimming in circles: run and tumble!"],
    "pet": ["Aww, my pili are tingling!", "That's pili-ng good!", "Hehe, you're so gentle!",
            "More, please!"],
    "treat": ["Glucose! Yum!", "LB broth?! Thank you!", "Nutrients! My favourite!"],
    "wake": ["Germinating... oh, hello!", "Was I a spore? Good nap."],
    "pickup": ["Careful! Aseptic technique!", "Contamination!!", "Wheee! Aerosol!"],
    "drop": ["Colony established.", "I'll grow here now.", "Nice agar. I mean desktop."],
    "play": ["Chemotaxis! Following the gradient!", "Run and tumble!"],
    "bye": ["See you at the next subculture!"],
    "tell": ["E. coli can divide about every 20 minutes in rich medium at 37 degrees C.",
             "You carry roughly as many bacterial cells as human cells.",
             "To swim, my flagella bundle to run and fly apart to tumble.",
             "Hans Christian Gram devised his stain in 1884.",
             "Tip: Ctrl-S (or Cmd-S) saves your work. Unlike my plasmids, it's reliable."],
}


def _z(ms, **kw):
    return (kw, ms)


_Z_FEET = ((3, 0), (0, 0), (0, 3), (0, 0))
_Z_HANDS = ((0, 4), (0, 0), (4, 0), (0, 0))         # a hand swings forward as the opposite foot lifts


def _gorilla_walk(ms, lean, run=False):
    return [_z(ms, lift=_Z_FEET[i], hlift=_Z_HANDS[i], forward=lean, dy=-1 if i % 2 == 0 else 0,
               mouth="grin" if run else "smile") for i in range(4)]


GORILLA_ANIMS = {
    "idle": [_z(1500), _z(120, eyes="closed"), _z(1200, tilt=1), _z(700, look=-1),
             _z(700, look=1), _z(120, eyes="closed"), _z(900, arms=("down", "scratch"), look=1,
                                                         eyes="half")],
    "rest": [_z(1600, eyes="half"), _z(1200, eyes="closed", mouth="flat"),
             _z(900, eyes="half", tilt=1)],
    "walk": _gorilla_walk(140, 1),
    "run": _gorilla_walk(85, 4, run=True),
    "fidget": [_z(700, arms=("down", "scratch"), look=1, eyes="half", glyph="?"),
               _z(300, arms=("down", "scratch"), look=1, eyes="closed", glyph="?"),
               _z(700, arms=("scratch", "down"), look=-1, eyes="half", glyph="?"),
               _z(300, arms=("scratch", "down"), look=-1, eyes="closed", glyph="?")],
    "wave": [_z(260, arms=("down", "wave"), eyes="happy", mouth="open"),
             _z(260, arms=("down", "up"), eyes="happy", mouth="open")],
    "yawn": [_z(900, arms=("out", "out"), eyes="closed", mouth="open"),
             _z(700, arms=("down", "down"), eyes="closed", mouth="flat", tilt=1)],
    "jump": [_z(220, dy=3, eyes="closed"),
             _z(180, dy=-8, lift=(5, 5), arms=("up", "up"), eyes="happy", mouth="open"),
             _z(160, dy=-10, lift=(5, 5), arms=("up", "up"), eyes="happy", mouth="open", tilt=2),
             _z(160, dy=-4, lift=(3, 3), arms=("out", "out"), eyes="happy", tilt=-2),
             _z(140, dy=2)],
    "sleep": [_z(1000, eyes="closed", mouth="flat", tilt=3, dy=2, glyph="z", gx=46, gy=8),
              _z(1000, eyes="closed", mouth="flat", tilt=4, dy=2, glyph="z", gx=47, gy=3)],
    # chest-thumping
    "show": [_z(200, arms=("thump", "out"), mouth="open", eyes="happy", dy=-1),
             _z(200, arms=("down", "out"), mouth="open", eyes="happy"),
             _z(200, arms=("out", "thump"), mouth="open", eyes="happy", dy=-1),
             _z(200, arms=("out", "down"), mouth="open", eyes="happy"),
             _z(200, arms=("thump", "thump"), mouth="grin", eyes="happy", dy=-2, glyph="note",
                gx=47, gy=3),
             _z(200, arms=("down", "down"), mouth="grin", eyes="happy")],
    "happy": [_z(300, arms=("up", "up"), eyes="happy", mouth="grin", glyph="heart", gx=46, gy=2),
              _z(300, arms=("out", "out"), eyes="happy", mouth="open", dy=-2, glyph="heart",
                 gx=47, gy=0)],
    "munch": [_z(250, arms=("mouth", "mouth"), banana=3, eyes="happy"),
              _z(250, arms=("mouth", "mouth"), banana=2, eyes="happy", mouth="open"),
              _z(250, arms=("mouth", "mouth"), banana=1, eyes="happy", mouth="grin"),
              _z(250, arms=("down", "down"), eyes="happy", mouth="grin")],
    "dangle": [_z(300, arms=("up", "up"), eyes="wide", mouth="open", lift=(2, 0), tilt=1),
               _z(300, arms=("up", "up"), eyes="wide", mouth="open", lift=(0, 2), tilt=-1)],
    "alert": [_z(220, arms=("up", "wave"), eyes="wide", mouth="open", glyph="!", gx=47, gy=4),
              _z(220, arms=("wave", "up"), eyes="wide", mouth="open", glyph="!", gx=47, gy=4)],
}

# He is, as the badge says, benign: the lines make a point of it.
GORILLA_LINES = {
    "idle": ["Hi! I'm Bonzo. Unlike a certain other purple gorilla, I'm benign.",
             "No toolbars. No pop-ups. No funny business.",
             "I don't track you. I barely track my own bananas.",
             "This program doesn't phone home. It doesn't even know the number.",
             "I won't change your homepage. Promise.",
             "You can read every line of me. I have nothing to hide!",
             "No ads, no 'click here to win', no upsells. Just a gorilla.",
             "No fake 'your IP address is being broadcast' alerts here. Ever.",
             "I never sold your email address. I don't know your email address!",
             "Ooh ooh ahh ahh! (That's the whole payload.)",
             "I'm a purple gorilla, not a security risk.",
             "My only startup item is saying hi.",
             "I do tell jokes and facts, like the original. Only when you ask, though!",
             "I won't reset your browser homepage. I don't even know what a homepage is."],
    "pet": ["Ooh ooh! That tickles!", "Banana-level happiness!",
            "Keep petting. This is not a trap.", "Ahh ahh! Again!"],
    "treat": ["Banana! Thank you!", "A banana! I'd scan it for malware, but it's a banana.",
              "Nom nom! No strings attached!"],
    "wake": ["Ooh? I was just resting. Not scanning anything!",
             "Five more minutes... and no, I'm not phoning home."],
    "pickup": ["Hey! I'm not a toolbar!", "Whoa! Ooh ooh!", "Put me down gently! I'm benign!"],
    "drop": ["I'll stay right here. I won't pop up anywhere else.",
             "No hidden startup entries, just this spot.", "Nice spot. Thank you!"],
    "play": ["Ooh ooh ahh ahh!", "Chest-thumping time! Benign chest-thumping."],
    "bye": ["Bye! I'll leave nothing behind. Not even a registry key!"],
    "tell": ["The original ran on Microsoft Agent technology and started with Peedy, a green "
             "parrot, as its default character. The gorilla came later, in 2000.",
             "The original purple-gorilla assistant came out in 1999 and was discontinued in "
             "2004. I'm nothing like it. I'm benign!",
             "Consumer Reports called the original spyware in 2002. This one has no network "
             "code at all.",
             "Your reminders are saved in a small file on your own computer, and nowhere else.",
             "Tip: Ctrl-S (or Cmd-S) saves your work. Do it now. I'll guard the bananas.",
             "PC World readers once voted the original one of the most annoying tech products. "
             "I promise to be only mildly annoying."],
}


def _c(ms, **kw):
    return (kw, ms)


def _clip_hop(ms, high, lean):
    heights = (0, high, high + 1, high // 2)
    return [_c(ms, dy=-h, forward=lean, eyes="wide" if h > high else "open",
               brows="up" if h else "neutral") for h in heights]


CLIP_ANIMS = {
    "idle": [_c(1400), _c(120, eyes="closed"), _c(800, brows="up"), _c(700, look=-1),
             _c(700, look=1, brows="skeptic"), _c(900, brows="up", tilt=1, glyph="bulb"),
             _c(120, eyes="closed")],
    "rest": [_c(1500, eyes="half", brows="flat"), _c(1100, eyes="half", brows="sad", tilt=1),
             _c(900, eyes="half", brows="flat")],
    "walk": _clip_hop(120, 4, 1),
    "run": _clip_hop(75, 6, 3),
    # looking about suspiciously
    "fidget": [_c(600, look=-1, brows="skeptic", glyph="?"), _c(250, eyes="closed", glyph="?"),
               _c(600, look=1, brows="skeptic", glyph="?"), _c(700, brows="angry", glyph="?")],
    "wave": [_c(200, tilt=-4, eyes="happy", brows="up"), _c(200, tilt=4, eyes="happy", brows="up")],
    "yawn": [_c(900, eyes="closed", brows="sad", tilt=2, dy=1), _c(700, eyes="half", brows="flat")],
    "jump": [_c(220, dy=2, eyes="closed", brows="flat"),
             _c(180, dy=-9, eyes="wide", brows="up"), _c(160, dy=-11, eyes="wide", brows="up",
                                                         tilt=2),
             _c(160, dy=-5, eyes="open", brows="up", tilt=-2), _c(140, dy=1, brows="flat")],
    "sleep": [_c(1000, eyes="closed", brows="flat", tilt=4, dy=2, glyph="z", gx=44, gy=8),
              _c(1000, eyes="closed", brows="sad", tilt=5, dy=2, glyph="z", gx=45, gy=3)],
    # "It looks like you're writing a letter..."
    "show": [_c(300, brows="up", glyph="bulb", gx=42, gy=2),
             _c(300, brows="up", tilt=2, eyes="happy", glyph="bulb", gx=42, gy=2),
             _c(300, brows="up", tilt=-2, eyes="happy", glyph="bulb", gx=42, gy=2),
             _c(600, brows="skeptic", look=1, glyph="?", gx=42, gy=2)],
    "happy": [_c(300, eyes="happy", brows="up", dy=-2, glyph="heart", gx=43, gy=3),
              _c(300, eyes="happy", brows="up", glyph="heart", gx=44, gy=1)],
    "munch": [_c(250, eyes="happy", brows="up", paper=3), _c(250, eyes="open", brows="up", paper=2),
              _c(250, eyes="happy", brows="up", paper=1), _c(250, eyes="happy", brows="neutral")],
    "dangle": [_c(300, eyes="wide", brows="up", tilt=3), _c(300, eyes="wide", brows="up", tilt=-3)],
    "alert": [_c(220, eyes="wide", brows="up", tilt=-2, glyph="!", gx=44, gy=4),
              _c(220, eyes="wide", brows="up", tilt=2, glyph="!", gx=44, gy=4)],
}

# He is a paperclip with opinions, and he is not called Clippy.
CLIP_LINES = {
    "idle": ["It looks like you're working on something. Would you like help?",
             "It looks like you're writing a letter. Would you like help writing a letter?",
             "It's Clippo! Not Clippy! Why does nobody ever listen?",
             "Even the original wasn't called Clippy, you know. It was Clippit. We paperclips "
             "get mislabelled a lot.",
             "Everyone calls me Clippy. It's Clippo. I've said this before. Many times.",
             "I've been told I'm annoying. I find that hurtful, and also fair.",
             "Have you tried turning it off and on again?",
             "Need a hand? I don't have hands. But I have ideas!",
             "Would you like to see a tip? Of course you would.",
             "I'm a paperclip. I hold things together. Mostly your attention.",
             "Do you want to disable me? Don't answer that.",
             "There's a gorilla on this desktop who keeps saying he's benign. I'm merely "
             "helpful. It's worse.",
             "I was going to offer a tip, but you look busy. ...Here's a tip anyway."],
    "pet": ["Careful, I bend!", "Ooh, a pat. Do that again.", "You're holding me together!",
            "Is this a gesture of gratitude? It looks like it is."],
    "treat": ["Fresh paper! Thank you!", "A binder?! Finally, someone who understands me.",
              "Stationery! You shouldn't have!"],
    "wake": ["I wasn't sleeping! I was... idle.", "Did you need help with a letter?"],
    "pickup": ["Careful, I bend!", "Please don't unbend me!", "Put me down! I'm not a lock pick!"],
    "drop": ["Perfect. I'll sit here and offer unsolicited help.",
             "Good spot. I can see everything you're doing. Not in a creepy way."],
    "play": ["Let's play! It looks like you want to play. Would you like help playing?",
             "Hop hop hop!"],
    "bye": ["Goodbye! It looks like you're closing me. Would you like help closing me?"],
    "tell": ["Fun fact: the original Office assistant was never called Clippy. His real name "
             "was Clippit. Popular culture just got it wrong, and now they do it to me too.",
             "Clippit, not Clippy. That was the original's actual name. I'm Clippo, and I "
             "intend to be called Clippo.",
             "The original paperclip debuted in Office 97 and was gone by Office 2007. I "
             "like to think he's just resting.",
             "Tip: Ctrl-S (or Cmd-S) saves your work. It's the one tip you actually need.",
             "A paperclip was never meant to be an assistant. I'd say I exceed expectations."],
}

CHARACTERS = {
    "kitten": Character("kitten", "Stripes", (56, 42), 3, _kitten_render, KITTEN_ANIMS,
                        KITTEN_LINES, flips=True, glyph_at=(46, 3), play="chase"),
    "girl": Character("girl", "Kana", (48, 80), 2, _girl_render, GIRL_ANIMS,
                      GIRL_LINES, flips=False, glyph_at=(40, 2), play="dance"),
}
CHARACTERS["toast"] = Character("toast", "Toasty", (52, 62), 3, _toast_render, TOAST_ANIMS,
                                TOAST_LINES, flips=False, glyph_at=(43, 3), play="dance")
CHARACTERS["germ"] = Character("germ", "Germy", (64, 44), 3, _germ_render, GERM_ANIMS,
                               GERM_LINES, flips=True, glyph_at=(54, 3), play="chase")
CHARACTERS["gorilla"] = Character("gorilla", "Bonzo", (56, 64), 3, _gorilla_render, GORILLA_ANIMS,
                                  GORILLA_LINES, flips=False, glyph_at=(47, 3), play="dance")
CHARACTERS["clip"] = Character("clip", "Clippo", (52, 62), 3, _clip_render, CLIP_ANIMS,
                               CLIP_LINES, flips=False, glyph_at=(44, 3), play="dance")
CHARACTERS["girl"].outline = G_OUT
CHARACTERS["clip"].outline = C_OUT
CHARACTERS["gorilla"].outline = Z_OUT
CHARACTERS["germ"].outline = B_OUT
CHARACTERS["toast"].outline = T_OUT


# ---------------------------------------------------------------------------
# The brain (no Tk): what the character is doing, and where
# ---------------------------------------------------------------------------
FOREVER = float("inf")
# state: (shortest, longest) milliseconds; None = play the animation once
DURATIONS = {"idle": (2500, 6000), "rest": (4000, 9000), "walk": (2500, 7500),
             "run": (1200, 3000), "fidget": (2500, 5000), "wave": (1800, 3200),
             "yawn": (2400, 3200), "jump": None, "show": (3000, 5000),
             "sleep": (25000, 70000), "happy": (1800, 2600), "munch": (2600, 3500)}
WEIGHTS = {"idle": 16, "walk": 34, "run": 6, "fidget": 14, "wave": 6, "yawn": 6, "jump": 6,
           "show": 8, "rest": 8}
SPEEDS = {"walk": 14, "run": 44}            # screen pixels a second, per sprite pixel of scale
FOLLOWING = ("idle", "walk", "run", "fidget", "rest", "wave", "show", "yawn")


def clamp(v, lo, hi):
    return max(lo, min(hi, v))


class Brain:
    """Decides what the character does next.  Call ``tick(ms)`` often; read
    ``frame()`` for the picture, ``x`` and ``top`` for where it is, ``speech``
    for what it is saying."""

    def __init__(self, char, scale, screen, floor=None, x=None, rng=None, margin=None):
        self.char, self.scale = char, scale
        self.w, self.h = char.w * scale, char.h * scale
        self.sw, self.sh = screen
        self.rng = rng or random.Random()
        self.margin = margin if margin is not None else (78 if sys.platform == "darwin" else 48)
        self.floor = self.fit_floor(floor if floor is not None else self.default_floor())
        self.x = clamp(x if x is not None else self.rng.uniform(0, max(0, self.sw - self.w)),
                       0, max(0, self.sw - self.w))
        self.facing = self.rng.choice((-1, 1))
        self.follow = False                 # trail the pointer (menu switch)
        self.follow_left = 0                # ... or for a while (Play)
        self.chatty = True
        self.speech = None                  # dict: text, left (ms), sticky
        self.chat_gap = self.rng.randint(8000, 20000)
        self.since_touch = 0                # ms since anyone petted or fed it
        self.held, self.held_top = False, 0
        self.pets = 0
        self.state, self.t, self.dur = "idle", 0, 0
        self.enter("idle")

    # geometry ----------------------------------------------------------------
    def default_floor(self):
        return self.sh - self.margin

    def fit_floor(self, floor):
        return int(clamp(floor, self.h + 24, self.sh))

    @property
    def top(self):
        return self.held_top if self.held else self.floor - self.h

    @property
    def right_edge(self):
        return max(0, self.sw - self.w)

    # states --------------------------------------------------------------------
    def anim_length(self, state):
        return sum(ms for _, ms in self.char.anims.get(state) or self.char.anims["idle"])

    def enter(self, state, dur=None):
        self.state, self.t = state, 0
        if dur is None:
            span = DURATIONS.get(state, (2000, 4000))
            dur = self.anim_length(state) if span is None else self.rng.randint(*span)
        self.dur = dur
        if state in ("walk", "run"):
            if self.x < self.right_edge * .12:
                self.facing = 1
            elif self.x > self.right_edge * .88:
                self.facing = -1
            else:
                self.facing = self.rng.choice((-1, 1))

    def following(self):
        return self.follow or self.follow_left > 0

    def say(self, text, ms=None, sticky=False):
        self.speech = {"text": text, "left": ms or 2200 + 55 * len(text), "sticky": sticky}

    def remark(self, occasion, chance=1.0, ms=None):
        lines = self.char.lines.get(occasion)
        if lines and self.rng.random() < chance:
            self.say(self.rng.choice(lines), ms)

    def next_state(self):
        prev = self.state
        if self.following():
            return "idle"
        if prev == "yawn":
            return "sleep" if self.rng.random() < .5 else "idle"
        if prev in ("sleep", "jump", "happy", "alert"):
            return "idle"
        if prev == "munch":
            return "happy"
        weights = dict(WEIGHTS)
        if prev != "idle":
            weights.pop(prev, None)
            weights["idle"] = 30
        if self.since_touch > 180000:               # lonely: gets sleepy
            weights["yawn"] *= 4
        names = [n for n in weights if n in self.char.anims]
        pick = self.rng.random() * sum(weights[n] for n in names)
        for n in names:
            pick -= weights[n]
            if pick <= 0:
                return n
        return "idle"

    # time ------------------------------------------------------------------------
    def tick(self, ms, pointer=None):
        """Move on ``ms`` milliseconds.  ``pointer`` is (x, y) on screen, if known."""
        self.since_touch += ms
        self.chat_gap -= ms
        if self.follow_left > 0:
            self.follow_left -= ms
        sp = self.speech
        if sp and not sp["sticky"]:
            sp["left"] -= ms
            if sp["left"] <= 0:
                self.speech = None
        if self.held:
            return
        self.t += ms
        if self.state == "alert" and self.dur == FOREVER:
            return
        if self.state in FOLLOWING and self.following() and pointer is not None:
            self.chase(pointer, ms)
        elif self.state in ("walk", "run"):
            self.step(ms)
        if self.t >= self.dur and self.state != "dangle":
            self.enter(self.next_state())
            if (self.chatty and self.speech is None and self.chat_gap <= 0
                    and self.state in ("idle", "walk", "wave", "fidget")):
                self.remark("idle", .5)
                self.chat_gap = self.rng.randint(30000, 90000)

    def step(self, ms):
        speed = SPEEDS[self.state] * self.scale
        self.x += self.facing * speed * ms / 1000.0
        if self.x <= 0 or self.x >= self.right_edge:
            self.x = clamp(self.x, 0, self.right_edge)
            self.facing = -self.facing

    def chase(self, pointer, ms):
        gap = pointer[0] - self.w / 2.0 - self.x
        near = abs(gap) < self.w * (0.5 if self.state in ("walk", "run") else 1.0)
        if near:
            if self.state in ("walk", "run"):
                self.enter("idle", 1500)
            self.facing = 1 if gap > 0 else -1
            return
        self.facing = 1 if gap > 0 else -1
        want = "run" if abs(gap) > self.w * 4 else "walk"
        if self.state != want:
            keep = self.facing
            self.enter(want, FOREVER)
            self.facing = keep
        self.dur = FOREVER
        self.step(ms)

    # things that happen to it ------------------------------------------------------
    @property
    def wants_pointer(self):
        return self.following() and self.state in FOLLOWING

    def touched(self):
        self.since_touch = 0

    def pet(self):
        self.touched()
        self.pets += 1
        if self.state == "sleep":
            self.remark("wake", 1.0)
        else:
            self.remark("pet", 1.0, 3000)
        self.enter("happy")

    def feed(self):
        self.touched()
        self.remark("treat", 1.0, 3500)
        self.enter("munch")

    def play(self):
        self.touched()
        self.remark("play", 1.0, 3000)
        if self.char.play == "dance":
            self.enter("show", 7000)
        else:
            self.follow_left = 12000
            if self.state in ("sleep", "dangle"):
                self.enter("idle")

    def sleep_now(self):
        self.speech = None
        self.enter("sleep")

    def pick_up(self):
        self.touched()
        self.held, self.held_top = True, self.floor - self.h
        self.enter("dangle", FOREVER)
        self.remark("pickup", .6, 2500)

    def hold_at(self, x, top):
        self.x = clamp(x, -self.w // 2, self.sw - self.w // 2)
        self.held_top = int(clamp(top, 0, self.sh - self.h // 2))

    def drop(self, x, top):
        """Put it down with its top at ``top``: that line is its floor now."""
        self.held = False
        self.x = clamp(x, 0, self.right_edge)
        self.floor = self.fit_floor(top + self.h)
        self.enter("jump")
        self.remark("drop", .5, 2500)

    def reset_floor(self):
        self.floor = self.fit_floor(self.default_floor())
        self.enter("jump")

    def alert(self, text, sticky=True, ms=7000):
        """Get attention: bounce and say ``text`` until it is clicked (sticky)."""
        self.held = False
        self.enter("alert", FOREVER if sticky else ms)
        self.say(text, ms, sticky)

    def dismiss(self):
        if self.state == "alert":
            self.speech = None
            self.touched()
            self.enter("happy")

    # picture -----------------------------------------------------------------------
    def frame(self):
        """(pose, facing) for now."""
        return self.char.pose_for(self.state, self.t, self.facing), self.facing

    def pixmap(self):
        pose, facing = self.frame()
        return self.char.draw(pose, facing)


# ---------------------------------------------------------------------------
# Useful things (no Tk): reminders, Pomodoro, break nudges, the hourly chime
# ---------------------------------------------------------------------------
UNITS = {"h": 3600, "hr": 3600, "hrs": 3600, "hour": 3600, "hours": 3600,
         "m": 60, "min": 60, "mins": 60, "minute": 60, "minutes": 60,
         "s": 1, "sec": 1, "secs": 1, "second": 1, "seconds": 1}
_NUMBER = re.compile(r"\s*(\d+(?:\.\d+)?)\s*(hours?|hrs?|h|minutes?|mins?|m|seconds?|secs?|s)?"
                     r"(?![a-z])", re.I)
_CLOCK = (re.compile(r"(\d{1,2}):(\d{2})\s*(am|pm)?(?![a-z0-9])", re.I),
          re.compile(r"(\d{1,2})()\s*(am|pm)(?![a-z])", re.I))
MAX_AHEAD = 7 * 86400


def format_clock(t=None):
    """"3:42 PM"."""
    return time.strftime("%I:%M %p", time.localtime(t)).lstrip("0")


def format_span(seconds):
    """"1 hour 30 minutes", "10 minutes", "45 seconds"."""
    seconds = int(round(seconds))
    if seconds < 60 or (seconds < 120 and seconds % 60):
        return "%d second%s" % (seconds, "" if seconds == 1 else "s")
    parts = []
    h, rest = divmod(seconds, 3600)
    m = int(round(rest / 60.0))
    if m == 60:
        h, m = h + 1, 0
    if h:
        parts.append("%d hour%s" % (h, "" if h == 1 else "s"))
    if m:
        parts.append("%d minute%s" % (m, "" if m == 1 else "s"))
    return " ".join(parts)


def parse_reminder(text, now=None):
    """Understand "10 stand up", "1h30 call mum", "90s tea", "15:30 meeting",
    "3pm lunch" or "in 5 minutes take it out".  Returns ``(due, message, when)``
    with ``due`` seconds since the epoch; raises ValueError if it can't."""
    now = time.time() if now is None else now
    s = re.sub(r"^\s*(in|at)\s+", "", text or "", flags=re.I).strip()
    if not s:
        raise ValueError("Say when: for example  10 stand up  or  15:30 meeting.")
    for rx in _CLOCK:
        m = rx.match(s)
        if m:
            hour, minute, ampm = int(m.group(1)), int(m.group(2) or 0), (m.group(3) or "").lower()
            if ampm:
                if not 1 <= hour <= 12:
                    raise ValueError("That hour doesn't look right.")
                hour = hour % 12 + (12 if ampm == "pm" else 0)
            if hour > 23 or minute > 59:
                raise ValueError("That time doesn't look right.")
            lt = time.localtime(now)
            due = time.mktime((lt.tm_year, lt.tm_mon, lt.tm_mday, hour, minute, 0, 0, 0, -1))
            if due <= now:
                due = time.mktime((lt.tm_year, lt.tm_mon, lt.tm_mday + 1, hour, minute, 0, 0, 0, -1))
            return due, _message(s[m.end():]), "at " + format_clock(due)
    total, pos, last = 0.0, 0, None
    while True:
        m = _NUMBER.match(s, pos)
        if not m:
            break
        unit = (m.group(2) or "").lower()
        if unit:
            total += float(m.group(1)) * UNITS[unit]
            last, pos = unit[0], m.end()
            continue
        # a bare number: minutes ("10"), or the minutes after hours ("1h30") or
        # the seconds after minutes ("2m30"); it always ends the time part
        bare = {None: 60, "h": 60, "m": 1}.get(last)
        if bare:
            total += float(m.group(1)) * bare
            pos = m.end()
        break
    if pos == 0 or total <= 0:
        raise ValueError("Say when: for example  10 stand up  or  15:30 meeting.")
    if total > MAX_AHEAD:
        raise ValueError("That is too far ahead (a week at most).")
    return now + total, _message(s[pos:]), "in " + format_span(total)


def _message(rest):
    rest = re.sub(r"^[\s:,\-]+", "", rest or "")
    rest = re.sub(r"^(to|that)\s+", "", rest, flags=re.I).strip()
    return rest or "Time's up!"


class Reminders:
    """Reminders still to come, kept in a file so they survive a restart."""

    def __init__(self, path=None):
        self.path = path
        self.items = []                              # [[due, text], ...]
        data = ru.read_json(path, {}) if path else {}
        for it in (data.get("reminders") if isinstance(data, dict) else None) or []:
            try:
                self.items.append([float(it[0]), str(it[1])])
            except (TypeError, ValueError, IndexError, KeyError):
                pass
        self.items.sort()

    def save(self):
        if self.path:
            ru.write_json(self.path, {"reminders": self.items})

    def add(self, due, text):
        self.items.append([due, text])
        self.items.sort()
        self.save()

    def pop_due(self, now):
        due = [t for d, t in self.items if d <= now]
        if due:
            self.items = [i for i in self.items if i[0] > now]
            self.save()
        return due

    def clear(self):
        self.items = []
        self.save()

    def __len__(self):
        return len(self.items)


class Pomodoro:
    """25 minutes of work, a 5 minute break, and a 15 minute one every fourth round."""

    def __init__(self, work=25 * 60, short=5 * 60, long=15 * 60, rounds=4):
        self.work, self.short, self.long, self.rounds = work, short, long, rounds
        self.phase, self.end, self.done = None, 0, 0

    @property
    def active(self):
        return self.phase is not None

    def start(self, now):
        self.done = 0
        self.phase, self.end = "work", now + self.work
        return "Pomodoro started! %s of focus. I'll tell you when it's break time." % format_span(
            self.work)

    def stop(self):
        self.phase = None

    def remaining(self, now):
        return max(0, int(math.ceil(self.end - now))) if self.active else 0

    def label(self, now):
        left = self.remaining(now)
        name = "Focus" if self.phase == "work" else "Break"
        return "%s %d:%02d" % (name, left // 60, left % 60) if self.active else ""

    def tick(self, now):
        """The message for a phase that just ended, else None."""
        if not self.active or now < self.end:
            return None
        if self.phase == "work":
            self.done += 1
            long = self.done % self.rounds == 0
            length = self.long if long else self.short
            self.phase, self.end = "break", now + length
            return "Round %d done! Take a %s break." % (self.done, format_span(length))
        self.phase, self.end = "work", now + self.work
        return "Break's over. Back to it: %s of focus." % format_span(self.work)


NUDGES = ["Rest your eyes: look at something far away for 20 seconds.",
          "Time for a sip of water!",
          "Stretch your shoulders and roll your neck.",
          "Blink a few times. Your eyes will thank you.",
          "Stand up and walk around for a minute.",
          "Sit up straight and unclench your jaw."]


class Nudger:
    """A gentle reminder to look after yourself every ``minutes`` (0 = never)."""

    def __init__(self, minutes=0, now=None, rng=None):
        self.rng = rng or random.Random()
        self.order = []
        self.set_interval(minutes, time.time() if now is None else now)

    def set_interval(self, minutes, now):
        self.minutes = max(0, int(minutes or 0))
        self.next = now + self.minutes * 60 if self.minutes else None

    def tick(self, now):
        if self.next is None or now < self.next:
            return None
        self.next = now + self.minutes * 60
        if not self.order:
            self.order = list(range(len(NUDGES)))
            self.rng.shuffle(self.order)
        return NUDGES[self.order.pop()]


class HourChime:
    """Says what the hour is when it changes, if switched on."""

    def __init__(self, enabled=False, now=None):
        self.enabled = enabled
        self.last = self.stamp(now)

    @staticmethod
    def stamp(now=None):
        lt = time.localtime(now)
        return (lt.tm_year, lt.tm_yday, lt.tm_hour)

    def tick(self, now):
        stamp = self.stamp(now)
        if stamp == self.last:
            return None
        self.last = stamp
        if not self.enabled:
            return None
        hour = time.localtime(now).tm_hour
        if hour == 0:
            return "It's midnight!"
        if hour == 12:
            return "It's noon!"
        return "It's %d o'clock!" % (hour % 12 or 12)


def time_report(now=None):
    lt = time.localtime(now)
    return "It's %s on %s, %s %d." % (format_clock(now), time.strftime("%A", lt),
                                      time.strftime("%B", lt), lt.tm_mday)


# ---------------------------------------------------------------------------
# The windows (Tk): the character, its speech bubble, and the menu
# ---------------------------------------------------------------------------
TICK = 40                                   # milliseconds between frames
SIZES = (("Small", "small", -1), ("Medium", "medium", 0), ("Large", "large", 1))
NUDGE_CHOICES = ((0, "Off"), (20, "Every 20 minutes"), (30, "Every 30 minutes"),
                 (45, "Every 45 minutes"), (60, "Every hour"))
INK, PAPER = "#3a2420", "#fffbe8"


SOLID = False                               # --solid: a plain backdrop, no see-through window


def make_clear(win):
    """Make a borderless window see-through where the system allows it.
    Returns (background colour for Tk, RGB to fill clear pixels with or None)."""
    try:
        if SOLID:
            raise tk.TclError("solid")
        if sys.platform == "darwin":
            try:                                    # no shadow, no title bar
                win.tk.call("::tk::unsupported::MacWindowStyle", "style", win._w, "plain",
                            ("noTitleBar", "noShadow"))
            except tk.TclError:
                pass
            win.wm_attributes("-transparent", True)
            win.configure(bg="systemTransparent")
            return "systemTransparent", None
        if sys.platform.startswith("win"):
            win.wm_attributes("-transparentcolor", "#010203")
            win.configure(bg="#010203")
            return "#010203", (1, 2, 3)
    except tk.TclError:
        pass
    win.configure(bg="#d8dce6")             # no see-through windows here: a plain backdrop
    return "#d8dce6", (0xd8, 0xdc, 0xe6)


def floating(root):
    """A borderless window that stays above the others."""
    win = tk.Toplevel(root)
    win.overrideredirect(True)
    try:
        win.wm_attributes("-topmost", True)
    except tk.TclError:
        pass
    return win


class Bubble:
    """A speech bubble that floats over the character: a plain boxed window
    (no see-through areas needed)."""
    PAD, WRAP = 9, 210

    def __init__(self, root):
        self.root = root
        self.win = self.text = self.placed = None

    def build(self, text, sticky):
        self.hide()
        self.text = text
        self.win = win = floating(self.root)
        win.configure(bg=INK)
        base = tkfont.nametofont("TkDefaultFont").copy()
        base.configure(size=12)
        small = base.copy()
        small.configure(size=9)
        self.fonts = (base, small)
        body = tk.Frame(win, bg=PAPER)
        body.pack(padx=2, pady=2)
        tk.Label(body, text=text, font=base, fg=INK, bg=PAPER, wraplength=self.WRAP,
                 justify="left").pack(padx=self.PAD, pady=(self.PAD, 0 if sticky else self.PAD))
        if sticky:
            tk.Label(body, text="(click the buddy to dismiss)", font=small, fg="#8a6a60",
                     bg=PAPER).pack(padx=self.PAD, pady=(0, self.PAD - 3))
        win.update_idletasks()
        self.bw, self.bh = win.winfo_reqwidth(), win.winfo_reqheight()
        self.placed = None

    def show(self, text, sticky, cx, top, bottom, screen):
        """Show ``text`` over a character centred at ``cx`` whose top is ``top``."""
        if self.win is None or text != self.text:
            self.build(text, sticky)
        sw, sh = screen
        bx = int(clamp(cx - self.bw / 2, 4, max(4, sw - self.bw - 4)))
        by = int(top - self.bh - 4) if top - self.bh - 4 >= 24 else int(bottom + 4)
        if (bx, by) != self.placed:
            self.placed = (bx, by)
            self.win.geometry("+%d+%d" % (bx, max(0, by)))

    def hide(self):
        if self.win is not None:
            try:
                self.win.destroy()
            except tk.TclError:
                pass
        self.win = self.text = self.placed = None


def cfg_int(value, default=0):
    try:
        return int(value)
    except (TypeError, ValueError):
        return default


class TkDisplay:
    """The character in a borderless Tk window (Windows, and X11 with a backdrop).
    Mouse events come from Tk."""
    native = False

    def __init__(self, root, press, motion, release, context):
        self.root = root
        self.images = {}
        self.top = floating(root)
        self.top.title("Desktop Buddy")
        bg, self.clear_rgb = make_clear(self.top)
        # a Label, not a Canvas (a Canvas draws through an off-screen buffer)
        self.label = c = tk.Label(self.top, bg=bg, bd=0, highlightthickness=0, padx=0, pady=0,
                                  cursor="hand2")
        c.pack()
        c.bind("<ButtonPress-1>", lambda e: press(e.x_root, e.y_root))
        c.bind("<B1-Motion>", lambda e: motion(e.x_root, e.y_root))
        c.bind("<ButtonRelease-1>", lambda e: release(e.x_root, e.y_root))
        for seq in ("<ButtonPress-2>", "<ButtonPress-3>", "<Control-ButtonPress-1>"):
            c.bind(seq, lambda e: (context(e.x_root, e.y_root), "break")[1])

    def reset(self):
        self.images = {}

    def show(self, pm, scale):
        img = self.images.get(pm)
        if img is None:
            data = base64.b64encode(pm.png(scale, self.clear_rgb)).decode("ascii")
            img = self.images[pm] = tk.PhotoImage(master=self.root, data=data, format="png")
        self.label.configure(image=img)

    def move(self, x, top, h):
        self.top.geometry("+%d+%d" % (x, top))

    def lift(self):
        self.top.lift()

    def destroy(self):
        self.top.destroy()


class CGPoint(ctypes.Structure):
    _fields_ = [("x", ctypes.c_double), ("y", ctypes.c_double)]


class CGRect(ctypes.Structure):
    _fields_ = [("x", ctypes.c_double), ("y", ctypes.c_double),
                ("w", ctypes.c_double), ("h", ctypes.c_double)]


class CGSize(ctypes.Structure):
    _fields_ = [("w", ctypes.c_double), ("h", ctypes.c_double)]


class CocoaDisplay:
    """The character in a real macOS window, made with AppKit through ctypes.

    Tk's own see-through windows are unreliable on recent macOS / Tk 9 (opaque,
    and they keep traces of earlier frames), so the picture is shown by a
    borderless, clear, shadowless NSWindow instead.  Mouse buttons are read by
    polling (``buttons()``), so Tk never needs to see the window.  Fully clear
    pixels let clicks through to whatever is underneath."""
    native = True

    def __init__(self, root):
        self.root = root
        self.screen_h = root.winfo_screenheight()
        objc = ctypes.cdll.LoadLibrary(ctypes.util.find_library("objc"))
        ctypes.cdll.LoadLibrary(ctypes.util.find_library("AppKit"))
        objc.objc_getClass.restype = ctypes.c_void_p
        objc.objc_getClass.argtypes = [ctypes.c_char_p]
        objc.sel_registerName.restype = ctypes.c_void_p
        objc.sel_registerName.argtypes = [ctypes.c_char_p]
        self.objc = objc
        self.images = {}
        self.size = (0, 0)
        c_void, c_bool, c_ulong = ctypes.c_void_p, ctypes.c_bool, ctypes.c_ulong
        win = self.msg(self.msg(self.cls("NSWindow"), "alloc"),
                       "initWithContentRect:styleMask:backing:defer:",
                       CGRect(0, 0, 10, 10), c_ulong(0), c_ulong(2), c_bool(False),
                       argtypes=[CGRect, c_ulong, c_ulong, c_bool])
        if not win:
            raise OSError("no NSWindow")
        self.win = win
        self.msg(win, "setReleasedWhenClosed:", c_bool(False), argtypes=[c_bool])
        self.msg(win, "setOpaque:", c_bool(False), argtypes=[c_bool])
        self.msg(win, "setBackgroundColor:", self.msg(self.cls("NSColor"), "clearColor"),
                 argtypes=[c_void])
        self.msg(win, "setHasShadow:", c_bool(False), argtypes=[c_bool])
        self.msg(win, "setHidesOnDeactivate:", c_bool(False), argtypes=[c_bool])
        self.msg(win, "setLevel:", ctypes.c_long(3), argtypes=[ctypes.c_long])   # floating
        # on every Space, and over full-screen apps
        self.msg(win, "setCollectionBehavior:", c_ulong((1 << 0) | (1 << 4) | (1 << 8)),
                 argtypes=[c_ulong])
        self.view = self.msg(self.msg(self.cls("NSImageView"), "alloc"), "init")
        self.msg(self.view, "setImageScaling:", c_ulong(1), argtypes=[c_ulong])
        self.msg(win, "setContentView:", self.view, argtypes=[c_void])
        self.msg(win, "orderFrontRegardless")

    # Objective-C plumbing ---------------------------------------------------------
    def cls(self, name):
        return self.objc.objc_getClass(name.encode())

    def msg(self, obj, sel, *args, restype=ctypes.c_void_p, argtypes=()):
        send = self.objc.objc_msgSend
        send.restype = restype
        send.argtypes = [ctypes.c_void_p, ctypes.c_void_p] + list(argtypes)
        return send(obj, self.objc.sel_registerName(sel.encode()), *args)

    # the display ----------------------------------------------------------------------
    def reset(self):
        pass                                          # images are cached per picture

    def image(self, pm, scale):
        img = self.images.get((pm, scale))
        if img is None:
            png = pm.png(scale)
            data = self.msg(self.cls("NSData"), "dataWithBytes:length:", png, ctypes.c_ulong(len(png)),
                            argtypes=[ctypes.c_char_p, ctypes.c_ulong])
            img = self.msg(self.msg(self.cls("NSImage"), "alloc"), "initWithData:", data,
                           argtypes=[ctypes.c_void_p])
            self.images[(pm, scale)] = img
        return img

    def show(self, pm, scale):
        w, h = pm.w * scale, pm.h * scale
        if (w, h) != self.size:
            self.size = (w, h)
            self.msg(self.win, "setContentSize:", CGSize(w, h), argtypes=[CGSize])
        self.msg(self.view, "setImage:", self.image(pm, scale), argtypes=[ctypes.c_void_p])

    def move(self, x, top, h):
        """Put the window's top-left at screen (x, top); Cocoa counts y from the bottom."""
        self.msg(self.win, "setFrameOrigin:", CGPoint(x, self.screen_h - top - h),
                 argtypes=[CGPoint])

    def lift(self):
        self.msg(self.win, "orderFrontRegardless")

    def destroy(self):
        self.msg(self.win, "orderOut:", None, argtypes=[ctypes.c_void_p])
        self.msg(self.win, "close")

    # the mouse ---------------------------------------------------------------------------
    def buttons(self):
        """Bit 0 is the left button, bit 1 the right, bit 2 the middle."""
        return self.msg(self.cls("NSEvent"), "pressedMouseButtons", restype=ctypes.c_ulong)

    def control_down(self):
        return bool(self.msg(self.cls("NSEvent"), "modifierFlags", restype=ctypes.c_ulong)
                    & (1 << 18))


class Buddy:
    """The character on the desktop: owns its window, runs the brain, and
    holds the menu and the useful bits (reminders, Pomodoro, nudges)."""

    def __init__(self, app, character=None):
        cfg = ru.load_config()
        self.app, self.root = app, app.root
        self.sw, self.sh = self.root.winfo_screenwidth(), self.root.winfo_screenheight()
        key = character if character in CHARACTERS else cfg.get("buddy_character")
        self.key = key if key in CHARACTERS else "kitten"
        self.size = {s[1]: s[2] for s in SIZES}.get(cfg.get("buddy_size"), 0)
        self.chatty = bool(cfg.get("buddy_chatty", True))
        self.follow = bool(cfg.get("buddy_follow", False))
        now = time.time()
        self.chime = HourChime(bool(cfg.get("buddy_chime", False)), now)
        self.nudger = Nudger(cfg_int(cfg.get("buddy_nudge")), now)
        self.pomo = Pomodoro()
        self.reminders = Reminders(ru.data_path("buddy.json"))
        self.floor = cfg.get("buddy_floor") if isinstance(cfg.get("buddy_floor"), int) else None
        self.drag = None
        self.shown = None
        self.pos = None
        self.prev_buttons = 0
        self.vars = []                                   # keep the menu's variables alive
        self.closing = False
        self.display = self.make_display()
        self.bubble = Bubble(self.root)
        self.build_brain(greet=True)
        self.last = time.monotonic()
        self.root.after(TICK, self.tick)
        self.root.after(1000, self.watch)

    def make_display(self):
        if sys.platform == "darwin" and not SOLID:
            try:
                return CocoaDisplay(self.root)
            except (OSError, AttributeError, ValueError, TypeError) as err:
                print("desktop buddy: no native window (%s); using Tk" % err, file=sys.stderr)
        return TkDisplay(self.root, self.on_press, self.on_motion, self.on_release,
                         self.on_context)

    # character and size --------------------------------------------------------------
    @property
    def char(self):
        return CHARACTERS[self.key]

    @property
    def scale(self):
        return max(1, self.char.scale + self.size)

    def build_brain(self, greet=False, x=None):
        old = getattr(self, "brain", None)
        self.brain = Brain(self.char, self.scale, (self.sw, self.sh), floor=self.floor, x=x)
        if old is not None:
            self.brain.follow, self.brain.chatty = old.follow, old.chatty
        else:
            self.brain.follow, self.brain.chatty = self.follow, self.chatty
        self.display.reset()
        self.shown = self.pos = None
        if greet:
            self.brain.enter("wave")
            self.brain.remark("idle", 1.0, 3500)
        self.refresh()

    def set_character(self, key):
        if key in CHARACTERS and key != self.key:
            x = self.brain.x
            self.key = key
            ru.save_config(buddy_character=key)
            self.build_brain(greet=True, x=x)

    def set_size(self, step):
        if step != self.size:
            self.size = step
            ru.save_config(buddy_size=[s[1] for s in SIZES if s[2] == step][0])
            self.build_brain(x=self.brain.x)

    # frames ----------------------------------------------------------------------------
    def refresh(self):
        b = self.brain
        pm = b.pixmap()
        if pm is not self.shown:
            self.display.show(pm, self.scale)
            self.shown = pm
            self.pos = None                               # a new size may move the window
        pos = (int(round(b.x)), int(b.top))
        if pos != self.pos:
            self.pos = pos
            self.display.move(pos[0], pos[1], b.h)
        sp = b.speech
        if sp and not self.closing:
            self.bubble.show(sp["text"], sp["sticky"], pos[0] + b.w / 2, pos[1], pos[1] + b.h,
                             (self.sw, self.sh))
        else:
            self.bubble.hide()

    def tick(self):
        if self.closing:
            return
        try:
            now = time.monotonic()
            ms = min(250, int((now - self.last) * 1000))
            self.last = now
            pointer = None
            if self.brain.wants_pointer:
                pointer = (self.root.winfo_pointerx(), self.root.winfo_pointery())
            self.brain.tick(ms, pointer)
            if self.display.native:
                self.poll_mouse()
            self.refresh()
            self.root.after(TICK, self.tick)
        except tk.TclError:
            pass                                          # the app is closing

    # things that need attention ----------------------------------------------------------
    def notify(self, text, sticky=True, ms=9000):
        sp = self.brain.speech
        if sticky and self.brain.state == "alert" and sp and sp["sticky"]:
            text = sp["text"] + "\n" + text
        self.brain.alert(text, sticky, ms)
        try:
            self.root.bell()
        except tk.TclError:
            pass

    def watch(self):
        if self.closing:
            return
        try:
            now = time.time()
            for text in self.reminders.pop_due(now):
                self.notify("Reminder: " + text)
            for text in (self.pomo.tick(now),):
                if text:
                    self.notify(text)
            tip = self.nudger.tick(now)
            if tip:
                self.notify(tip, False, 9000)
            hour = self.chime.tick(now)
            if hour:
                self.notify(hour, False, 6000)
            self.display.lift()
            self.root.after(1000, self.watch)
        except tk.TclError:
            pass

    # the mouse -----------------------------------------------------------------------------
    def poll_mouse(self):
        """Mouse input for the native window: read the buttons and the pointer."""
        buttons = self.display.buttons()
        px, py = self.root.winfo_pointerx(), self.root.winfo_pointery()
        left, was_left = buttons & 1, self.prev_buttons & 1
        if left and not was_left:
            if self.over_character(px, py):
                if self.display.control_down():
                    self.on_context(px, py)
                else:
                    self.on_press(px, py)
        elif left and self.drag:
            self.on_motion(px, py)
        elif was_left and not left and self.drag:
            self.on_release(px, py)
        if buttons & 2 and not self.prev_buttons & 2 and self.over_character(px, py):
            self.on_context(px, py)
        self.prev_buttons = buttons

    def over_character(self, px, py):
        """Is the pointer on a solid pixel of the character?"""
        pm, b = self.shown, self.brain
        if pm is None:
            return False
        return pm.get(int((px - round(b.x)) // self.scale),
                      int((py - int(b.top)) // self.scale)) is not None

    def on_press(self, x, y):
        b = self.brain
        self.drag = dict(x=x, y=y, bx=b.x, bt=b.top, moved=False)

    def on_motion(self, x, y):
        d = self.drag
        if not d:
            return
        dx, dy = x - d["x"], y - d["y"]
        if not d["moved"] and abs(dx) + abs(dy) > 5:
            d["moved"] = True
            self.brain.pick_up()
        if d["moved"]:
            self.brain.hold_at(d["bx"] + dx, d["bt"] + dy)
            self.refresh()

    def on_release(self, x, y):
        d, self.drag = self.drag, None
        if not d:
            return
        b = self.brain
        if d["moved"]:
            b.drop(b.x, b.held_top)
            self.floor = b.floor
            ru.save_config(buddy_floor=self.floor)
        elif b.state == "alert":
            b.dismiss()
        else:
            b.pet()
        self.refresh()

    def on_context(self, x, y):
        self.drag = None
        self.build_menu().popup(self.root, x=x, y=y)

    # the menu ----------------------------------------------------------------------------------
    def var(self, kind, value):
        v = kind(master=self.root, value=value)
        self.vars.append(v)
        return v

    def build_menu(self):
        self.vars = []
        b, now = self.brain, time.time()
        m = ru.RMenu()
        m.add_command("Pet", b.pet)
        m.add_command("Give a Treat", b.feed)
        m.add_command("Play" if self.char.play == "chase" else "Dance", b.play)
        m.add_command("Tell Me Something", lambda: b.remark("tell", 1.0, 7000))
        m.add_separator()
        m.add_command("What Time Is It?", lambda: b.say(time_report(), 5000))
        m.add_command("Remind Me…", self.add_reminder)
        if len(self.reminders):
            m.add_command("Reminders (%d)…" % len(self.reminders), self.show_reminders)
        if self.pomo.active:
            m.add_command("Stop Pomodoro (%s)" % self.pomo.label(now), self.toggle_pomodoro)
        else:
            m.add_command("Start Pomodoro (25 / 5)", self.toggle_pomodoro)
        nudge = ru.RMenu()
        nv = self.var(tk.IntVar, self.nudger.minutes)
        for minutes, label in NUDGE_CHOICES:
            nudge.add_radiobutton(label, nv, minutes, lambda mi=minutes: self.set_nudge(mi))
        m.add_cascade("Rest and Water Nudges", nudge)
        cv = self.var(tk.IntVar, int(self.chime.enabled))
        m.add_checkbutton("Announce the Hour", cv, lambda: self.set_chime(bool(cv.get())))
        m.add_separator()
        fv = self.var(tk.IntVar, int(b.follow))
        m.add_checkbutton("Follow My Mouse", fv, lambda: self.set_follow(bool(fv.get())))
        tv = self.var(tk.IntVar, int(b.chatty))
        m.add_checkbutton("Chatty", tv, lambda: self.set_chatty(bool(tv.get())))
        m.add_command("Take a Nap", b.sleep_now)
        m.add_command("Back to the Bottom", self.to_bottom)
        m.add_separator()
        who = ru.RMenu()
        kv = self.var(tk.StringVar, self.key)
        for key, ch in CHARACTERS.items():
            who.add_radiobutton(ch.title, kv, key, lambda k=key: self.set_character(k))
        m.add_cascade("Character", who)
        size = ru.RMenu()
        sv = self.var(tk.IntVar, self.size)
        for label, _, step in SIZES:
            size.add_radiobutton(label, sv, step, lambda s=step: self.set_size(s))
        m.add_cascade("Size", size)
        m.add_separator()
        m.add_command("Goodbye", self.goodbye)
        return m

    def set_follow(self, on):
        self.follow = self.brain.follow = on
        ru.save_config(buddy_follow=on)
        if on:
            self.brain.remark("play", 1.0, 2500)

    def set_chatty(self, on):
        self.chatty = self.brain.chatty = on
        ru.save_config(buddy_chatty=on)

    def set_chime(self, on):
        self.chime.enabled = on
        ru.save_config(buddy_chime=on)
        self.brain.say("I'll tell you when the hour changes." if on else "OK, quiet on the hour.")

    def set_nudge(self, minutes):
        self.nudger.set_interval(minutes, time.time())
        ru.save_config(buddy_nudge=minutes)
        self.brain.say("I'll nudge you every %d minutes." % minutes if minutes
                       else "OK, no more nudges.")

    def to_bottom(self):
        self.floor = None
        ru.save_config(buddy_floor=None)
        self.brain.floor = self.brain.fit_floor(self.brain.default_floor())
        self.brain.enter("jump")

    def toggle_pomodoro(self):
        if self.pomo.active:
            self.pomo.stop()
            self.brain.say("Pomodoro stopped.")
        else:
            self.brain.say(self.pomo.start(time.time()), 6000)
            self.brain.enter("wave")

    def add_reminder(self):
        text = ru.ask_string("Remind you when, and of what?\n\nFor example:\n"
                             "   10 stand up\n   1h30 call mum\n   15:30 team meeting",
                             title="New Reminder")
        if text is None or not text.strip():
            return
        try:
            due, message, when = parse_reminder(text)
        except ValueError as err:
            ru.alert(str(err), title="New Reminder", icon="caution")
            return
        self.reminders.add(due, message)
        self.brain.say("OK! I'll remind you %s: %s" % (when, message), 5000)
        self.brain.enter("happy")

    def show_reminders(self):
        lines = ["%s   %s" % (format_clock(due), text) for due, text in self.reminders.items]
        if ru.alert("Reminders\n\n" + "\n".join(lines), ("Clear All", "OK"), title="Desktop Buddy",
                    icon="note", default=1, cancel=1) == "Clear All":
            self.reminders.clear()

    def goodbye(self):
        self.brain.held = False
        self.brain.enter("wave")
        self.brain.remark("bye", 1.0, 1500)
        self.refresh()
        self.root.after(1300, self.close)

    def close(self):
        self.closing = True
        self.bubble.hide()
        self.display.destroy()
        self.app.quit()


def main(theme=None, character=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("win95"), icon=ICON)
    app.quit_on_last_close = False
    Buddy(app, character)
    app.mainloop()


if __name__ == "__main__":
    if ru.handle_app_args(sys.argv[1:], __file__, **APP_OPTIONS):
        sys.exit()
    SOLID = "--solid" in sys.argv[1:]
    given = [{"kana": "girl", "stripes": "kitten", "bonzo": "gorilla", "clippo": "clip"}.get(a, a) for a in sys.argv[1:] if not a.startswith("-")]
    main(next((a for a in given if a not in CHARACTERS), None),
         next((a for a in given if a in CHARACTERS), None))
