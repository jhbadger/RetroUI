"""The Calculator demo: the three calculators' logic, key layouts, and a window smoke test."""

import math
import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_calculator as dc  # noqa: E402

def run(mode, keys, angle="deg"):
    """Press keys given as a list, or a string where digits and '.' are
    keys and ' ' separates multi-character names."""
    c = dc.Calculator(mode, angle)
    seq = keys.split() if isinstance(keys, str) else keys
    for item in seq:
        for k in ([item] if len(item) > 1 and not item.replace(".", "").isdigit() else item):
            c.press(k)
    return c


def shows(c):
    return c.display


# ---- number entry and formatting ----------------------------------------------------

def test_format():
    assert dc.fmt(0) == "0" and dc.fmt(-0.0) == "0"
    assert dc.fmt(42.0) == "42" and dc.fmt(-7.0) == "-7"
    assert dc.fmt(math.pi) == "3.14159265359"
    assert dc.fmt(1e20) == "1e20" and dc.fmt(1.5e-7) == "1.5e-7"
    assert dc.fmt(1 / 3) == "0.333333333333"


def test_clean_removes_binary_noise_and_rejects_non_numbers():
    assert dc.clean(0.1 + 0.2) == 0.3
    assert str(dc.clean(-0.0)) == "0.0"
    for bad in (math.inf, math.nan, 1j):
        with pytest.raises(dc.CalcError):
            dc.clean(bad)


@pytest.mark.parametrize("mode", ["basic", "scientific", "rpn"])
def test_typing_digits(mode):
    c = run(mode, "007")
    assert shows(c) == "7"
    c = run(mode, "12.50")
    assert shows(c) == "12.50"
    c = run(mode, "1.2.3")
    assert shows(c) == "1.23"
    c = run(mode, ".5")
    assert shows(c) == "0.5"
    c = run(mode, "123456789012345678")
    assert len(shows(c)) == dc.MAX_DIGITS


@pytest.mark.parametrize("mode", ["basic", "scientific", "rpn"])
def test_sign_and_backspace(mode):
    c = run(mode, ["1", "2", "chs"])
    assert shows(c) == "-12"
    c.press("chs")
    assert shows(c) == "12"
    c.press("bs")
    assert shows(c) == "1"
    c.press("bs")
    assert shows(c) == "0"
    c.press("bs")
    assert shows(c) == "0"
    c = run(mode, ["chs", "5"])               # sign before digits
    assert shows(c) == "-5"


@pytest.mark.parametrize("mode", ["basic", "scientific", "rpn"])
def test_exponent_entry(mode):
    c = run(mode, ["1", ".", "5", "eex", "3"])
    assert shows(c) == "1.5e3" and c.x == 1500
    c.press("chs")
    assert shows(c) == "1.5e-3"
    c.press("bs")
    c.press("bs")
    assert shows(c) == "1.5e"
    c = run(mode, ["eex", "2"])               # EXP alone means 1e2
    assert c.x == 100


# ---- basic: immediate execution --------------------------------------------------------

def test_basic_arithmetic():
    assert shows(run("basic", ["2", "+", "3", "="])) == "5"
    assert shows(run("basic", ["9", "-", "4", "*", "3", "="])) == "15"      # left to right
    assert shows(run("basic", ["0", ".", "1", "+", "0", ".", "2", "="])) == "0.3"
    assert shows(run("basic", ["7", "/", "2", "="])) == "3.5"
    assert shows(run("basic", ["2", "+", "3", "*"])) == "5"                  # shown as you go


def test_basic_ignores_precedence_scientific_does_not():
    keys = ["2", "+", "3", "*", "4", "="]
    assert shows(run("basic", keys)) == "20"
    assert shows(run("scientific", keys)) == "14"


def test_operator_can_be_changed():
    assert shows(run("basic", ["8", "+", "-", "3", "="])) == "5"
    assert shows(run("scientific", ["2", "+", "3", "*", "-", "4", "="])) == "1"


def test_repeated_equals():
    c = run("basic", ["2", "+", "3", "=", "=", "="])
    assert shows(c) == "11"
    c = run("basic", ["2", "*", "="])                    # 2 * 2
    assert shows(c) == "4"
    c = run("basic", ["5", "+", "="])
    assert shows(c) == "10"


def test_typing_after_equals_starts_over():
    c = run("basic", ["2", "+", "3", "=", "7", "+", "1", "="])
    assert shows(c) == "8"


