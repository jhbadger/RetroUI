"""Menus: a data model (RMenu), a menu bar (RMenuBar) and popup/context menus.

Menu look is entirely the theme's job (``menubar_layout/paint_menubar`` and
``menu_layout/paint_menu``).  Behaviour follows the classic Mac model: press on
a title, drag to an item and release to choose it - or click once to keep the
menu open, then click an item.
"""

import os
import sys
import time
import tkinter as tk

from . import draw as d
from .theme import APPLE, attach, detach, get_theme
from .widgets import _Painted

_MAC = sys.platform == "darwin"
_MODS = {"cmd": "Command" if _MAC else "Control", "ctrl": "Control",
         "shift": "Shift", "opt": "Option" if _MAC else "Alt", "alt": "Alt"}


def accel_sequence(raw):
    """'Cmd+Shift+N' -> Tk binding sequence ('<Control-Shift-N>' off macOS)."""
    parts = raw.replace(" ", "").split("+")
    key = parts[-1]
    mods = [_MODS[p.lower()] for p in parts[:-1]]
    if len(key) == 1:
        key = key.upper() if "Shift" in mods else key.lower()
    return "<" + "-".join(mods + [key]) + ">"


# --------------------------------------------------------------------------
# Model
# --------------------------------------------------------------------------
class RMenu:
    """An ordered list of entries.  Mirrors the tk.Menu method names."""

    def __init__(self, label=""):
        self.label = label
        self.entries = []

    # building ------------------------------------------------------------
    def _add(self, **e):
        e.setdefault("state", "normal")
        e.setdefault("accelerator", "")
        e.setdefault("command", None)
        self.entries.append(e)
        return len(self.entries) - 1

    def add_command(self, label, command=None, accelerator="", state="normal"):
        return self._add(type="command", label=label, command=command,
                         accelerator=accelerator, state=state)

    def add_checkbutton(self, label, variable=None, command=None, accelerator="",
                        onvalue=1, offvalue=0, state="normal"):
        variable = variable or tk.IntVar()
        return self._add(type="check", label=label, variable=variable, command=command,
                         accelerator=accelerator, onvalue=onvalue, offvalue=offvalue, state=state)

    def add_radiobutton(self, label, variable, value, command=None, accelerator="", state="normal"):
        return self._add(type="radio", label=label, variable=variable, value=value,
                         command=command, accelerator=accelerator, state=state)

    def add_separator(self):
        return self._add(type="separator", label="")

    def add_cascade(self, label, menu, state="normal"):
        return self._add(type="cascade", label=label, menu=menu, state=state)

    # editing ---------------------------------------------------------------
    def index(self, ref):
        if isinstance(ref, int):
            return ref
        for i, e in enumerate(self.entries):
            if e["label"] == ref:
                return i
        raise KeyError(ref)

    def entryconfigure(self, ref, **kw):
        self.entries[self.index(ref)].update(kw)

    entryconfig = entryconfigure

    def delete(self, ref):
        del self.entries[self.index(ref)]

    def clear(self):
        self.entries.clear()

    # behaviour -------------------------------------------------------------
    def rendered(self):
        out = []
        for e in self.entries:
            checked = False
            try:
                if e["type"] == "check":
                    checked = e["variable"].get() == e["onvalue"]
                elif e["type"] == "radio":
                    checked = e["variable"].get() == e["value"]
            except tk.TclError:
                pass
            out.append(dict(type=e["type"], label=e["label"], accel=e["accelerator"],
                            enabled=e["state"] != "disabled", checked=checked))
        return out

    def invoke(self, ref):
        e = self.entries[self.index(ref)]
        if e["state"] == "disabled" or e["type"] in ("separator", "cascade"):
            return
        if e["type"] == "check":
            v = e["variable"]
            v.set(e["offvalue"] if v.get() == e["onvalue"] else e["onvalue"])
        elif e["type"] == "radio":
            e["variable"].set(e["value"])
        if e["command"]:
            e["command"]()

    def bind_accelerators(self, widget):
        """Bind every entry's accelerator on ``widget`` (usually a window)."""
        for i, e in enumerate(self.entries):
            if e["type"] == "cascade":
                e["menu"].bind_accelerators(widget)
            elif e["accelerator"]:
                try:
                    widget.bind(accel_sequence(e["accelerator"]),
                                lambda ev, m=self, i=i: (m.invoke(i), "break")[1], add="+")
                except (tk.TclError, KeyError):
                    pass

    def popup(self, widget, event=None, x=None, y=None):
        """Post as a context menu at the pointer (or at x, y in screen coords)."""
        if event is not None:
            x, y = event.x_root, event.y_root
        elif x is None:
            x, y = widget.winfo_pointerx(), widget.winfo_pointery()
        MenuSession(widget, self, x, y)


