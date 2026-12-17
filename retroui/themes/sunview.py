"""Theme: SunView (Sun Microsystems, SunOS 3/4, ~1985-1990).

Strictly 1-bit: a grey-weave root window, tool windows with a thick stippled
border and a black title stripe carrying the tool name in reversed type, a
"Frame" menu button at the left of the stripe, panel buttons with lightly
rounded corners (a heavier outline for the default), pop-up menus with a
black drop shadow, and the SunView scrollbar: a cable with a solid "bubble"
showing which part of the document is in view, between two arrow boxes.

Guesses: the proportions (SunView was bitmap-font driven; this uses a bold
Lucida/Helvetica) and the position of the close / expand boxes, which SunView
kept in the frame menu rather than on the stripe.
"""

from .. import draw as d
from ..theme import APPLE, WinMetrics, register_theme
from .system6 import (ARROW_DOWN, ARROW_LEFT, ARROW_RIGHT, ARROW_UP, BLACK, DITHER, GRAY,
                      System6, WHITE)

WEAVE = ("#...#...",
         "........",
         "..#...#.",
         "........",
         "#...#...",
         "........",
         "..#...#.",
         "........")
BORDER_TILE = ("#.", ".#")

_SUN = ("Lucida Sans", "Lucida Grande", "Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans")


