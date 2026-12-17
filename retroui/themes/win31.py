"""Theme: Microsoft Windows 3.1.

White windows and menus, silver push buttons with a black rounded outline and
a two-pixel bevel, navy active title bars with centred titles, a control-menu
box on the left and minimise / maximise arrows on the right, thick grey
sizing borders with corner notches, flat black-bordered edit fields, square
check boxes marked with an X.
"""

from .. import draw as d
from ..theme import Theme, WinMetrics, register_theme
from .bevel import BevelTheme

TRI_UP = ["....#....",
          "...###...",
          "..#####..",
          ".#######.",
          "#########"]
TRI_DOWN = d.flip_v(TRI_UP)
CHECK_X = ["#.....#",
           ".#...#.",
           "..#.#..",
           "...#...",
           "..#.#..",
           ".#...#.",
           "#.....#"]
# the control-menu box glyph: a "space bar" with a shadow
CTRL_BAR = ["#############.",
            "#wwwwwwwwwww#s",
            "#############s",
            ".sssssssssssss"]

_SYS = ("MS Sans Serif", "Microsoft Sans Serif", "Arial", "Helvetica", "DejaVu Sans")


@register_theme
class Windows31(BevelTheme):
    name = "win31"
    year = 1992
    title = "Windows 3.1"

    colors = dict(
        window="#ffffff", fg="#000000", field="#ffffff", field_fg="#000000",
        border="#000000", face="#c0c0c0", shade="#808080", light="#ffffff",
        accent="#000080", accent_fg="#ffffff", disabled="#808080",
        desktop="#c0c0c0", trough="#c0c0c0", select="#000080", select_fg="#ffffff",
        title_on="#000080", title_on_fg="#ffffff",
        title_off="#ffffff", title_off_fg="#000000",
        frame="#c0c0c0", menu="#ffffff",
    )
    fonts = dict(
        ui=(_SYS, 12, "bold"), title=(_SYS, 12, "bold"), menu=(_SYS, 12, "bold"),
        text=(("Fixedsys", "Courier New", "Courier", "Menlo", "DejaVu Sans Mono"), 12, "normal"),
        small=(_SYS, 10, "normal"),
    )
    # black outline, then a 2-pixel white / grey bevel
    raised_rings = (("#000000", "#000000"), ("#ffffff", "#808080"), ("#ffffff", "#808080"))
    sunken_rings = (("#000000", "#000000"), ("#808080", "#c0c0c0"))
    emboss_disabled = False
    grow_size = None                       # windows resize from the sizing border
    btn_padx, btn_pady, btn_minw, btn_minh, btn_margin = 12, 5, 72, 25, 1
    bar_h = 20
    menu_row_min, menu_row_pad = 18, 4
    hl_fg = "accent_fg"
    scroll_thickness = scroll_arrow = 17
    progress_height = 18
    B = 5                                  # black + 3 grey + black
    T = 18                                 # caption height (inside the border)

    # ---- native widgets: flat, black 1px frame ---------------------------------
    def native_options(self, kind):
        return Theme.native_options(self, kind)

    # ---- windows ------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        B, T = self.B, self.T
        if kind == "plain":
            return WinMetrics(1, 1, 1, 1, 20, 20)
        return WinMetrics(B, B + T + 1, B, B, 140, 30)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        col, B, T = self.colors, self.B, self.T
        d.clear(c)
        c.configure(bg=col["window"])
        d.frame(c, 0, 0, w - 1, h - 1, col["border"])
        if kind == "plain":
            return {}
        regions = {}
        d.frame(c, 1, 1, w - 2, h - 2, col["frame"], width=B - 2)
        d.frame(c, B - 1, B - 1, w - B, h - B, col["border"])
        if resizable:                       # notches across the sizing border
            n = B + T
            for x in (n, w - 1 - n):
                d.vline(c, x, 1, B - 2, col["border"])
                d.vline(c, x, h - B + 1, h - 2, col["border"])
            for y in (n, h - 1 - n):
                d.hline(c, 1, B - 2, y, col["border"])
                d.hline(c, w - B + 1, w - 2, y, col["border"])
            regions["grow"] = (w - 1 - n, h - 1 - n, w - 1, h - 1)
        y1, y2 = B, B + T - 1                # caption band
        d.fill(c, B, y1, w - B - 1, y2, col["title_on" if active else "title_off"])
        d.hline(c, B, w - B - 1, y2 + 1, col["border"])
        left, right = B, w - B - 1
        if closable:                         # control-menu box
            box = (B - 1, B - 1, B + T, B + T)
            d.fill(c, *box, col["shade"] if pressed == "close" else col["face"])
            d.frame(c, *box, col["border"])
            gx = box[0] + (T + 2 - 14) // 2
            d.art(c, gx, (y1 + y2) // 2 - 1, CTRL_BAR,
                  {"#": col["border"], "w": col["light"], "s": col["shade"]})
            regions["close"] = box
            left = box[2] + 1
        if zoomable:                         # maximise (live) and minimise (decorative)
            for i, glyph in ((0, TRI_UP), (1, TRI_DOWN)):
                x2 = w - B - (T + 1) * i
                box = (x2 - T - 1, B - 1, x2, B + T)
                self.tbtn(c, box, i == 0 and pressed == "zoom", glyph, col["fg"])
                if i == 0:
                    regions["zoom"] = box
                right = box[0] - 1
        f = self.font("title")
        d.text(c, (left + right) // 2 + 1, (y1 + y2) // 2 + 1,
               d.ellipsize(title, f, max(0, right - left - 8)), f,
               col["title_on_fg" if active else "title_off_fg"], "center")
        regions["title"] = (left, y1, right, y2)
        return regions

    # ---- menus: flat white, inverted navy highlight -------------------------------------
    def paint_menubar(self, c, w, h, labels, rects, active):
        col, f = self.colors, self.font("menu")
        d.clear(c)
        c.configure(bg=col["menu"])
        d.fill(c, 0, 0, w, h - 2, col["menu"])
        d.hline(c, 0, w, h - 1, col["border"])
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            on = i == active
            if on:
                d.fill(c, x1, 1, x2 - 1, h - 3, col["accent"])
            d.text(c, (x1 + x2) // 2, (h - 1) // 2, "-" if s.startswith("@") else s,
                   f, col["accent_fg" if on else "fg"], "center")

    @property
    def menu_border(self):
        return 1

    def menu_frame(self, c, w, h):
        col = self.colors
        d.fill(c, 0, 0, w - 1, h - 1, col["menu"])
        d.frame(c, 0, 0, w - 1, h - 1, col["border"])

    def paint_menu(self, c, lay, entries, highlight):
        super().paint_menu(c, lay, entries, highlight)
        # Windows 3.1 separators are a single line
        w = lay["width"]
        for e, (y1, y2) in zip(entries, lay["rows"]):
            if e["type"] == "separator":
                mid = (y1 + y2) // 2
                d.hline(c, 1, w - 2, mid, self.colors["border"])
                d.hline(c, 1, w - 2, mid + 1, self.colors["menu"])

    # ---- buttons: rounded black outline, thicker for the default ---------------------------
    def default_ring(self, c, w, h):
        pass

    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        col, m = self.colors, self.btn_margin
        d.clear(c)
        c.configure(bg=col["window"])
        x1, y1, x2, y2 = m, m, w - m - 1, h - m - 1
        d.fill(c, x1, y1, x2, y2, col["face"])
        if default and not disabled:
            d.frame(c, x1, y1, x2, y2, col["border"], width=2)
            x1, y1, x2, y2 = x1 + 1, y1 + 1, x2 - 1, y2 - 1
        else:
            d.frame(c, x1, y1, x2, y2, col["border"])
        if pressed:
            d.hline(c, x1 + 1, x2 - 1, y1 + 1, col["shade"])
            d.vline(c, x1 + 1, y1 + 1, y2 - 1, col["shade"])
        else:
            self._rings(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, self.raised_rings[1:])
        for (px, py) in ((m, m), (w - m - 1, m), (m, h - m - 1), (w - m - 1, h - m - 1)):
            d.fill(c, px, py, px, py, col["window"])      # knock off the corners
        off = 1 if pressed else 0
        tx, ty = w // 2 + off, h // 2 + off
        self._txt(c, tx, ty, text, self.font("ui"), col["fg"], "center", disabled)
        if focused and not disabled:          # dotted focus rectangle round the label
            f = self.font("ui")
            tw, th = f.measure(text), f.metrics("linespace")
            fx1, fy1 = tx - tw // 2 - 2, ty - th // 2
            fx2, fy2 = fx1 + tw + 3, fy1 + th - 1
            for x in range(fx1, fx2 + 1, 2):
                d.fill(c, x, fy1, x, fy1, col["fg"])
                d.fill(c, x, fy2, x, fy2, col["fg"])
            for y in range(fy1, fy2 + 1, 2):
                d.fill(c, fx1, y, fx1, y, col["fg"])
                d.fill(c, fx2, y, fx2, y, col["fg"])

    # ---- check boxes (X) and radio buttons ----------------------------------------------------
    def check_indicator(self, c, x, y, checked, pressed, disabled):
        col = self.colors
        d.fill(c, x, y, x + 12, y + 12, col["border"])
        d.fill(c, x + 1, y + 1, x + 11, y + 11, col["shade"] if pressed else col["field"])
        if checked:
            d.art(c, x + 3, y + 3, CHECK_X, {"#": col["disabled"] if disabled else col["fg"]})

    def radio_indicator(self, c, x, y, checked, pressed, disabled):
        col = self.colors
        d.disc(c, x, y, x + 12, y + 12, col["shade"] if pressed else col["field"], col["border"])
        if checked:
            d.disc(c, x + 3, y + 3, x + 9, y + 9, col["disabled"] if disabled else col["fg"])

    # ---- scrollbars: plain grey trough, outlined thumb and arrows ------------------------------
    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        super().paint_scrollbar(c, w, h, orient, lay, pressed, enabled, borders)
        d.frame(c, 0, 0, w - 1, h - 1, self.colors["border"])

    # ---- group boxes, separators, progress: flat --------------------------------------------
    def paint_group(self, c, w, h, text):
        col, f = self.colors, self.font("ui")
        d.clear(c)
        c.configure(bg=col["window"])
        top = f.metrics("linespace") // 2
        d.frame(c, 0, top, w - 1, h - 1, col["border"])
        if text:
            d.fill(c, 6, top, 6 + f.measure(text) + 5, top, col["window"])
            d.text(c, 9, top, text, f, col["fg"])

    def paint_separator(self, c, w, h, orient):
        Theme.paint_separator(self, c, w, h, orient)

    def paint_progress(self, c, w, h, fraction, indeterminate, phase):
        Theme.paint_progress(self, c, w, h, fraction, indeterminate, phase)
