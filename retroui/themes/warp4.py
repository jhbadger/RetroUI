"""Theme: IBM OS/2 Warp 4 (1996), the Workplace Shell / Presentation Manager look.

Grey windows with a bevelled four-pixel sizing border, a system-menu icon at
the left of the title bar (click it to close), centred white titles, raised
hide (minimise) and maximise buttons on the right, raised grey menus and
push buttons with a heavy black border round the default button, sunken
white check boxes with check marks, raised scrollbar sliders, a teal-filled
progress bar and a slate-blue desktop.  WarpSans is used when installed.

Guesses (the shipped defaults are not documented anywhere I could find): the
teal active title bar, the menu highlight and the desktop colour.
"""

from .. import draw as d
from ..theme import APPLE, WinMetrics, register_theme
from .bevel import BevelTheme
from .tiger import mix

WHITE, BLACK = "#ffffff", "#000000"
GREY = "#cccccc"
SHADE = "#808080"
TITLE = "#00808f"             # active title bar (guess)
TITLE_OFF = "#b4b4b4"

CHECK = ["........#",
         ".......##",
         "#.....##.",
         "##...##..",
         ".##.##...",
         "..###....",
         "...#....."]
HIDE = ["....",
        "....",
        "....",
        ".##.",
        ".##."]
MAXIMIZE = ["#########",
            "#.......#",
            "#.......#",
            "#.......#",
            "#.......#",
            "#.......#",
            "#########"]
# the little window drawn in the system-menu box
SYSICON = ["############",
           "#bbbbbbbbbb#",
           "############",
           "#wwwwwwwwww#",
           "#wwwwwwwwww#",
           "#wwwwwwwwww#",
           "#wwwwwwwwww#",
           "############"]

_WARP = ("WarpSans", "Warp Sans", "Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans")


