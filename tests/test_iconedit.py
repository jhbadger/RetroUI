"""The Icon Editor demo: drawing algorithms, the document, code generation and
the round trip with real ``pixel_art`` definitions in the demos' source."""

import ast
import glob
import os
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_iconedit as ie  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
RED, BLUE, BLACK, WHITE = (255, 0, 0), (0, 0, 255), (0, 0, 0), (255, 255, 255)


# ---- drawing algorithms ---------------------------------------------------------------

def test_line_points():
    assert ie.line_points(0, 0, 0, 0) == [(0, 0)]
    assert ie.line_points(0, 0, 4, 0) == [(0, 0), (1, 0), (2, 0), (3, 0), (4, 0)]
    assert ie.line_points(0, 0, 3, 3) == [(0, 0), (1, 1), (2, 2), (3, 3)]
    for a, b in (((1, 2), (9, 5)), ((9, 5), (1, 2)), ((3, 8), (3, 1)), ((0, 7), (6, 0))):
        pts = ie.line_points(*a, *b)
        assert pts[0] == a and pts[-1] == b
        assert all(max(abs(p[0] - q[0]), abs(p[1] - q[1])) == 1 for p, q in zip(pts, pts[1:]))
    assert sorted(ie.line_points(5, 1, 0, 1)) == ie.line_points(0, 1, 5, 1)


def test_rect_points():
    assert len(ie.rect_points(1, 1, 4, 3, filled=True)) == 12
    outline = ie.rect_points(1, 1, 4, 3)
    assert len(outline) == 10 and (2, 2) not in outline and (1, 2) in outline and (4, 3) in outline
    assert sorted(ie.rect_points(4, 3, 1, 1, True)) == sorted(ie.rect_points(1, 1, 4, 3, True))
    assert ie.rect_points(2, 2, 2, 2) == [(2, 2)]
    assert len(ie.rect_points(0, 0, 5, 0)) == 6                    # a one-pixel-high box is a line


def test_ellipse_points():
    full = set(ie.ellipse_points(0, 0, 8, 8, filled=True))
    edge = set(ie.ellipse_points(0, 0, 8, 8))
    assert edge < full and (4, 4) in full and (4, 4) not in edge
    assert (0, 0) not in full and (4, 0) in edge and (0, 4) in edge       # round, not square
    assert all((8 - x, y) in full for x, y in full)                       # symmetric
    assert all((x, 8 - y) in full for x, y in full)
    assert set(ie.ellipse_points(2, 2, 2, 2, True)) == {(2, 2)}
    wide = set(ie.ellipse_points(0, 0, 11, 3, True))
    assert max(x for x, _ in wide) == 11 and max(y for _, y in wide) == 3


# ---- the document ------------------------------------------------------------------------

def test_set_get_paint():
    d = ie.IconDoc(16)
    assert d.is_blank() and d.get(3, 4) is None
    assert d.set(3, 4, RED) and d.get(3, 4) == RED
    assert not d.set(3, 4, RED)                                   # no change
    assert not d.set(-1, 0, RED) and not d.set(16, 0, RED) and d.get(99, 99) is None
    assert d.paint([(0, 0), (1, 0), (1, 0), (99, 99)], BLUE) == [(0, 0), (1, 0)]
    assert not d.is_blank()
    try:
        ie.IconDoc(20)
    except ValueError:
        pass
    else:
        raise AssertionError("20 is not a grid size")


def test_undo_redo():
    d = ie.IconDoc(16)
    d.checkpoint()
    d.set(1, 1, RED)
    d.checkpoint()
    d.set(2, 2, BLUE)
    assert d.undo() and d.get(2, 2) is None and d.get(1, 1) == RED
    assert d.undo() and d.is_blank()
    assert not d.undo()
    assert d.redo() and d.get(1, 1) == RED
    assert d.redo() and d.get(2, 2) == BLUE
    assert not d.redo()
    d.undo()
    d.checkpoint()                                                # a new change forgets the redo list
    assert not d.redo()
    for _ in range(ie.MAX_HISTORY + 20):
        d.checkpoint()
    assert len(d.undos) == ie.MAX_HISTORY


def test_undo_restores_the_plate_too():
    d = ie.IconDoc(16, plate=None)
    d.checkpoint()
    d.plate = ((1, 2, 3), (4, 5, 6))
    assert d.undo() and d.plate is None


