#!/usr/bin/env python3
"""RetroUI demo: a simple spreadsheet.

A grid of 26 columns (A-Z) by 99 rows.  Type a number, some text, or a
formula starting with "=": arithmetic (+ - * / ^ and parentheses), cell
references such as =A1+B2*2, and the functions SUM, AVERAGE, MIN, MAX, COUNT,
ABS, ROUND, INT and SQRT, which take numbers, cells and ranges (=SUM(A1:A9)).
While typing a formula, click a cell to insert its name.  Sheets open and save
as CSV, formulas included.  Everything, down to the grid, is drawn by the
current theme.

    python3 demo_spreadsheet.py [theme] [file.csv]
    python3 demo_spreadsheet.py --build-app [DIR]   # macOS "RetroUI Sheet.app"
"""

import csv
import math
import os
import re
import tkinter as tk

import retroui as ru
from retroui import draw as d

NCOLS, NROWS = 26, 99

# app icon: a little grid with a highlighted cell
ICON = ru.Icon.pixel_art([
    "KKKKKKKKKKKKKKKKK",
    "KGGGKGGGGKGGGGKGK",
    "KKKKKKKKKKKKKKKKK",
    "KGGKWWWWKWWWWKWWK",
    "KGGKWWWWKWWWWKWWK",
    "KKKKKKKKKKKKKKKKK",
    "KGGKWWWWKBBBBKWWK",
    "KGGKWWWWKBBBBKWWK",
    "KKKKKKKKKKKKKKKKK",
    "KGGKWWWWKWWWWKWWK",
    "KGGKWWWWKWWWWKWWK",
    "KKKKKKKKKKKKKKKKK",
    "KGGKWWWWKWWWWKWWK",
    "KGGKWWWWKWWWWKWWK",
    "KKKKKKKKKKKKKKKKK",
], {"K": (0, 0, 0), "W": (255, 255, 255), "G": (190, 190, 190), "B": (60, 120, 220)},
    plate=((215, 235, 215), (150, 190, 150)))
APP_OPTIONS = dict(name="RetroUI Sheet", icon=ICON,
                   documents=[("CSV spreadsheet", ["csv"])])


# --------------------------------------------------------------------------
# Cell names
# --------------------------------------------------------------------------
def col_name(c):
    return chr(ord("A") + c)


def cell_name(c, r):
    return "%s%d" % (col_name(c), r + 1)


REF_RE = re.compile(r"\$?([A-Za-z])\$?([0-9]+)$")


def parse_ref(s):
    """"B12" -> (1, 11), or None if it isn't a cell on the sheet."""
    m = REF_RE.match(s.strip())
    if not m:
        return None
    c, r = ord(m.group(1).upper()) - ord("A"), int(m.group(2)) - 1
    if 0 <= c < NCOLS and 0 <= r < NROWS:
        return c, r
    return None


# --------------------------------------------------------------------------
# Formulas
# --------------------------------------------------------------------------
class CellError(Exception):
    """An error value such as #DIV/0!, shown in the cell."""

    def __init__(self, code):
        super().__init__(code)
        self.code = code


TOKEN_RE = re.compile(r"""\s*(?:
    (?P<num>\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?) |
    (?P<str>"[^"]*") |
    (?P<name>\$?[A-Za-z]+\$?\d*) |
    (?P<op>[-+*/^&(),:%])
)""", re.X)


def tokenize(src):
    out, pos = [], 0
    src = src.rstrip()
    while pos < len(src):
        m = TOKEN_RE.match(src, pos)
        if not m or m.end() == pos:
            raise CellError("#ERROR!")
        pos = m.end()
        kind = m.lastgroup
        out.append((kind, m.group(kind)))
    return out


def _avg(xs):
    if not xs:
        raise CellError("#DIV/0!")
    return sum(xs) / len(xs)


def _round(x, n=0):
    n = int(n)
    q = 10 ** n
    return math.floor(abs(x) * q + 0.5) / q * (1 if x >= 0 else -1)


def _sqrt(x):
    if x < 0:
        raise CellError("#NUM!")
    return math.sqrt(x)


