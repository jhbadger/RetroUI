"""Theme: Turbo Vision (Borland's text-mode UI library: Turbo Pascal 6/7, Borland
C++ 3.1, ~1990-92), drawn as if on a VGA text screen.

Everything is built on an 8x16 character grid in a monospaced font: a
blue desktop with a shaded dot pattern, a grey menu bar whose selected title
is green, windows in blue with a *double-line* white frame when active
(single-line grey when not), a green [■] close box at the top left and a [↑]
zoom box at the top right, a dark drop shadow, green push buttons with a
shadow, "[X]" check boxes and "(•)" radio buttons, cyan input fields and
scrollbars of shaded troughs with a solid thumb.

Guesses: the proportions of the shadows (the real ones are a character cell
wide) and the use of one colour scheme for both dialogs and document windows
(Turbo Vision shipped separate blue, cyan and grey window palettes).
"""

from .. import draw as d
from ..theme import APPLE, Theme, WinMetrics, register_theme
from .bevel import SMALL_DOWN, SMALL_LEFT, SMALL_RIGHT, SMALL_UP

BLUE, CYAN, GREEN, GREY = "#0000aa", "#00aaaa", "#00aa00", "#aaaaaa"
WHITE, BLACK, DGREY, SHADOW = "#ffffff", "#000000", "#555555", "#000055"
BRCYAN = "#55ffff"
_MONO = ("Perfect DOS VGA 437", "Px437 IBM VGA 8x16", "Less Perfect DOS VGA", "Menlo",
         "Consolas", "DejaVu Sans Mono", "Courier New")
DESKTOP_DOTS = ("#...", "....", "..#.", "....")
TROUGH = ("#.", ".#")


