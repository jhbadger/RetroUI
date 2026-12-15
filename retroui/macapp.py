"""App icons and macOS ``.app`` bundles for RetroUI programs.

An :class:`Icon` can come from a PNG/GIF file, an ``.icns`` file, PNG bytes,
a drawing function, or a small piece of pixel art::

    ICON = ru.Icon.pixel_art([
        "..KKKK..",
        ".KWWWWK.",
        ...
    ], {"K": (0, 0, 0), "W": (255, 255, 255)}, plate=(40, 90, 160))

    app = ru.RetroApp(icon=ICON)          # window / Dock icon while running

and :func:`build_app` wraps a script in a double-clickable macOS app with
that icon (Finder, Dock, Launchpad, Spotlight)::

    if ru.handle_app_args(sys.argv[1:], __file__, name="Writer", icon=ICON):
        sys.exit()                        # handled --build-app / --icon-png

or, for any script, from the command line::

    python3 -m retroui.macapp myapp.py --name "My App" --icon icon.png

Everything is standard library; ``.icns`` files are written directly (no
``iconutil``).  Resizing a PNG *file* uses Pillow if installed, else macOS's
``sips``.
"""

import base64
import math
import os
import plistlib
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import zlib

PIXEL_ART_MARGIN = 0.14        # inset of pixel art on its plate (fraction)
PLATE_RADIUS = 0.2             # corner radius of the plate (fraction)

# ICNS entry types holding PNG data, with the pixel size of each
ICNS_TYPES = [(b"icp4", 16), (b"icp5", 32), (b"ic11", 32), (b"ic12", 64),
              (b"ic07", 128), (b"ic13", 256), (b"ic08", 256),
              (b"ic14", 512), (b"ic09", 512), (b"ic10", 1024)]
PNG_SIG = b"\x89PNG\r\n\x1a\n"


# ----------------------------------------------------------------------------
# PNG / ICNS encoding
# ----------------------------------------------------------------------------
def encode_png(size, rgba_rows):
    """PNG bytes for a size x size image given as rows of RGBA bytes."""
    def chunk(tag, data):
        return (struct.pack(">I", len(data)) + tag + data +
                struct.pack(">I", zlib.crc32(tag + data) & 0xffffffff))
    raw = b"".join(b"\0" + bytes(r) for r in rgba_rows)
    return (PNG_SIG +
            chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)) +
            chunk(b"IDAT", zlib.compress(raw, 9)) +
            chunk(b"IEND", b""))


def png_size(data):
    """(width, height) of PNG bytes."""
    if data[:8] != PNG_SIG:
        raise ValueError("not a PNG")
    return struct.unpack(">II", data[16:24])


