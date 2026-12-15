"""Shared machinery for 3-D "bevelled" themes (Windows 95, Motif, NeXTSTEP,
OpenLook ...).

``BevelTheme`` implements every painter in terms of two primitives,
``raised()`` and ``sunken()``, which draw a filled box surrounded by a stack of
1-pixel bevel rings.  A concrete theme supplies colours, fonts, the ring
colours and whichever painters give it its own character (usually the window
frame).  This class is deliberately *not* registered as a theme itself.
"""

from .. import draw as d
from ..theme import APPLE, Theme, WinMetrics

SMALL_UP = ["...#...",
            "..###..",
            ".#####.",
            "#######"]
SMALL_RIGHT = d.rotate_cw(SMALL_UP)
SMALL_DOWN = d.rotate_cw(SMALL_RIGHT)
SMALL_LEFT = d.rotate_cw(SMALL_DOWN)
CHECK7 = ["......#",
          "#....##",
          "##..###",
          ".######",
          "..#####",
          "...###.",
          "....#.."]


def diamond(size):
    """Outline pixels of a diamond: returns (left_edge, right_edge) pixel lists."""
    mid = size // 2
    left, right = [], []
    for r in range(size):
        k = min(r, size - 1 - r)
        left.append((mid - k, r))
        right.append((mid + k, r))
    return left, right


