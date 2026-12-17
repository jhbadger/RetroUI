"""The desktop shell: trash, launching, icon views, folder windows."""

import os
import sys

import pytest

import retroui as ru
from retroui import shell as sh


class _T:
    def __init__(self, name, **colors):
        self.name = name
        base = dict(accent="#2f5f9f", desktop="#008080", select="#000080",
                    select_fg="#ffffff")
        base.update(colors)
        self.colors = base


def test_shell_styles_cover_every_theme():
    for name, _ in ru.available_themes():
        assert sh.shell_style(_T(name)) in ("menubar", "taskbar", "dock", "root")
    assert sh.shell_style(_T("system6")) == "menubar"
    assert sh.shell_style(_T("win95")) == "taskbar"
    assert sh.shell_style(_T("nextstep")) == "dock"
    assert sh.shell_style(_T("motif")) == "root"
    assert sh.trash_name(_T("win95")) == "Recycle Bin"
    assert sh.trash_name(_T("system6")) == "Trash"


def test_icon_palettes():
    mono = _T("system6", accent="#000000", desktop="#808080")
    assert sh.icon_palette(mono)["y"] == "#ffffff"              # white folders
    assert sh.icon_palette(mono, selected=True)["w"] == "#000000"  # inverted
    colour = _T("win95")
    assert sh.icon_palette(colour)["y"] != "#ffffff"
    assert sh.icon_palette(colour, selected=True)["w"] == "#000080"
    for rows in sh.ART.values():
        assert len(rows) == 16 and all(len(r) == 16 for r in rows)


def test_xdg_trash_keeps_info_and_never_overwrites(tmp_path):
    home = tmp_path / "Trash"
    for i in range(2):
        f = tmp_path / "note.txt"
        f.write_text("v%d" % i)
        dest = sh.xdg_trash(str(f), str(home))
        assert not f.exists() and os.path.exists(dest)
    names = sorted(os.listdir(home / "files"))
    assert names == ["note 2.txt", "note.txt"]
    assert (home / "files" / "note.txt").read_text() == "v0"
    info = (home / "info" / "note.txt.trashinfo").read_text()
    assert info.startswith("[Trash Info]\nPath=") and "note.txt" in info
    assert "DeletionDate=" in info
    folder = tmp_path / "dir"
    folder.mkdir()
    (folder / "inside").write_text("x")
    sh.xdg_trash(str(folder), str(home))
    assert (home / "files" / "dir" / "inside").exists()


def test_move_to_trash_of_missing_file(tmp_path):
    with pytest.raises(FileNotFoundError):
        sh.move_to_trash(str(tmp_path / "nope"))


def test_launch_command(tmp_path, monkeypatch):
    plain = tmp_path / "a.py"
    plain.write_text("#!/usr/bin/env python3\n")
    assert sh.launch_command(str(plain), ["x"]) == [sys.executable, str(plain), "x"]
    uvs = tmp_path / "b.py"
    uvs.write_text("#!/usr/bin/env -S uv run --script\n")
    monkeypatch.setattr(sh, "find_uv", lambda: "/bin/uv")
    assert sh.launch_command(str(uvs)) == ["/bin/uv", "run", "--quiet", "--script",
                                           "--python", sys.executable, str(uvs)]
    monkeypatch.setattr(sh, "find_uv", lambda: None)
    assert sh.launch_command(str(uvs)) == [sys.executable, str(uvs)]


def test_find_uv_outside_path(tmp_path, monkeypatch):
    fake = tmp_path / "uv"
    fake.write_text("#!/bin/sh\n")
    fake.chmod(0o755)
    monkeypatch.setattr(sh.shutil, "which", lambda n: None)
    monkeypatch.setattr(sh, "UV_DIRS", (str(tmp_path),))
    assert sh.find_uv() == str(fake)
    monkeypatch.setattr(sh, "UV_DIRS", (str(tmp_path / "none"),))
    assert sh.find_uv() is None


