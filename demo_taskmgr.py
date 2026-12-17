#!/usr/bin/env python3
"""RetroUI demo: Task Manager.

What is running on this computer, in the spirit of the Windows Task Manager
and the Mac's Activity Monitor.

* Processes - every process with its PID, owner, CPU use and memory; click a
  column heading to sort by it, type in the Find box to narrow the list, and
  tick "Only my processes" to hide the system's.  Select one and choose
  End Task (asks the program to quit) or Force Quit (kills it at once).
* Performance - live graphs of CPU use and memory, with the totals.

The list refreshes every couple of seconds (View > Update Speed).  CPU use is
worked out from how much processor time each program used since the last
refresh, so it shows what is happening now, not an average since start-up.
On Windows the process list comes from ``tasklist``, which has no CPU
figures, so that column shows a dash there.

    python3 demo_taskmgr.py [theme]
    python3 demo_taskmgr.py --build-app [DIR]     # macOS "Task Manager.app"
"""

import collections
import csv
import getpass
import io
import os
import signal
import subprocess
import sys
import time
import tkinter as tk

import retroui as ru
from retroui import draw as d

try:                                   # memory, uptime and byte formatting live in About This Computer
    import demo_sysinfo as si
except ImportError:                    # copied somewhere on its own: do without
    si = None

# app icon: a bar chart in a window
ICON = ru.Icon.pixel_art([
    "................",
    ".KKKKKKKKKKKKKK.",
    ".KBBBBBBBBBBBBK.",
    ".KKKKKKKKKKKKKK.",
    ".KWWWWWWWWWWWWK.",
    ".KWWWWWWWWWGWWK.",
    ".KWWWWWWWWWGWWK.",
    ".KWWWWGWWWWGWWK.",
    ".KWWGWGWWGWGWWK.",
    ".KWWGWGWWGWGWWK.",
    ".KWWGWGWGGWGWWK.",
    ".KWWGWGWGGWGWWK.",
    ".KWWGGGGGGGGWWK.",
    ".KWWWWWWWWWWWWK.",
    ".KKKKKKKKKKKKKK.",
    "................",
], {"K": (0, 0, 0), "W": (235, 235, 235), "B": (60, 90, 160), "G": (60, 170, 80)},
    plate=((190, 200, 215), (110, 125, 150)))
APP_OPTIONS = dict(name="Task Manager", icon=ICON)

POSIX = sys.platform != "win32"
PS_COMMAND = ["ps", "-axo", "pid=,ppid=,uid=,time=,rss=,comm="]     # uid: "user" is cut to 8 characters
TASKLIST_COMMAND = ["tasklist", "/fo", "csv", "/nh"]
HISTORY = 60                                    # samples kept for the graphs
SPEEDS = [("fast", "High (every second)", 1000), ("normal", "Normal (every 2 seconds)", 2000),
          ("slow", "Low (every 5 seconds)", 5000), ("paused", "Paused", 0)]


# --------------------------------------------------------------------------
# Listing processes (no Tk here, so it can be tested on its own)
# --------------------------------------------------------------------------
Proc = collections.namedtuple("Proc", "pid ppid user name cpu rss cputime")


def parse_cputime(text):
    """ps's CPU time -> seconds: '0:01.50', '01:02:03', '2-03:04:05'."""
    text = text.strip()
    days = 0
    if "-" in text:
        d_, text = text.split("-", 1)
        days = int(d_)
    secs = 0.0
    for part in text.split(":"):
        secs = secs * 60 + float(part)
    return days * 86400 + secs


_names = {}


def username(uid):
    """The login name for a numeric user id (the number itself if unknown)."""
    uid = str(uid)
    if uid not in _names:
        try:
            import pwd
            _names[uid] = pwd.getpwuid(int(uid)).pw_name
        except (ImportError, KeyError, ValueError, OverflowError):
            _names[uid] = uid
    return _names[uid]


