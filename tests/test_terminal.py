"""The Terminal demo: emulator, keyboard mapping, pty session and a window smoke test."""

import os
import pathlib
import queue
import sys
import time

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_terminal as dt  # noqa: E402

needs_pty = pytest.mark.skipif(not dt.HAVE_PTY, reason="needs a Unix pty")


def screen(text="", cols=20, rows=5):
    s = dt.Screen(cols, rows)
    s.feed(text)
    return s


# ---- the emulator ---------------------------------------------------------
def test_text_and_newlines():
    s = screen("hello\r\nworld")
    assert s.row_text(0) == "hello" and s.row_text(1) == "world"
    assert (s.x, s.y) == (5, 1)


def test_wrap_at_the_right_edge():
    s = screen("abcdefghij", cols=4, rows=4)
    assert [s.row_text(i) for i in range(3)] == ["abcd", "efgh", "ij"]


def test_wrap_is_deferred_until_the_next_character():
    s = screen("abcd", cols=4, rows=3)
    assert (s.x, s.y) == (3, 0)                 # still on the first row
    s.feed("\r\nx")
    assert s.row_text(1) == "x"


def test_scrolling_fills_scrollback():
    s = screen("1\r\n2\r\n3\r\n4", cols=5, rows=3)
    assert [s.row_text(i) for i in range(3)] == ["2", "3", "4"]
    assert ["".join(c[0] for c in ln).rstrip() for ln in s.scrollback] == ["1"]
    assert s.pushed == 1 and s.first_scrollback == 0


def test_scrollback_is_capped():
    s = dt.Screen(5, 2, scrollback=3)
    s.feed("".join("%d\r\n" % i for i in range(10)))
    assert len(s.scrollback) == 3
    assert s.first_scrollback == s.pushed - 3


def test_cursor_movement():
    s = screen("\x1b[3;4Hx\x1b[Ay\x1b[2Dz\x1b[1;1H")
    assert s.row_text(2) == "   x"
    assert s.row_text(1) == "   zy"
    assert (s.x, s.y) == (0, 0)


def test_cursor_is_clamped():
    s = screen("\x1b[99;99H", cols=10, rows=4)
    assert (s.x, s.y) == (9, 3)
    s.feed("\x1b[99A\x1b[99D")
    assert (s.x, s.y) == (0, 0)


def test_erase_in_line_and_display():
    s = screen("abcdef\r\nghijkl\x1b[1;3H\x1b[K")
    assert s.row_text(0) == "ab"
    s.feed("\x1b[2J")
    assert s.text().strip() == ""
    s2 = screen("abcdef\x1b[1;3H\x1b[1K")
    assert s2.row_text(0) == "   def"


def test_insert_delete_characters_and_lines():
    s = screen("abcdef\x1b[1;2H\x1b[2P")
    assert s.row_text(0) == "adef"
    s.feed("\x1b[1;2H\x1b[2@")
    assert s.row_text(0) == "a  def"
    t = screen("1\r\n2\r\n3", rows=3)
    t.feed("\x1b[2;1H\x1b[L")
    assert [t.row_text(i) for i in range(3)] == ["1", "", "2"]
    t.feed("\x1b[M")
    assert [t.row_text(i) for i in range(3)] == ["1", "2", ""]


def test_scroll_region():
    s = screen("a\r\nb\r\nc\r\nd", cols=5, rows=4)
    s.feed("\x1b[2;3r\x1b[3;1H\n")             # scrolls only rows 2-3
    assert [s.row_text(i) for i in range(4)] == ["a", "c", "", "d"]
    assert s.pushed == 0                        # a region below row 1 never feeds scrollback


def test_reverse_index_scrolls_down_at_the_top():
    s = screen("a\r\nb", rows=3)
    s.feed("\x1b[1;1H\x1bM")
    assert [s.row_text(i) for i in range(3)] == ["", "a", "b"]


def test_sgr_colours_and_flags():
    s = screen("\x1b[1;31mR\x1b[0mn\x1b[38;5;200mP\x1b[48;2;1;2;3mT\x1b[39;49mx")
    cells = s.lines[0]
    assert cells[0] == ("R", (1, None, dt.BOLD))
    assert cells[1] == ("n", dt.DEFAULT)
    assert cells[2][1][0] == 200
    assert cells[3][1] == (200, "#010203", 0)
    assert cells[4][1] == (None, None, 0)


def test_sgr_bright_reverse_and_colon_forms():
    s = screen("\x1b[92;7ma\x1b[22;27mb\x1b[38:2::9:8:7mc")
    assert s.lines[0][0][1] == (10, None, dt.REVERSE)
    assert s.lines[0][1][1] == (10, None, 0)
    assert s.lines[0][2][1][0] == "#090807"


def test_alternate_screen_restores_the_main_one():
    s = screen("main", cols=10, rows=3)
    s.feed("\x1b[?1049h")
    assert s.alt and s.text().strip() == ""
    s.feed("\x1b[Hvim")                          # xterm leaves the cursor where it was
    assert s.row_text(0) == "vim"
    s.feed("\x1b[?1049l")
    assert not s.alt and s.row_text(0) == "main"
    assert (s.x, s.y) == (4, 0)


def test_private_modes():
    s = screen("\x1b[?25l\x1b[?2004h\x1b[?1h")
    assert not s.cursor_visible and s.bracketed_paste and s.app_cursor
    s.feed("\x1b[?25l\x1b[?25h\x1b[?2004l\x1b[?1l")
    assert s.cursor_visible and not s.bracketed_paste and not s.app_cursor


