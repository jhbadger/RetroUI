#!/usr/bin/env python3
"""RetroUI demo: Calculator.

One calculator, three personalities, chosen from the View menu or the
Settings dialog (and remembered for next time):

* Basic       - a pocket four-function calculator: operations are done as you
                go (2 + 3 x gives 5), with %, square root, 1/x and memory.
* Scientific  - trigonometry (degrees, radians or grads), logarithms, powers
                and roots, factorial, constants, parentheses and the usual
                operator precedence (2 + 3 x 4 = 14).  The Inv and Hyp boxes
                switch the function keys to their inverses and hyperbolics.
* RPN         - the same functions on a four-level stack, Reverse Polish
                style: 3 Enter 4 + gives 7.  The stack is shown above the
                display, and there are x<>y, roll, and Last x keys.

The keyboard works too: digits, + - * / ^ ( ) = %, Return, Backspace,
Delete (clear entry), C or Escape (clear), N (change sign), E (exponent).  In RPN
mode Return and Space are Enter.  The keys, display and window are drawn by
the current theme, so the calculator re-skins live from the Theme menu.

    python3 demo_calculator.py [theme]
    python3 demo_calculator.py --build-app [DIR]     # macOS "Calculator.app"
"""

import math
import tkinter as tk
import tkinter.font as tkfont

import retroui as ru
from retroui import draw as d

# app icon: a calculator
ICON = ru.Icon.pixel_art([
    "KKKKKKKKKKKKKKKK",
    "KWWWWWWWWWWWWWWK",
    "KWKKKKKKKKKKKKWK",
    "KWKGGGGGGGGGGKWK",
    "KWKKKKKKKKKKKKWK",
    "KWWWWWWWWWWWWWWK",
    "KWWKKWWKKWWKKWWK",
    "KWWKKWWKKWWKKWWK",
    "KWWWWWWWWWWWWWWK",
    "KWWKKWWKKWWKKWWK",
    "KWWKKWWKKWWKKWWK",
    "KWWWWWWWWWWWWWWK",
    "KWWKKWWKKWWRRWWK",
    "KWWKKWWKKWWRRWWK",
    "KWWWWWWWWWWWWWWK",
    "KKKKKKKKKKKKKKKK",
], {"K": (0, 0, 0), "W": (225, 225, 225), "G": (150, 205, 150), "R": (200, 70, 60)},
    plate=((120, 150, 190), (60, 85, 130)))
APP_OPTIONS = dict(name="Calculator", icon=ICON)

# (key, menu label)
MODES = [
    ("basic", "Basic"),
    ("scientific", "Scientific"),
    ("rpn", "Scientific (RPN)"),
]
ANGLES = [("deg", "Degrees"), ("rad", "Radians"), ("grad", "Grads")]

SYMBOLS = {"+": "+", "-": "-", "*": "×", "/": "÷", "mod": "mod",
           "pow": "^", "root": "root"}
MAX_DIGITS = 15


# --------------------------------------------------------------------------
# The calculator (no Tk here, so it can be tested on its own)
# --------------------------------------------------------------------------
class CalcError(Exception):
    """A result that can't be shown: divide by zero, domain error, overflow."""


def clean(v):
    """Round off binary noise (0.1 + 0.2 -> 0.3); raise CalcError if ``v``
    isn't a finite real number."""
    if isinstance(v, complex):
        raise CalcError("complex")
    if v != v or v in (math.inf, -math.inf):
        raise CalcError("overflow")
    return float("%.15g" % v) + 0.0                    # + 0.0 turns -0.0 into 0.0


def fmt(x):
    """A number as the display shows it (at most 12 significant digits)."""
    if x == 0:
        return "0"
    if x == int(x) and abs(x) < 1e12:
        return str(int(x))
    s = "%.12g" % x
    if "e" in s:
        mant, exp = s.split("e")
        s = "%se%d" % (mant, int(exp))
    return s


def parse_entry(text):
    """The number in a half-typed entry such as '3.', '-0' or '1.5e-'."""
    if "e" in text:
        mant, exp = text.split("e", 1)
        exp = exp.lstrip("+")
        if exp in ("", "-"):
            exp = "0"
        text = mant + "e" + exp
    if text in ("", "-", "."):
        return 0.0
    return float(text)


