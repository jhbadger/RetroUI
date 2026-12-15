"""Standard dialogs drawn with RetroUI widgets, so they follow the theme
instead of popping up the operating system's own panels.

    path = ru.ask_open_filename(parent=win, filetypes=[("Text", ".txt")])
    path = ru.ask_save_filename(parent=win, initial="Untitled.txt",
                                default_ext=".txt")
    folder = ru.ask_directory(parent=win)
    colour = ru.ask_color("#3366cc", parent=win)        # "#rrggbb" or None
    font = ru.ask_font(ru.FontSpec("Times", 14), parent=win)  # FontSpec or None
    ru.about("Writer", version="1.0", text="A small word processor.",
             icon=ICON, parent=win)

Each ``ask_*`` call is modal and returns None if the user cancels.  The
dialogs are classes too (:class:`FileDialog`, :class:`ColorDialog`,
:class:`FontDialog`): build one, then ``.run()`` it.  The helpers they are
made from (folder listing, colour conversions...) don't need Tk and are
tested on their own.
"""

import colorsys
import os
import sys
import tkinter as tk
import tkinter.font as tkfont
from collections import namedtuple

from . import draw as d
from .config import load_config, save_config
from .dialogs import _dialog, alert, ask_string, confirm
from .menus import MenuSession, RMenu
from .theme import attach, detach, get_theme
from .widgets import (RButton, RCheckbutton, RFrame, RGroup, RLabel, REntry, RListbox,
                      ScrolledListbox)


class _ListUI(RListbox):
    """A listbox in the theme's interface font (file and font names read
    better in it than in the monospaced text font)."""

    def _theme_options(self):
        opts = dict(super()._theme_options())
        opts["font"] = get_theme().font("ui")
        return opts


class _ScrolledListUI(ScrolledListbox):
    _inner = _ListUI


def _close_on_escape(win, cancel):
    win.bind("<Escape>", lambda e: cancel())
    win.on_close = cancel


def _finish(win):
    win.fit()


# ==========================================================================
# Pop-up button (a menu that drops from a button, for use inside dialogs)
# ==========================================================================
class PopupButton(RButton):
    """A button showing the current choice ("Text files ▾"); pressing it
    drops a menu of ``choices`` (labels).  ``command(index)`` is called
    with the chosen index.  Works inside modal dialogs too."""

    def __init__(self, master=None, choices=(), index=0, command=None, **kw):
        self.choices = list(choices)
        self.index = index
        self._on_pick = command
        super().__init__(master, text=self._label(), command=self._open, **kw)

    def _label(self):
        if not self.choices:
            return "▾"
        return "%s  ▾" % self.choices[self.index]

    def set_choices(self, choices, index=0):
        self.choices, self.index = list(choices), index
        self.configure(text=self._label())

    def select(self, index):
        self.index = index
        self.configure(text=self._label())

    def _open(self):
        if not self.choices:
            return
        menu = RMenu()
        for i, label in enumerate(self.choices):
            menu.add_command(("✓ " if i == self.index else "    ") + label,
                             command=lambda i=i: self._pick(i))
        top = self.winfo_toplevel()
        # A modal dialog holds a Tk grab, which would keep the pointer away
        # from the menu's own window; let go of it while the menu is up.
        grabbed = top.grab_current() is top if hasattr(top, "grab_current") else False
        if grabbed:
            top.grab_release()
        session = self.session = MenuSession(self, menu, self.winfo_rootx(),
                                             self.winfo_rooty() + self.winfo_height())

        def regrab():
            if not session.closed:
                self.after(50, regrab)
                return
            if grabbed:
                try:
                    if top.winfo_exists():
                        top.grab_set()
                except tk.TclError:
                    pass
        self.after(50, regrab)

    def _pick(self, i):
        self.select(i)
        if self._on_pick:
            self._on_pick(i)


# ==========================================================================
# Files and folders
# ==========================================================================
_last_dir = [None]


def parse_filetypes(filetypes=None, extensions=None):
    """Normalise a file-type filter to ``[(label, (".ext", ...)), ...]``.

    ``filetypes`` is a list of ``(label, patterns)`` like tkinter's, where
    patterns is a string (".html .htm", "*.txt") or a sequence; "*" or ""
    means every file.  ``extensions`` is a plain list of extensions, kept for
    the older ``demo_files`` API.  An empty tuple of extensions matches all.
    """
    out = []
    for label, pats in (filetypes or ()):
        if isinstance(pats, str):
            pats = pats.split()
        exts = []
        for p in pats:
            p = p.strip().lower()
            if p in ("*", "*.*", ""):
                exts = []
                break
            p = p.lstrip("*")
            exts.append(p if p.startswith(".") else "." + p)
        out.append((label, tuple(exts)))
    if extensions:
        exts = tuple(e.lower() if e.startswith(".") else "." + e.lower() for e in extensions)
        out.insert(0, ("%s files" % ", ".join(e[1:].upper() for e in exts), exts))
    if out and all(exts for _, exts in out):
        out.append(("All files", ()))
    return out


def list_folder(path, exts=(), show_hidden=False, folders_only=False):
    """``[(name, is_dir), ...]`` in ``path``: folders first, then files that
    match ``exts`` (all files if empty), each sorted without regard to case.
    Raises OSError if the folder can't be read."""
    folders, files = [], []
    for name in os.listdir(path):
        if not show_hidden and name.startswith("."):
            continue
        full = os.path.join(path, name)
        if os.path.isdir(full):
            folders.append(name)
        elif not folders_only and (not exts or name.lower().endswith(tuple(exts))):
            files.append(name)
    key = str.lower
    return [(n, True) for n in sorted(folders, key=key)] + \
           [(n, False) for n in sorted(files, key=key)]


