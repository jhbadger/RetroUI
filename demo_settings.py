#!/usr/bin/env python3
"""RetroUI demo: Control Panels (Settings).

One place for the settings the RetroUI programs keep in the shared settings
file (``~/.config/retroui.json``):

* Appearance - pick the theme every program starts with.  Select a theme to
  see a preview of its windows, buttons and boxes, then "Use This Theme".
* Calculator, Mines and Terminal - the options those programs remember (the
  calculator's type and angle units, the Mines level, the Terminal's colours,
  text size and mouse and keyboard behaviour).
* General - where the settings file is, and a way to put everything back the
  way it was.

Changes are saved as you make them.  Programs read their own settings when
they start (the desktop follows a new theme right away); ones already open
keep what they had.  The window title follows the theme ("Control Panels" on
the Mac themes, "Control Panel" on the Windows ones, "Settings" elsewhere).

    python3 demo_settings.py [theme]
    python3 demo_settings.py --build-app [DIR]     # macOS "Control Panels.app"
"""

import os
import sys
import tkinter as tk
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

MAC_THEMES = {"system6", "platinum", "tiger"}
WINDOWS_THEMES = {"win31", "win95", "luna"}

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
    "plain": "Plain: a simple flat grey theme.",
}


# --------------------------------------------------------------------------
# What there is to set (no Tk here, so it can be tested on its own)
# --------------------------------------------------------------------------
# kind: "choice" (one of ``choices``, as (value, label)), "bool", or "size"
# (None for automatic, else one of ``choices``)
Pref = namedtuple("Pref", "key label kind default choices group")

TERMINAL_SIZES = (9, 10, 11, 12, 13, 14, 16, 18, 20, 24)

PANELS = [("appearance", "Appearance"), ("calculator", "Calculator"), ("mines", "Mines"),
          ("terminal", "Terminal"), ("general", "General")]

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
    if theme_name in MAC_THEMES:
        return "Control Panels"
    if theme_name in WINDOWS_THEMES:
        return "Control Panel"
    return "Settings"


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
        self._try(theme.paint_desktop, self, self.W, self.H)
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


# --------------------------------------------------------------------------
# The window
# --------------------------------------------------------------------------
STAGE_W, STAGE_H = 480, 350


class ControlPanels:
    def __init__(self, app, panel="appearance"):
        self.app = app
        self.frames = {}
        self.vars = {}              # pref key -> tk variable or ComboBox
        self.win = win = ru.RWindow(app, window_title(ru.get_theme().name),
                                    size=(620, 370), menubar=True, resizable=False)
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
