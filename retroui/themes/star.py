"""Theme: Xerox Star 8010 "ViewPoint" (1981), with a nod to the Alto before it.

Black window headers with the name in white at the left and the window's
commands ("?" and "Close") as small white rounded buttons at the right, thin
black window borders, a pale stippled grey desktop, rounded command buttons
(the default one with a heavier outline, inverted while pressed), boolean
check boxes with check marks and choice boxes that fill when chosen, plain
pop-up style menus, a menu bar whose titles are command buttons, and a serif
document font (Star's "Classic") for text areas.

Guesses: the Star had no menu bar or zoom box, so the menu bar style and the
star glyph standing in for the system menu are inventions in its spirit.
Double-clicking a header still zooms the window.
"""

from .. import draw as d
from ..theme import APPLE, WinMetrics, register_theme
from .system6 import CHECK, System6

BLACK, WHITE, GRAY = "#000000", "#ffffff", "#808080"
STIPPLE = ("#...", "....", "..#.", "....")
STAR = ["....#....",
        "....#....",
        "...###...",
        "#########",
        ".#######.",
        "..#####..",
        "..##.##..",
        ".##...##.",
        "#.......#"]

_MODERN = ("Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans")
_CLASSIC = ("Times New Roman", "Times", "Georgia", "DejaVu Serif")


@register_theme
class Star(System6):
    name = "star"
    year = 1981
    title = "Xerox Star"

    colors = dict(System6.colors, desktop="#d8d8d8")
    fonts = dict(
        ui=(_MODERN, 12, "normal"), title=(_MODERN, 12, "bold"), menu=(_MODERN, 12, "normal"),
        text=(_CLASSIC, 14, "normal"), small=(_MODERN, 10, "normal"),
        cmd=(_MODERN, 11, "normal"),
    )
    menu_shadow = 0
    MARGIN = 2
    TITLE_H = 20

    # ---- windows: black header with command buttons --------------------------------
    def window_metrics(self, kind="document"):
        if kind == "document":
            return WinMetrics(1, self.TITLE_H + 1, 1, 1, 120, 30)
        if kind == "dialog":
            return WinMetrics(3, 3, 3, 3, 60, 30)
        return WinMetrics(1, 1, 1, 1, 20, 20)

    def _cmd(self, c, x2, y1, y2, label, inv):
        """A header command button ending at x2; returns its box."""
        f = self.font("cmd")
        x1 = x2 - f.measure(label) - 12
        d.round_box(c, x1, y1, x2, y2, 4, BLACK if inv else WHITE, WHITE)
        d.text(c, (x1 + x2) // 2, (y1 + y2) // 2 + 1, label, f, WHITE if inv else BLACK, "center")
        return (x1, y1, x2, y2)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w - 1, h - 1, BLACK)
        d.fill(c, 1, 1, w - 2, h - 2, WHITE)
        regions = {}
        if kind == "dialog":                     # property sheets: a double rule
            d.frame(c, 1, 1, w - 2, h - 2, BLACK)
            return regions
        if kind == "plain":
            return regions
        th = self.TITLE_H
        d.fill(c, 0, 0, w - 1, th, BLACK if active else GRAY)
        x2 = w - 4
        if closable:
            regions["close"] = self._cmd(c, x2, 3, th - 3, "Close", pressed == "close")
            x2 = regions["close"][0] - 4
        self._cmd(c, x2, 3, th - 3, "?", False)
        x2 -= 24
        f = self.font("title")
        d.text(c, 8, th // 2 + 1, d.ellipsize(title, f, max(0, x2 - 14)), f, WHITE)
        regions["title"] = (0, 0, x2, th)
        return regions

    def paint_desktop(self, c, w, h):
        d.clear(c)
        d.tile(c, 0, 0, w, h, STIPPLE, GRAY, "#e0e0e0")

    # ---- menus: titles are command buttons -----------------------------------------------
    def format_accel(self, raw):
        return raw.replace("Cmd+", "Ctrl-").replace("Ctrl+", "Ctrl-") if raw else ""

    def menubar_height(self):
        return 22

    def menubar_layout(self, labels):
        f, x, out = self.font("menu"), 4, []
        for s in labels:
            wd = 10 if s == APPLE else f.measure(s)
            out.append((x, x + wd + 16))
            x += wd + 20
        return out

    def paint_menubar(self, c, w, h, labels, rects, active):
        f = self.font("menu")
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w, h - 2, WHITE)
        d.hline(c, 0, w, h - 1, BLACK)
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            on = i == active
            d.round_box(c, x1, 2, x2 - 1, h - 4, 5, BLACK if on else WHITE, BLACK)
            fg = WHITE if on else BLACK
            if s == APPLE:
                gw, gh = d.art_size(STAR)
                d.art(c, (x1 + x2) // 2 - gw // 2, (h - 2 - gh) // 2, STAR, {"#": fg})
            else:
                d.text(c, (x1 + x2) // 2, (h - 2) // 2, s, f, fg, "center")

    def paint_menu(self, c, lay, entries, highlight):
        super().paint_menu(c, lay, entries, highlight)
        w, h = lay["width"], lay["height"]
        d.fill(c, w, 0, w, h, WHITE)                     # no drop shadow
        d.fill(c, 0, h, w, h, WHITE)
        for e, (y1, y2) in zip(entries, lay["rows"]):    # solid separators
            if e["type"] == "separator":
                d.hline(c, 1, w - 2, (y1 + y2) // 2, BLACK)

    # ---- command buttons --------------------------------------------------------------------
    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        d.clear(c)
        c.configure(bg=WHITE)
        ink = GRAY if disabled else BLACK
        m = self.MARGIN
        if default and not disabled:
            d.round_box(c, 0, 0, w - 1, h - 1, 7, ink, ink)
            d.round_box(c, 2, 2, w - 3, h - 3, 5, BLACK if pressed else WHITE, None)
        else:
            d.round_box(c, m, m, w - m - 1, h - m - 1, 5, BLACK if pressed else WHITE, ink)
        d.text(c, w // 2, h // 2, text, self.font("ui"), WHITE if pressed else ink, "center")

    # ---- booleans and choices ------------------------------------------------------------------
    def paint_toggle(self, c, w, h, text, kind, checked, pressed, disabled):
        d.clear(c)
        ink = GRAY if disabled else BLACK
        y = (h - 12) // 2
        if kind == "radio":                  # a choice box that fills when chosen
            d.round_box(c, 0, y, 11, y + 11, 3, ink if checked else WHITE, ink)
            if pressed and not checked:
                d.round_box(c, 1, y + 1, 10, y + 10, 2, None, ink)
        else:
            d.frame(c, 0, y, 11, y + 11, ink, 2 if pressed else 1)
            if checked:
                d.art(c, 1, y + 2, CHECK, {"#": ink})
        d.text(c, 18, h // 2, text, self.font("ui"), ink)
