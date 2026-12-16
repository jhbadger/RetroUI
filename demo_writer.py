#!/usr/bin/env python3
"""RetroUI demo: a small word processor.

Bold, italic and underline styling (menu, Cmd+B / Cmd+I / Cmd+U, or the check
boxes above the page), several text sizes, multiple document windows, and
Open / Save to HTML (keeps the styling) or plain text.  Everything, including
the Open / Save dialogs, is drawn by the current theme.

    python3 demo_writer.py [theme] [file]
    python3 demo_writer.py --build-app [DIR]     # macOS "RetroUI Writer.app"
"""

import html
import html.parser
import os
import re
import tkinter as tk
import tkinter.font as tkfont

import retroui as ru

SERIF = ("New York", "Times New Roman", "Times", "Georgia", "Liberation Serif",
         "DejaVu Serif", "serif")
SIZES = (9, 10, 12, 14, 18, 24)
STYLE_TAGS = ("b", "i", "bi", "u")
GENERATOR = "RetroUI Writer"

# app icon: a page and a pencil
ICON = ru.Icon.pixel_art([
    "KKKKKKKKKKK......",
    "KWWWWWWWWWKK.....",
    "KWWWWWWWWWKWK....",
    "KWGGGGGGWWKKKK...",
    "KWWWWWWWWWWWWK...",
    "KWGGGGGGGGGGWK.K.",
    "KWWWWWWWWWWWWKKYK",
    "KWGGGGGGGGGGKYYK.",
    "KWWWWWWWWWWKYYK..",
    "KWGGGGGGGGKYYKK..",
    "KWWWWWWWWKYYKWK..",
    "KWGGGGGGKYYKGWK..",
    "KWWWWWWWKPKWWWK..",
    "KWGGGGGGKKWWWWK..",
    "KWWWWWWWWWWWWWK..",
    "KKKKKKKKKKKKKKK..",
], {"K": (0, 0, 0), "W": (255, 255, 255), "G": (120, 120, 120),
    "Y": (240, 200, 60), "P": (230, 150, 120)},
    plate=((235, 225, 200), (200, 185, 150)))
APP_OPTIONS = dict(name="RetroUI Writer", icon=ICON,
                   documents=[("HTML document", ["html", "htm"]),
                              ("Text document", ["txt"])])
NAV_KEYS = {"Left", "Right", "Up", "Down", "Home", "End", "Prior", "Next",
            "BackSpace", "Delete"}


def _family():
    have = {f.lower(): f for f in tkfont.families()}
    return next((have[f.lower()] for f in SERIF if f.lower() in have), "Times")


