"""Modal dialogs built from themed widgets."""

import tkinter as tk

from .widgets import RButton, RFrame, RIcon, RLabel, REntry
from .windows import RWindow, get_app


def _dialog(parent, title):
    app = parent.app if hasattr(parent, "app") else get_app()
    owner = parent.winfo_toplevel() if parent is not None else app.active
    if not isinstance(owner, RWindow):
        owner = app.active
    win = RWindow(app, title=title, size=(10, 10), kind="dialog",
                  resizable=False, modal=True, owner=owner)
    win.body.configure(padx=16, pady=14)
    return win


def alert(message, buttons=("OK",), title="", icon="note", default=0, cancel=None,
          parent=None):
    """Show a modal alert; returns the label of the button pressed."""
    win = _dialog(parent, title)
    result = {"v": buttons[cancel] if cancel is not None else None}

    def pick(label):
        result["v"] = label
        win.destroy()

    top = RFrame(win.body)
    top.pack(fill="x")
    if icon:
        RIcon(top, kind=icon).pack(side="left", anchor="n", padx=(0, 14))
    RLabel(top, text=message, justify="left", wraplength=300,
           anchor="w").pack(side="left", fill="x", expand=True)
    row = RFrame(win.body)
    row.pack(fill="x", pady=(14, 0))
    btns = []
    for i, lab in enumerate(reversed(buttons)):
        b = RButton(row, text=lab, default=(len(buttons) - 1 - i == default),
                    min_width=60, command=lambda l=lab: pick(l))
        b.pack(side="right", padx=(8, 0))
        btns.append(b)
    btns.reverse()
    win.bind("<Return>", lambda e: btns[default].flash())
    if cancel is not None:
        win.bind("<Escape>", lambda e: btns[cancel].flash())
    win.on_close = (lambda: pick(result["v"])) if cancel is not None else None
    win.fit()
    win.center(parent)
    win.wait_window()
    return result["v"]


def confirm(message, title="", parent=None, yes="OK", no="Cancel", icon="caution"):
    """OK/Cancel question; returns True or False."""
    return alert(message, (no, yes), title, icon, default=1, cancel=0, parent=parent) == yes


def ask_string(prompt, title="", initial="", parent=None):
    """Prompt for a line of text; returns the string or None if cancelled."""
    win = _dialog(parent, title)
    out = {"v": None}
    RLabel(win.body, text=prompt, anchor="w").pack(fill="x")
    entry = REntry(win.body, width=36)
    entry.insert(0, initial)
    entry.pack(fill="x", pady=(8, 0))
    row = RFrame(win.body)
    row.pack(fill="x", pady=(14, 0))

    def ok():
        out["v"] = entry.get()
        win.destroy()

    ok_b = RButton(row, text="OK", default=True, min_width=60, command=ok)
    ok_b.pack(side="right", padx=(8, 0))
    RButton(row, text="Cancel", min_width=60, command=win.destroy).pack(side="right")
    win.bind("<Return>", lambda e: ok())
    win.bind("<Escape>", lambda e: win.destroy())
    win.fit()
    win.center(parent)
    entry.focus_set()
    entry.select_range(0, "end")
    win.wait_window()
    return out["v"]
