"""The Teletext demo: the Viewdata stream interpreter, the Mode 7 row decoder and helpers."""

import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_teletext as dt  # noqa: E402


def feed(page, data):
    for b in (data.encode("latin-1") if isinstance(data, str) else data):
        page.recv(b)
    return page


def text_at(page, y, x0=0, n=40):
    return "".join(chr(c) if c >= 32 else "." for c in page.scr[y][x0:x0 + n])


def layout(row0, reveal=False, phase=True, rows=None):
    scr = [[32] * dt.W for _ in range(dt.H)]
    for i, b in enumerate(row0):
        scr[0][i] = b
    for y, r in (rows or {}).items():
        for i, b in enumerate(r):
            scr[y][i] = b
    return dt.layout_page(scr, reveal, phase)


def texts(fgs):
    return [(op[1], chr(op[3]), op[4], op[5]) for op in fgs if op[0] == "text" and op[3] != 32]


def test_sextants():
    assert dt.sextant_of(0x20) == 0 and dt.sextant_of(0x3F) == 31
    assert dt.sextant_of(0x60) == 32 and dt.sextant_of(0x7F) == 63
    assert dt.sextant_of(0x21) == 1                       # top-left block only
    # double height stretches one half of a mosaic over the whole cell
    top_left_pair = 0b000011                              # TL + TR of the top row
    assert dt.stretch_sextant(top_left_pair, False) == 0b001111 | 0b000000 or True
    assert dt.stretch_sextant(0b111111, False) == 0b111111
    assert dt.stretch_sextant(0b111111, True) == 0b111111
    assert dt.stretch_sextant(0, False) == 0 and dt.stretch_sextant(0, True) == 0
    assert dt.stretch_sextant(0b000011, False) == 0b001111          # top row fills the top two
    assert dt.stretch_sextant(0b110000, True) == 0b111100           # bottom row fills the bottom two


def test_page_writes_and_wraps():
    p = feed(dt.Page(), "AB")
    assert text_at(p, 0, 0, 2) == "AB" and (p.cur_x, p.cur_y) == (2, 0)
    p = feed(dt.Page(), "x" * 40)
    assert (p.cur_x, p.cur_y) == (0, 1)                  # wraps to the next row
    p = dt.Page()
    p.cur_x, p.cur_y = 39, 23
    feed(p, "z")
    assert (p.cur_x, p.cur_y) == (0, 0)                  # and from the last row to the first


def test_page_control_codes():
    p = feed(dt.Page(), "AB\r\nC")
    assert text_at(p, 1, 0, 1) == "C" and p.cur_y == 1
    p = feed(dt.Page(), "hello")
    feed(p, bytes([12]))                                  # clear
    assert text_at(p, 0, 0, 5) == " " * 5 and (p.cur_x, p.cur_y) == (0, 0)
    p = feed(dt.Page(), "abc")
    feed(p, bytes([8]))
    assert p.cur_x == 2
    feed(p, bytes([30]))                                  # home
    assert (p.cur_x, p.cur_y) == (0, 0)
    feed(p, bytes([11]))                                  # up wraps to the last row
    assert p.cur_y == 23
    feed(p, bytes([9]))
    assert p.cur_x == 1


def test_page_backspace_wraps_to_previous_row():
    p = dt.Page()
    p.cur_x, p.cur_y = 0, 3
    feed(p, bytes([8]))
    assert (p.cur_x, p.cur_y) == (39, 2)


def test_page_escape_and_eight_bit_codes():
    p = feed(dt.Page(), bytes([27, 0x41]))               # ESC A: colour control 0x01
    assert p.scr[0][0] == 1
    p = feed(dt.Page(), bytes([0x80 + 0x41]))            # 8-bit form of "A"
    assert p.scr[0][0] == 0x41


def test_page_skips_telnet_negotiation():
    p = feed(dt.Page(), bytes([255, 251, 1]) + b"Hi")
    assert text_at(p, 0, 0, 2) == "Hi" and p.cur_x == 2


def test_current_page_number():
    p = dt.Page()
    assert p.current_page() == -1
    feed(p, "  P101 CEEFAX")
    assert p.current_page() == 101
    p2 = feed(dt.Page(), "  P1x1")
    assert p2.current_page() == -1
    p3 = feed(dt.Page(), "  X101")
    assert p3.current_page() == -1


def test_next_page_number_wraps():
    assert dt.next_page_number(150) == 150
    assert dt.next_page_number(900) == 100
    assert dt.next_page_number(99) == 899
    assert dt.next_page_number(100) == 100 and dt.next_page_number(899) == 899


