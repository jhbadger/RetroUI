"""Theme: GEOS 2.0 on the Commodore 64 (Berkeley Softworks, 1988).

Chunky black-on-white at C64 resolution: a menu bar that starts with the
"geos" menu, with vertical dividers between the titles and a horizontal rule
between *every* entry of a drop-down menu, window title bars of horizontal
stripes with the name in a white box and a close box at the right end, dialog
boxes with a solid black drop shadow, and the system buttons (OK, CANCEL,
OPEN ...) drawn as heavy boxes with capitalised bold labels and a shadow.
The desktop is a grey dither in C64 palette greys.

Guesses: the desktop colours (GEOS let you pick them; these are C64 grey and
light grey) and the bold sans standing in for the BSW system font.
"""

from .. import draw as d
from ..theme import APPLE, WinMetrics, register_theme
from .system6 import DITHER, System6

BLACK, WHITE = "#000000", "#ffffff"
C64_GREY, C64_LGREY, C64_DGREY = "#6c6c6c", "#959595", "#444444"
GRAY = C64_GREY

CLOSE = ["##########",
         "#........#",
         "#.##..##.#",
         "#..####..#",
         "#...##...#",
         "#..####..#",
         "#.##..##.#",
         "#........#",
         "##########"]

_BSW = ("BSW", "Geneva", "Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans")


