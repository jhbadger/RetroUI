"""Theme: Commodore Amiga Workbench 2.x / 3.x.

The four-colour Workbench palette (grey, black, white, blue) with 1-pixel
white/black bevels.  Window borders and title bars turn blue when active;
the close gadget sits at the left of the title bar, zoom and depth gadgets at
the right, and the sizing gadget in the bottom border.  Menus are white with
black text and invert when highlighted; shortcuts show the right-Amiga key.
Disabled items are "ghosted" with a dot pattern, scroller arrows sit together
at the end of the bar, and check boxes are wide bevelled gadgets.
"""

from .. import draw as d
from ..theme import WinMetrics, register_theme
from .bevel import BevelTheme, SMALL_UP, SMALL_DOWN, SMALL_LEFT, SMALL_RIGHT

GREY, BLACK, WHITE, BLUE = "#aaaaaa", "#000000", "#ffffff", "#6688bb"

AMIGA_KEY = ["###########",          # the right-Amiga key, an outlined "A"
             "#.........#",
             "#....#....#",
             "#...#.#...#",
             "#..#...#..#",
             "#..#####..#",
             "#..#...#..#",
             "#.........#",
             "###########"]
CHECK = [".........##",
         "........##.",
         "##.....##..",
         ".##...##...",
         "..##.##....",
         "...###.....",
         "....#......"]
CLOSE_DOT = ["wwwwww",
             "wbbbbb",
             "wbbbbb",
             "wbbbbb"]
SIZE_GLYPH = ["......w",
              "....bbw",
              "..bb..w",
              "bbwwwww"]
MX_OFF = ["....wwwwwww....",
          "..ww.......bb..",
          ".w...........b.",
          "w.............b",
          "w.............b",
          "w.............b",
          ".w...........b.",
          "..ww.......bb..",
          "....bbbbbbb...."]
MX_ON = [r.replace("w", "x").replace("b", "w").replace("x", "b") for r in MX_OFF]
MX_ON[3] = "b....kkkkk....w"
MX_ON[4] = "b....kkkkk....w"
MX_ON[5] = "b....kkkkk....w"

_TOPAZ = ("Topaz a600a1200a400", "Topaz", "Topaz New", "Amiga Topaz", "Topaz Plus",
          "Monaco", "Menlo", "Courier New", "DejaVu Sans Mono")


