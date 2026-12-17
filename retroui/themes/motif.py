"""Theme: Motif (OSF/Motif with the mwm window manager, ~1993).

Blue-grey 3-D widgets with 2-pixel bevels, bold Helvetica, mwm window frames
with a menu button, title and maximise box, resize notches at the frame
corners, diamond radio indicators and square check indicators.
"""

from .. import draw as d
from ..theme import WinMetrics, register_theme
from .bevel import BevelTheme, diamond

_HELV = ("Helvetica", "Helvetica Neue", "Arial", "DejaVu Sans")
LIGHT, SHADE, FACE = "#e5e6ed", "#5d6173", "#aeb2c3"


@register_theme
class Motif(BevelTheme):
    name = "motif"
    year = 1990
    title = "Motif"

    colors = dict(
        window=FACE, fg="#000000", field="#d7d9e3", field_fg="#000000",
        border="#000000", face=FACE, shade=SHADE, light=LIGHT,
        accent="#566498", accent_fg="#ffffff", disabled="#7b7f91",
        desktop="#4a6078", trough="#8d91a6", select="#566498", select_fg="#ffffff",
        title_on="#8a90b6", title_off=FACE,
    )
    fonts = dict(
        ui=(_HELV, 12, "bold"), title=(_HELV, 12, "bold"), menu=(_HELV, 12, "bold"),
        text=(("Courier", "Courier New", "Menlo", "DejaVu Sans Mono"), 12, "normal"),
        small=(_HELV, 10, "normal"),
    )
    raised_rings = ((LIGHT, SHADE), (LIGHT, SHADE))
    sunken_rings = ((SHADE, LIGHT), (SHADE, LIGHT))
    emboss_disabled = False
    grow_size = None                      # mwm resizes from the frame corners
    btn_minw, btn_minh, btn_margin, btn_padx = 64, 26, 4, 14
    bar_h = 26
    menu_row_min, hl_fg = 22, None
    scroll_thickness = scroll_arrow = 17
    FRAME, TITLE = 6, 22

    # ---- windows ----------------------------------------------------------------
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
        if resizable:                      # frame notches mark the resize corners
            for x in (24, w - 25):
                d.vline(c, x, 2, f - 1, col["shade"])
                d.vline(c, x + 1, 2, f - 1, col["light"])
                d.vline(c, x, h - f, h - 3, col["shade"])
                d.vline(c, x + 1, h - f, h - 3, col["light"])
            for y in (24, h - 25):
                d.hline(c, 2, f - 1, y, col["shade"])
                d.hline(c, 2, f - 1, y + 1, col["light"])
                d.hline(c, w - f, w - 3, y, col["shade"])
                d.hline(c, w - f, w - 3, y + 1, col["light"])
            regions["grow"] = (w - 26, h - 26, w - 1, h - 1)
        x1, y1, x2, y2 = f, f, w - f - 1, f + T - 1
        self.raised(c, x1, y1, x2, y2, fill=col["title_on" if active else "title_off"])
        left, right = x1, x2
        if closable:                        # mwm window-menu button
            box = (x1, y1, x1 + T - 1, y2)
            self.tbtn(c, box, pressed == "close")
            self.raised(c, x1 + 6, y1 + 9, x1 + T - 7, y1 + 12)
            regions["close"] = box
            left = box[2] + 1
        if zoomable:
            box = (x2 - T + 1, y1, x2, y2)
            self.tbtn(c, box, pressed == "zoom")
            self.raised(c, box[0] + 5, y1 + 5, box[2] - 5, y2 - 5)
            regions["zoom"] = box
            right = box[0] - 1
        fnt = self.font("title")
        s = d.ellipsize(title, fnt, max(0, right - left - 12))
        d.text(c, (left + right) // 2, (y1 + y2) // 2, s, fnt, col["fg"], "center")
        regions["title"] = (left, y1, right, y2)
        return regions

    # ---- menus: armed items get a raised cell instead of inverting --------------------
    def title_active(self, c, x1, y1, x2, y2):
        self.raised(c, x1, y1, x2, y2, fill="#c1c5d6")

    def bar_edge(self, c, w, h):
        self.raised(c, -2, -2, w + 1, h - 1, fill=None)

    def menu_highlight(self, c, x1, y1, x2, y2):
        d.fill(c, x1, y1, x2, y2, "#c1c5d6")
        d.bevel(c, x1, y1, x2, y2, LIGHT, SHADE)

    def menu_mark(self, c, x, my, e, fg):
        if e["type"] == "radio":
            self._diamond(c, x, my - 5, True, False, fg)
        else:
            d.fill(c, x, my - 4, x + 8, my + 4, self.colors["select"])
            d.bevel(c, x, my - 4, x + 8, my + 4, SHADE, LIGHT)

    # ---- toggles: square checks, diamond radios ------------------------------------------
    def _diamond(self, c, x, y, on, pressed, color=None):
        size, col = 13, self.colors
        left, right = diamond(size)
        fillc = col["select"] if on else (col["face"] if pressed else col["field"])
        for r in range(size):
            k = min(r, size - 1 - r)
            d.hline(c, x + 6 - k, x + 6 + k, y + r, fillc)
        for (px, py) in left:
            d.fill(c, x + px, y + py, x + px, y + py, SHADE if on else LIGHT)
        for (px, py) in right:
            d.fill(c, x + px, y + py, x + px, y + py, LIGHT if on else SHADE)

    def radio_indicator(self, c, x, y, checked, pressed, disabled):
        self._diamond(c, x, y, checked, pressed)

    def check_indicator(self, c, x, y, checked, pressed, disabled):
        col = self.colors
        if checked:
            self.sunken(c, x, y, x + 12, y + 12, fill=col["select"])
        else:
            self.raised(c, x, y, x + 12, y + 12, fill="face")

    def progress_fill(self, c, x1, y1, x2, y2):
        self.raised(c, x1, y1, x2, y2, fill=self.colors["select"])