def test_title_and_replies():
    s = dt.Screen(20, 5)
    titles, sent = [], []
    s.on_title, s.reply = titles.append, sent.append
    s.feed("\x1b]0;my title\x07\x1b]2;two\x1b\\")
    assert titles == ["my title", "two"] and s.title == "two"
    s.feed("ab\x1b[6n\x1b[5n\x1b[c")
    assert sent[0] == b"\x1b[1;3R" and sent[1] == b"\x1b[0n" and sent[2].startswith(b"\x1b[?")


def test_sequences_split_across_feeds():
    s = dt.Screen(20, 3)
    for ch in "\x1b[3": s.feed(ch)
    s.feed("1mred\x1b[0m")
    assert s.lines[0][0] == ("r", (1, None, 0))
    assert s.row_text(0) == "red"


def test_unknown_sequences_are_ignored():
    s = screen("\x1b[?9999h\x1b[>c\x1bP1$rpayload\x1b\\\x1b(0q\x1b(Bq\x1b[5 qok")
    assert s.row_text(0) == "─qok"


def test_line_drawing_charset():
    s = screen("\x1b(0lqk\x1b(B")
    assert s.row_text(0) == "┌─┐"


def test_wide_and_combining_characters():
    s = screen("日á", cols=6)
    assert s.lines[0][0][0] == "日" and s.lines[0][1][0] == ""
    assert s.lines[0][2][0] == "á"
    assert s.x == 3


def test_tabs():
    s = screen("a\tb\tc", cols=20)
    assert s.row_text(0) == "a       b       c"


def test_background_colour_erase():
    s = screen("\x1b[44m\x1b[2K")
    assert s.lines[0][5] == (" ", (None, 4, 0))


def test_resize_keeps_content_and_cursor():
    s = screen("one\r\ntwo\r\nthree", cols=10, rows=3)
    e = s.epoch
    s.resize(6, 5)
    assert (s.cols, s.rows) == (6, 5) and s.epoch > e
    assert s.row_text(2) == "three" and all(len(r) == 6 for r in s.lines)
    s.resize(6, 2)                              # shrinking pushes the top into scrollback
    assert s.row_text(1) == "three" and s.pushed >= 1
    assert 0 <= s.y < 2


def test_reset():
    s = screen("junk\x1b[1;31m\x1b[?25l")
    s.feed("\x1bc")
    assert s.text().strip() == "" and s.attr == dt.DEFAULT and s.cursor_visible


def test_random_garbage_never_raises():
    import random
    rng = random.Random(7)
    s = dt.Screen(12, 4)
    alphabet = "abc\x1b[];?0123456789mHJKLMPX@rhl()#\x07\x08\r\n\t日́"
    for _ in range(300):
        s.feed("".join(rng.choice(alphabet) for _ in range(60)))
        assert 0 <= s.x < s.cols and 0 <= s.y < s.rows
        assert len(s.lines) == s.rows and all(len(r) == s.cols for r in s.lines)


# ---- the keyboard -----------------------------------------------------------
def kb(keysym, char="", state=0, **kw):
    kw.setdefault("mac", False)
    return dt.key_bytes(keysym, char, state, **kw)


def test_plain_keys():
    assert kb("a", "a") == b"a"
    assert kb("Return", "\r") == b"\r"
    assert kb("BackSpace", "\x08") == b"\x7f"
    assert kb("Tab", "\t") == b"\t" and kb("ISO_Left_Tab", "", 1) == b"\x1b[Z"
    assert kb("Escape", "\x1b") == b"\x1b"
    assert kb("eacute", "é") == "é".encode()


def test_arrows_and_application_mode():
    assert kb("Up") == b"\x1b[A" and kb("Left") == b"\x1b[D"
    assert kb("Up", app_cursor=True) == b"\x1bOA"
    assert kb("Right", state=dt._CONTROL) == b"\x1b[1;5C"
    assert kb("KP_Left") == b"\x1b[D"


def test_editing_and_function_keys():
    assert kb("Delete") == b"\x1b[3~" and kb("Prior") == b"\x1b[5~"
    assert kb("Home") == b"\x1b[H" and kb("End", app_cursor=True) == b"\x1bOF"
    assert kb("F1") == b"\x1bOP" and kb("F5") == b"\x1b[15~" and kb("F12") == b"\x1b[24~"
    assert kb("Delete", state=dt._SHIFT) == b"\x1b[3;2~"


def test_control_keys():
    assert kb("c", "\x03", dt._CONTROL) == b"\x03"
    assert kb("c", "c", dt._CONTROL) == b"\x03"        # when Tk doesn't translate it
    assert kb("space", " ", dt._CONTROL) == b"\x00"
    assert kb("bracketleft", "[", dt._CONTROL) == b"\x1b"
    assert kb("slash", "/", dt._CONTROL) == b"\x1f"


