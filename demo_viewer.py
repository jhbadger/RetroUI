#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = [
#     "pymupdf<2",   # PDFs (1.x: 2.x adds ~100 MB of layout-AI extras)
#     "pillow",      # JPEG, WebP, BMP, TIFF and rotation
# ]
# ///
"""RetroUI demo: an image and PDF viewer.

Opens pictures and PDF documents in a themed window: zoom in and out, actual
size, fit to window, rotate, drag the picture to pan, and step through the
other pictures in the same folder (or through the pages of a PDF).  PDFs can
also be searched.  "Get Info" shows the size and format of what you are
looking at.

    uv run demo_viewer.py [theme] [file]
    uv run demo_viewer.py --build-app [DIR]     # macOS "RetroUI Viewer.app"

``uv run`` reads the script header above and installs PyMuPDF, which draws
the PDF pages, and Pillow, which reads JPEG, WebP, BMP, TIFF and friends and
makes rotating possible.  Plain ``python3 demo_viewer.py`` works too, using
only the standard library: then it shows PNG, GIF and PPM pictures (Tk reads
those itself) and offers no rotation or PDFs.

Keys: + and - zoom, 0 is actual size, 9 fits the window; Left and Right move
to the previous and next file; Page Up and Page Down turn the pages of a PDF;
the arrow keys Up and Down scroll; Cmd/Ctrl and the mouse wheel zoom.
"""

import math
import os
import re
import sys
import tkinter as tk
from fractions import Fraction

import retroui as ru

try:                                    # optional: more picture formats, rotation
    from PIL import Image as _PILImage, ImageOps as _PILOps, ImageTk as _PILImageTk
except Exception:                       # noqa: BLE001
    _PILImage = None

try:                                    # optional: PDF documents
    import pymupdf as fitz
except Exception:                       # noqa: BLE001
    try:
        import fitz
        fitz.open                       # not the unrelated "fitz" package
    except Exception:                   # noqa: BLE001
        fitz = None

# app icon: a landscape picture in a frame
ICON = ru.Icon.pixel_art([
    "................",
    ".KKKKKKKKKKKKKK.",
    ".KWWWWWWWWWWWWK.",
    ".KWBBBBBBBBBBWK.",
    ".KWBBBBYYBBBBWK.",
    ".KWBBBBYYBBBBWK.",
    ".KWBBBBBBBBGBWK.",
    ".KWBBBGBBBGGGWK.",
    ".KWBBGGGBGGGGWK.",
    ".KWBGGGGGGGGGWK.",
    ".KWBGGGGGGGGGWK.",
    ".KWWWWWWWWWWWWK.",
    ".KKKKKKKKKKKKKK.",
    "................",
    "................",
    "................",
], {"K": (0, 0, 0), "W": (245, 245, 240), "B": (120, 180, 235), "G": (70, 160, 80),
    "Y": (250, 220, 70)},
    plate=((225, 225, 230), (160, 160, 175)))
APP_OPTIONS = dict(name="RetroUI Viewer", icon=ICON,
                   documents=[("Picture", ["png", "gif", "jpg", "jpeg", "webp", "bmp", "tif", "tiff"]),
                              ("PDF document", ["pdf"])])

NATIVE_EXTS = (".png", ".gif", ".ppm", ".pgm")          # Tk reads these itself
PILLOW_EXTS = (".jpg", ".jpeg", ".jpe", ".webp", ".bmp", ".tif", ".tiff", ".ico")
PDF_EXTS = (".pdf",)
ZOOMS = (0.05, 0.1, 0.17, 0.25, 0.33, 0.5, 0.67, 0.75, 1.0, 1.25, 1.5, 2.0, 3.0, 4.0, 6.0, 8.0, 16.0)
MAX_PIXELS = 48_000_000                 # never build a bigger picture than this
PDF_DPI_SCALE = 96 / 72                 # a PDF page at "100%" is as big as on a 96 dpi screen


class ViewerError(Exception):
    """Something the user should be told about (shown in an alert)."""


