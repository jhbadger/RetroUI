"""Programs made with RetroUI Builder, as the desktop sees them.

Builder keeps a program's form (its name, caption and icon) in a comment at
the end of the script, so the desktop can show a program's icon without
running it.  Programs that were added to the desktop are listed in
``$XDG_CONFIG_HOME/retroui/desktop-apps.json``::

    {"apps": ["/home/me/Hello.py", ...]}

Builder adds to and removes from that list (File > Add to Desktop); the
desktop reads it, and notices when it changes (see :func:`registry_stamp`).
"""

import base64
import json
import os

from .config import data_path, read_json, write_json

PROJECT_TAG = "# retroui-builder: "       # the line Builder ends its scripts with
REGISTRY = "desktop-apps.json"
PACKAGE_PARENT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def registry_path():
    return data_path(REGISTRY)


def registered_paths():
    """Paths of the programs on the desktop (as saved; they may be gone)."""
    data = read_json(registry_path(), {})
    paths = data.get("apps") if isinstance(data, dict) else None
    return [p for p in paths if isinstance(p, str)] if isinstance(paths, list) else []


def is_registered(path):
    return os.path.abspath(path) in registered_paths()


def register_app(path):
    """Put the program at ``path`` on the desktop.  True if it was saved."""
    path = os.path.abspath(path)
    paths = registered_paths()
    if path not in paths:
        paths.append(path)
    return write_json(registry_path(), {"apps": paths})


def unregister_app(path):
    path = os.path.abspath(path)
    return write_json(registry_path(), {"apps": [p for p in registered_paths() if p != path]})


def registry_stamp():
    """Something that changes when the list, or a listed program, changes."""
    stamp = []
    for p in registered_paths():
        try:
            stamp.append((p, os.stat(p).st_mtime_ns))
        except OSError:
            stamp.append((p, None))
    return tuple(stamp)


def program_form(path):
    """The form dict stored in a Builder script, or None if it isn't one."""
    try:
        with open(path, encoding="utf-8") as fh:
            tagged = [ln for ln in fh if ln.startswith(PROJECT_TAG)]
        st = json.loads(tagged[-1][len(PROJECT_TAG):])
        form = st.get("form")
        return form if isinstance(form, dict) else None
    except (OSError, UnicodeDecodeError, ValueError, IndexError, AttributeError):
        return None


def icon_png(form):
    """PNG bytes of the icon a form asks for (``form["icon"]`` is base64
    PNG data, or empty for the default), or None."""
    data = (form or {}).get("icon")
    if not data:
        return None
    try:
        return base64.b64decode(data)
    except ValueError:
        return None


def shell_apps(paths=None):
    """A ``ShellApp`` for each Builder program on the desktop that still
    exists, with its own icon (or the default one)."""
    from .macapp import DEFAULT_ICON, Icon
    from .shell import ShellApp
    apps = []
    env = {"PYTHONPATH": PACKAGE_PARENT}
    for path in registered_paths() if paths is None else paths:
        form = program_form(path)
        if form is None or not os.path.isfile(path):
            continue
        png = icon_png(form)
        icon = Icon(png) if png else DEFAULT_ICON
        name = str(form.get("name") or os.path.splitext(os.path.basename(path))[0])
        apps.append(ShellApp(name, script=path, icon=icon, env=env, on_desktop=True))
    return apps
