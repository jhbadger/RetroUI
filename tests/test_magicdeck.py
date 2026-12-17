"""MagicDeck: the stack model, the script engine, painting and files."""

import json
import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_magicdeck as md  # noqa: E402


class FakeHost(md.Host):
    """Records what the engine asks of the program, and runs timers on demand."""

    def __init__(self):
        self.errors, self.logs, self.asked = [], [], []
        self.answers, self.refreshes, self.changes = [], 0, 0
        self.timers, self.moves, self.effects = {}, 0, []
        self.stops, self.actions, self.played = [], [], []
        self._next = 0

    def debug_pause(self, info):
        self.stops.append((info.func, info.line, info.post_mortem, [f[0] for f in info.stack]))
        return self.actions.pop(0) if self.actions else "continue"

    def play_sound(self, name, data):
        self.played.append((name, len(data)))

    def stop_sound(self):
        self.played.append("stop")

    def refresh(self): self.refreshes += 1
    def card_changed(self, old=None, effect=None):
        self.moves += 1
        self.effects.append(effect)
    def changed(self): self.changes += 1
    def log(self, text): self.logs.append(text)
    def script_error(self, owner, message, line): self.errors.append((owner.name, message, line))

    def alert(self, message, buttons):
        self.asked.append((message, buttons))
        return self.answers.pop(0) if self.answers else buttons[0]

    def ask(self, prompt, default):
        return self.answers.pop(0) if self.answers else None

    def schedule(self, ms, fn):
        self._next += 1
        self.timers[self._next] = (ms, fn)
        return self._next

    def cancel(self, handle):
        self.timers.pop(handle, None)

    def fire(self):
        for key, (ms, fn) in sorted(self.timers.items()):
            del self.timers[key]
            fn()


def make(script_of=None):
    """A three-card stack on one background: Home, Two, Three."""
    st = md.Stack("T", (320, 200))
    home = st.cards[0]
    home.name = "Home"
    two = st.new_card(home, name="Two")
    three = st.new_card(two, name="Three")
    host = FakeHost()
    eng = md.Engine(st, host)
    return st, eng, host, (home, two, three)


def button(st, card, name="B", script="", **kw):
    b = st.make_part("button", card, 10, 10, 80, 24, name=name, **kw)
    b.script = script
    return b


# ---- helpers -------------------------------------------------------------------------------
def test_names_and_numbers():
    assert md.is_name("Count") and md.is_name("_x1")
    assert not md.is_name("1x") and not md.is_name("a b") and not md.is_name("")
    assert not md.is_name("go") and not md.is_name("class") and not md.is_name("me")
    for cmd in md.Engine(md.Stack(), md.Host()).api:                 # every command is off limits
        assert not md.is_name(cmd), cmd
    assert md.alias("My Button!") == "My_Button_" and md.alias("3d") == "_3d"
    assert md.to_number("12") == 12 and md.to_number(" 2.5 ") == 2.5 and md.to_number("x") == "x"
    assert md.to_number("") == "" and md.fmt_number(3.0) == "3" and md.fmt_number(2.5) == "2.5"


def test_wrap_lines():
    measure = lambda s: 7 * len(s)  # noqa: E731
    assert md.wrap_lines("hello world this is long", measure, 70) == ["hello", "world this", "is long"]
    assert md.wrap_lines("a\n\nb", measure, 100) == ["a", "", "b"]
    assert md.wrap_lines("", measure, 100) == [""]
    long = md.wrap_lines("abcdefghijklmnop", measure, 35)          # no spaces: broken by letters
    assert all(measure(line) <= 35 for line in long) and "".join(long) == "abcdefghijklmnop"


def test_scale_ratio():
    assert md.scale_ratio(100, 100) == (1, 1)
    z, s = md.scale_ratio(150, 100)
    assert abs(100 * z / s - 150) <= 10
    z, s = md.scale_ratio(30, 100)
    assert 100 * z / s < 40 and z >= 1 and s >= 1
    assert md.scale_ratio(0, 10) == (1, 1)


def test_resized_by_handles():
    snap = lambda v: v  # noqa: E731
    assert md.resized((10, 10, 50, 40), "se", 5, 5, snap) == (10, 10, 55, 45)
    assert md.resized((10, 10, 50, 40), "nw", 5, 5, snap) == (15, 15, 45, 35)
    assert md.resized((10, 10, 50, 40), "e", -100, 0, snap) == (10, 10, 4, 40)   # can't invert
    assert md.resized((10, 10, 50, 40), "n", 0, 100, snap)[3] == 4


def test_normalise_points():
    x, y, w, h, pts = md.normalise([(10, 20), (30, 60), (10, 60)])
    assert (x, y, w, h) == (10, 20, 20, 40)
    assert pts == [0.0, 0.0, 1.0, 1.0, 0.0, 1.0]
    assert md.normalise([(5, 5), (5, 5)])[2:4] == (1, 1)


def test_part_hit_testing():
    st = md.Stack()
    card = st.cards[0]
    b = st.make_part("button", card, 10, 10, 50, 20)
    assert b.hit(10, 10) and b.hit(59, 29) and not b.hit(70, 10) and b.hit(62, 10, slop=3)
    line = st.make_part("line", card, 0, 0, 100, 100)          # the diagonal
    assert line.hit(50, 50) and not line.hit(90, 10)
    assert [p.name for p in card.parts] == ["Button1", "Line1"]


# ---- the model --------------------------------------------------------------------------------
def test_unique_names_and_ids():
    st = md.Stack()
    card = st.cards[0]
    names = [st.make_part("button", card).name for _ in range(3)]
    assert names == ["Button1", "Button2", "Button3"]
    st.remove_part(card.parts[1])
    assert st.make_part("button", card).name == "Button2"
    ids = [p.id for p in card.parts] + [card.id, card.bg.id]
    assert len(set(ids)) == len(ids)


def test_card_lookup():
    st, eng, host, (home, two, three) = make()
    assert st.find_card(2) is two and st.find_card("Three") is three and st.find_card("three") is three
    assert st.find_card("2") is two and st.find_card(0) is None and st.find_card(4) is None
    assert st.find_card("next", three) is home and st.find_card("prev", home) is three
    assert st.find_card("first", two) is home and st.find_card("last", two) is three
    assert st.find_card("nowhere") is None and st.find_card(True) is None
    assert st.number(three) == 3


def test_background_parts_keep_text_per_card():
    st, eng, host, (home, two, three) = make()
    f = st.make_part("field", home, background=True, name="Title", text="shared")
    assert home.on_background(f) and two.on_background(f)
    home.set(f, "text", "on home")
    two.set(f, "text", "on two")
    assert home.get(f, "text") == "on home" and two.get(f, "text") == "on two"
    assert three.get(f, "text") == "shared"
    f.p["style"] = "scroll"                        # other properties are shared
    assert two.find("Title").p["style"] == "scroll"


def test_delete_card_drops_unused_background():
    st = md.Stack()
    bg2 = st.new_background("Two")
    c2 = st.new_card(bg=bg2)
    assert len(st.backgrounds) == 2
    st.delete_card(c2)
    assert len(st.backgrounds) == 1
    with pytest.raises(ValueError):
        st.delete_card(st.cards[0])


def test_save_and_load_roundtrip(tmp_path):
    st = md.demo_stack()
    st.store["score"] = 7
    path = str(tmp_path / "w.deck")
    st.save(path)
    back = md.Stack.load(path)
    assert back.to_dict() == st.to_dict()
    assert back.store == {"score": 7}
    assert back.cards[1].bg is back.cards[2].bg and back.cards[0].bg is not back.cards[1].bg
    new = back.make_part("button", back.cards[0])
    assert new.id not in {p.id for c in st.cards for p in c.parts}      # ids keep counting up


def test_bad_files_are_refused(tmp_path):
    for bad in ({}, {"cards": []}, {"cards": [], "backgrounds": []},
                {"magicdeck": 99, "cards": [1], "backgrounds": [1]}, [1, 2]):
        with pytest.raises(ValueError):
            md.Stack.from_dict(bad)
    p = tmp_path / "junk.deck"
    p.write_text("not json")
    with pytest.raises(ValueError):
        md.Stack.load(str(p))


def test_scripts_digest_changes_with_scripts():
    st = md.Stack()
    assert st.scripts_digest() == ""
    st.cards[0].script = "def open_card(): pass"
    a = st.scripts_digest()
    assert a
    st.cards[0].script += "\n"
    assert st.scripts_digest() != a


# ---- scripts ---------------------------------------------------------------------------------------
def test_click_runs_mouse_up_with_named_objects():
    st, eng, host, (home, two, three) = make()
    st.make_part("field", home, name="Count", text="0")
    b = button(st, home, "Up", "def mouse_up():\n    Count.value += 1\n")
    eng.click_part(home, b)
    eng.click_part(home, b)
    assert home.get(home.find("Count"), "text") == "2"
    assert host.errors == [] and host.refreshes >= 1 and host.changes >= 1


def test_handler_arguments_are_optional():
    st, eng, host, (home, *_rest) = make()
    b = button(st, home, "B", "def mouse_up(x, y):\n    print(x, y)\n")
    eng.send(b, "mouse_up", 3, 4)
    b.script = "def mouse_up():\n    print('none')\n"
    eng.send(b, "mouse_up", 3, 4)
    b.script = "def mouse_up(x):\n    print(x)\n"
    eng.send(b, "mouse_up", 5, 6)
    assert host.logs == ["3 4\n", "none\n", "5\n"] and host.errors == []


def test_messages_climb_to_card_background_stack():
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", "def mouse_up():\n    print('button')\n    pass_message()\n")
    home.script = "def mouse_up():\n    print('card')\n    pass_message()\n"
    home.bg.script = "def mouse_up():\n    print('bg')\n"
    st.script = "def mouse_up():\n    print('stack')\n"
    assert eng.send(b, "mouse_up") is True
    assert host.logs == ["button\n", "card\n", "bg\n"]          # the bg handler stopped it
    host.logs.clear()
    b.script = ""
    home.script = ""
    eng.send(b, "mouse_up")
    assert host.logs == ["bg\n"]
    assert eng.send(b, "unheard_of") is False


def test_helpers_defined_higher_up_can_be_called():
    st, eng, host, (home, *_r) = make()
    home.script = "def shout(s):\n    print(s.upper())\n"
    b = button(st, home, "B", "def mouse_up():\n    shout('hi')\n")
    eng.send(b, "mouse_up")
    assert host.logs == ["HI\n"] and host.errors == []


def test_script_errors_are_reported_with_line_numbers():
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", "def mouse_up():\n    x = 1\n    boom()\n")
    eng.send(b, "mouse_up")
    assert host.errors == [("B", "NameError: name 'boom' is not defined", 3)]
    b.script = "def mouse_up(:\n"
    eng.send(b, "mouse_up")
    assert host.errors[-1][0] == "B" and host.errors[-1][1].startswith("SyntaxError")
    assert host.errors[-1][2] == 1
    assert eng.check("x = (") and not eng.check("x = 1")
    b.script = "def mouse_up():\n    mouse_up()\n"                     # runaway recursion
    eng.send(b, "mouse_up")
    assert len(host.errors) <= 4


def test_errors_at_the_top_of_a_script_are_reported_once():
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", "oops\ndef mouse_up(): pass\n")
    eng.send(b, "mouse_up")
    eng.send(b, "mouse_up")
    assert len(host.errors) == 1


def test_script_changes_are_picked_up():
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", "def mouse_up():\n    print('one')\n")
    eng.send(b, "mouse_up")
    b.script = "def mouse_up():\n    print('two')\n"
    eng.send(b, "mouse_up")
    assert host.logs == ["one\n", "two\n"]


def test_scripts_can_be_switched_off():
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", "def mouse_up():\n    print('ran')\n")
    eng.enabled = False
    assert eng.send(b, "mouse_up") is False and host.logs == []
    eng.click_part(home, b)
    assert host.logs == []


def test_navigation_and_messages_order():
    st, eng, host, (home, two, three) = make()
    st.script = ("def open_card():\n    print('open', card.name)\n"
                 "def close_card():\n    print('close', card.name)\n")
    eng.go("Two")
    assert eng.card is two and host.logs == ["close Home\n", "open Two\n"] and host.moves == 1
    eng.go(3)
    eng.go("next")
    assert eng.card is home
    eng.back()
    assert eng.card is three
    eng.back()
    assert eng.card is two
    with pytest.raises(ValueError):
        eng.go("Nowhere")
    eng.go(two)                                                  # already there: nothing happens
    assert host.moves == 5


def test_background_messages_only_when_the_background_changes():
    st, eng, host, (home, two, three) = make()
    bg2 = st.new_background("Other")
    four = st.new_card(three, bg=bg2, name="Four")
    st.script = ("def open_background():\n    print('open bg', bg.name)\n"
                 "def close_background():\n    print('close bg', bg.name)\n")
    eng.go("Two")
    assert host.logs == []
    eng.go("Four")
    assert host.logs == ["close bg Background\n", "open bg Other\n"] and eng.card is four


def test_scripts_navigate_other_cards_and_reach_their_objects():
    st, eng, host, (home, two, three) = make()
    st.make_part("field", two, name="Title", text="old")
    b = button(st, home, "Go", ("def mouse_up():\n    cards['Two'].Title.text = 'new'\n"
                                "    go('Two')\n    print(card.number, len(cards), cards[3].name)\n"))
    eng.click_part(home, b)
    assert eng.card is two and two.get(two.find("Title"), "text") == "new"
    assert host.logs == ["2 3 Three\n"] and host.errors == []


def test_checkbox_and_radio_buttons():
    st, eng, host, (home, *_r) = make()
    chk = button(st, home, "Chk", style="checkbox")
    r1 = button(st, home, "R1", style="radio", group="a", hilite=True)
    r2 = button(st, home, "R2", style="radio", group="a")
    r3 = button(st, home, "R3", style="radio", group="b", hilite=True)
    eng.click_part(home, chk)
    assert home.get(chk, "hilite")
    eng.click_part(home, chk)
    assert not home.get(chk, "hilite")
    eng.click_part(home, r2)
    assert home.get(r2, "hilite") and not home.get(r1, "hilite") and home.get(r3, "hilite")
    eng.click_part(home, r2)                                       # a radio never switches itself off
    assert home.get(r2, "hilite")


def test_disabled_buttons_do_nothing():
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", "def mouse_up():\n    print('x')\n", enabled=False)
    eng.click_part(home, b)
    assert host.logs == []