# --------------------------------------------------------------------------
# Files (no Tk here, so it can be tested on its own)
# --------------------------------------------------------------------------
def pillow_available():
    return _PILImage is not None


def pdf_available():
    return fitz is not None


def image_exts():
    """Extensions of the pictures that can be shown here."""
    return NATIVE_EXTS + (PILLOW_EXTS if pillow_available() else ())


def kind(path):
    """'pdf', 'image' or None, from the file name alone."""
    ext = os.path.splitext(path)[1].lower()
    if ext in PDF_EXTS:
        return "pdf"
    if ext in NATIVE_EXTS + PILLOW_EXTS:
        return "image"
    return None


def viewable(path):
    """True if this program can show the file (given what is installed)."""
    ext = os.path.splitext(path)[1].lower()
    return ext in image_exts() or (ext in PDF_EXTS and pdf_available())


def natural_key(name):
    """Sort key putting 'pic2' before 'pic10'."""
    return [int(p) if p.isdigit() else p.lower() for p in re.split(r"(\d+)", name)]


def sibling_files(path):
    """The viewable files in ``path``'s folder, in natural order."""
    folder = os.path.dirname(os.path.abspath(path))
    try:
        names = os.listdir(folder)
    except OSError:
        return [os.path.abspath(path)]
    found = [os.path.join(folder, n) for n in names
             if not n.startswith(".") and viewable(os.path.join(folder, n))
             and os.path.isfile(os.path.join(folder, n))]
    found.sort(key=lambda p: natural_key(os.path.basename(p)))
    return found


def neighbor(files, path, step):
    """The file ``step`` places from ``path`` in ``files`` (wrapping round), or None."""
    if not files:
        return None
    path = os.path.abspath(path)
    try:
        i = files.index(path)
    except ValueError:
        return files[0] if step > 0 else files[-1]
    return files[(i + step) % len(files)]


def format_bytes(n):
    n = float(n)
    for unit in ("bytes", "KB", "MB", "GB"):
        if n < 1024 or unit == "GB":
            if unit == "bytes":
                return "%d bytes" % n
            return ("%.1f %s" % (n, unit)).replace(".0 ", " ")
        n /= 1024.0


# --------------------------------------------------------------------------
# Zoom and layout arithmetic
# --------------------------------------------------------------------------
def rotated_size(w, h, rot):
    """Size of a ``w`` x ``h`` picture turned by ``rot`` degrees (a multiple of 90)."""
    return (h, w) if rot % 180 else (w, h)


def fit_scale(w, h, view_w, view_h, shrink_only=False):
    """The scale at which ``w`` x ``h`` just fits a view (never enlarging if ``shrink_only``)."""
    if w <= 0 or h <= 0:
        return 1.0
    s = min(max(1, view_w) / w, max(1, view_h) / h)
    return min(1.0, s) if shrink_only else s


def next_zoom(scale, step):
    """The next stop on the zoom ladder above (step > 0) or below (step < 0) ``scale``."""
    if step > 0:
        for z in ZOOMS:
            if z > scale * 1.001:
                return z
        return ZOOMS[-1]
    for z in reversed(ZOOMS):
        if z < scale / 1.001:
            return z
    return ZOOMS[0]


def max_scale(w, h):
    """The largest scale at which a ``w`` x ``h`` page stays under MAX_PIXELS."""
    return math.sqrt(MAX_PIXELS / max(1, w * h))


def rational(scale, max_den=8):
    """``scale`` as (numerator, denominator) for Tk's integer zoom / subsample."""
    f = Fraction(scale).limit_denominator(max_den)
    if f <= 0:
        f = Fraction(1, max_den)
    return f.numerator, f.denominator


