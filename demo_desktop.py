#!/usr/bin/env python3
"""RetroUI demo: a desktop.

Icons on the desktop, folder windows on your real files, a trash and the
other RetroUI demos as applications.  How you start them depends on the
theme: the menu bar and an Applications folder on the classic Macs, a
Start button and taskbar on Windows 95 / XP, BeOS and OS/2, the dock on
NeXTSTEP, and a right-click workspace menu on Windows 3.1, Motif and
OPEN LOOK.  Change the theme from the Special, Start or workspace menu.

"Move to Trash" uses the real system Trash and nothing is ever deleted
outright.

    python3 demo_desktop.py [theme]
    python3 demo_desktop.py --build-app [DIR]     # macOS "RetroUI Desktop.app"
"""

import importlib
import os
import sys

import retroui as ru

HERE = os.path.dirname(os.path.abspath(__file__))

# app icon: a little desktop with a window and a disk
ICON = ru.Icon.pixel_art([
    "KKKKKKKKKKKKKKKK",
    "KBBBBBBBBBBBBBBK",
    "KBKKKKKKKKBBBBBK",
    "KBKWWWWWWKBBBBBK",
    "KBKKKKKKKKBBKKKK",
    "KBKWWWWWWKBBKWWK",
    "KBKWWWWWWKBBKKKK",
    "KBKWWWWWWKBBBBBK",
    "KBKKKKKKKKBBBBBK",
    "KBBBBBBBBBBBBBBK",
    "KBBBBBBBBBBBKKKK",
    "KBBBBBBBBBBBKYYK",
    "KBBBBBBBBBBBKKKK",
    "KBBBBBBBBBBBBBBK",
    "KKKKKKKKKKKKKKKK",
], {"K": (0, 0, 0), "W": (255, 255, 255), "B": (90, 140, 170), "Y": (240, 210, 100)},
    plate=((235, 235, 235), (190, 190, 190)))

APP_OPTIONS = dict(name="RetroUI Desktop", icon=ICON)

# (name, script, files it opens)
DEMOS = [
    ("Writer", "demo_writer.py", (".html", ".htm", ".txt")),
    ("Sheet", "demo_spreadsheet.py", (".csv",)),
    ("Paint", "demo_paint.py", (".png", ".gif", ".ppm")),
    ("Easel", "demo_easel.py", (".pntg", ".mac", ".macp")),
    ("Drafting", "demo_drafting.py", (".draft",)),
    ("Icon Editor", "demo_iconedit.py", ()),
    ("Viewer", "demo_viewer.py", (".png", ".gif", ".jpg", ".jpeg", ".webp", ".bmp", ".tif",
                                  ".tiff", ".pdf")),
    ("Browser", "demo_browser.py", ()),
    ("Reader", "demo_reader.py", (".epub",)),
    ("Music", "demo_music.py", (".mp3", ".m4a", ".aac", ".flac", ".ogg", ".opus", ".wav",
                                ".aiff", ".m3u", ".m3u8", ".pls")),
    ("Genome", "demo_genome.py", (".gb", ".gbk", ".gbff", ".genbank")),
    ("Teletext", "demo_teletext.py", ()),
    ("Builder", "demo_builder.py", ()),
    ("MagicDeck", "demo_magicdeck.py", (".deck",)),
    ("Terminal", "demo_terminal.py", ()),
    ("Solitaire", "demo_solitaire.py", ()),
    ("Mines", "demo_mines.py", ()),
    ("Jigsaw", "demo_jigsaw.py", (".sav",)),
    ("Desktop Buddy", "demo_buddy.py", ()),
    ("Calculator", "demo_calculator.py", ()),
    ("Clock", "demo_clock.py", ()),
    ("Slide Rule", "demo_sliderule.py", ()),
    ("Abacus", "demo_abacus.py", ()),
    ("About This Computer", "demo_sysinfo.py", ()),
    ("Task Manager", "demo_taskmgr.py", ()),
    ("Control Panels", "demo_settings.py", ()),
    ("Widget Tour", "demo.py", ()),
]


# the shell role of some programs: the settings program is reached from each theme's
# own menus (Apple menu, Start menu, workspace menu, Dock), not by a desktop icon
ROLES = {"Control Panels": "settings"}


def demo_icon(script):
    """The demo's own ICON, if its module imports here (else None)."""
    try:
        return getattr(importlib.import_module(os.path.splitext(script)[0]), "ICON", None)
    except Exception:
        return None


def demo_apps():
    apps = []
    for name, script, opens in DEMOS:
        path = os.path.join(HERE, script)
        if os.path.exists(path):
            apps.append(ru.ShellApp(name, script=path, icon=demo_icon(script), opens=opens,
                                    role=ROLES.get(name)))
    return apps + ru.apps.shell_apps()          # + programs made with Builder


def watch_programs(shell, last=None, every=2000):
    """Keep the desktop's programs current: when Builder adds, removes or
    re-saves a program (File > Add to Desktop), show the change."""
    stamp = ru.apps.registry_stamp()
    if last is not None and stamp != last:
        shell.set_apps(demo_apps())
    try:
        shell.app.root.after(every, lambda: watch_programs(shell, stamp, every))
    except Exception:
        pass                                    # the desktop is closing


def check_theme(last):
    """Switch to the shared theme if another program (Control Panels, say) has
    saved a different one since ``last``.  Returns the saved theme name now.
    A theme given on the command line stays until the saved one changes."""
    now = ru.saved_theme()
    if now and now != last and now != ru.get_theme().name:
        ru.set_theme(now)
    return now


def check_appearance(last):
    """Restyle the desktop if another program (Control Panels) has changed the
    desktop pattern / colour or the font settings since ``last`` (a value from
    ``ru.appearance.snapshot()``; None means "nothing to compare yet").
    Returns the settings as they are now."""
    now = ru.appearance.snapshot()
    if last is not None and now != last:
        ru.appearance.reload()
        ru.appearance.apply()
    return now


def watch_theme(app, last=None, every=1500, look=None):
    """Follow the shared theme and appearance settings while the desktop runs."""
    now = check_theme(last)
    look = check_appearance(look)
    try:
        app.root.after(every, lambda: watch_theme(app, now, every, look))
    except Exception:
        pass                                    # the desktop is closing


def main(theme=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("system6"), desktop=True, icon=ICON)
    app.quit_on_last_close = False
    shell = ru.Shell(app, apps=demo_apps(), icon=ICON)
    watch_programs(shell)
    watch_theme(app, ru.saved_theme(), look=ru.appearance.snapshot())
    app.mainloop()


if __name__ == "__main__":
    sys.path.insert(0, HERE)
    if ru.handle_app_args(sys.argv[1:], __file__, **APP_OPTIONS):
        sys.exit()
    main(sys.argv[1] if len(sys.argv) > 1 else None)
