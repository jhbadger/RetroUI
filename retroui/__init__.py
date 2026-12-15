"""RetroUI - themable retro GUIs for Python/Tk.

    import retroui as ru
    app = ru.RetroApp(theme="system6")
    win = ru.RWindow(app, "Hello", size=(320, 200), menubar=True)
    ru.RButton(win.body, text="OK", default=True).pack(padx=20, pady=20)
    app.mainloop()

    ru.set_theme("plain")      # re-skins everything, even while running
    ru.set_theme("win95", save=True)   # ...and make it every app's default
                                       # (~/.config/retroui.json)

Icons and macOS apps (see ``retroui.macapp``)::

    app = ru.RetroApp(icon=ru.Icon("icon.png"))
    ru.build_app("myapp.py", name="My App", icon="icon.png")   # -> My App.app
"""

from . import themes  # noqa: F401  (registers built-in themes)
from .theme import (APPLE, Theme, WinMetrics, attach, available_themes, detach,
                    get_theme, on_theme_change, register_theme, set_theme)
from .widgets import (REntry, RFrame, RGroup, RIcon, RLabel, RListbox, RProgressbar,
                      RButton, RCheckbutton, RRadiobutton, RScrollbar, RSeparator,
                      RText, ScrolledListbox, ScrolledText, adopt)
from .menus import MenuSession, RMenu, RMenuBar, accel_sequence
from .config import (config_home, config_path, data_path, load_config, read_json,
                     save_config, save_theme, saved_theme, write_json)
from .windows import Desktop, RWindow, RetroApp, get_app
from .dialogs import alert, ask_string, confirm
from .macapp import DEFAULT_ICON, Icon, build_app, handle_app_args
from . import draw

__version__ = "0.1.0"
