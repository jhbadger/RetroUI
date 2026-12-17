"""The Abacus demo: bead rules, number formatting, add/subtract lessons,
screen geometry, and the window's lessons and practice."""

import pathlib
import random
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_abacus as ab  # noqa: E402


# ---- the beads --------------------------------------------------------------------------------

def test_digits_and_value():
    a = ab.Abacus("soroban", rods=5)
    assert a.units() == 0 and a.digits() == [0] * 5
    a.set_units(40759)
    assert a.digits() == [4, 0, 7, 5, 9] and a.units() == 40759
    assert [(a.h[i], a.e[i]) for i in range(5)] == [(0, 4), (0, 0), (1, 2), (1, 0), (1, 4)]
    a.clear()
    assert a.units() == 0
    for bad in (-1, 10 ** 5):
        try:
            a.set_units(bad)
        except OverflowError:
            pass
        else:
            raise AssertionError(bad)


def test_the_two_styles():
    s, c = ab.Abacus("soroban"), ab.Abacus("suanpan")
    assert (s.heaven, s.earth, s.max_digit) == (1, 4, 9)
    assert (c.heaven, c.earth, c.max_digit) == (2, 5, 15)
    s.set_digit(0, 9)
    assert (s.h[0], s.e[0]) == (1, 4)
    c.set_digit(0, 15)
    assert (c.h[0], c.e[0]) == (2, 5) and c.digit(0) == 15
    c.set_digit(1, 7)
    assert (c.h[1], c.e[1]) == (1, 2)
    for a, d in ((s, 10), (c, 16), (s, -1)):
        try:
            a.set_digit(0, d)
        except ValueError:
            pass
        else:
            raise AssertionError((a.style, d))
    assert ab.Abacus("nonsense").style == "soroban"


def test_a_suanpan_rod_can_overflow_so_tidy_carries():
    c = ab.Abacus("suanpan", rods=5)
    c.set_digit(4, 12)
    c.set_digit(3, 3)
    assert c.units() == 3 * 10 + 12 and not c.is_tidy()
    c.tidy()
    assert c.digits() == [0, 0, 0, 4, 2] and c.is_tidy() and c.units() == 42


def test_clicking_beads_moves_the_ones_in_between():
    a = ab.Abacus("soroban", rods=3)
    a.click_earth(0, 2)                       # the third earth bead from the beam: 3 come up
    assert a.e[0] == 3 and a.digit(0) == 3
    a.click_earth(0, 0)                       # the one at the beam goes back, taking the rest
    assert a.e[0] == 0
    a.click_earth(0, 3)                       # the far bead: all four
    assert a.e[0] == 4
    a.click_earth(0, 2)                       # an up bead pulled away takes those beyond it
    assert a.e[0] == 2
    a.click_heaven(0, 0)
    assert a.h[0] == 1 and a.digit(0) == 7
    a.click_heaven(0, 0)
    assert a.h[0] == 0
    c = ab.Abacus("suanpan", rods=2)
    c.click_heaven(0, 1)                      # the far heaven bead brings the near one too
    assert c.h[0] == 2 and c.digit(0) == 10
    c.click_heaven(0, 0)
    assert c.h[0] == 0


def test_changing_style_keeps_the_number():
    a = ab.Abacus("soroban", rods=6)
    a.set_units(120345)
    a.set_style("suanpan")
    assert a.style == "suanpan" and a.units() == 120345 and a.digits() == [1, 2, 0, 3, 4, 5]
    a.set_style("soroban")
    assert a.units() == 120345 and a.is_tidy()
    a.set_style("nonsense")
    assert a.style == "soroban"


