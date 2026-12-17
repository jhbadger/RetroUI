"""Theme: OPEN LOOK (Sun OpenWindows 3 / OLIT / XView, 3-D look, ~1991).

Light-grey 3-D controls with white highlights and grey shadows, oval push
buttons (the default button gets an inner ring), menu buttons with a
down-pointing triangle instead of a menu bar, check boxes whose check mark
overflows the box, exclusive settings drawn as boxes round their labels,
the OPEN LOOK *elevator* scrollbar (an arrow / drag / arrow box riding on a
cable between two anchors), gauge-style progress bars, a window-menu mark
or pushpin at the left of each header and L-shaped resize corners.
"""

from .. import draw as d
from ..theme import APPLE, WinMetrics, register_theme
from .bevel import BevelTheme, CHECK7, SMALL_DOWN, SMALL_UP, SMALL_LEFT, SMALL_RIGHT

_LUCIDA = ("Lucida Sans", "Lucida Grande", "Helvetica Neue", "Helvetica", "Arial",
           "DejaVu Sans")
BG1, BG2, BG3, WHITE, BLACK = "#cccccc", "#b3b3b3", "#7f7f7f", "#ffffff", "#000000"

BIG_CHECK = ["..........##",      # overflows the top-right of the 13x13 box
             ".........##.",
             "........###.",
             ".......###..",
             "##....###...",
             "###..###....",
             ".######.....",
             "..####......",
             "...##......."]
PUSHPIN = ["..............###",   # an unpinned pushpin lying on its side
           "..........#...#o#",
           "..........#####o#",
           "..........#ooo#o#",
           "###########ooo#o#",
           "..........#sss#s#",
           "..........#####s#",
           "..........#...#s#",
           "..............###"]


def _corner(arm, t, sx, sy):
    """Pixel mask of an L-shaped resize corner whose arms run towards (sx, sy)."""
    rows = ["".join("#" if (i < t or j < t) else "." for i in range(arm)) for j in range(arm)]
    if sx < 0:
        rows = [r[::-1] for r in rows]
    return rows[::-1] if sy < 0 else rows


def _lit_shape(c, ox, oy, rows, fill, light, dark):
    """Fill a pixel mask ('#' cells) and give it a 1px 3-D edge, lit from the top left."""
    h, w = len(rows), len(rows[0])

    def on(i, j):
        return 0 <= j < h and 0 <= i < w and rows[j][i] == "#"
    out = []
    for j in range(h):
        out.append("".join(
            "." if not on(i, j) else
            "l" if not (on(i, j - 1) and on(i - 1, j)) else
            "d" if not (on(i, j + 1) and on(i + 1, j)) else "f" for i in range(w)))
    d.art(c, ox, oy, out, {"l": light, "d": dark, "f": fill})


