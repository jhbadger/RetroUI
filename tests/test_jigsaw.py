"""The Jigsaw demo: grid, piece shapes, scattering, placing, save files, loading pictures."""

import json
import pathlib
import random
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_jigsaw as dj  # noqa: E402


def picture(w=120, h=80):
    """A w x h gradient as (w, h, rgb bytes)."""
    data = bytearray()
    for y in range(h):
        for x in range(w):
            data += bytes((x * 255 // w, y * 255 // h, (x + y) % 256))
    return w, h, bytes(data)


def puzzle(n=12, w=120, h=80, scr=(800, 600), seed=1):
    random.seed(seed)
    return dj.Puzzle(picture(w, h), scr[0], scr[1], n, "pic.png")


def test_pieces_for():
    assert dj.pieces_for("20") == 20 and dj.pieces_for(" 7 ") == 7
    assert dj.pieces_for("0") == 1 and dj.pieces_for("9999") == dj.MAXPIECES
    assert dj.pieces_for("lots") is None and dj.pieces_for("") is None


def test_file_kinds():
    assert dj.is_pdf("a/B.PDF") and not dj.is_pdf("a.png")
    assert dj.is_save("x.SAV") and not dj.is_save("x.png")
    assert dj.save_path_for("/p/cat.jpg") == "/p/cat.sav"


def test_grid_follows_aspect_and_target():
    pz = puzzle(12, 120, 80)
    assert pz.n_pieces == pz.n_cols * pz.n_rows
    assert abs(pz.n_pieces - 12) <= 2
    assert pz.n_cols >= pz.n_rows                          # a landscape picture
    tall = puzzle(12, 80, 120)
    assert tall.n_rows >= tall.n_cols
    one = puzzle(1)
    assert one.n_pieces >= 1
    big = puzzle(100000, 300, 200)
    assert big.n_pieces <= dj.MAXPIECES


def test_layout_fits_and_centres():
    pz = puzzle(12, scr=(800, 600))
    assert pz.disp_w <= 800 - 2 * dj.BORDER and pz.disp_h <= 600 - 2 * dj.BORDER
    assert abs(pz.disp_w / pz.disp_h - 120 / 80) < 0.05
    assert pz.disp_x == (800 - pz.disp_w) // 2 and pz.disp_y == (600 - pz.disp_h) // 2
    assert pz.dpw * pz.n_cols <= pz.disp_w and pz.dph * pz.n_rows <= pz.disp_h
    assert pz.target(0) == (float(pz.disp_x), float(pz.disp_y))
    last = pz.n_pieces - 1
    assert pz.target(last)[0] == pz.disp_x + (pz.n_cols - 1) * pz.dpw


def test_edges_mirror_and_borders_are_flat():
    pz = puzzle(24)
    for p in range(pz.n_pieces):
        col, row = pz.piece_col(p), pz.piece_row(p)
        if col == 0:
            assert pz.edge_left[p] == 0
        else:
            assert pz.edge_left[p] == -pz.edge_right[p - 1] != 0
        if row == 0:
            assert pz.edge_top[p] == 0
        else:
            assert pz.edge_top[p] == -pz.edge_bot[p - pz.n_cols] != 0
        if col == pz.n_cols - 1:
            assert pz.edge_right[p] == 0
        if row == pz.n_rows - 1:
            assert pz.edge_bot[p] == 0


def test_mask_matches_is_inside():
    pz = puzzle(12, 240, 160, scr=(900, 700))
    pad = pz.knob_pad
    for p in (0, 1, pz.n_pieces // 2, pz.n_pieces - 1):
        mask, tw, th = pz.piece_mask(p)
        assert (tw, th) == (pz.dpw + 2 * pad, pz.dph + 2 * pad)
        disagree = 0
        for oy in range(th):
            for ox in range(tw):
                if bool(mask[oy * tw + ox]) != pz.is_inside(p, ox - pad, oy - pad):
                    disagree += 1
        assert disagree <= 0.01 * tw * th              # only anti-aliasing-width differences
        assert mask[(pad + pz.dph // 2) * tw + pad + pz.dpw // 2]      # the middle is solid
        assert not mask[0]                                             # the corner is empty


def test_knobs_stick_out_and_slots_cut_in():
    pz = puzzle(12)
    pz.edge_top = [0] * pz.n_pieces
    pz.edge_right = [0] * pz.n_pieces
    pz.edge_bot = [0] * pz.n_pieces
    pz.edge_left = [0] * pz.n_pieces
    pz.edge_right[0] = 1
    cx, cy = pz.knob_centres()[1]
    assert pz.is_inside(0, cx, cy) and cx > pz.dpw - 1       # a knob past the right edge
    pz.edge_right[0] = -1
    assert not pz.is_inside(0, pz.dpw - 2, cy)              # a slot cut into it


def test_piece_rows_have_colour_shadow_and_outline():
    pz = puzzle(6, 60, 40)
    tw, th, rows, shadow = pz.piece_rows(0)
    assert len(rows) == th and all(len(r) == tw * 4 for r in rows)
    mask, _, _ = pz.piece_mask(0)
    for oy in range(th):
        for ox in range(tw):
            alpha = rows[oy][ox * 4 + 3]
            assert alpha == (255 if mask[oy * tw + ox] else 0)
            assert shadow[oy][ox * 4 + 3] == (dj.SHADOW_ALPHA if mask[oy * tw + ox] else 0)
    w, h, ghost = pz.ghost_rows()
    assert (w, h) == (pz.disp_w, pz.disp_h) and all(r[3] == 255 for r in ghost[:1])
    assert min(ghost[0][0:3]) >= 100                         # faint, pre-blended on grey


def test_scatter_puts_every_piece_on_the_pieces_page_in_bounds():
    pz = puzzle(48, 240, 160, scr=(1000, 700))
    assert pz.view == dj.PIECES and pz.solved_count == 0 and not pz.won
    assert pz.page == [dj.PIECES] * pz.n_pieces and not any(pz.placed)
    assert sorted(pz.draw_ord) == list(range(pz.n_pieces))
    pad = pz.knob_pad
    for p in range(pz.n_pieces):
        assert dj.EDGE_ZONE <= pz.piece_x[p] - pad + 1
        assert pz.piece_x[p] + pz.dpw + pad <= pz.scr_w - dj.EDGE_ZONE + 1
        assert pz.piece_y[p] - pad >= dj.TOP_MARGIN - 1
        assert pz.piece_y[p] + pz.dph + pad <= pz.scr_h


def test_pick_takes_the_top_piece_and_raises_it():
    pz = puzzle(6)
    p = pz.pick(pz.piece_x[pz.draw_ord[-1]] + 2, pz.piece_y[pz.draw_ord[-1]] + 2)
    assert p is not None and pz.draw_ord[-1] == p
    assert pz.pick(-50, -50) is None
    pz.flip_view()                                           # nothing loose on the puzzle page
    assert pz.pick(pz.piece_x[p] + 2, pz.piece_y[p] + 2) is None


def test_drop_snaps_only_near_the_slot_on_the_puzzle_page():
    pz = puzzle(6)
    p = 0
    tx, ty = pz.target(p)
    pz.piece_x[p], pz.piece_y[p] = tx + 2, ty - 2
    assert pz.drop(p) is False                               # still on the pieces page
    pz.flip_view()
    pz.page[p] = dj.PUZZLE
    pz.piece_x[p], pz.piece_y[p] = tx + pz.dpw, ty             # a slot away
    assert pz.drop(p) is False and not pz.placed[p]
    pz.piece_x[p], pz.piece_y[p] = tx + 2, ty - 2
    assert pz.drop(p) is True and pz.placed[p]
    assert (pz.piece_x[p], pz.piece_y[p]) == (tx, ty) and pz.solved_count == 1
    assert pz.visible(p) and pz.waiting() == pz.n_pieces - 1


def test_solving_everything_wins_and_reshuffle_resets():
    pz = puzzle(6)
    pz.flip_view()
    for p in range(pz.n_pieces):
        pz.page[p] = dj.PUZZLE
        pz.piece_x[p], pz.piece_y[p] = pz.target(p)
        assert pz.drop(p)
    assert pz.won and pz.solved_count == pz.n_pieces
    pz.scatter()
    assert not pz.won and pz.solved_count == 0 and pz.view == dj.PIECES


def test_resize_keeps_placed_pieces_on_their_slots():
    pz = puzzle(12, scr=(800, 600))
    pz.flip_view()
    pz.page[0] = dj.PUZZLE
    pz.piece_x[0], pz.piece_y[0] = pz.target(0)
    pz.drop(0)
    loose = 3
    ratio_x = pz.piece_x[loose] / 800
    pz.resize(1200, 900)
    assert pz.target(0) == (pz.piece_x[0], pz.piece_y[0])
    assert abs(pz.piece_x[loose] / 1200 - ratio_x) < 1e-6
    pz.resize(10, 10)                                        # never absurdly small
    assert pz.scr_w == 200 and pz.scr_h == 200


def test_save_state_roundtrip(tmp_path):
    pz = puzzle(12)
    pz.show_ghost = True
    pz.flip_view()
    pz.page[2] = dj.PUZZLE
    pz.piece_x[2], pz.piece_y[2] = pz.target(2)
    pz.drop(2)
    path = str(tmp_path / "pic.sav")
    dj.write_save(path, pz.to_state())
    state = dj.read_save(path)
    assert state["magic"] == dj.SAVE_MAGIC
    again = dj.Puzzle(picture(), 800, 600, 12, "pic.png", state=state)
    assert again.n_cols == pz.n_cols and again.n_rows == pz.n_rows
    assert again.placed == pz.placed and again.solved_count == 1
    assert again.edge_right == pz.edge_right and again.edge_bot == pz.edge_bot
    assert again.show_ghost and again.view == pz.view and again.page == pz.page
    assert again.draw_ord == pz.draw_ord


def test_restore_rescales_to_a_new_window_size():
    pz = puzzle(12, scr=(800, 600))
    state = pz.to_state()
    bigger = dj.Puzzle(picture(), 1600, 1200, 12, "pic.png", state=state)
    assert abs(bigger.piece_x[1] - 2 * int(pz.piece_x[1])) <= 1


def test_bad_save_files(tmp_path):
    p = tmp_path / "bad.sav"
    p.write_text("not json")
    with pytest.raises(ValueError):
        dj.read_save(str(p))
    p.write_text(json.dumps({"magic": 1}))
    with pytest.raises(ValueError):
        dj.read_save(str(p))
    with pytest.raises(OSError):
        dj.read_save(str(tmp_path / "missing.sav"))
    state = puzzle(6).to_state()
    state["placed"] = state["placed"][:-1]                    # damaged
    with pytest.raises(ValueError):
        dj.Puzzle(picture(), 800, 600, 6, "pic.png", state=state)


def test_old_saves_without_pages_open_on_the_puzzle_page():
    state = puzzle(6).to_state()
    del state["page"], state["view"]
    old = dj.Puzzle(picture(), 800, 600, 6, "pic.png", state=state)
    assert old.page == [dj.PUZZLE] * old.n_pieces and old.view == dj.PUZZLE


def test_parse_ppm():
    data = b"P6\n# comment\n2 1\n255\n" + bytes(range(6))
    assert dj.parse_ppm(data) == (2, 1, bytes(range(6)))
    assert dj.parse_ppm(b"P6\n2 1\n255\n\x00") is None          # too short
    assert dj.parse_ppm(b"garbage") is None


def test_png_bytes_is_a_valid_png():
    png = dj.png_bytes(2, 1, [bytes([255, 0, 0, 255, 0, 255, 0, 128])])
    assert png.startswith(b"\x89PNG\r\n\x1a\n") and png.endswith(b"IEND\xaeB`\x82")


def test_load_image_with_pillow(tmp_path):
    if dj._PILImage is None:
        pytest.skip("needs Pillow")
    from PIL import Image
    im = Image.new("RGBA", (30, 20), (0, 0, 0, 0))             # fully transparent
    path = tmp_path / "t.png"
    im.save(path)
    w, h, rgb = dj.load_image(str(path))
    assert (w, h) == (30, 20) and len(rgb) == 30 * 20 * 3
    assert rgb[:3] == b"\xff\xff\xff"                           # flattened onto white
    big = Image.new("RGB", (dj.MAX_SOURCE + 400, 100), (10, 20, 30))
    bpath = tmp_path / "big.jpg"
    big.save(bpath)
    w, h, rgb = dj.load_image(str(bpath))
    assert w == dj.MAX_SOURCE and len(rgb) == w * h * 3
    assert dj.load_image(str(tmp_path / "missing.png")) is None


def test_window(tmp_path, root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk")
    import retroui as ru
    app = ru.RetroApp(theme="system6")
    app.quit_on_last_close = False
    w = dj.JigsawWindow(app)
    root.update()
    w.reshuffle()                                              # nothing open: harmless
    w.toggle_view()
    w.toggle_ghost()
    if dj._PILImage is None:
        pytest.skip("needs Pillow")
    from PIL import Image
    path = tmp_path / "pic.png"
    Image.new("RGB", (90, 60), (30, 120, 200)).save(path)
    assert w.open_path(str(path), 6)
    root.update()
    assert w.pz.n_pieces >= 4 and len(w.photos) == w.pz.n_pieces
    p = w.pz.draw_ord[-1]
    class Ev:
        def __init__(self, x, y):
            self.x, self.y = x, y
    w.on_press(Ev(w.pz.piece_x[p] + 3, w.pz.piece_y[p] + 3))
    assert w.dragging == p
    w.on_motion(Ev(300, 300))
    w.on_release(Ev(300, 300))
    w.toggle_view()
    w.save_game()
    assert (tmp_path / "pic.sav").exists()
    assert w.open_path(str(tmp_path / "pic.sav"))
    w.close()
