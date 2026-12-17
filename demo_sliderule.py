#!/usr/bin/env python3
"""RetroUI demo: Slide Rule.

A working Mannheim-style slide rule.  Drag the slide with the mouse to move
it, and drag the hairline cursor (or click anywhere on the body) to move that.
The readings under the hairline are shown below the rule for every scale, to
the three figures you could read off a real one.

Scales:  K (cubes)   A (squares)  |  B   CI   C  on the slide  |  D   L
Turn the slide over for the trig scales  ST   S   T  (sines and tangents of
angles, read against D).

* Multiply: put the 1 of C over the first number on D, move the hairline to
  the second number on C, read the answer on D.
* Divide: hairline on the dividend on D, slide the divisor on C under it,
  read the answer on D at the 1 of C.
* Squares and cubes: hairline on D, read A or K.  Roots: the other way round.
* Logarithms: hairline on D, read L.

"Rule > Set Up Calculation..." places the slide and hairline for you and tells
you what to read, which is the quickest way to learn.  Keys: Left / Right move
the slide (Shift for bigger steps), "," and "." move the hairline.

    python3 demo_sliderule.py [theme]
    python3 demo_sliderule.py --build-app [DIR]     # macOS "Slide Rule.app"
"""

import math
import sys
import tkinter as tk
from collections import namedtuple
from fractions import Fraction as F

import retroui as ru

# app icon: a slide rule
ICON = ru.Icon.pixel_art([
    "................",
    "................",
    ".KKKKKKKKKKKKKK.",
    ".KWKWKWKWKWKWKK.",
    ".KWWWWWWWWWWWWK.",
    ".KKKKKKKKKKKKKK.",
    "..KKKKKKKKKKKKKK",
    "..KWKWKWKWKWKWKK",
    "..KWWWWWWWWWWWWK",
    "..KKKKKKKKKKKKKK",
    ".KKKKKKKKKKKKKK.",
    ".KWKWKWKWKWKWKK.",
    ".KWWWWWWWWWWWWK.",
    ".KKKKKKKKKKKKKK.",
    "................",
    "................",
], {"K": (40, 30, 20), "W": (245, 236, 200)},
    plate=((200, 170, 110), (140, 105, 55)))
APP_OPTIONS = dict(name="Slide Rule", icon=ICON)

log10 = math.log10


# --------------------------------------------------------------------------
# The scales (no Tk here, so it can be tested on its own)
# --------------------------------------------------------------------------
Tick = namedtuple("Tick", "value level label")
# level: 0 major (numbered), 1 half-way mark, 2 fine mark, 3 fine mark with a tiny number


def _multiples(lo, hi, step, inclusive=False):
    """Fractions: the multiples of ``step`` from ``lo`` up to ``hi``."""
    t = math.ceil(lo / step) * step
    while t < hi or (inclusive and t == hi):
        yield t
        t += step


def decade_ticks(plan, decades):
    """Ticks for a scale of ``decades`` decades, from a plan of
    (from, to, step, tiny-number step or None, half-way step) rows."""
    out = []
    for k in range(decades):
        for lo, hi, minor, tiny, half in plan:
            for m in _multiples(lo, hi, minor):
                if m.denominator == 1:
                    level, label = 0, str(int(m))
                elif tiny and m % tiny == 0:
                    level, label = 3, str(int((m - int(m)) * 10 + F(1, 2)))
                elif m % half == 0:
                    level, label = 1, ""
                else:
                    level, label = 2, ""
                out.append(Tick(float(m) * 10 ** k, level, label))
    out.append(Tick(10.0 ** decades, 0, "1"))
    return out


def angle_ticks(plan, labelled):
    """Ticks for an angle scale from rows of (from, to, step, half-way step,
    numbered step); only the numbered values in ``labelled`` get a number."""
    out = []
    for i, (lo, hi, minor, half, major) in enumerate(plan):
        for t in _multiples(lo, hi, minor, inclusive=(i == len(plan) - 1)):
            if t % major == 0:
                level = 0 if float(t) in labelled else 1
                label = ("%g" % float(t)) if level == 0 else ""
            elif t % half == 0:
                level, label = 1, ""
            else:
                level, label = 2, ""
            out.append(Tick(float(t), level, label))
    return out


def linear_ticks():
    out = []
    for m in _multiples(F(0), F(1), F(1, 100), inclusive=True):
        if m % F(1, 10) == 0:
            out.append(Tick(float(m), 0, "0" if m == 0 else ("1" if m == 1 else ".%d" % int(m * 10))))
        elif m % F(1, 20) == 0:
            out.append(Tick(float(m), 1, ""))
        else:
            out.append(Tick(float(m), 2, ""))
    return out