def parse_ps(text, lookup=None):
    """Output of PS_COMMAND -> [Proc with cpu None]; lines it can't read are
    skipped.  A numeric user column is turned into a name with ``lookup``."""
    lookup = lookup or username
    out = []
    for line in text.splitlines():
        bits = line.split(None, 5)
        if len(bits) < 6:
            continue
        try:
            pid, ppid = int(bits[0]), int(bits[1])
            cputime = parse_cputime(bits[3])
            rss = int(bits[4]) * 1024
        except ValueError:
            continue
        name = os.path.basename(bits[5].strip().rstrip("/")) or bits[5].strip()
        user = lookup(bits[2]) if bits[2].isdigit() else bits[2]
        out.append(Proc(pid, ppid, user, name, None, rss, cputime))
    return out


def parse_tasklist(text):
    """Windows ``tasklist /fo csv /nh`` -> [Proc] (no CPU or owner there)."""
    out = []
    for row in csv.reader(io.StringIO(text)):
        if len(row) < 5:
            continue
        try:
            pid = int(row[1])
            kb = int("".join(ch for ch in row[4] if ch.isdigit()) or 0)
        except ValueError:
            continue
        out.append(Proc(pid, 0, "", row[0], None, kb * 1024, None))
    return out


def run_command(cmd, timeout=10):
    """Output of a command, or "" if it can't be run."""
    try:
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout,
                             errors="replace")
    except (OSError, subprocess.SubprocessError):
        return ""
    return res.stdout if res.returncode == 0 else ""


class Sampler:
    """Lists processes, working out each one's CPU use from the processor time
    it has used since the previous :meth:`sample`.  ``run`` and ``clock`` can
    be replaced (for tests)."""

    def __init__(self, run=run_command, clock=time.monotonic, posix=POSIX, cores=None):
        self.run, self.clock, self.posix = run, clock, posix
        self.cores = cores or os.cpu_count() or 1
        self.prev = {}
        self.prev_time = None
        self.procs = []
        self.cpu_total = None          # percent of the whole machine, or None if unknown

    def sample(self):
        """Read the process list again.  Returns [Proc]; raises OSError if the
        system gave nothing back."""
        text = self.run(PS_COMMAND if self.posix else TASKLIST_COMMAND)
        procs = parse_ps(text) if self.posix else parse_tasklist(text)
        if not procs:
            raise OSError("could not list the processes")
        now = self.clock()
        dt = (now - self.prev_time) if self.prev_time is not None else 0
        out, total, known = [], 0.0, False
        for p in procs:
            cpu = None
            if p.cputime is not None:
                known = True
                before = self.prev.get(p.pid)
                if before is not None and dt > 0 and p.cputime >= before:
                    cpu = 100.0 * (p.cputime - before) / dt
                else:
                    cpu = 0.0
                total += cpu
            out.append(p._replace(cpu=cpu))
        self.prev = {p.pid: p.cputime for p in procs if p.cputime is not None}
        self.prev_time = now
        self.procs = out
        self.cpu_total = min(100.0, total / self.cores) if known and dt > 0 else (
            0.0 if known else None)
        return out


COLUMNS = [            # key, heading, width (None = the rest), right-aligned
    ("name", "Name", None, False),
    ("pid", "PID", 64, True),
    ("user", "User", 96, False),
    ("cpu", "CPU %", 64, True),
    ("mem", "Memory", 86, True),
]
SORT_KEYS = {
    "name": lambda p: (p.name.lower(), p.pid),
    "pid": lambda p: p.pid,
    "user": lambda p: (p.user.lower(), p.pid),
    "cpu": lambda p: (p.cpu or 0.0, p.pid),
    "mem": lambda p: (p.rss, p.pid),
}
DEFAULT_DESCENDING = {"cpu", "mem"}      # numbers you want the biggest of, first