@register_theme
class Warp4(BevelTheme):
    name = "warp4"
    year = 1996
    title = "OS/2 Warp 4"

    colors = dict(
        window=GREY, fg=BLACK, field=WHITE, field_fg=BLACK,
        border=BLACK, face=GREY, shade=SHADE, light=WHITE,
        accent=TITLE, accent_fg=WHITE, disabled=SHADE,
        desktop="#3b5c8c", trough="#b8b8b8", select=TITLE, select_fg=WHITE,
        title_on=TITLE, title_on_fg=WHITE, title_off=TITLE_OFF, title_off_fg="#404040",
    )
    fonts = dict(
        ui=(_WARP, 12, "normal"), title=(_WARP, 12, "bold"), menu=(_WARP, 12, "normal"),
        text=(("System VIO", "Courier New", "Menlo", "DejaVu Sans Mono", "Courier"),
              12, "normal"),
        small=(_WARP, 10, "normal"),
    )
    raised_rings = ((WHITE, BLACK), ("#e4e4e4", SHADE))
    sunken_rings = ((SHADE, WHITE), (BLACK, "#e4e4e4"))
    emboss_disabled = True
    btn_padx, btn_pady, btn_minw, btn_minh, btn_margin = 12, 4, 70, 24, 2
    bar_h = 22
    bar_pad = 8
    menu_row_min, menu_row_pad = 19, 5
    hl_fg = "accent_fg"
    scroll_thickness = scroll_arrow = 16
    progress_height = 18
    grow_size = None                       # resize from the sizing border
    B = 4
    T = 20

    # ---- windows ------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        B, T = self.B, self.T
        if kind == "document":
            return WinMetrics(B, B + T + 1, B, B, 140, 30)
        if kind == "dialog":
            return WinMetrics(B, B, B, B, 60, 30)
        return WinMetrics(1, 1, 1, 1, 20, 20)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        col, B, T = self.colors, self.B, self.T
        d.clear(c)
        c.configure(bg=GREY)
        regions = {}
        if kind == "plain":
            d.fill(c, 0, 0, w - 1, h - 1, GREY)
            d.frame(c, 0, 0, w - 1, h - 1, BLACK)
            return regions
        # the sizing border: raised outside, sunken edge round the client area
        d.fill(c, 0, 0, w - 1, h - 1, GREY)
        d.bevel(c, 0, 0, w - 1, h - 1, "#e4e4e4", BLACK)
        d.bevel(c, 1, 1, w - 2, h - 2, WHITE, SHADE)
        d.bevel(c, B - 1, B - 1, w - B, h - B, SHADE, WHITE)
        if kind != "document":
            return regions
        if resizable:                       # corner ticks marking the sizing areas
            n = B + T
            for x in (n, w - 1 - n):
                d.vline(c, x, 1, B - 2, SHADE)
                d.vline(c, x + 1, 1, B - 2, WHITE)
                d.vline(c, x, h - B + 1, h - 2, SHADE)
                d.vline(c, x + 1, h - B + 1, h - 2, WHITE)
            for y in (n, h - 1 - n):
                d.hline(c, 1, B - 2, y, SHADE)
                d.hline(c, 1, B - 2, y + 1, WHITE)
                d.hline(c, w - B + 1, w - 2, y, SHADE)
                d.hline(c, w - B + 1, w - 2, y + 1, WHITE)
            regions["grow"] = (w - 1 - n, h - 1 - n, w - 1, h - 1)
        y1, y2 = B, B + T - 1
        left, right = B, w - B - 1
        # system-menu box with a small window icon
        box = (B, y1, B + T - 1, y2)
        if closable:
            (self.sunken if pressed == "close" else self.raised)(c, *box, fill="face")
            gw, gh = d.art_size(SYSICON)
            off = 1 if pressed == "close" else 0
            d.art(c, box[0] + (T - gw) // 2 + off, y1 + (T - gh) // 2 + off, SYSICON,
                  {"#": BLACK, "b": TITLE, "w": WHITE})
            regions["close"] = box
            left = box[2] + 1
        # hide and maximise buttons
        if zoomable:
            for i, glyph in ((0, MAXIMIZE), (1, HIDE)):
                bx2 = right - T * i
                b = (bx2 - T + 1, y1, bx2, y2)
                self.tbtn(c, b, i == 0 and pressed == "zoom", glyph, BLACK)
                if i == 0:
                    regions["zoom"] = b
            right -= 2 * T
        # title bar
        d.fill(c, left, y1, right, y2, col["title_on" if active else "title_off"])
        d.bevel(c, left, y1, right, y2, mix(col["title_on" if active else "title_off"], WHITE, 0.3),
                mix(col["title_on" if active else "title_off"], BLACK, 0.35))
        d.hline(c, B, w - B - 1, y2 + 1, SHADE)
        f = self.font("title")
        d.text(c, (left + right) // 2, (y1 + y2) // 2 + 1,
               d.ellipsize(title, f, max(0, right - left - 8)), f,
               col["title_on_fg" if active else "title_off_fg"], "center")
        regions["title"] = (left, y1, right, y2)
        return regions

    def paint_desktop(self, c, w, h):
        """Slate blue, darkening toward the bottom."""
        d.clear(c)
        step = 8
        for y in range(0, h, step):
            d.fill(c, 0, y, w - 1, y + step - 1,
                   mix("#4a6fa5", "#22385e", y / max(1, h - 1)))

    # ---- menus ------------------------------------------------------------------------
    def paint_menubar(self, c, w, h, labels, rects, active):
        f = self.font("menu")
        d.clear(c)
        c.configure(bg=GREY)
        d.fill(c, 0, 0, w, h - 1, GREY)
        self.bar_edge(c, w, h)
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            on = i == active
            if on:
                d.fill(c, x1, 1, x2 - 1, h - 4, TITLE)
            if s == APPLE:                         # a tiny system-menu window
                gw, gh = d.art_size(SYSICON)
                d.art(c, (x1 + x2) // 2 - gw // 2, (h - 2 - gh) // 2, SYSICON,
                      {"#": BLACK, "b": WHITE if on else TITLE, "w": WHITE})
            else:
                d.text(c, (x1 + x2) // 2, (h - 2) // 2, s, f, WHITE if on else BLACK, "center")

    def menubar_layout(self, labels):
        f, x, out = self.font("menu"), 2, []
        for s in labels:
            wd = 12 if s == APPLE else f.measure(s)
            out.append((x, x + wd + 2 * self.bar_pad))
            x += wd + 2 * self.bar_pad
        return out

    def menu_mark(self, c, x, my, e, fg):
        if e["type"] == "radio":
            d.disc(c, x + 1, my - 3, x + 7, my + 3, fg)
        else:
            d.art(c, x, my - 3, CHECK, {"#": fg})

    # ---- buttons ---------------------------------------------------------------------------
    def default_ring(self, c, w, h):
        d.frame(c, 0, 0, w - 1, h - 1, BLACK, width=2)

    # ---- check boxes -------------------------------------------------------------------------
    def check_indicator(self, c, x, y, checked, pressed, disabled):
        self.sunken(c, x, y, x + 12, y + 12, fill="face" if pressed or disabled else "field")
        if checked:
            d.art(c, x + 2, y + 3, CHECK, {"#": SHADE if disabled else BLACK})

    # ---- progress: teal fill ---------------------------------------------------------------------
    def progress_fill(self, c, x1, y1, x2, y2):
        d.fill(c, x1, y1, x2, y2, TITLE)
        d.hline(c, x1, x2, y1, mix(TITLE, WHITE, 0.4))