FINE = [(F(1), F(2), F(2, 100), F(1, 10), F(1, 2)), (F(2), F(4), F(5, 100), None, F(1, 2)),
        (F(4), F(10), F(1, 10), None, F(1, 2))]
MEDIUM = [(F(1), F(2), F(5, 100), None, F(1, 2)), (F(2), F(5), F(1, 10), None, F(1, 2)),
          (F(5), F(10), F(2, 10), None, F(1))]
COARSE = [(F(1), F(3), F(1, 10), None, F(1, 2)), (F(3), F(6), F(2, 10), None, F(1)),
          (F(6), F(10), F(5, 10), None, F(1))]

S_LABELS = {6.0, 7.0, 8.0, 9.0, 10.0, 15.0, 20.0, 25.0, 30.0, 40.0, 50.0, 60.0, 70.0, 80.0, 90.0}
T_LABELS = {6.0, 7.0, 8.0, 9.0, 10.0, 15.0, 20.0, 25.0, 30.0, 35.0, 40.0, 45.0}
ST_LABELS = {0.6, 0.7, 0.8, 0.9, 1.0, 1.5, 2.0, 3.0, 4.0, 5.0}
S_PLAN = [(F(574, 100), F(10), F(1, 10), F(1, 2), F(1)), (F(10), F(20), F(1, 5), F(1), F(5)),
          (F(20), F(30), F(1, 2), F(1), F(5)), (F(30), F(40), F(1), F(5), F(10)),
          (F(40), F(60), F(1), F(5), F(10)), (F(60), F(80), F(5), F(5), F(10)),
          (F(80), F(90), F(10), F(10), F(10))]          # sines bunch up near 90: no 85
T_PLAN = [(F(571, 100), F(10), F(1, 10), F(1, 2), F(1)), (F(10), F(20), F(1, 5), F(1), F(5)),
          (F(20), F(45), F(1, 2), F(1), F(5))]
ST_PLAN = [(F(573, 1000), F(1), F(1, 100), F(5, 100), F(1, 10)), (F(1), F(2), F(2, 100), F(1, 10), F(1, 2)),
           (F(2), F(573, 100), F(1, 10), F(1, 2), F(1))]


class Scale:
    """One scale.  ``pos(value)`` is where the value sits along the scale, 0
    at the left index to 1 at the right; ``value(p)`` is the reverse."""

    def __init__(self, name, lo, hi, pos, value, ticks, band, row, color="#1b1b1b",
                 unit="", digits=3):
        self.name, self.lo, self.hi = name, lo, hi
        self.pos, self.value = pos, value
        self._ticks = ticks
        self.band, self.row, self.color, self.unit, self.digits = band, row, color, unit, digits
        self._cache = None

    @property
    def on_slide(self):
        return self.band in ("slide", "back")

    def ticks(self):
        if self._cache is None:
            self._cache = self._ticks()
        return self._cache

    def format(self, v):
        """A reading to the figures a person could read."""
        if self.unit == "°":
            return ("%.*g" % (self.digits, v)) + "°"
        if self.name == "L":
            return "%.3f" % v
        if 1 <= v < 2 and self.name in ("C", "D", "CI"):
            return "%.4g" % v
        return "%.*g" % (self.digits, v)


def _decade_scale(name, decades, plan, band, row, color="#1b1b1b", inverted=False):
    n = float(decades)
    if inverted:
        return Scale(name, 1.0, 10.0 ** decades, lambda v: 1 - log10(v) / n,
                     lambda p: 10 ** ((1 - p) * n), lambda: decade_ticks(plan, decades),
                     band, row, color)
    return Scale(name, 1.0, 10.0 ** decades, lambda v: log10(v) / n, lambda p: 10 ** (p * n),
                 lambda: decade_ticks(plan, decades), band, row, color)


def _rad(deg):
    return math.radians(deg)


