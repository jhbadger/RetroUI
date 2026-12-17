"""Check the MagicDeck book: every script listing compiles, and the projects behave as the text says.

Run from the RetroUI folder:   python3 docs/magicdeck_book/check_book.py
(Uses the test stub for tkinter, so it needs no display.)"""
import glob, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
if not os.path.exists(os.path.join(ROOT, "demo_magicdeck.py")):
    ROOT = os.environ.get("RETROUI", ROOT)
sys.path[:0] = [os.path.join(ROOT, "tests"), ROOT]
try:
    import tkinter  # noqa: F401
    import tkinter as _tk
    _tk.Tk().destroy()
except Exception:
    import tkstub
    tkstub.install_stub()
import demo_magicdeck as md  # noqa: E402

BLOCK = re.compile(r"^```(\{[^}]*\}|\w*)\n(.*?)^```", re.S | re.M)
blocks, plain = {}, []
for path in sorted(glob.glob(os.path.join(HERE, "[0-9]*.md"))):
    for m in BLOCK.finditer(open(path, encoding="utf-8").read()):
        info, code = m.group(1), m.group(2)
        ident = re.search(r"#([\w-]+)", info)
        if ident:
            blocks[ident.group(1)] = code
        elif "python" in info:
            plain.append(code)

failures = []


def check(cond, msg):
    if not cond:
        failures.append(msg)
        print("FAIL:", msg)


class Host(md.Host):
    def __init__(self):
        self.errors, self.logs, self.answers, self.asked = [], [], [], []
        self.timers, self.n, self.stops, self.actions = {}, 0, [], []
        self.effects = []

    def script_error(self, owner, message, line): self.errors.append((owner.name, message, line))
    def log(self, text): self.logs.append(text)
    def card_changed(self, old=None, effect=None): self.effects.append(effect)
    def alert(self, message, buttons):
        self.asked.append(message)
        return self.answers.pop(0) if self.answers else buttons[-1]
    def ask(self, prompt, default):
        return self.answers.pop(0) if self.answers else None
    def schedule(self, ms, fn):
        self.n += 1
        self.timers[self.n] = fn
        return self.n
    def cancel(self, h): self.timers.pop(h, None)
    def fire(self):
        for k, fn in sorted(self.timers.items()):
            self.timers.pop(k, None)
            fn()
    def debug_pause(self, info):
        self.stops.append((info.func, info.line, [f[0] for f in info.stack]))
        return self.actions.pop(0) if self.actions else "continue"


def world(name="T", size=(640, 400)):
    st = md.Stack(name, size)
    host = Host()
    eng = md.Engine(st, host)
    return st, eng, host


def part(st, kind, name, card=None, script="", bg=False, **kw):
    x, y, w, h = kw.pop("rect", (10, 10, 100, 30))
    p = st.make_part(kind, card or st.cards[0], x, y, w, h, name=name, background=bg, **kw)
    p.script = script
    return p


def text(card, p):
    return card.get(p, "text")


# ---- every listing compiles --------------------------------------------------------------------
eng0 = md.Engine(md.Stack(), md.Host())
for ident, code in blocks.items():
    err = eng0.check(code)
    check(err is None, "block #%s does not compile: %s" % (ident, err))
for i, code in enumerate(plain):
    if eng0.check(code):
        # fragments that are explanations, not scripts, are fine if they only use names/calls
        if not re.search(r"^(def |import |class )", code, re.M) and eng0.check("(" + code.strip() + ")") is None:
            continue
        check(False, "plain python block %d does not compile: %s" % (i, code.splitlines()[0]))

# ---- Introduction and Hour 1/6: the Welcome stack -----------------------------------------------
w = md.demo_stack()
check([c.name for c in w.cards] == ["Home", "Counter", "Moon", "Choices", "Scribbles", "Paint"], "Welcome cards")
check(md.demo_stack().cards[1].find("Up").script.strip() == blocks["counter-script"].strip(),
      "Hour 6 listing equals the Welcome Count up script")
st, eng, host = world()
home = st.cards[0]
home.name = "Home"
c2 = st.new_card(home, name="Elsewhere")
part(st, "field", "Count", home, text="9")
b = part(st, "button", "B", home, script=blocks["intro-script"])
st.add_sound("click", md.synth_wav([(900, 20)]))
eng.go("Elsewhere"); eng.go("Home")
eng.click_part(home, b)
check(eng.card is home and home.get(home.find("Count"), "text") == "10", "intro script counts")
check(host.asked and "plenty" in host.asked[0], "intro script answers at ten")