def _binary_op(op, a, b):
    try:
        if op == "+":
            r = a + b
        elif op == "-":
            r = a - b
        elif op == "*":
            r = a * b
        elif op == "/":
            if b == 0:
                raise CalcError("divide by zero")
            r = a / b
        elif op == "mod":
            if b == 0:
                raise CalcError("divide by zero")
            r = math.fmod(a, b)
        elif op == "pow":
            if a == 0 and b < 0:
                raise CalcError("divide by zero")
            r = a ** b
        elif op == "root":                      # the b-th root of a
            if b == 0:
                raise CalcError("zero root")
            if a < 0 and b == int(b) and int(b) % 2:
                r = -((-a) ** (1.0 / b))
            else:
                r = a ** (1.0 / b)
        else:
            raise CalcError("unknown operator")
    except (OverflowError, ZeroDivisionError, ValueError):
        raise CalcError("math error")
    return clean(r)


# keys that mean something different with the Inv box ticked
INVERSE = {"ln": "exp", "log": "exp10", "pow": "root", "sq": "cube",
           "sqrt": "cbrt", "int": "frac"}
TRIG = ("sin", "cos", "tan")
BINARY = ("+", "-", "*", "/", "mod", "pow", "root")
PRECEDENCE = {"+": 1, "-": 1, "*": 2, "/": 2, "mod": 2, "pow": 3, "root": 3}
CONSTANTS = {"pi": math.pi, "e": math.e}
UNARY = ("sin", "cos", "tan", "asin", "acos", "atan", "sinh", "cosh", "tanh",
         "asinh", "acosh", "atanh", "ln", "log", "exp", "exp10", "sq", "cube",
         "sqrt", "cbrt", "recip", "fact", "abs", "int", "frac")


