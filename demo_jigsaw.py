#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = [
#     "pymupdf<2",   # PDF pages as puzzle pictures (1.x: 2.x adds ~100 MB of extras)
#     "pillow",      # JPEG, WebP, BMP, TIFF pictures
# ]
# ///
"""RetroUI demo: a jigsaw puzzle with knob-and-slot pieces.

Pick a picture (or a page of a PDF) and the number of pieces; the pieces start
out on a separate pieces page.  Drag a piece to the left or right edge of the
window and hold it there to carry it over to the puzzle page (and back), and
release it near its slot to snap it into the outlined grid.

    uv run demo_jigsaw.py [theme] [picture | puzzle.sav] [approx-pieces]
    uv run demo_jigsaw.py --build-app [DIR]     # macOS "RetroUI Jigsaw.app"

  Tab        switch between the puzzle and pieces pages (or click the button)
  R          reshuffle all unplaced pieces back onto the pieces page
  H          show or hide the faint hint picture
  Cmd/Ctrl-S save progress (to <picture>.sav, which opens again later)

PNG, GIF and PPM pictures need nothing but Tk.  With Pillow (installed by
``uv run``) JPEG, WebP, BMP and TIFF work too, and with PyMuPDF a random page
of a PDF becomes the puzzle.  Without them the system tools sips (macOS),
pdftoppm or ImageMagick are tried.  The saved-game format is the same as the
standalone tkjigsaw's.
"""

import base64
import json
import math
import os
import random
import re
import shutil
import subprocess
import sys
import tempfile
import tkinter as tk
import zlib

import retroui as ru

try:                                    # optional: more picture formats
    from PIL import Image as _PILImage, ImageOps as _PILOps
except Exception:                       # noqa: BLE001
    _PILImage = None

try:                                    # optional: PDF pages
    import pymupdf as fitz
except Exception:                       # noqa: BLE001
    try:
        import fitz
        fitz.open                       # not the unrelated "fitz" package
    except Exception:                   # noqa: BLE001
        fitz = None

# app icon: four interlocking pieces
ICON = ru.Icon.pixel_art([
    "................",
    "..RRRRRRBBBBBB..",
    "..RRRRRRBBBBBB..",
    "..RRRRRRRBBBBB..",
    "..RRRRRRRBBBBB..",
    "..RRRRRRBBBBBB..",
    "..RRRRRRBBBBBB..",
    "..GGGGGGGYYYYY..",
    "..GGGGGGYYYYYY..",
    "..GGGGGGYYYYYY..",
    "..GGGGGGGYYYYY..",
    "..GGGGGGYYYYYY..",
    "..GGGGGGYYYYYY..",
    "................",
    "................",
    "................",
], {"R": (220, 80, 70), "B": (70, 130, 210), "G": (90, 180, 100), "Y": (240, 190, 60)},
    plate=((60, 60, 80), (30, 30, 45)))
APP_OPTIONS = dict(name="RetroUI Jigsaw", icon=ICON,
                   documents=[("Picture", ["png", "gif", "jpg", "jpeg", "webp", "bmp", "pdf"]),
                              ("Jigsaw puzzle", ["sav"])])

MAXPIECES = 400
DEFAULT_PIECES = 20
WIN_W, WIN_H = 1000, 660
BORDER = 60
SAVE_MAGIC = 20260704               # the same as tkjigsaw, so its save files open here
MAX_SOURCE = 2400                   # larger pictures are shrunk to this many pixels a side
PDF_SCALE = 150 / 72                # PDF pages are drawn at 150 dpi

BG = "#828282"
GRID = "#9b9b9b"
FRAME = "#c8c8c8"
GREEN = "#00e430"
YELLOW = "#fdf900"
BG_RGB = (130, 130, 130)
GHOST_ALPHA = 0.18
SHADOW_ALPHA = 80
EDGE_ZONE = 40                      # width of the page-flip strips at the window edges
EDGE_FILL = "#959595"
FLIP_DELAY = 350                    # ms a dragged piece must rest in an edge strip
BUTTON = "#5a5a5a"
TOP_MARGIN = 40                     # keeps the pieces page clear of the HUD

PUZZLE, PIECES = 0, 1               # pages
IMAGE_EXTS = (".png", ".gif", ".ppm", ".pgm", ".jpg", ".jpeg", ".webp", ".bmp", ".tif", ".tiff")
NATIVE_EXTS = (".png", ".gif", ".ppm", ".pgm")


# --------------------------------------------------------------------------
# Loading a picture as RGB bytes
# --------------------------------------------------------------------------
def is_pdf(path):
    return path.lower().endswith(".pdf")


def is_save(path):
    return path.lower().endswith(".sav")


def pdf_page_count(path):
    if fitz is not None:
        try:
            with fitz.open(path) as doc:
                return len(doc)
        except Exception:                # noqa: BLE001
            pass
    if shutil.which("pdfinfo"):
        try:
            out = subprocess.run(["pdfinfo", path], capture_output=True,
                                 text=True, errors="replace").stdout
            m = re.search(r"^Pages:\s+(\d+)", out, re.M)
            if m:
                return int(m.group(1))
        except OSError:
            pass
    try:
        with open(path, "rb") as f:
            data = f.read()
    except OSError:
        return 0
    return len(re.findall(rb"/Type\s*/Page(?![s\w])", data))