def test_percent():
    assert shows(run("basic", ["2", "0", "0", "+", "1", "0", "pct", "="])) == "220"
    assert shows(run("basic", ["2", "0", "0", "-", "2", "5", "pct", "="])) == "150"
    assert shows(run("basic", ["2", "0", "0", "*", "5", "pct", "="])) == "10"
    assert shows(run("basic", ["5", "0", "pct"])) == "0.5"


def test_basic_functions():
    assert shows(run("basic", ["9", "sqrt"])) == "3"
    assert shows(run("basic", ["1", "2", "sq"])) == "144"
    assert shows(run("basic", ["4", "recip"])) == "0.25"
    assert shows(run("basic", ["8", "+", "9", "sqrt", "="])) == "11"
    assert shows(run("basic", ["5", "chs", "+", "2", "="])) == "-3"


def test_clear_keys():
    c = run("basic", ["5", "+", "3", "ce"])
    assert shows(c) == "0"
    c.press("7")
    c.press("=")
    assert shows(c) == "12"                           # CE only cleared the entry
    c.press("c")
    assert shows(c) == "0" and not c.ops and not c.vals


def test_memory():
    c = run("basic", ["5", "mplus", "3", "mplus", "c"])
    assert c.memory == 8                              # C leaves the memory alone
    c.press("mr")
    assert shows(c) == "8"
    c.press("2")
    c.press("mminus")
    assert c.memory == 6
    c.press("mc")
    assert c.memory == 0
    c = run("scientific", ["9", "ms", "c", "mr", "+", "1", "="])
    assert shows(c) == "10"


def test_memory_recall_in_a_sum():
    c = run("basic", ["4", "mplus", "c", "2", "*", "mr", "="])
    assert shows(c) == "8"


# ---- errors ----------------------------------------------------------------------------

@pytest.mark.parametrize("keys", [
    ["1", "/", "0", "="],
    ["0", "recip"],
    ["2", "chs", "sqrt"],
    ["0", "ln"], ["5", "chs", "log"],
    ["1", "1", "asin"] if False else ["2", "asin"],
    ["3", ".", "5", "fact"], ["5", "chs", "fact"], ["1", "7", "1", "fact"],
    ["9", "0", "tan"],
    ["1", "0", "0", "0", "exp"],
    ["5", "mod", "0", "="],
])
def test_errors(keys):
    c = run("scientific", keys)
    assert shows(c) == "Error"
    c.press("7")                                       # keys are ignored until cleared
    assert shows(c) == "Error"
    c.press("c")
    assert shows(c) == "0"


def test_error_clears_with_ce_and_resets_pending():
    c = run("basic", ["5", "+", "1", "/", "0", "="])
    assert shows(c) == "Error"
    c.press("ce")
    assert shows(c) == "0"
    c.press("3")
    c.press("+")
    c.press("4")
    c.press("=")
    assert shows(c) == "7"


# ---- scientific ----------------------------------------------------------------------------

def test_parentheses():
    assert shows(run("scientific", ["2", "*", "(", "3", "+", "4", ")", "="])) == "14"
    assert shows(run("scientific", ["(", "1", "+", "2", ")", "*", "(", "3", "+", "4", ")", "="])) == "21"
    # an open parenthesis is closed by "="
    assert shows(run("scientific", ["2", "*", "(", "3", "+", "4", "="])) == "14"
    c = run("scientific", ["2", "*", "(", "(", "1"])
    assert c.depth == 2
    c.press(")")
    assert c.depth == 1
    c = run("scientific", [")", "5"])                  # stray ")" is ignored
    assert shows(c) == "5"


def test_parentheses_only_in_scientific():
    c = run("basic", ["2", "(", "3"])
    assert c.depth == 0


def test_pending_text():
    c = run("scientific", ["2", "*", "(", "3", "+"])
    assert c.pending_text() == "2 × ( 3 +"


def test_powers_and_roots():
    assert shows(run("scientific", ["2", "pow", "1", "0", "="])) == "1024"
    assert shows(run("scientific", ["2", "pow", "3", "pow", "2", "="])) == "512"      # right-assoc
    assert shows(run("scientific", ["2", "*", "3", "pow", "2", "="])) == "18"
    assert shows(run("scientific", ["2", "7", "root", "3", "="])) == "3"
    assert shows(run("scientific", ["8", "chs", "root", "3", "="])) == "-2"          # odd root
    assert shows(run("scientific", ["2", "pow", "2", "chs", "="])) == "0.25"
    assert shows(run("scientific", ["5", "chs", "pow", "0", ".", "5", "="])) == "Error"
    assert shows(run("scientific", ["1", "0", "mod", "3", "="])) == "1"


