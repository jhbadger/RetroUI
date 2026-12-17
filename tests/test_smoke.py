"""Smoke tests: every theme painter, layout function and widget constructor.

These run against real Tk when a display is available (CI uses Xvfb) and
against the stub from tkstub.py otherwise (see conftest.py).  They check for
Python-level errors and basic layout invariants, NOT how anything looks;
run demo.py for that.
"""

import tkinter as tk

import pytest

import retroui as ru
from retroui import draw

BUILTIN_THEMES = {"plain", "system6", "win31", "win95", "motif", "nextstep", "openlook", "amiga", "tiger",
                  "platinum", "luna", "beos", "warp4",
                  "gem", "geos", "star",
                  "cde", "sunview", "riscos", "palmos", "turbovision"}
THEMES = sorted(n for n, _ in ru.available_themes())

MENU_ENTRIES = [
    dict(type="command", label="New", accel="Cmd+N", enabled=True, checked=False),
    dict(type="separator", label="", accel="", enabled=True, checked=False),
    dict(type="check", label="Rulers", accel="", enabled=True, checked=True),
    dict(type="command", label="Open", accel="", enabled=False, checked=False),
    dict(type="cascade", label="Sub", accel="", enabled=True, checked=False),
]


# ---- pure logic ----------------------------------------------------------------

def test_accelerators():
    assert ru.accel_sequence("Cmd+N") in ("<Control-n>", "<Command-n>")
    assert ru.accel_sequence("Cmd+Shift+Z").endswith("-Z>")


def test_round_insets():
    ins = draw._insets(20, 6)
    assert ins[0] > 0 and ins[10] == 0


def test_rotate_cw():
    assert draw.rotate_cw(["ab", "cd"]) == ["ca", "db"]


def test_builtin_themes_registered():
    assert set(THEMES) >= BUILTIN_THEMES


# ---- theme painters --------------------------------------------------------------

@pytest.fixture(params=THEMES)
def theme(request):
    return ru.set_theme(request.param)


@pytest.fixture
def canvas(root):
    c = tk.Canvas(root)
    yield c
    c.destroy()


def test_fonts_and_native_options(theme):
    for key in theme.fonts:
        theme.font(key)
    for kind in ("frame", "label", "entry", "text", "listbox", "canvas", "toplevel"):
        theme.native_options(kind)


@pytest.mark.parametrize("kind", ["document", "dialog", "plain"])
@pytest.mark.parametrize("active", [True, False])
def test_window_frame(theme, canvas, kind, active):
    theme.window_metrics(kind)
    regions = theme.paint_window(canvas, 300, 200, kind, "A title", active, "close",
                                 True, True, True)
    assert isinstance(regions, dict)


def test_grow_and_desktop(theme, canvas):
    if theme.grow_size:
        theme.paint_grow(canvas, *theme.grow_size, True)
    theme.paint_desktop(canvas, 100, 100)


def test_menubar(theme, canvas):
    labels = [ru.APPLE, "File", "Edit"]
    rects = theme.menubar_layout(labels)
    assert len(rects) == 3
    assert rects[0][1] <= rects[1][0]
    theme.paint_menubar(canvas, 400, theme.menubar_height(), labels, rects, 1)


def test_menu(theme, canvas):
    lay = theme.menu_layout(MENU_ENTRIES)
    assert len(lay["rows"]) == len(MENU_ENTRIES)
    theme.paint_menu(canvas, lay, MENU_ENTRIES, 0)


def _sample_bar_menus():
    from retroui.menus import RMenu
    system, file_, edit, empty = RMenu(ru.APPLE), RMenu("File"), RMenu("Edit"), RMenu("Empty")
    system.add_command("About")
    file_.add_command("New", accelerator="Cmd+N")
    file_.add_separator()
    edit.add_command("Copy")
    return system, file_, edit, empty


def test_main_menu_gathers_the_bar_menus():
    from retroui.menus import main_menu
    system, file_, edit, empty = _sample_bar_menus()
    top = main_menu([system, file_, empty, edit])
    assert [e["label"] for e in top.entries] == ["Info", "File", "Edit"]
    assert all(e["type"] == "cascade" for e in top.entries)
    assert top.entries[1]["menu"] is file_                 # the live menu, not a copy
    assert main_menu([empty]) is None and main_menu([]) is None


def test_main_menu_paints(theme, canvas):
    from retroui.menus import main_menu
    top = main_menu(list(_sample_bar_menus()))
    entries = top.rendered()
    lay = theme.menu_layout(entries)
    assert len(lay["rows"]) == len(entries)
    theme.paint_menu(canvas, lay, entries, 1)


