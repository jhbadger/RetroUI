"""A desktop shell: icons on the desktop, file-browser windows on real
folders, a trash, and a taskbar, dock or menu bar that suits the theme.

    app = ru.RetroApp(desktop=True)
    shell = ru.Shell(app, apps=[ru.ShellApp("Writer", script="demo_writer.py",
                                            icon=WRITER_ICON, opens=(".html", ".txt"))])
    app.mainloop()

The shell's look follows the theme (see :func:`shell_style`):

``menubar``  classic Mac / Atari / GEOS / Star / Amiga: the global menu bar
             at the top, disks and folders down the right, Trash bottom right
             (Tiger adds an Aqua Dock along the bottom: see :func:`dock_style`)
``taskbar``  Windows 95 / XP, BeOS, OS/2: a Start button with the apps,
             a button for each window and a clock along the bottom
``dock``     NeXTSTEP: a column of app tiles down the right, Recycler last
``root``     Windows 3.1, Motif, OPEN LOOK: click the desktop with the
             right button for a workspace menu (CDE adds its Front Panel
             centred along the bottom: see :func:`dock_style`)

Deleting is always safe: "Move to Trash" uses the real system Trash
(``send2trash`` if installed, macOS's own trash call, or the freedesktop
Trash on Linux), and the shell never empties it.
"""

import datetime
import os
import shutil
import subprocess
import sys
import time
import tkinter as tk
import urllib.parse

from . import draw as d
from .appearance import paint_desktop
from .dialogs import alert, ask_string
from .menus import MenuSession, RMenu
from .stddialogs import about, list_folder
from .theme import APPLE, attach, available_themes, detach, get_theme, on_theme_change, set_theme
from .widgets import RButton, RFrame, RLabel, RScrollbar
from .windows import RWindow

# --------------------------------------------------------------------------
# Which kind of shell each theme gets
# --------------------------------------------------------------------------
STYLES = {
    "system6": "menubar", "platinum": "menubar", "tiger": "menubar", "gem": "menubar",
    "geos": "menubar", "star": "menubar", "amiga": "menubar",
    "win95": "taskbar", "luna": "taskbar", "beos": "taskbar", "warp4": "taskbar",
    "nextstep": "dock",
    "win31": "root", "motif": "root", "openlook": "root", "plain": "root",
}

# Themes that also get a Dock.  NeXTSTEP's *is* its shell ("dock" style above);
# Tiger keeps its menu bar and adds the Aqua Dock along the bottom.
DOCKS = {"nextstep": "nextstep", "tiger": "tiger", "cde": "cde"}

TRASH_NAMES = {"win95": "Recycle Bin", "luna": "Recycle Bin", "amiga": "Trashcan",
               "nextstep": "Recycler", "star": "Wastebasket", "geos": "Waste Basket"}
HOME_NAMES = {"win95": "My Computer", "luna": "My Computer", "amiga": "Workbench",
              "win31": "File Manager", "warp4": "OS/2 System", "beos": "Home",
              "cde": "File Manager", "riscos": "!Filer"}


# What each system called its settings.  A ShellApp with role="settings" is
# shown under this name, on the desktop and in the Apple / Start / workspace menu.
SETTINGS_NAMES = {"system6": "Control Panels", "platinum": "Control Panels",
                  "tiger": "System Preferences", "win31": "Control Panel",
                  "win95": "Control Panel", "luna": "Control Panel", "gem": "Control Panel",
                  "amiga": "Prefs", "beos": "Preferences", "nextstep": "Preferences",
                  "warp4": "System Setup", "geos": "Preferences", "star": "Desktop Settings",
                  "cde": "Style Manager", "sunview": "Defaults",
                  "riscos": "Configure", "palmos": "Prefs", "turbovision": "Options"}


def settings_name(theme=None):
    """The theme's name for its settings program ("Control Panels", ...)."""
    return SETTINGS_NAMES.get((theme or get_theme()).name, "Settings")


def shell_style(theme=None):
    """"menubar", "taskbar", "dock" or "root" for a theme (default: current)."""
    theme = theme or get_theme()
    return getattr(theme, "shell_style", None) or STYLES.get(theme.name, "root")


def dock_style(theme=None):
    """"nextstep", "tiger", "cde" or None: which Dock (if any) a theme shows."""
    theme = theme or get_theme()
    return getattr(theme, "dock_style", None) or DOCKS.get(theme.name)


def trash_name(theme=None):
    return TRASH_NAMES.get((theme or get_theme()).name, "Trash")


# --------------------------------------------------------------------------
# Icons (16x16 pixel art, drawn at 2x in theme colours)
# --------------------------------------------------------------------------
ART = {
    "folder": [
        "................",
        "................",
        "..kkkkk.........",
        ".kyyyyyk........",
        ".kkkkkkkkkkkkkk.",
        ".kyyyyyyyyyyyyk.",
        ".kyyyyyyyyyyyyk.",
        ".kyyyyyyyyyyyyk.",
        ".kyyyyyyyyyyyyk.",
        ".kyyyyyyyyyyyyk.",
        ".kyyyyyyyyyyyyk.",
        ".kyyyyyyyyyyyyk.",
        ".kyyyyyyyyyyyyk.",
        ".kkkkkkkkkkkkkk.",
        "................",
        "................",
    ],
    "document": [
        "...kkkkkkkk.....",
        "...kwwwwwwkk....",
        "...kwwwwwwkwk...",
        "...kwwwwwwkkkk..",
        "...kwwwwwwwwwk..",
        "...kwggggggwwk..",
        "...kwwwwwwwwwk..",
        "...kwggggwwwwk..",
        "...kwwwwwwwwwk..",
        "...kwgggggggwk..",
        "...kwwwwwwwwwk..",
        "...kwggggggwwk..",
        "...kwwwwwwwwwk..",
        "...kwwwwwwwwwk..",
        "...kkkkkkkkkkk..",
        "................",
    ],
    "app": [
        "................",
        ".......kk.......",
        "......kyyk......",
        ".....kyyyyk.....",
        "....kyyyyyyk....",
        "...kyyykkyyyk...",
        "..kyyyk..kyyyk..",
        ".kyyyk....kyyyk.",
        ".kyyyk....kyyyk.",
        "..kyyyk..kyyyk..",
        "...kyyykkyyyk...",
        "....kyyyyyyk....",
        ".....kyyyyk.....",
        "......kyyk......",
        ".......kk.......",
        "................",
    ],
    "trash": [
        "................",
        "......kkkk......",
        "..kkkkkwwkkkkk..",
        "..kwwwwwwwwwwk..",
        "..kkkkkkkkkkkk..",
        "...kwgwwgwwgk...",
        "...kwgwwgwwgk...",
        "...kwgwwgwwgk...",
        "...kwgwwgwwgk...",
        "...kwgwwgwwgk...",
        "...kwgwwgwwgk...",
        "...kwgwwgwwgk...",
        "...kwgwwgwwgk...",
        "...kwwwwwwwwk...",
        "....kkkkkkkk....",
        "................",
    ],
    "trash_full": [
        "......kkkk......",
        "..kkkkkwwkkkkk..",
        "..kwwwwwwwwwwk..",
        "..kkkkkkkkkkkk..",
        "...kyykwkyyk....",
        "..kyyyyyyyyyyk..",
        "...kwgwwgwwgk...",
        "...kwgwwgwwgk...",
        "...kwgwwgwwgk...",
        "...kwgwwgwwgk...",
        "...kwgwwgwwgk...",
        "...kwgwwgwwgk...",
        "...kwgwwgwwgk...",
        "...kwwwwwwwwk...",
        "....kkkkkkkk....",
        "................",
    ],
    "disk": [
        "................",
        "................",
        "................",
        "................",
        ".kkkkkkkkkkkkkk.",
        ".kwwwwwwwwwwwwk.",
        ".kwwwwwwwwwwwwk.",
        ".kwwwwwwwwwwwwk.",
        ".kwwwwwwwwwwwwk.",
        ".kwggggggwwwywk.",
        ".kwwwwwwwwwwwwk.",
        ".kkkkkkkkkkkkkk.",
        "..k..........k..",
        "................",
        "................",
        "................",
    ],
    "apps": [
        "................",
        "................",
        "..kkkkk.........",
        ".kyyyyyk........",
        ".kkkkkkkkkkkkkk.",
        ".kyyyyyyyyyyyyk.",
        ".kyyyyykkyyyyyk.",
        ".kyyyykwwkyyyyk.",
        ".kyyykwwwwkyyyk.",
        ".kyyyykwwkyyyyk.",
        ".kyyyyykkyyyyyk.",
        ".kyyyyyyyyyyyyk.",
        ".kyyyyyyyyyyyyk.",
        ".kkkkkkkkkkkkkk.",
        "................",
        "................",
    ],
}
ART_SIZE = 16
SCALE = 2
ICON_PX = ART_SIZE * SCALE


