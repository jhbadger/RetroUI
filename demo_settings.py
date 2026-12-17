#!/usr/bin/env python3
"""RetroUI demo: Control Panels (Settings).

One place for the settings the RetroUI programs keep in the shared settings
file (``~/.config/retroui.json``):

* Appearance - pick the theme every program starts with.  Select a theme to
  see a preview of its windows, buttons and boxes, then "Use This Theme".
* Desktop - a pattern and a colour for the desktop backdrop, instead of the
  theme's own.
* Fonts - the text size, and the fonts used inside windows (an interface font
  and a text font).  Title bars and menus keep the theme's fonts.
* Calculator, Mines and Terminal - the options those programs remember (the
  calculator's type and angle units, the Mines level, the Terminal's colours,
  text size and mouse and keyboard behaviour).
* General - where the settings file is, and a way to put everything back the
  way it was.

Changes are saved as you make them.  Programs read their own settings when
they start (the desktop follows a new theme, backdrop or fonts right away);
ones already open keep what they had.  The window title is the theme's own
word for it ("Control Panels", "System Preferences", "Control Panel"...).

    python3 demo_settings.py [theme]
    python3 demo_settings.py --build-app [DIR]     # macOS "Control Panels.app"
"""

import os
import sys
import tkinter as tk
import tkinter.font as tkfont
from collections import namedtuple

import retroui as ru

# app icon: three slider controls
ICON = ru.Icon.pixel_art([
    "................",
    "..KKKKKKKKKKKK..",
    "..KWWWWWWWWWWK..",
    "..KWKKKKKKKKWK..",
    "..KWWWWWWWWWWK..",
    "..KWWWKKKWWWWK..",
    "..KWKKKKKKKKWK..",
    "..KWWWKKKWWWWK..",
    "..KWWWWWWWWWWK..",
    "..KWKKKKKKKKWK..",
    "..KWWWWWWWWWWK..",
    "..KWWWWWWKKKWK..",
    "..KWWWWWWWWWWK..",
    "..KKKKKKKKKKKK..",
    "................",
    "................",
], {"K": (0, 0, 0), "W": (225, 225, 225)},
    plate=((230, 150, 60), (170, 90, 20)))
APP_OPTIONS = dict(name="Control Panels", icon=ICON)

# one line about each theme, shown under the preview
BLURBS = {
    "system6": "Macintosh System 6: 1-bit, pinstriped title bars, rounded buttons.",
    "win31": "Windows 3.1: navy title bars, black-outlined silver buttons.",
    "win95": "Windows 95: silver 3-D bevels, navy title bars, teal desktop.",
    "motif": "Motif: blue-grey bevels, bold Helvetica, diamond radio buttons.",
    "nextstep": "NeXTSTEP: four greys, black title bars, raised menu cells.",
    "openlook": "OPEN LOOK: oval buttons, menu buttons, elevator scrollbars.",
    "amiga": "Amiga Workbench 2.x/3.x: four colours, blue active borders.",
    "tiger": "Mac OS X Tiger (Aqua): gel buttons, traffic-light window buttons.",
    "platinum": "Mac OS 8/9 Platinum: light-grey bevels, pinstriped title bars.",
    "luna": "Windows XP Luna: rounded blue title bars, soft rounded buttons.",
    "beos": "BeOS R5: yellow title tabs, light grey panels, blue accents.",
    "warp4": "OS/2 Warp 4: bevelled borders, centred titles on teal.",
    "gem": "Atari ST GEM: black-and-white windows on the green desktop.",
    "geos": "GEOS 2.0 (Commodore 64): shadowed dialogs, a \"geos\" menu.",
    "star": "Xerox Star: black window headers, a stippled grey desktop.",
    "cde": "CDE (dtwm): lilac-grey bevels, window-menu and min/max buttons.",
    "sunview": "SunView: 1-bit, stippled borders, black title stripes, cable scrollbars.",
    "riscos": "Acorn RISC OS 3: yellow title bars, back and close icons, flat grey.",
    "palmos": "Palm OS 3: green-grey LCD, black title strip, rounded tap buttons.",
    "turbovision": "Turbo Vision: text-mode blue windows, double-line frames, green buttons.",
    "plain": "Plain: a simple flat grey theme.",
}


