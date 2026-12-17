"""Theme: Mac OS 8 / 9 "Platinum" (1997-2001).

Light-grey 3-D controls with soft white / grey bevels, pinstriped title bars
with a close box on the left and zoom and collapse (window-shade) boxes on the
right, rounded push buttons (the default one wears an extra bevelled ring),
check marks in check boxes, lavender scrollbar thumbs with grip ridges, a
dark lavender-blue highlight in menus, the six-colour Apple in the menu bar
and a bluish-purple desktop.  Charcoal and Geneva are used when installed.

Colours that are guesses rather than measured from a real Mac: the menu
highlight, the scrollbar thumb and progress-bar lavender and the desktop.
"""

from .. import draw as d
from ..theme import APPLE, WinMetrics, register_theme
from .bevel import CHECK7, SMALL_DOWN, SMALL_LEFT, SMALL_RIGHT, SMALL_UP, BevelTheme
from .tiger import mix

BLACK, WHITE = "#000000", "#ffffff"
GREY = "#dddddd"              # Platinum face
MID = "#bbbbbb"
DARK = "#888888"
LAVENDER = "#ccccff"          # thumb / progress tint
HILITE = "#333399"            # menu and selection highlight

CHECK = ["........##",
         ".......##.",
         "......##..",
         "##...##...",
         ".##.##....",
         "..###.....",
         "...#......"]
APPLE_ART = ["......##....",
             ".....##.....",
             "..###.###...",
             ".#########..",
             ".#########..",
             ".########...",
             ".#########..",
             ".#########..",
             "..#######...",
             "...##.##...."]
# the six colour bands of the Apple logo, top to bottom (rows of APPLE_ART)
RAINBOW = ["#61bb46", "#61bb46", "#61bb46", "#fdb827", "#f5821f", "#e03a3e",
           "#e03a3e", "#963d97", "#009ddc", "#009ddc"]

_CHARCOAL = ("Charcoal", "Chicago", "ChicagoFLF", "Geneva", "Helvetica Neue",
             "Helvetica", "Arial", "DejaVu Sans")
_GENEVA = ("Geneva", "Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans")


