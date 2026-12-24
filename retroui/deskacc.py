"""Desk accessories shared by the drawing and writing programs.

* The picture clipboard: ``copy_item`` / ``paste_item``.  Pictures can't go on
  the system clipboard through Tk, so they are kept in a small file and a
  marker goes on the clipboard; copying anything else, in any program, makes
  the marker (and so the picture) stale.  Text uses the system clipboard as is.
* ``ScrapbookWindow``: pictures and text kept for good, shared by every program.
* ``ClipboardWindow``: shows what Paste would paste.
* ``KeyCapsWindow``: which key types which character.
* ``print_pages``: hands finished pages to the system's own viewer to print.

An item is a dict: ``{"kind": "text", "text": ...}`` or ``{"kind": "picture",
"bits": ..., "mask": ..., "mode": "marquee" or "lasso"}`` (see
``Bits.to_json``), to which Drafting adds ``"objects"``, the shapes the
picture was drawn from.
"""

import os
import tempfile
import tkinter as tk
import uuid

from .bits import FONT_SIZES, FONTS, Bits, TextLayout, make_pdf
from .config import data_path, read_json, write_json
from .dialogs import alert
from .theme import attach, detach, get_theme
from .widgets import RFrame, RLabel, RScrollbar
from .windows import RWindow

CLIP_FILE, SCRAP_FILE = "clipboard.json", "scrapbook.json"


def show_bits(photo, bits, zoom=1, **kw):
    """Copy a Bits picture into a Tk PhotoImage."""
    w, h = bits.w * zoom, bits.h * zoom
    if (photo.width(), photo.height()) != (w, h):
        photo.configure(width=w, height=h)
    photo.tk.call(photo, "put", bits.to_pgm(zoom, **kw), "-format", "ppm")


# --------------------------------------------------------------------------
# Clipboard
# --------------------------------------------------------------------------
def picture_item(bits, mask=None, mode="marquee", **more):
    item = {"kind": "picture", "bits": bits.to_json(), "mode": mode,
            "mask": mask.to_json() if mask is not None else None}
    item.update(more)
    return item


def item_picture(item):
    """(bits, mask) of a picture item; a mask is always made up if missing."""
    bits = Bits.from_json(item["bits"])
    mask = Bits.from_json(item["mask"]) if item.get("mask") else Bits.solid(bits.w, bits.h)
    if (mask.w, mask.h) != (bits.w, bits.h):
        mask = Bits.solid(bits.w, bits.h)
    return bits, mask


def copy_item(widget, item):
    """Put ``item`` on the clipboard.  Returns True if it got there."""
    if item["kind"] == "text":
        text = item["text"]
    else:
        text = "[RetroUI picture %s]" % uuid.uuid4().hex[:8]
        if not write_json(data_path(CLIP_FILE), {"marker": text, "item": item}):
            return False
    widget.clipboard_clear()
    widget.clipboard_append(text)
    return True


def paste_item(widget):
    """What is on the clipboard, or None."""
    try:
        text = widget.clipboard_get()
    except tk.TclError:
        return None
    if text.startswith("[RetroUI picture "):
        d = read_json(data_path(CLIP_FILE), {})
        if isinstance(d, dict) and d.get("marker") == text and isinstance(d.get("item"), dict):
            return d["item"]
        return None
    return {"kind": "text", "text": text} if text else None


# --------------------------------------------------------------------------
# Scrapbook
# --------------------------------------------------------------------------
def load_scrapbook():
    items = read_json(data_path(SCRAP_FILE), [])
    if not isinstance(items, list):
        return []
    return [i for i in items if isinstance(i, dict) and i.get("kind") in ("text", "picture")]


def save_scrapbook(items):
    return write_json(data_path(SCRAP_FILE), items)