# ---- Hour 3: Hello ----------------------------------------------------------------------------------
st, eng, host = world("Hello")
c = st.cards[0]
g_ = part(st, "field", "Greeting", c, locked=True)
hb = part(st, "button", "Hello", c, script=blocks["hello-button"])
eng.click_part(c, hb)
check(text(c, g_) == "Hello, world!", "hello button")
hb.script = blocks["hello-ask"]
host.answers = ["Ada"]; eng.click_part(c, hb)
check(text(c, g_) == "Hello, Ada!", "hello ask")
host.answers = []; eng.click_part(c, hb)                      # cancelled: None
check(text(c, g_) == "Hello, stranger!", "hello ask cancelled")

# ---- Hour 4: Pages ---------------------------------------------------------------------------------------
st, eng, host = world("Pages")
a = st.cards[0]; a.name = "First"
b2 = st.new_card(a, name="Second"); c3 = st.new_card(b2, name="Third")
nb = part(st, "button", "Next", a, script=blocks["pages-next"])
nb2 = part(st, "button", "Next", b2, script=blocks["pages-next-relative"])
pv = part(st, "button", "Prev", c3, script=blocks["pages-prev"])
sb = part(st, "button", "Start", c3, script=blocks["pages-start"])
bk = part(st, "button", "Back", b2, script=blocks["pages-back"])
eng.click_part(a, nb); check(eng.card is b2, "pages next by name")
eng.click_part(b2, nb2); check(eng.card is c3, "pages next relative")
eng.click_part(c3, pv); check(eng.card is b2, "pages prev")
eng.click_part(b2, bk); check(eng.card is c3, "pages back")
eng.click_part(c3, sb); check(eng.card is a, "pages start over")
eng.run_snippet("go(random.randint(1, stack.count))"); check(not host.errors, "random card")

# ---- Hour 7: Pizza -------------------------------------------------------------------------------------------
st, eng, host = world("Pizza")
c = st.cards[0]
for n_, t_, hi in (("Small", "Small ($8)", False), ("Medium", "Medium ($10)", True), ("Large", "Large ($12)", False)):
    part(st, "button", n_, c, style="radio", group="size", text=t_, hilite=hi)
for n_ in ("Mushrooms", "Olives", "Peppers"):
    part(st, "button", n_, c, style="checkbox")
tot = part(st, "field", "Total", c, locked=True)
order = part(st, "button", "Order", c, script=blocks["pizza-order"])
eng.click_part(c, order); check(text(c, tot) == "$10.00", "pizza medium plain: %s" % text(c, tot))
eng.click_part(c, c.find("Large")); eng.click_part(c, c.find("Mushrooms")); eng.click_part(c, c.find("Peppers"))
check(not c.get(c.find("Medium"), "hilite") and c.get(c.find("Large"), "hilite"), "radio exclusive")
eng.click_part(c, order); check(text(c, tot) == "$15.00", "pizza large two toppings: %s" % text(c, tot))
eng.click_part(c, c.find("Small")); eng.click_part(c, c.find("Mushrooms")); eng.click_part(c, c.find("Peppers"))
eng.click_part(c, order); check(text(c, tot) == "$8.00", "pizza small: %s" % text(c, tot))
order.script = blocks["pizza-disable"]
check(eng0.check(order.script) is None, "pizza-disable compiles")
lines = blocks["pizza-order"].splitlines()
check(lines[7].strip() == "price += 1.5 * len(toppings)", "pizza line 8 is the toppings line: %r" % lines[7])
# Hour 19: breakpoint on line 8 shows price and toppings
order.script = blocks["pizza-order"]
eng.click_part(c, c.find("Medium")); eng.click_part(c, c.find("Olives"))
vars_seen = {}
def pause(info):
    vars_seen["v"] = eng.dbg.variables(info.frame)
    vars_seen["where"] = (info.func, info.line, eng.label(st.find_owner(info.owner_id)))
    return "continue"
