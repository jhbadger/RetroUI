"""Theme: NeXTSTEP 3.x.

Four-level greyscale: white highlights, #aaa faces, #555 shadows and black
outlines.  Dark title bars with a miniaturise box on the left and a close box
on the right, a raised resize bar along the bottom of each window, and
scrollers whose arrow buttons sit together at one end.
"""

from .. import draw as d
from ..theme import WinMetrics, register_theme
from .bevel import BevelTheme

_HELV = ("Helvetica", "Helvetica Neue", "Arial", "DejaVu Sans")
CLOSE_X = ["#.....#",
           ".#...#.",
           "..#.#..",
           "...#...",
           "..#.#..",
           ".#...#.",
           "#.....#"]
MINI = ["########",
        "#......#",
        "########",
        "#......#",
        "#......#",
        "#......#",
        "########"]


@register_theme
class NeXTSTEP(BevelTheme):
    name = "nextstep"
    title = "NeXTSTEP"

    colors = dict(
        window="#aaaaaa", fg="#000000", field="#ffffff", field_fg="#000000",
        border="#000000", face="#aaaaaa", shade="#555555", light="#ffffff",
        accent="#000000", accent_fg="#ffffff", disabled="#777777",
        desktop="#333333", trough="#555555", select="#dddddd", select_fg="#000000",
        title_on="#000000", title_on_fg="#ffffff",
        title_off="#555555", title_off_fg="#dddddd",
    )
    fonts = dict(
        ui=(_HELV, 12, "normal"), title=(_HELV, 12, "bold"), menu=(_HELV, 12, "bold"),
        text=(("Courier", "Courier New", "Menlo", "DejaVu Sans Mono"), 12, "normal"),
        small=(_HELV, 10, "normal"),
    )
    raised_rings = (("#ffffff", "#555555"), ("#dddddd", "#777777"))
    sunken_rings = (("#555555", "#ffffff"), ("#000000", "#dddddd"))
    emboss_disabled = False
    grow_size = None                         # the bottom resize bar does the job
    btn_minw, btn_minh, btn_margin = 64, 24, 0
    menu_gutter = 20
    hl_fg = "fg"
    scroll_thickness = scroll_arrow = 17
    TITLE = 20

    # ---- scrollers: both arrows together (bottom / left) ------------------------------
    def _bar_geometry(self, L, vertical=True):
        A = self.scroll_arrow
        if vertical:
            return (L - 2 * A, L - A - 1), (L - A, L - 1), (0, L - 2 * A - 1)
        return (0, A - 1), (A, 2 * A - 1), (2 * A, L - 1)

    def menu_highlight(self, c, x1, y1, x2, y2):
        d.fill(c, x1, y1, x2, y2, "#ffffff")

    def thumb_grip(self, c, box, orient):
        x1, y1, x2, y2 = box
        cx, cy = (x1 + x2) // 2, (y1 + y2) // 2
        self.sunken(c, cx - 3, cy - 3, cx + 3, cy + 3, fill="face")

    # ---- windows --------------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        if kind == "plain":
            return WinMetrics(2, 2, 2, 2, 20, 20)
        if kind == "dialog":
            return WinMetrics(2, 2 + self.TITLE + 2, 2, 3, 100, 30)
        return WinMetrics(2, 2 + self.TITLE + 2, 2, 12, 140, 40)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        col, T = self.colors, self.TITLE
        d.clear(c)
        c.configure(bg=col["face"])
        d.fill(c, 0, 0, w - 1, h - 1, col["border"])
        d.fill(c, 1, 1, w - 2, h - 2, col["face"])
        d.bevel(c, 1, 1, w - 2, h - 2, col["light"], col["shade"])
        regions = {}
        if kind == "plain":
            return regions
        d.fill(c, 2, 2, w - 3, 1 + T, col["title_on" if active else "title_off"])
        d.hline(c, 1, w - 2, 2 + T, col["border"])
        left, right = 4, w - 5
        if closable:
            box = (w - 3 - 17, 3, w - 4, 2 + T - 2)
            self.tbtn(c, box, pressed == "close", CLOSE_X, col["fg"])
            regions["close"] = box
            right = box[0] - 3
        if zoomable:
            box = (4, 3, 4 + 16, 2 + T - 2)
            self.tbtn(c, box, pressed == "zoom", MINI, col["fg"])
            regions["zoom"] = box
            left = box[2] + 4
        f = self.font("title")
        d.text(c, (left + right) // 2, 2 + T // 2, d.ellipsize(title, f, max(0, right - left)),
               f, col["title_on_fg" if active else "title_off_fg"], "center")
        regions["title"] = (2, 2, w - 3, 1 + T)
        if kind == "document":                # the resize bar
            d.hline(c, 1, w - 2, h - 12, col["border"])
            self.raised(c, 2, h - 11, w - 3, h - 3)
            for x in (22, w - 23):
                d.vline(c, x, h - 11, h - 3, col["border"])
            if resizable:
                regions["grow"] = (2, h - 11, w - 3, h - 3)
        return regions