def sort_procs(procs, key="cpu", reverse=None):
    """Sorted copy.  ``reverse`` None means the usual direction for that column."""
    if reverse is None:
        reverse = key in DEFAULT_DESCENDING
    return sorted(procs, key=SORT_KEYS[key], reverse=reverse)


def filter_procs(procs, text="", user=None):
    """Keep the processes whose name or PID contains ``text`` (and, with
    ``user``, only that user's)."""
    text = text.strip().lower()
    out = []
    for p in procs:
        if user and p.user != user:
            continue
        if text and text not in p.name.lower() and text not in str(p.pid):
            continue
        out.append(p)
    return out


def format_bytes(n):
    if si is not None:
        return si.format_bytes(n)
    for unit, size in (("GB", 1 << 30), ("MB", 1 << 20), ("KB", 1 << 10)):
        if n >= size:
            return "%.1f %s" % (n / size, unit)
    return "%d bytes" % n


def format_cpu(cpu):
    return "–" if cpu is None else ("%.1f" % cpu if cpu < 100 else "%d" % round(cpu))


def current_user():
    """The name the process list shows for this user's own processes."""
    if POSIX:
        return username(os.getuid())
    try:
        return getpass.getuser()
    except Exception:
        return os.environ.get("USER", "")


def end_task(pid, force=False, kill=os.kill, posix=POSIX, run=run_command):
    """Ask a process to quit (or, with ``force``, kill it).  Returns (True, "")
    or (False, why not)."""
    if pid <= 0 or (posix and pid == 1):
        return False, "That process can't be ended."
    try:
        if posix:
            kill(pid, signal.SIGKILL if force else signal.SIGTERM)
        else:
            cmd = ["taskkill", "/PID", str(pid)] + (["/F"] if force else [])
            if run(cmd) == "":
                return False, "Windows would not end that process."
    except ProcessLookupError:
        return False, "That process has already gone."
    except PermissionError:
        return False, "You don't have permission to end that process (it belongs to another user or the system)."
    except OSError as e:
        return False, "Could not end the process: %s" % e
    return True, ""


def window_title(theme_name):
    if theme_name == "tiger":
        return "Activity Monitor"
    if theme_name == "win31":
        return "Task List"
    return "Task Manager"


def is_mono(theme):
    """True for black-and-white / greyscale themes."""
    for v in theme.colors.values():
        if isinstance(v, str) and v.startswith("#") and len(v) == 7:
            if not (v[1:3] == v[3:5] == v[5:7]):
                return False
    return True


def memory_reading():
    """(total, in use) bytes of memory, or None."""
    return si.memory_info() if si is not None else None


