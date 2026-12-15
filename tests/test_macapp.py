"""Icons and .app bundles (retroui.macapp); no display needed."""

import os
import plistlib
import struct

import pytest

from retroui import macapp


def test_pixel_art_png_sizes():
    icon = macapp.Icon.pixel_art(["KW", "WK"], {"K": (0, 0, 0), "W": (255, 255, 255)},
                                 plate=(10, 20, 30))
    for size in (16, 64, 128):
        data = icon.png(size)
        assert macapp.png_size(data) == (size, size)


def test_sampler_icon_and_icns_roundtrip(tmp_path):
    icon = macapp.Icon(lambda x, y: (255, 0, 0) if x < 0.5 else None)
    data = icon.icns()
    assert data[:4] == b"icns"
    assert struct.unpack(">I", data[4:8])[0] == len(data)
    pngs = macapp.icns_pngs(data)
    assert {16, 32, 64, 128, 256, 512, 1024} <= set(pngs)
    path = tmp_path / "x.icns"
    path.write_bytes(data)
    assert macapp.png_size(macapp.Icon(str(path)).png(64)) == (64, 64)


def test_uses_uv(tmp_path):
    a = tmp_path / "a.py"
    a.write_text("# /// script\n# dependencies = []\n# ///\nprint(1)\n")
    b = tmp_path / "b.py"
    b.write_text("print(1)\n")
    assert macapp.uses_uv(str(a)) and not macapp.uses_uv(str(b))


def test_build_app(tmp_path):
    script = tmp_path / "hello.py"
    script.write_text("print('hi')\n")
    app = macapp.build_app(str(script), name="Hello World", dest=str(tmp_path),
                           documents=[("Text", ["txt"])], standalone=True)
    assert app == str(tmp_path / "Hello World.app")
    contents = os.path.join(app, "Contents")
    with open(os.path.join(contents, "Info.plist"), "rb") as fh:
        info = plistlib.load(fh)
    assert info["CFBundleExecutable"] == "Hello World"
    assert info["CFBundleIdentifier"] == "org.retroui.hello-world"
    assert info["CFBundleDocumentTypes"][0]["CFBundleTypeExtensions"] == ["txt"]
    launcher = os.path.join(contents, "MacOS", "Hello World")
    assert os.access(launcher, os.X_OK)
    assert open(os.path.join(contents, "Resources", "AppIcon.icns"), "rb").read(4) == b"icns"
    assert os.path.isfile(os.path.join(contents, "Resources", "hello.py"))
    assert os.path.isfile(os.path.join(contents, "Resources", "retroui", "macapp.py"))


def test_handle_app_args(tmp_path, capsys):
    script = tmp_path / "s.py"
    script.write_text("")
    assert not macapp.handle_app_args(["win95"], str(script))
    out = tmp_path / "i.png"
    assert macapp.handle_app_args(["--icon-png", "32", str(out)], str(script))
    assert macapp.png_size(out.read_bytes()) == (32, 32)
