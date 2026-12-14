"""Headless smoke test.

Runs without a display: a permissive stub replaces tkinter when the real one
is unavailable (or when RETROUI_STUB=1), so every theme painter, layout
function and widget constructor is exercised for Python-level errors.
It does NOT check how anything looks - run demo.py for that.
"""

import os
import sys
import types

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))


def install_stub():
    tk = types.ModuleType("tkinter")
    font = types.ModuleType("tkinter.font")

    class TclError(Exception):
        pass

    class Misc:
        def __init__(self, master=None, cnf=None, **kw):
            self.master = master
            self._cfg = dict(kw)
            self.items = []
            self._children = []
            if master is not None and hasattr(master, "_children"):
                master._children.append(self)

        def __getattr__(self, name):          # every other Tk method: no-op
            if name.startswith("__"):
                raise AttributeError(name)
            return lambda *a, **k: None

        def configure(self, cnf=None, **kw):
            self._cfg.update(kw)
        config = configure

        def cget(self, k):
            return self._cfg.get(k, "#ffffff")

        def __getitem__(self, k):
            return self.cget(k)

        def __str__(self):
            return ".w%d" % id(self)

        def lift(self, *a): pass
        def winfo_toplevel(self): return self
        def winfo_width(self): return 120
        def winfo_height(self): return 80
        def winfo_reqwidth(self): return 100
        def winfo_reqheight(self): return 60
        def winfo_rootx(self): return 0
        def winfo_rooty(self): return 0
        def winfo_x(self): return 10
        def winfo_y(self): return 10
        def winfo_screenwidth(self): return 1280
        def winfo_screenheight(self): return 800
        def winfo_viewable(self): return True
        def focus_displayof(self): return None
        def grab_current(self): return None
        def bindtags(self, v=None): return ("a",) if v is None else None
        def geometry(self, s=None): return "100x100+0+0"
        def after(self, *a, **k): return "id"
        def after_idle(self, *a, **k): return "id"
        def bind(self, *a, **k): return None
        def bind_class(self, *a, **k): return None

        # canvas-like recording: items are (kind, coords, options)
        def _mk_kind(kind):
            def _mk(self, *a, **k):
                self.items.append((kind, a, k))
                return len(self.items)
            return _mk
        create_rectangle = _mk_kind("rectangle")
        create_text = _mk_kind("text")
        create_image = _mk_kind("image")
        create_polygon = _mk_kind("polygon")
        create_line = _mk_kind("line")
        def delete(self, *a): self.items.clear()

    class Widget(Misc):
        pass

    class Variable:
        def __init__(self, master=None, value=None, name=None):
            self._v = value if value is not None else self._default
        _default = ""
        def get(self): return self._v
        def set(self, v): self._v = v
        def trace_add(self, *a): return "t"
        def trace_remove(self, *a): pass

    class StringVar(Variable): _default = ""
    class IntVar(Variable): _default = 0

    class PhotoImage:
        def __init__(self, **kw): self.tk = types.SimpleNamespace(call=lambda *a: None)
        def put(self, *a, **k): pass

    for n in ("Tk", "Toplevel", "Canvas", "Frame", "Label", "Entry", "Text", "Listbox"):
        setattr(tk, n, type(n, (Widget,), {}))
    tk.Misc, tk.TclError, tk.StringVar, tk.IntVar, tk.PhotoImage = Misc, TclError, StringVar, IntVar, PhotoImage
    tk._default_root = None

    class Font:
        def __init__(self, **kw): self.kw = kw
        def measure(self, s): return 7 * len(s)
        def metrics(self, k=None): return 14 if k == "linespace" else {"linespace": 14}
        def actual(self, k=None): return "Helvetica" if k else {"family": "Helvetica"}
    font.Font = Font
    font.families = lambda: ["Helvetica", "Monaco", "Geneva"]
    tk.font = font
    sys.modules["tkinter"], sys.modules["tkinter.font"] = tk, font


try:
    if os.environ.get("RETROUI_STUB"):
        raise ImportError
    import tkinter  # noqa: F401
    REAL = True
except ImportError:
    install_stub()
    REAL = False

import tkinter as tk  # noqa: E402
import retroui as ru  # noqa: E402
from retroui import draw  # noqa: E402

ok = 0


def check(cond, msg):
    global ok
    assert cond, msg
    ok += 1


# ---- pure logic ----------------------------------------------------------------
check(ru.accel_sequence("Cmd+N") in ("<Control-n>", "<Command-n>"), "accel")
check(ru.accel_sequence("Cmd+Shift+Z").endswith("-Z>"), "accel shift")
check(draw._insets(20, 6)[0] > 0 and draw._insets(20, 6)[10] == 0, "round insets")
check(draw.rotate_cw(["ab", "cd"]) == ["ca", "db"], "rotate")
check({n for n, _ in ru.available_themes()} >= {"plain", "system6", "win95", "motif",
                                                 "nextstep", "openlook"}, "registry")

