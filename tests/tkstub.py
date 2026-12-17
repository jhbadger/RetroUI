"""A permissive stand-in for tkinter, for running retroui without Tk or a display.

Every Tk method not defined here is a no-op; canvas ``create_*`` calls are
recorded in ``canvas.items`` as ``(kind, coords, options)`` so painters can be
inspected (tests/render_preview.py turns them into PNGs).
"""

import sys
import types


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
        def width(self): return 24
        def height(self): return 16
        def zoom(self, *a): return self
        def subsample(self, *a): return self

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
