"""Theme: Mac OS X 10.4 Tiger (2005), the Aqua look.

Glossy "gel" pill-shaped push buttons (the default button is blue and slowly
pulses), red / yellow / green "traffic light" window buttons, a gradient
unified title bar with an engraved title, a gradient menu bar with the blue
Apple, translucent-white menus with blue gradient highlights, Aqua scrollbars
(blue gel thumb in a white groove, both arrows together at the end), gel check
boxes and radio buttons, striped blue progress bars and the Aqua blue desktop.
Lucida Grande is used when installed (it ships with macOS).

Everything is still drawn from filled rectangles: the gel shapes are
rasterised row by row (or column by column) here, with their rounded edges
anti-aliased against the colour behind them.
"""

import math

from .. import draw as d
from ..theme import APPLE, Theme, WinMetrics, register_theme

_LUCIDA = ("Lucida Grande", "LucidaGrande", "Helvetica Neue", "Helvetica", "Arial",
           "DejaVu Sans")

WHITE, BLACK = "#ffffff", "#000000"
AQUA = "#3d8ae4"               # Aqua blue (default buttons, thumbs, checked boxes)
CLEAR = "#e9e9e9"              # the "clear" (white) gel of ordinary controls
RED, YELLOW, GREEN = "#e7493f", "#f0b62a", "#46b440"
GRAPHITE = "#c4c4c4"           # traffic lights of inactive windows
LIGHT_POS = ((7, "close", RED), (27, "minimize", YELLOW), (47, "zoom", GREEN))

ARROW_UP = ["...#...",
            "..###..",
            ".#####.",
            "#######"]
ARROW_RIGHT = d.rotate_cw(ARROW_UP)
ARROW_DOWN = d.rotate_cw(ARROW_RIGHT)
ARROW_LEFT = d.rotate_cw(ARROW_DOWN)
CHECK = ["........#",
         ".......##",
         "......##.",
         "#....##..",
         "##..##...",
         ".####....",
         "..##....."]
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
# top-left window corner: x = behind the window, o = half-covered, b = border
CORNER = ["xxob",
          "xb..",
          "ob..",
          "b..."]


# --------------------------------------------------------------------------
# colour helpers
# --------------------------------------------------------------------------
def _rgb(h):
    return int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16)


def mix(a, b, t):
    """Blend hex colour ``a`` toward ``b`` by ``t`` (0..1)."""
    t = max(0.0, min(1.0, t))
    ra, ga, ba = _rgb(a)
    rb, gb, bb = _rgb(b)
    return "#%02x%02x%02x" % (round(ra + (rb - ra) * t), round(ga + (gb - ga) * t),
                              round(ba + (bb - ba) * t))


def gel(base):
    """Colour function t -> colour (t = 0 at the top) for an Aqua gel of ``base``:
    a bright glossy upper half, a step down to the full colour at the middle,
    and a glow brightening toward the bottom."""
    top0, top1 = mix(base, WHITE, 0.72), mix(base, WHITE, 0.30)
    bot0, bot1 = mix(base, BLACK, 0.06), mix(base, WHITE, 0.55)

    def f(t):
        if t < 0.5:
            return mix(top0, top1, t / 0.5)
        return mix(bot0, bot1, ((t - 0.5) / 0.5) ** 1.6)
    return f


def gel_border(base):
    return mix(base, BLACK, 0.42)


def flat(color):
    return lambda t: color


def canvas_bg(c, fallback):
    """The canvas background as #rrggbb (used to anti-alias gel edges)."""
    try:
        r, g, b = c.winfo_rgb(c.cget("bg"))
        return "#%02x%02x%02x" % (r >> 8, g >> 8, b >> 8)
    except Exception:
        return fallback