# name -> (function, takes a flat list of every argument's numbers)
FUNCTIONS = {
    "SUM": (sum, True),
    "AVERAGE": (_avg, True),
    "AVG": (_avg, True),
    "MIN": (lambda xs: min(xs) if xs else 0.0, True),
    "MAX": (lambda xs: max(xs) if xs else 0.0, True),
    "COUNT": (lambda xs: float(len(xs)), True),
    "ABS": (abs, False),
    "ROUND": (_round, False),
    "INT": (lambda x: float(math.floor(x)), False),
    "SQRT": (_sqrt, False),
}


class _Parser:
    """Recursive descent over the tokens, evaluating as it goes.

        expr    := concat
        concat  := sum ('&' sum)*
        sum     := term (('+'|'-') term)*
        term    := power (('*'|'/') power)*
        power   := unary ('^' unary)*
        unary   := ('-'|'+') unary | postfix
        postfix := atom '%'?
        atom    := number | "string" | ref | func '(' args ')' | '(' expr ')'
    """

    def __init__(self, sheet, tokens):
        self.sheet, self.toks, self.i = sheet, tokens, 0

    def peek(self):
        return self.toks[self.i] if self.i < len(self.toks) else (None, None)

    def take(self, value=None):
        tok = self.peek()
        if tok[0] is None or (value is not None and tok[1] != value):
            raise CellError("#ERROR!")
        self.i += 1
        return tok

    def parse(self):
        v = self.expr()
        if self.i != len(self.toks):
            raise CellError("#ERROR!")
        return v

    def num(self, v):
        if v is None:
            return 0.0
        if isinstance(v, str):
            raise CellError("#VALUE!")
        return v

    def expr(self):
        v = self.sum()
        while self.peek() == ("op", "&"):
            self.take()
            w = self.sum()
            v = fmt_value(v) + fmt_value(w)
        return v

    def sum(self):
        v = self.term()
        while self.peek()[1] in ("+", "-") and self.peek()[0] == "op":
            op = self.take()[1]
            w = self.num(self.term())
            v = self.num(v) + w if op == "+" else self.num(v) - w
        return v

    def term(self):
        v = self.power()
        while self.peek()[1] in ("*", "/") and self.peek()[0] == "op":
            op = self.take()[1]
            w = self.num(self.power())
            if op == "*":
                v = self.num(v) * w
            else:
                if w == 0:
                    raise CellError("#DIV/0!")
                v = self.num(v) / w
        return v

    def power(self):
        v = self.unary()
        while self.peek() == ("op", "^"):
            self.take()
            w = self.num(self.unary())
            try:
                v = float(self.num(v) ** w)
            except (OverflowError, ZeroDivisionError, TypeError):
                raise CellError("#NUM!")
            if isinstance(v, complex):
                raise CellError("#NUM!")
        return v

    def unary(self):
        if self.peek() in (("op", "-"), ("op", "+")):
            op = self.take()[1]
            v = self.num(self.unary())
            return -v if op == "-" else v
        return self.postfix()

    def postfix(self):
        v = self.atom()
        if self.peek() == ("op", "%"):
            self.take()
            v = self.num(v) / 100.0
        return v

    def atom(self):
        kind, val = self.take()
        if kind == "num":
            return float(val)
        if kind == "str":
            return val[1:-1]
        if kind == "op" and val == "(":
            v = self.expr()
            self.take(")")
            return v
        if kind == "name":
            fn = val.upper()
            if self.peek() == ("op", "("):
                return self.call(fn)
            ref = parse_ref(val)
            if ref is None:
                raise CellError("#NAME?" if val.isalpha() else "#REF!")
            if self.peek() == ("op", ":"):
                raise CellError("#VALUE!")        # a range outside a function
            return self.sheet.value(*ref)
        raise CellError("#ERROR!")

    def call(self, fn):
        if fn not in FUNCTIONS:
            raise CellError("#NAME?")
        func, flat = FUNCTIONS[fn]
        self.take("(")
        args = []
        if self.peek() != ("op", ")"):
            while True:
                args.append(self.argument())
                if self.peek() == ("op", ","):
                    self.take()
                    continue
                break
        self.take(")")
        if flat:
            nums = []
            for kind, v in args:
                if kind == "range":                  # ranges skip text and blanks
                    nums.extend(x for x in v if isinstance(x, float))
                else:
                    nums.append(self.num(v))
            return float(func(nums))
        if not args:
            raise CellError("#ERROR!")
        vals = []
        for kind, v in args:
            if kind == "range":
                raise CellError("#VALUE!")
            vals.append(self.num(v))
        try:
            return float(func(*vals))
        except TypeError:
            raise CellError("#ERROR!")

    def argument(self):
        """A range like A1:B3, or any expression."""
        kind, val = self.peek()
        nxt = self.toks[self.i + 1] if self.i + 1 < len(self.toks) else (None, None)
        if kind == "name" and nxt == ("op", ":"):
            a = parse_ref(val)
            self.i += 2
            b = parse_ref(self.take()[1])
            if a is None or b is None:
                raise CellError("#REF!")
            c0, c1 = sorted((a[0], b[0]))
            r0, r1 = sorted((a[1], b[1]))
            return "range", [self.sheet.value(c, r) for r in range(r0, r1 + 1)
                             for c in range(c0, c1 + 1)]
        return "value", self.expr()