SCALES = {
    "K": _decade_scale("K", 3, COARSE, "top", 0),
    "A": _decade_scale("A", 2, MEDIUM, "top", 1),
    "B": _decade_scale("B", 2, MEDIUM, "slide", 0),
    "CI": _decade_scale("CI", 1, FINE, "slide", 1, color="#b3261e", inverted=True),
    "C": _decade_scale("C", 1, FINE, "slide", 2),
    "D": _decade_scale("D", 1, FINE, "bottom", 0),
    "L": Scale("L", 0.0, 1.0, lambda v: v, lambda p: p, linear_ticks, "bottom", 1),
    "ST": Scale("ST", math.degrees(math.asin(0.01)), math.degrees(math.asin(0.1)),
                lambda v: log10(100 * math.sin(_rad(v))),
                lambda p: math.degrees(math.asin(10 ** p / 100)),
                lambda: angle_ticks(ST_PLAN, ST_LABELS), "back", 0, unit="°"),
    "S": Scale("S", math.degrees(math.asin(0.1)), 90.0,
               lambda v: log10(10 * math.sin(_rad(v))),
               lambda p: math.degrees(math.asin(min(1.0, 10 ** p / 10))),
               lambda: angle_ticks(S_PLAN, S_LABELS), "back", 1, unit="°"),
    "T": Scale("T", math.degrees(math.atan(0.1)), 45.0,
               lambda v: log10(10 * math.tan(_rad(v))),
               lambda p: math.degrees(math.atan(10 ** p / 10)),
               lambda: angle_ticks(T_PLAN, T_LABELS), "back", 2, unit="°", color="#1b1b1b"),
}
STATOR_TOP = ("K", "A")
SLIDE_FRONT = ("B", "CI", "C")
SLIDE_BACK = ("ST", "S", "T")
STATOR_BOTTOM = ("D", "L")


class Rule:
    """The positions of the slide and the hairline, as fractions of the
    length of a scale.  ``slide`` is how far the slide is moved right
    (negative: left); ``cursor`` is the hairline's place along the body."""

    SLIDE_RANGE = 1.0

    def __init__(self):
        self.slide = 0.0
        self.cursor = 0.0
        self.reversed = False

    def visible(self):
        """Scale names, top to bottom."""
        return STATOR_TOP + (SLIDE_BACK if self.reversed else SLIDE_FRONT) + STATOR_BOTTOM

    def move_slide(self, delta):
        """Move the slide; returns how far it actually moved."""
        new = max(-self.SLIDE_RANGE, min(self.SLIDE_RANGE, self.slide + delta))
        moved, self.slide = new - self.slide, new
        return moved

    def move_cursor(self, delta):
        new = max(0.0, min(1.0, self.cursor + delta))
        moved, self.cursor = new - self.cursor, new
        return moved

    def set_cursor(self, frac):
        self.cursor = max(0.0, min(1.0, frac))

    def turn_over(self):
        self.reversed = not self.reversed

    def home(self):
        self.slide = 0.0

    def place(self, name):
        """Where, on the body, the scale ``name``'s index (its left end) is."""
        return self.slide if SCALES[name].on_slide else 0.0

    def along(self, name):
        """How far along scale ``name`` the hairline is (outside 0..1: it isn't)."""
        return self.cursor - self.place(name)

    def reading(self, name):
        """The value under the hairline on a scale, or None if the hairline is
        past the end of that scale."""
        p = self.along(name)
        if p < -1e-9 or p > 1 + 1e-9:
            return None
        return SCALES[name].value(min(1.0, max(0.0, p)))

    def readings(self):
        return {n: self.reading(n) for n in self.visible()}

    def put_on(self, name, value):
        """Move the hairline to ``value`` on scale ``name`` (as the slide now is)."""
        s = SCALES[name]
        self.set_cursor(s.pos(value) + self.place(name))


# --------------------------------------------------------------------------
# Calculations: setting the rule up
# --------------------------------------------------------------------------
Setup = namedtuple("Setup", "steps result exact note")


def mantissa(x):
    """(m, e) with x = m * 10**e and 1 <= m < 10."""
    e = math.floor(log10(x))
    m = x / 10.0 ** e
    if m >= 10:                                  # float noise right at a power of ten
        m, e = m / 10, e + 1
    elif m < 1:
        m, e = m * 10, e - 1
    return m, e


def fmt_num(x):
    return "%.6g" % x


OPS = [
    ("mul", "Multiply   a × b", 2), ("div", "Divide   a ÷ b", 2),
    ("sq", "Square   a²", 1), ("sqrt", "Square root   √a", 1),
    ("cube", "Cube   a³", 1), ("cbrt", "Cube root   ∛a", 1),
    ("sin", "Sine   sin a°", 1), ("tan", "Tangent   tan a°", 1),
    ("log", "Logarithm   log₁₀ a", 1),
]
ARITY = {k: n for k, _, n in OPS}
ANGLE_FIRST = {"sin": (math.degrees(math.asin(0.01)), 90.0), "tan": (math.degrees(math.atan(0.01)), 45.0)}