class Calculator:
    """The brains.  Feed it keys with :meth:`press`; read :attr:`display`.

    ``mode`` is "basic" (each operator is carried out as soon as the next
    one is pressed), "scientific" (operator precedence and parentheses) or
    "rpn" (a four-level stack, X on top).  ``angle`` is "deg", "rad" or
    "grad".  Key names are the digits, ".", the operators in ``BINARY``,
    "=", "(", ")", the functions in ``UNARY`` ("sin", "ln", "sqrt"...),
    "pi", "e", "pct", "chs" (change sign), "eex" (exponent), "bs"
    (backspace), "ce", "c", the memory keys "mc" "mr" "ms" "mplus"
    "mminus", and for RPN "enter", "swap", "rolldn", "rollup" and "lastx".
    With ``inv`` / ``hyp`` set, the trig keys and the keys in ``INVERSE``
    become their inverses and hyperbolic forms; the flags clear after a use.
    """

    def __init__(self, mode="basic", angle="deg"):
        self.angle = angle if angle in dict(ANGLES) else "deg"
        self.memory = 0.0
        self.inv = self.hyp = False
        self.mode = mode if mode in dict(MODES) else "basic"
        self.reset()

    # state ---------------------------------------------------------------------
    def reset(self):
        """Clear everything but the memory."""
        self.entry = None           # text being typed, or None
        self.value = 0.0            # the number on show when not typing (not RPN)
        self.error = None
        self.vals, self.ops = [], []        # pending operations (not RPN)
        self.after_op = False
        self.repeat = None          # (op, operand) for repeated "="
        self.last = None
        self.rs = [0.0, 0.0, 0.0, 0.0]      # RPN stack: X, Y, Z, T
        self.lift = False           # RPN: will the next number push the stack?
        self.lastx = 0.0

    def set_mode(self, mode):
        """Change mode, carrying the number on the display across."""
        if mode not in dict(MODES) or mode == self.mode:
            return
        x = 0.0 if self.error else self.x
        self.mode = mode
        self.reset()
        self.inv = self.hyp = False
        if mode == "rpn":
            self.rs[0] = x
            self.lift = True
        else:
            self.value = x

    def set_angle(self, angle):
        if angle in dict(ANGLES):
            self.angle = angle

    @property
    def rpn(self):
        return self.mode == "rpn"

    @property
    def x(self):
        """The number in the display (the X register in RPN)."""
        if self.entry is not None:
            return parse_entry(self.entry)
        return self.rs[0] if self.rpn else self.value

    @property
    def display(self):
        if self.error:
            return "Error"
        if self.entry is not None:
            return self.entry
        return fmt(self.x)

    @property
    def depth(self):
        """Open parentheses."""
        return self.ops.count("(")

    def stack_lines(self):
        """RPN: the four registers as text, T first, X last."""
        t = [fmt(v) for v in self.rs]
        t[0] = self.display
        return t[::-1]

    def pending_text(self):
        """Algebraic modes: the operations waiting to be carried out."""
        out, i = [], 0
        for op in self.ops:
            if op == "(":
                out.append("(")
            else:
                out.append(fmt(self.vals[i]))
                out.append(SYMBOLS[op])
                i += 1
        return " ".join(out)

    # number entry ----------------------------------------------------------------
    def _begin(self):
        """Start typing a new number."""
        if self.rpn and self.lift:
            self.rs = [self.rs[0]] + self.rs[:3]
        self.entry = "0"
        self.lift = False

    def _commit(self):
        """Finish the number being typed (if any); returns the display value."""
        if self.entry is not None:
            v = clean(parse_entry(self.entry))
            self.entry = None
            if self.rpn:
                self.rs[0] = v
                self.lift = True
            else:
                self.value = v
        return self.rs[0] if self.rpn else self.value

    def _digit(self, ch):
        if self.entry is None:
            self._begin()
        e = self.entry
        if "e" in e:
            mant, exp = e.split("e", 1)
            sign = "-" if exp.startswith("-") else ""
            digits = exp.lstrip("+-")
            if len(digits) >= 3:
                return
            digits = digits.lstrip("0") + ch
            self.entry = "%se%s%s" % (mant, sign, digits)
        elif e == "0":
            self.entry = ch
        elif e == "-0":
            self.entry = "-" + ch
        elif len(e.replace("-", "").replace(".", "")) < MAX_DIGITS:
            self.entry = e + ch

    def _point(self):
        if self.entry is None:
            self._begin()
        if "." not in self.entry and "e" not in self.entry:
            self.entry += "."

    def _eex(self):
        if self.entry is None:
            self._begin()
            self.entry = "1"
        if "e" not in self.entry:
            self.entry += "e"

    def paste(self, text):
        """Enter a number from text (e.g. the clipboard).  Returns False if
        ``text`` isn't a plain finite number."""
        try:
            v = clean(float(text.strip().replace(",", "")))
        except (ValueError, CalcError):
            return False
        if self.error:
            return False
        s = repr(v) if abs(v) >= 1e12 or v == 0 else fmt(v)
        s = s.replace("e+", "e")
        if s.endswith(".0"):
            s = s[:-2]
        if self.entry is None:
            self._begin()
        self.entry = s
        return True

    def _chs(self):
        e = self.entry
        if e is None and self.x == 0:           # sign first, then the digits
            self._begin()
            self.entry = "-0"
        elif e is None:
            if self.rpn:
                self.rs[0] = -self.rs[0] + 0.0
            else:
                self.value = -self.value + 0.0
        elif "e" in e:
            mant, exp = e.split("e", 1)
            self.entry = "%se%s" % (mant, exp[1:] if exp.startswith("-") else "-" + exp)
        else:
            self.entry = e[1:] if e.startswith("-") else "-" + e

    def _backspace(self):
        if self.entry is None:
            return
        e = self.entry[:-1]
        self.entry = "0" if e in ("", "-") else e

    def _clear_entry(self):
        self.error = None
        self.entry = None
        if self.rpn:
            self.rs[0] = 0.0
            self.lift = False
        else:
            self.value = 0.0

    # arithmetic --------------------------------------------------------------------
    def _to_rad(self, x):
        if self.angle == "deg":
            return math.radians(math.fmod(x, 360.0))
        if self.angle == "grad":
            return math.fmod(x, 400.0) * math.pi / 200.0
        return x

    def _from_rad(self, r):
        if self.angle == "deg":
            return math.degrees(r)
        if self.angle == "grad":
            return r * 200.0 / math.pi
        return r

    def _function(self, name, x):
        try:
            if name in ("sin", "cos"):
                r = (math.sin if name == "sin" else math.cos)(self._to_rad(x))
                return 0.0 if abs(r) < 1e-15 else clean(r)
            if name == "tan":
                rad = self._to_rad(x)
                c = math.cos(rad)
                if abs(c) < 1e-15:
                    raise CalcError("tan undefined")
                return clean(math.sin(rad) / c)
            if name in ("asin", "acos"):
                if not -1 <= x <= 1:
                    raise CalcError("domain")
                return clean(self._from_rad((math.asin if name == "asin" else math.acos)(x)))
            if name == "atan":
                return clean(self._from_rad(math.atan(x)))
            if name in ("sinh", "cosh", "tanh", "asinh", "acosh", "atanh"):
                if name == "atanh" and not -1 < x < 1:
                    raise CalcError("domain")
                if name == "acosh" and x < 1:
                    raise CalcError("domain")
                return clean(getattr(math, name)(x))
            if name in ("ln", "log"):
                if x <= 0:
                    raise CalcError("domain")
                return clean(math.log(x) if name == "ln" else math.log10(x))
            if name == "exp":
                return clean(math.exp(x))
            if name == "exp10":
                return clean(10.0 ** x)
            if name == "sq":
                return clean(x * x)
            if name == "cube":
                return clean(x * x * x)
            if name == "sqrt":
                if x < 0:
                    raise CalcError("domain")
                return clean(math.sqrt(x))
            if name == "cbrt":
                return clean(math.copysign(abs(x) ** (1.0 / 3.0), x))
            if name == "recip":
                if x == 0:
                    raise CalcError("divide by zero")
                return clean(1.0 / x)
            if name == "fact":
                if x < 0 or x != int(x) or x > 170:
                    raise CalcError("domain")
                return clean(float(math.factorial(int(x))))
            if name == "abs":
                return abs(x)
            if name == "int":
                return float(math.trunc(x))
            if name == "frac":
                return clean(x - math.trunc(x))
        except (OverflowError, ZeroDivisionError, ValueError):
            raise CalcError("math error")
        raise CalcError("unknown function " + name)

    def _resolve(self, key):
        """Apply the Inv / Hyp flags to a function key's name."""
        if key in TRIG:
            name = key + "h" if self.hyp else key
            used = self.inv or self.hyp
            return ("a" + name if self.inv else name), used
        if self.inv and key in INVERSE:
            return INVERSE[key], True
        return key, False

    def _unary(self, name):
        x = self._commit()
        r = self._function(name, x)
        if self.rpn:
            self.lastx = x
            self.rs[0] = r
            self.lift = True
        else:
            self.value = r
            self.after_op = False

    def _constant(self, v):
        self._commit()
        if self.rpn:
            if self.lift:
                self.rs = [self.rs[0]] + self.rs[:3]
            self.rs[0] = v
            self.lift = True
        else:
            self.value = v
            self.after_op = False

    def _percent(self):
        x = self._commit()
        if self.rpn:
            self.lastx = x
            self.rs[0] = clean(self.rs[1] * x / 100.0)       # keeps Y, like the HP-12C
            self.lift = True
            return
        if self.ops and self.ops[-1] in BINARY and self.vals:
            base = self.vals[-1]
            x = base * x / 100.0 if self.ops[-1] in ("+", "-") else x / 100.0
        else:
            x = x / 100.0
        self.value = clean(x)
        self.after_op = False

    # algebraic operators -------------------------------------------------------------
    def _prec(self, op):
        return 1 if self.mode == "basic" else PRECEDENCE[op]

    def _reduce(self):
        op = self.ops.pop()
        b = self.vals.pop()
        a = self.vals.pop()
        self.vals.append(_binary_op(op, a, b))
        self.last = (op, b)

    def _binary(self, op):
        if self.after_op and self.entry is None and self.ops and self.ops[-1] != "(":
            self.ops.pop()                      # a second operator replaces the first
            self.value = self.vals.pop()
        self._commit()
        self.vals.append(self.value)
        prec, right = self._prec(op), op in ("pow", "root")
        while self.ops and self.ops[-1] != "(":
            top = self._prec(self.ops[-1])
            if top > prec or (top == prec and not right):
                self._reduce()
            else:
                break
        self.ops.append(op)
        self.value = self.vals[-1]
        self.after_op = True
        self.repeat = None

    def _equals(self):
        if self.entry is None and not self.ops and self.repeat:
            op, rhs = self.repeat               # "2 + 3 = =" keeps adding 3
            self.value = _binary_op(op, self.value, rhs)
            return
        self._commit()
        if not self.ops:
            return
        self.vals.append(self.value)
        self.last = None
        while self.ops:
            if self.ops[-1] == "(":
                self.ops.pop()
            else:
                self._reduce()
        self.value = self.vals.pop()
        self.vals = []
        self.repeat = self.last
        self.after_op = False

    def _open(self):
        if self.mode != "scientific":
            return
        self.ops.append("(")
        self.value = 0.0
        self.entry = None
        self.after_op = False

    def _close(self):
        if self.mode != "scientific" or "(" not in self.ops:
            return
        self._commit()
        self.vals.append(self.value)
        while self.ops[-1] != "(":
            self._reduce()
        self.ops.pop()
        self.value = self.vals.pop()
        self.after_op = False

    # RPN -----------------------------------------------------------------------------
    def _rpn_binary(self, op):
        x = self._commit()
        y = self.rs[1]
        r = _binary_op(op, y, x)
        self.lastx = x
        self.rs = [r, self.rs[2], self.rs[3], self.rs[3]]
        self.lift = True

    def _enter(self):
        self._commit()
        self.rs = [self.rs[0]] + self.rs[:3]
        self.lift = False

    # memory --------------------------------------------------------------------------
    def _memory(self, key):
        if key == "mc":
            self.memory = 0.0
        elif key == "mr":
            self._constant(self.memory)
        else:
            x = self._commit()
            if key == "ms":
                self.memory = x
            else:
                self.memory = clean(self.memory + (x if key == "mplus" else -x))

    # the keyboard --------------------------------------------------------------------
    def press(self, key):
        """Handle one key (see the class doc for the names)."""
        if self.error:
            if key in ("c", "ce"):
                self.error = None
                if key == "c":
                    self.reset()
                else:
                    self._clear_entry()
            return
        try:
            self._press(key)
        except CalcError as e:
            self.error = str(e) or "error"
            self.entry = None
            self.vals, self.ops, self.after_op = [], [], False

    def _press(self, key):
        if key in ("inv", "hyp"):
            setattr(self, key, not getattr(self, key))
            return
        if key.isdigit() and len(key) == 1:
            self._digit(key)
        elif key == ".":
            self._point()
        elif key == "chs":
            self._chs()
        elif key == "eex":
            self._eex()
        elif key == "bs":
            self._backspace()
        elif key == "ce":
            self._clear_entry()
        elif key == "c":
            self.reset()
        elif key in ("mc", "mr", "ms", "mplus", "mminus"):
            self._memory(key)
        elif key in CONSTANTS:
            self._constant(CONSTANTS[key])
        elif key == "pct":
            self._percent()
        elif key == "(":
            self._open()
        elif key == ")":
            self._close()
        elif key in ("enter", "=") and self.rpn:
            self._enter()
        elif key == "=":
            self._equals()
        elif self.rpn and key in ("swap", "rolldn", "rollup", "lastx"):
            self._stack_key(key)
        else:
            name, used = self._resolve(key)
            if name in BINARY:
                if self.rpn:
                    self._rpn_binary(name)
                else:
                    self._binary(name)
            elif name in UNARY:
                self._unary(name)
            else:
                return
            if used:                            # Inv and Hyp are for one key only
                self.inv = self.hyp = False

    def _stack_key(self, key):
        x = self._commit()
        if key == "swap":
            self.rs[0], self.rs[1] = self.rs[1], self.rs[0]
        elif key == "rolldn":
            self.rs = self.rs[1:] + self.rs[:1]
        elif key == "rollup":
            self.rs = self.rs[-1:] + self.rs[:-1]
        else:                                   # lastx
            self._constant(self.lastx)
            return
        self.lift = True


