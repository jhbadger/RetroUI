"""The one-bit graphics engine behind Easel, Drafting and Writer."""

import pytest

from retroui import bits as B
from retroui.bits import Bits


def art(b):
    return ["".join("#" if b.get(x, y) else "." for x in range(b.w)) for y in range(b.h)]


def test_tables_are_whole():
    assert len(B.PATTERNS) == 38 and all(len(p) == 8 for p in B.PATTERNS)
    assert len(B._TINY) == 95 * 5
    assert B.BLACK == b"\xff" * 8 and B.WHITE == bytes(8)


def test_spans_fill_and_modes():
    b = Bits(10, 6)
    b.fill(b.mask(B.rect_spans(2, 1, 8, 5)))
    assert b.count() == 24 and b.bbox() == (2, 1, 8, 5)
    b.fill(b.mask(B.rect_spans(0, 0, 10, 6)), B.GRAY, "or")
    assert b.get(3, 2) and b.count() == 24 + (60 - 24) // 2
    b.fill(b.mask(B.rect_spans(0, 0, 10, 6)), B.WHITE)
    assert not b.count()
    b.fill(b.mask(B.rect_spans(-5, -5, 50, 50)), mode="xor")     # clipped
    assert b.count() == 60


def test_oval_is_symmetrical():
    b = Bits(21, 15)
    b.fill(b.mask(B.oval_spans(0, 0, 21, 15)))
    assert b == b.flipped_h() == b.flipped_v()
    assert not b.get(0, 0) and b.get(10, 0) and b.get(0, 7)


def test_turns_and_flips():
    b = Bits.from_art(["##.", "#.."])
    assert art(b.rotated()) == ["..", "#.", "##"]
    assert b.rotated().rotated(False) == b
    assert art(b.flipped_h()) == [".##", "..#"]
    assert art(b.scaled(6, 4)) == ["####..", "####..", "##....", "##...."]


def test_flood_stops_at_lines():
    b = Bits(12, 12)
    b.fill(b.mask(B.rect_spans(2, 2, 10, 10)))
    b.fill(b.mask(B.rect_spans(3, 3, 9, 9)), B.WHITE)
    b.fill(b.flood(5, 5), B.BLACK)
    assert b.count() == 64
    b.fill(b.flood(0, 0), B.BLACK)
    assert b.count() == 144


def test_trace_edges():
    b = Bits.from_art([".....", ".....", "..#..", ".....", "....."])
    t = b.traced()
    assert not t.get(2, 2) and t.get(1, 2) and t.get(2, 1) and t.get(3, 2)
    assert b.traced(shadow=True).count() > t.count()


def test_lasso_shrinks_and_keeps_enclosed_white():
    b = Bits(30, 30)
    b.fill(b.mask(B.rect_spans(10, 10, 20, 20)))
    b.fill(b.mask(B.rect_spans(12, 12, 18, 18)), B.WHITE)
    m = b.lasso([(3, 3), (27, 3), (27, 27), (3, 27)])
    assert m.bbox() == (10, 10, 20, 20) and m.count() == 100
    b.fill(b.mask(B.rect_spans(18, 14, 20, 16)), B.WHITE)        # a way out
    assert b.lasso([(3, 3), (27, 3), (27, 27), (3, 27)]).count() == b.count()
    assert Bits(30, 30).lasso([(3, 3), (27, 3), (27, 27)]) is None


def test_macpaint_round_trip():
    page = Bits(B.PAGE_W, B.PAGE_H)
    page.fill(page.mask(B.oval_spans(50, 60, 400, 500)), B.PATTERNS[7])
    pats = [bytes([i] * 8) for i in range(38)]
    data = B.write_macpaint(page, pats)
    assert B.is_macpaint(data)
    got, gp = B.read_macpaint(data)
    assert got == page and list(gp) == pats
    with pytest.raises(ValueError):
        B.read_macpaint(b"nonsense")


def test_pack_bits():
    raw = b"\0" * 200 + bytes(range(100)) + b"ab" * 40
    assert B.unpack_bits(B.pack_bits(raw), len(raw))[0:len(raw)] == raw or \
        B.unpack_bits(B.pack_bits(raw), len(raw))[0] == raw


def test_json_round_trip():
    b = Bits.from_art(["#.#.#.#.#", ".#.#.#.#."])
    assert Bits.from_json(b.to_json()) == b


def test_grey_to_dots():
    g = B.GreyPicture(64, 64, bytes([128]) * 4096)
    for method in ("dither", "halftone"):
        assert 0.35 < g.to_bits(method).count() / 4096 < 0.65
    assert B.GreyPicture(8, 8, bytes([0]) * 64).to_bits("line").count() == 64
    assert (g.resized(10, 7).w, g.resized(10, 7).h) == (10, 7)


def test_pdf():
    b = Bits(16, 16)
    pdf = B.make_pdf([[(b, 10, 10, 100, 100)], []])
    assert pdf.startswith(b"%PDF-") and pdf.rstrip().endswith(b"%%EOF")
    assert pdf.count(b"/Type /Page ") + pdf.count(b"/Type /Page\n") + pdf.count(b"/Type/Page/") >= 2


def test_text_layout_carets():
    t = B.TextLayout("Hello there world", "Geneva", 12, width=60)
    assert len(t.lines) >= 2 and t.width <= 60
    x0, y0, h = t.caret(0)
    x1, y1, _ = t.caret(len("Hello there world"))
    assert y1 > y0 and h > 5
    assert t.index_at(*t.caret(3)[:2]) == 3
    page = Bits(80, 80)
    t.draw(page, 5, 5)
    assert page.count() > 50
