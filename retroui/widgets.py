"""Themable widgets.

Two families:

* *Native wrappers* (RFrame, RLabel, REntry, RText, RListbox): real Tk widgets
  whose colours / fonts / borders are pushed from the theme.
* *Painted widgets* (RButton, RCheckbutton, RRadiobutton, RScrollbar,
  RProgressbar, RGroup, RSeparator, RIcon): canvases the theme draws pixel by
  pixel, so a theme can give them any shape it likes.

All of them follow theme changes automatically.
"""

import time
import tkinter as tk

from . import theme as _theme
from .theme import attach, get_theme


# --------------------------------------------------------------------------
# Native wrappers
# --------------------------------------------------------------------------
class _Native:
    kind = "frame"

    def __init__(self, master=None, **kw):
        self._explicit = set(kw)             # options the caller chose themselves
        opts = {k: v for k, v in self._theme_options().items() if k not in kw}
        super().__init__(master, **opts, **kw)
        attach(self)

    def _theme_options(self):
        return get_theme().native_options(self.kind)

    def apply_theme(self, theme):
        opts = {k: v for k, v in self._theme_options().items() if k not in self._explicit}
        self.configure(**opts)


class RFrame(_Native, tk.Frame):
    kind = "frame"


class RLabel(_Native, tk.Label):
    """Label.  ``font_key`` selects a theme font role (ui, title, small, text...)."""
    kind = "label"

    def __init__(self, master=None, font_key="ui", **kw):
        self._font_key = font_key
        super().__init__(master, **kw)

    def _theme_options(self):
        o = dict(get_theme().native_options("label"))
        o["font"] = get_theme().font(self._font_key)
        return o


class REntry(_Native, tk.Entry):
    kind = "entry"


class RText(_Native, tk.Text):
    kind = "text"


class RListbox(_Native, tk.Listbox):
    kind = "listbox"


def adopt(widget, kind="frame"):
    """Make an existing stock Tk widget follow the theme (kind: frame, label,
    entry, text, listbox, canvas, toplevel).  Returns the widget."""
    class _Adapter:
        def apply_theme(self, theme):
            try:
                widget.configure(**theme.native_options(kind))
            except tk.TclError:
                pass
    ad = _Adapter()
    widget._retro_adapter = ad                      # keep alive with the widget
    attach(ad)
    ad.apply_theme(get_theme())
    return widget


# --------------------------------------------------------------------------
# Painted widget base
# --------------------------------------------------------------------------
class _Painted(tk.Canvas):
    _custom = ()

    def __init__(self, master=None, **kw):
        if not hasattr(self, "_opts"):
            self._opts = {}
        tk.Canvas.__init__(self, master, highlightthickness=0, bd=0, takefocus=0,
                           bg=self._parent_bg(master), **kw)
        self._pending = None
        attach(self)
        self.bind("<Configure>", lambda e: self.redraw_soon(), add="+")

    @staticmethod
    def _parent_bg(master):
        try:
            return master.cget("bg")
        except Exception:
            return get_theme().color("window")

    # subclass hooks -------------------------------------------------------
    def remeasure(self):
        """Resize the canvas to the size the theme wants (optional)."""

    def redraw(self):
        raise NotImplementedError

    # machinery ------------------------------------------------------------
    def redraw_soon(self):
        if self._pending is None:
            self._pending = self.after_idle(self._redraw_now)

    def _redraw_now(self):
        self._pending = None
        try:
            tk.Canvas.configure(self, bg=self._parent_bg(self.master))
            self.redraw()
        except tk.TclError:
            pass

    def apply_theme(self, theme):
        self.remeasure()
        self._redraw_now()

    def configure(self, cnf=None, **kw):
        if cnf:
            kw.update(cnf)
        mine = {k: kw.pop(k) for k in list(kw) if k in self._custom}
        if mine:
            self._opts.update(mine)
            self._on_option_change(mine)
            self.remeasure()
            self.redraw_soon()
        if kw or not mine:
            return tk.Canvas.configure(self, **kw)

    config = configure

    def cget(self, key):
        if key in self._opts:
            return self._opts[key]
        return tk.Canvas.cget(self, key)

    def _on_option_change(self, changed):
        pass

    @property
    def disabled(self):
        return self._opts.get("state") == "disabled"

    def _inside(self, e):
        return 0 <= e.x < self.winfo_width() and 0 <= e.y < self.winfo_height()