def test_transformations():
    d = ie.IconDoc(16)
    d.set(0, 0, RED)
    d.set(15, 0, BLUE)
    d.flip_horizontal()
    assert d.get(15, 0) == RED and d.get(0, 0) == BLUE
    d.flip_vertical()
    assert d.get(15, 15) == RED and d.get(0, 15) == BLUE
    d = ie.IconDoc(16)
    d.set(0, 0, RED)                       # top-left
    d.rotate_clockwise()
    assert d.get(15, 0) == RED             # ...goes to top-right
    d.rotate_clockwise()
    assert d.get(15, 15) == RED
    d.rotate_counterclockwise()
    assert d.get(15, 0) == RED
    for _ in range(3):                     # four quarter turns in all: back where it began
        d.rotate_clockwise()
    assert d.get(0, 0) == RED and sum(c is not None for r in d.px for c in r) == 1
    d = ie.IconDoc(16)
    d.set(15, 15, RED)
    d.shift(1, 1)                          # wraps round the edge
    assert d.get(0, 0) == RED
    d.shift(-1, -1)
    assert d.get(15, 15) == RED


def test_flood_fill():
    d = ie.IconDoc(16)
    d.paint(ie.rect_points(2, 2, 6, 6), BLACK)                    # a closed box
    inner = d.fill(4, 4, RED)
    assert len(inner) == 9 and d.get(3, 3) == RED and d.get(0, 0) is None
    outer = d.fill(0, 0, BLUE)
    assert len(outer) == 256 - 25 and d.get(4, 4) == RED          # the box and its inside are safe
    assert d.fill(4, 4, RED) == []                                # same colour: nothing to do
    assert d.fill(99, 99, RED) == []
    d.fill(2, 2, None)                                            # filling with "transparent" erases
    assert d.get(2, 2) is None and d.get(3, 2) is None


def test_resize_keeps_the_top_left():
    d = ie.IconDoc(16)
    d.set(0, 0, RED)
    d.set(15, 15, BLUE)
    big = d.resized(32)
    assert big.size == 32 and big.get(0, 0) == RED and big.get(15, 15) == BLUE and big.get(31, 31) is None
    small = big.resized(16)
    assert small.get(15, 15) == BLUE
    assert d.size == 16                                           # the original is untouched


# ---- colours and code --------------------------------------------------------------------------