def main_menu(menus):
    """One menu holding each of ``menus`` (a menu bar's titled menus) as a
    submenu: the vertical "Main Menu" of themes without a menu bar.  The
    system (Apple) slot is called "Info".  Menus with no entries are left
    out; returns None when nothing is left.
    """
    top = RMenu("Main Menu")
    for m in menus:
        if m.entries:
            top.add_cascade("Info" if m.label == APPLE else m.label, m)
    return top if top.entries else None

# --------------------------------------------------------------------------
# One popup window
# --------------------------------------------------------------------------
class _Popup:
    def __init__(self, master, menu, x, y):
        th = get_theme()
        self.menu = menu
        self.entries = menu.rendered()
        self.lay = th.menu_layout(self.entries)
        self.highlight = None
        self.child_index = None
        W, H = self.lay["width"] + th.menu_shadow, self.lay["height"] + th.menu_shadow
        # Parent is the (hidden) root, like every other RetroUI window: it must
        # not be the grab holder or one of its descendants (their events would
        # bypass the session), and a child of a borderless window can end up
        # hidden on some platforms.
        self.win = tk.Toplevel(tk._default_root or master.winfo_toplevel())
        self.win.withdraw()
        self.win.overrideredirect(True)
        try:
            self.win.attributes("-topmost", True)
        except tk.TclError:
            pass
        self.canvas = tk.Canvas(self.win, width=W, height=H, highlightthickness=0, bd=0,
                                bg=th.color("window"))
        self.canvas.pack()
        sw, sh = self.win.winfo_screenwidth(), self.win.winfo_screenheight()
        x = max(0, min(x, sw - W))
        y = max(0, min(y, sh - H))
        self.x, self.y, self.w, self.h = x, y, W, H
        self.win.geometry("%dx%d+%d+%d" % (W, H, x, y))
        self.paint()
        self.win.deiconify()
        self.win.lift()
        self.win.update_idletasks()
        # Some Tk builds (notably macOS Aqua) show a freshly mapped borderless
        # window blank until it is drawn again, so repaint once it is up.
        self.canvas.bind("<Map>", lambda e: self.paint())
        for ms in (10, 60):
            self.win.after(ms, self._repaint)

    def _repaint(self):
        try:
            self.win.lift()        # window clicks raise their window; stay above it
            self.paint()
        except tk.TclError:
            pass

    def paint(self):
        get_theme().paint_menu(self.canvas, self.lay, self.entries, self.highlight)

    def set_highlight(self, i):
        if i != self.highlight:
            self.highlight = i
            self.paint()

    def hit(self, xr, yr):
        """None if outside; -1 if inside but not on an entry; else entry index."""
        x, y = xr - self.x, yr - self.y
        if not (0 <= x < self.lay["width"] and 0 <= y < self.lay["height"]):
            return None
        for i, (y1, y2) in enumerate(self.lay["rows"]):
            if y1 <= y <= y2 and self.entries[i]["type"] != "separator":
                return i
        return -1

    def destroy(self):
        try:
            self.win.destroy()
        except tk.TclError:
            pass