# --------------------------------------------------------------------------
# Button
# --------------------------------------------------------------------------
class RButton(_Painted):
    _custom = ("text", "command", "state", "default", "min_width")

    def __init__(self, master=None, text="", command=None, default=False,
                 state="normal", min_width=0, **kw):
        self._opts = dict(text=text, command=command, default=default,
                          state=state, min_width=min_width)
        super().__init__(master, **kw)
        self._down = self._armed = False
        self._pulse = None
        self.bind("<ButtonPress-1>", self._press)
        self.bind("<B1-Motion>", self._motion)
        self.bind("<ButtonRelease-1>", self._release)
        self.remeasure()
        self.redraw_soon()

    def remeasure(self):
        o = self._opts
        w, h = get_theme().button_size(o["text"], o["min_width"])
        tk.Canvas.configure(self, width=w, height=h)

    def redraw(self):
        o, w, h = self._opts, self.winfo_width(), self.winfo_height()
        th = get_theme()
        args = (self, w, h, o["text"], self._down, self.disabled, bool(o["default"]), False)
        if th.button_pulse and o["default"] and not self.disabled and not self._down:
            # themes with an animated default button (e.g. Aqua) get a time phase
            th.paint_button(*args, phase=time.monotonic())
            if self._pulse is None:
                self._pulse = self.after(th.button_pulse, self._pulse_tick)
        else:
            th.paint_button(*args)

    def _pulse_tick(self):
        self._pulse = None
        try:
            self.redraw()
        except tk.TclError:          # destroyed while animating
            pass

    def _press(self, e):
        if not self.disabled:
            self._armed = self._down = True
            self.redraw()

    def _motion(self, e):
        if self._armed and self._inside(e) != self._down:
            self._down = self._inside(e)
            self.redraw()

    def _release(self, e):
        fire = self._armed and self._inside(e)
        self._armed = self._down = False
        self.redraw()
        if fire:
            self.invoke()

    def invoke(self):
        cmd = self._opts["command"]
        if cmd and not self.disabled:
            cmd()

    def flash(self, ms=100):
        """Show the pressed look briefly, then invoke (e.g. for Return key)."""
        self._down = True
        self.redraw()
        self.after(ms, self._flash_end)

    def _flash_end(self):
        self._down = False
        try:
            self.redraw()
        except tk.TclError:
            return
        self.invoke()


# --------------------------------------------------------------------------
# Check / radio buttons
# --------------------------------------------------------------------------
class _Toggle(_Painted):
    kind = "check"
    _custom = ("text", "command", "state", "variable", "onvalue", "offvalue", "value")

    def __init__(self, master=None, text="", variable=None, command=None,
                 state="normal", onvalue=1, offvalue=0, value=None, **kw):
        if variable is None:
            variable = tk.StringVar() if self.kind == "radio" else tk.IntVar()
        self._opts = dict(text=text, command=command, state=state, variable=variable,
                          onvalue=onvalue, offvalue=offvalue, value=value)
        self._trace = None
        super().__init__(master, **kw)
        self._bind_var()
        self._down = self._armed = False
        self.bind("<ButtonPress-1>", self._press)
        self.bind("<B1-Motion>", self._motion)
        self.bind("<ButtonRelease-1>", self._release)
        self.bind("<Destroy>", self._destroyed, add="+")
        self.remeasure()
        self.redraw_soon()

    def _bind_var(self):
        v = self._opts["variable"]
        self._trace = (v, v.trace_add("write", lambda *a: self.redraw_soon()))

    def _unbind_var(self):
        if self._trace:
            try:
                self._trace[0].trace_remove("write", self._trace[1])
            except tk.TclError:
                pass
            self._trace = None

    def _on_option_change(self, changed):
        if "variable" in changed:
            self._unbind_var()
            self._bind_var()

    def _destroyed(self, e):
        if e.widget is self:
            self._unbind_var()

    @property
    def checked(self):
        o = self._opts
        try:
            v = o["variable"].get()
        except tk.TclError:
            return False
        return v == (o["value"] if self.kind == "radio" else o["onvalue"])

    def remeasure(self):
        w, h = get_theme().toggle_size(self._opts["text"], self.kind)
        tk.Canvas.configure(self, width=w, height=h)

    def redraw(self):
        get_theme().paint_toggle(self, self.winfo_width(), self.winfo_height(),
                                 self._opts["text"], self.kind, self.checked,
                                 self._down, self.disabled)

    def _press(self, e):
        if not self.disabled:
            self._armed = self._down = True
            self.redraw()

    def _motion(self, e):
        if self._armed and self._inside(e) != self._down:
            self._down = self._inside(e)
            self.redraw()

    def _release(self, e):
        fire = self._armed and self._inside(e)
        self._armed = self._down = False
        if fire:
            self.invoke()
        else:
            self.redraw()

    def invoke(self):
        if self.disabled:
            return
        o = self._opts
        if self.kind == "radio":
            o["variable"].set(o["value"])
        else:
            o["variable"].set(o["offvalue"] if self.checked else o["onvalue"])
        self.redraw()
        if o["command"]:
            o["command"]()


