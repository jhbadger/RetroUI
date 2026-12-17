"""Theme: BeOS R5 (2000).

The yellow title *tab*: a title bar only as wide as the title, sitting on top
of the window's left edge, with a square close box on its left and the
two-squares zoom box on its right (inactive windows get a grey tab).  Light
grey panels with crisp white / grey bevels, slightly rounded push buttons, a
dark "well" around the default button, the blue keyboard-focus underline,
blue X's in check boxes, a white sunken status bar with a blue fill, in-window
menu bars with the red-and-blue Be logo and the BeOS blue desktop.  Uses
Swis721 when installed (it shipped with BeOS), else Helvetica.

Guesses, not measured: the menu highlight grey, the check-box X colour and
the radio-dot colour.  The strip beside the tab is see-through on macOS and
Windows, so the tab stands up from the window like a real BeOS tab; on X11,
where Tk windows are always rectangular, it is filled with the desktop colour.
"""

from .. import draw as d
from ..theme import APPLE, Theme, WinMetrics, register_theme
from .bevel import SMALL_DOWN, SMALL_LEFT, SMALL_RIGHT, SMALL_UP, BevelTheme
from .tiger import mix

WHITE, BLACK = "#ffffff", "#000000"
PANEL = "#d8d8d8"
LIGHT = "#e8e8e8"
SHADE = "#989898"
DARK = "#6c6c6c"
YELLOW = "#ffcb00"
NAV = "#0000e5"               # keyboard-navigation blue
BAR_BLUE = "#3296ff"          # BStatusBar default fill
MENU_HI = "#a8a8a8"

CHECK_X = ["##.....##",
           ".##...##.",
           "..##.##..",
           "...###...",
           "..##.##..",
           ".##...##.",
           "##.....##"]

_SWISS = ("Swis721 BT", "Swiss 721", "Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans")