class ViewState:
    """What is being looked at and how: file, page, zoom (None = fit), rotation.

    Knows nothing about Tk; ``size`` is the unrotated size of the current page
    in pixels (for a PDF, at 96 dpi).
    """

    def __init__(self, shrink_only=True):
        self.path = None
        self.kind = None
        self.pages = 1
        self.page = 1
        self.size = (1, 1)
        self.rot = 0
        self.zoom = None                # None: fit the window
        self.shrink_only = shrink_only  # fit never enlarges a picture (a PDF page it does)

    def open(self, path, kind_, pages, size):
        self.path, self.kind, self.pages, self.size = path, kind_, pages, size
        self.page, self.rot, self.zoom = 1, 0, None
        self.shrink_only = kind_ == "image"

    def shown_size(self):
        return rotated_size(*self.size, self.rot)

    def scale(self, view_w, view_h):
        """The scale actually used, given the size of the window area."""
        w, h = self.shown_size()
        s = fit_scale(w, h, view_w, view_h, self.shrink_only) if self.zoom is None else self.zoom
        return max(0.01, min(s, max_scale(w, h)))

    def zoom_step(self, step, view_w, view_h):
        self.zoom = next_zoom(self.scale(view_w, view_h), step)

    def actual_size(self):
        self.zoom = 1.0

    def fit(self):
        self.zoom = None

    def rotate(self, quarter_turns):
        self.rot = (self.rot + 90 * quarter_turns) % 360

    def goto(self, n):
        n = max(1, min(self.pages, int(n)))
        changed = n != self.page
        self.page = n
        return changed

    def turn(self, d):
        return self.goto(self.page + d)

    def percent(self, view_w, view_h):
        """Zoom as shown to the user; 100% is actual size (a PDF page at 96 dpi)."""
        return int(round(self.scale(view_w, view_h) * 100))


def status_text(state, view_w, view_h, index=None, total=None):
    """One line for the status bar."""
    if state.path is None:
        return "No file open"
    parts = []
    if total and total > 1:
        parts.append("%d of %d" % (index, total))
    parts.append(os.path.basename(state.path))
    if state.pages > 1:
        parts.append("page %d of %d" % (state.page, state.pages))
    w, h = state.size
    if state.kind == "image":
        parts.append("%d × %d" % (w, h))
    parts.append("%d%%" % state.percent(view_w, view_h) + (" (fit)" if state.zoom is None else ""))
    if state.rot:
        parts.append("rotated %d°" % state.rot)
    return "  •  ".join(parts)


# --------------------------------------------------------------------------
# Documents: each gives a page count, page sizes, and renders a Tk image
# --------------------------------------------------------------------------
class ImageDoc:
    """A picture file.  Pillow (if installed) does everything; without it Tk
    reads PNG / GIF / PPM itself and can zoom, but not rotate."""

    kind = "image"
    pages = 1

    def __init__(self, path, master=None):
        self.path = path
        self.master = master
        ext = os.path.splitext(path)[1].lower()
        self.pil = None
        self.native = None
        if _PILImage is not None:
            try:
                im = _PILImage.open(path)
                im.load()
                try:
                    im = _PILOps.exif_transpose(im)      # phone photos: stand up straight
                except Exception:                        # noqa: BLE001
                    pass
                self.pil = im.convert("RGBA" if "A" in im.getbands() or "transparency" in im.info
                                      else "RGB")
            except Exception as e:                       # noqa: BLE001
                if ext not in NATIVE_EXTS:
                    raise ViewerError("This picture can't be read.\n\n%s" % e)
        if self.pil is None:
            if ext not in NATIVE_EXTS:
                raise ViewerError(
                    "Pictures of this kind need Pillow.\n\nRun the viewer with "
                    "“uv run demo_viewer.py” or install Pillow (pip install pillow).")
            try:
                self.native = tk.PhotoImage(master=master, file=path)
            except tk.TclError as e:
                raise ViewerError("This picture can't be read.\n\n%s" % e)

    can_rotate = property(lambda self: self.pil is not None)

    def page_size(self, page=1):
        if self.pil is not None:
            return self.pil.size
        return self.native.width(), self.native.height()

    def render(self, page, scale, rot):
        if self.pil is not None:
            im = self.pil
            if rot:
                im = im.transpose({90: _PILImage.Transpose.ROTATE_270,
                                   180: _PILImage.Transpose.ROTATE_180,
                                   270: _PILImage.Transpose.ROTATE_90}[rot % 360])
            w, h = max(1, round(im.width * scale)), max(1, round(im.height * scale))
            if (w, h) != im.size:
                # crisp pixels when magnifying, smooth when shrinking
                method = (_PILImage.Resampling.NEAREST if scale >= 3
                          else _PILImage.Resampling.BICUBIC if scale >= 1
                          else _PILImage.Resampling.LANCZOS)
                im = im.resize((w, h), method)
            return _PILImageTk.PhotoImage(im, master=self.master)
        n, d = rational(scale)
        img = self.native
        if n != 1:
            img = img.zoom(n, n)
        if d != 1:
            img = img.subsample(d, d)
        return img

    def close(self):
        self.pil = self.native = None


