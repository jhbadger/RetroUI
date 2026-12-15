"""Settings shared by every RetroUI program.

They live in one small JSON file, ``$XDG_CONFIG_HOME/retroui.json`` (that is
``~/.config/retroui.json`` when ``XDG_CONFIG_HOME`` is unset), for example::

    {"theme": "win95"}

so picking a theme in one app makes it the default for all of them.  A
missing, unreadable or malformed file is treated as empty; failing to write
it never raises.

Per-app data that is more than a setting or two (a browser's bookmarks, say)
goes in its own file under ``$XDG_CONFIG_HOME/retroui/``; see ``data_path``,
``read_json`` and ``write_json``.
"""

import json
import os
import sys

FILENAME = "retroui.json"


DATA_DIR = "retroui"


def config_home():
    """``$XDG_CONFIG_HOME``, or ``~/.config`` when it is unset or relative."""
    base = os.environ.get("XDG_CONFIG_HOME") or ""
    if not os.path.isabs(base):          # the XDG spec says ignore relative paths
        base = os.path.join(os.path.expanduser("~"), ".config")
    return base


def config_path():
    """Where the shared settings file lives."""
    return os.path.join(config_home(), FILENAME)


def data_path(name):
    """Where a RetroUI app keeps its own file ``name``, e.g.
    ``~/.config/retroui/browser-bookmarks.json``."""
    return os.path.join(config_home(), DATA_DIR, name)


def read_json(path, default=None):
    """The JSON in ``path``, or ``default`` if it is missing or unreadable."""
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return default


def write_json(path, data):
    """Atomically write ``data`` as JSON to ``path``, making its folder if
    needed.  Returns True on success; prints a warning and returns False on
    failure, never raises."""
    tmp = "%s.%d.tmp" % (path, os.getpid())
    try:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, sort_keys=True)
            f.write("\n")
        os.replace(tmp, path)           # atomic: readers never see half a file
    except OSError as e:
        try:
            os.remove(tmp)
        except OSError:
            pass
        print("retroui: could not save %s: %s" % (path, e), file=sys.stderr)
        return False
    return True


def load_config():
    """The settings as a dict (empty if the file is missing or bad)."""
    data = read_json(config_path())
    return data if isinstance(data, dict) else {}


def save_config(**changes):
    """Merge ``changes`` into the settings file.  Returns True on success."""
    data = load_config()
    data.update(changes)
    return write_json(config_path(), data)


def saved_theme(default=None):
    """The theme name saved as the shared default, if it is a known theme.

    Returns ``default`` when nothing (valid) is saved, so an app can write
    ``RetroApp(theme=cli_theme or saved_theme("win95"))``.
    """
    from .theme import _registry
    name = load_config().get("theme")
    if isinstance(name, str) and name in _registry:
        return name
    return default


def save_theme(name):
    """Make ``name`` the shared default theme for all RetroUI apps."""
    return save_config(theme=name)