# --------------------------------------------------------------------------
# What there is to set (no Tk here, so it can be tested on its own)
# --------------------------------------------------------------------------
# kind: "choice" (one of ``choices``, as (value, label)), "bool", or "size"
# (None for automatic, else one of ``choices``)
Pref = namedtuple("Pref", "key label kind default choices group")

TERMINAL_SIZES = (9, 10, 11, 12, 13, 14, 16, 18, 20, 24)

PANELS = [("appearance", "Appearance"), ("desktop", "Desktop"), ("fonts", "Fonts"),
          ("calculator", "Calculator"), ("mines", "Mines"), ("terminal", "Terminal"),
          ("general", "General")]

PREFS = {
    "calculator": [
        Pref("calc_mode", "Calculator type", "choice", "basic",
             [("basic", "Basic"), ("scientific", "Scientific"),
              ("rpn", "Scientific (RPN)")], "Calculator type"),
        Pref("calc_angle", "Angle units", "choice", "deg",
             [("deg", "Degrees"), ("rad", "Radians"), ("grad", "Grads")],
             "Angle units (scientific calculators)"),
    ],
    "mines": [
        Pref("mines_level", "Level", "choice", "beginner",
             [("beginner", "Beginner (9×9, 10 mines)"),
              ("intermediate", "Intermediate (16×16, 40)"),
              ("expert", "Expert (30×16, 99)"),
              ("custom", "Custom (as last set in Mines)")], "Level"),
        Pref("mines_marks", "Mark squares with ? as well as flags", "bool", True, (),
             "Options"),
    ],
    "terminal": [
        Pref("terminal_scheme", "Colours", "choice", "theme",
             [("theme", "Theme default"), ("dark", "Dark"), ("light", "Light")],
             "Colours"),
        Pref("terminal_font_px", "Text size", "size", None, TERMINAL_SIZES, "Text size"),
        Pref("terminal_mouse", "Send mouse clicks to programs that ask for them",
             "bool", True, (), "Options"),
        Pref("terminal_option_meta", "Option key acts as Meta (Alt)", "bool", True, (),
             "Options"),
    ],
}


def normalize(pref, raw):
    """The stored value ``raw`` if it is valid for ``pref``, else its default
    (so a hand-edited or old settings file can't break a panel)."""
    if pref.kind == "bool":
        return raw if isinstance(raw, bool) else pref.default
    if pref.kind == "size":
        return raw if raw in pref.choices and not isinstance(raw, bool) else None
    return raw if raw in [v for v, _ in pref.choices] else pref.default


def get_pref(pref, config=None):
    config = ru.load_config() if config is None else config
    return normalize(pref, config.get(pref.key))


def set_pref(pref, value):
    """Save one setting (validated).  Returns the value stored."""
    value = normalize(pref, value)
    ru.save_config(**{pref.key: value})
    return value


def all_prefs():
    return [p for plist in PREFS.values() for p in plist]


def groups(panel):
    """A panel's prefs as [(group title, [prefs])], in order."""
    out = []
    for p in PREFS[panel]:
        if out and out[-1][0] == p.group:
            out[-1][1].append(p)
        else:
            out.append((p.group, [p]))
    return out


def best_times(config=None):
    """The Mines best times as display lines."""
    config = ru.load_config() if config is None else config
    best = config.get("mines_best")
    best = best if isinstance(best, dict) else {}
    lines = []
    for key, label in (("beginner", "Beginner"), ("intermediate", "Intermediate"),
                       ("expert", "Expert")):
        b = best.get(key)
        if isinstance(b, dict) and "time" in b:
            lines.append("%s:  %s seconds, %s" % (label, b["time"], b.get("name", "")))
        else:
            lines.append("%s:  –" % label)
    return lines


def reset_all():
    """Delete the shared settings file (theme, program options, best times,
    custom colours).  Returns True if it is gone afterwards."""
    try:
        os.remove(ru.config_path())
    except FileNotFoundError:
        pass
    except OSError:
        return False
    return not os.path.exists(ru.config_path())


def window_title(theme_name):
    """The theme's own name for its settings ("Control Panels", ...)."""
    return ru.shell.SETTINGS_NAMES.get(theme_name, "Settings")


def font_families(fixed_only=False):
    """Installed font families, sorted (needs Tk running).  With
    ``fixed_only``, just the fixed-pitch ones (for the text font)."""
    names = sorted({f for f in tkfont.families() if f and not f.startswith("@")},
                   key=str.lower)
    if not fixed_only:
        return names
    out = []
    for fam in names:
        try:
            if tkfont.Font(family=fam, size=-12).metrics("fixed"):
                out.append(fam)
        except tk.TclError:
            pass
    return out