# --------------------------------------------------------------------------
# Key layouts: (key, label, row, column, row span, column span)
# --------------------------------------------------------------------------
def _pad(rpn):
    """The number pad shared by every mode (4 columns, 5 rows)."""
    last = [("chs", "±"), ("0", "0"), (".", "."),
            ("enter", "Enter") if rpn else ("=", "=")]
    rows = [[("bs", "Back"), ("ce", "CE"), ("c", "C"), ("/", "÷")],
            [("7", "7"), ("8", "8"), ("9", "9"), ("*", "×")],
            [("4", "4"), ("5", "5"), ("6", "6"), ("-", "-")],
            [("1", "1"), ("2", "2"), ("3", "3"), ("+", "+")],
            last]
    return rows


def layout(mode):
    """The keys for a mode as a list of (key, label, row, col, rspan, cspan),
    plus the number of columns."""
    cells = []
    if mode == "basic":
        rows = [[("mc", "MC"), ("mr", "MR"), ("mplus", "M+"), ("mminus", "M-")],
                [("sqrt", "√"), ("sq", "x²"), ("pct", "%"), ("recip", "1/x")]]
        rows += _pad(False)
        for r, row in enumerate(rows):
            for c, (k, lab) in enumerate(row):
                cells.append((k, lab, r, c, 1, 1))
        return cells, 4
    rpn = mode == "rpn"
    left = [[("sin", "sin"), ("cos", "cos"), ("tan", "tan"),
             ("swap", "x<>y"), ("rolldn", "R↓")] if rpn else
            [("sin", "sin"), ("cos", "cos"), ("tan", "tan"), ("(", "("), (")", ")")],
            [("ln", "ln"), ("log", "log"), ("pow", "x^y"), ("sq", "x²"), ("sqrt", "√")],
            [("fact", "n!"), ("recip", "1/x"), ("pi", "π"), ("e", "e"), ("pct", "%")],
            [("lastx", "LastX"), ("abs", "abs"), ("int", "Int"), ("mod", "mod"), ("eex", "EXP")] if rpn else
            [("abs", "abs"), ("int", "Int"), ("frac", "Frac"), ("mod", "mod"), ("eex", "EXP")],
            [("mc", "MC"), ("mr", "MR"), ("ms", "MS"), ("mplus", "M+"), ("mminus", "M-")]]
    for r, row in enumerate(left):
        for c, (k, lab) in enumerate(row):
            cells.append((k, lab, r, c, 1, 1))
    for r, row in enumerate(_pad(rpn)):
        for c, (k, lab) in enumerate(row):
            cells.append((k, lab, r, c + 6, 1, 1))     # column 5 is a gap
    return cells, 10


