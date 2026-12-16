"""The Viewer demo: file helpers, zoom arithmetic, view state, and a window smoke test."""

import os
import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_viewer as dv  # noqa: E402

# a 2x2 PNG, so the window test has something real to open
PNG = bytes.fromhex(
    "89504e470d0a1a0a0000000d49484452000000020000000208020000007b40e8dd"
    "0000000f49444154789c63f8cfc0f01f0c818118001ef4040dae93ae8a0000000049454e44ae426082")


def touch(folder, *names):
    for n in names:
        (folder / n).write_bytes(PNG)


def test_kind():
    assert dv.kind("a/b.PNG") == "image" and dv.kind("x.jpeg") == "image"
    assert dv.kind("doc.pdf") == "pdf" and dv.kind("notes.txt") is None
    assert dv.kind("noext") is None


def test_natural_order_and_siblings(tmp_path):
    touch(tmp_path, "pic10.png", "pic2.png", "pic1.png", ".hidden.png")
    (tmp_path / "readme.txt").write_text("x")
    (tmp_path / "sub.png").mkdir()                      # a folder that looks like a picture
    names = [os.path.basename(p) for p in dv.sibling_files(str(tmp_path / "pic2.png"))]
    assert names == ["pic1.png", "pic2.png", "pic10.png"]


def test_neighbor_wraps(tmp_path):
    touch(tmp_path, "a.png", "b.png", "c.png")
    files = dv.sibling_files(str(tmp_path / "a.png"))
    b = str(tmp_path / "b.png")
    assert dv.neighbor(files, b, 1).endswith("c.png")
    assert dv.neighbor(files, b, -1).endswith("a.png")
    assert dv.neighbor(files, files[-1], 1) == files[0]
    assert dv.neighbor(files, files[0], -1) == files[-1]
    assert dv.neighbor([], b, 1) is None
    assert dv.neighbor(files, str(tmp_path / "gone.png"), 1) == files[0]


def test_format_bytes():
    assert dv.format_bytes(12) == "12 bytes"
    assert dv.format_bytes(2048) == "2 KB"
    assert dv.format_bytes(1536) == "1.5 KB"
    assert dv.format_bytes(5 * 1024 ** 2) == "5 MB"


def test_rotated_size():
    assert dv.rotated_size(30, 20, 0) == (30, 20)
    assert dv.rotated_size(30, 20, 90) == (20, 30)
    assert dv.rotated_size(30, 20, 180) == (30, 20)
    assert dv.rotated_size(30, 20, 270) == (20, 30)


def test_fit_scale():
    assert dv.fit_scale(1000, 500, 500, 500) == 0.5
    assert dv.fit_scale(100, 100, 500, 400) == 4.0
    assert dv.fit_scale(100, 100, 500, 400, shrink_only=True) == 1.0
    assert dv.fit_scale(0, 0, 500, 400) == 1.0


def test_zoom_ladder():
    assert dv.next_zoom(1.0, 1) == 1.25 and dv.next_zoom(1.0, -1) == 0.75
    assert dv.next_zoom(0.6, 1) == 0.67 and dv.next_zoom(0.6, -1) == 0.5     # between stops
    assert dv.next_zoom(16.0, 1) == 16.0 and dv.next_zoom(0.05, -1) == 0.05  # clamped
    z = 1.0
    for _ in range(40):
        z = dv.next_zoom(z, 1)
    assert z == dv.ZOOMS[-1]


def test_max_scale_caps_size():
    s = dv.max_scale(4000, 3000)
    assert 4000 * s * 3000 * s <= dv.MAX_PIXELS * 1.0001
    assert dv.max_scale(10, 10) > 100


def test_rational():
    assert dv.rational(1.0) == (1, 1)
    assert dv.rational(0.5) == (1, 2)
    assert dv.rational(2.0) == (2, 1)
    assert dv.rational(0.33) == (1, 3)
    assert dv.rational(0.0)[0] >= 1                     # never zero
    n, d = dv.rational(0.67)
    assert abs(n / d - 0.67) < 0.03


def image_state():
    st = dv.ViewState()
    st.open("/x/pic.png", "image", 1, (2000, 1000))
    return st