host.debug_pause = pause
eng.dbg.toggle(order.id, 8)
eng.click_part(c, order)
local, mine = vars_seen["v"]
check(("price", "10") in local and any(k == "toppings" and "Olives" in v for k, v in local), "pizza debugger variables %s" % local)
check(vars_seen["where"] == ("mouse_up", 8, 'button "Order"'), "pizza debugger status %s" % (vars_seen["where"],))
check(text(c, tot) == "$11.50", "pizza after breakpoint continue")

# ---- Hour 8: temperature, notes ------------------------------------------------------------------------------------
st, eng, host = world("Temperature")
c = st.cards[0]
cel = part(st, "field", "Celsius", c, script=blocks["temp-celsius"])
fah = part(st, "field", "Fahrenheit", c, locked=True)
for key, allowed in (("5", True), (".", True), ("-", True), ("a", False), (" ", False), ("BackSpace", True), ("Left", True), ("Return", True)):
    eng.send(cel, "key_down", key)
    check(eng.last_return is allowed, "temperature key %r -> %r" % (key, eng.last_return))
for txt, want in (("100", "212"), ("-40", "-40"), ("0", "32"), ("36.6", "97.9"), ("-", ""), ("", "")):
    c.set(cel, "text", txt); eng.send(cel, "text_change")
    check(text(c, fah) == want, "temperature %r -> %r (got %r)" % (txt, want, text(c, fah)))
st, eng, host = world("Notes")
c = st.cards[0]
notes = part(st, "field", "Notes", c); stamp = part(st, "button", "Stamp", c, script=blocks["notes-stamp"])
eng.click_part(c, stamp); eng.click_part(c, stamp)
check(re.fullmatch(r"(\d\d:\d\d  \n){2}", text(c, notes)) is not None, "notes stamp %r" % text(c, notes))

# ---- Hour 9: Night Sky ------------------------------------------------------------------------------------------------------
st, eng, host = world("Night Sky")
c = st.cards[0]
note = part(st, "field", "Note", c, locked=True, text="Click the moon.")
star = part(st, "poly", "Star", c)
moon = part(st, "button", "Moon", c, style="transparent", text="", show_name=False, script=blocks["moon-button"])
eng.click_part(c, moon); check(text(c, note) == "You poked the moon 1 time." and not star.visible, "moon once: %r" % text(c, note))
eng.click_part(c, moon); check(text(c, note) == "You poked the moon 2 times." and star.visible, "moon twice")
eng.send(moon, "mouse_enter"); check(text(c, note) == "Click the moon.", "moon enter")

# ---- Hour 10: Rolodex ---------------------------------------------------------------------------------------------------------
st, eng, host = world("Rolodex")
c1 = st.cards[0]
bgp = {}
for n_, scr in (("Prev", "rolodex-prev"), ("Next", "rolodex-next"), ("New", "rolodex-new"), ("Find", "rolodex-find")):
    bgp[n_] = part(st, "button", n_, c1, script=blocks[scr], bg=True)
for n_ in ("Name", "Phone", "Notes"):
    bgp[n_] = part(st, "field", n_, c1, bg=True)
c1.set(bgp["Name"], "text", "Ada Lovelace")
eng.click_part(c1, bgp["New"]); c2 = eng.card
check(c2 is not c1 and c2.bg is c1.bg and eng.card.get(bgp["Name"], "text") == "", "rolodex new card is blank")
c2.set(bgp["Name"], "text", "Grace Hopper")
eng.click_part(c2, bgp["New"]); c3 = eng.card; c3.set(bgp["Name"], "text", "Alan Turing")
host.answers = ["grace"]; eng.click_part(c3, bgp["Find"]); check(eng.card is c2, "rolodex find")
host.answers = ["nobody"]; eng.click_part(c2, bgp["Find"]); check("nobody" in host.asked[-1], "rolodex find none")
eng.click_part(c2, bgp["Prev"]); check(eng.card is c1, "rolodex prev")
check(c1.get(bgp["Name"], "text") == "Ada Lovelace", "rolodex text kept per card")
check(host.errors == [], "rolodex errors %s" % host.errors)

# ---- Hour 11: Doodle ----------------------------------------------------------------------------------------------------------------
st, eng, host = world("Doodle")
c = st.cards[0]
st.layer(c, True).stamp(50, 50, 8, (255, 0, 0, 255))
cl = part(st, "button", "Clear", c, script=blocks["doodle-clear"])
host.answers = ["No"]; eng.click_part(c, cl); check(c.paint is not None, "doodle kept on No")
host.answers = ["Yes"]; eng.click_part(c, cl); check(c.paint is None, "doodle cleared on Yes")

