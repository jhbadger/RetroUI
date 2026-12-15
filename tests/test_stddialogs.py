"""The themed standard dialogs: file, colour, font and About."""

import os

import pytest

import retroui as ru
from retroui import stddialogs as sd


# --------------------------------------------------------------------------
# Tk-free helpers
# --------------------------------------------------------------------------
def test_parse_filetypes():
    assert sd.parse_filetypes([("Web", ".html .htm"), ("Text", ["*.TXT"])]) == [
        ("Web", (".html", ".htm")), ("Text", (".txt",)), ("All files", ())]
    # an explicit "all files" entry is kept and no second one is added
    assert sd.parse_filetypes([("Pics", "png"), ("Everything", "*")]) == [
        ("Pics", (".png",)), ("Everything", ())]
    assert sd.parse_filetypes(extensions=(".csv",)) == [
        ("CSV files", (".csv",)), ("All files", ())]
    assert sd.parse_filetypes() == []


@pytest.fixture
def tree(tmp_path):
    (tmp_path / "b folder").mkdir()
    (tmp_path / "A folder").mkdir()
    (tmp_path / ".hidden").write_text("x")
    for n in ("zeta.TXT", "alpha.txt", "pic.png"):
        (tmp_path / n).write_text("x")
    return tmp_path


def test_list_folder(tree):
    assert sd.list_folder(str(tree)) == [
        ("A folder", True), ("b folder", True),
        ("alpha.txt", False), ("pic.png", False), ("zeta.TXT", False)]
    assert sd.list_folder(str(tree), (".txt",)) == [
        ("A folder", True), ("b folder", True), ("alpha.txt", False), ("zeta.TXT", False)]
    assert ("A folder", True) in sd.list_folder(str(tree), folders_only=True)
    assert len(sd.list_folder(str(tree), folders_only=True)) == 2
    assert (".hidden", False) in sd.list_folder(str(tree), show_hidden=True)


def test_ancestors_reach_the_root(tree):
    chain = sd.ancestors(str(tree / "A folder"))
    assert chain[0] == ("A folder", str(tree / "A folder"))
    assert chain[1][1] == str(tree)
    assert os.path.dirname(chain[-1][1]) == chain[-1][1]


def test_places_exist():
    ps = sd.places()
    assert ps[0] == ("Home", os.path.expanduser("~"))
    assert all(os.path.isdir(p) for _, p in ps)


def test_with_extension():
    assert sd.with_extension("notes", (".txt",)) == "notes.txt"
    assert sd.with_extension("notes.TXT", (".txt",)) == "notes.TXT"
    assert sd.with_extension("notes.md", (".txt",)) == "notes.md"   # typed on purpose
    assert sd.with_extension("notes", ()) == "notes"


def test_colour_conversions():
    assert sd.parse_color("#3366cc") == (0x33, 0x66, 0xcc)
    assert sd.parse_color("36c") == (0x33, 0x66, 0xcc)
    assert sd.parse_color((1, 2, 3)) == (1, 2, 3)
    assert sd.parse_color("#ffff00000000") == (255, 0, 0)
    for bad in ("#12", "nonsense", (300, 0, 0)):
        with pytest.raises(ValueError):
            sd.parse_color(bad)
    assert sd.rgb_to_hex((255, 0, 16)) == "#ff0010"
    assert sd.rgb_to_hsl((255, 0, 0)) == (0, 100, 50)
    assert sd.rgb_to_hsl((0, 0, 255)) == (240, 100, 50)
    assert sd.rgb_to_hsl((255, 255, 255)) == (0, 0, 100)
    assert sd.hsl_to_rgb((120, 100, 50)) == (0, 255, 0)
    for rgb in ((51, 102, 204), (10, 200, 30), (128, 128, 128)):
        back = sd.hsl_to_rgb(sd.rgb_to_hsl(rgb))
        assert all(abs(a - b) <= 3 for a, b in zip(rgb, back))
    assert len(sd.BASIC_COLORS) == 48


def test_spectrum_ppm():
    data = sd.spectrum_ppm(6, 4)
    head = b"P6 6 4 255\n"
    assert data.startswith(head) and len(data) == len(head) + 6 * 4 * 3
    assert data[len(head):len(head) + 3] == b"\xff\x00\x00"      # red, full saturation
    last = data[-3:]
    assert last[0] == last[1] == last[2]                        # grey at the bottom


def test_font_helpers():
    fams = sd.font_families(["Times", "@Mincho", ".SF NS", "helvetica", "Helvetica", "Arial"])
    assert fams == ["Arial", "helvetica", "Times"]
    assert sd.best_match(fams, "ti") == 2
    assert sd.best_match(fams, "VET") == 1          # contains, when nothing starts with it
    assert sd.best_match(fams, "zzz") is None and sd.best_match(fams, " ") is None
    f = ru.FontSpec("Times", 14, bold=True)
    assert f.style == "Bold" and f.tk == ("Times", -14, "bold")
    assert ru.FontSpec("Times", 9).tk == ("Times", -9)
    assert ru.FontSpec("X", 9, True, True, True).tk == ("X", -9, "bold italic underline")