# --------------------------------------------------------------------------
# Interaction: one open-menu "session" (captures the mouse until it ends)
# --------------------------------------------------------------------------
class MenuSession:
    def __init__(self, widget, menu, x, y, bar=None, index=None):
        self.bar, self.index = bar, index
        self.stack = []
        self.sticky = self.moved = self.swallow = self.closed = False
        self.chosen = None
        self.widget = widget
        self._t0 = time.time()
        self._open(menu, x, y)
        self.holder = widget if bar is not None else self.stack[0].canvas
        self.tag = "RetroMenuSession%d" % id(self)
        h = self.holder
        self._old_tags = h.bindtags()
        h.bindtags((self.tag,) + self._old_tags)
        for seq, fn in (("<Motion>", self.on_motion), ("<ButtonPress-1>", self.on_press),
                        ("<ButtonRelease-1>", self.on_release),
                        ("<Escape>", lambda e: self.finish(None) or "break")):
            h.bind_class(self.tag, seq, fn)
        try:
            h.focus_set()
        except tk.TclError:
            pass
        # An explicit Tk grab is unreliable for multi-window menus on some
        # platforms (macOS may then deliver no mouse events to the popup at all),
        # so by default we don't grab.  Presses anywhere in the app are seen via
        # bind_all instead, which lets us dismiss the menu on an outside click.
        if os.environ.get("RETROUI_GRAB"):
            self._grab(10)
        self.widget.bind_all("<ButtonPress-1>", self.on_press, add="+")

    def _grab(self, tries):
        if self.closed:
            return
        try:
            self.holder.grab_set()
        except tk.TclError:
            if tries:
                self.holder.after(20, self._grab, tries - 1)

    # popup stack ---------------------------------------------------------------
    def _open(self, menu, x, y):
        p = _Popup(self.widget, menu, x, y)
        # Some platforms (macOS) don't redirect mouse events that happen over
        # other windows to the grab holder, so listen on the popup itself too.
        # Handlers are idempotent, so receiving an event twice is harmless.
        for seq, fn in (("<Motion>", self.on_motion), ("<ButtonPress-1>", self.on_press),
                        ("<ButtonRelease-1>", self.on_release)):
            p.canvas.bind(seq, fn)
        self.stack.append(p)

    def _close_to(self, level):
        while len(self.stack) > level + 1:
            self.stack.pop().destroy()
            self.stack[-1].child_index = None

    def locate(self, xr, yr):
        for lvl in range(len(self.stack) - 1, -1, -1):
            idx = self.stack[lvl].hit(xr, yr)
            if idx is not None:
                return lvl, idx
        return None, None

    def _switch(self, i):
        while self.stack:
            self.stack.pop().destroy()
        self.index, self.moved = i, False
        menu, x, y = self.bar.open_at(i)
        self.bar.set_active(i)
        self._open(menu, x, y)

    # events ----------------------------------------------------------------------
    def on_motion(self, e):
        xr, yr = self._pos(e)
        lvl, idx = self.locate(xr, yr)
        if lvl is None:
            if self.bar is not None:
                i = self.bar.title_at(xr, yr)
                if i is not None and i != self.index:
                    self._switch(i)
                    return "break"
            if len(self.stack) == 1 or self.stack[-1].child_index is None:
                self.stack[-1].set_highlight(None)
            return "break"
        p = self.stack[lvl]
        if idx < 0:
            if len(self.stack) == lvl + 1:
                p.set_highlight(None)
            return "break"
        self.moved = True
        p.set_highlight(idx)
        if len(self.stack) > lvl + 1 and p.child_index != idx:
            self._close_to(lvl)
        entry = p.entries[idx]
        if len(self.stack) == lvl + 1 and entry["type"] == "cascade" and entry["enabled"]:
            self._open_cascade(lvl, idx)
        return "break"

    def _open_cascade(self, lvl, idx):
        self._close_to(lvl)
        p = self.stack[lvl]
        p.set_highlight(idx)
        sub = p.menu.entries[idx]["menu"]
        y1 = p.lay["rows"][idx][0]
        p.child_index = idx
        self._open(sub, p.x + p.lay["width"] - 3, p.y + y1 - 3)

    def _pos(self, e):
        """Pointer position in screen coordinates."""
        if os.environ.get("RETROUI_DEBUG"):
            p = self.stack[0] if self.stack else None
            print("event %s root=(%s,%s) local=(%s,%s) widget=%s t=%.3f popup=%s bar_root=%s" % (
                e.type, e.x_root, e.y_root, e.x, e.y, e.widget, time.time() - self._t0,
                (p.x, p.y, p.w, p.h) if p else None,
                (self.bar.winfo_rootx(), self.bar.winfo_rooty(), self.bar.winfo_width(),
                 self.bar.winfo_height()) if self.bar else None))
        return e.x_root, e.y_root

    def on_press(self, e):
        if time.time() - self._t0 < 0.15:        # ignore a duplicate/synthetic press
            return "break"
        lvl, idx = self.locate(*self._pos(e))
        if lvl is not None:
            return "break"
        if self.bar is not None:
            i = self.bar.title_at(*self._pos(e))
            if i is not None and i != self.index:
                self._switch(i)
                return "break"
        self.swallow = True
        self.finish(None)
        return "break"

    def on_release(self, e):
        if self.swallow:
            self.swallow = False
            return "break"
        lvl, idx = self.locate(*self._pos(e))
        if lvl is not None and idx >= 0:
            p = self.stack[lvl]
            ent = p.entries[idx]
            if ent["enabled"] and ent["type"] not in ("cascade", "separator"):
                self.finish((p.menu, idx))
            elif ent["enabled"] and ent["type"] == "cascade" and p.child_index != idx:
                self._open_cascade(lvl, idx)     # click opens a submenu too
            return "break"
        if lvl is None and self.bar is not None and not self.moved \
                and self.bar.title_at(*self._pos(e)) == self.index:
            self.sticky = True               # simple click: leave the menu open
            return "break"
        self.finish(None)
        return "break"

    def finish(self, choice):
        if self.closed:
            return
        if os.environ.get("RETROUI_DEBUG"):
            import traceback
            print("menu session finished, choice=%r" % (choice,))
            traceback.print_stack(limit=4)
        self.closed = True
        h = self.holder
        try:
            self.widget.unbind_all("<ButtonPress-1>")
            h.grab_release()
            h.bindtags(self._old_tags)
        except tk.TclError:
            pass
        for p in self.stack:
            p.destroy()
        self.stack.clear()
        if self.bar is not None:
            self.bar.set_active(None)
            self.bar.session = None
        if choice:
            menu, idx = choice
            self.widget.after(10, menu.invoke, idx)


