"""Theme: Windows XP "Luna" (blue colour scheme, 2001).

Rounded royal-blue title bars with a glossy vertical gradient, white bold
Trebuchet titles with a drop shadow, a red-orange close button and blue
minimise / maximise buttons outlined in white, a thin blue frame, beige
("#ece9d8") dialogs, softly rounded push buttons with a blue inner ring on the
default button, green check marks and radio dots, pale blue scrollbars,
segmented green progress bars, flat white menus with a blue highlight and the
rolling green hills and blue sky of the default wallpaper.

The gradients are rasterised with the anti-aliased ``shape`` helper of the
Tiger theme.  Colour stops are eyeballed from memory, not sampled.
"""

import math

from .. import draw as d
from ..theme import APPLE, Theme, WinMetrics, register_theme
from .tiger import canvas_bg, flat, mix, shape

WHITE, BLACK = "#ffffff", "#000000"
BEIGE = "#ece9d8"
SEL = "#316ac5"
EDGE = "#003c74"              # push-button outline
FIELD_EDGE = "#7f9db9"
GREEN = "#21a121"

# title bar gradient stops (position, colour), active and inactive
TITLE_ON = ((0.0, "#3d95ff"), (0.10, "#0a6af3"), (0.22, "#0058ee"), (0.55, "#0055ea"),
            (0.85, "#0050e2"), (1.0, "#003dd0"))
TITLE_OFF = ((0.0, "#b4c8f6"), (0.10, "#9db9eb"), (0.22, "#8eaae8"), (0.55, "#7b9de5"),
             (0.85, "#7896df"), (1.0, "#6a84cf"))

CHECK = ["......#",
         ".....##",
         "#...###",
         "##.###.",
         "#####..",
         ".###...",
         "..#...."]
X_GLYPH = ["##....##",
           "###..###",
           ".######.",
           "..####..",
           "..####..",
           ".######.",
           "###..###",
           "##....##"]
MAX_GLYPH = ["#########",
             "#########",
             "#.......#",
             "#.......#",
             "#.......#",
             "#.......#",
             "#.......#",
             "#########"]
MIN_GLYPH = ["######",
             "######"]
CHEVRON_UP = ["...#...",
              "..###..",
              ".##.##.",
              "##...##"]
CHEVRON_RIGHT = d.rotate_cw(CHEVRON_UP)
CHEVRON_DOWN = d.rotate_cw(CHEVRON_RIGHT)
CHEVRON_LEFT = d.rotate_cw(CHEVRON_DOWN)
SUBMENU = ["#...", "##..", "###.", "####", "###.", "##..", "#..."]
# top-left corner of the title bar: x = behind the window, o = half, b = blue
CORNER = ["xxxxob",
          "xxob..",
          "xob...",
          "xb....",
          "ob....",
          "b....."]

_TAHOMA = ("Tahoma", "Verdana", "Segoe UI", "Helvetica Neue", "Helvetica", "Arial",
           "DejaVu Sans")
_TREBUCHET = ("Trebuchet MS", "Tahoma", "Verdana", "Helvetica Neue", "Helvetica", "Arial",
              "DejaVu Sans")


def ramp(stops):
    """Colour function t -> colour through piecewise-linear ``stops``."""
    def f(t):
        for (t0, c0), (t1, c1) in zip(stops, stops[1:]):
            if t <= t1:
                return mix(c0, c1, (t - t0) / max(1e-6, t1 - t0))
        return stops[-1][1]
    return f


def vgrad(c, x1, y1, x2, y2, fn):
    for y in range(y1, y2 + 1):
        d.hline(c, x1, x2, y, fn((y - y1) / max(1, y2 - y1)))