@register_theme
class GEOS(System6):
    name = "geos"
    year = 1988
    title = "GEOS (C64)"

    colors = dict(System6.colors, desktop=C64_LGREY, disabled=C64_GREY, shade=C64_GREY)
    fonts = dict(
        ui=(_BSW, 12, "bold"), title=(_BSW, 12, "bold"), menu=(_BSW, 12, "bold"),
        text=(("C64 Pro Mono", "C64 Pro", "Monaco", "Menlo", "DejaVu Sans Mono"), 12, "normal"),
        small=(_BSW, 10, "bold"),
    )
    scroll_thickness = scroll_arrow = 16
    menu_shadow = 0
    MARGIN = 3
    TITLE_H = 16

    # ---- windows ------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        if kind == "document":
            return WinMetrics(2, self.TITLE_H + 2, 2, 2, 90, 30)
        if kind == "dialog":
            return WinMetrics(3, 3, 7, 7, 60, 30)
        return WinMetrics(1, 1, 1, 1, 20, 20)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        d.clear(c)
        c.configure(bg=WHITE)
        regions = {}
        if kind == "dialog":              # white box, black outline, solid shadow
            d.tile(c, 0, 0, w, h, DITHER, C64_GREY, C64_LGREY)
            d.fill(c, 5, 5, w - 1, h - 1, BLACK)
            d.fill(c, 0, 0, w - 6, h - 6, BLACK)
            d.fill(c, 1, 1, w - 7, h - 7, WHITE)
            return regions
        d.fill(c, 0, 0, w - 1, h - 1, BLACK)
        d.fill(c, 1, 1, w - 2, h - 2, WHITE)
        if kind == "plain":
            return regions
        th = self.TITLE_H
        d.fill(c, 1, th, w - 2, th + 1, BLACK)
        if active:
            for y in range(3, th - 1, 2):            # horizontal bars
                d.hline(c, 2, w - 3, y, BLACK)
        f = self.font("title")
        right = w - 4
        if closable:
            gw, gh = d.art_size(CLOSE)
            x1, y1 = w - gw - 4, (th - gh) // 2 + 1
            inv = pressed == "close"
            d.fill(c, x1 - 2, 1, x1 + gw + 1, th - 1, WHITE)
            d.fill(c, x1, y1, x1 + gw - 1, y1 + gh - 1, BLACK if inv else WHITE)
            d.art(c, x1, y1, CLOSE, {"#": WHITE if inv else BLACK})
            regions["close"] = (x1 - 2, 1, x1 + gw + 1, th - 1)
            right = x1 - 4
        s = d.ellipsize(title, f, max(0, right - 20))
        tw = f.measure(s)
        cx = (4 + right) // 2
        d.fill(c, cx - tw // 2 - 5, 1, cx + tw // 2 + 5, th - 1, WHITE)
        d.text(c, cx, th // 2 + 1, s, f, BLACK, "center")
        regions["title"] = (1, 1, right, th - 1)
        return regions

    def paint_desktop(self, c, w, h):
        d.clear(c)
        d.tile(c, 0, 0, w, h, DITHER, C64_GREY, C64_LGREY)

    # ---- menus: dividers between titles and between every entry ---------------------------
    def format_accel(self, raw):
        if not raw:
            return ""
        return raw.replace("Cmd+", "C=").replace("Ctrl+", "C=").replace("Shift+", "⇧")

    def menubar_height(self):
        return 18

    def menubar_layout(self, labels):
        f, x, out = self.font("menu"), 1, []
        for s in labels:
            wd = f.measure("geos" if s == APPLE else s.lower())
            out.append((x, x + wd + 12))
            x += wd + 13
        return out

    def paint_menubar(self, c, w, h, labels, rects, active):
        f = self.font("menu")
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w, h - 1, WHITE)
        end = rects[-1][1] if rects else 0
        d.hline(c, 0, w, h - 1, BLACK)
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            on = i == active
            if on:
                d.fill(c, x1, 0, x2 - 1, h - 2, BLACK)
            d.vline(c, x2, 0, h - 1, BLACK)
            d.text(c, (x1 + x2) // 2, (h - 1) // 2, "geos" if s == APPLE else s.lower(), f,
                   WHITE if on else BLACK, "center")
        d.vline(c, 0, 0, h - 1, BLACK)
        d.hline(c, 0, end, 0, BLACK)

    def menu_layout(self, entries):
        f = self.font("menu")
        rh = max(15, f.metrics("linespace") + 2)
        rows, y, lw, aw = [], 1, 0, 0
        for e in entries:
            if e["type"] == "separator":
                rows.append((y, y + 2))
                y += 3
                continue
            rows.append((y, y + rh - 1))
            y += rh + 1                                # room for the rule
            lw = max(lw, f.measure(e["label"]))
            aw = max(aw, f.measure(self.format_accel(e["accel"])))
        width = 18 + lw + (16 + aw if aw else 0) + 12
        return dict(width=width, height=y, rows=rows)

    def paint_menu(self, c, lay, entries, highlight):
        f = self.font("menu")
        w, h = lay["width"], lay["height"]
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w - 1, h - 1, BLACK)
        d.fill(c, 1, 1, w - 2, h - 2, WHITE)
        for i, (e, (y1, y2)) in enumerate(zip(entries, lay["rows"])):
            if e["type"] == "separator":
                d.fill(c, 1, y1, w - 2, y2, BLACK)
                continue
            if y2 + 1 < h - 1:
                d.hline(c, 1, w - 2, y2 + 1, BLACK)
            on = i == highlight and e["enabled"]
            if on:
                d.fill(c, 1, y1, w - 2, y2, BLACK)
            fg = WHITE if on else (BLACK if e["enabled"] else GRAY)
            my = (y1 + y2) // 2
            if e["checked"]:
                d.text(c, 4, my, "*", f, fg)
            d.text(c, 14, my, e["label"], f, fg)
            if e["type"] == "cascade":
                d.text(c, w - 5, my, "▶", self.font("small"), fg, "e")
            elif e["accel"]:
                d.text(c, w - 6, my, self.format_accel(e["accel"]), f, fg, "e")

    # ---- system buttons: heavy boxes, capitals, a drop shadow --------------------------------
    def button_size(self, text, min_width=0):
        f = self.font("ui")
        m = self.MARGIN
        return (max(min_width, f.measure(text.upper()) + 22, 64) + 2 * m,
                max(20, f.metrics("linespace") + 6) + 2 * m)

    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        d.clear(c)
        c.configure(bg=WHITE)
        ink = GRAY if disabled else BLACK
        x1, y1, x2, y2 = 0, 0, w - 4, h - 4
        if not pressed:
            d.fill(c, 3, 3, w - 1, h - 1, ink)                 # the shadow
        else:
            x1, y1, x2, y2 = 2, 2, w - 2, h - 2
        d.fill(c, x1, y1, x2, y2, ink)
        b = 2 if default and not disabled else 1
        d.fill(c, x1 + b, y1 + b, x2 - b, y2 - b, BLACK if pressed else WHITE)
        d.text(c, (x1 + x2) // 2 + 1, (y1 + y2) // 2 + 1, text.upper(), self.font("ui"),
               WHITE if pressed else ink, "center")

    def paint_icon(self, c, kind):
        d.clear(c)
        c.configure(bg=WHITE)
        f = self.font("title")
        d.fill(c, 3, 3, 31, 31, BLACK)
        d.fill(c, 0, 0, 28, 28, BLACK)
        d.fill(c, 2, 2, 26, 26, WHITE)
        d.text(c, 14, 15, {"note": "i", "caution": "!", "stop": "X"}[kind], f, BLACK, "center")
