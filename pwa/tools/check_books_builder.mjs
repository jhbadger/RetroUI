// The Builder book's projects, run as Builder runs them, with real clicks and keys.
export default async function ({ page, eq, like, sleep, L }) {
  await page.evaluate(async () => {
    const { launch } = await import("/js/app.js"), { Project, KINDS, defaultForm, newMenuItem } = await import("/js/apps/builder-model.js"), { runProgram } = await import("/js/apps/builder-run.js");
    const { show } = await import("/js/script.js"), files = await import("/js/fs.js");
    const B = (window.B = { files, show });
    // forms: [{name, code, controls: [[kind, name, {props}]], menu: [[name, caption, level, more]]}]
    B.run = async (forms, opts = {}) => {
      B.app?.end();
      Object.assign(B, { out: [], errors: [], stops: [], actions: opts.actions || [], ended: false });
      const p = new Project({ forms: forms.map((f) => ({
        form: { ...defaultForm(), w: 420, h: 420, name: f.name || "Main", title: f.name || "Main", ...f.form, menu: (f.menu || []).map((m) => newMenuItem(...m)) }, code: f.code,
        controls: (f.controls || []).map(([kind, name, more = {}], i) => ({ kind, name, x: 8 + 200 * (i % 2), y: 8 + 48 * (i >> 1), w: KINDS[kind].size[0], h: Math.min(40, KINDS[kind].size[1]), slot: -1, ...KINDS[kind].props, ...(["Label", "Button", "CheckBox", "RadioButton"].includes(kind) ? { text: name } : {}), ...more })),
      })) });
      B.app = await launch({ id: "book", name: "Book", icon: "builder", load: async () => ({ default: async (app) => {
        app.staysOpen = true;
        B.live = null;
        const got = runProgram(p, { app, debug: true, breakpoints: opts.breaks ? [new Set(opts.breaks)] : [], step: opts.step, at: { x: 300, y: 60 }, print: (s) => B.out.push(s), started: (h) => (B.live = h),
          onerror: (m, form, line) => B.errors.push([p.formObject(form), line, m]), onend: () => (B.ended = true),
          onstop: (i) => {
            B.stops.push({ name: i.name, line: i.line, stack: i.stack.map(([n, l]) => `${n} (${l})`).join(" < "), locals: i.locals.map(([k, v]) => `${k} = ${show(v, 1)}`), answers: [] });
            const act = B.actions.shift();
            if (act !== "stay") setTimeout(async () => {
              for (const e of act?.say || []) B.stops.at(-1).answers.push(await B.say(e));
              B.live.rt.resume(typeof act === "string" ? act : act?.then || "run");
            });
          } });
        app.onEnd(() => B.live?.stop());
        if (!opts.nowait) await got;
      } }) });
    };
    B.say = async (s) => {
      try {
        return show(await B.live.evaluate(s), 1);
      } catch (e) {
        return `${e.name}: ${e.message}`;
      }
    };
    B.at = async (s) => {
      const r = (await B.live.evaluate(s + ".widget")).getBoundingClientRect();
      return [r.left, r.top, r.width, r.height];
    };
  });
  const run = (forms, opts) => page.evaluate(([f, o]) => B.run(f, o), [Array.isArray(forms) ? forms : [forms], opts]);
  const say = (s) => page.evaluate((x) => B.say(x), s), get = (k) => page.evaluate((x) => B[x], k);
  const at = async (name, x = null, y = null) => {
    const [l, t, w, h] = await page.evaluate((n) => B.at(n), name);
    return [l + (x ?? Math.min(w / 2, 20)), t + (y ?? h / 2)];
  };
  const click = async (...names) => {
    for (const n of names) {
      await page.mouse.click(...(await at(n)));
      await sleep(130);
    }
  };
  const type = async (name, s) => {
    await click(name);
    await page.keyboard.press("ControlOrMeta+a");
    await page.keyboard.press("Backspace");
    await page.keyboard.type(s);
    await sleep(40);
  };
  const key = async (...ks) => {
    for (const k of ks) await page.keyboard.press(k);
    await sleep(130);
  };
  // the message in front, and an answer to it
  const message = () => page.evaluate(() => [...document.querySelectorAll(".message")].at(-1)?.textContent ?? null);
  const press = async (label) => {
    const spot = await page.evaluate((l) => {
      const r = [...document.querySelectorAll(".buttons .button")].findLast((b) => b.getAttribute("aria-label") === l)?.getBoundingClientRect();
      return r && [r.left + r.width / 2, r.top + r.height / 2];
    }, label);
    if (!spot) return eq(null, label, "a button to press");
    await page.mouse.click(...spot);
    await sleep(160);
  };
  const clean = async (what) => eq(await get("errors"), [], what + ": no errors");
  const T = "TextBox", N = "Label", BT = "Button";

  // Hours 3 and 6
  const greeter = [[N, "Label1"], [T, "Text1", { text: "" }], [BT, "Button1", { default: true }], [N, "Label2", { text: "" }], [BT, "Button2"]];
  await run({ controls: greeter, code: [L["greeter-click"], L["greeter-enter"], L["greeter-load"]].join("\n") });
  await page.keyboard.type("Ada");
  await key("Enter");
  eq(await say("Label2.text"), '"Hello, Ada!"', "greeter, with the cursor already there");
  await type("Text1", "");
  await click("Button1");
  eq(await say("Label2.text"), '"Hello, stranger!"', "greeter, nobody");
  await clean("greeter");
  await run({ controls: greeter, code: `function Form_load() {\n${L.props}${L["text-value"]}}` });
  eq([await get("out"), await say("Text1.text"), await say("Button2.visible"), await say("Text1.width")], [["51", "6"], '"6"', "false", "156"], "Hour 6");
  eq([await say('Text1.text = ""; Text1.value + 1'), await say('Text1.text = "cat"; Text1.value')], ["1", '"cat"'], "values of text boxes");
  await run({ controls: greeter, code: 'function Button1_click() {\n  Label1.txet = "x"\n}\nfunction Button2_click() {\n  Lable2.text = "x"\n}' });
  await click("Button1", "Button2");
  eq(await get("errors"), [["Form", 2, "TypeError: Label1 has no “txet”."], ["Form", 5, "There is nothing called “Lable2”."]], "misspelled");
  await run({ controls: greeter, code: L["form-load"] });
  eq(await say("Form.title"), '"Now with a new title"', "Hour 5");
  await run({ controls: [[N, "Label5"]], code: L["label-click"] });
  await click("Label5");
  eq(await message(), "You clicked the label.", "label click");
  await press("OK");

  // Hour 7
  const tips = [[N, "Label1"], [T, "Bill"], [N, "Label2"], [T, "Percent", { text: "15" }], [BT, "Calc", { default: true }], [N, "Result", { text: "" }]];
  await run({ controls: tips, code: L["tips-first"] });
  await type("Bill", "40");
  await click("Calc");
  eq(await say("Result.text"), '"Tip: 6.00   Total: 46.00"', "tips");
  await type("Bill", "forty");
  await click("Calc");
  eq(await get("errors"), [["Form", 5, "TypeError: total.toFixed is not a function"]], "tips, forty");
  await run({ controls: tips, code: L["tips-guarded"] });
  await type("Bill", "40");
  await key("Enter");
  eq(await say("Result.text"), '"Tip: 6.00   Total: 46.00"', "guarded tips, with Return");
  await type("Bill", "forty");
  await click("Calc");
  eq(await message(), "Please type numbers only.", "guarded tips, forty");
  await press("OK");
  await clean("guarded tips");

  // Hour 8
  await run({ controls: [["TextArea", "Memo1"], [N, "Count"], [T, "User"], [T, "Pass", { password: true }], [BT, "Login"]], code: L.counter + L.login });
  await type("Memo1", "one two  three");
  eq(await say("Count.text"), '"14 characters, 3 words"', "counter");
  await say(L["memo-append"]);
  eq(await say("Memo1.text"), '"one two  threeanother line\\n"', "append");
  await type("User", "guest");
  await type("Pass", "wrong");
  await click("Login");
  eq(await message(), "Wrong name or password.", "login");
  await press("OK");
  await page.keyboard.type("secret");
  await click("Login");
  eq(await message(), "Welcome, guest!", "login, cursor back in the box");
  await press("OK");
  await clean("Hour 8");

  // Hour 9
  await run({ controls: [["CheckBox", "Check1"], [T, "Text1"], ["RadioButton", "Option1"], [N, "Label1"], ["RadioButton", "OptSmall", { group: "s" }], ["RadioButton", "OptMedium", { group: "s" }], ["CheckBox", "Cheese"], ["CheckBox", "Olives"], [BT, "Order"], [N, "Summary"], ["CheckBox", "OptParis"], ["CheckBox", "OptFour"], ["CheckBox", "OptBlue"], [BT, "Score"]],
    code: [L["check-lock"], L["option-click"], L.pizza, L["quiz-score"]].join("\n") });
  await click("Check1", "Option1", "Order");
  eq([await say("Text1.locked"), await say("Label1.text"), await say("Summary.text")], ["true", '"Small"', '"One large pizza with nothing extra"'], "Hour 9");
  await click("OptMedium", "Cheese", "Olives", "Order", "OptParis", "OptBlue", "Score");
  eq([await say("Summary.text"), await message()], ['"One medium pizza with cheese, olives"', "You got 2 out of 3."], "pizza and quiz");
  await press("OK");

  // Hour 10
  await run({ controls: [["ListBox", "Todo", { items: "", h: 90 }], ["ComboBox", "Combo1", { items: "Red, Green" }], [T, "NewItem", { y: 200 }], [BT, "Add", { y: 200 }], [BT, "Done", { y: 250 }]], code: L.todo });
  await type("NewItem", "milk");
  await key("Enter");
  await page.keyboard.type("bread");
  await click("Add", "Done");
  eq(await say("Todo.items"), '["milk", "bread"]', "to-do, nothing chosen");
  await page.mouse.dblclick(...(await at("Todo", 20, 10)));
  await sleep(150);
  eq([await say("Todo.items"), await say("Todo.index")], ['["bread"]', "0"], "to-do, one crossed off");
  for (const [code, want] of [['Todo.items.unshift("a")', '["a", "bread"]'], ["Todo.items.splice(1, 1)", '["a"]'], ['Todo.items = ["a", "b", "c"]', '["a", "b", "c"]'], ["Todo.items.splice(-1, 1)", '["a", "b"]'], ["Todo.items = []", "[]"]]) {
    await say(code);
    eq(await say("Todo.items"), want, code);
  }
  await say('Todo.items = ["a", "b"]');
  eq([await say('Todo.items.includes("b")'), await say('Todo.items.indexOf("x")'), await say("Todo.items.length"), await say("Todo.items[0]")], ["true", "-1", "2", '"a"'], "list expressions");
  await say("Todo.index = 1");
  eq([await say("Todo.text"), await say("Combo1.text.toLowerCase()")], ['"b"', '"red"'], "chosen items");
  await clean("to-do");

  // Hour 11
  await run({ controls: [["Slider", "Slider1"], [N, "Label1"], ["ProgressBar", "Progress1"], [N, "Display", { text: "0.0" }], [BT, "StartStop", { text: "Start" }], [BT, "Reset"], ["Timer", "Tick", { interval: 100, enabled: false }]], code: L.slider + L.stopwatch });
  await page.mouse.click(...(await at("Slider1", 100)));
  await sleep(100);
  like(await say("Label1.text"), /^"Volume: [1-9]\d*"$/, "slider");
  await say(L.progress);
  eq([await say("Progress1.value"), await say("Progress1.value = 900; Progress1.value")], ["50", "200"], "progress");
  await click("StartStop");
  await sleep(1000);
  await click("StartStop");
  const first = Number(JSON.parse(await say("Display.text")));
  eq(first > 0.8 && first < 1.7, true, `stopwatch says ${first}`);
  await click("StartStop");
  await sleep(500);
  await click("StartStop");
  eq(Number(JSON.parse(await say("Display.text"))) > first + 0.3, true, "stopwatch goes on from there");
  await click("Reset");
  eq([await say("Display.text"), await say("StartStop.text")], ['"0.0"', '"Start"'], "stopwatch reset");
  await clean("stopwatch");
  await run({ controls: [["ProgressBar", "Progress1", { maximum: 10, value: 10 }], [N, "Label1"], ["Timer", "Timer1", { interval: 30 }]], code: L.countdown });
  await sleep(700);
  eq([await say("Label1.text"), await message(), await say("Timer1.enabled")], ['"0 seconds left"', "Time's up!", "false"], "countdown");
  await press("OK");
  await run({ controls: [[BT, "Launch"], [N, "Label1"]], code: L.launch });
  await click("Launch");
  eq([await say("Label1.text"), await say("Launch.enabled")], ['"3"', "false"], "launch begins");
  await sleep(3200);
  eq([await say("Label1.text"), await say("Launch.enabled")], ['"Lift off!"', "true"], "launch");
  await clean("launch");

  // Hour 12
  const inked = (name, x, y) => page.evaluate(async ([n, a, b]) => {
    const c = (await B.live.evaluate(n + ".widget")).querySelector("canvas"), k = c.width / c.getBoundingClientRect().width;
    return [...c.getContext("2d").getImageData(a * k, b * k, 1, 1).data];
  }, [name, x, y]);
  await run({ controls: [["Canvas", "Canvas1", { h: 120, w: 200 }]], code: L["canvas-load"] });
  eq([await inked("Canvas1", 20, 20), await inked("Canvas1", 60, 35), await inked("Canvas1", 150, 45)], [[255, 255, 0, 255], [255, 0, 0, 255], [173, 216, 230, 255]], "canvas");
  await clean("canvas");
  await run({ controls: [["Canvas", "Pad", { h: 150, w: 200 }], ["ComboBox", "Ink", { items: "black, red, green, blue", index: 1 }], [BT, "Clear", { y: 200 }]], code: L.sketch });
  await page.mouse.move(...(await at("Pad", 20, 50)));
  await page.mouse.down();
  await page.mouse.move(...(await at("Pad", 120, 50)), { steps: 5 });
  await page.mouse.up();
  await page.mouse.move(...(await at("Pad", 20, 120)));
  eq([(await inked("Pad", 70, 50))[0], (await inked("Pad", 70, 85))[3]], [255, 0], "sketch");
  await click("Clear");
  eq((await inked("Pad", 70, 50))[3], 0, "sketch cleared");
  await clean("sketch");

  // Hour 13
  await run({ controls: [[T, "Price", { text: "2.5" }], [T, "Qty"], [N, "Total"], [BT, "Hit"], [N, "Label1"]], code: L["show-total"] + L.score + L.unload });
  await type("Qty", "4");
  await click("Hit", "Hit");
  eq([await say("Total.text"), await say("Label1.text")], ['"10.00"', '"Score: 2"'], "Hour 13");
  await type("Qty", "x");
  eq(await say("Total.text"), '"NaN"', "a word times a price");
  const closeBox = () => page.evaluate(() => void B.live.evaluate("Form.close()"));
  await closeBox();
  await sleep(200);
  eq(await message(), "Quit without saving?", "unload asks");
  await press("No");
  eq(await get("ended"), false, "unload refused");
  await closeBox();
  await sleep(200);
  await press("Yes");
  eq(await get("ended"), true, "unload agreed");

  // Hour 14
  await run({ controls: [[T, "Text1"], [T, "Code"], [T, "Age"], ["Canvas", "Canvas1", { h: 60 }], ["Canvas", "Field", { h: 60, y: 200 }], [N, "Where"], [BT, "Go", { y: 300 }]], code: [L["no-digits"], L["upper-only"], L.dots, L.where, L.age].join("\n") });
  await type("Text1", "abc123");
  await type("Code", "aB1c");
  await type("Age", "ten");
  await click("Text1");
  eq([await say("Text1.text"), await say("Code.text"), await say("Age.back")], ['"abc"', '"AB1C"', '"#ffcccc"'], "keys");
  await type("Age", "10");
  await click("Text1");
  eq(await say("Age.back"), '""', "age put right");
  await page.mouse.click(...(await at("Canvas1", 30, 30)));
  await sleep(80);
  eq((await inked("Canvas1", 30, 30))[2], 255, "dots");
  await page.mouse.click(...(await at("Canvas1", 50, 30)), { button: "right" });
  await sleep(80);
  eq((await inked("Canvas1", 30, 30))[3], 0, "dots cleared with the right button");
  await page.mouse.move(...(await at("Field", 12, 34)));
  await sleep(80);
  eq(await say("Where.text"), '"x=12  y=34"', "where");
  await say(L.pointer);
  eq(await say("Go.pointer"), '"hand"', "pointer");
  await clean("Hour 14");
  await run({ controls: [[N, "Label1"]], code: L["escape-closes"] });
  await click("Label1");
  await key("Escape");
  eq(await get("ended"), true, "Escape closes, with no text box about");

  // Hour 15
  const nine = (name, n) => Array.from({ length: n }, (_, i) => [BT, name, { slot: i, text: name === "Digit" ? String(i) : "", w: 40, h: 26, x: 8 + 48 * (i % 5), y: 60 + 32 * Math.floor(i / 5) }]);
  await run({ controls: [[N, "Display", { text: "" }], [BT, "Clear"], ...nine("Digit", 10)], code: L.digits + L["digit-loop"] });
  await click("Digit[3]", "Digit[0]", "Digit[7]");
  eq([await say("Display.text"), await say("Digit.length"), await say("Digit[4].tip")], ['"307"', "10", '"Digit 4"'], "digits");
  await click("Clear");
  eq(await say("Display.text"), '""', "digits cleared");
  await run({ controls: [[N, "Turn"], ...nine("Cell", 9)], code: L.tictactoe });
  await click("Cell[4]", "Cell[4]", "Cell[0]");
  eq([await say("Cell[4].text"), await say("Cell[0].text"), await say("Turn.text")], ['"X"', '"O"', '"X to play"'], "tic-tac-toe");
  await clean("tic-tac-toe");
  await run({ controls: [["Slider", "Slider1"], ...nine("Size", 3)], code: L["tour-size"] });
  await click("Size[2]");
  eq(await say("Slider1.value"), "15", "sizes");

  // Hours 16 and 18: Text Pad
  const menu = [["mnuFile", "File"], ["mnuNew", "New", 1], ["mnuOpen", "Open…", 1, { shortcut: "Cmd+O" }], ["mnuSave", "Save…", 1, { shortcut: "Cmd+S" }], ["mnuItem", "-", 1], ["mnuQuit", "Quit", 1], ["mnuEdit", "Edit"], ["mnuClear", "Clear", 1], ["mnuBig", "Big Text", 1, { checkable: true, shortcut: "F3" }], ["mnuHelp", "Help"], ["mnuAbout", "About…", 1]];
  await run({ menu, controls: [["TextArea", "Pad", { h: 100 }], ["TextArea", "Memo1", { h: 40 }]], code: L["textpad-menu"].replace(/function mnuNew_click\(\) \{.*?\n\}\n/s, "") + L["textpad-files"] + L["textpad-new"] + L["menu-big"] });
  await clean("Text Pad starts");
  await say('mnuSave.enabled = false; mnuFile.caption = "File (3)"; mnuSave.enabled = true');
  await type("Pad", "my letter");
  await page.keyboard.press("ControlOrMeta+s");
  await sleep(400);
  await key("Enter");
  await sleep(400);
  eq([await say("current"), await page.evaluate(() => B.files.text("/Documents/Untitled.txt").catch(String))], ['"/Documents/Untitled.txt"', "my letter"], "Text Pad saves");
  await key("F3");
  eq([await say("mnuBig.checked"), await say("Memo1.fontsize")], ["true", "20"], "big text");
  await clean("Text Pad");

  // Hour 17
  await run([{ controls: [[N, "Greeting", { text: "Hi" }], [BT, "Options"]], code: L["prefs-main"] }, { name: "Prefs", controls: [[T, "NewText"], [BT, "OkBtn", { default: true }], [BT, "CancelBtn"]], code: L["prefs-dialog"] }]);
  await click("Options");
  eq(await say("NewText.text"), '"Hi"', "settings filled in");
  await type("NewText", "Good day");
  await click("OkBtn");
  eq([await say("Greeting.text"), await say("Prefs.visible")], ['"Good day"', "false"], "settings accepted");
  await say(L["form-props"]);
  eq([await say("Prefs.title"), await say("Prefs.width"), await say("Form.score = 0; Form.score")], ['"Preferences"', "300", "0"], "form properties");
  await clean("settings");
  await run([{ controls: [[BT, "Go"]], code: "function Go_click() {\n" + L.boxes + "print(answer, choice, name)\n}" }, { name: "Form2", code: "" }]);
  await click("Go");
  await press("OK");
  await press("No");
  await press("Discard");
  await press("Cancel");
  eq(await get("out"), ["No Discard null"], "boxes");
  await run({ controls: [[BT, "Rename"], [N, "Label1", { text: "Old" }]], code: L.rename });
  await click("Rename");
  await page.keyboard.type("New");
  await key("Enter");
  await sleep(150);
  eq(await say("Label1.text"), '"New"', "rename");

  // Hour 18
  await run({ controls: [["TextArea", "Pad"], [BT, "OpenNotes"], [T, "Text1"]], code: L["try-catch"] + L.settings });
  await clean("settings, the first time");
  await click("OpenNotes");
  like(await message(), /There is no file called “notes.txt”\./, "no notes");
  await press("OK");
  await type("Text1", "Ada");
  await closeBox();
  await sleep(300);
  eq([await get("ended"), await page.evaluate(() => B.files.text("/Documents/greeter.json"))], [true, '{"name":"Ada"}'], "settings written on the way out");
  await run({ controls: [["TextArea", "Pad"], [BT, "OpenNotes"], [T, "Text1"]], code: L["try-catch"] + L.settings });
  eq(await say("Text1.text"), '"Ada"', "settings read");

  // Hours 19 and 20
  const avg = { controls: [[T, "Num"], [BT, "Go"], [N, "Out", { text: "" }]], code: L.average }, lines = L.average.split("\n");
  like(lines[10], /^ {2}Out\.text = /, "line 11");
  like(lines[9], /^ {2}const nums = /, "line 10");
  await run(avg);
  await type("Num", "4, 8, 15");
  await click("Go");
  eq(await say("Out.text"), '"Average: 9.0"', "average");
  await run(avg, { breaks: [11] });
  await type("Num", "4, 8, fifteen");
  await click("Go");
  await sleep(100);
  eq((await get("stops")).map(({ name, line, stack, locals }) => [name, line, stack, locals]), [["Go_click", 11, "Go_click (11)", ["nums = [4, 8, NaN]"]]], "stopped at line 11");
  eq(await say("Out.text"), '"Average: NaN"', "average of a word");
  await run(avg, { breaks: [11], actions: [{ say: ["nums", "nums.length", "average(nums)", "Out.text", 'Out.text = "Hello from the debugger"', "Out.text"] }] });
  await type("Num", "4, 8, 15");
  await click("Go");
  await sleep(200);
  eq((await get("stops"))[0].answers, ["[4, 8, 15]", "3", "9", '""', '"Hello from the debugger"', '"Hello from the debugger"'], "Immediate");
  await run(avg, { breaks: [10], actions: Array(20).fill("into") });
  await type("Num", "4, 8, 15");
  await click("Go");
  await sleep(400);
  const walk = await get("stops"), totals = [...new Set(walk.flatMap((s) => s.locals.filter((x) => x.startsWith("total = "))))];
  eq([walk[1].line, walk[1].locals, totals, walk[2].name, walk[2].stack], [11, ["nums = [4, 8, 15]"], ["total = 0", "total = 4", "total = 12", "total = 27"], "average", walk[2].stack], "Step Into");
  like(walk[2].stack, /^average \(\d+\) < Go_click \(11\)$/, "call stack");
  await run(avg, { breaks: [10], actions: ["into", "over"] });
  await type("Num", "4, 8, 15");
  await click("Go");
  await sleep(200);
  eq((await get("stops")).map((s) => s.name), ["Go_click", "Go_click"], "Step Over");
  await run(avg, { breaks: [3], actions: [{ say: ["total = 100"] }] });
  await type("Num", "4, 8, 15");
  await click("Go");
  await sleep(200);
  eq(await say("Out.text"), '"Average: 42.3"', "total started at 100");
  await run({ ...avg, code: L.average.replace(/function Go_click.*/s, "") + L["average-fixed"] });
  await type("Num", "4, fifteen");
  await click("Go");
  eq(await message(), "Type numbers separated by commas.", "average mended");
  await press("OK");
  await run({ controls: greeter, code: L["greeter-load"] }, { step: true });
  await sleep(100);
  eq((await get("stops"))[0]?.name, "Form_load", "Step Into with nothing running");

  // Hours 21 and 22
  await run({ controls: greeter.concat([["TextArea", "Memo1"], [BT, "Paint"]]), code: L.widget + L["choose-colour"] });
  await say(L.colours);
  eq([await say("Text1.widget.placeholder"), await say("Memo1.back")], ['"Type here"', '"lightyellow"'], "Hours 21 and 22");
  await click("Paint");
  await press("OK");
  eq(await say("Label1.fore"), '"#ff8800"', "colour chosen");
  await clean("Hour 22");
  await run({ controls: [[N, "Label1"], [BT, "Fetch"]], code: L.fetch });
  await page.route("https://example.com/news.json", (r) => r.fulfill({ json: { headline: "Made up" }, headers: { "access-control-allow-origin": "*" } }));
  await click("Fetch");
  await sleep(200);
  eq(await say("Label1.text"), '"Made up"', "fetch");

  // Hour 24
  const game = { menu: [["mnuGame", "Game"], ["mnuNew", "New Game", 1, { shortcut: "F2" }], ["mnuSep", "-", 1], ["mnuQuit", "Quit", 1], ["mnuHelp", "Help"], ["mnuAbout", "About…", 1]], form: { w: 336, h: 328 }, code: L.bullseye, controls: [[N, "ScoreLbl", { text: "Score: 0" }], [N, "BestLbl", { text: "Best: 0" }],
    ["Canvas", "Field", { x: 8, y: 32, w: 320, h: 240 }], ["ProgressBar", "TimeBar", { x: 8, y: 280, maximum: 30, value: 30 }], [BT, "NewGame", { x: 8, y: 300, default: true }], ["Timer", "Mover", { interval: 900, enabled: false }], ["Timer", "Clock", { interval: 1000, enabled: false }]] };
  await run(game);
  await clean("bullseye starts");
  await click("NewGame");
  await say("Mover.enabled = false; Clock.interval = 20");
  for (let i = 0; i < 3; i++) await page.mouse.click(...(await at("Field", Number(await say("tx")), Number(await say("ty")))));
  await sleep(1500);
  eq([await message(), await say("BestLbl.text"), await say("playing")], ["New best score: 3!", '"Best: 3"', "false"], "bullseye");
  await press("OK");
  await key("F2");
  eq([await say("playing"), await say("ScoreLbl.text")], ["true", '"Score: 0"'], "bullseye again, with F2");
  await run(game);
  eq(await say("BestLbl.text"), '"Best: 3"', "bullseye remembers");
  await clean("bullseye");
  await page.evaluate(() => B.app.end());
}