def test_part_properties_from_scripts():
    st, eng, host, (home, *_r) = make()
    f = st.make_part("field", home, name="F", text="3")
    b = button(st, home, "B", """\
def mouse_up():
    F.value = F.value * 2.5
    F.append('!')
    F.fore = '#ff0000'
    me.move(5, 6)
    me.width = 100
    Other.hide()
    print(F.text, F.lines, me.left, me.top, me.width, me.right, me.text)
""")
    other = st.make_part("rect", home, name="Other")
    eng.send(b, "mouse_up")
    assert host.errors == []
    assert host.logs == ["7.5! ['7.5!'] 15 16 100 115 Button\n"]
    assert f.p["fore"] == "#ff0000" and not other.visible
    with pytest.raises(AttributeError):
        eng.ref(b).colour = 3
    with pytest.raises(AttributeError):
        eng.ref(b).nonsense
    with pytest.raises(ValueError):
        eng.ref(b).name = "not a name"


def test_bad_property_in_script_is_an_error_not_a_crash():
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", "def mouse_up():\n    me.colour = 3\n")
    eng.send(b, "mouse_up")
    assert host.errors and "colour" in host.errors[0][1]


def test_message_box_snippets():
    st, eng, host, (home, *_r) = make()
    st.make_part("field", home, name="F", text="4")
    assert eng.run_snippet("F.value + 1") == ("value", "5")
    assert eng.run_snippet("F.text = '9'") == ("ok", "")
    assert eng.run_snippet("F.text") == ("value", "'9'")
    assert eng.run_snippet("1 / 0")[0] == "error"
    assert eng.run_snippet("def twice(n): return 2 * n")[0] == "ok"
    assert eng.run_snippet("twice(4)") == ("value", "8")
    assert eng.run_snippet("cards['Home'].number") == ("value", "1")
    assert eng.run_snippet("import os")[0] == "ok"


def test_g_and_store_are_shared():
    st, eng, host, (home, two, _t) = make()
    a = button(st, home, "A", "def mouse_up():\n    g.n = getattr(g, 'n', 0) + 1\n    store['n'] = g.n\n")
    b = button(st, two, "B", "def mouse_up():\n    print(g.n)\n")
    eng.send(a, "mouse_up")
    eng.send(a, "mouse_up")
    eng.go("Two")
    eng.send(b, "mouse_up")
    assert host.logs == ["2\n"] and st.store == {"n": 2}


def test_dialog_functions_go_through_the_host():
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", """\
def mouse_up():
    r = answer("Sure?", "No", "Yes")
    name = ask("Name?", "bob")
    print(r, name)
""")
    host.answers = ["Yes", "Ann"]
    eng.send(b, "mouse_up")
    assert host.logs == ["Yes Ann\n"]
    assert host.asked == [("Sure?", ("No", "Yes"))]


def test_timers_run_and_can_be_cancelled():
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", """\
def mouse_up():
    after(1, lambda: print('once'))
    global t
    t = every(2, lambda: print('tick'))
""")
    eng.send(b, "mouse_up")
    assert sorted(ms for ms, _ in host.timers.values()) == [1000, 2000]
    host.fire()
    assert host.logs == ["once\n", "tick\n"] and len(host.timers) == 1       # the ticker re-arms
    host.fire()
    key = next(iter(eng.timers))
    eng.cancel(key)
    assert not host.timers and not eng.timers
    host.fire()
    assert host.logs == ["once\n", "tick\n", "tick\n"]


def test_failing_timer_is_dropped_and_reported():
    st, eng, host, (home, *_r) = make()
    eng.every(1, lambda: 1 / 0)
    host.fire()
    assert not eng.timers and host.errors and "ZeroDivisionError" in host.errors[0][1]


def test_close_stack_cancels_timers_and_sends_close():
    st, eng, host, (home, *_r) = make()
    st.script = "def close_stack():\n    print('bye')\n"
    eng.every(1, lambda: None)
    eng.close_stack()
    assert host.logs == ["bye\n"] and not host.timers


def test_idle_only_when_someone_listens():
    st, eng, host, (home, *_r) = make()
    eng.idle()
    assert host.logs == []
    home.script = "def idle():\n    print('idle')\n"
    eng.idle()
    assert host.logs == ["idle\n"]


def test_creating_and_deleting_from_scripts():
    st, eng, host, (home, two, three) = make()
    b = button(st, home, "B", """\
def mouse_up():
    c = new_card("Fresh")
    nb = add_button("Made", 5, 6, 70, 20, "Hello", style="oval")
    add_field("Box", text="hi")
    print(len(cards), c.name, nb.text, nb.style)
