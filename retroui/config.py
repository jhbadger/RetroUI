"""Settings shared by every RetroUI program.

They live in one small JSON file, ``$XDG_CONFIG_HOME/retroui.json`` (that is
``~/.config/retroui.json`` when ``XDG_CONFIG_HOME`` is unset), for example::

    {"theme": "win95"}

so picking a theme in one app makes it the default for all of them.  A
missing, unreadable or malformed file is treated as empty; failing to write
it never raises.
"""

import json
import os
import sys

FILENAME = "retroui.json"


def config_path():
    """Where the shared settings file lives."""
    base = os.environ.get("XDG_CONFIG_HOME") or ""
    if not os.path.isabs(base):          # the XDG spec says ignore relative paths
        base = os.path.join(os.path.expanduser("~"), ".config")
    return os.path.join(base, FILENAME)


def load_config():
    """The settings as a dict (empty if the file is missing or bad)."""
    try:
        with open(config_path(), encoding="utf-8") as f:
            data = json.load(f)
    except (OSError, ValueError):
        return {}
    return data if isinstance(data, dict) else {}


def save_config(**changes):
    """Merge ``changes`` into the settings file.  Returns True on success."""
    path = config_path()
    data = load_config()
    data.update(changes)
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
        print("retroui: could not save settings to %s: %s" % (path, e), file=sys.stderr)
        return False
    return True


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
