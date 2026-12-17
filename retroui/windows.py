"""Application object, desktop and themed top-level windows."""

import sys
import tkinter as tk

from . import theme as _theme
from .appearance import paint_desktop
from .theme import attach, detach, get_theme, on_theme_change, set_theme
from .widgets import RFrame
from .menus import RMenuBar

_app = None


def _windowing_system(w):
    try:
        return str(w.tk.call("tk", "windowingsystem"))
    except Exception:
        return ""


def make_borderless(win):
    """Remove the system frame from a Toplevel so the theme can draw its own.

    Returns True if the window can still take keyboard focus.  On macOS an
    ``overrideredirect`` window can never become the key window, so an app
    whose only visible windows are overrideredirect gets no keyboard input at
    all.  Tk 8.7/9 on Aqua can instead clear the window's style mask, which
    gives a frameless window that macOS still treats as a normal window.
    """
    if _windowing_system(win) == "aqua":
        try:
            win.wm_attributes("-stylemask", "")
            return True
        except tk.TclError:
            pass
        win.overrideredirect(True)
        return False
    win.overrideredirect(True)
    return True


_KEY_COLOUR = "#ff00fe"      # Windows colour key for see-through pixels


def set_see_through(win, on):
    """Let parts of ``win`` show the desktop and windows behind it.

    Returns how: "shape" on macOS (the window is masked to the rectangles the
    theme returns as ``regions["shape"]``; see ``retroui._shape``), a colour
    key on Windows (pixels painted that colour are see-through), or None
    where the platform can't do it (X11).
    """
    ws = _windowing_system(win)
    try:
        if ws == "aqua":
            win.wm_attributes("-transparent", bool(on))
            if not on:
                from . import _shape
                _shape.set_shape(win, None)
            return "shape" if on else None
        if ws == "win32":
            win.wm_attributes("-transparentcolor", _KEY_COLOUR if on else "")
            return _KEY_COLOUR if on else None
    except tk.TclError:
        pass
    return None


def get_app():
    """The running RetroApp (created on demand)."""
    return _app or RetroApp()