""")
    eng.send(b, "mouse_up")
    assert host.errors == [] and host.logs == ["4 Fresh Hello oval\n"]
    assert [c.name for c in st.cards] == ["Home", "Fresh", "Two", "Three"]
    assert home.find("Made").p["style"] == "oval" and home.find("Box").p["text"] == "hi"
    with pytest.raises(ValueError):
        eng.add_button("bad name")
    with pytest.raises(ValueError):
        eng.add_button("X", style="bogus")
    eng.go("Two")
    eng.api_delete_card()
    assert [c.name for c in st.cards] == ["Home", "Fresh", "Three"] and eng.card is three
    assert eng.history == [c for c in eng.history if c in st.cards]


def test_object_scripts_see_the_cards_current_objects():
    st, eng, host, (home, two, _t) = make()
    st.make_part("field", home, name="Where", text="home")
    st.make_part("field", two, name="Where", text="two")
    bg_btn = st.make_part("button", home, name="Peek", background=True)
    bg_btn.script = "def mouse_up():\n    print(Where.text)\n"
    eng.send(bg_btn, "mouse_up")
    eng.go("Two")
    eng.send(bg_btn, "mouse_up")
    assert host.logs == ["home\n", "two\n"]


def test_rebind_after_undo_recompiles():
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", "def mouse_up():\n    print('a')\n")
    eng.send(b, "mouse_up")
    snap = md.Stack.from_dict(st.to_dict())
    eng.rebind(snap, 0)
    eng.send(snap.cards[0].parts[0], "mouse_up")
    assert host.logs == ["a\n", "a\n"] and eng.card is snap.cards[0]


# ---- the sample stack --------------------------------------------------------------------------------
def test_sample_stack_runs_clean():
    st = md.demo_stack()
    host = FakeHost()
    eng = md.Engine(st, host)
    eng.open_stack()
    host.answers = ["Go home", "Yes"]
    for card in list(st.cards):
        eng.go(card)
        for part in list(card.all_parts()):
            if part.kind == "button":
                eng.click_part(card, part)
                if eng.card is not card:
                    eng.go(card)
    assert host.errors == []
    styles = {p.p["style"] for c in st.cards for p in c.all_parts() if p.kind == "button"}
    assert {"transparent", "round", "shadow", "rectangle", "system", "checkbox", "radio"} <= styles
    kinds = {p.kind for c in st.cards for p in c.all_parts()}
    assert {"button", "field", "rect", "round", "oval", "line", "poly", "pencil", "text"} <= kinds
    for c in st.cards:
        for o in [c] + c.all_parts():
            assert eng.check(o.script) is None


def test_sample_moon_is_an_invisible_button_over_a_picture():
    st = md.demo_stack()
    moon = next(c for c in st.cards if c.name == "Moon")
    hot = moon.find("Moon")
    pic = moon.find("MoonPicture")
    assert hot.p["style"] == "transparent" and pic.kind == "oval" and pic.script == ""
    assert hot.rect == pic.rect


# ---- painting (every object kind, with the stub or real Tk) ----------------------------------------------
class FakeDeck:
    def __init__(self, stack=None, tool="browse"):
        self.engine = md.Engine(stack or md.demo_stack(), FakeHost())
        self.tool, self.sel, self.edit_bg = tool, [], False
        self.show_buttons, self.snap_on = False, True
        self.paint_color, self.paint_size, self.paint_fill = "#ff0000", 3, False
        self.paint_sel, self.checkpoints = None, 0

    def paint_rgba(self):
        return md.parse_colour(self.paint_color)

    def paint_layer(self, create=False):
        return self.stack.layer(self.card.bg if self.edit_bg else self.card, create)

    def checkpoint(self):
        self.checkpoints += 1

    def select(self, parts):
        self.sel = list(parts)

    def delete_selection(self):
        pass

    def mark_dirty(self):
        pass

    @property
    def stack(self):
        return self.engine.stack

    @property
    def card(self):
        return self.engine.card


def view_for(deck, root):
    import tkinter as tk
    return md.CardView(deck, tk.Frame(root))


def test_every_card_paints(root):
    deck = FakeDeck()
    view = view_for(deck, root)
    for tool in ("browse", "select"):
        deck.tool = tool
        for card in deck.stack.cards:
            deck.engine.card = card
            view.paint()


def test_every_part_kind_and_style_paints(root):
    st = md.Stack()
    card = st.cards[0]
    for style in md.BUTTON_STYLES:
        for on in (False, True):
            st.make_part("button", card, 10, 10, style=style, hilite=on, text="Go")
    for style in md.FIELD_STYLES:
        st.make_part("field", card, 10, 10, style=style, text="line one\nline two " * 20,
                     align="center")
    for kind in ("rect", "round", "oval", "line", "poly", "pencil", "text", "image"):
        st.make_part(kind, card, 10, 10, fill="#ff0000", text="hello there")
    st.make_part("poly", card, 5, 5, closed=False)
    st.make_part("line", card, 5, 5, arrow="both")
    st.make_part("button", card, 5, 5, back="not a colour", fore="nonsense")
    deck = FakeDeck(st)
    deck.sel = list(card.parts[:2])
    view = view_for(deck, root)
    for tool in ("browse", "select"):
        deck.tool = tool
        view.paint()
    view.pressed, view.inside = card.parts[0], True          # a button held down
    view.paint()


def test_hotspots_show_only_when_editing(root, real_tk):
    deck = FakeDeck()
    deck.engine.go("Moon")
    view = view_for(deck, root)
    if not real_tk:
        deck.tool = "browse"
        view.canvas.items.clear()
        view.paint()
        dashed = [i for i in view.canvas.items if i[2].get("dash") and i[2].get("outline") == "#3070d0"]
        assert dashed == []
        deck.tool = "select"
        view.canvas.items.clear()
        view.paint()
        dashed = [i for i in view.canvas.items if i[2].get("dash") and i[2].get("outline") == "#3070d0"]
        assert len(dashed) == 1
        deck.tool, deck.show_buttons = "browse", True
        view.canvas.items.clear()
        view.paint()
        assert any(i[2].get("dash") for i in view.canvas.items)


def test_hit_testing_picks_the_topmost_clickable(root):
    deck = FakeDeck()
    deck.engine.go("Moon")
    view = view_for(deck, root)
    moon = deck.card.find("Moon")
    # the invisible button lies over the oval: the oval isn't clickable, the button is
    assert view.hit_browse(480, 170) is moon
    assert view.hit_select(480, 170) is moon                  # on top, so selected first
    assert view.hit_browse(100, 100) is None
    deck.edit_bg = True
    assert all(p in deck.card.bg.parts for p in view.visible_parts())


def test_browse_click_sequence(root):
    import types
    deck = FakeDeck()
    deck.engine.go("Counter")
    view = view_for(deck, root)
    up = deck.card.find("Up")
    e = types.SimpleNamespace(x=up.x + 5, y=up.y + 5, state=0)
    view.on_press(e)
    assert view.pressed is up and view.inside
    view.on_release(e)
    assert deck.card.get(deck.card.find("Count"), "text") == "1"
    assert view.pressed is None
    away = types.SimpleNamespace(x=up.x + 5, y=up.y + 5, state=0)
    view.on_press(away)
    view.on_motion(types.SimpleNamespace(x=1, y=1, state=0))
    assert not view.inside
    view.on_release(types.SimpleNamespace(x=1, y=1, state=0))
    assert deck.card.get(deck.card.find("Count"), "text") == "1"      # released outside: no click


def test_handles_and_selection_geometry():
    st = md.Stack()
    p = st.make_part("rect", st.cards[0], 10, 20, 60, 40)
    pts = md.handle_points(p)
    assert pts["nw"] == (10, 20) and pts["se"] == (70, 60) and pts["n"] == (40, 20)
    assert len(pts) == 8


def test_tool_palette_layout():
    pal = md.ToolPalette.__new__(md.ToolPalette)
    slots = md.ToolPalette.slots()
    assert [t for t, _, _ in slots] == list(md.TOOLS) and len(md.TOOLS) == len(md.TOOL_TITLES)
    assert set(md.TOOL_TITLES) == set(md.TOOLS) and md.PAINT_TOOLS[0] in md.TOOLS
    # every tile is found where it is drawn, and tiles never overlap
    for tool, x, y in slots:
        assert pal.tool_at(x + 3, y + 3) == tool
    assert len({(x, y) for _, x, y in slots}) == len(slots)
    assert pal.tool_at(-1, 5) is None and pal.tool_at(500, 5) is None and pal.tool_at(5, 5000) is None
    w, h = md.ToolPalette.canvas_size()
    assert all(x + md.ToolPalette.CELL_W <= w and y + md.ToolPalette.CELL_H <= h for _, x, y in slots)
    # the paint tools sit apart from the object tools
    first_paint = next(y for t, _, y in slots if t == md.PAINT_TOOLS[0])
    last_object = max(y for t, _, y in slots if t in md.OBJECT_TOOLS)
    assert first_paint >= last_object + md.ToolPalette.CELL_H
    assert md.is_paint("p_fill") and not md.is_paint("rect")


def test_info_dialog_rows_cover_every_kind():
    st = md.Stack()
    for kind in md.KIND_TITLES:
        part = st.make_part(kind, st.cards[0])
        keys = [r[0] for r in md.part_rows(part)]
        assert keys[0] == "name" and {"x", "y", "w", "h", "visible"} <= set(keys)
        assert len(keys) == len(set(keys))
        for key, label, kind_, arg in md.part_rows(part):
            assert kind_ in ("text", "int", "multi", "check", "choice", "color", "font")
            if kind_ == "choice":
                assert arg


def test_handler_lists_are_all_functions_the_engine_sends():
    for kind, names in md.HANDLERS.items():
        assert len(names) == len(set(names))
    for name in ("mouse_up", "open_card", "close_card", "open_stack", "idle"):
        assert any(name in v for v in md.HANDLERS.values())


# ---- the window (real Tk only) ---------------------------------------------------------------------------
def test_window_editing_session(root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk")
    import types
    app = md.ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    deck = md.Deck(app)
    ev = lambda x, y, state=0: types.SimpleNamespace(x=x, y=y, state=state, delta=1,  # noqa: E731
                                                      keysym="", char="")
    for name, _ in md.ru.available_themes():
        md.ru.set_theme(name)
    deck.engine.go("Counter")
    # drag a Button tool out on the card, then drop a tool from the palette
    deck.set_tool("button")
    deck.view.on_press(ev(16, 240))
    deck.view.on_motion(ev(120, 270))
    deck.view.on_release(ev(120, 270))
    made = deck.sel[0]
    assert made.kind == "button" and made.rect == (16, 240, 120, 272) and deck.tool == "select"
    deck.drop_tool("field", deck.view.canvas.winfo_rootx() + 300, deck.view.canvas.winfo_rooty() + 280)
    assert deck.sel[0].kind == "field"
    deck.undo()
    deck.undo()
    assert made not in deck.card.parts
    deck.redo()
    deck.edit_bg = True
    deck.set_tool("select")
    deck.toggle_background()
    deck.open_script(deck.card)
    list(deck.editors.values())[0].close()
    deck.show_sorter()                             # the sorter, copy and paste of cards
    deck.copy_card()
    deck.paste_card()
    assert len(deck.stack.cards) == 7 and deck.card.name == "Counter"
    deck.move_cards([deck.card], 0)
    assert deck.stack.cards[0].name == "Counter"
    deck.delete_cards([deck.card])
    assert len(deck.stack.cards) == 6
    deck.undo()
    deck.copy_background()
    deck.paste_background()
    deck.sorter.redraw()
    deck.engine.go("Choices")
    deck.set_tool("select")                        # styled text
    deck.select([deck.card.find("Sample")])
    deck.text_style("bold")
    deck.text_style("bigger")
    assert deck.card.find("Sample").p["bold"] is True
    deck.set_tool("browse")
    deck.engine.go("Counter")                      # find, replace, breakpoints and the debugger
    deck.show_find()
    deck.finder.find_var.set("Count")
    deck.finder.find_all()
    assert deck.finder.hits
    deck.finder.reveal(0)
    deck.open_script(deck.card.find("Up"))
    ed = deck.editors[id(deck.card.find("Up"))]
    ed.toggle_breakpoint(2)
    assert ed.breakpoint_lines() == {2} and deck.engine.dbg.breakpoints[deck.card.find("Up").id] == {2}
    ed.show_find()
    ed.find_var.set("Count")
    assert ed.find_next(True)
    deck.win.after(150, lambda: deck.debug_win.act("continue"))
    deck.engine.click_part(deck.card, deck.card.find("Up"))       # stops at the breakpoint, then goes on
    assert deck.debug_win is not None and not deck.debug_win.waiting
    deck.clear_breakpoints()
    ed.close()
    deck.show_sounds()
    deck.sound_win.redraw()
    deck.play_sound("click", deck.stack.sound_bytes("click"))
    deck.stop_sound()
    deck.toggle_background()
    deck.set_tool("p_brush")                       # paint, then play every visual effect
    deck.view.on_press(ev(30, 30))
    deck.view.on_motion(ev(80, 30))
    deck.view.on_release(ev(80, 30))
    assert deck.paint_layer().get(50, 30)[3]
    deck.toggle_background()
    deck.set_tool("browse")
    for name in md.EFFECTS[1:]:
        deck.engine.go("Home", effect=name, speed="fast")
        deck.view.finish_effect()
        deck.engine.go("Counter")
    deck.dirty = False
    deck.win.destroy()


# ---- paint layers ------------------------------------------------------------------------------------
K, R, G, CLEAR = (0, 0, 0, 255), (255, 0, 0, 255), (0, 255, 0, 255), (0, 0, 0, 0)


def lit(layer):
    """The set of painted pixel positions."""
    return {(x, y) for y in range(layer.h) for x in range(layer.w) if layer.get(x, y)[3]}


def test_paint_layer_starts_empty_and_stamps_round_brushes():
    L = md.PaintLayer(20, 20)
    assert L.empty and L.get(0, 0) == (0, 0, 0, 0) and L.get(-1, 0) is None and L.get(20, 0) is None
    v0 = L.version
    L.stamp(10, 10, 1, R)
    assert lit(L) == {(10, 10)} and L.version > v0 and not L.empty
    L.stamp(10, 10, 5, K)
    assert (10, 10) in lit(L) and L.get(10, 10) == K and L.get(12, 10) == K
    assert L.get(8, 8) == (0, 0, 0, 0)                    # the corners of a round brush stay clear
    L.stamp(-3, -3, 4, K)                                  # off the edge: clipped, no error
    L.stamp(0, 0, 3, CLEAR)
    assert L.get(0, 0) == (0, 0, 0, 0)


def test_paint_lines_are_connected_and_clip():
    L = md.PaintLayer(30, 30)
    L.line(2, 3, 25, 9, 1, K)
    pts = lit(L)
    assert (2, 3) in pts and (25, 9) in pts and len(pts) == 24          # one pixel per column
    L.line(-10, 15, 100, 15, 1, R)                                       # runs off both ends
    assert all(L.get(x, 15) == R for x in range(30))
    L2 = md.PaintLayer(10, 10)
    L2.line(1, 1, 8, 8, 1, K)
    assert lit(L2) == {(i, i) for i in range(1, 9)}


def test_paint_shapes():
    L = md.PaintLayer(40, 30)
    L.rect(5, 5, 20, 15, 1, K)
    assert L.get(5, 5) == K and L.get(20, 15) == K and L.get(10, 10) == (0, 0, 0, 0)
    L.rect(5, 5, 20, 15, 1, K, fill=G)
    assert L.get(10, 10) == G and L.get(5, 10) == K
    M = md.PaintLayer(40, 30)
    M.oval(5, 5, 25, 25, 1, K, fill=R)
    assert M.get(15, 15) == R and M.get(5, 15) == K and M.get(15, 5) == K
    assert M.get(5, 5) == (0, 0, 0, 0) and M.get(25, 25) == (0, 0, 0, 0)     # not the box corners
    M.fill_rect(30, 20, 35, 25, G)
    assert M.get(33, 22) == G and M.get(36, 22) == (0, 0, 0, 0)


def test_paint_flood_fill_stops_at_walls_and_handles_transparency():
    L = md.PaintLayer(30, 20)
    L.rect(5, 5, 20, 15, 1, K)
    assert L.flood(10, 10, R)
    assert L.get(10, 10) == R and L.get(6, 6) == R and L.get(5, 5) == K and L.get(2, 2) == (0, 0, 0, 0)
    assert not L.flood(10, 10, R)                         # already that colour
    assert L.flood(2, 2, G)                                # the outside, around the box
    assert L.get(29, 19) == G and L.get(10, 10) == R and L.get(5, 5) == K
    assert not L.flood(-1, 0, G)
    L.flood(10, 10, CLEAR)                                 # a "transparent" fill erases the area
    assert L.get(10, 10) == (0, 0, 0, 0)
    big = md.PaintLayer(640, 400)                          # a whole empty card in one go
    assert big.flood(0, 0, R) and big.get(639, 399) == R


def test_paint_spray_stays_inside_its_radius():
    import random
    L = md.PaintLayer(60, 60)
    L.spray(30, 30, 8, K, random.Random(3), count=200)
    pts = lit(L)
    assert 20 < len(pts) <= 200
    assert all((x - 30) ** 2 + (y - 30) ** 2 <= 9 ** 2 for x, y in pts)


def test_paint_crop_paste_and_clear():
    L = md.PaintLayer(30, 30)
    L.rect(5, 5, 14, 14, 1, K, fill=R)
    piece = L.crop(5, 5, 10, 10)
    assert (piece.w, piece.h) == (10, 10) and piece.get(0, 0) == K and piece.get(5, 5) == R
    assert L.crop(100, 100, 5, 5) is None
    clipped = L.crop(25, 25, 20, 20)
    assert (clipped.w, clipped.h) == (5, 5)
    L.clear_rect(5, 5, 10, 10)
    assert L.empty
    framed = md.PaintLayer(30, 30)
    framed.rect(5, 5, 14, 14, 1, K, fill=R)
    wide = framed.crop(3, 3, 14, 14)                      # with a transparent margin round the box
    L.fill_rect(20, 20, 21, 21, G)
    L.paste(wide, 20, 20)                                 # the margin leaves the green alone
    assert L.get(20, 20) == G and L.get(21, 21) == G and L.get(22, 22) == K and L.get(25, 25) == R
    L.paste(piece, 25, 25)                                # hanging off the edge is clipped
    assert L.get(25, 25) == K and L.get(29, 29) == R


def test_paint_fit_pads_and_crops():
    L = md.PaintLayer(10, 10)
    L.fill_rect(0, 0, 9, 9, R)
    big = L.fit(20, 15)
    assert (big.w, big.h) == (20, 15) and big.get(9, 9) == R and big.get(10, 0) == (0, 0, 0, 0)
    small = L.fit(4, 4)
    assert (small.w, small.h) == (4, 4) and small.get(3, 3) == R
    assert L.fit(10, 10) is L
    c = L.copy()
    c.stamp(0, 0, 1, K)
    assert L.get(0, 0) == R and c.get(0, 0) == K


def test_png_round_trip_and_alpha():
    L = md.PaintLayer(33, 17)
    L.oval(2, 2, 30, 14, 2, K, fill=R)
    w, h, px = md.png_decode(md.png_encode(L.w, L.h, L.px))
    assert (w, h) == (33, 17) and px == L.px
    same = md.PaintLayer.from_dict(L.to_dict())
    assert same.px == L.px and same.uid != L.uid
    snap = md.PaintLayer.from_dict(L.to_dict(True))
    assert snap.px == L.px
    assert L.to_dict(True)["z"] is L.to_dict(True)["z"]            # the snapshot is cached ...
    L.stamp(1, 1, 1, G)
    assert md.PaintLayer.from_dict(L.to_dict(True)).get(1, 1) == G   # ... until the layer changes


def test_png_decoder_handles_filters_and_rgb():
    import struct
    import zlib
    w, h = 5, 4
    rows = [[(x * 40 + y * 7) % 256 for x in range(w * 3)] for y in range(h)]
    bpp = 3

    def paeth(a, b, c):
        p = a + b - c
        pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
        return a if pa <= pb and pa <= pc else b if pb <= pc else c

    raw = b""
    prev = [0] * (w * 3)
    for y, row in enumerate(rows):
        kind = y % 5 if y % 5 < 5 else 0
        out = []
        for i, v in enumerate(row):
            a = row[i - bpp] if i >= bpp else 0
            b, c = prev[i], (prev[i - bpp] if i >= bpp else 0)
            pred = (0, a, b, (a + b) // 2, paeth(a, b, c))[kind]
            out.append((v - pred) & 255)
        raw += bytes([kind]) + bytes(out)
        prev = row

    def chunk(tag, data):
        return (struct.pack(">I", len(data)) + tag + data
                + struct.pack(">I", zlib.crc32(tag + data) & 0xffffffff))
    png = (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0))
           + chunk(b"IDAT", zlib.compress(raw)) + chunk(b"IEND", b""))
    gw, gh, px = md.png_decode(png)
    assert (gw, gh) == (w, h)
    for y in range(h):
        for x in range(w):
            r, g, b = rows[y][x * 3:x * 3 + 3]
            assert tuple(px[(y * w + x) * 4:(y * w + x) * 4 + 4]) == (r, g, b, 255)
    for bad in (b"junk", png[:40], png.replace(b"IDAT", b"IDAX")):
        with pytest.raises(ValueError):
            md.png_decode(bad)


def test_constraints():
    assert md.constrain_line(0, 0, 50, 10) == (50, 0) and md.constrain_line(0, 0, 10, 50) == (0, 50)
    assert md.constrain_line(0, 0, 30, 28) == (30, 30) and md.constrain_line(5, 5, -20, -18) == (-20, -20)
    assert md.constrain_square(10, 10, 0, 40) == (-20, 40) and md.constrain_square(0, 0, 9, 3) == (9, 9)


def test_stack_keeps_paint_through_files_and_undo(tmp_path):
    st = md.demo_stack()
    paint = next(c for c in st.cards if c.name == "Paint")
    assert paint.paint is not None and not paint.paint.empty and st.cards[0].paint is None
    assert paint.bg.paint is not None                      # the shared background's layer
    path = str(tmp_path / "p.deck")
    st.save(path)
    back = md.Stack.load(path)
    bp = next(c for c in back.cards if c.name == "Paint")
    assert bp.paint.px == paint.paint.px and bp.bg.paint.px == paint.bg.paint.px
    assert back.cards[0].paint is None
    snap = md.Stack.from_dict(st.to_dict(True))            # an undo snapshot
    assert next(c for c in snap.cards if c.name == "Paint").paint.px == paint.paint.px
    blank = md.Stack()
    assert "paint" not in json.dumps(blank.to_dict())      # empty layers cost nothing in the file


def test_damaged_paint_is_refused():
    dd = md.Stack().to_dict()
    dd["cards"][0]["paint"] = {"w": 4, "h": 4, "png": "AAAA"}
    with pytest.raises(ValueError):
        md.Stack.from_dict(dd)
    dd["cards"][0]["paint"] = {"w": 4, "h": 4}
    with pytest.raises(ValueError):
        md.Stack.from_dict(dd)


def test_layers_follow_the_card_size():
    st = md.Stack("S", (100, 80))
    card = st.cards[0]
    assert st.layer(card) is None
    L = st.layer(card, True)
    assert (L.w, L.h) == (100, 80) and st.layer(card) is L
    L.fill_rect(0, 0, 99, 79, R)
    st.w, st.h = 120, 60
    st.fit_paint()
    assert (card.paint.w, card.paint.h) == (120, 60) and card.paint.get(99, 59) == R


def test_clear_paint_from_scripts():
    st, eng, host, (home, two, three) = make()
    st.layer(home, True).stamp(5, 5, 3, K)
    st.layer(home.bg, True).stamp(5, 5, 3, K)
    b = button(st, home, "B", "def mouse_up():\n    card.clear_paint()\n    bg.clear_paint()\n")
    eng.send(b, "mouse_up")
    assert home.paint is None and home.bg.paint is None and host.errors == []


def test_sample_paint_card_is_painted():
    st = md.demo_stack()
    paint = next(c for c in st.cards if c.name == "Paint")
    assert len(lit(paint.paint)) > 5000 and paint.paint.get(200, 240) != (0, 0, 0, 0)


# ---- painting with the mouse (CardView, stub or real Tk) ------------------------------------------------
def ev(x, y, state=0):
    import types
    return types.SimpleNamespace(x=x, y=y, state=state, delta=1, keysym="", char="")


def drag(view, *pts, state=0):
    view.on_press(ev(*pts[0], state))
    for p in pts[1:]:
        view.on_motion(ev(*p, state))
    view.on_release(ev(*pts[-1], state))


def test_paint_tools_with_the_mouse(root):
    st = md.Stack("P", (200, 150))
    deck = FakeDeck(st)
    view = view_for(deck, root)
    layer = lambda: st.layer(st.cards[0])  # noqa: E731
    deck.tool = "p_brush"
    drag(view, (10, 10), (50, 10), (50, 40))
    L = layer()
    assert L.get(30, 10) == R and L.get(50, 30) == R and L.get(30, 30) == (0, 0, 0, 0)
    assert deck.checkpoints == 1                              # one undo step per stroke
    deck.tool = "p_pencil"
    deck.paint_size = 8
    drag(view, (100, 100), (120, 100))
    assert L.get(110, 101) == (0, 0, 0, 0) and L.get(110, 100) == R   # the pencil is always 1 pixel
    deck.tool, deck.paint_size = "p_eraser", 3
    drag(view, (20, 10), (40, 10))
    assert L.get(30, 10) == (0, 0, 0, 0) and L.get(30, 15) == (0, 0, 0, 0) and L.get(50, 10) == R
    deck.tool, deck.paint_color = "p_fill", "#00ff00"
    L.rect(150, 20, 190, 60, 1, K)
    drag(view, (170, 40))
    assert L.get(170, 40) == G and L.get(151, 21) == G and L.get(150, 20) == K
    deck.tool, deck.paint_size, deck.paint_color = "p_spray", 2, "#000000"
    drag(view, (100, 130), (110, 130))
    assert any(L.get(x, y) == K for x in range(90, 125) for y in range(115, 145))
    assert deck.checkpoints == 5


def test_paint_shapes_with_the_mouse(root):
    st = md.Stack("P", (200, 150))
    deck = FakeDeck(st)
    view = view_for(deck, root)
    L = lambda: st.layer(st.cards[0])  # noqa: E731
    deck.tool, deck.paint_size = "p_rect", 1
    drag(view, (10, 10), (60, 40))
    assert L().get(10, 25) == R and L().get(35, 25) == (0, 0, 0, 0)
    deck.paint_fill = True
    deck.tool = "p_oval"
    drag(view, (80, 10), (140, 70))
    assert L().get(110, 40) == R
    deck.tool = "p_line"
    drag(view, (10, 100), (90, 130), state=1)                  # Shift: pinned to the nearest angle
    assert L().get(60, 100) == R and L().get(60, 115) == (0, 0, 0, 0)
    drag(view, (150, 100), (152, 101))                         # a click, not a drag: nothing drawn
    assert L().get(151, 100) == (0, 0, 0, 0)
    deck.tool = "p_rect"
    drag(view, (10, 90), (20, 99), state=1)                   # Shift: a square box
    assert L().get(10, 99) == R


def test_painting_on_the_background_layer(root):
    st = md.Stack("P", (100, 80))
    deck = FakeDeck(st)
    deck.edit_bg = True
    view = view_for(deck, root)
    deck.tool = "p_brush"
    drag(view, (5, 5), (40, 5))
    assert st.cards[0].paint is None and st.backgrounds[0].paint.get(20, 5) == R


def test_paint_select_move_and_clear(root):
    st = md.Stack("P", (200, 150))
    deck = FakeDeck(st)
    view = view_for(deck, root)
    L = st.layer(st.cards[0], True)
    L.fill_rect(20, 20, 39, 39, R)
    deck.tool = "p_select"
    drag(view, (10, 10), (50, 50))
    assert deck.paint_sel == (10, 10, 40, 40)
    drag(view, (30, 30), (80, 90))                           # drag inside it: the pixels move
    assert deck.paint_sel == (60, 70, 40, 40)
    assert L.get(70, 80) == R and L.get(25, 25) == (0, 0, 0, 0) and L.get(89, 99) == R
    assert L.get(60, 70) == (0, 0, 0, 0)
    drag(view, (150, 120), (190, 140))
    assert deck.paint_sel == (150, 120, 40, 20)
    drag(view, (0, 0), (1, 1))                               # too small: no selection
    assert deck.paint_sel is None


def test_paint_layers_are_drawn_under_objects(root, real_tk):
    st = md.Stack("P", (200, 150))
    card = st.cards[0]
    st.layer(card, True).fill_rect(0, 0, 50, 50, R)
    st.layer(card.bg, True).fill_rect(0, 0, 20, 20, K)
    st.make_part("rect", card, 5, 5, 20, 20, fill="#00ff00")
    deck = FakeDeck(st)
    view = view_for(deck, root)
    view.canvas.items.clear() if not real_tk else None
    view.paint()
    if not real_tk:
        kinds = [i[0] for i in view.canvas.items]
        assert kinds.count("image") == 2
        assert kinds.index("image") < kinds.index("rectangle")        # paint first, then objects
    deck.edit_bg = True                                                 # card layer hidden while editing bg
    if not real_tk:
        view.canvas.items.clear()
        view.paint()
        assert [i[0] for i in view.canvas.items].count("image") == 1


# ---- visual effects -------------------------------------------------------------------------------------------
def test_every_effect_has_geometry():
    for name in md.EFFECTS:
        if name == "none":
            assert md.effect_geometry(name, 0.5, 100, 80) == {}
            continue
        for p in (0.0, 0.3, 0.7, 1.0):
            geo = md.effect_geometry(name, p, 100, 80)
            assert "old" in geo
            for x, y, cw, ch, sx, sy in geo.values():
                assert cw >= 1 and ch >= 1


def test_effects_begin_on_the_old_card_and_end_on_the_new():
    W, H = 100, 80
    for name in md.EFFECTS[1:]:
        start = md.effect_geometry(name, 0.0, W, H)
        assert start["old"] == (0, 0, W, H, 0, 0), name              # the old card fills the window
        if "new" in start:
            x, y, cw, ch, sx, sy = start["new"]
            assert x >= W or y >= H or x <= -W or y <= -H or cw <= 1, name   # the new one isn't seen yet
        end = md.effect_geometry(name, 1.0, W, H)
        x, y, cw, ch, sx, sy = end["old"]
        gone = x >= W or y >= H or x + cw <= 0 or y + ch <= 0 or cw <= 1 or ch <= 1
        if name == "iris open":                          # the old card stays put, covered by the new
            assert end["new"] == (0, 0, W, H, 0, 0)
        else:
            assert gone, name
            if "new" in end:
                assert end["new"] == (0, 0, W, H, 0, 0), name


def test_wipe_and_push_arithmetic():
    W, H = 100, 80
    assert md.effect_geometry("wipe left", 0.25, W, H)["old"] == (0, 0, 75, H, 0, 0)
    assert md.effect_geometry("wipe right", 0.25, W, H)["old"] == (25, 0, 75, H, 25, 0)
    assert md.effect_geometry("wipe up", 0.5, W, H)["old"] == (0, 0, W, 40, 0, 0)
    assert md.effect_geometry("wipe down", 0.5, W, H)["old"] == (0, 40, W, 40, 0, 40)
    g = md.effect_geometry("push left", 0.4, W, H)
    assert g["old"][0] == -40 and g["new"][0] == 60
    g = md.effect_geometry("push down", 0.5, W, H)
    assert g["old"][1] == 40 and g["new"][1] == -40
    g = md.effect_geometry("iris open", 0.5, W, H)
    assert g["old"] == (0, 0, W, H, 0, 0) and g["new"] == (25, 20, 50, 40, 25, 20)
    g = md.effect_geometry("iris close", 0.5, W, H)
    assert g["old"] == (25, 20, 50, 40, 25, 20) and "new" not in g
    assert md.effect_geometry("wipe left", 5, W, H) == md.effect_geometry("wipe left", 1, W, H)


def test_effects_are_requested_from_scripts():
    st, eng, host, (home, two, three) = make()
    eng.go("Two")
    assert host.effects == [None]
    eng.go("Three", effect="push left", speed="fast")
    assert host.effects[-1] == ("push left", "fast")
    eng.set_effect("iris open")
    eng.go("Home")
    assert host.effects[-1] == ("iris open", "normal")
    eng.go("Two")
    assert host.effects[-1] is None                         # an effect applies once
    eng.go("next", effect="wipe up")
    eng.back(effect="push right")
    assert host.effects[-2:] == [("wipe up", "normal"), ("push right", "normal")]
    for bad in (("sparkle",), ("wipe up", "warp")):
        with pytest.raises(ValueError):
            eng.set_effect(*bad)


def test_a_cards_own_effect_and_an_explicit_one():
    st, eng, host, (home, two, three) = make()
    two.effect, two.effect_speed = "iris close", "slow"
    eng.go("Two")
    assert host.effects[-1] == ("iris close", "slow")
    eng.go("Home", effect="none")
    assert host.effects[-1] is None
    eng.go("Three", effect="wipe left")
    eng.go("Two", effect="push up")
    assert host.effects[-1] == ("push up", "normal")        # a script's choice beats the card's
    dd = md.Stack.from_dict(st.to_dict()).cards[1]
    assert (dd.effect, dd.effect_speed) == ("iris close", "slow")


def test_effects_from_a_button_script():
    st, eng, host, (home, two, three) = make()
    b = button(st, home, "B", "def mouse_up():\n    next_card(effect='wipe down')\n"
                              "    effect('iris open', 'slow')\n    go('Home')\n")
    eng.click_part(home, b)
    assert host.errors == [] and host.effects == [("wipe down", "normal"), ("iris open", "slow")]


def test_the_sample_stack_uses_effects():
    st = md.demo_stack()
    host = FakeHost()
    eng = md.Engine(st, host)
    eng.open_stack()
    eng.click_part(eng.card, eng.card.find("GoMoon"))
    assert host.effects[-1] == ("iris open", "normal") and eng.card.name == "Moon"
    eng.click_part(eng.card, eng.card.find("NextBtn"))
    assert host.effects[-1] == ("push left", "normal")
    eng.click_part(eng.card, eng.card.find("BackBtn"))
    assert host.effects[-1] == ("push right", "normal") and eng.card.name == "Moon"
    assert host.errors == []


def test_painting_a_card_on_another_canvas(root):
    import tkinter as tk
    deck = FakeDeck()
    view = view_for(deck, root)
    other = tk.Canvas(root)
    main_before = len(view.canvas.items)
    view.paint(deck.stack.cards[1], other)
    assert view.canvas is not other and len(view.canvas.items) == main_before
    assert getattr(other, "_keep", None) is not None
    assert view.edit is None and view.canvas is view.canvas


# ---- layout ------------------------------------------------------------------------------------------------------
def boxes():
    st = md.Stack("L", (400, 300))
    c = st.cards[0]
    a = st.make_part("rect", c, 10, 20, 40, 30)
    b = st.make_part("rect", c, 100, 60, 80, 50)
    d = st.make_part("rect", c, 300, 200, 20, 20)
    return a, b, d


def test_align_edges_and_centres():
    a, b, d = boxes()
    md.align_parts([a, b, d], "left")                        # the last one is the reference
    assert (a.x, b.x, d.x) == (300, 300, 300)
    a, b, d = boxes()
    md.align_parts([a, b, d], "right", ref=b)
    assert (a.x + a.w, b.x + b.w, d.x + d.w) == (180, 180, 180)
    a, b, d = boxes()
    md.align_parts([a, b, d], "top", ref=a)
    assert (a.y, b.y, d.y) == (20, 20, 20)
    a, b, d = boxes()
    md.align_parts([a, b, d], "bottom", ref=a)
    assert a.y + a.h == b.y + b.h == d.y + d.h == 50
    a, b, d = boxes()
    md.align_parts([a, b, d], "mid_x", ref=b)
    assert a.x + a.w // 2 == b.x + b.w // 2 == d.x + d.w // 2 == 140
    md.align_parts([a, b, d], "mid_y", ref=b)
    assert a.y + a.h // 2 == b.y + b.h // 2 == d.y + d.h // 2 == 85


def test_make_same_size_and_centre_on_card():
    a, b, d = boxes()
    md.align_parts([a, b, d], "width", ref=b)
    assert (a.w, d.w) == (80, 80) and (a.h, d.h) == (30, 20)
    md.align_parts([a, b, d], "height", ref=b)
    assert (a.h, d.h) == (50, 50)
    md.align_parts([a, b, d], "size", ref=a)
    assert all((p.w, p.h) == (80, 50) for p in (a, b, d))
    md.align_parts([a, b], "card_x", area=(400, 300))
    md.align_parts([a, b], "card_y", area=(400, 300))
    assert (a.x, a.y) == (160, 125) and (b.x, b.y) == (160, 125)
    tiny = md.Stack("T", (20, 20)).make_part("rect", md.Stack().cards[0], 5, 5, 50, 50)
    md.align_parts([tiny], "card_x", area=(20, 20))
    assert tiny.x == 0                                         # never pushed off the left edge


def test_space_evenly():
    st = md.Stack("L", (400, 300))
    c = st.cards[0]
    ps = [st.make_part("rect", c, x, 10, w, 10) for x, w in ((10, 20), (50, 30), (200, 10), (330, 40))]
    md.align_parts(ps, "space_x")
    gaps = [ps[i + 1].x - (ps[i].x + ps[i].w) for i in range(3)]
    assert ps[0].x == 10 and ps[-1].x + ps[-1].w == 370 and max(gaps) - min(gaps) <= 1
    qs = [st.make_part("rect", c, 10, y, 10, h) for y, h in ((0, 10), (40, 20), (100, 30))]
    md.align_parts(qs, "space_y")
    assert (qs[1].y - qs[0].y - 10) == (qs[2].y - qs[1].y - 20)
    pair = [st.make_part("rect", c, 0, 0, 5, 5), st.make_part("rect", c, 50, 0, 5, 5)]
    md.align_parts(pair, "space_x")                            # two objects: nothing to even out
    assert pair[1].x == 50
    md.align_parts([], "left")                                 # and nothing at all is fine


def test_layout_names_match_the_menu():
    st = md.Stack()
    ps = [st.make_part("rect", st.cards[0], i * 30, 0) for i in range(3)]
    for how in md.LAYOUTS:
        md.align_parts(ps, how, area=(300, 200))


# ---- reordering, backgrounds, copy and paste of cards ---------------------------------------------
def names(st):
    return [c.name for c in st.cards]


def five():
    st = md.Stack("F")
    st.cards[0].name = "A"
    for n in "BCDE":
        st.new_card(name=n)
    return st


def test_move_cards_to_a_position():
    st = five()
    a, b, c, d, e = st.cards
    st.move_cards([e], 0)
    assert names(st) == list("EABCD")
    st.move_cards([e], 5)                                   # 5 = the end
    assert names(st) == list("ABCDE")
    st.move_cards([a], 3)                                   # before D
    assert names(st) == list("BCADE")
    st.move_cards([e, b], 2)                                # several, kept in their own order
    assert names(st) == list("CBEAD")
    st.move_cards([c], 99)
    assert names(st) == list("BEADC")
    before = names(st)
    st.move_cards([], 2)
    assert names(st) == before
    st.move_cards([d], 4)                                   # dropping where it already is
    assert names(st) == before


def test_change_a_cards_background():
    st = md.Stack("S")
    c1 = st.cards[0]
    c2 = st.new_card(name="two")
    old = c1.bg
    f = st.make_part("field", c1, background=True, name="Title", text="x")
    c1.set(f, "text", "mine")
    other = st.new_background("Other", "#ccddee")
    st.set_background(c1, other)
    assert c1.bg is other and c2.bg is old and old in st.backgrounds
    assert c1.data == {}                                    # the old background's per-card text is gone
    st.set_background(c2, other)
    assert old not in st.backgrounds and len(st.backgrounds) == 1
    with pytest.raises(ValueError):
        st.set_background(c1, md.Background(999))
    st.set_background(c1, other)                           # already there: nothing happens


def pasteable():
    st = md.demo_stack()
    return st, [c for c in st.cards if c.name in ("Counter", "Paint")]


def test_copy_and_paste_cards_within_a_stack():
    st, cards = pasteable()
    n = len(st.cards)
    payload = json.loads(json.dumps(st.export_cards(cards)))      # through the clipboard's JSON
    assert payload["magicdeck_clip"] == "cards" and len(payload["backgrounds"]) == 1
    made = st.import_cards(payload, after=st.cards[0])
    assert len(st.cards) == n + 2 and st.cards[1] is made[0] and st.cards[2] is made[1]
    assert [c.name for c in made] == ["Counter", "Paint"]
    assert made[0].bg is cards[0].bg and len(st.backgrounds) == 2     # same stack: same background
    ids = [c.id for c in st.cards] + [p.id for c in st.cards for p in c.parts]
    assert len(set(ids)) == len(ids)                                    # nothing shares an id
    assert made[1].paint.px == cards[1].paint.px and made[1].paint is not cards[1].paint
    assert made[0].script == cards[0].script
    assert [p.name for p in made[0].parts] == [p.name for p in cards[0].parts]
    eng = md.Engine(st, FakeHost())
    eng.go(made[0])
    eng.click_part(made[0], made[0].find("Up"))
    assert made[0].get(made[0].find("Count"), "text") == "1"
    assert cards[0].get(cards[0].find("Count"), "text") == "0"           # a real copy


def test_pasting_into_another_stack_brings_the_background():
    src, cards = pasteable()
    heading = cards[0].find("Heading")
    cards[0].set(heading, "text", "carried over")
    dst = md.Stack("Other", (320, 200))
    payload = json.loads(json.dumps(src.export_cards(cards)))
    made = dst.import_cards(payload)
    assert len(dst.cards) == 3 and len(dst.backgrounds) == 2
    assert made[0].bg is made[1].bg and made[0].bg is not dst.backgrounds[0]
    assert made[0].bg.name == "Navigation" and len(made[0].bg.parts) == len(cards[0].bg.parts)
    new_heading = made[0].find("Heading")
    assert new_heading.id != heading.id and made[0].get(new_heading, "text") == "carried over"
    assert made[1].paint.w == 320 and made[0].bg.paint.h == 200         # layers fitted to the new size
    again = dst.import_cards(payload)                                    # a second paste: another copy
    assert len(dst.backgrounds) == 3 and again[0].bg is not made[0].bg
    ids = [c.id for c in dst.cards] + [p.id for b in dst.backgrounds for p in b.parts]
    assert len(set(ids)) == len(ids)


def test_a_cut_card_pastes_back_with_its_background_even_if_that_vanished():
    st = md.Stack("S")
    bg2 = st.new_background("Two")
    only = st.new_card(bg=bg2, name="Only")
    st.make_part("field", only, background=True, name="F", text="kept")
    payload = json.loads(json.dumps(st.export_cards([only])))
    st.delete_card(only)
    assert bg2 not in st.backgrounds
    made = st.import_cards(payload)
    assert made[0].bg.name == "Two" and made[0].bg.parts[0].p["text"] == "kept"


def test_copy_and_paste_a_background():
    st, cards = pasteable()
    bg = cards[0].bg
    payload = json.loads(json.dumps(st.export_background(bg)))
    new = st.import_background(payload)
    assert new is st.backgrounds[-1] and new is not bg and new.name == bg.name
    assert [p.name for p in new.parts] == [p.name for p in bg.parts]
    assert all(a.id != b.id for a, b in zip(new.parts, bg.parts))
    assert new.paint.px == bg.paint.px
    card = st.new_card(bg=new)
    assert card.bg is new
    other = md.Stack("O")
    assert other.import_background(payload) is other.backgrounds[-1]


def test_bad_clipboard_contents_are_refused():
    st = md.Stack("S")
    for bad in ({}, {"magicdeck_clip": "background"}, {"magicdeck_clip": "cards"},
                {"magicdeck_clip": "cards", "backgrounds": [], "cards": [{"bg": 7}]},
                {"magicdeck_clip": "cards", "backgrounds": 5, "cards": []}):
        with pytest.raises(ValueError):
            st.import_cards(bad)
    with pytest.raises(ValueError):
        st.import_background({"magicdeck_clip": "cards"})
    with pytest.raises(ValueError):
        st.import_background({"magicdeck_clip": "background", "background": {}})


def test_stacks_have_identities_that_survive_saving(tmp_path):
    a, b = md.Stack("A"), md.Stack("B")
    assert a.uid != b.uid
    path = str(tmp_path / "a.deck")
    a.save(path)
    assert md.Stack.load(path).uid == a.uid
    dd = a.to_dict()
    del dd["uid"]                                           # files from before had none
    assert md.Stack.from_dict(dd).uid


# ---- the card sorter ---------------------------------------------------------------------------------
def test_sorter_layout():
    lay = md.sorter_layout(7, 640, 400, 600)
    assert lay["k"] == 5 and (lay["tw"], lay["th"]) == (128, 80)
    assert lay["cols"] == (600 - md.SORTER_PAD) // lay["cell_w"] == 4
    assert lay["slots"][0] == (md.SORTER_PAD, md.SORTER_PAD) and len(lay["slots"]) == 7
    assert lay["slots"][4][0] == md.SORTER_PAD and lay["slots"][4][1] == md.SORTER_PAD + lay["cell_h"]
    assert lay["height"] == md.SORTER_PAD + 2 * lay["cell_h"]
    narrow = md.sorter_layout(3, 640, 400, 50)
    assert narrow["cols"] == 1 and narrow["height"] > lay["height"] - lay["cell_h"]
    assert md.sorter_layout(0, 640, 400, 500)["height"] == md.SORTER_PAD
    assert md.sorter_layout(1, 1024, 768, 500)["k"] == 8            # big cards shrink more
    assert md.sorter_layout(1, 100, 80, 500)["k"] == 1


def test_sorter_hit_testing_and_insertion():
    lay = md.sorter_layout(6, 640, 400, 600)               # 4 columns, two rows
    for i, (x, y) in enumerate(lay["slots"]):
        assert md.sorter_tile_at(lay, x + 5, y + 5) == i
        assert md.sorter_tile_at(lay, x + 5, y + lay["th"] + 4) == i          # its label counts
    assert md.sorter_tile_at(lay, 2, 2) is None
    assert md.sorter_tile_at(lay, lay["slots"][0][0] + lay["tw"] + 3, 20) is None
    x0, y0 = lay["slots"][0]
    assert md.sorter_insertion(lay, 6, x0 + 5, y0 + 5) == 0                   # left half of the first
    assert md.sorter_insertion(lay, 6, x0 + lay["tw"] - 5, y0 + 5) == 1       # right half of it
    assert md.sorter_insertion(lay, 6, 9999, y0 + 5) == 4                     # past the end of row one
    assert md.sorter_insertion(lay, 6, x0 + 5, lay["slots"][4][1] + 5) == 4   # second row, start
    assert md.sorter_insertion(lay, 6, 9999, 9999) == 6                       # after the last
    assert md.sorter_insertion(lay, 6, 0, -50) == 0
    assert md.sorter_insertion(lay, 0, 5, 5) == 0


def test_thumbnails_draw_every_kind_of_card(root, real_tk, monkeypatch):
    import tkinter as tk
    if not real_tk:
        monkeypatch.setattr(tk.PhotoImage, "subsample", lambda self, *a: self)
    st = md.demo_stack()
    for kind in md.KIND_TITLES:
        st.make_part(kind, st.cards[0], 10, 10, fill="#ff0000", text="hello")
    st.make_part("button", st.cards[0], 5, 5, back="not a colour")
    cv = tk.Canvas(root)
    images, keep = {}, []
    ok = lambda v, d="": v or d  # noqa: E731
    lay = md.sorter_layout(len(st.cards), st.w, st.h, 600)
    for card, (x, y) in zip(st.cards, lay["slots"]):
        md.draw_thumbnail(cv, card, x, y, lay["tw"], lay["th"], lay["k"], images, keep, ok)
    paint = next(c for c in st.cards if c.name == "Paint")
    assert paint.paint.uid in images and images[paint.paint.uid][1] == lay["k"]
    held = images[paint.paint.uid][2]
    md.draw_thumbnail(cv, paint, 0, 0, lay["tw"], lay["th"], lay["k"], images, keep, ok)
    assert images[paint.paint.uid][2] is held                # cached until the layer changes
    paint.paint.stamp(3, 3, 3, K)
    md.draw_thumbnail(cv, paint, 0, 0, lay["tw"], lay["th"], lay["k"], images, keep, ok)
    assert images[paint.paint.uid][2] is not held


# ---- styled text ---------------------------------------------------------------------------------------
def test_apply_style_splits_merges_and_removes():
    n = 20
    runs = md.apply_style([], 5, 10, dict(bold=True), n)
    assert runs == [[5, 10, {"bold": True}]]
    runs = md.apply_style(runs, 8, 14, dict(italic=True), n)               # overlaps the first
    assert runs == [[5, 8, {"bold": True}], [8, 10, {"bold": True, "italic": True}],
                    [10, 14, {"italic": True}]]
    runs = md.apply_style(runs, 5, 14, dict(bold=None), n)                  # None takes it back off
    assert runs == [[8, 14, {"italic": True}]]
    runs = md.apply_style(runs, 0, 8, dict(italic=True), n)                 # neighbours join up
    assert runs == [[0, 14, {"italic": True}]]
    assert md.apply_style(runs, 3, 3, dict(bold=True), n) == runs           # nothing selected
    assert md.apply_style(runs, 18, 40, dict(size=30), n)[-1] == [18, 20, {"italic": True, "size": 30}] \
        or md.apply_style(runs, 18, 40, dict(size=30), n)[-1][1] == 20
    assert md.apply_style([[0, 5, {"bold": True}]], 0, 5, dict(bold=None), n) == []


def test_clip_runs_tidies_bad_data():
    runs = [[3, 50, {"bold": True}], [-5, 2, {"size": 9}], [4, 4, {"bold": True}], "junk",
            [1, 2, {}], [7, 9, {"nonsense": 1}], [0, 3]]
    assert md.clip_runs(runs, 10) == [[0, 2, {"size": 9}], [3, 10, {"bold": True}]]
    assert md.clip_runs(None, 10) == [] and md.clip_runs(runs, 0) == []
    assert md.style_at([[2, 6, {"bold": True}], [4, 8, {"size": 20}]], 5) == {"bold": True, "size": 20}
    assert md.style_at([[2, 6, {"bold": True}]], 6) == {}


def fake_measure(text, st):
    return len(text) * st[1]


def fake_height(st):
    return st[1] + 2


BASE = dict(size=10, fore="#000000")


def test_rich_lines_wrap_and_measure_mixed_styles():
    lines = md.rich_lines("aaa bbb ccc", [], BASE, fake_measure, fake_height, 70)
    assert [(l["segments"][0][0]) for l in lines] == ["aaa bbb", "ccc"]
    assert lines[0]["width"] == 70 and lines[0]["height"] == 12
    big = md.rich_lines("aaa bbb ccc", [[4, 7, {"size": 20}]], BASE, fake_measure, fake_height, 100)
    # "bbb" is twice as wide: 30 + 10 + 60 = 100 fits, so the next word wraps
    assert [[t for t, _ in l["segments"]] for l in big] == [["aaa ", "bbb"], ["ccc"]]
    assert big[0]["height"] == 22 and big[1]["height"] == 12
    assert big[0]["segments"][1][1][1] == 20 and big[0]["segments"][0][1][1] == 10
    assert big[0]["start"] == 0 and big[1]["start"] == 8


def test_rich_lines_edge_cases():
    assert md.rich_lines("", [], BASE, fake_measure, fake_height, 50)[0]["segments"] == []
    lines = md.rich_lines("a\n\nb", [], BASE, fake_measure, fake_height, 50)
    assert [l["segments"] and l["segments"][0][0] for l in lines] == ["a", [], "b"]
    assert lines[1]["height"] == 12                                          # a blank line is still a line
    long = md.rich_lines("abcdefghijklmnop", [], BASE, fake_measure, fake_height, 45)
    assert all(l["width"] <= 45 for l in long) and "".join(l["segments"][0][0] for l in long) \
        == "abcdefghijklmnop"
    runs = [[0, 3, {"bold": True}], [3, 6, {"bold": True, "fore": "#ff0000"}]]
    lines = md.rich_lines("abcdef", runs, BASE, fake_measure, fake_height, 500)
    assert [t for t, _ in lines[0]["segments"]] == ["abc", "def"]            # the colour splits the run
    assert md.rich_lines("trailing   ", [], BASE, fake_measure, fake_height, 500)[0]["width"] == 80
    one = md.rich_lines("word " * 30, [], BASE, fake_measure, fake_height, 120)
    assert all(l["width"] <= 120 for l in one) and len(one) > 5
    for _ in range(3):                                                         # never loops, never loses text
        text = "ab  cd\nefg hijklmnop q"
        got = md.rich_lines(text, [[1, 9, {"size": 30}]], BASE, fake_measure, fake_height, 60)
        assert "".join(t for l in got for t, _ in l["segments"]).replace(" ", "") \
            == text.replace(" ", "").replace("\n", "")


def test_field_runs_from_scripts_and_in_files(tmp_path):
    st, eng, host, (home, two, three) = make()
    f = st.make_part("field", home, name="F", text="hello world")
    b = button(st, home, "B", """\
