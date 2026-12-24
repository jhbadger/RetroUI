"""One-bit pictures: the black-and-white graphics behind Easel and Drafting.

Nothing in here needs Tk.  A ``Bits`` picture keeps each row of pixels as one
Python integer (the leftmost pixel is the highest bit, 1 is black), so whole
rows are filled, moved and combined with single integer operations, which is
fast enough to redraw a page on every mouse movement.

* ``Bits``: pixels, blits, flips, scaling, flood fill, lasso, edge tracing.
* shapes: ``rect_spans``, ``round_rect_spans``, ``oval_spans``, ``poly_spans``
  give rows of pixels; ``Bits.mask`` turns them into something to fill.
* ``PATTERNS``: 8 x 8 fill patterns, each eight row bytes.
* text: ``TextLayout`` draws styled, wrapped text in one-bit letters.  Letters
  come from the system's fonts (CoreText on macOS, Pillow elsewhere if it is
  installed) or, failing those, from a small built-in face.
* files: PNG and PDF writers, and MacPaint documents both ways.
"""

import base64
import math
import struct
import subprocess
import sys
import zlib

# --------------------------------------------------------------------------
# Patterns
# --------------------------------------------------------------------------
PATTERNS = [bytes.fromhex(s) for s in (
    "FFFFFFFFFFFFFFFF DDFF77FFDDFF77FF DD77DD77DD77DD77 AA55AA55AA55AA55 "
    "55FF55FF55FF55FF AAAAAAAAAAAAAAAA EEDDBB77EEDDBB77 8888888888888888 "
    "B130031BD8C00C8D 8010022001084004 FF888888FF888888 FF808080FF080808 "
    "8000000000000000 8040200002040800 8244394482010101 F87422478F172271 "
    "55A04040550A0404 2050888888880502 BF00BFBFB0B0B0B0 "
    "0000000000000000 8000080080000800 8800220088002200 8822882288228822 "
    "AA00AA00AA00AA00 FF00FF00FF00FF00 1122448811224488 FF000000FF000000 "
    "0102040810204080 AA00800088008000 FF80808080808080 081C22C180010204 "
    "881422418800AA00 40A00000040A0000 038448300C020101 8080413E080814E3 "
    "102054AAFF020408 77898F8F7798F8F8 0008142A552A1408").split()]
BLACK, WHITE, GRAY = PATTERNS[0], PATTERNS[19], PATTERNS[3]
LIGHT_GRAY, DARK_GRAY = PATTERNS[22], PATTERNS[2]


