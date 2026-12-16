"""More themable controls: drop-down list, slider, picture, tool tips, fonts.

* ``ComboBox``: a button showing the chosen item that drops a menu of the others.
* ``Slider``: a themed scroll bar used as a value control (``value`` between
  ``minimum`` and ``maximum``), horizontal or vertical.
* ``ImageBox``: shows a picture (PNG or GIF), optionally scaled to fit.
* ``DrawBox``: a drawing surface with ``line``, ``rect``, ``oval``, ``polygon``,
  ``write``, ``pset`` and ``clear``.
* ``tooltip(widget, text)``: a hint that appears when the pointer rests on a widget.
* ``adjust_font(widget, size, bold, italic)``: give a widget another font size/style.
"""

import base64
import tkinter as tk
import tkinter.font as tkfont

from .stddialogs import PopupButton
from .theme import get_theme
from .widgets import RFrame, RLabel, RScrollbar, _Native


# --------------------------------------------------------------------------
# Combo box
# --------------------------------------------------------------------------
class ComboBox(PopupButton):
    """Drop-down list: ``items`` (a list of strings), ``index`` (-1 = nothing
    chosen) and ``text`` (the chosen item).  ``command(index)`` runs when the
    user picks an item."""

    def __init__(self, master=None, items=(), index=-1, command=None, **kw):
        super().__init__(master, choices=list(items), index=index, command=command, **kw)

    def _label(self):
        if not 0 <= self.index < len(self.choices):
            return "          ▾"
        return "%s  ▾" % self.choices[self.index]

    def set_choices(self, choices, index=-1):
        self.choices = list(choices)
        self.index = index if 0 <= index < len(self.choices) else -1
        self.configure(text=self._label())

    def select(self, index):
        self.index = index if 0 <= index < len(self.choices) else -1
        self.configure(text=self._label())

    @property
    def text(self):
        return self.choices[self.index] if 0 <= self.index < len(self.choices) else ""


# --------------------------------------------------------------------------
# Slider (a scroll bar that holds a value)
# --------------------------------------------------------------------------
class Slider(RScrollbar):
    """``value`` from ``minimum`` to ``maximum``.  ``step`` is what the arrows
    change it by, ``page`` what clicking beside the thumb does.
    ``command(value)`` runs whenever the user changes it."""

    THUMB = 0.12                     # the thumb's share of the track

    def __init__(self, master=None, orient="horizontal", minimum=0, maximum=100,
                 value=0, step=1, page=10, command=None, **kw):
        self.minimum, self.maximum = minimum, maximum
        self.step, self.page = max(1, step), max(1, page)
        self._value = value
        self.on_change = command
        super().__init__(master, orient=orient, command=self._moved, **kw)
        self._sync()

    @property
    def value(self):
        return self._value

    @value.setter
    def value(self, v):
        self._value = max(self.minimum, min(self.maximum, int(round(v))))
        self._sync()

    def set_range(self, minimum, maximum):
        self.minimum, self.maximum = minimum, max(minimum, maximum)
        self.value = self._value

    def _sync(self):
        span = max(1, self.maximum - self.minimum)
        first = (self._value - self.minimum) / span * (1 - self.THUMB)
        self.set(first, first + self.THUMB)

    def _moved(self, what, amount=None, unit=None):
        old = self._value
        if what == "moveto":
            frac = float(amount) / (1 - self.THUMB)
            self._value = self.minimum + int(round(frac * (self.maximum - self.minimum)))
        else:
            n = int(float(amount)) * (self.step if unit == "units" else self.page)
            self._value = self._value + n
        self._value = max(self.minimum, min(self.maximum, self._value))
        self._sync()
        if self._value != old and self.on_change:
            self.on_change(self._value)