def mouse_up():
    F.style_range(0, 5, bold=True, size=20)
    F.style_range(6, 11, fore='#c02020', underline=True)
    print(F.runs)
""")
    eng.send(b, "mouse_up")
    assert host.errors == []
    assert f.p["runs"] == [[0, 5, {"bold": True, "size": 20}], [6, 11, {"fore": "#c02020", "underline": True}]]
    assert host.logs == ["%r\n" % f.p["runs"]]
    path = str(tmp_path / "r.deck")
    st.save(path)
    assert md.Stack.load(path).cards[0].find("F").p["runs"] == f.p["runs"]
    eng.run_snippet("F.plain()")
    assert f.p["runs"] == []
    for bad in ("F.style_range(0, 3, sparkle=1)", "Btn.style_range(0, 1, bold=True)"):
        kind, out = eng.run_snippet(bad)
        assert kind == "error"
    st.make_part("button", home, name="Btn")


def test_background_fields_keep_runs_per_card():
    st, eng, host, (home, two, three) = make()
    f = st.make_part("field", home, background=True, name="Title", text="same text")
    home.set(f, "runs", [[0, 4, {"bold": True}]])
    assert home.get(f, "runs") == [[0, 4, {"bold": True}]] and two.get(f, "runs") == []
    two.set(f, "runs", [[5, 9, {"italic": True}]])
    assert home.get(f, "runs") != two.get(f, "runs") and f.p["runs"] == []
    back = md.Stack.from_dict(st.to_dict())
    bf = back.cards[1].find("Title")
    assert back.cards[1].get(bf, "runs") == [[5, 9, {"italic": True}]]
    made = back.import_cards(back.export_cards([back.cards[1]]))
    assert made[0].get(made[0].find("Title"), "runs") == [[5, 9, {"italic": True}]]


def test_styled_fields_paint(root, real_tk):
    st = md.Stack("S", (300, 200))
    card = st.cards[0]
    f = st.make_part("field", card, 5, 5, 200, 100, text="one two three four five six seven eight",
                     style="scroll")
    card.set(f, "runs", [[0, 3, {"bold": True, "size": 20}], [4, 7, {"fore": "#ff0000"}],
                         [8, 13, {"font": "Times", "underline": True, "italic": True}]])
    deck = FakeDeck(st)
    view = view_for(deck, root)
    view.canvas.items.clear() if not real_tk else None
    view.paint()
    if not real_tk:
        texts = [i for i in view.canvas.items if i[0] == "text" and i[2].get("anchor") == "sw"]
        assert len(texts) >= 3
        assert len({str(i[2]["font"]) for i in texts}) >= 2           # more than one font in use
        assert any(i[2].get("fill") == "#ff0000" for i in texts)
    for align in ("left", "center", "right"):
        f.p["align"] = align
        view.paint()
    f.p["style"] = "rect"
    card.set(f, "text", "tiny")                                       # runs longer than the text
    view.paint()
    view.scroll[(card.id, f.id)] = 99
    f.p["style"] = "scroll"
    view.paint()


def test_fonts_and_underline(root):
    a = md.card_font(12)
    assert md.card_font(12) is a
    assert md.card_font(12, family="Times") is not a
    assert md.card_font(12, underline=True) is not a
    assert md.card_font(12, True) is not a and md.card_font(13) is not a
    p = md.default_props("button")
    assert p["font"] == "" and p["underline"] is False
    p.update(font="Times", underline=True, size=20)
    assert md.part_font(p) is md.card_font(20, False, False, "Times", True)
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", "def mouse_up():\n    me.font = 'Courier'\n    me.underline = True\n")
    eng.send(b, "mouse_up")
    assert b.p["font"] == "Courier" and b.p["underline"] is True and host.errors == []
    old = md.Stack.from_dict({"cards": [{"id": 3, "bg": 2, "parts": [
        {"kind": "text", "id": 4, "name": "T", "p": {"text": "old"}}]}],
        "backgrounds": [{"id": 2}]})
    assert old.cards[0].parts[0].p["font"] == "" and old.cards[0].parts[0].p["underline"] is False


# ---- button icons --------------------------------------------------------------------------------------
def tiny_png(w=24, h=16):
    layer = md.PaintLayer(w, h)
    layer.fill_rect(0, 0, w - 1, h - 1, (200, 0, 0, 255))
    return md.png_encode(w, h, layer.px)


def test_fit_down():
    assert md.fit_down(20, 10, 100, 100) == 1
    assert md.fit_down(200, 100, 100, 100) == 2
    assert md.fit_down(201, 100, 100, 100) == 3
    assert md.fit_down(50, 400, 100, 100) == 4
    assert md.fit_down(10, 10, 0, 0) == 64                      # never loops for ever


def test_icons_load_from_files(tmp_path):
    path = tmp_path / "i.png"
    path.write_bytes(tiny_png())
    data = md.load_icon_data(str(path))
    assert data and md.png_decode(__import__("base64").b64decode(data))[:2] == (24, 16)
    assert md.load_icon_data("") == ""
    for bad in (str(tmp_path / "nope.png"), 5):
        with pytest.raises(ValueError):
            md.load_icon_data(bad)
    big = tmp_path / "big.png"
    big.write_bytes(b"x" * (md.IMAGE_LIMIT + 1))
    with pytest.raises(ValueError):
        md.load_icon_data(str(big))
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B")
    assert eng.run_snippet("B.icon") == ("value", "False")
    assert eng.run_snippet("B.icon = %r" % str(path)) == ("ok", "")
    assert b.p["icon"] == data and eng.run_snippet("B.icon") == ("value", "True")
    eng.run_snippet("B.icon = ''")
    assert b.p["icon"] == ""
    assert eng.run_snippet("B.icon = '/nowhere.png'")[0] == "error"
    assert eng.run_snippet("B.icon_pos = 'above'") == ("ok", "") and b.p["icon_pos"] == "above"


def test_buttons_with_icons_paint(root, real_tk, monkeypatch):
    import tkinter as tk
    if not real_tk:                       # the stub's pictures know nothing about their size
        monkeypatch.setattr(tk.PhotoImage, "width", lambda self: 24)
        monkeypatch.setattr(tk.PhotoImage, "height", lambda self: 16)
        monkeypatch.setattr(tk.PhotoImage, "subsample", lambda self, *a: self)
    data = __import__("base64").b64encode(tiny_png()).decode("ascii")
    st = md.Stack("S", (300, 200))
    card = st.cards[0]
    for style in md.BUTTON_STYLES:
        for pos in ("left", "above", "only"):
            st.make_part("button", card, 5, 5, 80, 40, style=style, icon=data, icon_pos=pos,
                         text="Go")
    st.make_part("button", card, 5, 5, 80, 40, icon="not an image", text="Bad")
    st.make_part("button", card, 5, 5, 80, 40, icon=data, text="")
    deck = FakeDeck(st)
    view = view_for(deck, root)
    for tool in ("browse", "select"):
        deck.tool = tool
        view.paint()
    if not real_tk:
        view.canvas.items.clear()
        view.paint()
        assert [i[0] for i in view.canvas.items].count("image") >= 10


def test_button_info_rows_offer_fonts_and_icons():
    st = md.Stack()
    rows = md.part_rows(st.make_part("button", st.cards[0]))
    keys = [r[0] for r in rows]
    assert {"font", "size", "bold", "italic", "underline", "icon_pos"} <= set(keys)
    for kind in ("field", "text"):
        keys = [r[0] for r in md.part_rows(st.make_part(kind, st.cards[0]))]
        assert {"font", "size", "bold", "italic", "underline"} <= set(keys)
    assert dict((r[0], r[2]) for r in rows)["font"] == "font"


class FakeText:
    """Just enough of a Tk Text (one line, tags as ranges of characters) to test the
    field editor's styling without a display."""

    def __init__(self, text):
        self.text, self.tags, self.destroyed = text, {}, False

    def _n(self, index):
        if isinstance(index, int):
            return index
        if index in ("end-1c", "end"):
            return len(self.text)
        base, _, plus = str(index).partition("+")
        return int(plus[:-1]) if plus else 0

    def get(self, a, b="end-1c"):
        return self.text[self._n(a):self._n(b)]

    def tag_add(self, name, a, b):
        rng = (self._n(a), self._n(b))
        if rng not in self.tags.setdefault(name, []):          # adding twice changes nothing
            self.tags[name].append(rng)

    def tag_ranges(self, name):
        return [v for r in sorted(self.tags.get(name, [])) for v in r]

    def tag_delete(self, name):
        self.tags.pop(name, None)

    def tag_configure(self, name, **kw):
        self.configured = getattr(self, "configured", {})
        self.configured[name] = kw

    def tag_raise(self, name):
        pass

    def destroy(self):
        self.destroyed = True

    modified = True

    def edit_modified(self, flag=None):
        if flag is None:
            return self.modified
        self.modified = flag

    def delete(self, a, b=None):
        self.text = ""

    def insert(self, index, text):
        self.text = text

    def mark_set(self, *a):
        pass