class _ItemView(tk.Canvas):
    """Shows one item, scaled down if it is too big."""

    def __init__(self, master, **kw):
        super().__init__(master, highlightthickness=0, bd=0, bg="white", **kw)
        self.photo = tk.PhotoImage(master=self, width=1, height=1)
        self.item = None
        self.bind("<Configure>", lambda e: self.show(self.item))

    def show(self, item):
        self.item = item
        self.delete("all")
        w, h = max(20, self.winfo_width()), max(20, self.winfo_height())
        if item is None:
            return
        if item["kind"] == "text":
            self.create_text(10, 8, text=item["text"][:2000], anchor="nw", width=w - 20,
                             fill="black", font=get_theme().font("text"))
            return
        try:
            bits, _ = item_picture(item)
        except (KeyError, TypeError, ValueError):
            return
        k = min((w - 8) / max(1, bits.w), (h - 8) / max(1, bits.h))
        if k < 1:
            bits = bits.scaled(bits.w * k, bits.h * k)
        show_bits(self.photo, bits)
        self.create_image(w // 2, h // 2, image=self.photo)


class ScrapbookWindow:
    """The Scrapbook.  Its own Edit menu cuts, copies and pastes whole items."""

    current = None

    @classmethod
    def open(cls, app, owner=None):
        if cls.current is not None and cls.current.win in app.windows:
            cls.current.reload()
            cls.current.win.activate()
        else:
            cls.current = cls(app, owner)
        return cls.current

    def __init__(self, app, owner=None):
        self.items, self.at = load_scrapbook(), 0
        self.win = win = RWindow(app, "Scrapbook", size=(380, 260), menubar=True, owner=owner,
                                 on_close=self.close)
        e = win.menubar.add_menu("Edit")
        e.add_command("Cut", self.cut, accelerator="Cmd+X")
        e.add_command("Copy", self.copy, accelerator="Cmd+C")
        e.add_command("Paste", self.paste, accelerator="Cmd+V")
        e.add_command("Clear", self.clear)
        win.menubar.bind_accelerators(win)
        foot = RFrame(win.body)
        foot.pack(side="bottom", fill="x", padx=8, pady=4)
        self.where, self.what = tk.StringVar(), tk.StringVar()
        RLabel(foot, textvariable=self.where).pack(side="left")
        RLabel(foot, textvariable=self.what).pack(side="right", padx=(0, 16))
        self.bar = RScrollbar(win.body, "horizontal", command=self.scroll)
        self.bar.pack(side="bottom", fill="x")
        self.view = _ItemView(win.body)
        self.view.pack(fill="both", expand=True)
        win.bind("<FocusIn>", lambda ev: self.reload() if ev.widget is win else None, add="+")
        win.bind("<Left>", lambda ev: self.go(self.at - 1))
        win.bind("<Right>", lambda ev: self.go(self.at + 1))
        win.bind("<BackSpace>", lambda ev: self.clear())
        self.go(0)

    def reload(self):
        fresh = load_scrapbook()
        if fresh != self.items:
            self.items = fresh
            self.go(self.at)

    def go(self, i):
        n = len(self.items)
        self.at = max(0, min(n - 1, i))
        self.where.set("%d / %d" % (self.at + 1, n) if n else "Empty Scrapbook")
        self.what.set(self.items[self.at]["kind"].upper() if n else "")
        self.view.show(self.items[self.at] if n else None)
        span = 1 / max(1, n)
        self.bar.set(self.at * span, (self.at + 1) * span)

    def scroll(self, what, amount, unit=None):
        if what == "moveto":
            self.go(int(round(float(amount) * len(self.items))))
        else:
            self.go(self.at + int(amount))

    def copy(self):
        return bool(self.items) and copy_item(self.win, self.items[self.at])

    def cut(self):
        if self.copy():
            self.clear()

    def clear(self):
        self.reload()
        if self.items:
            del self.items[self.at]
            save_scrapbook(self.items)
            self.go(self.at)

    def paste(self):
        self.reload()
        item = paste_item(self.win)
        if item:
            self.items.insert(self.at, item)
            if not save_scrapbook(self.items):
                alert("The Scrapbook file can't be written.", icon="stop", parent=self.win)
            self.go(self.at)

    def close(self):
        type(self).current = None
        self.win.destroy()


class ClipboardWindow:
    def __init__(self, app, owner=None):
        self.win = win = RWindow(app, "Clipboard", size=(360, 220), owner=owner)
        self.view = _ItemView(win.body)
        self.view.pack(fill="both", expand=True)
        win.bind("<FocusIn>", lambda e: self.refresh(), add="+")
        self.refresh()

    def refresh(self):
        self.view.show(paste_item(self.win))


# --------------------------------------------------------------------------
# Key Caps
# --------------------------------------------------------------------------
KEY_ROWS = {
    "": ("`1234567890-=", "qwertyuiop[]\\", "asdfghjkl;'", "zxcvbnm,./"),
    "s": ("~!@#$%^&*()_+", "QWERTYUIOP{}|", 'ASDFGHJKL:"', "ZXCVBNM<>?"),
    "o": ("`¡™£¢∞§¶•ªº–≠", "œ∑´®†¥¨ˆøπ“‘«", "åß∂ƒ©˙∆˚¬…æ", "Ω≈ç√∫˜µ≤≥÷"),
    "so": ("`⁄€‹›ﬁﬂ‡°·‚—±", "Œ„´‰ˇÁ¨ˆØ∏”’»", "ÅÍÎÏ˝ÓÔ\uf8ffÒÚÆ", "¸˛Ç◊ı˜Â¯˘¿"),
}


class KeyCapsWindow(tk.Canvas):
    """A keyboard showing what each key types, in any of the classic fonts,
    with Shift and Option held down on the real keyboard or clicked here."""

    KEY = 30

    def __init__(self, app, font="Chicago", owner=None):
        win = self.win = RWindow(app, "Key Caps", size=(15 * self.KEY + 16, 5 * self.KEY + 60),
                                 menubar=True, resizable=False, owner=owner)
        super().__init__(win.body, highlightthickness=0, bd=0)
        self.pack(fill="both", expand=True)
        self.shift = self.option = False
        self.typed = ""
        self.font = tk.StringVar(value=font)
        m = win.menubar.add_menu("Edit")
        m.add_command("Copy", self.copy, accelerator="Cmd+C")
        m.add_command("Clear", self.clear)
        m = win.menubar.add_menu("Font")
        for n in FONTS:
            m.add_radiobutton(n, self.font, n, command=self.redraw)
        win.menubar.bind_accelerators(win)
        self.photo = tk.PhotoImage(master=self, width=1, height=1)
        self.bind("<ButtonPress-1>", self.press)
        for key, attr in (("Shift_L", "shift"), ("Shift_R", "shift"), ("Option_L", "option"),
                          ("Option_R", "option"), ("Alt_L", "option"), ("Alt_R", "option")):
            for up in (0, 1):
                try:
                    win.bind("<%s-%s>" % ("KeyRelease" if up else "KeyPress", key),
                             lambda e, a=attr, on=not up: self.hold(a, on))
                except tk.TclError:           # a key this system has no name for
                    pass
        attach(self)
        self.apply_theme(get_theme())

    def destroy(self):
        detach(self)
        super().destroy()

    def apply_theme(self, theme):
        self.configure(bg="white")
        self.redraw()

    def hold(self, attr, on):
        setattr(self, attr, on)
        self.redraw()

    def keys(self):
        """[(x, y, w, h, what it types or does)]"""
        k, out = self.KEY, []
        rows = KEY_ROWS[("s" if self.shift else "") + ("o" if self.option else "")]
        for j, (row, off) in enumerate(zip(rows, (0, 1.5, 1.75, 2.25))):
            for i, c in enumerate(row):
                out.append((8 + int((off + i) * k), 44 + j * k, k, k, c))
        y = 44 + 3 * k
        out += [(8, y, int(2.25 * k), k, "Shift"), (8 + int(1.25 * k), y + k, int(1.5 * k), k, "Option"),
                (8 + int(2.75 * k), y + k, 7 * k, k, " ")]
        return out

    def redraw(self):
        k = self.KEY
        w, h = 15 * k + 16, 5 * k + 54
        page = Bits(w, h)
        box = lambda x, y, a, b, on=False: (
            page.fill(page.mask([(y + j, x, x + a) for j in range(b)])),
            on or page.fill(page.mask([(y + j, x + 1, x + a - 1) for j in range(1, b - 1)]), bytes(8)))
        box(8, 6, w - 16, 30)
        font = self.font.get()
        size = 18 if font == "Cairo" else 14
        t = TextLayout(self.typed, font, size)
        t.draw(page.copy(), 0, 0)
        t.draw(page, min(14, w - 24 - t.width), 21 - t.height // 2)
        for x, y, a, b, c in self.keys():
            held = (c == "Shift" and self.shift) or (c == "Option" and self.option)
            box(x, y, a + 1, b + 1, held)
            if len(c) > 1:
                t = TextLayout(c, "Geneva", 10)
            elif c == " ":
                continue
            else:
                t = TextLayout(c, font, size)
            if held:
                part = Bits(a - 1, b - 1)
                t.draw(part, (a - t.width) // 2, (b - t.height) // 2)
                page.blit(part.inverted(), x + 1, y + 1)
            else:
                t.draw(page, x + (a - t.width) // 2, y + (b - t.height) // 2)
        show_bits(self.photo, page)
        self.delete("all")
        self.create_image(0, 0, image=self.photo, anchor="nw")

    def press(self, e):
        for x, y, w, h, c in self.keys():
            if x <= e.x < x + w and y <= e.y < y + h:
                if len(c) > 1:
                    self.hold(c.lower(), not getattr(self, c.lower()))
                else:
                    self.typed += c
                    self.redraw()
                return

    def copy(self):
        if self.typed:
            copy_item(self, {"kind": "text", "text": self.typed})

    def clear(self):
        self.typed = ""
        self.redraw()


# --------------------------------------------------------------------------
# Menus and printing
# --------------------------------------------------------------------------
def add_accessories(menu, app, owner):
    """The desk accessories' entries in a program's Apple menu."""
    menu.add_separator()
    menu.add_command("Key Caps", lambda: KeyCapsWindow(app, owner=owner))
    menu.add_command("Scrapbook", lambda: ScrapbookWindow.open(app, owner))


def font_menus(bar, font, size, styles, changed, extra=None):
    """Font, FontSize and Style menus.  ``font`` and ``size`` are Tk
    variables, ``styles`` a dict of IntVars; ``extra(menu)`` adds to Style."""
    m = bar.add_menu("Font")
    for n in FONTS:
        m.add_radiobutton(n, font, n, command=changed)
    m = bar.add_menu("FontSize")
    for n in FONT_SIZES:
        m.add_radiobutton("%d point" % n, size, n, command=changed)
    m = bar.add_menu("Style")

    def plain():
        for v in styles.values():
            v.set(0)
        changed()
    m.add_command("Plain", plain)
    for k, v in styles.items():
        m.add_checkbutton(k.capitalize(), v, command=changed)
    if extra:
        m.add_separator()
        extra(m)
    return m


def print_pages(pages, name="Untitled", paper=(612, 792), parent=None):
    """Make a PDF of ``pages`` (see ``bits.make_pdf``) and show it in the
    system's viewer, from where it can be printed.  Returns its path."""
    from .shell import open_with_system
    safe = "".join(c if c.isalnum() or c in " -_" else "_" for c in name).strip() or "Untitled"
    path = os.path.join(tempfile.mkdtemp(prefix="retroui-print-"), safe + ".pdf")
    try:
        with open(path, "wb") as f:
            f.write(make_pdf(pages, paper))
        open_with_system(path)
    except OSError as e:
        alert("The printout couldn't be made.\n\n%s" % e, title="Print", icon="stop",
              parent=parent)
        return None
    return path

