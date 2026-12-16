#!/usr/bin/env python3
"""RetroUI demo: About This Computer.

A system information window in the spirit of "About This Macintosh" and the
Windows "System Properties" box: the operating system and machine model,
processor, memory and startup disk (with usage bars that update while the
window is open), screen, uptime, and the Python / Tk / RetroUI versions.
The window's title follows the theme ("About This Macintosh" on the Mac
themes, "System Properties" on the Windows ones).  "More Info..." shows the
full report and "Copy" puts it on the clipboard.  Nothing here changes the
system; it only reads.

    python3 demo_sysinfo.py [theme]
    python3 demo_sysinfo.py --build-app [DIR]     # macOS "About This Computer.app"
"""

import getpass
import os
import platform
import re
import shutil
import socket
import subprocess
import sys
import time
import tkinter as tk

import retroui as ru

# app icon: a little computer
ICON = ru.Icon.pixel_art([
    "................",
    "..KKKKKKKKKKKK..",
    "..KWWWWWWWWWWK..",
    "..KWBBBBBBBBWK..",
    "..KWBBBBBBBBWK..",
    "..KWBBBBBBBBWK..",
    "..KWBBBBBBBBWK..",
    "..KWWWWWWWWWWK..",
    "..KKKKKKKKKKKK..",
    ".....KWWWWK.....",
    "....KWWWWWWK....",
    "..KKKKKKKKKKKK..",
    "..KWWWWWWWGGWK..",
    "..KKKKKKKKKKKK..",
    "................",
    "................",
], {"K": (0, 0, 0), "W": (225, 225, 220), "B": (110, 170, 200), "G": (60, 60, 60)},
    plate=((200, 200, 205), (140, 140, 150)))
APP_OPTIONS = dict(name="About This Computer", icon=ICON)

MAC_THEMES = {"system6", "platinum", "tiger"}
WINDOWS_THEMES = {"win31", "win95", "luna"}
REFRESH_MS = 3000


# --------------------------------------------------------------------------
# Gathering information (no Tk here, so it can be tested on its own)
# --------------------------------------------------------------------------
def run(*cmd, timeout=3):
    """Output of a command, or "" if it isn't there or fails."""
    try:
        out = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
    except (OSError, subprocess.SubprocessError):
        return ""
    return out.stdout.strip() if out.returncode == 0 else ""


def read_text(path):
    try:
        with open(path, encoding="utf-8", errors="replace") as f:
            return f.read()
    except OSError:
        return ""


def format_bytes(n):
    """1536 -> '1.5 KB'; 17179869184 -> '16 GB' (powers of 1024)."""
    n = float(n)
    for unit in ("bytes", "KB", "MB", "GB", "TB"):
        if abs(n) < 1024 or unit == "TB":
            if unit == "bytes":
                return "%d bytes" % n
            return ("%d %s" % (n, unit)) if n == int(n) or n >= 100 else ("%.1f %s" % (n, unit))
        n /= 1024.0


def format_duration(seconds):
    """93784 -> '1 day, 2 hours, 3 minutes'."""
    seconds = int(max(0, seconds))
    days, rest = divmod(seconds, 86400)
    hours, rest = divmod(rest, 3600)
    minutes = rest // 60
    parts = []
    for n, word in ((days, "day"), (hours, "hour"), (minutes, "minute")):
        if n:
            parts.append("%d %s%s" % (n, word, "" if n == 1 else "s"))
    return ", ".join(parts) if parts else "less than a minute"


def parse_meminfo(text):
    """/proc/meminfo -> (total, in use) in bytes, or None."""
    vals = {}
    for line in text.splitlines():
        m = re.match(r"(\w+):\s+(\d+)\s*kB", line)
        if m:
            vals[m.group(1)] = int(m.group(2)) * 1024
    total = vals.get("MemTotal")
    if not total:
        return None
    avail = vals.get("MemAvailable")
    if avail is None:
        avail = vals.get("MemFree", 0) + vals.get("Buffers", 0) + vals.get("Cached", 0)
    return total, max(0, total - avail)


def parse_vm_stat(text, total):
    """macOS ``vm_stat`` output -> (total, in use) in bytes, or None.
    "In use" is active + wired + compressed pages."""
    m = re.search(r"page size of (\d+) bytes", text)
    if not m:
        return None
    size = int(m.group(1))
    pages = {}
    for line in text.splitlines():
        m = re.match(r"\s*\"?([^\":]+)\"?:\s+(\d+)\.", line)
        if m:
            pages[m.group(1).strip()] = int(m.group(2))
    used = sum(pages.get(k, 0) for k in ("Pages active", "Pages wired down",
                                         "Pages occupied by compressor"))
    if not used or not total:
        return None
    return total, min(total, used * size)


