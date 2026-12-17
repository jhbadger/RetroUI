"""Theme: Palm OS 3.x (PalmPilot / Palm III, 1997-98).

A 160x160 monochrome LCD look: a green-grey screen with near-black ink, a
black title strip with the form name in reversed type at the left (and the
close / zoom boxes at the right), pop-down menus with a hard drop shadow,
rounded push buttons (inverted while tapped, a heavy ring on the default one),
10-pixel square check boxes and round radio dots, and thin scrollbars with
arrow boxes at the ends and a solid thumb.  Alert dialogs get rounded corners.

Guesses: the LCD tint (it varied from unit to unit and with the backlight) and
the font, since the Palm system font isn't available.
"""

from .. import draw as d
from ..theme import Theme, WinMetrics, register_theme
from .bevel import CHECK7, SMALL_DOWN, SMALL_LEFT, SMALL_RIGHT, SMALL_UP
from .win31 import CHECK_X

LCD, INK, MID, PALE = "#c4d1ad", "#1b2014", "#7d8a68", "#dbe6c6"
_HELV = ("Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans")


@register_theme
class PalmOS(Theme):
    name = "palmos"
    year = 1998
    title = "Palm OS"
    shell_style = "root"

    colors = dict(
        window=LCD, fg=INK, field=PALE, field_fg=INK, border=INK, face=LCD,
        shade=MID, light=PALE, accent=INK, accent_fg=LCD, disabled=MID,
        desktop="#8c9878", trough="#aab796", select=INK, select_fg=LCD,
    )
    fonts = dict(
        ui=(_HELV, 11, "normal"), title=(_HELV, 11, "bold"), menu=(_HELV, 11, "normal"),
        text=(("Monaco", "Menlo", "Courier New", "DejaVu Sans Mono"), 11, "normal"),
        small=(_HELV, 9, "normal"),
    )
    TITLE_H = 16
    menu_shadow = 2
    scroll_thickness = scroll_arrow = 13
    scroll_minthumb = 10
    grow_size = (14, 14)
    progress_height = 12

    # ---- windows ------------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        if kind == "plain":
            return WinMetrics(1, 1, 1, 1, 20, 20)
        return WinMetrics(3, 3 + self.TITLE_H, 3, 3, 100, 40)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        T = self.TITLE_H
        d.clear(c)
        c.configure(bg=INK)
        if kind == "plain":
            d.fill(c, 0, 0, w - 1, h - 1, INK)
            d.fill(c, 1, 1, w - 2, h - 2, LCD)
            return {}
        regions = {}
        if kind == "dialog":                  # alerts: a double ring with rounded corners
            d.round_box(c, 0, 0, w - 1, h - 1, 7, INK, INK)
            d.round_box(c, 2, 2, w - 3, h - 3, 5, LCD, LCD)
        else:
            d.fill(c, 0, 0, w - 1, h - 1, INK)
            d.fill(c, 2, 2, w - 3, h - 3, LCD)
        x1, y1, x2, y2 = 3, 3, w - 4, 3 + T - 1
        if kind == "dialog":
            d.fill(c, x1, y1, x2, y2, INK)
        elif active:
            d.fill(c, 1, 1, w - 2, y2, INK)
        else:
            d.fill(c, 1, 1, w - 2, y2, MID)
        fg = LCD if (active or kind == "dialog") else INK
        right = x2 - 2
        mid = (y1 + y2) // 2
        if closable:
            box = (right - 11, mid - 6, right, mid + 5)
            inv = pressed == "close"
            d.fill(c, *box, LCD if inv else INK)
            d.frame(c, *box, LCD)
            d.art(c, box[0] + 2, box[1] + 2, CHECK_X, {"#": INK if inv else LCD})
            regions["close"] = box
            right = box[0] - 3
        if zoomable:
            box = (right - 11, mid - 6, right, mid + 5)
            inv = pressed == "zoom"
            d.fill(c, *box, LCD if inv else INK)
            d.frame(c, *box, LCD)
            d.frame(c, box[0] + 3, box[1] + 3, box[2] - 3, box[3] - 3, INK if inv else LCD)
            regions["zoom"] = box
            right = box[0] - 3
        f = self.font("title")
        d.text(c, x1 + 4, mid, d.ellipsize(title, f, max(0, right - x1 - 8)), f, fg, "w")
        regions["title"] = (x1, y1, right, y2)
        return regions

    def paint_desktop(self, c, w, h):
        d.clear(c)
        d.fill(c, 0, 0, w, h, self.colors["desktop"])

    # ---- menus: the stock layout plus a hard shadow ---------------------------------------
    def menubar_height(self):
        return 20

    def paint_menu(self, c, lay, entries, highlight):
        super().paint_menu(c, lay, entries, highlight)
        w, h = lay["width"], lay["height"]
        d.fill(c, w, 2, w + 1, h + 1, INK)
        d.fill(c, 2, h, w + 1, h + 1, INK)

    # ---- buttons --------------------------------------------------------------------------
    def button_size(self, text, min_width=0):
        f = self.font("ui")
        return (max(min_width, f.measure(text) + 18, 44) + 4,
                max(18, f.metrics("linespace") + 6) + 4)

    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        m = 2
        d.clear(c)
        ink = MID if disabled else INK
        x1, y1, x2, y2 = m, m, w - m - 1, h - m - 1
        if default and not disabled:
            d.round_box(c, x1 - 1, y1 - 1, x2 + 1, y2 + 1, 5, None, ink)
        d.round_box(c, x1, y1, x2, y2, 4, INK if pressed else LCD, ink)
        d.text(c, w // 2, h // 2, text, self.font("ui"), LCD if pressed else ink, "center")

    # ---- toggles ----------------------------------------------------------------------------
    def toggle_size(self, text, kind):
        f = self.font("ui")
        return 16 + f.measure(text) + 2, max(14, f.metrics("linespace") + 2)

    def paint_toggle(self, c, w, h, text, kind, checked, pressed, disabled):
        d.clear(c)
        ink = MID if disabled else INK
        y = (h - 10) // 2
        if kind == "radio":
            d.disc(c, 0, y, 9, y + 9, INK if pressed else PALE, ink)
            if checked:
                d.disc(c, 3, y + 3, 6, y + 6, LCD if pressed else ink)
        else:
            d.fill(c, 0, y, 9, y + 9, ink)
            d.fill(c, 1, y + 1, 8, y + 8, INK if pressed else PALE)
            if checked:
                d.art(c, 2, y + 2, CHECK7, {"#": LCD if pressed else ink})
        d.text(c, 16, h // 2, text, self.font("ui"), ink)

    # ---- scrollbar: arrow boxes, a thin track and a solid thumb ---------------------------
    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        d.clear(c)
        c.configure(bg=LCD)
        vert = orient == "vertical"
        d.fill(c, 0, 0, w - 1, h - 1, LCD)
        x1, y1, x2, y2 = lay["track"]
        if vert:                                  # a thin dotted track
            d.vline(c, w // 2, y1, y2, MID)
        else:
            d.hline(c, x1, x2, h // 2, MID)
        if lay["thumb"]:
            tx1, ty1, tx2, ty2 = lay["thumb"]
            if vert:
                tx1, tx2 = tx1 + 2, tx2 - 2
            else:
                ty1, ty2 = ty1 + 2, ty2 - 2
            d.fill(c, tx1, ty1, tx2, ty2, MID if pressed == "thumb" else INK)
        glyphs = (SMALL_UP, SMALL_DOWN) if vert else (SMALL_LEFT, SMALL_RIGHT)
        for part, rows in (("dec", glyphs[0]), ("inc", glyphs[1])):
            bx1, by1, bx2, by2 = lay[part]
            inv = pressed == part
            d.fill(c, bx1, by1, bx2, by2, INK if inv else LCD)
            d.frame(c, bx1, by1, bx2, by2, INK)
            gw, gh = d.art_size(rows)
            d.art(c, bx1 + (bx2 - bx1 + 1 - gw) // 2, by1 + (by2 - by1 + 1 - gh) // 2, rows,
                  {"#": LCD if inv else (INK if enabled else MID)})

    # ---- alert icons -------------------------------------------------------------------------
    def paint_icon(self, c, kind):
        d.clear(c)
        c.configure(bg=LCD)
        d.disc(c, 1, 1, 30, 30, PALE, INK)
        d.disc(c, 3, 3, 28, 28, None, INK)
        c.create_text(16, 16, text={"note": "i", "caution": "!", "stop": "×"}[kind], fill=INK,
                      font=self.font("title"))