def test_launch_environment(monkeypatch):
    monkeypatch.setenv("PATH", "/usr/bin:/bin")
    monkeypatch.setenv("PYTHONPATH", "/old")
    monkeypatch.setattr(sh, "UV_DIRS", ("/opt/x/bin",))
    env = sh.launch_environment({"PYTHONPATH": "/new", "FOO": "1"})
    assert env["PATH"] == "/usr/bin:/bin:/opt/x/bin"
    assert env["PYTHONPATH"] == "/new" + os.pathsep + "/old"
    assert env["FOO"] == "1"


def test_shell_app():
    a = ru.ShellApp("Ed", command=["ed"], opens=(".TXT",))
    assert a.argv(["f.txt"]) == ["ed", "f.txt"] and a.opens == (".txt",)
    assert not a.running
    assert not a.on_desktop and a.env is None


def test_set_apps_puts_program_icons_on_the_desktop(shell):
    before = [it.name for it in shell.view.items]
    prog = ru.ShellApp("Mine", command=["true"], icon=ru.DEFAULT_ICON, on_desktop=True)
    shell.set_apps(shell.apps + [prog])
    names = [it.name for it in shell.view.items]
    assert "Mine" in names and set(before) <= set(names)
    item = next(it for it in shell.view.items if it.name == "Mine")
    assert item.app is prog and item.image is not None
    shell.set_apps([a for a in shell.apps if a is not prog])
    assert "Mine" not in [it.name for it in shell.view.items]


def test_describe_size():
    assert sh.describe_size(12) == "12 bytes"
    assert sh.describe_size(2048) == "2.0 KB"
    assert sh.describe_size(5 * 1024 ** 3) == "5.0 GB"


# --------------------------------------------------------------------------
# Real Tk
# --------------------------------------------------------------------------
@pytest.fixture
def shell(root, real_tk, tmp_path, monkeypatch):
    if not real_tk:
        pytest.skip("needs real Tk")
    trash_home = tmp_path / "Trash"
    monkeypatch.setattr(sh, "move_to_trash", lambda p: sh.xdg_trash(p, str(trash_home)))
    monkeypatch.setattr(sh, "trash_dir", lambda: str(trash_home / "files"))
    ru.set_theme("system6")
    app = ru.RetroApp(theme="system6", desktop=True)
    app.quit_on_last_close = False
    home = tmp_path / "home"
    home.mkdir()
    (home / "Docs").mkdir()
    (home / "letter.txt").write_text("hi")
    script = home / "tool.py"
    script.write_text("print(1)\n")
    apps = [ru.ShellApp("Tool", script=str(script)),
            ru.ShellApp("Editor", command=["true"], opens=(".txt",))]
    s = ru.Shell(app, apps=apps, home=str(home), area=(0, 0, 900, 640))
    s.trash_home = trash_home
    yield s
    for w in list(app.windows):
        try:
            w.destroy()
        except Exception:
            pass
    for bar in (s.taskbar, s.dock):
        if bar is not None:
            bar.destroy()
    app.desktop.destroy()
    app.desktop = None


def test_desktop_icons_follow_the_style(shell):
    names = [it.name for it in shell.view.items]
    assert names[-1] == "Trash" and "Applications" in names
    trash = shell.view.items[-1]
    assert trash.pin == "bottom-right"
    assert shell.app.desktop.menubar.winfo_manager()       # Mac menu bar shown
    ru.set_theme("win95")
    assert shell.style == "taskbar" and shell.taskbar is not None
    assert not shell.app.desktop.menubar.winfo_manager()
    assert [it.name for it in shell.view.items] == ["My Computer", "Recycle Bin"]
    shell.taskbar.tick()
    ru.set_theme("nextstep")
    assert shell.taskbar is None and shell.dock is not None
    assert [k for k, _ in shell.dock.tiles()] == ["home", "app", "app", "trash"]
    ru.set_theme("system6")
    assert shell.dock is None
    ru.set_theme("tiger")
    assert shell.style == "menubar" and isinstance(shell.dock, sh.TigerDock)
    assert shell.app.desktop.menubar.winfo_manager()       # menu bar and Dock
    assert [k for k, _ in shell.dock.tiles()] == ["home", "app", "app", "trash"]
    assert "Trash" not in [it.name for it in shell.view.items]   # it lives in the Dock
    shell.dock.update_idletasks()
    for i, (kind, _) in enumerate(shell.dock.tiles()):
        x, y = shell.dock.tile_rect(i)
        hit = shell.dock.hit(shell.dock.top.winfo_rootx() + x + 5,
                             shell.dock.top.winfo_rooty() + y + 30)
        assert hit is not None and hit[0] == kind
    ru.set_theme("nextstep")
    assert type(shell.dock) is sh.Dock
    ru.set_theme("cde")
    assert shell.style == "root" and isinstance(shell.dock, sh.CDEPanel)
    assert [k for k, _ in shell.dock.tiles()] == ["home", "app", "app", "trash"]
    assert "Trash" not in [it.name for it in shell.view.items]   # it lives in the panel
    shell.dock.update_idletasks()
    for i, (kind, _) in enumerate(shell.dock.tiles()):
        x, y = shell.dock.tile_rect(i)
        hit = shell.dock.hit(shell.dock.top.winfo_rootx() + x + 5,
                             shell.dock.top.winfo_rooty() + y + 30)
        assert hit is not None and hit[0] == kind
    ru.set_theme("system6")
    assert shell.dock is None
    ru.set_theme("nextstep")
    assert type(shell.dock) is sh.Dock
    ru.set_theme("system6")
    assert shell.dock is None