def convert_to_png(path, tmpdir, pdf_page):
    """Convert a picture Tk cannot read into a PNG with a system tool; return its
    path or None."""
    out = os.path.join(tmpdir, "converted.png")
    cmds = []
    if pdf_page >= 0:
        if shutil.which("pdftoppm"):
            base = os.path.join(tmpdir, "page")
            cmds.append((["pdftoppm", "-png", "-r", "150", "-singlefile",
                          "-f", str(pdf_page + 1), "-l", str(pdf_page + 1),
                          path, base], base + ".png"))
        for im in ("magick", "convert"):
            if shutil.which(im):
                cmds.append(([im, "-density", "150", "%s[%d]" % (path, pdf_page), out], out))
        if shutil.which("sips"):         # first page only
            cmds.append((["sips", "-s", "format", "png", path, "--out", out], out))
    else:
        if shutil.which("sips"):
            cmds.append((["sips", "-s", "format", "png", path, "--out", out], out))
        for im in ("magick", "convert"):
            if shutil.which(im):
                cmds.append(([im, path + "[0]", out], out))
    for cmd, result in cmds:
        try:
            subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        except (OSError, subprocess.CalledProcessError):
            continue
        if os.path.exists(result):
            return result
    return None


def parse_ppm(data):
    """(width, height, rgb bytes) from a binary PPM (P6), or None."""
    m = re.match(rb"P6\s+(?:#[^\n]*\s+)*(\d+)\s+(\d+)\s+(\d+)\s", data)
    if not m:
        return None
    w, h = int(m.group(1)), int(m.group(2))
    body = data[m.end():m.end() + w * h * 3]
    return (w, h, body) if len(body) == w * h * 3 else None


def _pillow_rgb(im):
    try:
        im = _PILOps.exif_transpose(im)
    except Exception:                    # noqa: BLE001
        pass
    if im.mode in ("RGBA", "LA", "P"):   # flatten transparency onto white
        im = im.convert("RGBA")
        flat = _PILImage.new("RGB", im.size, (255, 255, 255))
        flat.paste(im, mask=im.getchannel("A"))
        im = flat
    else:
        im = im.convert("RGB")
    if max(im.size) > MAX_SOURCE:
        im.thumbnail((MAX_SOURCE, MAX_SOURCE))
    return im.width, im.height, im.tobytes()


def load_image(path, pdf_page=-1, master=None):
    """(width, height, rgb_bytes) for a picture file or a PDF page, or None."""
    if not os.path.isfile(path):
        return None
    if pdf_page >= 0:
        if fitz is not None:
            try:
                with fitz.open(path) as doc:
                    pix = doc[pdf_page].get_pixmap(matrix=fitz.Matrix(PDF_SCALE, PDF_SCALE),
                                                   alpha=False)
                    if pix.width * pix.height <= MAX_SOURCE * MAX_SOURCE:
                        return pix.width, pix.height, bytes(pix.samples)
            except Exception:            # noqa: BLE001
                pass
    elif _PILImage is not None:
        try:
            with _PILImage.open(path) as im:
                im.load()
                return _pillow_rgb(im)
        except Exception:                # noqa: BLE001
            pass
    with tempfile.TemporaryDirectory() as tmpdir:
        photo = None
        if pdf_page < 0 and os.path.splitext(path)[1].lower() in NATIVE_EXTS:
            try:
                photo = tk.PhotoImage(master=master, file=path)
            except tk.TclError:
                photo = None
        if photo is None:
            conv = convert_to_png(path, tmpdir, pdf_page)
            if conv is None:
                return None
            try:
                photo = tk.PhotoImage(master=master, file=conv)
            except tk.TclError:
                return None
        ppm = os.path.join(tmpdir, "src.ppm")
        photo.write(ppm, format="ppm")
        with open(ppm, "rb") as f:
            return parse_ppm(f.read())


def png_bytes(w, h, rows):
    """Encode RGBA rows (each a bytes-like of w*4) as a PNG."""
    def chunk(tag, body):
        c = zlib.crc32(tag + body) & 0xFFFFFFFF
        return len(body).to_bytes(4, "big") + tag + body + c.to_bytes(4, "big")
    raw = b"".join(b"\x00" + bytes(r) for r in rows)
    ihdr = w.to_bytes(4, "big") + h.to_bytes(4, "big") + bytes([8, 6, 0, 0, 0])
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr)
            + chunk(b"IDAT", zlib.compress(raw, 1)) + chunk(b"IEND", b""))


def photo_from_rgba(master, w, h, rows):
    return tk.PhotoImage(master=master, format="png",
                         data=base64.b64encode(png_bytes(w, h, rows)))


def pieces_for(n):
    """A sensible piece count from whatever the user typed (None if it isn't a number)."""
    try:
        return min(max(int(str(n).strip()), 1), MAXPIECES)
    except ValueError:
        return None