def validate(op, a, b=None):
    """None if (op, a, b) can be done on the rule, else why not."""
    if op not in ARITY:
        return "Unknown calculation."
    nums = [a] + ([b] if ARITY[op] == 2 else [])
    for x in nums:
        if x is None or x != x or x in (math.inf, -math.inf):
            return "Enter a number."
    if op in ("sin", "tan"):
        lo, hi = ANGLE_FIRST[op]
        if not lo <= a <= hi:
            return "The %s scales cover %.2f° to %g°." % ("sine" if op == "sin" else "tangent", lo, hi)
        return None
    if a <= 0 or (ARITY[op] == 2 and b <= 0):
        return "The slide rule works with positive numbers."
    return None


def setup(rule, op, a, b=None):
    """Put the rule in the right place for a calculation; returns a Setup:
    the steps to describe, the scale to read, the exact answer and a note."""
    bad = validate(op, a, b)
    if bad:
        raise ValueError(bad)
    rule.reversed = op in ("sin", "tan")
    rule.slide = 0.0
    if op == "mul":
        (ma, ea), (mb, eb) = mantissa(a), mantissa(b)
        la, lb = log10(ma), log10(mb)
        left = la + lb < 1
        rule.slide = la if left else la - 1
        rule.put_on("C", mb)
        steps = ["Slide the %s index of C over %s on D." % (
                     "left (1)" if left else "right (10)", fmt_num(ma)),
                 "Move the hairline to %s on C." % fmt_num(mb),
                 "Read the answer on D under the hairline."]
        note = "Digits only: put the decimal point by estimating, %s × %s is about %s." % (
            fmt_num(a), fmt_num(b), fmt_num(_round1(a) * _round1(b)))
        return Setup(steps, "D", a * b, note)
    if op == "div":
        (ma, _), (mb, _) = mantissa(a), mantissa(b)
        la, lb = log10(ma), log10(mb)
        rule.slide = la - lb                            # b on C now sits under a on D
        steps = ["Move the hairline to %s on D." % fmt_num(ma),
                 "Slide %s on C under the hairline." % fmt_num(mb),
                 "Read the answer on D at the %s index of C (the hairline is there now)." % (
                     "left (1)" if rule.slide >= 0 else "right (10)")]
        rule.set_cursor(rule.slide if rule.slide >= 0 else rule.slide + 1)
        note = "Digits only: %s ÷ %s is about %s." % (fmt_num(a), fmt_num(b),
                                                       fmt_num(_round1(a) / _round1(b)))
        return Setup(steps, "D", a / b, note)
    if op == "sq":
        m, e = mantissa(a)
        rule.put_on("D", m)
        return Setup(["Move the hairline to %s on D." % fmt_num(m), "Read the square on A under the hairline."],
                     "A", a * a, "Digits only: %s² is about %s." % (fmt_num(a), fmt_num(_round1(a) ** 2)))
    if op == "cube":
        m, e = mantissa(a)
        rule.put_on("D", m)
        return Setup(["Move the hairline to %s on D." % fmt_num(m), "Read the cube on K under the hairline."],
                     "K", a ** 3, "Digits only: %s³ is about %s." % (fmt_num(a), fmt_num(_round1(a) ** 3)))
    if op == "sqrt":
        m, e = mantissa(a)
        v = m if e % 2 == 0 else m * 10          # A has two decades: pick the right one
        rule.put_on("A", v)
        return Setup(["Move the hairline to %s on A (the left half for an even number of digits "
                      "before the point, the right half for an odd number)." % fmt_num(v),
                      "Read the root on D under the hairline."], "D", math.sqrt(a),
                     "Digits only: put the decimal point by estimating √%s." % fmt_num(a))
    if op == "cbrt":
        m, e = mantissa(a)
        v = m * 10 ** (e % 3)
        rule.put_on("K", v)
        return Setup(["Move the hairline to %s on K (the third of K that matches the digits "
                      "before the point)." % fmt_num(v), "Read the root on D under the hairline."],
                     "D", a ** (1.0 / 3.0), "Digits only: put the decimal point by estimating ∛%s." % fmt_num(a))
    if op == "sin":
        small = a < SCALES["S"].lo
        name = "ST" if small else "S"
        rule.put_on(name, a)
        div = 100 if small else 10
        return Setup(["Turn the slide over; the slide's index stays at the left end of D.",
                      "Move the hairline to %s° on the %s scale." % (fmt_num(a), name),
                      "Read D under the hairline, then divide by %d (move the point) for the sine." % div],
                     "D", math.sin(math.radians(a)) * div, "The sine is the D reading ÷ %d." % div)
    if op == "tan":
        small = a < SCALES["T"].lo
        name = "ST" if small else "T"
        rule.put_on(name, a)
        div = 100 if small else 10
        return Setup(["Turn the slide over; the slide's index stays at the left end of D.",
                      "Move the hairline to %s° on the %s scale." % (fmt_num(a), name),
                      "Read D under the hairline, then divide by %d (move the point) for the tangent." % div],
                     "D", (math.sin(math.radians(a)) if small else math.tan(math.radians(a))) * div,
                     "The tangent is the D reading ÷ %d." % div)
    m, e = mantissa(a)                                   # log
    rule.put_on("D", m)
    return Setup(["Move the hairline to %s on D." % fmt_num(m), "Read the logarithm's decimals on L under the hairline."],
                 "L", log10(m), "log₁₀ %s = %d + the L reading (the digits before the point, less one)." % (
                     fmt_num(a), e))