def test_only_nextstep_pops_its_menus_up():
    assert [n for n in THEMES if ru.set_theme(n).popup_menus] == ["nextstep"]


def test_popup_menus_hide_the_window_menu_bar(root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk to build a window")
    app = ru.RetroApp(theme="win95")
    w = ru.RWindow(app, "T", size=(300, 200), menubar=True)
    w.menubar.add_menu("File").add_command("New", command=lambda: None)
    assert w.menubar.winfo_manager()
    app.set_theme("nextstep")
    assert not w.menubar.winfo_manager()                   # no bar: right-click instead
    app.set_theme("win95")
    assert w.menubar.winfo_manager()
    assert w._client.pack_slaves()[0] is w.menubar          # back above the body


@pytest.mark.parametrize("pressed,disabled,default", [(0, 0, 1), (1, 0, 0), (0, 1, 0)])
def test_button(theme, canvas, pressed, disabled, default):
    bw, bh = theme.button_size("OK", 60)
    theme.paint_button(canvas, bw, bh, "OK", pressed, disabled, default, False)


@pytest.mark.parametrize("kind", ["check", "radio"])
@pytest.mark.parametrize("checked", [0, 1])
def test_toggle(theme, canvas, kind, checked):
    tw, th = theme.toggle_size("Label", kind)
    theme.paint_toggle(canvas, tw, th, "Label", kind, checked, checked, 0)


@pytest.mark.parametrize("orient", ["vertical", "horizontal"])
@pytest.mark.parametrize("first,last", [(0, 1), (0, .3), (.5, .8), (.9, 1.0)])
def test_scrollbar(theme, canvas, orient, first, last):
    w, h = (16, 200) if orient == "vertical" else (200, 16)
    lay = theme.scrollbar_layout(w, h, orient, first, last)
    thumb, track = lay["thumb"], lay["track"]
    if (first, last) == (0, 1):
        assert thumb is None, "no thumb when everything is visible"
    else:
        assert thumb is not None
        assert track[0] <= thumb[0] and track[1] <= thumb[1]
        assert thumb[2] <= track[2] and thumb[3] <= track[3], "thumb inside track"
    theme.paint_scrollbar(canvas, 16, 200, orient, lay, "thumb", thumb is not None, "")


def test_progress_group_separator_icons(theme, canvas):
    theme.paint_progress(canvas, 100, theme.progress_height, .5, False, 0)
    theme.paint_progress(canvas, 100, theme.progress_height, .5, True, 1.3)
    theme.paint_group(canvas, 100, 60, "Group")
    theme.group_insets("Group")
    theme.paint_separator(canvas, 50, 3, "horizontal")
    for kind in ("note", "caution", "stop"):
        theme.paint_icon(canvas, kind)


# ---- widgets ---------------------------------------------------------------------

def test_widgets_and_live_theme_switch(root):
    app = ru.RetroApp(theme="system6")
    w = ru.RWindow(app, "T", size=(300, 200), menubar=True)
    m = w.menubar.add_menu("File")
    m.add_command("New", command=lambda: None, accelerator="Cmd+N")
    m.add_checkbutton("Flag")
    var = tk.StringVar()
    m.add_radiobutton("R", var, "x")
    m.add_separator()
    m.invoke(0)
    m.invoke(1)
    m.invoke(2)
    w.menubar.bind_accelerators(w)
    ru.RButton(w.body, text="x", command=lambda: None).invoke()
    ru.RCheckbutton(w.body, text="c").invoke()
    ru.RRadiobutton(w.body, text="r", variable=var, value="x").invoke()
    assert var.get() == "x", "radio sets variable"
    sb = ru.RScrollbar(w.body, command=lambda *a: None)
    sb.set(0.1, 0.4)
    ru.RProgressbar(w.body).set(30)
    ru.RGroup(w.body, text="g")
    ru.ScrolledText(w.body, hscroll=True)
    ru.ScrolledListbox(w.body)
    ru.RLabel(w.body, text="hi")
    for name in THEMES * 2:
        app.set_theme(name)
        root.update_idletasks()
    w.zoom()
    w.zoom()
    root.update()


def test_pulsing_default_button(theme, canvas):
    if not theme.button_pulse:
        pytest.skip("theme has a static default button")
    bw, bh = theme.button_size("OK", 60)
    for t in (0.0, 0.4, 0.9):
        theme.paint_button(canvas, bw, bh, "OK", False, False, True, False, phase=t)