def test_rods_and_decimals():
    a = ab.Abacus("soroban", rods=9, decimals=2)
    assert a.unit_rod == 6 and a.place(6) == 0 and a.place(8) == -2 and a.place(0) == 6
    a.set_units(123456)                       # 1234.56
    assert ab.format_units(a.units(), a.decimals) == "1,234.56"
    a.resize(13)                              # more rods: the whole part is kept
    assert a.rods == 13 and a.decimals == 2 and a.units() == 123400          # whole part kept, fraction dropped
    b = ab.Abacus("soroban", rods=9)
    b.set_units(123456789)
    b.resize(5)                               # too big for 5 rods: starts empty
    assert b.rods == 5 and b.units() == 0
    assert ab.Abacus(rods=3, decimals=9).decimals == 2                # never more places than rods - 1
    assert ab.Abacus(decimals=-3).decimals == 0
    c = ab.Abacus(rods=9)
    c.set_units(12345)
    c.resize(9, 1)                            # change the places directly: starts empty
    assert c.decimals == 1 and c.units() == 0


def test_copy_is_independent():
    a = ab.Abacus(rods=4)
    a.set_units(1234)
    b = a.copy()
    b.set_units(9)
    assert a.units() == 1234 and b.units() == 9


# ---- showing a number ------------------------------------------------------------------------------

def test_format_units():
    assert ab.format_units(0, 0) == "0" and ab.format_units(4075, 0) == "4,075"
    assert ab.format_units(1234567, 0) == "1,234,567"
    assert ab.format_units(123456, 2) == "1,234.56" and ab.format_units(5, 2) == "0.05"
    assert ab.format_units(0, 3) == "0.000" and ab.format_units(1000, 3) == "1.000"


def test_number_words():
    w = ab.integer_words
    assert w(0) == "zero" and w(7) == "seven" and w(13) == "thirteen" and w(20) == "twenty"
    assert w(21) == "twenty-one" and w(100) == "one hundred" and w(101) == "one hundred one"
    assert w(4075) == "four thousand seventy-five" and w(1000) == "one thousand"
    assert w(1000000) == "one million" and w(1001001) == "one million one thousand one"
    assert w(912345678) == "nine hundred twelve million three hundred forty-five thousand six hundred seventy-eight"
    assert w(10 ** 12) == "one trillion"
    assert ab.units_words(12345, 2) == "one hundred twenty-three point four five"
    assert ab.units_words(5, 2) == "zero point zero five" and ab.units_words(0, 0) == "zero"


def test_place_names_and_short_labels():
    assert [ab.place_name(p) for p in (0, 1, 2, 3, -1, -2)] == [
        "ones", "tens", "hundreds", "thousands", "tenths", "hundredths"]
    assert ab.place_name(40) == "10^40"
    assert [ab.short_place(p) for p in (0, 1, 2, 3, 4, 5, 6, 9, 12, -1, -2)] == [
        "1", "10", "100", "1K", "10K", "100K", "1M", "1B", "1T", "." + "1", ".01"]


def test_expanded_form():
    a = ab.Abacus(rods=9)
    assert ab.expanded(a) == "0"
    a.set_units(4075)
    assert ab.expanded(a) == "4,000 + 70 + 5"
    d = ab.Abacus(rods=9, decimals=2)
    d.set_units(1205)                          # 12.05
    assert ab.expanded(d) == "10 + 2 + 0.05"


def test_parse_amount():
    assert ab.parse_amount("345", 0) == 345 and ab.parse_amount(" 1,234 ", 0) == 1234
    assert ab.parse_amount("12.5", 1) == 125 and ab.parse_amount("12.5", 2) == 1250
    assert ab.parse_amount("12.50", 1) == 125 and ab.parse_amount(".5", 1) == 5
    assert ab.parse_amount("7", 2) == 700
    for bad, dec in (("", 0), ("abc", 0), ("1.2.3", 1), ("12.55", 1), ("1.5", 0), ("-3", 0), ("1e3", 0)):
        try:
            ab.parse_amount(bad, dec)
        except ValueError:
            pass
        else:
            raise AssertionError(bad)


def test_random_numbers_fit():
    a = ab.Abacus(rods=9)
    rng = random.Random(4)
    for _ in range(200):
        n = ab.random_units(a, rng)
        assert 10 <= n < 10 ** 6
        a.set_units(n)


# ---- lessons ----------------------------------------------------------------------------------------------