def test_letters_for_colours():
    d = ie.IconDoc(16)
    d.set(0, 0, BLACK)
    d.set(1, 0, WHITE)
    d.set(2, 0, RED)
    d.set(3, 0, BLUE)
    chars = d.assign_chars()
    assert chars[BLACK] == "K" and chars[WHITE] == "W"
    assert len(set(chars.values())) == 4 and "." not in chars.values()
    assert list(chars) == d.colors_used() == [BLACK, WHITE, RED, BLUE]
    many = ie.IconDoc(32)
    for i in range(40):
        many.set(i % 32, i // 32, (i, 2 * i % 256, 7))
    letters = list(many.assign_chars().values())
    assert len(letters) == 40 and len(set(letters)) == 40


def test_rows_and_palette():
    d = ie.IconDoc(16)
    d.set(0, 0, BLACK)
    d.set(1, 0, RED)
    rows, palette = d.rows_and_palette()
    assert len(rows) == 16 and all(len(r) == 16 for r in rows)
    assert rows[0][:3] == "K" + palette_char(palette, RED) + "." and rows[1] == "." * 16
    assert palette["K"] == BLACK


def palette_char(palette, color):
    return next(ch for ch, c in palette.items() if c == color)


def test_code_is_valid_python_that_rebuilds_the_icon():
    d = ie.IconDoc(24, plate=((10, 20, 30), (40, 50, 60)))
    d.paint(ie.ellipse_points(2, 2, 20, 20, True), RED)
    d.paint(ie.line_points(0, 0, 23, 23), BLACK)
    code = d.code("MY_ICON")
    tree = ast.parse(code)
    assert tree.body[0].targets[0].id == "MY_ICON"
    found = ie.find_pixel_art(code)
    assert len(found) == 1 and found[0].name == "MY_ICON"
    back = found[0].doc
    assert back.px == d.px and back.plate == d.plate and back.size == 24


def test_plate_variants_round_trip():
    for plate in (None, (200, 100, 50), ((1, 2, 3), (4, 5, 6))):
        d = ie.IconDoc(16, plate=plate)
        d.set(5, 5, RED)
        back = ie.find_pixel_art(d.code())[0].doc
        assert back.plate == plate, plate
        assert back.get(5, 5) == RED


def test_long_palettes_wrap():
    d = ie.IconDoc(32)
    for i in range(30):
        d.set(i, 0, (i * 8, 255 - i * 8, 17 * (i % 9)))
    code = d.code()
    assert max(len(line) for line in code.splitlines()) <= 90
    assert ie.find_pixel_art(code)[0].doc.px == d.px


def test_png_output():
    d = ie.IconDoc(16)
    d.set(0, 0, RED)
    png = d.png()
    assert png[:8] == b"\x89PNG\r\n\x1a\n" and ie.ru.macapp.png_size(png) == (16, 16)
    assert ie.ru.macapp.png_size(d.png(64)) == (64, 64)
    assert d.icon().png(32)[:4] == b"\x89PNG"


def test_png_has_the_right_pixels():
    import struct
    import zlib
    d = ie.IconDoc(16)
    d.set(0, 0, RED)
    d.set(2, 1, (10, 20, 30))
    png = d.png()
    pos, idat = 8, b""
    while pos < len(png):
        n, tag = struct.unpack(">I4s", png[pos:pos + 8])
        if tag == b"IDAT":
            idat += png[pos + 8:pos + 8 + n]
        pos += 12 + n
    raw = zlib.decompress(idat)
    stride = 1 + 16 * 4
    row0, row1 = raw[1:stride], raw[stride + 1:2 * stride]
    assert row0[:4] == bytes((255, 0, 0, 255)) and row0[4:8] == b"\0\0\0\0"      # transparent
    assert row1[8:12] == bytes((10, 20, 30, 255))


def test_from_pixels_picks_a_grid_and_resamples():
    def checker(x, y):
        return (255, 0, 0, 255) if (x + y) % 2 == 0 else (0, 0, 0, 0)

    small = ie.IconDoc.from_pixels(10, 10, checker)
    assert small.size == 16 and small.get(0, 0) == RED and small.get(1, 0) is None
    assert small.get(12, 12) is None                              # padded, not stretched
    big = ie.IconDoc.from_pixels(64, 64, lambda x, y: (0, 255, 0, 255))
    assert big.size == 32 and big.get(31, 31) == (0, 255, 0)      # reduced to fit
    faint = ie.IconDoc.from_pixels(16, 16, lambda x, y: (9, 9, 9, 100))
    assert faint.is_blank()                                       # mostly transparent: transparent


# ---- reading definitions out of source ------------------------------------------------------------

SOURCE = '''import retroui as ru

OTHER = 5
ICON = ru.Icon.pixel_art([
    "KKKK",
    "K..K",
    "K..K",
    "KKKK",
], {"K": (0, 0, 0)},
    plate=((230, 90, 70), (160, 40, 30)))
APP_OPTIONS = dict(name="Thing", icon=ICON)
SECOND = ru.Icon.pixel_art(["RR", "RR"], {"R": (255, 0, 0, 255)}, (1, 2, 3))
BAD = ru.Icon.pixel_art(ROWS, PALETTE)
'''


def test_find_pixel_art_in_source():
    found = ie.find_pixel_art(SOURCE)
    assert [f.name for f in found] == ["ICON", "SECOND"]            # BAD isn't literal: skipped
    icon, second = found
    assert icon.doc.size == 16 and icon.doc.get(0, 0) == BLACK and icon.doc.get(1, 1) is None
    assert icon.doc.plate == ((230, 90, 70), (160, 40, 30))
    assert second.doc.get(1, 1) == RED and second.doc.plate == (1, 2, 3)   # plate as a 3rd argument
    assert SOURCE[icon.start:icon.end].startswith("ru.Icon.pixel_art(")
    assert SOURCE[icon.start:icon.end].endswith("(160, 40, 30)))")


def test_find_pixel_art_handles_junk():
    assert ie.find_pixel_art("this is not python (") == []
    assert ie.find_pixel_art("x = 1\n") == []
    assert ie.find_pixel_art('a = ru.Icon.pixel_art(["x" * 40], {"x": (0, 0, 0)})\n') == []    # not literal
    too_big = "ICON = ru.Icon.pixel_art(%r, {'K': (0, 0, 0)})\n" % (["K" * 40] * 40,)
    assert ie.find_pixel_art(too_big) == []                                     # larger than 32x32


def test_replace_changes_only_that_icon():
    found = ie.find_pixel_art(SOURCE)[0]
    doc = found.doc
    doc.set(1, 1, RED)
    new = ie.replace_pixel_art(SOURCE, found, doc)
    assert new.startswith(SOURCE[:found.start]) and new.endswith(SOURCE[found.end:])
    again = ie.find_pixel_art(new)
    assert [f.name for f in again] == ["ICON", "SECOND"]
    assert again[0].doc.get(1, 1) == RED and again[1].doc.px == ie.find_pixel_art(SOURCE)[1].doc.px
    compile(new, "x.py", "exec")


def test_unicode_before_the_icon_does_not_shift_the_replacement():
    src = '# café – ünïcode\nNAME = "héllo"\nICON = ru.Icon.pixel_art(["K"], {"K": (0, 0, 0)})\nTAIL = "é"\n'
    found = ie.find_pixel_art(src)[0]
    new = ie.replace_pixel_art(src, found, found.doc)
    assert new.startswith('# café – ünïcode\nNAME = "héllo"\nICON = ru.Icon.pixel_art([')
    assert new.endswith('\nTAIL = "é"\n')
    compile(new, "x.py", "exec")


def test_every_demo_icon_opens_and_round_trips():
    """The editor can read every ICON the demos define, and writing it back
    gives the same picture."""
    files = sorted(glob.glob(str(ROOT / "demo*.py")))
    count = 0
    for path in files:
        text = open(path, encoding="utf-8").read()
        for f in ie.find_pixel_art(text):
            count += 1
            doc = f.doc
            again = ie.find_pixel_art("ICON = " + doc.call_code() + "\n")[0].doc
            assert again.px == doc.px and again.plate == doc.plate, path
            new = ie.replace_pixel_art(text, f, doc)
            compile(new, path, "exec")
            assert [g.doc.px for g in ie.find_pixel_art(new)] == [g.doc.px for g in ie.find_pixel_art(text)], path
    assert count >= 10, count


# ---- the window ------------------------------------------------------------------------------------------

def make_editor():
    app = ie.ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    return ie.IconEditor(app)


def stroke(ed, points, button=1):
    """Drive the editor the way the canvas does: press, drag, release."""
    (x, y) = points[0]
    ed.press(x, y, button)
    for p in points[1:]:
        ed.drag(*p)
    ed.release(*points[-1])


def test_pencil_eraser_and_undo(root):
    ed = make_editor()
    ed.pick_color(RED)
    stroke(ed, [(2, 2), (6, 2)])                      # a dragged line of pixels
    assert [ed.doc.get(x, 2) for x in range(2, 7)] == [RED] * 5 and ed.dirty
    ed.tool_var.set("eraser")
    stroke(ed, [(3, 2), (4, 2)])
    assert ed.doc.get(3, 2) is None and ed.doc.get(5, 2) == RED
    ed.tool_var.set("pencil")
    stroke(ed, [(5, 2), (5, 2)], button=3)            # right button erases whatever the tool
    assert ed.doc.get(5, 2) is None
    ed.undo()
    assert ed.doc.get(5, 2) == RED
    ed.undo()
    ed.undo()
    assert ed.doc.is_blank()
    ed.redo()
    assert ed.doc.get(2, 2) == RED


def test_fast_drags_leave_no_gaps(root):
    ed = make_editor()
    ed.pick_color(BLUE)
    stroke(ed, [(0, 0), (12, 9)])                     # one big jump, as a quick mouse gives
    assert sum(c is not None for r in ed.doc.px for c in r) == len(ie.line_points(0, 0, 12, 9))


def test_shape_tools_commit_on_release(root):
    ed = make_editor()
    ed.pick_color(BLACK)
    ed.tool_var.set("rect")
    stroke(ed, [(1, 1), (5, 4)])
    assert ed.doc.get(1, 1) == BLACK and ed.doc.get(3, 2) is None
    ed.fill_var.set(1)
    ed.tool_var.set("ellipse")
    stroke(ed, [(8, 8), (14, 14)])
    assert ed.doc.get(11, 11) == BLACK
    ed.tool_var.set("line")
    stroke(ed, [(0, 15), (15, 15)])
    assert all(ed.doc.get(x, 15) == BLACK for x in range(16))
    for _ in range(3):
        ed.undo()
    assert ed.doc.is_blank()


def test_a_click_that_changes_nothing_leaves_no_undo_step(root):
    ed = make_editor()
    ed.pick_color(RED)
    ed.tool_var.set("fill")
    ed.press(3, 3, 1)
    ed.release(3, 3)
    ed.pick_color(RED)
    ed.press(3, 3, 1)                                 # filling red with red: nothing to do
    ed.release(3, 3)
    assert len(ed.doc.undos) == 1


def test_fill_pick_and_colours(root):
    ed = make_editor()
    ed.pick_color(RED)
    ed.tool_var.set("fill")
    ed.press(0, 0, 1)
    ed.release(0, 0)
    assert all(c == RED for row in ed.doc.px for c in row)
    ed.tool_var.set("pick")
    ed.pick_color(BLUE)
    ed.press(5, 5, 1)
    assert ed.color == RED                            # the picker took the pixel's colour
    ed.doc.set(5, 5, None)
    ed.press(5, 5, 1)
    assert ed.color is None                           # ...or "no colour" from a clear one
    assert ed.swatches.entries()[0] is None and len(ed.swatches.entries()) <= 40


def test_plate_controls(root):
    ed = make_editor()
    assert ed.plate_mode_of() == "gradient"
    ed.plate_var.set("none")
    ed.plate_mode()
    assert ed.doc.plate is None
    ed.plate_var.set("solid")
    ed.plate_mode()
    assert ed.doc.plate == ie.DEFAULT_PLATE[0]
    ed.plate_var.set("gradient")
    ed.plate_mode()
    assert ed.doc.plate == ie.DEFAULT_PLATE
    ed.undo()
    assert ed.doc.plate == ie.DEFAULT_PLATE[0]
    assert ed.plate_var.get() == "solid"              # the controls follow the document


def test_whole_picture_commands_and_resize(root):
    ed = make_editor()
    ed.doc.set(0, 0, RED)
    ed.apply_op(ie.IconDoc.flip_horizontal)
    assert ed.doc.get(15, 0) == RED
    ed.apply_op(lambda d: d.shift(0, 1))
    assert ed.doc.get(15, 1) == RED
    ed.resize(32)
    assert ed.doc.size == 32 and ed.doc.get(15, 1) == RED and ed.canvas.doc.size == 32
    ed.undo()
    assert ed.doc.size == 16 and ed.size_var.get() == "16"
    ed.apply_op(ie.IconDoc.clear)
    assert ed.doc.is_blank()


def test_save_png_round_trip(root, tmp_path):
    ed = make_editor()
    ed.pick_color(RED)
    stroke(ed, [(1, 1), (1, 1)])
    path = str(tmp_path / "mine.png")
    assert ed.write_png(path)
    data = open(path, "rb").read()
    assert data == ed.doc.png() and not ed.dirty and ed.path == path
    assert ie.ru.macapp.png_size(data) == (16, 16)
    assert ed.name() == "mine.png"


def test_code_uses_the_name_it_came_from(root):
    ed = make_editor()
    assert ed.code().startswith("ICON = ru.Icon.pixel_art(")
    ed.source = ("/x/demo_y.py", "APP_ICON")
    assert ed.code().startswith("APP_ICON = ") and ed.name() == "demo_y.py: APP_ICON"


def test_edit_an_icon_in_a_python_file_and_write_it_back(root, tmp_path):
    src = tmp_path / "demo_x.py"
    src.write_text(SOURCE, encoding="utf-8", newline="")
    ed = make_editor()
    ed.open_source(str(src)) if False else None
    ed.load_doc(ie.find_pixel_art(SOURCE)[0].doc, source=(str(src), "ICON"))
    assert ed.name() == "demo_x.py: ICON" and ed.doc.get(0, 0) == BLACK
    ed.pick_color(RED)
    stroke(ed, [(1, 1), (2, 2)])
    assert ed.dirty
    real_confirm = ie.ru.confirm
    ie.ru.confirm = lambda *a, **k: True
    try:
        ed.update_source()
    finally:
        ie.ru.confirm = real_confirm
    assert not ed.dirty
    new = src.read_text(encoding="utf-8")
    assert new.startswith("import retroui as ru\n\nOTHER = 5\n")           # the rest is untouched
    assert 'APP_OPTIONS = dict(name="Thing", icon=ICON)' in new and "BAD = ru.Icon.pixel_art(ROWS, PALETTE)" in new
    icon = next(f for f in ie.find_pixel_art(new) if f.name == "ICON")
    assert icon.doc.get(1, 1) == RED and icon.doc.get(2, 2) == RED and icon.doc.get(0, 0) == BLACK
    compile(new, str(src), "exec")


def test_update_without_a_source_explains(root):
    ed = make_editor()
    shown = []
    real_alert = ie.ru.alert
    ie.ru.alert = lambda *a, **k: shown.append(a[0])
    try:
        ed.update_source()
    finally:
        ie.ru.alert = real_alert
    assert shown and "Open a Python file" in shown[0]


def test_update_refuses_when_the_icon_has_gone(root, tmp_path):
    src = tmp_path / "demo_x.py"
    src.write_text("X = 1\n", encoding="utf-8")
    ed = make_editor()
    ed.source = (str(src), "ICON")
    shown = []
    real_alert = ie.ru.alert
    ie.ru.alert = lambda *a, **k: shown.append(a[0])
    try:
        ed.update_source()
    finally:
        ie.ru.alert = real_alert
    assert shown and "no longer" in shown[0]
    assert src.read_text() == "X = 1\n"                         # nothing was written
