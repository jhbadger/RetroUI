#!/usr/bin/env python3
"""RetroUI demo: Abacus (soroban and suanpan).

An Asian bead abacus you can use and learn on.  Each rod is one digit.  The
bead above the beam (a heaven bead) counts 5, each bead below it (an earth
bead) counts 1, and a bead counts only when it is pushed up against the beam.
Click a bead to move it (the beads between it and the beam move with it, as
on the real thing).

* Soroban (Japan): one heaven bead and four earth beads per rod, so a rod
  holds 0 to 9.  Suanpan (China): two and five, so a rod can hold up to 15
  (handy for the old 16-liang pound, and for hexadecimal).
* The number is shown above the abacus as figures, in words and as expanded
  form, and under each rod as its digit and place (ones, tens, hundreds...).
  The unit rod is marked with a dot, and the other dots mark thousands.
* Abacus > Show Me How adds or subtracts a number step by step, naming the
  technique used on each rod: direct, 5-complement or 10-complement.
* Practice gives you numbers to set on the abacus, and abacus settings to read.

Keys: Left / Right choose a rod, 0-9 set its digit, Backspace clears it,
C clears the whole abacus.

    python3 demo_abacus.py [theme]
    python3 demo_abacus.py --build-app [DIR]     # macOS "Abacus.app"
"""

import random
import sys
import tkinter as tk
from collections import namedtuple

import retroui as ru

# app icon: an abacus
ICON = ru.Icon.pixel_art([
    "................",
    ".KKKKKKKKKKKKKK.",
    ".KWKRKWKWKRKWKK.",
    ".KWKRKWKWKRKWKK.",
    ".KKKKKKKKKKKKKK.",
    ".KWKWKWKRKWKWKK.",
    ".KWKWKWKRKWKWKK.",
    ".KWKRKWKRKWKRKK.",
    ".KRKRKWKRKRKRKK.",
    ".KRKRKRKRKRKRKK.",
    ".KWKWKRKWKWKWKK.",
    ".KWKWKRKWKWKWKK.",
    ".KKKKKKKKKKKKKK.",
    "................",
    "................",
    "................",
], {"K": (80, 45, 20), "W": (235, 215, 160), "R": (170, 60, 40)},
    plate=((235, 200, 130), (170, 120, 60)))
APP_OPTIONS = dict(name="Abacus", icon=ICON)

# style -> (heaven beads, earth beads, title)
STYLES = {
    "soroban": (1, 4, "Soroban (Japan: 1 + 4 beads)"),
    "suanpan": (2, 5, "Suanpan (China: 2 + 5 beads)"),
}
ROD_CHOICES = (9, 13, 17)
MAX_DECIMALS = 4


# --------------------------------------------------------------------------
# The abacus (no Tk here, so it can be tested on its own)
# --------------------------------------------------------------------------
class Abacus:
    """Rods from left to right (the last rod is the smallest unit).  Each rod
    has ``h`` heaven beads and ``e`` earth beads pushed against the beam; the
    rod's digit is 5 * h + e.  ``decimals`` rods at the right are fractions."""

    def __init__(self, style="soroban", rods=13, decimals=0):
        self.style = style if style in STYLES else "soroban"
        self.rods = rods
        self.decimals = max(0, min(MAX_DECIMALS, decimals, rods - 1))
        self.h = [0] * rods
        self.e = [0] * rods

    # ---- shape ------------------------------------------------------------------
    @property
    def heaven(self):
        return STYLES[self.style][0]

    @property
    def earth(self):
        return STYLES[self.style][1]

    @property
    def max_digit(self):
        return 5 * self.heaven + self.earth

    @property
    def unit_rod(self):
        """Index of the rod that holds the ones."""
        return self.rods - 1 - self.decimals

    def place(self, rod):
        """The power of ten a rod counts: 0 for ones, 1 for tens, -1 for tenths."""
        return self.unit_rod - rod

    # ---- reading ------------------------------------------------------------------
    def digit(self, rod):
        return 5 * self.h[rod] + self.e[rod]

    def digits(self):
        return [self.digit(i) for i in range(self.rods)]

    def units(self):
        """The number in the smallest unit the abacus shows (an integer)."""
        total = 0
        for i in range(self.rods):
            total += self.digit(i) * 10 ** (self.rods - 1 - i)
        return total

    def tidy(self):
        """Carry any rod holding more than 9 into the next (so a suanpan 12 is
        shown as 1 and 2)."""
        self.set_units(self.units())

    def is_tidy(self):
        return all(d <= 9 for d in self.digits())

    # ---- changing ---------------------------------------------------------------------
    def set_digit(self, rod, d):
        if not 0 <= d <= self.max_digit:
            raise ValueError("a rod holds 0 to %d" % self.max_digit)
        h = min(self.heaven, d // 5)
        self.h[rod], self.e[rod] = h, d - 5 * h

    def set_units(self, n):
        if n < 0 or n >= 10 ** self.rods:
            raise OverflowError("that does not fit on the abacus")
        for i in range(self.rods - 1, -1, -1):
            n, d = divmod(n, 10)
            self.set_digit(i, d)

    def clear(self):
        self.h = [0] * self.rods
        self.e = [0] * self.rods

    def click_heaven(self, rod, bead):
        """Move heaven bead ``bead`` (0 is the one next to the beam).  A bead
        away from the beam goes to it, taking the beads between along; one at
        the beam goes back, taking the ones beyond it."""
        self.h[rod] = bead if bead < self.h[rod] else bead + 1

    def click_earth(self, rod, bead):
        self.e[rod] = bead if bead < self.e[rod] else bead + 1

    def set_style(self, style):
        """Change between soroban and suanpan, keeping the number."""
        if style in STYLES and style != self.style:
            n = self.units()
            self.style = style
            self.h, self.e = [0] * self.rods, [0] * self.rods
            self.set_units(n)

    def resize(self, rods, decimals=None):
        """Change the number of rods (and decimal places), keeping the number
        if it fits."""
        n = self.units() // 10 ** self.decimals if decimals is None else None
        self.rods = rods
        if decimals is not None:
            self.decimals = max(0, min(MAX_DECIMALS, decimals, rods - 1))
        self.h, self.e = [0] * rods, [0] * rods
        if n is not None:
            self.decimals = max(0, min(MAX_DECIMALS, self.decimals, rods - 1))
            if n < 10 ** (rods - self.decimals):
                self.set_units(n * 10 ** self.decimals)

    def copy(self):
        c = Abacus(self.style, self.rods, self.decimals)
        c.h, c.e = self.h[:], self.e[:]
        return c


# ---- showing a number ------------------------------------------------------------------------
PLACE_NAMES = {
    0: "ones", 1: "tens", 2: "hundreds", 3: "thousands", 4: "ten thousands",
    5: "hundred thousands", 6: "millions", 7: "ten millions", 8: "hundred millions",
    9: "billions", 10: "ten billions", 11: "hundred billions", 12: "trillions",
    13: "ten trillions", 14: "hundred trillions", 15: "quadrillions", 16: "ten quadrillions",
    -1: "tenths", -2: "hundredths", -3: "thousandths", -4: "ten-thousandths",
}


def place_name(power):
    return PLACE_NAMES.get(power, "10^%d" % power)


def format_units(units, decimals):
    """1234567 with 2 decimals -> '12,345.67'."""
    text = "%0*d" % (decimals + 1, units)
    whole, frac = (text[:-decimals], text[-decimals:]) if decimals else (text, "")
    whole = "{:,}".format(int(whole))
    return whole + ("." + frac if decimals else "")


_ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
         "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen",
         "eighteen", "nineteen"]
_TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"]
_BIG = ["", "thousand", "million", "billion", "trillion", "quadrillion"]


def integer_words(n):
    """0 -> 'zero', 4075 -> 'four thousand seventy-five'."""
    if n == 0:
        return "zero"
    groups = []
    while n:
        n, g = divmod(n, 1000)
        groups.append(g)
    out = []
    for i in range(len(groups) - 1, -1, -1):
        g = groups[i]
        if g:
            words = []
            if g >= 100:
                words.append(_ONES[g // 100] + " hundred")
                g %= 100
            if g >= 20:
                words.append(_TENS[g // 10] + ("-" + _ONES[g % 10] if g % 10 else ""))
            elif g:
                words.append(_ONES[g])
            out.append(" ".join(words) + (" " + _BIG[i] if _BIG[i] else ""))
    return " ".join(out)


def units_words(units, decimals):
    """The number in words: 12345 with 2 decimals -> 'one hundred twenty-three
    point four five'."""
    text = "%0*d" % (decimals + 1, units)
    whole, frac = (text[:-decimals], text[-decimals:]) if decimals else (text, "")
    out = integer_words(int(whole))
    if decimals:
        out += " point " + " ".join(_ONES[int(c)] for c in frac)
    return out


def expanded(abacus):
    """'4,000 + 70 + 5' from the rods (and the digits behind each term)."""
    terms = []
    for i in range(abacus.rods):
        d = abacus.digit(i)
        if d:
            p = abacus.place(i)
            if p >= 0:
                terms.append("{:,}".format(d * 10 ** p))
            else:
                terms.append(("%." + str(-p) + "f") % (d * 10.0 ** p))
    return " + ".join(terms) if terms else "0"


# --------------------------------------------------------------------------
# Lessons: adding and subtracting, bead by bead
# --------------------------------------------------------------------------
Step = namedtuple("Step", "rod pos before after kind text")
# rod: index on the abacus; pos: 0 for the smallest unit; kind: "direct", "five", "ten"


def moves_text(before, after):
    """Say what the beads do to turn digit ``before`` into ``after`` on a rod
    (soroban beads; the heaven bead is worth 5)."""
    h0, e0 = divmod(before, 5)
    h1, e1 = divmod(after, 5)
    parts = []
    if h1 > h0:
        parts.append("push the heaven bead down to the beam (+5)")
    elif h1 < h0:
        parts.append("lift the heaven bead away from the beam (−5)")
    de = e1 - e0
    if de > 0:
        parts.append("push up %d earth bead%s (+%d)" % (de, "" if de == 1 else "s", de))
    elif de < 0:
        parts.append("push away %d earth bead%s (−%d)" % (-de, "" if de == -1 else "s", -de))
    return " and ".join(parts) if parts else "leave the beads"


def _kind(before, after):
    h0, e0 = divmod(before, 5)
    h1, e1 = divmod(after, 5)
    if (h1 - h0) * (e1 - e0) < 0:
        return "five"
    return "direct"


def add_steps(digits, n):
    """Steps to add ``n`` (an integer in the abacus's smallest unit) to the
    number shown by ``digits`` (least significant first, each 0-9), working
    from the highest digit of ``n`` down, as on a real soroban.  Raises
    OverflowError if the answer doesn't fit."""
    ds, steps = list(digits), []
    for pos in range(len(str(n)) - 1, -1, -1):
        d = int(str(n)[::-1][pos])
        if d:
            _add_at(ds, pos, d, steps, 0)
    return steps


def _add_at(ds, pos, d, steps, depth, carrying=False):
    if pos >= len(ds):
        raise OverflowError("the answer does not fit on the abacus")
    cur = ds[pos]
    total = cur + d
    if total <= 9:
        kind = _kind(cur, total)
        what = "Carry 1" if carrying else "Add %d" % d
        how = {"direct": "%s: %s." % (what, moves_text(cur, total)),
               "five": "%s, using the 5-complement (%d is +5 −%d): %s." % (
                   what, d, 5 - d, moves_text(cur, total))}[kind]
        steps.append(Step(pos, pos, cur, total, kind, how))
        ds[pos] = total
        return
    # 10-complement: add 1 to the next rod to the left, take (10 - d) off here
    _add_at(ds, pos + 1, 1, steps, depth + 1, carrying=True)
    after = total - 10
    text = ("Add %d, using the 10-complement (%d is +10 −%d; the +10 is the carry of 1 to the "
            "next rod): %s." % (d, d, 10 - d, moves_text(cur, after)))
    steps.append(Step(pos, pos, cur, after, "ten", text))
    ds[pos] = after


def sub_steps(digits, n):
    """Steps to subtract ``n`` from the number shown by ``digits`` (least
    significant first).  Raises ValueError if ``n`` is bigger."""
    value = sum(d * 10 ** i for i, d in enumerate(digits))
    if n > value:
        raise ValueError("the abacus can't show a negative number")
    ds, steps = list(digits), []
    for pos in range(len(str(n)) - 1, -1, -1):
        d = int(str(n)[::-1][pos])
        if d:
            _sub_at(ds, pos, d, steps, borrowing=False)
    return steps


def _sub_at(ds, pos, d, steps, borrowing):
    cur = ds[pos]
    if cur >= d:
        after = cur - d
        kind = _kind(cur, after)
        what = "Take back the 1 borrowed" if borrowing else "Take away %d" % d
        how = {"direct": "%s: %s." % (what, moves_text(cur, after)),
               "five": "%s, using the 5-complement (%d is −5 +%d): %s." % (
                   what, d, 5 - d, moves_text(cur, after))}[kind]
        steps.append(Step(pos, pos, cur, after, kind, how))
        ds[pos] = after
        return
    if pos + 1 >= len(ds):
        raise ValueError("the abacus can't show a negative number")
    _sub_at(ds, pos + 1, 1, steps, borrowing=True)     # take 1 from the next rod to the left
    after = cur + 10 - d
    if borrowing:
        text = ("This rod has nothing to lend, so it borrows 1 from the next rod and shows %d "
                "(−1 is −10 +%d): %s." % (after, 10 - d, moves_text(cur, after)))
    else:
        text = ("Take away %d, using the 10-complement (%d is −10 +%d; the −10 is the 1 borrowed from "
                "the next rod): %s." % (d, d, 10 - d, moves_text(cur, after)))
    steps.append(Step(pos, pos, cur, after, "ten", text))
    ds[pos] = after


def lesson(abacus, op, n):
    """Steps for ``op`` ("add" or "subtract") of ``n`` (in the abacus's smallest
    unit) on the abacus as it is now.  The abacus should be tidy (digits 0-9).
    Each Step's ``rod`` is the rod to change (left to right index)."""
    ds = list(reversed(abacus.digits()))               # least significant first
    steps = add_steps(ds, n) if op == "add" else sub_steps(ds, n)
    return [s._replace(rod=abacus.rods - 1 - s.pos) for s in steps]


def apply_step(abacus, step):
    abacus.set_digit(step.rod, step.after)


def parse_amount(text, decimals):
    """'12.5' -> 125 for an abacus with 1 decimal place; ValueError if it has
    more decimals than the abacus shows, or isn't a positive number."""
    text = text.strip().replace(",", "")
    if not text or text.count(".") > 1 or any(c not in "0123456789." for c in text):
        raise ValueError("Enter a number like 345 or 12.5")
    whole, _, frac = text.partition(".")
    if len(frac.rstrip("0")) > decimals:
        raise ValueError("This abacus shows %d decimal place%s." % (decimals, "" if decimals == 1 else "s"))
    frac = (frac + "0" * decimals)[:decimals]
    return int((whole or "0") + frac)


def random_units(abacus, rng=random):
    """A number of 2 to 5 digits (in the abacus's smallest unit, so with decimal
    places it reads like 12.34) to practise with."""
    digits = rng.randint(2, min(5, abacus.rods))
    return rng.randint(10 ** (digits - 1), 10 ** digits - 1)


# --------------------------------------------------------------------------
# The abacus on screen
# --------------------------------------------------------------------------
GAP, MARGIN = 56, 40                    # rod spacing and the space at either side
BEAD_W, BEAD_H = 38, 24
TRAVEL = 30                              # free space a bead can move through
FRAME_PAD, BEAM_H = 8, 16
WOOD, WOOD_DARK, BEAD, BEAD_ON, ROD = "#8a5a2b", "#5c3a17", "#4a2c14", "#e8a33b", "#c9b27a"
BED = "#efe2bf"
INK = "#2a1b0c"


class Layout:
    """Where everything goes for a style and number of rods (pure geometry)."""

    def __init__(self, style, rods):
        self.heaven, self.earth, _ = STYLES[style]
        self.rods = rods
        self.width = 2 * MARGIN + (rods - 1) * GAP + BEAD_W
        self.top = 10
        self.heaven_top = self.top + FRAME_PAD
        self.beam_top = self.heaven_top + self.heaven * BEAD_H + TRAVEL
        self.earth_top = self.beam_top + BEAM_H
        self.frame_bottom = self.earth_top + self.earth * BEAD_H + TRAVEL + FRAME_PAD
        self.height = self.frame_bottom + 66

    def rod_x(self, rod):
        return MARGIN + BEAD_W // 2 + rod * GAP

    def heaven_y(self, bead, active):
        """Centre of heaven bead ``bead`` (0 is the one beside the beam)."""
        if active:
            return self.beam_top - BEAD_H // 2 - bead * BEAD_H - 1
        return self.heaven_top + BEAD_H // 2 + (self.heaven - 1 - bead) * BEAD_H

    def earth_y(self, bead, active):
        if active:
            return self.earth_top + BEAD_H // 2 + bead * BEAD_H + 1
        return self.frame_bottom - FRAME_PAD - BEAD_H // 2 - (self.earth - 1 - bead) * BEAD_H

    def rod_at(self, x):
        """Index of the rod nearest x (None if x is off the frame)."""
        i = int(round((x - self.rod_x(0)) / float(GAP)))
        return i if 0 <= i < self.rods and abs(x - self.rod_x(i)) <= GAP // 2 else None

    def bead_at(self, y):
        """('heaven' | 'earth', bead index) nearest to y in that part of the
        frame, or None above, below or on the beam."""
        if self.heaven_top - 4 <= y < self.beam_top:
            return "heaven", min(range(self.heaven), key=lambda i: min(
                abs(y - self.heaven_y(i, True)), abs(y - self.heaven_y(i, False))))
        if self.earth_top <= y <= self.frame_bottom + 4:
            return "earth", min(range(self.earth), key=lambda i: min(
                abs(y - self.earth_y(i, True)), abs(y - self.earth_y(i, False))))
        return None


def short_place(power):
    """A short label for the place value a rod counts: 1, 10, 100, 1K, 10K...; .1, .01."""
    if power < 0:
        return "." + "0" * (-power - 1) + "1"
    units = {0: "1", 1: "10", 2: "100"}
    if power in units:
        return units[power]
    group, rest = divmod(power, 3)
    return ("1", "10", "100")[rest] + ("K", "M", "B", "T", "Qa")[group - 1]


class AbacusCanvas(tk.Canvas):
    """Draws the abacus; clicks on beads move them."""

    def __init__(self, master, abacus, on_change, on_select):
        self.abacus, self.on_change, self.on_select = abacus, on_change, on_select
        self.selected = None
        self.marked = None                    # a rod being pointed out by a lesson
        self.highlight, self.show_values = True, False
        self.layout = Layout(abacus.style, abacus.rods)
        super().__init__(master, width=self.layout.width, height=self.layout.height,
                         highlightthickness=0, bd=0, bg=BED, takefocus=1)
        self.bind("<ButtonPress-1>", self._click)
        self.draw_all()

    def reshape(self):
        """The abacus's style or rods changed: resize and draw again."""
        self.layout = Layout(self.abacus.style, self.abacus.rods)
        self.configure(width=self.layout.width, height=self.layout.height)
        self.selected = self.marked = None
        self.draw_all()

    def draw_all(self):
        self.delete("all")
        L, a = self.layout, self.abacus
        self.create_rectangle(MARGIN - 20, L.top, L.width - MARGIN + 20, L.frame_bottom,
                              fill=WOOD, outline=WOOD_DARK, width=4)
        self.create_rectangle(MARGIN - 12, L.heaven_top - 2, L.width - MARGIN + 12,
                              L.beam_top, fill=BED, outline=WOOD_DARK)
        self.create_rectangle(MARGIN - 12, L.earth_top, L.width - MARGIN + 12,
                              L.frame_bottom - FRAME_PAD + 2, fill=BED, outline=WOOD_DARK)
        self.create_rectangle(MARGIN - 20, L.beam_top, L.width - MARGIN + 20, L.earth_top,
                              fill=WOOD_DARK, outline=INK)
        for r in range(a.rods):
            x = L.rod_x(r)
            self.create_line(x, L.heaven_top - 2, x, L.frame_bottom - FRAME_PAD + 2, fill=ROD, width=3)
            power = a.place(r)
            if power == 0:
                self.create_oval(x - 4, (L.beam_top + L.earth_top) // 2 - 4, x + 4,
                                 (L.beam_top + L.earth_top) // 2 + 4, fill="#e8c24a", outline=INK)
            elif power % 3 == 0 and power > 0:
                self.create_oval(x - 2, (L.beam_top + L.earth_top) // 2 - 2, x + 2,
                                 (L.beam_top + L.earth_top) // 2 + 2, fill="#d8c9a0", outline="")
        for r in range(a.rods):
            self.draw_rod(r)

    def draw_rod(self, r):
        """(Re)draw one rod's beads, its digit and its place label."""
        L, a = self.layout, self.abacus
        self.delete("rod%d" % r)
        x = L.rod_x(r)
        tag = "rod%d" % r
        if r == self.selected or r == self.marked:
            colour = "#ffe08a" if r == self.marked else "#e3cf9c"
            # shade the two beds only, so the beam (and its unit dot) stays whole
            for top, bottom in ((L.heaven_top - 1, L.beam_top),
                                (L.earth_top, L.frame_bottom - FRAME_PAD + 1)):
                self.create_rectangle(x - GAP // 2 + 3, top, x + GAP // 2 - 3, bottom,
                                      fill=colour, outline="", tags=tag)
                self.create_line(x, top, x, bottom, fill=ROD, width=3, tags=tag)
        for i in range(L.heaven):
            on = i < a.h[r]
            self.bead(x, L.heaven_y(i, on), on, 5, tag)
        for i in range(L.earth):
            on = i < a.e[r]
            self.bead(x, L.earth_y(i, on), on, 1, tag)
        d = a.digit(r)
        y = L.frame_bottom + 26
        self.create_text(x, y, text=str(d), font=("Helvetica", -24, "bold"),
                         fill="#8a1c12" if r == self.marked else INK, tags=tag)
        power = a.place(r)
        self.create_text(x, y + 26, text=short_place(power), font=("Helvetica", -11),
                         fill="#5c4a30", tags=tag)

    def bead(self, x, y, on, value, tag):
        w, h = BEAD_W // 2, BEAD_H // 2
        pts = [x - w, y, x - w // 2 - 2, y - h, x + w // 2 + 2, y - h, x + w, y,
               x + w // 2 + 2, y + h, x - w // 2 - 2, y + h]
        fill = BEAD_ON if (on and self.highlight) else BEAD
        self.create_polygon(pts, fill=fill, outline=INK, width=2, tags=tag)
        self.create_line(x - w // 2, y - h + 4, x + w // 2, y - h + 4, fill="#ffffff" if on and self.highlight
                         else "#7d5230", tags=tag)
        if self.show_values:
            self.create_text(x, y, text=str(value), font=("Helvetica", -11, "bold"),
                             fill=INK if (on and self.highlight) else "#e8d9b8", tags=tag)

    def select(self, rod):
        old, self.selected = self.selected, rod
        for r in (old, rod):
            if r is not None:
                self.draw_rod(r)
        self.on_select(rod)

    def mark(self, rod):
        """Point out a rod (the one a lesson step is working on)."""
        old, self.marked = self.marked, rod
        for r in (old, rod):
            if r is not None:
                self.draw_rod(r)

    def refresh_rods(self, rods=None):
        for r in range(self.abacus.rods) if rods is None else rods:
            self.draw_rod(r)

    def set_options(self, highlight, show_values):
        self.highlight, self.show_values = bool(highlight), bool(show_values)
        self.refresh_rods()

    # ---- clicks --------------------------------------------------------------------------
    def click_at(self, x, y):
        """Handle a click; returns True if a bead moved."""
        L = self.layout
        rod = L.rod_at(x)
        if rod is None:
            return False
        which = L.bead_at(y)
        moved = False
        if which is not None:
            kind, i = which
            (self.abacus.click_heaven if kind == "heaven" else self.abacus.click_earth)(rod, i)
            moved = True
        self.select(rod)
        self.draw_rod(rod)
        if moved:
            self.on_change(rod)
        return moved

    def _click(self, e):
        self.focus_set()
        self.click_at(e.x, e.y)


# --------------------------------------------------------------------------
# Dialogs
# --------------------------------------------------------------------------
def _dialog(parent, title):
    win = ru.RWindow(parent.app, title=title, size=(10, 10), kind="dialog",
                     resizable=False, modal=True, owner=parent)
    win.body.configure(padx=14, pady=12)
    return win


def ask_number(parent, title, prompt, decimals, initial="", operation=False):
    """Ask for a number (and, with ``operation``, whether to add or subtract
    it).  Returns (units, "add"|"subtract") or None."""
    win = _dialog(parent, title)
    out, op_var = {"v": None}, tk.StringVar(value="add")
    if operation:
        row = ru.RFrame(win.body)
        row.pack(fill="x", pady=(0, 8))
        for key, label in (("add", "Add"), ("subtract", "Subtract")):
            ru.RRadiobutton(row, text=label, variable=op_var, value=key).pack(side="left", padx=(0, 12))
    ru.RLabel(win.body, text=prompt, anchor="w", justify="left").pack(fill="x")
    entry = ru.REntry(win.body, width=16)
    entry.pack(anchor="w", pady=(4, 0))
    entry.insert(0, initial)
    why = tk.StringVar()
    ru.RLabel(win.body, textvariable=why, font_key="small", anchor="w").pack(fill="x", pady=(6, 0))
    row = ru.RFrame(win.body)
    row.pack(fill="x", pady=(10, 0))

    def ok():
        try:
            units = parse_amount(entry.get(), decimals)
        except ValueError as e:
            why.set(str(e))
            return
        out["v"] = (units, op_var.get())
        win.destroy()

    ru.RButton(row, text="OK", default=True, min_width=70, command=ok).pack(side="right", padx=(8, 0))
    ru.RButton(row, text="Cancel", min_width=70, command=win.destroy).pack(side="right")
    win.bind("<Return>", lambda e: ok())
    win.bind("<Escape>", lambda e: win.destroy())
    win.fit()
    win.center(parent)
    entry.focus_set()
    entry.select_range(0, "end")
    win.wait_window()
    return out["v"]


HELP = """\
How the abacus works

Each vertical rod is one digit.  Beads count only when they are pushed up
against the beam in the middle:

  a bead ABOVE the beam (a "heaven" bead) is worth 5
  a bead BELOW the beam (an "earth" bead) is worth 1

so a rod with the heaven bead down and three earth beads up shows 5 + 3 = 8.
A soroban (Japan) has one heaven bead and four earth beads on each rod, so a
rod holds 0 to 9.  A suanpan (China) has two and five, so a rod can hold up
to 15; the extra beads were for the old 16-liang pound and for hexadecimal.

Place values

The rod marked with a yellow dot is the ones rod; moving left, the rods are
tens, hundreds, thousands, and so on (small dots mark the thousands, millions...).
Rods to the right of the ones rod, if you turn on decimal places, are tenths,
hundredths...  The number appears above the abacus in figures, in words, and as
expanded form (each rod's digit times its place value).

Moving beads

Click a bead to move it.  Beads between it and the beam move with it, just as
they do when you flick them with a thumb and finger.  Keys: Left / Right choose
a rod, 0-9 set its digit, Backspace clears it, C clears everything.

Adding and subtracting: the three techniques

  Direct       enough beads are free: just move them.
  5-complement the earth beads are full but the heaven bead is free:
               adding 4 to 3 is +5 −1: push the heaven bead down, lift 1 earth bead.
  10-complement the rod would go past 9: adding 7 to 6 is +10 −3: carry 1 to
               the rod on the left, take 3 off this one.
  Subtracting runs these backwards (taking 6 from 4: borrow 1 from the left,
  and add 4 here, since −6 is −10 +4).

Work from the highest digit down (the left), one digit of the second number at a time.
Abacus > Show Me How does it for you, one move at a time.

Practice

Practice > Set the Beads gives you a number to show on the abacus; Practice >
Read the Beads sets the abacus and asks you what number it shows.
"""


# --------------------------------------------------------------------------
# The window
# --------------------------------------------------------------------------
class AbacusWindow:
    def __init__(self, app):
        self.app = app
        cfg = ru.load_config()
        rods = cfg.get("abacus_rods")
        decimals = cfg.get("abacus_decimals")
        self.abacus = Abacus(cfg.get("abacus_style", "soroban"),
                             rods if rods in ROD_CHOICES else 13,
                             decimals if type(decimals) is int and 0 <= decimals <= MAX_DECIMALS else 0)
        self.coach = None                    # a lesson or practice in progress
        self.coach_buttons = []
        self.win = win = ru.RWindow(app, "Abacus", size=(760, 560), menubar=True, resizable=False)
        self.highlight_var = tk.IntVar(value=1 if cfg.get("abacus_highlight", True) else 0)
        self.values_var = tk.IntVar(value=1 if cfg.get("abacus_values", False) else 0)
        self.style_var = tk.StringVar(value=self.abacus.style)
        self.rods_var = tk.StringVar(value=str(self.abacus.rods))
        self.decimals_var = tk.StringVar(value=str(self.abacus.decimals))
        self.build_menus()
        body = ru.RFrame(win.body)
        body.pack(fill="both", expand=True, padx=10, pady=8)
        self.number = tk.StringVar()
        self.words = tk.StringVar()
        self.expand = tk.StringVar()
        big = ru.RLabel(body, textvariable=self.number, anchor="center")
        big.pack(fill="x")
        self.big = big
        ru.RLabel(body, textvariable=self.words, anchor="center", font_key="ui").pack(fill="x")
        ru.RLabel(body, textvariable=self.expand, anchor="center", font_key="small").pack(fill="x", pady=(0, 4))
        self.canvas = AbacusCanvas(body, self.abacus, self.bead_moved, self.rod_selected)
        self.canvas.set_options(self.highlight_var.get(), self.values_var.get())
        self.canvas.pack()
        self.info = tk.StringVar(value="Click a bead to move it.  Heaven bead = 5, earth bead = 1.")
        ru.RLabel(body, textvariable=self.info, anchor="w", font_key="small").pack(fill="x", pady=(4, 0))
        self.coach_frame = ru.RFrame(body)
        self.coach_text = tk.StringVar()
        self.coach_entry = None
        self.coach_label = ru.RLabel(self.coach_frame, textvariable=self.coach_text, anchor="w",
                                     justify="left", wraplength=720)
        self.coach_label.pack(fill="x", pady=(0, 4))
        self.coach_row = ru.RFrame(self.coach_frame)
        self.coach_row.pack(fill="x")
        btns = self.button_row = ru.RFrame(body)
        btns.pack(fill="x", pady=(8, 0))
        ru.RButton(btns, text="Clear", command=self.clear).pack(side="left", padx=(0, 8))
        ru.RButton(btns, text="Show Number…", command=self.show_number).pack(side="left", padx=(0, 8))
        ru.RButton(btns, text="Show Me How…", command=self.show_me_how).pack(side="left", padx=(0, 8))
        ru.RButton(btns, text="Help…", command=self.show_help).pack(side="right")
        for key in "0123456789":
            win.bind("<KeyPress-%s>" % key, self.keys(lambda k=int(key): self.type_digit(k)))
        win.bind("<Left>", self.keys(lambda: self.step_rod(-1)))
        win.bind("<Right>", self.keys(lambda: self.step_rod(1)))
        win.bind("<BackSpace>", self.keys(lambda: self.type_digit(0)))
        win.bind("<Delete>", self.keys(lambda: self.type_digit(0)))
        win.bind("<KeyPress-c>", self.keys(self.clear))
        win.bind("<KeyPress-C>", self.keys(self.clear))
        self.size_big_number()
        ru.on_theme_change(lambda th: self.size_big_number())
        self.show_state()
        win.fit()

    def size_big_number(self):
        try:
            ru.adjust_font(self.big, size=30, bold=True)
        except Exception:                          # (a Tk without that font; the theme's will do)
            pass

    def keys(self, fn):
        """A key binding that does nothing while you are typing in the answer box."""
        def handler(event):
            if self.coach_entry is not None:
                try:
                    if self.win.focus_get() is self.coach_entry:
                        return None
                except (tk.TclError, KeyError):
                    pass
            fn()
            return "break"
        return handler

    # ---- menus ------------------------------------------------------------------------------
    def build_menus(self):
        bar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Abacus…", command=lambda: ru.about(
            "Abacus", version=ru.__version__,
            text="A RetroUI demo.\n\nA soroban and a suanpan.  See the number each rod "
                 "stands for, and let the lessons show you how to add and subtract with "
                 "the complement techniques.", parent=self.win))
        f = bar.add_menu("File")
        f.add_command("Close Window", accelerator="Cmd+W", command=self.win.destroy)
        f.add_command("Quit", accelerator="Cmd+Q", command=self.app.quit)
        a = bar.add_menu("Abacus")
        a.add_command("Clear", accelerator="Cmd+K", command=self.clear)
        a.add_command("Show Number…", accelerator="Cmd+N", command=self.show_number)
        a.add_command("Random Number", command=self.random_number)
        a.add_command("Show Me How…", accelerator="Cmd+H", command=self.show_me_how)
        a.add_separator()
        for key, (_, _, title) in STYLES.items():
            a.add_radiobutton(title, self.style_var, key, command=lambda k=key: self.set_style(k))
        a.add_separator()
        rods = ru.RMenu()
        for n in ROD_CHOICES:
            rods.add_radiobutton("%d rods" % n, self.rods_var, str(n), command=lambda n=n: self.set_rods(n))
        a.add_cascade("Number of Rods", rods)
        dec = ru.RMenu()
        for n in range(MAX_DECIMALS + 1):
            dec.add_radiobutton("None (whole numbers)" if n == 0 else "%d decimal place%s" % (n, "" if n == 1 else "s"),
                                self.decimals_var, str(n), command=lambda n=n: self.set_decimals(n))
        a.add_cascade("Decimal Places", dec)
        v = bar.add_menu("View")
        v.add_checkbutton("Highlight Counted Beads", self.highlight_var, command=self.set_options)
        v.add_checkbutton("Show Bead Values", self.values_var, command=self.set_options)
        p = bar.add_menu("Practice")
        p.add_command("Set the Beads…", command=self.practice_set)
        p.add_command("Read the Beads…", command=self.practice_read)
        h = bar.add_menu("Help")
        h.add_command("How the Abacus Works…", command=self.show_help)
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name, command=lambda n=name: ru.set_theme(n, save=True))
        bar.bind_accelerators(self.win)

    # ---- showing the number -----------------------------------------------------------------------
    def show_state(self):
        a = self.abacus
        n = a.units()
        self.number.set(format_units(n, a.decimals))
        self.words.set(units_words(n, a.decimals))
        self.expand.set(expanded(a) if n else "nothing counted: every rod reads 0")

    def rod_selected(self, rod):
        a = self.abacus
        if rod is None:
            return
        d, p = a.digit(rod), a.place(rod)
        h, e = a.h[rod], a.e[rod]
        beads = []
        if h:
            beads.append("%d heaven bead%s × 5" % (h, "" if h == 1 else "s"))
        if e:
            beads.append("%d earth bead%s × 1" % (e, "" if e == 1 else "s"))
        count = " + ".join(beads) if beads else "no beads counted"
        value = d * 10.0 ** p if p < 0 else d * 10 ** p
        shown = ("%g" % value) if p < 0 else "{:,}".format(int(value))
        self.info.set("Rod %d — %s: %s = %d, and %d × %s = %s." % (
            rod + 1, place_name(p), count, d, d, ("%g" % 10.0 ** p) if p < 0 else "{:,}".format(10 ** p), shown))

    def bead_moved(self, rod):
        self.show_state()
        self.rod_selected(rod)

    def refresh_all(self):
        self.canvas.refresh_rods()
        self.show_state()
        if self.canvas.selected is not None:
            self.rod_selected(self.canvas.selected)

    # ---- simple commands -----------------------------------------------------------------------------
    def clear(self):
        self.stop_coach()
        self.abacus.clear()
        self.canvas.mark(None)
        self.refresh_all()

    def type_digit(self, d):
        rod = self.canvas.selected
        if rod is None or d > self.abacus.max_digit:
            self.win.bell()
            return
        self.abacus.set_digit(rod, d)
        self.canvas.draw_rod(rod)
        self.bead_moved(rod)

    def step_rod(self, delta):
        cur = self.canvas.selected
        rod = (self.abacus.unit_rod if cur is None else cur + delta)
        self.canvas.select(max(0, min(self.abacus.rods - 1, rod)))

    def show_number(self):
        got = ask_number(self.win, "Show Number", "Show this number on the abacus:",
                         self.abacus.decimals, initial=format_units(self.abacus.units(), self.abacus.decimals).replace(",", ""))
        if got is None:
            return
        self.set_units(got[0])

    def set_units(self, n):
        try:
            self.abacus.set_units(n)
        except OverflowError:
            ru.alert("That number is too big for %d rods." % self.abacus.rods, title="Abacus",
                     icon="stop", parent=self.win)
            return False
        self.refresh_all()
        return True

    def random_number(self):
        self.stop_coach()
        self.set_units(random_units(self.abacus))

    # ---- settings --------------------------------------------------------------------------------------
    def set_style(self, style):
        self.stop_coach()
        self.abacus.set_style(style)
        ru.save_config(abacus_style=style)
        self.style_var.set(style)
        self.reshape()

    def set_rods(self, n):
        self.stop_coach()
        self.abacus.resize(n)
        ru.save_config(abacus_rods=n)
        self.rods_var.set(str(n))
        self.reshape()

    def set_decimals(self, n):
        self.stop_coach()
        old_units, old_dec = self.abacus.units(), self.abacus.decimals
        self.abacus.resize(self.abacus.rods, n)
        try:                                       # the same number, now with n places (extra digits dropped)
            self.abacus.set_units(old_units * 10 ** self.abacus.decimals // 10 ** old_dec)
        except OverflowError:
            self.abacus.clear()
        ru.save_config(abacus_decimals=self.abacus.decimals)
        self.decimals_var.set(str(self.abacus.decimals))
        self.reshape()

    def reshape(self):
        self.canvas.reshape()
        self.show_state()
        self.info.set("Click a bead to move it.  Heaven bead = 5, earth bead = 1.")
        self.win.fit()

    def set_options(self):
        self.canvas.set_options(self.highlight_var.get(), self.values_var.get())
        ru.save_config(abacus_highlight=bool(self.highlight_var.get()),
                       abacus_values=bool(self.values_var.get()))

    # ---- the coach panel: lessons and practice ----------------------------------------------------------------
    def open_coach(self, text, buttons, entry=False):
        """Show the panel under the abacus with ``text`` and (label, command)
        buttons; ``entry`` adds a box to type an answer in."""
        for child in self.coach_row.winfo_children() or []:
            child.destroy()
        self.coach_entry = None
        if entry:
            self.coach_entry = ru.REntry(self.coach_row, width=14)
            self.coach_entry.pack(side="left", padx=(0, 8))
        for i, (label, cmd) in enumerate(buttons):
            ru.RButton(self.coach_row, text=label, default=(i == 0), command=cmd).pack(side="left", padx=(0, 8))
        self.coach_text.set(text)
        self.coach_frame.pack(fill="x", pady=(6, 0), before=self.button_row)
        if self.coach_entry is not None:
            self.coach_entry.focus_set()
        self.win.fit()

    def stop_coach(self):
        if self.coach is not None:
            self.coach = None
            self.canvas.mark(None)
        self.coach_frame.pack_forget()
        self.win.fit()

    # ---- lessons ----------------------------------------------------------------------------------------------------
    def show_me_how(self):
        a = self.abacus
        got = ask_number(self.win, "Show Me How", "The number to add or subtract (the abacus keeps "
                         "what it shows now):", a.decimals, operation=True)
        if got is None:
            return
        units, op = got
        if units == 0:
            ru.alert("Choose a number above zero.", title="Show Me How", icon="note", parent=self.win)
            return
        a.tidy()
        try:
            steps = lesson(a, op, units)
        except (ValueError, OverflowError) as e:
            ru.alert("Sorry, " + str(e) + ".", title="Show Me How", icon="stop", parent=self.win)
            return
        self.refresh_all()
        before = a.units()
        after = before + units if op == "add" else before - units
        word = "Adding" if op == "add" else "Subtracting"
        prep = "to" if op == "add" else "from"
        self.coach = {"kind": "lesson", "steps": steps, "i": 0, "op": op, "units": units,
                      "after": after, "before": before,
                      "title": "%s %s %s %s" % (word, format_units(units, a.decimals), prep,
                                                format_units(before, a.decimals))}
        self.lesson_intro()

    def lesson_intro(self):
        c = self.coach
        n = len(c["steps"])
        self.open_coach("%s.  Work from the highest digit of %s down.  %d step%s: press Next Step."
                        % (c["title"], format_units(c["units"], self.abacus.decimals), n,
                           "" if n == 1 else "s"),
                        [("Next Step", self.lesson_next), ("Show All", self.lesson_all),
                         ("Stop", self.stop_coach)])

    def lesson_next(self):
        c = self.coach
        if c is None or c.get("kind") != "lesson":
            return
        if c["i"] >= len(c["steps"]):
            self.lesson_done()
            return
        step = c["steps"][c["i"]]
        apply_step(self.abacus, step)
        c["i"] += 1
        self.canvas.mark(step.rod)
        self.canvas.select(step.rod)
        self.refresh_all()
        text = "Step %d of %d — the %s rod, %d → %d.  %s" % (
            c["i"], len(c["steps"]), place_name(self.abacus.place(step.rod)), step.before, step.after, step.text)
        if c["i"] >= len(c["steps"]):
            self.lesson_done(text)
        else:
            self.coach_text.set(text)

    def lesson_all(self):
        c = self.coach
        if c is None:
            return
        while c["i"] < len(c["steps"]):
            apply_step(self.abacus, c["steps"][c["i"]])
            c["i"] += 1
        self.refresh_all()
        self.lesson_done()

    def lesson_done(self, text=""):
        c = self.coach
        a = self.abacus
        self.canvas.mark(None)
        done = "Done!  %s = %s (%s)." % (c["title"], format_units(c["after"], a.decimals),
                                          units_words(c["after"], a.decimals))
        self.coach_text.set((text + "\n" if text else "") + done)
        for child in self.coach_row.winfo_children() or []:
            child.destroy()
        ru.RButton(self.coach_row, text="Close", default=True, command=self.stop_coach).pack(side="left")

    # ---- practice ----------------------------------------------------------------------------------------------------
    def practice_set(self):
        self.stop_coach()
        a = self.abacus
        a.clear()
        target = random_units(a)
        self.coach = {"kind": "set", "target": target}
        self.refresh_all()
        self.open_coach("Set the abacus to %s  (%s)." % (format_units(target, a.decimals),
                                                         units_words(target, a.decimals)),
                        [("Check", self.practice_check), ("Show Me", self.practice_show),
                         ("New Number", self.practice_set), ("Stop", self.stop_coach)])

    def practice_read(self):
        self.stop_coach()
        a = self.abacus
        a.tidy()
        target = random_units(a)
        a.set_units(target)
        self.coach = {"kind": "read", "target": target}
        self.refresh_all()
        self.open_coach("What number is on the abacus?  Type it and press Check.",
                        [("Check", self.practice_check), ("Show Me", self.practice_show),
                         ("New Number", self.practice_read), ("Stop", self.stop_coach)], entry=True)

    def practice_show(self):
        c = self.coach
        if c is None or c.get("kind") not in ("set", "read"):
            return
        a = self.abacus
        a.set_units(c["target"])
        self.refresh_all()
        self.coach_text.set("The abacus shows %s: %s." % (format_units(c["target"], a.decimals),
                                                          expanded(a)))

    def practice_check(self):
        c = self.coach
        if c is None or c.get("kind") not in ("set", "read"):
            return
        a = self.abacus
        target = c["target"]
        if c["kind"] == "set":
            if a.units() == target and a.is_tidy():
                self.coach_text.set("Correct!  That is %s.  Press New Number to try another." %
                                    units_words(target, a.decimals))
                return
            self.coach_text.set(self.hint(target))
            return
        try:
            guess = parse_amount(self.coach_entry.get(), a.decimals)
        except ValueError as e:
            self.coach_text.set(str(e))
            return
        if guess == target:
            self.coach_text.set("Correct!  %s is %s.  Press New Number for another." % (
                format_units(target, a.decimals), units_words(target, a.decimals)))
        else:
            self.coach_text.set("Not quite.  Read each rod from the left: heaven bead 5 plus the earth "
                                "beads, rod by rod.  Try again, or press Show Me.")

    def hint(self, target):
        """Say which rod is wrong when setting a number."""
        a = self.abacus
        want = [int(ch) for ch in ("%0*d" % (a.rods, target))]
        for r in range(a.rods):
            if a.digit(r) != want[r]:
                self.canvas.mark(r)
                return ("Not yet: the %s rod shows %d but needs %d.  (Heaven bead 5, earth beads 1 each.)"
                        % (place_name(a.place(r)), a.digit(r), want[r]))
        return "Tidy up: a rod holds more than 9."

    # ---- help -----------------------------------------------------------------------------------------------------------
    def show_help(self):
        win = ru.RWindow(self.app, title="How the Abacus Works", size=(600, 480), owner=self.win)
        st = ru.ScrolledText(win.body, wrap="word")
        st.pack(fill="both", expand=True, padx=4, pady=4)
        st.widget.insert("1.0", HELP)
        st.widget.configure(state="disabled")
        win.center(self.win)


def main(theme=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("platinum"), icon=ICON)
    AbacusWindow(app)
    app.mainloop()


if __name__ == "__main__":
    if ru.handle_app_args(sys.argv[1:], __file__, **APP_OPTIONS):
        sys.exit()
    main(sys.argv[1] if len(sys.argv) > 1 else None)