def run_lesson(start, op, n, rods=9, style="soroban"):
    a = ab.Abacus(style, rods=rods)
    a.set_units(start)
    steps = ab.lesson(a, op, n)
    for s in steps:
        assert s.before == a.digit(s.rod), (start, op, n, s)         # each step starts from what is there
        ab.apply_step(a, s)
        assert 0 <= a.digit(s.rod) <= 9 and a.is_tidy()
    return a.units(), steps


def test_lessons_always_reach_the_right_answer():
    rng = random.Random(7)
    done = 0
    for _ in range(4000):
        start, n = rng.randint(0, 10 ** 6), rng.randint(1, 10 ** 5)
        op = "add" if rng.random() < 0.5 else "subtract"
        want = start + n if op == "add" else start - n
        try:
            got, _ = run_lesson(start, op, n)
        except ValueError:
            assert op == "subtract" and n > start
            continue
        assert got == want, (start, op, n)
        done += 1
    assert done > 3000


def test_lessons_cover_the_awkward_cases():
    for start, op, n in ((999, "add", 1), (99999, "add", 1), (0, "add", 9), (5, "add", 5), (4, "add", 1),
                         (1000, "subtract", 1), (10000, "subtract", 9999), (5, "subtract", 5),
                         (100, "subtract", 100), (7, "add", 6), (6, "subtract", 6)):
        want = start + n if op == "add" else start - n
        assert run_lesson(start, op, n)[0] == want, (start, op, n)


def test_lessons_name_the_technique():
    kinds = lambda start, op, n: [s.kind for s in run_lesson(start, op, n)[1]]     # noqa: E731
    assert kinds(1, "add", 3) == ["direct"]                       # 3 earth beads are free: just move them
    assert kinds(2, "add", 3) == ["five"]                         # only 2 are free: 3 = 5 - 2
    assert kinds(3, "add", 4) == ["five"]                         # 4 = 5 - 1
    assert kinds(6, "add", 7) == ["direct", "ten"]                # carry, then 7 = 10 - 3
    assert kinds(7, "subtract", 3) == ["five"]                    # 3 = 5 - 2
    assert kinds(14, "subtract", 7)[-1] == "ten"                    # 4 - 7: borrow from the tens
    steps = run_lesson(3, "add", 4)[1]
    assert "5-complement" in steps[0].text and "−1" in steps[0].text
    steps = run_lesson(66, "add", 7)[1]
    assert "carry" in steps[0].text.lower() and "10-complement" in steps[1].text
    steps = run_lesson(3003, "subtract", 7)[1]
    assert any("borrows" in s.text for s in steps) and "10-complement" in steps[-1].text


def test_lessons_go_from_the_highest_digit_down():
    a = ab.Abacus(rods=9)
    a.set_units(1000)
    steps = ab.lesson(a, "add", 123)
    assert [s.pos for s in steps] == [2, 1, 0]                     # hundreds, tens, ones
    assert [s.rod for s in steps] == [6, 7, 8]                     # rods count from the left


def test_lesson_errors():
    a = ab.Abacus(rods=4)
    a.set_units(50)
    try:
        ab.lesson(a, "subtract", 51)
    except ValueError as e:
        assert "negative" in str(e)
    else:
        raise AssertionError("expected ValueError")
    a.set_units(9999)
    try:
        ab.lesson(a, "add", 1)
    except OverflowError as e:
        assert "fit" in str(e)
    else:
        raise AssertionError("expected OverflowError")
    try:
        ab.lesson(a, "add", 10 ** 6)
    except OverflowError:
        pass
    else:
        raise AssertionError("a number with more digits than rods")


def test_moves_text():
    assert ab.moves_text(2, 5) == "push the heaven bead down to the beam (+5) and push away 2 earth beads (−2)"
    assert ab.moves_text(0, 4) == "push up 4 earth beads (+4)"
    assert ab.moves_text(9, 3) == "lift the heaven bead away from the beam (−5) and push away 1 earth bead (−1)"
    assert ab.moves_text(3, 3) == "leave the beads"
    assert "1 earth bead " in ab.moves_text(0, 1)


# ---- geometry ---------------------------------------------------------------------------------------------------