def fmt_number(x):
    if x != x or x in (math.inf, -math.inf):
        return "#NUM!"
    if x == int(x) and abs(x) < 1e15:
        return str(int(x))
    return "%.10g" % x


def fmt_value(v):
    if v is None:
        return ""
    if isinstance(v, float):
        return fmt_number(v)
    if isinstance(v, CellError):
        return v.code
    return v


# --------------------------------------------------------------------------
# The sheet (no Tk in here, so it's easy to test)
# --------------------------------------------------------------------------
class Sheet:
    """Cell contents and their values.  A cell's value is None (empty),
    a float, a str, or a CellError."""

    def __init__(self):
        self.cells = {}            # (c, r) -> what the user typed
        self._cache = {}
        self._busy = set()

    def raw(self, c, r):
        return self.cells.get((c, r), "")

    def set(self, c, r, text):
        text = text.strip() if text.strip() == "" else text
        if text:
            self.cells[(c, r)] = text
        else:
            self.cells.pop((c, r), None)
        self._cache.clear()

    def clear(self):
        self.cells.clear()
        self._cache.clear()

    def value(self, c, r):
        """Value of a cell, for formulas: raises CellError for error cells."""
        v = self.result(c, r)
        if isinstance(v, CellError):
            raise CellError(v.code)
        return v

    def result(self, c, r):
        key = (c, r)
        if key in self._cache:
            return self._cache[key]
        if key in self._busy:
            raise CellError("#CIRC!")
        raw = self.cells.get(key, "")
        if raw.startswith("=") and len(raw) > 1:
            self._busy.add(key)
            try:
                v = _Parser(self, tokenize(raw[1:])).parse()
            except CellError as e:
                v = e
            except RecursionError:
                v = CellError("#CIRC!")
            finally:
                self._busy.discard(key)
        else:
            v = self.literal(raw)
        self._cache[key] = v
        return v

    @staticmethod
    def literal(raw):
        if raw == "":
            return None
        s = raw.strip().replace(",", "")
        try:
            return float(s[:-1]) / 100 if s.endswith("%") else float(s)
        except ValueError:
            return raw

    def display(self, c, r):
        return fmt_value(self.result(c, r))

    # ---- CSV -----------------------------------------------------------------
    def extent(self):
        """(columns, rows) actually used."""
        if not self.cells:
            return 0, 0
        return (max(c for c, _ in self.cells) + 1, max(r for _, r in self.cells) + 1)

    def rows(self):
        nc, nr = self.extent()
        return [[self.raw(c, r) for c in range(nc)] for r in range(nr)]

    def write_csv(self, path):
        with open(path, "w", newline="", encoding="utf-8") as f:
            csv.writer(f).writerows(self.rows())

    def read_csv(self, path):
        with open(path, newline="", encoding="utf-8-sig") as f:
            data = list(csv.reader(f))
        self.clear()
        for r, row in enumerate(data[:NROWS]):
            for c, text in enumerate(row[:NCOLS]):
                if text:
                    self.cells[(c, r)] = text
        return len(data) > NROWS or any(len(row) > NCOLS for row in data)