def ancestors(path):
    """``[(label, path), ...]`` from ``path`` up to the root of its drive,
    for the folder pop-up (the classic Mac "where am I" menu)."""
    path = os.path.abspath(path)
    home = os.path.expanduser("~")
    out = []
    while True:
        label = os.path.basename(path) or path
        if path == home:
            label = "%s (Home)" % (os.path.basename(path) or path)
        out.append((label, path))
        parent = os.path.dirname(path)
        if parent == path:
            return out
        path = parent


def places():
    """Handy starting folders that exist: ``[(label, path), ...]``."""
    home = os.path.expanduser("~")
    out = [("Home", home)]
    for name in ("Desktop", "Documents", "Downloads", "Pictures"):
        p = os.path.join(home, name)
        if os.path.isdir(p):
            out.append((name, p))
    if sys.platform == "darwin" and os.path.isdir("/Volumes"):
        try:
            vols = sorted(os.listdir("/Volumes"), key=str.lower)
        except OSError:
            vols = []
        out += [(v, os.path.join("/Volumes", v)) for v in vols if not v.startswith(".")]
    elif os.name == "nt":
        import string
        out += [("%s:" % c, "%s:\\" % c) for c in string.ascii_uppercase
                if os.path.isdir("%s:\\" % c)]
    else:
        out.append(("Computer", "/"))
    return out


def with_extension(name, exts):
    """``name`` with the first of ``exts`` added if it has none of them."""
    if not exts or not name or name.lower().endswith(tuple(exts)):
        return name
    if os.path.splitext(name)[1]:
        return name                # the user typed some other extension: respect it
    return name + exts[0]


def _shorten(path, n=46):
    home = os.path.expanduser("~")
    if path == home or path.startswith(home + os.sep):
        path = "~" + path[len(home):]
    return path if len(path) <= n else "…" + path[-(n - 1):]