@register_theme
class BeOS(BevelTheme):
    name = "beos"
    year = 2000
    title = "BeOS"

    colors = dict(
        window=PANEL, fg=BLACK, field=WHITE, field_fg=BLACK,
        border=DARK, face=LIGHT, shade=SHADE, light=WHITE,
        accent=NAV, accent_fg=WHITE, disabled="#a0a0a0",
        desktop="#336698", trough="#b8b8b8", select="#b0b0b0", select_fg=BLACK,
    )
    fonts = dict(
        ui=(_SWISS, 12, "normal"), title=(_SWISS, 12, "bold"), menu=(_SWISS, 12, "normal"),
        text=(("Courier10 BT", "Courier New", "Menlo", "DejaVu Sans Mono", "Courier"),
              12, "normal"),
        small=(_SWISS, 10, "normal"),
        logo=(("Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans"), 13, "bold"),
    )
    raised_rings = ((WHITE, SHADE),)
    sunken_rings = ((SHADE, WHITE),)
    emboss_disabled = False
    btn_padx, btn_pady, btn_minw, btn_minh, btn_margin = 12, 4, 70, 22, 3
    bar_h = 20
    bar_pad = 8
    menu_row_min, menu_row_pad = 18, 4
    hl_fg = None
    scroll_thickness = scroll_arrow = 14
    scroll_minthumb = 16
    grow_size = None                        # windows resize from the frame corner
    progress_height = 16
    TAB_H = 21
    B = 5
    see_through_chrome = True

    # ---- native widgets -----------------------------------------------------------
    def native_options(self, kind):
        o = dict(Theme.native_options(self, kind))
        if kind in ("entry", "text", "listbox"):
            o.update(highlightbackground=SHADE, highlightcolor=NAV)
        return o

    # ---- windows ------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        B = self.B
        if kind == "document":
            return WinMetrics(B, self.TAB_H + B, B, B, 120, 30)
        if kind == "dialog":
            return WinMetrics(B, B, B, B, 60, 30)
        return WinMetrics(1, 1, 1, 1, 20, 20)

    def _tab_box(self, c, x, y, base, pressed):
        """13x13 gradient square used for the close and zoom boxes."""
        lo, hi = mix(base, BLACK, 0.18), mix(base, WHITE, 0.75)
        if pressed:
            lo, hi = hi, lo
        d.fill(c, x, y, x + 12, y + 12, mix(base, BLACK, 0.45))
        for k in range(11):                       # diagonal light-to-dark
            d.hline(c, x + 1, x + 11, y + 1 + k, mix(hi, lo, k / 10))
        d.hline(c, x + 1, x + 11, y + 1, mix(hi, WHITE, 0.4))
        d.vline(c, x + 1, y + 1, y + 11, mix(hi, WHITE, 0.4))

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        col, B, TH = self.colors, self.B, self.TAB_H
        d.clear(c)
        c.configure(bg=PANEL)
        regions = {}
        top = TH if kind == "document" else 0
        # the frame: dark outline, bevelled light grey border, dark inner line
        d.fill(c, 0, top, w - 1, h - 1, DARK)
        d.fill(c, 1, top + 1, w - 2, h - 2, LIGHT if active else PANEL)
        d.bevel(c, 1, top + 1, w - 2, h - 2, WHITE, SHADE)
        if kind == "plain":
            d.fill(c, 1, 1, w - 2, h - 2, PANEL)
            return regions
        d.frame(c, B - 1, top + B - 1, w - B, h - B, SHADE)
        d.fill(c, B, top + B, w - B - 1, h - B - 1, PANEL)
        if kind != "document":
            return regions
        # the yellow tab
        f = self.font("title")
        need = 8 + 13 + 9 + f.measure(title) + 9 + (13 + 7 if zoomable else 0)
        tw = max(70, min(w, need))
        # beside the tab: see-through where the window allows it (Windows' colour
        # key, or the "shape" mask on macOS), else the desktop colour
        d.fill(c, tw, 0, w - 1, TH - 1, getattr(c, "clear_bg", None) or col["desktop"])
        regions["shape"] = ((0, 0, tw - 1, TH), (0, TH, w - 1, h - 1))
        base = YELLOW if active else LIGHT
        d.fill(c, 0, 0, tw - 1, TH, DARK)
        d.fill(c, 1, 1, tw - 2, TH - 1, base)
        d.hline(c, 1, tw - 2, 1, mix(base, WHITE, 0.6))
        d.vline(c, 1, 1, TH - 1, mix(base, WHITE, 0.6))
        d.vline(c, tw - 2, 2, TH - 1, mix(base, BLACK, 0.2))
        by = (TH - 13) // 2 + 1
        x = 6
        if closable:
            self._tab_box(c, x, by, base, pressed == "close")
            regions["close"] = (x, by, x + 12, by + 12)
            x += 13 + 7
        right = tw - 7
        if zoomable:
            zx = right - 12
            # zoom: a small square behind a bigger one
            self._tab_box(c, zx, by, base, pressed == "zoom")
            d.frame(c, zx + 1, by + 1, zx + 7, by + 7, mix(base, BLACK, 0.45))
            d.frame(c, zx + 4, by + 4, zx + 11, by + 11, mix(base, BLACK, 0.45))
            d.fill(c, zx + 5, by + 5, zx + 10, by + 10, mix(base, WHITE, 0.4))
            regions["zoom"] = (zx, by, zx + 12, by + 12)
            right = zx - 6
        s = d.ellipsize(title, f, max(0, right - x))
        d.text(c, x + 2, TH // 2 + 1, s, f, BLACK if active else "#505050")
        regions["title"] = (0, 0, tw - 1, TH - 1)
        if resizable:                               # the resize corner of the frame
            d.fill(c, w - 16, h - B, w - 2, h - 2, SHADE)
            d.fill(c, w - B, h - 16, w - 2, h - 2, SHADE)
            d.hline(c, w - 16, w - 2, h - B, DARK)
            d.vline(c, w - B, h - 16, h - 2, DARK)
            regions["grow"] = (w - 16, h - 16, w - 1, h - 1)
        return regions

    def paint_desktop(self, c, w, h):
        d.clear(c)
        d.fill(c, 0, 0, w, h, self.colors["desktop"])

    # ---- menus: light grey with a darker-grey highlight, the Be logo --------------------
    def format_accel(self, raw):
        return raw.replace("Cmd+", "Alt+") if raw else ""

    def menubar_layout(self, labels):
        f, x, out = self.font("menu"), 2, []
        for s in labels:
            wd = self.font("logo").measure("Be") if s == APPLE else f.measure(s)
            out.append((x, x + wd + 2 * self.bar_pad))
            x += wd + 2 * self.bar_pad
        return out

    def _logo(self, c, x, y):
        f = self.font("logo")
        d.text(c, x, y, "B", f, "#1b3ba0")
        d.text(c, x + f.measure("B") - 1, y, "e", f, "#e3101e")

    def bar_edge(self, c, w, h):
        d.hline(c, 0, w, 0, WHITE)
        d.hline(c, 0, w, h - 2, SHADE)
        d.hline(c, 0, w, h - 1, DARK)

    def title_active(self, c, x1, y1, x2, y2):
        d.fill(c, x1, y1, x2, y2 + 2, MENU_HI)

    def paint_menubar(self, c, w, h, labels, rects, active):
        super().paint_menubar(c, w, h, [("" if s == APPLE else s) for s in labels], rects, active)
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            if s == APPLE:
                self._logo(c, x1 + self.bar_pad, (h - 2) // 2)

    def menu_frame(self, c, w, h):
        d.fill(c, 0, 0, w - 1, h - 1, DARK)
        d.fill(c, 1, 1, w - 2, h - 2, "#dbdbdb")
        d.bevel(c, 1, 1, w - 2, h - 2, WHITE, SHADE)

    def menu_highlight(self, c, x1, y1, x2, y2):
        d.fill(c, x1 + 1, y1, x2 - 1, y2, MENU_HI)
        d.hline(c, x1 + 1, x2 - 1, y1, "#8c8c8c")
        d.hline(c, x1 + 1, x2 - 1, y2, "#c8c8c8")

    # ---- buttons -------------------------------------------------------------------------
    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        d.clear(c)
        c.configure(bg=PANEL)
        m = self.btn_margin
        if default and not disabled:              # the sunken dark well
            d.round_box(c, 0, 0, w - 1, h - 1, 3, "#b0b0b0", SHADE)
            d.hline(c, 3, w - 4, h - 1, WHITE)
            d.vline(c, w - 1, 3, h - 4, WHITE)
        x1, y1, x2, y2 = m, m, w - m - 1, h - m - 1
        face = "#b8b8b8" if pressed else LIGHT
        d.round_box(c, x1, y1, x2, y2, 2, face, "#a0a0a0" if disabled else DARK)
        tl, br = (SHADE, LIGHT) if pressed else (WHITE, SHADE)
        d.hline(c, x1 + 2, x2 - 2, y1 + 1, tl)
        d.vline(c, x1 + 1, y1 + 2, y2 - 2, tl)
        d.hline(c, x1 + 2, x2 - 2, y2 - 1, br)
        d.vline(c, x2 - 1, y1 + 2, y2 - 2, br)
        f = self.font("ui")
        fg = "#a0a0a0" if disabled else BLACK
        d.text(c, w // 2, h // 2, text, f, fg, "center")
        if focused and not disabled:              # the blue focus underline
            tw = f.measure(text)
            uy = h // 2 + f.metrics("ascent") // 2 + 2
            d.hline(c, w // 2 - tw // 2, w // 2 + tw // 2, uy, NAV)
            d.hline(c, w // 2 - tw // 2, w // 2 + tw // 2, uy + 1, WHITE)

    # ---- check boxes and radio buttons ---------------------------------------------------
    def toggle_size(self, text, kind):
        f = self.font("ui")
        return 20 + f.measure(text) + 2, max(16, f.metrics("linespace") + 2)

    def check_indicator(self, c, x, y, checked, pressed, disabled):
        d.fill(c, x, y, x + 12, y + 12, LIGHT)
        d.bevel(c, x, y, x + 12, y + 12, SHADE, WHITE)
        d.frame(c, x + 1, y + 1, x + 11, y + 11, "#a0a0a0" if disabled else DARK)
        d.fill(c, x + 2, y + 2, x + 10, y + 10, SHADE if pressed else WHITE)
        if checked:
            d.art(c, x + 2, y + 3, CHECK_X, {"#": "#a0a0a0" if disabled else NAV})

    def radio_indicator(self, c, x, y, checked, pressed, disabled):
        d.disc(c, x, y, x + 12, y + 12, SHADE if pressed else WHITE,
               "#a0a0a0" if disabled else DARK)
        d.hline(c, x + 4, x + 8, y + 1, SHADE)
        d.vline(c, x + 1, y + 4, y + 8, SHADE)
        if checked:
            dot = "#a0a0a0" if disabled else "#303030"
            d.disc(c, x + 3, y + 3, x + 9, y + 9, dot)
            d.fill(c, x + 4, y + 4, x + 5, y + 5, mix(dot, WHITE, 0.6))

    # ---- scrollbars ------------------------------------------------------------------------
    def thumb_grip(self, c, box, orient):
        x1, y1, x2, y2 = box
        cx, cy = (x1 + x2) // 2, (y1 + y2) // 2
        for k in (-4, 0, 4):                        # three little raised knobs
            px, py = (cx - 1, cy + k - 1) if orient == "vertical" else (cx + k - 1, cy - 1)
            d.fill(c, px, py, px + 2, py + 2, SHADE)
            d.fill(c, px, py, px + 1, py + 1, WHITE)

    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        d.clear(c)
        c.configure(bg=PANEL)
        d.fill(c, 0, 0, w - 1, h - 1, "#b8b8b8" if enabled else PANEL)
        if enabled:
            tx1, ty1, tx2, ty2 = lay["track"]
            if orient == "vertical":
                d.vline(c, 1, ty1, ty2, "#a0a0a0")
            else:
                d.hline(c, tx1, tx2, 1, "#a0a0a0")
        if lay["thumb"] and enabled:
            x1, y1, x2, y2 = lay["thumb"]
            d.fill(c, x1, y1, x2, y2, DARK)
            d.fill(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, "#c8c8c8" if pressed == "thumb" else LIGHT)
            d.bevel(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, WHITE, SHADE)
            self.thumb_grip(c, lay["thumb"], orient)
        glyphs = (SMALL_UP, SMALL_DOWN) if orient == "vertical" else (SMALL_LEFT, SMALL_RIGHT)
        for part, rows in (("dec", glyphs[0]), ("inc", glyphs[1])):
            x1, y1, x2, y2 = lay[part]
            on = pressed == part and enabled
            d.fill(c, x1, y1, x2, y2, DARK)
            d.fill(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, "#b8b8b8" if on else LIGHT)
            d.bevel(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, SHADE if on else WHITE,
                    WHITE if on else SHADE)
            self._glyph(c, (x1, y1, x2, y2), rows, BLACK if enabled else "#a0a0a0")
        if "l" in borders:
            d.vline(c, 0, 0, h - 1, DARK)
        if "r" in borders:
            d.vline(c, w - 1, 0, h - 1, DARK)
        if "t" in borders:
            d.hline(c, 0, w - 1, 0, DARK)
        if "b" in borders:
            d.hline(c, 0, w - 1, h - 1, DARK)

    # ---- progress: BStatusBar ------------------------------------------------------------------
    def paint_progress(self, c, w, h, fraction, indeterminate, phase):
        d.clear(c)
        c.configure(bg=PANEL)
        d.fill(c, 0, 0, w - 1, h - 1, WHITE)
        d.bevel(c, 0, 0, w - 1, h - 1, SHADE, WHITE)
        d.frame(c, 1, 1, w - 2, h - 2, DARK)
        ix1, iy1, ix2, iy2 = 2, 2, w - 3, h - 3

        def bar(a, b):
            d.fill(c, a, iy1, b, iy2, BAR_BLUE)
            d.hline(c, a, b, iy1, mix(BAR_BLUE, WHITE, 0.5))
            d.hline(c, a, b, iy2, mix(BAR_BLUE, BLACK, 0.3))
        if indeterminate:
            import math
            bw = max(12, (ix2 - ix1) // 4)
            x = ix1 + int((ix2 - ix1 - bw) * (0.5 - 0.5 * math.cos(phase)))
            bar(x, x + bw - 1)
        else:
            n = int(round((ix2 - ix1 + 1) * max(0.0, min(1.0, fraction))))
            if n > 0:
                bar(ix1, ix1 + n - 1)

    def paint_icon(self, c, kind):
        d.clear(c)
        f = self.font("logo")
        if kind == "caution":
            c.create_polygon(16, 1, 31, 29, 1, 29, fill=YELLOW, outline=DARK, width=1)
            d.text(c, 16, 19, "!", f, BLACK, "center")
            return
        tint = "#3a6fc4" if kind == "note" else "#d02020"
        d.fill(c, 2, 2, 29, 29, DARK)
        d.fill(c, 3, 3, 28, 28, tint)
        d.bevel(c, 3, 3, 28, 28, mix(tint, WHITE, 0.5), mix(tint, BLACK, 0.3))
        d.text(c, 16, 16, "i" if kind == "note" else "×", f, WHITE, "center")