def theme_choices():
    """[(name, title)] of every theme, in registration order."""
    return list(ru.available_themes())


# --------------------------------------------------------------------------
# The theme preview
# --------------------------------------------------------------------------
class ThemePreview(tk.Canvas):
    """A little desktop with a window in it, painted by *any* theme (not just
    the active one): desktop, window frame, button, check box, radio button
    and progress bar."""

    W, H = 300, 184
    WIN_W, WIN_H = 232, 150

    def __init__(self, master):
        super().__init__(master, width=self.W, height=self.H, highlightthickness=0, bd=0)
        self.parts = []

    def show(self, theme):
        """Paint ``theme``.  Any painter that fails just leaves its part blank."""
        for w in self.parts:
            try:
                w.destroy()
            except tk.TclError:
                pass
        self.parts = []
        self.delete("all")
        self.configure(bg=theme.colors["desktop"])
        self._try(ru.appearance.paint_desktop, self, self.W, self.H, theme)
        chrome = self._canvas(self, self.WIN_W, self.WIN_H, theme.colors["window"])
        self.create_window(34, 16, window=chrome, anchor="nw")
        self._try(theme.paint_window, chrome, self.WIN_W, self.WIN_H, "document", "Preview",
                  True, None, True, True, True)
        m = theme.window_metrics("document")
        x0, y0 = m.left + 12, m.top + 10

        def put(painter, w, h, *args, y):
            c = self._canvas(chrome, w, h, theme.colors["window"])
            chrome.create_window(x0, y, window=c, anchor="nw")
            self._try(painter, c, w, h, *args)

        y = y0
        w, h = theme.toggle_size("Check box", "check")
        put(theme.paint_toggle, w, h, "Check box", "check", True, False, False, y=y)
        y += h + 4
        w, h = theme.toggle_size("Radio button", "radio")
        put(theme.paint_toggle, w, h, "Radio button", "radio", True, False, False, y=y)
        y += h + 6
        put(theme.paint_progress, 120, theme.progress_height, 0.6, False, 0.0, y=y)
        y += theme.progress_height + 8
        w, h = theme.button_size("OK", 64)
        put(theme.paint_button, w, h, "OK", False, False, True, False, y=y)

    def _canvas(self, master, w, h, bg):
        c = tk.Canvas(master, width=w, height=h, highlightthickness=0, bd=0, bg=bg)
        self.parts.append(c)
        return c

    @staticmethod
    def _try(fn, *args):
        try:
            return fn(*args)
        except (tk.TclError, KeyError, ValueError, TypeError, AttributeError, IndexError):
            return None