# ---- Hour 12: Birthday ---------------------------------------------------------------------------------------------------------------------
st, eng, host = world("Birthday")
c = st.cards[0]
msg = part(st, "field", "Message", c, locked=True, text="Many happy returns of the day. May all your stacks run first time.")
c.script = blocks["birthday-card"]
eng.open_stack()
check(msg.p["runs"] == [[0, 4, {"bold": True, "fore": "#c02020"}], [5, 10, {"italic": True, "size": 24}]], "birthday runs %s" % msg.p["runs"])
check(eng.run_snippet("Message.style_range(11, 18, underline=True)") == ("ok", ""), "birthday message box")
check(msg.p["text"][11:18] == "returns", "returns is 11:18")
c2s = md.Stack("C"); cc = c2s.cards[0]
mm = part(c2s, "field", "Message", cc, text="hello world")
check(eng0.check(blocks["card-style"]) is None, "card-style compiles")

# ---- Hour 13: Message trail ----------------------------------------------------------------------------------------------------------------------
st, eng, host = world("Trail")
c = st.cards[0]
poke = part(st, "button", "Poke", c, script=blocks["trail-button"])
c.script = blocks["trail-card"]; c.bg.script = blocks["trail-bg"]; st.script = blocks["trail-stack"]
eng.click_part(c, poke)
check(host.logs == ["button heard it\n", "card heard it, and it was meant for Poke\n", "background heard it\n"], "trail %s" % host.logs)
host.logs.clear(); c.bg.script += "    pass_message()\n"
eng.click_part(c, poke); check(host.logs[-1] == "stack heard it\n" and len(host.logs) == 4, "trail with pass")
host.logs.clear(); poke.script = "def mouse_up():\n    print('button heard it')\n"
eng.click_part(c, poke); check(host.logs == ["button heard it\n"], "trail stops at the button")
# the sharing example
st, eng, host = world("Share"); c = st.cards[0]
part(st, "field", "Banner", c)
c.script = "def shout(text):\n    Banner.text = text.upper() + '!'\n"
bt = part(st, "button", "B", c, script="def mouse_up():\n    shout('welcome')\n")
eng.click_part(c, bt); check(text(c, c.find("Banner")) == "WELCOME!", "shared helper")
st, eng, host = world("G"); c = st.cards[0]
bt = part(st, "button", "B", c, script="count = 0\n\ndef mouse_up():\n    global count\n    count += 1\n    print(count)\n")
eng.click_part(c, bt); eng.click_part(c, bt); check(host.logs == ["1\n", "2\n"], "global counter")

# ---- Hour 14: Catch me --------------------------------------------------------------------------------------------------------------------------------
st, eng, host = world("Catch")
c = st.cards[0]
cb = part(st, "button", "Catch", c, rect=(100, 100, 120, 30), script=blocks["catch-me"], text="Catch me!")
for _ in range(60):
    eng.send(cb, "mouse_enter")
    check(20 <= cb.x <= 640 - 120 - 20 and 20 <= cb.y <= 400 - 30 - 20, "catch me stays on the card: %s,%s" % (cb.x, cb.y))
eng.click_part(c, cb); check(host.asked and "caught" in host.asked[-1], "catch answer")
cb.script = blocks["catch-score"]; eng.click_part(c, cb); eng.click_part(c, cb)
check(cb.p["text"] == "Caught 2", "catch score %r" % cb.p["text"])
check(host.errors == [], "catch errors")
st, eng, host = world("Dyn"); c = st.cards[0]
r = eng.run_snippet('b = add_button("Extra", 20, 300, 100, 28, "Extra!", style="oval"); b.script = "def mouse_up():\\n    answer(\'You clicked the extra button\')\\n"')
check(r == ("ok", ""), "add_button example %s" % (r,))
eng.click_part(c, c.find("Extra")); check("extra button" in host.asked[-1], "extra button works")

# ---- Hour 15: Quiz -----------------------------------------------------------------------------------------------------------------------------------------
st, eng, host = world("Quiz")
names = ["Start", "Q1", "Q2", "Q3", "Result"]
st.cards[0].name = names[0]
prev = st.cards[0]
for n_ in names[1:]:
    prev = st.new_card(prev, name=n_)