def parse_os_release(text):
    """/etc/os-release -> 'Ubuntu 22.04.4 LTS' (or '')."""
    for line in text.splitlines():
        if line.startswith("PRETTY_NAME="):
            return line.split("=", 1)[1].strip().strip('"\'')
    return ""


def parse_boottime(text):
    """macOS ``sysctl kern.boottime`` -> seconds since the epoch, or None."""
    m = re.search(r"sec\s*=\s*(\d+)", text)
    return int(m.group(1)) if m else None


def memory_info():
    """(total, in use) bytes of physical memory, or None if unknown."""
    try:
        if sys.platform == "darwin":
            total = int(run("sysctl", "-n", "hw.memsize") or 0)
            return parse_vm_stat(run("vm_stat"), total)
        if sys.platform.startswith("linux"):
            return parse_meminfo(read_text("/proc/meminfo"))
        if sys.platform == "win32":
            import ctypes

            class Status(ctypes.Structure):
                _fields_ = [("length", ctypes.c_ulong), ("load", ctypes.c_ulong),
                            ("total", ctypes.c_ulonglong), ("avail", ctypes.c_ulonglong),
                            ("tpage", ctypes.c_ulonglong), ("apage", ctypes.c_ulonglong),
                            ("tvirt", ctypes.c_ulonglong), ("avirt", ctypes.c_ulonglong),
                            ("xvirt", ctypes.c_ulonglong)]
            st = Status()
            st.length = ctypes.sizeof(Status)
            ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(st))
            return st.total, st.total - st.avail
    except Exception:
        pass
    return None


def disk_info(path=None):
    """(total, used) bytes of the disk holding ``path`` (default: the home
    directory's), or None."""
    try:
        u = shutil.disk_usage(path or os.path.expanduser("~"))
        return u.total, u.used
    except OSError:
        return None


def uptime_seconds():
    """Seconds since the system started, or None."""
    try:
        if sys.platform == "darwin":
            boot = parse_boottime(run("sysctl", "-n", "kern.boottime"))
            return time.time() - boot if boot else None
        if sys.platform.startswith("linux"):
            return float(read_text("/proc/uptime").split()[0])
        if sys.platform == "win32":
            import ctypes
            ctypes.windll.kernel32.GetTickCount64.restype = ctypes.c_ulonglong
            return ctypes.windll.kernel32.GetTickCount64() / 1000.0
    except Exception:
        pass
    return None


def os_name():
    """A friendly name for the operating system, e.g. 'macOS 14.5'."""
    if sys.platform == "darwin":
        ver = platform.mac_ver()[0]
        return ("macOS " + ver) if ver else "macOS"
    if sys.platform.startswith("linux"):
        return parse_os_release(read_text("/etc/os-release")) or "Linux " + platform.release()
    if sys.platform == "win32":
        return "Windows " + " ".join(x for x in platform.win32_ver()[:1] if x)
    return platform.system() or sys.platform


def model_name():
    """The machine model ('MacBookPro18,3'), or ''."""
    if sys.platform == "darwin":
        return run("sysctl", "-n", "hw.model")
    if sys.platform.startswith("linux"):
        return read_text("/sys/devices/virtual/dmi/id/product_name").strip()
    return ""


def processor_name():
    """The processor's name, with its core count."""
    name = ""
    if sys.platform == "darwin":
        name = run("sysctl", "-n", "machdep.cpu.brand_string")
    elif sys.platform.startswith("linux"):
        for line in read_text("/proc/cpuinfo").splitlines():
            if line.lower().startswith(("model name", "hardware", "cpu model")):
                name = line.split(":", 1)[1].strip()
                break
    name = name or platform.processor() or platform.machine() or "unknown"
    cores = os.cpu_count()
    return "%s (%d core%s)" % (name, cores, "" if cores == 1 else "s") if cores else name


def memory_summary(mem):
    return "%s (%s in use)" % (format_bytes(mem[0]), format_bytes(mem[1]))


def disk_summary(disk):
    return "%s (%s free)" % (format_bytes(disk[0]), format_bytes(disk[0] - disk[1]))