# --------------------------------------------------------------------------
# The grid
# --------------------------------------------------------------------------
class Grid(tk.Canvas):
    """Draws the visible part of the sheet with the theme's colours."""

    COL_W = 84
    HEAD_W = 36

    def __init__(self, master, sheet, on_select, on_click_while_editing):
        super().__init__(master, highlightthickness=0, bd=0, takefocus=1,
                         width=self.HEAD_W + 6 * self.COL_W, height=360)
        self.sheet = sheet
        self.on_select = on_select
        self.on_click_while_editing = on_click_while_editing
        self.top = self.left = 0          # first visible row / column
        self.cur = (0, 0)
        self.vbar = self.hbar = None
        ru.attach(self)
        self.apply_theme(ru.get_theme())
        self.bind("<Configure>", lambda e: self.redraw())
        self.bind("<ButtonPress-1>", self._click)
        self.bind("<MouseWheel>", self._wheel)
        self.bind("<Shift-MouseWheel>", lambda e: self._wheel(e, horizontal=True))
        self.bind("<Button-4>", lambda e: self.scroll_rows(-3))
        self.bind("<Button-5>", lambda e: self.scroll_rows(3))

    def destroy(self):
        ru.detach(self)
        super().destroy()

    def apply_theme(self, theme):
        col = theme.colors
        self.configure(bg=col["field"])
        self.font = theme.font("text")
        self.head_font = theme.font("small")
        self.row_h = self.font.metrics("linespace") + 6
        self.c = col
        self.redraw()

    # ---- geometry --------------------------------------------------------
    def visible(self):
        w, h = max(self.winfo_width(), 50), max(self.winfo_height(), 50)
        ncols = max(1, (w - self.HEAD_W) // self.COL_W)
        nrows = max(1, (h - self.row_h) // self.row_h)
        return ncols, nrows

    def cell_at(self, x, y):
        if x < self.HEAD_W or y < self.row_h:
            return None
        c = self.left + (x - self.HEAD_W) // self.COL_W
        r = self.top + (y - self.row_h) // self.row_h
        if 0 <= c < NCOLS and 0 <= r < NROWS:
            return int(c), int(r)
        return None

    def cell_box(self, c, r):
        x = self.HEAD_W + (c - self.left) * self.COL_W
        y = self.row_h + (r - self.top) * self.row_h
        return x, y, x + self.COL_W, y + self.row_h

    # ---- drawing ---------------------------------------------------------
    def redraw(self):
        if not hasattr(self, "c"):
            return
        d.clear(self)
        c = self.c
        w, h = self.winfo_width(), self.winfo_height()
        ncols, nrows = self.visible()
        cc, cr = self.cur
        rh, hw, cw = self.row_h, self.HEAD_W, self.COL_W
        face, fg, line = c["face"], c["fg"], c["shade"]

        # headers
        d.fill(self, 0, 0, w, rh, face)
        d.fill(self, 0, 0, hw, h, face)
        for i in range(ncols + 1):
            col = self.left + i
            if col >= NCOLS:
                break
            x = hw + i * cw
            sel = col == cc
            if sel:
                d.fill(self, x, 0, x + cw, rh, c["select"])
            d.text(self, x + cw // 2, rh // 2, col_name(col), self.head_font,
                   c["select_fg"] if sel else fg, anchor="center")
        for j in range(nrows + 1):
            row = self.top + j
            if row >= NROWS:
                break
            y = rh + j * rh
            sel = row == cr
            if sel:
                d.fill(self, 0, y, hw, y + rh, c["select"])
            d.text(self, hw // 2, y + rh // 2, str(row + 1), self.head_font,
                   c["select_fg"] if sel else fg, anchor="center")

        # cells
        last_c = min(NCOLS, self.left + ncols + 1)
        last_r = min(NROWS, self.top + nrows + 1)
        right = hw + (last_c - self.left) * cw
        bottom = rh + (last_r - self.top) * rh
        for col in range(self.left, last_c + 1):
            x = hw + (col - self.left) * cw
            d.vline(self, x, rh, bottom, line)
        for row in range(self.top, last_r + 1):
            y = rh + (row - self.top) * rh
            d.hline(self, hw, right, y, line)
        d.hline(self, 0, w, rh - 1, c["border"])
        d.vline(self, hw - 1, 0, h, c["border"])
        if right < w:
            d.fill(self, right + 1, rh, w, h, c["window"])
        if bottom < h:
            d.fill(self, hw, bottom + 1, w, h, c["window"])

        for (col, row) in list(self.sheet.cells):
            if not (self.left <= col < last_c and self.top <= row < last_r):
                continue
            v = self.sheet.result(col, row)
            s = fmt_value(v)
            if not s:
                continue
            x0, y0, x1, y1 = self.cell_box(col, row)
            if isinstance(v, float):
                s = s if self.font.measure(s) <= cw - 8 else "#" * max(1, (cw - 8) // max(
                    1, self.font.measure("#")))
                d.text(self, x1 - 4, (y0 + y1) // 2, s, self.font, c["field_fg"], anchor="e")
            elif isinstance(v, CellError):
                d.text(self, (x0 + x1) // 2, (y0 + y1) // 2, s, self.font, c["field_fg"],
                       anchor="center")
            else:
                # text spills over into empty cells to its right, as usual
                span = 1
                while (col + span < last_c and (col + span, row) not in self.sheet.cells
                       and self.font.measure(s) > span * cw - 8):
                    span += 1
                if span > 1:
                    d.fill(self, x0 + 1, y0 + 1, x0 + span * cw - 1, y1 - 1, c["field"])
                d.text(self, x0 + 4, (y0 + y1) // 2, d.ellipsize(s, self.font, span * cw - 8),
                       self.font, c["field_fg"])

        # current cell
        if self.left <= cc < last_c and self.top <= cr < last_r:
            x0, y0, x1, y1 = self.cell_box(cc, cr)
            d.frame(self, x0, y0, x1 + 1, y1 + 1, c["border"], width=2)
        self.update_bars()

    def update_bars(self):
        ncols, nrows = self.visible()
        if self.vbar:
            self.vbar.set(self.top / NROWS, min(1.0, (self.top + nrows) / NROWS))
        if self.hbar:
            self.hbar.set(self.left / NCOLS, min(1.0, (self.left + ncols) / NCOLS))

    # ---- scrolling ---------------------------------------------------------
    def _scroll(self, axis, *args):
        ncols, nrows = self.visible()
        n, total = (nrows, NROWS) if axis == "y" else (ncols, NCOLS)
        pos = self.top if axis == "y" else self.left
        if args[0] == "moveto":
            pos = int(round(float(args[1]) * total))
        elif args[0] == "scroll":
            step = int(args[1]) * (max(1, n - 1) if args[2] == "pages" else 1)
            pos += step
        pos = max(0, min(pos, total - n))
        if axis == "y":
            self.top = pos
        else:
            self.left = pos
        self.redraw()

    def yview(self, *args):
        self._scroll("y", *args)

    def xview(self, *args):
        self._scroll("x", *args)

    def scroll_rows(self, n):
        self._scroll("y", "scroll", n, "units")

    def _wheel(self, e, horizontal=False):
        step = -e.delta if abs(e.delta) < 120 else -e.delta // 120
        step = max(-5, min(5, step)) or (1 if e.delta < 0 else -1)
        self._scroll("x" if horizontal else "y", "scroll", step, "units")

    def see(self, c, r):
        ncols, nrows = self.visible()
        if r < self.top:
            self.top = r
        elif r >= self.top + nrows:
            self.top = r - nrows + 1
        if c < self.left:
            self.left = c
        elif c >= self.left + ncols:
            self.left = c - ncols + 1

    # ---- selection -------------------------------------------------------
    def select(self, c, r):
        c = max(0, min(NCOLS - 1, c))
        r = max(0, min(NROWS - 1, r))
        self.cur = (c, r)
        self.see(c, r)
        self.redraw()
        self.on_select()

    def step(self, dc, dr):
        self.select(self.cur[0] + dc, self.cur[1] + dr)

    def _click(self, e):
        hit = self.cell_at(e.x, e.y)
        if hit is None:
            return
        if self.on_click_while_editing(*hit):
            return
        self.focus_set()
        self.select(*hit)


# --------------------------------------------------------------------------
# Document window
# --------------------------------------------------------------------------
class SheetWindow:
    count = 0
    docs = []

    def __init__(self, app, path=None, blank=False):
        self.app = app
        self.path = path
        self.sheet = Sheet()
        self.dirty = False
        self.undo_stack, self.redo_stack = [], []
        SheetWindow.count += 1
        self.untitled = "Untitled %d" % SheetWindow.count
        n = len(SheetWindow.docs)
        self.win = win = ru.RWindow(app, self.name(), size=(600, 440), menubar=True,
                                    pos=(60 + 26 * n, 50 + 26 * n), on_close=self.close)
        SheetWindow.docs.append(self)
        self.build_menus()

        # formula bar -----------------------------------------------------
        bar = ru.RFrame(win.body)
        bar.pack(fill="x", padx=6, pady=(6, 6))
        self.ref_label = ru.RLabel(bar, width=5, anchor="w")
        self.ref_label.pack(side="left")
        self.entry = ru.REntry(bar)
        self.entry.pack(side="left", fill="x", expand=True)
        self.entry.bind("<Return>", lambda e: self.commit(0, 1))
        self.entry.bind("<KP_Enter>", lambda e: self.commit(0, 1))
        self.entry.bind("<Shift-Return>", lambda e: self.commit(0, -1))
        self.entry.bind("<Tab>", lambda e: self.commit(1, 0))
        self.entry.bind("<Shift-Tab>", lambda e: self.commit(-1, 0))
        self.entry.bind("<ISO_Left_Tab>", lambda e: self.commit(-1, 0))
        self.entry.bind("<Escape>", lambda e: self.cancel())
        self.entry.bind("<Up>", lambda e: self.commit(0, -1))
        self.entry.bind("<Down>", lambda e: self.commit(0, 1))
        self.entry.bind("<FocusIn>", lambda e: setattr(self, "editing", True), add="+")
        self.editing = False
        ru.RSeparator(win.body).pack(fill="x")

        # grid + scrollbars ---------------------------------------------------
        area = ru.RFrame(win.body)
        area.pack(fill="both", expand=True)
        self.grid = g = Grid(area, self.sheet, self.selected, self.click_while_editing)
        g.vbar = ru.RScrollbar(area, "vertical", command=g.yview, borders="")
        g.hbar = ru.RScrollbar(area, "horizontal", command=g.xview, borders="")
        g.grid(row=0, column=0, sticky="nsew")
        g.vbar.grid(row=0, column=1, sticky="ns")
        g.hbar.grid(row=1, column=0, sticky="ew")
        corner = ru.RFrame(area)
        corner.grid(row=1, column=1, sticky="nsew")
        area.grid_rowconfigure(0, weight=1)
        area.grid_columnconfigure(0, weight=1)

        g.bind("<KeyPress>", self.grid_key)
        for key, (dc, dr) in {"Up": (0, -1), "Down": (0, 1), "Left": (-1, 0),
                              "Right": (1, 0), "Return": (0, 1), "KP_Enter": (0, 1),
                              "Tab": (1, 0), "Shift-Tab": (-1, 0),
                              "Shift-Return": (0, -1)}.items():
            g.bind("<%s>" % key, lambda e, dc=dc, dr=dr: (g.step(dc, dr), "break")[1])
        g.bind("<Prior>", lambda e: (g.step(0, -g.visible()[1]), "break")[1])
        g.bind("<Next>", lambda e: (g.step(0, g.visible()[1]), "break")[1])
        g.bind("<Home>", lambda e: (g.select(0, g.cur[1]), "break")[1])
        g.bind("<BackSpace>", lambda e: (self.clear_cell(), "break")[1])
        g.bind("<Delete>", lambda e: (self.clear_cell(), "break")[1])
        g.bind("<F2>", lambda e: self.start_edit())
        g.bind("<Double-Button-1>", lambda e: self.start_edit())

        self.status = tk.StringVar()
        ru.RLabel(win.body, textvariable=self.status, font_key="small", anchor="w").pack(
            fill="x", padx=8, pady=(2, 3))

        self.menubar.bind_accelerators(win)
        self.menubar.bind_accelerators(self.entry)
        self.menubar.bind_accelerators(g)

        if path:
            self.load(path)
        elif not blank:
            self.sample()
        self.selected()
        g.focus_set()

    def sample(self):
        for ref, text in (("A1", "Item"), ("B1", "Qty"), ("C1", "Price"), ("D1", "Total"),
                          ("A2", "Floppies"), ("B2", "10"), ("C2", "1.25"),
                          ("A3", "Mouse pad"), ("B3", "2"), ("C3", "4.50"),
                          ("A4", "Modem 2400"), ("B4", "1"), ("C4", "89.95"),
                          ("A6", "Grand total"), ("D6", "=SUM(D2:D4)"),
                          ("A7", "Average price"), ("D7", "=ROUND(AVERAGE(C2:C4), 2)")):
            self.sheet.set(*parse_ref(ref), text)
        for r in (2, 3, 4):
            self.sheet.set(3, r - 1, "=B%d*C%d" % (r, r))
        self.dirty = False

    # ---- menus ------------------------------------------------------------
    def build_menus(self):
        bar = self.menubar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Sheet…", command=lambda: ru.about(
            "RetroUI Sheet", version=ru.__version__,
            text="A simple spreadsheet built with RetroUI.\n\n"
                 "Formulas start with “=”, e.g. =A1+B2 or =SUM(A1:A9).  Also AVERAGE, MIN, "
                 "MAX, COUNT, ABS, ROUND, INT and SQRT.  Sheets save as CSV.",
            parent=self.win))

        f = bar.add_menu("File")
        f.add_command("New", accelerator="Cmd+N", command=lambda: SheetWindow(self.app, blank=True))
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
        e.add_command("Cut", accelerator="Cmd+X", command=self.cut)
        e.add_command("Copy", accelerator="Cmd+C", command=self.copy)
        e.add_command("Paste", accelerator="Cmd+V", command=self.paste)
        e.add_command("Clear", command=self.clear_cell)

        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))

    # ---- naming ------------------------------------------------------------
    def name(self):
        return os.path.basename(self.path) if self.path else self.untitled

    # ---- editing -----------------------------------------------------------
    def selected(self):
        c, r = self.grid.cur
        self.ref_label.configure(text=cell_name(c, r))
        self.entry.delete(0, "end")
        self.entry.insert(0, self.sheet.raw(c, r))
        self.editing = False
        v = self.sheet.result(c, r)
        raw = self.sheet.raw(c, r)
        if raw.startswith("="):
            self.status.set("%s = %s" % (cell_name(c, r), fmt_value(v)))
        else:
            self.status.set("Type a value or a formula such as =SUM(A1:A9)")

    def put(self, c, r, text):
        old = self.sheet.raw(c, r)
        if old == text:
            return
        self.undo_stack.append((c, r, old, text))
        self.redo_stack.clear()
        self.sheet.set(c, r, text)
        self.dirty = True

    def commit(self, dc, dr):
        c, r = self.grid.cur
        self.put(c, r, self.entry.get())
        self.editing = False
        self.grid.focus_set()
        self.grid.step(dc, dr)
        return "break"

    def cancel(self):
        self.selected()
        self.grid.focus_set()
        return "break"

    def start_edit(self, text=None):
        if text is not None:
            self.entry.delete(0, "end")
            self.entry.insert(0, text)
        self.entry.focus_set()
        self.entry.icursor("end")
        self.editing = True
        return "break"

    def grid_key(self, e):
        if e.state & 0x0C or not e.char or e.char < " " or e.char == "\x7f":
            return None                 # chords, arrows and so on
        if "\uf700" <= e.char <= "\uf8ff":       # macOS function-key characters
            return None
        return self.start_edit(e.char)

    def click_while_editing(self, c, r):
        """While typing a formula, clicking a cell inserts its name."""
        text = self.entry.get()
        if not (self.editing and self.entry.focus_get() is self.entry
                and text.startswith("=")):
            return False
        before = text[:self.entry.index("insert")].rstrip()
        if not before.endswith(("=", "(", ",", ":", "+", "-", "*", "/", "^", "&")):
            return False
        self.entry.insert("insert", cell_name(c, r))
        return True

    def clear_cell(self):
        c, r = self.grid.cur
        self.put(c, r, "")
        self.grid.redraw()
        self.selected()

    # ---- undo / clipboard ---------------------------------------------------
    def _apply(self, stack, other, which):
        if not stack:
            return
        c, r, old, new = stack.pop()
        other.append((c, r, old, new))
        self.sheet.set(c, r, old if which == "undo" else new)
        self.dirty = True
        self.grid.select(c, r)

    def undo(self):
        if self.editing:
            return
        self._apply(self.undo_stack, self.redo_stack, "undo")

    def redo(self):
        if self.editing:
            return
        self._apply(self.redo_stack, self.undo_stack, "redo")

    def copy(self):
        if self.editing:
            self.entry.event_generate("<<Copy>>")
            return
        self.win.clipboard_clear()
        self.win.clipboard_append(self.sheet.raw(*self.grid.cur))

    def cut(self):
        if self.editing:
            self.entry.event_generate("<<Cut>>")
            return
        self.copy()
        self.clear_cell()

    def paste(self):
        if self.editing:
            self.entry.event_generate("<<Paste>>")
            return
        try:
            text = self.win.clipboard_get()
        except tk.TclError:
            return
        # tab- or comma-separated text fills a block of cells
        c0, r0 = self.grid.cur
        rows = text.rstrip("\n").split("\n")
        for j, line in enumerate(rows):
            parts = line.split("\t") if "\t" in line else [line]
            for i, part in enumerate(parts):
                if c0 + i < NCOLS and r0 + j < NROWS:
                    self.put(c0 + i, r0 + j, part.rstrip("\r"))
        self.grid.redraw()
        self.selected()

    # ---- files ---------------------------------------------------------------
    def load(self, path):
        try:
            truncated = self.sheet.read_csv(path)
        except (OSError, UnicodeDecodeError, csv.Error) as e:
            ru.alert("Couldn't open “%s”.\n\n%s" % (os.path.basename(path),
                                                     getattr(e, "strerror", None) or e),
                     title="Open", icon="stop", parent=self.win)
            return False
        self.path = path
        self.dirty = False
        self.undo_stack.clear()
        self.redo_stack.clear()
        self.win.title(self.name())
        self.grid.top = self.grid.left = 0
        self.grid.select(0, 0)
        if truncated:
            ru.alert("Only the first %d rows and %d columns were loaded." % (NROWS, NCOLS),
                     title="Open", icon="caution", parent=self.win)
        return True

    def open(self, path=None):
        path = path or ru.ask_open_filename(self.win, "Open Sheet",
                                            filetypes=[("CSV spreadsheets", ".csv")])
        if not path:
            return
        if not self.path and not self.dirty and not self.undo_stack:
            self.load(path)
        else:
            SheetWindow(self.app, path)

    def write(self, path):
        if not os.path.splitext(path)[1]:
            path += ".csv"
        try:
            self.sheet.write_csv(path)
        except OSError as e:
            ru.alert("Couldn't save “%s”.\n\n%s" % (os.path.basename(path), e.strerror or e),
                     title="Save", icon="stop", parent=self.win)
            return False
        self.path = path
        self.dirty = False
        self.win.title(self.name())
        return True

    def save(self):
        if self.editing:
            self.commit(0, 0)
        return self.write(self.path) if self.path else self.save_as()

    def save_as(self):
        if self.editing:
            self.commit(0, 0)
        initial = self.path or os.path.join(os.path.expanduser("~"), self.untitled + ".csv")
        path = ru.ask_save_filename(self.win, "Save Sheet", initial=initial,
                                    filetypes=[("CSV spreadsheet", ".csv")])
        return self.write(path) if path else False

    def close(self):
        """Close the window, offering to save first.  Returns False if cancelled."""
        if self.editing and self.entry.get() != self.sheet.raw(*self.grid.cur):
            self.commit(0, 0)
        if self.dirty:
            ans = ru.alert("Save changes to “%s” before closing?" % self.name(),
                           ("Don't Save", "Cancel", "Save"), title="Close",
                           icon="caution", default=2, cancel=1, parent=self.win)
            if ans == "Cancel" or (ans == "Save" and not self.save()):
                return False
        if self in SheetWindow.docs:
            SheetWindow.docs.remove(self)
        self.win.destroy()
        return True


def quit_all():
    for doc in list(reversed(SheetWindow.docs)):
        if not doc.close():
            return
    ru.get_app().quit()


def main(theme=None, path=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("win31"), icon=ICON)
    SheetWindow(app, os.path.abspath(path) if path else None)

    def open_files(paths):       # dropped on the Dock icon / opened in Finder
        for p in paths:
            if SheetWindow.docs:
                SheetWindow.docs[-1].open(p)
            else:
                SheetWindow(app, p)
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
