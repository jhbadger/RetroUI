"""Theme: NeXTSTEP 3.x.

Four-level greyscale: white highlights, #aaa faces, #555 shadows and black
outlines.  Black title bars on the key window, a miniaturise box on the left
and a close box on the right, a raised resize bar along the bottom of each
window, menus built from stacks of raised cells that turn white when chosen
(key equivalents shown as bare letters), default buttons marked with the
return-key glyph, raised check switches, dimpled radio buttons and scroller
knobs, and scroller arrows grouped together at one end.  There is no menu bar: right-click
(or Control-click) in a window and its menus pop up as one vertical Main Menu
whose titles open their submenus to the right.
"""

from .. import draw as d
from ..theme import WinMetrics, register_theme
from .bevel import BevelTheme, CHECK7, SMALL_RIGHT

_HELV = ("Helvetica", "Helvetica Neue", "Arial", "DejaVu Sans")
CLOSE_X = ["#.....#",
           ".#...#.",
           "..#.#..",
           "...#...",
           "..#.#..",
           ".#...#.",
           "#.....#"]
RETURN = ["........##",            # the return-key glyph on default buttons
          "........##",
          "..#.....##",
          ".##.....##",
          "##########",
          ".##.......",
          "..#......."]
MINI = ["########",
        "#......#",
        "########",
        "#......#",
        "#......#",
        "#......#",
        "########"]