# --------------------------------------------------------------------------
# Picture
# --------------------------------------------------------------------------
class ImageBox(RFrame):
    """A picture.  ``data`` is PNG or GIF bytes, or a path to such a file.
    With ``stretch`` it is scaled (by whole factors) to fit the box."""

    def __init__(self, master=None, data=None, stretch=False, **kw):
        super().__init__(master, **kw)
        self.stretch = stretch
        self._data = None
        self._photo = None
        self._label = tk.Label(self, bd=0, highlightthickness=0)
        self._label.place(relx=0.5, rely=0.5, anchor="center")
        self.bind("<Configure>", lambda e: self._show(), add="+")
        self.picture = data

    @property
    def picture(self):
        return self._data

    @picture.setter
    def picture(self, data):
        if isinstance(data, str) and data:
            with open(data, "rb") as fh:
                data = fh.read()
        self._data = bytes(data) if data else None
        self._show()

    def _show(self):
        if not self._data:
            self._photo = None
            self._label.configure(image="")
            return
        try:
            photo = tk.PhotoImage(master=self, data=base64.b64encode(self._data))
        except tk.TclError:
            self._label.configure(image="", text="?")
            return
        w, h = self.winfo_width(), self.winfo_height()
        if self.stretch and w > 1 and h > 1:
            iw, ih = photo.width(), photo.height()
            if iw < w and ih < h:
                k = max(1, min(w // iw, h // ih))
                photo = photo.zoom(k, k)
            elif iw > w or ih > h:
                k = max(1, -(-iw // w), -(-ih // h))      # ceil(iw / w), ceil(ih / h)
                photo = photo.subsample(k, k)
        self._photo = photo                      # keep a reference
        self._label.configure(image=photo, bg=self.cget("bg"))

    def apply_theme(self, theme):
        super().apply_theme(theme)
        self._label.configure(bg=self.cget("bg"))


# --------------------------------------------------------------------------
# Drawing surface
# --------------------------------------------------------------------------
class DrawBox(_Native, tk.Canvas):
    """A canvas to draw on, in pixels from its top-left corner.  Colours are
    names ("red") or "#rrggbb"; ``fill`` "" leaves a shape hollow.  Every
    drawing call returns the canvas item, so ``delete(item)`` removes it."""
    kind = "canvas"

    def _theme_options(self):
        th = get_theme()
        o = dict(th.native_options("canvas"))
        o.update(bg=th.colors["field"], highlightthickness=1,
                 highlightbackground=th.colors["border"])
        return o

    def line(self, x1, y1, x2, y2, color="black", width=1):
        return self.create_line(x1, y1, x2, y2, fill=color, width=width)

    def rect(self, x1, y1, x2, y2, color="black", fill="", width=1):
        return self.create_rectangle(x1, y1, x2, y2, outline=color, fill=fill, width=width)

    def oval(self, x1, y1, x2, y2, color="black", fill="", width=1):
        return self.create_oval(x1, y1, x2, y2, outline=color, fill=fill, width=width)

    def circle(self, x, y, r, color="black", fill="", width=1):
        return self.create_oval(x - r, y - r, x + r, y + r, outline=color, fill=fill,
                                width=width)

    def polygon(self, *points, color="black", fill=""):
        return self.create_polygon(*points, outline=color, fill=fill)

    def write(self, x, y, s, color="black", size=0, bold=False, anchor="nw"):
        """Draw the text ``s`` with its ``anchor`` point at x, y."""
        item = self.create_text(x, y, text=str(s), fill=color, anchor=anchor)
        if size or bold:
            f = tkfont.Font(font=self.itemcget(item, "font"))
            if size:
                f.configure(size=-abs(int(size)) if f.actual("size") < 0 else int(size))
            if bold:
                f.configure(weight="bold")
            self._fonts = getattr(self, "_fonts", []) + [f]      # keep references
            self.itemconfigure(item, font=f)
        return item

    def pset(self, x, y, color="black"):
        """Colour the single pixel at x, y."""
        return self.create_rectangle(x, y, x + 1, y + 1, outline=color, fill=color)

    def clear(self):
        self.delete("all")


# --------------------------------------------------------------------------
# Tool tips
# --------------------------------------------------------------------------
class _Tip:
    DELAY = 600

    def __init__(self, widget, text):
        self.widget, self.text = widget, text
        self._job = None
        self._win = None
        for seq, fn in (("<Enter>", self._enter), ("<Leave>", self._hide),
                        ("<ButtonPress>", self._hide), ("<Destroy>", self._hide)):
            widget.bind(seq, fn, add="+")

    def _enter(self, e):
        self._hide()
        if self.text:
            self._job = self.widget.after(self.DELAY, self._show)

    def _show(self):
        self._job = None
        try:
            x = self.widget.winfo_pointerx() + 12
            y = self.widget.winfo_pointery() + 16
            th = get_theme()
            win = self._win = tk.Toplevel(self.widget)
            win.withdraw()
            win.overrideredirect(True)
            tk.Label(win, text=self.text, font=th.font("small"), bg="#ffffe1", fg="#000000",
                     bd=1, relief="solid", padx=4, pady=1).pack()
            win.geometry("+%d+%d" % (x, y))
            win.deiconify()
            win.lift()
        except tk.TclError:
            self._win = None

    def _hide(self, e=None):
        if self._job is not None:
            try:
                self.widget.after_cancel(self._job)
            except tk.TclError:
                pass
            self._job = None
        if self._win is not None:
            try:
                self._win.destroy()
            except tk.TclError:
                pass
            self._win = None


def tooltip(widget, text):
    """Show ``text`` when the pointer rests on ``widget``; returns the tip."""
    tip = getattr(widget, "_retro_tip", None)
    if tip is None:
        tip = widget._retro_tip = _Tip(widget, text)
    tip.text = text
    return tip


# --------------------------------------------------------------------------
# Fonts
# --------------------------------------------------------------------------
def adjust_font(widget, size=0, bold=False, italic=False):
    """Give ``widget`` a copy of its font with another ``size`` (0 = keep) and
    style.  (Call ``widget.apply_theme(theme)`` to get the theme's font back.)"""
    f = tkfont.Font(font=widget.cget("font"))
    if size:
        f.configure(size=-abs(int(size)) if f.actual("size") < 0 else int(size))
    if bold:
        f.configure(weight="bold")
    if italic:
        f.configure(slant="italic")
    widget.configure(font=f)
    widget._retro_font = f                       # keep a reference
    return f
