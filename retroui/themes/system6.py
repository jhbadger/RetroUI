"""Theme: Apple Macintosh System 6 (1988-1991).

1-bit black & white, Chicago/Geneva/Monaco fonts, pinstriped title bars with
close and zoom boxes, drop-shadowed windows, rounded push buttons with a heavy
ring on the default button, dithered scrollbar troughs and inverted menu
selections.  Real Mac fonts are used when installed (ChicagoFLF, Chicago,
Charcoal, Geneva, Monaco); otherwise the closest available font is used.
"""

from .. import draw as d
from ..theme import APPLE, Theme, WinMetrics, register_theme

BLACK, WHITE, GRAY = "#000000", "#ffffff", "#808080"

ARROW_UP = ["....#....",
            "...###...",
            "..#####..",
            ".#######.",
            "#########"]
ARROW_RIGHT = d.rotate_cw(ARROW_UP)
ARROW_DOWN = d.rotate_cw(ARROW_RIGHT)
ARROW_LEFT = d.rotate_cw(ARROW_DOWN)
CHECK = ["........##.",
         ".......##..",
         "......##...",
         "#....##....",
         "##..##.....",
         ".####......",
         "..##......."]
SUBMENU = ["#...",
           "##..",
           "###.",
           "####",
           "###.",
           "##..",
           "#..."]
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

DITHER = ("#.", ".#")