# --------------------------------------------------------------------------
# The puzzle itself (no Tk here, so it can be tested on its own)
# --------------------------------------------------------------------------
class Puzzle:
    """Grid, piece shapes, positions and progress.  Pieces are numbered row by
    row; a piece lives on the PUZZLE or the PIECES page until it is ``placed``."""

    def __init__(self, img, scr_w, scr_h, n_target=DEFAULT_PIECES, filename="",
                 pdf_page=-1, state=None):
        self.img_w, self.img_h, self.src = img
        self.scr_w, self.scr_h = scr_w, scr_h
        self.filename = filename
        self.pdf_page = pdf_page
        self.n_target = n_target
        if state:
            self.restore(state)
        else:
            self.show_ghost = False
            self.compute_grid(n_target)
            self.piece_w = max(1, self.img_w // self.n_cols)
            self.piece_h = max(1, self.img_h // self.n_rows)
            self.init_layout()
            self.gen_edges()
            self.scatter()

    # ---- helpers ----
    def piece_col(self, p):
        return p % self.n_cols

    def piece_row(self, p):
        return p // self.n_cols

    def target(self, p):
        return (float(self.disp_x + self.piece_col(p) * self.dpw),
                float(self.disp_y + self.piece_row(p) * self.dph))

    # ---- grid setup ----
    def compute_grid(self, n):
        aspect = self.img_w / self.img_h
        best = None
        self.n_cols = self.n_rows = 1
        for c in range(1, 31):
            r = max(1, int(c / aspect + 0.5))
            diff = abs(c * r - n)
            if best is None or diff < best:
                best, self.n_cols, self.n_rows = diff, c, r
        while self.n_cols * self.n_rows > MAXPIECES:
            if self.n_cols >= self.n_rows:
                self.n_cols -= 1
            else:
                self.n_rows -= 1
        self.n_pieces = self.n_cols * self.n_rows

    def init_layout(self):
        max_w = max(self.scr_w - 2 * BORDER, self.n_cols * 8)
        max_h = max(self.scr_h - 2 * BORDER, self.n_rows * 8)
        ratio = self.img_w / self.img_h
        if max_w / max_h > ratio:
            self.disp_h = max_h
            self.disp_w = int(max_h * ratio)
        else:
            self.disp_w = max_w
            self.disp_h = int(max_w / ratio)
        self.disp_x = (self.scr_w - self.disp_w) // 2
        self.disp_y = (self.scr_h - self.disp_h) // 2
        self.dpw = max(1, self.disp_w // self.n_cols)
        self.dph = max(1, self.disp_h // self.n_rows)
        self.knob_r = min(self.dpw, self.dph) * 0.18
        self.knob_pad = int(min(self.dpw, self.dph) * 0.306) + 2

    def gen_edges(self):
        n = self.n_pieces
        self.edge_top, self.edge_right = [0] * n, [0] * n
        self.edge_bot, self.edge_left = [0] * n, [0] * n
        for p in range(n):
            col, row = self.piece_col(p), self.piece_row(p)
            # left/top edges mirror the neighbour's right/bottom edge
            self.edge_left[p] = 0 if col == 0 else -self.edge_right[p - 1]
            self.edge_top[p] = 0 if row == 0 else -self.edge_bot[p - self.n_cols]
            # right/bottom edges: flat on the border, random knob or slot inside
            self.edge_right[p] = 0 if col == self.n_cols - 1 else random.choice((1, -1))
            self.edge_bot[p] = 0 if row == self.n_rows - 1 else random.choice((1, -1))

    # ---- piece shape and image generation ----
    def knob_centres(self):
        R, w, h = self.knob_r, float(self.dpw), float(self.dph)
        return ((w * 0.5, -R * 0.5), (w + R * 0.5, h * 0.5),
                (w * 0.5, h + R * 0.5), (-R * 0.5, h * 0.5))

    def is_inside(self, p, px, py):
        """True if piece-local point (px, py) lies inside piece p's shape:
        the core rectangle plus knob circles, minus slot circles."""
        R2 = self.knob_r * self.knob_r
        edges = (self.edge_top[p], self.edge_right[p], self.edge_bot[p], self.edge_left[p])
        in_core = 0 <= px < self.dpw and 0 <= py < self.dph
        for e, (cx, cy) in zip(edges, self.knob_centres()):
            if e and (px - cx) ** 2 + (py - cy) ** 2 < R2:
                if in_core and e < 0:
                    return False
                if not in_core and e > 0:
                    return True
        return in_core

    def piece_mask(self, p):
        """Bytearray mask (1 = inside) over the padded piece bitmap, and its size."""
        pad, dpw, dph = self.knob_pad, self.dpw, self.dph
        tw, th = dpw + 2 * pad, dph + 2 * pad
        R2 = self.knob_r * self.knob_r
        edges = (self.edge_top[p], self.edge_right[p], self.edge_bot[p], self.edge_left[p])
        circles = [(e, cx, cy) for e, (cx, cy) in zip(edges, self.knob_centres()) if e]
        mask = bytearray(tw * th)
        for oy in range(pad, pad + dph):                   # the core rectangle
            mask[oy * tw + pad:oy * tw + pad + dpw] = b"\x01" * dpw
        for e, cx, cy in circles:                          # knobs add, slots subtract
            val = 1 if e > 0 else 0
            for oy in range(th):
                dy = oy - pad - cy
                rem = R2 - dy * dy
                if rem <= 0:
                    continue
                half = rem ** 0.5
                x0 = max(0, int(cx - half + pad) - 1)
                x1 = min(tw, int(cx + half + pad) + 2)
                py = oy - pad
                core_row = 0 <= py < dph
                base = oy * tw
                for ox in range(x0, x1):
                    px = ox - pad
                    if (px - cx) ** 2 + dy * dy < R2:
                        in_core = core_row and 0 <= px < dpw
                        if val and not in_core:
                            mask[base + ox] = 1
                        elif not val and in_core:
                            mask[base + ox] = 0
        return mask, tw, th

    def piece_rows(self, p):
        """(width, height, picture rows, shadow rows) of piece ``p`` as RGBA bytearrays."""
        mask, tw, th = self.piece_mask(p)
        pad = self.knob_pad
        col, row = self.piece_col(p), self.piece_row(p)
        pw, ph, dpw, dph = self.piece_w, self.piece_h, self.dpw, self.dph
        iw, ih, src = self.img_w, self.img_h, self.src
        # nearest-neighbour map from piece pixels to source pixels
        sxs = [min(max(col * pw + ((ox - pad) * pw) // dpw, 0), iw - 1) * 3 for ox in range(tw)]
        sys_ = [min(max(row * ph + ((oy - pad) * ph) // dph, 0), ih - 1) for oy in range(th)]
        rows, shadow_rows = [], []
        for oy in range(th):
            out = bytearray(tw * 4)
            sh = bytearray(tw * 4)
            base = oy * tw
            srow = sys_[oy] * iw * 3
            for ox in range(tw):
                i = base + ox
                if not mask[i]:
                    continue
                s = srow + sxs[ox]
                r, g, b = src[s], src[s + 1], src[s + 2]
                # 1-pixel dark outline where a 4-neighbour is outside
                if (ox == 0 or ox == tw - 1 or oy == 0 or oy == th - 1
                        or not (mask[i - 1] and mask[i + 1] and mask[i - tw] and mask[i + tw])):
                    r, g, b = r * 55 // 100, g * 55 // 100, b * 55 // 100
                o = ox * 4
                out[o:o + 4] = bytes((r, g, b, 255))
                sh[o + 3] = SHADOW_ALPHA
            rows.append(out)
            shadow_rows.append(sh)
        return tw, th, rows, shadow_rows

    def ghost_rows(self):
        """(width, height, RGBA rows) of the faint full picture scaled to the solved
        area, pre-blended on the background."""
        a = GHOST_ALPHA
        blend = [[int(BG_RGB[k] * (1 - a) + v * a) for v in range(256)] for k in range(3)]
        iw, ih, src = self.img_w, self.img_h, self.src
        w, h = self.disp_w, self.disp_h
        xs = [min(x * iw // w, iw - 1) * 3 for x in range(w)]
        rows = []
        for y in range(h):
            srow = min(y * ih // h, ih - 1) * iw * 3
            out = bytearray(w * 4)
            for x in range(w):
                s = srow + xs[x]
                o = x * 4
                out[o] = blend[0][src[s]]
                out[o + 1] = blend[1][src[s + 1]]
                out[o + 2] = blend[2][src[s + 2]]
                out[o + 3] = 255
            rows.append(out)
        return w, h, rows

    # ---- piece state ----
    def scatter(self):
        """Every piece goes onto the pieces page, laid out on a jittered grid
        (overlapping evenly when there isn't room)."""
        n = self.n_pieces
        self.draw_ord = list(range(n))
        random.shuffle(self.draw_ord)
        self.placed = [False] * n
        self.page = [PIECES] * n
        self.piece_x = [0.0] * n
        self.piece_y = [0.0] * n
        pad = self.knob_pad
        cell_w, cell_h = self.dpw + 2 * pad, self.dph + 2 * pad
        ax0, ay0 = EDGE_ZONE + 8, TOP_MARGIN
        aw = max(cell_w, self.scr_w - 2 * EDGE_ZONE - 16)
        ah = max(cell_h, self.scr_h - TOP_MARGIN - 8)
        max_cols, max_rows = max(1, aw // cell_w), max(1, ah // cell_h)
        cols = min(max_cols, max(1, math.ceil(math.sqrt(n * aw / ah))))
        rows = math.ceil(n / cols)
        if rows > max_rows:           # won't fit: share the overlap out evenly
            cols = max(1, math.ceil(math.sqrt(n * aw / ah)))
            rows = math.ceil(n / cols)
        sx, sy = aw / cols, ah / rows
        jx = max(sx - cell_w, sx * 0.15) * 0.4
        jy = max(sy - cell_h, sy * 0.15) * 0.4
        cells = random.sample(range(cols * rows), n)
        for p, cell in enumerate(cells):
            cx = ax0 + (cell % cols + 0.5) * sx + random.uniform(-jx, jx)
            cy = ay0 + (cell // cols + 0.5) * sy + random.uniform(-jy, jy)
            # keep the whole piece, knobs included, inside the area
            cx = min(max(cx, ax0 + cell_w / 2), ax0 + aw - cell_w / 2)
            cy = min(max(cy, ay0 + cell_h / 2), ay0 + ah - cell_h / 2)
            self.piece_x[p] = cx - self.dpw / 2
            self.piece_y[p] = cy - self.dph / 2
        self.view = PIECES
        self.solved_count = 0
        self.won = False

    def rescale_pieces(self, old_w, old_h):
        for i in range(self.n_pieces):
            if self.placed[i]:
                self.piece_x[i], self.piece_y[i] = self.target(i)
            else:
                self.piece_x[i] *= self.scr_w / old_w
                self.piece_y[i] *= self.scr_h / old_h

    def resize(self, w, h):
        """The window changed size: lay the grid out again and move the pieces along."""
        old_w, old_h = self.scr_w, self.scr_h
        self.scr_w, self.scr_h = max(w, 200), max(h, 200)
        self.init_layout()
        self.rescale_pieces(old_w, old_h)

    def visible(self, p):
        if self.placed[p]:
            return self.view == PUZZLE
        return self.page[p] == self.view

    def waiting(self):
        """How many unplaced pieces are on the pieces page."""
        return sum(1 for p in range(self.n_pieces) if not self.placed[p] and self.page[p] == PIECES)

    def pick(self, x, y):
        """The topmost loose piece on the current page under (x, y), raised to the
        top of the stack; None if there isn't one."""
        for k in range(self.n_pieces - 1, -1, -1):
            p = self.draw_ord[k]
            if self.placed[p] or self.page[p] != self.view:
                continue
            if self.is_inside(p, x - self.piece_x[p], y - self.piece_y[p]):
                self.draw_ord.append(self.draw_ord.pop(k))
                return p
        return None

    def flip_view(self):
        self.view = PIECES if self.view == PUZZLE else PUZZLE
        return self.view

    def drop(self, p):
        """Let go of piece ``p`` where it is: if it is on the puzzle page near its slot
        it snaps in.  Returns True when it was placed."""
        tx, ty = self.target(p)
        if (self.view == PUZZLE and abs(self.piece_x[p] - tx) < self.dpw // 3
                and abs(self.piece_y[p] - ty) < self.dph // 3):
            self.piece_x[p], self.piece_y[p] = tx, ty
            self.placed[p] = True
            self.solved_count += 1
            self.won = self.solved_count == self.n_pieces
            return True
        return False

    # ---- save / load ----
    def to_state(self):
        return {
            "magic": SAVE_MAGIC, "filename": os.path.abspath(self.filename),
            "pdf_page": self.pdf_page, "n_target": self.n_target,
            "n_cols": self.n_cols, "n_rows": self.n_rows,
            "piece_w": self.piece_w, "piece_h": self.piece_h,
            "scr_w": self.scr_w, "scr_h": self.scr_h,
            "piece_x": [int(v) for v in self.piece_x],
            "piece_y": [int(v) for v in self.piece_y],
            "placed": self.placed, "draw_ord": self.draw_ord,
            "page": self.page, "view": self.view,
            "edge_top": self.edge_top, "edge_right": self.edge_right,
            "edge_bot": self.edge_bot, "edge_left": self.edge_left,
            "show_ghost": self.show_ghost,
        }

    def restore(self, s):
        self.n_cols, self.n_rows = s["n_cols"], s["n_rows"]
        self.n_pieces = self.n_cols * self.n_rows
        n = self.n_pieces
        for key in ("edge_top", "edge_right", "edge_bot", "edge_left", "placed", "piece_x",
                    "piece_y", "draw_ord"):
            if len(s[key]) != n:
                raise ValueError("the save file is damaged")
        self.piece_w, self.piece_h = s["piece_w"], s["piece_h"]
        self.edge_top, self.edge_right = list(s["edge_top"]), list(s["edge_right"])
        self.edge_bot, self.edge_left = list(s["edge_bot"]), list(s["edge_left"])
        self.placed = [bool(v) for v in s["placed"]]
        self.draw_ord = list(s["draw_ord"])
        self.piece_x = [float(v) for v in s["piece_x"]]
        self.piece_y = [float(v) for v in s["piece_y"]]
        # saves from before the pieces page had every piece on the puzzle
        self.page = list(s.get("page", [PUZZLE] * n))
        self.view = s.get("view", PUZZLE)
        self.show_ghost = bool(s["show_ghost"])
        self.solved_count = sum(self.placed)
        self.won = self.solved_count == n
        self.init_layout()
        # positions were saved at the old window size
        self.rescale_pieces(s.get("scr_w", WIN_W), s.get("scr_h", WIN_H))


def read_save(path):
    """The saved-game dict in ``path``; raises ValueError / OSError if it isn't one."""
    with open(path, encoding="utf-8") as f:
        state = json.load(f)
    if not isinstance(state, dict) or state.get("magic") != SAVE_MAGIC:
        raise ValueError("not a jigsaw save file")
    return state


def write_save(path, state):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(state, f)


def save_path_for(filename):
    return os.path.splitext(filename)[0] + ".sav"


# --------------------------------------------------------------------------
# The window
# --------------------------------------------------------------------------
class JigsawWindow:
    def __init__(self, app, path=None, n_target=DEFAULT_PIECES):
        self.app = app
        self.pz = None
        self.save_name = None
        self.photos = {}                # piece -> (piece PhotoImage, shadow PhotoImage)
        self.ghost_photo = None
        self.dragging = None
        self.drag_off = (0.0, 0.0)
        self.save_msg_job = None
        self.resize_job = None
        self.flip_job = None            # pending page flip while dragging in an edge
        self.flip_zone = None           # edge strip the dragged piece is resting in
        self.closed = False
        self.win = win = ru.RWindow(app, "Jigsaw Puzzle", size=(WIN_W, WIN_H), menubar=True,
                                    on_close=self.close)
        self.build_menus()
        self.canvas = c = tk.Canvas(win.body, width=WIN_W, height=WIN_H, bg=BG,
                                    highlightthickness=0, bd=0, takefocus=1)
        c.pack(fill="both", expand=True)
        self.scr_w, self.scr_h = WIN_W, WIN_H
        c.bind("<ButtonPress-1>", self.on_press)
        c.bind("<B1-Motion>", self.on_motion)
        c.bind("<ButtonRelease-1>", self.on_release)
        c.bind("<Configure>", self.on_configure)
        for key, fn in (("r", self.reshuffle), ("h", self.toggle_ghost)):
            c.bind("<KeyPress-%s>" % key, fn)
            c.bind("<KeyPress-%s>" % key.upper(), fn)
        for seq in ("<Tab>", "<Shift-Tab>", "<ISO_Left_Tab>"):
            c.bind(seq, self.toggle_view)
        self.menubar.bind_accelerators(win)
        self.menubar.bind_accelerators(c)
        c.focus_set()
        self.show_message("Choose File > Open to pick a picture")
        if path:
            win.after(60, lambda: self.open_path(path, n_target))

    @property
    def menubar(self):
        return self.win.menubar

    def build_menus(self):
        bar = self.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About RetroUI Jigsaw…", command=lambda: ru.about(
            "RetroUI Jigsaw", version=ru.__version__, icon=ICON, parent=self.win,
            text="A jigsaw puzzle with knob-and-slot pieces, made from any picture or "
                 "PDF page."))
        f = bar.add_menu("File")
        f.add_command("Open…", accelerator="Cmd+O", command=self.open_dialog)
        f.add_command("Save", accelerator="Cmd+S", command=self.save_game)
        f.add_separator()
        f.add_command("Close Window", accelerator="Cmd+W", command=self.close)
        f.add_command("Quit", accelerator="Cmd+Q", command=self.close)
        p = bar.add_menu("Puzzle")
        p.add_command("New Puzzle from This Picture…", command=self.new_puzzle)
        p.add_command("Reshuffle", accelerator="R", command=self.reshuffle)
        p.add_command("Switch Page", accelerator="Tab", command=self.toggle_view)
        self.ghost_var = tk.IntVar(value=0)
        p.add_checkbutton("Show Hint", self.ghost_var, accelerator="H", command=self.toggle_ghost)
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))

    # ---- opening ----
    def open_dialog(self):
        path = ru.ask_open_filename(self.win, "Open Picture or Saved Puzzle", filetypes=[
            ("Pictures, PDFs and saved puzzles", " ".join(IMAGE_EXTS + (".pdf", ".sav"))),
            ("Pictures", " ".join(IMAGE_EXTS)), ("PDF documents", ".pdf"),
            ("Saved puzzles", ".sav")])
        if path:
            self.open_path(path)

    def ask_pieces(self, default):
        ans = ru.ask_string("About how many pieces? (1–%d)" % MAXPIECES, title="New Puzzle",
                            initial=str(default), parent=self.win)
        return None if ans is None else (pieces_for(ans) or default)

    def open_path(self, path, n_target=None):
        path = os.path.abspath(path)
        state = None
        pdf_page = -1
        if is_save(path):
            try:
                state = read_save(path)
            except (OSError, ValueError) as e:
                return self.fail("Can't open the saved puzzle “%s”.\n\n%s" % (os.path.basename(path), e))
            filename, save_name = state["filename"], path
            n_target, pdf_page = state["n_target"], state["pdf_page"]
        else:
            filename, save_name = path, save_path_for(path)
            if n_target is None:
                n_target = self.ask_pieces(DEFAULT_PIECES)
                if n_target is None:
                    return False
            if is_pdf(path):
                pages = pdf_page_count(path)
                if pages < 1:
                    return self.fail("Can't count the pages of “%s”." % os.path.basename(path))
                pdf_page = random.randrange(pages)
        return self.start(filename, save_name, n_target, pdf_page, state)

    def new_puzzle(self):
        if self.pz is None:
            return self.open_dialog()
        n = self.ask_pieces(self.pz.n_target)
        if n is not None:
            self.start(self.pz.filename, self.save_name, n, self.pz.pdf_page, None)

    def fail(self, message):
        ru.alert(message, title="Jigsaw", icon="stop", parent=self.win)
        return False

    def start(self, filename, save_name, n_target, pdf_page, state):
        img = load_image(filename, pdf_page, self.canvas)
        if img is None:
            return self.fail("Can't read the picture “%s”." % os.path.basename(filename))
        w, h = self.canvas.winfo_width(), self.canvas.winfo_height()
        if w < 200 or h < 200:
            w, h = self.scr_w, self.scr_h
        try:
            pz = Puzzle(img, w, h, n_target, filename, pdf_page, state)
        except (KeyError, ValueError, TypeError) as e:
            return self.fail("That saved puzzle is damaged.\n\n%s" % e)
        self.cancel_flip()
        self.dragging = None
        self.pz, self.save_name = pz, save_name
        self.scr_w, self.scr_h = pz.scr_w, pz.scr_h
        self.ghost_var.set(1 if pz.show_ghost else 0)
        self.win.title("%s — Jigsaw Puzzle" % os.path.basename(filename))
        self.gen_piece_images()
        self.redraw()
        self.canvas.focus_set()
        return True

    # ---- pictures of the pieces ----
    def gen_piece_images(self):
        c, pz = self.canvas, self.pz
        c.delete("all")
        c.create_text(self.scr_w // 2, self.scr_h // 2, text="Cutting pieces…",
                      fill="white", font=("Helvetica", 24))
        c.update_idletasks()
        self.photos = {}
        for p in range(pz.n_pieces):
            tw, th, rows, shadow = pz.piece_rows(p)
            self.photos[p] = (photo_from_rgba(c, tw, th, rows), photo_from_rgba(c, tw, th, shadow))
        self.ghost_photo = None

    def gen_ghost(self):
        w, h, rows = self.pz.ghost_rows()
        self.ghost_photo = photo_from_rgba(self.canvas, w, h, rows)

    # ---- drawing ----
    def show_message(self, text):
        c = self.canvas
        c.delete("all")
        c.create_text(self.scr_w // 2, self.scr_h // 2, text=text, fill="#e6e6e6",
                      font=("Helvetica", 20))

    def piece_tag(self, p):
        return "p%d" % p

    def place_items(self, p, lifted=False):
        c, pz = self.canvas, self.pz
        pad = pz.knob_pad
        x, y = int(pz.piece_x[p]) - pad, int(pz.piece_y[p]) - pad
        off = 5 if lifted else 2
        c.coords("s%d" % p, x + off, y + off)
        c.coords("i%d" % p, x, y)

    def restack(self):
        """Bottom to top: ghost, grid, placed pieces (natural order so knobs overlap
        correctly), free pieces back to front, edge strips, HUD."""
        c, pz = self.canvas, self.pz
        for p in range(pz.n_pieces):
            if pz.placed[p]:
                c.tag_raise(self.piece_tag(p))
        for p in pz.draw_ord:
            if not pz.placed[p]:
                c.tag_raise(self.piece_tag(p))
        c.tag_raise("edge")
        if self.dragging is not None:
            c.tag_raise(self.piece_tag(self.dragging))
        c.tag_raise("hud")

    def redraw(self):
        if self.pz is None:
            return
        c, pz = self.canvas, self.pz
        c.delete("all")
        if pz.view == PUZZLE:
            dx, dy, dw, dh = pz.disp_x, pz.disp_y, pz.disp_w, pz.disp_h
            if pz.show_ghost:
                if self.ghost_photo is None:
                    self.gen_ghost()
                c.create_image(dx, dy, image=self.ghost_photo, anchor="nw", tags="ghost")
            for i in range(pz.n_cols + 1):
                x = dx + i * pz.dpw
                c.create_line(x, dy, x, dy + dh, fill=GRID, tags="grid")
            for i in range(pz.n_rows + 1):
                y = dy + i * pz.dph
                c.create_line(dx, y, dx + dw, y, fill=GRID, tags="grid")
            c.create_rectangle(dx - 2, dy - 2, dx + dw + 2, dy + dh + 2, outline=FRAME, tags="grid")
        elif not any(pz.visible(p) for p in range(pz.n_pieces)):
            c.create_text(self.scr_w // 2, self.scr_h // 2, fill="#e6e6e6",
                          font=("Helvetica", 20),
                          text="No pieces left here — press Tab to go to the puzzle")
        for p in range(pz.n_pieces):
            if not pz.visible(p):
                continue
            img, shadow = self.photos[p]
            tag = self.piece_tag(p)
            if not pz.placed[p]:
                c.create_image(0, 0, image=shadow, anchor="nw", tags=(tag, "s%d" % p))
            c.create_image(0, 0, image=img, anchor="nw", tags=(tag, "i%d" % p))
            self.place_items(p, lifted=p == self.dragging)
        if self.dragging is not None:
            self.draw_edges()
        self.draw_hud()
        self.restack()

    def draw_edges(self):
        """Page-flip strips shown down both sides while dragging."""
        c = self.canvas
        c.delete("edge")
        label = "to pieces" if self.pz.view == PUZZLE else "to puzzle"
        for zone, x0 in (("left", 0), ("right", self.scr_w - EDGE_ZONE)):
            fill = "#b4b4b4" if zone == self.flip_zone else EDGE_FILL
            c.create_rectangle(x0, 0, x0 + EDGE_ZONE, self.scr_h, fill=fill, outline="",
                               tags=("edge", "edge_%s" % zone))
            c.create_text(x0 + EDGE_ZONE / 2, self.scr_h / 2, text=label,
                          angle=90 if zone == "left" else 270, fill="white",
                          font=("Helvetica", 14, "bold"), tags="edge")

    def draw_hud(self):
        c, pz = self.canvas, self.pz
        c.delete("hud")
        c.create_text(10, 10, anchor="nw", fill="white", font=("Helvetica", 18, "bold"),
                      tags=("hud", "count"), text="Pieces: %d / %d" % (pz.solved_count, pz.n_pieces))
        c.create_text(self.scr_w - 10, 10, anchor="ne", fill="#e6e6e6", font=("Helvetica", 14),
                      tags="hud", text="Tab = page   R = reshuffle   H = hint")
        if pz.view == PUZZLE:
            label = "Show pieces (%d)  [Tab]" % pz.waiting()
        else:
            label = "Show puzzle  [Tab]"
        t = c.create_text(self.scr_w // 2, 18, text=label, fill="white",
                          font=("Helvetica", 14, "bold"), tags=("hud", "pagebtn"))
        x0, y0, x1, y1 = c.bbox(t)
        b = c.create_rectangle(x0 - 12, y0 - 5, x1 + 12, y1 + 5, fill=BUTTON, outline=FRAME,
                               tags=("hud", "pagebtn"))
        c.tag_lower(b, t)
        if self.save_msg_job:
            c.create_text(self.scr_w // 2, self.scr_h - 26, fill=GREEN,
                          font=("Helvetica", 18, "bold"), tags=("hud", "savemsg"), text="Saved!")
        if pz.won:
            cx, cy = self.scr_w // 2, self.scr_h // 2
            c.create_rectangle(cx - 250, cy - 60, cx + 250, cy + 50, fill="black",
                               stipple="gray75", outline="", tags="hud")
            c.create_text(cx, cy - 20, fill=YELLOW, font=("Helvetica", 44, "bold"), tags="hud",
                          text="Puzzle Complete!")
            c.create_text(cx, cy + 28, fill="white", font=("Helvetica", 20), tags="hud",
                          text="Press R to reshuffle")

    # ---- events ----
    def on_press(self, ev):
        self.canvas.focus_set()
        pz = self.pz
        if pz is None or self.dragging is not None:
            return
        hits = self.canvas.find_overlapping(ev.x, ev.y, ev.x, ev.y)
        if any("pagebtn" in self.canvas.gettags(i) for i in hits):
            self.toggle_view()
            return
        if pz.won:
            return
        p = pz.pick(ev.x, ev.y)
        if p is not None:
            self.dragging = p
            self.drag_off = (ev.x - pz.piece_x[p], ev.y - pz.piece_y[p])
            self.flip_zone = self.edge_zone(ev.x)
            self.place_items(p, lifted=True)
            self.draw_edges()
            self.restack()

    def edge_zone(self, x):
        if x < EDGE_ZONE:
            return "left"
        if x >= self.scr_w - EDGE_ZONE:
            return "right"
        return None

    def on_motion(self, ev):
        p = self.dragging
        if p is None:
            return
        pz = self.pz
        pz.piece_x[p] = ev.x - self.drag_off[0]
        pz.piece_y[p] = ev.y - self.drag_off[1]
        self.place_items(p, lifted=True)
        # resting in an edge strip carries the piece to the other page; the strip it
        # arrived in has to be left before it can flip back again
        zone = self.edge_zone(ev.x)
        if zone != self.flip_zone:
            self.cancel_flip()
            self.flip_zone = zone
            if zone:
                self.flip_job = self.win.after(FLIP_DELAY, self.flip_page)
            self.draw_edges()
            self.restack()

    def cancel_flip(self):
        if self.flip_job:
            try:
                self.win.after_cancel(self.flip_job)
            except tk.TclError:
                pass
            self.flip_job = None

    def flip_page(self):
        self.flip_job = None
        p = self.dragging
        if p is None:
            return
        self.pz.page[p] = self.pz.flip_view()
        self.redraw()

    def on_release(self, ev):
        p = self.dragging
        if p is None:
            return
        self.dragging = None
        self.cancel_flip()
        self.flip_zone = None
        self.canvas.delete("edge")
        if self.pz.drop(p):
            self.canvas.delete("s%d" % p)       # settled pieces have no shadow
        self.place_items(p)
        self.draw_hud()
        self.restack()

    def on_configure(self, ev):
        if (ev.width, ev.height) == (self.scr_w, self.scr_h) or ev.width < 50 or ev.height < 50:
            return
        if self.resize_job:
            self.win.after_cancel(self.resize_job)
        self.resize_job = self.win.after(250, lambda: self.do_resize(ev.width, ev.height))

    def do_resize(self, w, h):
        self.resize_job = None
        if self.closed:
            return
        self.scr_w, self.scr_h = max(w, 200), max(h, 200)
        if self.pz is None:
            self.show_message("Choose File > Open to pick a picture")
            return
        self.dragging = None
        self.pz.resize(w, h)
        self.gen_piece_images()
        self.redraw()

    # ---- commands ----
    def reshuffle(self, _ev=None):
        if self.pz is not None and self.dragging is None:
            self.pz.scatter()
            self.redraw()

    def toggle_ghost(self, _ev=None):
        if self.pz is not None and self.dragging is None:
            self.pz.show_ghost = not self.pz.show_ghost
            self.ghost_var.set(1 if self.pz.show_ghost else 0)
            self.redraw()
        else:
            self.ghost_var.set(0)

    def toggle_view(self, _ev=None):
        if self.pz is not None and self.dragging is None:
            self.pz.flip_view()
            self.redraw()
        return "break"                          # keep Tab from moving keyboard focus

    def save_game(self, _ev=None):
        if self.pz is None or self.dragging is not None:
            return
        try:
            write_save(self.save_name, self.pz.to_state())
        except OSError as e:
            ru.alert("Can't save “%s”.\n\n%s" % (os.path.basename(self.save_name), e),
                     title="Save", icon="stop", parent=self.win)
            return
        if self.save_msg_job:
            self.win.after_cancel(self.save_msg_job)
        self.save_msg_job = self.win.after(2000, self.clear_save_msg)
        self.draw_hud()

    def clear_save_msg(self):
        self.save_msg_job = None
        if not self.closed:
            self.canvas.delete("savemsg")

    def close(self):
        if self.closed:
            return True
        self.closed = True
        for job in (self.flip_job, self.resize_job, self.save_msg_job):
            if job:
                try:
                    self.win.after_cancel(job)
                except tk.TclError:
                    pass
        self.win.destroy()
        self.app.quit()
        return True


def main(theme=None, path=None, n_target=DEFAULT_PIECES):
    app = ru.RetroApp(theme=theme or ru.saved_theme("system6"), icon=ICON)
    jig = JigsawWindow(app, os.path.abspath(path) if path else None, n_target)
    app.on_open_files(lambda paths: paths and jig.open_path(paths[0]))
    app.mainloop()


if __name__ == "__main__":
    args = sys.argv[1:]
    if ru.handle_app_args(args, __file__, **APP_OPTIONS):
        sys.exit()
    themes = {n for n, _ in ru.available_themes()}
    th = args.pop(0) if args and args[0] in themes else None
    count = pieces_for(args[1]) if len(args) > 1 else None
    main(th, args[0] if args else None, count or DEFAULT_PIECES)