@register_theme
class AmigaWorkbench(BevelTheme):
    name = "amiga"
    year = 1990
    title = "Amiga Workbench"

    colors = dict(
        window=GREY, fg=BLACK, field=GREY, field_fg=BLACK,
        border=BLACK, face=GREY, shade=BLACK, light=WHITE,
        accent=BLACK, accent_fg=WHITE, disabled=BLACK,
        desktop=GREY, trough=GREY, select=BLUE, select_fg=BLACK,
        title_on=BLUE, title_on_fg=BLACK, title_off=GREY, title_off_fg=BLACK,
        fill=BLUE, menu=WHITE,
    )
    fonts = dict(
        ui=(_TOPAZ, 12, "normal"), title=(_TOPAZ, 12, "normal"), menu=(_TOPAZ, 12, "normal"),
        text=(_TOPAZ, 12, "normal"), small=(_TOPAZ, 11, "normal"),
    )
    raised_rings = ((WHITE, BLACK),)
    sunken_rings = ((BLACK, WHITE),)
    emboss_disabled = False
    grow_size = None                     # the sizing gadget lives in the bottom border
    btn_padx, btn_pady, btn_minw, btn_minh, btn_margin = 10, 4, 64, 20, 0
    bar_h = 20
    menu_row_min, menu_row_pad = 16, 4
    menu_gutter, menu_right, menu_accel_gap = 22, 10, 30
    hl_fg = "accent_fg"
    scroll_thickness, scroll_arrow, scroll_minthumb = 18, 11, 8
    progress_height = 14
    L, T, BOT = 4, 18, 10                # side border, title bar, bottom border

    _ghost = None                        # background colour for ghosting text

    # ---- disabled text is ghosted ----------------------------------------------------
    def _txt(self, c, x, y, s, font, color, anchor="w", disabled=False):
        d.text(c, x, y, s, font, color, anchor)
        if disabled and s:
            tw, th = font.measure(s), font.metrics("linespace")
            x1 = {"w": x, "e": x - tw, "center": x - tw // 2}.get(anchor, x)
            y1 = y - th // 2
            bg = self._ghost or self.colors["window"]
            for yy in range(y1, y1 + th):
                xx = x1 + (yy % 2)
                d.art(c, xx, yy, ["#." * ((tw + 1) // 2)], {"#": bg})

    # ---- native widgets: string gadgets have a ridge border ------------------------------
    def native_options(self, kind):
        o = dict(super().native_options(kind))
        if kind == "entry":
            o.update(relief="ridge", bd=2)
        elif kind in ("text", "listbox"):
            o.update(relief="sunken", bd=1)
        return o

    # ---- windows ---------------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        L, T, B = self.L, self.T, self.BOT
        if kind == "plain":
            return WinMetrics(1, 1, 1, 1, 20, 20)
        if kind == "dialog":
            return WinMetrics(L, T + 1, L, 2, 100, 30)
        return WinMetrics(L, T + 1, L, B, 140, 40)

    def _gadget(self, c, box, pressed, fill):
        x1, y1, x2, y2 = box
        d.fill(c, x1, y1, x2, y2, fill)
        d.bevel(c, x1, y1, x2, y2, BLACK if pressed else WHITE, WHITE if pressed else BLACK)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        col, L, T, B = self.colors, self.L, self.T, self.BOT
        bg = col["title_on" if active else "title_off"]
        d.clear(c)
        c.configure(bg=bg)
        d.fill(c, 0, 0, w - 1, h - 1, bg)
        d.bevel(c, 0, 0, w - 1, h - 1, WHITE, BLACK)
        if kind == "plain":
            return {}
        regions = {}
        mt = self.window_metrics(kind)
        # recessed edge round the client area
        d.bevel(c, mt.left - 1, mt.top - 1, w - mt.right, h - mt.bottom, BLACK, WHITE)
        y1, y2 = 0, T - 1
        d.hline(c, 0, w - 1, y1, WHITE)
        d.hline(c, 0, w - 1, y2, BLACK)
        left, right = 0, w - 1
        if closable:
            box = (0, y1, T + 1, y2)
            self._gadget(c, box, pressed == "close", bg)
            p = "close" == pressed
            d.art(c, box[0] + (T + 2 - 6) // 2, y1 + (T - 4) // 2, CLOSE_DOT,
                  {"w": BLACK if p else WHITE, "b": WHITE if p else BLACK})
            regions["close"] = box
            left = box[2] + 1
        # depth gadget (decorative) at the far right, zoom gadget left of it
        dbox = (w - T - 5, y1, w - 1, y2)
        self._gadget(c, dbox, False, bg)
        cx, cy = dbox[0] + 5, y1 + 4
        d.frame(c, cx, cy, cx + 9, cy + 6, BLACK)
        d.fill(c, cx + 4, cy + 3, cx + 13, cy + 9, WHITE)
        d.frame(c, cx + 4, cy + 3, cx + 13, cy + 9, BLACK)
        right = dbox[0] - 1
        if zoomable:
            box = (right - T - 4, y1, right, y2)
            p = pressed == "zoom"
            self._gadget(c, box, p, bg)
            zx, zy = box[0] + 5, y1 + 4
            d.frame(c, zx, zy, zx + 12, zy + 9, BLACK)
            d.fill(c, zx + 1, zy + 1, zx + 5, zy + 4, WHITE if not p else BLACK)
            d.frame(c, zx + 1, zy + 1, zx + 5, zy + 4, BLACK)
            regions["zoom"] = box
            right = box[0] - 1
        f = self.font("title")
        d.text(c, left + 5, (y1 + y2) // 2 + 1,
               d.ellipsize(title, f, max(0, right - left - 10)), f,
               col["title_on_fg" if active else "title_off_fg"], "w")
        regions["title"] = (left, y1, right, y2)
        if kind == "document" and resizable:
            box = (w - 18, h - B, w - 1, h - 1)
            self._gadget(c, box, pressed == "grow", bg)
            d.art(c, box[0] + 6, box[1] + 3, SIZE_GLYPH, {"w": WHITE, "b": BLACK})
            regions["grow"] = box
        return regions

    # ---- menus: the screen title bar and white pull-downs --------------------------------------
    def paint_menubar(self, c, w, h, labels, rects, active):
        col, f = self.colors, self.font("menu")
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w, h - 2, WHITE)
        d.hline(c, 0, w, h - 1, BLACK)
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            on = i == active
            if on:
                d.fill(c, x1, 0, x2 - 1, h - 2, BLACK)
            d.text(c, (x1 + x2) // 2, (h - 1) // 2, "Workbench" if s.startswith("@") else s,
                   f, WHITE if on else BLACK, "center")

    def menubar_layout(self, labels):
        f, x, out = self.font("menu"), 4, []
        for s in labels:
            wd = f.measure("Workbench" if s.startswith("@") else s)
            out.append((x, x + wd + 2 * self.bar_pad))
            x += wd + 2 * self.bar_pad
        return out

    @property
    def menu_border(self):
        return 1

    def menu_frame(self, c, w, h):
        d.fill(c, 0, 0, w - 1, h - 1, WHITE)
        d.frame(c, 0, 0, w - 1, h - 1, BLACK)

    def menu_highlight(self, c, x1, y1, x2, y2):
        d.fill(c, x1, y1, x2, y2, BLACK)

    def menu_mark(self, c, x, my, e, fg):
        d.art(c, x - 2, my - 3, CHECK, {"#": fg})

    def paint_menu(self, c, lay, entries, highlight):
        self._ghost = WHITE
        try:
            super().paint_menu(c, lay, entries, highlight)
        finally:
            self._ghost = None
        w = lay["width"]
        for e, (y1, y2) in zip(entries, lay["rows"]):   # dotted separator bars
            if e["type"] == "separator":
                mid = (y1 + y2) // 2
                d.fill(c, 2, mid, w - 3, mid + 1, WHITE)
                d.art(c, 3, mid, ["#." * ((w - 6) // 2)], {"#": BLACK})
                d.art(c, 4, mid + 1, ["#." * ((w - 6) // 2)], {"#": BLACK})

    def format_accel(self, raw):
        return raw.split("+")[-1] if raw else ""

    def paint_accel(self, c, x, my, s, f, fg, disabled):
        self._txt(c, x, my, s, f, fg, "e", disabled)
        gx = x - f.measure(s) - 3 - 11
        d.art(c, gx, my - 4, AMIGA_KEY, {"#": fg})

    # ---- buttons: pressed gadgets go recessed and fill blue ----------------------------------------
    def default_ring(self, c, w, h):
        pass

    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        col = self.colors
        d.clear(c)
        c.configure(bg=col["window"])
        if default and not disabled:          # Workbench has no default ring; double bevel
            d.bevel(c, 0, 0, w - 1, h - 1, WHITE, BLACK)
            box = (1, 1, w - 2, h - 2)
        else:
            box = (0, 0, w - 1, h - 1)
        d.fill(c, *box, col["fill"] if pressed else col["face"])
        d.bevel(c, *box, BLACK if pressed else WHITE, WHITE if pressed else BLACK)
        self._ghost = col["fill"] if pressed else col["face"]
        try:
            self._txt(c, w // 2, h // 2, text, self.font("ui"), col["fg"], "center", disabled)
        finally:
            self._ghost = None

    # ---- check boxes and mutually-exclusive (MX) gadgets -------------------------------------------------
    def toggle_size(self, text, kind):
        f = self.font("ui")
        iw = 26 if kind != "radio" else 15
        return iw + 8 + f.measure(text) + 2, max(13, f.metrics("linespace") + 2)

    def paint_toggle(self, c, w, h, text, kind, checked, pressed, disabled):
        col = self.colors
        d.clear(c)
        if kind == "radio":
            y = (h - 9) // 2
            d.art(c, 0, y, MX_ON if (checked or pressed) else MX_OFF,
                  {"w": WHITE, "b": BLACK, "k": col["fill"]})
            tx = 15 + 8
        else:
            y = (h - 11) // 2
            box = (0, y, 25, y + 10)
            d.fill(c, *box, col["face"])
            d.bevel(c, *box, BLACK if pressed else WHITE, WHITE if pressed else BLACK)
            if checked:
                d.art(c, 8, y + 2, CHECK, {"#": BLACK})
            tx = 26 + 8
        self._txt(c, tx, h // 2, text, self.font("ui"), col["fg"], "w", disabled)

    # ---- scrollers (prop gadgets): arrows together at the end ------------------------------------
    def _bar_geometry(self, L, vertical=True):
        A = self.scroll_arrow
        return (L - 2 * A, L - A - 1), (L - A, L - 1), (0, L - 2 * A - 1)

    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        col = self.colors
        d.clear(c)
        c.configure(bg=col["window"])
        d.fill(c, 0, 0, w - 1, h - 1, col["face"])
        tx1, ty1, tx2, ty2 = lay["track"]
        d.bevel(c, tx1, ty1, tx2, ty2, BLACK, WHITE)            # prop container
        if lay["thumb"]:
            x1, y1, x2, y2 = lay["thumb"]
            if orient == "vertical":
                x1, x2 = x1 + 3, x2 - 3
                y1, y2 = max(y1, ty1 + 2), min(y2, ty2 - 2)
            else:
                y1, y2 = y1 + 3, y2 - 3
                x1, x2 = max(x1, tx1 + 2), min(x2, tx2 - 2)
            d.fill(c, x1, y1, x2, y2, col["fill"] if pressed == "thumb" else col["face"])
            d.bevel(c, x1, y1, x2, y2, WHITE, BLACK)
        glyphs = ((SMALL_UP, SMALL_DOWN) if orient == "vertical" else (SMALL_LEFT, SMALL_RIGHT))
        for part, rows in (("dec", glyphs[0]), ("inc", glyphs[1])):
            self._gadget(c, lay[part], pressed == part, col["face"])
            self._glyph(c, lay[part], rows, BLACK if enabled else col["shade"])

    # ---- sunken / progress ---------------------------------------------------------------
    def progress_fill(self, c, x1, y1, x2, y2):
        d.fill(c, x1, y1, x2, y2, self.colors["fill"])