def _is_grey(color):
    color = color.lstrip("#")
    if len(color) != 6:
        return False
    r, g, b = (int(color[i:i + 2], 16) for i in (0, 2, 4))
    return max(r, g, b) - min(r, g, b) < 24


def icon_palette(theme=None, selected=False):
    """Colours for the pixel-art icons: black-and-white themes get white
    folders, colour ones yellow; a selected icon is tinted (Mac-style)."""
    c = (theme or get_theme()).colors
    mono = _is_grey(c["accent"]) and _is_grey(c["desktop"])
    pal = {"k": "#000000", "w": "#ffffff", "g": "#9a9a9a",
           "y": "#ffffff" if mono else "#f2d26b"}
    if selected:
        if mono:
            pal = {"k": "#ffffff", "w": "#000000", "g": "#666666", "y": "#000000"}
        else:
            pal = dict(pal, w=c["select"], y=c["select"], g=c["select_fg"])
    return pal


def draw_icon(c, x, y, kind, selected=False, theme=None, tags=()):
    """Draw a built-in icon (a key of ``ART``) with its top-left at x, y."""
    d.art(c, x, y, ART.get(kind, ART["document"]), icon_palette(theme, selected),
          SCALE, tags)


# --------------------------------------------------------------------------
# Trash
# --------------------------------------------------------------------------
class TrashError(OSError):
    pass


def xdg_trash_home():
    base = os.environ.get("XDG_DATA_HOME") or os.path.expanduser("~/.local/share")
    return os.path.join(base, "Trash")


def trash_dir():
    """The folder the system Trash keeps its files in, or None if unknown."""
    if sys.platform == "darwin":
        return os.path.expanduser("~/.Trash")
    if os.name == "nt":
        return None
    return os.path.join(xdg_trash_home(), "files")


def trash_has_items():
    """True if the Trash has something in it (False if it can't be read)."""
    t = trash_dir()
    try:
        return bool(t) and any(not n.startswith(".") for n in os.listdir(t))
    except OSError:
        return False