def test_layout_beads_never_overlap_and_stay_in_the_frame():
    for style in ab.STYLES:
        L = ab.Layout(style, 13)
        for kind, n, ypos in (("heaven", L.heaven, L.heaven_y), ("earth", L.earth, L.earth_y)):
            for active in (False, True):
                ys = sorted(ypos(i, active) for i in range(n))
                assert all(b - a >= ab.BEAD_H for a, b in zip(ys, ys[1:])), (style, kind, active)
        assert L.heaven_y(0, True) + ab.BEAD_H // 2 <= L.beam_top
        assert L.earth_y(0, True) - ab.BEAD_H // 2 >= L.earth_top
        assert L.heaven_y(L.heaven - 1, False) - ab.BEAD_H // 2 >= L.heaven_top
        assert L.earth_y(L.earth - 1, False) + ab.BEAD_H // 2 <= L.frame_bottom
        # moving a bead has room to travel
        assert L.heaven_y(0, True) - L.heaven_y(0, False) >= ab.TRAVEL // 2 or L.heaven > 1
        assert L.height > L.frame_bottom and L.width > 12 * ab.GAP


def test_layout_hit_tests():
    L = ab.Layout("soroban", 13)
    assert L.rod_at(L.rod_x(0)) == 0 and L.rod_at(L.rod_x(12) + 10) == 12
    assert L.rod_at(L.rod_x(5) + ab.GAP // 2 + 3) in (5, 6)
    assert L.rod_at(-50) is None and L.rod_at(L.width + 50) is None
    assert L.bead_at(L.heaven_y(0, False)) == ("heaven", 0)
    assert L.bead_at(L.heaven_y(0, True)) == ("heaven", 0)
    assert L.bead_at((L.beam_top + L.earth_top) // 2) is None
    assert L.bead_at(L.beam_top + 5) is None                         # on the beam
    assert L.bead_at(L.earth_y(3, False)) == ("earth", 3)
    assert L.bead_at(L.earth_y(0, True)) == ("earth", 0)
    assert L.bead_at(L.top) is None


# ---- the window --------------------------------------------------------------------------------------------------------

def make_window():
    app = ab.ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    return ab.AbacusWindow(app)


def click_bead(w, rod, kind, i, active=False):
    L = w.canvas.layout
    y = (L.heaven_y if kind == "heaven" else L.earth_y)(i, active)
    return w.canvas.click_at(L.rod_x(rod), y)


def test_clicking_beads_shows_the_number(root):
    w = make_window()
    last = w.abacus.unit_rod
    assert click_bead(w, last, "heaven", 0)                  # heaven bead on the ones rod: 5
    assert click_bead(w, last, "earth", 2)                   # three earth beads: 5 + 3
    assert w.abacus.digit(last) == 8 and w.number.get() == "8" and w.words.get() == "eight"
    assert click_bead(w, last - 1, "earth", 1)               # tens rod: two earth beads
    assert w.number.get() == "28" and w.words.get() == "twenty-eight" and w.expand.get() == "20 + 8"
    assert "ones" in w.info.get() or "tens" in w.info.get()
    assert w.canvas.selected == last - 1
    assert "tens" in w.info.get() and "2 earth beads × 1" in w.info.get()
    assert not w.canvas.click_at(-100, 50)                   # off the frame: nothing


def test_keys_select_rods_and_set_digits(root):
    w = make_window()
    w.step_rod(0)
    assert w.canvas.selected == w.abacus.unit_rod
    w.type_digit(7)
    assert w.abacus.units() == 7
    w.step_rod(-1)
    w.type_digit(3)
    assert w.abacus.units() == 37 and w.number.get() == "37"
    w.type_digit(0)
    assert w.abacus.units() == 7
    w.step_rod(-500)
    assert w.canvas.selected == 0
    w.step_rod(500)
    assert w.canvas.selected == w.abacus.rods - 1
    w.clear()
    assert w.abacus.units() == 0 and w.number.get() == "0"
    w.set_style("suanpan")
    w.step_rod(0)
    w.type_digit(9)
    assert w.abacus.digit(w.canvas.selected) == 9
    w.set_style("soroban")


def test_switching_style_rods_and_places_keeps_the_number(root):
    w = make_window()
    w.set_units(4075)
    w.set_style("suanpan")
    assert w.abacus.style == "suanpan" and w.number.get() == "4,075"
    assert w.canvas.layout.earth == 5
    w.set_rods(9)
    assert w.abacus.rods == 9 and w.number.get() == "4,075" and w.canvas.layout.width < 13 * ab.GAP
    w.set_decimals(2)
    assert w.abacus.decimals == 2 and w.number.get() == "4,075.00"
    w.set_units(407512)
    assert w.number.get() == "4,075.12" and w.words.get().endswith("point one two")
    w.set_decimals(1)
    assert w.number.get() == "4,075.1"                       # the extra place is dropped
    w.set_decimals(0)
    assert w.number.get() == "4,075"
    cfg = ab.ru.load_config()
    assert cfg["abacus_style"] == "suanpan" and cfg["abacus_rods"] == 9 and cfg["abacus_decimals"] == 0
    w.set_style("soroban")


def test_a_lesson_walks_through_the_steps(root):
    w = make_window()
    w.set_units(4563)
    a = w.abacus
    a.tidy()
    steps = ab.lesson(a, "add", 7)
    w.coach = {"kind": "lesson", "steps": steps, "i": 0, "op": "add", "units": 7, "after": 4570,
               "before": 4563, "title": "Adding 7 to 4,563"}
    w.lesson_intro()
    assert "2 steps" in w.coach_text.get()
    w.lesson_next()
    assert "Step 1 of 2" in w.coach_text.get() and a.units() == 4573
    assert w.canvas.marked == steps[0].rod
    w.lesson_next()
    assert a.units() == 4570 and "Done!" in w.coach_text.get() and "four thousand five hundred seventy" in w.coach_text.get()
    assert w.canvas.marked is None
    w.stop_coach()
    assert w.coach is None


def test_show_all_finishes_the_lesson(root):
    w = make_window()
    w.set_units(1000)
    steps = ab.lesson(w.abacus, "subtract", 1)
    w.coach = {"kind": "lesson", "steps": steps, "i": 0, "op": "subtract", "units": 1, "after": 999,
               "before": 1000, "title": "Subtracting 1 from 1,000"}
    w.lesson_all()
    assert w.abacus.units() == 999 and w.number.get() == "999" and "Done!" in w.coach_text.get()


def test_practice_set_the_beads(root):
    w = make_window()
    w.practice_set()
    target = w.coach["target"]
    assert w.abacus.units() == 0 and ab.format_units(target, 0) in w.coach_text.get()
    w.practice_check()
    assert w.coach_text.get().startswith("Not yet") and w.canvas.marked is not None
    w.practice_show()
    assert w.abacus.units() == target and "shows" in w.coach_text.get()
    w.practice_check()
    assert w.coach_text.get().startswith("Correct!")
    w.stop_coach()


def test_practice_read_the_beads(root):
    w = make_window()
    w.practice_read()
    target = w.coach["target"]
    assert w.abacus.units() == target

    class Typed:                                   # stands in for the answer box
        text = ""

        def get(self):
            return self.text

    w.coach_entry = box = Typed()
    box.text = str(target + 1)
    w.practice_check()
    assert w.coach_text.get().startswith("Not quite")
    box.text = "{:,}".format(target)               # commas are fine
    w.practice_check()
    assert w.coach_text.get().startswith("Correct!")
    box.text = "banana"
    w.practice_check()
    assert "Enter a number" in w.coach_text.get()
    w.stop_coach()


def test_display_options(root):
    w = make_window()
    w.highlight_var.set(0)
    w.values_var.set(1)
    w.set_options()
    assert not w.canvas.highlight and w.canvas.show_values
    assert ab.ru.load_config()["abacus_highlight"] is False and ab.ru.load_config()["abacus_values"] is True
    w.highlight_var.set(1)
    w.values_var.set(0)
    w.set_options()