def system_info(screen=None, tk_version=None, theme=None):
    """The report as an ordered list of (label, value).  ``screen`` is
    (width, height) in pixels; the rest come from Tk and RetroUI."""
    info = [("Operating System", os_name())]
    model = model_name()
    if model:
        info.append(("Model", model))
    info.append(("Processor", processor_name()))
    mem = memory_info()
    if mem:
        info.append(("Memory", memory_summary(mem)))
    disk = disk_info()
    if disk:
        info.append(("Startup Disk", disk_summary(disk)))
    if screen:
        info.append(("Display", "%d × %d" % screen))
    up = uptime_seconds()
    if up is not None:
        info.append(("Uptime", format_duration(up)))
    try:
        user = getpass.getuser()
    except Exception:
        user = os.environ.get("USER", "")
    info.append(("Computer Name", socket.gethostname()))
    if user:
        info.append(("User", user))
    info.append(("Python", "%s (%s)" % (platform.python_version(), platform.python_implementation())))
    if tk_version:
        info.append(("Tk", tk_version))
    info.append(("RetroUI", ru.__version__ + (" (%s theme)" % theme if theme else "")))
    return info


def full_report(info):
    """Everything, as plain text: the summary plus some extra detail."""
    extra = [("Kernel", "%s %s" % (platform.system(), platform.release())),
             ("Architecture", platform.machine() or "unknown"),
             ("Byte order", sys.byteorder),
             ("Python executable", sys.executable),
             ("Time zone", ", ".join(time.tzname))]
    rows = info + [r for r in extra if r[1].strip()]
    width = max(len(k) for k, _ in rows)
    return "\n".join("%s  %s" % ((k + ":").ljust(width + 1), v) for k, v in rows) + "\n"


def window_title(theme_name):
    if theme_name in MAC_THEMES:
        return "About This Macintosh"
    if theme_name in WINDOWS_THEMES:
        return "System Properties"
    return "About This Computer"