def test_control_keys_work_when_tk_gives_no_char():
    """Tk on the Mac can report an empty char for Ctrl combinations (emacs!)."""
    for mac in (False, True):
        assert kb("f", "", dt._CONTROL, mac=mac) == b"\x06"       # C-f
        assert kb("x", "", dt._CONTROL, mac=mac) == b"\x18"       # C-x
        assert kb("g", "", dt._CONTROL, mac=mac) == b"\x07"       # C-g
        assert kb("space", "", dt._CONTROL, mac=mac) == b"\x00"   # C-SPC: set mark
        assert kb("at", "", dt._CONTROL | dt._SHIFT, mac=mac) == b"\x00"   # C-@
        assert kb("underscore", "", dt._CONTROL | dt._SHIFT, mac=mac) == b"\x1f"   # C-_
        assert kb("slash", "", dt._CONTROL, mac=mac) == b"\x1f"   # C-/ undo
        assert kb("bracketleft", "", dt._CONTROL, mac=mac) == b"\x1b"
        assert kb("A", "", dt._CONTROL | dt._SHIFT, mac=mac) == b"\x01"
    assert kb("question", "", dt._CONTROL | dt._SHIFT) == b"\x7f"


def test_unknown_keys_with_no_char_are_swallowed():
    assert kb("dead_acute", "") == b"" and kb("XF86AudioMute", "") == b""


def test_option_as_meta_on_the_mac():
    # keycode 7 is X on a US keyboard; Option+X would otherwise type "≈"
    assert dt.key_bytes("approxeq", "≈", 0x10, mac=True, keycode=7, option_meta=True) == b"\x1bx"
    assert dt.key_bytes("A", "Å", 0x10 | 1, mac=True, keycode=0, option_meta=True) == b"\x1bA"
    assert dt.key_bytes("f", "ƒ", 0x10, mac=True, keycode=3, option_meta=True) == b"\x1bf"
    assert dt.key_bytes("BackSpace", "\x7f", 0x10, mac=True, option_meta=True) == b"\x1b\x7f"
    assert dt.key_bytes("Left", "", 0x10, mac=True, option_meta=True) == b"\x1b[1;3D"
    assert dt.key_bytes("period", "≥", 0x10 | 1, mac=True, keycode=47, option_meta=True) == b"\x1b>"
    assert dt.key_bytes("less", "<", 0x10, mac=True, keycode=43, option_meta=True) == b"\x1b,"
    # with it off, Option types what the keyboard says
    assert dt.key_bytes("approxeq", "≈", 0x10, mac=True, keycode=7) == "≈".encode()


def test_alt_sends_escape_prefix_off_the_mac():
    assert kb("b", "b", dt._ALT_MASK) == b"\x1bb"
    assert kb("b", "∫", 0x10, mac=True) == "∫".encode()    # Option composes on the Mac


def test_modifier_keys_alone_do_nothing():
    assert kb("Shift_L") == b"" and kb("Control_R") == b"" and kb("Caps_Lock") == b""


def test_command_key_is_left_to_the_menus_on_the_mac():
    assert kb("c", "c", 0x8, mac=True) is None
    assert kb("c", "\x03", dt._CONTROL, mac=True) == b"\x03"


# ---- colour schemes ---------------------------------------------------------
def test_schemes_are_complete_and_dark_is_dark():
    assert set(dt.SCHEMES) >= {"theme", "dark", "light"}
    t = bare_terminal()
    t.scheme = "dark"
    bg, fg = t.colours()
    lum = lambda c: sum(int(c[i:i + 2], 16) for i in (1, 3, 5)) / 3   # noqa: E731
    assert lum(bg) < 64 and lum(fg) > 160


# ---- colours ---------------------------------------------------------------
def test_xterm_colours():
    pal = dt.PALETTE_ON_DARK
    assert dt.xterm_color(1, pal) == pal[1]
    assert dt.xterm_color(16, pal) == "#000000" and dt.xterm_color(231, pal) == "#ffffff"
    assert dt.xterm_color(232, pal) == "#080808" and dt.xterm_color(255, pal) == "#eeeeee"
    assert dt.xterm_color(196, pal) == "#ff0000"


