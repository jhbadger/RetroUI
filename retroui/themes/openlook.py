"""Theme: OPEN LOOK (Sun OpenWindows / OLIT, ~1990).

Light-grey 3-D controls, pill-shaped push buttons (the default button gets a
second outline), a "window mark" button at the left of every title bar, a
full-size button at the right, resize corners, and raised square check boxes.
"""

from .. import draw as d
from ..theme import WinMetrics, register_theme
from .bevel import BevelTheme, CHECK7, SMALL_DOWN

_LUCIDA = ("Lucida Sans", "Lucida Grande", "Helvetica Neue", "Helvetica", "Arial",
           "DejaVu Sans")
FULL = ["#######",
        "#.....#",
        "#.....#",
        "#.....#",
        "#.....#",
        "#.....#",
        "#######"]


@register_theme
class OpenLook(BevelTheme):
    name = "openlook"
    title = "OPEN LOOK"

    colors = dict(
        window="#cccccc", fg="#000000", field="#ffffff", field_fg="#000000",
        border="#000000", face="#cccccc", shade="#6a6a6a", light="#ffffff",
        accent="#5b6f9a", accent_fg="#ffffff", disabled="#8a8a8a",
        desktop="#6b94a8", trough="#a8a8a8", select="#5b6f9a", select_fg="#ffffff",
        title_on="#9fa8c4", title_off="#cccccc",
    )
    fonts = dict(
        ui=(_LUCIDA, 12, "normal"), title=(_LUCIDA, 12, "bold"), menu=(_LUCIDA, 12, "normal"),
        text=(("Lucida Sans Typewriter", "Courier", "Courier New", "Menlo", "DejaVu Sans Mono"),
              12, "normal"),
        small=(_LUCIDA, 10, "normal"),
    )
    raised_rings = (("#ffffff", "#6a6a6a"), ("#eeeeee", "#999999"))
    sunken_rings = (("#6a6a6a", "#ffffff"), ("#999999", "#eeeeee"))
    emboss_disabled = False
    grow_size = None
    btn_margin, btn_minw, btn_minh = 4, 64, 28
    hl_fg = None
    scroll_thickness = scroll_arrow = 17
    FRAME, TITLE = 6, 22

    # ---- pill buttons -----------------------------------------------------------------
    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        col, m = self.colors, self.btn_margin
        d.clear(c)
        if default and not disabled:
            d.round_box(c, 0, 0, w - 1, h - 1, h // 2, None, col["border"])
        x1, y1, x2, y2 = m, m, w - m - 1, h - m - 1
        r = (y2 - y1 + 1) // 2
        ink = col["disabled"] if disabled else col["border"]
        d.round_box(c, x1, y1, x2, y2, r, "#999999" if pressed else col["face"], ink)
        if not pressed:                                   # top/left highlight, bottom shadow
            d.hline(c, x1 + r, x2 - r, y1 + 1, col["light"])
            d.hline(c, x1 + r, x2 - r, y2 - 1, col["shade"])
        off = 1 if pressed else 0
        d.text(c, w // 2 + off, h // 2 + off, text, self.font("ui"),
               col["disabled"] if disabled else col["fg"], "center")

    # ---- toggles ------------------------------------------------------------------------
    def check_indicator(self, c, x, y, checked, pressed, disabled):
        if checked:
            self.sunken(c, x, y, x + 12, y + 12, fill="#bbbbbb")
            d.art(c, x + 3, y + 3, CHECK7,
                  {"#": self.colors["disabled"] if disabled else self.colors["fg"]})
        else:
            self.raised(c, x, y, x + 12, y + 12)

    # ---- windows ------------------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        f, t = self.FRAME, self.TITLE
        if kind == "plain":
            return WinMetrics(3, 3, 3, 3, 20, 20)
        return WinMetrics(f, f + t + 2, f, f, 140, 40)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        col, f, T = self.colors, self.FRAME, self.TITLE
        d.clear(c)
        c.configure(bg=col["face"])
        self.raised(c, 0, 0, w - 1, h - 1)
        if kind == "plain":
            return {}
        regions = {}
        for (cx, cy, sx, sy) in ((2, 2, 1, 1), (w - 3, 2, -1, 1),
                                 (2, h - 3, 1, -1), (w - 3, h - 3, -1, -1)):
            d.hline(c, min(cx, cx + sx * 12), max(cx, cx + sx * 12), cy, col["border"])
            d.vline(c, cx, min(cy, cy + sy * 12), max(cy, cy + sy * 12), col["border"])
        if resizable:
            regions["grow"] = (w - 16, h - 16, w - 1, h - 1)
        x1, y1, x2, y2 = f, f, w - f - 1, f + T - 1
        self.raised(c, x1, y1, x2, y2, fill=col["title_on" if active else "title_off"])
        left, right = x1, x2
        if closable:                       # the "window mark" menu button
            box = (x1 + 2, y1 + 2, x1 + T - 3, y2 - 2)
            self.tbtn(c, box, pressed == "close", SMALL_DOWN, col["fg"])
            regions["close"] = box
            left = box[2] + 2
        if zoomable:
            box = (x2 - T + 3, y1 + 2, x2 - 2, y2 - 2)
            self.tbtn(c, box, pressed == "zoom", FULL, col["fg"])
            regions["zoom"] = box
            right = box[0] - 2
        fnt = self.font("title")
        d.text(c, (left + right) // 2, (y1 + y2) // 2,
               d.ellipsize(title, fnt, max(0, right - left - 8)), fnt, col["fg"], "center")
        regions["title"] = (left, y1, right, y2)
        return regions

    # ---- menus -------------------------------------------------------------------------------------
    def title_active(self, c, x1, y1, x2, y2):
        self.sunken(c, x1, y1, x2, y2, fill="#b8bfd6")

    def menu_highlight(self, c, x1, y1, x2, y2):
        d.fill(c, x1, y1, x2, y2, "#aab4d0")
        d.bevel(c, x1, y1, x2, y2, self.colors["light"], self.colors["shade"])

    # ---- scrollbar thumb gets grip lines ------------------------------------------------------------
    def thumb_grip(self, c, box, orient):
        x1, y1, x2, y2 = box
        cx, cy = (x1 + x2) // 2, (y1 + y2) // 2
        for k in (-3, 0, 3):
            if orient == "vertical":
                d.hline(c, x1 + 4, x2 - 4, cy + k, self.colors["shade"])
            else:
                d.vline(c, cx + k, y1 + 4, y2 - 4, self.colors["shade"])