def pattern_row(byte, w, scale=1):
    """The pattern row ``byte`` repeated across ``w`` pixels from the left edge."""
    if byte == 0:
        return 0
    if byte == 255:
        return (1 << w) - 1
    if scale > 1:
        unit = int("".join(c * scale for c in format(byte, "08b")), 2).to_bytes(scale, "big")
    else:
        unit = bytes((byte,))
    n = -(-w // (8 * len(unit)))
    return int.from_bytes(unit * n, "big") >> (n * len(unit) * 8 - w)


# --------------------------------------------------------------------------
# Shapes, as spans (y, x0, x1) with x1 exclusive
# --------------------------------------------------------------------------
def rect_spans(x0, y0, x1, y1):
    """The box from (x0, y0) up to but not including (x1, y1)."""
    return [(y, x0, x1) for y in range(y0, y1)] if x1 > x0 else []


def oval_spans(x0, y0, x1, y1):
    w, h = x1 - x0, y1 - y0
    out = []
    if w <= 0 or h <= 0:
        return out
    for j in range(h):
        t = (2 * j + 1 - h) / h
        a = int(round(w / 2 - w / 2 * math.sqrt(max(0.0, 1 - t * t))))
        if 2 * a >= w:
            a = (w - 1) // 2
        out.append((y0 + j, x0 + a, x1 - a))
    return out


def round_rect_spans(x0, y0, x1, y1, r):
    """A box with corners rounded to radius ``r``."""
    w, h = x1 - x0, y1 - y0
    r = int(max(0, min(r, w // 2, h // 2)))
    out = []
    for j in range(h):
        k = min(j, h - 1 - j)
        a = 0
        if k < r:
            t = (r - k - 0.5) / r
            a = int(round(r - r * math.sqrt(max(0.0, 1 - t * t))))
        if w - 2 * a > 0:
            out.append((y0 + j, x0 + a, x1 - a))
    return out


def poly_spans(points):
    """The inside of a closed polygon (even-odd rule), sampled at pixel centres."""
    n = len(points)
    if n < 3:
        return []
    ys = [p[1] for p in points]
    out = []
    edges = []
    for i in range(n):
        (xa, ya), (xb, yb) = points[i], points[(i + 1) % n]
        if ya != yb:
            edges.append((xa, ya, xb, yb) if ya < yb else (xb, yb, xa, ya))
    for y in range(int(math.floor(min(ys))), int(math.ceil(max(ys))) + 1):
        c = y + 0.5
        xs = sorted(xa + (c - ya) * (xb - xa) / (yb - ya)
                    for xa, ya, xb, yb in edges if ya <= c < yb)
        for a, b in zip(xs[::2], xs[1::2]):
            a, b = int(math.ceil(a - 0.5)), int(math.ceil(b - 0.5))
            if b > a:
                out.append((y, a, b))
    return out


def line_points(x0, y0, x1, y1):
    """Bresenham's line, both ends included."""
    dx, dy = abs(x1 - x0), -abs(y1 - y0)
    sx, sy = (1 if x0 < x1 else -1), (1 if y0 < y1 else -1)
    err = dx + dy
    out = []
    while True:
        out.append((x0, y0))
        if x0 == x1 and y0 == y1:
            return out
        e2 = 2 * err
        if e2 >= dy:
            err += dy
            x0 += sx
        if e2 <= dx:
            err += dx
            y0 += sy


def stroke_spans(points, size=1, closed=False, centred=False):
    """A square pen ``size`` pixels across drawn through ``points``.  The pen
    hangs to the right of and below each point, or is centred on it."""
    off = -(size // 2) if centred else 0
    pts = [(int(round(x)), int(round(y))) for x, y in points]
    if closed and len(pts) > 1:
        pts.append(pts[0])
    if len(pts) == 1:
        pts = pts * 2
    out = []
    for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
        rows = {}
        for x, y in line_points(xa, ya, xb, yb):
            a, b = rows.get(y, (x, x))
            rows[y] = (min(a, x), max(b, x))
        if size == 1:
            out += [(y, a, b + 1) for y, (a, b) in rows.items()]
        else:
            for y, (a, b) in rows.items():
                out += [(y + off + k, a + off, b + off + size) for k in range(size)]
    return out


def arc_points(x0, y0, x1, y1, start, extent):
    """Points along an ellipse's edge; angles in degrees, anticlockwise from
    three o'clock, as in Tk."""
    cx, cy, rx, ry = (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2
    n = max(8, int(abs(extent) / 360 * 4 * math.sqrt(max(1, abs(rx) + abs(ry)))) + 2)
    out = []
    for i in range(n + 1):
        a = math.radians(start + extent * i / n)
        out.append((cx + rx * math.cos(a), cy - ry * math.sin(a)))
    return out


def smooth_points(points, closed=False, steps=8):
    """A curve through the middles of a polygon's sides, its corners pulling."""
    if len(points) < 3:
        return list(points)
    p = list(points)
    mid = lambda a, b: ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    out = []
    if closed:
        trip = [(mid(p[i - 1], p[i]), p[i], mid(p[i], p[(i + 1) % len(p)])) for i in range(len(p))]
    else:
        trip = []
        for i in range(1, len(p) - 1):
            a = p[0] if i == 1 else mid(p[i - 1], p[i])
            b = p[-1] if i == len(p) - 2 else mid(p[i], p[i + 1])
            trip.append((a, p[i], b))
    for a, c, b in trip:
        for k in range(steps):
            t = k / steps
            out.append(tuple((1 - t) ** 2 * a[i] + 2 * t * (1 - t) * c[i] + t * t * b[i]
                             for i in (0, 1)))
    if not closed:
        out.append(p[-1])
    return out


# --------------------------------------------------------------------------
# The picture
# --------------------------------------------------------------------------
def _smear(s, p, w):
    """Spread the bits of ``s`` sideways through the set bits of ``p``."""
    a, b, pa, pb, n = s, s, p, p, 1
    while n < w:
        a |= pa & (a >> n)
        pa &= pa >> n
        b |= pb & (b << n)
        pb &= pb << n
        n *= 2
    return a | b


class Bits:
    __slots__ = ("w", "h", "rows")

    def __init__(self, w, h, rows=None):
        self.w, self.h = int(w), int(h)
        self.rows = list(rows) if rows is not None else [0] * self.h

    def __eq__(self, other):
        return isinstance(other, Bits) and (self.w, self.h, self.rows) == (
            other.w, other.h, other.rows)

    __hash__ = None

    def copy(self):
        return Bits(self.w, self.h, self.rows)

    @property
    def full(self):
        return (1 << self.w) - 1

    @classmethod
    def solid(cls, w, h):
        return cls(w, h, [(1 << w) - 1] * h)

    @classmethod
    def from_art(cls, lines, ink="K#"):
        w = max(map(len, lines))
        return cls(w, len(lines), [int("".join("1" if c in ink else "0" for c in s.ljust(w)), 2)
                                   for s in lines])

    # ---- pixels ------------------------------------------------------------
    def get(self, x, y):
        if 0 <= x < self.w and 0 <= y < self.h:
            return self.rows[y] >> (self.w - 1 - x) & 1
        return 0

    def set(self, x, y, on=1):
        if 0 <= x < self.w and 0 <= y < self.h:
            bit = 1 << (self.w - 1 - x)
            self.rows[y] = self.rows[y] | bit if on else self.rows[y] & ~bit

    def count(self):
        return sum(bin(r).count("1") for r in self.rows)

    def bbox(self):
        """(x0, y0, x1, y1) around the black pixels, ends exclusive, or None."""
        ys = [y for y, r in enumerate(self.rows) if r]
        if not ys:
            return None
        allr = 0
        for y in ys:
            allr |= self.rows[y]
        return (self.w - allr.bit_length(), ys[0],
                self.w - ((allr & -allr).bit_length() - 1), ys[-1] + 1)

    # ---- filling -------------------------------------------------------------
    def mask(self, spans):
        """{row: bits} covering ``spans``, clipped to the picture."""
        out, w, h = {}, self.w, self.h
        for y, a, b in spans:
            if 0 <= y < h:
                a, b = max(0, a), min(w, b)
                if b > a:
                    out[y] = out.get(y, 0) | ((1 << (b - a)) - 1) << (w - b)
        return out

    def as_mask(self, x=0, y=0, w=None, h=None):
        """This picture's black pixels as a mask for a ``w`` x ``h`` picture."""
        t = Bits(w or self.w, h or self.h)
        t.blit(self, x, y, "or")
        return {i: r for i, r in enumerate(t.rows) if r}

    def fill(self, mask, pattern=BLACK, mode="copy", origin=(0, 0), scale=1):
        """Paint ``pattern`` through ``mask``.  ``mode``: "copy" covers what was
        there, "or" adds only the pattern's black, "xor" flips."""
        rows, w = self.rows, self.w
        ox, oy = origin[0] % (8 * scale), origin[1]
        cache = {}
        for y, m in mask.items():
            b = pattern[((y - oy) // scale) % 8]
            p = cache.get(b)
            if p is None:
                p = pattern_row(b, w + 8 * scale, scale)
                p = cache[b] = p >> ox & self.full if ox else p >> (8 * scale)
            if mode == "copy":
                rows[y] = rows[y] & ~m | p & m
            elif mode == "or":
                rows[y] |= p & m
            else:
                rows[y] ^= p & m

    # ---- moving pictures about ---------------------------------------------------
    def blit(self, src, x, y, mode="copy", mask=None):
        """Put ``src`` with its corner at (x, y).  With ``mask`` (a Bits of the
        same size) only the masked pixels are touched."""
        sh = self.w - x - src.w
        full, rows = self.full, self.rows
        whole = (1 << src.w) - 1

        def put(v):
            return (v << sh if sh >= 0 else v >> -sh) & full
        edge = put(whole)
        for j in range(max(0, -y), min(src.h, self.h - y)):
            v = put(src.rows[j])
            k = y + j
            if mode == "or":
                rows[k] |= v
            elif mode == "xor":
                rows[k] ^= v
            elif mode == "clear":
                rows[k] &= ~v
            else:
                m = edge if mask is None else put(mask.rows[j])
                rows[k] = rows[k] & ~m | v & m

    def crop(self, x0, y0, x1, y1):
        """A copy of part of the picture; anything outside it is white."""
        t = Bits(max(0, x1 - x0), max(0, y1 - y0))
        t.blit(self, -x0, -y0)
        return t

    # ---- changes --------------------------------------------------------------------
    def inverted(self):
        f = self.full
        return Bits(self.w, self.h, [r ^ f for r in self.rows])

    def _strings(self):
        return [format(r, "0%db" % self.w) for r in self.rows] if self.w else []

    @classmethod
    def _of(cls, strings, w):
        return cls(w, len(strings), [int(s, 2) if s else 0 for s in strings])

    def flipped_h(self):
        return Bits._of([s[::-1] for s in self._strings()], self.w)

    def flipped_v(self):
        return Bits(self.w, self.h, self.rows[::-1])

    def rotated(self, left=True):
        """A quarter turn."""
        cols = ["".join(c) for c in zip(*self._strings())]
        if left:
            return Bits._of(cols[::-1], self.h)
        return Bits._of([c[::-1] for c in cols], self.h)

    def scaled(self, w, h):
        """Stretched or shrunk to ``w`` x ``h`` by repeating or dropping dots."""
        w, h = max(1, int(w)), max(1, int(h))
        xs = [i * self.w // w for i in range(w)]
        src, cache, out = self._strings(), {}, []
        for j in range(h):
            k = j * self.h // h
            if k not in cache:
                s = src[k]
                cache[k] = int("".join([s[i] for i in xs]), 2)
            out.append(cache[k])
        return Bits(w, h, out)

    def grown(self):
        """Every black pixel spread to its eight neighbours."""
        f = self.full
        side = [(r | r << 1 | r >> 1) & f for r in self.rows]
        z = [0] + side + [0]
        return Bits(self.w, self.h, [z[i] | z[i + 1] | z[i + 2] for i in range(self.h)])

    def eroded(self):
        """Only the black pixels whose four neighbours are black too."""
        z = [0] + self.rows + [0]
        return Bits(self.w, self.h, [z[i] & z[i + 1] & z[i + 2] & (z[i + 1] << 1) & (z[i + 1] >> 1)
                                     for i in range(self.h)])

    def traced(self, shadow=False):
        """White pixels that touch black turn black and black turns white: an
        outline.  ``shadow`` thickens it below and to the right."""
        g = self.grown()
        out = Bits(self.w, self.h, [a & ~b for a, b in zip(g.rows, self.rows)])
        if shadow:
            s = Bits(self.w, self.h)
            s.blit(g, 1, 1, "or")
            out.rows = [a | b & ~c for a, b, c in zip(out.rows, s.rows, self.rows)]
        return out

    # ---- regions ------------------------------------------------------------------------
    def spread(self, seeds, allowed):
        """Everything in ``allowed`` (rows) joined to the ``seeds`` ({row: bits})
        up, down or sideways, as rows."""
        h, w = self.h, self.w
        reg = [0] * h
        todo = {y: s & allowed[y] for y, s in seeds.items() if 0 <= y < h}
        while todo:
            nxt = {}
            for order, step in ((sorted(todo), 1), (sorted(todo, reverse=True), -1)):
                for y in order:
                    s = todo[y] | reg[y]
                    if s == reg[y] and s == 0:
                        continue
                    carry = _smear(s, allowed[y], w)
                    if carry == reg[y] and todo[y] & ~reg[y] == 0 and step == 1:
                        continue
                    reg[y] = carry
                    k = y + step
                    while 0 <= k < h:
                        new = reg[k - step] & allowed[k] & ~reg[k]
                        if not new:
                            break
                        reg[k] = _smear(reg[k] | new, allowed[k], w)
                        k += step
            # anything still able to leak up or down starts the next round
            for y in range(h):
                if reg[y]:
                    for k in (y - 1, y + 1):
                        if 0 <= k < h:
                            new = reg[y] & allowed[k] & ~reg[k]
                            if new:
                                nxt[k] = nxt.get(k, 0) | new
            todo = nxt
        return reg

    def flood(self, x, y):
        """The mask of the same-coloured area joined to (x, y)."""
        if not (0 <= x < self.w and 0 <= y < self.h):
            return {}
        f = self.full
        ok = self.rows if self.get(x, y) else [r ^ f for r in self.rows]
        reg = self.spread({y: 1 << (self.w - 1 - x)}, ok)
        return {i: r for i, r in enumerate(reg) if r}

    def lasso(self, points):
        """What a loop drawn through ``points`` catches: the loop pulled tight
        around the black inside it.  White that is walled in by black belongs
        to the catch; white that can leak out to the loop doesn't.  Returns a
        Bits mask, or None if the loop is empty."""
        inside = self.mask(poly_spans(points) + stroke_spans(points, closed=True))
        f = self.full
        rows = [inside.get(y, 0) for y in range(self.h)]
        # start from just outside the loop, plus the picture's own edges
        open_ = [f & ~m | ~r & f for m, r in zip(rows, self.rows)]
        edge = 1 | 1 << (self.w - 1)
        seeds = {}
        for y in range(self.h):
            s = f & ~rows[y]
            if y in (0, self.h - 1):
                s |= open_[y]
            else:
                s |= open_[y] & edge
            if s:
                seeds[y] = s
        out = self.spread(seeds, open_)
        m = Bits(self.w, self.h, [a & ~b for a, b in zip(rows, out)])
        return m if any(m.rows) else None

    # ---- out to the world -----------------------------------------------------------------
    def to_bytes(self):
        """Packed rows, eight pixels a byte, 1 = black."""
        n = (self.w + 7) // 8
        pad = n * 8 - self.w
        return b"".join((r << pad).to_bytes(n, "big") for r in self.rows)

    @classmethod
    def from_bytes(cls, w, h, data):
        n = (w + 7) // 8
        pad = n * 8 - w
        return cls(w, h, [int.from_bytes(data[i * n:(i + 1) * n], "big") >> pad for i in range(h)])

    def to_json(self):
        return {"w": self.w, "h": self.h,
                "z": base64.b64encode(zlib.compress(self.to_bytes(), 9)).decode("ascii")}

    @classmethod
    def from_json(cls, d):
        w, h = int(d["w"]), int(d["h"])
        if not (0 <= w <= 20000 and 0 <= h <= 20000):
            raise ValueError("picture size out of range")
        data = zlib.decompress(base64.b64decode(d["z"]))
        if len(data) != (w + 7) // 8 * h:
            raise ValueError("damaged picture")
        return cls.from_bytes(w, h, data)

    def to_png(self, mask=None):
        """PNG bytes; pixels outside ``mask`` (a Bits) come out transparent."""
        def chunk(tag, body):
            return (struct.pack(">I", len(body)) + tag + body
                    + struct.pack(">I", zlib.crc32(tag + body)))
        n = (self.w + 7) // 8
        if mask is None:
            data, depth, colour = self.inverted().to_bytes(), 1, 0
            raw = b"".join(b"\0" + data[i * n:(i + 1) * n] for i in range(self.h))
        else:
            depth, colour, rows = 8, 4, []
            for a, b in zip(self._strings(), mask._strings()):
                rows.append(b"\0" + b"".join(
                    b"\0\0" if m == "0" else (b"\0\xff" if p == "1" else b"\xff\xff")
                    for p, m in zip(a, b)))
            raw = b"".join(rows)
        return (b"\x89PNG\r\n\x1a\n"
                + chunk(b"IHDR", struct.pack(">IIBBBBB", self.w, self.h, depth, colour, 0, 0, 0))
                + chunk(b"pHYs", struct.pack(">IIB", 2835, 2835, 1))
                + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b""))

    def to_pgm(self, zoom=1, grid=False, under=None):
        """A grey PGM, which Tk's photo images read directly, each pixel drawn
        ``zoom`` across.  ``grid`` leaves a white line between fat pixels;
        ``under`` (a Bits this size) shows through in pale grey."""
        table = _expander(zoom, grid)
        n = (self.w + 7) // 8
        pad = n * 8 - self.w
        wide = self.w * zoom
        out = [b"P5\n%d %d\n255\n" % (wide, self.h * zoom)]
        blank = b"\xff" * wide
        for y, r in enumerate(self.rows):
            u = under.rows[y] & ~r if under is not None else 0
            line = b"".join([table[b] for b in (r << pad).to_bytes(n, "big")])
            if u:
                pale = b"".join([table[b] for b in (u << pad).to_bytes(n, "big")])
                # 0 in "pale" is traced picture: make it grey where the page is white
                line = (int.from_bytes(line, "big") & (int.from_bytes(pale, "big") | int.from_bytes(
                    b"\xb4" * len(pale), "big"))).to_bytes(len(line), "big")
            line = line[:wide]
            if grid and zoom > 2:
                out.append(line * (zoom - 1) + blank)
            else:
                out.append(line * zoom)
        return b"".join(out)


_EXPAND = {}


def _expander(zoom, grid=False):
    key = zoom, grid
    if key not in _EXPAND:
        on = b"\0" * (zoom - 1) + b"\xff" if grid and zoom > 2 else b"\0" * zoom
        off = b"\xff" * zoom
        _EXPAND[key] = [b"".join(on if v >> (7 - i) & 1 else off for i in range(8))
                        for v in range(256)]
    return _EXPAND[key]


# --------------------------------------------------------------------------
# Greys to dots
# --------------------------------------------------------------------------
class GreyPicture:
    """``w`` x ``h`` grey levels (0 black to 255 white), row by row."""

    def __init__(self, w, h, data):
        self.w, self.h, self.data = w, h, bytes(data)

    @classmethod
    def from_pnm(cls, data):
        """From binary PPM (P6) or PGM (P5) bytes."""
        fields, i = [], 0
        while len(fields) < 4:
            while data[i:i + 1].isspace():
                i += 1
            if data[i:i + 1] == b"#":
                i = data.index(b"\n", i)
                continue
            j = i
            while not data[j:j + 1].isspace():
                j += 1
            fields.append(data[i:j])
            i = j
        i += 1
        w, h = int(fields[1]), int(fields[2])
        if fields[0] == b"P5":
            return cls(w, h, data[i:i + w * h])
        if fields[0] != b"P6":
            raise ValueError("not a binary PPM or PGM")
        px = data[i:i + w * h * 3]
        return cls(w, h, bytes((r * 77 + g * 150 + b * 29) >> 8
                               for r, g, b in zip(px[::3], px[1::3], px[2::3])))

    def resized(self, w, h):
        """Averaged down (or repeated up) to ``w`` x ``h``."""
        w, h = max(1, int(w)), max(1, int(h))
        out = bytearray()
        cols = [(i * self.w // w, max(i * self.w // w + 1, (i + 1) * self.w // w)) for i in range(w)]
        for j in range(h):
            y0 = j * self.h // h
            y1 = max(y0 + 1, (j + 1) * self.h // h)
            rows = [self.data[y * self.w:(y + 1) * self.w] for y in range(y0, y1)]
            for a, b in cols:
                out.append(sum(sum(r[a:b]) for r in rows) // ((b - a) * len(rows)))
        return GreyPicture(w, h, out)

    def is_two_tone(self):
        c = [self.data.count(v) for v in (0, 255)]
        return sum(c) == len(self.data)

    def to_bits(self, method="dither", brightness=0, contrast=0):
        """``method``: "dither" (Atkinson's), "halftone" (even screen) or
        "line" (plain black and white).  The other two run from -100 to 100."""
        k = (100 + contrast) / 100 if contrast <= 0 else 1 + contrast / 25
        lut = [max(0, min(255, int((v - 128) * k + 128 + brightness * 1.28))) for v in range(256)]
        src = self.data.translate(bytes(lut))
        w, h = self.w, self.h
        rows = []
        if method == "dither":
            a, b, c = [0] * (w + 4), [0] * (w + 4), [0] * (w + 4)
            for y in range(h):
                r, e1, e2 = 0, 0, 0
                for x in range(w):
                    v = src[y * w + x] + a[x + 1] + e1
                    if v < 128:
                        r = r << 1 | 1
                        e = v / 8
                    else:
                        r <<= 1
                        e = (v - 255) / 8
                    e1, e2 = e2 + e, e
                    b[x] += e
                    b[x + 1] += e
                    b[x + 2] += e
                    c[x + 1] += e
                rows.append(r)
                a, b, c = b, c, [0] * (w + 4)
            return Bits(w, h, rows)
        m = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
        for y in range(h):
            line = src[y * w:(y + 1) * w]
            if method == "halftone":
                t = [m[(y & 3) * 4 + i] * 16 + 8 for i in range(4)]
                s = "".join("1" if v < t[x & 3] else "0" for x, v in enumerate(line))
            else:
                s = "".join("1" if v < 128 else "0" for v in line)
            rows.append(int(s, 2))
        return Bits(w, h, rows)


# --------------------------------------------------------------------------
# MacPaint documents: 512-byte header with 38 patterns, then 720 PackBits rows
# --------------------------------------------------------------------------
PAGE_W, PAGE_H = 576, 720


def pack_bits(data):
    out, i, n = bytearray(), 0, len(data)
    while i < n:
        j = i + 1
        while j < n and data[j] == data[i] and j - i < 128:
            j += 1
        if j - i >= 3:
            out += bytes((257 - (j - i), data[i]))
            i = j
            continue
        j = i
        while j < n and j - i < 128 and not (j + 2 < n and data[j] == data[j + 1] == data[j + 2]):
            j += 1
        out.append(j - i - 1)
        out += data[i:j]
        i = j
    return bytes(out)


def unpack_bits(data, size):
    out, i, n = bytearray(), 0, len(data)
    while len(out) < size and i < n:
        c = data[i]
        i += 1
        if c < 128:
            out += data[i:i + c + 1]
            i += c + 1
        elif c > 128:
            out += data[i:i + 1] * (257 - c)
            i += 1
    if len(out) < size:
        raise ValueError("the document is cut short")
    return bytes(out[:size])


def is_macpaint(data):
    return data[65:69] == b"PNTG" or data[:4] in (b"\0\0\0\0", b"\0\0\0\1", b"\0\0\0\2",
                                                 b"\0\0\0\3") and len(data) > 512


def write_macpaint(page, patterns=PATTERNS):
    head = b"\0\0\0\2" + b"".join(patterns[:38]).ljust(304, b"\0")
    data = page.crop(0, 0, PAGE_W, PAGE_H).to_bytes()
    n = PAGE_W // 8
    return head.ljust(512, b"\0") + b"".join(
        pack_bits(data[i * n:(i + 1) * n]) for i in range(PAGE_H))


def read_macpaint(data):
    """-> (page, patterns or None)."""
    if data[65:69] == b"PNTG":                   # with a MacBinary header
        data = data[128:]
    if len(data) <= 512:
        raise ValueError("not a MacPaint document")
    pats = None
    if data[:4] != b"\0\0\0\0":
        pats = [data[4 + i * 8:12 + i * 8] for i in range(38)]
    return Bits.from_bytes(PAGE_W, PAGE_H, unpack_bits(data[512:], PAGE_W // 8 * PAGE_H)), pats


# --------------------------------------------------------------------------
# PDF: pages of one-bit pictures
# --------------------------------------------------------------------------
def make_pdf(pages, paper=(612, 792)):
    """PDF bytes.  Each page is a list of (Bits, x, y, width, height) in points
    from the paper's top-left corner."""
    objs = [b"<< /Type /Catalog /Pages 2 0 R >>", b""]
    kids = []
    for items in pages:
        names, ops = [], []
        for i, (b, x, y, w, h) in enumerate(items):
            data = zlib.compress(b.inverted().to_bytes(), 9)
            objs.append(b"<< /Type /XObject /Subtype /Image /Width %d /Height %d /ColorSpace "
                        b"/DeviceGray /BitsPerComponent 1 /Filter /FlateDecode /Length %d >>\n"
                        b"stream\n%s\nendstream" % (b.w, b.h, len(data), data))
            names.append("/P%d %d 0 R" % (i, len(objs)))
            ops.append("q %.3f 0 0 %.3f %.3f %.3f cm /P%d Do Q" % (w, h, x, paper[1] - y - h, i))
        body = "\n".join(ops).encode()
        objs.append(b"<< /Length %d >>\nstream\n%s\nendstream" % (len(body), body))
        objs.append(("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 %g %g] /Contents %d 0 R "
                     "/Resources << /XObject << %s >> >> >>"
                     % (paper[0], paper[1], len(objs), " ".join(names))).encode())
        kids.append("%d 0 R" % len(objs))
    objs[1] = ("<< /Type /Pages /Count %d /Kids [%s] >>" % (len(kids), " ".join(kids))).encode()
    out, at = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n"), []
    for i, o in enumerate(objs):
        at.append(len(out))
        out += b"%d 0 obj\n%s\nendobj\n" % (i + 1, o)
    start = len(out)
    out += b"xref\n0 %d\n0000000000 65535 f \n" % (len(objs) + 1)
    out += b"".join(b"%010d 00000 n \n" % a for a in at)
    out += b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (len(objs) + 1, start)
    return bytes(out)


def smoothed(b):
    """Twice the dots, with stepped diagonals filled in (Scale2x)."""
    f = (1 << b.w * 2) - 1
    tab = [int("".join(c * 2 for c in format(v, "08b")), 2).to_bytes(2, "big") for v in range(256)]
    n = (b.w + 7) // 8
    pad = n * 8 - b.w

    def wide(r):
        return int.from_bytes(b"".join(tab[c] for c in (r << pad).to_bytes(n, "big")),
                              "big") >> 2 * pad
    even = int("10" * b.w, 2) if b.w else 0         # left halves
    odd = even >> 1
    out = []
    z = [0] + b.rows + [0]
    for y in range(b.h):
        up, me, dn = z[y], z[y + 1], z[y + 2]
        lf, rt = me >> 1, me << 1 & b.full
        E = wide(me)
        # corner takes the neighbours' colour where the two sides agree
        tl = ~(up ^ lf) & (up ^ rt) & (lf ^ dn)
        tr = ~(up ^ rt) & (up ^ lf) & (rt ^ dn)
        bl = ~(dn ^ lf) & (dn ^ rt) & (lf ^ up)
        br = ~(dn ^ rt) & (dn ^ lf) & (rt ^ up)
        for cl, cr, vl, vr in ((tl, tr, up, up), (bl, br, dn, dn)):
            ml, mr = wide(cl & b.full) & even, wide(cr & b.full) & odd
            v = wide(vl)
            m = ml | mr
            out.append((E & ~m | v & m) & f)
    return Bits(b.w * 2, b.h * 2, out)


# --------------------------------------------------------------------------
# Letters
# --------------------------------------------------------------------------
# the classic font names, and what stands in for them on today's machines
FONTS = {
    "Chicago": ("ChicagoFLF", "Chicago", "Krungthep", "Silom", "DejaVu Sans Bold", "Arial Black"),
    "Geneva": ("Geneva", "Verdana", "DejaVu Sans", "Arial"),
    "New York": ("New York", "Charter", "Times New Roman", "Liberation Serif", "DejaVu Serif"),
    "Monaco": ("Monaco", "Menlo", "Consolas", "DejaVu Sans Mono", "Courier New"),
    "Venice": ("Apple Chancery", "Snell Roundhand", "URW Chancery L", "Monotype Corsiva"),
    "London": ("Luminari", "Old English Text MT", "UnifrakturMaguntia", "Papyrus"),
    "Athens": ("American Typewriter", "Rockwell", "DejaVu Serif Bold", "Courier New"),
    "San Francisco": ("Marker Felt", "Party LET", "Jokerman", "Comic Sans MS"),
    "Toronto": ("Georgia", "Palatino", "DejaVu Serif"),
    "Seattle": ("Trebuchet MS", "Tahoma", "Helvetica Neue", "DejaVu Sans"),
    "Los Angeles": ("Bradley Hand", "Noteworthy", "Chalkboard", "Segoe Script", "Comic Sans MS"),
    "Cairo": (),                     # pictures, drawn below
}
FONT_SIZES = (9, 10, 12, 14, 18, 24, 36, 48, 72)
STYLES = ("bold", "italic", "underline", "outline", "shadow")

# a plain 5 x 7 face for machines with nothing better: columns, top bit lowest
_TINY = bytes.fromhex(
    "0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0008070300 "
    "001C224100 0041221C00 2A1C7F1C2A 08083E0808 0080703000 0808080808 0000606000 2010080402 "
    "3E5149453E 00427F4000 7249494946 2141494D33 1814127F10 2745454539 3C4A494931 4121110907 "
    "3649494936 464949291E 0000140000 0040340000 0008142241 1414141414 0041221408 0201590906 "
    "3E415D594E 7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 "
    "7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E "
    "7F09090906 3E4151215E 7F09192946 2649494932 01017F0101 3F4040403F 1F2040201F 3F4038403F "
    "6314081463 0304780403 6159494D43 007F414141 0204081020 004141417F 0402010204 4040404040 "
    "0003070800 2054547840 7F28444438 3844444428 384444287F 3854545418 00087E0902 18A4A49C78 "
    "7F08040478 00447D4000 2040403D00 7F10284400 00417F4000 7C04780478 7C08040478 3844444438 "
    "FC18242418 18242418FC 7C08040408 4854545424 04043F4424 3C4040207C 1C2040201C 3C4030403C "
    "4428102844 4C9090907C 4464544C44 0008364100 0000770000 0041360800 0201020402 ")

# Cairo: a picture on every key that has one
_CAIRO = {
    "1": """
.....KKK..KKK...
...KK.KKKKKK.KK.
..K.KKKKKKKKK..K
.K.KK..KKK..KK..
.K.K..KKKKK..KK.
...K..K.KK.K..K.
......K.KK..K...
........KK......
........KK......
.......KK.......
.......KK.......
.......KK.......
......KK........
......KK........
......KKK.......
....KKKKKKK.....""",
    "2": """
................
.....KKKKKK.....
...KK......KK...
.KK...KKKK...KK.
K....KK..KK....K
.KK..KKKKKK..KK.
...KK.KKKK.KK...
.....KKKKKK.....""",
    "3": """
..KKKKKKK.
..K..K..K.
..K..K..K.
..K..K..K.
..KKKKKKK.
..K.....K.
..K.....K.
.KKKKKKKKK
.KKKKKKKKK
.K.K...K.K
.K.K...K.K
.K.......K
.K.......K""",
    "7": """
.....KKKK
...KKK...
..KKK....
.KKK.....
.KKK.....
.KKK.....
.KKK.....
..KKK....
...KKK...
.....KKKK""",
    "8": """
......K......
......K......
.....K.K.....
.....K.K.....
KKKKKK.KKKKKK
.K.........K.
..KK.....KK..
...K.....K...
..K...K...K..
..K.KK.KK.K..
.KKK.....KKK.""",
    "-": """
.......K....
.......KK...
.......KKK..
KKKKKKKKKKK.
KKKKKKKKKKKK
KKKKKKKKKKK.
.......KKK..
.......KK...
.......K....""",
    "=": """
....K.......
...KK.......
..KKK.......
.KKKKKKKKKKK
KKKKKKKKKKKK
.KKKKKKKKKKK
..KKK.......
...KK.......
....K.......""",
    "[": """
...KKK...
...KKK...
...KKK...
...KKK...
...KKK...
...KKK...
KKKKKKKKK
.KKKKKKK.
..KKKKK..
...KKK...
....K....""",
    "+": """
....K....
...KKK...
..KKKKK..
.KKKKKKK.
KKKKKKKKK
...KKK...
...KKK...
...KKK...
...KKK...
...KKK...
...KKK...""",
    "t": """
.....KKK.....
....K...K....
.....KKK.....
......K......
...KKKKKKK...
......K......
......K......
K.....K.....K
KK....K....KK
K.K...K...K.K
...KK.K.KK...
.....KKK.....
......K......""",
    "f": """
.KKKK.
KK..KK
KK..KK
.KKKK.
..KK..
..KK..
..KK..
..KK..
..KKKK
..KK..
..KKKK""",
    "l": """
KKKKKKKKKKK.....
K.........K.....
K.........KKKK..
K.........K..KK.
K.........K...K.
K.........KKKKKK
K.........K....K
KKKKKKKKKKKKKKKK
..KKK......KKK..
..KKK......KKK..""",
    "c": """
....KK...KK....
...KKKKKKKKK...
...KKKKKKKKK...
KK..KKKKKKK..KK
.KK.KKKKKKK.KK.
..KKKKKKKKKKK..
....KKKKKKK....
....KKKKKKK....
..KKKKKKKKKKK..
.KKK.KKKKK.KKK.
.KK...KKK...KK.
..KK.......KK..
.KKKK.....KKKK.""",
    "x": """
....KKKK....
....KKKK....
....KKKK....
....KKKK....
KKKKKKKKKKKK
KKKKKKKKKKKK
KKKKKKKKKKKK
KKKKKKKKKKKK
....KKKK....
....KKKK....
....KKKK....
....KKKK....""",
    "a": """
.........KKK
........K..K
.......K.K.K
......K.K.K.
.....K.K.K..
....K.K.K...
...K.K.K....
..K.K.K.....
..KK.K......
.KKKK.......
.KKK........
KK..........""",
    "m": """
....KKKKK....
..KK.K...KK..
.K....K....K.
K..KK...KK..K
K...........K
K.....K.....K
K...........K
K..K.....K..K
.K..KKKKK..K.
..KK.....KK..
....KKKKK....""",
    "%": """
......KK....KK..
....KK..KK..KK..
..KK......KKKK..
KKKKKKKKKKKKKKKK
.K............K.
.K.KKKK..KKK..K.
.K.K..K..K.K..K.
.K.KKKK..K.K..K.
.K.K..K..K.K..K.
.K.KKKK..K.K..K.
KKKKKKKKKKKKKKKK""",
    "^": """
.....KKKKK.....
...KKK.KKKKK...
..KK.KKKK.KKK..
.KKKKK.KKKKK.K.
KKK.KKKKK.KKKKK
KKKKKK.KKKKK.KK
.K.KKKKKK.KKKK.
..KKK.K.KKK.K..
.....KKKKK.....
......KKK......
......KKK......
......KKK......
....KKKKKKK....""",
    "L": """
......K......
.....KKK.....
....KKKKK....
...KKKKKKK...
.....KKK.....
....KKKKK....
...KKKKKKK...
..KKKKKKKKK..
....KKKKK....
...KKKKKKK...
..KKKKKKKKK..
.KKKKKKKKKKK.
......K......
......K......""",
    "@": """
......K......
.K....K....K.
..K.......K..
....KKKKK....
...K.....K...
...K.....K...
KK.K.....K.KK
...K.....K...
...K.....K...
....KKKKK....
..K.......K..
.K....K....K.
......K......""",
    "&": """
.....KK...
....K..K..
....K..K..
....K.KK..
....KKK...
...KKK....
..KK.K....
.KK.KKKK..
.K.K.K..K.
.K.K.K..K.
..K..K.K..
...KKKK...
.....K....
..KK.K....
..KKKK....""",
    "A": """
.....K
.....K
.....K
.....K
.....K
.....K
.....K
.....K
.KKKKK
KKKKKK
KKKKK.
.KKK..""",
    "S": """
KKKKKKKKKKKKKKK
KKK.........KKK
K..KK.....KK..K
K....KK.KK....K
K.....KKK.....K
K..KK.....KK..K
K.K.........K.K
KKKKKKKKKKKKKKK""",
    "D": """
..K.......K..
...K.....K...
....K...K....
.....K.K.....
KKKKKKKKKKKKK
K.KKKKKKKK..K
KK........K.K
KK........KKK
KK........K.K
KK........K.K
K.KKKKKKKK..K
KKKKKKKKKKKKK
..K.......K..""",
    "*": """
....KKK....
.K..K.K..K.
K.K.KKK.K.K
K.K.K.K.K.K
K.KKKKK.K.K
.K..K.KKKK.
..KKKKK....
....K.K....
....KKK....
.KKKKKKKKK.
.K.......K.
..K.....K..
..K.....K..
..KKKKKKK..""",
    "<": """
....KKK....
....KKK....
....KKK....
...KKKKK...
..K..K..K..
.K...K...K.
.K...KKK.K.
.K.......K.
..K.....K..
...KKKKK...
....KKK....
....KKK....
....KKK....""",
    "?": """
...KKKKK...
..K.....K..
.K.......K.
.K.K...K.K.
.K..K.K..K.
.K...K...K.
..K..K..K..
...K.K.K...
...KKKKK...
...KKKKK...
....KKK....""",
    "p": """
....KKKKK.......
..KK....KKKKKKK.
KK............K.
K......KKKKKKK..
K......K........
K......KKKK.....
K.........K.....
K......KKKK.....
KK.......K......
..KKKKKKK.......""",
}

_ct = None


class _CoreText:
    """Letter shapes from macOS, through ctypes."""

    def __init__(self):
        import ctypes as C
        base = "/System/Library/Frameworks/"
        cf = C.cdll.LoadLibrary(base + "CoreFoundation.framework/CoreFoundation")
        cg = C.cdll.LoadLibrary(base + "CoreGraphics.framework/CoreGraphics")
        ct = C.cdll.LoadLibrary(base + "CoreText.framework/CoreText")
        P, D, Z = C.c_void_p, C.c_double, C.c_size_t

        class Pair(C.Structure):
            _fields_ = [("x", D), ("y", D)]

        def sig(lib, name, res, *args):
            f = getattr(lib, name)
            f.restype, f.argtypes = res, args
            return f
        self.C, self.Pair = C, Pair
        self.string = sig(cf, "CFStringCreateWithCString", P, P, C.c_char_p, C.c_uint32)
        self.get_string = sig(cf, "CFStringGetCString", C.c_bool, P, C.c_char_p, C.c_long, C.c_uint32)
        self.release = sig(cf, "CFRelease", None, P)
        self.font = sig(ct, "CTFontCreateWithName", P, P, D, P)
        self.family = sig(ct, "CTFontCopyFamilyName", P, P)
        self.ascent = sig(ct, "CTFontGetAscent", D, P)
        self.descent = sig(ct, "CTFontGetDescent", D, P)
        self.glyphs = sig(ct, "CTFontGetGlyphsForCharacters", C.c_bool, P, P, P, C.c_long)
        self.advances = sig(ct, "CTFontGetAdvancesForGlyphs", D, P, C.c_uint32, P, P, C.c_long)
        self.draw = sig(ct, "CTFontDrawGlyphs", None, P, P, P, Z, P)
        self.space = sig(cg, "CGColorSpaceCreateDeviceGray", P)()
        self.context = sig(cg, "CGBitmapContextCreate", P, P, Z, Z, Z, Z, P, C.c_uint32)
        self.free = sig(cg, "CGContextRelease", None, P)
        self.gray = sig(cg, "CGContextSetGrayFillColor", None, P, D, D)

    def open(self, family, size):
        """A font, if the Mac really has that family."""
        s = self.string(None, family.encode("utf-8"), 0x08000100)
        f = self.font(s, float(size), None)
        self.release(s)
        if not f:
            return None
        n = self.family(f)
        buf = self.C.create_string_buffer(256)
        self.get_string(n, buf, 256, 0x08000100)
        self.release(n)
        got = buf.value.decode("utf-8", "replace").lower().lstrip(".")
        if got.replace(" ", "") != family.lower().replace(" ", ""):
            self.release(f)
            return None
        return f

    def glyph(self, font, ch, asc, desc, pad):
        C = self.C
        u = ch.encode("utf-16-le")
        n = len(u) // 2
        chars, gl = (C.c_uint16 * n).from_buffer_copy(u), (C.c_uint16 * n)()
        if not self.glyphs(font, chars, gl, n):
            return None
        adv = int(round(self.advances(font, 0, gl, None, 1)))
        w, h = max(1, adv) + 2 * pad, asc + desc
        best = None
        # small letters: try a few fractions of a pixel sideways and keep the
        # sharpest, or a thin stem falls across two columns
        for shift in (0.0, 0.25, 0.5, -0.25) if h < 24 else (0.0,):
            buf = (C.c_ubyte * (w * h))()
            ctx = self.context(buf, w, h, 8, w, self.space, 0)
            self.gray(ctx, 1.0, 1.0)
            self.draw(font, gl, C.byref(self.Pair(pad + shift, float(desc))), 1, ctx)
            self.free(ctx)
            grey = sum(min(v, 255 - v) * n for v, n in enumerate(map(bytes(buf).count, range(256))))
            if best is None or grey < best[0] * 0.9:
                best = grey, bytes(buf)
        data = best[1].translate(_THRESHOLD)
        b = Bits(w, h, [int(data[y * w:(y + 1) * w], 2) for y in range(h)])
        if h < 24 and ch.isalnum():
            box = b.bbox()                       # never touching the next letter
            if box:
                adv = max(adv, box[2] - pad + 1)
        return b, adv


_THRESHOLD = bytes(49 if v > 105 else 48 for v in range(256))        # to "0" / "1"


def _coretext():
    global _ct
    if _ct is None:
        _ct = False
        if sys.platform == "darwin":
            try:
                _ct = _CoreText()
            except (OSError, AttributeError):
                pass
    return _ct


def _pillow_font(family, size):
    try:
        from PIL import ImageFont
        path = family
        try:
            got = subprocess.run(["fc-match", "-f", "%{family}|%{file}", family],
                                 capture_output=True, text=True, timeout=5).stdout
            name, _, path = got.partition("|")
            if family.lower().split(" bold")[0] not in name.lower():
                return None
        except (OSError, subprocess.SubprocessError):
            pass
        return ImageFont.truetype(path, size)
    except (ImportError, OSError):
        return None


class Face:
    """One font at one pixel size: ``ascent``, ``descent`` and ``glyph(ch)``."""

    PAD = 3

    def __init__(self, name, size):
        self.name, self.size = name, size
        self.kind, self.ref, self.family = "tiny", None, None
        self.cache = {}
        self.pad = max(self.PAD, size // 4)
        if name == "Cairo":
            self.kind = "cairo"
            k = size / 18
            self.ascent, self.descent = max(1, round(16 * k)), max(1, round(3 * k))
            return
        for fam in FONTS.get(name, ()) + ((name,) if name not in FONTS else ()):
            ct = _coretext()
            if ct:
                f = ct.open(fam, size)
                if f:
                    self.kind, self.ref, self.family = "ct", f, fam
                    self.ascent = int(math.ceil(ct.ascent(f)))
                    self.descent = max(1, int(math.ceil(ct.descent(f))))
                    return
            else:
                f = _pillow_font(fam, size)
                if f:
                    self.kind, self.ref, self.family = "pil", f, fam
                    self.ascent, self.descent = f.getmetrics()
                    return
        if name not in FONTS or name not in ("Geneva", "Chicago"):
            base = face("Geneva", size)              # better a plain letter than none
            if base.kind != "tiny":
                self.__dict__.update(base.__dict__, name=name)
                return
        self.scale = max(1, round(size / 10))
        self.ascent, self.descent = 8 * self.scale, 2 * self.scale

    @property
    def height(self):
        return self.ascent + self.descent

    def glyph(self, ch):
        """(Bits with ``pad`` pixels of margin each side, advance)."""
        g = self.cache.get(ch)
        if g is None:
            g = self.cache[ch] = self._make(ch)
        return g

    def _blank(self, adv):
        return Bits(max(1, adv) + 2 * self.pad, self.height), adv

    def _make(self, ch):
        if ch in " \u00a0" and self.kind == "cairo":
            return self._blank(round(self.size / 3))
        if self.kind == "ct":
            g = _coretext().glyph(self.ref, ch, self.ascent, self.descent, self.pad)
            return g or self._box()
        if self.kind == "pil":
            from PIL import Image, ImageDraw
            adv = int(round(self.ref.getlength(ch)))
            b, _ = self._blank(adv)
            im = Image.new("1", (b.w, b.h))
            dr = ImageDraw.Draw(im)
            dr.fontmode = "1"
            dr.text((self.pad, 0), ch, fill=1, font=self.ref)
            return Bits.from_bytes(b.w, b.h, im.tobytes()), adv
        if self.kind == "cairo":
            art = _CAIRO.get(ch)
            if art is None:
                return self._box()
            b = Bits.from_art(art.split())
            k = self.size / 18
            if k != 1:
                b = b.scaled(max(1, round(b.w * k)), max(1, round(b.h * k)))
            out, adv = self._blank(b.w + max(1, round(2 * k)))
            out.blit(b, self.pad + 1, self.ascent - b.h, "or")
            return out, adv
        i = ord(ch) - 32
        if ch == "•":
            cols = b"\x00\x1c\x1c\x1c\x00"
        elif 0 <= i * 5 < len(_TINY) - 4:
            cols = _TINY[i * 5:i * 5 + 5]
        else:
            return self._box()
        s = self.scale
        b = Bits(5, 8, [sum((cols[c] >> r & 1) << (4 - c) for c in range(5)) for r in range(8)])
        out, adv = self._blank(6 * s)
        out.blit(b.scaled(5 * s, 8 * s), self.pad, s, "or")
        return out, adv

    def _box(self):
        n = max(3, self.size // 2)
        out, adv = self._blank(n + 2)
        y = self.ascent - n
        m = out.mask(rect_spans(self.pad, y, self.pad + n, y + n))
        out.fill(m)
        out.fill(out.mask(rect_spans(self.pad + 1, y + 1, self.pad + n - 1, y + n - 1)), WHITE)
        return out, adv


_faces = {}


def face(name, size):
    key = name, int(size)
    if key not in _faces:
        _faces[key] = Face(name, max(4, int(size)))
    return _faces[key]


def _thicker(style, size):
    """Extra width a style adds to each letter."""
    b = max(1, size // 24) if "bold" in style else 0
    return b + (1 if "outline" in style or "shadow" in style else 0) + ("shadow" in style)


def text_width(text, font, size, style=()):
    f, x = face(font, size), _thicker(style, size)
    return sum(f.glyph(c)[1] + x for c in text)


def draw_line(text, font, size, style=(), extra=None):
    """One line of text: (ink, body, margin).  ``ink`` is what prints black;
    ``body`` also covers the white insides of outlined letters; the text
    starts ``margin`` pixels into both.  ``extra(i)`` adds space after
    character ``i`` (for justified lines)."""
    f = face(font, size)
    x, more = f.pad, _thicker(style, size)
    slant = f.height // 4 if "italic" in style else 0
    margin = f.pad + 2
    w = sum(f.glyph(c)[1] + more + (extra(i) if extra else 0) for i, c in enumerate(text))
    ink = Bits(w + 2 * margin + slant + 4, f.height + 4)
    x = 2
    for i, c in enumerate(text):
        g, adv = f.glyph(c)
        ink.blit(g, x, 1, "or")
        x += adv + more + (extra(i) if extra else 0)
    if "bold" in style:
        rows = ink.rows
        for _ in range(max(1, size // 24)):
            rows = [r | r >> 1 for r in rows]
        ink.rows = rows
    if slant:
        ink.rows = [r >> max(0, (f.ascent + 1 - y)) // 4 if y <= f.ascent else r
                    for y, r in enumerate(ink.rows)]
    if "underline" in style and w:
        y = min(ink.h - 1, f.ascent + 2 + size // 24)
        for k in range(max(1, size // 18)):
            ink.fill(ink.mask([(y + k, margin, margin + w)]))
    if "outline" in style or "shadow" in style:
        body = ink.grown()
        body.rows = [r & ink.full for r in body.rows]
        out = Bits(ink.w, ink.h, [a & ~b for a, b in zip(body.rows, ink.rows)])
        if "shadow" in style:
            n = 1 + ("outline" in style) + size // 36
            sh = Bits(ink.w, ink.h)
            for k in range(1, n + 1):
                sh.blit(body, k, k, "or")
            out.rows = [a | s & ~b for a, s, b in zip(out.rows, sh.rows, body.rows)]
            body.rows = [a | b for a, b in zip(body.rows, sh.rows)]
        return out, body, margin
    return ink, ink, margin


class TextLayout:
    """Text broken into lines.  ``width`` wraps at that many pixels (None: only
    at returns).  ``align``: "left", "center", "right" or "full"; ``spacing``
    is 1, 1.5 or 2 lines."""

    def __init__(self, text, font="Geneva", size=12, style=(), align="left", width=None,
                 spacing=1):
        self.text, self.font, self.size = text, font, int(size)
        self.style, self.align, self.spacing = frozenset(style), align, spacing
        self.wrap = width
        f = face(font, size)
        self.ascent = f.ascent
        self.line_height = max(1, int(round(f.height * spacing)))
        self.more = _thicker(self.style, self.size)
        self.adv = [0 if c == "\n" else f.glyph(c)[1] + self.more for c in text]
        self.lines = self._break()
        self.width = width if width is not None else max(
            [sum(self.adv[a:b]) for a, b, _ in self.lines] + [1])
        self.height = self.line_height * len(self.lines)

    def _break(self):
        """[(start, end, hard)]; the newline or space broken at is left out of
        the measured text but still belongs to the line it ends."""
        out, start, x, space, n = [], 0, 0, None, len(self.text)
        i = 0
        while i < n:
            c = self.text[i]
            if c == "\n":
                out.append((start, i, True))
                start, x, space = i + 1, 0, None
            else:
                x += self.adv[i]
                if self.wrap is not None and x > self.wrap and i > start and c != " ":
                    cut = space if space is not None else i - 1
                    out.append((start, cut + 1, False))
                    start = cut + 1
                    x, space = sum(self.adv[start:i + 1]), None
                if c == " ":
                    space = i
            i += 1
        out.append((start, n, True))
        return out

    def _place(self, k):
        """(x of the line, extra pixels function or None)."""
        a, b, hard = self.lines[k]
        t = self.text[a:b]
        w = sum(self.adv[a:a + len(t.rstrip(" "))]) if not hard else sum(self.adv[a:b])
        if self.align == "center":
            return (self.width - w) // 2, None
        if self.align == "right":
            return self.width - w, None
        if self.align == "full" and not hard and self.wrap is not None:
            gaps = [i for i, c in enumerate(t.rstrip(" ")) if c == " "]
            slack = self.width - w
            if gaps and slack > 0:
                each, left = divmod(slack, len(gaps))
                add = {g: each + (n < left) for n, g in enumerate(gaps)}
                return 0, lambda i: add.get(i, 0)
        return 0, None

    def line_of(self, i):
        for k, (a, b, hard) in enumerate(self.lines):
            if i <= b and (hard or i < b or k == len(self.lines) - 1):
                return k
        return len(self.lines) - 1

    def caret(self, i):
        """(x, top, height) of the insertion point before character ``i``."""
        k = self.line_of(i)
        x, extra = self._place(k)
        a = self.lines[k][0]
        for j in range(a, i):
            x += self.adv[j] + (extra(j - a) if extra else 0)
        return x, k * self.line_height, self.line_height

    def index_at(self, x, y):
        k = max(0, min(len(self.lines) - 1, int(y // self.line_height)))
        a, b, hard = self.lines[k]
        at, extra = self._place(k)
        end = b if hard else max(a, b - 1)
        for j in range(a, end):
            w = self.adv[j] + (extra(j - a) if extra else 0)
            if x < at + w / 2:
                return j
            at += w
        return end

    def draw(self, target, x, y, scale=1, opaque=True):
        """Draw at (x, y).  ``scale`` redraws the letters at another size but
        keeps the line breaks.  ``opaque`` whitens the insides of outlined
        letters; otherwise only black is added."""
        size = max(4, int(round(self.size * scale)))
        for k, (a, b, _) in enumerate(self.lines):
            t = self.text[a:b]
            if not t.strip() and "underline" not in self.style:
                continue
            at, extra = self._place(k)
            if scale == 1:
                ink, body, m = draw_line(t, self.font, size, self.style, extra)
            else:
                want = [self.adv[a + i] + (extra(i) if extra else 0) for i in range(len(t))]
                f = face(self.font, size)
                more = _thicker(self.style, size)
                err, fix = 0.0, []
                for c, v in zip(t, want):
                    err += v * scale - f.glyph(c)[1] - more
                    d = int(round(err))
                    err -= d
                    fix.append(d)
                ink, body, m = draw_line(t, self.font, size, self.style, lambda i: fix[i])
            px, py = int(round(x + at * scale)) - m, int(round(y + k * self.line_height * scale)) - 1
            if opaque and body is not ink:
                target.blit(body, px, py, "clear")
            target.blit(ink, px, py, "or")