@register_theme
class NeXTSTEP(BevelTheme):
    name = "nextstep"
    year = 1989
    title = "NeXTSTEP"

    colors = dict(
        window="#aaaaaa", fg="#000000", field="#ffffff", field_fg="#000000",
        border="#000000", face="#aaaaaa", shade="#555555", light="#ffffff",
        accent="#000000", accent_fg="#ffffff", disabled="#555555",
        desktop="#555555", trough="#555555", select="#aaaaaa", select_fg="#000000",
        title_on="#000000", title_on_fg="#ffffff",
        title_off="#aaaaaa", title_off_fg="#000000",
    )
    fonts = dict(
        ui=(_HELV, 12, "normal"), title=(_HELV, 12, "bold"), menu=(_HELV, 12, "normal"),
        text=(("Courier", "Courier New", "Menlo", "DejaVu Sans Mono"), 12, "normal"),
        small=(_HELV, 10, "normal"),
    )
    # NeXT bezels use only the four greys: white / black outside, #555 inside
    raised_rings = (("#ffffff", "#000000"), ("#aaaaaa", "#555555"))
    sunken_rings = (("#555555", "#ffffff"), ("#000000", "#aaaaaa"))
    emboss_disabled = False
    grow_size = None                         # the bottom resize bar does the job
    popup_menus = True                       # no menu bar: the main menu pops up on a right-click
    btn_minw, btn_minh, btn_margin = 64, 24, 0
    menu_gutter, menu_right, menu_accel_gap = 8, 10, 20
    menu_row_min, menu_row_pad = 21, 7
    bar_h = 22
    bar_pad = 10
    hl_fg = "fg"
    scroll_thickness = scroll_arrow = 17
    TITLE = 20

    # ---- scrollers: both arrows together (bottom / left) ------------------------------
    def _bar_geometry(self, L, vertical=True):
        A = self.scroll_arrow
        if vertical:
            return (L - 2 * A, L - A - 1), (L - A, L - 1), (0, L - 2 * A - 1)
        return (0, A - 1), (A, 2 * A - 1), (2 * A, L - 1)

    def thumb_grip(self, c, box, orient):
        """The round dimple on the knob."""
        x1, y1, x2, y2 = box
        cx, cy = (x1 + x2) // 2, (y1 + y2) // 2
        d.disc(c, cx - 3, cy - 3, cx + 3, cy + 3, "#555555")
        d.disc(c, cx - 2, cy - 2, cx + 3, cy + 3, "#ffffff")
        d.disc(c, cx - 2, cy - 2, cx + 2, cy + 2, self.colors["face"])

    # ---- menus: stacks of raised cells, the key cell turns white ----------------------
    def format_accel(self, raw):
        """NeXT shows key equivalents as the bare (lower-case) letter."""
        if not raw:
            return ""
        key = raw.split("+")[-1]
        return key.upper() if "Shift" in raw else key.lower()

    def _cell(self, c, x1, y1, x2, y2, on):
        d.fill(c, x1, y1, x2, y2, "#ffffff" if on else self.colors["face"])
        d.bevel(c, x1, y1, x2, y2, "#ffffff", "#555555")

    def menubar_layout(self, labels):
        f, x, out = self.font("menu"), 0, []
        for s in labels:
            wd = f.measure("Info" if s.startswith("@") else s) + 2 * self.bar_pad
            out.append((x, x + wd))
            x += wd + 1
        return out

    def paint_menubar(self, c, w, h, labels, rects, active):
        col, f = self.colors, self.font("menu")
        d.clear(c)
        c.configure(bg=col["face"])
        d.fill(c, 0, 0, w, h - 1, col["face"])
        end = rects[-1][1] if rects else 0
        d.fill(c, 0, 0, end, h - 1, col["border"])
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            self._cell(c, x1, 0, x2 - 1, h - 2, i == active)
            d.text(c, x1 + self.bar_pad, (h - 1) // 2, "Info" if s.startswith("@") else s,
                   f, col["fg"], "w")

    @property
    def menu_border(self):
        return 1

    def menu_layout(self, entries):
        f = self.font("menu")
        rh = max(self.menu_row_min, f.metrics("linespace") + self.menu_row_pad)
        rows, y, lw, aw = [], 1, 0, 0
        for e in entries:
            if e["type"] == "separator":            # NeXT menus have none: a thin gap
                rows.append((y, y + 1))
                y += 2
                continue
            rows.append((y, y + rh - 1))
            y += rh
            lw = max(lw, f.measure(e["label"]))
            aw = max(aw, f.measure(self.format_accel(e["accel"])))
        width = 1 + 20 + lw + max(self.menu_accel_gap + aw, 24) + self.menu_right
        return dict(width=width, height=y + 1, rows=rows)

    def paint_menu(self, c, lay, entries, highlight):
        col, f = self.colors, self.font("menu")
        w, h = lay["width"], lay["height"]
        d.clear(c)
        c.configure(bg=col["border"])
        d.fill(c, 0, 0, w - 1, h - 1, col["border"])
        for i, (e, (y1, y2)) in enumerate(zip(entries, lay["rows"])):
            if e["type"] == "separator":
                continue
            on = i == highlight and e["enabled"]
            self._cell(c, 1, y1, w - 2, y2, on)
            my = (y1 + y2) // 2
            dis = not e["enabled"]
            fg = col["disabled"] if dis else col["fg"]
            x = 1 + self.menu_gutter
            if e["type"] in ("check", "radio"):
                if e["checked"]:
                    d.art(c, x, my - 3, CHECK7, {"#": fg})
                x += 12
            d.text(c, x, my, e["label"], f, fg, "w")
            if e["type"] == "cascade":
                d.art(c, w - 2 - 10, my - 3, SMALL_RIGHT, {"#": fg})
            elif e["accel"]:
                d.text(c, w - 2 - self.menu_right + 2, my, self.format_accel(e["accel"]),
                       f, fg, "e")

    # ---- buttons: highlight white when pressed, return glyph on the default -------------
    def button_size(self, text, min_width=0):
        w, h = super().button_size(text, min_width)
        return w + 18, h

    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        col = self.colors
        d.clear(c)
        c.configure(bg=col["window"])
        if pressed:
            d.fill(c, 0, 0, w - 1, h - 1, "#ffffff")
            self._rings(c, 0, 0, w - 1, h - 1, self.sunken_rings)
        else:
            self.raised(c, 0, 0, w - 1, h - 1, fill="face")
            d.hline(c, 0, w - 1, h - 1, col["border"])
            d.vline(c, w - 1, 0, h - 1, col["border"])
        off = 1 if pressed else 0
        fg = col["disabled"] if disabled else col["fg"]
        cx = w // 2 - (9 if default else 0)
        d.text(c, cx + off, h // 2 + off, text, self.font("ui"), fg, "center")
        if default:
            d.art(c, w - 18 + off, h // 2 - 3 + off, RETURN, {"#": fg})

    # ---- switches (raised boxes with a check) and radio dimples --------------------------
    def check_indicator(self, c, x, y, checked, pressed, disabled):
        col = self.colors
        d.fill(c, x, y, x + 12, y + 12, "#ffffff" if pressed else col["face"])
        d.bevel(c, x, y, x + 12, y + 12, "#ffffff", col["border"])
        d.bevel(c, x + 1, y + 1, x + 11, y + 11, col["face"], "#555555")
        if checked:
            d.art(c, x + 3, y + 3, CHECK7, {"#": col["disabled"] if disabled else col["fg"]})

    def radio_indicator(self, c, x, y, checked, pressed, disabled):
        d.disc(c, x, y, x + 12, y + 12, "#555555")
        d.disc(c, x + 1, y + 1, x + 12, y + 12, "#ffffff")
        d.disc(c, x + 1, y + 1, x + 11, y + 11, "#ffffff" if pressed else self.colors["face"])
        if checked:
            d.disc(c, x + 3, y + 3, x + 9, y + 9, "#ffffff", "#555555")
            d.disc(c, x + 5, y + 5, x + 7, y + 7, "#000000")

    # ---- windows --------------------------------------------------------------------------
    def window_metrics(self, kind="document"):
        if kind == "plain":
            return WinMetrics(2, 2, 2, 2, 20, 20)
        if kind == "dialog":
            return WinMetrics(2, 2 + self.TITLE + 2, 2, 3, 100, 30)
        return WinMetrics(2, 2 + self.TITLE + 2, 2, 12, 140, 40)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        col, T = self.colors, self.TITLE
        d.clear(c)
        c.configure(bg=col["face"])
        d.fill(c, 0, 0, w - 1, h - 1, col["border"])
        d.fill(c, 1, 1, w - 2, h - 2, col["face"])
        d.bevel(c, 1, 1, w - 2, h - 2, col["light"], col["shade"])
        regions = {}
        if kind == "plain":
            return regions
        d.fill(c, 2, 2, w - 3, 1 + T, col["title_on" if active else "title_off"])
        if active:                            # the black bar keeps a faint bezel
            d.bevel(c, 2, 2, w - 3, 1 + T, col["shade"], col["border"])
        else:
            d.bevel(c, 2, 2, w - 3, 1 + T, col["light"], col["shade"])
        d.hline(c, 1, w - 2, 2 + T, col["border"])
        left, right = 4, w - 5
        if closable:
            box = (w - 3 - 17, 3, w - 4, 2 + T - 2)
            self.tbtn(c, box, pressed == "close", CLOSE_X, col["fg"])
            regions["close"] = box
            right = box[0] - 3
        if zoomable:
            box = (4, 3, 4 + 16, 2 + T - 2)
            self.tbtn(c, box, pressed == "zoom", MINI, col["fg"])
            regions["zoom"] = box
            left = box[2] + 4
        f = self.font("title")
        d.text(c, (left + right) // 2, 2 + T // 2, d.ellipsize(title, f, max(0, right - left)),
               f, col["title_on_fg" if active else "title_off_fg"], "center")
        regions["title"] = (2, 2, w - 3, 1 + T)
        if kind == "document":                # the resize bar
            d.hline(c, 1, w - 2, h - 12, col["border"])
            self.raised(c, 2, h - 11, w - 3, h - 3)
            for x in (22, w - 23):
                d.vline(c, x, h - 11, h - 3, col["border"])
            if resizable:
                regions["grow"] = (2, h - 11, w - 3, h - 3)
        return regions