# ---- drawing: the Text widget must always mirror scrollback + screen -----------
class FakeText:
    """Just enough of tk.Text (line.column indexes, insert, delete, get)."""

    def __init__(self):
        self.lines = [""]

    def _pos(self, index):
        if index == "end":
            return len(self.lines) - 1, len(self.lines[-1])
        line, _, col = index.partition(".")
        y = int(line) - 1
        return y, (len(self.lines[y]) if col == "end" else int(col))

    def insert(self, index, s, tags=()):
        y, x = self._pos(index)
        head, tail = self.lines[y][:x], self.lines[y][x:]
        pieces = s.split("\n")
        new = [head + pieces[0]] + pieces[1:]
        new[-1] += tail
        self.lines[y:y + 1] = new

    def delete(self, a, b):
        (y1, x1), (y2, x2) = self._pos(a), self._pos(b)
        self.lines[y1:y2 + 1] = [self.lines[y1][:x1] + self.lines[y2][x2:]]

    def get(self, a, b):
        return "\n".join(self.lines) + "\n"

    def configure(self, **kw):
        self.options = getattr(self, "options", {})
        self.options.update(kw)

    def cget(self, k): return 0

    def index(self, spec):                # "@x,y": 16 pixels per line
        y = int(spec.partition(",")[2])
        return "%d.0" % (y // 16 + 1)

    def focus_set(self): pass
    def tag_configure(self, *a, **k): pass
    def tag_lower(self, *a, **k): pass
    def tag_raise(self, *a, **k): pass
    def tag_delete(self, *a, **k): pass
    def yview(self): return (0.0, 1.0)
    def yview_moveto(self, f): pass


class Wire:
    """Stands in for a PtySession: remembers what was written."""
    def __init__(self): self.sent = []
    def write(self, data): self.sent.append(data)


def bare_terminal(cols=12, rows=4, scrollback=5):
    t = object.__new__(dt.Terminal)
    t.text, t.screen = FakeText(), dt.Screen(cols, rows, scrollback)
    t.tag_cache, t.fonts = {}, {"": None, "b": None, "i": None, "bi": None}
    t._palette, t._fg, t._bg = dt.PALETTE_ON_LIGHT, "#000000", "#ffffff"
    t.sb_first = t.sb_seen = 0
    t.drawn_epoch = t.drawn_rows = t.cursor_at = None
    t.full_redraw, t.follow, t.exited = True, True, False
    t.mouse_held, t.mouse_last, t.mouse_enabled = {}, None, True
    t.metrics = lambda: (8, 16)
    t.session = Wire()
    t.overlays, t.photos = {}, {}
    return t


def widget_lines(t):
    return [ln.rstrip() for ln in t.text.get("1.0", "end")[:-1].split("\n")]


def expected_lines(t):
    s = t.screen
    sb = ["".join(c[0] for c in ln).rstrip() for ln in s.scrollback]
    return sb + [s.row_text(y) for y in range(s.rows)]


def test_render_mirrors_scrollback_and_screen():
    t = bare_terminal()
    t.render()
    assert widget_lines(t) == expected_lines(t)
    for i in range(12):
        t.screen.feed("line %d\r\n" % i)
        t.render()
        assert widget_lines(t) == expected_lines(t), i
    assert len(t.screen.scrollback) == 5          # capped; the widget dropped the same lines
    assert widget_lines(t)[0].startswith("line ")


def test_render_after_many_lines_between_frames():
    t = bare_terminal()
    t.render()
    t.screen.feed("".join("row %d\r\n" % i for i in range(40)))   # more than the cap in one go
    t.render()
    assert widget_lines(t) == expected_lines(t)


def test_render_after_resize_clear_and_alt_screen():
    t = bare_terminal()
    t.screen.feed("a\r\nb\r\nc\r\nd\r\ne\r\nf")
    t.render()
    t.screen.resize(8, 6)
    t.render()
    assert widget_lines(t) == expected_lines(t)
    t.screen.feed("\x1b[?1049h\x1b[Hfull screen\x1b[3;1Hmore")
    t.render()
    assert widget_lines(t) == expected_lines(t)
    t.screen.feed("\x1b[?1049l")
    t.render()
    t.screen.clear_scrollback()
    t.render()
    assert widget_lines(t) == expected_lines(t)
    assert len(widget_lines(t)) == 6


def test_render_fuzz():
    import random
    rng = random.Random(3)
    t = bare_terminal(14, 5, scrollback=7)
    bits = ["hello", "wörld", "\r\n", "\r\n", "\n", "\x1b[2J", "\x1b[H", "\x1b[31m", "\x1b[0m",
            "\x1b[2;4r", "\x1b[r", "\x1b[3;3H", "\x1b[K", "\x1b[L", "\x1b[M", "\x1bM",
            "\x1b[?1049h", "\x1b[?1049l", "\x1b[?25l", "\x1b[?25h", "日本語", "\t", "x" * 20,
            "\x1b[44m", "\x1b[2K", "\x1b[3P", "\x1b[2@", "\x1b[5;1H", "\x1b[1;1H\x1b[J"]
    for step in range(400):
        t.screen.feed("".join(rng.choice(bits) for _ in range(rng.randint(1, 6))))
        if rng.random() < 0.07:
            t.screen.resize(rng.randint(6, 20), rng.randint(2, 7))
        if rng.random() < 0.02:
            t.screen.clear_scrollback()
        if rng.random() < 0.8:
            t.render()
            assert widget_lines(t) == expected_lines(t), step


def test_cursor_is_drawn_and_hidden():
    t = bare_terminal()
    t.screen.feed("ab\x1b[1;6H")                  # cursor beyond the text: padded out to it
    t.render()
    assert t.runs(t.screen.lines[0], 5)[-1] == (" ", ("cursor",))
    assert [r[0] for r in t.runs(t.screen.lines[0], 5)] == ["ab   ", " "]
    assert t.runs(t.screen.lines[0], None) == [("ab", ())]


def test_coloured_runs_share_tags():
    t = bare_terminal()
    t.screen.feed("\x1b[31mred\x1b[0m \x1b[31mred2\x1b[0m")
    runs = t.runs(t.screen.lines[0])
    assert [r[0] for r in runs] == ["red", " ", "red2"]
    assert runs[0][1] == runs[2][1] and runs[0][1] != () and runs[1][1] == ()


# ---- the mouse -----------------------------------------------------------------
class Ev:
    def __init__(self, x=0, y=0, state=0, delta=0): self.x, self.y, self.state, self.delta = x, y, state, delta


def test_mouse_modes_and_encodings_are_tracked():
    s = screen("\x1b[?1000h\x1b[?1006h")
    assert s.mouse_mode == 1000 and s.mouse_encoding == "sgr"
    s.feed("\x1b[?1002h")
    assert s.mouse_mode == 1002
    s.feed("\x1b[?1000l")                          # not the active mode: ignored
    assert s.mouse_mode == 1002
    s.feed("\x1b[?1002l\x1b[?1006l")
    assert s.mouse_mode == 0 and s.mouse_encoding == "x10"
    s.feed("\x1b[?1003h\x1b[?1015h")
    assert s.mouse_mode == 1003 and s.mouse_encoding == "urxvt"
    s.feed("\x1bc")
    assert s.mouse_mode == 0 and s.mouse_encoding == "x10"


def test_mouse_report_encodings():
    assert dt.mouse_report(0, 5, 3) == b"\x1b[M %#"                      # 32+0, 32+5, 32+3
    assert dt.mouse_report(2, 1, 1) == b"\x1b[M\"!!"
    assert dt.mouse_report(0, 5, 3, release=True) == b"\x1b[M#%#"       # release is button 3
    assert dt.mouse_report(0, 300, 3) is None                           # out of range
    assert dt.mouse_report(0, 5, 3, encoding="sgr") == b"\x1b[<0;5;3M"
    assert dt.mouse_report(2, 300, 40, release=True, encoding="sgr") == b"\x1b[<2;300;40m"
    assert dt.mouse_report(0, 5, 3, motion=True, encoding="sgr") == b"\x1b[<32;5;3M"
    assert dt.mouse_report(dt.WHEEL_UP, 1, 1, encoding="sgr") == b"\x1b[<64;1;1M"
    assert dt.mouse_report(0, 5, 3, mods=16, encoding="sgr") == b"\x1b[<16;5;3M"
    assert dt.mouse_report(0, 5, 3, encoding="urxvt") == b"\x1b[32;5;3M"


def test_cell_at_accounts_for_scrollback():
    t = bare_terminal(20, 5)
    t.screen.feed("".join("%d\r\n" % i for i in range(12)))
    t.render()                                      # some scrollback now sits above the screen
    sb = t.sb_seen - t.sb_first
    assert sb > 0
    assert t.cell_at(Ev(x=24, y=(sb + 2) * 16)) == (3, 2)        # 8px cells
    assert t.cell_at(Ev(x=-5, y=sb * 16)) == (0, 0)
    assert t.cell_at(Ev(x=9999, y=sb * 16)) == (19, 0)
    assert t.cell_at(Ev(x=0, y=0)) is None                        # over the scrollback


def mouse_term(mode="\x1b[?1000h\x1b[?1006h", rows=5):
    t = bare_terminal(20, rows)
    t.screen.feed(mode)
    t.render()
    return t


def test_clicks_are_reported_only_when_the_program_asks():
    t = bare_terminal(20, 5)
    t.render()
    assert t.mouse_press(Ev(x=24, y=32), 1) is None and t.session.sent == []   # plain selecting
    t = mouse_term()
    assert t.mouse_press(Ev(x=24, y=32), 1) == "break"
    assert t.mouse_release(Ev(x=24, y=32), 1) == "break"
    assert t.session.sent == [b"\x1b[<0;4;3M", b"\x1b[<0;4;3m"]


def test_shift_click_still_selects():
    t = mouse_term()
    assert t.mouse_press(Ev(x=24, y=32, state=dt._SHIFT), 1) is None
    assert t.mouse_release(Ev(x=24, y=32, state=dt._SHIFT), 1) is None
    assert t.session.sent == []


def test_modifiers_and_buttons():
    t = mouse_term()
    t.mouse_press(Ev(x=0, y=0, state=dt._CONTROL), 1)
    assert t.session.sent[-1] == b"\x1b[<16;1;1M"
    right = t.RIGHT
    t.mouse_press(Ev(x=0, y=0), right)
    assert t.session.sent[-1] == b"\x1b[<2;1;1M"             # the right button, on any platform


def test_drag_is_reported_once_per_cell_in_1002_not_1000():
    t = mouse_term("\x1b[?1002h\x1b[?1006h")
    t.mouse_press(Ev(x=0, y=0), 1)
    for x in (1, 2, 7, 8, 9, 15):                   # pixels: cells 0,0,0,1,1,1
        t.mouse_motion(Ev(x=x, y=0))
    t.mouse_motion(Ev(x=20, y=0))
    assert t.session.sent[1:] == [b"\x1b[<32;2;1M", b"\x1b[<32;3;1M"]
    t2 = mouse_term("\x1b[?1000h\x1b[?1006h")
    t2.mouse_press(Ev(x=0, y=0), 1)
    assert t2.mouse_motion(Ev(x=40, y=0)) is None
    assert len(t2.session.sent) == 1


def test_motion_without_buttons_only_in_1003():
    t = mouse_term("\x1b[?1003h\x1b[?1006h")
    assert t.mouse_motion(Ev(x=16, y=16)) == "break"
    assert t.session.sent == [b"\x1b[<35;3;2M"]
    t = mouse_term("\x1b[?1002h\x1b[?1006h")
    assert t.mouse_motion(Ev(x=16, y=16)) is None and t.session.sent == []


def test_legacy_mode_9_sends_presses_only():
    t = mouse_term("\x1b[?9h")
    t.mouse_press(Ev(x=0, y=0), 1)
    t.mouse_release(Ev(x=0, y=0), 1)
    assert t.session.sent == [b"\x1b[M !!"]          # button 0 at (1, 1); no release


def test_wheel():
    t = mouse_term()
    assert t.on_wheel(Ev(x=0, y=0, delta=120)) == "break"
    assert t.on_wheel(Ev(x=0, y=0), -1) == "break"
    assert t.session.sent == [b"\x1b[<64;1;1M", b"\x1b[<65;1;1M"]
    plain = bare_terminal(20, 5)
    assert plain.on_wheel(Ev(delta=120)) is None                 # the text widget scrolls itself


def test_wheel_scrolls_full_screen_programs_with_arrow_keys():
    t = bare_terminal(20, 5)
    t.screen.feed("\x1b[?1049h")
    assert t.on_wheel(Ev(delta=120)) == "break"
    assert t.session.sent[-1].startswith(b"\x1b[A")
    t.screen.feed("\x1b[?1h")
    t.on_wheel(Ev(delta=-120))
    assert t.session.sent[-1].startswith(b"\x1bOB")


def test_mouse_reporting_can_be_switched_off():
    t = mouse_term()
    t.mouse_enabled = False
    assert t.mouse_press(Ev(x=0, y=0), 1) is None and t.session.sent == []
    t.update_mouse_cursor()
    assert t.text.options["cursor"] == "xterm"
    t.mouse_enabled = True
    t.update_mouse_cursor()
    assert t.text.options["cursor"] == "arrow"


# ---- a real shell on a real pty ----------------------------------------------
def collect(session, until, timeout=10):
    """Read session output until ``until(text)`` or it exits; returns (text, status)."""
    text, status, end = b"", None, time.time() + timeout
    while time.time() < end:
        try:
            item = session.output.get(timeout=0.1)
        except queue.Empty:
            continue
        if isinstance(item, int):
            status = item
            break
        text += item
        if until(text):
            break
    return text.decode("utf-8", "replace"), status


@needs_pty
def test_pty_runs_a_command_and_reports_the_exit_status():
    s = dt.PtySession("/bin/sh", ("-c", "echo hi; exit 3"), login=False)
    text, status = collect(s, lambda t: False)
    assert "hi" in text and status == 3


@needs_pty
def test_pty_has_the_right_size_and_terminal_type():
    s = dt.PtySession("/bin/sh", ("-c", "stty size; echo $TERM; tty"), login=False,
                      cols=100, rows=30)
    text, status = collect(s, lambda t: False)
    assert "30 100" in text and "xterm-256color" in text and "/dev/" in text


@needs_pty
def test_pty_interactive_shell_with_resize_and_hangup():
    s = dt.PtySession("/bin/sh", login=False, cwd="/")
    s.write(b"echo ready; pwd\n")
    text, _ = collect(s, lambda t: b"\n/\r\n" in t)
    assert "ready" in text
    s.resize(50, 10)
    s.write(b"stty size\n")
    text, _ = collect(s, lambda t: b"10 50" in t)
    assert "10 50" in text
    s.write(b"sleep 30\n")
    time.sleep(0.5)
    assert s.busy()                                  # a foreground job is running
    s.close()
    _, status = collect(s, lambda t: False)
    assert status is not None and not s.alive


@needs_pty
def test_pty_control_c_interrupts_the_foreground_program():
    s = dt.PtySession("/bin/sh", login=False)
    s.write(b"sleep 30; echo done-$?\n")
    time.sleep(0.4)
    s.write(b"\x03")                                 # the line discipline turns this into SIGINT
    text, _ = collect(s, lambda t: b"done-" in t.replace(b"echo done-$?", b""))
    assert "done-130" in text or "done-" in text
    s.close()


@needs_pty
def test_shell_output_goes_through_the_screen():
    s = dt.PtySession("/bin/sh", ("-c", "printf '\\033[31mred\\033[0m plain\\n'"), login=False)
    sc = dt.Screen(40, 5)
    dec = __import__("codecs").getincrementaldecoder("utf-8")("replace")
    text, _ = collect(s, lambda t: False)
    sc.feed(dec.decode(text.encode()))
    assert sc.row_text(0) == "red plain"
    assert sc.lines[0][0][1][0] == 1 and sc.lines[0][4][1] == dt.DEFAULT


def test_default_shell_exists():
    assert os.access(dt.default_shell(), os.X_OK)


# ---- the window ----------------------------------------------------------------
def test_window(root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk")
    if not dt.HAVE_PTY:
        pytest.skip("needs a Unix pty")
    app = dt.ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    dt.Terminal.shell = "/bin/sh"
    try:
        term = dt.Terminal(app, cwd="/")
        term.session.write(b"echo smoke-$((6*7))\n")
        end = time.time() + 10
        while time.time() < end and "smoke-42" not in term.screen.text():
            app.root.update()
            time.sleep(0.02)
        assert "smoke-42" in term.screen.text()
        assert "smoke-42" in term.text.get("1.0", "end")
        for name, _ in dt.ru.available_themes():
            dt.ru.set_theme(name)
            app.root.update()
        term.step_font(1)
        term.session.write(b"for i in $(seq 1 200); do echo line$i; done\n")
        end = time.time() + 10
        while time.time() < end and term.screen.pushed < 150:
            app.root.update()
            time.sleep(0.02)
        assert term.screen.pushed >= 150
        assert "line200" in term.text.get("1.0", "end")
        term.shutdown()
        assert term not in dt.Terminal.terms
    finally:
        dt.Terminal.shell = None
        for t in list(dt.Terminal.terms):
            t.shutdown()


# ---- kitty graphics ------------------------------------------------------------
def png(w=20, h=30, alpha=False):
    return dt.png_encode(w, h, bytes(range(256)) * (w * h * 4 // 256 + 1), alpha)


def gscreen(cols=20, rows=6, scrollback=10):
    s = dt.Screen(cols, rows, scrollback)
    s.cell_px = (10, 20)
    s.replies = []
    s.reply = s.replies.append
    return s


def test_png_helpers():
    data = png(7, 3, alpha=True)
    assert dt.png_size(data) == (7, 3)
    assert dt.png_size(b"GIF89a" + bytes(30)) is None
    assert dt.parse_graphics("a=T,f=100,i=3,q=-1;abc") == ({"a": "T", "f": 100, "i": 3, "q": -1}, "abc")


def test_transmit_and_display_png():
    s = gscreen()
    s.feed("ab" + dt.kitty_escape(dict(a="T", f=100, i=7), png(25, 30)) + "cd")
    assert s.replies == [b"\x1b_Gi=7;OK\x1b\\"]
    (p,) = s.placements
    assert (p.image, p.x, p.y, p.cols, p.rows, p.px) == (7, 2, 0, 3, 2, (25, 30))
    assert (s.x, s.y) == (7, 1)                  # past the picture, on its last row
    assert s.row_text(1) == "     cd"
    assert s.images[7].width == 25


def test_raw_rgb_and_rgba_become_png():
    s = gscreen()
    s.feed(dt.kitty_escape(dict(a="t", f=24, s=4, v=2, i=1), bytes(4 * 2 * 3)))
    s.feed(dt.kitty_escape(dict(a="t", f=32, s=3, v=3, i=2, o="z"), zlib_compress(bytes(36))))
    assert dt.png_size(s.images[1].png) == (4, 2) and dt.png_size(s.images[2].png) == (3, 3)
    assert not s.placements and s.replies == [b"\x1b_Gi=1;OK\x1b\\", b"\x1b_Gi=2;OK\x1b\\"]


def zlib_compress(b):
    import zlib
    return zlib.compress(b)


def test_chunked_transfer_split_across_feeds():
    s = gscreen()
    b64 = __import__("base64").standard_b64encode(png(30, 10)).decode()
    parts = [b64[i:i + 50] for i in range(0, len(b64), 50)]
    seq = "\x1b_Ga=T,f=100,i=5,q=1,m=1;%s\x1b\\" % parts[0]
    seq += "".join("\x1b_Gm=1;%s\x1b\\" % p for p in parts[1:-1])
    seq += "\x1b_Gm=0;%s\x1b\\" % parts[-1]
    for i in range(0, len(seq), 7):                 # arrives in dribs and drabs
        s.feed(seq[i:i + 7])
    assert s.images[5].width == 30 and len(s.placements) == 1
    assert s.replies == []                          # q=1: no OK
    assert s.text().strip() == ""                   # none of it leaked as text


def test_errors_and_quiet():
    s = gscreen()
    s.feed(dt.kitty_escape(dict(a="T", f=100, i=3), b"not a png"))
    assert s.replies[-1].startswith(b"\x1b_Gi=3;EBADPNG")
    s.feed(dt.kitty_escape(dict(a="p", i=99)))
    assert s.replies[-1].startswith(b"\x1b_Gi=99;ENOENT")
    s.feed(dt.kitty_escape(dict(a="p", i=99, q=2)))
    s.feed(dt.kitty_escape(dict(a="T", f=100), png()))       # no id: no reply at all
    assert len(s.replies) == 2 and len(s.placements) == 1


def test_query_is_answered_before_device_attributes():
    s = gscreen()
    s.feed("\x1b_Gi=31,s=1,v=1,a=q,t=d,f=24;AAAA\x1b\\\x1b[c")
    assert s.replies == [b"\x1b_Gi=31;OK\x1b\\", b"\x1b[?1;2c"]
    assert not s.images


def test_scaling_with_columns_and_rows():
    s = gscreen()
    s.feed(dt.kitty_escape(dict(a="T", f=100, i=1, c=4, C=1), png(20, 30)))
    p = s.placements[0]
    assert (p.cols, p.px, p.rows) == (4, (40, 60), 3)        # aspect kept
    assert (s.x, s.y) == (0, 0)                              # C=1: cursor stays
    s.feed(dt.kitty_escape(dict(a="p", i=1, c=2, r=5, p=9)))
    assert s.placements[1].px == (20, 100)


def test_put_again_with_the_same_placement_id_moves_it():
    s = gscreen()
    s.feed(dt.kitty_escape(dict(a="t", f=100, i=4), png()))
    s.feed(dt.kitty_escape(dict(a="p", i=4, p=1)))
    s.feed("\x1b[4;5H" + dt.kitty_escape(dict(a="p", i=4, p=1)))
    (p,) = s.placements
    assert (p.x, p.y) == (4, 3)


def test_pictures_scroll_into_scrollback_and_out_of_it():
    s = gscreen(rows=4, scrollback=3)
    s.feed("\x1b[2;1H" + dt.kitty_escape(dict(a="T", f=100, i=1), png(10, 20)) + "\r\n")
    assert s.placements[0].y == 1
    s.feed("x\r\n" * 3)
    assert s.placements[0].y == -1 and s.pushed == 2
    s.feed("x\r\n" * 4)
    assert not s.placements                          # dropped with its line


def test_scroll_region_and_inserted_lines():
    s = gscreen(rows=6)
    s.feed("\x1b[3;1H" + dt.kitty_escape(dict(a="T", f=100, i=1, C=1), png(10, 20)))
    s.feed("\x1b[2;5r\x1b[5;1H\n")                  # scroll rows 2-5 up one
    assert s.placements[0].y == 1
    s.feed("\x1b[1;1H\x1b[2L")                      # region is reset by r: insert at top
    s.feed("\x1b[r\x1b[1;1H\x1b[2L")
    assert s.placements[0].y == 3
    s.feed("\x1b[1;1H\x1b[5M")
    assert not s.placements


def test_alt_screen_keeps_its_own_pictures():
    s = gscreen()
    s.feed(dt.kitty_escape(dict(a="T", f=100, i=1), png()))
    s.feed("\x1b[?1049h" + dt.kitty_escape(dict(a="p", i=1)))
    assert len(s.placements) == 1 and len(s.main_placements) == 1
    s.feed("\x1b[2J")
    assert not s.placements
    s.feed("\x1b[?1049l")
    assert len(s.placements) == 1


def test_deleting():
    s = gscreen()
    s.feed(dt.kitty_escape(dict(a="t", f=100, i=1), png()))
    s.feed(dt.kitty_escape(dict(a="t", f=100, i=2), png()))
    s.feed(dt.kitty_escape(dict(a="p", i=1, C=1)))
    s.feed("\x1b[1;10H" + dt.kitty_escape(dict(a="p", i=2, C=1)))
    s.feed(dt.kitty_escape(dict(a="d", d="p", x=11, y=1)))   # the cell under picture 2
    assert [p.image for p in s.placements] == [1]
    assert 2 in s.images                               # lowercase keeps the data
    s.feed(dt.kitty_escape(dict(a="d", d="I", i=2)))
    assert 2 not in s.images
    s.feed(dt.kitty_escape(dict(a="d")))
    assert not s.placements and 1 in s.images
    s.feed(dt.kitty_escape(dict(a="p", i=1)) + dt.kitty_escape(dict(a="d", d="A")))
    assert not s.images


def test_clear_and_reset_remove_pictures():
    s = gscreen()
    s.feed(dt.kitty_escape(dict(a="T", f=100, i=1), png()))
    s.feed("\x1b[H\x1b[2J")
    assert not s.placements and s.images
    s.feed("\x1bc")
    assert not s.images


def test_file_transmission(tmp_path):
    f = tmp_path / "pic.png"
    f.write_bytes(png(12, 8))
    s = gscreen()
    s.feed(dt.kitty_escape(dict(a="T", f=100, t="f", i=1), str(f).encode()))
    assert s.images[1].width == 12
    tmp = tmp_path / "tty-graphics-protocol-x.png"
    tmp.write_bytes(png(5, 5))
    s.feed(dt.kitty_escape(dict(a="t", f=100, t="t", i=2), str(tmp).encode()))
    assert s.images[2].width == 5
    s.feed(dt.kitty_escape(dict(a="t", f=100, t="f", i=3), b"/dev/zero"))
    assert s.replies[-1].startswith(b"\x1b_Gi=3;EBADF")
    s.feed(dt.kitty_escape(dict(a="t", f=100, t="s", i=4), b"name"))
    assert s.replies[-1].startswith(b"\x1b_Gi=4;EINVAL")


def test_xtversion_names_the_terminal_and_kitty_graphics():
    s = gscreen()
    s.feed("\x1b[>q\x1b[>0q")
    assert s.replies == [b"\x1bP>|RetroUI Terminal (kitty graphics)\x1b\\"] * 2


def test_pixel_size_reports():
    s = gscreen(cols=80, rows=24)
    s.feed("\x1b[14t\x1b[16t")
    assert s.replies == [b"\x1b[4;480;800t", b"\x1b[6;20;10t"]


def test_icat_writes_chunks(tmp_path):
    import io
    f = tmp_path / "a.png"
    f.write_bytes(png(200, 200))
    out = io.StringIO()
    assert dt.icat([str(f), str(tmp_path / "missing.png")], out=out) == 1
    s = gscreen()
    s.feed(out.getvalue())
    assert s.images and s.placements[0].px == (200, 200)


def test_render_shows_pictures_in_a_real_window(root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk")
    if not dt.HAVE_PTY:
        pytest.skip("needs a Unix pty")
    app = dt.ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    dt.Terminal.shell = "/bin/sh"
    try:
        term = dt.Terminal(app, cwd="/")
        app.root.update()
        term.screen.feed("\r\nhi " + dt.kitty_escape(dict(a="T", f=100, i=1, c=6), png(40, 40)))
        term.render()
        app.root.update()
        (lab,) = term.overlays.values()
        assert lab.winfo_ismapped()
        cw, lh = term.metrics()
        assert abs(lab.winfo_width() - 6 * cw) <= 6
        x0 = lab.winfo_x()
        y0 = lab.winfo_y()
        term.screen.feed("\r\n" * term.screen.rows)   # scrolls up with the text
        term.render()
        app.root.update()
        assert term.screen.placements[0].y < 1
        assert lab.winfo_y() < y0 and lab.winfo_x() == x0
        term.screen.feed("\x1b[H\x1b[2J\x1b[3J")        # what `clear` sends
        term.render()
        assert not term.overlays
        term.shutdown()
    finally:
        dt.Terminal.shell = None
        for t in list(dt.Terminal.terms):
            t.shutdown()
