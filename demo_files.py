"""Open / Save dialogs for the RetroUI demo programs.

These now live in the toolkit (``retroui.stddialogs``); this module just
keeps the demos' old import working.

    path = ask_open_filename(parent=win, extensions=(".html", ".txt"))
    path = ask_save_filename(parent=win, initial="Untitled.html")
"""

from retroui import ask_directory, ask_open_filename, ask_save_filename  # noqa: F401