card = {n_: c for n_, c in zip(names, st.cards)}
st.cards[0].script = blocks["quiz-start"]
begin = part(st, "button", "Begin", card["Start"], script=blocks["quiz-begin"])
right = {"Q1": 0, "Q2": 0, "Q3": 1}
btns = {}
for q in ("Q1", "Q2", "Q3"):
    for i in range(3):
        btns[(q, i)] = part(st, "button", "A%d" % i, card[q], script=blocks["quiz-right"] if right[q] == i else blocks["quiz-wrong"])
rf = part(st, "field", "Result", card["Result"], locked=True)
card["Result"].script = blocks["quiz-result"]
again = part(st, "button", "Again", card["Result"], script=blocks["quiz-again"])
eng.open_stack()
eng.click_part(card["Start"], begin)
eng.click_part(card["Q1"], btns[("Q1", 0)]); eng.click_part(card["Q2"], btns[("Q2", 0)]); eng.click_part(card["Q3"], btns[("Q3", 0)])
check(text(card["Result"], rf) == "You scored 2 out of 3.", "quiz score %r" % text(card["Result"], rf))
eng.click_part(card["Result"], again)
check(eng.card is card["Start"] and g_ is not None and eng.g.score == 0, "quiz again resets")
check(host.errors == [], "quiz errors %s" % host.errors)

# ---- Hour 16: slider, follower, keys ------------------------------------------------------------------------------------------------------------------------
st, eng, host = world("Slider")
c = st.cards[0]
bar = part(st, "rect", "Bar", c, rect=(100, 200, 300, 6))
knob = part(st, "oval", "Knob", c, rect=(90, 193, 20, 20))
lvl = part(st, "field", "Level", c, locked=True)
tr = part(st, "button", "Track", c, style="transparent", rect=(100, 190, 300, 30), script=blocks["slider-track"])
eng.send(tr, "mouse_down", 250, 200)
check(text(c, lvl) == "50" and knob.x == 240, "slider middle: %r knob %s" % (text(c, lvl), knob.x))
eng.send(tr, "mouse_drag", 1000, 0); check(text(c, lvl) == "100" and knob.x == 390, "slider right clamp")
eng.send(tr, "mouse_drag", -50, 0); check(text(c, lvl) == "0" and knob.x == 90, "slider left clamp")
check(blocks["slider-again"] == blocks["slider-track"], "Hour 20 slider listing equals Hour 16's")
sl = blocks["slider-track"].splitlines()
check(sl[6].strip() == "set_level(x)" and sl[5].startswith("def mouse_down"), "slider line 7")
# Hour 20 walkthrough
tr.script = blocks["slider-track"]
eng.dbg.toggle(tr.id, 7)
host.actions = ["into", "over", "over", "out"]
eng.send(tr, "mouse_down", 250, 200)
check([(f, l) for f, l, _ in host.stops] == [("mouse_down", 7), ("set_level", 2), ("set_level", 3), ("set_level", 4)], "stepping walk-through %s" % host.stops)
check(host.stops[1][2] == ["set_level", "mouse_down"], "call stack in set_level")
eng.dbg.clear(); host.stops.clear()
ball = part(st, "oval", "Ball", c, rect=(50, 50, 20, 20))
c.script = blocks["ball-follow"] + "\n" + blocks["ball-keys"]
eng.send(c, "mouse_move", 300, 300); check((ball.x, ball.y) == (290, 290), "ball follows")
eng.send(c, "key_down", "Left"); eng.send(c, "key_down", "Up"); eng.send(c, "key_down", "x")
check((ball.x, ball.y) == (280, 280), "ball keys")

