"""The persistent Main Menu panel of themes with ``popup_menus`` (NeXTSTEP).

The panel is built without a real top-level window (``__new__`` plus fakes), so
this checks its logic - titles, geometry, hit-testing, refresh - not its looks.
"""

import tkinter as tk
import types

import retroui as ru
from retroui import menus as m


def _menus():
    system, file_, edit, empty = m.RMenu(ru.APPLE), m.RMenu("File"), m.RMenu("Edit"), m.RMenu("Empty")
    system.add_command("About")
    file_.add_command("New", accelerator="Cmd+N")
    edit.add_command("Copy")
    return [system, file_, empty, edit]


def _panel(root, menus, title="Hello"):
    ru.set_theme("nextstep")
    p = m.MainMenuPanel.__new__(m.MainMenuPanel)
    p.app = types.SimpleNamespace(top_margin=lambda: 0)
    p.menus, p.title = menus, title
    p.top = p.lay = p.session = p.pos = p._sig = p._drag = None
    p.active = None
    p.visible = p._ticking = False
    p.head, p.body = tk.Canvas(root), tk.Canvas(root)
    p.body.winfo_rootx = lambda: 100
    p.body.winfo_rooty = lambda: 200
    return p


def test_titles_follow_the_menu_bar(root):
    menus = _menus()
    p = _panel(root, menus)
    p.refresh()
    assert [e["label"] for e in p.top.entries] == ["Info", "File", "Edit"]   # no empty menu
    assert len(p.lay["rows"]) == 3
    assert p.lay["width"] >= ru.get_theme().font("title").measure("Hello")
    menus[2].add_command("Later")                      # a menu filled in after the fact
    p.refresh()
    assert [e["label"] for e in p.top.entries] == ["Info", "File", "Empty", "Edit"]


def test_refresh_only_repaints_when_something_changed(root):
    p = _panel(root, _menus())
    painted = []
    p.paint = lambda: painted.append(1)
    p.refresh()
    p.refresh()
    assert len(painted) == 1
    p.title = "Other"
    p.refresh()
    assert len(painted) == 2
    p.refresh(force=True)                               # e.g. after a theme change
    assert len(painted) == 3


def test_titles_are_hit_and_open_their_menus_to_the_right(root):
    menus = _menus()
    p = _panel(root, menus)
    p.refresh()
    w = p.lay["width"]
    for i, (y1, y2) in enumerate(p.lay["rows"]):
        assert p.title_at(100 + 5, 200 + (y1 + y2) // 2) == i
        menu, x, y = p.open_at(i)
        assert menu is p.top.entries[i]["menu"]
        assert x == 100 + w - 3 and y == 200 + y1 - 3    # beside its row, like a cascade
    assert p.title_at(100 + w + 5, 200 + 5) is None      # right of the panel
    assert p.title_at(100 - 5, 200 + 5) is None          # left of it
    assert p.title_at(100 + 5, 200 + p.lay["height"] + 40) is None   # below the stack


def test_empty_menu_bar_has_nothing_to_show(root):
    p = _panel(root, [m.RMenu("Empty")])
    p.refresh()
    assert p.top is None and p.lay is None
    assert p.title_at(100, 200) is None
    shown = []
    p.win = types.SimpleNamespace(withdraw=lambda: shown.append("withdraw"))
    p.visible = True
    p.hide()
    assert shown == ["withdraw"] and not p.visible


def test_hiding_closes_an_open_menu(root):
    p = _panel(root, _menus())
    closed = []
    p.session = types.SimpleNamespace(finish=lambda choice: closed.append(choice))
    p.win = types.SimpleNamespace(withdraw=lambda: None)
    p.visible = True
    p.hide()
    assert closed == [None]


def test_set_active_highlights_a_title(root):
    p = _panel(root, _menus())
    p.refresh()
    painted = []
    p.paint = lambda: painted.append(p.active)
    p.set_active(1)
    p.set_active(None)
    assert painted == [1, None]
