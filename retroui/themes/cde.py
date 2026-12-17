"""Theme: CDE, the Common Desktop Environment (dtwm on Solaris / HP-UX, ~1995).

Motif's descendant: lilac-grey 3-D widgets with 2-pixel bevels, dtwm window
frames with a window-menu button at the left of the title bar and minimise /
maximise buttons at the right, a coloured active title bar, diamond radio
indicators and square check indicators, and a sunken ring round the default
push button.  Menus and menu-bar titles arm as raised cells.

Guesses: the exact palette (CDE let you choose; this approximates the stock
"Default" scheme) and the teal backdrop.
"""

from .. import draw as d
from ..theme import WinMetrics, register_theme
from .bevel import BevelTheme, diamond

_LUCIDA = ("Lucida Sans", "Lucida Grande", "Helvetica", "Helvetica Neue", "Arial", "DejaVu Sans")
FACE, LIGHT, SHADE = "#b0b4c8", "#e7e8f0", "#4f536d"
TITLE_ON = "#7c82bd"
CELL = "#c7cadb"


@register_theme
class CDE(BevelTheme):
    name = "cde"
    year = 1995
    title = "CDE"
    shell_style = "root"

    colors = dict(
        window=FACE, fg="#000000", field="#d9dbe6", field_fg="#000000",
        border="#000000", face=FACE, shade=SHADE, light=LIGHT,
        accent="#5d63a0", accent_fg="#ffffff", disabled="#7a7e96",
        desktop="#2e6a73", trough="#8e92aa", select="#5d63a0", select_fg="#ffffff",
        title_on=TITLE_ON, title_off=FACE,
    )
    fonts = dict(
        ui=(_LUCIDA, 12, "normal"), title=(_LUCIDA, 12, "bold"), menu=(_LUCIDA, 12, "normal"),
        text=(("Lucida Sans Typewriter", "Courier", "Courier New", "Menlo", "DejaVu Sans Mono"),
              12, "normal"),
        small=(_LUCIDA, 10, "normal"),
    )
    raised_rings = ((LIGHT, SHADE), (LIGHT, SHADE))
    sunken_rings = ((SHADE, LIGHT), (SHADE, LIGHT))
    emboss_disabled = False
    grow_size = None                      # dtwm resizes from the frame corners
    btn_minw, btn_minh, btn_margin, btn_padx = 64, 26, 4, 14
    bar_h = 26
    menu_row_min, hl_fg = 22, None
    scroll_thickness = scroll_arrow = 17
    FRAME, TITLE = 5, 20

    # ---- windows ------------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        f, t = self.FRAME, self.TITLE
        if kind == "plain":
            return WinMetrics(2, 2, 2, 2, 20, 20)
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
        if resizable:                      # notches in the frame mark the resize corners
            n = 22
            for x in (n, w - 1 - n):
                d.vline(c, x, 2, f - 2, col["shade"])
                d.vline(c, x + 1, 2, f - 2, col["light"])
                d.vline(c, x, h - f + 1, h - 3, col["shade"])
                d.vline(c, x + 1, h - f + 1, h - 3, col["light"])
            for y in (n, h - 1 - n):
                d.hline(c, 2, f - 2, y, col["shade"])
                d.hline(c, 2, f - 2, y + 1, col["light"])
                d.hline(c, w - f + 1, w - 3, y, col["shade"])
                d.hline(c, w - f + 1, w - 3, y + 1, col["light"])
            regions["grow"] = (w - n - 1, h - n - 1, w - 1, h - 1)
        x1, y1, x2, y2 = f, f, w - f - 1, f + T - 1
        self.raised(c, x1, y1, x2, y2, fill=col["title_on" if active else "title_off"])
        left, right = x1, x2
        mid = (y1 + y2) // 2
        if closable:                       # window-menu button
            box = (x1 + 2, y1 + 2, x1 + T - 3, y2 - 2)
            self.tbtn(c, box, pressed == "close")
            d.fill(c, box[0] + 4, mid - 1, box[2] - 4, mid + 1, col["fg"])
            regions["close"] = box
            left = box[2] + 2
        if zoomable:                       # maximise (live) and minimise (decorative)
            big = (x2 - T + 3, y1 + 2, x2 - 2, y2 - 2)
            self.tbtn(c, big, pressed == "zoom")
            d.frame(c, big[0] + 4, big[1] + 4, big[2] - 4, big[3] - 4, col["fg"])
            regions["zoom"] = big
            small = (big[0] - T + 2, y1 + 2, big[0] - 3, y2 - 2)
            self.tbtn(c, small, False)
            d.fill(c, small[0] + 6, mid - 1, small[2] - 6, mid + 1, col["fg"])
            right = small[0] - 2
        fnt = self.font("title")
        fg = col["accent_fg"] if active else col["fg"]
        d.text(c, (left + right) // 2, mid,
               d.ellipsize(title, fnt, max(0, right - left - 12)), fnt, fg, "center")
        regions["title"] = (left, y1, right, y2)
        return regions

    # ---- menus: armed items are raised cells -----------------------------------------------
    def title_active(self, c, x1, y1, x2, y2):
        self.raised(c, x1, y1, x2, y2, fill=CELL)

    def bar_edge(self, c, w, h):
        self.raised(c, -2, -2, w + 1, h - 1, fill=None)

    def menu_highlight(self, c, x1, y1, x2, y2):
        d.fill(c, x1, y1, x2, y2, CELL)
        d.bevel(c, x1, y1, x2, y2, LIGHT, SHADE)

    def menu_mark(self, c, x, my, e, fg):
        if e["type"] == "radio":
            self._diamond(c, x, my - 5, True, False)
        else:
            d.fill(c, x, my - 4, x + 8, my + 4, self.colors["select"])
            d.bevel(c, x, my - 4, x + 8, my + 4, SHADE, LIGHT)

    # ---- buttons: the default one sits in a sunken ring -----------------------------------
    def default_ring(self, c, w, h):
        self.sunken(c, 0, 0, w - 1, h - 1, fill=None)

    # ---- toggles: square checks, diamond radios ---------------------------------------------
    def _diamond(self, c, x, y, on, pressed, disabled=False):
        size, col = 13, self.colors
        left, right = diamond(size)
        fillc = col["select"] if on else (col["face"] if pressed or disabled else col["field"])
        for r in range(size):
            k = min(r, size - 1 - r)
            d.hline(c, x + 6 - k, x + 6 + k, y + r, fillc)
        for (px, py) in left:
            d.fill(c, x + px, y + py, x + px, y + py, SHADE if on else LIGHT)
        for (px, py) in right:
            d.fill(c, x + px, y + py, x + px, y + py, LIGHT if on else SHADE)

    def radio_indicator(self, c, x, y, checked, pressed, disabled):
        self._diamond(c, x, y, checked, pressed, disabled)

    def check_indicator(self, c, x, y, checked, pressed, disabled):
        if checked:
            self.sunken(c, x, y, x + 12, y + 12, fill=self.colors["select"])
        else:
            self.raised(c, x, y, x + 12, y + 12, fill="face")

    def progress_fill(self, c, x1, y1, x2, y2):
        self.raised(c, x1, y1, x2, y2, fill=self.colors["select"])