# ---- Hour 17: timers, stopwatch, idle -----------------------------------------------------------------------------------------------------------------------------
st, eng, host = world("Stopwatch")
c = st.cards[0]; c.name = "Main"; other = st.new_card(c, name="Other")
disp = part(st, "field", "Display", c, text="0")
ss = part(st, "button", "StartStop", c, text="Start", script=blocks["stopwatch-button"])
c.script = blocks["stopwatch-card"]
eng.click_part(c, ss); host.fire(); host.fire(); host.fire()
check(text(c, disp) == "3" and ss.p["text"] == "Stop", "stopwatch runs %r" % text(c, disp))
eng.click_part(c, ss); host.fire()
check(text(c, disp) == "3" and ss.p["text"] == "Start", "stopwatch stops")
eng.click_part(c, ss); eng.go("Other"); host.fire()
check(not host.timers and ss.p["text"] == "Start" and text(c, disp) == "3", "stopwatch cancelled on leaving")
st, eng, host = world("Note"); c = st.cards[0]
nf = part(st, "field", "Note", c)
nb = part(st, "button", "B", c, script=blocks["after-note"])
eng.click_part(c, nb); check(text(c, nf) == "Saved!", "after note shown"); host.fire(); check(text(c, nf) == "", "after note cleared")
st, eng, host = world("Clock"); c = st.cards[0]
ck = part(st, "field", "Clock", c); c.script = blocks["idle-clock"]
eng.idle(); check(re.fullmatch(r"\d\d:\d\d:\d\d", text(c, ck)) is not None, "idle clock")
r = eng.run_snippet('store["best"] = 3'); check(st.store == {"best": 3}, "store")
check(eng0.check(blocks["intro-script"]) is None, "ok")

# ---- Hour 18: To-do -------------------------------------------------------------------------------------------------------------------------------------------------------
st, eng, host = world("Todo")
c = st.cards[0]
todos = part(st, "field", "Todos", c, style="scroll"); count = part(st, "field", "Count", c, locked=True, text="0 items")
add = part(st, "button", "Add", c, script=blocks["todo-add"]); done = part(st, "button", "Done", c, script=blocks["todo-done"])
c.script = blocks["todo-open"]
eng.open_stack(); check(text(c, count) == "0 items", "todo open")
for item in ("Buy milk", "Feed cat"):
    host.answers = [item]; eng.click_part(c, add)
check(todos.p["text"] == "Buy milk\nFeed cat" and text(c, count) == "2 items", "todo add %r %r" % (todos.p["text"], text(c, count)))
host.answers = ["Yes"]; eng.click_part(c, done)
check(todos.p["text"] == "Feed cat" and text(c, count) == "1 items" and st.store["added"] == 2, "todo done")
eng.open_stack(); check(text(c, count) == "1 item", "todo open singular")
host.answers = [None]; eng.click_part(c, add); check(todos.p["text"] == "Feed cat", "todo cancelled add")
check(host.errors == [], "todo errors %s" % host.errors)

# ---- Hour 19: bug hunt ---------------------------------------------------------------------------------------------------------------------------------------------------------------
st, eng, host = world("Bugs")
c = st.cards[0]
price = part(st, "field", "Price", c, text="4"); qty = part(st, "field", "Quantity", c, text="3"); tot = part(st, "field", "Total", c)
bb = part(st, "button", "Order", c, script=blocks["bug-hunt"])
eng.click_part(c, bb)
check(host.errors and host.errors[0][1] == "AttributeError: field Quantity has no property 'vallue'" and host.errors[0][2] == 2, "bug hunt message %s" % host.errors)
bb.script = blocks["bug-fixed"]; host.errors.clear()
eng.click_part(c, bb); check(text(c, tot) == "Total: $12.00" and not host.errors, "bug fixed %r" % text(c, tot))
c.set(qty, "text", ""); eng.click_part(c, bb); check("Please fill in both" in host.asked[-1], "bug fixed validates")
bb.script = "def mouse_up():\n    Total.text = Quantity.value + 1\n"
c.set(qty, "text", "")
host.errors.clear(); eng.click_part(c, bb); check(host.errors and host.errors[0][1].startswith("TypeError: can only concatenate str"), "text plus number %s" % host.errors)

# ---- Hour 24: Haunted House --------------------------------------------------------------------------------------------------------------------------------------------------------------
st = md.Stack("Haunted House", (640, 400))
bg = st.backgrounds[0]; bg.name = "Rooms"; bg.script = blocks["house-bg"]; st.script = blocks["house-stack"]
hall = st.cards[0]; hall.name = "Hall"
lib = st.new_card(hall, name="Library"); gar = st.new_card(lib, name="Garden"); cel = st.new_card(gar, name="Cellar"); free = st.new_card(cel, name="Free")
for n_ in ("Moves", "Inventory", "Msg"):
    part(st, "field", n_, hall, locked=True, bg=True)