def _round1(x):
    """x to one significant figure (for the rough estimate)."""
    m, e = mantissa(x)
    return round(m) * 10.0 ** e


# --------------------------------------------------------------------------
# The rule on screen
# --------------------------------------------------------------------------
X0, W = 70, 720                      # where scale 1 starts on the canvas, and its length in pixels
ROW_H, GAP, PAD = 34, 5, 14
CANVAS_W = 2 * X0 + W
BODY, SLIDE_BODY, EDGE = "#efe3bd", "#f8f1d6", "#6b5320"
HAIR, GLASS = "#d01010", "#4a4a58"
TICK_H = {0: 14, 1: 10, 2: 6, 3: 10}
BAND_ROWS = {"top": 2, "slide": 3, "back": 3, "bottom": 2}
GLASS_HALF = 21


def band_tops():
    """y of the top of the stator's upper half, the slide, and the lower half."""
    top = PAD
    slide = top + BAND_ROWS["top"] * ROW_H + GAP
    bottom = slide + BAND_ROWS["slide"] * ROW_H + GAP
    height = bottom + BAND_ROWS["bottom"] * ROW_H + PAD
    return {"top": top, "slide": slide, "back": slide, "bottom": bottom}, height


class RuleCanvas(tk.Canvas):
    """Draws the rule and turns the mouse into moves of the slide and hairline."""

    def __init__(self, master, rule, on_change):
        self.tops, height = band_tops()
        super().__init__(master, width=CANVAS_W, height=height, highlightthickness=0, bd=0,
                         bg="#b9a77a", takefocus=1)
        self.rule, self.on_change = rule, on_change
        self.mode = None
        self.last_x = 0
        self.draw()
        self.bind("<ButtonPress-1>", self._press)
        self.bind("<B1-Motion>", self._drag)
        self.bind("<ButtonRelease-1>", lambda e: setattr(self, "mode", None))
        self.bind("<MouseWheel>", lambda e: self.nudge(-1 if e.delta > 0 else 1, e.state & 1))
        self.bind("<Button-4>", lambda e: self.nudge(-1, e.state & 1))
        self.bind("<Button-5>", lambda e: self.nudge(1, e.state & 1))

    # ---- drawing -------------------------------------------------------------------
    def draw(self):
        self.delete("all")
        t = self.tops
        for band, rows in (("top", 2), ("bottom", 2)):
            self.create_rectangle(X0 - 44, t[band], X0 + W + 44, t[band] + rows * ROW_H,
                                  fill=BODY, outline=EDGE, width=2, tags="stator")
        for name in STATOR_TOP + STATOR_BOTTOM:
            self.draw_scale(SCALES[name], "stator")
        self.draw_slide()

    def draw_slide(self):
        self.delete("slide")
        self.delete("cursor")
        t = self.tops
        self.create_rectangle(X0 - 38, t["slide"], X0 + W + 38, t["slide"] + 3 * ROW_H,
                              fill=SLIDE_BODY, outline=EDGE, width=2, tags="slide")
        for name in SLIDE_BACK if self.rule.reversed else SLIDE_FRONT:
            self.draw_scale(SCALES[name], "slide")
        self.move("slide", self.rule.slide * W, 0)
        self.draw_cursor()

    def draw_scale(self, scale, tag):
        y0 = self.tops[scale.band] + scale.row * ROW_H
        base = y0 + ROW_H - 4
        ink = scale.color
        for tick in scale.ticks():
            x = X0 + W * min(1.0, max(0.0, scale.pos(tick.value)))
            h = TICK_H[tick.level]
            self.create_line(x, base, x, base - h, fill=ink, tags=tag)
            if tick.label:
                size = -7 if tick.level == 3 else -10
                self.create_text(x, base - h - 6, text=tick.label, fill=ink, tags=tag,
                                 font=("Helvetica", size, "bold" if tick.level == 0 else "normal"))
        self.create_line(X0, base, X0 + W, base, fill=ink, tags=tag)
        for x, anchor in ((X0 - 8, "e"), (X0 + W + 8, "w")):
            self.create_text(x, base - 8, text=scale.name, anchor=anchor, fill=ink, tags=tag,
                             font=("Helvetica", -12, "bold"))

    def draw_cursor(self):
        self.delete("cursor")
        t, x = self.tops, X0 + self.rule.cursor * W
        y1, y2 = t["top"] - 8, t["bottom"] + 2 * ROW_H + 8
        self.create_rectangle(x - GLASS_HALF, y1, x + GLASS_HALF, y2, outline=GLASS, width=2,
                              fill="", tags="cursor")
        self.create_line(x, y1 + 2, x, y2 - 2, fill=HAIR, width=1, tags="cursor")
        self.tag_raise("cursor")

    def redraw_after_turn(self):
        self.draw_slide()

    # ---- the mouse -------------------------------------------------------------------
    def cursor_x(self):
        return X0 + self.rule.cursor * W

    def _press(self, e):
        self.focus_set()
        t = self.tops
        self.last_x = e.x
        if abs(e.x - self.cursor_x()) <= GLASS_HALF:
            self.mode = "cursor"
        elif t["slide"] <= e.y <= t["slide"] + 3 * ROW_H:
            self.mode = "slide"
        else:
            self.mode = "cursor"                           # a click on the body moves the hairline there
            self.move_cursor_by((e.x - self.cursor_x()) / W)

    def _drag(self, e):
        dx = (e.x - self.last_x) / float(W)
        self.last_x = e.x
        if self.mode == "slide":
            self.move_slide_by(dx)
        elif self.mode == "cursor":
            self.move_cursor_by(dx)

    # ---- moving --------------------------------------------------------------------------
    def move_slide_by(self, frac):
        moved = self.rule.move_slide(frac)
        if moved:
            self.move("slide", moved * W, 0)
            self.on_change()

    def move_cursor_by(self, frac):
        moved = self.rule.move_cursor(frac)
        if moved:
            self.move("cursor", moved * W, 0)
            self.on_change()

    def nudge(self, steps, cursor=False, pixels=3):
        """Move by ``steps`` * ``pixels`` pixels: the slide, or the hairline if ``cursor``."""
        d = steps * pixels / float(W)
        (self.move_cursor_by if cursor else self.move_slide_by)(d)

    def refresh(self):
        """The rule's state was changed from outside: redraw to match."""
        self.draw_slide()