def test_state_fit_shrinks_big_images_only():
    st = image_state()
    assert st.zoom is None
    assert st.scale(1000, 1000) == 0.5
    assert st.scale(4000, 4000) == 1.0                 # a small picture isn't blown up by "fit"
    small = dv.ViewState()
    small.open("/x/s.png", "image", 1, (100, 50))
    assert small.scale(1000, 1000) == 1.0


def test_state_pdf_fit_enlarges():
    st = dv.ViewState()
    st.open("/x/a.pdf", "pdf", 3, (400, 600))
    assert st.scale(800, 1200) == 2.0


def test_state_zoom_and_actual_size():
    st = image_state()
    st.zoom_step(1, 1000, 1000)                         # from fit (50%) to the next stop above
    assert st.zoom == 0.67
    st.zoom_step(-1, 1000, 1000)
    assert st.zoom == 0.5
    st.actual_size()
    assert st.scale(10, 10) == 1.0 and st.percent(10, 10) == 100
    st.fit()
    assert st.zoom is None


def test_state_scale_is_capped():
    st = dv.ViewState()
    st.open("/x/huge.png", "image", 1, (8000, 8000))
    st.zoom = 16.0
    assert 8000 * 8000 * st.scale(10, 10) ** 2 <= dv.MAX_PIXELS * 1.0001


def test_state_rotation_swaps_fit():
    st = image_state()
    assert st.scale(500, 1000) == 0.25
    st.rotate(1)
    assert st.rot == 90 and st.shown_size() == (1000, 2000)
    assert st.scale(500, 1000) == 0.5
    st.rotate(-2)
    assert st.rot == 270
    st.rotate(1)
    assert st.rot == 0


def test_state_pages():
    st = dv.ViewState()
    st.open("/x/a.pdf", "pdf", 5, (400, 600))
    assert st.page == 1
    assert st.turn(-1) is False and st.page == 1
    assert st.turn(1) is True and st.page == 2
    assert st.goto(99) is True and st.page == 5
    assert st.goto(5) is False
    assert st.goto("0") is True and st.page == 1
    st.rotate(1)
    st.zoom = 2.0
    st.open("/x/b.pdf", "pdf", 2, (100, 100))           # opening resets everything
    assert (st.page, st.rot, st.zoom) == (1, 0, None)


def test_status_text():
    st = dv.ViewState()
    assert dv.status_text(st, 100, 100) == "No file open"
    st.open("/x/pic.png", "image", 1, (2000, 1000))
    s = dv.status_text(st, 1000, 1000, 2, 7)
    assert "2 of 7" in s and "pic.png" in s and "2000 × 1000" in s and "50% (fit)" in s
    st.actual_size()
    st.rotate(1)
    s = dv.status_text(st, 1000, 1000)
    assert "100%" in s and "(fit)" not in s and "rotated 90°" in s and " of " not in s
    pdf = dv.ViewState()
    pdf.open("/x/a.pdf", "pdf", 3, (400, 600))
    assert "page 1 of 3" in dv.status_text(pdf, 400, 600)


def test_open_document_errors(tmp_path):
    with pytest.raises(dv.ViewerError):
        dv.open_document(str(tmp_path / "missing.png"))
    (tmp_path / "notes.txt").write_text("hi")
    with pytest.raises(dv.ViewerError):
        dv.open_document(str(tmp_path / "notes.txt"))


def test_native_image_needs_no_pillow(tmp_path, root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk")
    touch(tmp_path, "t.png")
    doc = dv.ImageDoc(str(tmp_path / "t.png"), root)
    assert doc.page_size() == (2, 2)
    assert doc.render(1, 2.0, 0).width() == 4


def test_window(tmp_path, root, real_tk):
    import retroui as ru
    touch(tmp_path, "a.png", "b.png")
    app = ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    w = dv.ViewerWindow(app)                            # opens empty
    assert w.status.get() == "No file open"
    w.zoom(1)
    w.rotate(1)
    w.step_file(1)                                      # nothing open: harmless
    if real_tk:
        root.update()
        assert w.load(str(tmp_path / "a.png"))
        assert w.state.kind == "image" and w.files and len(w.files) == 2
        w.step_file(1)
        assert w.state.path.endswith("b.png")
        w.step_file(1)                                  # wraps round
        assert w.state.path.endswith("a.png")
        w.zoom(1)
        w.actual_size()
        w.fit()
        w.close()
        assert w not in dv.ViewerWindow.docs