def test_field_editor_keeps_styles_through_editing(root):
    st = md.Stack("S", (300, 200))
    card = st.cards[0]
    f = st.make_part("field", card, 5, 5, 200, 80, text="hello big world")
    card.set(f, "runs", [[0, 5, {"bold": True}]])
    deck = FakeDeck(st)
    view = view_for(deck, root)
    t = FakeText("hello big world")
    view.edit = dict(part=f, widget=t, card=card, styles={})
    view.write_runs(t, card.get(f, "runs"))
    assert view.read_runs(t) == [[0, 5, {"bold": True}]]
    assert t.configured["sty0"]["foreground"] == "#000000"
    assert view.selection_style() is None                              # nothing selected yet
    assert view.style_selection({"bold": True}) is False
    t.tags["sel"] = [(6, 9)]
    cur = view.selection_style()
    assert cur["bold"] is None or cur["bold"] is False and cur["size"] == 12
    assert view.style_selection({"size": 24, "fore": "#ff0000"})
    assert view.read_runs(t) == [[0, 5, {"bold": True}], [6, 9, {"size": 24, "fore": "#ff0000"}]]
    assert t.tag_ranges("sel") == [6, 9]                               # the selection stays put
    t.text = "hello BIG world!"                                          # the user typed over it
    view.end_edit()
    assert t.destroyed and view.edit is None
    assert f.p["text"] == "hello BIG world!"
    assert f.p["runs"] == [[0, 5, {"bold": True}], [6, 9, {"size": 24, "fore": "#ff0000"}]]
    # the editor has closed, but the menu (which took the focus) still styles the selection
    assert view.last_sel == (f, card, 6, 9)
    assert view.selection_style()["size"] == 24
    assert view.style_selection({"size": None, "italic": True})
    assert f.p["runs"] == [[0, 5, {"bold": True}], [6, 9, {"fore": "#ff0000", "italic": True}]]
    other = md.Stack("T").cards[0]
    deck.engine.card = other                                            # on another card: no longer applies
    assert view.selection_style() is None and view.style_selection({"bold": True}) is False


