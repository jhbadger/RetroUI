"""Theme: Microsoft Windows 95 ("Chicago").

Silver-grey 3-D controls with two-ring bevels, navy title bars, small raised
title-bar buttons, sunken white edit fields, teal desktop, blocky progress bar.
"""

from .. import draw as d
from ..theme import WinMetrics, register_theme
from .bevel import BevelTheme

CLOSE_X = ["##....##",
           ".##..##.",
           "..####..",
           "...##...",
           "..####..",
           ".##..##.",
           "##....##"]
MAXIMIZE = ["#########",
            "#########",
            "#.......#",
            "#.......#",
            "#.......#",
            "#.......#",
            "#.......#",
            "#.......#",
            "#########"]

_UI = ("Tahoma", "MS Sans Serif", "Microsoft Sans Serif", "Helvetica Neue",
       "Helvetica", "Arial", "DejaVu Sans")


@register_theme
class Windows95(BevelTheme):
    name = "win95"
    year = 1995
    title = "Windows 95"

    colors = dict(
        window="#c0c0c0", fg="#000000", field="#ffffff", field_fg="#000000",
        border="#000000", face="#c0c0c0", shade="#808080", light="#ffffff",
        accent="#000080", accent_fg="#ffffff", disabled="#808080",
        desktop="#008080", trough="#c0c0c0", select="#000080", select_fg="#ffffff",
        title_on="#000080", title_on_fg="#ffffff",
        title_off="#808080", title_off_fg="#c0c0c0",
    )
    fonts = dict(
        ui=(_UI, 11, "normal"), title=(_UI, 11, "bold"), menu=(_UI, 11, "normal"),
        text=(("Fixedsys", "Courier New", "Menlo", "DejaVu Sans Mono"), 12, "normal"),
        small=(_UI, 10, "normal"),
    )
    trough_pattern = ("#.", ".#")          # classic dithered scrollbar trough
    trough_fg, trough_bg = "#c0c0c0", "#ffffff"

    # ---- windows --------------------------------------------------------------
    def window_metrics(self, kind="document"):
        if kind == "plain":
            return WinMetrics(2, 2, 2, 2, 20, 20)
        return WinMetrics(4, 23, 4, 4, 120, 30)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        col = self.colors
        d.clear(c)
        c.configure(bg=col["face"])
        self.raised(c, 0, 0, w - 1, h - 1)
        if kind == "plain":
            return {}
        d.fill(c, 4, 4, w - 5, 21, col["title_on" if active else "title_off"])
        regions, x2 = {}, w - 7
        if closable:
            box = (x2 - 15, 6, x2, 19)
            self.tbtn(c, box, pressed == "close", CLOSE_X, col["fg"])
            regions["close"] = box
            x2 -= 18
        if zoomable:
            box = (x2 - 15, 6, x2, 19)
            self.tbtn(c, box, pressed == "zoom", MAXIMIZE, col["fg"])
            regions["zoom"] = box
            x2 -= 16
        f = self.font("title")
        d.text(c, 8, 13, d.ellipsize(title, f, max(0, x2 - 12)), f,
               col["title_on_fg" if active else "title_off_fg"], "w")
        regions["title"] = (4, 4, x2, 21)
        return regions

    # ---- progress: chunky blocks ---------------------------------------------------
    def progress_fill(self, c, x1, y1, x2, y2):
        x = x1
        while x + 7 <= x2 + 1:
            d.fill(c, x, y1, x + 7, y2, self.colors["accent"])
            x += 10