class PdfDoc:
    """A PDF, drawn a page at a time by PyMuPDF."""

    kind = "pdf"
    can_rotate = True

    def __init__(self, path, master=None):
        if fitz is None:
            raise ViewerError(
                "PDFs need PyMuPDF.\n\nRun the viewer with “uv run demo_viewer.py” "
                "or install it (pip install “pymupdf<2”).")
        self.path = path
        self.master = master
        try:
            self.doc = fitz.open(path)
        except Exception as e:                           # noqa: BLE001
            raise ViewerError("This PDF can't be opened.\n\n%s" % e)
        if self.doc.needs_pass:
            self.doc.close()
            raise ViewerError("This PDF is password-protected.")
        self.pages = len(self.doc)
        if not self.pages:
            self.doc.close()
            raise ViewerError("This PDF has no pages.")

    def page_size(self, page=1):
        r = self.doc[page - 1].rect
        return max(1, round(r.width * PDF_DPI_SCALE)), max(1, round(r.height * PDF_DPI_SCALE))

    def render(self, page, scale, rot):
        k = scale * PDF_DPI_SCALE
        mat = fitz.Matrix(k, k).prerotate(rot)
        pix = self.doc[page - 1].get_pixmap(matrix=mat, alpha=False)
        return tk.PhotoImage(master=self.master, data=pix.tobytes("ppm"))

    def find(self, text, start_page):
        """Number of the next page from ``start_page`` that contains ``text`` (or None)."""
        text = text.lower()
        for k in range(self.pages):
            i = (start_page - 1 + k) % self.pages
            if text in self.doc[i].get_text().lower():
                return i + 1
        return None

    def info(self):
        try:
            return dict((k, v) for k, v in (self.doc.metadata or {}).items() if v)
        except Exception:                                # noqa: BLE001
            return {}

    def close(self):
        try:
            self.doc.close()
        except Exception:                                # noqa: BLE001
            pass


def open_document(path, master=None):
    """The document for ``path``; raises ViewerError with a message for the user."""
    k = kind(path)
    if not os.path.isfile(path):
        raise ViewerError("“%s” can't be found." % os.path.basename(path))
    if k == "pdf":
        return PdfDoc(path, master)
    if k == "image":
        return ImageDoc(path, master)
    raise ViewerError("“%s” isn't a picture or a PDF this viewer knows." %
                      os.path.basename(path))