def test_inverse_keys():
    c = dc.Calculator("scientific")
    c.press("inv")
    c.press("2")
    c.press("sq")                       # x^3 with Inv
    assert shows(c) == "8" and not c.inv
    c = run("scientific", ["inv", "2", "7", "sqrt"])   # cube root
    assert shows(c) == "3"
    c = run("scientific", ["1", "ln"])
    assert shows(c) == "0"
    c = run("scientific", ["inv", "1", "ln"])           # e^1
    assert shows(c) == dc.fmt(math.e)
    c = run("scientific", ["3", "log"] if False else ["1", "0", "0", "log"])
    assert shows(c) == "2"
    c = run("scientific", ["inv", "3", "log"])           # 10^3
    assert shows(c) == "1000"
    c = run("scientific", ["inv", "7", ".", "5", "int"])  # Frac
    assert shows(c) == "0.5"
    c = run("scientific", ["7", ".", "5", "chs", "int"])
    assert shows(c) == "-7"


def test_inv_applies_to_one_function_only():
    c = run("scientific", ["inv", "5", "sq"])
    assert shows(c) == "125" and not c.inv
    c.press("sq")
    assert shows(c) == str(125 * 125)


@pytest.mark.parametrize("angle,sin30,asin_half", [
    ("deg", "0.5", "30"), ("rad", None, None), ("grad", None, None)])
def test_angle_units(angle, sin30, asin_half):
    if angle == "deg":
        assert shows(run("scientific", ["3", "0", "sin"], angle)) == sin30
        assert shows(run("scientific", ["0", ".", "5", "inv", "sin"], angle)) == asin_half
    elif angle == "rad":
        c = run("scientific", ["pi", "cos"], angle)
        assert shows(c) == "-1"
    else:
        assert shows(run("scientific", ["5", "0", "sin"], angle)) == dc.fmt(math.sin(math.pi / 4))
        assert shows(run("scientific", ["1", "0", "0", "cos"], angle)) == "0"


def test_trig_exact_cases():
    for keys, want in [(["1", "8", "0", "sin"], "0"), (["9", "0", "cos"], "0"),
                       (["9", "0", "sin"], "1"), (["4", "5", "tan"], "1"),
                       (["0", "cos"], "1"), (["3", "6", "0", "sin"], "0"),
                       (["2", "7", "0", "sin"], "-1")]:
        assert shows(run("scientific", keys)) == want, keys
    assert shows(run("scientific", ["1", "inv", "tan"])) == "45"
    assert shows(run("scientific", ["1", "inv", "cos"])) == "0"


def test_hyperbolics():
    c = run("scientific", ["hyp", "0", "sin"])
    assert shows(c) == "0" and not c.hyp
    c = run("scientific", ["hyp", "0", "cos"])
    assert shows(c) == "1"
    c = run("scientific", ["hyp", "inv", "0", "sin"])        # asinh
    assert shows(c) == "0"
    assert shows(run("scientific", ["hyp", "inv", "2", "cos"])) == dc.fmt(math.acosh(2))
    assert shows(run("scientific", ["hyp", "inv", "2", "tan"])) == "Error"   # atanh domain


def test_factorial_constants_and_misc():
    assert shows(run("scientific", ["5", "fact"])) == "120"
    assert shows(run("scientific", ["0", "fact"])) == "1"
    assert shows(run("scientific", ["pi"])) == "3.14159265359"
    assert shows(run("scientific", ["e"])) == "2.71828182846"
    assert shows(run("scientific", ["2", "*", "pi", "="])) == dc.fmt(2 * math.pi)
    assert shows(run("scientific", ["3", "chs", "abs"])) == "3"
    assert shows(run("scientific", ["2", "pi", "pct"])) != "Error"
    assert shows(run("scientific", ["1", "7", "0", "fact"])) != "Error"


def test_function_on_a_pending_operand():
    assert shows(run("scientific", ["1", "+", "9", "sqrt", "*", "2", "="])) == "7"


# ---- RPN ---------------------------------------------------------------------------------------

def test_rpn_enter_and_arithmetic():
    assert shows(run("rpn", ["3", "enter", "4", "+"])) == "7"
    assert shows(run("rpn", ["5", "enter", "1", "enter", "+"])) == "2"
    assert shows(run("rpn", ["2", "enter", "3", "enter", "4", "*", "+"])) == "14"
    assert shows(run("rpn", ["1", "0", "enter", "4", "-"])) == "6"
    assert shows(run("rpn", ["1", "0", "enter", "4", "/"])) == "2.5"
    assert shows(run("rpn", ["2", "enter", "1", "0", "pow"])) == "1024"
    assert shows(run("rpn", ["2", "7", "enter", "3", "root"])) == "3"