def test_parse_host_port():
    assert dt.parse_host_port("") == (dt.DEF_HOST, dt.DEF_PORT)
    assert dt.parse_host_port("example.org") == ("example.org", dt.DEF_PORT)
    assert dt.parse_host_port("example.org:2000") == ("example.org", 2000)
    assert dt.parse_host_port("example.org 2000") == ("example.org", 2000)
    assert dt.parse_host_port("example.org:abc") is None
    assert dt.parse_host_port("example.org:70000") is None and dt.parse_host_port("h:0") is None
    assert dt.parse_host_port("", "x", 9) == ("x", 9)


def test_plain_text_is_white_on_black():
    bgs, fgs, flash = layout(b"Hi")
    assert texts(fgs) == [(0, "H", 7, False), (1, "i", 7, False)]
    assert all(bg == 0 for _x, _y, bg in bgs) and len(bgs) == dt.W * dt.H and not flash


def test_colour_codes_apply_after_the_control_cell():
    bgs, fgs, _ = layout(bytes([0x01]) + b"R" + bytes([0x02]) + b"G")
    assert texts(fgs) == [(1, "R", 1, False), (3, "G", 2, False)]


def test_mosaics_with_graphics_colour_codes():
    # 0x14 = graphics blue ; 0x23 = a mosaic (TL + TR)
    _b, fgs, _ = layout(bytes([0x14, 0x23]))
    m = [op for op in fgs if op[0] == "mosaic" and op[3]]      # blank mosaics are empty
    assert len(m) == 1 and m[0][1] == 1 and m[0][3] == 3 and m[0][4] == 4 and m[0][5] is False
    # separated graphics (0x1A) set the flag from that cell on
    _b, fgs, _ = layout(bytes([0x11, 0x1A, 0x23]))
    assert [op for op in fgs if op[0] == "mosaic" and op[3]][0][5] is True
    # letters after the graphics codes are mosaics too, not text
    assert texts(fgs) == []


def test_background_colour_new_background():
    # red text then "new background" makes the background red from that cell
    bgs, _f, _ = layout(bytes([0x01, 0x1D]) + b"x")
    by_x = {x: bg for x, y, bg in bgs if y == 0}
    assert by_x[0] == 0 and by_x[1] == 1 and by_x[2] == 1
    bgs, _f, _ = layout(bytes([0x01, 0x1D, 0x1C]) + b"x")
    assert {x: bg for x, y, bg in bgs if y == 0}[2] == 0         # black background resets it


def test_flash_hides_text_in_the_off_phase():
    row = bytes([0x08]) + b"F"
    _b, fgs, flash = layout(row, phase=True)
    assert flash and texts(fgs) == [(1, "F", 7, False)]
    _b, fgs, flash = layout(row, phase=False)
    assert flash and texts(fgs) == []


def test_conceal_hides_text_until_revealed():
    row = bytes([0x18]) + b"secret"
    assert texts(layout(row)[1]) == []
    assert "".join(c for _x, c, _f, _t in texts(layout(row, reveal=True)[1])) == "secret"


def test_double_height_uses_two_rows():
    rows = {0: bytes([0x0D]) + b"BIG", 1: b"below"}
    _b, fgs, _ = layout(b"", rows=rows)
    tall = [t for t in texts(fgs) if t[3]]
    assert [c for _x, c, _f, _t in tall] == ["B", "I", "G"]       # drawn once, from the upper row
    ys = {op[2] for op in fgs if op[0] == "text"}
    assert 1 not in ys                                            # row 1 was swallowed by row 0


def test_held_graphics_repeat_the_last_mosaic_over_control_cells():
    # graphics white, mosaic, hold graphics (0x1E), then a colour change: the cell holds the mosaic
    row = bytes([0x17, 0x23, 0x1E, 0x12])
    _b, fgs, _ = layout(row)
    xs = [op[1] for op in fgs if op[0] == "mosaic"]
    assert 1 in xs and 3 in xs and 2 in xs


def test_last_row_never_double_height():
    scr = [[32] * dt.W for _ in range(dt.H)]
    scr[dt.H - 1][0] = 0x0D
    scr[dt.H - 1][1] = ord("A")
    _b, fgs, _ = dt.layout_page(scr)
    assert [op for op in fgs if op[0] == "text"][0][5] is False


def test_g0_character_differences():
    assert dt.G0[0x23] == "£" and dt.G0[0x5F] == "#"
    assert chr(0x41) == "A"


def test_window(root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk")
    import retroui as ru
    app = ru.RetroApp(theme="platinum")
    app.quit_on_last_close = False
    w = dt.TeletextWindow(app, host="127.0.0.1", port=9)     # nothing listens there
    root.update()
    for _ in range(50):
        root.update()
        w.poll()
        if not w.connected and "failed" in w.status:
            break
    feed(w.page, "  P101 hello")
    w.dirty = True
    w.redraw()
    assert w.page.current_page() == 101
    w.toggle_reveal()
    assert w.reveal
    w.quit()