def render_sampler(sample, size, oversample=None):
    """PNG bytes of a drawing function rendered at size x size.

    ``sample(x, y)`` gets coordinates in the unit square (0..1, y down) and
    returns ``(r, g, b)``, ``(r, g, b, a)`` or None for transparent.
    """
    n = oversample or (4 if size <= 128 else 3 if size <= 256 else 2)
    rows = []
    offs = [(i + 0.5) / n for i in range(n)]
    for py in range(size):
        row = bytearray()
        for px in range(size):
            r = g = b = a = 0
            for oy in offs:
                y = (py + oy) / size
                for ox in offs:
                    c = sample((px + ox) / size, y)
                    if c is None:
                        continue
                    al = c[3] if len(c) > 3 else 255
                    r += c[0] * al
                    g += c[1] * al
                    b += c[2] * al
                    a += al
            if a:
                row += bytes((r // a, g // a, b // a, a // (n * n)))
            else:
                row += b"\0\0\0\0"
        rows.append(row)
    return encode_png(size, rows)


def make_icns(png_for_size):
    """``.icns`` bytes; ``png_for_size(size)`` returns PNG bytes."""
    pngs = {}
    body = b""
    for tag, size in ICNS_TYPES:
        if size not in pngs:
            pngs[size] = png_for_size(size)
        body += tag + struct.pack(">I", len(pngs[size]) + 8) + pngs[size]
    return b"icns" + struct.pack(">I", len(body) + 8) + body


def icns_pngs(data):
    """{size: PNG bytes} for the PNG entries of an ``.icns`` file."""
    out = {}
    pos = 8
    while pos + 8 <= len(data):
        tag, ln = data[pos:pos + 4], struct.unpack(">I", data[pos + 4:pos + 8])[0]
        if ln < 8:
            break
        body = data[pos + 8:pos + ln]
        if body[:8] == PNG_SIG:
            out.setdefault(png_size(body)[0], body)
        pos += ln
    return out


def resize_png(data, size):
    """Scale PNG bytes to size x size (Pillow, else macOS ``sips``)."""
    if png_size(data) == (size, size):
        return data
    try:
        from PIL import Image
        import io
        im = Image.open(io.BytesIO(data)).convert("RGBA")
        im = im.resize((size, size), Image.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, "PNG")
        return buf.getvalue()
    except ImportError:
        pass
    sips = shutil.which("sips")
    if not sips:
        raise RuntimeError("resizing a PNG needs Pillow or macOS's sips")
    with tempfile.TemporaryDirectory() as tmp:
        src, dst = os.path.join(tmp, "in.png"), os.path.join(tmp, "out.png")
        with open(src, "wb") as fh:
            fh.write(data)
        subprocess.run([sips, "-z", str(size), str(size), src, "--out", dst],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        with open(dst, "rb") as fh:
            return fh.read()


# ----------------------------------------------------------------------------
# Icon
# ----------------------------------------------------------------------------
def in_rounded_rect(x, y, x0, y0, x1, y1, r):
    """True inside the rounded rectangle (x0, y0)-(x1, y1), corner radius r."""
    if not (x0 <= x <= x1 and y0 <= y <= y1):
        return False
    cx = min(max(x, x0 + r), x1 - r)
    cy = min(max(y, y0 + r), y1 - r)
    return math.hypot(x - cx, y - cy) <= r


class Icon:
    """An application icon.

    ``source`` is a path (``.png``, ``.gif`` or ``.icns``), PNG bytes, or a
    drawing function ``f(x, y) -> (r, g, b[, a]) | None`` over the unit
    square.  See also :meth:`pixel_art`.
    """

    def __init__(self, source):
        self.source = source
        self._png_cache = {}

    def __repr__(self):
        return "Icon(%r)" % (self.source,)

    # -- constructors --------------------------------------------------------
    @classmethod
    def pixel_art(cls, rows, palette, plate=None, margin=PIXEL_ART_MARGIN,
                  radius=PLATE_RADIUS):
        """Icon from a grid of characters, each a colour key in ``palette``
        (``{char: (r, g, b[, a])}``); any other character is transparent.

        ``plate`` is the colour of a rounded square drawn behind the art (a
        pair of colours gives a top-to-bottom gradient); the art is inset by
        ``margin`` on it.  With no plate the art fills the whole icon.
        """
        h, w = len(rows), max(len(r) for r in rows)
        grid = [[palette.get(ch) for ch in row.ljust(w)] for row in rows]
        if plate is None:
            margin = 0.0
        span = 1.0 - 2 * margin
        cell = span / max(w, h)
        ox = margin + (span - cell * w) / 2
        oy = margin + (span - cell * h) / 2
        if plate is not None and isinstance(plate[0], (tuple, list)):
            top, bot = plate
        else:
            top = bot = plate

        def art(x, y):
            if x >= ox and y >= oy:
                col, row = int((x - ox) / cell), int((y - oy) / cell)
                if row < h and col < w:
                    return grid[row][col]
            return None

        def plate_rgb(y):
            return tuple(int(a + (b - a) * y) for a, b in zip(top, bot))

        def sample(x, y):
            c = art(x, y)
            if c is not None:
                return c
            if top is None or not in_rounded_rect(x, y, 0, 0, 1, 1, radius):
                return None
            return plate_rgb(y)

        def render(size):
            # one sample per pixel (crisp cells); only the plate's rounded
            # outline is antialiased, from its distance to the pixel centre
            rows = []
            for py in range(size):
                y = (py + 0.5) / size
                prgb = plate_rgb(y) if top is not None else None
                row = bytearray()
                for px in range(size):
                    x = (px + 0.5) / size
                    c = art(x, y)
                    if c is not None:
                        row += bytes(c[:3]) + bytes((c[3] if len(c) > 3 else 255,))
                        continue
                    if prgb is None:
                        row += b"\0\0\0\0"
                        continue
                    cx = min(max(x, radius), 1 - radius)
                    cy = min(max(y, radius), 1 - radius)
                    d = (radius - math.hypot(x - cx, y - cy)) * size + 0.5
                    al = 255 if d >= 1 else 0 if d <= 0 else int(255 * d)
                    row += bytes(prgb) + bytes((al,))
                rows.append(row)
            return encode_png(size, rows)

        icon = cls(sample)
        icon._render = render
        icon.grid = grid
        return icon

    # -- output --------------------------------------------------------------
    def _file_bytes(self):
        with open(self.source, "rb") as fh:
            return fh.read()

    def _is_path(self):
        return isinstance(self.source, (str, os.PathLike))

    def _ext(self):
        return os.path.splitext(str(self.source))[1].lower() if self._is_path() else ""

    def png(self, size):
        """PNG bytes of the icon at size x size pixels."""
        if size in self._png_cache:
            return self._png_cache[size]
        src = self.source
        if getattr(self, "_render", None):
            data = self._render(size)
        elif callable(src):
            data = render_sampler(src, size)
        elif isinstance(src, (bytes, bytearray)):
            data = resize_png(bytes(src), size)
        elif self._ext() == ".icns":
            pngs = icns_pngs(self._file_bytes())
            if not pngs:
                raise ValueError("%s has no PNG entries" % src)
            best = min((s for s in pngs if s >= size), default=max(pngs))
            data = resize_png(pngs[best], size)
        elif self._ext() == ".png":
            data = resize_png(self._file_bytes(), size)
        else:
            data = self._converted_png(size)
        self._png_cache[size] = data
        return data

    def _converted_png(self, size):
        """Any other image file (GIF, JPEG, ...) via Pillow or sips."""
        try:
            from PIL import Image
            import io
            buf = io.BytesIO()
            Image.open(self.source).convert("RGBA").save(buf, "PNG")
            return resize_png(buf.getvalue(), size)
        except ImportError:
            sips = shutil.which("sips")
            if not sips:
                raise RuntimeError("converting %s needs Pillow or sips" % self.source)
            with tempfile.TemporaryDirectory() as tmp:
                out = os.path.join(tmp, "icon.png")
                subprocess.run([sips, "-s", "format", "png", str(self.source), "--out", out],
                               check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                with open(out, "rb") as fh:
                    return resize_png(fh.read(), size)

    def icns(self):
        """``.icns`` bytes (an ``.icns`` source is passed through as is)."""
        if self._ext() == ".icns":
            return self._file_bytes()
        return make_icns(self.png)

    def photo(self, master=None, size=128):
        """A ``tk.PhotoImage`` of the icon (keep a reference to it!)."""
        import tkinter as tk
        data = base64.b64encode(self.png(size)).decode("ascii")
        return tk.PhotoImage(master=master, data=data, format="png")

    def save_png(self, path, size=512):
        with open(path, "wb") as fh:
            fh.write(self.png(size))
        return path

    def save_icns(self, path):
        with open(path, "wb") as fh:
            fh.write(self.icns())
        return path


def as_icon(icon):
    """Coerce a path, bytes, function or Icon to an Icon (None stays None)."""
    if icon is None or isinstance(icon, Icon):
        return icon
    return Icon(icon)


# The default RetroUI icon: a little document window on a slate plate.
_K, _W, _S, _B = (0, 0, 0), (255, 255, 255), (190, 190, 190), (40, 80, 170)
DEFAULT_ICON = Icon.pixel_art([
    "KKKKKKKKKKKKKKKK",
    "KBBBBBBBBBBBBBBK",
    "KBWWBBBBBBBBBBBK",
    "KBWWBBBBBBBBBBBK",
    "KBBBBBBBBBBBBBBK",
    "KKKKKKKKKKKKKKKK",
    "KWWWWWWWWWWWWWWK",
    "KWKKKWWWWWWWWWWK",
    "KWKWKWSSSSSSSWWK",
    "KWKKKWWWWWWWWWWK",
    "KWWWWWWWWWWWWWWK",
    "KWWWWWWKKKKKKKWK",
    "KWWWWWWKSSSSSKWK",
    "KWWWWWWKKKKKKKWK",
    "KWWWWWWWWWWWWWWK",
    "KKKKKKKKKKKKKKKK",
], {"K": _K, "W": _W, "S": _S, "B": _B},
    plate=((120, 132, 150), (70, 80, 98)))


# ----------------------------------------------------------------------------
# Runtime: the icon of a running Tk app
# ----------------------------------------------------------------------------
def running_in_bundle():
    """True when started from an app built by :func:`build_app`."""
    return bool(os.environ.get("RETROUI_APP_BUNDLE"))


def set_app_icon(root, icon, sizes=(256, 64, 32)):
    """Give a Tk app ``icon`` for its windows (and the Dock, on macOS).

    Inside a bundle built by :func:`build_app` the Dock already shows the
    bundle's icon, so on macOS nothing is done there.  Returns the images
    (kept on ``root`` too) or None.
    """
    import tkinter as tk
    icon = as_icon(icon)
    if icon is None:
        return None
    try:
        aqua = str(root.tk.call("tk", "windowingsystem")) == "aqua"
    except tk.TclError:
        aqua = False
    if aqua and running_in_bundle():
        return None
    try:
        images = [icon.photo(root, s) for s in (sizes[:1] if aqua else sizes)]
        root.iconphoto(True, *images)
    except (tk.TclError, OSError, ValueError, RuntimeError):
        return None
    root._retroui_icon = images
    return images


# ----------------------------------------------------------------------------
# Building a macOS .app
# ----------------------------------------------------------------------------
def uses_uv(script):
    """True if the script has an inline-metadata (PEP 723) ``script`` block."""
    try:
        with open(script, encoding="utf-8", errors="replace") as fh:
            head = fh.read(20000)
    except OSError:
        return False
    return re.search(r"(?m)^# /// script\s*$", head) is not None


def find_uv():
    found = shutil.which("uv")
    if found:
        return found
    for p in ("~/.local/bin/uv", "~/.cargo/bin/uv", "/opt/homebrew/bin/uv", "/usr/local/bin/uv"):
        p = os.path.expanduser(p)
        if os.access(p, os.X_OK):
            return p
    return None


def _python_stub(python):
    """The framework build's ``Python.app`` executable for ``python``, if any.

    Copied into the bundle and run from there, it makes macOS treat the
    running interpreter as the app itself: the Dock and the app menu show the
    app's name and icon instead of "Python" and a rocket.
    """
    try:
        out = subprocess.run(
            [python, "-c", "import sys; print(sys.base_prefix)"],
            check=True, capture_output=True, text=True).stdout.strip()
    except (OSError, subprocess.CalledProcessError):
        return None, None
    stub = os.path.join(out, "Resources", "Python.app", "Contents", "MacOS", "Python")
    lib = os.path.join(out, "Python")
    if os.path.isfile(stub) and os.path.isfile(lib):
        return stub, lib
    return None, None


def _relink_stub(path, stable_lib):
    """Point the copied stub at the framework through a stable path (e.g.
    Homebrew's ``opt/`` link rather than a versioned ``Cellar/`` one) so a
    Python patch upgrade does not break the app, then re-sign it."""
    try:
        out = subprocess.run(["otool", "-L", path], check=True, capture_output=True,
                             text=True).stdout
    except (OSError, subprocess.CalledProcessError):
        return
    for line in out.splitlines()[1:]:
        lib = line.strip().split(" (")[0]
        if lib.endswith("/Python") and "Python.framework" in lib and lib != stable_lib:
            subprocess.run(["install_name_tool", "-change", lib, stable_lib, path],
                           stderr=subprocess.DEVNULL)
    subprocess.run(["codesign", "--force", "-s", "-", path],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def _sh(s):
    return "'" + str(s).replace("'", "'\\''") + "'"


def build_app(script, name=None, icon=None, dest=None, identifier=None,
              version="1.0", documents=None, standalone=False, include=(),
              python=None, uv=None):
    """Build ``<name>.app`` in ``dest`` that runs ``script``; return its path.

    icon        an :class:`Icon` (or anything :class:`Icon` accepts);
                default :data:`DEFAULT_ICON`
    dest        output folder (default: the script's folder)
    identifier  bundle id (default ``org.retroui.<name>``)
    documents   file types the app opens from Finder:
                ``[("HTML document", ["html", "htm"]), ...]`` (handle them
                with ``RetroApp.on_open_files``)
    standalone  copy the script, the retroui package and ``include`` (extra
                files or folders next to the script) into the bundle; by
                default the app runs the script where it is, so later edits
                take effect without rebuilding
    python      interpreter (default: the one running this)
    uv          use ``uv run --script`` (default: if the script has a PEP 723
                ``# /// script`` block)

    Output of a Finder-launched app goes to ``~/Library/Logs/<name>.log``.
    """
    script = os.path.abspath(script)
    if not os.path.isfile(script):
        raise FileNotFoundError(script)
    name = name or os.path.splitext(os.path.basename(script))[0]
    dest = os.path.abspath(dest or os.path.dirname(script))
    identifier = identifier or "org.retroui." + re.sub(r"[^A-Za-z0-9.-]+", "-", name).strip("-").lower()
    icon = as_icon(icon) or DEFAULT_ICON
    python = python or sys.executable
    use_uv = uses_uv(script) if uv is None else uv
    uv_path = find_uv() if use_uv else None
    if use_uv and not uv_path:
        print("warning: uv not found; running %s with %s (its dependencies must "
              "be installed there)" % (os.path.basename(script), python), file=sys.stderr)

    app = os.path.join(dest, name + ".app")
    if os.path.exists(app):
        shutil.rmtree(app)
    macos = os.path.join(app, "Contents", "MacOS")
    res = os.path.join(app, "Contents", "Resources")
    os.makedirs(macos)
    os.makedirs(res)

    pkg_dir = os.path.dirname(os.path.abspath(__file__))       # .../retroui
    if standalone:
        ignore = shutil.ignore_patterns("__pycache__", "*.pyc")
        shutil.copytree(pkg_dir, os.path.join(res, "retroui"), ignore=ignore)
        target = os.path.join(res, os.path.basename(script))
        shutil.copy2(script, target)
        here = os.path.dirname(script)
        for item in include:
            src = item if os.path.isabs(item) else os.path.join(here, item)
            out = os.path.join(res, os.path.basename(src.rstrip("/")))
            if os.path.isdir(src):
                shutil.copytree(src, out, ignore=ignore)
            else:
                shutil.copy2(src, out)
        run_script = '"$RES/%s"' % os.path.basename(script)
        pythonpath = '"$RES"'
    else:
        run_script = _sh(script)
        pythonpath = _sh(os.path.dirname(pkg_dir))

    # interpreter: a copy of the framework's Python.app stub inside the bundle
    # (so the running app is this app to macOS), else the plain interpreter
    exe = _sh(python)
    stub, lib = _python_stub(python)
    if stub:
        pyname = "python3"
        shutil.copy2(stub, os.path.join(macos, pyname))
        _relink_stub(os.path.join(macos, pyname), lib)
        exe = '"$HERE/%s"' % pyname
    if use_uv and uv_path:
        cmd = '%s run --quiet --script --python %s %s "$@"' % (_sh(uv_path), exe, run_script)
    else:
        cmd = '%s %s "$@"' % (exe, run_script)

    launcher = os.path.join(macos, name)
    with open(launcher, "w") as fh:
        fh.write("#!/bin/sh\n"
                 "# %s - built by retroui.macapp\n"
                 'HERE="$(cd "$(dirname "$0")" && pwd)"\n'
                 'RES="$HERE/../Resources"\n'
                 'export RETROUI_APP_BUNDLE="$(cd "$HERE/../.." && pwd)"\n'
                 'export PYTHONPATH=%s${PYTHONPATH:+:$PYTHONPATH}\n'
                 'export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin"\n'
                 '[ -t 2 ] || exec >>"$HOME/Library/Logs/%s.log" 2>&1\n'
                 'cd "$HOME"\n'
                 "exec %s\n" % (name, pythonpath, name, cmd))
    os.chmod(launcher, 0o755)

    with open(os.path.join(res, "AppIcon.icns"), "wb") as fh:
        fh.write(icon.icns())
    info = {
        "CFBundleName": name,
        "CFBundleDisplayName": name,
        "CFBundleIdentifier": identifier,
        "CFBundleExecutable": name,
        "CFBundleIconFile": "AppIcon",
        "CFBundlePackageType": "APPL",
        "CFBundleShortVersionString": str(version),
        "CFBundleVersion": str(version),
        "CFBundleInfoDictionaryVersion": "6.0",
        "NSHighResolutionCapable": True,
        "NSSupportsAutomaticGraphicsSwitching": True,
    }
    if documents:
        info["CFBundleDocumentTypes"] = [
            # "Alternate": offered under Open With, never made the default app
            {"CFBundleTypeName": label, "CFBundleTypeRole": "Editor",
             "LSHandlerRank": "Alternate",
             "CFBundleTypeExtensions": list(exts)} for label, exts in documents]
    with open(os.path.join(app, "Contents", "Info.plist"), "wb") as fh:
        plistlib.dump(info, fh)
    with open(os.path.join(app, "Contents", "PkgInfo"), "w") as fh:
        fh.write("APPL????")
    # make Finder / the Dock notice the (new) icon
    if shutil.which("touch"):
        subprocess.run(["touch", app])
    lsregister = ("/System/Library/Frameworks/CoreServices.framework/Frameworks/"
                  "LaunchServices.framework/Support/lsregister")
    if os.path.exists(lsregister):
        subprocess.run([lsregister, "-f", app], stdout=subprocess.DEVNULL,
                       stderr=subprocess.DEVNULL)
    return app


def handle_app_args(args, script, **build_options):
    """Handle the packaging options of an app's own command line.

    ``--build-app [DIR]``        build the macOS app (see :func:`build_app`)
    ``--icon-png SIZE [OUT]``    write the icon as a PNG

    Returns True if one was handled (the caller should then exit).
    """
    if args[:1] == ["--build-app"]:
        dest = args[1] if len(args) > 1 else build_options.pop("dest", None)
        build_options.pop("dest", None)
        print(build_app(script, dest=dest, **build_options))
        return True
    if args[:1] == ["--icon-png"] and len(args) >= 2:
        icon = as_icon(build_options.get("icon")) or DEFAULT_ICON
        name = build_options.get("name") or os.path.splitext(os.path.basename(script))[0]
        print(icon.save_png(args[2] if len(args) > 2 else name + ".png", int(args[1])))
        return True
    return False


def main(argv=None):
    import argparse
    p = argparse.ArgumentParser(
        prog="python3 -m retroui.macapp",
        description="Wrap a RetroUI (or any Tk) script in a macOS .app with an icon.")
    p.add_argument("script")
    p.add_argument("--name", help="app name (default: the script's name)")
    p.add_argument("--icon", help="icon image: .png (ideally 1024x1024), .icns or .gif")
    p.add_argument("--dest", help="output folder (default: the script's folder)")
    p.add_argument("--id", dest="identifier", help="bundle identifier")
    p.add_argument("--version", default="1.0")
    p.add_argument("--doc-type", action="append", default=[], metavar="NAME:EXT,EXT",
                   help="a file type the app opens, e.g. 'Text file:txt,md'")
    p.add_argument("--standalone", action="store_true",
                   help="copy the script and retroui into the app")
    p.add_argument("--include", action="append", default=[], metavar="FILE",
                   help="with --standalone: another file or folder to copy")
    p.add_argument("--python", help="interpreter to run the script with")
    p.add_argument("--no-uv", action="store_true", help="don't use uv run --script")
    a = p.parse_args(argv)
    docs = []
    for spec in a.doc_type:
        label, _, exts = spec.rpartition(":")
        docs.append((label or exts, [e.strip().lstrip(".") for e in exts.split(",") if e.strip()]))
    print(build_app(a.script, name=a.name, icon=a.icon, dest=a.dest,
                    identifier=a.identifier, version=a.version, documents=docs or None,
                    standalone=a.standalone, include=a.include, python=a.python,
                    uv=False if a.no_uv else None))


if __name__ == "__main__":
    main()