def key_labels(inv, hyp):
    """Labels for the keys that Inv and Hyp change."""
    out = {}
    for k in TRIG:
        name = k + "h" if hyp else k
        out[k] = ("a" + name) if inv else name
    if inv:
        out.update(ln="e^x", log="10^x", pow="y√x", sq="x³", sqrt="∛x", int="Frac")
    return out


# typed characters (layout-independent, so tried first)
CHARS = {"+": "+", "-": "-", "*": "*", "/": "/", ".": ".", ",": ".", "=": "=",
         "(": "(", ")": ")", "%": "pct", "^": "pow", "!": "fact",
         "\r": "=", "\n": "=", "\x08": "bs", "\x7f": "ce", "\x1b": "c", "c": "c", "C": "c",
         " ": "enter", "n": "chs", "N": "chs", "e": "eex", "E": "eex",
         "\u00d7": "*", "\u00f7": "/", "p": "pi"}
# keys with no useful character (or a different one on the numeric keypad)
KEYSYMS = {
    "BackSpace": "bs", "Delete": "ce", "Escape": "c", "Return": "=",
    "KP_Enter": "=", "Enter": "=", "space": "enter",
    "KP_Add": "+", "KP_Subtract": "-", "KP_Multiply": "*", "KP_Divide": "/",
    "KP_Decimal": ".", "KP_Equal": "=", "plus": "+", "minus": "-",
    "asterisk": "*", "slash": "/", "period": ".", "comma": ".", "equal": "=",
    "parenleft": "(", "parenright": ")", "percent": "pct",
    "asciicircum": "pow", "exclam": "fact",
}