class RetroApp:
    """Owns the hidden Tk root, tracks windows and the active one.

    ``RetroApp(theme=None, desktop=False, icon=None)``.  ``theme=None`` uses
    the default saved in the shared settings file (``retroui.config``), else
    System 6.  ``icon`` (an ``Icon``, image path or drawing function; see
    ``retroui.macapp``) is the app's window / Dock icon; by default the
    RetroUI icon.
    With ``desktop=True`` a
    borderless full-screen desktop (with the theme's desktop pattern and a
    global menu bar, ``app.menubar``) is created behind all windows.
    """

    def __init__(self, theme=None, desktop=False, title="RetroUI", icon=None):
        global _app
        _app = self
        self.root = tk._default_root or tk.Tk()
        self.root.withdraw()
        self.root.title(title)
        self.windows = []
        self.active = None
        self.quit_on_last_close = True
        self._quitting = False
        self._key_proxy = False
        if theme is None:
            from .config import saved_theme
            theme = saved_theme("system6")
        set_theme(theme)
        self.set_icon(icon)
        self.desktop = Desktop(self) if desktop else None
        self.menubar = self.desktop.menubar if self.desktop else None
        # bring all our windows forward together when the app is activated
        self._inactive = False
        self._focus_check = None
        self.main_panel = None            # the persistent Main Menu (themes with popup_menus)
        self._menu_window = None          # whose menus it shows: the last window with a menu bar
        on_theme_change(lambda th: self._sync_main_menu())
        try:
            self.root.bind_all("<Deactivate>", self._deactivated, add="+")
            self.root.bind_all("<Activate>", self._activated, add="+")
        except (tk.TclError, AttributeError):
            pass

    # icon / Finder ------------------------------------------------------------
    def set_icon(self, icon=None):
        """Use ``icon`` (default: the RetroUI icon) for the app's windows and,
        on macOS, its Dock tile."""
        from . import macapp
        self.icon = icon if icon is not None else macapp.DEFAULT_ICON
        try:
            macapp.set_app_icon(self.root, icon if icon is not None else macapp.DEFAULT_ICON)
        except Exception:      # no PhotoImage PNG support, stub Tk, ...
            pass

    def on_open_files(self, callback):
        """Call ``callback(paths)`` when macOS asks the app to open files
        (dropped on its Dock icon, or opened with it from Finder; see
        ``documents`` in ``retroui.macapp.build_app``)."""
        try:
            self.root.createcommand("::tk::mac::OpenDocument",
                                    lambda *paths: callback(list(paths)))
        except (tk.TclError, AttributeError):
            pass

    # theme ------------------------------------------------------------------
    def set_theme(self, theme):
        return set_theme(theme)

    # loop -------------------------------------------------------------------
    def mainloop(self):
        self.root.mainloop()

    def quit(self):
        if self._quitting:
            return
        self._quitting = True
        try:
            self.root.quit()
            self.root.destroy()
        except tk.TclError:
            pass

    # activation ----------------------------------------------------------------
    # On macOS a click on one window of a background app brings only that
    # window forward, so an app with several windows (palettes, tool windows)
    # can end up half hidden behind another app's windows, such as the RetroUI
    # desktop's full-screen one.  When the app comes back to the front, raise
    # all its windows, keeping their order, with the clicked one on top.
    # Tk sends <Deactivate> to a window that stops being the active (key)
    # window and <Activate> to the next one; switching between our own
    # windows sends both at once, leaving the app sends only <Deactivate>.
    @staticmethod
    def _toplevel_event(e):
        w = e.widget
        try:
            return w if isinstance(w, tk.Misc) and w is w.winfo_toplevel() else None
        except (tk.TclError, KeyError):
            return None

    def _deactivated(self, e):
        if self._toplevel_event(e) is None or self._quitting:
            return
        if self._focus_check is not None:
            self.root.after_cancel(self._focus_check)
        try:
            self._focus_check = self.root.after(60, self._went_inactive)
        except tk.TclError:
            pass

    def _went_inactive(self):
        self._focus_check = None
        self._inactive = True
        self._sync_main_menu()

    def _activated(self, e):
        top = self._toplevel_event(e)
        if top is None:
            return
        if self._focus_check is not None:          # just moving between our windows
            self.root.after_cancel(self._focus_check)
            self._focus_check = None
        if self._inactive:
            self._inactive = False
            self._sync_main_menu()
            self.root.after_idle(lambda: self.raise_windows(top))

    def raise_windows(self, front=None):
        """Raise all the app's windows (not its desktop), bottom to top in
        their current order, then ``front`` (default: the active window)."""
        try:
            order = list(self.root.tk.splitlist(self.root.tk.call("wm", "stackorder", ".")))
        except tk.TclError:
            return
        desk = str(self.desktop) if self.desktop is not None else None
        front = front if front is not None and front is not self.root else self.active
        for path in order:
            if path in (desk, ".", str(front)):
                continue
            try:
                self.root.tk.call("raise", path)
            except tk.TclError:
                pass
        if front is not None and str(front) != desk:
            try:
                self.root.tk.call("raise", str(front))
            except tk.TclError:
                pass

    def _enable_key_proxy(self):
        """Fallback for Aqua Tk without ``-stylemask`` (Tk 8.6): keep the root
        mapped as an invisible 1x1 window and make it the macOS key window, so
        key events still reach the Tk focus inside our borderless windows."""
        if self._key_proxy:
            return
        self._key_proxy = True
        try:
            self.root.geometry("1x1+0+0")
            self.root.attributes("-alpha", 0.0)
            self.root.deiconify()
        except tk.TclError:
            pass

    def grab_window(self):
        """The RetroUI window holding a modal grab, or None."""
        for w in reversed(self.windows):
            if w.modal:
                try:
                    if w.winfo_exists():
                        return w
                except tk.TclError:
                    pass
        return None

    # window bookkeeping -------------------------------------------------------
    def top_margin(self):
        if not self.desktop:
            return 0
        d = self.desktop
        bar = d.menubar.winfo_reqheight() if d.menubar.winfo_manager() else 0
        return d.area[1] + bar

    def _register(self, win):
        self.windows.append(win)

    def _unregister(self, win):
        if win in self.windows:
            self.windows.remove(win)
        if self._menu_window is win:
            self._menu_window = None
            self._main_menu_soon()
        if self._quitting:
            return
        if self.active is win:
            self.active = None
            owner = getattr(win, "owner", None)
            if owner is not None and owner in self.windows:
                owner.activate()
            else:
                for w in reversed(self.windows):
                    if w.kind != "dialog":
                        w.activate()
                        break
        if self.quit_on_last_close and not any(w.kind != "dialog" for w in self.windows):
            try:
                self.root.after(50, self.quit)
            except tk.TclError:
                pass

    def _set_active(self, win):
        self.active = win
        for w in list(self.windows):
            w.set_active(w is win)
        if win is not None and win.menubar is not None and win.kind != "dialog":
            self._menu_window = win
        self._sync_main_menu()

    # the persistent Main Menu ---------------------------------------------------------
    def _main_menu_soon(self):
        """Refresh the Main Menu once the caller has finished building menus."""
        try:
            self.root.after_idle(self._sync_main_menu)
        except tk.TclError:
            pass

    def _sync_main_menu(self):
        """Show the Main Menu panel for the key window's menus when the theme
        has ``popup_menus``; hide or remove it otherwise (and while another
        application is active)."""
        try:
            if not get_theme().popup_menus:
                if self.main_panel is not None:
                    self.main_panel.destroy()
                    self.main_panel = None
                return
            win = self._menu_window
            ok = (win is not None and win.menubar is not None and win.winfo_exists()
                  and not self._inactive and not self._quitting)
            if self.main_panel is None:
                if not ok:
                    return
                from .menus import MainMenuPanel
                self.main_panel = MainMenuPanel(self)
            if ok:
                self.main_panel.show(win.menubar.menus, self.root.title())
            else:
                self.main_panel.hide()
        except tk.TclError:
            pass