class RCheckbutton(_Toggle):
    kind = "check"


class RRadiobutton(_Toggle):
    kind = "radio"


# --------------------------------------------------------------------------
# Scrollbar (drop-in for tk.Scrollbar: same set()/command protocol)
# --------------------------------------------------------------------------
class RScrollbar(_Painted):
    _custom = ("command", "orient", "borders")

    def __init__(self, master=None, orient="vertical", command=None, borders="ltrb", **kw):
        self._opts = dict(command=command, orient=orient, borders=borders)
        super().__init__(master, **kw)
        self._first, self._last = 0.0, 1.0
        self._pressed = None
        self._after = None
        self._mx = self._my = 0
        self.bind("<ButtonPress-1>", self._press)
        self.bind("<B1-Motion>", self._drag)
        self.bind("<ButtonRelease-1>", self._release)
        self.remeasure()
        self.redraw_soon()

    # tk.Scrollbar protocol -------------------------------------------------
    def set(self, first, last):
        self._first, self._last = float(first), float(last)
        self.redraw_soon()

    def get(self):
        return self._first, self._last

    # geometry ----------------------------------------------------------------
    def remeasure(self):
        t = get_theme().scroll_thickness
        if self._opts["orient"] == "vertical":
            tk.Canvas.configure(self, width=t)
        else:
            tk.Canvas.configure(self, height=t)

    def _layout(self):
        return get_theme().scrollbar_layout(self.winfo_width(), self.winfo_height(),
                                            self._opts["orient"], self._first, self._last)

    def redraw(self):
        lay = self._layout()
        get_theme().paint_scrollbar(self, self.winfo_width(), self.winfo_height(),
                                    self._opts["orient"], lay, self._pressed,
                                    lay["thumb"] is not None, self._opts["borders"])

    def _hit(self, x, y, lay):
        for name in ("dec", "inc", "thumb", "before", "after"):
            r = lay.get(name)
            if r and r[0] <= x <= r[2] and r[1] <= y <= r[3]:
                return name
        return None

    def _axis(self, e):
        return e.y if self._opts["orient"] == "vertical" else e.x

    # interaction ---------------------------------------------------------------
    def _send(self, *args):
        cmd = self._opts["command"]
        if cmd:
            cmd(*args)

    def _act(self, part):
        if part == "dec":
            self._send("scroll", -1, "units")
        elif part == "inc":
            self._send("scroll", 1, "units")
        elif part == "before":
            self._send("scroll", -1, "pages")
        elif part == "after":
            self._send("scroll", 1, "pages")

    def _press(self, e):
        lay = self._layout()
        part = self._hit(e.x, e.y, lay)
        self._mx, self._my = e.x, e.y
        self._pressed = part
        if part == "thumb":
            self._grab = (self._axis(e), lay["thumb"][1 if self._opts["orient"] == "vertical" else 0],
                          lay["axis"])
        elif part:
            self._act(part)
            self._after = self.after(400, self._auto)
        self.redraw()

    def _auto(self):
        self._after = None
        if self._pressed in ("dec", "inc", "before", "after"):
            lay = self._layout()
            cur = self._hit(self._mx, self._my, lay)
            if cur == self._pressed:
                self._act(cur)
            self._after = self.after(60, self._auto)

    def _drag(self, e):
        self._mx, self._my = e.x, e.y
        if self._pressed == "thumb":
            start, thumb0, (ts, tl, tlen, travel) = self._grab
            if travel > 0:
                pos = max(0, min(travel, thumb0 + (self._axis(e) - start) - ts))
                span = self._last - self._first
                self._send("moveto", pos / travel * (1 - span))
        elif self._pressed:
            self.redraw()

    def _release(self, e):
        if self._after:
            self.after_cancel(self._after)
            self._after = None
        self._pressed = None
        self.redraw()