# --------------------------------------------------------------------------
# The window
# --------------------------------------------------------------------------
class SysInfoWindow:
    def __init__(self, app):
        self.app = app
        self.after = None
        self.row_vars = {}
        self.win = win = ru.RWindow(app, window_title(ru.get_theme().name), size=(380, 320),
                                    menubar=True, resizable=False)
        self.build_menus()
        ru.on_theme_change(self.theme_changed)
        win.bind("<Destroy>", self.destroyed, add="+")

        pad = ru.RFrame(win.body)
        pad.pack(fill="both", expand=True, padx=14, pady=12)
        top = ru.RFrame(pad)
        top.pack(fill="x")
        self.picture = self.make_picture(top)
        if self.picture is not None:
            self.picture.pack(side="left", anchor="n", padx=(0, 14))
        head = ru.RFrame(top)
        head.pack(side="left", fill="x", expand=True, anchor="n")
        self.os_var, self.sub_var = tk.StringVar(), tk.StringVar()
        ru.RLabel(head, textvariable=self.os_var, font_key="title", anchor="w").pack(fill="x")
        ru.RLabel(head, textvariable=self.sub_var, font_key="small", anchor="w",
                  justify="left").pack(fill="x", pady=(2, 0))

        self.rows = ru.RFrame(pad)
        self.rows.pack(fill="x", pady=(10, 6))
        self.bars = ru.RFrame(pad)
        self.bars.pack(fill="x")
        self.mem_bar, self.mem_text = self.make_bar("Memory in use")
        self.disk_bar, self.disk_text = self.make_bar("Startup disk used")

        btns = ru.RFrame(pad)
        btns.pack(fill="x", pady=(12, 0))
        ru.RButton(btns, text="OK", default=True, min_width=70,
                   command=win.destroy).pack(side="right", padx=(8, 0))
        ru.RButton(btns, text="Copy", min_width=70, command=self.copy).pack(side="right", padx=(8, 0))
        ru.RButton(btns, text="More Info…", min_width=90, command=self.more_info).pack(side="right")
        win.bind("<Escape>", lambda e: win.destroy())
        self.refresh()
        win.fit()

    # ---- pieces --------------------------------------------------------------
    def make_picture(self, parent):
        try:
            photo = ICON.photo(self.win, 64)
        except Exception:                      # no PNG support, stub Tk...
            return None
        lab = tk.Label(parent, image=photo, bd=0, highlightthickness=0,
                       bg=ru.get_theme().colors["window"])
        lab.image = photo
        ru.adopt(lab, "label")
        lab.configure(image=photo)
        return lab

    def make_bar(self, caption):
        row = ru.RFrame(self.bars)
        row.pack(fill="x", pady=2)
        ru.RLabel(row, text=caption + ":", anchor="w", width=17).pack(side="left")
        bar = ru.RProgressbar(row, value=0, maximum=100, length=120)
        bar.pack(side="left", padx=(0, 8))
        text = tk.StringVar()
        ru.RLabel(row, textvariable=text, font_key="small", anchor="w").pack(side="left")
        return bar, text

    def build_menus(self):
        bar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About This Computer…", command=lambda: ru.about(
            "About This Computer", version=ru.__version__,
            text="A RetroUI demo.\n\nShows what this computer is made of: system, "
                 "processor, memory, disk and display, with live usage bars.",
            parent=self.win))
        f = bar.add_menu("File")
        f.add_command("Refresh", accelerator="Cmd+R", command=self.refresh)
        f.add_command("More Info…", accelerator="Cmd+I", command=self.more_info)
        f.add_command("Copy Info", accelerator="Cmd+C", command=self.copy)
        f.add_separator()
        f.add_command("Close Window", accelerator="Cmd+W", command=self.win.destroy)
        f.add_command("Quit", accelerator="Cmd+Q", command=self.app.quit)
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))
        bar.bind_accelerators(self.win)

    # ---- content ------------------------------------------------------------------
    def info(self):
        w = self.win
        try:
            tk_version = str(w.tk.call("info", "patchlevel"))
        except Exception:
            tk_version = str(getattr(tk, "TkVersion", "") or "") or None
        return system_info(screen=(w.winfo_screenwidth(), w.winfo_screenheight()),
                           tk_version=tk_version, theme=ru.get_theme().name)

    def refresh(self):
        """Read everything again and rebuild the rows."""
        info = self.info()
        facts = dict(info)
        self.os_var.set(facts["Operating System"])
        self.sub_var.set("\n".join(v for v in (facts.get("Model"), platform.machine()) if v))
        for child in self.rows.winfo_children() or []:
            child.destroy()
        shown = [(k, v) for k, v in info if k not in ("Operating System", "Model")]
        self.row_vars = {}
        for r, (k, v) in enumerate(shown):
            var = self.row_vars[k] = tk.StringVar(value=v)
            ru.RLabel(self.rows, text=k + ":", anchor="e", font_key="small").grid(
                row=r, column=0, sticky="ne", padx=(0, 8), pady=1)
            ru.RLabel(self.rows, textvariable=var, anchor="w", justify="left",
                      wraplength=250).grid(row=r, column=1, sticky="w", pady=1)
        self.update_live()
        self.schedule()

    def schedule(self):
        if self.after is not None:
            try:
                self.win.after_cancel(self.after)
            except tk.TclError:
                pass
        try:
            self.after = self.win.after(REFRESH_MS, self.tick)
        except tk.TclError:
            self.after = None

    def tick(self):
        self.after = None
        self.update_live()
        self.schedule()

    def update_live(self):
        """The numbers that change while the window is open."""
        mem, disk, up = memory_info(), disk_info(), uptime_seconds()
        for bar, text, got in ((self.mem_bar, self.mem_text, mem),
                               (self.disk_bar, self.disk_text, disk)):
            if got:
                bar.configure(value=got[1], maximum=max(1, got[0]))
                text.set("%d%%" % round(100.0 * got[1] / max(1, got[0])))
            else:
                bar.configure(value=0)
                text.set("unknown")
        for key, got, fn in (("Memory", mem, memory_summary), ("Startup Disk", disk, disk_summary),
                             ("Uptime", up, format_duration)):
            if got is not None and key in self.row_vars:
                self.row_vars[key].set(fn(got))

    def theme_changed(self, theme):
        try:
            self.win.title(window_title(theme.name))
            self.win.after_idle(self.win.fit)
        except tk.TclError:
            pass

    def destroyed(self, e):
        if e.widget is self.win and self.after is not None:
            try:
                self.win.after_cancel(self.after)
            except tk.TclError:
                pass
            self.after = None

    # ---- actions ---------------------------------------------------------------------
    def report(self):
        return full_report(self.info())

    def copy(self):
        self.win.clipboard_clear()
        self.win.clipboard_append(self.report())

    def more_info(self):
        win = ru.RWindow(self.app, title="System Report", size=(460, 300), owner=self.win)
        st = ru.ScrolledText(win.body)
        st.pack(fill="both", expand=True, padx=4, pady=4)
        st.widget.insert("1.0", self.report())
        st.widget.configure(state="disabled")
        win.center(self.win)


def main(theme=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("platinum"), icon=ICON)
    SysInfoWindow(app)
    app.mainloop()


if __name__ == "__main__":
    if ru.handle_app_args(sys.argv[1:], __file__, **APP_OPTIONS):
        sys.exit()
    main(sys.argv[1] if len(sys.argv) > 1 else None)
