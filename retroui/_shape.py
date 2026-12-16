"""Non-rectangular top-level windows on macOS (Aqua Tk), via ctypes.

Tk 9 on Aqua paints ``systemTransparent`` as black, so ``wm attributes
-transparent`` alone can't make part of a window see-through.  Instead the
window is made non-opaque and its content view's layer gets a mask covering
only the given rectangles: everything outside them shows (and lets clicks
through to) whatever is behind the window.

Only the Objective-C runtime and system frameworks are used, no PyObjC.
Every function fails quietly (returns False) where any of this is missing.
"""

import ctypes
import ctypes.util
import itertools

_rt = None
_count = itertools.count()


class _CGRect(ctypes.Structure):
    _fields_ = [("x", ctypes.c_double), ("y", ctypes.c_double),
                ("w", ctypes.c_double), ("h", ctypes.c_double)]


class _RT:
    def __init__(self):
        self.objc = ctypes.cdll.LoadLibrary(ctypes.util.find_library("objc"))
        self.cg = ctypes.cdll.LoadLibrary(ctypes.util.find_library("CoreGraphics"))
        ctypes.cdll.LoadLibrary("/System/Library/Frameworks/QuartzCore.framework/QuartzCore")
        o = self.objc
        o.objc_getClass.restype = ctypes.c_void_p
        o.objc_getClass.argtypes = [ctypes.c_char_p]
        o.sel_registerName.restype = ctypes.c_void_p
        o.sel_registerName.argtypes = [ctypes.c_char_p]
        self.cg.CGPathCreateMutable.restype = ctypes.c_void_p
        self.cg.CGPathAddRect.argtypes = [ctypes.c_void_p, ctypes.c_void_p, _CGRect]
        self.cg.CGPathRelease.argtypes = [ctypes.c_void_p]
        self._fns = {}

    def send(self, obj, sel, *args, restype=ctypes.c_void_p, argtypes=None):
        if argtypes is None:
            argtypes = [ctypes.c_void_p] * len(args)
        key = (restype, tuple(argtypes))
        f = self._fns.get(key)
        if f is None:
            f = self._fns[key] = ctypes.CFUNCTYPE(
                restype, ctypes.c_void_p, ctypes.c_void_p, *argtypes)(
                ("objc_msgSend", self.objc))
        return f(obj, self.objc.sel_registerName(sel.encode()), *args)

    def cls(self, name):
        return self.objc.objc_getClass(name.encode())

    def string(self, nsstring):
        if not nsstring:
            return ""
        p = self.send(nsstring, "UTF8String", restype=ctypes.c_char_p)
        return (p or b"").decode("utf-8", "replace")


def _runtime():
    global _rt
    if _rt is None:
        try:
            _rt = _RT()
        except (OSError, AttributeError, TypeError):
            _rt = False
    return _rt


def _nswindow(win):
    """The NSWindow behind Tk toplevel ``win`` (found by a temporary title)."""
    ns = getattr(win, "_ns_window", None)
    if ns:
        return ns
    rt = _runtime()
    if not rt:
        return None
    old = win.wm_title()
    tag = "retroui-shape-%d" % next(_count)
    win.wm_title(tag)
    try:
        app = rt.send(rt.cls("NSApplication"), "sharedApplication")
        wins = rt.send(app, "windows")
        n = rt.send(wins, "count", restype=ctypes.c_ulong)
        for i in range(n):
            w = rt.send(wins, "objectAtIndex:", i, argtypes=[ctypes.c_ulong])
            if rt.string(rt.send(w, "title")) == tag:
                win._ns_window = w
                return w
    finally:
        win.wm_title(old)
    return None


def hide_system_chrome(hide=True):
    """While this app is active, hide macOS's menu bar and Dock (they come back
    when another app is in front).  Returns True on success."""
    rt = _runtime()
    if not rt:
        return False
    try:
        app = rt.send(rt.cls("NSApplication"), "sharedApplication")
        # NSApplicationPresentationHideDock (2) | HideMenuBar (8)
        rt.send(app, "setPresentationOptions:", 10 if hide else 0,
                argtypes=[ctypes.c_ulong])
        return True
    except Exception:
        return False


def set_level(win, level):
    """Set toplevel ``win``'s window level (0 is a normal window, negative sits
    behind every normal window of every application).  Returns True on success."""
    rt = _runtime()
    if not rt:
        return False
    try:
        win.update_idletasks()
        ns = _nswindow(win)
        if not ns:
            return False
        rt.send(ns, "setLevel:", level, argtypes=[ctypes.c_long])
        return True
    except Exception:
        return False


def set_shape(win, rects):
    """Show only ``rects`` (Tk coordinates ``(x1, y1, x2, y2)``, inclusive) of
    toplevel ``win``; ``rects=None`` makes it a plain rectangle again.  The
    window must already be ``wm attributes -transparent 1``."""
    rt = _runtime()
    if not rt:
        return False
    try:
        win.update_idletasks()
        ns = _nswindow(win)
    except Exception:
        return False
    if not ns:
        return False
    view = rt.send(ns, "contentView")
    layer = rt.send(view, "layer") if view else None
    if not layer:
        return False
    if rects is None:
        rt.send(layer, "setMask:", None)
    else:
        flipped = rt.send(layer, "isGeometryFlipped", restype=ctypes.c_bool)
        h = win.winfo_height()
        path = rt.cg.CGPathCreateMutable()
        for x1, y1, x2, y2 in rects:
            y = y1 if flipped else h - 1 - y2          # layers count up from the bottom
            rt.cg.CGPathAddRect(path, None, _CGRect(x1, y, x2 - x1 + 1, y2 - y1 + 1))
        mask = rt.send(rt.send(rt.cls("CAShapeLayer"), "alloc"), "init")
        rt.send(mask, "setPath:", path)
        rt.send(layer, "setMask:", mask)
        rt.send(mask, "release")
        rt.cg.CGPathRelease(path)
    rt.send(ns, "invalidateShadow")
    return True
