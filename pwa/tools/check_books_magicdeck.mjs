// The MagicDeck book's projects, on MagicDeck's own engine with a stand-in for its windows.
export default async function ({ page, eq, like, sleep, L }) {
  await page.evaluate(async () => {
    const M = await import("/js/apps/deck-model.js"), { Engine } = await import("/js/apps/deck-engine.js"), { show } = await import("/js/script.js");
    const W = (window.W = { M, show });
    // spec: {name, cards: {Name: {script, parts: [[kind, name, {x, y, w, h, bg, script, ...props}]]}}, bg, script}
    W.make = (spec) => {
      const st = new M.Stack(spec.name || "Test", 640, 400), cards = {}, names = Object.keys(spec.cards);
      st.script = spec.script || "";
      st.cards[0].name = names[0];
      names.forEach((n, i) => (cards[n] = i ? st.newCard(st.cards.at(-1), null, n) : st.cards[0]));
      st.cards[0].bg.script = spec.bg || "";
      for (const n of names) {
        cards[n].script = spec.cards[n].script || "";
        for (const [kind, name, { x = 10, y = 10, w = 100, h = 30, bg = false, script = "", visible = true, ...props } = {}] of spec.cards[n].parts || []) {
          const p = st.makePart(kind, cards[n], x, y, w, h, { name, background: bg, script, ...props });
          p.visible = visible;
        }
      }
      W.log = { errors: [], print: [], asked: [], stops: [], effects: [], sounds: [] };
      W.answers = [];
      W.actions = [];
      W.eng = new Engine(st, {
        refresh() {}, changed() {}, debugGo() {}, leaving: async () => {}, focus() {}, setIcon() {}, stopSound() {},
        oops: (e) => W.log.errors.push(["", String(e)]), cardChanged: (_o, e) => W.log.effects.push(e), playSound: (n) => W.log.sounds.push(n), log: (s) => W.log.print.push(s),
        scriptError: async (o, m, line) => void W.log.errors.push([o.name, m, line]),
        answer: async (m, buttons) => (W.log.asked.push(m), W.answers.length ? W.answers.shift() : buttons.at(-1)),
        ask: async (m) => (W.log.asked.push(m), W.answers.length ? W.answers.shift() : null),
        debugStop(info) {
          W.log.stops.push({ name: info.name, line: info.line, stack: info.stack.map((f) => f.name), locals: Object.fromEntries(info.locals.map(([k, v]) => [k, show(v, 1)])), error: info.error?.message });
          const act = W.actions.shift() || "run";
          setTimeout(async () => {
            if (act.eval) W.log.stops.at(-1).answer = show(await W.eng.rt.evaluate(act.eval, W.eng.rt.paused.run), 1);
            W.eng.rt.resume(act.eval ? "run" : act);
          });
        },
      });
      return st;
    };
    W.click = async (name) => {
      const e = W.eng;
      await e.post(() => e.clickPart(e.card, e.card.find(name), 5, 5));
    };
  });
  const make = (spec) => page.evaluate((s) => void W.make(s), spec), open = () => page.evaluate(() => W.eng.post(() => W.eng.openStack()));
  const click = (...names) => page.evaluate(async (ns) => {
    for (const n of ns) await W.click(n);
  }, names);
  const reply = (...a) => page.evaluate((x) => void W.answers.push(...x), a);
  const log = () => page.evaluate(() => W.log), card = () => page.evaluate(() => W.eng.card.name);
  const text = (name, on = null) => page.evaluate(([n, c]) => {
    const k = c ? W.eng.stack.findCard(c) : W.eng.card;
    return k.get(k.find(n), "text");
  }, [name, on]);
  const say = (code) => page.evaluate(async (c) => {
    try {
      return W.show(await W.eng.post2(c), 1);
    } catch (e) {
      return "error: " + e.message;
    }
  }, code);
  await page.evaluate(() => {
    const E = Object.getPrototypeOf(W.eng || (W.make({ cards: { A: {} } }), W.eng));
    E.post2 = function (c) {
      return new Promise((ok, no) => this.post(() => this.snippet(c).then(ok, no)));
    };
  });
  const send = (name, message, ...args) => page.evaluate(([n, m, a]) => W.eng.post(() => 0).then(() => W.eng.send(n ? W.eng.card.find(n) : W.eng.card, m, ...a)), [name, message, args]);
  const clean = async (what) => eq((await log()).errors, [], what + ": no errors");
  const field = (name, more) => ["field", name, { locked: true, ...more }], button = (name, script, more) => ["button", name, { script, ...more }];

  // Introduction, and Hour 6: the Welcome stack
  eq(await page.evaluate(() => W.M.demoStack().cards.map((c) => c.name)), ["Home", "Counter", "Moon", "Choices", "Scribbles", "Paint"], "Welcome's cards");
  eq(await page.evaluate(() => W.M.demoStack().cards[1].find("Up").script.trim()), L["counter-script"].trim(), "Hour 6 shows Welcome's own script");
  await make({ cards: { Home: { parts: [field("Count", { text: "9" })] }, Two: { parts: [field("Count", { text: "9" }), button("B", L["intro-script"])] } } });
  await say('go("Two")');
  await click("B");
  eq([await card(), await text("Count", "Two"), (await log()).asked], ["Home", "10", ["That's plenty!"]], "introduction");
  await clean("introduction");

  // Hour 2: the Message Box
  await make({ name: "Welcome", cards: { Home: {}, Counter: {}, Moon: {} } });
  eq([await say("1 + 1"), await say("card.name"), await say("stack.name"), await say("card.number"), await say("stack.count")], ["2", '"Home"', '"Welcome"', "1", "3"], "message box");
  await say('go("Moon")');
  eq(await card(), "Moon", "message box go");

  // Hour 3
  await make({ cards: { A: { parts: [field("Greeting"), button("One", L["hello-button"]), button("Two", L["hello-ask"]), button("Typo", 'function mouseUp() {\n  Greting.text = "x"\n}')] } } });
  await click("One");
  eq(await text("Greeting"), "Hello, world!", "hello");
  await reply("Ada");
  await click("Two");
  eq(await text("Greeting"), "Hello, Ada!", "hello ask");
  await click("Two");
  eq(await text("Greeting"), "Hello, stranger!", "hello cancelled");
  await click("Typo");
  eq((await log()).errors, [["Typo", "There is nothing called “Greting”.", 2]], "hello typo");

  // Hour 4
  await make({ cards: { First: { parts: [button("Next", L["pages-next"])] }, Second: { parts: [button("Next", L["pages-next-relative"]), button("Back", L["pages-back"])] }, Third: { parts: [button("Prev", L["pages-prev"]), button("Start", L["pages-start"])] } } });
  const trail = [];
  for (const b of ["Next", "Next", "Prev", "Back", "Start"]) {
    await click(b);
    trail.push(await card());
  }
  eq(trail, ["Second", "Third", "Second", "Third", "First"], "pages");
  await say("go(random(1, stack.count))");
  await say('go("second")');
  eq(await card(), "Second", "capitals don't matter in card names");
  eq(await say('go("Nowhere")'), "error: There is no card “Nowhere”.", "no such card");
  await clean("pages");

  // Hour 6: names
  eq(await page.evaluate(() => ["Count", "Total2", "Pay_button", "2nd", "my button", "go", "new", "Date", "Math", "effect", "store"].map(W.M.isName)), [true, true, true, ...Array(8).fill(false)], "names");

  // Hour 7: pizza, and Hours 19 and 22
  const radio = (name, hilite) => ["button", name, { style: "radio", group: "size", hilite }], pizza = L["pizza-order"];
  await make({ cards: { A: { parts: [radio("Small", false), radio("Medium", true), radio("Large", false), ...["Mushrooms", "Olives", "Peppers"].map((n) => ["button", n, { style: "checkbox" }]), field("Total"), button("Order", pizza)] } } });
  await click("Order");
  eq(await text("Total"), "$10.00", "pizza, plain medium");
  await click("Large", "Mushrooms", "Peppers", "Order");
  eq(await text("Total"), "$15.00", "pizza, large with two");
  await click("Small", "Mushrooms", "Peppers", "Order");
  eq(await text("Total"), "$8.00", "pizza, small");
  await say("Mushrooms.checked = true");
  eq(await say("Mushrooms.checked"), "true", "message box sets a check box");
  await say("Mushrooms.checked = false");
  like(pizza.split("\n")[5], /^ {2}price \+= 1\.5/, "line 6 of the pizza");
  await click("Medium", "Olives");
  await page.evaluate(() => W.eng.breaks.set(W.eng.card.find("Order").id, new Set([6])));
  await click("Order");
  eq((await log()).stops, [{ name: "mouseUp", line: 6, stack: ["mouseUp"], locals: { price: "10", toppings: "[<button Olives>]" } }], "Hour 19: stopped in the pizza");
  eq(await text("Total"), "$11.50", "pizza after continuing");
  await clean("pizza");
  await page.evaluate(() => {
    W.eng.breaks.clear();
    W.eng.card.find("Total").name = "Price";
  });
  await click("Order");
  eq((await log()).errors, [["Order", "There is nothing called “Total”.", 7]], "Hour 22: renamed field");
  await make({ cards: { A: { script: L["pizza-disable"].split("\n\n")[0], parts: [button("Order", L["pizza-disable"].split("\n\n")[1])] } } });
  await click("Order", "Order");
  eq(await say("Order.enabled"), "false", "order disabled");
  await send(null, "openCard");
  eq(await say("Order.enabled"), "true", "order enabled");

  // Hour 8
  await make({ cards: { A: { parts: [["field", "Celsius", { script: L["temp-celsius"] }], field("Fahrenheit"), ["field", "Notes"], button("Stamp", L["notes-stamp"])] } } });
  const keys = [];
  for (const k of ["5", ".", "-", "a", " ", "Backspace", "ArrowLeft", "Enter"]) keys.push(await send("Celsius", "keyDown", k));
  eq(keys, [true, true, true, false, false, true, true, true], "temperature keys");
  for (const [c, f] of [["100", "212"], ["-40", "-40"], ["36.6", "97.9"], ["-", ""], ["0", "32"], ["", ""], ["hot", ""]]) {
    await say(`Celsius.text = "${c}"`);
    await send("Celsius", "textChange");
    eq(await text("Fahrenheit"), f, `${c || "nothing"} degrees`);
  }
  await click("Stamp", "Stamp");
  like(await text("Notes"), /^(\d+:\d\d:\d\d.*\n){2}$/, "notes");
  eq(await say("Notes.lines.length"), "3", "lines of the notes");
  await say('Notes.text = "ten"');
  eq(await say("Notes.value + 1"), '"ten1"', "joining");
  await say('Notes.value = 3.0');
  eq(await text("Notes"), "3", "value 3.0");
  await say('Notes.lines = ["a", "b"]');
  eq(await text("Notes"), "a\nb", "lines set");
  await clean("temperature");

  // Hour 9
  await make({ cards: { A: { parts: [field("Note"), ["poly", "Star"], button("Moon", L["moon-button"])] } } });
  await click("Moon");
  eq([await text("Note"), await say("Star.visible")], ["You poked the moon 1 time.", "false"], "moon once");
  await click("Moon");
  eq([await text("Note"), await say("Star.visible")], ["You poked the moon 2 times.", "true"], "moon twice");
  await send("Moon", "mouseEnter");
  eq(await text("Note"), "Click the moon.", "moon enter");

  // Hour 10
  await make({ cards: { "": { parts: [["field", "Name", { bg: true }], ["field", "Phone", { bg: true }], ["field", "Notes", { bg: true }], ...["Prev", "Next", "New", "Find"].map((n) => button(n, L["rolodex-" + n.toLowerCase()], { bg: true }))] } } });
  await say('Name.text = "Ada Lovelace"');
  await click("New");
  eq([await text("Name"), await say("card.number")], ["", "2"], "a new card is blank");
  await say('Name.text = "Grace Hopper"');
  await click("New");
  await say('Name.text = "Alan Turing"');
  await reply("grace");
  await click("Find");
  eq(await say("card.number"), "2", "found Grace");
  await reply("nobody");
  await click("Find");
  like((await log()).asked.at(-1), /There is nobody called “nobody”/, "found nobody");
  await click("Prev");
  eq(await text("Name"), "Ada Lovelace", "each card has its own text");
  await clean("rolodex");

  // Hours 11 and 12
  await make({ cards: { A: { script: L["birthday-card"], parts: [button("Clear", L["doodle-clear"]), field("Message", { text: "Many happy returns of the day. May all your stacks run first time." })] } } });
  const paint = () => page.evaluate(() => !!W.eng.card.paint);
  await page.evaluate(() => W.eng.stack.layer(W.eng.card, true).stamp(50, 50, 8, [255, 0, 0, 255]));
  await reply("No");
  await click("Clear");
  eq(await paint(), true, "doodle kept");
  await reply("Yes");
  await click("Clear");
  eq(await paint(), false, "doodle cleared");
  await open();
  await say("Message.styleRange(11, 18, {underline: true})");
  eq(await page.evaluate(() => W.eng.card.find("Message").p.runs), [[0, 4, { bold: true, fore: "#c02020" }], [5, 10, { italic: true, size: 24 }], [11, 18, { underline: true }]], "birthday styles");
  await say("Message.plain()");
  eq(await say("Message.runs"), "[]", "plain");
  await clean("birthday");

  // Hour 13
  const TRAIL = ["button heard it", "card heard it, and it was meant for Poke", "background heard it"];
  await make({ script: L["trail-stack"], bg: L["trail-bg"], cards: { A: { script: L["trail-card"], parts: [button("Poke", L["trail-button"])] } } });
  await click("Poke");
  eq((await log()).print, TRAIL, "trail");
  await make({ script: L["trail-stack"], bg: L["trail-bg"].replace("}", "  passMessage()\n}"), cards: { A: { script: L["trail-card"], parts: [button("Poke", L["trail-button"])] } } });
  await click("Poke");
  eq((await log()).print, [...TRAIL, "stack heard it"], "trail to the stack");
  await make({ cards: { A: { script: 'function shout(text) {\n  Banner.text = text.toUpperCase() + "!"\n}', parts: [field("Banner"), button("B", 'function mouseUp() {\n  shout("welcome")\n}'), button("C", "let count = 0\n\nfunction mouseUp() {\n  count += 1\n  print(count)\n}")] } } });
  await click("B", "C", "C");
  eq([await text("Banner"), (await log()).print], ["WELCOME!", ["1", "2"]], "shared helper, and a variable that lasts");
  await say("addField({name: \"Extra2\"})");

  // Hour 14
  await make({ cards: { Home: { parts: [["button", "Catch", { x: 100, y: 100, w: 120, h: 30, script: L["catch-me"] }], field("Title")] }, Two: {} } });
  for (let i = 0; i < 40; i++) await send("Catch", "mouseEnter");
  const at = await page.evaluate(() => [W.eng.card.find("Catch").x, W.eng.card.find("Catch").y]);
  eq(at[0] >= 20 && at[0] <= 500 && at[1] >= 20 && at[1] <= 350, true, `catch me stays on the card, at ${at}`);
  await click("Catch");
  eq((await log()).asked, ["You caught me!"], "caught");
  await page.evaluate((s) => (W.eng.card.find("Catch").script = s), L["catch-score"]);
  await click("Catch", "Catch");
  eq(await text("Catch"), "Caught 2", "catch score");
  await say(`addButton({name: "Extra", left: 20, top: 300, width: 100, height: 28, text: "Extra!", style: "oval"}).script = "function mouseUp() { answer('You clicked the extra button') }"`);
  await click("Extra");
  like((await log()).asked.at(-1), /extra button/, "a button made by a script");
  await say('go("Two")');
  await say('cards["Home"].Title.text = "Welcome back"');
  eq([await text("Title", "Home"), await say("cards.length"), await say("cards[2].name")], ["Welcome back", "2", '"Two"'], "other cards");
  like(await say('cards["Home"].Title.colour = "red"'), /no property “colour”/, "no such property");
  await clean("catch");

  // Hour 15
  const Q = (right) => ({ parts: [0, 1, 2].map((i) => button("A" + i, L[i === right ? "quiz-right" : "quiz-wrong"])) });
  await make({ cards: { Start: { script: L["quiz-start"], parts: [button("Begin", L["quiz-begin"])] }, Q1: Q(0), Q2: Q(0), Q3: Q(1), Result: { script: L["quiz-result"], parts: [field("Result"), button("Again", L["quiz-again"])] } } });
  await open();
  await click("Begin", "A0", "A0", "A0");
  eq(await text("Result"), "You scored 2 out of 3.", "quiz");
  await click("Again");
  eq([await card(), await say("g.score")], ["Start", "0"], "quiz again");
  await clean("quiz");
  await make({ bg: 'function onNewCard() { print("new") }\nfunction onDeleteCard() { print("gone") }', cards: { A: {}, B: {} } });
  await say('newCard("C")');
  await say('deleteCard(cards["C"])');
  await say("deleteCard()");
  eq([(await log()).print, await card()], [["new", "gone", "gone"], "B"], "making and removing cards");

  // Hour 16, and stepping in Hour 20
  eq(L["slider-again"], L["slider-track"], "Hour 20 shows Hour 16's slider");
  await make({ cards: { A: { parts: [["rect", "Bar", { x: 100, y: 200, w: 300, h: 6 }], ["oval", "Knob", { x: 90, y: 193, w: 20, h: 20 }], field("Level", { text: "0" }), ["button", "Track", { x: 100, y: 190, w: 300, h: 30, script: L["slider-track"] }], ["oval", "Ball", { x: 50, y: 50, w: 20, h: 20 }]] } } });
  const knob = () => page.evaluate(() => W.eng.card.find("Knob").x);
  for (const [m, x, level, k] of [["mouseDown", 250, "50", 240], ["mouseDrag", 1000, "100", 390], ["mouseDrag", -50, "0", 90]]) {
    await send("Track", m, x, 200);
    eq([await text("Level"), await knob()], [level, k], `slider at ${x}`);
  }
  await page.evaluate(() => {
    W.eng.breaks.set(W.eng.card.find("Track").id, new Set([8]));
    W.actions = ["into", "over", "over", "out"];
  });
  await send("Track", "mouseDown", 250, 200);
  eq((await log()).stops.map((s) => [s.name, s.line, s.stack.join(" < ")]), [["mouseDown", 8, "mouseDown"], ["setLevel", 2, "setLevel < mouseDown"], ["setLevel", 3, "setLevel < mouseDown"], ["setLevel", 4, "setLevel < mouseDown"]], "Hour 20: the walk");
  await page.evaluate(() => {
    W.log.stops = [];
    W.eng.breaks.set(W.eng.card.find("Track").id, new Set([3]));
    W.actions = [{ eval: "x = 400" }];
  });
  await send("Track", "mouseDown", 250, 200);
  eq([(await log()).stops[0].answer, await text("Level")], ["400", "100"], "Hour 20: the Immediate line changes a variable");
  await page.evaluate((s) => {
    W.eng.breaks.clear();
    W.eng.card.script = s;
  }, L["ball-follow"] + "\n" + L["ball-keys"]);
  await send(null, "mouseMove", 300, 300);
  for (const k of ["ArrowLeft", "ArrowUp", "x"]) await send(null, "keyDown", k);
  eq(await page.evaluate(() => [W.eng.card.find("Ball").x, W.eng.card.find("Ball").y]), [280, 280], "the ball");
  await clean("slider");

  // Hour 17
  await make({ cards: { Main: { script: L["stopwatch-card"], parts: [field("Display", { text: "0" }), button("StartStop", L["stopwatch-button"], { text: "Start" }), field("Note"), button("Save", L["after-note"])] }, Other: {} } });
  await click("StartStop", "Save");
  eq([await text("StartStop"), await text("Note")], ["Stop", "Saved!"], "stopwatch and note begin");
  await sleep(2300);
  eq([await text("Display"), await text("Note")], ["2", ""], "after two seconds");
  await click("StartStop");
  await sleep(1200);
  eq([await text("Display"), await text("StartStop")], ["2", "Start"], "stopwatch stopped");
  await click("StartStop");
  await say('go("Other")');
  await sleep(1200);
  eq([await text("Display", "Main"), await text("StartStop", "Main")], ["2", "Start"], "stopwatch stops when you leave");
  await clean("stopwatch");
  await make({ cards: { Main: { parts: [field("Display", { text: "0" }), button("StartStop", L["stopwatch-button"])] }, Other: {} } });
  await click("StartStop");
  await say('go("Other")');
  await sleep(2300);
  eq((await log()).errors.map((e) => e[1]), ["There is nothing called “Display”."], "a timer left running");
  // Hour 19's exercise, and its note: tick itself is passed by, what it calls is not
  await page.evaluate(() => W.eng.halt());
  await say('go("Main")');
  await say("g.ticker = null");
  const script19 = (code, line) => page.evaluate(([c, n]) => {
    W.log.stops = [];
    const b = W.eng.card.find("StartStop");
    b.script = c;
    W.eng.breaks.set(b.id, new Set([n]));
  }, [code, line]);
  await script19(L["stopwatch-button"], 6);
  await click("StartStop", "StartStop");
  eq((await log()).stops.map((s) => [s.name, s.line]), [["mouseUp", 6], ["mouseUp", 6]], "Hour 19's exercise");
  await script19(L["stopwatch-button"], 2);
  await click("StartStop");
  await sleep(1300);
  eq((await log()).stops, [], "a breakpoint in tick is passed by");
  await click("StartStop");
  await script19(L["stopwatch-button"].replace("  Display.value += 1", "  bump()") + "\nfunction bump() {\n  Display.value += 1\n}\n", 17);
  await click("StartStop");
  await sleep(1300);
  eq((await log()).stops.map((s) => [s.name, s.line])[0], ["bump", 17], "but not one in what tick calls");
  await page.evaluate(() => W.eng.halt());
  await make({ cards: { A: { script: L["idle-clock"], parts: [field("Clock")] } } });
  await send(null, "idle");
  like(await text("Clock"), /^\d+:\d\d:\d\d/, "clock");
  await say("store.best = 3");
  eq(await page.evaluate(() => W.eng.stack.toDict().store), { best: 3 }, "store");
  await say("g.n = 6");
  eq(await say("g.n * 7"), "42", "g in the Message Box");

  // Hour 18
  await make({ cards: { A: { script: L["todo-open"], parts: [["field", "Todos", { style: "scroll" }], field("Count"), button("Add", L["todo-add"]), button("Done", L["todo-done"])] } } });
  await open();
  eq(await text("Count"), "0 items", "nothing to do");
  await reply("Buy milk", "Feed cat");
  await click("Add", "Add");
  eq([await text("Todos"), await text("Count")], ["Buy milk\nFeed cat", "2 items"], "to-do");
  await click("Done");
  eq([await text("Todos"), (await log()).asked.at(-1), await say("store.added")], ["Feed cat", "Finished “Buy milk”?", "2"], "to-do done");
  await open();
  eq(await text("Count"), "1 item", "one item");
  await reply(null);
  await click("Add");
  eq(await text("Todos"), "Feed cat", "to-do cancelled");
  eq(await say("card.parts.map((p) => p.name)"), '["Todos", "Count", "Add", "Done"]', "names of the parts");
  await clean("to-do");

  // Hour 19
  await make({ cards: { A: { parts: [["field", "Price", { text: "5" }], ["field", "Quantity", { text: "4" }], field("Total"), button("Order", L["bug-hunt"])] } } });
  await click("Order");
  eq((await log()).errors, [["Order", "Field Quantity has no property “vallue”.", 2]], "bug hunt");
  const script = (s) => page.evaluate((x) => {
    W.eng.card.find("Order").script = x;
    W.log.errors = [];
  }, s);
  await script(L["bug-hunt"].replace("vallue", "value"));
  await click("Order");
  eq(await text("Total"), "Total: $205", "joined, not added");
  await say('Quantity.text = "x"');
  await click("Order");
  eq(await text("Total"), "Total: $NaN5", "a word in the field");
  await script(L["bug-fixed"]);
  await click("Order");
  like((await log()).asked.at(-1), /fill in both/, "the repaired script asks");
  await say('Quantity.text = "4"');
  await click("Order");
  eq(await text("Total"), "Total: $25.00", "the repaired script");
  for (const [line, message] of [["Total = 5", "“Total” is an object: set one of its properties, such as Total.text."], ["const a = 1; a = 2", "TypeError: Assignment to constant variable."], ["Total.text()", "TypeError: Total.text is not a function"]]) {
    await script(`function mouseUp() {\n  ${line}\n}`);
    await click("Order");
    eq((await log()).errors.map((e) => e[1]), [message], line);
  }
  await script("function mouseUp() {\n  if (x) {\n}");
  await click("Order");
  like((await log()).errors[0]?.[1], /Unexpected token/, "a missing bracket");
  await page.evaluate((s) => {
    W.eng.card.find("Order").script = s;
    W.eng.trace = true;
    W.eng.reset();
  }, L["bug-hunt"]);
  await click("Order");
  like((await log()).stops.at(-1)?.error, /vallue/, "Hour 20: break on errors");

  // Hour 21
  await make({ cards: { A: {}, Moon: {}, Result: {} } });
  await say('go("Moon", {effect: "iris open"})');
  await say('nextCard({effect: "push left", speed: "fast"})');
  await say('back({effect: "push right"})');
  await say('effect("wipe down", "slow")');
  await say('go("Result")');
  eq((await log()).effects, [["iris open", "normal"], ["push left", "fast"], ["push right", "normal"], ["wipe down", "slow"]], "effects");
  eq(await say('play("flute", "c4q d e f g4h g")'), "undefined", "a tune");
  like(await say('play("nothing")'), /There is no sound called “nothing”/, "no such sound");

  // Hour 24
  const door = (name, script) => ["button", name, { style: "transparent", script }], walk = (room) => `function mouseUp() {\n  walk("${room}")\n}\n`;
  eq(L["house-hall-library"], walk("Library"), "the doors");
  await make({ script: L["house-stack"], bg: L["house-bg"], cards: {
    Hall: { parts: [field("Moves", { bg: true }), field("Inventory", { bg: true }), field("Msg", { bg: true }), door("ToLibrary", walk("Library")), door("ToGarden", walk("Garden")), door("FrontDoor", L["house-frontdoor"])] },
    Library: { parts: [door("ToHall", walk("Hall")), door("Trapdoor", L["house-trapdoor"]), button("Book", L["house-book"])] },
    Garden: { parts: [door("ToHall", walk("Hall")), button("Lamp", L["house-lamp"])] },
    Cellar: { parts: [door("ToLibrary", walk("Library")), button("Key", L["house-lamp"].replace("Lamp", "Key"))] },
    Free: { script: L["house-free"], parts: [field("Result"), button("Again", L["house-again"])] } } });
  await open();
  eq([await card(), await text("Inventory"), await text("Moves")], ["Hall", "You carry: nothing", "Moves: 0"], "house start");
  await click("FrontDoor");
  eq([await card(), await text("Msg")], ["Hall", "The front door is locked."], "locked");
  await click("ToLibrary", "Trapdoor");
  eq([await card(), await text("Msg")], ["Library", "It is pitch dark down there. You need a light."], "dark");
  await click("Book");
  like(await text("Msg"), /dark and damp/, "the book");
  const win = async () => {
    await click("ToGarden", "Lamp");
    eq([await text("Inventory"), await text("Msg"), await say("Lamp.visible")], ["You carry: Lamp", "You take the lamp.", "false"], "the lamp");
    await click("ToHall", "ToLibrary", "Trapdoor", "Key", "ToLibrary", "ToHall");
    eq(await text("Inventory"), "You carry: Lamp, Key", "both");
    await click("FrontDoor");
  };
  await click("ToHall");
  await win();
  eq([await card(), await text("Result"), await text("Msg")], ["Free", "You escaped in 9 moves.  Best ever: 9.", "Free at last!"], "escaped");
  await click("Again");
  eq([await card(), await text("Inventory"), await say('cards["Garden"].Lamp.visible')], ["Hall", "You carry: nothing", "true"], "again");
  await win();
  eq(await text("Result"), "You escaped in 7 moves.  Best ever: 7.", "seven moves");
  await clean("house");
}