root = tk.Tk()

for name in [n for n, _ in ru.available_themes()]:
    th = ru.set_theme(name)
    c = tk.Canvas(root)
    for key in th.fonts:
        th.font(key)
    for kind in ("frame", "label", "entry", "text", "listbox", "canvas", "toplevel"):
        th.native_options(kind)
    for kind in ("document", "dialog", "plain"):
        for active in (True, False):
            th.window_metrics(kind)
            r = th.paint_window(c, 300, 200, kind, "A title", active, "close", True, True, True)
            check(isinstance(r, dict), "window regions")
    if th.grow_size:
        th.paint_grow(c, *th.grow_size, True)
    th.paint_desktop(c, 100, 100)
    labels = [ru.APPLE, "File", "Edit"]
    rects = th.menubar_layout(labels)
    check(len(rects) == 3 and rects[0][1] <= rects[1][0], "menubar layout")
    th.paint_menubar(c, 400, th.menubar_height(), labels, rects, 1)
    entries = [dict(type="command", label="New", accel="Cmd+N", enabled=True, checked=False),
               dict(type="separator", label="", accel="", enabled=True, checked=False),
               dict(type="check", label="Rulers", accel="", enabled=True, checked=True),
               dict(type="command", label="Open", accel="", enabled=False, checked=False),
               dict(type="cascade", label="Sub", accel="", enabled=True, checked=False)]
    lay = th.menu_layout(entries)
    check(len(lay["rows"]) == len(entries), "menu rows")
    th.paint_menu(c, lay, entries, 0)
    bw, bh = th.button_size("OK", 60)
    for st in (dict(pressed=0, disabled=0, default=1), dict(pressed=1, disabled=0, default=0),
               dict(pressed=0, disabled=1, default=0)):
        th.paint_button(c, bw, bh, "OK", st["pressed"], st["disabled"], st["default"], False)
    for kind in ("check", "radio"):
        tw, tht = th.toggle_size("Label", kind)
        for chk in (0, 1):
            th.paint_toggle(c, tw, tht, "Label", kind, chk, chk, 0)
    for orient in ("vertical", "horizontal"):
        for first, last in ((0, 1), (0, .3), (.5, .8), (.9, 1.0)):
            lay = th.scrollbar_layout(16 if orient == "vertical" else 200,
                                      200 if orient == "vertical" else 16, orient, first, last)
            if (first, last) == (0, 1):
                check(lay["thumb"] is None, "no thumb when all visible")
            else:
                t = lay["thumb"]
                tr = lay["track"]
                check(t is not None and tr[0] <= t[0] and tr[1] <= t[1] and t[2] <= tr[2] and t[3] <= tr[3],
                      "thumb inside track %s %s %s" % (orient, first, last))
            th.paint_scrollbar(c, 16, 200, orient, lay, "thumb", lay["thumb"] is not None, "")
    th.paint_progress(c, 100, th.progress_height, .5, False, 0)
    th.paint_progress(c, 100, th.progress_height, .5, True, 1.3)
    th.paint_group(c, 100, 60, "Group")
    th.group_insets("Group")
    th.paint_separator(c, 50, 3, "horizontal")
    for kind in ("note", "caution", "stop"):
        th.paint_icon(c, kind)

# ---- widgets (constructed with whichever tkinter is in use) --------------------
if not REAL:
    app = ru.RetroApp(theme="system6")
    w = ru.RWindow(app, "T", size=(300, 200), menubar=True)
    m = w.menubar.add_menu("File")
    m.add_command("New", command=lambda: None, accelerator="Cmd+N")
    m.add_checkbutton("Flag")
    var = tk.StringVar()
    m.add_radiobutton("R", var, "x")
    m.add_separator()
    m.invoke(0)
    m.invoke(1)
    m.invoke(3 - 1)
    w.menubar.bind_accelerators(w)
    ru.RButton(w.body, text="x", command=lambda: None).invoke()
    ru.RCheckbutton(w.body, text="c").invoke()
    ru.RRadiobutton(w.body, text="r", variable=var, value="x").invoke()
    check(var.get() == "x", "radio sets variable")
    sb = ru.RScrollbar(w.body, command=lambda *a: None)
    sb.set(0.1, 0.4)
    ru.RProgressbar(w.body).set(30)
    ru.RGroup(w.body, text="g")
    ru.ScrolledText(w.body, hscroll=True)
    ru.ScrolledListbox(w.body)
    ru.RLabel(w.body, text="hi")
    for name in [n for n, _ in ru.available_themes()] * 2:
        app.set_theme(name)
    w.zoom()
    w.zoom()

print("OK: %d checks passed (%s tkinter)" % (ok, "real" if REAL else "stub"))