# --------------------------------------------------------------------------
# The dialogs themselves (real Tk only)
# --------------------------------------------------------------------------
@pytest.fixture
def owner(root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk")
    app = ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    win = ru.RWindow(app, "Owner", size=(200, 120))
    yield win
    for w in list(app.windows):
        try:
            w.destroy()
        except Exception:
            pass


def test_open_dialog_lists_filters_and_opens(owner, tree):
    dlg = ru.FileDialog(owner, mode="open", filetypes=[("Text", ".txt")],
                        initial_dir=str(tree))
    try:
        names = [n for n, _ in dlg.entries]
        assert names == ["A folder", "b folder", "alpha.txt", "zeta.TXT"]
        assert dlg.list.get(0).startswith(dlg.FOLDER)
        dlg._pick_type(1)                                   # "All files"
        assert "pic.png" in [n for n, _ in dlg.entries]
        assert dlg.choose("nope.txt") == ("missing", str(tree / "nope.txt"))
        assert dlg.choose("A folder") == ("go", str(tree / "A folder"))
        dlg.go("A folder")
        assert dlg.dir == str(tree / "A folder") and dlg.entries == []
        dlg.up()
        assert dlg.dir == str(tree)
        dlg._pick_ancestor(1)                               # the pop-up's parent folder
        assert dlg.dir == str(tree.parent)
        dlg.go(str(tree))
        dlg.name.delete(0, "end")
        dlg.name.insert(0, "alpha.txt")
        dlg.ok()
        assert dlg.result == str(tree / "alpha.txt")
    finally:
        if dlg.win.winfo_exists():
            dlg.win.destroy()


def test_save_dialog_adds_extension(owner, tree):
    dlg = ru.FileDialog(owner, mode="save", initial=str(tree / "report"),
                        filetypes=[("Text", ".txt")])
    try:
        assert dlg.dir == str(tree) and dlg.name.get() == "report"
        assert dlg.choose("report") == ("done", str(tree / "report.txt"))
        assert dlg.choose("alpha") == ("replace", str(tree / "alpha.txt"))
        assert dlg.choose("no/such/dir/x") == ("missing", str(tree / "no/such/dir"))
        dlg.ok()
        assert dlg.result == str(tree / "report.txt")
    finally:
        if dlg.win.winfo_exists():
            dlg.win.destroy()


def test_folder_dialog(owner, tree):
    dlg = ru.FileDialog(owner, mode="folder", initial_dir=str(tree))
    try:
        assert dlg.name is None
        assert [n for n, _ in dlg.entries] == ["A folder", "b folder"]
        assert dlg.choose("") == ("done", str(tree))
        dlg.list.selection_set(1)
        dlg.ok()
        assert dlg.result == str(tree / "b folder")
    finally:
        if dlg.win.winfo_exists():
            dlg.win.destroy()


@pytest.mark.parametrize("theme", ["system6", "win95", "nextstep", "tiger"])
def test_colour_dialog(owner, theme):
    ru.set_theme(theme)
    dlg = ru.ColorDialog("#3366cc", owner)
    try:
        assert dlg.color == "#3366cc" and dlg.old == (0x33, 0x66, 0xcc)
        dlg.set_hsl(0, 100, 50)
        assert dlg.color == "#ff0000"
        assert dlg.vars["r"][0].get() == "255" and dlg.hexvar.get() == "#ff0000"
        dlg.vars["g"][0].set("255")
        dlg._typed()
        assert dlg.color == "#ffff00" and dlg.vars["h"][0].get() == "60"
        dlg.hexvar.set("#00f")
        dlg._typed_hex()
        assert dlg.color == "#0000ff"
        dlg.add_custom()
        assert ru.load_config()["custom_colors"][0] == "#0000ff"
        dlg.basic._click(type("E", (), {"x": 2, "y": 2})())   # first basic colour
        assert dlg.color == "#ff8080"
        dlg.ok()
        assert dlg.result == "#ff8080"
    finally:
        if dlg.win.winfo_exists():
            dlg.win.destroy()


def test_font_dialog(owner):
    dlg = ru.FontDialog(ru.FontSpec("Courier", 13, italic=True), owner)
    try:
        cur = dlg.current()
        assert cur.size == 13 and cur.italic and not cur.bold
        dlg.style_entry.delete(0, "end")
        dlg.style_entry.insert(0, "Bold")
        dlg.size_entry.delete(0, "end")
        dlg.size_entry.insert(0, "20")
        dlg.underline.set(1)
        dlg._changed()
        assert dlg.sample.cget("font")
        dlg.ok()
        assert dlg.result == ru.FontSpec(cur.family, 20, bold=True, underline=True)
    finally:
        if dlg.win.winfo_exists():
            dlg.win.destroy()


def test_font_dialog_rejects_bad_size(owner, monkeypatch):
    shown = []
    monkeypatch.setattr(sd, "alert", lambda *a, **k: shown.append(a[0]))
    dlg = ru.FontDialog(("Times", 12), owner)
    try:
        dlg.size_entry.delete(0, "end")
        dlg.size_entry.insert(0, "big")
        assert dlg.current() is None
        dlg.ok()
        assert shown and dlg.result is None and dlg.win.winfo_exists()
    finally:
        dlg.win.destroy()


def test_about_box_closes(owner):
    app = owner.app
    seen = []

    def close():
        for w in app.windows:
            if w.modal:
                seen.append(w.title())
                w.destroy()
    app.root.after(300, close)
    ru.about("Test App", version="1.2", text="Hello.", copyright="© 1984",
             icon=ru.DEFAULT_ICON, parent=owner)
    assert seen == ["About Test App"]