# --------------------------------------------------------------------------
# The window
# --------------------------------------------------------------------------
class ViewerWindow:
    docs = []

    def __init__(self, app, path=None):
        self.app = app
        self.doc = None
        self.photo = None
        self.state = ViewState()
        self.files = []
        self._pending = None
        self._pan = False
        self._last_find = ""
        n = len(ViewerWindow.docs)
        self.win = win = ru.RWindow(app, "RetroUI Viewer", size=(640, 480), menubar=True,
                                    pos=(60 + 26 * n, 50 + 26 * n), on_close=self.close)
        ViewerWindow.docs.append(self)
        self.build_menus()

        bar = ru.RFrame(win.body)
        bar.pack(fill="x", padx=6, pady=(5, 4))
        for text, cmd in (("◀", lambda: self.step_file(-1)), ("▶", lambda: self.step_file(1))):
            ru.RButton(bar, text=text, command=cmd, min_width=30).pack(side="left", padx=(0, 4))
        ru.RButton(bar, text="−", command=lambda: self.zoom(-1), min_width=30).pack(side="left", padx=(10, 4))
        ru.RButton(bar, text="+", command=lambda: self.zoom(1), min_width=30).pack(side="left", padx=(0, 4))
        ru.RButton(bar, text="1:1", command=self.actual_size, min_width=34).pack(side="left", padx=(0, 4))
        ru.RButton(bar, text="Fit", command=self.fit, min_width=34).pack(side="left", padx=(0, 4))
        ru.RButton(bar, text="↻", command=lambda: self.rotate(1), min_width=30).pack(side="left", padx=(10, 0))
        self.page_bar = ru.RFrame(bar)
        ru.RButton(self.page_bar, text="Prev", command=lambda: self.turn(-1), min_width=40).pack(side="left", padx=(0, 4))
        self.page_var = tk.StringVar()
        ru.RLabel(self.page_bar, textvariable=self.page_var, font_key="small", width=11).pack(side="left")
        ru.RButton(self.page_bar, text="Next", command=lambda: self.turn(1), min_width=40).pack(side="left", padx=(4, 0))
        self.page_bar.pack(side="right")
        ru.RSeparator(win.body).pack(fill="x")

        area = ru.RFrame(win.body)
        area.pack(fill="both", expand=True)
        self.canvas = cv = tk.Canvas(area, highlightthickness=0, bd=0, width=400, height=300,
                                     cursor="fleur")
        self.vbar = ru.RScrollbar(area, "vertical", command=cv.yview, borders="l")
        self.hbar = ru.RScrollbar(area, "horizontal", command=cv.xview, borders="t")
        cv.configure(yscrollcommand=self.vbar.set, xscrollcommand=self.hbar.set)
        cv.grid(row=0, column=0, sticky="nsew")
        self.vbar.grid(row=0, column=1, sticky="ns")
        self.hbar.grid(row=1, column=0, sticky="ew")
        ru.RFrame(area).grid(row=1, column=1, sticky="nsew")
        area.grid_rowconfigure(0, weight=1)
        area.grid_columnconfigure(0, weight=1)

        ru.RSeparator(win.body).pack(fill="x")
        self.status = tk.StringVar()
        ru.RLabel(win.body, textvariable=self.status, font_key="small", anchor="w").pack(
            fill="x", padx=8, pady=3)

        self.item = cv.create_image(0, 0, anchor="center")
        ru.attach(self)
        self.apply_theme(ru.get_theme())
        self.bind_keys()
        self.menubar.bind_accelerators(win)
        self.menubar.bind_accelerators(cv)
        cv.bind("<Configure>", self.resized)

        if not (path and self.load(path)):
            self.show_empty()
        cv.focus_set()

    # ---- menus and keys -------------------------------------------------------------
    @property
    def menubar(self):
        return self.win.menubar

    def build_menus(self):
        bar = self.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About RetroUI Viewer…", command=lambda: ru.about(
            "RetroUI Viewer", version=ru.__version__,
            text="A RetroUI demo: shows pictures and PDF documents.", icon=ICON, parent=self.win))
        f = bar.add_menu("File")
        f.add_command("Open…", accelerator="Cmd+O", command=self.open)
        f.add_command("Get Info", accelerator="Cmd+I", command=self.get_info)
        f.add_separator()
        f.add_command("Previous File", command=lambda: self.step_file(-1))
        f.add_command("Next File", command=lambda: self.step_file(1))
        f.add_separator()
        f.add_command("Close Window", accelerator="Cmd+W", command=self.close)
        f.add_command("Quit", accelerator="Cmd+Q", command=quit_all)
        v = bar.add_menu("View")
        v.add_command("Zoom In", accelerator="Cmd+=", command=lambda: self.zoom(1))
        v.add_command("Zoom Out", accelerator="Cmd+-", command=lambda: self.zoom(-1))
        v.add_command("Actual Size", accelerator="Cmd+0", command=self.actual_size)
        v.add_command("Fit in Window", accelerator="Cmd+9", command=self.fit)
        v.add_separator()
        v.add_command("Rotate Right", accelerator="Cmd+R", command=lambda: self.rotate(1))
        v.add_command("Rotate Left", accelerator="Cmd+Shift+R", command=lambda: self.rotate(-1))
        g = bar.add_menu("Go")
        g.add_command("Next Page", command=lambda: self.turn(1))
        g.add_command("Previous Page", command=lambda: self.turn(-1))
        g.add_command("First Page", command=lambda: self.goto(1))
        g.add_command("Last Page", command=lambda: self.goto(self.state.pages))
        g.add_command("Go to Page…", accelerator="Cmd+G", command=self.go_to_page)
        g.add_separator()
        g.add_command("Find in PDF…", accelerator="Cmd+F", command=self.find)
        g.add_command("Find Again", accelerator="Cmd+Shift+G", command=lambda: self.find(again=True))
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))

    def bind_keys(self):
        for w in (self.win, self.canvas):
            w.bind("<Left>", lambda e: self.step_file(-1))
            w.bind("<Right>", lambda e: self.step_file(1))
            w.bind("<Prior>", lambda e: self.turn(-1))
            w.bind("<Next>", lambda e: self.turn(1))
            w.bind("<Home>", lambda e: self.goto(1))
            w.bind("<End>", lambda e: self.goto(self.state.pages))
            w.bind("<Up>", lambda e: self.canvas.yview_scroll(-1, "units"))
            w.bind("<Down>", lambda e: self.canvas.yview_scroll(1, "units"))
            w.bind("<plus>", lambda e: self.zoom(1))
            w.bind("<equal>", lambda e: self.zoom(1))
            w.bind("<minus>", lambda e: self.zoom(-1))
            w.bind("<0>", lambda e: self.actual_size())
            w.bind("<9>", lambda e: self.fit())
            w.bind("<Escape>", lambda e: self.close())
        cv = self.canvas
        cv.bind("<ButtonPress-1>", self.pan_start)
        cv.bind("<B1-Motion>", self.pan_move)
        cv.bind("<ButtonRelease-1>", lambda e: None)
        cv.bind("<Double-Button-1>", lambda e: self.toggle_fit())
        cv.bind("<MouseWheel>", self.wheel)
        cv.bind("<Shift-MouseWheel>", lambda e: cv.xview_scroll(-1 if e.delta > 0 else 1, "units"))
        cv.bind("<Button-4>", lambda e: self.wheel(e, 1))
        cv.bind("<Button-5>", lambda e: self.wheel(e, -1))

    def wheel(self, e, delta=None):
        delta = e.delta if delta is None else delta
        if e.state & 0x4 or e.state & 0x8:                 # Control or Command: zoom
            self.zoom(1 if delta > 0 else -1)
        else:
            self.canvas.yview_scroll(-1 if delta > 0 else 1, "units")

    def pan_start(self, e):
        self.canvas.focus_set()
        self.canvas.scan_mark(e.x, e.y)

    def pan_move(self, e):
        self.canvas.scan_dragto(e.x, e.y, gain=1)

    # ---- theme -----------------------------------------------------------------------
    def apply_theme(self, theme):
        # the picture sits on the theme's desktop colour, like a print on a table
        try:
            self.canvas.configure(bg=theme.colors["shade"])
        except tk.TclError:
            pass

    # ---- loading -----------------------------------------------------------------------
    def view_size(self):
        cv = self.canvas
        w, h = cv.winfo_width(), cv.winfo_height()
        if w < 20 or h < 20:                               # not laid out yet
            w, h = int(cv.cget("width")), int(cv.cget("height"))
        return w, h

    def name(self):
        return os.path.basename(self.state.path) if self.state.path else "RetroUI Viewer"

    def load(self, path):
        path = os.path.abspath(path)
        try:
            doc = open_document(path, self.canvas)
        except ViewerError as e:
            ru.alert(str(e), title="Open", icon="stop", parent=self.win)
            return False
        except (OSError, tk.TclError) as e:
            ru.alert("Couldn't open “%s”.\n\n%s" % (os.path.basename(path), e),
                     title="Open", icon="stop", parent=self.win)
            return False
        if self.doc is not None:
            self.doc.close()
        self.doc = doc
        self.state.open(path, doc.kind, doc.pages, doc.page_size(1))
        self.files = sibling_files(path)
        self.win.title(self.name())
        self.show()
        self.canvas.xview_moveto(0)
        self.canvas.yview_moveto(0)
        return True

    def open(self, path=None):
        path = path or ru.ask_open_filename(self.win, "Open", filetypes=[
            ("Pictures and PDFs", " ".join(image_exts() + (PDF_EXTS if pdf_available() else ()))),
            ("Pictures", " ".join(image_exts())),
            ("PDF documents", ".pdf")])
        if not path:
            return
        if self.doc is None:
            self.load(path)
        else:
            ViewerWindow(self.app, path)

    # ---- drawing ---------------------------------------------------------------------------
    def show_empty(self):
        self.canvas.itemconfigure(self.item, image="")
        self.photo = None
        self.page_bar.pack_forget()
        self.canvas.configure(scrollregion=(0, 0, 1, 1))
        self.status.set(status_text(self.state, 1, 1))

    def show(self):
        """Draw the current page at the current zoom and rotation."""
        if self.doc is None:
            return self.show_empty()
        st = self.state
        vw, vh = self.view_size()
        scale = st.scale(vw, vh)
        try:
            self.photo = self.doc.render(st.page, scale, st.rot)
        except Exception as e:                             # noqa: BLE001
            self.photo = None
            ru.alert("This can't be drawn.\n\n%s" % e, title="Viewer", icon="stop", parent=self.win)
            return
        self.canvas.itemconfigure(self.item, image=self.photo)
        self.place()
        if st.pages > 1:
            self.page_bar.pack(side="right")
            self.page_var.set("%d / %d" % (st.page, st.pages))
        else:
            self.page_bar.pack_forget()
        self.status.set(status_text(st, vw, vh, self.index(), len(self.files)))

    def place(self):
        """Centre the picture when it is smaller than the window; else let it scroll."""
        cv = self.canvas
        if self.photo is None:
            return
        iw, ih = self.photo.width(), self.photo.height()
        vw, vh = self.view_size()
        sw, sh = max(vw, iw), max(vh, ih)
        cv.coords(self.item, sw // 2, sh // 2)
        cv.configure(scrollregion=(0, 0, sw, sh))

    def index(self):
        try:
            return self.files.index(self.state.path) + 1
        except ValueError:
            return None

    def resized(self, e=None):
        """Re-fit (or just re-centre) after the window changes size."""
        if self.doc is None:
            return
        if self.state.zoom is None:
            if self._pending is None:
                self._pending = self.canvas.after(60, self.refit)
        else:
            self.place()

    def refit(self):
        self._pending = None
        try:
            self.show()
        except tk.TclError:
            pass

    # ---- commands ----------------------------------------------------------------------------
    def keep_view(self, change):
        """Run ``change`` (which alters zoom) and redraw, keeping the centre in view."""
        cv = self.canvas
        try:
            fx = (cv.canvasx(cv.winfo_width() / 2)) / max(1, self.photo.width() if self.photo else 1)
            fy = (cv.canvasy(cv.winfo_height() / 2)) / max(1, self.photo.height() if self.photo else 1)
        except tk.TclError:
            fx = fy = 0.5
        change()
        self.show()
        if self.photo is not None:
            sw = max(cv.winfo_width(), self.photo.width())
            sh = max(cv.winfo_height(), self.photo.height())
            cv.xview_moveto(max(0.0, (fx * self.photo.width() - cv.winfo_width() / 2) / sw)
                            if self.photo.width() > cv.winfo_width() else 0)
            cv.yview_moveto(max(0.0, (fy * self.photo.height() - cv.winfo_height() / 2) / sh)
                            if self.photo.height() > cv.winfo_height() else 0)

    def zoom(self, step):
        if self.doc is not None:
            vw, vh = self.view_size()
            self.keep_view(lambda: self.state.zoom_step(step, vw, vh))

    def actual_size(self):
        if self.doc is not None:
            self.keep_view(self.state.actual_size)

    def fit(self):
        if self.doc is not None:
            self.keep_view(self.state.fit)

    def toggle_fit(self):
        if self.state.zoom is None:
            self.actual_size()
        else:
            self.fit()

    def rotate(self, quarter_turns):
        if self.doc is None:
            return
        if not self.doc.can_rotate:
            ru.alert("Rotating pictures needs Pillow.\n\nRun the viewer with "
                     "“uv run demo_viewer.py” or install Pillow.",
                     title="Rotate", icon="note", parent=self.win)
            return
        self.state.rotate(quarter_turns)
        self.show()
        self.canvas.xview_moveto(0)
        self.canvas.yview_moveto(0)

    def goto(self, n):
        if self.doc is not None and self.state.goto(n):
            self.state.size = self.doc.page_size(self.state.page)
            self.show()
            self.canvas.yview_moveto(0)

    def turn(self, d):
        if self.doc is not None and self.state.pages > 1:
            self.goto(self.state.page + d)

    def go_to_page(self):
        if self.doc is None or self.state.pages < 2:
            return
        ans = ru.ask_string("Go to page (1–%d):" % self.state.pages, title="Go to Page",
                            initial=str(self.state.page), parent=self.win)
        if ans and ans.strip().isdigit():
            self.goto(int(ans))

    def find(self, again=False):
        if self.doc is None or self.state.kind != "pdf":
            ru.alert("Find works in PDF documents.", title="Find", parent=self.win)
            return
        text = self._last_find
        if not again or not text:
            text = ru.ask_string("Find text:", title="Find", initial=text, parent=self.win)
        if not text:
            return
        self._last_find = text
        hit = self.doc.find(text, self.state.page + (1 if again else 0))
        if hit is None:
            ru.alert("“%s” wasn't found." % text, title="Find", parent=self.win)
        else:
            self.goto(hit)

    def step_file(self, d):
        if not self.state.path:
            return
        nxt = neighbor(self.files, self.state.path, d)
        if nxt and nxt != self.state.path:
            self.load(nxt)

    def get_info(self):
        st = self.state
        if self.doc is None:
            return
        lines = ["Name: %s" % os.path.basename(st.path), "Folder: %s" % os.path.dirname(st.path)]
        try:
            lines.append("Size: %s" % format_bytes(os.path.getsize(st.path)))
        except OSError:
            pass
        if st.kind == "image":
            lines.append("Pixels: %d × %d" % st.size)
        else:
            lines.append("Pages: %d" % st.pages)
            for k, v in self.doc.info().items():
                lines.append("%s: %s" % (k.capitalize(), v))
        ru.alert("\n".join(lines), title="Get Info", parent=self.win)

    # ---- closing ---------------------------------------------------------------------------
    def close(self):
        if self in ViewerWindow.docs:
            ViewerWindow.docs.remove(self)
        if self._pending is not None:
            try:
                self.canvas.after_cancel(self._pending)
            except tk.TclError:
                pass
        if self.doc is not None:
            self.doc.close()
            self.doc = None
        ru.detach(self)
        self.win.destroy()
        return True


def quit_all():
    for doc in list(reversed(ViewerWindow.docs)):
        doc.close()
    ru.get_app().quit()


def main(theme=None, path=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("platinum"), icon=ICON)
    ViewerWindow(app, os.path.abspath(path) if path else None)

    def open_files(paths):       # dropped on the Dock icon / opened in Finder
        for p in paths:
            if ViewerWindow.docs:
                ViewerWindow.docs[-1].open(p)
            else:
                ViewerWindow(app, p)
    app.on_open_files(open_files)
    app.mainloop()


if __name__ == "__main__":
    args = sys.argv[1:]
    if ru.handle_app_args(args, __file__, **APP_OPTIONS):
        sys.exit()
    themes = {n for n, _ in ru.available_themes()}
    th = args.pop(0) if args and args[0] in themes else None
    main(th, args[0] if args else None)