class FileDialog:
    """Open / Save / Choose Folder dialog.  ``mode``: "open", "save" or
    "folder".  :meth:`run` returns an absolute path or None."""

    FOLDER = "▸ "
    FILE = "   "

    def __init__(self, parent=None, title=None, mode="open", initial="", filetypes=None,
                 extensions=None, default_ext=None, show_hidden=False, initial_dir=None):
        self.mode = mode
        self.save = mode == "save"
        self.folders_only = mode == "folder"
        self.result = None
        self.show_hidden = tk.IntVar(value=1 if show_hidden else 0)
        self.types = [] if self.folders_only else parse_filetypes(filetypes, extensions)
        self.type_index = 0
        if default_ext and self.types and default_ext.lower() in self.types[0][1]:
            pass
        elif default_ext:
            ext = default_ext if default_ext.startswith(".") else "." + default_ext
            self.types.insert(0, ("%s file" % ext[1:].upper(), (ext.lower(),)))
        self.entries = []

        title = title or {"open": "Open", "save": "Save", "folder": "Choose a Folder"}[mode]
        self.win = win = _dialog(parent, title)
        self.parent = parent

        start = initial_dir
        if not start and initial and os.path.isabs(os.path.expanduser(initial)):
            start = os.path.dirname(os.path.expanduser(initial))
        start = start or _last_dir[0] or os.getcwd()
        if not os.path.isdir(start):
            start = os.path.expanduser("~")
        self.dir = os.path.abspath(start)

        # top: where we are --------------------------------------------------
        top = RFrame(win.body)
        top.pack(fill="x")
        self.where = PopupButton(top, min_width=240, command=self._pick_ancestor)
        self.where.pack(side="left")
        RButton(top, text="Up", min_width=50, command=self.up).pack(side="right")
        if self.save or self.folders_only:
            RButton(top, text="New Folder", min_width=80,
                    command=self.new_folder).pack(side="right", padx=(0, 6))

        # middle: places + listing ------------------------------------------------
        mid = RFrame(win.body)
        mid.pack(fill="both", expand=True, pady=(8, 0))
        self.places = places()
        pl = _ListUI(mid, width=14, height=14, exportselection=False)
        for label, _ in self.places:
            pl.insert("end", " " + label)
        pl.pack(side="left", fill="y", padx=(0, 8))
        pl.bind("<<ListboxSelect>>", self._on_place)
        self.place_list = pl
        lb = _ScrolledListUI(mid, height=14, width=46, exportselection=False)
        lb.pack(side="left", fill="both", expand=True)
        self.list = lb.listbox

        # bottom: name, type, buttons -------------------------------------------
        form = RFrame(win.body)
        form.pack(fill="x", pady=(10, 0))
        self.name = None
        if not self.folders_only:
            RLabel(form, text="Save as:" if self.save else "File name:",
                   anchor="w", width=10).grid(row=0, column=0, sticky="w")
            self.name = REntry(form, width=36)
            self.name.grid(row=0, column=1, sticky="ew")
            base = os.path.basename(os.path.expanduser(initial or ""))
            self.name.insert(0, base)
        if len(self.types) > 1:
            RLabel(form, text="Type:", anchor="w", width=10).grid(
                row=1, column=0, sticky="w", pady=(6, 0))
            self.type_btn = PopupButton(form, [t[0] for t in self.types], 0,
                                        command=self._pick_type)
            self.type_btn.grid(row=1, column=1, sticky="w", pady=(6, 0))
        form.grid_columnconfigure(1, weight=1)

        row = RFrame(win.body)
        row.pack(fill="x", pady=(12, 0))
        RCheckbutton(row, text="Show hidden files", variable=self.show_hidden,
                     command=self.refresh).pack(side="left")
        ok_text = {"open": "Open", "save": "Save", "folder": "Choose"}[mode]
        self.ok_btn = RButton(row, text=ok_text, default=True, min_width=70, command=self.ok)
        self.ok_btn.pack(side="right", padx=(8, 0))
        RButton(row, text="Cancel", min_width=70, command=self.cancel).pack(side="right")

        lst = self.list
        lst.bind("<<ListboxSelect>>", self._on_select)
        lst.bind("<Double-Button-1>", self._on_double)
        lst.bind("<KeyPress>", self._type_select)
        win.bind("<Return>", lambda e: self.ok_btn.flash())
        for seq in ("<Command-Up>", "<Control-Up>", "<Alt-Up>"):
            try:
                win.bind(seq, lambda e: self.up())
            except tk.TclError:
                pass
        _close_on_escape(win, self.cancel)
        self._typed, self._typed_at = "", 0
        self.go(self.dir)

    # ---- navigation ---------------------------------------------------------
    @property
    def exts(self):
        return self.types[self.type_index][1] if self.types else ()

    def go(self, path):
        """Show the folder ``path`` (relative to the current one).  Returns
        True if it could be listed."""
        new = os.path.normpath(os.path.join(self.dir, os.path.expanduser(path)))
        if not os.path.isdir(new):
            return False
        try:
            items = list_folder(new, self.exts, bool(self.show_hidden.get()), self.folders_only)
        except OSError as e:
            alert("Can't open that folder.\n\n%s" % (e.strerror or e), title="Error",
                  icon="stop", parent=self.win)
            return False
        self.dir = new
        self._ancestors = ancestors(new)
        self.where.set_choices([a[0] for a in self._ancestors], 0)
        lst = self.list
        lst.delete(0, "end")
        self.entries = items
        for n, is_dir in items:
            lst.insert("end", (self.FOLDER if is_dir else self.FILE) + n)
            if not is_dir and self.save:
                lst.itemconfigure("end", foreground=get_theme().colors["disabled"])
        if items:
            lst.see(0)
        for i, (_, p) in enumerate(self.places):
            if os.path.normpath(p) == new:
                self.place_list.selection_clear(0, "end")
                self.place_list.selection_set(i)
                break
        else:
            self.place_list.selection_clear(0, "end")
        return True

    def refresh(self):
        self.go(self.dir)

    def up(self):
        self.go("..")

    def _pick_ancestor(self, i):
        self.go(self._ancestors[i][1])

    def _pick_type(self, i):
        self.type_index = i
        if self.save and self.name is not None:
            n = self.name.get().strip()
            root, ext = os.path.splitext(n)
            if root and self.exts and ext.lower() not in self.exts:
                self.name.delete(0, "end")
                self.name.insert(0, root + self.exts[0])
        self.refresh()

    def _on_place(self, _e=None):
        sel = self.place_list.curselection()
        if sel:
            self.go(self.places[sel[0]][1])

    def new_folder(self):
        n = ask_string("Name of the new folder:", "New Folder", "untitled folder",
                       parent=self.win)
        if not n:
            return
        path = os.path.join(self.dir, n)
        try:
            os.mkdir(path)
        except OSError as e:
            alert("Can't make that folder.\n\n%s" % (e.strerror or e), title="Error",
                  icon="stop", parent=self.win)
            return
        self.go(path)

    # ---- list --------------------------------------------------------------
    def selected(self):
        sel = self.list.curselection()
        return self.entries[sel[0]] if sel else None

    def _on_select(self, _e=None):
        item = self.selected()
        if item and not item[1] and self.name is not None:
            self.name.delete(0, "end")
            self.name.insert(0, item[0])

    def _on_double(self, _e=None):
        item = self.selected()
        if item is None:
            return
        if item[1]:
            self.go(item[0])
        elif not self.save:
            self.ok()

    def _type_select(self, e):
        """Classic type-to-select: letters jump to the first matching name."""
        import time
        if e.keysym in ("Return", "KP_Enter"):
            self.ok_btn.flash()
            return "break"
        if e.keysym == "BackSpace":
            self.up()
            return "break"
        if not e.char or not e.char.isprintable():
            return None
        now = time.monotonic()
        self._typed = (self._typed if now - self._typed_at < 1.0 else "") + e.char.lower()
        self._typed_at = now
        for i, (n, _) in enumerate(self.entries):
            if n.lower().startswith(self._typed):
                self.list.selection_clear(0, "end")
                self.list.selection_set(i)
                self.list.see(i)
                self.list.activate(i)
                self._on_select()
                break
        return "break"

    # ---- finishing -----------------------------------------------------------
    def choose(self, typed):
        """What pressing OK with ``typed`` in the name box does: returns
        ("go", folder), ("done", path), ("missing", path),
        ("replace", path) or ("none", None)."""
        typed = os.path.expanduser(typed.strip())
        if self.folders_only:
            item = self.selected()
            if item and item[1]:
                return "done", os.path.join(self.dir, item[0])
            return "done", self.dir
        if not typed:
            item = self.selected()
            if item and item[1]:
                return "go", os.path.join(self.dir, item[0])
            return "none", None
        path = typed if os.path.isabs(typed) else os.path.join(self.dir, typed)
        if os.path.isdir(path):
            return "go", path
        if self.save:
            path = os.path.join(os.path.dirname(path),
                                with_extension(os.path.basename(path), self.exts))
            if not os.path.isdir(os.path.dirname(path)):
                return "missing", os.path.dirname(path)
            return ("replace" if os.path.exists(path) else "done"), path
        return ("done" if os.path.exists(path) else "missing"), path

    def ok(self):
        what, path = self.choose(self.name.get() if self.name is not None else "")
        if what == "go":
            self.go(path)
            if self.name is not None and not self.save:
                self.name.delete(0, "end")
            return
        if what == "none":
            return
        if what == "missing":
            shown = os.path.basename(path.rstrip(os.sep)) or path
            alert("“%s” can't be found." % shown, title=self.win.title(), icon="caution",
                  parent=self.win)
            return
        if what == "replace" and not confirm(
                "“%s” already exists.  Do you want to replace it?" % os.path.basename(path),
                title="Replace", yes="Replace", parent=self.win):
            return
        self.result = os.path.abspath(path)
        _last_dir[0] = self.result if self.folders_only else os.path.dirname(self.result)
        self.win.destroy()

    def cancel(self):
        self.result = None
        self.win.destroy()

    def run(self):
        win = self.win
        _finish(win)
        win.center(self.parent)
        if self.name is not None:
            self.name.focus_set()
            if self.save:
                root = os.path.splitext(self.name.get())[0]
                self.name.select_range(0, len(root))
            else:
                self.name.select_range(0, "end")
        else:
            self.list.focus_set()
        win.wait_window()
        return self.result


