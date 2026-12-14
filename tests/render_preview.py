"""Render theme painters to PNG without a display (approximate preview).

Uses the stub tkinter from smoke_test plus Pillow: rectangles are exact,
text uses a default font, polygons are filled.  Good for catching layout and
colour mistakes; not a substitute for running demo.py.

    python3 tests/render_preview.py OUT_DIR
"""

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ["RETROUI_STUB"] = "1"
import smoke_test  # noqa: E402,F401  (installs the stub, runs the checks)
import tkinter as tk  # noqa: E402
import retroui as ru  # noqa: E402
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

out = sys.argv[1] if len(sys.argv) > 1 else "."
try:
    FONT = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 11)
except OSError:
    FONT = ImageFont.load_default()


def render(canvas, w, h, img=None, ox=0, oy=0, bg="#ff00ff"):
    img = img or Image.new("RGB", (w, h), bg)
    dr = ImageDraw.Draw(img)
    for kind, a, k in canvas.items:
        if kind == "rectangle":
            fill = k.get("fill") or None
            if fill:
                dr.rectangle([ox + a[0], oy + a[1], ox + a[2] - 1, oy + a[3] - 1], fill=fill)
        elif kind == "text":
            fnt = FONT
            anchor = {"center": "mm", "w": "lm", "e": "rm"}.get(k.get("anchor", "center"), "mm")
            dr.text((ox + a[0], oy + a[1]), k.get("text", ""), fill=k.get("fill", "#000"),
                    font=fnt, anchor=anchor)
        elif kind == "polygon":
            pts = [(ox + a[i], oy + a[i + 1]) for i in range(0, len(a), 2)]
            dr.polygon(pts, fill=k.get("fill") or None, outline=k.get("outline") or None)
    return img


def canvas():
    return tk.Canvas(None)


for name, _ in ru.available_themes():
    th = ru.set_theme(name)
    sheet = Image.new("RGB", (700, 330), th.colors["desktop"])
    # window
    c = canvas()
    W, H = 300, 200
    th.paint_window(c, W, H, "document", "Sample Window", True, None, True, True, True)
    render(c, W, H, sheet, 10, 10)
    m = th.window_metrics("document")
    # inactive window
    c = canvas()
    th.paint_window(c, 200, 90, "document", "Inactive", False, None, True, True, True)
    render(c, 200, 90, sheet, 10, 220)
    # controls strip
    x, y = 330, 10
    c = canvas()
    bw, bh = th.button_size("OK", 60)
    th.paint_button(c, bw, bh, "OK", False, False, True, False)
    render(c, bw, bh, sheet, x, y)
    c = canvas()
    th.paint_button(c, bw, bh, "Cancel", True, False, False, False)
    render(c, bw, bh, sheet, x + bw + 6, y)
    y += bh + 8
    for kind, chk in (("check", 1), ("check", 0), ("radio", 1), ("radio", 0)):
        c = canvas()
        tw, tht = th.toggle_size("Option", kind)
        th.paint_toggle(c, tw, tht, "Option", kind, chk, 0, 0)
        render(c, tw, tht, sheet, x, y)
        y += tht + 2
    # scrollbars
    c = canvas()
    lay = th.scrollbar_layout(th.scroll_thickness, 120, "vertical", 0.2, 0.5)
    th.paint_scrollbar(c, th.scroll_thickness, 120, "vertical", lay, None, True, "ltrb")
    render(c, th.scroll_thickness, 120, sheet, 480, 10)
    c = canvas()
    lay = th.scrollbar_layout(140, th.scroll_thickness, "horizontal", 0.3, 0.7)
    th.paint_scrollbar(c, 140, th.scroll_thickness, "horizontal", lay, None, True, "ltrb")
    render(c, 140, th.scroll_thickness, sheet, 330, y + 4)
    # menu bar + menu
    c = canvas()
    labels = [ru.APPLE, "File", "Edit"]
    rects = th.menubar_layout(labels)
    th.paint_menubar(c, 200, th.menubar_height(), labels, rects, 1)
    render(c, 200, th.menubar_height(), sheet, 330, y + 30)
    entries = [dict(type="command", label="New", accel="Cmd+N", enabled=True, checked=False),
               dict(type="command", label="Open…", accel="Cmd+O", enabled=False, checked=False),
               dict(type="separator", label="", accel="", enabled=True, checked=False),
               dict(type="check", label="Rulers", accel="", enabled=True, checked=True),
               dict(type="radio", label="Draw", accel="", enabled=True, checked=True),
               dict(type="cascade", label="Sounds", accel="", enabled=True, checked=False)]
    lay = th.menu_layout(entries)
    c = canvas()
    th.paint_menu(c, lay, entries, 0)
    render(c, lay["width"] + 2, lay["height"] + 2, sheet, 330 + 210, y + 30)
    # progress
    c = canvas()
    th.paint_progress(c, 140, th.progress_height, 0.6, False, 0)
    render(c, 140, th.progress_height, sheet, 330, y + 30 + th.menubar_height() + 6)
    sheet.save(os.path.join(out, "preview_%s.png" % name))
    print("wrote", name)