def test_rpn_chain_without_enter():
    # (3 + 4) x (5 + 6) = 77
    c = run("rpn", ["3", "enter", "4", "+", "5", "enter", "6", "+", "*"])
    assert shows(c) == "77"


def test_rpn_stack_registers():
    c = run("rpn", ["1", "enter", "2", "enter", "3", "enter", "4"])
    assert c.stack_lines() == ["1", "2", "3", "4"]
    c.press("+")
    assert c.stack_lines() == ["1", "1", "2", "7"]       # T repeats as the stack drops
    c.press("+")
    c.press("+")
    c.press("+")
    assert shows(c) == "11"


def test_rpn_enter_then_number_replaces_x():
    c = run("rpn", ["5", "enter", "6"])
    assert c.stack_lines()[-2:] == ["5", "6"]
    c = run("rpn", ["7", "enter", "enter", "8", "*"])
    assert c.stack_lines()[-2:] == ["7", "56"]


def test_rpn_result_lifts_stack():
    c = run("rpn", ["3", "enter", "4", "+", "5"])        # result stays; 5 pushes it up
    assert c.stack_lines()[-2:] == ["7", "5"]
    c.press("*")
    assert shows(c) == "35"


def test_rpn_swap_roll_and_lastx():
    c = run("rpn", ["1", "enter", "2", "enter", "3", "enter", "4"])
    c.press("swap")
    assert c.stack_lines() == ["1", "2", "4", "3"]
    c.press("rolldn")
    assert c.stack_lines() == ["3", "1", "2", "4"]
    c.press("rollup")
    assert c.stack_lines() == ["1", "2", "4", "3"]
    c = run("rpn", ["8", "enter", "2", "/", "lastx"])
    assert c.stack_lines()[-2:] == ["4", "2"]


def test_rpn_unary_and_constants():
    assert shows(run("rpn", ["9", "sqrt"])) == "3"
    c = run("rpn", ["2", "pi", "*"])
    assert shows(c) == dc.fmt(2 * math.pi)
    c = run("rpn", ["4", "5", "tan"])
    assert shows(c) == "1"
    c = run("rpn", ["5", "chs", "enter", "3", "+"])
    assert shows(c) == "-2"
    c = run("rpn", ["5", "enter", "chs"])                # sign of a stacked X
    assert c.stack_lines()[-2:] == ["5", "-5"]


def test_rpn_percent_keeps_y():
    c = run("rpn", ["2", "0", "0", "enter", "1", "0", "pct"])
    assert c.stack_lines()[-2:] == ["200", "20"]
    c.press("+")
    assert shows(c) == "220"


def test_rpn_clear_and_errors():
    c = run("rpn", ["1", "enter", "2", "enter", "ce"])
    assert shows(c) == "0" and c.stack_lines()[2] == "2"
    c.press("c")
    assert c.stack_lines() == ["0", "0", "0", "0"]
    c = run("rpn", ["1", "enter", "0", "/"])
    assert shows(c) == "Error"


def test_rpn_equals_is_enter_and_parens_ignored():
    c = run("rpn", ["3", "=", "4", "+"])
    assert shows(c) == "7"
    c = run("rpn", ["(", "3"])
    assert shows(c) == "3" and c.depth == 0


def test_rpn_memory():
    c = run("rpn", ["5", "ms", "c", "mr", "mr", "+"])
    assert shows(c) == "10"
    c = run("rpn", ["5", "enter", "3", "mplus"])
    assert c.memory == 3


# ---- switching ---------------------------------------------------------------------------------------

def test_mode_switch_carries_the_number():
    c = run("basic", ["4", "2"])
    c.set_mode("rpn")
    assert shows(c) == "42" and c.mode == "rpn"
    c.press("enter")
    c.press("8")
    c.press("-")
    assert shows(c) == "34"
    c.set_mode("scientific")
    assert shows(c) == "34" and not c.ops
    c.press("+")
    c.press("1")
    c.press("=")
    assert shows(c) == "35"
    c.set_mode("nonsense")
    assert c.mode == "scientific"


def test_mode_switch_drops_inv_and_pending():
    c = run("scientific", ["2", "*", "(", "inv"])
    c.set_mode("basic")
    assert not c.inv and not c.ops and c.depth == 0


def test_angle_setting():
    c = dc.Calculator("scientific", "bogus")
    assert c.angle == "deg"
    c.set_angle("rad")
    c.set_angle("furlongs")
    assert c.angle == "rad"


