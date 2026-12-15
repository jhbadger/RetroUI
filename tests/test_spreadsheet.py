"""The spreadsheet demo's formula engine and CSV files (no Tk needed)."""

import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_spreadsheet as ds  # noqa: E402


def sheet(**cells):
    s = ds.Sheet()
    for ref, text in cells.items():
        s.set(*ds.parse_ref(ref), text)
    return s


def show(s, ref):
    return s.display(*ds.parse_ref(ref))


def test_cell_names():
    assert ds.parse_ref("A1") == (0, 0)
    assert ds.parse_ref("b12") == (1, 11)
    assert ds.parse_ref("$C$3") == (2, 2)
    assert ds.parse_ref("A0") is None
    assert ds.parse_ref("A100") is None
    assert ds.parse_ref("AA1") is None
    assert ds.cell_name(25, 98) == "Z99"


@pytest.mark.parametrize("formula,expected", [
    ("=1+2*3", "7"),
    ("=(1+2)*3", "9"),
    ("=2^10", "1024"),
    ("=-2^2", "4"),                 # unary minus binds tighter, as in spreadsheets
    ("=10/4", "2.5"),
    ("=50%", "0.5"),
    ("=1/3", "0.3333333333"),
    ("=A1+B2", "5"),
    ("=A1*B2-1", "5"),
    ("=SUM(A1:B2)", "5"),
    ("=SUM(B2:A1)", "5"),           # corners in any order
    ("=SUM(A1, B2, 10)", "15"),
    ("=AVERAGE(A1:A2)", "2"),       # the blank A2 is skipped
    ("=MIN(A1:B2)", "2"),
    ("=MAX(A1:B2, 7)", "7"),
    ("=COUNT(A1:C3)", "2"),         # only numbers count; text C3 doesn't
    ("=ABS(-4)", "4"),
    ("=ROUND(2.345, 2)", "2.35"),
    ("=INT(-1.5)", "-2"),
    ("=SQRT(16)", "4"),
    ("=sum(a1:b2)", "5"),           # case doesn't matter
    ('="Total: "&A1', "Total: 2"),
    ("=A2+1", "1"),                 # blank cells count as zero
])
def test_formulas(formula, expected):
    s = sheet(A1="2", B2="3", C3="text", D1=formula)
    assert show(s, "D1") == expected


@pytest.mark.parametrize("formula,error", [
    ("=1/0", "#DIV/0!"),
    ("=C3+1", "#VALUE!"),
    ("=NOPE(1)", "#NAME?"),
    ("=AB1", "#REF!"),
    ("=1+", "#ERROR!"),
    ("=(1", "#ERROR!"),
    ("=SQRT(-1)", "#NUM!"),
    ("=AVERAGE(C3)", "#VALUE!"),
    ("=A1:B2", "#VALUE!"),
    ("=1 ? 2", "#ERROR!"),
])
def test_errors(formula, error):
    s = sheet(A1="2", B2="3", C3="text", D1=formula)
    assert show(s, "D1") == error


def test_errors_spread_and_cycles():
    s = sheet(A1="=1/0", A2="=A1+1", B1="=B2", B2="=B1", B3="=B3")
    assert show(s, "A2") == "#DIV/0!"
    assert show(s, "B1") == show(s, "B2") == show(s, "B3") == "#CIRC!"


def test_values_update_when_cells_change():
    s = sheet(A1="1", A2="=A1*10")
    assert show(s, "A2") == "10"
    s.set(0, 0, "4")
    assert show(s, "A2") == "40"
    s.set(0, 0, "")
    assert show(s, "A2") == "0"
    assert (0, 0) not in s.cells


def test_literals():
    s = sheet(A1="1,234.5", A2="12%", A3="hello", A4="  ", A5="1e3")
    assert show(s, "A1") == "1234.5"
    assert show(s, "A2") == "0.12"
    assert show(s, "A3") == "hello"
    assert show(s, "A4") == ""
    assert show(s, "A5") == "1000"


def test_csv_round_trip_keeps_formulas(tmp_path):
    s = sheet(A1="Name", B1="Value", A2="a, with comma", B2="3", B3="=SUM(B1:B2)",
              D5='say "hi"')
    path = tmp_path / "t.csv"
    s.write_csv(str(path))
    lines = path.read_text().splitlines()
    assert lines[0] == "Name,Value,,"
    assert len(lines) == 5
    t = ds.Sheet()
    assert t.read_csv(str(path)) is False
    assert t.cells == s.cells
    assert show(t, "B3") == "3"


def test_csv_too_big_is_truncated(tmp_path):
    path = tmp_path / "big.csv"
    path.write_text("\n".join(",".join("1" for _ in range(30)) for _ in range(120)))
    t = ds.Sheet()
    assert t.read_csv(str(path)) is True
    assert t.extent() == (ds.NCOLS, ds.NROWS)


def test_window_builds_and_edits(root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk")
    import retroui as ru
    app = ru.RetroApp(theme="win31")
    app.quit_on_last_close = False
    w = ds.SheetWindow(app)
    root.update()
    assert w.sheet.display(3, 5) != ""            # the sample's grand total
    w.grid.select(4, 0)
    w.start_edit("=1+1")
    w.commit(0, 1)
    assert w.sheet.display(4, 0) == "2"
    assert w.grid.cur == (4, 1)
    w.undo()
    assert w.sheet.raw(4, 0) == ""
    for name, _ in ru.available_themes():
        ru.set_theme(name)
        root.update()
    w.dirty = False
    w.close()
