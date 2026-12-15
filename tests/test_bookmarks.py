"""The browser demo's bookmarks file in $XDG_CONFIG_HOME/retroui/."""

import json
import os
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_browser as db  # noqa: E402
from retroui import config  # noqa: E402


def bm_file(tmp_path):
    return tmp_path / "retroui" / "browser-bookmarks.json"


def test_path_is_under_retroui_dir(monkeypatch, tmp_path):
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path))
    assert db.bookmarks_path() == str(bm_file(tmp_path))
    # does not clash with the shared settings file
    assert config.config_path() == str(tmp_path / "retroui.json")


def test_missing_file_gives_defaults(monkeypatch, tmp_path):
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path))
    assert db.load_bookmarks() == db.DEFAULT_BOOKMARKS
    assert db.load_bookmarks() is not db.DEFAULT_BOOKMARKS


def test_round_trip(monkeypatch, tmp_path):
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path))
    marks = [("Ex", "https://example.com/"), ("Ünïcode ☃", "https://x.org/?a=1")]
    assert db.save_bookmarks(marks)
    assert db.load_bookmarks() == marks
    data = json.loads(bm_file(tmp_path).read_text(encoding="utf-8"))
    assert data == [{"title": "Ex", "url": "https://example.com/"},
                    {"title": "Ünïcode ☃", "url": "https://x.org/?a=1"}]
    assert not [p for p in bm_file(tmp_path).parent.iterdir() if p.suffix == ".tmp"]


def test_empty_list_is_kept(monkeypatch, tmp_path):
    """Removing every bookmark must not bring the defaults back."""
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path))
    db.save_bookmarks([])
    assert db.load_bookmarks() == []


def test_bad_json_gives_defaults(monkeypatch, tmp_path, capsys):
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path))
    bm_file(tmp_path).parent.mkdir()
    bm_file(tmp_path).write_text("{not json", encoding="utf-8")
    assert db.load_bookmarks() == db.DEFAULT_BOOKMARKS
    assert "bookmarks" in capsys.readouterr().err


def test_wrong_shape_gives_defaults(monkeypatch, tmp_path):
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path))
    bm_file(tmp_path).parent.mkdir()
    bm_file(tmp_path).write_text('{"title": "x"}', encoding="utf-8")
    assert db.load_bookmarks() == db.DEFAULT_BOOKMARKS


def test_bad_entries_are_skipped(monkeypatch, tmp_path):
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path))
    bm_file(tmp_path).parent.mkdir()
    bm_file(tmp_path).write_text(json.dumps([
        {"title": "ok", "url": "https://ok/"},
        {"title": "no url"},
        "just a string",
        {"title": 3, "url": "https://x/"},
        {"title": "", "url": "https://untitled/"},
    ]), encoding="utf-8")
    assert db.load_bookmarks() == [("ok", "https://ok/"),
                                   ("https://untitled/", "https://untitled/")]


def test_unwritable_location_does_not_raise(monkeypatch, tmp_path, capsys):
    blocker = tmp_path / "file"
    blocker.write_text("x")
    monkeypatch.setenv("XDG_CONFIG_HOME", str(blocker))   # a file, not a dir
    assert db.save_bookmarks([("a", "https://a/")]) is False
    assert "could not save" in capsys.readouterr().err


def test_write_json_creates_dirs(monkeypatch, tmp_path):
    path = os.path.join(str(tmp_path), "a", "b", "c.json")
    assert config.write_json(path, {"k": 1})
    assert config.read_json(path) == {"k": 1}
    assert config.read_json(path + ".missing", default=[]) == []
