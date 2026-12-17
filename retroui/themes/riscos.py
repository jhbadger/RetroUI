"""Theme: Acorn RISC OS (3.x, the Wimp, ~1992).

A very flat 3-D look in a grey palette: black-outlined windows whose title bar
is yellow when active, with the *back* icon (two overlapping squares) and the
*close* icon at the left, a *toggle size* icon at the right, an *adjust size*
corner at the bottom right, thin bevelled buttons, light-blue menu selection,
menus with a plain black outline (RISC OS has no menu bar: Menu on the mouse
pops them up), and crossed check boxes.

Guesses: the yellow of the active title bar and the blue of the menu
selection (the Wimp's palette entries are not fixed across versions).
"""

from .. import draw as d
from ..theme import WinMetrics, register_theme
from .bevel import BevelTheme
from .win31 import CHECK_X

_HOMERTON = ("Homerton", "Trinity", "Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans")
WHITE, G1, G2, G3, G4, BLACK = "#ffffff", "#dddddd", "#bbbbbb", "#999999", "#555555", "#000000"
YELLOW, SEL = "#ffffb0", "#a0c0e0"

# the back icon: two overlapping squares
BACK = ["#######...",
        "#.....#...",
        "#..#######",
        "#..#.....#",
        "#..#.....#",
        "####.....#",
        "...#.....#",
        "...#######"]
# the toggle-size icon: a square inside a larger one
TOGGLE = ["#########",
          "#.......#",
          "#.#####.#",
          "#.#...#.#",
          "#.#####.#",
          "#.......#",
          "#########"]
CLOSE = ["#######",
         "#.....#",
         "#.....#",
         "#.....#",
         "#.....#",
         "#.....#",
         "#######"]


@register_theme
class RiscOS(BevelTheme):
    name = "riscos"
    year = 1992
    title = "RISC OS"
    shell_style = "root"

    colors = dict(
        window=G1, fg=BLACK, field=WHITE, field_fg=BLACK,
        border=BLACK, face=G1, shade=G4, light=WHITE,
        accent=SEL, accent_fg=BLACK, disabled=G3,
        desktop="#7f9fbf", trough=G2, select=SEL, select_fg=BLACK,
        title_on=YELLOW, title_off=WHITE,
    )
    fonts = dict(
        ui=(_HOMERTON, 12, "normal"), title=(_HOMERTON, 12, "normal"),
        menu=(_HOMERTON, 12, "normal"),
        text=(("Corpus", "Courier", "Courier New", "Menlo", "DejaVu Sans Mono"), 12, "normal"),
        small=(_HOMERTON, 10, "normal"),
    )
    raised_rings = ((WHITE, G4),)
    sunken_rings = ((G4, WHITE),)
    emboss_disabled = False
    btn_padx, btn_pady, btn_minw, btn_minh, btn_margin = 12, 4, 64, 24, 2
    bar_h = 22
    menu_row_min, menu_row_pad = 20, 4
    hl_fg = "accent_fg"
    scroll_thickness = scroll_arrow = 18
    grow_size = (18, 18)                   # the adjust-size icon
    progress_height = 16
    TITLE = 20

    # ---- windows --------------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        if kind == "plain":
            return WinMetrics(1, 1, 1, 1, 20, 20)
        return WinMetrics(1, 1 + self.TITLE + 1, 1, 1, 120, 40)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        col, T = self.colors, self.TITLE
        d.clear(c)
        c.configure(bg=col["window"])
        d.fill(c, 0, 0, w - 1, h - 1, BLACK)
        d.fill(c, 1, 1, w - 2, h - 2, col["window"])
        if kind == "plain":
            return {}
        regions = {}
        x1, y1, x2, y2 = 1, 1, w - 2, T
        d.fill(c, x1, y1, x2, y2, col["title_on" if active else "title_off"])
        d.hline(c, x1, x2, y2 + 1, BLACK)
        left, right = x1, x2
        if closable:
            back = (left, y1, left + T - 1, y2)                # back icon (decorative)
            self._icon_box(c, back, False)
            self._glyph(c, back, BACK, BLACK)
            d.vline(c, back[2] + 1, y1, y2, BLACK)
            box = (back[2] + 2, y1, back[2] + T + 1, y2)       # close icon
            self._icon_box(c, box, pressed == "close")
            self._glyph(c, box, CLOSE, BLACK, 1 if pressed == "close" else 0)
            d.vline(c, box[2] + 1, y1, y2, BLACK)
            regions["close"] = box
            left = box[2] + 2
        if zoomable:                                           # toggle size
            box = (right - T + 1, y1, right, y2)
            self._icon_box(c, box, pressed == "zoom")
            self._glyph(c, box, TOGGLE, BLACK, 1 if pressed == "zoom" else 0)
            d.vline(c, box[0] - 1, y1, y2, BLACK)
            regions["zoom"] = box
            right = box[0] - 2
        fnt = self.font("title")
        d.text(c, (left + right) // 2, (y1 + y2) // 2,
               d.ellipsize(title, fnt, max(0, right - left - 8)), fnt, BLACK, "center")
        regions["title"] = (left, y1, right, y2)
        return regions

    def _icon_box(self, c, box, pressed):
        (self.sunken if pressed else self.raised)(c, *box, fill="face")

    # ---- menus: black outline, light-blue selection ------------------------------------------
    @property
    def menu_border(self):
        return 1

    def menu_frame(self, c, w, h):
        d.fill(c, 0, 0, w - 1, h - 1, self.colors["face"])
        d.frame(c, 0, 0, w - 1, h - 1, BLACK)

    def title_active(self, c, x1, y1, x2, y2):
        d.fill(c, x1, y1, x2, y2, SEL)

    def bar_edge(self, c, w, h):
        d.hline(c, 0, w, h - 1, BLACK)

    # ---- toggles: crossed boxes ---------------------------------------------------------------
    def check_indicator(self, c, x, y, checked, pressed, disabled):
        col = self.colors
        self.sunken(c, x, y, x + 12, y + 12, fill="face" if pressed or disabled else "field")
        if checked:
            d.art(c, x + 3, y + 3, CHECK_X, {"#": col["disabled"] if disabled else col["fg"]})

    # ---- the default action button is picked out in the title-bar yellow ---------------------
    def default_ring(self, c, w, h):
        d.frame(c, 0, 0, w - 1, h - 1, BLACK)

    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        m = self.btn_margin
        d.clear(c)
        if default and not disabled:
            self.default_ring(c, w, h)
        box = (m, m, w - m - 1, h - m - 1)
        fill = "#ffffcc" if default and not disabled and not pressed else "face"
        (self.sunken if pressed else self.raised)(c, *box, fill=fill)
        off = 1 if pressed else 0
        self._txt(c, w // 2 + off, h // 2 + off, text, self.font("ui"),
                  self.colors["fg"], "center", disabled)