def key_for_event(keysym, char, rpn):
    """Translate a Tk key event into a calculator key (or None)."""
    key = None
    if len(char) == 1 and char.isdigit():
        key = char
    elif keysym.startswith("KP_") and keysym[3:].isdigit():
        key = keysym[3:]
    elif char in CHARS:
        key = CHARS[char]
    else:
        key = KEYSYMS.get(keysym)
    if key == "enter" and not rpn:
        return None
    if key == "=" and rpn:
        return "enter"
    return key


# --------------------------------------------------------------------------
# The display
# --------------------------------------------------------------------------
class Display(tk.Canvas):
    """A sunken LCD-style panel: status line, optional RPN stack, the number."""

    def __init__(self, master, calc, width=250):
        super().__init__(master, highlightthickness=0, bd=0)
        self.calc = calc
        self.want_w = width
        ru.attach(self)
        self.bind("<Configure>", lambda e: self.redraw())
        self.apply_theme(ru.get_theme())

    def apply_theme(self, theme):
        c = theme.colors
        self.colors = c
        fam = theme.font("text").actual("family")
        self.family = fam
        self.f_med = (fam, -14, "normal")
        self.f_small = (theme.font("small").actual("family"), -11, "normal")
        self.configure(bg=c["window"])
        self.resize()
        self.redraw()

    def resize(self):
        lines = 3 if self.calc.rpn else 0
        self.configure(width=self.want_w, height=62 + 20 * lines)

    def redraw(self):
        c, calc = self.colors, self.calc
        d.clear(self)
        w, h = int(self.winfo_width()), int(self.winfo_height())
        if w < 20:
            w = self.want_w
        if h < 20:
            h = int(self.cget("height"))
        d.bevel(self, 0, 0, w - 1, h - 1, c["shade"], c["light"])
        d.fill(self, 2, 2, w - 3, h - 3, c["field"])
        d.frame(self, 1, 1, w - 2, h - 2, c["border"])
        ink = c["field_fg"]
        pad = w - 10
        # status line: memory, parentheses, angle unit, Inv / Hyp
        bits = []
        if calc.memory:
            bits.append("M")
        if calc.mode != "basic":
            bits.append({"deg": "DEG", "rad": "RAD", "grad": "GRAD"}[calc.angle])
            if calc.inv:
                bits.append("INV")
            if calc.hyp:
                bits.append("HYP")
        if calc.depth:
            bits.append("(" + str(calc.depth))
        d.text(self, 8, 10, "  ".join(bits), self.f_small, ink, "w")
        if calc.mode == "scientific":
            pend = calc.pending_text()
            if pend:
                d.text(self, pad, 10, pend[-26:], self.f_small, ink, "e")
        y = 24
        if calc.rpn:
            for name, text in zip("TZY", calc.stack_lines()[:3]):
                d.text(self, 8, y + 9, name + ":", self.f_small, ink, "w")
                d.text(self, pad, y + 9, text, self.f_med, ink, "e")
                y += 20
            d.hline(self, 6, w - 7, y - 1, c["border"])
            d.text(self, 8, y + 18, "X:", self.f_small, ink, "w")
        d.text(self, pad, y + 18, calc.display, self.fit_font(calc.display, pad - 24), ink, "e")

    def fit_font(self, text, room):
        """The largest display font in which ``text`` fits in ``room`` pixels."""
        for px in (26, 22, 18, 15, 12):
            f = tkfont.Font(family=self.family, size=-px, weight="bold")
            if f.measure(text) <= room:
                break
        return (self.family, -px, "bold")