# --------------------------------------------------------------------------
# Progress bar
# --------------------------------------------------------------------------
class RProgressbar(_Painted):
    _custom = ("value", "maximum", "indeterminate")

    def __init__(self, master=None, value=0, maximum=100, indeterminate=False, length=200, **kw):
        self._opts = dict(value=value, maximum=maximum, indeterminate=indeterminate)
        super().__init__(master, width=length, **kw)
        self._phase = 0.0
        self._anim = None
        self.remeasure()
        self.redraw_soon()
        if indeterminate:
            self.start()

    def remeasure(self):
        tk.Canvas.configure(self, height=get_theme().progress_height)

    def redraw(self):
        o = self._opts
        frac = o["value"] / o["maximum"] if o["maximum"] else 0
        get_theme().paint_progress(self, self.winfo_width(), self.winfo_height(), frac,
                                   bool(o["indeterminate"]), self._phase)

    def set(self, value):
        self.configure(value=value)

    def step(self, amount=1):
        self.configure(value=self._opts["value"] + amount)

    def start(self, interval=60):
        self._opts["indeterminate"] = True
        self._tick(interval)

    def _tick(self, interval):
        self._phase += 0.2
        self.redraw_soon()
        self._anim = self.after(interval, self._tick, interval)

    def stop(self):
        if self._anim:
            self.after_cancel(self._anim)
            self._anim = None
        self._opts["indeterminate"] = False
        self.redraw_soon()


# --------------------------------------------------------------------------
# Separator, icon, group box
# --------------------------------------------------------------------------
class RSeparator(_Painted):
    _custom = ("orient",)

    def __init__(self, master=None, orient="horizontal", **kw):
        self._opts = dict(orient=orient)
        super().__init__(master, **({"height": 3} if orient == "horizontal" else {"width": 3}), **kw)
        self.redraw_soon()

    def redraw(self):
        get_theme().paint_separator(self, self.winfo_width(), self.winfo_height(),
                                    self._opts["orient"])


class RIcon(_Painted):
    """Alert icon: kind = 'note' | 'caution' | 'stop'."""
    _custom = ("kind",)

    def __init__(self, master=None, kind="note", **kw):
        self._opts = dict(kind=kind)
        super().__init__(master, **kw)
        self.remeasure()
        self.redraw_soon()

    def remeasure(self):
        w, h = get_theme().icon_size
        tk.Canvas.configure(self, width=w, height=h)

    def redraw(self):
        get_theme().paint_icon(self, self._opts["kind"])


class RGroup(_Painted):
    """Titled group box.  Put children in ``group.body``."""
    _custom = ("text",)

    def __init__(self, master=None, text="", **kw):
        self._opts = dict(text=text)
        super().__init__(master, **kw)
        self.body = RFrame(self)
        self._layout_body()
        self.redraw_soon()

    def _layout_body(self):
        l, t, r, b = get_theme().group_insets(self._opts["text"])
        self.body.place(x=l, y=t, relwidth=1, width=-(l + r), relheight=1, height=-(t + b))

    def remeasure(self):
        self._layout_body()

    def redraw(self):
        get_theme().paint_group(self, self.winfo_width(), self.winfo_height(), self._opts["text"])
        self.body.lift()


# --------------------------------------------------------------------------
# Compound: scrolled text / listbox
# --------------------------------------------------------------------------
class _Scrolled(RFrame):
    _inner = RText

    def __init__(self, master=None, hscroll=False, flush=True, **kw):
        super().__init__(master)
        self.widget = self._inner(self, **kw)
        self.vbar = RScrollbar(self, "vertical", command=self.widget.yview,
                               borders="" if flush else "ltrb")
        self.widget.configure(yscrollcommand=self.vbar.set)
        self.widget.grid(row=0, column=0, sticky="nsew")
        self.vbar.grid(row=0, column=1, sticky="ns")
        self.hbar = self.corner = None
        if hscroll:
            self.hbar = RScrollbar(self, "horizontal", command=self.widget.xview,
                                   borders="" if flush else "ltrb")
            self.widget.configure(xscrollcommand=self.hbar.set)
            self.hbar.grid(row=1, column=0, sticky="ew")
            self.corner = RFrame(self)
            self.corner.grid(row=1, column=1, sticky="nsew")
            self._size_corner(get_theme())
            attach(self)
        self.grid_rowconfigure(0, weight=1)
        self.grid_columnconfigure(0, weight=1)

    def _size_corner(self, theme):
        t = theme.scroll_thickness
        self.corner.configure(width=t, height=t)

    def apply_theme(self, theme):
        super().apply_theme(theme)
        if self.corner is not None:
            self._size_corner(theme)


class ScrolledText(_Scrolled):
    """RText + scrollbar(s).  The text widget is ``.widget`` (also ``.text``)."""
    _inner = RText

    @property
    def text(self):
        return self.widget


class ScrolledListbox(_Scrolled):
    _inner = RListbox

    @property
    def listbox(self):
        return self.widget