def test_paste():
    c = dc.Calculator("basic")
    assert c.paste(" 1,234.5 ") and shows(c) == "1234.5"
    c.press("+")
    assert c.paste("-2") and shows(c) == "-2"
    c.press("=")
    assert shows(c) == "1232.5"
    assert not c.paste("hello") and not c.paste("nan") and not c.paste("inf")
    c = dc.Calculator("rpn")
    assert c.paste("5") and c.paste("5")
    assert shows(c) == "5"


# ---- keys, layouts, labels ------------------------------------------------------------------------------

def test_every_layout_key_is_understood():
    """Every button must do something (or at least not crash) in its own mode."""
    for mode, _ in dc.MODES:
        cells, ncols = dc.layout(mode)
        seen = set()
        for key, label, r, c, rs, cs in cells:
            assert (r, c) not in seen, (mode, key)
            seen.add((r, c))
            assert 0 <= c < ncols and label
            calc = dc.Calculator(mode)
            for k in ("4", "enter", "2") if mode == "rpn" else ("4", "+", "2"):
                calc.press(k)
            calc.press(key)
            for k in ("inv", key):
                calc.press(k)
            calc.press("c")
            assert calc.display == "0", (mode, key)


def test_layouts_have_the_expected_keys():
    keys = lambda m: {k for k, *_ in dc.layout(m)[0]}   # noqa: E731
    assert {"mc", "mr", "mplus", "mminus", "sqrt", "pct", "recip", "="} <= keys("basic")
    assert "sin" not in keys("basic")
    assert {"sin", "ln", "pow", "fact", "(", ")", "="} <= keys("scientific")
    assert {"enter", "swap", "rolldn", "lastx"} <= keys("rpn")
    assert "=" not in keys("rpn") and "(" not in keys("rpn")
    assert dc.layout("basic")[1] == 4 and dc.layout("scientific")[1] == 10


def test_key_labels_follow_inv_and_hyp():
    assert dc.key_labels(False, False)["sin"] == "sin"
    assert dc.key_labels(True, False)["sin"] == "asin"
    assert dc.key_labels(False, True)["tan"] == "tanh"
    assert dc.key_labels(True, True)["cos"] == "acosh"
    assert dc.key_labels(True, False)["ln"] == "e^x"
    assert "ln" not in dc.key_labels(False, False)


def test_keyboard_translation():
    f = dc.key_for_event
    assert f("3", "3", False) == "3" and f("KP_7", "", False) == "7"
    assert f("plus", "+", False) == "+" and f("slash", "/", False) == "/"
    assert f("Return", "\r", False) == "=" and f("Return", "\r", True) == "enter"
    assert f("space", " ", True) == "enter" and f("space", " ", False) is None
    assert f("BackSpace", "", False) == "bs" and f("Escape", "", False) == "c"
    assert f("asciicircum", "^", False) == "pow" and f("q", "q", False) is None
    # the typed character wins over whatever the keysym is called
    for ch, want in [("+", "+"), ("-", "-"), ("*", "*"), ("/", "/"), ("=", "="),
                     (".", "."), ("(", "("), (")", ")"), ("%", "pct"), ("\r", "=")]:
        assert f("??", ch, False) == want, ch
    assert f("??", "c", False) == "c" and f("??", "C", True) == "c"
    assert f("??", "\r", True) == "enter" and f("??", "=", True) == "enter"
    assert f("Shift_L", "", False) is None and f("F1", "", False) is None
    assert f("KP_Add", "+", False) == "+" and f("KP_5", "5", False) == "5"


# ---- the window ----------------------------------------------------------------------------------------------

def test_window(root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk")
    app = dc.ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    cw = dc.CalculatorWindow(app)
    for mode, _ in dc.MODES:
        cw.set_mode(mode)
        for name, _ in dc.ru.available_themes():
            dc.ru.set_theme(name)
        for key in ("7", "enter" if mode == "rpn" else "+", "8", "+" if mode == "rpn" else "="):
            cw.press(key)
        assert cw.calc.display == "15"
        cw.press("c")
    cw.set_mode("scientific")
    cw.toggle("inv", cw.inv_var)
    cw.set_angle("rad")
    cw.win.destroy()


def test_window_with_stub(root):
    """Builds every mode's window even without a display (the stub is lenient)."""
    app = dc.ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    cw = dc.CalculatorWindow(app)
    for mode, _ in dc.MODES:
        cw.set_mode(mode)
        assert set(cw.buttons) == {k for k, *_ in dc.layout(mode)[0]}
        cw.press("5")
    assert dc.ru.load_config()["calc_mode"] == "rpn"