@register_theme
class Platinum(BevelTheme):
    name = "platinum"
    year = 1997
    title = "Mac OS 8/9 Platinum"

    colors = dict(
        window=GREY, fg=BLACK, field=WHITE, field_fg=BLACK,
        border=BLACK, face=GREY, shade=DARK, light=WHITE,
        accent=HILITE, accent_fg=WHITE, disabled="#999999",
        desktop="#666699", trough=MID, select=LAVENDER, select_fg=BLACK,
    )
    fonts = dict(
        ui=(_CHARCOAL, 12, "normal"), title=(_CHARCOAL, 12, "normal"),
        menu=(_CHARCOAL, 12, "normal"),
        text=(("Monaco", "Geneva", "Menlo", "DejaVu Sans Mono", "Courier"), 12, "normal"),
        small=(_GENEVA, 10, "normal"),
    )
    raised_rings = ((WHITE, DARK),)
    sunken_rings = ((DARK, WHITE),)
    emboss_disabled = False
    btn_padx, btn_pady, btn_minw, btn_minh, btn_margin = 12, 3, 60, 20, 3
    bar_h = 20
    bar_pad = 9
    menu_row_min, menu_row_pad = 18, 4
    scroll_thickness = scroll_arrow = 16
    scroll_overlap = 1
    scroll_minthumb = 20
    grow_size = (15, 15)
    progress_height = 14
    menu_shadow = 1
    TITLE_H = 19

    # ---- native widgets: white fields with a grey / white sunken edge ----------
    def native_options(self, kind):
        o = dict(super().native_options(kind))
        if kind in ("entry", "text", "listbox"):
            o.update(relief="flat", bd=0, highlightthickness=1,
                     highlightbackground=DARK, highlightcolor=BLACK)
        return o

    # ---- windows --------------------------------------------------------------
    def window_metrics(self, kind="document"):
        if kind == "document":
            return WinMetrics(6, self.TITLE_H + 3, 7, 7, 120, 30)
        if kind == "dialog":
            return WinMetrics(5, 5, 6, 6, 60, 30)
        return WinMetrics(1, 1, 2, 2, 20, 20)

    def _box(self, c, x, y, pressed):
        """A title-bar box: 11x11, black outline, bevelled grey inside."""
        d.fill(c, x, y, x + 10, y + 10, BLACK)
        if pressed:
            d.fill(c, x + 1, y + 1, x + 9, y + 9, "#555555")
            d.bevel(c, x + 1, y + 1, x + 9, y + 9, BLACK, DARK)
        else:
            for k in range(9):                     # soft diagonal gradient
                d.fill(c, x + 1, y + 1 + k, x + 9, y + 1 + k, mix(WHITE, MID, k / 8))
            d.bevel(c, x + 1, y + 1, x + 9, y + 9, WHITE, DARK)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        d.clear(c)
        c.configure(bg=GREY)
        d.fill(c, 0, 0, w - 2, h - 2, BLACK if active else DARK)
        d.fill(c, w - 1, 2, w - 1, h - 1, "#555555")       # soft drop shadow
        d.fill(c, 2, h - 1, w - 1, h - 1, "#555555")
        d.fill(c, 1, 1, w - 3, h - 3, GREY)
        regions = {}
        if kind == "plain":
            return regions
        if kind == "dialog":
            d.bevel(c, 1, 1, w - 3, h - 3, WHITE, DARK)
            d.bevel(c, 3, 3, w - 5, h - 5, DARK, WHITE)
            return regions
        th = self.TITLE_H
        # bevelled frame and title area
        d.bevel(c, 1, 1, w - 3, h - 3, WHITE, DARK)
        # inner client edge (sunken) below the title bar
        m = self.window_metrics("document")
        d.bevel(c, m.left - 1, m.top - 1, w - m.right, h - m.bottom, DARK, WHITE)
        d.frame(c, m.left - 2, m.top - 2, w - m.right + 1, h - m.bottom + 1,
                BLACK if active else DARK)
        f = self.font("title")
        ty = 1 + (th + 1) // 2
        x1, x2 = 6, w - 9
        if active:
            for y in range(4, th - 1, 2):            # the pinstripes
                d.hline(c, x1, x2, y, DARK)
                d.hline(c, x1, x2, y + 1, WHITE)
            if closable:
                r = (8, ty - 5, 18, ty + 5)
                d.fill(c, r[0] - 2, r[1] - 1, r[2] + 2, r[3] + 1, GREY)
                self._box(c, r[0], r[1], pressed == "close")
                regions["close"] = r
            # collapse (window-shade) box at the far right, zoom box to its left
            r = (w - 22, ty - 5, w - 12, ty + 5)
            d.fill(c, r[0] - 2, r[1] - 1, w - 9, r[3] + 1, GREY)
            self._box(c, r[0], r[1], False)
            d.hline(c, r[0] + 2, r[2] - 2, ty - 1, BLACK)
            d.hline(c, r[0] + 2, r[2] - 2, ty + 1, BLACK)
            if zoomable:
                r = (w - 38, ty - 5, w - 28, ty + 5)
                d.fill(c, r[0] - 2, r[1] - 1, r[2] + 4, r[3] + 1, GREY)
                self._box(c, r[0], r[1], pressed == "zoom")
                d.frame(c, r[0] + 2, r[1] + 2, r[0] + 6, r[1] + 6, BLACK)   # zoom glyph
                regions["zoom"] = r
        s = d.ellipsize(title, f, max(0, w - 100))
        tw = f.measure(s)
        if active:
            d.fill(c, w // 2 - tw // 2 - 8, 3, w // 2 + tw // 2 + 8, th - 1, GREY)
        d.text(c, w // 2, ty, s, f, BLACK if active else "#888888", "center")
        regions["title"] = (1, 1, w - 3, th)
        return regions

    def paint_grow(self, c, w, h, active):
        d.clear(c)
        c.configure(bg=GREY)
        d.fill(c, 0, 0, w - 1, h - 1, GREY)
        d.frame(c, 0, 0, w - 1, h - 1, BLACK)
        if active:
            for k in (3, 7, 11):                      # three ridged diagonals
                for t in range(k):
                    x, y = w - 3 - t, h - 3 - (k - 1 - t)
                    if 1 <= x and 1 <= y:
                        d.fill(c, x, y, x, y, DARK)
                        d.fill(c, x - 1, y, x - 1, y, WHITE)

    def paint_desktop(self, c, w, h):
        d.clear(c)
        d.tile(c, 0, 0, w, h, ("#...", "....", "..#.", "...."), "#5c5c8f", "#666699")

    # ---- menus ----------------------------------------------------------------
    def format_accel(self, raw):
        if not raw:
            return ""
        return (raw.replace("Cmd+", "⌘").replace("Shift+", "⇧")
                   .replace("Opt+", "⌥").replace("Alt+", "⌥").replace("Ctrl+", "⌃"))

    def menubar_layout(self, labels):
        f, x, out = self.font("menu"), 6, []
        for s in labels:
            wd = 12 if s == APPLE else f.measure(s)
            out.append((x, x + wd + 2 * self.bar_pad))
            x += wd + 2 * self.bar_pad
        return out

    def paint_menubar(self, c, w, h, labels, rects, active):
        f = self.font("menu")
        d.clear(c)
        c.configure(bg=GREY)
        d.fill(c, 0, 0, w, h - 1, GREY)
        d.hline(c, 0, w, 0, WHITE)
        d.hline(c, 0, w, h - 2, MID)
        d.hline(c, 0, w, h - 1, BLACK)
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            on = i == active
            if on:
                d.fill(c, x1, 0, x2 - 1, h - 2, HILITE)
            if s == APPLE:
                aw, ah = d.art_size(APPLE_ART)
                ax, ay = (x1 + x2) // 2 - aw // 2, (h - ah) // 2
                for j, row in enumerate(APPLE_ART):
                    d.art(c, ax, ay + j, [row], {"#": WHITE if on else RAINBOW[j]})
            else:
                d.text(c, (x1 + x2) // 2, (h - 1) // 2, s, f, WHITE if on else BLACK, "center")

    @property
    def menu_border(self):
        return 2

    def menu_frame(self, c, w, h):
        d.fill(c, 0, 0, w - 1, h - 1, BLACK)
        d.fill(c, 1, 1, w - 2, h - 2, GREY)
        d.bevel(c, 1, 1, w - 2, h - 2, WHITE, MID)

    def menu_mark(self, c, x, my, e, fg):
        if e["type"] == "radio":
            d.disc(c, x, my - 3, x + 6, my + 3, fg)
        else:
            d.art(c, x - 1, my - 4, CHECK, {"#": fg})

    def paint_menu(self, c, lay, entries, highlight):
        super().paint_menu(c, lay, entries, highlight)
        w = lay["width"]
        for e, (y1, y2) in zip(entries, lay["rows"]):
            if e["type"] == "separator":             # a single grey line
                mid = (y1 + y2) // 2
                d.hline(c, 2, w - 3, mid, MID)
                d.hline(c, 2, w - 3, mid + 1, GREY)

    # ---- buttons: rounded, bevelled; default wears an extra ring ---------------------
    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        d.clear(c)
        c.configure(bg=GREY)
        m = self.btn_margin
        if default and not disabled:              # outer bevelled ring
            d.round_box(c, 0, 0, w - 1, h - 1, 6, MID, BLACK)
            d.round_box(c, 1, 1, w - 2, h - 2, 5, None, WHITE)
        x1, y1, x2, y2 = m, m, w - m - 1, h - m - 1
        edge = DARK if disabled else BLACK
        face = "#666666" if pressed else GREY
        d.round_box(c, x1, y1, x2, y2, 4, face, edge)
        if pressed:
            d.hline(c, x1 + 3, x2 - 3, y1 + 1, "#444444")
            d.vline(c, x1 + 1, y1 + 3, y2 - 3, "#444444")
        else:
            for y in range(y1 + 1, y2):                   # faint top-to-bottom shading
                t = (y - y1) / max(1, y2 - y1)
                a = 2 if (y - y1 < 2 or y2 - y < 2) else 1
                d.hline(c, x1 + a, x2 - a, y, mix("#eeeeee", "#cccccc", t))
            d.hline(c, x1 + 3, x2 - 3, y1 + 1, WHITE)
            d.vline(c, x1 + 1, y1 + 3, y2 - 3, WHITE)
            d.hline(c, x1 + 3, x2 - 3, y2 - 1, DARK)
            d.vline(c, x2 - 1, y1 + 3, y2 - 3, DARK)
        fg = "#999999" if disabled else (WHITE if pressed else BLACK)
        d.text(c, w // 2, h // 2, text, self.font("ui"), fg, "center")

    # ---- check boxes (check mark) and radio buttons ------------------------------------
    def toggle_size(self, text, kind):
        f = self.font("ui")
        return 20 + f.measure(text) + 2, max(16, f.metrics("linespace") + 2)

    def check_indicator(self, c, x, y, checked, pressed, disabled):
        edge = DARK if disabled else BLACK
        d.fill(c, x, y, x + 11, y + 11, edge)
        d.fill(c, x + 1, y + 1, x + 10, y + 10, "#999999" if pressed else "#eeeeee")
        if not pressed:
            d.bevel(c, x + 1, y + 1, x + 10, y + 10, WHITE, MID)
        if checked:
            d.art(c, x + 2, y + 1, CHECK, {"#": DARK if disabled else BLACK})

    def radio_indicator(self, c, x, y, checked, pressed, disabled):
        edge = DARK if disabled else BLACK
        d.disc(c, x, y, x + 11, y + 11, "#999999" if pressed else "#eeeeee", edge)
        if not pressed:
            d.hline(c, x + 4, x + 7, y + 1, WHITE)
            d.vline(c, x + 1, y + 4, y + 7, WHITE)
        if checked:
            d.disc(c, x + 3, y + 3, x + 8, y + 8, DARK if disabled else BLACK)

    # ---- scrollbars: grey trough, lavender ridged thumb ---------------------------------
    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        d.clear(c)
        c.configure(bg=GREY)
        vert = orient == "vertical"
        tx1, ty1, tx2, ty2 = lay["track"]
        d.fill(c, 0, 0, w - 1, h - 1, MID if enabled else GREY)
        if enabled:                                   # inset shadow along the trough
            if vert:
                d.vline(c, 1, ty1, ty2, DARK)
                d.vline(c, 2, ty1, ty2, "#aaaaaa")
            else:
                d.hline(c, tx1, tx2, 1, DARK)
                d.hline(c, tx1, tx2, 2, "#aaaaaa")
        if lay["thumb"] and enabled:
            x1, y1, x2, y2 = lay["thumb"]
            tint = "#9999cc" if pressed == "thumb" else LAVENDER
            d.fill(c, x1, y1, x2, y2, BLACK)
            d.fill(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, tint)
            d.bevel(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, mix(tint, WHITE, 0.6), mix(tint, BLACK, 0.3))
            cx, cy = (x1 + x2) // 2, (y1 + y2) // 2
            ridge, glint = mix(tint, BLACK, 0.45), mix(tint, WHITE, 0.7)
            for k in (-3, 0, 3):                       # grip ridges
                if vert:
                    d.hline(c, cx - 3, cx + 3, cy + k - 1, glint)
                    d.hline(c, cx - 3, cx + 3, cy + k, ridge)
                else:
                    d.vline(c, cx + k - 1, cy - 3, cy + 3, glint)
                    d.vline(c, cx + k, cy - 3, cy + 3, ridge)
        glyphs = (SMALL_UP, SMALL_DOWN) if vert else (SMALL_LEFT, SMALL_RIGHT)
        for part, rows in (("dec", glyphs[0]), ("inc", glyphs[1])):
            x1, y1, x2, y2 = lay[part]
            on = pressed == part and enabled
            d.fill(c, x1, y1, x2, y2, BLACK)
            d.fill(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, "#777777" if on else GREY)
            if not on:
                d.bevel(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, WHITE, DARK)
            ink = WHITE if on else (BLACK if enabled else "#999999")
            self._glyph(c, (x1, y1, x2, y2), rows, ink)
        line = BLACK
        if "l" in borders:
            d.vline(c, 0, 0, h - 1, line)
        if "r" in borders:
            d.vline(c, w - 1, 0, h - 1, line)
        if "t" in borders:
            d.hline(c, 0, w - 1, 0, line)
        if "b" in borders:
            d.hline(c, 0, w - 1, h - 1, line)

    # ---- progress: lavender-blue fill with a highlight, barber pole when busy -----------
    def paint_progress(self, c, w, h, fraction, indeterminate, phase):
        d.clear(c)
        c.configure(bg=GREY)
        d.fill(c, 0, 0, w - 1, h - 1, BLACK)
        d.fill(c, 1, 1, w - 2, h - 2, "#eeeeee")
        d.hline(c, 1, w - 2, 1, MID)
        ix1, ix2 = 1, w - 2

        def band(xa, xb):
            for y in range(1, h - 1):
                t = (y - 1) / max(1, h - 3)
                d.hline(c, xa, xb, y, mix("#ccccff", "#5555aa", t ** 0.8))
        if indeterminate:
            band(ix1, ix2)
            shift = int(phase * 8) % 16
            for y in range(1, h - 1):
                x = ix1 + ((y + shift) % 16) - 16
                while x <= ix2:
                    a, b = max(ix1, x), min(ix2, x + 7)
                    if a <= b:
                        d.hline(c, a, b, y, mix("#eeeeff", "#9999cc", (y - 1) / max(1, h - 3)))
                    x += 16
        else:
            n = int(round((ix2 - ix1 + 1) * max(0.0, min(1.0, fraction))))
            if n > 0:
                band(ix1, ix1 + n - 1)

    def paint_icon(self, c, kind):
        d.clear(c)
        f = self.font("title")
        if kind == "caution":
            c.create_polygon(16, 1, 31, 29, 1, 29, fill="#ffcc00", outline=BLACK, width=1)
            d.text(c, 16, 19, "!", f, BLACK, "center")
            return
        tint = "#6666cc" if kind == "note" else "#cc0000"
        d.disc(c, 1, 1, 30, 30, tint, BLACK)
        d.disc(c, 4, 3, 22, 15, mix(tint, WHITE, 0.35))
        d.text(c, 16, 16, "i" if kind == "note" else "×", f, WHITE, "center")
