"""The Reader demo: EPUB parsing, HTML extraction, maths, preferences, and a window smoke test."""

import pathlib
import sys
import zipfile

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_reader as dr  # noqa: E402

CONTAINER = """<?xml version="1.0"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
 <rootfiles><rootfile full-path="OEBPS/content.opf"
  media-type="application/oebps-package+xml"/></rootfiles></container>"""

OPF = """<?xml version="1.0"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0">
 <metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>Test Book</dc:title></metadata>
 <manifest>
  <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
  <item id="c1" href="ch1.xhtml" media-type="application/xhtml+xml"/>
  <item id="c2" href="text/ch2.xhtml" media-type="application/xhtml+xml"/>
 </manifest>
 <spine><itemref idref="c1"/><itemref idref="c2"/></spine>
</package>"""

NAV = """<html xmlns:epub="http://www.idpf.org/2007/ops"><body>
<nav epub:type="toc"><ol>
 <li><a href="ch1.xhtml">One</a>
  <ol><li><a href="ch1.xhtml#sec">One point one</a></li></ol></li>
 <li><a href="text/ch2.xhtml">Two</a></li>
</ol></nav></body></html>"""

CH1 = """<html><body><h1>One</h1>
<p>Hello <b>bold</b> and <i>italic</i> world.</p>
<ul><li>apple</li><li>banana</li></ul>
<h2 id="sec">Section</h2><p>Second <a href="text/ch2.xhtml">link</a>.</p>
</body></html>"""

CH2 = "<html><body><h1>Two</h1><p>The end &amp; more.</p></body></html>"


def make_epub(folder, name="book.epub"):
    path = folder / name
    with zipfile.ZipFile(path, "w") as z:
        z.writestr("mimetype", "application/epub+zip")
        z.writestr("META-INF/container.xml", CONTAINER)
        z.writestr("OEBPS/content.opf", OPF)
        z.writestr("OEBPS/nav.xhtml", NAV)
        z.writestr("OEBPS/ch1.xhtml", CH1)
        z.writestr("OEBPS/text/ch2.xhtml", CH2)
    return str(path)


def test_book_structure(tmp_path):
    b = dr.Book(make_epub(tmp_path))
    assert b.title == "Test Book"
    assert b.chapters == ["OEBPS/ch1.xhtml", "OEBPS/text/ch2.xhtml"]
    assert b.index["OEBPS/text/ch2.xhtml"] == 1
    assert [(d, t) for d, t, _, _ in b.toc] == [(0, "One"), (1, "One point one"), (0, "Two")]
    assert b.toc[1][3] == "sec"
    assert b.chapter_title["OEBPS/ch1.xhtml"] == "One"
    assert b.read("oebps/CH1.xhtml") is not None          # names match without regard to case
    assert b.read("missing.xhtml") is None


def test_resolve():
    assert dr.Book.resolve("OEBPS", "text/ch2.xhtml#x") == "OEBPS/text/ch2.xhtml"
    assert dr.Book.resolve("OEBPS/text", "../ch1.xhtml") == "OEBPS/ch1.xhtml"
    assert dr.Book.resolve("OEBPS", "a%20b.xhtml") == "OEBPS/a b.xhtml"
    assert dr.Book.resolve("OEBPS", "") == ""


def test_not_an_epub(tmp_path):
    p = tmp_path / "bad.epub"
    p.write_text("not a zip")
    with pytest.raises(Exception):
        dr.Book(str(p))


def extract(html):
    p = dr.Extractor()
    p.feed(html)
    p.flush()
    return p


def test_extractor_blocks_and_links(tmp_path):
    b = dr.Book(make_epub(tmp_path))
    p = extract(dr.decode(b.read(b.chapters[0])))
    kinds = [blk[0] for blk in p.blocks]
    assert "p" in kinds and "li" in kinds
    texts = [dr.STRIP_RE.sub("", blk[1]) for blk in p.blocks if blk[0] in ("p", "li")]
    assert "Hello bold and italic world." in texts
    assert "apple" in texts and "banana" in texts
    assert any(blk[0] == "anchor" and blk[1] == "sec" for blk in p.blocks)
    assert p.links == ["text/ch2.xhtml"]