def ask_open_filename(parent=None, title="Open", filetypes=None, extensions=None,
                      initial_dir=None):
    """Ask for an existing file; returns its absolute path or None."""
    return FileDialog(parent, title, "open", filetypes=filetypes, extensions=extensions,
                      initial_dir=initial_dir).run()


def ask_save_filename(parent=None, title="Save", initial="", filetypes=None,
                      default_ext=None, initial_dir=None):
    """Ask where to save; returns an absolute path or None.  Asks before
    replacing an existing file.  ``default_ext`` is added to a bare name."""
    return FileDialog(parent, title, "save", initial=initial, filetypes=filetypes,
                      default_ext=default_ext, initial_dir=initial_dir).run()


def ask_directory(parent=None, title="Choose a Folder", initial_dir=None):
    """Ask for a folder; returns its absolute path or None."""
    return FileDialog(parent, title, "folder", initial_dir=initial_dir).run()


# ==========================================================================
# Colours
# ==========================================================================
BASIC_COLORS = [
    # the 48 "basic colours" of the classic Windows colour dialog
    "ff8080", "ffff80", "80ff80", "00ff80", "80ffff", "0080ff", "ff80c0", "ff80ff",
    "ff0000", "ffff00", "80ff00", "00ff40", "00ffff", "0080c0", "8080c0", "ff00ff",
    "804040", "ff8040", "00ff00", "008080", "004080", "8080ff", "800040", "ff0080",
    "800000", "ff8000", "008000", "008040", "0000ff", "0000a0", "800080", "8000ff",
    "400000", "804000", "004000", "004040", "000080", "000040", "400040", "400080",
    "000000", "808000", "808040", "808080", "408080", "c0c0c0", "400040", "ffffff",
]


def parse_color(value, widget=None):
    """``(r, g, b)`` 0-255 from "#rgb", "#rrggbb", "rrggbb", an (r, g, b)
    tuple or (with ``widget``) any Tk colour name.  Raises ValueError."""
    if isinstance(value, (tuple, list)) and len(value) >= 3:
        r, g, b = (int(v) for v in value[:3])
        if all(0 <= v <= 255 for v in (r, g, b)):
            return r, g, b
        raise ValueError("colour out of range: %r" % (value,))
    s = str(value).strip()
    h = s[1:] if s.startswith("#") else s
    try:
        if len(h) == 3:
            return tuple(int(c * 2, 16) for c in h)
        if len(h) == 6:
            return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
        if len(h) == 12:                       # Tk's #rrrrggggbbbb
            return tuple(int(h[i:i + 4], 16) >> 8 for i in (0, 4, 8))
    except ValueError:
        pass
    if widget is not None:
        try:
            return tuple(v >> 8 for v in widget.winfo_rgb(s))
        except tk.TclError:
            pass
    raise ValueError("not a colour: %r" % (value,))


def rgb_to_hex(rgb):
    return "#%02x%02x%02x" % tuple(max(0, min(255, int(round(v)))) for v in rgb)


def rgb_to_hsl(rgb):
    """``(r, g, b)`` 0-255 -> ``(hue 0-359, saturation 0-100, lightness 0-100)``."""
    h, l, s = colorsys.rgb_to_hls(*(v / 255.0 for v in rgb))
    return int(round(h * 360)) % 360, int(round(s * 100)), int(round(l * 100))


def hsl_to_rgb(hsl):
    h, s, l = hsl
    r, g, b = colorsys.hls_to_rgb((h % 360) / 360.0, l / 100.0, s / 100.0)
    return tuple(int(round(v * 255)) for v in (r, g, b))


def spectrum_ppm(w, h):
    """PPM bytes of the hue (x) by saturation (y, full at the top) field at
    50% lightness, the big rainbow square of the colour dialog."""
    rows = bytearray()
    for y in range(h):
        s = 1.0 - y / max(1, h - 1)
        for x in range(w):
            r, g, b = colorsys.hls_to_rgb(x / float(w), 0.5, s)
            rows += bytes((int(r * 255), int(g * 255), int(b * 255)))
    return b"P6 %d %d 255\n" % (w, h) + bytes(rows)


def _custom_colors():
    saved = load_config().get("custom_colors")
    out = []
    for c in (saved if isinstance(saved, list) else []):
        try:
            out.append(rgb_to_hex(parse_color(c)))
        except (ValueError, TypeError):
            pass
    return (out + ["#ffffff"] * 16)[:16]