# --------------------------------------------------------------------------
# Menu bar
# --------------------------------------------------------------------------
class RMenuBar(_Painted):
    """Pack it at the top of a window/desktop with ``fill='x'``."""
    _custom = ()
    on_change = None            # called after a menu is added (RWindow uses it)

    def __init__(self, master=None, **kw):
        self._opts = {}
        super().__init__(master, **kw)
        self.menus = []
        self.active = None
        self.session = None
        self.bind("<ButtonPress-1>", self._press)
        self.remeasure()
        self.redraw_soon()

    def add_menu(self, label, menu=None):
        """Add a titled menu; returns its RMenu.  Use ``APPLE`` for the system menu."""
        menu = menu or RMenu(label)
        menu.label = label
        self.menus.append(menu)
        self.redraw_soon()
        if self.on_change:
            self.on_change()
        return menu

    def bind_accelerators(self, widget):
        for m in self.menus:
            m.bind_accelerators(widget)

    def main_menu(self):
        """This bar's menus as one pop-up menu (see :func:`main_menu`), or None."""
        return main_menu(self.menus)

    def remeasure(self):
        tk.Canvas.configure(self, height=get_theme().menubar_height())

    def _rects(self):
        return get_theme().menubar_layout([m.label for m in self.menus])

    def redraw(self):
        get_theme().paint_menubar(self, self.winfo_width(), self.winfo_height(),
                                  [m.label for m in self.menus], self._rects(), self.active)

    def set_active(self, i):
        self.active = i
        self.redraw()

    def title_at(self, xr, yr):
        x, y = xr - self.winfo_rootx(), yr - self.winfo_rooty()
        if not (0 <= y < self.winfo_height()):
            return None
        for i, (x1, x2) in enumerate(self._rects()):
            if x1 <= x < x2:
                return i
        return None

    def open_at(self, i):
        x1, _ = self._rects()[i]
        return self.menus[i], self.winfo_rootx() + x1, self.winfo_rooty() + self.winfo_height() - 1

    def _press(self, e):
        if self.session is not None:
            return
        i = self.title_at(e.x_root, e.y_root)
        if i is None:
            return
        menu, x, y = self.open_at(i)
        self.set_active(i)
        self.session = MenuSession(self, menu, x, y, bar=self, index=i)