class DesktopPreview(tk.Canvas):
    """The current theme's desktop with a candidate pattern and colour, and a
    couple of icon-ish labels so there is something to judge it against."""

    W, H = 300, 184

    def __init__(self, master):
        super().__init__(master, width=self.W, height=self.H, highlightthickness=0, bd=0)

    def show(self, pattern, color):
        th = ru.get_theme()
        try:
            ru.appearance.paint_desktop(self, self.W, self.H, th, (pattern, color))
        except (tk.TclError, KeyError, AttributeError):
            self.delete("all")
        c = th.colors
        f = th.font("small")
        for i, label in enumerate(("Home", "Documents", th.title)):
            x, y = 14 + (i % 2) * 90, 16 + (i // 2) * 64
            self.create_rectangle(x, y, x + 28, y + 24, fill=c["window"], outline=c["border"])
            self.create_rectangle(x, y, x + 28, y + 6, fill=c["accent"], outline=c["border"])
            tw = f.measure(label)
            self.create_rectangle(x + 14 - tw // 2 - 3, y + 30, x + 14 + tw // 2 + 3, y + 30 + 14,
                                  fill=c["field"], outline="")
            self.create_text(x + 14, y + 37, text=label, font=f, fill=c["field_fg"])


# --------------------------------------------------------------------------
# The window
# --------------------------------------------------------------------------
STAGE_W, STAGE_H = 500, 370


class ControlPanels:
    def __init__(self, app, panel="appearance"):
        self.app = app
        self.frames = {}
        self.vars = {}              # pref key -> tk variable or ComboBox
        self.win = win = ru.RWindow(app, window_title(ru.get_theme().name),
                                    size=(640, 390), menubar=True, resizable=False)
        self.build_menus()
        body = ru.RFrame(win.body)
        body.pack(fill="both", expand=True, padx=8, pady=8)
        self.listbox = ru.RListbox(body, width=14, height=12, exportselection=False,
                                   selectmode="browse")
        self.listbox.pack(side="left", fill="y", padx=(0, 8))
        for _, title in PANELS:
            self.listbox.insert("end", title)
        self.stage = ru.RFrame(body, width=STAGE_W, height=STAGE_H)
        self.stage.pack(side="left", fill="both", expand=True)
        self.stage.pack_propagate(False)
        self.listbox.bind("<<ListboxSelect>>", self.picked)
        self.current = None
        ru.on_theme_change(self.theme_changed)
        self.show(panel)
        win.fit()

    # ---- menus ----------------------------------------------------------------
    def build_menus(self):
        bar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Control Panels…", command=lambda: ru.about(
            "Control Panels", version=ru.__version__,
            text="A RetroUI demo.\n\nChange the theme and the options the RetroUI "
                 "programs remember.  Changes are saved as you make them.",
            parent=self.win))
        f = bar.add_menu("File")
        for i, (key, title) in enumerate(PANELS):
            f.add_command(title, accelerator="Cmd+%d" % (i + 1),
                          command=lambda k=key: self.show(k))
        f.add_separator()
        f.add_command("Close Window", accelerator="Cmd+W", command=self.win.destroy)
        f.add_command("Quit", accelerator="Cmd+Q", command=self.app.quit)
        bar.bind_accelerators(self.win)

    # ---- switching panels -----------------------------------------------------------
    def picked(self, event=None):
        sel = self.listbox.curselection()
        if sel:
            self.show(PANELS[sel[0]][0])

    def show(self, panel):
        if panel not in dict(PANELS):
            panel = "appearance"
        if self.current is not None and self.current in self.frames:
            self.frames[self.current].pack_forget()
        if panel not in self.frames:
            frame = ru.RFrame(self.stage)
            getattr(self, "build_" + panel)(frame)
            self.frames[panel] = frame
        self.frames[panel].pack(fill="both", expand=True)
        self.current = panel
        idx = [k for k, _ in PANELS].index(panel)
        self.listbox.selection_clear(0, "end")
        self.listbox.selection_set(idx)

    def theme_changed(self, theme):
        try:
            self.win.title(window_title(theme.name))
            self.win.after_idle(self.win.fit)
        except tk.TclError:
            pass

    # ---- Appearance --------------------------------------------------------------------
    def build_appearance(self, f):
        top = ru.RFrame(f)
        top.pack(fill="both", expand=True)
        left = ru.RFrame(top)
        left.pack(side="left", fill="y", padx=(0, 10))
        ru.RLabel(left, text="Theme:", anchor="w").pack(fill="x", pady=(0, 2))
        self.themes = theme_choices()
        self.theme_list = ru.ScrolledListbox(left, width=16, height=12, exportselection=False,
                                             selectmode="browse")
        self.theme_list.pack(fill="y", expand=True)
        lb = self.theme_list.widget
        for _, title in self.themes:
            lb.insert("end", title)
        names = [n for n, _ in self.themes]
        now = ru.get_theme().name
        self.chosen = names.index(now) if now in names else 0
        lb.selection_set(self.chosen)
        lb.see(self.chosen)
        lb.bind("<<ListboxSelect>>", self.theme_picked)
        lb.bind("<Double-Button-1>", lambda e: self.root_after(self.use_theme))

        right = ru.RFrame(top)
        right.pack(side="left", fill="both", expand=True)
        ru.RLabel(right, text="Preview:", anchor="w").pack(fill="x", pady=(0, 2))
        self.preview = ThemePreview(right)
        self.preview.pack(anchor="w")
        self.blurb = tk.StringVar()
        ru.RLabel(right, textvariable=self.blurb, font_key="small", anchor="w",
                  justify="left", wraplength=290).pack(fill="x", pady=(6, 0))
        self.in_use = tk.StringVar()
        ru.RLabel(right, textvariable=self.in_use, anchor="w").pack(fill="x", pady=(6, 0))
        self.use_button = ru.RButton(right, text="Use This Theme", default=True,
                                     min_width=120, command=self.use_theme)
        self.use_button.pack(anchor="e", pady=(8, 0))
        self.show_preview()

    def root_after(self, fn):
        self.win.after(10, fn)

    def theme_picked(self, event=None):
        sel = self.theme_list.widget.curselection()
        if sel:
            self.chosen = sel[0]
            self.show_preview()

    def show_preview(self):
        name, title = self.themes[self.chosen]
        try:
            self.preview.show(ru.theme._instance(name))
        except KeyError:
            pass
        self.blurb.set(BLURBS.get(name, title))
        self.update_in_use()

    def update_in_use(self):
        now = ru.get_theme()
        self.in_use.set("In use: %s" % now.title)
        name = self.themes[self.chosen][0]
        try:
            self.use_button.configure(state="disabled" if name == now.name else "normal")
        except tk.TclError:
            pass

    def use_theme(self):
        name = self.themes[self.chosen][0]
        ru.set_theme(name, save=True)
        self.update_in_use()

    # ---- Desktop ----------------------------------------------------------------------------------
    def build_desktop(self, f):
        self.desk_pattern, self.desk_color = ru.appearance.desktop_settings()
        top = ru.RFrame(f)
        top.pack(fill="both", expand=True)
        left = ru.RFrame(top)
        left.pack(side="left", fill="y", padx=(0, 10))
        ru.RLabel(left, text="Pattern:", anchor="w").pack(fill="x", pady=(0, 2))
        self.patterns = ru.appearance.DESKTOP_PATTERNS
        self.pattern_list = ru.RListbox(left, width=18, height=len(self.patterns),
                                        exportselection=False, selectmode="browse")
        self.pattern_list.pack(fill="y")
        for _, title in self.patterns:
            self.pattern_list.insert("end", title)
        names = [n for n, _ in self.patterns]
        self.pattern_list.selection_set(names.index(self.desk_pattern))
        self.pattern_list.bind("<<ListboxSelect>>", self.pattern_picked)

        right = ru.RFrame(top)
        right.pack(side="left", fill="both", expand=True)
        ru.RLabel(right, text="Preview:", anchor="w").pack(fill="x", pady=(0, 2))
        self.desk_preview = DesktopPreview(right)
        self.desk_preview.pack(anchor="w")
        row = ru.RFrame(right)
        row.pack(fill="x", pady=(10, 0))
        ru.RLabel(row, text="Colour:").pack(side="left", padx=(0, 6))
        self.swatch = tk.Canvas(row, width=34, height=20, highlightthickness=1, bd=0)
        ru.adopt(self.swatch, "canvas")
        self.swatch.configure(highlightthickness=1)
        self.swatch.pack(side="left", padx=(0, 8))
        ru.RButton(row, text="Choose…", min_width=70, command=self.choose_color).pack(side="left")
        ru.RButton(row, text="Theme Colour", command=self.theme_color).pack(side="left", padx=6)
        ru.RLabel(right, text="A colour makes the desktop that colour; with a pattern, the "
                              "pattern is drawn in a shade of it.", font_key="small",
                  anchor="w", justify="left", wraplength=300).pack(fill="x", pady=(8, 0))
        self.show_desktop()

    def show_desktop(self):
        self.desk_preview.show(self.desk_pattern, self.desk_color)
        base = ru.appearance.desktop_base(ru.get_theme(), self.desk_color)
        self.swatch.delete("all")
        self.swatch.create_rectangle(0, 0, 34, 20, fill=base, outline="")

    def pattern_picked(self, event=None):
        sel = self.pattern_list.curselection()
        if sel:
            self.desk_pattern = self.patterns[sel[0]][0]
            self.use_desktop()

    def choose_color(self):
        base = ru.appearance.desktop_base(ru.get_theme(), self.desk_color)
        got = ru.ask_color(base, parent=self.win, title="Desktop Colour")
        if got:
            self.desk_color = ru.appearance.valid_color(got)
            if self.desk_pattern == "theme":          # a colour needs a solid desktop at least
                self.desk_pattern = "solid"
                self.pattern_list.selection_clear(0, "end")
                self.pattern_list.selection_set([n for n, _ in self.patterns].index("solid"))
            self.use_desktop()

    def theme_color(self):
        self.desk_color = None
        self.use_desktop()

    def use_desktop(self):
        ru.appearance.set_desktop(self.desk_pattern, self.desk_color)
        self.show_desktop()

    # ---- Fonts --------------------------------------------------------------------------------------
    def build_fonts(self, f):
        s = ru.appearance.current_fonts()
        g = ru.RGroup(f, text="Text size")
        g.pack(fill="x", pady=(0, 8))
        row = ru.RFrame(g.body)
        row.pack(fill="x", padx=6, pady=4)
        self.scale_var = tk.StringVar(value=str(s["scale"]))
        for value, title in ru.appearance.FONT_SCALES:
            ru.RRadiobutton(row, text=title, variable=self.scale_var, value=str(value),
                            command=self.scale_picked).pack(side="left", padx=(0, 14))

        cols = ru.RFrame(f)
        cols.pack(fill="both", expand=True)
        self.font_lists = {}
        self.font_sample = {}
        for key, title, fixed in (("ui", "Interface font:", False), ("text", "Text font:", True)):
            col = ru.RFrame(cols)
            col.pack(side="left", fill="both", expand=True, padx=(0, 8 if key == "ui" else 0))
            ru.RLabel(col, text=title, anchor="w").pack(fill="x", pady=(0, 2))
            box = ru.ScrolledListbox(col, width=20, height=9, exportselection=False,
                                     selectmode="browse")
            box.pack(fill="both", expand=True)
            names = ["(Theme default)"] + font_families(fixed_only=fixed)
            for n in names:
                box.widget.insert("end", n)
            want = s[key]
            idx = next((i for i, n in enumerate(names) if want and n.lower() == want.lower()), 0)
            box.widget.selection_set(idx)
            box.widget.see(idx)
            box.widget.bind("<<ListboxSelect>>", lambda e, k=key: self.font_picked(k))
            sample = ru.RLabel(col, text="The quick brown fox", anchor="w", font_key=key)
            sample.pack(fill="x", pady=(4, 0))
            self.font_lists[key] = (box.widget, names)
            self.font_sample[key] = sample
        bottom = ru.RFrame(f)
        bottom.pack(fill="x", pady=(8, 0))
        ru.RLabel(bottom, text="Title bars and menus keep the theme's fonts.",
                  font_key="small", anchor="w").pack(side="left")
        ru.RButton(bottom, text="Use These Fonts", default=True, min_width=120,
                   command=self.use_fonts).pack(side="right")
        for key in ("ui", "text"):
            self.font_picked(key)

    def chosen_family(self, key):
        box, names = self.font_lists[key]
        sel = box.curselection()
        return None if not sel or sel[0] == 0 else names[sel[0]]

    def font_picked(self, key):
        """Show the highlighted family in its sample (without applying it)."""
        fam = self.chosen_family(key)
        scale = float(self.scale_var.get())
        px = max(ru.appearance.MIN_PX, int(round((12 if key == "ui" else 12) * scale)))
        try:
            font = tkfont.Font(family=fam, size=-px) if fam else ru.get_theme().font(key)
            self.font_sample[key].configure(font=font)
            self.font_sample[key]._sample_font = font
        except tk.TclError:
            pass

    def scale_picked(self):
        ru.appearance.set_fonts(scale=float(self.scale_var.get()))
        for key in ("ui", "text"):
            self.font_picked(key)

    def use_fonts(self):
        ru.appearance.set_fonts(ui=self.chosen_family("ui"), text=self.chosen_family("text"))

    # ---- the program panels ---------------------------------------------------------------------
    def build_prefs(self, f, panel):
        for title, prefs in groups(panel):
            g = ru.RGroup(f, text=title)
            g.pack(fill="x", pady=(0, 8))
            inner = ru.RFrame(g.body)
            inner.pack(fill="x", padx=6, pady=4)
            for p in prefs:
                self.build_pref(inner, p)
        note = ru.RLabel(f, text="Programs read these when they start.", font_key="small",
                         anchor="w")
        note.pack(fill="x", side="bottom")

    def build_pref(self, parent, p):
        value = get_pref(p)
        if p.kind == "choice":
            var = tk.StringVar(value=value)
            for v, label in p.choices:
                ru.RRadiobutton(parent, text=label, variable=var, value=v,
                                command=lambda p=p, var=var: set_pref(p, var.get())).pack(
                                    anchor="w", pady=1)
        elif p.kind == "bool":
            var = tk.IntVar(value=1 if value else 0)
            ru.RCheckbutton(parent, text=p.label, variable=var,
                            command=lambda p=p, var=var: set_pref(p, bool(var.get()))).pack(
                                anchor="w", pady=1)
        else:                                   # size
            items = ["Automatic"] + [str(n) for n in p.choices]
            idx = 0 if value is None else items.index(str(value))
            row = ru.RFrame(parent)
            row.pack(anchor="w", pady=1)
            ru.RLabel(row, text="Size in pixels:").pack(side="left", padx=(0, 8))
            var = ru.ComboBox(row, items=items, index=idx,
                              command=lambda i, p=p: set_pref(p, None if i == 0 else p.choices[i - 1]))
            var.pack(side="left")
        self.vars[p.key] = var

    def build_calculator(self, f):
        self.build_prefs(f, "calculator")

    def build_mines(self, f):
        self.build_prefs(f, "mines")
        g = ru.RGroup(f, text="Best times")
        g.pack(fill="x", pady=(0, 8))
        self.best_var = tk.StringVar(value="\n".join(best_times()))
        ru.RLabel(g.body, textvariable=self.best_var, anchor="w", justify="left").pack(
            fill="x", padx=6, pady=4)
        ru.RButton(g.body, text="Clear Best Times…", command=self.clear_best).pack(
            anchor="e", padx=6, pady=(0, 4))

    def build_terminal(self, f):
        self.build_prefs(f, "terminal")

    def clear_best(self):
        if ru.confirm("Forget all the Mines best times?", title="Mines", yes="Clear",
                      parent=self.win):
            ru.save_config(mines_best={})
            self.best_var.set("\n".join(best_times()))

    # ---- General -------------------------------------------------------------------------------------
    def build_general(self, f):
        g = ru.RGroup(f, text="Settings file")
        g.pack(fill="x", pady=(0, 8))
        ru.RLabel(g.body, text=ru.config_path(), anchor="w", justify="left",
                  wraplength=STAGE_W - 60, font_key="small").pack(fill="x", padx=6, pady=(4, 2))
        ru.RLabel(g.body, text="Every RetroUI program reads and writes this one file.",
                  anchor="w", font_key="small").pack(fill="x", padx=6, pady=(0, 4))
        g = ru.RGroup(f, text="Reset")
        g.pack(fill="x", pady=(0, 8))
        ru.RLabel(g.body, anchor="w", justify="left", wraplength=STAGE_W - 60,
                  text="Put every setting back to its default: the theme, the program "
                       "options above, Mines best times and saved custom colours.  "
                       "Documents, bookmarks and other data are not touched.").pack(
                           fill="x", padx=6, pady=(4, 4))
        ru.RButton(g.body, text="Reset All Settings…", command=self.reset).pack(
            anchor="e", padx=6, pady=(0, 4))

    def reset(self):
        if not ru.confirm("Put every RetroUI setting back to its default?\n\n"
                          "Programs that are already open keep their current theme "
                          "until they are restarted.", title="Reset All Settings",
                          yes="Reset", parent=self.win):
            return
        if not reset_all():
            ru.alert("The settings file could not be removed.", title="Reset All Settings",
                     icon="stop", parent=self.win)
            return
        ru.appearance.reload()
        ru.appearance.apply()                 # desktop and fonts back to the theme's own
        for key in ("desktop", "fonts"):      # rebuild these from the defaults when shown
            frame = self.frames.pop(key, None)
            if frame is not None:
                frame.destroy()
        self.refresh_values()

    def refresh_values(self):
        """Show the (default) values again after a reset."""
        by_key = {p.key: p for p in all_prefs()}
        for key, var in self.vars.items():
            p = by_key[key]
            value = get_pref(p)
            if isinstance(var, ru.ComboBox):
                var.select(0 if value is None else list(p.choices).index(value) + 1)
            elif p.kind == "bool":
                var.set(1 if value else 0)
            else:
                var.set(value)
        if "mines" in self.frames:
            self.best_var.set("\n".join(best_times()))


def main(theme=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("platinum"), icon=ICON)
    ControlPanels(app)
    app.mainloop()


if __name__ == "__main__":
    if ru.handle_app_args(sys.argv[1:], __file__, **APP_OPTIONS):
        sys.exit()
    main(sys.argv[1] if len(sys.argv) > 1 else None)