# --------------------------------------------------------------------------
# Dialogs
# --------------------------------------------------------------------------
def ask_calculation(parent):
    """Ask what to calculate; returns (op, a, b) or None.  ``b`` is None for
    one-number calculations."""
    win = ru.RWindow(parent.app, title="Set Up Calculation", size=(10, 10), kind="dialog",
                     resizable=False, modal=True, owner=parent)
    win.body.configure(padx=14, pady=12)
    out = {"v": None}
    ru.RLabel(win.body, text="Calculate:", anchor="w").pack(fill="x", pady=(0, 4))
    lb = ru.RListbox(win.body, height=len(OPS), width=26, exportselection=False,
                     selectmode="browse")
    lb.pack(fill="x")
    for _, title, _ in OPS:
        lb.insert("end", title)
    lb.selection_set(0)
    form = ru.RFrame(win.body)
    form.pack(fill="x", pady=(10, 0))
    entries = []
    for row, label in enumerate(("a:", "b:")):
        ru.RLabel(form, text=label, anchor="e").grid(row=row, column=0, sticky="e", padx=(0, 8), pady=3)
        e = ru.REntry(form, width=14)
        e.grid(row=row, column=1, sticky="w", pady=3)
        entries.append(e)
    entries[0].insert(0, "2.3")
    entries[1].insert(0, "4.1")
    why = tk.StringVar()
    ru.RLabel(win.body, textvariable=why, font_key="small", anchor="w").pack(fill="x", pady=(6, 0))

    def which():
        sel = lb.curselection()
        return OPS[sel[0] if sel else 0][0]

    def picked(event=None):
        entries[1].configure(state="normal" if ARITY[which()] == 2 else "disabled")

    def ok():
        op = which()
        try:
            a = float(entries[0].get())
            b = float(entries[1].get()) if ARITY[op] == 2 else None
        except ValueError:
            why.set("Enter numbers.")
            return
        bad = validate(op, a, b)
        if bad:
            why.set(bad)
            return
        out["v"] = (op, a, b)
        win.destroy()

    lb.bind("<<ListboxSelect>>", picked)
    row = ru.RFrame(win.body)
    row.pack(fill="x", pady=(12, 0))
    ru.RButton(row, text="Set Up", default=True, min_width=70, command=ok).pack(side="right", padx=(8, 0))
    ru.RButton(row, text="Cancel", min_width=70, command=win.destroy).pack(side="right")
    win.bind("<Return>", lambda e: ok())
    win.bind("<Escape>", lambda e: win.destroy())
    win.fit()
    win.center(parent)
    entries[0].focus_set()
    win.wait_window()
    return out["v"]