# --------------------------------------------------------------------------
# The settings dialog
# --------------------------------------------------------------------------
def ask_settings(parent, mode, angle):
    """Ask for the calculator type and angle units; returns (mode, angle) or None."""
    win = ru.RWindow(parent.app, title="Calculator Settings", size=(10, 10), kind="dialog",
                     resizable=False, modal=True, owner=parent)
    win.body.configure(padx=14, pady=12)
    out = {"v": None}
    mode_var, angle_var = tk.StringVar(value=mode), tk.StringVar(value=angle)
    row = ru.RFrame(win.body)
    row.pack(fill="x")
    g1 = ru.RGroup(row, text="Calculator type")
    g1.pack(side="left", fill="both", padx=(0, 8))
    for key, label in MODES:
        ru.RRadiobutton(g1.body, text=label, variable=mode_var, value=key).pack(
            anchor="w", pady=2)
    g2 = ru.RGroup(row, text="Angle units")
    g2.pack(side="left", fill="both")
    for key, label in ANGLES:
        ru.RRadiobutton(g2.body, text=label, variable=angle_var, value=key).pack(
            anchor="w", pady=2)
    note = ru.RLabel(win.body, text="Angle units apply to the scientific calculators.",
                     font_key="small", anchor="w")
    note.pack(fill="x", pady=(8, 0))
    btns = ru.RFrame(win.body)
    btns.pack(fill="x", pady=(12, 0))

    def ok():
        out["v"] = (mode_var.get(), angle_var.get())
        win.destroy()

    ru.RButton(btns, text="OK", default=True, min_width=60, command=ok).pack(
        side="right", padx=(8, 0))
    ru.RButton(btns, text="Cancel", min_width=60, command=win.destroy).pack(side="right")
    win.bind("<Return>", lambda e: ok())
    win.bind("<Escape>", lambda e: win.destroy())
    win.fit()
    win.center(parent)
    win.wait_window()
    return out["v"]