@register_theme
class TurboVision(Theme):
    name = "turbovision"
    year = 1990
    title = "Turbo Vision"
    shell_style = "root"

    colors = dict(
        window=BLUE, fg=WHITE, field=CYAN, field_fg=BLACK, border=WHITE, face=GREY,
        shade=CYAN, light=WHITE, accent=GREEN, accent_fg=BLACK, disabled="#6666cc",
        desktop=BLUE, trough=BLUE, select=GREY, select_fg=BLACK,
    )
    fonts = dict(
        ui=(_MONO, 13, "normal"), title=(_MONO, 13, "normal"), menu=(_MONO, 13, "normal"),
        text=(_MONO, 13, "normal"), small=(_MONO, 11, "normal"),
    )
    menu_shadow = 8
    scroll_thickness = scroll_arrow = 16
    scroll_minthumb = 8
    grow_size = None
    progress_height = 16
    SH = 8                                # shadow thickness

    # ---- windows -----------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        if kind == "plain":
            return WinMetrics(1, 1, 1, 1, 20, 20)
        return WinMetrics(8, 16, 8 + self.SH, 16 + self.SH, 120, 48)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        col, sh = self.colors, self.SH
        d.clear(c)
        c.configure(bg=BLUE)
        if kind == "plain":
            d.fill(c, 0, 0, w - 1, h - 1, BLUE)
            d.frame(c, 0, 0, w - 1, h - 1, GREY)
            return {}
        regions = {}
        fx2, fy2 = w - sh - 1, h - sh - 1                  # the frame box, shadow excluded
        d.fill(c, fx2 + 1, sh, w - 1, h - 1, SHADOW)        # drop shadow
        d.fill(c, sh, fy2 + 1, w - 1, h - 1, SHADOW)
        d.fill(c, 0, 0, fx2, fy2, col["window"])
        ink = WHITE if active else GREY
        d.frame(c, 2, 6, fx2 - 2, fy2 - 6, ink)             # outer line
        if active:                                          # ... and the inner one
            d.frame(c, 5, 9, fx2 - 5, fy2 - 9, ink)
        mono = self.font("text")
        tw = mono.measure("[■]") + 2
        left, right = 10, fx2 - 10
        if closable:
            box = (10, 2, 10 + tw, 13)
            d.fill(c, *box, col["window"])
            d.text(c, box[0] + tw // 2, 8, "[■]", mono,
                   WHITE if pressed == "close" else (GREEN if active else GREY), "center")
            regions["close"] = (box[0], 0, box[2], 15)
            left = box[2] + 4
        if zoomable:
            box = (fx2 - 10 - tw, 2, fx2 - 10, 13)
            d.fill(c, *box, col["window"])
            d.text(c, box[0] + tw // 2, 8, "[↑]", mono,
                   WHITE if pressed == "zoom" else (GREEN if active else GREY), "center")
            regions["zoom"] = (box[0], 0, box[2], 15)
            right = box[0] - 4
        f = self.font("title")
        s = d.ellipsize(title, f, max(0, right - left - 16))
        if s:
            cx = (left + right) // 2
            half = f.measure(s) // 2 + 6
            d.fill(c, cx - half, 4, cx + half, 11, col["window"])
            d.text(c, cx, 8, s, f, WHITE if active else GREY, "center")
        regions["title"] = (left, 0, right, 15)
        if resizable:                                       # the green ─┘ resize corner
            if active:
                d.hline(c, fx2 - 12, fx2 - 2, fy2 - 6, GREEN)
                d.vline(c, fx2 - 2, fy2 - 12, fy2 - 6, GREEN)
            regions["grow"] = (fx2 - 18, fy2 - 18, fx2, fy2)
        return regions

    def paint_desktop(self, c, w, h):
        d.clear(c)
        d.tile(c, 0, 0, w, h, DESKTOP_DOTS, GREY, BLUE)

    # ---- menus ---------------------------------------------------------------------------
    def menubar_height(self):
        return 20

    def paint_menubar(self, c, w, h, labels, rects, active):
        f = self.font("menu")
        d.clear(c)
        c.configure(bg=GREY)
        d.fill(c, 0, 0, w, h - 1, GREY)
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            if i == active:
                d.fill(c, x1, 0, x2 - 1, h - 1, GREEN)
            d.text(c, (x1 + x2) // 2, h // 2, "≡" if s == APPLE else s, f, BLACK, "center")

    def paint_menu(self, c, lay, entries, highlight):
        super().paint_menu(c, lay, entries, highlight)
        w, h, sh = lay["width"], lay["height"], self.SH
        d.fill(c, w, sh, w + sh - 1, h + sh - 1, SHADOW)
        d.fill(c, sh, h, w + sh - 1, h + sh - 1, SHADOW)

    def format_accel(self, raw):
        return raw.replace("Cmd+", "Ctrl-").replace("Ctrl+", "Ctrl-") if raw else ""

    # ---- buttons: green with a shadow -----------------------------------------------------
    def button_size(self, text, min_width=0):
        f = self.font("ui")
        return (max(min_width, f.measure(text) + 24, 72) + 3,
                max(24, f.metrics("linespace") + 8) + 3)

    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        d.clear(c)
        sh = 3
        face = GREY if disabled else GREEN
        fg = DGREY if disabled else (WHITE if default else BLACK)
        if pressed:
            x1, y1, x2, y2 = sh, sh, w - 1, h - 1
        else:
            x1, y1, x2, y2 = 0, 0, w - sh - 1, h - sh - 1
            d.fill(c, x1 + sh, y1 + sh, w - 1, h - 1, SHADOW)
        d.fill(c, x1, y1, x2, y2, face)
        d.text(c, (x1 + x2) // 2 + 1, (y1 + y2) // 2 + 1, text, self.font("ui"), fg, "center")

    # ---- toggles: [X] and (•) ------------------------------------------------------------------
    def toggle_size(self, text, kind):
        m, f = self.font("text"), self.font("ui")
        return m.measure("[X] ") + f.measure(text) + 2, max(16, f.metrics("linespace") + 2)

    def paint_toggle(self, c, w, h, text, kind, checked, pressed, disabled):
        d.clear(c)
        m = self.font("text")
        fg = self.colors["disabled"] if disabled else self.colors["fg"]
        mark = BRCYAN if not disabled else fg
        if kind == "radio":
            s = "(•)" if checked else "( )"
        else:
            s = "[X]" if checked else "[ ]"
        d.text(c, 0, h // 2, s, m, WHITE if pressed else mark)
        d.text(c, m.measure("[X] "), h // 2, text, self.font("ui"), fg)

    # ---- scrollbars: shaded trough, grey arrow cells, a solid thumb -----------------------------
    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        d.clear(c)
        c.configure(bg=BLUE)
        x1, y1, x2, y2 = lay["track"]
        d.tile(c, x1, y1, x2 - x1 + 1, y2 - y1 + 1, TROUGH, CYAN, BLUE)
        if lay["thumb"]:
            tx1, ty1, tx2, ty2 = lay["thumb"]
            d.fill(c, tx1, ty1, tx2, ty2, GREEN if pressed == "thumb" else CYAN)
        glyphs = ((SMALL_UP, SMALL_DOWN) if orient == "vertical" else (SMALL_LEFT, SMALL_RIGHT))
        for part, rows in (("dec", glyphs[0]), ("inc", glyphs[1])):
            bx1, by1, bx2, by2 = lay[part]
            d.fill(c, bx1, by1, bx2, by2, GREEN if pressed == part else GREY)
            gw, gh = d.art_size(rows)
            d.art(c, bx1 + (bx2 - bx1 + 1 - gw) // 2, by1 + (by2 - by1 + 1 - gh) // 2, rows,
                  {"#": BLACK if enabled else DGREY})

    # ---- progress: shaded trough, solid cyan fill ------------------------------------------
    def paint_progress(self, c, w, h, fraction, indeterminate, phase):
        import math
        d.clear(c)
        c.configure(bg=BLUE)
        d.tile(c, 0, 0, w, h, TROUGH, CYAN, BLUE)
        if indeterminate:
            bw = max(12, w // 4)
            x = int((w - bw) * (0.5 - 0.5 * math.cos(phase)))
            d.fill(c, x, 0, x + bw - 1, h - 1, CYAN)
        else:
            n = int(round(w * max(0.0, min(1.0, fraction))))
            d.fill(c, 0, 0, n - 1, h - 1, CYAN)