HELP = """\
Reading and moving the rule

  Drag the slide (the middle part, with scales B, CI and C) to slide it.
  Drag the glass cursor, or click anywhere on the body, to move the red hairline.
  Left / Right move the slide a little (Shift: a lot).
  "," and "." move the hairline a little (Shift: a lot).
  The mouse wheel moves the slide; with Shift held it moves the hairline.
  "Turn Slide Over" shows the trig scales ST, S and T on the other side of the slide.

The readings under the hairline are listed below the rule for every scale.

Scales

  C and D    1 to 10.  The basic pair: multiply, divide, proportions.
  CI         C backwards (red): 1/x.
  A and B    1 to 100 (two repeats of C/D).  A over D gives squares.
  K          1 to 1000 (three repeats).  K over D gives cubes.
  L          0 to 1, evenly spaced: the logarithm (the decimals of log10).
  S, T, ST   sines and tangents of angles (turn the slide over), read against D.
             S: 5.74 to 90 degrees; T: 5.71 to 45; ST: 0.57 to 5.74.

A slide rule gives digits only; you work out where the decimal point goes by
estimating (2.3 x 4.1 is about 2 x 4 = 8, so the digits 943 mean 9.43).

Multiplying  a x b
  Put the 1 at the left end of C over a on D.  Move the hairline to b on C.
  Read the answer on D.  If b falls off the end, use the 10 at the right end of C.

Dividing  a / b
  Hairline on a on D.  Slide b on C under it.  Read D at the 1 (or 10) of C.

Squares and roots
  Hairline on x on D: read x squared on A and x cubed on K.
  For roots go the other way: x on A (or K), read the root on D.

Rule > Set Up Calculation does the positioning for you and tells you what to read.
"""