# --------------------------------------------------------------------------
# The window
# --------------------------------------------------------------------------
class CalculatorWindow:
    def __init__(self, app):
        self.app = app
        cfg = ru.load_config()
        self.calc = Calculator(cfg.get("calc_mode", "basic"), cfg.get("calc_angle", "deg"))
        self.buttons = {}
        self.win = win = ru.RWindow(app, "Calculator", size=(260, 300), menubar=True,
                                    resizable=False)
        self.mode_var = tk.StringVar(value=self.calc.mode)
        self.angle_var = tk.StringVar(value=self.calc.angle)
        self.inv_var, self.hyp_var = tk.IntVar(), tk.IntVar()
        self.build_menus()
        self.display = Display(win.body, self.calc)
        self.display.pack(fill="x", padx=8, pady=(8, 4))
        self.options = ru.RFrame(win.body)
        self.keys = ru.RFrame(win.body)
        self.build_options()
        self.build_keys()
        win.bind("<Key>", self.on_key)
        self.refresh()

    # ---- menus ---------------------------------------------------------------
    def build_menus(self):
        bar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Calculator…", command=lambda: ru.about(
            "Calculator", version=ru.__version__,
            text="A RetroUI demo.\n\nA basic four-function calculator, a scientific "
                 "calculator, and a scientific RPN calculator with a four-level "
                 "stack.  Choose one from the View menu or Settings.", parent=self.win))
        f = bar.add_menu("File")
        f.add_command("Settings…", accelerator="Cmd+,", command=self.settings)
        f.add_separator()
        f.add_command("Close Window", accelerator="Cmd+W", command=self.win.destroy)
        f.add_command("Quit", accelerator="Cmd+Q", command=self.app.quit)
        e = bar.add_menu("Edit")
        e.add_command("Copy", accelerator="Cmd+C", command=self.copy)
        e.add_command("Paste", accelerator="Cmd+V", command=self.paste)
        v = bar.add_menu("View")
        for key, label in MODES:
            v.add_radiobutton(label, self.mode_var, key,
                              command=lambda k=key: self.set_mode(k))
        v.add_separator()
        for key, label in ANGLES:
            v.add_radiobutton(label, self.angle_var, key,
                              command=lambda k=key: self.set_angle(k))
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))
        bar.bind_accelerators(self.win)

    # ---- layout ----------------------------------------------------------------
    def build_options(self):
        """The Inv / Hyp boxes and angle units (scientific modes only)."""
        o = self.options
        ru.RCheckbutton(o, text="Inv", variable=self.inv_var,
                        command=lambda: self.toggle("inv", self.inv_var)).pack(side="left")
        ru.RCheckbutton(o, text="Hyp", variable=self.hyp_var,
                        command=lambda: self.toggle("hyp", self.hyp_var)).pack(
                            side="left", padx=(6, 12))
        for key, label in ANGLES:
            ru.RRadiobutton(o, text=label, variable=self.angle_var, value=key,
                            command=lambda k=key: self.set_angle(k)).pack(side="left", padx=3)

    def build_keys(self):
        for b in self.buttons.values():
            b.destroy()
        self.buttons = {}
        cells, ncols = layout(self.calc.mode)
        for k, label, r, c, rs, cs in cells:
            b = ru.RButton(self.keys, text=label, min_width=40,
                           default=k in ("=", "enter"),
                           command=lambda k=k: self.press(k))
            b.grid(row=r, column=c, rowspan=rs, columnspan=cs, sticky="nsew", padx=1, pady=1)
            self.buttons[k] = b
        for c in range(ncols):
            gap = ncols == 10 and c == 5
            self.keys.grid_columnconfigure(c, weight=0 if gap else 1,
                                           uniform="" if gap else "k",
                                           minsize=10 if gap else 0)

    def refresh(self):
        """Rebuild whatever the mode changes, then redraw."""
        calc = self.calc
        self.options.pack_forget()
        self.keys.pack_forget()
        self.display.want_w = 250 if calc.mode == "basic" else 440
        self.display.resize()
        self.build_keys()
        if calc.mode != "basic":
            self.options.pack(fill="x", padx=8, pady=(0, 4))
        self.keys.pack(padx=8, pady=(0, 8))
        self.mode_var.set(calc.mode)
        self.angle_var.set(calc.angle)
        self.update_labels()
        self.display.redraw()
        self.win.fit()

    def update_labels(self):
        labels = key_labels(self.calc.inv, self.calc.hyp)
        for k, text in labels.items():
            if k in self.buttons:
                self.buttons[k].configure(text=text)
        if not (self.calc.inv or self.calc.hyp):
            for k, label, *_ in layout(self.calc.mode)[0]:
                if k in labels and k in self.buttons:
                    self.buttons[k].configure(text=label)
        self.inv_var.set(1 if self.calc.inv else 0)
        self.hyp_var.set(1 if self.calc.hyp else 0)

    # ---- actions -----------------------------------------------------------------
    def press(self, key):
        self.calc.press(key)
        self.update_labels()
        self.display.redraw()

    def toggle(self, which, var):
        setattr(self.calc, which, bool(var.get()))
        self.update_labels()
        self.display.redraw()

    def on_key(self, e):
        if e.state & 0x000C:                    # Control, or Alt / Command: not ours
            return None
        key = key_for_event(e.keysym, e.char, self.calc.rpn)
        if key is None:
            return None
        self.press(key)
        return "break"

    def set_mode(self, mode):
        self.calc.set_mode(mode)
        ru.save_config(calc_mode=mode)
        self.refresh()

    def set_angle(self, angle):
        self.calc.set_angle(angle)
        ru.save_config(calc_angle=angle)
        self.angle_var.set(angle)
        self.display.redraw()

    def settings(self):
        got = ask_settings(self.win, self.calc.mode, self.calc.angle)
        if got is None:
            return
        mode, angle = got
        self.calc.set_angle(angle)
        ru.save_config(calc_angle=angle)
        self.set_mode(mode)
        self.set_angle(angle)

    def copy(self):
        self.win.clipboard_clear()
        self.win.clipboard_append(self.calc.display)

    def paste(self):
        try:
            text = self.win.clipboard_get()
        except tk.TclError:
            text = ""
        if not self.calc.paste(text):
            self.win.bell()
            return
        self.display.redraw()


def main(theme=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("win31"), icon=ICON)
    CalculatorWindow(app)
    app.mainloop()


if __name__ == "__main__":
    import sys
    if ru.handle_app_args(sys.argv[1:], __file__, **APP_OPTIONS):
        sys.exit()
    main(sys.argv[1] if len(sys.argv) > 1 else None)