@register_theme
class OpenLook(BevelTheme):
    name = "openlook"
    year = 1988
    title = "OPEN LOOK"

    colors = dict(
        window=BG1, fg=BLACK, field=WHITE, field_fg=BLACK,
        border=BLACK, face=BG1, shade=BG3, light=WHITE,
        accent=BG2, accent_fg=BLACK, disabled="#8a8a8a",
        desktop="#6b94a8", trough=BG1, select=BG2, select_fg=BLACK,
        title_on=BG2, title_off=BG1, gauge="#4d4d4d",
    )
    fonts = dict(
        ui=(_LUCIDA, 12, "normal"), title=(_LUCIDA, 12, "bold"), menu=(_LUCIDA, 12, "normal"),
        text=(("Lucida Sans Typewriter", "Courier", "Courier New", "Menlo", "DejaVu Sans Mono"),
              12, "normal"),
        small=(_LUCIDA, 10, "normal"),
    )
    raised_rings = ((WHITE, BG3),)
    sunken_rings = ((BG3, WHITE),)
    emboss_disabled = False
    grow_size = None
    btn_margin, btn_minw, btn_minh, btn_padx = 1, 64, 24, 14
    bar_h, bar_pad = 30, 6
    menu_row_min, menu_row_pad = 22, 8
    hl_fg = None
    scroll_thickness = 17
    scroll_arrow = 15                      # one cell of the elevator
    ANCHOR, GAP = 6, 3                     # cable anchors and the gap to the cable
    progress_height = 14
    FRAME, TITLE, CORNER = 5, 22, 22

    # ---- oval buttons -----------------------------------------------------------------------
    def _oval(self, c, x1, y1, x2, y2, pressed, fill=None):
        r = (y2 - y1 + 1) // 2
        hi, lo = (BG3, WHITE) if pressed else (WHITE, BG3)
        d.round_box(c, x1, y1, x2, y2, r, None, lo)
        d.round_box(c, x1, y1, x2 - 1, y2 - 1, r, None, hi)
        d.round_box(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, r - 1,
                    fill or (BG2 if pressed else BG1), None)

    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        m = self.btn_margin
        d.clear(c)
        c.configure(bg=self.colors["window"])
        x1, y1, x2, y2 = m, m, w - m - 1, h - m - 1
        self._oval(c, x1, y1, x2, y2, pressed)
        if default and not disabled:           # the default ring sits inside the button
            d.round_box(c, x1 + 2, y1 + 2, x2 - 2, y2 - 2, (y2 - y1 - 3) // 2, None, "#555555")
        off = 1 if pressed else 0
        d.text(c, w // 2 + off, h // 2 + off, text, self.font("ui"),
               self.colors["disabled"] if disabled else self.colors["fg"], "center")

    # ---- "menu bar": a control area of menu buttons ----------------------------------------
    def menubar_layout(self, labels):
        f, x, out = self.font("menu"), 6, []
        for s in labels:
            # the system menu is an *abbreviated* menu button: just the mark
            wd = 19 if s == APPLE else f.measure(s) + 2 * self.bar_pad + 22
            out.append((x, x + wd))
            x += wd + 8
        return out

    def paint_menubar(self, c, w, h, labels, rects, active):
        col, f = self.colors, self.font("menu")
        d.clear(c)
        c.configure(bg=col["face"])
        d.fill(c, 0, 0, w, h - 1, col["face"])
        d.hline(c, 0, w, h - 1, BG3)
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            on = i == active
            off = 1 if on else 0
            if s == APPLE:
                y1 = (h - 1 - 17) // 2
                box = (x1, y1, x2 - 1, y1 + 16)
                if on:
                    self.sunken(c, *box, fill=BG2)
                else:
                    self.raised(c, *box, fill="face")
                self._glyph(c, box, SMALL_DOWN, col["fg"], off)
                continue
            self._oval(c, x1, 3, x2 - 1, h - 5, on)
            d.text(c, x1 + 12 + off, (h - 2) // 2 + off, s, f, col["fg"], "w")
            d.art(c, x2 - 18 + off, (h - 2) // 2 - 2 + off, SMALL_DOWN, {"#": col["fg"]})

    def menu_highlight(self, c, x1, y1, x2, y2):
        d.fill(c, x1 + 2, y1, x2 - 2, y2, BG2)
        d.bevel(c, x1 + 2, y1, x2 - 2, y2, BG3, WHITE)

    # ---- check boxes and exclusive settings ---------------------------------------------------
    def check_indicator(self, c, x, y, checked, pressed, disabled):
        d.fill(c, x, y, x + 12, y + 12, BG2 if pressed else BG1)
        d.bevel(c, x, y, x + 12, y + 12, BG3, WHITE)
        d.bevel(c, x + 1, y + 1, x + 11, y + 11, BLACK, BG1)
        if checked:
            d.art(c, x + 3, y - 3, BIG_CHECK,
                  {"#": self.colors["disabled"] if disabled else BLACK})

    def toggle_size(self, text, kind):
        f = self.font("ui")
        if kind == "radio":                  # exclusive setting: a box round the label
            return f.measure(text) + 18, f.metrics("linespace") + 8
        w, h = super().toggle_size(text, kind)
        return w, h + 3

    def paint_toggle(self, c, w, h, text, kind, checked, pressed, disabled):
        if kind != "radio":
            d.clear(c)
            y = (h - 13) // 2 + 2
            self.check_indicator(c, 0, y, checked, pressed, disabled)
            self._txt(c, 20, y + 6, text, self.font("ui"), self.colors["fg"], "w", disabled)
            return
        d.clear(c)
        c.configure(bg=self.colors["window"])
        on = checked or pressed
        d.fill(c, 0, 0, w - 1, h - 1, BG2 if on else BG1)
        if on:
            d.frame(c, 0, 0, w - 1, h - 1, BLACK)
            d.bevel(c, 1, 1, w - 2, h - 2, BG3, WHITE)
        else:
            d.bevel(c, 0, 0, w - 1, h - 1, WHITE, BG3)
        off = 1 if on else 0
        self._txt(c, w // 2 + off, h // 2 + off, text, self.font("ui"),
                  self.colors["fg"], "center", disabled)

    # ---- the elevator scrollbar -----------------------------------------------------------------
    def scrollbar_layout(self, w, h, orient, first, last):
        vert = orient == "vertical"
        L, T = (h, w) if vert else (w, h)

        def rect(a, b):
            return (0, a, T - 1, b) if vert else (a, 0, b, T - 1)

        A, N, G = self.scroll_arrow, self.ANCHOR, self.GAP
        cs, ce = N + G, L - N - G - 1                   # the cable
        elev = 3 * A
        travel = max(0, ce - cs + 1 - elev)
        span = last - first
        live = span < 0.9999
        pos = int(round(first / (1 - span) * travel)) if live and travel > 0 else 0
        pos = max(0, min(travel, pos))
        e0 = cs + pos
        parts = {"dec": rect(e0, e0 + A - 1), "inc": rect(e0 + 2 * A, e0 + 3 * A - 1),
                 "thumb": rect(e0 + A, e0 + 2 * A - 1) if live else None,
                 "track": rect(cs, ce), "before": None, "after": None,
                 "axis": (cs + A, ce - cs + 1, elev, travel if live else 0),
                 "elevator": rect(e0, e0 + elev - 1),
                 "anchors": (rect(0, N - 1), rect(L - N, L - 1)),
                 "view": (first, last)}
        if live:
            if e0 > 0:
                parts["before"] = rect(0, e0 - 1)
            if e0 + elev <= L - 1:
                parts["after"] = rect(e0 + elev, L - 1)
        return parts

    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        col = self.colors
        vert = orient == "vertical"
        d.clear(c)
        c.configure(bg=col["window"])
        d.fill(c, 0, 0, w - 1, h - 1, col["window"])
        ink = BLACK if enabled else col["disabled"]
        # anchors
        for box in lay["anchors"]:
            x1, y1, x2, y2 = box
            if vert:
                x1, x2 = x1 + 1, x2 - 1
            else:
                y1, y2 = y1 + 1, y2 - 1
            self.raised(c, x1, y1, x2, y2, fill="face")
        # cable, darker where the view is
        tx1, ty1, tx2, ty2 = lay["track"]
        first, last = lay["view"]
        if vert:
            cx = w // 2
            d.fill(c, cx - 1, ty1, cx + 1, ty2, BG3)
            L = ty2 - ty1 + 1
            d.fill(c, cx - 1, ty1 + int(first * L), cx + 1, ty1 + int(last * L) - 1, BLACK)
        else:
            cy = h // 2
            d.fill(c, tx1, cy - 1, tx2, cy + 1, BG3)
            L = tx2 - tx1 + 1
            d.fill(c, tx1 + int(first * L), cy - 1, tx1 + int(last * L) - 1, cy + 1, BLACK)
        # elevator: arrow / drag area / arrow
        x1, y1, x2, y2 = lay["elevator"]
        self.raised(c, x1, y1, x2, y2, fill="face")
        glyphs = (SMALL_UP, SMALL_DOWN) if vert else (SMALL_LEFT, SMALL_RIGHT)
        for part, rows in (("dec", glyphs[0]), ("inc", glyphs[1])):
            box = lay[part]
            if pressed == part:
                self.sunken(c, *box, fill=BG2)
            self._glyph(c, box, rows, ink, 1 if pressed == part else 0)
        mid = lay["thumb"] or (lay["dec"][2] + 1, lay["dec"][1], lay["inc"][0] - 1, lay["dec"][3]) \
            if not vert else lay["thumb"] or (lay["dec"][0], lay["dec"][3] + 1,
                                              lay["dec"][2], lay["inc"][1] - 1)
        mx1, my1, mx2, my2 = mid
        if vert:                             # cell dividers
            d.hline(c, x1 + 1, x2 - 1, my1 - 1, BG3)
            d.hline(c, x1 + 1, x2 - 1, my2 + 1, WHITE)
        else:
            d.vline(c, mx1 - 1, y1 + 1, y2 - 1, BG3)
            d.vline(c, mx2 + 1, y1 + 1, y2 - 1, WHITE)
        if pressed == "thumb":
            self.sunken(c, *mid, fill=BG2)
        cx, cy = (mx1 + mx2) // 2, (my1 + my2) // 2
        d.disc(c, cx - 2, cy - 2, cx + 2, cy + 2, BG3 if enabled else BG2)

    # ---- gauge ------------------------------------------------------------------------------------
    def paint_progress(self, c, w, h, fraction, indeterminate, phase):
        d.clear(c)
        c.configure(bg=self.colors["window"])
        r = h // 2
        d.round_box(c, 0, 0, w - 1, h - 1, r, WHITE, BG3)
        d.round_box(c, 1, 1, w - 1, h - 1, r, None, WHITE)
        d.round_box(c, 1, 1, w - 2, h - 2, r - 1, BG1, None)
        ix1, ix2, iy1, iy2 = 3, w - 4, 3, h - 4
        g = self.colors["gauge"]
        if indeterminate:
            import math
            bw = max(12, (ix2 - ix1) // 4)
            x = ix1 + int((ix2 - ix1 - bw) * (0.5 - 0.5 * math.cos(phase)))
            d.round_box(c, x, iy1, x + bw - 1, iy2, (iy2 - iy1 + 1) // 2, g)
        else:
            n = int(round((ix2 - ix1 + 1) * max(0.0, min(1.0, fraction))))
            if n > 0:
                d.round_box(c, ix1, iy1, ix1 + n - 1, iy2, (iy2 - iy1 + 1) // 2, g)

    # ---- windows (olwm) ---------------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        f, t = self.FRAME, self.TITLE
        if kind == "plain":
            return WinMetrics(2, 2, 2, 2, 20, 20)
        return WinMetrics(f, f + t + 1, f, f, 140, 40)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        col, f, T, K = self.colors, self.FRAME, self.TITLE, self.CORNER
        d.clear(c)
        c.configure(bg=col["face"])
        self.raised(c, 0, 0, w - 1, h - 1)
        if kind == "plain":
            return {}
        regions = {}
        d.bevel(c, f - 1, f - 1, w - f, h - f, BG3, WHITE)
        if resizable:                         # raised L-shaped resize corners
            for sx, sy in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
                _lit_shape(c, 0 if sx > 0 else w - K, 0 if sy > 0 else h - K,
                           _corner(K, f, sx, sy), BG2, WHITE, BLACK)
            regions["grow"] = (w - K, h - K, w - 1, h - 1)
        x1, y1, x2, y2 = f, f, w - f - 1, f + T - 1
        if active:                            # input focus: a recessed header
            d.fill(c, x1, y1, x2, y2, col["title_on"])
            d.bevel(c, x1, y1, x2, y2, BG3, WHITE)
        d.hline(c, x1, x2, y2 + 1, BG3)
        left, right = x1, x2
        if closable and kind == "dialog":     # pop-up window: pull the pin to dismiss
            box = (x1 + 3, y1 + 2, x1 + 24, y2 - 2)
            off = 1 if pressed == "close" else 0
            d.art(c, x1 + 5 + off, (y1 + y2) // 2 - 4 + off, PUSHPIN,
                  {"#": BLACK, "o": WHITE, "s": BG3})
            regions["close"] = box
            left = box[2] + 2
        elif closable:                        # base window: the Window menu button
            box = (x1 + 4, y1 + 3, x1 + 21, y2 - 3)
            if pressed == "close":
                self.sunken(c, *box, fill=BG2)
            else:
                self.raised(c, *box, fill="face")
            self._glyph(c, box, SMALL_DOWN, BLACK, 1 if pressed == "close" else 0)
            regions["close"] = box
            left = box[2] + 2
        elif kind == "dialog":
            d.art(c, x1 + 5, (y1 + y2) // 2 - 4, PUSHPIN, {"#": BLACK, "o": WHITE, "s": BG3})
            left = x1 + 26
        # olwm has no zoom button: double-click the header to go full size
        fnt = self.font("title")
        d.text(c, (left + right) // 2, (y1 + y2) // 2,
               d.ellipsize(title, fnt, max(0, right - left - 8)), fnt, col["fg"], "center")
        regions["title"] = (left, y1, right, y2)
        return regions
