"""Theme: Digital Research GEM on the Atari ST (TOS 1.x, 1985-1989).

Black-and-white windows on the green colour-monitor desktop: a menu bar
whose first title is "Desk", drop-down menus that are plain black-outlined
boxes with dashed separators, window title bars filled with a fine dither
behind the name (white when the window is inactive), a close box at the top
left, a diamond full box at the top right, arrow boxes and dithered sliders
on the scrollbars and a size box with a corner arrow.  Push buttons are
plain rectangles; the default (exit) button has a three-pixel border;
selected buttons and menu entries are inverted.  Uses an Atari ST system font
when installed, otherwise a monospaced Mac font.

Guesses: the exact green of the desktop, and the radio buttons (GEM dialogs
used inverting push buttons, not round radios: these are small squares).
"""

from .. import draw as d
from ..theme import APPLE, WinMetrics, register_theme
from .system6 import System6

BLACK, WHITE, GRAY = "#000000", "#ffffff", "#808080"
GREEN = "#00a000"

CLOSER = ["#########",
          "#.......#",
          "#.#...#.#",
          "#..#.#..#",
          "#...#...#",
          "#..#.#..#",
          "#.#...#.#",
          "#.......#",
          "#########"]
FULLER = ["....#....",
          "...#.#...",
          "..#...#..",
          ".#.....#.",
          "#.......#",
          ".#.....#.",
          "..#...#..",
          "...#.#...",
          "....#...."]
SIZER = ["........#",
         ".......##",
         "......#.#",
         ".....#..#",
         "....#...#",
         "...#....#",
         "..#.....#",
         ".#......#",
         "#########"]
FINE = ("#...", "..#.")            # the title-bar dither

_SYS = ("Atari ST 8x16 System Font", "Atari ST 8x8 System Font", "Monaco", "Menlo",
        "Courier New", "DejaVu Sans Mono")


