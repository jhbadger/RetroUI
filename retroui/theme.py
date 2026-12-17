"""Theme infrastructure: the Theme base class and the live theme manager.

A *theme* is an object that knows how to
  * supply colours, fonts and native-widget options, and
  * paint every themable widget kind onto a Tk canvas.

Widgets never hard-code their look; they ask the current theme to paint them.
Calling :func:`set_theme` at any time re-skins every live widget.

The base :class:`Theme` is a complete, working flat grey theme ("plain").  A new
theme only has to subclass it and override what it wants to look different.
"""

import tkinter as tk
import tkinter.font as tkfont
import weakref
from collections import namedtuple

from . import draw as d

APPLE = "@apple"          # menu-bar label sentinel for the system (Apple) menu

# Insets of the client area inside a window frame, and minimum client size.
WinMetrics = namedtuple("WinMetrics", "left top right bottom min_w min_h")


# --------------------------------------------------------------------------
# Theme base class (a complete flat theme; override pieces to restyle)
# --------------------------------------------------------------------------
class Theme:
    name = "plain"
    title = "Plain"
    year = None           # the look's year of release; orders and labels the theme lists

    colors = dict(
        window="#d9d9d9", fg="#000000", field="#ffffff", field_fg="#000000",
        border="#444444", face="#ececec", shade="#9a9a9a", light="#ffffff",
        accent="#2f5f9f", accent_fg="#ffffff", disabled="#8a8a8a",
        desktop="#5f7f9f", trough="#c6c6c6", select="#2f5f9f", select_fg="#ffffff",
    )
    # key -> (family candidates, pixel size, weight); first installed family wins
    fonts = dict(
        ui=(("Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans"), 12, "normal"),
        title=(("Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans"), 12, "bold"),
        menu=(("Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans"), 12, "normal"),
        text=(("Menlo", "Monaco", "Consolas", "Courier New", "DejaVu Sans Mono"), 12, "normal"),
        small=(("Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans"), 10, "normal"),
    )

    # scrollbar geometry (shared by the default layout engine)
    scroll_thickness = 16
    scroll_arrow = 16
    scroll_overlap = 0
    scroll_minthumb = 12
    menu_shadow = 0
    popup_menus = False   # no menu bar in windows: the window's menus gather into one
                          # "main menu" that pops up at the pointer on a right-click
    grow_size = (16, 16)
    icon_size = (32, 32)
    button_pulse = 0      # ms per frame of an animated default button (0 = static);
                          # when set, paint_button also receives phase=<seconds>
    see_through_chrome = False   # document frames aren't rectangular: paint_window
                                 # returns regions["shape"] (the opaque rectangles)
                                 # and paints the rest with the canvas's ``clear_bg``
                                 # when set (see windows.set_see_through)

    def __init__(self):
        self._fonts = {}

    # ---- resources ------------------------------------------------------
    def color(self, key):
        return self.colors[key]

    def font(self, key="ui"):
        f = self._fonts.get(key)
        if f is None:
            fams, px, weight = self.fonts[key]
            if isinstance(fams, str):
                fams = (fams,)
            from .appearance import adjust_font       # the user's size / family settings
            fams, px = adjust_font(key, fams, px)
            avail = {n.lower(): n for n in tkfont.families()}
            name = next((avail[n.lower()] for n in fams if n.lower() in avail), fams[-1])
            f = tkfont.Font(family=name, size=-px, weight=weight)
            self._fonts[key] = f
        return f

    def native_options(self, kind):
        """Option dict for stock Tk widgets of the given kind."""
        c = self.colors
        base = dict(
            frame=dict(bg=c["window"], highlightthickness=0, bd=0),
            label=dict(bg=c["window"], fg=c["fg"], font=self.font("ui"),
                       highlightthickness=0, bd=0, disabledforeground=c["disabled"]),
            entry=dict(bg=c["field"], fg=c["field_fg"], font=self.font("text"),
                       relief="flat", bd=0, highlightthickness=1,
                       highlightbackground=c["border"], highlightcolor=c["border"],
                       insertbackground=c["field_fg"], selectbackground=c["select"],
                       selectforeground=c["select_fg"], disabledbackground=c["window"],
                       disabledforeground=c["disabled"], readonlybackground=c["window"]),
            text=dict(bg=c["field"], fg=c["field_fg"], font=self.font("text"),
                      relief="flat", bd=0, highlightthickness=1, padx=4, pady=2,
                      highlightbackground=c["border"], highlightcolor=c["border"],
                      insertbackground=c["field_fg"], selectbackground=c["select"],
                      selectforeground=c["select_fg"]),
            listbox=dict(bg=c["field"], fg=c["field_fg"], font=self.font("text"),
                         relief="flat", bd=0, highlightthickness=1, activestyle="none",
                         highlightbackground=c["border"], highlightcolor=c["border"],
                         selectbackground=c["select"], selectforeground=c["select_fg"],
                         selectborderwidth=0),
            canvas=dict(bg=c["window"], highlightthickness=0, bd=0),
            toplevel=dict(bg=c["window"]),
        )
        return base[kind]

    # ---- windows --------------------------------------------------------
    TITLE_H = 22

    def window_metrics(self, kind="document"):
        if kind == "document":
            return WinMetrics(1, 1 + self.TITLE_H + 1, 1, 1, 120, 40)
        return WinMetrics(1, 1, 1, 1, 40, 20)

    def paint_window(self, c, w, h, kind, title, active, pressed,
                     closable, zoomable, resizable):
        """Paint window chrome on canvas ``c`` (w*h incl. shadow).

        Returns hit regions: dict of name -> (x1,y1,x2,y2) inclusive, for the
        names "title", "close", "zoom".
        """
        col = self.colors
        d.clear(c)
        d.fill(c, 0, 0, w - 1, h - 1, col["border"])
        d.fill(c, 1, 1, w - 2, h - 2, col["window"])
        regions = {}
        if kind == "document":
            th = self.TITLE_H
            bar = col["accent"] if active else col["shade"]
            d.fill(c, 1, 1, w - 2, th, bar)
            d.hline(c, 1, w - 2, th + 1, col["border"])
            fg = col["accent_fg"] if active else col["fg"]
            f = self.font("title")
            bx = 4
            if closable:
                r = (bx, 4, bx + 13, 17)
                self._chrome_button(c, r, pressed == "close", "x")
                regions["close"] = r
                bx += 18
            rx = w - 5
            if zoomable:
                r = (rx - 13, 4, rx, 17)
                self._chrome_button(c, r, pressed == "zoom", "+")
                regions["zoom"] = r
                rx -= 18
            avail = max(0, rx - bx)
            d.text(c, (bx + rx) // 2, 1 + th // 2,
                   d.ellipsize(title, f, avail), f, fg, "center")
            regions["title"] = (1, 1, w - 2, th)
        return regions

    def _chrome_button(self, c, r, pressed, glyph):
        col = self.colors
        x1, y1, x2, y2 = r
        d.fill(c, x1, y1, x2, y2, col["border"] if pressed else col["face"])
        d.frame(c, x1, y1, x2, y2, col["border"])
        fg = col["light"] if pressed else col["fg"]
        d.text(c, (x1 + x2) // 2 + 1, (y1 + y2) // 2 + 1, glyph, self.font("ui"), fg, "center")

    def paint_grow(self, c, w, h, active):
        d.clear(c)
        c.configure(bg=self.colors["window"])
        if active:
            for off in (4, 8, 12):          # three diagonal grip lines
                for t in range(off):
                    d.fill(c, w - 2 - t, h - 2 - (off - 1 - t), w - 2 - t,
                           h - 2 - (off - 1 - t), self.colors["shade"])

    def paint_desktop(self, c, w, h):
        d.clear(c)
        d.fill(c, 0, 0, w, h, self.colors["desktop"])

    # ---- menus ----------------------------------------------------------
    def format_accel(self, raw):
        return raw.replace("Cmd", "Ctrl") if raw else ""

    def menubar_height(self):
        return 24

    def menubar_layout(self, labels):
        f = self.font("menu")
        x, rects = 4, []
        for s in labels:
            wd = 14 if s == APPLE else f.measure(s)
            rects.append((x, x + wd + 16))
            x += wd + 16
        return rects

    def paint_menubar(self, c, w, h, labels, rects, active):
        col, f = self.colors, self.font("menu")
        d.clear(c)
        d.fill(c, 0, 0, w, h - 1, col["face"])
        d.hline(c, 0, w, h - 1, col["border"])
        for i, (s, (x1, x2)) in enumerate(zip(labels, rects)):
            on = i == active
            if on:
                d.fill(c, x1, 1, x2 - 1, h - 2, col["accent"])
            fg = col["accent_fg"] if on else col["fg"]
            d.text(c, (x1 + x2) // 2, h // 2, "•" if s == APPLE else s, f, fg, "center")

    def menu_layout(self, entries):
        f = self.font("menu")
        ls = f.metrics("linespace")
        rowh = ls + 6
        rows, y, wmax, amax = [], 3, 0, 0
        for e in entries:
            if e["type"] == "separator":
                rows.append((y, y + 6))
                y += 7
                continue
            rows.append((y, y + rowh - 1))
            y += rowh
            wmax = max(wmax, f.measure(e["label"]))
            amax = max(amax, f.measure(self.format_accel(e.get("accel", ""))))
        width = 26 + wmax + (24 + amax if amax else 0) + 18
        return dict(width=width, height=y + 3, rows=rows)

    def paint_menu(self, c, lay, entries, highlight):
        col, f = self.colors, self.font("menu")
        w, h = lay["width"], lay["height"]
        d.clear(c)
        d.fill(c, 0, 0, w - 1, h - 1, col["border"])
        d.fill(c, 1, 1, w - 2, h - 2, col["face"])
        for i, (e, (y1, y2)) in enumerate(zip(entries, lay["rows"])):
            if e["type"] == "separator":
                d.hline(c, 4, w - 5, (y1 + y2) // 2, col["shade"])
                continue
            on = i == highlight and e["enabled"]
            if on:
                d.fill(c, 1, y1, w - 2, y2, col["accent"])
            fg = col["accent_fg"] if on else (col["fg"] if e["enabled"] else col["disabled"])
            my = (y1 + y2) // 2
            if e["checked"]:
                d.text(c, 8, my, "✓" if e["type"] == "check" else "•", f, fg)
            d.text(c, 24, my, e["label"], f, fg)
            if e["type"] == "cascade":
                d.text(c, w - 10, my, "▸", f, fg, "e")
            elif e.get("accel"):
                d.text(c, w - 10, my, self.format_accel(e["accel"]), f, fg, "e")

    # ---- buttons --------------------------------------------------------
    def button_size(self, text, min_width=0):
        f = self.font("ui")
        return max(min_width, f.measure(text) + 28), f.metrics("linespace") + 10

    def paint_button(self, c, w, h, text, pressed, disabled, default, focused):
        col = self.colors
        d.clear(c)
        edge = col["accent"] if default else col["border"]
        d.fill(c, 0, 0, w - 1, h - 1, edge)
        face = col["shade"] if pressed else col["face"]
        d.fill(c, 1, 1, w - 2, h - 2, face)
        if default:
            d.fill(c, 2, 2, w - 3, h - 3, edge)
            d.fill(c, 3, 3, w - 4, h - 4, face)
        fg = col["disabled"] if disabled else col["fg"]
        d.text(c, w // 2 + (1 if pressed else 0), h // 2 + (1 if pressed else 0),
               text, self.font("ui"), fg, "center")

    def toggle_size(self, text, kind):
        f = self.font("ui")
        return 13 + 8 + f.measure(text) + 2, max(15, f.metrics("linespace") + 2)

    def paint_toggle(self, c, w, h, text, kind, checked, pressed, disabled):
        col = self.colors
        d.clear(c)
        y = (h - 13) // 2
        fg = col["disabled"] if disabled else col["fg"]
        bg = col["shade"] if pressed else col["field"]
        if kind == "radio":
            d.disc(c, 0, y, 12, y + 12, bg, col["border"])
            if checked:
                d.disc(c, 4, y + 4, 8, y + 8, fg)
        else:
            d.fill(c, 0, y, 12, y + 12, col["border"])
            d.fill(c, 1, y + 1, 11, y + 11, bg)
            if checked:
                d.text(c, 6, y + 7, "✓", self.font("ui"), fg, "center")
        d.text(c, 21, h // 2, text, self.font("ui"), fg)

    # ---- scrollbars -----------------------------------------------------
    def _bar_geometry(self, L, vertical=True):
        """Main-axis extents (inclusive) of (dec button, inc button, track)
        for a scrollbar of length ``L``.  Override to move the arrows."""
        A, O = self.scroll_arrow, self.scroll_overlap
        return (0, A - 1), (L - A, L - 1), (A - O, L - A + O - 1)

    def scrollbar_layout(self, w, h, orient, first, last):
        """Compute part rectangles.  Parts: dec, inc, thumb, before, after, track.

        ``axis`` = (track_start, track_len, thumb_len, travel) along the bar's
        main axis, used by the widget to translate dragging into ``moveto``.
        """
        vert = orient == "vertical"
        L, T = (h, w) if vert else (w, h)

        def rect(a, b):
            return (0, a, T - 1, b) if vert else (a, 0, b, T - 1)

        dec, inc, (ts, te) = self._bar_geometry(L, vert)
        tl = te - ts + 1
        parts = {"dec": rect(*dec), "inc": rect(*inc),
                 "track": rect(ts, te), "thumb": None, "before": None, "after": None,
                 "axis": (ts, max(tl, 0), 0, 0)}
        span = last - first
        if tl > self.scroll_minthumb and span < 0.9999:
            tlen = min(tl, max(self.scroll_minthumb, int(round(span * tl))))
            travel = tl - tlen
            pos = int(round(first / (1 - span) * travel)) if travel > 0 else 0
            pos = max(0, min(travel, pos))
            ta = ts + pos
            parts["thumb"] = rect(ta, ta + tlen - 1)
            if ta > ts:
                parts["before"] = rect(ts, ta - 1)
            if ta + tlen <= te:
                parts["after"] = rect(ta + tlen, te)
            parts["axis"] = (ts, tl, tlen, travel)
        return parts

    def paint_scrollbar(self, c, w, h, orient, lay, pressed, enabled, borders="ltrb"):
        col = self.colors
        d.clear(c)
        d.fill(c, 0, 0, w - 1, h - 1, col["trough"])
        if lay["thumb"]:
            x1, y1, x2, y2 = lay["thumb"]
            d.fill(c, x1, y1, x2, y2, col["border"])
            d.fill(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, col["shade"] if pressed == "thumb" else col["face"])
        for part, glyph in (("dec", "▲" if orient == "vertical" else "◀"),
                            ("inc", "▼" if orient == "vertical" else "▶")):
            x1, y1, x2, y2 = lay[part]
            d.fill(c, x1, y1, x2, y2, col["border"])
            d.fill(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, col["shade"] if pressed == part else col["face"])
            d.text(c, (x1 + x2) // 2 + 1, (y1 + y2) // 2 + 1, glyph, self.font("small"),
                   col["fg"] if enabled else col["disabled"], "center")

    # ---- misc widgets ---------------------------------------------------
    progress_height = 14

    def paint_progress(self, c, w, h, fraction, indeterminate, phase):
        col = self.colors
        d.clear(c)
        d.fill(c, 0, 0, w - 1, h - 1, col["border"])
        d.fill(c, 1, 1, w - 2, h - 2, col["field"])
        inner = w - 4
        if indeterminate:
            bw = max(10, inner // 4)
            x = 2 + int((inner - bw) * (0.5 - 0.5 * __import__("math").cos(phase)))
            d.fill(c, x, 2, x + bw - 1, h - 3, col["accent"])
        else:
            n = int(round(inner * max(0.0, min(1.0, fraction))))
            d.fill(c, 2, 2, 1 + n, h - 3, col["accent"])

    def group_insets(self, text):
        return (6, self.font("ui").metrics("linespace") + 6, 6, 6)

    def paint_group(self, c, w, h, text):
        col, f = self.colors, self.font("ui")
        d.clear(c)
        c.configure(bg=col["window"])
        top = f.metrics("linespace") // 2
        d.frame(c, 0, top, w - 1, h - 1, col["shade"])
        if text:
            tw = f.measure(text)
            d.fill(c, 8, top - 1, 8 + tw + 5, top + 1, col["window"])
            d.text(c, 11, top, text, f, col["fg"])

    def paint_separator(self, c, w, h, orient):
        d.clear(c)
        if orient == "horizontal":
            d.hline(c, 0, w - 1, h // 2, self.colors["shade"])
        else:
            d.vline(c, w // 2, 0, h - 1, self.colors["shade"])

    def paint_icon(self, c, kind):
        """32x32 alert icon: kind in note / caution / stop."""
        col = self.colors
        d.clear(c)
        tint = {"note": col["accent"], "caution": "#d8a000", "stop": "#b02020"}[kind]
        d.disc(c, 0, 0, 31, 31, tint, col["border"])
        glyph = {"note": "i", "caution": "!", "stop": "×"}[kind]
        c.create_text(16, 16, text=glyph, fill="white",
                      font=tkfont.Font(family=self.font("title").actual("family"), size=-22, weight="bold"))


# --------------------------------------------------------------------------
# Theme manager: registry, current theme, live re-skinning
# --------------------------------------------------------------------------
_registry = {}                    # name -> Theme subclass
_instances = {}                   # name -> cached instance
_current = None
_widgets = weakref.WeakSet()      # live objects with .apply_theme(theme)
_listeners = []


def register_theme(cls):
    """Register a Theme subclass (usable as a class decorator)."""
    _registry[cls.name] = cls
    return cls


def available_themes():
    """List of (name, title) for every registered theme, oldest look first.

    The title carries the theme's ``year`` in parentheses; themes without a
    year (such as "plain") come last.
    """
    ordered = sorted(_registry.items(),
                     key=lambda kv: (kv[1].year is None, kv[1].year or 0, kv[0]))
    return [(n, "%s (%d)" % (c.title, c.year) if c.year else c.title) for n, c in ordered]


def get_theme():
    """The active theme instance (the default plain theme if none was set)."""
    global _current
    if _current is None:
        _current = _instance("plain")
    return _current


def _instance(name):
    if name not in _instances:
        if name not in _registry:
            raise KeyError("unknown theme %r (have: %s)" % (name, ", ".join(_registry)))
        _instances[name] = _registry[name]()
    return _instances[name]


def set_theme(theme, save=False):
    """Activate a theme and restyle every live widget immediately.

    ``theme`` may be a registered name, a Theme subclass or an instance.  Safe
    to call at start-up or while the program is running.  With ``save=True``
    the choice is also stored as the default theme shared by all RetroUI apps
    (see ``retroui.config``); Style / Theme menus should pass it.
    """
    global _current
    if isinstance(theme, str):
        theme = _instance(theme)
    elif isinstance(theme, type):
        _registry.setdefault(theme.name, theme)
        theme = _instance(theme.name)
    elif theme.name not in _instances:
        _registry.setdefault(theme.name, type(theme))
        _instances[theme.name] = theme
    _current = theme
    if save:
        from .config import save_theme
        save_theme(theme.name)
    for obj in sorted(list(_widgets), key=_depth):
        try:
            obj.apply_theme(theme)
        except tk.TclError:
            _widgets.discard(obj)
    for fn in list(_listeners):
        fn(theme)
    root = tk._default_root
    if root is not None:
        try:
            root.update_idletasks()
        except tk.TclError:
            pass
    return theme


def _depth(w):
    """Order so windows restyle (and resize) before their children."""
    try:
        return str(w).count(".")
    except Exception:
        return 0


def on_theme_change(fn):
    """Call ``fn(theme)`` after every theme change.  Returns ``fn``."""
    _listeners.append(fn)
    return fn


def attach(obj):
    """Make ``obj`` (needs ``apply_theme(theme)``) follow theme changes."""
    _widgets.add(obj)


def detach(obj):
    _widgets.discard(obj)


register_theme(Theme)