class Desktop(tk.Toplevel):
    """Full-screen backdrop painted by the theme, hosting the global menu bar."""

    def __init__(self, app):
        super().__init__(app.root)
        self.withdraw()
        if not make_borderless(self):
            app._enable_key_proxy()
        sw, sh = self.winfo_screenwidth(), self.winfo_screenheight()
        self.area = (0, 0, sw, sh)
        self.geometry("%dx%d+0+0" % (sw, sh))
        self.menubar = RMenuBar(self)
        self.menubar.pack(side="top", fill="x")
        self.canvas = tk.Canvas(self, highlightthickness=0, bd=0)
        self.canvas.pack(fill="both", expand=True)
        self.canvas.bind("<Configure>", lambda e: self.redraw())
        attach(self)
        self.deiconify()
        self.lower()
        # On macOS give the desktop a window level below normal windows, so it
        # stays behind every RetroUI app (other processes) however it is clicked.
        self._level_set = False
        self._set_level()
        # a click on a real (non-overrideredirect) window raises it; keep the
        # desktop behind the app's own windows
        self.bind("<ButtonPress>", lambda e: self._to_back(), add="+")

    def _set_level(self):
        if sys.platform == "darwin":
            from . import _shape
            self._level_set = _shape.set_level(self, -1)

    def _to_back(self):
        """Send the desktop behind this app's other windows, but not behind other
        applications' windows (a plain lower() would drop it behind those too)."""
        if sys.platform == "darwin":
            if not self._level_set:
                self._set_level()
            if self._level_set:
                return                # its window level already keeps it at the back
        try:
            stack = [str(w) for w in self.tk.splitlist(self.tk.call("wm", "stackorder", "."))]
            me = str(self)
            others = [w for w in stack if w != me]
            if stack and others and stack[0] != me:
                self.tk.call("lower", me, others[0])
        except tk.TclError:
            pass

    def set_area(self, x, y, w, h):
        """Cover only this part of the screen (e.g. below macOS's menu bar)."""
        self.area = (x, y, w, h)
        self.geometry("%dx%d+%d+%d" % (w, h, x, y))

    def redraw(self):
        if hasattr(self.canvas, "redraw"):        # e.g. a shell's IconView
            self.canvas.redraw()
            return
        paint_desktop(self.canvas, self.canvas.winfo_width(), self.canvas.winfo_height())

    def apply_theme(self, theme):
        self.redraw()


