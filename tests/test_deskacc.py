"""Scrapbook, Key Caps and the picture clipboard."""

import pytest

import retroui as ru
from retroui import deskacc
from retroui.bits import Bits


@pytest.fixture
def app(root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk")
    app = ru.RetroApp(theme="system6")
    app.quit_on_last_close = False
    return app


class Clip:
    text = ""

    def clipboard_clear(self):
        self.text = ""

    def clipboard_append(self, s):
        self.text += s

    def clipboard_get(self):
        return self.text


def test_picture_clipboard():
    c, b = Clip(), Bits.from_art(["#.#", ".#."])
    assert deskacc.copy_item(c, deskacc.picture_item(b, objects=[1]))
    item = deskacc.paste_item(c)
    bits, mask = deskacc.item_picture(item)
    assert bits == b and mask.count() == 6 and item["objects"] == [1]
    c.text = "[RetroUI picture 00000000]"             # stale
    assert deskacc.paste_item(c) is None
    c.text = "words"
    assert deskacc.paste_item(c) == {"kind": "text", "text": "words"}


def test_scrapbook_keeps_things(app, monkeypatch):
    clip = [deskacc.picture_item(Bits(5, 5)), {"kind": "text", "text": "Hi"}]
    monkeypatch.setattr(deskacc, "paste_item", lambda w: clip.pop(0))
    monkeypatch.setattr(deskacc, "copy_item", lambda w, i: True)
    s = deskacc.ScrapbookWindow.open(app)
    s.paste()
    s.paste()
    assert [i["kind"] for i in deskacc.load_scrapbook()] == ["text", "picture"]
    s.scroll("scroll", 1, "units")
    assert s.at == 1
    s.cut()
    assert len(deskacc.load_scrapbook()) == 1
    s.close()
    assert deskacc.ScrapbookWindow.open(app).items == deskacc.load_scrapbook()
    deskacc.ScrapbookWindow.current.close()


def test_key_caps(app, root):
    k = deskacc.KeyCapsWindow(app, "Cairo")
    root.update()
    for x, y, w, h, c in k.keys():
        assert 0 <= x and x + w <= 15 * k.KEY + 17
    key = next(q for q in k.keys() if q[4] == "Shift")

    class E:
        x, y = key[0] + 3, key[1] + 3
    k.press(E)
    assert k.shift
    q = next(q for q in k.keys() if q[4] == "Q")
    E.x, E.y = q[0] + 3, q[1] + 3
    k.press(E)
    assert k.typed == "Q"
    k.win.destroy()


def test_print_makes_a_pdf(monkeypatch):
    seen = []
    monkeypatch.setattr("retroui.shell.open_with_system", seen.append)
    path = deskacc.print_pages([[(Bits(8, 8), 0, 0, 72, 72)]], "My / page")
    assert seen == [path] and path.endswith("My _ page.pdf")
    with open(path, "rb") as f:
        assert f.read(5) == b"%PDF-"
