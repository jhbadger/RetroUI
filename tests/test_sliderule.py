"""The Slide Rule demo: the scales, the rule's readings, the set-up helpers,
and the window's mouse and keyboard handling."""

import math
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_sliderule as sr  # noqa: E402


def same_digits(reading, exact, rel=0.002):
    """A slide rule gives digits only: compare mantissas."""
    return abs(sr.mantissa(reading)[0] - sr.mantissa(exact)[0]) <= rel * sr.mantissa(exact)[0] or \
        abs(sr.mantissa(reading)[0] - sr.mantissa(exact)[0]) >= 10 - rel * 10


# ---- the scales ----------------------------------------------------------------------------

def test_scales_map_values_and_back():
    for name, s in sr.SCALES.items():
        for p in (0.0, 0.01, 0.25, 0.5, 0.77, 0.99, 1.0):
            v = s.value(p)
            assert s.lo - 1e-9 <= v <= s.hi + 1e-9, (name, p, v)
            assert abs(s.pos(v) - p) < 1e-9, (name, p)
    assert abs(sr.SCALES["D"].pos(2) - math.log10(2)) < 1e-12
    assert abs(sr.SCALES["A"].pos(100) - 1) < 1e-12 and abs(sr.SCALES["K"].pos(1000) - 1) < 1e-12
    assert abs(sr.SCALES["CI"].pos(1) - 1) < 1e-12 and sr.SCALES["CI"].pos(10) < 1e-12
    assert abs(sr.SCALES["L"].pos(0.5) - 0.5) < 1e-12
    assert abs(sr.SCALES["S"].value(sr.SCALES["S"].pos(30)) - 30) < 1e-9
    assert abs(sr.SCALES["T"].pos(45) - 1) < 1e-9 and abs(sr.SCALES["S"].pos(90) - 1) < 1e-9
    assert abs(sr.SCALES["ST"].pos(sr.SCALES["ST"].hi) - 1) < 1e-9


def test_the_squares_scale_sits_over_d():
    """A is D squared: the same position on both, one value the square of the other."""
    for x in (1.5, 2.0, 3.0, 7.7, 9.9):
        assert abs(sr.SCALES["A"].value(sr.SCALES["D"].pos(x)) - x * x) < 1e-9
        assert abs(sr.SCALES["K"].value(sr.SCALES["D"].pos(x)) - x ** 3) < 1e-9
    

def test_ticks_are_in_order_and_cover_the_scale():
    for name, s in sr.SCALES.items():
        ticks = s.ticks()
        assert ticks and all(t.level in (0, 1, 2, 3) for t in ticks)
        values = [t.value for t in ticks]
        assert len(set(round(v, 9) for v in values)) == len(values), name        # no duplicates
        pos = sorted(s.pos(v) for v in values)
        assert pos[0] < 0.01 and pos[-1] > 0.99, (name, pos[0], pos[-1])
        assert all(-1e-9 <= p <= 1 + 1e-9 for p in pos), name
        assert all(s.lo - 1e-9 <= v <= s.hi + 1e-9 for v in values), name


def test_ticks_never_crowd():
    for name, s in sr.SCALES.items():
        pos = sorted(s.pos(t.value) for t in s.ticks())
        gaps = [b - a for a, b in zip(pos, pos[1:])]
        assert min(gaps) * sr.W >= 2.9, (name, min(gaps) * sr.W)


