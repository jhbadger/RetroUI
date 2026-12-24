"""Writer: documents, files and printing, then the window."""

import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_writer as dw  # noqa: E402
import retroui as ru  # noqa: E402
from retroui import bits as B  # noqa: E402
from retroui import deskacc  # noqa: E402
from retroui.bits import Bits  # noqa: E402

P = dw.PLAIN
BOLD, BIG = P._replace(b=True), P._replace(size=24, outline=True, font="Athens")
RULED = dict(dw.RULER, left=0.5, indent=1, right=5, tabs=[[1.75, "left"], [4.75, "decimal"]],
             spacing=1.5, align="center")
PIC = dict(bits=Bits.solid(20, 10).to_json(), mask=None, x=30, w=40, h=20)
DOC = [("text", "Plain & <simple>\t", P), ("text", "bold\n", BOLD), ("ruler", RULED),
       ("text", "Big One", BIG), ("text", "\nH", P), ("text", "2", P._replace(rise=-1)),
       ("text", "O\n", P), ("picture", PIC), ("text", "\nend", P)]


def test_html_round_trip(tmp_path):
    p = str(tmp_path / "a.html")
    dw.write_html(p, DOC, "A")
    assert dw.read_file(p) == DOC


def test_older_writer_files_still_open(tmp_path):
    p = tmp_path / "old.html"
    p.write_text('<!DOCTYPE html>\n<html><head><meta charset="utf-8"><meta name="generator" '
                 'content="RetroUI Writer"><title>x</title></head><body style="font-family: serif">'
                 'One <b><u>two</u></b><br>\n<br>\nthree</body></html>\n')
    assert dw.read_file(str(p)) == [("text", "One ", P), ("text", "two", P._replace(b=True, u=True)),
                                    ("text", "\n\nthree", P)]


def test_other_peoples_html_and_text(tmp_path):
    p = tmp_path / "x.html"
    p.write_text("<html><body><h1>Title</h1>\n<p>Some\n <i>text</i></p><ul><li>a<li>b</ul></body></html>")
    assert "".join(i[1] for i in dw.read_file(str(p))) == "Title\nSome text\n• a\n• b"
    p = tmp_path / "x.txt"
    p.write_bytes("caf\xe9\r\n".encode("latin-1"))
    assert dw.read_file(str(p)) == [("text", "café\n", P)]


def lines(text, **ruler):
    return dw.compose([("ruler", dict(dw.RULER, **ruler)), ("text", text, P)])


def test_line_breaking_and_alignment():
    text = "the quick brown fox jumps over the lazy dog " * 4
    got = lines(text, right=3, align="full")
    assert len(got) > 3
    ends = [x + dw._width(w) for _, _, words, _ in got for x, w in words[-1:]]
    assert all(abs(e - 216) < 1.5 for e in ends[:-1]) and ends[-1] < 215
    ragged = lines(text, right=3)
    assert ["".join(c for _, w in q[2] for c, _ in w) for q in ragged] == \
        ["".join(c for _, w in q[2] for c, _ in w) for q in got]
    x, w = lines("mid", align="center")[0][2][0]
    assert x + dw._width(w) / 2 == pytest.approx(216, abs=1)
    first, second = lines(text, left=1, indent=0.5)[:2]
    assert first[2][0][0] == 36 and second[2][0][0] == 72


def test_tabs():
    tabs = [[1.75, "left"], [4.75, "decimal"]]
    (_, _, words, _), = lines("a\tb\t12.50", tabs=tabs)
    assert words[1][0] == 126
    x, w = words[2]
    assert x + dw._width(w[:2]) == pytest.approx(4.75 * 72)


def test_spacing_and_pages():
    one, two = lines("a\nb"), lines("a\nb", spacing=2)
    assert two[0][0] == 2 * one[0][0]
    pages = dw.print_layout([("text", "line\n" * 100, P)], 72)
    assert len(pages) >= 2 and all(p[0][0].count() for p in pages)
    assert dw.print_layout(DOC, 144)[0][0][0].count()


# ---- the window ----------------------------------------------------------------
class Ev:
    def __init__(self, x=0, y=0, state=0, **kw):
        self.x, self.y, self.state = x, y, state
        self.__dict__.update(kw)


@pytest.fixture
def doc(root, real_tk, monkeypatch):
    if not real_tk:
        pytest.skip("needs real Tk")
    held = {}
    monkeypatch.setattr(deskacc, "copy_item", lambda w, i: bool(held.update(i=i)) or True)
    monkeypatch.setattr(deskacc, "paste_item", lambda w: held.get("i"))
    app = ru.RetroApp(theme="system6")
    app.quit_on_last_close = False
    q = dw.Document(app, blank=True)
    q.held = held
    root.update()
    yield q
    q.changed = False
    q.close()