# --------------------------------------------------------------------------
# The process list
# --------------------------------------------------------------------------
class ProcessView(tk.Canvas):
    """A sortable, scrollable table of processes, drawn in the theme's colours."""

    def __init__(self, master, on_select=None, on_sort=None, on_menu=None, on_delete=None):
        super().__init__(master, highlightthickness=0, bd=0, takefocus=1)
        self.on_select, self.on_sort, self.on_menu, self.on_delete = \
            on_select, on_sort, on_menu, on_delete
        self.rows = []
        self.sort = ("cpu", True)             # column, descending?
        self.selected = None                  # a pid
        self.first = 0                        # index of the first row shown
        self.yscrollcommand = None
        ru.attach(self)
        self.bind("<Configure>", lambda e: self.redraw())
        self.bind("<ButtonPress-1>", self._press)
        for seq in ("<ButtonPress-3>", "<Control-ButtonPress-1>"):
            self.bind(seq, self._context)
        self.bind("<MouseWheel>", lambda e: self._wheel(-1 if e.delta > 0 else 1))
        self.bind("<Button-4>", lambda e: self._wheel(-1))
        self.bind("<Button-5>", lambda e: self._wheel(1))
        self.bind("<KeyPress-Up>", lambda e: self._move(-1))
        self.bind("<KeyPress-Down>", lambda e: self._move(1))
        self.bind("<KeyPress-Prior>", lambda e: self._move(-self.page()))
        self.bind("<KeyPress-Next>", lambda e: self._move(self.page()))
        self.bind("<KeyPress-Home>", lambda e: self._move(-10 ** 9))
        self.bind("<KeyPress-End>", lambda e: self._move(10 ** 9))
        self.bind("<KeyPress-Delete>", lambda e: self.on_delete and self.on_delete())
        self.bind("<KeyPress-BackSpace>", lambda e: self.on_delete and self.on_delete())
        self.apply_theme(ru.get_theme())

    # ---- data ----------------------------------------------------------------
    def set_rows(self, rows, sort):
        """Show ``rows`` (already sorted); ``sort`` is (column, descending)."""
        self.rows, self.sort = list(rows), sort
        if self.selected is not None and not any(p.pid == self.selected for p in self.rows):
            self.selected = None
            if self.on_select:
                self.on_select(None)
        self.first = max(0, min(self.first, self.max_first()))
        self.redraw()

    def selected_proc(self):
        return next((p for p in self.rows if p.pid == self.selected), None)

    # ---- geometry ----------------------------------------------------------------
    def apply_theme(self, theme):
        self.theme = theme
        self.font = theme.font("ui")
        self.bold = theme.font("title")
        self.row_h = self.font.metrics("linespace") + 5
        self.head_h = self.row_h + 4
        self.configure(bg=theme.colors["field"])
        self.redraw()

    def page(self):
        return max(1, self.visible() - 1)

    def visible(self):
        return max(1, (int(self.winfo_height()) - self.head_h) // self.row_h)

    def max_first(self):
        return max(0, len(self.rows) - self.visible())

    def column_x(self):
        """[(key, heading, x1, x2, right-aligned)] for the current width."""
        w = max(int(self.winfo_width()), 200)
        fixed = sum(c[2] for c in COLUMNS if c[2])
        out, x = [], 0
        for key, title, width, right in COLUMNS:
            width = width or max(80, w - fixed)
            out.append((key, title, x, x + width, right))
            x += width
        return out

    # ---- painting --------------------------------------------------------------------
    def redraw(self):
        d.clear(self)
        th, c = self.theme, self.theme.colors
        w = max(int(self.winfo_width()), 200)
        h = int(self.winfo_height())
        cols = self.column_x()
        ink = c["field_fg"]
        n_vis = self.visible()
        for i, p in enumerate(self.rows[self.first:self.first + n_vis + 1]):
            y = self.head_h + i * self.row_h
            sel = p.pid == self.selected
            if sel:
                d.fill(self, 0, y, w, y + self.row_h - 1, c["select"])
            fg = c["select_fg"] if sel else ink
            values = {"name": p.name, "pid": str(p.pid), "user": p.user,
                      "cpu": format_cpu(p.cpu), "mem": format_bytes(p.rss)}
            for key, _, x1, x2, right in cols:
                txt = d.ellipsize(values[key], self.font, x2 - x1 - 10)
                d.text(self, (x2 - 6) if right else (x1 + 6), y + self.row_h // 2, txt,
                       self.font, fg, "e" if right else "w")
        # the heading row on top, painted like a row of buttons
        d.fill(self, 0, 0, w, self.head_h - 1, c["face"])
        d.hline(self, 0, w, self.head_h - 1, c["border"])
        for key, title, x1, x2, right in cols:
            d.vline(self, x2 - 1, 2, self.head_h - 3, c["shade"])
            mark = ""
            if key == self.sort[0]:
                mark = "  ▼" if self.sort[1] else "  ▲"
            d.text(self, (x2 - 6) if right else (x1 + 6), self.head_h // 2, title + mark,
                   self.bold, c["fg"], "e" if right else "w")
        self._update_bar()

    def _update_bar(self):
        if self.yscrollcommand is None:
            return
        n = len(self.rows)
        if n <= self.visible():
            self.yscrollcommand(0.0, 1.0)
        else:
            self.yscrollcommand(self.first / n, min(1.0, (self.first + self.visible()) / n))

    # ---- scrolling ------------------------------------------------------------------------
    def yview(self, *args):
        """The scroll bar's command (``moveto f`` / ``scroll n units|pages``)."""
        if args and args[0] == "moveto":
            self.first = int(float(args[1]) * len(self.rows) + 0.5)
        elif args and args[0] == "scroll":
            step = self.page() if args[2] == "pages" else 1
            self.first += int(args[1]) * step
        self.first = max(0, min(self.first, self.max_first()))
        self.redraw()

    def _wheel(self, steps):
        self.first = max(0, min(self.first + 3 * steps, self.max_first()))
        self.redraw()

    def _see(self, index):
        if index < self.first:
            self.first = index
        elif index >= self.first + self.visible():
            self.first = index - self.visible() + 1
        self.first = max(0, min(self.first, self.max_first()))

    # ---- selecting ---------------------------------------------------------------------------
    def select(self, pid, see=False):
        self.selected = pid
        if see and pid is not None:
            for i, p in enumerate(self.rows):
                if p.pid == pid:
                    self._see(i)
        self.redraw()
        if self.on_select:
            self.on_select(self.selected_proc())

    def _row_at(self, y):
        if y < self.head_h:
            return None
        i = self.first + (y - self.head_h) // self.row_h
        return self.rows[i] if 0 <= i < len(self.rows) else None

    def _press(self, e):
        self.focus_set()
        if e.y < self.head_h:
            for key, _, x1, x2, _ in self.column_x():
                if x1 <= e.x < x2 and self.on_sort:
                    self.on_sort(key)
            return
        p = self._row_at(e.y)
        self.select(p.pid if p else None)

    def _context(self, e):
        p = self._row_at(e.y)
        if p is not None:
            self.select(p.pid)
            if self.on_menu:
                self.on_menu(e)
        return "break"

    def _move(self, delta):
        if not self.rows:
            return
        idx = next((i for i, p in enumerate(self.rows) if p.pid == self.selected), None)
        idx = 0 if idx is None else max(0, min(len(self.rows) - 1, idx + delta))
        self.select(self.rows[idx].pid, see=True)


# --------------------------------------------------------------------------
# A history graph
# --------------------------------------------------------------------------
class Graph(tk.Canvas):
    """A line graph of the last ``HISTORY`` readings (0..100)."""

    def __init__(self, master, history, height=96):
        super().__init__(master, highlightthickness=0, bd=0, height=height)
        self.history = history
        ru.attach(self)
        self.bind("<Configure>", lambda e: self.redraw())
        self.apply_theme(ru.get_theme())

    def apply_theme(self, theme):
        self.theme = theme
        self.mono = is_mono(theme)
        self.configure(bg=theme.colors["window"])
        self.redraw()

    def redraw(self):
        d.clear(self)
        c = self.theme.colors
        w, h = max(int(self.winfo_width()), 60), max(int(self.winfo_height()), 40)
        d.bevel(self, 0, 0, w - 1, h - 1, c["shade"], c["light"])
        d.fill(self, 2, 2, w - 3, h - 3, c["field"])
        d.frame(self, 1, 1, w - 2, h - 2, c["border"])
        left, top, right, bottom = 4, 4, w - 5, h - 5
        grid = c["shade"]
        for frac in (0.25, 0.5, 0.75):
            y = bottom - int((bottom - top) * frac)
            d.hline(self, left, right, y, grid)
        for i in range(1, 6):
            x = left + (right - left) * i // 6
            d.vline(self, x, top, bottom, grid)
        ink = c["field_fg"] if self.mono else "#1f9d3a"
        vals = [v for v in self.history if v is not None]
        if len(vals) < 2:
            return
        step = (right - left) / float(HISTORY - 1)
        x0 = right - step * (len(self.history) - 1)
        pts = []
        for i, v in enumerate(self.history):
            v = 0.0 if v is None else max(0.0, min(100.0, v))
            pts += [x0 + i * step, bottom - (bottom - top) * v / 100.0]
        self.create_line(*pts, fill=ink, width=2)


# --------------------------------------------------------------------------
# The window
# --------------------------------------------------------------------------
class TaskManager:
    def __init__(self, app):
        self.app = app
        cfg = ru.load_config()
        speed = cfg.get("taskmgr_speed", "normal")
        self.speed = speed if speed in dict((k, 0) for k, _, _ in SPEEDS) else "normal"
        self.mine_only = bool(cfg.get("taskmgr_mine", False))
        self.sampler = Sampler()
        self.me = current_user()
        self.sort = ("cpu", True)
        self.cpu_hist = collections.deque(maxlen=HISTORY)
        self.mem_hist = collections.deque(maxlen=HISTORY)
        self.after = None
        self.win = win = ru.RWindow(app, window_title(ru.get_theme().name), size=(580, 460),
                                    menubar=True)
        self.build_menus()
        ru.on_theme_change(self.theme_changed)
        win.bind("<Destroy>", self.destroyed, add="+")

        top = ru.RFrame(win.body)
        top.pack(fill="x", padx=8, pady=(8, 4))
        self.page_var = tk.StringVar(value="processes")
        for key, label in (("processes", "Processes"), ("performance", "Performance")):
            ru.RRadiobutton(top, text=label, variable=self.page_var, value=key,
                            command=self.show_page).pack(side="left", padx=(0, 14))
        self.status = tk.StringVar()
        ru.RLabel(win.body, textvariable=self.status, font_key="small", anchor="w").pack(
            side="bottom", fill="x", padx=8, pady=(0, 6))
        self.stage = ru.RFrame(win.body)
        self.stage.pack(fill="both", expand=True, padx=8)
        self.build_processes()
        self.build_performance()
        self.show_page()
        win.bind("<Escape>", lambda e: win.destroy())
        self.tick()

    # ---- menus -----------------------------------------------------------------------------
    def build_menus(self):
        bar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Task Manager…", command=lambda: ru.about(
            "Task Manager", version=ru.__version__,
            text="A RetroUI demo.\n\nShows the programs running on this computer, how "
                 "much processor time and memory each uses, and lets you end them.",
            parent=self.win))
        f = bar.add_menu("File")
        f.add_command("End Task…", accelerator="Cmd+E", command=lambda: self.end_selected(False))
        f.add_command("Force Quit…", accelerator="Cmd+Shift+E",
                      command=lambda: self.end_selected(True))
        f.add_separator()
        f.add_command("Close Window", accelerator="Cmd+W", command=self.win.destroy)
        f.add_command("Quit", accelerator="Cmd+Q", command=self.app.quit)
        v = bar.add_menu("View")
        v.add_command("Refresh Now", accelerator="Cmd+R", command=self.tick)
        self.mine_var = tk.IntVar(value=1 if self.mine_only else 0)
        v.add_checkbutton("Only My Processes", self.mine_var, command=self.toggle_mine)
        v.add_separator()
        self.speed_var = tk.StringVar(value=self.speed)
        for key, label, _ in SPEEDS:
            v.add_radiobutton(label, self.speed_var, key,
                              command=lambda k=key: self.set_speed(k))
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))
        bar.bind_accelerators(self.win)

    # ---- processes page ---------------------------------------------------------------------------
    def build_processes(self):
        f = self.proc_page = ru.RFrame(self.stage)
        row = ru.RFrame(f)
        row.pack(fill="x", pady=(0, 4))
        ru.RLabel(row, text="Find:").pack(side="left", padx=(0, 6))
        self.find_var = tk.StringVar()
        self.find = ru.REntry(row, textvariable=self.find_var, width=20)
        self.find.pack(side="left")
        self.find_var.trace_add("write", lambda *a: self.refill())
        ru.RCheckbutton(row, text="Only my processes", variable=self.mine_var,
                        command=self.toggle_mine).pack(side="left", padx=14)
        body = ru.RFrame(f)
        body.pack(fill="both", expand=True)
        self.view = ProcessView(body, on_select=self.selected, on_sort=self.sort_by,
                                on_menu=self.context_menu, on_delete=lambda: self.end_selected(False))
        self.bar = ru.RScrollbar(body, "vertical", command=self.view.yview)
        self.view.yscrollcommand = self.bar.set
        self.view.grid(row=0, column=0, sticky="nsew")
        self.bar.grid(row=0, column=1, sticky="ns")
        body.grid_rowconfigure(0, weight=1)
        body.grid_columnconfigure(0, weight=1)
        btns = ru.RFrame(f)
        btns.pack(fill="x", pady=(6, 6))
        self.force_btn = ru.RButton(btns, text="Force Quit…", min_width=90, state="disabled",
                                    command=lambda: self.end_selected(True))
        self.force_btn.pack(side="right")
        self.end_btn = ru.RButton(btns, text="End Task…", min_width=90, state="disabled",
                                  command=lambda: self.end_selected(False))
        self.end_btn.pack(side="right", padx=(0, 8))

    def sort_by(self, key):
        col, desc = self.sort
        if key == col:
            self.sort = (key, not desc)
        else:
            self.sort = (key, key in DEFAULT_DESCENDING)
        self.refill()

    def refill(self):
        user = self.me if self.mine_var.get() and self.me else None
        rows = filter_procs(self.sampler.procs, self.find_var.get(), user)
        rows = sort_procs(rows, self.sort[0], self.sort[1])
        self.view.set_rows(rows, self.sort)
        self.update_status(len(rows))

    def selected(self, proc):
        state = "normal" if proc is not None else "disabled"
        for b in (self.end_btn, self.force_btn):
            b.configure(state=state)

    def context_menu(self, e):
        m = ru.RMenu()
        m.add_command("End Task…", command=lambda: self.end_selected(False))
        m.add_command("Force Quit…", command=lambda: self.end_selected(True))
        m.popup(self.view, e)

    def end_selected(self, force):
        p = self.view.selected_proc()
        if p is None:
            self.win.bell()
            return
        if force:
            msg = ("Force \"%s\" (PID %d) to quit?\n\nIt is stopped immediately and cannot "
                   "save anything." % (p.name, p.pid))
        else:
            msg = "Ask \"%s\" (PID %d) to quit?" % (p.name, p.pid)
        if p.pid == os.getpid():
            msg += "\n\nThat is this Task Manager."
        if not ru.confirm(msg, title="Task Manager", yes="Force Quit" if force else "End Task",
                          parent=self.win):
            return
        ok, why = end_task(p.pid, force)
        if not ok:
            ru.alert(why, title="Task Manager", icon="stop", parent=self.win)
            return
        self.win.after(400, self.tick)

    # ---- performance page -----------------------------------------------------------------------------
    def build_performance(self):
        f = self.perf_page = ru.RFrame(self.stage)
        g = ru.RGroup(f, text="CPU Usage")
        g.pack(fill="x", pady=(0, 8))
        self.cpu_text = tk.StringVar()
        ru.RLabel(g.body, textvariable=self.cpu_text, anchor="w").pack(fill="x", padx=6, pady=(4, 2))
        self.cpu_graph = Graph(g.body, self.cpu_hist)
        self.cpu_graph.pack(fill="x", padx=6, pady=(0, 6))
        g = ru.RGroup(f, text="Memory")
        g.pack(fill="x", pady=(0, 8))
        self.mem_text = tk.StringVar()
        ru.RLabel(g.body, textvariable=self.mem_text, anchor="w").pack(fill="x", padx=6, pady=(4, 2))
        self.mem_graph = Graph(g.body, self.mem_hist)
        self.mem_graph.pack(fill="x", padx=6, pady=(0, 6))
        g = ru.RGroup(f, text="Totals")
        g.pack(fill="x")
        self.totals = tk.StringVar()
        ru.RLabel(g.body, textvariable=self.totals, anchor="w", justify="left").pack(
            fill="x", padx=6, pady=4)

    def show_page(self):
        self.proc_page.pack_forget()
        self.perf_page.pack_forget()
        page = self.proc_page if self.page_var.get() == "processes" else self.perf_page
        page.pack(fill="both", expand=True)

    # ---- sampling ------------------------------------------------------------------------------------------
    def tick(self):
        """Read the processes, update everything, and schedule the next reading."""
        if self.after is not None:
            try:
                self.win.after_cancel(self.after)
            except tk.TclError:
                pass
            self.after = None
        try:
            self.sampler.sample()
        except OSError as e:
            self.status.set(str(e))
        else:
            self.cpu_hist.append(self.sampler.cpu_total)
            mem = memory_reading()
            self.mem_hist.append(100.0 * mem[1] / mem[0] if mem and mem[0] else None)
            self.refill()
            self.update_performance(mem)
        interval = dict((k, ms) for k, _, ms in SPEEDS)[self.speed]
        if interval:
            try:
                self.after = self.win.after(interval, self.tick)
            except tk.TclError:
                self.after = None

    def update_status(self, shown):
        total = len(self.sampler.procs)
        extra = "" if shown == total else " (%d shown)" % shown
        paused = "   Updates paused." if self.speed == "paused" else ""
        self.status.set("%d processes%s%s" % (total, extra, paused))

    def update_performance(self, mem):
        cpu = self.sampler.cpu_total
        self.cpu_text.set("Not available on this system" if cpu is None else
                          "%.0f%% of %d core%s" % (cpu, self.sampler.cores,
                                                   "" if self.sampler.cores == 1 else "s"))
        if mem:
            self.mem_text.set("%s of %s in use (%d%%)" % (
                format_bytes(mem[1]), format_bytes(mem[0]), round(100.0 * mem[1] / mem[0])))
        else:
            self.mem_text.set("Not available on this system")
        procs = self.sampler.procs
        up = si.uptime_seconds() if si is not None else None
        lines = ["Processes: %d" % len(procs)]
        if up is not None:
            lines.append("Up time: %s" % si.format_duration(up))
        top = max((p for p in procs if p.cpu is not None), key=lambda p: p.cpu, default=None)
        if top is not None and top.cpu > 0:
            lines.append("Busiest: %s (%s%%)" % (top.name, format_cpu(top.cpu)))
        big = max(procs, key=lambda p: p.rss, default=None)
        if big is not None:
            lines.append("Largest: %s (%s)" % (big.name, format_bytes(big.rss)))
        self.totals.set("\n".join(lines))
        self.cpu_graph.redraw()
        self.mem_graph.redraw()

    # ---- settings -----------------------------------------------------------------------------------------------
    def set_speed(self, key):
        self.speed = key
        ru.save_config(taskmgr_speed=key)
        self.tick()

    def toggle_mine(self):
        self.mine_only = bool(self.mine_var.get())
        ru.save_config(taskmgr_mine=self.mine_only)
        self.refill()

    def theme_changed(self, theme):
        try:
            self.win.title(window_title(theme.name))
        except tk.TclError:
            pass

    def destroyed(self, e):
        if e.widget is self.win and self.after is not None:
            try:
                self.win.after_cancel(self.after)
            except tk.TclError:
                pass
            self.after = None


def main(theme=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("win95"), icon=ICON)
    TaskManager(app)
    app.mainloop()


if __name__ == "__main__":
    if ru.handle_app_args(sys.argv[1:], __file__, **APP_OPTIONS):
        sys.exit()
    main(sys.argv[1] if len(sys.argv) > 1 else None)