@register_theme
class Luna(Theme):
    name = "luna"
    year = 2001
    title = "Windows XP"

    colors = dict(
        window=BEIGE, fg=BLACK, field=WHITE, field_fg=BLACK,
        border=EDGE, face=BEIGE, shade="#aca899", light=WHITE,
        accent=SEL, accent_fg=WHITE, disabled="#aca899",
        desktop="#3a6ea5", trough="#f4f3ee", select=SEL, select_fg=WHITE,
        frame="#0055ea", frame_off="#7b9de5", menu=WHITE,
    )
    fonts = dict(
        ui=(_TAHOMA, 11, "normal"), title=(_TREBUCHET, 13, "bold"),
        menu=(_TAHOMA, 11, "normal"),
        text=(("Lucida Console", "Consolas", "Courier New", "Menlo", "DejaVu Sans Mono"),
              12, "normal"),
        small=(_TAHOMA, 10, "normal"), group=(_TAHOMA, 11, "normal"),
        icon=(_TREBUCHET, 20, "bold"),
    )
    scroll_thickness = scroll_arrow = 17
    scroll_minthumb = 14
    grow_size = (13, 13)
    progress_height = 16
    B = 4                         # frame thickness
    TH = 29                       # title bar height (frame top included)

    # ---- native widgets -------------------------------------------------------
    def native_options(self, kind):
        o = dict(super().native_options(kind))
        if kind in ("entry", "text", "listbox"):
            o.update(highlightbackground=FIELD_EDGE, highlightcolor=FIELD_EDGE)
        return o

    # ---- windows ----------------------------------------------------------------
    def window_metrics(self, kind="document"):
        if kind == "plain":
            return WinMetrics(1, 1, 1, 1, 20, 20)
        return WinMetrics(self.B, self.TH + 1, self.B, self.B, 140, 30)

    def _cap_button(self, c, box, kind, pressed, active):
        x1, y1, x2, y2 = box
        bg = canvas_bg(c, BEIGE)
        if kind == "close":
            base = "#e0532c" if active else "#d7a6a0"
            top, bot = mix(base, WHITE, 0.45), mix(base, BLACK, 0.12)
        else:
            base = "#2663e0" if active else "#8ea5e0"
            top, bot = mix(base, WHITE, 0.40), mix(base, BLACK, 0.10)
        if pressed:
            top, bot = mix(bot, BLACK, 0.15), mix(top, BLACK, 0.15)
        fn = ramp(((0.0, top), (0.45, mix(top, bot, 0.6)), (1.0, bot)))
        shape(c, x1, y1, x2, y2, 3, fn, WHITE if active else "#dce4f6", bg)
        glyph = {"close": X_GLYPH, "zoom": MAX_GLYPH, "minimize": MIN_GLYPH}[kind]
        gw, gh = d.art_size(glyph)
        gx = x1 + (x2 - x1 + 1 - gw) // 2
        gy = y1 + (y2 - y1 + 1 - gh) // 2 + (4 if kind == "minimize" else 0)
        if kind == "minimize":
            gx -= 3
        d.art(c, gx, gy, glyph, {"#": WHITE})

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        col, B, TH = self.colors, self.B, self.TH
        d.clear(c)
        regions = {}
        if kind == "plain":
            c.configure(bg=BEIGE)
            d.frame(c, 0, 0, w - 1, h - 1, "#7b9de5")
            return regions
        frame = col["frame" if active else "frame_off"]
        c.configure(bg=frame)
        # side and bottom frame: dark outer line, main blue, lighter inner line
        d.frame(c, 0, 0, w - 1, h - 1, mix(frame, BLACK, 0.25))
        d.frame(c, 1, 1, w - 2, h - 2, frame, width=B - 2)
        d.frame(c, B - 1, TH, w - B, h - B, mix(frame, WHITE, 0.12))
        d.fill(c, B, TH + 1, w - B - 1, h - B - 1, BEIGE)
        # the title bar
        vgrad(c, 0, 0, w - 1, TH, ramp(TITLE_ON if active else TITLE_OFF))
        d.vline(c, 0, 0, TH, mix(frame, BLACK, 0.25))
        d.vline(c, w - 1, 0, TH, mix(frame, BLACK, 0.25))
        pal = {"x": col["desktop"], "o": mix(col["desktop"], frame, 0.5),
               "b": mix(TITLE_ON[1][1] if active else TITLE_OFF[1][1], WHITE, 0.2)}
        d.art(c, 0, 0, CORNER, pal)
        d.art(c, w - 6, 0, [r[::-1] for r in CORNER], pal)
        # caption buttons, right to left
        bs, by = 21, (TH - 21) // 2 + 1
        x2 = w - 6
        buttons = []
        if closable:
            buttons.append("close")
        if zoomable:
            buttons += ["zoom", "minimize"]
        for name in buttons:
            box = (x2 - bs + 1, by, x2, by + bs - 1)
            self._cap_button(c, box, name, pressed == name, active)
            if name in ("close", "zoom"):
                regions[name] = box
            x2 -= bs + (4 if name == "close" else 2)
        # bold white title with a dark drop shadow
        f = self.font("title")
        s = d.ellipsize(title, f, max(0, x2 - 14))
        ty = TH // 2 + 1
        if active:
            d.text(c, 9, ty + 1, s, f, "#0a1883")
        d.text(c, 8, ty, s, f, WHITE if active else "#d8e4f8")
        regions["title"] = (0, 0, x2, TH - 1)
        if resizable:
            regions["grow"] = (w - 12, h - 12, w - 1, h - 1)
        return regions

    def paint_grow(self, c, w, h, active):
        d.clear(c)
        c.configure(bg=BEIGE)
        d.fill(c, 0, 0, w - 1, h - 1, BEIGE)
        for i in range(3):                       # the triangle of grip dots
            for j in range(3 - i):
                x, y = w - 4 - 4 * i, h - 4 - 4 * j
                d.fill(c, x, y, x + 1, y + 1, WHITE)
                d.fill(c, x - 1, y - 1, x, y, "#c1bdac")

    def paint_desktop(self, c, w, h):
        """Blue sky, a few soft clouds and rolling green hills."""
        d.clear(c)
        horizon = int(h * 0.62)
        step = 4
        for y in range(0, horizon + 60, step):
            t = y / max(1, horizon)
            d.fill(c, 0, y, w - 1, y + step - 1,
                   mix("#1d5cc6", "#a8cdf0", min(1.0, t) ** 1.3))
        for cx, cy, rw, rh in ((0.18, 0.16, 0.16, 0.05), (0.26, 0.19, 0.12, 0.04),
                               (0.62, 0.10, 0.20, 0.05), (0.72, 0.14, 0.12, 0.04),
                               (0.45, 0.30, 0.10, 0.03)):
            sky = mix("#1d5cc6", "#a8cdf0", (cy * h / max(1, horizon)) ** 1.3)
            x1, y1 = int((cx - rw / 2) * w), int((cy - rh / 2) * h)
            x2, y2 = int((cx + rw / 2) * w), int((cy + rh / 2) * h)
            d.disc(c, x1, y1, x2, y2, mix(sky, WHITE, 0.45))
            d.disc(c, x1 + (x2 - x1) // 5, y1 + 2, x2 - (x2 - x1) // 4, y2 - 3,
                   mix(sky, WHITE, 0.7))
        sw = 4
        for x in range(0, w, sw):
            u = x / max(1, w - 1)
            top = int(horizon - h * (0.07 * math.sin(u * math.pi * 1.15 + 0.2)
                                     + 0.025 * math.sin(u * 7.0)))
            lit = 0.5 + 0.5 * math.cos((u - 0.35) * math.pi * 1.4)
            crest = mix("#4e9a2a", "#8fcf45", lit)
            d.fill(c, x, top, x + sw - 1, top + 10, crest)
            d.fill(c, x, top + 11, x + sw - 1, top + 40, mix(crest, "#3c8a1e", 0.5))
            d.fill(c, x, top + 41, x + sw - 1, h - 1, mix("#3c8a1e", "#2d6d14", u * 0.6))

    # ---- menus --------------------------------------------------------------------
    def menubar_height(self):
        return 20

    def menubar_layout(self, labels):
        f, x, out = self.font("menu"), 2, []
        for s in labels:
            wd = 12 if s == APPLE else f.measure(s)
            out.append((x, x + wd + 14))
            x += wd + 14
        return out

    def _flag(self, c, x, y, mono=None):
        for (dx, dy), colr in (((0, 0), "#f25022"), ((6, 0), "#7fba00"),
                               ((0, 6), "#00a4ef"), ((6, 6), "#ffb900")):
            d.fill(c, x + dx, y + dy, x + dx + 4, y + dy + 4, mono or colr)

    def paint_menubar(self, c, w, h, labels, rects, active):
        f = self.font("menu")
        d.clear(c)
        c.configure(bg=BEIGE)
        d.fill(c, 0, 0, w, h - 1, BEIGE)
        d.hline(c, 0, w, h - 1, "#d8d2bd")
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            on = i == active
            if on:
                d.fill(c, x1, 0, x2 - 1, h - 2, SEL)
            if s == APPLE:
                self._flag(c, (x1 + x2) // 2 - 5, h // 2 - 6)
            else:
                d.text(c, (x1 + x2) // 2, (h - 1) // 2, s, f, WHITE if on else BLACK, "center")

    def menu_layout(self, entries):
        f = self.font("menu")
        rh = max(17, f.metrics("linespace") + 5)
        rows, y, lw, aw = [], 3, 0, 0
        for e in entries:
            if e["type"] == "separator":
                rows.append((y, y + 8))
                y += 9
                continue
            rows.append((y, y + rh - 1))
            y += rh
            lw = max(lw, f.measure(e["label"]))
            aw = max(aw, f.measure(self.format_accel(e.get("accel", ""))))
        width = 24 + lw + (28 + aw if aw else 0) + 22
        return dict(width=width, height=y + 3, rows=rows)

    def paint_menu(self, c, lay, entries, highlight):
        f = self.font("menu")
        w, h = lay["width"], lay["height"]
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w - 1, h - 1, "#aca899")
        d.fill(c, 1, 1, w - 2, h - 2, WHITE)
        for i, (e, (y1, y2)) in enumerate(zip(entries, lay["rows"])):
            if e["type"] == "separator":
                d.hline(c, 2, w - 3, (y1 + y2) // 2, "#aca899")
                continue
            on = i == highlight and e["enabled"]
            if on:
                d.fill(c, 2, y1, w - 3, y2, SEL)
            fg = WHITE if on else (BLACK if e["enabled"] else "#aca899")
            my = (y1 + y2) // 2
            if e["checked"]:
                if e["type"] == "radio":
                    d.disc(c, 8, my - 3, 13, my + 2, fg)
                else:
                    d.art(c, 7, my - 3, CHECK, {"#": fg})
            d.text(c, 22, my, e["label"], f, fg)
            if e["type"] == "cascade":
                d.art(c, w - 12, my - 3, SUBMENU, {"#": fg})
            elif e.get("accel"):
                d.text(c, w - 16, my, self.format_accel(e["accel"]), f, fg, "e")

    # ---- push buttons ---------------------------------------------------------------
    def button_size(self, text, min_width=0):
        f = self.font("ui")
        return max(min_width, f.measure(text) + 24, 75), max(23, f.metrics("linespace") + 9)

    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        bg = canvas_bg(c, BEIGE)
        d.clear(c)
        x1, y1, x2, y2 = 0, 0, w - 1, h - 1
        if disabled:
            shape(c, x1, y1, x2, y2, 3, flat("#f5f4ea"), "#c9c7ba", bg)
        elif pressed:
            fn = ramp(((0.0, "#cdcac3"), (0.2, "#e3e2da"), (1.0, "#f2f1eb")))
            shape(c, x1, y1, x2, y2, 3, fn, EDGE, bg)
        else:
            fn = ramp(((0.0, WHITE), (0.15, "#fcfcfb"), (0.75, "#f0f0ea"),
                       (0.9, "#e3e0d6"), (1.0, "#d6d0c5")))
            shape(c, x1, y1, x2, y2, 3, fn, EDGE, bg)
            if default or focused:                 # the blue inner ring
                for k, colr in ((1, "#cee7ff"), (2, "#bcd4f6")):
                    d.hline(c, x1 + 2, x2 - 2, y1 + k, colr if k == 1 else "#aecff7")
                d.vline(c, x1 + 1, y1 + 2, y2 - 2, "#a9caf7")
                d.vline(c, x1 + 2, y1 + 2, y2 - 2, "#8db2f0")
                d.vline(c, x2 - 1, y1 + 2, y2 - 2, "#7a9eed")
                d.vline(c, x2 - 2, y1 + 2, y2 - 2, "#8db2f0")
                d.hline(c, x1 + 2, x2 - 2, y2 - 1, "#6982ee")
                d.hline(c, x1 + 2, x2 - 2, y2 - 2, "#89adf0")
        fg = "#aca899" if disabled else BLACK
        off = 1 if pressed else 0
        d.text(c, w // 2 + off, h // 2 + off, text, self.font("ui"), fg, "center")

    # ---- check boxes and radio buttons ------------------------------------------------
    def toggle_size(self, text, kind):
        f = self.font("ui")
        return 13 + 6 + f.measure(text) + 2, max(15, f.metrics("linespace") + 2)

    def paint_toggle(self, c, w, h, text, kind, checked, pressed, disabled):
        bg = canvas_bg(c, BEIGE)
        d.clear(c)
        y = (h - 13) // 2
        edge = "#cac8bb" if disabled else "#1c5180"
        if disabled:
            fn = flat(WHITE)
        elif pressed:
            fn = ramp(((0.0, "#b0b0a7"), (1.0, "#e3e1d4")))
        else:
            fn = ramp(((0.0, "#dcdcd7"), (0.5, "#f4f4f1"), (1.0, WHITE)))
        mark = "#cac8bb" if disabled else GREEN
        if kind == "radio":
            shape(c, 0, y, 12, y + 12, 6.5, fn, edge, bg)
            if checked:
                dot = ramp(((0.0, "#a0e58c"), (1.0, "#1d9e1d"))) if not disabled else flat(mark)
                shape(c, 4, y + 4, 8, y + 8, 2.5, dot, mix(mark, BLACK, 0.1), WHITE)
        else:
            d.fill(c, 0, y, 12, y + 12, edge)
            vgrad(c, 1, y + 1, 11, y + 11, fn)
            if checked:
                d.art(c, 3, y + 3, CHECK, {"#": mark})
        d.text(c, 19, h // 2, text, self.font("ui"), "#aca899" if disabled else BLACK)

    # ---- scrollbars: pale blue thumb and arrow buttons ------------------------------------
    def _blue_box(self, c, box, pressed, across, bg):
        x1, y1, x2, y2 = box
        if pressed:
            fn = ramp(((0.0, "#a7bff5"), (1.0, "#89a6ee")))
        else:
            fn = ramp(((0.0, "#dfe8fd"), (0.5, "#c8d7fb"), (1.0, "#b6c9f6")))
        shape(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, 2, fn, "#99b0e6", bg, axis=across)

    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        d.clear(c)
        vert = orient == "vertical"
        across = "x" if vert else "y"
        bg = "#f4f3ee"
        c.configure(bg=bg)
        T = w if vert else h
        for k in range(T):                       # the light trough, darker at its edges
            col = mix("#eeede5", "#fefefb", math.sin(k / max(1, T - 1) * math.pi) ** 0.5)
            if vert:
                d.vline(c, k, 0, h - 1, col)
            else:
                d.hline(c, 0, w - 1, k, col)
        if lay["thumb"] and enabled:
            x1, y1, x2, y2 = lay["thumb"]
            self._blue_box(c, lay["thumb"], pressed == "thumb", across, bg)
            cx, cy = (x1 + x2) // 2, (y1 + y2) // 2
            if (y2 - y1 if vert else x2 - x1) > 14:
                for k in (-4, -2, 0, 2):               # grip lines
                    if vert:
                        d.hline(c, cx - 3, cx + 3, cy + k, "#eef4fe")
                        d.hline(c, cx - 3, cx + 3, cy + k + 1, "#8cb0f8")
                    else:
                        d.vline(c, cx + k, cy - 3, cy + 3, "#eef4fe")
                        d.vline(c, cx + k + 1, cy - 3, cy + 3, "#8cb0f8")
        arrows = (CHEVRON_UP, CHEVRON_DOWN) if vert else (CHEVRON_LEFT, CHEVRON_RIGHT)
        for part, glyph in (("dec", arrows[0]), ("inc", arrows[1])):
            box = lay[part]
            self._blue_box(c, box, pressed == part and enabled, across, bg)
            x1, y1, x2, y2 = box
            gw, gh = d.art_size(glyph)
            d.art(c, x1 + (x2 - x1 + 1 - gw) // 2, y1 + (y2 - y1 + 1 - gh) // 2, glyph,
                  {"#": "#4d6185" if enabled else "#c9c7ba"})

    # ---- progress: green segments ----------------------------------------------------------
    def paint_progress(self, c, w, h, fraction, indeterminate, phase):
        bg = canvas_bg(c, BEIGE)
        d.clear(c)
        shape(c, 0, 0, w - 1, h - 1, 3, flat(WHITE), "#8e8f8f", bg)
        seg = ramp(((0.0, "#2ec04a"), (0.2, "#5fd36a"), (0.45, "#b8f3ad"),
                    (0.7, "#5fd36a"), (1.0, "#2ec04a")))
        ix1, ix2, iy1, iy2 = 3, w - 4, 3, h - 4
        if indeterminate:              # a short run of blocks sweeping across
            span = ix2 - ix1 + 1
            start = ix1 + int(phase * 40) % (span + 30) - 30
            xs = range(start, start + 30, 10)
        else:
            n = int(round((ix2 - ix1 + 1) * max(0.0, min(1.0, fraction))))
            xs = range(ix1, ix1 + n, 10)
        for x in xs:
            a, b = max(ix1, x), min(ix2, x + 7)
            if a <= b:
                vgrad(c, a, iy1, b, iy2, seg)

    # ---- group boxes / separators -------------------------------------------------------
    def group_insets(self, text):
        return (8, self.font("group").metrics("linespace") + 6, 8, 8)

    def paint_group(self, c, w, h, text):
        d.clear(c)
        c.configure(bg=BEIGE)
        f = self.font("group")
        top = f.metrics("linespace") // 2
        shape(c, 0, top, w - 1, h - 1, 3, flat(BEIGE), "#d0d0bf", BEIGE)
        if text:
            d.fill(c, 6, top - 1, 6 + f.measure(text) + 5, top + 1, BEIGE)
            d.text(c, 9, top, text, f, "#0046d5")

    def paint_separator(self, c, w, h, orient):
        d.clear(c)
        if orient == "horizontal":
            d.hline(c, 0, w - 1, h // 2 - 1 if h > 1 else 0, "#aca899")
            d.hline(c, 0, w - 1, h // 2, WHITE)
        else:
            d.vline(c, w // 2 - 1 if w > 1 else 0, 0, h - 1, "#aca899")
            d.vline(c, w // 2, 0, h - 1, WHITE)

    def paint_icon(self, c, kind):
        bg = canvas_bg(c, BEIGE)
        d.clear(c)
        f = self.font("icon")
        if kind == "caution":
            c.create_polygon(16, 1, 31, 29, 1, 29, fill="#f8d030", outline="#a07800", width=1)
            d.text(c, 16, 19, "!", f, BLACK, "center")
            return
        base = "#2a6fe0" if kind == "note" else "#e0331c"
        fn = ramp(((0.0, mix(base, WHITE, 0.5)), (0.5, base), (1.0, mix(base, BLACK, 0.2))))
        shape(c, 1, 1, 30, 30, 15, fn, mix(base, BLACK, 0.35), bg)
        if kind == "note":
            d.text(c, 16, 16, "i", f, WHITE, "center")
        else:
            d.art(c, 12, 12, X_GLYPH, {"#": WHITE})