@register_theme
class GEM(System6):
    name = "gem"
    year = 1985
    title = "Atari GEM"

    colors = dict(System6.colors, desktop=GREEN, trough=GRAY)
    fonts = dict(
        ui=(_SYS, 12, "normal"), title=(_SYS, 12, "normal"), menu=(_SYS, 12, "normal"),
        text=(_SYS, 12, "normal"), small=(_SYS, 10, "normal"),
    )
    scroll_thickness = scroll_arrow = 18
    scroll_overlap = 1
    scroll_minthumb = 16
    menu_shadow = 0
    grow_size = (18, 18)
    MARGIN = 2
    TITLE_H = 19

    # ---- windows ----------------------------------------------------------------
    def window_metrics(self, kind="document"):
        if kind == "document":
            return WinMetrics(1, self.TITLE_H + 1, 1, 1, 90, 30)
        if kind == "dialog":
            return WinMetrics(4, 4, 4, 4, 60, 30)
        return WinMetrics(1, 1, 1, 1, 20, 20)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w - 1, h - 1, BLACK)
        d.fill(c, 1, 1, w - 2, h - 2, WHITE)
        regions = {}
        if kind == "dialog":                     # alert / form: a double outline
            d.frame(c, 2, 2, w - 3, h - 3, BLACK)
            return regions
        if kind == "plain":
            return regions
        th = self.TITLE_H
        d.hline(c, 0, w - 1, th, BLACK)
        if active:
            d.tile(c, 1, 1, w - 2, th - 1, FINE, BLACK, WHITE)
        f = self.font("title")
        left, right = 1, w - 2
        for name, art, x, on in (("close", CLOSER, 1, closable), ("zoom", FULLER, w - th, zoomable)):
            if not (on and active):
                continue
            box = (x, 1, x + th - 2, th - 1)
            inv = pressed == name
            d.fill(c, *box, BLACK if inv else WHITE)
            d.vline(c, box[2] + 1 if name == "close" else box[0] - 1, 1, th - 1, BLACK)
            gw, gh = d.art_size(art)
            d.art(c, box[0] + (th - 1 - gw) // 2, 1 + (th - 1 - gh) // 2, art,
                  {"#": WHITE if inv else BLACK})
            regions[name] = box
            if name == "close":
                left = box[2] + 2
            else:
                right = box[0] - 2
        s = d.ellipsize(" %s " % title, f, max(0, right - left - 8))
        tw = f.measure(s)
        cx = (left + right) // 2
        d.fill(c, cx - tw // 2, 2, cx + tw // 2, th - 2, WHITE)
        d.text(c, cx, th // 2 + 1, s, f, BLACK, "center")
        regions["title"] = (1, 1, w - 2, th - 1)
        return regions

    def paint_grow(self, c, w, h, active):
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w - 1, h - 1, WHITE)
        d.hline(c, 0, w - 1, 0, BLACK)
        d.vline(c, 0, 0, h - 1, BLACK)
        if active:
            gw, gh = d.art_size(SIZER)
            d.art(c, (w - gw) // 2 + 1, (h - gh) // 2 + 1, SIZER, {"#": BLACK})

    def paint_desktop(self, c, w, h):
        d.clear(c)
        d.fill(c, 0, 0, w, h, GREEN)

    # ---- menus: "Desk" first, dashed separators, no shadow ----------------------------
    def format_accel(self, raw):
        if not raw:
            return ""
        return (raw.replace("Cmd+", "^").replace("Ctrl+", "^").replace("Shift+", "⇧")
                   .replace("Alt+", "Alt-"))

    def menubar_layout(self, labels):
        f, x, out = self.font("menu"), 4, []
        for s in labels:
            wd = f.measure("Desk" if s == APPLE else s)
            out.append((x, x + wd + 16))
            x += wd + 16
        return out

    def paint_menubar(self, c, w, h, labels, rects, active):
        f = self.font("menu")
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w, h - 2, WHITE)
        d.hline(c, 0, w, h - 1, BLACK)
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            on = i == active
            if on:
                d.fill(c, x1, 0, x2 - 1, h - 2, BLACK)
            d.text(c, (x1 + x2) // 2, (h - 1) // 2 + 1, "Desk" if s == APPLE else s, f,
                   WHITE if on else BLACK, "center")

    def paint_menu(self, c, lay, entries, highlight):
        f = self.font("menu")
        w, h = lay["width"], lay["height"]
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w - 1, h - 1, BLACK)
        d.fill(c, 1, 1, w - 2, h - 2, WHITE)
        dash = f.measure("-")
        for i, (e, (y1, y2)) in enumerate(zip(entries, lay["rows"])):
            my = (y1 + y2) // 2
            if e["type"] == "separator":
                d.text(c, 3, my, "-" * max(1, (w - 6) // max(1, dash)), f, GRAY)
                continue
            on = i == highlight and e["enabled"]
            if on:
                d.fill(c, 1, y1, w - 2, y2, BLACK)
            fg = WHITE if on else (BLACK if e["enabled"] else GRAY)
            if e["checked"]:
                d.text(c, 5, my, "✓" if e["type"] == "check" else "•", f, fg)
            d.text(c, 20, my, e["label"], f, fg)
            if e["type"] == "cascade":
                d.text(c, w - 6, my, "▶", self.font("small"), fg, "e")
            elif e["accel"]:
                d.text(c, w - 8, my, self.format_accel(e["accel"]), f, fg, "e")

    # ---- push buttons: square rectangles, 3px default border -----------------------------
    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        d.clear(c)
        c.configure(bg=WHITE)
        m = self.MARGIN
        ink = GRAY if disabled else BLACK
        x1, y1, x2, y2 = m, m, w - m - 1, h - m - 1
        if default and not disabled:
            x1, y1, x2, y2 = 0, 0, w - 1, h - 1
            d.frame(c, x1, y1, x2, y2, ink, width=3)
            x1, y1, x2, y2 = 3, 3, w - 4, h - 4
        else:
            d.frame(c, x1, y1, x2, y2, ink)
            x1, y1, x2, y2 = x1 + 1, y1 + 1, x2 - 1, y2 - 1
        d.fill(c, x1, y1, x2, y2, BLACK if pressed else WHITE)
        d.text(c, w // 2, h // 2, text, self.font("ui"), WHITE if pressed else ink, "center")

    def paint_toggle(self, c, w, h, text, kind, checked, pressed, disabled):
        if kind != "radio":
            return super().paint_toggle(c, w, h, text, kind, checked, pressed, disabled)
        d.clear(c)
        ink = GRAY if disabled else BLACK
        y = (h - 12) // 2
        d.frame(c, 0, y, 11, y + 11, ink, 2 if pressed else 1)
        if checked:
            d.fill(c, 3, y + 3, 8, y + 8, ink)
        d.text(c, 18, h // 2, text, self.font("ui"), ink)

    # ---- scrollbars: dithered slider track, outlined arrow boxes --------------------------
    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        super().paint_scrollbar(c, w, h, orient, lay, pressed, enabled, borders)
        if lay["thumb"] and enabled:                 # the slider is solid white
            x1, y1, x2, y2 = lay["thumb"]
            d.fill(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, BLACK if pressed == "thumb" else WHITE)

    def paint_icon(self, c, kind):
        if kind != "note":
            return super().paint_icon(c, kind)
        d.clear(c)
        c.configure(bg=WHITE)
        c.create_polygon(16, 1, 30, 16, 16, 30, 2, 16, fill=WHITE, outline=BLACK, width=2)
        c.create_text(16, 16, text="!", font=self.font("title"), fill=BLACK)