class BevelTheme(Theme):
    name = "bevel"
    title = "Bevel (abstract)"

    # rings, outermost first: (top-left colour, bottom-right colour)
    raised_rings = (("#ffffff", "#000000"), ("#dfdfdf", "#808080"))
    sunken_rings = (("#808080", "#ffffff"), ("#000000", "#dfdfdf"))
    emboss_disabled = True            # disabled text drawn with a light drop shadow
    trough_pattern = None             # e.g. ("#.", ".#") for a dithered trough
    trough_fg, trough_bg = "#c0c0c0", "#ffffff"

    btn_padx, btn_pady, btn_minw, btn_minh, btn_margin = 12, 5, 75, 23, 1
    bar_h = 22
    bar_pad = 8
    menu_row_min, menu_row_pad = 18, 6
    menu_gutter, menu_right, menu_accel_gap = 22, 20, 24
    hl_fg = "accent_fg"              # colour key for highlighted menu text
    scroll_thickness = scroll_arrow = 16
    scroll_minthumb = 10
    grow_size = (15, 15)

    # ---- primitives ---------------------------------------------------------
    def _rings(self, c, x1, y1, x2, y2, rings):
        for i, (tl, br) in enumerate(rings):
            d.bevel(c, x1 + i, y1 + i, x2 - i, y2 - i, tl, br)

    def raised(self, c, x1, y1, x2, y2, fill="face"):
        if fill:
            d.fill(c, x1, y1, x2, y2, self.colors.get(fill, fill))
        self._rings(c, x1, y1, x2, y2, self.raised_rings)

    def sunken(self, c, x1, y1, x2, y2, fill="field"):
        if fill:
            d.fill(c, x1, y1, x2, y2, self.colors.get(fill, fill))
        self._rings(c, x1, y1, x2, y2, self.sunken_rings)

    def etched(self, c, x1, y1, x2, y2):
        s, l = self.colors["shade"], self.colors["light"]
        d.frame(c, x1, y1, x2 - 1, y2 - 1, s)
        d.frame(c, x1 + 1, y1 + 1, x2, y2, l)
        d.fill(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, None)

    def _txt(self, c, x, y, s, font, color, anchor="w", disabled=False):
        if disabled:
            if self.emboss_disabled:
                d.text(c, x + 1, y + 1, s, font, self.colors["light"], anchor)
            d.text(c, x, y, s, font, self.colors["shade"], anchor)
        else:
            d.text(c, x, y, s, font, color, anchor)

    def _glyph(self, c, box, rows, color, off=0):
        x1, y1, x2, y2 = box
        gw, gh = d.art_size(rows)
        d.art(c, x1 + (x2 - x1 + 1 - gw) // 2 + off, y1 + (y2 - y1 + 1 - gh) // 2 + off,
              rows, {"#": color})

    def tbtn(self, c, box, pressed, rows=None, color=None):
        """Small raised/sunken button (title-bar boxes, scrollbar arrows)."""
        (self.sunken if pressed else self.raised)(c, *box, fill="face")
        if rows:
            self._glyph(c, box, rows, color or self.colors["fg"], 1 if pressed else 0)

    # ---- native widgets -----------------------------------------------------
    def native_options(self, kind):
        o = dict(super().native_options(kind))
        if kind in ("entry", "text", "listbox"):
            o.update(relief="sunken", bd=len(self.sunken_rings), highlightthickness=0)
        return o

    # ---- desktop / grow box --------------------------------------------------
    def paint_desktop(self, c, w, h):
        d.clear(c)
        d.fill(c, 0, 0, w, h, self.colors["desktop"])

    def paint_grow(self, c, w, h, active):
        d.clear(c)
        c.configure(bg=self.colors["window"])
        d.fill(c, 0, 0, w - 1, h - 1, self.colors["face"])
        for k in (4, 8, 12):
            for t in range(k):
                x, y = w - 1 - t, h - k + t
                d.fill(c, x, y, x, y, self.colors["shade"])
                if t < k - 1:
                    d.fill(c, x, y + 1, x, y + 1, self.colors["light"])

    # ---- menus ----------------------------------------------------------------
    def menubar_height(self):
        return self.bar_h

    def menubar_layout(self, labels):
        f, x, out = self.font("menu"), 2, []
        for s in labels:
            wd = 8 if s == APPLE else f.measure(s)
            out.append((x, x + wd + 2 * self.bar_pad))
            x += wd + 2 * self.bar_pad
        return out

    def bar_edge(self, c, w, h):
        d.hline(c, 0, w, h - 2, self.colors["shade"])
        d.hline(c, 0, w, h - 1, self.colors["light"])

    def title_active(self, c, x1, y1, x2, y2):
        """Highlight for a menu-bar title whose menu is open."""
        d.bevel(c, x1, y1, x2, y2, self.colors["shade"], self.colors["light"])

    def paint_menubar(self, c, w, h, labels, rects, active):
        col, f = self.colors, self.font("menu")
        d.clear(c)
        c.configure(bg=col["window"])
        d.fill(c, 0, 0, w, h - 1, col["face"])
        self.bar_edge(c, w, h)
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            on = i == active
            if on:
                self.title_active(c, x1, 1, x2 - 1, h - 4)
            off = 1 if on else 0
            d.text(c, (x1 + x2) // 2 + off, (h - 2) // 2 + off, "•" if s == APPLE else s,
                   f, col["fg"], "center")

    @property
    def menu_border(self):
        return len(self.raised_rings)

    def menu_layout(self, entries):
        f = self.font("menu")
        rh = max(self.menu_row_min, f.metrics("linespace") + self.menu_row_pad)
        b = self.menu_border
        rows, y, lw, aw = [], b + 1, 0, 0
        for e in entries:
            if e["type"] == "separator":
                rows.append((y, y + 7))
                y += 8
                continue
            rows.append((y, y + rh - 1))
            y += rh
            lw = max(lw, f.measure(e["label"]))
            aw = max(aw, f.measure(self.format_accel(e["accel"])))
        width = self.menu_gutter + lw + (self.menu_accel_gap + aw if aw else 0) + self.menu_right
        return dict(width=width, height=y + b + 1, rows=rows)

    def menu_highlight(self, c, x1, y1, x2, y2):
        d.fill(c, x1, y1, x2, y2, self.colors["accent"])

    def menu_mark(self, c, x, my, e, fg):
        d.art(c, x, my - 3, CHECK7, {"#": fg})

    def paint_menu(self, c, lay, entries, highlight):
        col, f = self.colors, self.font("menu")
        w, h = lay["width"], lay["height"]
        b = self.menu_border
        d.clear(c)
        c.configure(bg=col["window"])
        self.menu_frame(c, w, h)
        for i, (e, (y1, y2)) in enumerate(zip(entries, lay["rows"])):
            if e["type"] == "separator":
                mid = (y1 + y2) // 2
                d.hline(c, b + 1, w - b - 2, mid, col["shade"])
                d.hline(c, b + 1, w - b - 2, mid + 1, col["light"])
                continue
            on = i == highlight and e["enabled"]
            my = (y1 + y2) // 2
            if on:
                self.menu_highlight(c, b, y1, w - b - 1, y2)
            fg = col[self.hl_fg] if (on and self.hl_fg) else col["fg"]
            dis = not e["enabled"]
            if e["checked"]:
                self.menu_mark(c, b + 6, my, e, col["disabled"] if dis else fg)
            self._txt(c, self.menu_gutter, my, e["label"], f, fg, "w", dis)
            if e["type"] == "cascade":
                d.art(c, w - b - 11, my - 3, SMALL_RIGHT, {"#": fg})
            elif e["accel"]:
                self.paint_accel(c, w - self.menu_right + 4, my,
                                 self.format_accel(e["accel"]), f, fg, dis)

    def menu_frame(self, c, w, h):
        """Background and border of a pull-down menu (override)."""
        self.raised(c, 0, 0, w - 1, h - 1)

    def paint_accel(self, c, x, my, s, f, fg, disabled):
        """Draw a menu accelerator right-aligned at ``x`` (override)."""
        self._txt(c, x, my, s, f, fg, "e", disabled)

    # ---- buttons ----------------------------------------------------------------
    def button_size(self, text, min_width=0):
        f, m = self.font("ui"), self.btn_margin
        return (max(min_width, f.measure(text) + 2 * self.btn_padx, self.btn_minw) + 2 * m,
                max(self.btn_minh, f.metrics("linespace") + 2 * self.btn_pady) + 2 * m)

    def default_ring(self, c, w, h):
        d.frame(c, 0, 0, w - 1, h - 1, self.colors["border"])

    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        m = self.btn_margin
        d.clear(c)
        if default and not disabled:
            self.default_ring(c, w, h)
        box = (m, m, w - m - 1, h - m - 1)
        (self.sunken if pressed else self.raised)(c, *box, fill="face")
        off = 1 if pressed else 0
        self._txt(c, w // 2 + off, h // 2 + off, text, self.font("ui"),
                  self.colors["fg"], "center", disabled)

    # ---- check / radio ------------------------------------------------------------
    def toggle_size(self, text, kind):
        f = self.font("ui")
        return 20 + f.measure(text) + 2, max(15, f.metrics("linespace") + 2)

    def check_indicator(self, c, x, y, checked, pressed, disabled):
        self.sunken(c, x, y, x + 12, y + 12, fill="face" if pressed or disabled else "field")
        if checked:
            d.art(c, x + 3, y + 3, CHECK7,
                  {"#": self.colors["disabled"] if disabled else self.colors["fg"]})

    def radio_indicator(self, c, x, y, checked, pressed, disabled):
        col = self.colors
        d.disc(c, x, y, x + 12, y + 12, col["face"] if pressed or disabled else col["field"],
               col["shade"])
        d.disc(c, x + 1, y + 1, x + 11, y + 11, None, col["border"])
        if checked:
            d.disc(c, x + 4, y + 4, x + 8, y + 8, col["disabled"] if disabled else col["fg"])

    def paint_toggle(self, c, w, h, text, kind, checked, pressed, disabled):
        d.clear(c)
        y = (h - 13) // 2
        (self.radio_indicator if kind == "radio" else self.check_indicator)(
            c, 0, y, checked, pressed, disabled)
        self._txt(c, 20, h // 2, text, self.font("ui"), self.colors["fg"], "w", disabled)

    # ---- scrollbar -------------------------------------------------------------------
    def thumb_grip(self, c, box, orient):
        """Optional decoration on the scrollbar thumb (override)."""

    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        col = self.colors
        d.clear(c)
        c.configure(bg=col["window"])
        if self.trough_pattern:
            d.tile(c, 0, 0, w, h, self.trough_pattern, self.trough_fg, self.trough_bg)
        else:
            d.fill(c, 0, 0, w - 1, h - 1, col["trough"])
        if lay["thumb"]:
            self.raised(c, *lay["thumb"])
            self.thumb_grip(c, lay["thumb"], orient)
        glyphs = ((SMALL_UP, SMALL_DOWN) if orient == "vertical" else (SMALL_LEFT, SMALL_RIGHT))
        for part, rows in (("dec", glyphs[0]), ("inc", glyphs[1])):
            self.tbtn(c, lay[part], pressed == part, rows,
                      col["fg"] if enabled else col["disabled"])

    # ---- progress / group / separator ---------------------------------------------------
    progress_height = 18

    def progress_fill(self, c, x1, y1, x2, y2):
        d.fill(c, x1, y1, x2, y2, self.colors["accent"])

    def paint_progress(self, c, w, h, fraction, indeterminate, phase):
        d.clear(c)
        c.configure(bg=self.colors["window"])
        self.sunken(c, 0, 0, w - 1, h - 1)
        b = len(self.sunken_rings) + 1
        ix1, iy1, ix2, iy2 = b, b, w - 1 - b, h - 1 - b
        if indeterminate:
            import math
            bw = max(12, (ix2 - ix1) // 4)
            x = ix1 + int(((ix2 - ix1 - bw) * (0.5 - 0.5 * math.cos(phase))))
            self.progress_fill(c, x, iy1, x + bw - 1, iy2)
        else:
            n = int(round((ix2 - ix1 + 1) * max(0.0, min(1.0, fraction))))
            if n > 0:
                self.progress_fill(c, ix1, iy1, ix1 + n - 1, iy2)

    def group_insets(self, text):
        return (8, self.font("ui").metrics("linespace") + 6, 8, 8)

    def paint_group(self, c, w, h, text):
        col, f = self.colors, self.font("ui")
        d.clear(c)
        c.configure(bg=col["window"])
        top = f.metrics("linespace") // 2
        self.etched(c, 0, top, w - 1, h - 1)
        if text:
            d.fill(c, 8, top - 1, 8 + f.measure(text) + 5, top + 2, col["window"])
            d.text(c, 11, top, text, f, col["fg"])

    def paint_separator(self, c, w, h, orient):
        d.clear(c)
        c.configure(bg=self.colors["window"])
        s, l = self.colors["shade"], self.colors["light"]
        if orient == "horizontal":
            d.hline(c, 0, w - 1, h // 2 - 1 if h > 1 else 0, s)
            d.hline(c, 0, w - 1, h // 2, l)
        else:
            d.vline(c, w // 2 - 1 if w > 1 else 0, 0, h - 1, s)
            d.vline(c, w // 2, 0, h - 1, l)