class _GrowBox(tk.Canvas):
    """Resize handle in the corner of a window; painted by the theme."""

    def __init__(self, win):
        super().__init__(win, highlightthickness=0, bd=0)
        self.win = win
        self.bind("<ButtonPress-1>", self._press)
        self.bind("<B1-Motion>", self._motion)
        self.bind("<Configure>", lambda e: self.redraw())

    def remeasure(self):
        gs = get_theme().grow_size
        if gs:
            self.configure(width=gs[0], height=gs[1])

    def redraw(self):
        if get_theme().grow_size:
            get_theme().paint_grow(self, self.winfo_width(), self.winfo_height(), self.win.active)

    def _press(self, e):
        self._start = (e.x_root, e.y_root, self.win.winfo_width(), self.win.winfo_height())

    def _motion(self, e):
        x0, y0, w0, h0 = self._start
        self.win._set_total_size(w0 + e.x_root - x0, h0 + e.y_root - y0)


class RWindow(tk.Toplevel):
    """A top-level window whose frame (title bar, borders, close/zoom/grow
    boxes) is drawn by the current theme.

    Put your widgets in ``win.body``.  ``kind``: "document" (title bar),
    "dialog" (modal-style frame, no title bar), "plain" (thin border only).
    ``native=True`` uses the operating system's own window frame instead.
    """

    _cascade = 0

    def __init__(self, app=None, title="Untitled", size=(400, 300), kind="document",
                 resizable=True, closable=True, zoomable=None, pos=None,
                 modal=False, native=False, menubar=False, on_close=None, owner=None):
        self.app = app or get_app()
        super().__init__(self.app.root)
        self.withdraw()
        self.kind, self.native, self.modal = kind, native, modal
        self.resizable_ = resizable
        self.closable = closable and kind == "document"
        self.zoomable = (resizable if zoomable is None else zoomable) and kind == "document"
        self.on_close = on_close
        self.owner = owner           # window to reactivate when this one closes
        self._min_client = None      # set by fit()
        self.active = False
        self._title = title
        self._regions = {}
        self._pressed = None
        self._hover = True
        self._drag = None
        self._resize = None
        self._zoom_saved = None
        self._ins = (0, 0, 0, 0)

        if native:
            self.wm_title(title)
            self.protocol("WM_DELETE_WINDOW", self.close)
            self.chrome = None
        else:
            if not make_borderless(self):
                self.app._enable_key_proxy()
            self.chrome = tk.Canvas(self, highlightthickness=0, bd=0)
            self.chrome.clear_bg = None     # colour that paints as see-through
            self._see_through = None
            self.chrome.place(x=0, y=0, relwidth=1, relheight=1)
            self.chrome.bind("<Configure>", lambda e: self.redraw())
            self.chrome.bind("<ButtonPress-1>", self._chrome_press)
            self.chrome.bind("<B1-Motion>", self._chrome_motion)
            self.chrome.bind("<ButtonRelease-1>", self._chrome_release)
            self.chrome.bind("<Double-Button-1>", self._chrome_double)
        self._client = RFrame(self)
        self.menubar = RMenuBar(self._client) if menubar else None
        if self.menubar is not None:
            self.menubar.on_change = self.app._main_menu_soon
        self.body = RFrame(self._client)
        self.body.pack(side="top", fill="both", expand=True)
        self._sync_menubar()
        if self.menubar is not None:        # right-click: the main menu, where a theme has no bar
            seqs = ["<ButtonPress-3>", "<Control-ButtonPress-1>"]
            if sys.platform == "darwin":
                seqs.append("<ButtonPress-2>")     # Aqua's right button
            for seq in seqs:
                self.bind(seq, self._popup_main_menu, add="+")
        self.grow = None
        if not native and resizable and kind != "plain":
            self.grow = _GrowBox(self)
        self.bind("<ButtonPress>", lambda e: self.activate(), add="+")

        self._apply_metrics()
        self.set_client_size(*size)
        if pos is None:
            n = RWindow._cascade = (RWindow._cascade + 1) % 8
            pos = (60 + 28 * n, 60 + self.app.top_margin() + 28 * n)
        self.geometry("+%d+%d" % pos)
        self.app._register(self)
        attach(self)
        self.deiconify()
        self.update_idletasks()
        self.activate()
        if modal:
            if owner is not None:
                try:
                    self.transient(owner)    # macOS keeps it stacked above its owner
                    if not native:
                        make_borderless(self)    # Aqua's transient() restores a title bar
                except tk.TclError:
                    pass
            self.after(10, self._grab_modal)

    def _sync_menubar(self):
        """Show the menu bar, or hide it under a theme whose menus pop up instead."""
        bar = self.menubar
        if bar is None:
            return
        hide = get_theme().popup_menus
        try:
            if hide and bar.winfo_manager():
                bar.pack_forget()
            elif not hide and not bar.winfo_manager():
                bar.pack(side="top", fill="x", before=self.body)
        except tk.TclError:
            pass

    def _popup_main_menu(self, e):
        """Right-click: pop up the window's menus as one Main Menu (themes
        with ``popup_menus``).  Widgets that handle the click themselves, such
        as an icon view's context menu, return "break" and get there first."""
        if not get_theme().popup_menus or self.menubar is None:
            return None
        menu = self.menubar.main_menu()
        if menu is None:
            return None
        menu.popup(self, e)
        return "break"

    def _grab_modal(self):
        try:
            self.grab_set()
        except tk.TclError:
            self.after(30, self._grab_modal)

    # geometry ------------------------------------------------------------------
    def _apply_metrics(self):
        if self.native:
            m = _theme.WinMetrics(0, 0, 0, 0, 100, 40)
        else:
            m = get_theme().window_metrics(self.kind)
        self.metrics = m
        self._ins = (m.left, m.top, m.right, m.bottom)
        if self.chrome is not None:
            want = get_theme().see_through_chrome and self.kind == "document"
            if want or self._see_through:
                self._see_through = set_see_through(self, want)
                self._shape_now = None
                key = self._see_through if self._see_through != "shape" else None
                self.chrome.clear_bg = key
                if key or not want:
                    self.configure(bg=key or get_theme().colors["window"])
        l, t, r, b = self._ins
        self._client.place(x=l, y=t, relwidth=1, relheight=1, width=-(l + r), height=-(t + b))
        if self.grow:
            if get_theme().grow_size:
                self.grow.remeasure()
                self.grow.place(relx=1, rely=1, x=-r, y=-b, anchor="se")
                tk.Misc.lift(self.grow)       # Canvas.lift would mean tag_raise
            else:                             # theme draws its own resize handles
                self.grow.place_forget()

    def client_size(self):
        l, t, r, b = self._ins
        return self.winfo_width() - l - r, self.winfo_height() - t - b

    def set_client_size(self, cw, ch):
        l, t, r, b = self._ins
        self._set_total_size(cw + l + r, ch + t + b)

    def _set_total_size(self, w, h):
        m = self.metrics
        l, t, r, b = self._ins
        w, h = max(w, m.min_w + l + r), max(h, m.min_h + t + b)
        if self._min_client:
            w, h = max(w, self._min_client[0] + l + r), max(h, self._min_client[1] + t + b)
        self.geometry("%dx%d" % (w, h))

    def fit(self):
        """Resize the client area to the natural size of its contents, and
        don't let the user resize it any smaller than that."""
        self.update_idletasks()
        self._min_client = (self._client.winfo_reqwidth(), self._client.winfo_reqheight())
        self.set_client_size(*self._min_client)

    def _refresh_min_size(self):
        """Re-measure a fitted window's contents (e.g. after a theme change)
        and grow the window if they no longer fit."""
        try:
            self.update_idletasks()
            self._min_client = (self._client.winfo_reqwidth(), self._client.winfo_reqheight())
            cw, ch = self.client_size()
            if cw < self._min_client[0] or ch < self._min_client[1]:
                self.set_client_size(cw, ch)       # clamped up to the new minimum
        except tk.TclError:
            pass

    def center(self, parent=None):
        self.update_idletasks()
        w, h = self.winfo_reqwidth(), self.winfo_reqheight()
        w, h = max(w, self.winfo_width()), max(h, self.winfo_height())
        if parent is not None and parent.winfo_viewable():
            px, py = parent.winfo_rootx(), parent.winfo_rooty()
            pw, ph = parent.winfo_width(), parent.winfo_height()
        else:
            px, py, pw, ph = 0, 0, self.winfo_screenwidth(), self.winfo_screenheight()
        self.geometry("+%d+%d" % (max(0, px + (pw - w) // 2), max(self.app.top_margin(), py + (ph - h) // 3)))

    # title / state ---------------------------------------------------------------
    def title(self, string=None):
        if "_title" not in self.__dict__:        # called by Toplevel.__init__
            return self.wm_title(string)
        if string is None:
            return self._title
        self._title = string
        if self.native:
            self.wm_title(string)
        else:
            self.redraw()

    set_title = title

    def set_active(self, on):
        if on != self.active:
            self.active = on
            self.redraw()
            if self.grow:
                self.grow.redraw()

    def _blocked(self):
        """True (and the modal window brought forward) if another window holds
        a modal grab, so this one must not react to clicks."""
        g = self.app.grab_window()
        if g is None or g is self:
            return False

        def front():
            try:
                g.lift()
                g.focus_force()
            except tk.TclError:
                pass
        front()
        # the window system may raise the clicked window after we return
        self.after(1, front)
        self.after(50, front)
        return True

    def activate(self):
        if self._blocked():
            return
        changed = self.app.active is not self
        if changed:
            self.app._set_active(self)
        try:
            if changed and (not self.modal or self.grab_current() in (None, self)):
                self.lift()
            f = self.focus_displayof()
            inside = f is not None and str(f).startswith(str(self))
            if self.app._key_proxy:
                # make the invisible root the macOS key window, then put
                # the Tk focus back where it belongs
                target = f if inside else self
                self.app.root.focus_force()
                self.after(1, lambda: target.focus_set())
            elif not inside:
                self.focus_force()
        except tk.TclError:
            pass

    # chrome painting / interaction -----------------------------------------------
    def redraw(self):
        if self.chrome is None:
            return
        try:
            self._regions = get_theme().paint_window(
                self.chrome, self.winfo_width(), self.winfo_height(), self.kind,
                self._title, self.active, self._pressed if self._hover else None, self.closable,
                self.zoomable, self.resizable_)
            if self._see_through == "shape" and "shape" in self._regions:
                shape = tuple(self._regions["shape"])
                if shape != getattr(self, "_shape_now", None):
                    from . import _shape
                    if _shape.set_shape(self, shape):
                        self._shape_now = shape
        except tk.TclError:
            pass

    def _outside_shape(self, x, y):
        """True for a point in a see-through part of the frame."""
        if getattr(self, "_see_through", None) != "shape" or "shape" not in self._regions:
            return False
        return not any(x1 <= x <= x2 and y1 <= y <= y2
                       for x1, y1, x2, y2 in self._regions["shape"])

    def _pass_click(self, rx, ry):
        """macOS still sends us clicks on the masked-out pixels: hand them to
        the RetroUI window underneath by activating it."""
        try:
            order = [str(p) for p in self.tk.splitlist(self.tk.call("wm", "stackorder", "."))]
        except tk.TclError:
            return
        below = order[:order.index(str(self))] if str(self) in order else order
        by_path = {str(w): w for w in self.app.windows}
        for path in reversed(below):
            w = by_path.get(path)
            if w is None or not w.winfo_viewable():
                continue
            x, y = rx - w.winfo_rootx(), ry - w.winfo_rooty()
            if 0 <= x < w.winfo_width() and 0 <= y < w.winfo_height() \
                    and not w._outside_shape(x, y):
                w.activate()
                return

    def _region_at(self, x, y):
        for name in ("close", "zoom", "grow", "title"):
            r = self._regions.get(name)
            if r and r[0] <= x <= r[2] and r[1] <= y <= r[3]:
                return name
        return None

    def _chrome_press(self, e):
        if self._blocked():
            return
        if self._outside_shape(e.x, e.y):
            self._pass_click(e.x_root, e.y_root)
            return "break"                   # and don't activate this window
        reg = self._region_at(e.x, e.y)
        if reg in ("close", "zoom"):
            self._pressed = reg
            self.redraw()
        elif reg == "grow":                  # themes may put resize handles in the frame
            self._resize = (e.x_root, e.y_root, self.winfo_width(), self.winfo_height())
        elif reg == "title":
            self._drag = (e.x_root - self.winfo_x(), e.y_root - self.winfo_y())

    def _chrome_motion(self, e):
        if self._resize:
            x0, y0, w0, h0 = self._resize
            self._set_total_size(w0 + e.x_root - x0, h0 + e.y_root - y0)
        elif self._drag:
            x = e.x_root - self._drag[0]
            y = max(self.app.top_margin(), e.y_root - self._drag[1])
            self.geometry("+%d+%d" % (x, y))
        elif self._pressed:
            inside = self._region_at(e.x, e.y) == self._pressed
            if inside != self._hover:          # pressed look only while inside
                self._hover = inside
                self.redraw()

    def _chrome_release(self, e):
        reg, hit = self._pressed, self._region_at(e.x, e.y)
        self._pressed, self._drag, self._resize, self._hover = None, None, None, True
        self.redraw()
        if reg and reg == hit:
            (self.close if reg == "close" else self.zoom)()

    def _chrome_double(self, e):
        """Double-clicking the title bar zooms, as in olwm and Windows."""
        if self.zoomable and self._region_at(e.x, e.y) == "title":
            self._drag = None
            self.zoom()

    # actions ----------------------------------------------------------------------
    def zoom(self):
        """Toggle between the saved size/position and (nearly) full screen."""
        if self._zoom_saved:
            self.geometry(self._zoom_saved)
            self._zoom_saved = None
        else:
            self._zoom_saved = self.geometry()
            top = self.app.top_margin()
            self.geometry("%dx%d+0+%d" % (self.winfo_screenwidth(),
                                          self.winfo_screenheight() - top - 70, top))

    def close(self):
        if self.on_close:
            self.on_close()
        else:
            self.destroy()

    def apply_theme(self, theme):
        self._sync_menubar()
        if self.native:
            return
        cw, ch = self.client_size()
        x, y = self.winfo_x(), self.winfo_y()
        self._apply_metrics()
        self.set_client_size(cw, ch)
        self.geometry("+%d+%d" % (x, y))
        self.redraw()
        if self._min_client:
            # the contents restyle after the window, so measure them later
            self.after_idle(self._refresh_min_size)
        if self.grow:
            self.grow.redraw()

    def destroy(self):
        detach(self)
        self.app._unregister(self)
        super().destroy()