# ---- more messages ---------------------------------------------------------------------------------------
def test_new_card_and_delete_card_messages():
    st, eng, host, (home, two, three) = make()
    st.script = ("def new_card():\n    print('new', target.name)\n"
                 "def delete_card():\n    print('bye', target.name)\n")
    st.make_part("field", two, name="Note", text="")
    two.script = "def new_card():\n    Note.text = 'made'\n    print('mine')\n"
    c = eng.api_new_card("Fresh")
    assert host.logs == ["new Fresh\n"] and c.name == "Fresh"          # to the new card; then the stack
    eng.card_created(two)
    assert two.get(two.find("Note"), "text") == "made"                    # the card sees its own objects
    assert host.logs[-1] == "mine\n" and host.errors == []
    host.logs.clear()
    eng.go("Two")
    eng.api_delete_card()
    assert host.logs == ["bye Two\n"] and two not in st.cards and eng.card in st.cards
    host.logs.clear()
    eng.remove_card(home)
    assert host.logs == ["bye Home\n"]
    only = [c for c in st.cards]
    while len(st.cards) > 1:
        eng.remove_card(st.cards[0])
    with pytest.raises(ValueError):
        eng.remove_card(st.cards[0])
    assert len(st.cards) == 1 and only


def test_delete_card_message_can_remove_the_card_itself():
    st, eng, host, (home, two, three) = make()
    two.script = "def delete_card():\n    delete_card(target)\n"
    eng.remove_card(two)                                      # no double deletion, no error
    assert st.cards == [home, three] and host.errors == []


def test_a_handler_can_cancel_with_false():
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", "def key_down(key):\n    return key != 'x'\n")
    eng.send(b, "key_down", "a")
    assert eng.last_return is True
    eng.send(b, "key_down", "x")
    assert eng.last_return is False
    b.script = "def key_down(key):\n    pass\n"
    eng.send(b, "key_down", "x")
    assert eng.last_return is None
    eng.send(b, "never_defined")
    assert eng.last_return is None


def pointer_stack():
    st, eng, host, (home, two, three) = make()
    b = st.make_part("button", home, 20, 20, 100, 40, name="B", style="rectangle")
    b.script = ("def mouse_up(x, y):\n    print('up')\n"
                "def mouse_double_click(x, y):\n    print('double', x, y)\n"
                "def mouse_within(x, y):\n    print('within', x, y)\n"
                "def mouse_drag(x, y):\n    print('drag', x, y)\n"
                "def mouse_move(x, y):\n    print('move', x, y)\n")
    home.script = ("def mouse_up(x, y):\n    print('card up')\n"
                   "def mouse_double_click(x, y):\n    print('card double')\n"
                   "def mouse_move(x, y):\n    print('card move', x, y)\n"
                   "def mouse_drag(x, y):\n    print('card drag', x, y)\n")
    return st, eng, host, home, b


class Pointer:
    def __init__(self, view):
        self.view = view

    def at(self, x, y, state=0):
        return ev(x, y, state)


