"""The Mines demo: field logic and a window smoke test."""

import pathlib
import random
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_mines as dm  # noqa: E402


def field(w, h, mines):
    """A field with mines exactly where given (no random laying)."""
    f = dm.Minefield(w, h, len(mines))
    f.mines = set(mines)
    f.state = "playing"
    return f


def test_first_click_is_safe_and_clear():
    for seed in range(30):
        f = dm.Minefield(9, 9, 10, rng=random.Random(seed))
        opened = f.reveal(4, 4)
        assert (4, 4) in opened and (4, 4) not in f.mines
        assert not ({(4, 4)} | set(f.neighbours(4, 4))) & f.mines
        assert len(f.mines) == 10 and f.state in ("playing", "won")


def test_crowded_board_still_safe():
    f = dm.Minefield(3, 3, 8, rng=random.Random(1))
    f.reveal(1, 1)
    assert (1, 1) not in f.mines and f.state == "won"


def test_counts_and_flood_fill():
    f = field(5, 5, [(4, 4)])
    assert f.count(3, 3) == 1 and f.count(0, 0) == 0
    opened = f.reveal(0, 0)
    assert len(opened) == 24 and f.state == "won"
    assert f.marks[(4, 4)] == "flag"


def test_flags_block_reveal_and_count_down():
    f = field(4, 4, [(0, 0), (3, 3)])
    assert f.toggle_mark(0, 0) == "flag"
    assert f.mines_left == 1
    assert f.reveal(0, 0) == []
    assert f.toggle_mark(0, 0) == "?" and f.toggle_mark(0, 0) is None
    assert f.toggle_mark(0, 0, question=False) == "flag"
    assert f.toggle_mark(0, 0, question=False) is None


def test_lose():
    f = field(3, 3, [(2, 2)])
    assert f.reveal(2, 2) == [(2, 2)]
    assert f.state == "lost" and f.exploded == (2, 2)
    assert f.reveal(0, 0) == []


def test_chord():
    f = field(3, 3, [(0, 0)])
    f.reveal(1, 1)
    assert f.chord(1, 1) == []              # no flag yet
    f.toggle_mark(0, 0)
    opened = f.chord(1, 1)
    assert set(opened) == {(1, 0), (2, 0), (0, 1), (2, 1), (0, 2), (1, 2), (2, 2)}
    assert f.state == "won"


def test_wrong_flag_chord_loses():
    f = field(3, 3, [(0, 0)])
    f.reveal(1, 1)
    f.toggle_mark(2, 2)
    f.chord(1, 1)
    assert f.state == "lost"


def test_window(root, real_tk):
    if not real_tk:
        import pytest
        pytest.skip("needs real Tk")
    app = dm.ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    mw = dm.MinesWindow(app)
    b = mw.board
    for name, _ in dm.ru.available_themes():
        dm.ru.set_theme(name)
    b.game.reveal(0, 0)
    b.redraw()
    mw.moved("move")
    mw.set_level("expert")
    assert (b.game.w, b.game.h) == (30, 16)
    mw.win.destroy()