class _Swatches(tk.Canvas):
    """A grid of colour swatches; click one to pick it."""

    SW = 18

    def __init__(self, master, colors, cols, on_pick):
        self.colors, self.cols = list(colors), cols
        self.rows = (len(self.colors) + cols - 1) // cols
        super().__init__(master, highlightthickness=0, bd=0,
                         width=cols * self.SW + 1, height=self.rows * self.SW + 1)
        self.on_pick = on_pick
        self.current = None
        attach(self)
        self.apply_theme(get_theme())
        self.bind("<ButtonPress-1>", self._click)

    def destroy(self):
        detach(self)
        super().destroy()

    def apply_theme(self, theme):
        self.c = theme.colors
        self.configure(bg=self.c["window"])
        self.redraw()

    def redraw(self):
        d.clear(self)
        sw, c = self.SW, self.c
        for i, col in enumerate(self.colors):
            x, y = (i % self.cols) * sw, (i // self.cols) * sw
            d.fill(self, x, y, x + sw, y + sw, c["border"])
            d.fill(self, x + 2, y + 2, x + sw - 2, y + sw - 2, col if col.startswith("#")
                   else "#" + col)
            if i == self.current:
                d.frame(self, x, y, x + sw, y + sw, c["select"], width=2)

    def _click(self, e):
        i = (e.y // self.SW) * self.cols + e.x // self.SW
        if 0 <= e.x // self.SW < self.cols and 0 <= i < len(self.colors):
            self.current = i
            self.redraw()
            col = self.colors[i]
            self.on_pick(col if col.startswith("#") else "#" + col)


class ColorDialog:
    """A colour picker: basic and custom colour swatches, a hue/saturation
    field with a lightness strip, number fields and a hex field, and the
    old and new colours side by side.  :meth:`run` returns "#rrggbb"/None."""

    FW, FH = 180, 150         # hue/saturation field
    LW = 14                   # lightness strip

    def __init__(self, initial="#000000", parent=None, title="Colour"):
        self.win = win = _dialog(parent, title)
        self.parent = parent
        try:
            self.old = parse_color(initial or "#000000", win)
        except ValueError:
            self.old = (0, 0, 0)
        self.rgb = self.old
        self.h, self.s, self.l = rgb_to_hsl(self.rgb)
        self.result = None
        self._busy = False

        cols = RFrame(win.body)
        cols.pack(fill="both")
        left = RFrame(cols)
        left.pack(side="left", anchor="n", padx=(0, 14))
        RLabel(left, text="Basic colours:", anchor="w").pack(fill="x")
        self.basic = _Swatches(left, BASIC_COLORS, 8, self.set_hex)
        self.basic.pack(anchor="w", pady=(2, 8))
        RLabel(left, text="Custom colours:", anchor="w").pack(fill="x")
        self.custom = _Swatches(left, _custom_colors(), 8, self.set_hex)
        self.custom.pack(anchor="w", pady=(2, 8))
        RButton(left, text="Add to Custom Colours",
                command=self.add_custom).pack(anchor="w")

        right = RFrame(cols)
        right.pack(side="left", anchor="n")
        pick = RFrame(right)
        pick.pack(anchor="w")
        self.field = tk.Canvas(pick, width=self.FW + 2, height=self.FH + 2,
                               highlightthickness=0, bd=0, cursor="crosshair")
        self.field.pack(side="left")
        self.strip = tk.Canvas(pick, width=self.LW + 10, height=self.FH + 2,
                               highlightthickness=0, bd=0)
        self.strip.pack(side="left", padx=(6, 0))
        self.photo = None
        try:
            self.photo = tk.PhotoImage(master=win, width=self.FW, height=self.FH)
            self.photo.tk.call(self.photo, "put", spectrum_ppm(self.FW, self.FH),
                               "-format", "ppm")
        except tk.TclError:
            self.photo = None
        for seq in ("<ButtonPress-1>", "<B1-Motion>"):
            self.field.bind(seq, self._field_click)
            self.strip.bind(seq, self._strip_click)

        under = RFrame(right)
        under.pack(fill="x", pady=(8, 0))
        self.preview = tk.Canvas(under, width=70, height=46, highlightthickness=0, bd=0)
        self.preview.pack(side="left", anchor="n", padx=(0, 10))
        nums = RFrame(under)
        nums.pack(side="left", anchor="n")
        self.vars = {}
        for i, (key, label, hi) in enumerate((("h", "Hue:", 359), ("s", "Sat:", 100),
                                              ("l", "Lum:", 100), ("r", "Red:", 255),
                                              ("g", "Green:", 255), ("b", "Blue:", 255))):
            row, col = i % 3, (i // 3) * 2
            RLabel(nums, text=label, anchor="e").grid(row=row, column=col, sticky="e",
                                                      padx=(8 if col else 0, 4), pady=1)
            v = tk.StringVar()
            e = REntry(nums, width=4, textvariable=v)
            e.grid(row=row, column=col + 1, sticky="w", pady=1)
            e.bind("<Return>", lambda ev: (self._typed(), self.ok_btn.flash(), "break")[2])
            e.bind("<FocusOut>", lambda ev: self._typed())
            e.bind("<KeyRelease>", lambda ev: self._typed(quiet=True))
            self.vars[key] = (v, hi)
        hexrow = RFrame(right)
        hexrow.pack(fill="x", pady=(6, 0))
        RLabel(hexrow, text="HTML:").pack(side="left")
        self.hexvar = tk.StringVar()
        he = REntry(hexrow, width=9, textvariable=self.hexvar)
        he.pack(side="left", padx=(4, 0))
        he.bind("<KeyRelease>", lambda ev: self._typed_hex())
        self.hex_entry = he

        row = RFrame(win.body)
        row.pack(fill="x", pady=(14, 0))
        self.ok_btn = RButton(row, text="OK", default=True, min_width=70, command=self.ok)
        self.ok_btn.pack(side="right", padx=(8, 0))
        RButton(row, text="Cancel", min_width=70, command=self.cancel).pack(side="right")
        win.bind("<Return>", lambda e: self.ok_btn.flash())
        _close_on_escape(win, self.cancel)

        attach(self)
        self.apply_theme(get_theme())

    def destroy(self):
        detach(self)

    def apply_theme(self, theme):
        self.c = theme.colors
        for cv in (self.field, self.strip, self.preview):
            cv.configure(bg=self.c["window"])
        self.update()

    # ---- state -------------------------------------------------------------
    @property
    def color(self):
        return rgb_to_hex(self.rgb)

    def set_hex(self, value):
        self.set_rgb(parse_color(value, self.win))

    def set_rgb(self, rgb, hsl=None):
        self.rgb = tuple(int(v) for v in rgb)
        self.h, self.s, self.l = hsl if hsl is not None else rgb_to_hsl(self.rgb)
        self.update()

    def set_hsl(self, h, s, l):
        h, s, l = int(h) % 360, max(0, min(100, int(s))), max(0, min(100, int(l)))
        self.set_rgb(hsl_to_rgb((h, s, l)), (h, s, l))

    def add_custom(self):
        cols = self.custom.colors
        if self.color in cols[:1]:
            return
        cols.insert(0, self.color)
        del cols[16:]
        self.custom.current = 0
        self.custom.redraw()
        save_config(custom_colors=cols)

    # ---- input -------------------------------------------------------------
    def _field_click(self, e):
        x = max(0, min(self.FW - 1, e.x - 1))
        y = max(0, min(self.FH - 1, e.y - 1))
        l = self.l if 5 < self.l < 95 else 50
        self.set_hsl(x * 360 // self.FW, 100 - y * 100 // (self.FH - 1), l)

    def _strip_click(self, e):
        y = max(0, min(self.FH - 1, e.y - 1))
        self.set_hsl(self.h, self.s, 100 - y * 100 // (self.FH - 1))

    def _typed(self, quiet=False):
        if self._busy:
            return
        try:
            vals = {k: int(v.get()) for k, (v, _) in self.vars.items()}
        except ValueError:
            if not quiet:
                self.update()
            return
        if any(not 0 <= vals[k] <= hi for k, (_, hi) in self.vars.items()):
            if not quiet:
                self.update()
            return
        if (vals["r"], vals["g"], vals["b"]) != self.rgb:
            self._set_quietly(lambda: self.set_rgb((vals["r"], vals["g"], vals["b"])))
        elif (vals["h"], vals["s"], vals["l"]) != (self.h, self.s, self.l):
            self._set_quietly(lambda: self.set_hsl(vals["h"], vals["s"], vals["l"]))

    def _typed_hex(self):
        if self._busy:
            return
        s = self.hexvar.get().strip()
        if len(s.lstrip("#")) in (3, 6):
            try:
                rgb = parse_color(s)
            except ValueError:
                return
            self._set_quietly(lambda: self.set_rgb(rgb), keep_hex=True)

    def _set_quietly(self, fn, keep_hex=False):
        """Change the colour from a typed field without rewriting the field
        being typed in."""
        focus = self.win.focus_get()
        self._keep = focus if isinstance(focus, tk.Entry) else None
        try:
            fn()
        finally:
            self._keep = None

    # ---- drawing ------------------------------------------------------------
    _keep = None

    def update(self):
        self._busy = True
        try:
            for key, val in zip("hslrgb", (self.h, self.s, self.l) + self.rgb):
                var = self.vars[key][0]
                if self._keep is None or str(self._keep.cget("textvariable")) != str(var):
                    var.set(str(val))
            if self._keep is not self.hex_entry:
                self.hexvar.set(self.color)
        finally:
            self._busy = False
        self._draw_field()
        self._draw_strip()
        self._draw_preview()

    def _draw_field(self):
        cv, c = self.field, self.c
        d.clear(cv)
        d.frame(cv, 0, 0, self.FW + 1, self.FH + 1, c["border"])
        if self.photo is not None:
            cv.create_image(1, 1, image=self.photo, anchor="nw")
        x = 1 + self.h * self.FW // 360
        y = 1 + (100 - self.s) * (self.FH - 1) // 100
        for col, off in (("#000000", 0), ("#ffffff", 1)):
            d.fill(cv, x - 6 + off, y, x - 3 + off, y, col)
            d.fill(cv, x + 3 + off, y, x + 6 + off, y, col)
            d.fill(cv, x + off, y - 6, x + off, y - 3, col)
            d.fill(cv, x + off, y + 3, x + off, y + 6, col)

    def _draw_strip(self):
        cv, c = self.strip, self.c
        d.clear(cv)
        d.frame(cv, 0, 0, self.LW + 1, self.FH + 1, c["border"])
        for y in range(self.FH):
            l = 100 - y * 100 // (self.FH - 1)
            d.hline(cv, 1, self.LW, y + 1, rgb_to_hex(hsl_to_rgb((self.h, self.s, l))))
        y = 1 + (100 - self.l) * (self.FH - 1) // 100
        x = self.LW + 3
        for i in range(5):                 # a little pointer, like the classic one
            d.vline(cv, x + i, y - (4 - i), y + (4 - i), c["fg"])

    def _draw_preview(self):
        cv, c = self.preview, self.c
        d.clear(cv)
        d.frame(cv, 0, 0, 69, 45, c["border"])
        d.fill(cv, 1, 1, 34, 44, self.color)
        d.fill(cv, 35, 1, 68, 44, rgb_to_hex(self.old))

    # ---- finishing -----------------------------------------------------------
    def ok(self):
        self._typed()
        self.result = self.color
        self.win.destroy()

    def cancel(self):
        self.result = None
        self.win.destroy()

    def run(self):
        _finish(self.win)
        self.win.center(self.parent)
        self.win.wait_window()
        detach(self)
        return self.result


def ask_color(initial="#000000", parent=None, title="Colour"):
    """Pick a colour; returns "#rrggbb" or None if cancelled."""
    return ColorDialog(initial, parent, title).run()


ask_colour = ask_color


# ==========================================================================
# Fonts
# ==========================================================================
class FontSpec(namedtuple("FontSpec", "family size bold italic underline")):
    """A font choice.  ``size`` is in pixels, the unit RetroUI's themes use
    (so it looks the same on every screen).  ``spec.font()`` makes a
    ``tkinter.font.Font``; ``spec.tk`` is a font tuple for ``font=``."""

    __slots__ = ()

    def __new__(cls, family="Helvetica", size=12, bold=False, italic=False, underline=False):
        return super().__new__(cls, family, int(size), bool(bold), bool(italic),
                               bool(underline))

    @property
    def style(self):
        return {(False, False): "Regular", (True, False): "Bold",
                (False, True): "Italic", (True, True): "Bold Italic"}[(self.bold, self.italic)]

    @property
    def tk(self):
        mods = " ".join(m for m, on in (("bold", self.bold), ("italic", self.italic),
                                         ("underline", self.underline)) if on)
        return (self.family, -self.size, mods) if mods else (self.family, -self.size)

    def font(self, root=None):
        return tkfont.Font(root=root, family=self.family, size=-self.size,
                           weight="bold" if self.bold else "normal",
                           slant="italic" if self.italic else "roman",
                           underline=self.underline)

    @classmethod
    def from_font(cls, font):
        """FontSpec of a ``tkinter.font.Font``."""
        a = font.actual()
        size = a.get("size", 12)
        if size > 0:                          # points -> pixels at the screen's scale
            try:
                size = int(round(size * float(font._tk.call("winfo", "fpixels", ".", "1p"))))
            except Exception:
                pass
        return cls(a.get("family", "Helvetica"), abs(size), a.get("weight") == "bold",
                   a.get("slant") == "italic", bool(a.get("underline")))


FONT_SIZES = (9, 10, 11, 12, 13, 14, 16, 18, 20, 24, 28, 32, 36, 48, 64, 72)
FONT_STYLES = ("Regular", "Bold", "Italic", "Bold Italic")


def font_families(families=None):
    """Sorted, de-duplicated family names, without the vertical-writing
    ("@...") and hidden (".SF NS...") system families."""
    if families is None:
        families = tkfont.families()
    seen, out = set(), []
    for f in families:
        if not f or f[0] in "@." or f.lower() in seen:
            continue
        seen.add(f.lower())
        out.append(f)
    return sorted(out, key=str.lower)


def best_match(names, typed):
    """Index of the first of ``names`` starting with ``typed`` (case
    ignored), else of the first containing it, else None."""
    t = typed.strip().lower()
    if not t:
        return None
    for test in (str.startswith, str.__contains__):
        for i, n in enumerate(names):
            if test(n.lower(), t):
                return i
    return None


class FontDialog:
    """Family, style and size lists with a sample.  :meth:`run` returns a
    :class:`FontSpec` or None."""

    SAMPLE = "AaBbCc XxYyZz 0123"

    def __init__(self, initial=None, parent=None, title="Font", sample=None):
        if isinstance(initial, tkfont.Font):
            initial = FontSpec.from_font(initial)
        elif isinstance(initial, tuple) and not isinstance(initial, FontSpec):
            initial = FontSpec(*initial)
        self.spec = initial or FontSpec(get_theme().font("text").actual("family"), 14)
        self.result = None
        self.parent = parent
        self.families = font_families()
        self.win = win = _dialog(parent, title)

        grid = RFrame(win.body)
        grid.pack(fill="both", expand=True)

        def column(col, label, width, items, height=9):
            RLabel(grid, text=label, anchor="w").grid(row=0, column=col, sticky="w")
            e = REntry(grid, width=width)
            e.grid(row=1, column=col, sticky="ew", padx=(0, 10 if col < 2 else 0))
            lb = _ScrolledListUI(grid, width=width - 2, height=height, exportselection=False)
            lb.grid(row=2, column=col, sticky="nsew", padx=(0, 10 if col < 2 else 0))
            for it in items:
                lb.listbox.insert("end", it)
            return e, lb.listbox

        self.fam_entry, self.fam_list = column(0, "Font:", 26, self.families)
        self.style_entry, self.style_list = column(1, "Style:", 14, FONT_STYLES)
        self.size_entry, self.size_list = column(2, "Size:", 7, [str(s) for s in FONT_SIZES])
        grid.grid_columnconfigure(0, weight=1)
        grid.grid_rowconfigure(2, weight=1)

        opts = RFrame(win.body)
        opts.pack(fill="x", pady=(8, 0))
        self.underline = tk.IntVar(value=1 if self.spec.underline else 0)
        RCheckbutton(opts, text="Underline", variable=self.underline,
                     command=self._changed).pack(side="left")

        box = RGroup(win.body, text="Sample")
        box.pack(fill="x", pady=(8, 0))
        box.configure(height=86)
        self.sample = RLabel(box.body, text=sample or self.SAMPLE, anchor="center")
        self.sample.pack(fill="both", expand=True, padx=6, pady=4)
        self._sample_font = tkfont.Font(root=win)

        row = RFrame(win.body)
        row.pack(fill="x", pady=(12, 0))
        self.ok_btn = RButton(row, text="OK", default=True, min_width=70, command=self.ok)
        self.ok_btn.pack(side="right", padx=(8, 0))
        RButton(row, text="Cancel", min_width=70, command=self.cancel).pack(side="right")
        win.bind("<Return>", lambda e: self.ok_btn.flash())
        _close_on_escape(win, self.cancel)

        self.fam_list.bind("<<ListboxSelect>>", lambda e: self._from_list(
            self.fam_list, self.fam_entry))
        self.style_list.bind("<<ListboxSelect>>", lambda e: self._from_list(
            self.style_list, self.style_entry))
        self.size_list.bind("<<ListboxSelect>>", lambda e: self._from_list(
            self.size_list, self.size_entry))
        self.fam_entry.bind("<KeyRelease>", lambda e: self._typed(
            self.fam_entry, self.fam_list, self.families, e))
        self.style_entry.bind("<KeyRelease>", lambda e: self._typed(
            self.style_entry, self.style_list, FONT_STYLES, e))
        self.size_entry.bind("<KeyRelease>", lambda e: self._changed())

        self.set_spec(self.spec)

    # ---- state ---------------------------------------------------------------
    def set_spec(self, spec):
        fam_i = best_match(self.families, spec.family)
        family = self.families[fam_i] if fam_i is not None and \
            self.families[fam_i].lower() == spec.family.lower() else spec.family
        for entry, lst, value, items in (
                (self.fam_entry, self.fam_list, family, self.families),
                (self.style_entry, self.style_list, spec.style, FONT_STYLES),
                (self.size_entry, self.size_list, str(spec.size),
                 [str(s) for s in FONT_SIZES])):
            entry.delete(0, "end")
            entry.insert(0, value)
            self._select(lst, items.index(value) if value in items else best_match(items, value))
        self.underline.set(1 if spec.underline else 0)
        self._changed()

    def current(self):
        """The FontSpec the dialog shows now (None if the size isn't a number)."""
        try:
            size = int(float(self.size_entry.get().strip()))
        except ValueError:
            return None
        if not 1 <= size <= 400:
            return None
        style = self.style_entry.get().strip().lower()
        fam = self.fam_entry.get().strip()
        i = best_match(self.families, fam)
        if i is not None and self.families[i].lower() == fam.lower():
            fam = self.families[i]
        return FontSpec(fam or self.spec.family, size, "bold" in style, "italic" in style,
                        bool(self.underline.get()))

    @staticmethod
    def _select(lst, i):
        lst.selection_clear(0, "end")
        if i is not None:
            lst.selection_set(i)
            lst.see(i)
            lst.activate(i)

    def _from_list(self, lst, entry):
        sel = lst.curselection()
        if sel:
            entry.delete(0, "end")
            entry.insert(0, lst.get(sel[0]))
            self._changed()

    def _typed(self, entry, lst, items, e):
        if e.keysym in ("Up", "Down"):
            sel = lst.curselection()
            i = (sel[0] if sel else -1) + (1 if e.keysym == "Down" else -1)
            if 0 <= i < len(items):
                entry.delete(0, "end")
                entry.insert(0, items[i])
                self._select(lst, i)
        else:
            self._select(lst, best_match(items, entry.get()))
        self._changed()

    def _changed(self):
        spec = self.current()
        if spec is None:
            return
        f = self._sample_font
        f.configure(family=spec.family, size=-spec.size,
                    weight="bold" if spec.bold else "normal",
                    slant="italic" if spec.italic else "roman", underline=spec.underline)
        self.sample.configure(font=f)

    # ---- finishing -------------------------------------------------------------
    def ok(self):
        spec = self.current()
        if spec is None:
            alert("Please type a size between 1 and 400.", title="Font", icon="caution",
                  parent=self.win)
            return
        self.result = spec
        self.win.destroy()

    def cancel(self):
        self.result = None
        self.win.destroy()

    def run(self):
        _finish(self.win)
        self.win.center(self.parent)
        self.win.update_idletasks()
        for lst in (self.fam_list, self.style_list, self.size_list):
            sel = lst.curselection()
            if sel:                    # scroll to it now the list has its real size
                lst.see(sel[0])
        self.fam_entry.focus_set()
        self.fam_entry.select_range(0, "end")
        self.win.wait_window()
        return self.result


def ask_font(initial=None, parent=None, title="Font", sample=None):
    """Pick a font; ``initial`` is a FontSpec, a (family, size, ...) tuple
    or a ``tkinter.font.Font``.  Returns a FontSpec or None."""
    return FontDialog(initial, parent, title, sample).run()


# ==========================================================================
# About box
# ==========================================================================
def about(name, version="", text="", icon=None, copyright="", credits="", parent=None,
          title=None):
    """The classic "About This App" box: the app's icon, name, version, a
    few lines about it and the copyright.  ``icon`` is a ``retroui.Icon``,
    a ``tk.PhotoImage`` or None for the app's own icon."""
    from .windows import get_app
    win = _dialog(parent, title if title is not None else "About %s" % name)
    app = get_app()
    if icon is None:
        icon = getattr(app, "icon", None)
    photo = None
    if isinstance(icon, tk.PhotoImage):
        photo = icon
    elif icon is not None:
        try:
            photo = icon.photo(win, 64)
        except Exception:          # no PNG support (Tk 8.5), stub Tk...
            photo = None

    top = RFrame(win.body)
    top.pack(fill="x")
    if photo is not None:
        lab = tk.Label(top, image=photo, bd=0, highlightthickness=0,
                       bg=get_theme().colors["window"])
        lab.image = photo
        lab.pack(side="left", anchor="n", padx=(0, 16))
    else:
        from .widgets import RIcon
        RIcon(top, kind="note").pack(side="left", anchor="n", padx=(0, 16))
    words = RFrame(top)
    words.pack(side="left", fill="x", expand=True)
    tf = get_theme().font("title")
    big = tkfont.Font(root=win, family=tf.actual("family"), weight="bold",
                      size=-(tf.metrics("linespace") + 4))
    name_lab = RLabel(words, text=name, anchor="w", font=big)
    name_lab.font_ref = big
    name_lab.pack(fill="x")
    if version:
        RLabel(words, text="Version %s" % version if version[:1].isdigit() else version,
               anchor="w").pack(fill="x", pady=(2, 0))
    if text:
        RLabel(words, text=text, anchor="w", justify="left", wraplength=280).pack(
            fill="x", pady=(10, 0))
    if credits:
        RLabel(words, text=credits, anchor="w", justify="left", wraplength=280,
               font_key="small").pack(fill="x", pady=(8, 0))
    if copyright:
        RLabel(words, text=copyright, anchor="w", justify="left", wraplength=280,
               font_key="small").pack(fill="x", pady=(10, 0))
    row = RFrame(win.body)
    row.pack(fill="x", pady=(16, 0))
    ok = RButton(row, text="OK", default=True, min_width=70, command=win.destroy)
    ok.pack(side="right")
    win.bind("<Return>", lambda e: ok.flash())
    _close_on_escape(win, win.destroy)
    win.fit()
    win.center(parent)
    win.wait_window()