# --------------------------------------------------------------------------
# File formats
# --------------------------------------------------------------------------
class _Reader(html.parser.HTMLParser):
    """Turns (simple) HTML into [(text, bold, italic, underline)] runs."""

    BLOCKS = {"p", "div", "h1", "h2", "h3", "h4", "h5", "h6", "li", "tr", "blockquote", "pre"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.runs = []
        self.b = self.i = self.u = 0
        self.ours = False
        self.skip = 0
        self.in_body = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta" and a.get("name") == "generator" and a.get("content") == GENERATOR:
            self.ours = True
        elif tag in ("script", "style", "title", "head"):
            self.skip += 1
        elif tag in ("b", "strong") or tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self.b += 1
        elif tag in ("i", "em", "cite"):
            self.i += 1
        elif tag == "u":
            self.u += 1
        elif tag == "br":
            self.out("\n")
        elif tag == "li":
            self.newline()
            self.out("• ")

    def handle_startendtag(self, tag, attrs):
        if tag == "br":
            self.out("\n")
        else:
            self.handle_starttag(tag, attrs)

    def handle_endtag(self, tag):
        if tag in ("script", "style", "title", "head"):
            self.skip = max(0, self.skip - 1)
        elif tag in ("b", "strong") or tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self.b = max(0, self.b - 1)
        elif tag in ("i", "em", "cite"):
            self.i = max(0, self.i - 1)
        elif tag == "u":
            self.u = max(0, self.u - 1)
        if tag in self.BLOCKS:
            self.newline()

    def handle_data(self, data):
        if self.skip:
            return
        if self.ours:
            data = data.replace("\n", "")          # our newlines are <br>s
        else:
            data = re.sub(r"\s+", " ", data)
            if self.at_line_start():
                data = data.lstrip()
        self.out(data)

    def at_line_start(self):
        return not self.runs or self.runs[-1][0].endswith("\n")

    def newline(self):
        if not self.at_line_start():
            self.out("\n")

    def out(self, s):
        if not s:
            return
        st = (bool(self.b), bool(self.i), bool(self.u))
        if self.runs and self.runs[-1][1:] == st:
            self.runs[-1] = (self.runs[-1][0] + s,) + st
        else:
            self.runs.append((s,) + st)


def read_file(path):
    with open(path, "rb") as f:
        raw = f.read()
    try:
        text = raw.decode("utf-8")
    except UnicodeDecodeError:
        text = raw.decode("latin-1")
    if path.lower().endswith((".html", ".htm")) or text.lstrip()[:15].lower().startswith(
            ("<!doctype html", "<html")):
        r = _Reader()
        r.feed(text)
        r.close()
        runs = r.runs
        if runs and runs[-1][0].endswith("\n"):
            runs[-1] = (runs[-1][0][:-1],) + runs[-1][1:]
        return runs
    return [(text.replace("\r\n", "\n"), False, False, False)]


def write_html(path, runs, title):
    out = ['<!DOCTYPE html>\n<html><head><meta charset="utf-8">',
           '<meta name="generator" content="%s">' % GENERATOR,
           "<title>%s</title></head>" % html.escape(title),
           '<body style="font-family: serif; white-space: pre-wrap">']
    for text, b, i, u in runs:
        s = html.escape(text, quote=False).replace("\n", "<br>\n")
        if u:
            s = "<u>%s</u>" % s
        if i:
            s = "<i>%s</i>" % s
        if b:
            s = "<b>%s</b>" % s
        out.append(s)
    out.append("</body></html>\n")
    with open(path, "w", encoding="utf-8") as f:
        f.write("".join(out))


# --------------------------------------------------------------------------
# Document window
# --------------------------------------------------------------------------
class Document:
    count = 0
    docs = []

    def __init__(self, app, path=None, blank=False):
        self.app = app
        self.path = path
        self.typing = None          # (b, i, u) chosen with nothing selected
        self.style_dirty = False
        Document.count += 1
        self.untitled = "Untitled %d" % Document.count
        n = len(Document.docs)
        self.win = win = ru.RWindow(app, self.name(), size=(560, 440), menubar=True,
                                    pos=(70 + 26 * n, 60 + 26 * n), on_close=self.close)
        Document.docs.append(self)

        fam = _family()
        self.size = tk.IntVar(value=14)
        self.fonts = {k: tkfont.Font(family=fam, size=-14, weight=w, slant=s)
                      for k, w, s in (("", "normal", "roman"), ("b", "bold", "roman"),
                                      ("i", "normal", "italic"), ("bi", "bold", "italic"))}

        self.build_menus()

        # style bar --------------------------------------------------------
        bar = ru.RFrame(win.body)
        bar.pack(fill="x", padx=8, pady=(6, 4))
        self.vars = {k: tk.IntVar() for k in "biu"}
        for key, label in (("b", "Bold"), ("i", "Italic"), ("u", "Underline")):
            ru.RCheckbutton(bar, text=label, variable=self.vars[key],
                            command=lambda k=key: self.set_style(k, self.vars[k].get())
                            ).pack(side="left", padx=(0, 12))
        self.counter = tk.StringVar()
        ru.RLabel(bar, textvariable=self.counter, font_key="small").pack(side="right")
        ru.RSeparator(win.body).pack(fill="x")

        # page -----------------------------------------------------------------
        st = ru.ScrolledText(win.body, wrap="word", undo=True, autoseparators=True,
                             maxundo=-1, font=self.fonts[""], padx=14, pady=10,
                             spacing1=2, spacing3=2, width=60, height=20)
        st.pack(fill="both", expand=True)
        self.text = t = st.text
        t.tag_configure("b", font=self.fonts["b"])
        t.tag_configure("i", font=self.fonts["i"])
        t.tag_configure("bi", font=self.fonts["bi"])
        t.tag_configure("u", underline=True)
        t.tag_raise("sel")

        t.bind("<KeyPress>", self.on_key)
        t.bind("<ButtonPress-1>", lambda e: self.reset_typing(), add="+")
        t.bind("<ButtonRelease-1>", lambda e: self.refresh_soon(), add="+")
        t.bind("<<Selection>>", lambda e: self.refresh_soon(), add="+")
        t.bind("<<Modified>>", lambda e: self.refresh_soon(), add="+")
        # menu shortcuts work even while the text has the focus (and win over
        # the text widget's own emacs-style key bindings on X11)
        self.menubar.bind_accelerators(t)
        self.menubar.bind_accelerators(win)

        if path:
            self.load(path)
        elif blank:
            t.edit_reset()
            t.edit_modified(False)
        else:
            t.insert("1.0", "Welcome to RetroUI Writer.\n\n", ())
            self.insert_runs([
                ("Select some text and press ", False, False, False),
                ("Cmd+B", True, False, False), (" for bold, ", False, False, False),
                ("Cmd+I", False, True, False), (" for italic or ", False, False, False),
                ("Cmd+U", False, False, True),
                (" to underline it, or use the check boxes above.  Documents save as HTML, "
                 "so they keep their styling, and open in any web browser.\n", False, False, False)])
            t.edit_reset()
            t.edit_modified(False)
            self.style_dirty = False
        t.mark_set("insert", "end-1c")
        t.focus_set()
        self.refresh()

    # ---- menus ---------------------------------------------------------
    def build_menus(self):
        bar = self.menubar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Writer…", command=lambda: ru.about(
            "RetroUI Writer", version=ru.__version__,
            text="A small word processor built with RetroUI.\n\n"
                 "Save as .html to keep bold, italic and underline; .txt saves plain text.",
            parent=self.win))

        f = bar.add_menu("File")
        f.add_command("New", accelerator="Cmd+N", command=lambda: Document(self.app, blank=True))
        f.add_command("Open…", accelerator="Cmd+O", command=self.open)
        f.add_separator()
        f.add_command("Close", accelerator="Cmd+W", command=self.close)
        f.add_command("Save", accelerator="Cmd+S", command=self.save)
        f.add_command("Save As…", accelerator="Cmd+Shift+S", command=self.save_as)
        f.add_command("Revert", command=self.revert)
        f.add_separator()
        f.add_command("Quit", accelerator="Cmd+Q", command=quit_all)

        e = bar.add_menu("Edit")
        e.add_command("Undo", accelerator="Cmd+Z", command=lambda: self.edit("undo"))
        e.add_command("Redo", accelerator="Cmd+Shift+Z", command=lambda: self.edit("redo"))
        e.add_separator()
        e.add_command("Cut", accelerator="Cmd+X", command=lambda: self.virtual("<<Cut>>"))
        e.add_command("Copy", accelerator="Cmd+C", command=lambda: self.virtual("<<Copy>>"))
        e.add_command("Paste", accelerator="Cmd+V", command=lambda: self.virtual("<<Paste>>"))
        e.add_command("Clear", command=lambda: self.virtual("<<Clear>>"))
        e.add_separator()
        e.add_command("Select All", accelerator="Cmd+A", command=self.select_all)

        s = bar.add_menu("Style")
        s.add_command("Plain Text", accelerator="Cmd+T", command=self.plain)
        s.add_separator()
        s.add_command("Bold", accelerator="Cmd+B", command=lambda: self.toggle("b"))
        s.add_command("Italic", accelerator="Cmd+I", command=lambda: self.toggle("i"))
        s.add_command("Underline", accelerator="Cmd+U", command=lambda: self.toggle("u"))
        s.add_separator()
        s.add_command("Font…", accelerator="Cmd+Shift+T", command=self.choose_font)
        for n in SIZES:
            s.add_radiobutton("%d Point" % n, self.size, n, command=self.resize)

        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name, command=lambda n=name: ru.set_theme(n, save=True))

    # ---- naming ----------------------------------------------------------
    def name(self):
        return os.path.basename(self.path) if self.path else self.untitled

    def dirty(self):
        try:
            return bool(self.text.edit_modified()) or self.style_dirty
        except tk.TclError:
            return False

    def mark_clean(self):
        self.text.edit_modified(False)
        self.style_dirty = False

    # ---- styles ----------------------------------------------------------
    def style_at(self, index):
        tags = self.text.tag_names(index)
        bi = "bi" in tags
        return (bi or "b" in tags, bi or "i" in tags, "u" in tags)

    @staticmethod
    def tags_for(style):
        b, i, u = style
        tags = []
        if b and i:
            tags.append("bi")
        elif b:
            tags.append("b")
        elif i:
            tags.append("i")
        if u:
            tags.append("u")
        return tuple(tags)

    def current_style(self):
        """Style that newly typed text gets."""
        if self.typing is not None:
            return self.typing
        if self.text.compare("insert", "==", "1.0"):
            return self.style_at("1.0") if self.text.get("1.0") not in ("", "\n") else (
                False, False, False)
        return self.style_at("insert -1c")

    def restyle(self, start, end, change):
        """Apply ``change(style) -> style`` to every character in [start, end)."""
        t = self.text
        n = len(t.get(start, end))
        if not n:
            return
        styles = [change(self.style_at("%s + %d c" % (start, k))) for k in range(n)]
        for tag in STYLE_TAGS:
            t.tag_remove(tag, start, end)
        k = 0
        while k < n:
            j = k
            while j + 1 < n and styles[j + 1] == styles[k]:
                j += 1
            a, b = "%s + %d c" % (start, k), "%s + %d c" % (start, j + 1)
            for tag in self.tags_for(styles[k]):
                t.tag_add(tag, a, b)
            k = j + 1
        self.style_dirty = True

    def selection(self):
        r = self.text.tag_ranges("sel")
        return (str(r[0]), str(r[1])) if r else None

    def set_style(self, key, on):
        pos = "biu".index(key)
        sel = self.selection()
        if sel:
            def change(st):
                st = list(st)
                st[pos] = bool(on)
                return tuple(st)
            self.restyle(sel[0], sel[1], change)
        else:
            st = list(self.current_style())
            st[pos] = bool(on)
            self.typing = tuple(st)
        self.text.focus_set()
        self.refresh()

    def toggle(self, key):
        pos = "biu".index(key)
        sel = self.selection()
        if sel:
            n = len(self.text.get(*sel))
            all_on = all(self.style_at("%s + %d c" % (sel[0], k))[pos] for k in range(n))
            self.set_style(key, not all_on)
        else:
            self.set_style(key, not self.current_style()[pos])

    def plain(self):
        sel = self.selection()
        if sel:
            self.restyle(sel[0], sel[1], lambda st: (False, False, False))
        else:
            self.typing = (False, False, False)
        self.refresh()

    def resize(self):
        for f in self.fonts.values():
            f.configure(size=-self.size.get())

    def choose_font(self):
        """Pick the page's typeface and size in the theme's Font dialog."""
        cur = ru.FontSpec(self.fonts[""].actual("family"), self.size.get())
        spec = ru.ask_font(cur, parent=self.win, sample="The quick brown fox")
        if spec is None:
            return
        for f in self.fonts.values():
            f.configure(family=spec.family)
        self.size.set(spec.size)
        self.resize()

    # ---- typing ----------------------------------------------------------
    def reset_typing(self):
        self.typing = None

    def on_key(self, e):
        ch = e.char
        if e.keysym in NAV_KEYS:
            self.typing = None
            self.refresh_soon()
            return None
        if not ch or e.state & 0x0C:              # Control / Command / Alt chords
            return None
        if ch == "\r":
            ch = "\n"
        if not (ch >= " " or ch in "\n\t") or ch == "\x7f" or "" <= ch <= "":
            return None
        t = self.text
        style = self.current_style()
        sel = self.selection()
        if sel and t.compare(sel[0], "<=", "insert") and t.compare("insert", "<=", sel[1]):
            t.delete(*sel)
        t.insert("insert", ch, self.tags_for(style))
        t.see("insert")
        self.refresh_soon()
        return "break"

    def refresh_soon(self):
        if not getattr(self, "_refresh_pending", False):
            self._refresh_pending = True
            self.text.after_idle(self.refresh)

    def refresh(self):
        self._refresh_pending = False
        try:
            sel = self.selection()
            if sel:
                n = len(self.text.get(*sel))
                styles = [self.style_at("%s + %d c" % (sel[0], k)) for k in range(min(n, 2000))]
                st = tuple(all(s[p] for s in styles) for p in range(3))
            else:
                st = self.current_style()
            for key, on in zip("biu", st):
                if self.vars[key].get() != int(on):
                    self.vars[key].set(int(on))
            words = len(self.text.get("1.0", "end-1c").split())
            self.counter.set("%d word%s" % (words, "" if words == 1 else "s"))
        except tk.TclError:
            pass

    # ---- edit menu -------------------------------------------------------
    def edit(self, what):
        try:
            (self.text.edit_undo if what == "undo" else self.text.edit_redo)()
        except tk.TclError:
            pass
        self.refresh()

    def virtual(self, event):
        self.text.event_generate(event)
        self.refresh_soon()

    def select_all(self):
        self.text.tag_add("sel", "1.0", "end-1c")
        self.refresh()

    # ---- runs <-> text ----------------------------------------------------
    def runs(self):
        t, out = self.text, []
        text = t.get("1.0", "end-1c")
        for k, ch in enumerate(text):
            st = self.style_at("1.0 + %d c" % k)
            if out and out[-1][1:] == st:
                out[-1][0].append(ch)
            else:
                out.append(([ch],) + st)
        return [("".join(chars), b, i, u) for chars, b, i, u in out]

    def insert_runs(self, runs):
        for text, b, i, u in runs:
            self.text.insert("end-1c", text, self.tags_for((b, i, u)))

    # ---- files -------------------------------------------------------------
    def load(self, path):
        try:
            runs = read_file(path)
        except OSError as e:
            ru.alert("Couldn't open “%s”.\n\n%s" % (os.path.basename(path), e.strerror or e),
                     title="Open", icon="stop", parent=self.win)
            return False
        self.text.delete("1.0", "end")
        self.insert_runs(runs)
        self.text.edit_reset()
        self.path = path
        self.mark_clean()
        self.win.title(self.name())
        self.text.mark_set("insert", "1.0")
        self.text.see("insert")
        return True

    def open(self, path=None):
        path = path or ru.ask_open_filename(self.win, "Open Document", filetypes=[
            ("Documents", ".html .htm .txt"), ("HTML documents", ".html .htm"),
            ("Text documents", ".txt")])
        if not path:
            return
        # reuse this window if it's an untouched blank document
        if not self.path and not self.dirty() and self.text.get("1.0", "end-1c").startswith(
                "Welcome to RetroUI Writer"):
            self.load(path)
        else:
            Document(self.app, path)

    def write(self, path):
        try:
            if path.lower().endswith(".txt"):
                with open(path, "w", encoding="utf-8") as f:
                    f.write(self.text.get("1.0", "end-1c"))
            else:
                write_html(path, self.runs(), os.path.splitext(os.path.basename(path))[0])
        except OSError as e:
            ru.alert("Couldn't save “%s”.\n\n%s" % (os.path.basename(path), e.strerror or e),
                     title="Save", icon="stop", parent=self.win)
            return False
        self.path = path
        self.mark_clean()
        self.win.title(self.name())
        return True

    def save(self):
        return self.write(self.path) if self.path else self.save_as()

    def save_as(self):
        initial = self.path or os.path.join(os.path.expanduser("~"), self.untitled + ".html")
        path = ru.ask_save_filename(self.win, "Save Document", initial=initial, filetypes=[
            ("HTML document", ".html .htm"), ("Text document", ".txt")])
        return self.write(path) if path else False

    def revert(self):
        if self.path and ru.confirm("Discard your changes to “%s”?" % self.name(),
                                    title="Revert", yes="Revert", parent=self.win):
            self.load(self.path)

    def close(self):
        """Close the window, offering to save first.  Returns False if cancelled."""
        if self.dirty():
            ans = ru.alert("Save changes to “%s” before closing?" % self.name(),
                           ("Don't Save", "Cancel", "Save"), title="Close",
                           icon="caution", default=2, cancel=1, parent=self.win)
            if ans == "Cancel" or (ans == "Save" and not self.save()):
                return False
        if self in Document.docs:
            Document.docs.remove(self)
        self.win.destroy()
        return True


def quit_all():
    for doc in list(reversed(Document.docs)):
        if not doc.close():
            return
    ru.get_app().quit()


def main(theme=None, path=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("system6"), icon=ICON)
    Document(app, os.path.abspath(path) if path else None)

    def open_files(paths):       # dropped on the Dock icon / opened in Finder
        for p in paths:
            if Document.docs:
                Document.docs[-1].open(p)
            else:
                Document(app, p)
    app.on_open_files(open_files)
    app.mainloop()


if __name__ == "__main__":
    import sys
    args = sys.argv[1:]
    if ru.handle_app_args(args, __file__, **APP_OPTIONS):
        sys.exit()
    themes = {n for n, _ in ru.available_themes()}
    th = args.pop(0) if args and args[0] in themes else None
    main(th, args[0] if args else None)