def test_extractor_headings_and_entities(tmp_path):
    b = dr.Book(make_epub(tmp_path))
    p = extract(dr.decode(b.read(b.chapters[1])))
    heads = [blk for blk in p.blocks if blk[0] == "p" and blk[6]]
    assert heads and heads[0][6] == 1
    assert any("The end & more." in dr.STRIP_RE.sub("", blk[1]) for blk in p.blocks)


def test_decode_handles_encodings():
    assert dr.decode("é".encode("utf-8")) == "é"
    assert dr.decode(b"\xef\xbb\xbfhi") == "hi" or dr.decode(b"\xef\xbb\xbfhi").endswith("hi")
    assert isinstance(dr.decode(b"\xff\xfeh\x00i\x00"), str)


def test_image_size():
    png = (dr.PNG_SIG + b"\x00\x00\x00\rIHDR" + (30).to_bytes(4, "big")
           + (20).to_bytes(4, "big") + b"\x08\x02\x00\x00\x00")
    assert dr.image_size(png) == (30, 20)
    assert dr.image_size(b"GIF89a\x05\x00\x07\x00") == (5, 7)
    assert dr.image_size(b"nonsense") is None


def test_scale_ratio_and_family():
    for f in (0.9, 0.5, 0.33, 0.25, 0.1):
        z, s = dr.scale_ratio(f)
        assert z >= 1 and s >= 1 and abs(z / s - f) < 0.2
    assert dr.pick_family(("A", "B", "C"), {"B", "C"}, "X") == "B"
    assert dr.pick_family(("A",), set(), "X") == "X"


def test_mathml_to_text():
    root = dr.Extractor()
    root.feed('<math display="block"><mfrac><mi>a</mi><mn>2</mn></mfrac></math>')
    root.flush()
    maths = [b for b in root.blocks if b[0] == "math"]
    assert maths
    text = dr.tex_fallback(maths[0][1])
    assert "a" in text and "2" in text


def test_state_roundtrip(tmp_path, monkeypatch):
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path / "cfg"))
    monkeypatch.setattr(dr, "LEGACY_STATE", str(tmp_path / "none.json"))
    assert dr.load_state() == {"prefs": {}, "books": {}}
    st = {"prefs": {"size": 20, "theme": "Dark"}, "books": {"/x.epub": {"chapter": 3, "pos": "5.0"}}}
    assert dr.save_state(st)
    assert dr.load_state() == st


def test_state_carries_over_from_tkreader(tmp_path, monkeypatch):
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path / "cfg"))
    legacy = tmp_path / "old.json"
    legacy.write_text('{"prefs": {"theme": "Sepia"}, "books": {}}')
    monkeypatch.setattr(dr, "LEGACY_STATE", str(legacy))
    assert dr.load_state()["prefs"]["theme"] == "Sepia"
    legacy.write_text("garbage")
    assert dr.load_state() == {"prefs": {}, "books": {}}


def test_window(tmp_path, root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk (fonts, text widget)")
    import retroui as ru
    epub = make_epub(tmp_path)
    app = ru.RetroApp(theme="platinum")
    app.quit_on_last_close = False
    w = dr.ReaderWindow(app)
    w.step(1)                                   # nothing open: harmless
    w.zoom(1)
    w.find_next()
    assert w.load(epub) is True
    assert w.book.title == "Test Book" and w.ci == 0
    assert w.toc_items == [(0, ""), (0, "sec"), (1, "")]
    w.step(1)
    assert w.ci == 1
    w.step(-1)
    assert w.ci == 0
    w.zoom(0)
    w.change_measure()
    w.var_find.set("Hello")
    w.show_find()
    w.find_changed()
    assert w.nhits == 1
    w.quit()