def test_folder_window_lists_and_trashes(shell):
    fw = shell.open_folder(shell.home)
    assert shell.open_folder(shell.home) is fw                 # one window per folder
    kinds = {it.name: it.kind for it in fw.view.items}
    assert kinds == {"Docs": "folder", "letter.txt": "document", "Tool": "app"}
    assert "3 items" in fw.info.get()
    # spatial (Mac) style: a subfolder opens in its own window
    docs = [it for it in fw.view.items if it.name == "Docs"][0]
    fw.open_item(docs)
    assert len(shell.folders) == 2
    letter = [i for i, it in enumerate(fw.view.items) if it.name == "letter.txt"][0]
    fw.view.select({letter})
    fw.trash_selected()
    assert not os.path.exists(os.path.join(shell.home, "letter.txt"))
    assert (shell.trash_home / "files" / "letter.txt").exists()
    assert shell.trash_full and shell.view.items[-1].kind == "trash_full"
    assert [it.name for it in fw.view.items] == ["Docs", "Tool"]


def test_home_folder_is_never_trashed(shell, monkeypatch):
    shown = []
    monkeypatch.setattr(sh, "alert", lambda *a, **k: shown.append(a[0]))
    assert shell.trash([shell.home]) == 0
    assert os.path.isdir(shell.home) and shown


def test_opening_files_picks_the_right_app(shell, monkeypatch):
    launched = []
    for a in shell.apps:
        monkeypatch.setattr(a, "launch", lambda *p, a=a: launched.append((a.name, p)))
    monkeypatch.setattr(sh, "open_with_system", lambda p: launched.append(("system", p)))
    shell.open_file(os.path.join(shell.home, "tool.py"))
    shell.open_file(os.path.join(shell.home, "letter.txt"))
    shell.open_file(os.path.join(shell.home, "pic.jpg"))
    assert launched == [("Tool", ()), ("Editor", (os.path.join(shell.home, "letter.txt"),)),
                        ("system", os.path.join(shell.home, "pic.jpg"))]


def test_drag_to_trash_is_detected(shell):
    shell.app.desktop.update_idletasks()
    v = shell.view
    trash = v.items[-1]
    x = v.winfo_rootx() + trash.pos[0] + v.CELL_W // 2
    y = v.winfo_rooty() + trash.pos[1] + 10
    assert shell.over_trash(x, y)
    assert not shell.over_trash(v.winfo_rootx() + 300, v.winfo_rooty() + 300)


def test_icon_view_layout_and_hits(shell):
    fw = shell.open_folder(shell.home)
    v = fw.view
    v.update_idletasks()
    first = v.items[0]
    assert v.item_at(first.pos[0] + v.CELL_W // 2, first.pos[1] + 5) == 0
    assert v.item_at(first.pos[0] + 2, first.pos[1] + 5) is None   # in the gutter
    row = [it.pos[1] for it in v.items]
    assert len(set(row)) == 1                    # three icons fit on one row