def type_in(q, s):
    for c in s:
        q.on_key(Ev(char=c, keysym=c))


def test_content_survives_the_widget(doc, root):
    doc.show(DOC)
    root.update()
    assert doc.content() == DOC
    doc.rulers.set(0)
    doc.rule()
    root.update()
    assert doc.content() == DOC


def test_typing_styles_undo(doc):
    type_in(doc, "ab")
    doc.toggle("b")
    type_in(doc, "cd")
    doc.set_style("size", 24)
    doc.toggle("outline")
    type_in(doc, "ef")
    assert doc.content() == [("text", "ab", P), ("text", "cd", BOLD),
                             ("text", "ef", BOLD._replace(size=24, outline=True))]
    doc.select_all()
    doc.plain()
    assert [i[1] for i in doc.content()] == ["abcd", "ef"]
    assert doc.selection() == ("1.0", "1.6")
    doc.edit("undo")
    assert len(doc.content()) == 3
    doc.edit("undo")
    assert doc.content() == []
    doc.edit("redo")
    doc.edit("redo")
    assert len(doc.content()) == 2


def test_rulers(doc, root):
    type_in(doc, "one\ntwo\nthree")
    doc.text.mark_set("insert", "2.1")
    doc.insert_ruler()
    root.update()
    (line, bar), = doc.ruler_bars()
    assert line == 2 and doc.text.get("3.0", "3.end") == "two"
    bar.press(Ev(12, 35))                             # out of the tab well
    bar.motion(Ev(126, 20))
    bar.release(Ev(126, 20))
    assert bar.data["tabs"] == [[1.75, "left"]]
    x = next(x for x, c in bar.cells() if c == ("align", "center"))
    bar.press(Ev(x + 3, 35))
    assert doc.text.tag_cget("p:0", "justify") == "center"
    assert "p:0" in doc.text.tag_names("4.0") and "p:0" not in doc.text.tag_names("1.0")
    bar.press(Ev(429, 21))
    bar.motion(Ev(360, 21))
    bar.release(Ev(360, 21))
    assert bar.data["right"] == 5
    doc.text.mark_set("insert", "3.0")
    assert doc.on_key(Ev(char="\x7f", keysym="BackSpace")) == "break"
    bar.press(Ev(126, 19))
    bar.release(Ev(126, 90))                          # thrown away
    assert not bar.data["tabs"]
    doc.remove_ruler()
    assert doc.plain_text() == "one\ntwo\nthree"
    doc.edit("undo")
    assert len(doc.ruler_bars()) == 1


def test_pictures(doc, root):
    type_in(doc, "above")
    doc.held["i"] = deskacc.picture_item(Bits.solid(60, 30))
    doc.paste()
    root.update()
    assert [i[0] for i in doc.content()] == ["text", "picture", "text"]
    box = next(iter(doc.inside.values()))
    box.press(Ev(10, 10))
    box.motion(Ev(110, 10))
    box.release(Ev(110, 10))
    assert box.data["x"] == 100 and doc.picked is box
    box.press(Ev(160, 30))
    box.motion(Ev(180, 60))
    box.release(Ev(180, 60))
    assert (box.data["w"], box.data["h"]) == (80, 60)
    doc.copy()
    doc.clear()
    assert [i[0] for i in doc.content()] == ["text"]
    doc.edit("undo")
    assert doc.content()[1][1]["w"] == 80


def test_find_and_change(doc):
    doc.show([("text", "Cat and cat, ", P), ("text", "CAT", BIG), ("text", " end", P)])
    doc.text.mark_set("insert", "1.0")
    assert doc.find("cat") and doc.selection() == ("1.0", "1.3")
    assert doc.find("cat") and doc.selection()[0] == "1.8"
    assert doc.change("cat", "dog")
    assert doc.change_all("cat", "newt") == 2
    assert doc.plain_text() == "newt and dog, newt end"
    assert ("text", "newt", BIG) in doc.content()
    assert not doc.find("zebra")
    doc.open_finder()
    doc.finder.close()


def test_rich_copy_and_files(doc, tmp_path):
    doc.show(DOC)
    doc.select_all()
    doc.copy()
    assert dw.OBJECT not in doc.held["i"]["text"]
    doc.show([])
    doc.paste()
    assert doc.content() == DOC
    p = str(tmp_path / "a.html")
    assert doc.write(p) and not doc.dirty()
    assert doc.load(p) and doc.content() == DOC and not doc.dirty()
    q = tmp_path / "a.txt"
    doc.write(str(q))
    assert "Big One" in q.read_text() and dw.OBJECT not in q.read_text()
