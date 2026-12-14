"""Pixel-exact drawing helpers for Tk canvases.

Everything is built from *filled* rectangles (no outlined items), because the
way Tk renders 1px outlines differs between X11, Windows and macOS (Aqua) while
filled rectangles are identical everywhere.  All coordinates are inclusive
pixel coordinates: ``fill(c, 0, 0, 0, 0, ...)`` paints exactly one pixel.
"""

import math
import tkinter as tk


def fill(c, x1, y1, x2, y2, color, tags=()):
    """Fill the inclusive pixel box (x1,y1)-(x2,y2)."""
    if x2 < x1 or y2 < y1 or color is None:
        return None
    return c.create_rectangle(x1, y1, x2 + 1, y2 + 1, fill=color, outline="", width=0, tags=tags)


def hline(c, x1, x2, y, color, tags=()):
    return fill(c, x1, y, x2, y, color, tags)


def vline(c, x, y1, y2, color, tags=()):
    return fill(c, x, y1, x, y2, color, tags)


def frame(c, x1, y1, x2, y2, color, width=1, tags=()):
    """Hollow rectangle outline, ``width`` pixels thick, drawn inside the box."""
    for i in range(width):
        hline(c, x1, x2, y1 + i, color, tags)
        hline(c, x1, x2, y2 - i, color, tags)
        vline(c, x1 + i, y1, y2, color, tags)
        vline(c, x2 - i, y1, y2, color, tags)


def bevel(c, x1, y1, x2, y2, tl, br, tags=()):
    """1px 3-D edge: top/left lines in ``tl``, bottom/right lines in ``br``."""
    hline(c, x1, x2, y1, tl, tags)
    vline(c, x1, y1, y2, tl, tags)
    hline(c, x1, x2, y2, br, tags)
    vline(c, x2, y1, y2, br, tags)


def art(c, x, y, rows, palette, scale=1, tags=()):
    """Draw character-map pixel art.

    ``rows`` is a list of strings; each character is looked up in ``palette``
    (a dict char -> colour).  Characters not in the palette are transparent.
    Horizontal runs of the same colour are merged into single rectangles.
    """
    for j, row in enumerate(rows):
        i = 0
        while i < len(row):
            ch = row[i]
            color = palette.get(ch)
            if color is None:
                i += 1
                continue
            k = i
            while k + 1 < len(row) and row[k + 1] == ch:
                k += 1
            fill(c, x + i * scale, y + j * scale,
                 x + (k + 1) * scale - 1, y + (j + 1) * scale - 1, color, tags)
            i = k + 1


def art_size(rows):
    return (max(len(r) for r in rows), len(rows))


def rotate_cw(rows):
    """Rotate character-map art 90 degrees clockwise."""
    h, w = len(rows), max(len(r) for r in rows)
    rows = [r.ljust(w, ".") for r in rows]
    return ["".join(rows[h - 1 - j][i] for j in range(h)) for i in range(w)]


def flip_v(rows):
    return list(reversed(rows))


def _insets(h, r):
    """Left inset (in pixels) for each row of a rounded box of height h."""
    r = max(0, min(r, h // 2))
    out = []
    for i in range(h):
        d = min(i, h - 1 - i)
        if d >= r:
            out.append(0)
        else:
            dy = r - d - 0.5
            out.append(int(r - round(math.sqrt(max(r * r - dy * dy, 0)))))
    return out


def round_box(c, x1, y1, x2, y2, r, fill_color=None, outline=None, tags=()):
    """Rounded rectangle with a 1px outline (either colour may be None)."""
    h = y2 - y1 + 1
    ins = _insets(h, r)
    for j in range(h):
        y = y1 + j
        a, b = x1 + ins[j], x2 - ins[j]
        if fill_color is not None:
            fill(c, a, y, b, y, fill_color, tags)
    if outline is None:
        return
    for j in range(h):
        y = y1 + j
        a, b = x1 + ins[j], x2 - ins[j]
        if j == 0 or j == h - 1:
            hline(c, a, b, y, outline, tags)
            continue
        # neighbour toward the outside (top half looks up, bottom half down)
        n = ins[j - 1] if j < h / 2 else ins[j + 1]
        reach = max(ins[j], n - 1)
        hline(c, a, x1 + reach, y, outline, tags)
        hline(c, x2 - reach, b, y, outline, tags)


def disc(c, x1, y1, x2, y2, fill_color=None, outline=None, tags=()):
    """Circle / ellipse drawn pixel-wise (rounded box with maximal radius)."""
    round_box(c, x1, y1, x2, y2, min(x2 - x1 + 1, y2 - y1 + 1) // 2,
              fill_color, outline, tags)


def stipple(c, x1, y1, x2, y2, fg, bg, phase=0, tags=()):
    """Checkerboard (50% grey) fill built from rectangles.

    Used for small areas such as disabled controls.  For large areas prefer
    :func:`tile`, which uses a single image item.
    """
    fill(c, x1, y1, x2, y2, bg, tags)
    for y in range(y1, y2 + 1):
        x = x1 + ((y + phase) % 2)
        while x <= x2:
            fill(c, x, y, x, y, fg, tags)
            x += 2


_PATTERNS = {}


def tile(c, x, y, w, h, pattern, fg, bg, tags=()):
    """Tile an 8x8 (or any size) bit pattern over a w*h area using one image.

    ``pattern`` is a tuple of strings of '#' (fg) and '.' (bg).  Works on every
    platform (canvas ``stipple`` is ignored by Tk on macOS).
    """
    if w <= 0 or h <= 0:
        return None
    key = (pattern, fg, bg)
    pat = _PATTERNS.get(key)
    if pat is None:
        ph, pw = len(pattern), len(pattern[0])
        pat = tk.PhotoImage(width=pw, height=ph)
        data = " ".join("{" + " ".join(fg if ch == "#" else bg for ch in row) + "}"
                        for row in pattern)
        pat.put(data, to=(0, 0))
        _PATTERNS[key] = pat
    big = tk.PhotoImage(width=w, height=h)
    big.tk.call(big, "copy", pat, "-to", 0, 0, w, h)
    if not hasattr(c, "_retro_images"):
        c._retro_images = []
    c._retro_images.append(big)
    return c.create_image(x, y, image=big, anchor="nw", tags=tags)


def clear(c):
    """Delete everything on a canvas and release tiled images."""
    c.delete("all")
    c._retro_images = []


def text(c, x, y, s, font, color, anchor="w", tags=()):
    return c.create_text(x, y, text=s, font=font, fill=color, anchor=anchor, tags=tags)


def ellipsize(s, font, width):
    """Shorten ``s`` with an ellipsis so it fits in ``width`` pixels."""
    if font.measure(s) <= width:
        return s
    while s and font.measure(s + "…") > width:
        s = s[:-1]
    return s + "…"