# --------------------------------------------------------------------------
# The persistent Main Menu (themes with ``popup_menus``, i.e. NeXTSTEP)
# --------------------------------------------------------------------------
class MainMenuPanel:
    """A small floating panel standing in for the menu bar: a draggable title
    strip with the application's name above a vertical stack of the key
    window's menu titles.  Press a title and its menu opens to the right;
    slide down the stack to switch menus.  (A right-click in a window pops
    the same menu up at the pointer, see ``RWindow``.)

    It quacks like a menu bar (``title_at`` / ``open_at`` / ``set_active`` /
    ``session``), so :class:`MenuSession` drives it exactly as it does an
    :class:`RMenuBar`.
    """

    HEADER = 20

    def __init__(self, app):
        from .windows import make_borderless
        self.app = app
        self.menus, self.title = [], ""
        self.top = self.lay = None
        self.active = None
        self.session = None
        self.pos = None                  # where the user last left it
        self.visible = self._ticking = False
        self._sig = self._drag = None
        self.win = tk.Toplevel(app.root)
        self.win.withdraw()
        make_borderless(self.win)
        try:
            self.win.attributes("-topmost", True)
        except tk.TclError:
            pass
        self.head = tk.Canvas(self.win, height=self.HEADER, highlightthickness=0, bd=0)
        self.body = tk.Canvas(self.win, highlightthickness=0, bd=0)
        self.head.pack(side="top", fill="x")
        self.body.pack(side="top")
        self.body.bind("<ButtonPress-1>", self._press)
        self.head.bind("<ButtonPress-1>", self._drag_start)
        self.head.bind("<B1-Motion>", self._drag_move)
        attach(self)

    # content ---------------------------------------------------------------------
    def show(self, menus, title):
        """Show the panel for ``menus`` (a menu bar's list), headed ``title``."""
        self.menus, self.title = menus, title
        self.refresh()
        if self.top is None:
            self.hide()
            return
        if not self.visible:
            self.visible = True
            if self.pos is None:
                self.pos = (16, self.app.top_margin() + 40)
            self.win.geometry("+%d+%d" % self.pos)
            self.win.deiconify()
            self.win.lift()
        if not self._ticking:
            self._ticking = True
            self._tick()

    def hide(self):
        if self.session is not None:
            self.session.finish(None)
        if self.visible:
            self.visible = False
            self.win.withdraw()

    def refresh(self, force=False):
        """Rebuild if the menu titles, the app name or the theme changed."""
        th = get_theme()
        top = main_menu(self.menus)
        labels = tuple(e["label"] for e in top.entries) if top else ()
        sig = (th.name, self.title, labels)
        if sig == self._sig and not force:
            return
        self._sig, self.top, self.lay = sig, top, None
        if top is None:
            return
        self.lay = th.menu_layout(top.rendered())
        # never narrower than the app name
        self.lay["width"] = max(self.lay["width"], th.font("title").measure(self.title) + 16)
        self.body.configure(width=self.lay["width"], height=self.lay["height"])
        self.head.configure(width=self.lay["width"])
        self.paint()

    def apply_theme(self, theme):
        self.refresh(force=True)

    def paint(self):
        if self.lay is None:
            return
        th = get_theme()
        col, w = th.colors, self.lay["width"]
        d.clear(self.head)
        d.fill(self.head, 0, 0, w, self.HEADER, col["accent"])
        f = th.font("title")
        d.text(self.head, w // 2, self.HEADER // 2, d.ellipsize(self.title, f, w - 12), f,
               col["accent_fg"], "center")
        th.paint_menu(self.body, self.lay, self.top.rendered(), self.active)

    def _tick(self):
        try:
            if not self.visible or not self.win.winfo_exists():
                self._ticking = False
                return
            self.refresh()                 # picks up menus added later
            self.win.after(1000, self._tick)
        except tk.TclError:
            self._ticking = False

    # the menu-bar protocol MenuSession relies on ---------------------------------------
    def title_at(self, xr, yr):
        if self.lay is None:
            return None
        x, y = xr - self.body.winfo_rootx(), yr - self.body.winfo_rooty()
        if not 0 <= x < self.lay["width"]:
            return None
        for i, (y1, y2) in enumerate(self.lay["rows"]):
            if y1 <= y <= y2:
                return i
        return None

    def open_at(self, i):
        """(menu, x, y): the submenu for title ``i``, to the right of its row."""
        menu = self.top.entries[i]["menu"]
        return (menu, self.body.winfo_rootx() + self.lay["width"] - 3,
                self.body.winfo_rooty() + self.lay["rows"][i][0] - 3)

    def set_active(self, i):
        self.active = i
        self.paint()

    def _press(self, e):
        if self.session is not None:
            return
        i = self.title_at(e.x_root, e.y_root)
        if i is None:
            return
        menu, x, y = self.open_at(i)
        self.set_active(i)
        self.session = MenuSession(self.body, menu, x, y, bar=self, index=i)

    # moving it ----------------------------------------------------------------------------
    def _drag_start(self, e):
        self._drag = (e.x_root - self.win.winfo_x(), e.y_root - self.win.winfo_y())

    def _drag_move(self, e):
        if self._drag is None:
            return
        self.pos = (e.x_root - self._drag[0], max(0, e.y_root - self._drag[1]))
        self.win.geometry("+%d+%d" % self.pos)

    def destroy(self):
        self.visible = False
        detach(self)
        try:
            self.win.destroy()
        except tk.TclError:
            pass
