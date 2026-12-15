#!/usr/bin/env python3
"""RetroUI demo: every widget, plus live theme switching from the menu bar.

    python3 demo.py [theme]
    python3 demo.py --build-app [DIR]     # macOS "RetroUI Demo.app"
"""

import tkinter as tk

import retroui as ru


def main(theme=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("system6"), desktop=False)

    # ---------------------------------------------------------------- main window
    win = ru.RWindow(app, "RetroUI Demo", size=(540, 330), menubar=True, pos=(80, 70))
    bar = win.menubar

    apple = bar.add_menu(ru.APPLE)
    apple.add_command("About RetroUI…", command=lambda: ru.about(
        "RetroUI", version=ru.__version__, text="Themable retro GUIs for Python/Tk.",
        parent=win))

    def show(what, value):
        status.set("%s: %s" % (what, "cancelled" if value is None else value))

    file_m = bar.add_menu("File")
    file_m.add_command("New", accelerator="Cmd+N", command=lambda: new_window(app))
    file_m.add_command("Open…", accelerator="Cmd+O", command=lambda: show(
        "Open", ru.ask_open_filename(parent=win)))
    file_m.add_command("Save As…", command=lambda: show(
        "Save", ru.ask_save_filename(parent=win, initial="Untitled.txt",
                                     filetypes=[("Text file", ".txt")])))
    file_m.add_command("Choose Folder…", command=lambda: show(
        "Folder", ru.ask_directory(parent=win)))
    file_m.add_separator()
    file_m.add_command("Colour…", command=lambda: show(
        "Colour", ru.ask_color("#3366cc", parent=win)))
    file_m.add_command("Font…", command=lambda: show(
        "Font", ru.ask_font(ru.FontSpec("Times", 14), parent=win)))
    file_m.add_separator()
    file_m.add_command("Ask Name…", command=lambda: status.set(
        "Hello, %s" % ru.ask_string("What is your name?", "Name", "Dent", parent=win)))
    file_m.add_separator()
    file_m.add_command("Quit", accelerator="Cmd+Q", command=app.quit)

    edit_m = bar.add_menu("Edit")
    edit_m.add_command("Undo", accelerator="Cmd+Z", state="disabled")
    edit_m.add_separator()
    edit_m.add_command("Cut", accelerator="Cmd+X")
    edit_m.add_command("Copy", accelerator="Cmd+C")
    edit_m.add_command("Paste", accelerator="Cmd+V")

    theme_var = tk.StringVar(value=ru.get_theme().name)
    style_m = bar.add_menu("Style")
    for name, title in ru.available_themes():
        style_m.add_radiobutton(title, theme_var, name,
                                command=lambda n=name: ru.set_theme(n, save=True))
    sub = ru.RMenu()
    sub.add_command("Beep")
    sub.add_command("Boop")
    style_m.add_separator()
    style_m.add_cascade("Sounds", sub)
    bar.bind_accelerators(win)
    win.bind("<Control-q>", lambda e: app.quit())

    # ---------------------------------------------------------------- body
    body = win.body
    left = ru.RFrame(body)
    left.pack(side="left", fill="both", expand=True, padx=(10, 5), pady=10)

    grp = ru.RGroup(left, text="Options")
    grp.pack(fill="x")
    chk = tk.IntVar(value=1)
    ru.RCheckbutton(grp.body, text="Show rulers", variable=chk).pack(anchor="w")
    ru.RCheckbutton(grp.body, text="Snap to grid").pack(anchor="w")
    mode = tk.StringVar(value="a")
    for v, t in (("a", "Draw"), ("b", "Erase")):
        ru.RRadiobutton(grp.body, text=t, variable=mode, value=v).pack(anchor="w")
    ru.RCheckbutton(grp.body, text="Disabled", state="disabled").pack(anchor="w")

    ru.RLabel(left, text="Name:").pack(anchor="w", pady=(8, 2))
    entry = ru.REntry(left, width=20)
    entry.insert(0, "Untitled")
    entry.pack(fill="x")

    prog = ru.RProgressbar(left, value=40, length=150)
    prog.pack(fill="x", pady=(10, 0))
    ru.RButton(left, text="Step", command=lambda: prog.step(10)).pack(anchor="w", pady=(6, 0))

    right = ru.RFrame(body)
    right.pack(side="right", fill="both", expand=True, padx=(5, 10), pady=10)
    ru.RLabel(right, text="Files").pack(anchor="w")
    lb = ru.ScrolledListbox(right, height=6, width=18)
    lb.pack(fill="both", expand=True)
    for i in range(1, 31):
        lb.widget.insert("end", "Document %d" % i)

    btns = ru.RFrame(right)
    btns.pack(fill="x", pady=(8, 0))
    status = tk.StringVar(value="Ready")
    ru.RButton(btns, text="OK", default=True,
               command=lambda: status.set("OK pressed")).pack(side="right")
    ru.RButton(btns, text="Alert…", command=lambda: status.set(
        ru.alert("Are you sure you want to erase the disk?",
                 ("Cancel", "Erase"), icon="stop", default=0, cancel=0,
                 title="Disk", parent=win))).pack(side="right")
    ru.RLabel(right, textvariable=status, font_key="small").pack(anchor="w", pady=(4, 0))

    # context menu on the entry
    ctx = ru.RMenu()
    ctx.add_command("Select All", command=lambda: entry.select_range(0, "end"))
    ctx.add_command("Clear", command=lambda: entry.delete(0, "end"))
    entry.bind("<Button-2>", lambda e: ctx.popup(entry, e))
    entry.bind("<Button-3>", lambda e: ctx.popup(entry, e))
    entry.bind("<Control-Button-1>", lambda e: ctx.popup(entry, e))

    win.fit()                      # size the window to its contents
    new_window(app, n=0)
    app.mainloop()


def new_window(app, n=None):
    """A text-editor style document window with scrollbars."""
    count = getattr(new_window, "count", 0) + 1
    new_window.count = count
    w = ru.RWindow(app, "Untitled %d" % count, size=(340, 220), pos=(560, 120 + 24 * count))
    st = ru.ScrolledText(w.body, wrap="word", hscroll=False)
    st.pack(fill="both", expand=True)
    st.text.insert("1.0", "Welcome to RetroUI.\n\nUse the Style menu in the demo window to "
                          "switch themes while the program is running.\n\n" + "More text. " * 120)
    return w


if __name__ == "__main__":
    import sys
    if ru.handle_app_args(sys.argv[1:], __file__, name="RetroUI Demo"):
        sys.exit()          # (no icon given: the default RetroUI icon)
    main(sys.argv[1] if len(sys.argv) > 1 else None)