def test_numbered_marks():
    def labels(name):
        return [(t.value, t.label) for t in sr.SCALES[name].ticks() if t.level == 0]
    d = labels("D")
    assert [l for _, l in d] == [str(i) for i in range(1, 10)] + ["1"]
    assert [v for v, _ in d] == [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    a = labels("A")
    assert [l for _, l in a] == [str(i) for i in range(1, 10)] * 2 + ["1"]
    assert a[-1][0] == 100 and len(labels("K")) == 28 and labels("K")[-1][0] == 1000
    tiny = [t for t in sr.SCALES["D"].ticks() if t.level == 3]
    assert [t.value for t in tiny] == [1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9]
    assert [t.label for t in tiny] == [str(i) for i in range(1, 10)]
    s = dict(labels("S"))
    assert s[30.0] == "30" and s[90.0] == "90" and 6.0 in s and 45.0 not in s
    assert [l for _, l in labels("L")] == ["0", ".1", ".2", ".3", ".4", ".5", ".6", ".7", ".8", ".9", "1"]


# ---- the rule's readings ---------------------------------------------------------------------

def test_readings_follow_the_slide_and_hairline():
    r = sr.Rule()
    r.put_on("D", 2.0)
    assert abs(r.reading("D") - 2.0) < 1e-9 and abs(r.reading("C") - 2.0) < 1e-9
    assert abs(r.reading("A") - 4.0) < 1e-9 and abs(r.reading("B") - 4.0) < 1e-9
    assert abs(r.reading("CI") - 5.0) < 1e-9 and abs(r.reading("K") - 8.0) < 1e-9
    assert abs(r.reading("L") - math.log10(2)) < 1e-9
    r.move_slide(math.log10(3))                       # the 1 of C is over 3 on D
    r.put_on("D", 4.5)
    assert abs(r.reading("C") - 1.5) < 1e-9           # 4.5 / 3: the slide rule's whole trick
    assert abs(r.reading("D") - 4.5) < 1e-9


def test_off_the_end_of_a_scale_is_none():
    r = sr.Rule()
    r.move_slide(0.5)                                 # the slide has moved half a scale right
    r.set_cursor(0.2)                                 # ...so the hairline is left of C's index
    assert r.reading("C") is None and r.reading("B") is None and r.reading("D") is not None
    r.set_cursor(0.9)
    assert r.reading("C") is not None and r.reading("B") is not None
    r.move_slide(1.0)                                 # slide at the far right limit (+1.0)
    assert r.reading("C") is None


def test_limits_and_the_amount_actually_moved():
    r = sr.Rule()
    assert r.move_slide(0.4) == 0.4
    assert abs(r.move_slide(5) - 0.6) < 1e-12 and r.slide == 1.0
    assert r.move_slide(1) == 0.0                     # already at the limit
    assert abs(r.move_slide(-9) + 2.0) < 1e-12 and r.slide == -1.0
    assert r.move_cursor(-1) == 0.0 and r.cursor == 0.0
    assert abs(r.move_cursor(3) - 1.0) < 1e-12 and r.cursor == 1.0
    r.set_cursor(7)
    assert r.cursor == 1.0
    r.set_cursor(-2)
    assert r.cursor == 0.0
    r.home()
    assert r.slide == 0.0


def test_turning_the_slide_over_swaps_its_scales():
    r = sr.Rule()
    assert r.visible() == ("K", "A", "B", "CI", "C", "D", "L")
    r.turn_over()
    assert r.visible() == ("K", "A", "ST", "S", "T", "D", "L")
    r.turn_over()
    assert not r.reversed
    assert [sr.SCALES[n].on_slide for n in ("K", "A", "B", "CI", "C", "D", "L", "S")] == \
        [False, False, True, True, True, False, False, True]


# ---- calculations ------------------------------------------------------------------------------

CASES = [("mul", 2.3, 4.1), ("mul", 8.7, 6.2), ("mul", 1.5, 1.5), ("mul", 9.9, 9.9), ("mul", 230, 0.041),
         ("div", 7.3, 2.1), ("div", 2.1, 7.3), ("div", 5, 5), ("div", 8, 1.6), ("div", 1500, 42),
         ("sq", 3.7), ("sq", 37), ("sq", 1.1), ("sq", 9.99), ("cube", 2.5), ("cube", 0.07),
         ("sqrt", 49), ("sqrt", 490), ("sqrt", 2), ("sqrt", 0.0016), ("cbrt", 27), ("cbrt", 2700), ("cbrt", 5),
         ("cbrt", 0.001), ("sin", 30), ("sin", 2), ("sin", 89), ("sin", 6), ("sin", 0.6), ("tan", 25),
         ("tan", 45), ("tan", 10), ("tan", 3), ("log", 250), ("log", 3.7), ("log", 9.99)]


def test_every_setup_reads_the_right_digits():
    for case in CASES:
        r = sr.Rule()
        info = sr.setup(r, *case)
        got = r.reading(info.result)
        assert got is not None, case
        assert same_digits(got, info.exact), (case, got, info.exact)
        assert info.steps and all(isinstance(s, str) for s in info.steps) and info.note


def test_multiplying_uses_the_right_index():
    r = sr.Rule()
    sr.setup(r, "mul", 2, 3)                          # 6: fits on the scale from the left index
    assert r.slide > 0
    sr.setup(r, "mul", 6, 7)                          # 42: needs the right index
    assert r.slide < 0
    assert abs(r.reading("D") - 4.2) < 1e-6


def test_dividing_reads_at_the_index():
    r = sr.Rule()
    info = sr.setup(r, "div", 7.3, 2.1)
    assert abs(r.reading("C") - 1.0) < 1e-9 and abs(r.reading("D") - 7.3 / 2.1) < 1e-9
    r = sr.Rule()
    sr.setup(r, "div", 2.1, 7.3)                      # an answer below 1: the right index
    assert abs(r.reading("C") - 10.0) < 1e-9 and abs(r.reading("D") - 10 * 2.1 / 7.3) < 1e-9


def test_trig_setups_turn_the_slide_over():
    for op, a in (("sin", 30), ("tan", 25), ("sin", 1)):
        r = sr.Rule()
        sr.setup(r, op, a)
        assert r.reversed
    r = sr.Rule()
    sr.setup(r, "mul", 2, 3)
    assert not r.reversed and r.slide != 0


def test_validation():
    assert sr.validate("mul", 2, 3) is None and sr.validate("sq", 5) is None
    assert "positive" in sr.validate("mul", -2, 3) and "positive" in sr.validate("sqrt", 0)
    assert "positive" in sr.validate("div", 4, 0)
    assert "sine" in sr.validate("sin", 95) and "tangent" in sr.validate("tan", 60)
    assert sr.validate("sin", 0.3) is not None and sr.validate("sin", 0.6) is None
    assert sr.validate("tan", 45) is None
    assert sr.validate("nope", 1) and sr.validate("mul", float("nan"), 2) and sr.validate("sq", None)
    try:
        sr.setup(sr.Rule(), "div", 1, 0)
    except ValueError as e:
        assert "positive" in str(e)
    else:
        raise AssertionError("expected ValueError")


def test_mantissa():
    assert abs(sr.mantissa(2300)[0] - 2.3) < 1e-12 and sr.mantissa(2300)[1] == 3
    for x in (1, 9.999999999999, 10, 99.9999999999999, 0.0123, 1e-5, 123456):
        m, e = sr.mantissa(x)
        assert 1 <= m < 10 and abs(m * 10.0 ** e - x) < 1e-9 * x, x
    assert sr.mantissa(10) == (1.0, 1) and sr.mantissa(1) == (1.0, 0)


def test_formatting():
    assert sr.SCALES["D"].format(4.1829) == "4.18" and sr.SCALES["D"].format(1.2345) == "1.234"
    assert sr.SCALES["S"].format(30.0) == "30°" and sr.SCALES["A"].format(17.56) == "17.6"
    assert sr.SCALES["L"].format(0.39794) == "0.398"


# ---- the window ----------------------------------------------------------------------------------------

class Ev:
    def __init__(self, x, y=0, state=0, delta=0):
        self.x, self.y, self.state, self.delta = x, y, state, delta


def make_window():
    app = sr.ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    return sr.SlideRuleWindow(app)


def test_dragging_the_slide_and_hairline(root):
    w = make_window()
    c, r = w.canvas, w.rule
    mid_slide = c.tops["slide"] + 50
    c._press(Ev(sr.X0 + 400, mid_slide))              # on the slide, away from the hairline
    assert c.mode == "slide"
    c._drag(Ev(sr.X0 + 400 + 72, mid_slide))
    assert abs(r.slide - 0.1) < 1e-9 and r.cursor == 0.0
    c._press(Ev(sr.X0 + 100, c.tops["top"] + 10))     # on the stator: the hairline jumps there
    assert c.mode == "cursor" and abs(r.cursor - 100.0 / sr.W) < 1e-9
    cx = c.cursor_x()
    c._press(Ev(cx + 5, mid_slide))                   # on the glass: the hairline, not the slide
    assert c.mode == "cursor"
    c._drag(Ev(cx + 5 + 144, mid_slide))
    assert abs(r.cursor - (100.0 / sr.W + 0.2)) < 1e-9
    c._drag(Ev(cx + 5 + 5000, mid_slide))             # can't go off the end
    assert r.cursor == 1.0


def test_keys_and_wheel(root):
    w = make_window()
    c, r = w.canvas, w.rule
    c.nudge(1)
    assert abs(r.slide - 3.0 / sr.W) < 1e-12
    c.nudge(-1, False, 30)
    assert abs(r.slide - (3 - 30) / float(sr.W)) < 1e-12
    c.nudge(1, True)
    assert abs(r.cursor - 3.0 / sr.W) < 1e-12
    c._press(Ev(sr.X0 + 300, c.tops["slide"] + 20))
    c.mode = None
    c.nudge(0)
    assert r.slide < 0


def test_readouts_follow(root):
    w = make_window()
    assert list(w.slots) == ["K", "A", "B", "CI", "C", "D", "L"]
    w.rule.put_on("D", 2.0)
    w.canvas.refresh()
    w.changed()
    assert w.slots["D"].get().split() == ["D", "2"]
    assert w.slots["A"].get().split() == ["A", "4"] and w.slots["K"].get().split() == ["K", "8"]
    w.rule.move_slide(0.9)
    w.changed()
    assert w.slots["C"].get().strip().endswith("—")           # the hairline is past the end of C


def test_turn_over_and_buttons(root):
    w = make_window()
    w.turn_over()
    assert list(w.slots) == ["K", "A", "ST", "S", "T", "D", "L"] and w.rule.reversed
    w.turn_over()
    assert list(w.slots)[2] == "B"
    w.rule.move_slide(0.4)
    w.rule.set_cursor(0.6)
    w.slide_home()
    w.hairline_home()
    assert w.rule.slide == 0.0 and w.rule.cursor == 0.0


def test_a_calculation_is_explained(root):
    w = make_window()
    w.setup_info = sr.setup(w.rule, "mul", 2.3, 4.1)
    w.build_readouts()
    w.canvas.refresh()
    w.changed()
    text = w.help.get()
    assert "1." in text and "2." in text and "3." in text and "The rule reads 9.43 on D" in text
    assert "Exact answer" not in text
    w.exact_var.set(1)
    w.show_setup()
    assert "Exact answer: 9.43" in w.help.get()
    w.slide_home()                                         # moving things by hand ends the lesson
    assert w.setup_info is None