def xdg_trash(path, trash_home=None):
    """Move ``path`` into a freedesktop.org Trash (``~/.local/share/Trash``)
    with its .trashinfo, so file managers can put it back.  Never copies
    and deletes: a file on another disk raises TrashError instead."""
    home = trash_home or xdg_trash_home()
    files, info = os.path.join(home, "files"), os.path.join(home, "info")
    os.makedirs(files, exist_ok=True)
    os.makedirs(info, exist_ok=True)
    path = os.path.abspath(path)
    base = os.path.basename(path.rstrip(os.sep)) or "item"
    stem, ext = os.path.splitext(base)
    n, name = 1, base
    while True:
        try:
            fd = os.open(os.path.join(info, name + ".trashinfo"),
                         os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
            break
        except FileExistsError:
            n += 1
            name = "%s %d%s" % (stem, n, ext)
    when = datetime.datetime.now().strftime("%Y-%m-%dT%H:%M:%S")
    with os.fdopen(fd, "w") as fh:
        fh.write("[Trash Info]\nPath=%s\nDeletionDate=%s\n"
                 % (urllib.parse.quote(path), when))
    try:
        os.rename(path, os.path.join(files, name))
    except OSError as e:
        os.remove(os.path.join(info, name + ".trashinfo"))
        raise TrashError(e.errno, "Can't move it to the Trash (%s)" % (e.strerror or e))
    return os.path.join(files, name)


_MAC_TRASH_JS = """
ObjC.import('Foundation');
function run(argv) {
  var err = Ref();
  var url = $.NSURL.fileURLWithPath(argv[0]);
  if (!$.NSFileManager.defaultManager.trashItemAtURLResultingItemURLError(url, null, err))
    throw new Error(ObjC.unwrap(err[0].localizedDescription));
  return 'ok';
}
"""


def _mac_trash(path):
    r = subprocess.run(["osascript", "-l", "JavaScript", "-e", _MAC_TRASH_JS, path],
                       capture_output=True, text=True, timeout=30)
    if r.returncode != 0:
        msg = r.stderr.strip().split("Error: ")[-1] or "unknown error"
        raise TrashError("Can't move it to the Trash: %s" % msg)


def move_to_trash(path):
    """Move a file or folder to the system Trash.  Raises OSError (often
    TrashError) if it can't; nothing is ever deleted outright."""
    path = os.path.abspath(path)
    if not os.path.lexists(path):
        raise FileNotFoundError(2, "No such file", path)
    try:
        from send2trash import send2trash
    except ImportError:
        send2trash = None
    if send2trash is not None:
        send2trash(path)
    elif sys.platform == "darwin":
        _mac_trash(path)
    elif os.name == "nt":
        raise TrashError("Install the send2trash package to use the Recycle Bin.")
    else:
        xdg_trash(path)


# --------------------------------------------------------------------------
# Launching
# --------------------------------------------------------------------------
# Where uv usually lives.  A program started from the Dock, a Finder
# double-click or a desktop menu gets a bare PATH (/usr/bin:/bin:...) without
# these, so shutil.which("uv") alone fails outside a terminal.
UV_DIRS = ("~/.local/bin", "~/.cargo/bin", "/opt/homebrew/bin", "/usr/local/bin")


def find_uv():
    """Path to ``uv``: on PATH, else in one of the usual install places."""
    found = shutil.which("uv")
    if found:
        return found
    for d_ in UV_DIRS:
        p = os.path.join(os.path.expanduser(d_), "uv")
        if os.access(p, os.X_OK):
            return p
    return None


def launch_environment(extra=None):
    """The environment for a launched program: ours, with PATH widened to
    the usual tool directories (so a program's own ``uv`` or other helpers
    are found even when we were started without a login shell's PATH), plus
    ``extra`` (``PYTHONPATH`` is appended to, not replaced)."""
    env = dict(os.environ)
    parts = [x for x in env.get("PATH", "").split(os.pathsep) if x]
    for d_ in UV_DIRS:
        d_ = os.path.expanduser(d_)
        if d_ not in parts:
            parts.append(d_)
    env["PATH"] = os.pathsep.join(parts)
    for k, v in (extra or {}).items():
        if k == "PYTHONPATH" and env.get(k):
            v = v + os.pathsep + env[k]
        env[k] = v
    return env


def launch_command(script, args=()):
    """The command that runs a Python script: through ``uv run --script``
    when its first line asks for uv (and uv can be found), else with this
    Python.  uv is told to use this same interpreter, so the program gets
    the Python that has Tk."""
    uv = None
    try:
        with open(script, encoding="utf-8", errors="replace") as fh:
            first = fh.readline()
        if "uv run" in first:
            uv = find_uv()
    except OSError:
        pass
    if uv:
        return [uv, "run", "--quiet", "--script", "--python", sys.executable,
                script] + list(args)
    return [sys.executable, script] + list(args)


def open_with_system(path):
    """Open a file with the operating system's own default app."""
    if sys.platform == "darwin":
        subprocess.Popen(["open", path])
    elif os.name == "nt":
        os.startfile(path)            # noqa: (Windows only)
    else:
        subprocess.Popen(["xdg-open", path])


def activate_process(pid):
    """Bring another process's windows to the front, where we know how."""
    if sys.platform != "darwin":
        return False
    pids = [pid]
    try:
        out = subprocess.run(["pgrep", "-P", str(pid)], capture_output=True, text=True,
                             timeout=5).stdout
        pids += [int(p) for p in out.split()]
    except (OSError, ValueError, subprocess.SubprocessError):
        pass
    js = ("ObjC.import('AppKit'); function run(a) { for (var i = 0; i < a.length; i++) {"
          " var r = $.NSRunningApplication.runningApplicationWithProcessIdentifier("
          "parseInt(a[i])); if (r && !r.isNil() && r.activateWithOptions(2)) return 'ok'; }"
          " return 'no'; }")
    try:
        r = subprocess.run(["osascript", "-l", "JavaScript", "-e", js] + [str(p) for p in pids],
                           capture_output=True, text=True, timeout=5)
        return r.stdout.strip() == "ok"
    except (OSError, subprocess.SubprocessError):
        return False


class ShellApp:
    """An app the shell can start: ``script`` (a Python file) or
    ``command`` (an argv list).  ``icon`` is a ``retroui.Icon``; ``opens``
    lists the file extensions it opens (".html", ...).  ``env`` is a dict of
    environment variables added for the program (e.g. ``PYTHONPATH``).
    ``role="settings"`` marks the settings program: the shell shows it under
    the theme's own name for settings (see ``settings_name``) and adds it to
    the Apple, Start and workspace menus."""

    def __init__(self, name, script=None, command=None, icon=None, opens=(), env=None,
                 on_desktop=False, role=None):
        self.name, self.script, self.command, self.icon = name, script, command, icon
        self.on_desktop = on_desktop       # also put its icon on the desktop itself
        self.role = role                   # "settings": the theme's Control Panels / Preferences
        self.opens = tuple(e.lower() for e in opens)
        self.env = dict(env) if env else None
        self.procs = []
        self._photos = {}

    def __repr__(self):
        return "ShellApp(%r)" % self.name

    def argv(self, paths=()):
        if self.command:
            return list(self.command) + list(paths)
        return launch_command(self.script, paths)

    def launch(self, *paths):
        cwd = os.path.dirname(os.path.abspath(self.script)) if self.script else None
        env = launch_environment(self.env)
        p = subprocess.Popen(self.argv(paths), cwd=cwd, env=env, stdin=subprocess.DEVNULL)
        self.procs.append(p)
        return p

    @property
    def running(self):
        self.procs = [p for p in self.procs if p.poll() is None]
        return bool(self.procs)

    def photo(self, master, size=ICON_PX):
        if self.icon is None:
            return None
        if size not in self._photos:
            try:
                self._photos[size] = self.icon.photo(master, size)
            except Exception:
                self._photos[size] = None
        return self._photos[size]


# --------------------------------------------------------------------------
# Icon view: a canvas of named icons (the desktop, and each folder window)
# --------------------------------------------------------------------------
class IconItem:
    def __init__(self, name, kind="document", path=None, app=None, image=None, pin=None,
                 action=None):
        self.name, self.kind, self.path, self.app = name, kind, path, app
        self.image = image            # a tk.PhotoImage drawn instead of the art
        self.pin = pin                # "bottom-right" keeps it in that corner
        self.action = action          # called instead of on_open, if given
        self.pos = None

    def __repr__(self):
        return "IconItem(%r, %r)" % (self.name, self.kind)


class IconView(tk.Canvas):
    """Icons with names, in a grid.  Click selects (Shift adds), double-click
    or Return opens, and dragging an icon either drops it on something (the
    ``on_drop(items, x_root, y_root)`` callback returns True if it took them)
    or, when ``movable``, moves it.

    ``arrange``: "rows" (left to right, for folder windows), "left" or
    "right" (columns down the screen, for desktops).  ``backdrop`` is
    "window", "field" or "desktop" (painted by the theme)."""

    CELL_W, CELL_H = 92, 72

    def __init__(self, master, items=(), on_open=None, on_drop=None, arrange="rows",
                 movable=False, backdrop="field", on_menu=None, **kw):
        super().__init__(master, highlightthickness=0, bd=0, **kw)
        self.items = list(items)
        self.on_open, self.on_drop, self.on_menu = on_open, on_drop, on_menu
        self.arrange, self.movable, self.backdrop = arrange, movable, backdrop
        self.selected = set()
        self._press = None
        self._size = (0, 0)
        self._typed, self._typed_at = "", 0
        attach(self)
        self.bind("<Configure>", self._configured)
        self.bind("<ButtonPress-1>", self._on_press)
        self.bind("<B1-Motion>", self._on_motion)
        self.bind("<ButtonRelease-1>", self._on_release)
        self.bind("<Double-Button-1>", self._on_double)
        self.bind("<KeyPress>", self._on_key)
        for seq in ("<MouseWheel>", "<Button-4>", "<Button-5>"):
            self.bind(seq, self._wheel)
        for seq in ("<ButtonPress-3>", "<Control-ButtonPress-1>"):
            self.bind(seq, self._on_context)
        self.apply_theme(get_theme())

    def destroy(self):
        detach(self)
        super().destroy()

    def apply_theme(self, theme):
        self.redraw()

    # ---- items --------------------------------------------------------------
    def set_items(self, items, keep_selection=False):
        names = {self.items[i].name for i in self.selected if i < len(self.items)}
        self.items = list(items)
        self.selected = {i for i, it in enumerate(self.items) if it.name in names} \
            if keep_selection else set()
        self.layout()
        self.redraw()

    def selected_items(self):
        return [self.items[i] for i in sorted(self.selected) if i < len(self.items)]

    def select(self, indexes):
        self.selected = set(indexes)
        self.redraw()

    def layout(self, keep_moved=False):
        w, h = max(self.winfo_width(), self.CELL_W), max(self.winfo_height(), self.CELL_H)
        cw, ch = self.CELL_W, self.CELL_H
        free = [it for it in self.items if not (keep_moved and it.pos and it.moved)]
        col = 0
        if self.arrange == "rows":
            per = max(1, (w - 8) // cw)
            for it in free:
                it.pos = (8 + (col % per) * cw, 6 + (col // per) * ch)
                col += 1
        else:
            per = max(1, (h - 8) // ch)
            for it in free:
                if it.pin == "bottom-right":
                    it.pos = (w - cw - 8, h - ch - 8)
                    continue
                c, r = divmod(col, per)
                x = 8 + c * cw if self.arrange == "left" else w - (c + 1) * cw - 8
                it.pos = (x, 10 + r * ch)
                col += 1
        for it in self.items:
            if not hasattr(it, "moved"):
                it.moved = False
        self._update_scrollregion()

    def _update_scrollregion(self):
        if self.arrange == "rows" and self.items:
            bottom = max(it.pos[1] for it in self.items if it.pos) + self.CELL_H + 6
            self.configure(scrollregion=(0, 0, self.winfo_width(), bottom))

    def item_at(self, x, y):
        """Index of the icon under canvas point x, y (or None)."""
        for i in reversed(range(len(self.items))):
            it = self.items[i]
            if it.pos is None:
                continue
            ix, iy = it.pos
            if ix + 10 <= x < ix + self.CELL_W - 10 and iy <= y < iy + self.CELL_H - 8:
                return i
        return None

    # ---- painting ------------------------------------------------------------
    def redraw(self):
        th = get_theme()
        c = th.colors
        d.clear(self)
        w, h = self.winfo_width(), self.winfo_height()
        if self.backdrop == "desktop":
            paint_desktop(self, w, h, th)
            label_bg, label_fg = c["field"], c["field_fg"]
        else:
            bg = c["field"] if self.backdrop == "field" else c["window"]
            self.configure(bg=bg)
            label_bg, label_fg = None, c["field_fg" if self.backdrop == "field" else "fg"]
        f = th.font("small")
        for i, it in enumerate(self.items):
            if it.pos is None:
                continue
            self._draw_item(it, i in self.selected, f, label_bg, label_fg, c)

    def _draw_item(self, it, sel, f, label_bg, label_fg, c, ghost=False):
        x, y = it.pos
        tag = ("ghost",) if ghost else ()
        ix = x + (self.CELL_W - ICON_PX) // 2
        if it.image is not None:
            if sel:
                d.fill(self, ix - 2, y - 2, ix + ICON_PX + 1, y + ICON_PX + 1, c["select"], tag)
            self.create_image(ix, y, image=it.image, anchor="nw", tags=tag)
        else:
            draw_icon(self, ix, y, it.kind, sel, tags=tag)
        name = d.ellipsize(it.name, f, self.CELL_W - 6)
        tw, lh = f.measure(name), f.metrics("linespace")
        tx, ty = x + self.CELL_W // 2, y + ICON_PX + 4 + lh // 2
        bg, fg = (c["select"], c["select_fg"]) if sel else (label_bg, label_fg)
        if bg is not None:
            d.fill(self, tx - tw // 2 - 3, ty - lh // 2 - 1, tx + (tw + 1) // 2 + 2,
                   ty + lh // 2, bg, tag)
        d.text(self, tx, ty, name, f, fg, "center", tag)

    # ---- mouse and keys --------------------------------------------------------
    def _xy(self, e):
        return self.canvasx(e.x), self.canvasy(e.y)

    def _on_press(self, e):
        self.focus_set()
        x, y = self._xy(e)
        i = self.item_at(x, y)
        shift = bool(e.state & 0x1)
        if i is None:
            if not shift:
                self.select(())
            self._press = None
            return
        if shift:
            self.select(self.selected ^ {i})
        elif i not in self.selected:
            self.select({i})
        self._press = (i, x, y, e.x_root, e.y_root, False)

    def _on_motion(self, e):
        if not self._press:
            return
        i, x0, y0, xr, yr, dragging = self._press
        x, y = self._xy(e)
        if not dragging and abs(e.x_root - xr) + abs(e.y_root - yr) < 5:
            return
        self._press = (i, x0, y0, xr, yr, True)
        self.delete("ghost")
        th = get_theme()
        for j in sorted(self.selected):
            it = self.items[j]
            saved = it.pos
            it.pos = (saved[0] + x - x0, saved[1] + y - y0)
            self._draw_item(it, True, th.font("small"), None, th.colors["fg"], th.colors,
                            ghost=True)
            it.pos = saved

    def _on_release(self, e):
        press, self._press = self._press, None
        self.delete("ghost")
        if not press or not press[5]:
            return
        _, x0, y0, _, _, _ = press
        x, y = self._xy(e)
        items = self.selected_items()
        if self.on_drop and self.on_drop(items, e.x_root, e.y_root):
            return
        inside = 0 <= e.x < self.winfo_width() and 0 <= e.y < self.winfo_height()
        if self.movable and inside:
            for it in items:
                it.pos = (it.pos[0] + x - x0, it.pos[1] + y - y0)
                it.moved = True
            self.redraw()

    def _on_double(self, e):
        x, y = self._xy(e)
        i = self.item_at(x, y)
        if i is not None:
            self.open_items([self.items[i]])

    def _on_context(self, e):
        x, y = self._xy(e)
        i = self.item_at(x, y)
        if i is not None and i not in self.selected:
            self.select({i})
        if self.on_menu:
            self.on_menu(e, self.items[i] if i is not None else None)
        return "break"

    def open_items(self, items):
        for it in items:
            if it.action:
                it.action()
            elif self.on_open:
                self.on_open(it)

    def _on_key(self, e):
        if e.keysym in ("Return", "KP_Enter"):
            self.open_items(self.selected_items())
            return "break"
        if e.char and e.char.isprintable():
            now = time.monotonic()
            self._typed = (self._typed if now - self._typed_at < 1 else "") + e.char.lower()
            self._typed_at = now
            for i, it in enumerate(self.items):
                if it.name.lower().startswith(self._typed):
                    self.select({i})
                    if it.pos:
                        self._see(it)
                    break
            return "break"
        return None

    def _see(self, it):
        sr = self.cget("scrollregion")
        if not sr:
            return
        total = float(str(sr).split()[3]) or 1
        top, h = self.canvasy(0), self.winfo_height()
        if it.pos[1] < top or it.pos[1] + self.CELL_H > top + h:
            self.yview_moveto(max(0, it.pos[1] - 6) / total)

    def _wheel(self, e):
        """Scroll with the mouse wheel / trackpad (windows of icons only; the
        desktop doesn't scroll)."""
        if self.arrange != "rows":
            return None
        if getattr(e, "num", None) == 4:
            n = -1
        elif getattr(e, "num", None) == 5:
            n = 1
        else:
            d = e.delta
            if not d:
                return None
            # Windows reports multiples of 120; macOS reports small steps.
            mag = max(1, abs(d) // 120) if abs(d) >= 120 else abs(d)
            n = -mag if d > 0 else mag
        self.yview_scroll(n, "units")
        return "break"

    def _configured(self, e):
        if (e.width, e.height) != self._size:
            self._size = (e.width, e.height)
            self.layout(keep_moved=True)
            self.redraw()


# --------------------------------------------------------------------------
# Folder windows
# --------------------------------------------------------------------------
def describe_size(n):
    for unit in ("bytes", "KB", "MB", "GB", "TB"):
        if n < 1024 or unit == "TB":
            return ("%d %s" % (n, unit)) if unit == "bytes" else ("%.1f %s" % (n, unit))
        n /= 1024.0


class FolderWindow:
    """A file-manager window on one folder.  ``spatial`` (the classic Mac
    way) opens subfolders in windows of their own; otherwise the window
    moves into them and has an Up button."""

    def __init__(self, shell, path, spatial=None, pos=None):
        self.shell, self.path = shell, os.path.abspath(path)
        self.spatial = shell.style == "menubar" if spatial is None else spatial
        self.show_hidden = tk.IntVar(value=0)
        self._mtime = None
        app = shell.app
        self.win = win = RWindow(app, self.title(), size=(480, 300), menubar=True, pos=pos,
                                 on_close=self.close)
        self.build_menus()
        self.header = RFrame(win.body)
        self.header.pack(fill="x", padx=6, pady=(3, 3))
        self.up_btn = RButton(self.header, text="Up", min_width=46, command=self.up)
        self.info = tk.StringVar()
        RLabel(self.header, textvariable=self.info, font_key="small", anchor="w").pack(
            side="left", fill="x", expand=True)
        frame = RFrame(win.body)
        frame.pack(fill="both", expand=True)
        self.view = IconView(frame, on_open=self.open_item, on_drop=self.drop,
                             on_menu=self.context_menu, arrange="rows", backdrop="field")
        sb = RScrollbar(frame, "vertical", command=self.view.yview, borders="")
        self.view.configure(yscrollcommand=sb.set)
        sb.pack(side="right", fill="y")
        self.view.pack(side="left", fill="both", expand=True)
        win.menubar.bind_accelerators(win)
        self.apply_style()
        self.refresh()
        self.view.focus_set()
        shell.folders.append(self)
        self._poll()

    def title(self):
        if self.path == os.path.expanduser("~"):
            return HOME_NAMES.get(get_theme().name, os.path.basename(self.path) or self.path)
        t = trash_dir()
        if t and os.path.normpath(t) == self.path:
            return trash_name()
        return os.path.basename(self.path) or self.path

    # ---- menus -----------------------------------------------------------------
    def build_menus(self):
        bar = self.win.menubar
        f = bar.add_menu("File")
        f.add_command("Open", accelerator="Cmd+O", command=self.open_selected)
        f.add_command("New Folder", accelerator="Cmd+Shift+N", command=self.new_folder)
        f.add_command("Rename…", command=self.rename)
        f.add_command("Get Info", accelerator="Cmd+I", command=self.get_info)
        f.add_separator()
        f.add_command("Move to %s" % trash_name(), command=self.trash_selected)
        f.add_separator()
        f.add_command("Close Window", accelerator="Cmd+W", command=self.close)
        v = bar.add_menu("View")
        v.add_checkbutton("Show Hidden Files", self.show_hidden, command=self.refresh)
        v.add_command("Refresh", accelerator="Cmd+R", command=self.refresh)
        v.add_command("Enclosing Folder", accelerator="Cmd+Up", command=self.up)

    def apply_style(self):
        """Folder windows use the desktop's menu bar in the menubar style,
        and their own everywhere else."""
        bar = self.win.menubar
        if self.shell.style == "menubar":
            bar.pack_forget()
            self.up_btn.pack_forget()
        else:
            if not bar.winfo_manager():
                bar.pack(side="top", fill="x", before=self.win.body)
            if not self.spatial:
                self.up_btn.pack(side="right")

    # ---- contents ---------------------------------------------------------------
    def items(self):
        try:
            entries = list_folder(self.path, show_hidden=bool(self.show_hidden.get()))
        except OSError as e:
            self.info.set("Can't read this folder: %s" % (e.strerror or e))
            return []
        out = []
        for name, is_dir in entries:
            full = os.path.join(self.path, name)
            app = self.shell.app_for_script(full)
            if app is not None:
                out.append(IconItem(app.name if name.endswith(".py") else name, "app",
                                    full, app, image=app.photo(self.view)))
            elif is_dir and name.endswith(".app"):
                out.append(IconItem(name[:-4], "app", full))
            else:
                out.append(IconItem(name, "folder" if is_dir else "document", full))
        return out

    def refresh(self):
        items = self.items()
        self.view.set_items(items, keep_selection=True)
        self._mtime = self._stat()
        n = len(items)
        text = "%d item%s" % (n, "" if n == 1 else "s")
        try:
            text += "    %s available" % describe_size(shutil.disk_usage(self.path).free)
        except OSError:
            pass
        if self.info.get().startswith("Can't"):
            return
        self.info.set(text)
        self.win.title(self.title())

    def _stat(self):
        try:
            return os.stat(self.path).st_mtime
        except OSError:
            return None

    def _poll(self):
        try:
            if not self.win.winfo_exists():
                return
        except tk.TclError:
            return
        if self._stat() != self._mtime:
            self.refresh()
        self.win.after(1500, self._poll)

    # ---- actions -----------------------------------------------------------------
    def go(self, path):
        self.path = os.path.abspath(path)
        self.info.set("")
        self.refresh()

    def up(self):
        parent = os.path.dirname(self.path)
        if parent == self.path:
            return
        if self.spatial:
            self.shell.open_folder(parent)
        else:
            self.go(parent)

    def open_item(self, it):
        if it.kind == "folder":
            if self.spatial:
                self.shell.open_folder(it.path)
            else:
                self.go(it.path)
        else:
            self.shell.open_file(it.path, it.app)

    def open_selected(self):
        self.view.open_items(self.view.selected_items())

    def new_folder(self):
        name = ask_string("Name of the new folder:", "New Folder", "untitled folder",
                          parent=self.win)
        if not name:
            return
        try:
            os.mkdir(os.path.join(self.path, name))
        except OSError as e:
            alert("Can't make the folder.\n\n%s" % (e.strerror or e), title="New Folder",
                  icon="stop", parent=self.win)
        self.refresh()

    def rename(self):
        sel = self.view.selected_items()
        if len(sel) != 1:
            return
        old = sel[0].path
        name = ask_string("New name:", "Rename", os.path.basename(old), parent=self.win)
        if not name or name == os.path.basename(old):
            return
        new = os.path.join(self.path, name)
        if os.sep in name or os.path.exists(new):
            alert("There's already something called “%s” here." % name if os.path.exists(new)
                  else "A name can't contain “%s”." % os.sep, title="Rename",
                  icon="caution", parent=self.win)
            return
        try:
            os.rename(old, new)
        except OSError as e:
            alert("Can't rename it.\n\n%s" % (e.strerror or e), title="Rename", icon="stop",
                  parent=self.win)
        self.refresh()

    def get_info(self):
        for it in self.view.selected_items() or [IconItem(self.title(), "folder", self.path)]:
            try:
                st = os.stat(it.path)
            except OSError as e:
                alert(str(e), title="Get Info", icon="stop", parent=self.win)
                continue
            kind = {"folder": "Folder", "app": "Application"}.get(it.kind, "Document")
            size = "" if os.path.isdir(it.path) else "\nSize: %s" % describe_size(st.st_size)
            when = datetime.datetime.fromtimestamp(st.st_mtime).strftime("%d %b %Y, %H:%M")
            alert("%s\n\nKind: %s%s\nWhere: %s\nModified: %s"
                  % (os.path.basename(it.path) or it.path, kind, size,
                     os.path.dirname(it.path), when),
                  title="Get Info", icon="note", parent=self.win)

    def trash_selected(self):
        self.shell.trash([it.path for it in self.view.selected_items() if it.path],
                         parent=self.win)
        self.refresh()

    def drop(self, items, xr, yr):
        return self.shell.drop([it.path for it in items if it.path], xr, yr, source=self)

    def context_menu(self, e, item):
        m = RMenu()
        if item is not None:
            m.add_command("Open", command=self.open_selected)
            m.add_command("Get Info", command=self.get_info)
            m.add_command("Rename…", command=self.rename)
            m.add_separator()
            m.add_command("Move to %s" % trash_name(), command=self.trash_selected)
        else:
            m.add_command("New Folder", command=self.new_folder)
            m.add_command("Refresh", command=self.refresh)
            m.add_command("Get Info", command=self.get_info)
        m.popup(self.view, e)

    def close(self):
        if self in self.shell.folders:
            self.shell.folders.remove(self)
        self.win.destroy()


class AppsWindow:
    """A window of the shell's applications, as icons."""

    def __init__(self, shell):
        self.shell = shell
        self.win = RWindow(shell.app, "Applications", size=(380, 190), on_close=self.close)
        frame = RFrame(self.win.body)
        frame.pack(fill="both", expand=True)
        self.view = IconView(frame, arrange="rows", backdrop="field",
                             on_open=lambda it: it.app.launch())
        sb = RScrollbar(frame, "vertical", command=self.view.yview, borders="")
        self.view.configure(yscrollcommand=sb.set)
        sb.pack(side="right", fill="y")
        self.view.pack(side="left", fill="both", expand=True)
        self.view.set_items([IconItem(a.name, "app", app=a, image=a.photo(self.view))
                             for a in shell.apps])

    def close(self):
        self.shell.apps_window = None
        self.win.destroy()


# --------------------------------------------------------------------------
# Taskbar (Windows 95 / XP, BeOS, OS/2) and Dock (NeXTSTEP)
# --------------------------------------------------------------------------
def _floating_bar(app):
    from .windows import make_borderless
    top = tk.Toplevel(app.root)
    top.withdraw()
    make_borderless(top)
    try:
        top.attributes("-topmost", True)
    except tk.TclError:
        pass
    return top


class TaskButton(RButton):
    """A taskbar button that stays pushed in while its window is active."""

    def __init__(self, master=None, **kw):
        self.selected = False
        super().__init__(master, **kw)

    def redraw(self):
        down = self._down
        self._down = down or self.selected
        try:
            super().redraw()
        finally:
            self._down = down


class Taskbar:
    """A bar along the bottom of the screen: Start, a button per window
    (and per app the shell started), and a clock."""

    HEIGHT_PAD = 6
    BUTTON_W = 150

    def __init__(self, shell):
        self.shell = shell
        self.top = top = _floating_bar(shell.app)
        self.frame = RFrame(top)
        self.frame.pack(fill="both", expand=True)
        self.line = tk.Frame(self.frame, height=1, bd=0)
        self.line.pack(side="top", fill="x")
        inner = RFrame(self.frame)
        inner.pack(fill="both", expand=True, padx=3, pady=(2, 3))
        self.start = RButton(inner, text="Start", command=self.start_menu)
        self.start.pack(side="left", padx=(0, 6))
        self.clock = RLabel(inner, anchor="center", width=9)
        self.clock.pack(side="right")
        self.tasks = RFrame(inner)
        self.tasks.pack(side="left", fill="both", expand=True)
        self.buttons = {}
        self._entries = None
        attach(self)
        self.apply_theme(get_theme())
        self.place()
        top.deiconify()
        self.tick()

    def apply_theme(self, theme):
        self.line.configure(bg=theme.colors["light"])
        self.start.configure(text="Start" if theme.name in ("win95", "luna") else
                             {"beos": "Be", "warp4": "WarpCenter"}.get(theme.name, "Start"))
        self._entries = None
        self.place()

    def height(self):
        return get_theme().button_size("Start")[1] + self.HEIGHT_PAD + 1

    def place(self):
        x, y, w, h = self.shell.area
        bh = self.height()
        self.top.geometry("%dx%d+%d+%d" % (w, bh, x, y + h - bh))

    def entries(self):
        """(key, label, active) for each window and launched app."""
        app = self.shell.app
        out = []
        for w in app.windows:
            if w.kind == "dialog":
                continue
            out.append((("w", str(w)), w.title(), w is app.active))
        for a in self.shell.apps:
            if a.running:
                out.append((("a", a.name), a.name, False))
        return out

    def tick(self):
        try:
            if not self.top.winfo_exists():
                return
        except tk.TclError:
            return
        self.clock.configure(text=time.strftime("%I:%M %p").lstrip("0"))
        entries = self.entries()
        if entries != self._entries:
            self._entries = entries
            self.rebuild(entries)
        self.top.after(500, self.tick)

    def rebuild(self, entries):
        for b in self.buttons.values():
            b.destroy()
        self.buttons = {}
        f = get_theme().font("ui")
        for key, label, active in entries:
            text = d.ellipsize(label, f, self.BUTTON_W - 24)
            b = TaskButton(self.tasks, text=text, min_width=self.BUTTON_W,
                           command=lambda k=key: self.press(k))
            b.selected = active
            b.pack(side="left", padx=(0, 3))
            self.buttons[key] = b

    def press(self, key):
        kind, name = key
        if kind == "w":
            for w in self.shell.app.windows:
                if str(w) == name:
                    w.deiconify()
                    w.activate()
                    return
        else:
            for a in self.shell.apps:
                if a.name == name:
                    for p in a.procs:
                        activate_process(p.pid)

    def start_menu(self):
        m = self.shell.programs_menu(start=True)
        th = get_theme()
        h = th.menu_layout(m.rendered())["height"]
        self.session = MenuSession(self.start, m, self.start.winfo_rootx(),
                                   self.start.winfo_rooty() - h)

    def destroy(self):
        detach(self)
        try:
            self.top.destroy()
        except tk.TclError:
            pass


class Dock:
    """The NeXTSTEP dock: tiles down the right of the screen.  The first
    opens the home folder; an app tile shows "..." while the app isn't
    running; the Recycler sits at the bottom."""

    TILE = 64

    def __init__(self, shell):
        self.shell = shell
        self.top = _floating_bar(shell.app)
        self.canvas = tk.Canvas(self.top, highlightthickness=0, bd=0)
        self.canvas.pack(fill="both", expand=True)
        self.canvas.bind("<ButtonPress-1>", self.click)
        self._state = None
        self._photos = {}
        attach(self)
        self.place()
        self.top.deiconify()
        self.tick()

    def tiles(self):
        return [("home", None)] + [("app", a) for a in self.shell.apps] + [("trash", None)]

    def place(self):
        x, y, w, h = self.shell.area
        n = len(self.tiles())
        self.height = min(h, n * self.TILE)
        self.top.geometry("%dx%d+%d+%d" % (self.TILE, self.height, x + w - self.TILE, y))
        self.redraw()

    def apply_theme(self, theme):
        self.place()

    def tile_rect(self, i):
        n = len(self.tiles())
        if i == n - 1:                      # the Recycler always at the bottom
            return 0, self.height - self.TILE
        return 0, i * self.TILE

    def redraw(self):
        c, col = self.canvas, get_theme().colors
        d.clear(c)
        T = self.TILE
        for i, (kind, a) in enumerate(self.tiles()):
            x, y = self.tile_rect(i)
            d.fill(c, x, y, x + T - 1, y + T - 1, col["face"])
            d.bevel(c, x, y, x + T - 1, y + T - 1, col["light"], col["border"])
            d.bevel(c, x + 1, y + 1, x + T - 2, y + T - 2, col["light"], col["shade"])
            if kind == "app":
                photo = a.photo(c, 48)
                if photo is not None:
                    c.create_image(x + T // 2, y + T // 2, image=photo)
                else:
                    d.art(c, x + 8, y + 8, ART["app"], icon_palette(), 3)
                if not a.running:           # NeXT: an ellipsis = not running
                    for k in range(3):
                        d.fill(c, x + 4 + k * 4, y + T - 7, x + 5 + k * 4, y + T - 6,
                               col["border"])
            else:
                art = ART["disk" if kind == "home" else
                          ("trash_full" if self.shell.trash_full else "trash")]
                d.art(c, x + 8, y + 8, art, icon_palette(), 3)

    def tile_size(self):
        return self.TILE, self.TILE

    def hit(self, xr, yr):
        """Which tile is at screen point xr, yr: ("trash", None), ... or None."""
        x, y = xr - self.top.winfo_rootx(), yr - self.top.winfo_rooty()
        tw, th = self.tile_size()
        for i, t in enumerate(self.tiles()):
            tx, ty = self.tile_rect(i)
            if tx <= x < tx + tw and ty <= y < ty + th:
                return t
        return None

    def click(self, e):
        t = self.hit(e.x_root, e.y_root)
        if t is None:
            return
        kind, a = t
        if kind == "home":
            self.shell.open_folder(self.shell.home)
        elif kind == "trash":
            self.shell.open_trash()
        elif a.running:
            for p in a.procs:
                activate_process(p.pid)
        else:
            a.launch()
            self.redraw()

    def tick(self):
        try:
            if not self.top.winfo_exists():
                return
        except tk.TclError:
            return
        state = (tuple(a.running for a in self.shell.apps), self.shell.trash_full)
        if state != self._state:
            self._state = state
            self.redraw()
        self.top.after(1000, self.tick)

    def destroy(self):
        detach(self)
        try:
            self.top.destroy()
        except tk.TclError:
            pass


class TigerDock(Dock):
    """The Mac OS X 10.4 Dock: a translucent Aqua shelf centred along the
    bottom of the screen.  The Finder (home folder) comes first, then the
    apps - a small triangle under each one that is running - and, after a
    divider, the Trash."""

    SLOT, ICON, PAD, GAP = 58, 48, 10, 16
    HEIGHT, SHELF = 68, 4          # window height; the shelf starts SHELF px down

    def place(self):
        x, y, w, h = self.shell.area
        n = len(self.tiles())
        self.width = min(w, 2 * self.PAD + n * self.SLOT + self.GAP)
        self.height = self.HEIGHT
        self.top.geometry("%dx%d+%d+%d" % (self.width, self.height,
                                           x + (w - self.width) // 2,
                                           y + h - self.height))
        self.redraw()

    def tile_size(self):
        return self.SLOT, self.height

    def tile_rect(self, i):
        extra = self.GAP if i == len(self.tiles()) - 1 else 0     # Trash past the divider
        return self.PAD + i * self.SLOT + extra, 0

    def redraw(self):
        from .themes import tiger as T
        c, col = self.canvas, get_theme().colors
        d.clear(c)
        bg = col["desktop"]
        c.configure(bg=bg)
        w, h, top = self.width, self.height, self.SHELF
        # the glassy shelf: pale at the top, a soft shadow line at the bottom
        T.shape(c, 0, top, w - 1, h - 1, 12, T.gel("#dfe6f2"), "#5d6f8f", bg)
        d.hline(c, 12, w - 13, top + 1, "#ffffff")
        n, pal = len(self.tiles()), icon_palette()
        # divider before the Trash
        dx = self.PAD + (n - 1) * self.SLOT + self.GAP // 2
        d.vline(c, dx, top + 8, h - 9, "#8d9bb5")
        d.vline(c, dx + 1, top + 8, h - 9, "#f4f7fb")
        for i, (kind, a) in enumerate(self.tiles()):
            x, _ = self.tile_rect(i)
            ix, iy = x + (self.SLOT - self.ICON) // 2, top + 4
            if kind == "app":
                photo = a.photo(c, self.ICON)
                if photo is not None:
                    c.create_image(ix + self.ICON // 2, iy + self.ICON // 2, image=photo)
                else:
                    d.art(c, ix, iy, ART["app"], pal, 3)
                if a.running:               # Tiger: a little triangle under running apps
                    cx, ty = x + self.SLOT // 2, h - 10
                    c.create_polygon(cx, ty, cx - 4, ty + 6, cx + 4, ty + 6,
                                     fill="#1b2d5e", outline="")
            else:
                art = ART["disk" if kind == "home" else
                          ("trash_full" if self.shell.trash_full else "trash")]
                d.art(c, ix, iy, art, pal, 3)


class CDEPanel(Dock):
    """The CDE Front Panel: a raised bevelled strip centred along the bottom
    of the screen.  Launcher buttons (the home folder, then the apps) run to
    the left of the workspace switch, the rest to its right, and the Trash
    sits at the far end.  The switch is cosmetic: it highlights a workspace
    but there is only the one desktop."""

    SLOT, ICON, PAD, GAP = 58, 48, 8, 14
    HEIGHT, HANDLE = 78, 8         # window height; the handle strip along the top
    SWITCH_W = 112
    NAMES = ("One", "Two", "Three", "Four")
    workspace = 0

    def _split(self):
        return len(self.tiles()) // 2            # tiles left of the workspace switch

    def place(self):
        x, y, w, h = self.shell.area
        n = len(self.tiles())
        self.width = min(w, 2 * self.PAD + n * self.SLOT + self.SWITCH_W + self.GAP)
        self.height = self.HEIGHT
        self.top.geometry("%dx%d+%d+%d" % (self.width, self.height,
                                           x + (w - self.width) // 2,
                                           y + h - self.height))
        self.redraw()

    def tile_size(self):
        return self.SLOT, self.height

    def tile_rect(self, i):
        x = self.PAD + i * self.SLOT
        if i >= self._split():
            x += self.SWITCH_W
        if i == len(self.tiles()) - 1:           # the Trash stands apart
            x += self.GAP
        return x, 0

    def switch_rect(self):
        x = self.PAD + self._split() * self.SLOT
        return x, self.HANDLE + 4, x + self.SWITCH_W - 1, self.height - 7

    def redraw(self):
        c, th = self.canvas, get_theme()
        col = th.colors
        d.clear(c)
        c.configure(bg=col["desktop"])
        w, h, top = self.width, self.height, self.HANDLE
        th.raised(c, 0, 0, w - 1, h - 1)
        # the handle strip: a raised bar either side of a sunken centre
        th.sunken(c, 6, 4, w - 7, top, fill="shade")
        pal = icon_palette()
        for i, (kind, a) in enumerate(self.tiles()):
            x, _ = self.tile_rect(i)
            th.raised(c, x, top + 4, x + self.SLOT - 3, h - 7, fill="face")
            ix, iy = x + (self.SLOT - 2 - self.ICON) // 2, top + 7
            if kind == "app":
                photo = a.photo(c, self.ICON)
                if photo is not None:
                    c.create_image(ix + self.ICON // 2, iy + self.ICON // 2, image=photo)
                else:
                    d.art(c, ix, iy, ART["app"], pal, 3)
                if a.running:               # CDE: a green bar when the client is up
                    d.fill(c, x + 12, h - 12, x + self.SLOT - 15, h - 10, "#2f8f4f")
            else:
                art = ART["disk" if kind == "home" else
                          ("trash_full" if self.shell.trash_full else "trash")]
                d.art(c, ix, iy, art, pal, 3)
        # the workspace switch: a sunken well with four buttons in a 2x2 grid
        x1, y1, x2, y2 = self.switch_rect()
        th.sunken(c, x1, y1, x2, y2, fill="trough")
        cw, ch = (x2 - x1 - 9) // 2, (y2 - y1 - 9) // 2
        font = th.font("small")
        for k, name in enumerate(self.NAMES):
            bx = x1 + 3 + (k % 2) * (cw + 3)
            by = y1 + 3 + (k // 2) * (ch + 3)
            on = k == self.workspace
            (th.sunken if on else th.raised)(c, bx, by, bx + cw - 1, by + ch - 1,
                                             fill=col["select"] if on else "face")
            d.text(c, bx + cw // 2, by + ch // 2, name, font,
                   col["select_fg"] if on else col["fg"], "center")

    def click(self, e):
        x, y = e.x_root - self.top.winfo_rootx(), e.y_root - self.top.winfo_rooty()
        x1, y1, x2, y2 = self.switch_rect()
        if x1 <= x <= x2 and y1 <= y <= y2:
            cw, ch = (x2 - x1 - 9) // 2, (y2 - y1 - 9) // 2
            col = min(1, max(0, (x - x1 - 3) // (cw + 3)))
            row = min(1, max(0, (y - y1 - 3) // (ch + 3)))
            self.workspace = row * 2 + col
            self.redraw()
            return
        super().click(e)


# --------------------------------------------------------------------------
# Screen area
# --------------------------------------------------------------------------
_VISIBLE_JS = ("ObjC.import('AppKit'); var s = $.NSScreen.mainScreen; var f = s.frame;"
               " var v = s.visibleFrame; [v.origin.x, f.size.height - v.origin.y -"
               " v.size.height, v.size.width, v.size.height].join(' ')")


def work_area(widget):
    """(x, y, w, h) of the screen not covered by the system's own menu bar
    and Dock (macOS) - all of it elsewhere."""
    sw, sh = widget.winfo_screenwidth(), widget.winfo_screenheight()
    if sys.platform == "darwin":
        try:
            out = subprocess.run(["osascript", "-l", "JavaScript", "-e", _VISIBLE_JS],
                                 capture_output=True, text=True, timeout=5).stdout
            x, y, w, h = (int(float(v)) for v in out.split())
            if w > 200 and h > 200:
                return x, y, w, h
        except (OSError, ValueError, subprocess.SubprocessError):
            pass
    return 0, 0, sw, sh


# --------------------------------------------------------------------------
# The shell
# --------------------------------------------------------------------------
class Shell:
    """Turns ``app.desktop`` (``RetroApp(desktop=True)``) into a desktop
    with icons, folder windows, a trash and a theme-appropriate launcher."""

    def __init__(self, app, apps=(), home=None, name="RetroUI Desktop", icon=None,
                 area=None, fullscreen=True):
        if app.desktop is None:
            raise ValueError("Shell needs RetroApp(desktop=True)")
        self.app, self.apps, self.name, self.icon = app, list(apps), name, icon
        self.home = os.path.abspath(home or os.path.expanduser("~"))
        self.folders = []
        self.apps_window = None
        self.taskbar = self.dock = self.dock_kind = None
        self.trash_full = trash_has_items()
        self.style = None
        desk = self.desktop = app.desktop
        self.area = area or self.screen_area(desk, fullscreen)
        desk.set_area(*self.area)
        desk.canvas.destroy()
        self.view = desk.canvas = IconView(desk, backdrop="desktop", movable=True,
                                           on_open=self.open_desktop_item,
                                           on_drop=self.drop_from_desktop,
                                           on_menu=self.desktop_menu)
        self.view.pack(fill="both", expand=True)
        on_theme_change(lambda th: self.restyle())
        self.restyle()

    # ---- style -------------------------------------------------------------------
    @staticmethod
    def screen_area(desk, fullscreen):
        """The desktop's area.  On macOS with ``fullscreen`` the system menu bar
        and Dock are hidden while the desktop is the active app, and the desktop
        covers the whole screen; otherwise it stays clear of them."""
        if fullscreen and sys.platform == "darwin":
            from . import _shape
            if _shape.hide_system_chrome(True):
                return 0, 0, desk.winfo_screenwidth(), desk.winfo_screenheight()
        return work_area(desk)
    def restyle(self):
        desk = self.app.desktop
        try:
            if desk is None or desk is not self.desktop or not desk.winfo_exists():
                return                       # this shell has been taken down
        except tk.TclError:
            return
        style = shell_style()
        changed = style != self.style
        self.style = style
        if style == "menubar":
            if not desk.menubar.winfo_manager():
                desk.menubar.pack(side="top", fill="x", before=self.view)
            self.build_menubar()
        else:
            desk.menubar.pack_forget()
        if style == "taskbar" and self.taskbar is None:
            self.taskbar = Taskbar(self)
        elif style != "taskbar" and self.taskbar is not None:
            self.taskbar.destroy()
            self.taskbar = None
        kind = dock_style()
        if self.dock is not None and self.dock_kind != kind:
            self.dock.destroy()
            self.dock = None
        if kind and self.dock is None:
            self.dock = {"tiger": TigerDock, "cde": CDEPanel}.get(kind, Dock)(self)
            self.dock_kind = kind
        self.view.arrange = "right" if style == "menubar" else "left"
        self.view.set_items(self.desktop_items())
        if changed:
            for f in list(self.folders):
                f.spatial = style == "menubar"
                f.apply_style()
        for f in list(self.folders):
            f.win.title(f.title())

    def set_apps(self, apps):
        """Replace the list of apps and redraw everything that shows it."""
        self.apps = list(apps)
        if self.apps_window is not None:
            self.apps_window.close()
            self.open_apps()
        if self.taskbar is not None:
            self.taskbar.destroy()
            self.taskbar = None
        if self.dock is not None:
            self.dock.destroy()
            self.dock = None
        self.restyle()

    def desktop_items(self):
        th = get_theme()
        items = [IconItem(HOME_NAMES.get(th.name, os.path.basename(self.home) or "Home"),
                          "disk", self.home)]
        if self.style in ("menubar", "root") and self.apps:
            items.append(IconItem("Applications", "apps", action=self.open_apps))
        for a in self.apps:
            if a.on_desktop:
                items.append(IconItem(self.label_for(a), "app", app=a, image=a.photo(self.view)))
        if self.dock is None:
            items.append(IconItem(trash_name(th), "trash_full" if self.trash_full else "trash",
                                  action=self.open_trash,
                                  pin="bottom-right" if self.style == "menubar" else None))
        return items

    def settings_app(self):
        """The app marked role="settings", if there is one."""
        return next((a for a in self.apps if a.role == "settings"), None)

    def label_for(self, a):
        """What to call an app: the theme's own word for the settings program."""
        return settings_name() if a.role == "settings" else a.name

    def set_trash_full(self, full):
        if full != self.trash_full:
            self.trash_full = full
            for it in self.view.items:
                if it.kind in ("trash", "trash_full"):
                    it.kind = "trash_full" if full else "trash"
            self.view.redraw()

    # ---- menus -------------------------------------------------------------------
    def themes_menu(self):
        m = RMenu()
        var = tk.StringVar(master=self.app.root, value=get_theme().name)
        self._theme_var = var
        for n, title in available_themes():
            m.add_radiobutton(title, var, n, command=lambda n=n: set_theme(n, save=True))
        return m

    def programs_menu(self, start=False):
        """The launcher menu: the Start menu, or the root/workspace menu."""
        m = RMenu()
        progs = RMenu()
        for a in self.apps:
            progs.add_command(a.name, command=a.launch)
        if self.apps:
            m.add_cascade("Programs", progs)
        m.add_command("Home Folder", command=lambda: self.open_folder(self.home))
        docs = os.path.join(self.home, "Documents")
        if os.path.isdir(docs):
            m.add_command("Documents", command=lambda: self.open_folder(docs))
        m.add_command(trash_name(), command=self.open_trash)
        sa = self.settings_app()
        if sa is not None:
            m.add_separator()
            m.add_command(settings_name(), command=sa.launch)
        m.add_separator()
        m.add_cascade("Theme", self.themes_menu())
        m.add_command("About…", command=self.about)
        m.add_separator()
        m.add_command("Shut Down…" if start else "Exit…", command=self.quit)
        return m

    def build_menubar(self):
        bar = self.app.desktop.menubar
        bar.menus = []
        apple = bar.add_menu(APPLE)
        apple.add_command("About %s…" % self.name, command=self.about)
        sa = self.settings_app()
        if sa is not None:
            apple.add_command(settings_name() + "…", command=sa.launch)
        if self.apps:
            apple.add_separator()
            for a in self.apps:
                if a.role != "settings":              # it has its own entry above
                    apple.add_command(a.name, command=a.launch)
        f = bar.add_menu("File")
        f.add_command("New Folder", command=lambda: self._on_folder("new_folder"))
        f.add_command("Open", command=lambda: self._on_folder("open_selected"))
        f.add_command("Rename…", command=lambda: self._on_folder("rename"))
        f.add_command("Get Info", command=lambda: self._on_folder("get_info"))
        f.add_separator()
        f.add_command("Close Window", command=lambda: self._on_folder("close"))
        f.add_separator()
        f.add_command("Move to %s" % trash_name(), command=lambda: self._on_folder(
            "trash_selected"))
        v = bar.add_menu("View")
        v.add_command("Refresh", command=lambda: self._on_folder("refresh"))
        v.add_command("Enclosing Folder", command=lambda: self._on_folder("up"))
        s = bar.add_menu("Special")
        s.add_command("Clean Up Desktop", command=self.clean_up)
        s.add_command("Open %s" % trash_name(), command=self.open_trash)
        s.add_separator()
        s.add_cascade("Theme", self.themes_menu())
        s.add_separator()
        s.add_command("Shut Down…", command=self.quit)
        bar.redraw_soon()

    def _on_folder(self, method):
        fw = self.active_folder()
        if fw is not None:
            getattr(fw, method)()
        elif method == "open_selected":
            self.view.open_items(self.view.selected_items())

    def active_folder(self):
        for f in self.folders:
            if f.win is self.app.active:
                return f
        return None

    def desktop_menu(self, e, item):
        m = self.programs_menu(start=False)
        if item is None:
            m.entries.insert(0, dict(type="command", label="Clean Up Desktop",
                                     command=self.clean_up, state="normal", accelerator=""))
            m.entries.insert(1, dict(type="separator", label="", command=None,
                                     state="normal", accelerator=""))
        m.popup(self.view, e)

    def clean_up(self):
        for it in self.view.items:
            it.moved = False
        self.view.layout()
        self.view.redraw()

    # ---- opening things ---------------------------------------------------------------
    def open_desktop_item(self, it):
        if it.app is not None:
            try:
                it.app.launch()
            except OSError as e:
                alert("Can't start “%s”.\n\n%s" % (it.name, e.strerror or e),
                      title="Open", icon="stop")
        elif it.path and os.path.isdir(it.path):
            self.open_folder(it.path)

    def open_folder(self, path):
        path = os.path.abspath(path)
        for f in self.folders:
            if f.path == path:
                f.win.deiconify()
                f.win.activate()
                return f
        n = len(self.folders)
        x, y = self.area[0] + 70 + 24 * (n % 8), self.app.top_margin() + 40 + 24 * (n % 8)
        return FolderWindow(self, path, pos=(x, y))

    def open_apps(self):
        if self.apps_window is not None:
            self.apps_window.win.activate()
        else:
            self.apps_window = AppsWindow(self)

    def app_for_script(self, path):
        for a in self.apps:
            if a.script and os.path.abspath(a.script) == os.path.abspath(path):
                return a
        return None

    def app_for_file(self, path):
        ext = os.path.splitext(path)[1].lower()
        for a in self.apps:
            if ext and ext in a.opens:
                return a
        return None

    def open_file(self, path, app=None):
        """Open ``path``: one of our apps (a script, or the app that opens
        files of its type), else the system's default app."""
        try:
            if app is not None or self.app_for_script(path):
                (app or self.app_for_script(path)).launch()
            elif self.app_for_file(path):
                self.app_for_file(path).launch(path)
            else:
                open_with_system(path)
        except OSError as e:
            alert("Can't open “%s”.\n\n%s" % (os.path.basename(path), e.strerror or e),
                  title="Open", icon="stop")

    def open_trash(self):
        t = trash_dir()
        try:
            if t is None:
                raise PermissionError(1, "The Recycle Bin can't be browsed here.")
            os.listdir(t)
        except OSError as e:
            if sys.platform == "darwin" and t and os.path.isdir(t):
                alert("macOS keeps the Trash private from other apps, so it will open in "
                      "the Finder instead.", title=trash_name(), icon="note")
                subprocess.Popen(["open", t])
            else:
                alert("Can't open the %s.\n\n%s" % (trash_name(), e.strerror or e),
                      title=trash_name(), icon="caution")
            return
        self.open_folder(t)

    # ---- trash and drops -----------------------------------------------------------------
    def trash(self, paths, parent=None):
        """Move ``paths`` to the system Trash; returns how many moved."""
        done, failed = 0, []
        for p in paths:
            if os.path.abspath(p) in (self.home, os.path.abspath(os.sep)):
                failed.append((p, "That can't go in the %s." % trash_name()))
                continue
            try:
                move_to_trash(p)
                done += 1
            except OSError as e:
                failed.append((p, e.strerror or str(e)))
        if done:
            self.set_trash_full(True)
        if failed:
            alert("\n".join("“%s”: %s" % (os.path.basename(p), why) for p, why in failed[:5]),
                  title=trash_name(), icon="caution", parent=parent)
        return done

    def over_trash(self, xr, yr):
        """True if screen point xr, yr is over the trash icon (or tile)."""
        if self.dock is not None:
            t = self.dock.hit(xr, yr)
            return t is not None and t[0] == "trash"
        v = self.view
        try:
            x, y = xr - v.winfo_rootx(), yr - v.winfo_rooty()
        except tk.TclError:
            return False
        i = v.item_at(x, y)
        return i is not None and v.items[i].kind in ("trash", "trash_full")

    def drop(self, paths, xr, yr, source=None):
        """Something was dragged out of a folder window: the trash takes it."""
        if paths and self.over_trash(xr, yr):
            self.trash(paths, parent=source.win if source else None)
            if source is not None:
                source.refresh()
            return True
        return False

    def drop_from_desktop(self, items, xr, yr):
        return False                 # desktop icons are just moved

    # ---- app -----------------------------------------------------------------------------
    def about(self):
        about(self.name, version=_version(), icon=self.icon,
              text="A desktop for RetroUI: folders, a %s and the demo apps, dressed in "
                   "the current theme." % trash_name().lower())

    def quit(self):
        from .dialogs import confirm
        if confirm("Shut down the %s?" % self.name, title=self.name, yes="Shut Down",
                   icon="caution"):
            if self.taskbar:
                self.taskbar.destroy()
            if self.dock:
                self.dock.destroy()
            self.app.quit()


def _version():
    from . import __version__
    return __version__