def shape(c, x1, y1, x2, y2, r, color_fn, border, bg, axis="y"):
    """Rounded box (radius ``r``) with a 1px ``border``, filled by ``color_fn``
    along ``axis`` ("y": t runs top to bottom, "x": left to right).  The edge
    pixels are anti-aliased against ``bg``."""
    if x2 < x1 or y2 < y1:
        return
    if axis == "x":                    # work in transposed coordinates
        def put(u1, v, u2, col):
            d.fill(c, v, u1, v, u2, col)
        a1, a2, b1, b2 = y1, y2, x1, x2
    else:
        def put(u1, v, u2, col):
            d.fill(c, u1, v, u2, v, col)
        a1, a2, b1, b2 = x1, x2, y1, y2
    lu, lv = a2 - a1 + 1, b2 - b1 + 1          # u: across each scan line, v: along t
    r = max(0.0, min(r, lu / 2.0, lv / 2.0))
    cu, cv = (a1 + a2 + 1) / 2.0, (b1 + b2 + 1) / 2.0
    hu, hv = lu / 2.0 - r, lv / 2.0 - r
    for v in range(b1, b2 + 1):
        col = color_fn((v - b1) / max(1, lv - 1))
        qv = abs(v + 0.5 - cv) - hv
        inner_from = None
        for i in range((lu + 1) // 2):
            u = a1 + i
            qu = abs(u + 0.5 - cu) - hu
            sd = math.hypot(max(qu, 0), max(qv, 0)) + min(max(qu, qv), 0) - r
            out_cov = max(0.0, min(1.0, 0.5 - sd))
            in_cov = max(0.0, min(1.0, 0.5 - (sd + 1)))
            if in_cov >= 0.999:
                inner_from = i
                break
            if out_cov <= 0.02:
                continue
            px = mix(mix(bg, border, out_cov), col, in_cov)
            put(u, v, u, px)
            if a2 - i != u:
                put(a2 - i, v, a2 - i, px)
        if inner_from is not None:
            put(a1 + inner_from, v, a2 - inner_from, col)


# --------------------------------------------------------------------------
# the theme
# --------------------------------------------------------------------------
@register_theme
class Tiger(Theme):
    name = "tiger"
    year = 2005
    title = "Mac OS X Tiger"

    colors = dict(
        window="#ececec", fg=BLACK, field=WHITE, field_fg=BLACK,
        border="#8e8e8e", face="#f4f4f4", shade="#a8a8a8", light=WHITE,
        accent=AQUA, accent_fg=WHITE, disabled="#9b9b9b",
        desktop="#2a62b8", trough="#ededed", select="#b5d5ff", select_fg=BLACK,
        list_select="#3875d7",
    )
    fonts = dict(
        ui=(_LUCIDA, 13, "normal"),
        title=(_LUCIDA, 13, "normal"),
        menu=(_LUCIDA, 14, "normal"),
        menu_bold=(_LUCIDA, 14, "bold"),
        text=(("Monaco", "Menlo", "Consolas", "DejaVu Sans Mono", "Courier"), 12, "normal"),
        small=(_LUCIDA, 11, "normal"),
        icon=(_LUCIDA, 22, "bold"),
    )

    scroll_thickness = 15
    scroll_arrow = 16
    scroll_overlap = 0
    scroll_minthumb = 20
    grow_size = (15, 15)
    progress_height = 14
    icon_size = (32, 32)
    button_pulse = 70             # ms between frames of the default button's pulse
    PULSE_PERIOD = 1.8            # seconds per pulse
    TITLE_H = 22

    # ---- native widgets ---------------------------------------------------
    def native_options(self, kind):
        o = dict(super().native_options(kind))
        if kind in ("entry", "text", "listbox"):
            o.update(highlightbackground="#8e8e8e", highlightcolor="#6f9be0")
        if kind == "listbox":
            o.update(selectbackground=self.colors["list_select"], selectforeground=WHITE)
        return o

    # ---- windows ------------------------------------------------------------
    def window_metrics(self, kind="document"):
        if kind == "document":
            return WinMetrics(1, self.TITLE_H + 1, 1, 1, 120, 30)
        return WinMetrics(1, 1, 1, 1, 40, 20)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        col = self.colors
        d.clear(c)
        c.configure(bg=col["window"])
        edge = "#8a8a8a" if active else "#a9a9a9"
        d.fill(c, 0, 0, w - 1, h - 1, edge)
        d.fill(c, 1, 1, w - 2, h - 2, col["window"])
        regions = {}
        if kind != "document":
            return regions
        th = self.TITLE_H
        top, bot = ("#ebebeb", "#c3c3c3") if active else ("#f4f4f4", "#e0e0e0")
        for y in range(1, th):
            d.hline(c, 1, w - 2, y, mix(top, bot, (y - 1) / (th - 2)))
        d.hline(c, 1, w - 2, 1, "#fbfbfb")
        d.hline(c, 1, w - 2, th, "#6e6e6e" if active else "#a5a5a5")
        # rounded top corners
        pal = {"x": col["desktop"], "o": mix(col["desktop"], edge, 0.5), "b": edge}
        d.art(c, 0, 0, CORNER, pal)
        d.art(c, w - 4, 0, [row[::-1] for row in CORNER], pal)
        # traffic lights
        bg = mix(top, bot, 0.4)
        for x, name, base in LIGHT_POS:
            enabled = {"close": closable, "zoom": zoomable}.get(name, True)
            self._light(c, x, 4, base if active else GRAPHITE, bg,
                        pressed == name, enabled, name)
            if name in ("close", "zoom") and enabled:
                regions[name] = (x - 1, 3, x + 14, 18)
        # engraved title, centred on the window
        f = self.font("title")
        left = LIGHT_POS[-1][0] + 22
        avail = max(0, w - 2 * left)
        s = d.ellipsize(title, f, avail)
        cy = th // 2 + 1
        d.text(c, w // 2, cy + 1, s, f, "#f6f6f6", "center")
        d.text(c, w // 2, cy, s, f, BLACK if active else "#808080", "center")
        regions["title"] = (1, 1, w - 2, th)
        return regions

    def _light(self, c, x, y, base, bg, pressed, enabled, name):
        if not enabled:
            shape(c, x, y, x + 13, y + 13, 7, flat(mix(bg, WHITE, 0.4)), "#a8a8a8", bg)
            return
        if pressed:
            base = mix(base, BLACK, 0.3)
        shape(c, x, y, x + 13, y + 13, 7, gel(base), gel_border(base), bg)
        if pressed:
            glyph = {"close": "×", "zoom": "+", "minimize": "−"}[name]
            d.text(c, x + 7, y + 6, glyph, self.font("small"), mix(base, BLACK, 0.6), "center")

    def paint_grow(self, c, w, h, active):
        d.clear(c)
        bg = self.colors["window"]
        c.configure(bg=bg)
        d.fill(c, 0, 0, w - 1, h - 1, bg)
        for off in (3, 7, 11):                  # three engraved diagonal ridges
            for t in range(off + 1):
                x, y = w - 3 - t, h - 3 - (off - t)
                d.fill(c, x, y, x, y, "#8c8c8c")
                d.fill(c, x + 1, y, x + 1, y, WHITE)

    def paint_desktop(self, c, w, h):
        """Aqua blue: a deep blue gradient crossed by a soft lighter swoosh."""
        d.clear(c)
        step = 4
        for y in range(0, h, step):
            t = y / max(1, h - 1)
            base = mix("#174a9e", "#4f8fdd", math.sin(t * math.pi) ** 0.8)
            d.fill(c, 0, y, w - 1, y + step - 1, base)
            cx = w * (0.30 + 0.45 * t) + w * 0.08 * math.sin(t * 5)
            for k, (half, amt) in enumerate(((0.22, 0.10), (0.13, 0.12), (0.05, 0.14))):
                a, b = int(cx - w * half), int(cx + w * half * 0.6)
                base = mix(base, "#cfe4ff", amt)
                d.fill(c, max(0, a), y, min(w - 1, b), y + step - 1, base)

    # ---- menus --------------------------------------------------------------
    def format_accel(self, raw):
        if not raw:
            return ""
        return (raw.replace("Cmd+", "⌘").replace("Shift+", "⇧")
                   .replace("Opt+", "⌥").replace("Ctrl+", "⌃").replace("Alt+", "⌥"))

    def menubar_height(self):
        return 22

    def _bar_font(self, labels, i):
        """The application menu (the one after the Apple) is bold."""
        return self.font("menu_bold" if i == 1 and labels and labels[0] == APPLE
                         else "menu")

    def menubar_layout(self, labels):
        x, out = 8, []
        for i, s in enumerate(labels):
            wd = 14 if s == APPLE else self._bar_font(labels, i).measure(s)
            out.append((x, x + wd + 20))
            x += wd + 20
        return out

    def paint_menubar(self, c, w, h, labels, rects, active):
        d.clear(c)
        c.configure(bg="#e8e8e8")
        for y in range(0, h - 1):
            d.hline(c, 0, w, y, mix("#fdfdfd", "#d6d6d6", y / max(1, h - 2)))
        d.hline(c, 0, w, h - 1, "#8c8c8c")
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            on = i == active
            if on:
                for y in range(0, h - 1):
                    d.hline(c, x1, x2 - 1, y, mix("#6d97e4", "#2a5fcd", y / max(1, h - 2)))
            if s == APPLE:
                aw, ah = d.art_size(APPLE_ART)
                ax, ay = (x1 + x2) // 2 - aw // 2, (h - ah) // 2
                apple = WHITE if on else "#3f7fd8"
                d.art(c, ax, ay, APPLE_ART, {"#": apple})
                if not on:                          # a little gloss on the top half
                    d.art(c, ax, ay, APPLE_ART[2:5], {"#": "#8cbcf2"})
            else:
                d.text(c, (x1 + x2) // 2, h // 2, s, self._bar_font(labels, i),
                       WHITE if on else BLACK, "center")

    def menu_layout(self, entries):
        f = self.font("menu")
        rh = f.metrics("linespace") + 3
        rows, y, lw, aw = [], 4, 0, 0
        for e in entries:
            if e["type"] == "separator":
                rows.append((y, y + 10))
                y += 11
                continue
            rows.append((y, y + rh - 1))
            y += rh
            lw = max(lw, f.measure(e["label"]))
            aw = max(aw, f.measure(self.format_accel(e.get("accel", ""))))
        width = 24 + lw + (30 + aw if aw else 0) + 22
        return dict(width=max(width, 120), height=y + 5, rows=rows)

    def paint_menu(self, c, lay, entries, highlight):
        f = self.font("menu")
        w, h = lay["width"], lay["height"]
        d.clear(c)
        c.configure(bg="#f6f6f6")
        d.fill(c, 0, 0, w - 1, h - 1, "#b3b3b3")
        d.fill(c, 1, 1, w - 2, h - 2, "#f6f6f6")
        for i, (e, (y1, y2)) in enumerate(zip(entries, lay["rows"])):
            if e["type"] == "separator":
                d.hline(c, 1, w - 2, (y1 + y2) // 2, "#dadada")
                continue
            on = i == highlight and e["enabled"]
            if on:
                for y in range(y1, y2 + 1):
                    d.hline(c, 1, w - 2, y, mix("#6d97e4", "#2a5fcd", (y - y1) / max(1, y2 - y1)))
            fg = WHITE if on else (BLACK if e["enabled"] else "#a6a6a6")
            my = (y1 + y2) // 2
            if e["checked"]:
                d.text(c, 7, my, "✓" if e["type"] == "check" else "•", f, fg)
            d.text(c, 22, my, e["label"], f, fg)
            if e["type"] == "cascade":
                d.text(c, w - 10, my, "▶", self.font("small"), fg, "e")
            elif e.get("accel"):
                d.text(c, w - 12, my, self.format_accel(e["accel"]), f, fg, "e")

    # ---- push buttons ----------------------------------------------------------
    BTN_H = 21

    def button_size(self, text, min_width=0):
        f = self.font("ui")
        return max(min_width, f.measure(text) + 34, 69) + 4, self.BTN_H + 5

    def paint_button(self, c, w, h, text, pressed, disabled, default, focused, phase=None):
        bg = canvas_bg(c, self.colors["window"])
        d.clear(c)
        x1, y1, x2, y2 = 2, 2, w - 3, h - 4
        r = (y2 - y1 + 1) / 2.0
        # soft drop shadow peeking out under the pill
        shape(c, x1, y1 + 1, x2, y2 + 1, r, flat(mix(bg, BLACK, 0.10)), mix(bg, BLACK, 0.16), bg)
        if disabled:
            base, fg = mix(CLEAR, bg, 0.5), self.colors["disabled"]
            shape(c, x1, y1, x2, y2, r, gel(base), mix(gel_border(CLEAR), bg, 0.5), bg)
        else:
            if pressed:
                base = mix(AQUA, BLACK, 0.22)
            elif default:
                base = AQUA
                if phase is not None:          # slow breathing toward a paler blue
                    s = 0.5 - 0.5 * math.cos(2 * math.pi * phase / self.PULSE_PERIOD)
                    base = mix(AQUA, "#a9cdf6", 0.55 * s)
            else:
                base = CLEAR
            border = gel_border(CLEAR) if base == CLEAR else gel_border(AQUA)
            shape(c, x1, y1, x2, y2, r, gel(base), border, bg)
            fg = BLACK
        d.text(c, w // 2, (y1 + y2) // 2 + 1, text, self.font("ui"), fg, "center")

    # ---- check boxes and radio buttons ------------------------------------------
    def toggle_size(self, text, kind):
        f = self.font("ui")
        return 14 + 6 + f.measure(text) + 2, max(16, f.metrics("linespace") + 2)

    def paint_toggle(self, c, w, h, text, kind, checked, pressed, disabled):
        bg = canvas_bg(c, self.colors["window"])
        d.clear(c)
        y = (h - 14) // 2
        base = AQUA if checked else CLEAR
        border = gel_border(AQUA if checked else CLEAR)
        if pressed:
            base = mix(base, BLACK, 0.18)
        if disabled:
            base, border = mix(base, bg, 0.5), mix(border, bg, 0.5)
        mark = mix(BLACK, bg, 0.5) if disabled else "#111111"
        if kind == "radio":
            shape(c, 0, y, 13, y + 13, 7, gel(base), border, bg)
            if checked:
                shape(c, 4, y + 4, 9, y + 9, 3, flat(mark), mark, base)
        else:
            shape(c, 0, y, 13, y + 13, 3, gel(base), border, bg)
            if checked:
                d.art(c, 3, y + 3, CHECK, {"#": mark})
        d.text(c, 20, h // 2, text, self.font("ui"),
               self.colors["disabled"] if disabled else BLACK)

    # ---- scrollbars: blue gel thumb, both arrows together at the end ------------
    def _bar_geometry(self, L, vertical=True):
        A = self.scroll_arrow
        return (L - 2 * A, L - A - 1), (L - A, L - 1), (0, L - 2 * A - 1)

    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        d.clear(c)
        vert = orient == "vertical"
        T = w if vert else h
        across = "x" if vert else "y"
        bg = self.colors["window"]
        c.configure(bg=bg)
        # the white groove, shaded at its edges
        tx1, ty1, tx2, ty2 = lay["track"]
        for k in range(T):
            t = k / max(1, T - 1)
            col = mix("#c2c2c2", "#fbfbfb", math.sin(t * math.pi) ** 0.45)
            if k == 1:
                col = mix(col, "#b0b0b0", 0.5)        # inner shadow on the lit side
            if vert:
                d.fill(c, k, ty1, k, ty2, col)
            else:
                d.fill(c, tx1, k, tx2, k, col)
        if lay["thumb"] and enabled:
            x1, y1, x2, y2 = lay["thumb"]
            base = mix(AQUA, BLACK, 0.2) if pressed == "thumb" else AQUA
            groove = mix("#c2c2c2", "#fbfbfb", 0.9)
            if vert:
                shape(c, x1 + 1, y1, x2 - 1, y2, (T - 2) / 2.0, gel(base),
                      gel_border(AQUA), groove, axis=across)
            else:
                shape(c, x1, y1 + 1, x2, y2 - 1, (T - 2) / 2.0, gel(base),
                      gel_border(AQUA), groove, axis=across)
        arrows = (ARROW_UP, ARROW_DOWN) if vert else (ARROW_LEFT, ARROW_RIGHT)
        for part, glyph in (("dec", arrows[0]), ("inc", arrows[1])):
            x1, y1, x2, y2 = lay[part]
            base = mix(AQUA, BLACK, 0.1) if pressed == part and enabled else "#f0f0f0"
            shape(c, x1, y1, x2, y2, 0, gel(base), "#9a9a9a", bg, axis=across)
            gw, gh = d.art_size(glyph)
            ink = ("#101010" if base == "#f0f0f0" else WHITE) if enabled else "#a0a0a0"
            d.art(c, x1 + (x2 - x1 + 1 - gw) // 2, y1 + (y2 - y1 + 1 - gh) // 2,
                  glyph, {"#": ink})
        line = "#9a9a9a"
        if "l" in borders:
            d.vline(c, 0, 0, h - 1, line)
        if "r" in borders:
            d.vline(c, w - 1, 0, h - 1, line)
        if "t" in borders:
            d.hline(c, 0, w - 1, 0, line)
        if "b" in borders:
            d.hline(c, 0, w - 1, h - 1, line)

    # ---- misc widgets -------------------------------------------------------------
    def paint_progress(self, c, w, h, fraction, indeterminate, phase):
        bg = canvas_bg(c, self.colors["window"])
        d.clear(c)
        shape(c, 0, 0, w - 1, h - 1, 3, gel("#e4e4e4"), "#8c8c8c", bg)
        if indeterminate:
            n, shift = w, int(phase * 10) % 16
        else:
            n, shift = int(round(w * max(0.0, min(1.0, fraction)))), 0
        if n < 6:
            return
        fn = gel(AQUA)
        shape(c, 0, 0, n - 1, h - 1, 3, fn, gel_border(AQUA), bg)
        for y in range(2, h - 2):                 # diagonal barber-pole stripes
            stripe = mix(fn((y) / (h - 1)), WHITE, 0.30)
            x = 2 + ((y - shift) % 16) - 16
            while x <= n - 3:
                a, b = max(2, x), min(n - 3, x + 6)
                if a <= b:
                    d.fill(c, a, y, b, y, stripe)
                x += 16

    def group_insets(self, text):
        lh = self.font("small").metrics("linespace")
        return (8, (lh + 8) if text else 8, 8, 8)

    def paint_group(self, c, w, h, text):
        bg = self.colors["window"]
        d.clear(c)
        c.configure(bg=bg)
        f = self.font("small")
        top = (f.metrics("linespace") + 2) if text else 0
        shape(c, 0, top, w - 1, h - 1, 4, flat(bg), "#b5b5b5", bg)
        if text:
            d.text(c, 4, top // 2, text, f, BLACK)

    def paint_separator(self, c, w, h, orient):
        d.clear(c)
        if orient == "horizontal":
            d.hline(c, 0, w - 1, h // 2, "#b9b9b9")
            d.hline(c, 0, w - 1, h // 2 + 1, "#fafafa")
        else:
            d.vline(c, w // 2, 0, h - 1, "#b9b9b9")
            d.vline(c, w // 2 + 1, 0, h - 1, "#fafafa")

    def paint_icon(self, c, kind):
        bg = canvas_bg(c, self.colors["window"])
        d.clear(c)
        f = self.font("icon")
        if kind == "caution":
            c.create_polygon(16, 1, 31, 29, 1, 29, fill="#f2c230", outline="#9a7400", width=1)
            c.create_polygon(16, 4, 28, 27, 4, 27, fill="#fcd85a", outline="")
            d.text(c, 16, 19, "!", f, BLACK, "center")
            return
        base = AQUA if kind == "note" else "#d8352b"
        shape(c, 1, 1, 30, 30, 15, gel(base), gel_border(base), bg)
        d.text(c, 16, 16, "i" if kind == "note" else "×", f, WHITE, "center")