door = lambda card, name, script: part(st, "button", name, card, style="transparent", script=script, text="", show_name=False)
walk = lambda room: "def mouse_up():\n    walk(%r)\n" % room
door(hall, "ToLibrary", walk("Library")); door(hall, "ToGarden", walk("Garden")); door(hall, "FrontDoor", blocks["house-frontdoor"])
door(lib, "ToHall", walk("Hall")); door(lib, "Trapdoor", blocks["house-trapdoor"]); part(st, "button", "Book", lib, script=blocks["house-book"])
door(gar, "ToHall", walk("Hall")); part(st, "button", "Lamp", gar, script=blocks["house-lamp"])
door(cel, "ToLibrary", walk("Library")); part(st, "button", "Key", cel, script=blocks["house-lamp"].replace('"Lamp"', '"Key"'))
free.script = blocks["house-free"]
rf = part(st, "field", "Result", free, locked=True); part(st, "button", "Again", free, script=blocks["house-again"])
host = Host(); eng = md.Engine(st, host)
def click(card, name):
    eng.click_part(card, card.find(name))
def msg():
    return eng.card.get(eng.card.find("Msg"), "text")
def inv():
    return eng.card.get(eng.card.find("Inventory"), "text")
eng.open_stack()
check(inv() == "You carry: nothing" and eng.card is hall, "house start: %r" % inv())
click(hall, "FrontDoor"); check(eng.card is hall and msg() == "The front door is locked." and eng.g.moves == 0, "front door locked")
click(hall, "ToLibrary"); click(lib, "Trapdoor")
check(eng.card is lib and "pitch dark" in msg(), "trapdoor needs lamp: %r" % msg())
click(lib, "Book"); check("key" in msg(), "book hint")
click(lib, "ToHall"); click(hall, "ToGarden"); click(gar, "Lamp")
check(inv() == "You carry: Lamp" and not gar.find("Lamp").visible and msg() == "You take the lamp.", "take lamp: %r %r" % (inv(), msg()))
click(gar, "ToHall"); click(hall, "ToLibrary"); click(lib, "Trapdoor"); check(eng.card is cel, "down the trapdoor")
click(cel, "Key"); check(inv() == "You carry: Lamp, Key", "take key")
click(cel, "ToLibrary"); click(lib, "ToHall"); click(hall, "FrontDoor")
check(eng.card is free, "escaped")
check(eng.g.moves == 9, "moves in the detour playthrough: %d" % eng.g.moves)      # includes a wasted trip to the Library
check(text(free, rf) == "You escaped in 9 moves.  Best ever: 9." and st.store["best"] == 9, "free result %r" % text(free, rf))
click(free, "Again")
check(eng.card is hall and eng.g.items == [] and eng.g.moves == 0 and gar.find("Lamp").visible and cel.find("Key").visible, "play again resets")
# the direct route in the text takes seven moves, and beats the best score
for room, door_ in ((hall, "ToGarden"), (gar, "Lamp"), (gar, "ToHall"), (hall, "ToLibrary"), (lib, "Trapdoor"),
                    (cel, "Key"), (cel, "ToLibrary"), (lib, "ToHall"), (hall, "FrontDoor")):
    click(eng.card, door_)
check(eng.card is free and eng.g.moves == 7, "direct route is seven moves, got %d" % eng.g.moves)
check(text(free, rf) == "You escaped in 7 moves.  Best ever: 7." and st.store["best"] == 7, "new best %r" % text(free, rf))
click(free, "Again")
click(hall, "ToGarden"); click(gar, "Lamp"); click(gar, "ToHall"); click(hall, "ToLibrary"); click(lib, "Trapdoor"); click(cel, "Key")
click(cel, "ToLibrary"); click(lib, "ToHall"); click(hall, "FrontDoor"); click(free, "Again")
check(st.store["best"] == 7, "a tie keeps the best")
check(host.errors == [], "house errors %s" % host.errors)
st.save(os.path.join(os.environ.get("TMPDIR", "/tmp"), "house.deck"))

# ---- Hour 23 JSON description -----------------------------------------------------------------------------------------------------------------------------------------------------------------
dd = md.Stack("Hello").to_dict()
for k in ("magicdeck", "uid", "name", "w", "h", "script", "store", "next_id", "backgrounds", "cards"):
    check(k in dd, "json key %s" % k)
check(set(dd["cards"][0]) >= {"id", "name", "bg", "script", "parts", "data"}, "card keys")

print("\n%d listings checked, %d failures" % (len(blocks) + len(plain), len(failures)))
sys.exit(1 if failures else 0)
