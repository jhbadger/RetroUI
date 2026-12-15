"""The shared default theme in $XDG_CONFIG_HOME/retroui.json."""

import json
import os

import pytest

import retroui as ru
from retroui import config


@pytest.fixture
def cfg_file(tmp_path, monkeypatch):
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path))
    return tmp_path / "retroui.json"


def test_path_honours_xdg(cfg_file):
    assert config.config_path() == str(cfg_file)


def test_path_defaults_to_dot_config(monkeypatch, tmp_path):
    monkeypatch.delenv("XDG_CONFIG_HOME", raising=False)
    monkeypatch.setenv("HOME", str(tmp_path))
    assert config.config_path() == os.path.join(str(tmp_path), ".config", "retroui.json")


def test_relative_xdg_is_ignored(monkeypatch, tmp_path):
    monkeypatch.setenv("XDG_CONFIG_HOME", "relative/dir")
    monkeypatch.setenv("HOME", str(tmp_path))
    assert config.config_path() == os.path.join(str(tmp_path), ".config", "retroui.json")


def test_missing_file(cfg_file):
    assert config.load_config() == {}
    assert config.saved_theme() is None
    assert config.saved_theme("win95") == "win95"


@pytest.mark.parametrize("content", ["", "{not json", "[1, 2]", '"win95"', "\x00\xff"])
def test_bad_file_is_ignored(cfg_file, content):
    cfg_file.write_text(content, encoding="latin-1")
    assert config.load_config() == {}
    assert config.saved_theme("system6") == "system6"


@pytest.mark.parametrize("value", ["no-such-theme", 42, None, ["win95"]])
def test_bad_theme_value_falls_back(cfg_file, value):
    cfg_file.write_text(json.dumps({"theme": value}))
    assert config.saved_theme("amiga") == "amiga"


def test_save_and_load_round_trip(cfg_file):
    assert config.save_theme("win95")
    assert json.loads(cfg_file.read_text()) == {"theme": "win95"}
    assert config.saved_theme("system6") == "win95"


def test_save_keeps_other_keys_and_creates_dirs(tmp_path, monkeypatch):
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path / "a" / "b"))
    assert config.save_config(other=1)
    assert config.save_theme("motif")
    assert config.load_config() == {"other": 1, "theme": "motif"}
    assert os.listdir(str(tmp_path / "a" / "b")) == ["retroui.json"]   # no temp left


def test_unwritable_location_does_not_raise(tmp_path, monkeypatch, capsys):
    blocker = tmp_path / "file"
    blocker.write_text("x")
    monkeypatch.setenv("XDG_CONFIG_HOME", str(blocker))   # a file, not a dir
    assert config.save_theme("win95") is False
    assert "could not save" in capsys.readouterr().err


def test_set_theme_saves_only_when_asked(cfg_file, root):
    before = ru.get_theme()
    try:
        ru.set_theme("amiga")
        assert not cfg_file.exists()
        ru.set_theme("beos", save=True)
        assert json.loads(cfg_file.read_text()) == {"theme": "beos"}
    finally:
        ru.set_theme(before)


def test_retroapp_uses_saved_theme_but_explicit_wins(cfg_file, root):
    before = ru.get_theme()
    try:
        config.save_theme("warp4")
        ru.RetroApp()
        assert ru.get_theme().name == "warp4"
        ru.RetroApp(theme="gem")
        assert ru.get_theme().name == "gem"
        cfg_file.write_text("garbage")
        ru.RetroApp()
        assert ru.get_theme().name == "system6"
    finally:
        ru.set_theme(before)