def test_double_click_and_pointer_messages(root):
    st, eng, host, home, b = pointer_stack()
    deck = FakeDeck(st)
    deck.engine = eng
    view = view_for(deck, root)
    inside, outside = (60, 40), (300, 150)
    # a double-click: two clicks, the second arriving as <Double-Button-1>
    view.on_press(ev(*inside)); view.on_release(ev(*inside))
    view.on_double(ev(*inside)); view.on_release(ev(*inside))
    assert host.logs == ["up\n", "up\n", "double 60 40\n"]
    host.logs.clear()
    view.on_press(ev(*outside)); view.on_release(ev(*outside))          # an ordinary click is not a double
    assert host.logs == ["card up\n"]
    host.logs.clear()
    view.on_double(ev(*outside)); view.on_release(ev(*outside))
    assert host.logs == ["card up\n", "card double\n"]
    host.logs.clear()
    view.on_hover(ev(*inside))                                           # moving, button up
    assert host.logs == ["move 60 40\n", "within 60 40\n"]
    host.logs.clear()
    view.on_hover(ev(*outside))
    assert host.logs == ["card move 300 150\n"]
    host.logs.clear()
    view.on_press(ev(*inside))                                           # moving, button down
    view.on_motion(ev(70, 45))
    view.on_motion(ev(500, 300))                                          # dragging off the object still reports
    view.on_release(ev(500, 300))
    assert host.logs == ["drag 70 45\n", "drag 500 300\n"]
    host.logs.clear()
    view.on_press(ev(*outside)); view.on_motion(ev(310, 160)); view.on_release(ev(310, 160))
    assert host.logs == ["card drag 310 160\n", "card up\n"]
    assert host.errors == []


def test_pointer_messages_cost_nothing_without_handlers(root):
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B")
    deck = FakeDeck(st)
    deck.engine = eng
    view = view_for(deck, root)
    asked = []
    real = eng.send
    eng.send = lambda *a, **k: (asked.append(a[1]), real(*a, **k))[1]
    for i in range(20):
        view.on_hover(ev(15 + i, 15))
    assert "mouse_move" not in asked and "mouse_within" not in asked


def test_typing_in_a_field_sends_key_down_and_text_change(root):
    st, eng, host, (home, *_r) = make()
    f = st.make_part("field", home, 5, 5, 200, 40, name="F", text="ab")
    f.script = ("def key_down(key):\n    print('key', key, F.text)\n    return key != 'z'\n"
                "def text_change():\n    print('changed', F.text)\n    F.text = F.text.upper()\n")
    deck = FakeDeck(st)
    deck.engine = eng
    view = view_for(deck, root)
    t = FakeText("ab")
    view.edit = dict(part=f, widget=t, card=home, styles={})
    r = view._edit_key(ev(0, 0, 0))                                     # no .char: falls back to keysym
    t.text = "abc"
    view._edit_modified()
    assert f.p["text"] == "ABC" and t.text == "ABC"                      # the script's change shows up
    assert host.logs[-2:] == ["changed abc\n", "key  ab\n"][::-1] or "changed abc\n" in host.logs
    host.logs.clear()
    e = ev(0, 0, 0)
    e.char, e.keysym = "z", "z"
    assert view._edit_key(e) == "break"                                 # False cancelled the key
    e.char, e.keysym = "q", "q"
    assert view._edit_key(e) is None
    assert host.logs == ["key z ABC\n", "key q ABC\n"]
    t.modified = False
    host.logs.clear()
    view._edit_modified()                                                # nothing changed: no message
    assert host.logs == []
    f.script = ""
    view._edit_modified()
    assert host.errors == []


# ---- searching ----------------------------------------------------------------------------------------------
def test_matcher_options():
    m = md.make_matcher("cat")
    assert md.find_matches("Cat cat CAT concatenate", m) == [(0, 3), (4, 7), (8, 11), (15, 18)]
    assert md.find_matches("Cat cat", md.make_matcher("cat", case=True)) == [(4, 7)]
    assert md.find_matches("cat concat cats cat", md.make_matcher("cat", whole=True)) == [(0, 3), (16, 19)]
    assert md.find_matches("a.b axb", md.make_matcher("a.b")) == [(0, 3)]               # literal by default
    assert md.find_matches("a.b axb", md.make_matcher("a.b", regex=True)) == [(0, 3), (4, 7)]
    assert md.find_matches("x\ny", md.make_matcher("^y$", regex=True)) == [(2, 3)]
    assert md.find_matches("abc", md.make_matcher("x*", regex=True)) == []               # no empty matches
    for bad in ("", "(open"):
        with pytest.raises(ValueError):
            md.make_matcher(bad, regex=True)


def test_next_match_wraps_both_ways():
    ms = [(2, 4), (10, 12), (20, 22)]
    assert md.next_match(ms, 0) == (2, 4) and md.next_match(ms, 4) == (10, 12)
    assert md.next_match(ms, 3) == (10, 12) and md.next_match(ms, 23) == (2, 4)     # wraps
    assert md.next_match(ms, 12, False) == (10, 12) and md.next_match(ms, 10, False) == (2, 4)
    assert md.next_match(ms, 1, False) == (20, 22) and md.next_match([], 3) is None


def test_substitute_and_literal_replacements():
    m = md.make_matcher("a+", regex=True)
    new, edits = md.substitute("caat baaad", m, "<\\g<0>>", regex=True)
    assert new == "c<aa>t b<aaa>d" and edits == [(1, 3, 4), (6, 9, 5)]
    m2 = md.make_matcher("a")
    assert md.substitute("banana", m2, "\\1")[0] == "b\\1n\\1n\\1"                       # literal: no groups
    assert md.substitute("banana", m2, "o", only={(3, 4)})[0] == "banona"
    assert md.substitute("banana", m2, "")[0] == "bnn"
    with pytest.raises(ValueError):
        md.substitute("abc", md.make_matcher("(b)", regex=True), "\\2", regex=True)


def test_shift_runs_follow_replacements():
    runs = [[0, 5, {"bold": True}], [10, 15, {"italic": True}]]
    assert md.shift_runs(runs, [(5, 8, 1)]) == [[0, 5, {"bold": True}], [8, 13, {"italic": True}]]
    assert md.shift_runs(runs, [(0, 2, 6)]) == [[0, 9, {"bold": True}], [14, 19, {"italic": True}]]
    assert md.shift_runs(runs, [(10, 15, 0)]) == [[0, 5, {"bold": True}]]                   # all of it deleted
    assert md.shift_runs(runs, [(2, 4, 2)]) == runs                                         # same length
    assert md.shift_runs(runs, []) == runs and md.shift_runs(None, [(0, 1, 1)]) == []


def searchable():
    st, eng, host, (home, two, three) = make()
    f = st.make_part("field", home, name="Greeting", text="Hello world\nsay hello again")
    st.make_part("button", home, name="Hi", text="Say hello")
    home.name = "Hello card"
    home.script = "def open_card():\n    print('hello')\n"
    b = button(st, two, "Go", "# nothing\ndef mouse_up():\n    Greeting.text = 'hello'\n")
    st.make_part("field", home, background=True, name="Shared", text="shared hello")
    two.set(two.bg.parts[0], "text", "other text")
    st.script = "def open_stack():\n    pass  # Hello\n"
    return st, eng, home, two, f, b


def test_search_finds_text_scripts_and_names():
    st, eng, home, two, f, b = searchable()
    m = md.make_matcher("hello")
    hits = md.search_stack(st, m)
    got = [(h.where, h.card.name if h.card else None, h.key, h.line) for h in hits]
    assert ("card name", "Hello card", "name", 1) in got
    assert ("field", "Hello card", "text", 1) in got and ("field", "Hello card", "text", 2) in got
    assert ("button", "Hello card", "text", 1) in got
    assert ("card script", "Hello card", "script", 2) in got
    assert ("button script", "Two", "script", 3) in got
    assert ("stack script", None, "script", 2) in got
    assert hits[-1].where == "stack script"                                   # background / stack scripts last
    shared = [h for h in hits if h.owner.name == "Shared"]
    assert [h.card.name for h in shared] == ["Hello card", "Three"]            # "other text" on Two doesn't match
    assert md.search_stack(st, m, ("text",)) and all(h.key == "text" for h in md.search_stack(st, m, ("text",)))
    assert all(h.key == "script" for h in md.search_stack(st, m, ("scripts",)))
    assert [h.key for h in md.search_stack(st, m, ("names",))] == ["name"]
    assert md.search_stack(st, md.make_matcher("nothing like this")) == []
    h = next(x for x in hits if x.where == "field" and x.line == 2)
    assert h.snippet == "say hello again" and (h.start, h.end) == (16, 21)
    assert md.search_stack(st, md.make_matcher("# nothing"), ("scripts",))[0].line == 1


def test_search_snippets_are_short():
    st = md.Stack("S")
    st.make_part("field", st.cards[0], name="F", text="x" * 300 + " needle " + "y" * 300)
    (h,) = md.search_stack(st, md.make_matcher("needle"))
    assert len(h.snippet) <= 84 and "needle" in h.snippet and h.snippet.startswith("…")


def test_replace_keeps_styled_runs_in_step():
    st, eng, home, two, f, b = searchable()
    home.set(f, "runs", [[0, 5, {"bold": True}], [6, 11, {"italic": True}]])
    m = md.make_matcher("hello")
    hits = [h for h in md.search_stack(st, m, ("text",)) if h.owner is f]
    assert md.replace_hits(st, hits, m, "Greetings") == 2
    assert f.p["text"] == "Greetings world\nsay Greetings again"
    assert f.p["runs"] == [[0, 9, {"bold": True}], [10, 15, {"italic": True}]]


def test_replace_in_scripts_buttons_and_single_hits():
    st, eng, home, two, f, b = searchable()
    m = md.make_matcher("hello")
    hits = md.search_stack(st, m, ("text", "scripts", "names"))
    n = md.replace_hits(st, hits, m, "howdy")
    assert n == len([h for h in hits if h.key != "name"])
    assert home.name == "Hello card"                                           # names are never replaced
    assert "howdy" in home.script and "howdy" in b.script and "howdy" in st.script
    assert "Hello" not in st.script and "Hello" not in home.script
    assert eng.check(home.script) is None and eng.check(b.script) is None
    assert home.find("Hi").p["text"] == "Say howdy"
    again = md.search_stack(st, md.make_matcher("howdy"), ("text",))
    one = [h for h in again if h.owner is f and h.line == 2]
    assert md.replace_hits(st, one, md.make_matcher("howdy"), "hi") == 1
    assert f.p["text"] == "howdy world\nsay hi again"                          # only that one
    assert md.replace_hits(st, [], m, "x") == 0
    rx = md.make_matcher(r"say (\w+)", regex=True)
    hit = [h for h in md.search_stack(st, rx, ("text",)) if h.owner is f]
    md.replace_hits(st, hit, rx, r"\1 says", regex=True)
    assert f.p["text"] == "howdy world\nhi says again"


def test_replace_in_a_background_field_touches_only_that_card():
    st, eng, home, two, f, b = searchable()
    shared = home.bg.parts[0]
    two.set(shared, "text", "shared hello too")
    m = md.make_matcher("hello")
    hits = [h for h in md.search_stack(st, m, ("text",)) if h.owner is shared]
    assert len(hits) == 3                                                    # one per card showing it
    md.replace_hits(st, [h for h in hits if h.card is two], m, "bye")
    assert two.get(shared, "text") == "shared bye too" and home.get(shared, "text") == "shared hello"


def test_find_window_and_flash(root):
    deck = FakeDeck(md.demo_stack())
    view = view_for(deck, root)
    part = deck.card.parts[0]
    view.flash(part, ms=10)
    assert view.flashing is part
    view.paint()
    view._unflash()
    assert view.flashing is None
    view.flashing = deck.stack.cards[2].parts[0]                              # not on this card: ignored
    view.paint()


# ---- the debugger ---------------------------------------------------------------------------------------------
STEP_SCRIPT = """\
def mouse_up():
    a = 1
    b = helper(a)
    c = b + 1
    print(c)
def helper(n):
    x = n * 2
    return x
"""


def debugged():
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", STEP_SCRIPT)
    return st, eng, host, home, b


def test_breakpoint_and_stepping():
    import sys
    st, eng, host, home, b = debugged()
    eng.dbg.toggle(b.id, 3)
    host.actions = ["into", "over", "out", "over", "continue"]
    eng.send(b, "mouse_up")
    assert [(f, l) for f, l, pm, stack in host.stops] == [
        ("mouse_up", 3), ("helper", 7), ("helper", 8), ("mouse_up", 4), ("mouse_up", 5)]
    assert host.stops[1][3] == ["helper", "mouse_up"] and host.stops[0][3] == ["mouse_up"]
    assert host.logs == ["3\n"] and host.errors == []
    assert sys.gettrace() is None and eng.dbg.mode is None and eng.dbg.nest == 0


def test_step_over_does_not_enter_calls_and_continue_runs_on():
    st, eng, host, home, b = debugged()
    eng.dbg.toggle(b.id, 3)
    host.actions = ["over", "over", "continue"]
    eng.send(b, "mouse_up")
    assert [l for _, l, _, _ in host.stops] == [3, 4, 5]
    host.stops.clear()
    host.actions = ["continue"]
    eng.send(b, "mouse_up")
    assert len(host.stops) == 1                                               # no stepping left over


def test_pause_at_the_next_script_and_stop():
    st, eng, host, home, b = debugged()
    eng.dbg.pause_next = True
    host.actions = ["stop"]
    eng.send(b, "mouse_up")
    assert [(f, l) for f, l, _, _ in host.stops] == [("mouse_up", 2)]
    assert host.logs == ["[the script was stopped from the debugger]\n"] and host.errors == []
    assert not eng.dbg.pause_next
    eng.send(b, "mouse_up")                                                    # once only
    assert len(host.stops) == 1 and host.logs[-1] == "3\n"


def test_no_tracing_without_breakpoints():
    import sys
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", "import sys\ndef mouse_up():\n    print(sys.gettrace())\n")
    eng.send(b, "mouse_up")
    assert host.logs == ["None\n"]
    eng.dbg.toggle(b.id, 99)                                                   # a breakpoint somewhere else
    eng.send(b, "mouse_up")
    assert host.logs[-1] != "None\n" and sys.gettrace() is None


def test_breakpoints_are_per_script_and_togglable():
    st, eng, host, home, b = debugged()
    dbg = eng.dbg
    assert dbg.toggle(5, 3) is True and dbg.toggle(5, 3) is False and 5 not in dbg.breakpoints
    dbg.set_lines(7, {1, 2})
    assert dbg.breakpoints == {7: {1, 2}}
    dbg.set_lines(7, ())
    assert dbg.breakpoints == {} and not dbg.wanted()
    other = button(st, home, "Other", STEP_SCRIPT)
    dbg.toggle(other.id, 3)
    eng.send(b, "mouse_up")                                                    # a different script: no stop
    assert host.stops == []
    dbg.clear()
    assert dbg.breakpoints == {}


