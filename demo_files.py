"""A themed Open / Save file dialog, shared by the RetroUI demo programs.

    path = ask_open_filename(parent=win, extensions=(".html", ".txt"))
    path = ask_save_filename(parent=win, initial="Untitled.html")

Both return an absolute path, or None if the user cancelled.  The dialog is
built only from RetroUI widgets, so it follows the current theme.
"""

import os

import retroui as ru

_last_dir = [os.path.expanduser("~")]


def _dialog(parent, title, save, initial="", extensions=None):
    from retroui.dialogs import _dialog as make
    win = make(parent, title)
    out = {"v": None}
    start = os.path.dirname(initial) if os.path.isabs(initial or "") else _last_dir[0]
    state = {"dir": start if os.path.isdir(start) else os.path.expanduser("~")}
    exts = tuple(e.lower() for e in (extensions or ()))

    top = ru.RFrame(win.body)
    top.pack(fill="x")
    where = ru.RLabel(top, anchor="w", width=40)
    where.pack(side="left", fill="x", expand=True)
    ru.RButton(top, text="Up", min_width=50, command=lambda: go("..")).pack(side="right")
    ru.RButton(top, text="Home", min_width=50,
               command=lambda: go(os.path.expanduser("~"))).pack(side="right", padx=(0, 6))

    lb = ru.ScrolledListbox(win.body, height=12, width=44)
    lb.pack(fill="both", expand=True, pady=(8, 0))
    lst = lb.listbox

    ru.RLabel(win.body, text="Save as:" if save else "File name:", anchor="w").pack(
        fill="x", pady=(10, 2))
    name = ru.REntry(win.body, width=44)
    name.pack(fill="x")
    name.insert(0, os.path.basename(initial or ""))

    row = ru.RFrame(win.body)
    row.pack(fill="x", pady=(12, 0))
    ok_b = ru.RButton(row, text="Save" if save else "Open", default=True, min_width=70,
                      command=lambda: ok())
    ok_b.pack(side="right", padx=(8, 0))
    ru.RButton(row, text="Cancel", min_width=70, command=win.destroy).pack(side="right")

    entries = []

    def go(path):
        new = os.path.normpath(os.path.join(state["dir"], path))
        if not os.path.isdir(new):
            return
        try:
            names = sorted(os.listdir(new), key=str.lower)
        except OSError as e:
            ru.alert("Can't open folder:\n%s" % e, title="Error", icon="stop", parent=win)
            return
        state["dir"] = new
        where.configure(text=_shorten(new))
        lst.delete(0, "end")
        entries.clear()
        for n in names:
            if n.startswith("."):
                continue
            full = os.path.join(new, n)
            is_dir = os.path.isdir(full)
            if not is_dir and exts and not n.lower().endswith(exts):
                continue
            entries.append((n, is_dir))
            lst.insert("end", ("▸ " + n + "/") if is_dir else ("  " + n))

    def selected():
        sel = lst.curselection()
        return entries[sel[0]] if sel else None

    def on_select(_e=None):
        item = selected()
        if item and not item[1]:
            name.delete(0, "end")
            name.insert(0, item[0])

    def on_double(_e=None):
        item = selected()
        if item is None:
            return
        if item[1]:
            go(item[0])
        else:
            ok()

    def ok():
        typed = os.path.expanduser(name.get().strip())
        if not typed:
            item = selected()
            if item and item[1]:
                go(item[0])
            return
        path = typed if os.path.isabs(typed) else os.path.join(state["dir"], typed)
        if os.path.isdir(path):
            go(path)
            name.delete(0, "end")
            return
        if save:
            if os.path.exists(path) and not ru.confirm(
                    "Replace existing “%s”?" % os.path.basename(path), title="Save",
                    yes="Replace", parent=win):
                return
        elif not os.path.exists(path):
            ru.alert("“%s” doesn't exist." % os.path.basename(path), title="Open",
                     icon="caution", parent=win)
            return
        out["v"] = os.path.abspath(path)
        _last_dir[0] = os.path.dirname(out["v"])
        win.destroy()

    lst.bind("<<ListboxSelect>>", on_select)
    lst.bind("<Double-Button-1>", on_double)
    win.bind("<Return>", lambda e: ok_b.flash())
    win.bind("<Escape>", lambda e: win.destroy())
    go(state["dir"])
    win.fit()
    win.center(parent)
    name.focus_set()
    name.select_range(0, "end")
    win.wait_window()
    return out["v"]


def _shorten(path, n=48):
    home = os.path.expanduser("~")
    if path.startswith(home):
        path = "~" + path[len(home):]
    return path if len(path) <= n else "…" + path[-(n - 1):]


def ask_open_filename(parent=None, title="Open", extensions=None):
    return _dialog(parent, title, False, extensions=extensions)


def ask_save_filename(parent=None, title="Save", initial=""):
    return _dialog(parent, title, True, initial=initial)