# --------------------------------------------------------------------------
# The window
# --------------------------------------------------------------------------
class SlideRuleWindow:
    def __init__(self, app):
        self.app = app
        self.rule = Rule()
        self.slots = {}
        self.setup_info = None
        self.win = win = ru.RWindow(app, "Slide Rule", size=(CANVAS_W + 20, 470), menubar=True,
                                    resizable=False)
        self.exact_var = tk.IntVar(value=0)
        self.build_menus()
        body = ru.RFrame(win.body)
        body.pack(fill="both", expand=True, padx=10, pady=10)
        self.canvas = RuleCanvas(body, self.rule, self.changed)
        self.canvas.pack()
        self.read_row = ru.RFrame(body)
        self.read_row.pack(fill="x", pady=(8, 0))
        self.build_readouts()
        self.help = tk.StringVar(value="Drag the slide or the hairline.  "
                                       "Rule > Set Up Calculation shows you how to work a sum.")
        ru.RLabel(body, textvariable=self.help, anchor="w", justify="left",
                  wraplength=CANVAS_W - 20).pack(fill="x", pady=(8, 0))
        btns = ru.RFrame(body)
        btns.pack(fill="x", pady=(10, 0))
        for text, cmd in (("Slide to Index", self.slide_home), ("Hairline to Left End", self.hairline_home),
                          ("Turn Slide Over", self.turn_over)):
            ru.RButton(btns, text=text, command=cmd).pack(side="left", padx=(0, 8))
        ru.RButton(btns, text="Help…", command=self.show_help).pack(side="right")
        ru.RButton(btns, text="Set Up Calculation…", command=self.calculate, default=True).pack(
            side="right", padx=(0, 8))
        for seq, fn in (("<Left>", lambda e: self.canvas.nudge(-1, False, 3)),
                        ("<Right>", lambda e: self.canvas.nudge(1, False, 3)),
                        ("<Shift-Left>", lambda e: self.canvas.nudge(-1, False, 30)),
                        ("<Shift-Right>", lambda e: self.canvas.nudge(1, False, 30)),
                        ("<KeyPress-comma>", lambda e: self.canvas.nudge(-1, True, 3)),
                        ("<KeyPress-period>", lambda e: self.canvas.nudge(1, True, 3)),
                        ("<KeyPress-less>", lambda e: self.canvas.nudge(-1, True, 30)),
                        ("<KeyPress-greater>", lambda e: self.canvas.nudge(1, True, 30))):
            win.bind(seq, fn)
        self.changed()
        win.fit()

    # ---- menus -------------------------------------------------------------------------
    def build_menus(self):
        bar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Slide Rule…", command=lambda: ru.about(
            "Slide Rule", version=ru.__version__,
            text="A RetroUI demo.\n\nA Mannheim-style slide rule: multiply, divide, square, "
                 "take roots, logarithms and trig, the way engineers did before pocket "
                 "calculators.", parent=self.win))
        f = bar.add_menu("File")
        f.add_command("Close Window", accelerator="Cmd+W", command=self.win.destroy)
        f.add_command("Quit", accelerator="Cmd+Q", command=self.app.quit)
        r = bar.add_menu("Rule")
        r.add_command("Set Up Calculation…", accelerator="Cmd+K", command=self.calculate)
        r.add_separator()
        r.add_command("Turn Slide Over", accelerator="Cmd+T", command=self.turn_over)
        r.add_command("Slide to Index", command=self.slide_home)
        r.add_command("Hairline to Left End", command=self.hairline_home)
        r.add_separator()
        r.add_checkbutton("Show Exact Answers", self.exact_var, command=self.show_setup)
        h = bar.add_menu("Help")
        h.add_command("How to Use a Slide Rule…", command=self.show_help)
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))
        bar.bind_accelerators(self.win)

    # ---- readings -------------------------------------------------------------------------
    def build_readouts(self):
        for child in self.read_row.winfo_children() or []:
            child.destroy()
        self.slots = {}
        for name in self.rule.visible():
            var = tk.StringVar()
            ru.RLabel(self.read_row, textvariable=var, anchor="w", width=13).pack(side="left")
            self.slots[name] = var

    def changed(self):
        """The slide or hairline moved: show the readings under the hairline."""
        for name, var in self.slots.items():
            v = self.rule.reading(name)
            var.set("%-3s %s" % (name, "—" if v is None else SCALES[name].format(v)))
        if self.setup_info is not None:
            self.show_setup()

    # ---- commands ---------------------------------------------------------------------------
    def slide_home(self):
        self.setup_info = None
        self.rule.home()
        self.canvas.refresh()
        self.changed()

    def hairline_home(self):
        self.rule.set_cursor(0.0)
        self.canvas.draw_cursor()
        self.changed()

    def turn_over(self):
        self.setup_info = None
        self.rule.turn_over()
        self.build_readouts()
        self.canvas.redraw_after_turn()
        self.help.set("Slide turned over: the sine and tangent scales (ST, S, T) read against D."
                      if self.rule.reversed else "Slide turned back: B, CI and C.")
        self.changed()

    def calculate(self):
        got = ask_calculation(self.win)
        if got is None:
            return
        op, a, b = got
        try:
            info = setup(self.rule, op, a, b)
        except ValueError as e:
            ru.alert(str(e), title="Slide Rule", icon="stop", parent=self.win)
            return
        self.setup_info = info
        self.build_readouts()
        self.canvas.refresh()
        self.changed()

    def show_setup(self):
        info = self.setup_info
        if info is None:
            return
        lines = ["%d. %s" % (i + 1, s) for i, s in enumerate(info.steps)]
        got = self.rule.reading(info.result)
        if got is not None:
            lines.append("The rule reads %s on %s.  %s" % (
                SCALES[info.result].format(got), info.result, info.note))
        if self.exact_var.get():
            lines.append("Exact answer: %s (the digits to compare with the rule)" % fmt_num(info.exact))
        self.help.set("\n".join(lines))

    def show_help(self):
        win = ru.RWindow(self.app, title="How to Use a Slide Rule", size=(560, 460), owner=self.win)
        st = ru.ScrolledText(win.body, wrap="word")
        st.pack(fill="both", expand=True, padx=4, pady=4)
        st.widget.insert("1.0", HELP)
        st.widget.configure(state="disabled")
        win.center(self.win)


def main(theme=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("platinum"), icon=ICON)
    SlideRuleWindow(app)
    app.mainloop()


if __name__ == "__main__":
    if ru.handle_app_args(sys.argv[1:], __file__, **APP_OPTIONS):
        sys.exit()
    main(sys.argv[1] if len(sys.argv) > 1 else None)