@register_theme
class System6(Theme):
    name = "system6"
    year = 1988
    title = "Macintosh System 6"

    colors = dict(
        window=WHITE, fg=BLACK, field=WHITE, field_fg=BLACK, border=BLACK,
        face=WHITE, shade=GRAY, light=WHITE, accent=BLACK, accent_fg=WHITE,
        disabled=GRAY, desktop=GRAY, trough=GRAY, select=BLACK, select_fg=WHITE,
    )
    _chicago = ("ChicagoFLF", "Chicago", "Charcoal", "Geneva", "Helvetica Neue",
                "Helvetica", "Arial", "DejaVu Sans")
    fonts = dict(
        ui=(_chicago, 12, "normal"),
        title=(_chicago, 12, "normal"),
        menu=(_chicago, 12, "normal"),
        text=(("Monaco", "Geneva", "Menlo", "DejaVu Sans Mono", "Courier"), 12, "normal"),
        small=(("Geneva", "Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans"), 10, "normal"),
    )

    scroll_thickness = 16
    scroll_arrow = 16
    scroll_overlap = 1
    scroll_minthumb = 16
    menu_shadow = 1
    grow_size = (16, 16)
    progress_height = 16
    MARGIN = 3                    # room around buttons for the default-button ring

    # ---- native widgets ---------------------------------------------------
    def native_options(self, kind):
        o = dict(super().native_options(kind))
        if kind in ("entry", "text", "listbox"):
            o.update(highlightbackground=BLACK, highlightcolor=BLACK,
                     selectbackground=BLACK, selectforeground=WHITE)
        if kind == "entry":
            o.update(insertwidth=1)
        return o

    # ---- windows ------------------------------------------------------------
    def window_metrics(self, kind="document"):
        if kind == "document":
            return WinMetrics(1, 20, 2, 2, 90, 30)
        if kind == "dialog":
            return WinMetrics(5, 5, 6, 6, 60, 30)
        return WinMetrics(1, 1, 2, 2, 20, 20)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        d.clear(c)
        c.configure(bg=BLACK)
        # drop shadow (1px, right and bottom)
        d.fill(c, w - 1, 1, w - 1, h - 1, BLACK)
        d.fill(c, 1, h - 1, w - 1, h - 1, BLACK)
        regions = {}
        if kind == "dialog":                 # dBoxProc: 1 black, 1 white, 2 black
            d.fill(c, 0, 0, w - 2, h - 2, BLACK)
            d.fill(c, 1, 1, w - 3, h - 3, WHITE)
            d.fill(c, 2, 2, w - 4, h - 4, BLACK)
            d.fill(c, 4, 4, w - 6, h - 6, WHITE)
            return regions
        d.fill(c, 0, 0, w - 2, h - 2, BLACK)
        d.fill(c, 1, 1, w - 3, h - 3, WHITE)
        if kind == "plain":
            return regions
        d.hline(c, 0, w - 2, 19, BLACK)                    # title bar bottom line
        f = self.font("title")
        close = (8, 4, 18, 14) if closable else None
        zoom = (w - 20, 4, w - 10, 14) if zoomable else None
        if active:
            for y in range(4, 16, 2):                      # pinstripes
                d.hline(c, 1, w - 3, y, BLACK)
        left = (close[2] + 8) if close else 6
        right = (zoom[0] - 8) if zoom else w - 8
        avail = max(0, right - left)
        s = d.ellipsize(title, f, avail - 16 if active else avail)
        tw = f.measure(s)
        cx = (left + right) // 2 if active else (w - 2) // 2
        if active:
            d.fill(c, cx - tw // 2 - 8, 2, cx + (tw + 1) // 2 + 8, 17, WHITE)
        d.text(c, cx, 10, s, f, BLACK, "center")
        for box, name in ((close, "close"), (zoom, "zoom")):
            if not box or not active:
                continue
            x1, y1, x2, y2 = box
            d.fill(c, x1 - 1, y1 - 1, x2 + 1, y2 + 1, WHITE)
            d.fill(c, x1, y1, x2, y2, BLACK)
            inv = pressed == name
            d.fill(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, BLACK if inv else WHITE)
            if name == "zoom":
                d.frame(c, x1 + 2, y1 + 2, x1 + 7, y1 + 7, WHITE if inv else BLACK)
            regions[name] = (x1 - 1, y1 - 1, x2 + 1, y2 + 1)
        regions["title"] = (1, 1, w - 3, 18)
        return regions

    def paint_grow(self, c, w, h, active):
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w - 1, h - 1, WHITE)
        d.hline(c, 0, w - 1, 0, BLACK)
        d.vline(c, 0, 0, h - 1, BLACK)
        if active:
            d.frame(c, 3, 3, 9, 9, BLACK)           # small box...
            d.fill(c, 6, 6, 14, 14, WHITE)          # ...overlapped by a larger one
            d.frame(c, 6, 6, 14, 14, BLACK)

    def paint_desktop(self, c, w, h):
        d.clear(c)
        d.tile(c, 0, 0, w, h, DITHER, BLACK, WHITE)

    # ---- menus --------------------------------------------------------------
    def format_accel(self, raw):
        if not raw:
            return ""
        return (raw.replace("Cmd+", "⌘").replace("Shift+", "⇧")
                   .replace("Opt+", "⌥").replace("Ctrl+", "^").replace("Alt+", "⌥"))

    def menubar_height(self):
        return 20

    def menubar_layout(self, labels):
        f, x, out = self.font("menu"), 6, []
        for s in labels:
            wd = 12 if s == APPLE else f.measure(s)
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
            fg = WHITE if on else BLACK
            if s == APPLE:
                d.art(c, (x1 + x2) // 2 - 6, (h - 10) // 2, APPLE_ART, {"#": fg})
            else:
                d.text(c, (x1 + x2) // 2, (h - 1) // 2 + 1, s, f, fg, "center")

    def menu_layout(self, entries):
        f = self.font("menu")
        rh = max(16, f.metrics("linespace") + 2)
        rows, y, lw, aw = [], 1, 0, 0
        for e in entries:
            if e["type"] == "separator":
                rows.append((y, y + 8))
                y += 9
                continue
            rows.append((y, y + rh - 1))
            y += rh
            lw = max(lw, f.measure(e["label"]))
            aw = max(aw, f.measure(self.format_accel(e["accel"])))
        width = 22 + lw + (18 + aw if aw else 0) + 14
        return dict(width=width, height=y + 1, rows=rows)

    def paint_menu(self, c, lay, entries, highlight):
        f = self.font("menu")
        w, h = lay["width"], lay["height"]
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, w, 2, w, h, BLACK)                 # shadow
        d.fill(c, 2, h, w, h, BLACK)
        d.fill(c, 0, 0, w - 1, h - 1, BLACK)
        d.fill(c, 1, 1, w - 2, h - 2, WHITE)
        for i, (e, (y1, y2)) in enumerate(zip(entries, lay["rows"])):
            if e["type"] == "separator":
                mid = (y1 + y2) // 2
                for x in range(1, w - 1, 2):
                    d.fill(c, x, mid, x, mid, BLACK)
                continue
            on = i == highlight and e["enabled"]
            if on:
                d.fill(c, 1, y1, w - 2, y2, BLACK)
            fg = WHITE if on else (BLACK if e["enabled"] else GRAY)
            my = (y1 + y2) // 2
            if e["checked"]:
                d.art(c, 5, my - 3, CHECK, {"#": fg})
            d.text(c, 20, my, e["label"], f, fg)
            if e["type"] == "cascade":
                d.art(c, w - 11, my - 3, SUBMENU, {"#": fg})
            elif e["accel"]:
                d.text(c, w - 12, my, self.format_accel(e["accel"]), f, fg, "e")

    # ---- buttons ----------------------------------------------------------------
    def button_size(self, text, min_width=0):
        f = self.font("ui")
        m = self.MARGIN
        return (max(min_width, f.measure(text) + 24, 56) + 2 * m,
                max(20, f.metrics("linespace") + 6) + 2 * m)

    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        m = self.MARGIN
        d.clear(c)
        if default and not disabled:
            d.round_box(c, 0, 0, w - 1, h - 1, 9, BLACK, BLACK)
            d.round_box(c, 2, 2, w - 3, h - 3, 7, WHITE, WHITE)
        ink = GRAY if disabled else BLACK
        bg = BLACK if pressed else WHITE
        d.round_box(c, m, m, w - m - 1, h - m - 1, 6, bg, ink)
        d.text(c, w // 2, h // 2, text, self.font("ui"),
               WHITE if pressed else ink, "center")

    def toggle_size(self, text, kind):
        f = self.font("ui")
        return 18 + f.measure(text) + 2, max(14, f.metrics("linespace") + 2)

    def paint_toggle(self, c, w, h, text, kind, checked, pressed, disabled):
        d.clear(c)
        ink = GRAY if disabled else BLACK
        y = (h - 12) // 2
        if kind == "radio":
            d.disc(c, 0, y, 11, y + 11, WHITE, ink)
            if pressed:
                d.disc(c, 1, y + 1, 10, y + 10, None, ink)
            if checked:
                d.disc(c, 3, y + 3, 8, y + 8, ink)
        else:
            d.frame(c, 0, y, 11, y + 11, ink, 2 if pressed else 1)
            if checked:
                for k in range(1, 11):
                    d.fill(c, k, y + k, k, y + k, ink)
                    d.fill(c, k, y + 11 - k, k, y + 11 - k, ink)
        d.text(c, 18, h // 2, text, self.font("ui"), ink)

    # ---- scrollbars -----------------------------------------------------------------
    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        d.clear(c)
        c.configure(bg=WHITE)
        d.fill(c, 0, 0, w - 1, h - 1, WHITE)

        def edges(r, color=BLACK):
            x1, y1, x2, y2 = r
            for side, (a, b, cc, dd), perim in (
                    ("l", (x1, y1, x1, y2), x1 == 0), ("r", (x2, y1, x2, y2), x2 == w - 1),
                    ("t", (x1, y1, x2, y1), y1 == 0), ("b", (x1, y2, x2, y2), y2 == h - 1)):
                if not perim or side in borders:
                    d.fill(c, a, b, cc, dd, color)

        tx1, ty1, tx2, ty2 = lay["track"]
        if enabled:
            d.tile(c, tx1, ty1, tx2 - tx1 + 1, ty2 - ty1 + 1, DITHER, BLACK, WHITE)
        edges(lay["track"])
        if lay["thumb"]:
            x1, y1, x2, y2 = lay["thumb"]
            d.fill(c, x1, y1, x2, y2, WHITE)
            edges(lay["thumb"])
        arrows = {"vertical": (ARROW_UP, ARROW_DOWN), "horizontal": (ARROW_LEFT, ARROW_RIGHT)}[orient]
        for part, glyph in (("dec", arrows[0]), ("inc", arrows[1])):
            x1, y1, x2, y2 = lay[part]
            inv = pressed == part
            d.fill(c, x1, y1, x2, y2, BLACK if inv else WHITE)
            edges(lay[part])
            if enabled:
                gw, gh = d.art_size(glyph)
                d.art(c, x1 + (x2 - x1 + 1 - gw) // 2, y1 + (y2 - y1 + 1 - gh) // 2, glyph,
                      {"#": WHITE if inv else BLACK})

    # ---- misc widgets -------------------------------------------------------------------
    def paint_progress(self, c, w, h, fraction, indeterminate, phase):
        d.clear(c)
        d.fill(c, 0, 0, w - 1, h - 1, BLACK)
        d.fill(c, 1, 1, w - 2, h - 2, WHITE)
        if indeterminate:                      # barber pole
            s = int(phase * 8) % 8
            pat = tuple("".join("#" if (i + j + s) % 8 < 4 else "." for i in range(8))
                        for j in range(8))
            d.tile(c, 1, 1, w - 2, h - 2, pat, BLACK, WHITE)
        else:
            n = int(round((w - 2) * max(0.0, min(1.0, fraction))))
            d.fill(c, 1, 1, n, h - 2, BLACK)

    def paint_group(self, c, w, h, text):
        f = self.font("ui")
        d.clear(c)
        c.configure(bg=WHITE)
        top = f.metrics("linespace") // 2
        d.frame(c, 0, top, w - 1, h - 1, BLACK)
        if text:
            d.fill(c, 8, top - 1, 8 + f.measure(text) + 5, top + 1, WHITE)
            d.text(c, 11, top, text, f, BLACK)

    def paint_separator(self, c, w, h, orient):
        d.clear(c)
        if orient == "horizontal":
            d.hline(c, 0, w - 1, h // 2, BLACK)
        else:
            d.vline(c, w // 2, 0, h - 1, BLACK)

    def paint_icon(self, c, kind):
        d.clear(c)
        c.configure(bg=WHITE)
        f = self.font("title")
        if kind == "stop":
            c.create_polygon(10, 1, 21, 1, 30, 10, 30, 21, 21, 30, 10, 30, 1, 21, 1, 10,
                             fill=WHITE, outline=BLACK, width=2)
            c.create_text(16, 16, text="STOP", font=self.font("small"), fill=BLACK)
        elif kind == "caution":
            c.create_polygon(16, 2, 30, 29, 2, 29, fill=WHITE, outline=BLACK, width=2)
            c.create_text(16, 21, text="!", font=f, fill=BLACK)
        else:
            d.round_box(c, 1, 2, 30, 23, 6, WHITE, BLACK)
            c.create_polygon(8, 22, 8, 30, 16, 22, fill=WHITE, outline=BLACK)
            d.fill(c, 9, 22, 15, 22, WHITE)
            c.create_text(16, 13, text="i", font=f, fill=BLACK)