@register_theme
class SunView(System6):
    name = "sunview"
    year = 1985
    title = "SunView"
    shell_style = "root"

    fonts = dict(
        ui=(_SUN, 12, "bold"), title=(_SUN, 12, "bold"), menu=(_SUN, 12, "bold"),
        text=(("Screen", "Lucida Sans Typewriter", "Courier", "Menlo", "DejaVu Sans Mono"),
              12, "normal"),
        small=(_SUN, 10, "normal"),
    )
    grow_size = None                  # resize by dragging the frame border
    menu_shadow = 3
    scroll_thickness = scroll_arrow = 17
    scroll_overlap = 0
    FRAME, TITLE = 5, 19

    # ---- windows ------------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        f, t = self.FRAME, self.TITLE
        if kind == "plain":
            return WinMetrics(1, 1, 1, 1, 20, 20)
        return WinMetrics(f, f + t + 1, f, f, 100, 40)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        f, T = self.FRAME, self.TITLE
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w - 1, h - 1, BLACK)
        if kind == "plain":
            d.fill(c, 1, 1, w - 2, h - 2, WHITE)
            return {}
        regions = {}
        d.tile(c, 1, 1, w - 2, h - 2, BORDER_TILE, BLACK, WHITE)     # the stippled border
        d.fill(c, f - 1, f - 1, w - f, h - f, BLACK)
        d.fill(c, f, f, w - f - 1, h - f - 1, WHITE)
        if resizable:                      # solid corner blocks mark where to grab
            for x in (1, w - f):
                for y in (1, h - f):
                    d.fill(c, x, y, x + f - 2, y + f - 2, BLACK)
            regions["grow"] = (w - 14, h - 14, w - 1, h - 1)
        x1, y1, x2, y2 = f, f, w - f - 1, f + T - 1
        ink, bg = (WHITE, BLACK) if active else (BLACK, WHITE)
        d.fill(c, x1, y1, x2, y2, bg)
        d.hline(c, x1, x2, y2 + 1, BLACK)
        left, right = x1 + 3, x2 - 3
        mid = (y1 + y2) // 2
        if closable:                       # frame-menu button
            box = (left, mid - 5, left + 10, mid + 5)
            inv = pressed == "close"
            d.fill(c, *box, WHITE if not inv else BLACK)
            d.frame(c, *box, ink if not inv else WHITE)
            d.hline(c, box[0] + 2, box[2] - 2, mid, BLACK if not inv else WHITE)
            regions["close"] = box
            left = box[2] + 5
        if zoomable:                       # "expand" box
            box = (right - 10, mid - 5, right, mid + 5)
            inv = pressed == "zoom"
            d.fill(c, *box, WHITE if not inv else BLACK)
            d.frame(c, *box, ink if not inv else WHITE)
            d.frame(c, box[0] + 3, box[1] + 3, box[2] - 3, box[3] - 3,
                    BLACK if not inv else WHITE)
            regions["zoom"] = box
            right = box[0] - 5
        fnt = self.font("title")
        s = d.ellipsize(title, fnt, max(0, right - left))
        d.text(c, (left + right) // 2, mid, s, fnt, ink, "center")
        regions["title"] = (left, y1, right, y2)
        return regions

    def paint_desktop(self, c, w, h):
        d.clear(c)
        d.tile(c, 0, 0, w, h, WEAVE, BLACK, WHITE)

    # ---- the Sun menu stands in for the Apple menu -------------------------------------------
    def menubar_layout(self, labels):
        f, x, out = self.font("menu"), 6, []
        for s in labels:
            wd = f.measure("Sun") if s == APPLE else f.measure(s)
            out.append((x, x + wd + 16))
            x += wd + 16
        return out

    def paint_menubar(self, c, w, h, labels, rects, active):
        f = self.font("menu")
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w, h - 2, WHITE)
        d.hline(c, 0, w, h - 1, BLACK)
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            on = i == active
            if on:
                d.fill(c, x1, 0, x2 - 1, h - 2, BLACK)
            d.text(c, (x1 + x2) // 2, (h - 1) // 2 + 1, "Sun" if s == APPLE else s, f,
                   WHITE if on else BLACK, "center")

    def paint_menu(self, c, lay, entries, highlight):
        super().paint_menu(c, lay, entries, highlight)
        w, h = lay["width"], lay["height"]            # System 6 leaves a 1px shadow; deepen it
        d.fill(c, w + 1, 3, w + 2, h + 2, BLACK)
        d.fill(c, 3, h + 1, w + 2, h + 2, BLACK)

    # ---- buttons: lightly rounded, heavier outline for the default ------------------------------
    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        m = self.MARGIN
        d.clear(c)
        ink = GRAY if disabled else BLACK
        bg = BLACK if pressed else WHITE
        x1, y1, x2, y2 = m, m, w - m - 1, h - m - 1
        if default and not disabled:
            d.round_box(c, x1 - 2, y1 - 2, x2 + 2, y2 + 2, 6, None, BLACK)
        d.round_box(c, x1, y1, x2, y2, 4, bg, ink)
        d.text(c, w // 2, h // 2, text, self.font("ui"), WHITE if pressed else ink, "center")

    # ---- scrollbar: cable and bubble -----------------------------------------------------------
    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w - 1, h - 1, WHITE)
        vert = orient == "vertical"
        tx1, ty1, tx2, ty2 = lay["track"]
        if vert:
            d.vline(c, w // 2, ty1, ty2, BLACK if enabled else GRAY)         # the cable
        else:
            d.hline(c, tx1, tx2, h // 2, BLACK if enabled else GRAY)
        if lay["thumb"]:                                                      # the bubble
            x1, y1, x2, y2 = lay["thumb"]
            if vert:
                d.fill(c, x1 + 2, y1, x2 - 2, y2, BLACK)
            else:
                d.fill(c, x1, y1 + 2, x2, y2 - 2, BLACK)
            if pressed != "thumb":
                if vert:
                    d.tile(c, x1 + 3, y1 + 1, x2 - x1 - 5, y2 - y1 - 1, DITHER, BLACK, WHITE)
                else:
                    d.tile(c, x1 + 1, y1 + 3, x2 - x1 - 1, y2 - y1 - 5, DITHER, BLACK, WHITE)
        arrows = {"vertical": (ARROW_UP, ARROW_DOWN), "horizontal": (ARROW_LEFT, ARROW_RIGHT)}[orient]
        for part, glyph in (("dec", arrows[0]), ("inc", arrows[1])):
            x1, y1, x2, y2 = lay[part]
            inv = pressed == part
            d.fill(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, BLACK if inv else WHITE)
            d.frame(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, BLACK)
            if enabled:
                gw, gh = d.art_size(glyph)
                d.art(c, x1 + (x2 - x1 + 1 - gw) // 2, y1 + (y2 - y1 + 1 - gh) // 2, glyph,
                      {"#": WHITE if inv else BLACK})