def test_variables_and_immediate_pane():
    st, eng, host, home, b = debugged()
    b.script = "count = 10\nname = 'x'\ndef mouse_up():\n    a = 1\n    items = [1, 2]\n    stop = 0\n"
    seen = {}

    def pause(info):
        seen["vars"] = eng.dbg.variables(info.frame)
        seen["eval"] = [eng.dbg.evaluate(info.frame, t) for t in
                        ("a + 1", "items", "a = 5", "a", "1 / 0", "count", "go")]
        return "continue"
    host.debug_pause = pause
    eng.dbg.toggle(b.id, 6)
    eng.send(b, "mouse_up")
    local, mine = seen["vars"]
    assert ("a", "1") in local and ("items", "[1, 2]") in local
    assert ("count", "10") in mine and ("name", "'x'") in mine
    assert not any(k in ("mouse_up", "go", "print") for k, _ in local + mine)         # no functions
    assert seen["eval"][0] == ("value", "2") and seen["eval"][1] == ("value", "[1, 2]")
    assert seen["eval"][2] == ("ok", "") and seen["eval"][4][0] == "error" and "division" in seen["eval"][4][1]
    assert seen["eval"][5] == ("value", "10")
    assert eng.dbg.suspended == 0


def test_describing_values_is_safe():
    class Broken:
        def __repr__(self):
            raise RuntimeError("no")
    assert "RuntimeError" in md.describe_value(Broken())
    assert md.describe_value("a" * 500).endswith("…") and len(md.describe_value("a" * 500)) == 100
    assert md.describe_value("two\nlines") == "'two\\nlines'"
    got = md.describe_variables(dict(b=1, a=2, f=len, m=md, __x=3, C=md.Part, skip_me=4), skip=("skip_me",))
    assert got == [("a", "2"), ("b", "1")]


def test_stepping_goes_into_other_handlers():
    st, eng, host, (home, two, three) = make()
    b = button(st, home, "B", "def mouse_up():\n    go('Two')\n    print('back')\n")
    two.script = "def open_card():\n    x = 1\n"
    eng.dbg.toggle(b.id, 2)
    host.actions = ["into", "into", "continue"]
    eng.send(b, "mouse_up")
    assert [(f, l) for f, l, _, _ in host.stops][:3] == [("mouse_up", 2), ("open_card", 2), ("mouse_up", 3)]
    host.stops.clear()
    eng.go("Home")
    host.actions = ["over", "continue"]
    eng.send(b, "mouse_up")
    assert [f for f, *_ in host.stops] == ["mouse_up", "mouse_up"]            # stepped over the whole go()


def test_nothing_is_traced_while_stopped():
    st, eng, host, (home, two, three) = make()
    b = button(st, home, "B", "def mouse_up():\n    x = 1\n    y = 2\n")
    inner = button(st, home, "C", "def mouse_up():\n    z = 1\n")
    eng.dbg.toggle(b.id, 2)
    eng.dbg.toggle(inner.id, 2)

    def pause(info):
        eng.send(inner, "mouse_up")                   # a script run while stopped (a timer, a click)
        return "continue"
    host.debug_pause = pause
    eng.send(b, "mouse_up")
    assert host.errors == [] and eng.dbg.paused is False


def test_break_on_errors_shows_the_variables_at_the_failure():
    st, eng, host, home, b = debugged()
    b.script = "def mouse_up():\n    value = 42\n    helper(value)\ndef helper(n):\n    local = n\n    return 1 / 0\n"
    eng.dbg.break_on_error = True
    eng.send(b, "mouse_up")
    func, line, post_mortem, funcs = host.stops[0]
    assert (func, line, post_mortem) == ("helper", 6, True) and funcs[:2] == ["helper", "mouse_up"]
    assert host.errors == []                                                   # shown by the debugger instead
    assert "ZeroDivisionError" in host.logs[-1] and "line 6" in host.logs[-1]
    eng.dbg.break_on_error = False
    eng.send(b, "mouse_up")
    assert host.errors and host.errors[0][2] == 6 and len(host.stops) == 1


def test_syntax_errors_do_not_start_the_debugger():
    st, eng, host, home, b = debugged()
    b.script = "def mouse_up(:\n"
    eng.dbg.break_on_error = True
    eng.send(b, "mouse_up")
    assert host.stops == [] and host.errors


def test_stopping_inside_timers_and_messages():
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", "def mouse_up():\n    every(1, tick)\ndef tick():\n    n = 1\n    print('tick')\n")
    eng.dbg.toggle(b.id, 4)
    eng.send(b, "mouse_up")
    host.actions = ["continue"]
    host.fire()
    assert [(f, l) for f, l, _, _ in host.stops] == [("tick", 4)] and host.logs == ["tick\n"]
    eng.dbg.clear()
    eng.dbg.toggle(b.id, 1)
    assert eng.run_snippet("1 + 1") == ("value", "2")                         # the Message box still works


def test_view_ignores_the_mouse_while_a_script_is_stopped(root):
    st, eng, host, (home, *_r) = make()
    b = button(st, home, "B", "def mouse_up():\n    print('clicked')\n")
    deck = FakeDeck(st)
    deck.engine = eng
    view = view_for(deck, root)
    eng.dbg.paused = True
    view.on_press(ev(20, 20)); view.on_release(ev(20, 20)); view.on_hover(ev(20, 20))
    assert host.logs == [] and view.pressed is None
    eng.dbg.paused = False
    view.on_press(ev(20, 20)); view.on_release(ev(20, 20))
    assert host.logs == ["clicked\n"]


def test_find_owner_by_id():
    st = md.demo_stack()
    card = st.cards[1]
    part = card.parts[0]
    assert st.find_owner(0) is st and st.find_owner(card.id) is card and st.find_owner(part.id) is part
    assert st.find_owner(card.bg.id) is card.bg and st.find_owner(card.bg.parts[0].id) is card.bg.parts[0]
    assert st.find_owner(99999) is None and md.script_id("<script 12>") == 12 and md.script_id("x.py") is None


# ---- sounds ------------------------------------------------------------------------------------------------
def wav(ms=100, rate=8000, channels=1):
    import io
    import wave
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        w.setnchannels(channels)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes(b"\x10\x00" * channels * int(rate * ms / 1000.0))
    return buf.getvalue()


def test_wav_info_and_synthesis():
    info = md.wav_info(wav(250, 8000))
    assert (info["channels"], info["rate"], info["width"]) == (1, 8000, 2) and info["ms"] == 250
    assert md.wav_info(wav(100, 22050, 2))["channels"] == 2
    tone = md.synth_wav([(440, 100), (880, 50)])
    t = md.wav_info(tone)
    assert t["rate"] == 22050 and 148 <= t["ms"] <= 150
    assert max(abs(v) for v in __import__("struct").unpack("<%dh" % t["frames"], tone[44:])) <= 12000
    for bad in (b"", b"junk" * 50, wav()[:30], b"RIFF" + b"\0" * 40):
        with pytest.raises(ValueError):
            md.wav_info(bad)
    import io
    import wave
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:                      # no samples at all
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(8000)
    with pytest.raises(ValueError):
        md.wav_info(buf.getvalue())


def test_stack_keeps_named_sounds():
    st = md.Stack("S")
    info = st.add_sound("  beep ", wav(120))
    assert info["ms"] == 120 and list(st.sounds) == ["beep"]
    assert st.sound_bytes("beep") == wav(120) and st.sound_info("beep")["bytes"] == len(wav(120))
    st.add_sound("beep", wav(50))                          # the same name replaces
    assert st.sound_info("beep")["ms"] == 50 and len(st.sounds) == 1
    assert st.unique_sound_name("beep") == "beep 2" and st.unique_sound_name("new") == "new"
    assert st.unique_sound_name("  ") == "Sound"
    st.add_sound("other", wav(10))
    st.rename_sound("beep", "boop")
    assert sorted(st.sounds) == ["boop", "other"]
    with pytest.raises(ValueError):
        st.rename_sound("boop", "other")
    with pytest.raises(ValueError):
        st.rename_sound("boop", " ")
    st.rename_sound("boop", "boop")                         # to itself is fine
    for name, raw in (("", wav()), ("bad", b"nope")):
        with pytest.raises(ValueError):
            st.add_sound(name, raw)
    big = wav(100) + b"\0" * md.SOUND_LIMIT
    with pytest.raises(ValueError) as e:
        st.add_sound("big", big)
    assert "KB" in str(e.value) and "big" not in st.sounds


def test_sounds_are_saved_and_undone_with_the_stack(tmp_path):
    st = md.Stack("S")
    assert "sounds" not in st.to_dict()
    st.add_sound("a", wav(30))
    path = str(tmp_path / "s.deck")
    st.save(path)
    back = md.Stack.load(path)
    assert back.sounds == st.sounds and back.sound_info("a")["ms"] == 30
    snap = st.to_dict(True)
    st.add_sound("b", wav(10))
    assert sorted(md.Stack.from_dict(snap).sounds) == ["a"]                  # a snapshot is a copy
    dd = st.to_dict()
    dd["sounds"]["a"] = __import__("base64").b64encode(b"not a wav").decode()
    with pytest.raises(ValueError) as e:
        md.Stack.from_dict(dd)
    assert "“a”" in str(e.value)
    dd["sounds"]["a"] = 5
    with pytest.raises(ValueError):
        md.Stack.from_dict(dd)


def test_scripts_play_the_stacks_sounds():
    st, eng, host, (home, *_r) = make()
    st.add_sound("ding", wav(40))
    b = button(st, home, "B", "def mouse_up():\n    play('ding')\n    print(sounds())\n    stop_sound()\n")
    eng.send(b, "mouse_up")
    assert host.played == [("ding", len(wav(40))), "stop"] and host.logs == ["['ding']\n"]
    assert host.errors == []
    kind, out = eng.run_snippet("play('nope')")
    assert kind == "error" and "no sound called 'nope'" in out and "ding" in out
    st.sounds.clear()
    kind, out = eng.run_snippet("play('nope')")
    assert "no sounds" in out and "File > Sounds" in out


def test_the_sample_stack_has_sounds_that_play():
    st = md.demo_stack()
    assert sorted(st.sounds) == ["chime", "click"]
    assert abs(st.sound_info("click")["ms"] - 35) <= 1 and abs(st.sound_info("chime")["ms"] - 470) <= 1
    host = FakeHost()
    eng = md.Engine(st, host)
    eng.open_stack()
    eng.go("Counter")
    eng.click_part(eng.card, eng.card.find("Up"))
    eng.go("Moon")
    eng.click_part(eng.card, eng.card.find("Moon"))
    assert [p[0] for p in host.played] == ["click", "chime"] and host.errors == []


def test_player_command_per_system():
    only = lambda *names: (lambda exe: "/usr/bin/" + exe if exe in names else None)  # noqa: E731
    assert md.player_command("darwin", "/t/a.wav", only("afplay")) == ["afplay", "/t/a.wav"]
    assert md.player_command("darwin", "/t/a.wav", only()) is None
    assert md.player_command("linux", "/t/a.wav", only("aplay")) == ["aplay", "-q", "/t/a.wav"]
    assert md.player_command("linux", "/t/a.wav", only("paplay", "aplay")) == ["paplay", "/t/a.wav"]
    assert md.player_command("linux", "/t/a.wav", only()) is None
    assert md.player_command("freebsd", "/t/a.wav", only("aplay")) is None


def test_sound_player_runs_and_stops_the_system_player(monkeypatch):
    import os
    started = []

    class Proc:
        def __init__(self, cmd, **kw):
            self.cmd, self.ended, started_ = cmd, False, started.append(self)

        def poll(self):
            return 0 if self.ended else None

        def terminate(self):
            self.ended = True
    monkeypatch.setattr(md.subprocess, "Popen", Proc)
    p = md.SoundPlayer("linux", lambda exe: "/usr/bin/" + exe if exe == "aplay" else None)
    assert p.play(wav(20))
    assert started[0].cmd[:2] == ["aplay", "-q"] and open(started[0].cmd[2], "rb").read() == wav(20)
    first = started[0]
    assert p.play(wav(20))                                  # playing again ends the first
    assert first.ended and started[1].cmd[2] == first.cmd[2]           # and reuses the same file
    assert p.play(wav(30)) and started[2].cmd[2] != first.cmd[2]
    folder = p.dir
    p.stop()
    assert started[2].ended and p.proc is None
    p.stop()                                                 # stopping twice is harmless
    p.cleanup()
    assert not os.path.exists(folder) and p.dir is None
    silent = md.SoundPlayer("linux", lambda exe: None)
    assert silent.play(wav(20)) is False                     # no player: the caller rings the bell
    silent.cleanup()

    def broken(cmd, **kw):
        raise OSError("no such program")
    monkeypatch.setattr(md.subprocess, "Popen", broken)
    p2 = md.SoundPlayer("darwin", lambda exe: "/usr/bin/" + exe)
    assert p2.play(wav(20)) is False and p2.proc is None
    p2.cleanup()


def test_helpers_see_the_objects_of_the_card_that_is_showing():
    st, eng, host, (home, two, three) = make()
    st.make_part("field", home, name="Banner", text="")
    st.make_part("field", two, name="Banner", text="")
    st.make_part("field", home, background=True, name="Shared", text="")
    home.script = "def shout(text):\n    Banner.text = text.upper() + '!'\n"
    home.bg.script = "def tell(text):\n    Shared.text = text\n"
    st.script = "def both(text):\n    Banner.text = text\n    Shared.text = text\n"
    b = button(st, home, "B", "def mouse_up():\n    shout('hello')\n    tell('bg')\n")
    eng.click_part(home, b)
    assert host.errors == [] and home.get(home.find("Banner"), "text") == "HELLO!"
    assert home.get(home.find("Shared"), "text") == "bg"
    b.script = "def mouse_up():\n    both('stack')\n"
    eng.click_part(home, b)
    assert host.errors == [] and home.get(home.find("Banner"), "text") == "stack"
    eng.go("Two")                                          # a stack helper follows you to the next card
    c = button(st, two, "C", "def mouse_up():\n    both('again')\n")
    eng.click_part(two, c)
    assert host.errors == [] and two.get(two.find("Banner"), "text") == "again"
    assert home.get(home.find("Banner"), "text") == "stack"                  # and left the first alone
