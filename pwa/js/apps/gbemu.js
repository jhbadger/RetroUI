// Game Boy: plays the cartridges of the Game Boy and the Game Boy Color.
//
// The machine itself is in gbemu/core.js, and knows nothing of windows.  This is the list
// to choose a cartridge from, the screen, the buttons, and what is kept on the disk.
import * as fs from "../fs.js";
import { Button, Check, Label, List, Var, h, row, spring } from "../ui.js";
import { alert, confirm, openFile } from "../dialogs.js";
import { launch } from "../app.js";
import { activeWindow, area } from "../windows.js";
import { menuOpen } from "../menus.js";
import { helpWindow, toBlob, toCanvas } from "./common.js";
import { FRAME, GREYS, GameBoy, H, KEYS, W, colors } from "./gbemu/core.js";
import { header } from "./gbemu/cart.js";
import { EXTS, FOLDER, bring, cartridges, gather, inFolder, readRom, savePlaces } from "./gbemu/disk.js";
import { Player } from "./gbemu/player.js";

const BOARD = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", KeyW: "up", KeyS: "down", KeyA: "left", KeyD: "right",
  KeyX: "a", KeyK: "a", KeyZ: "b", KeyJ: "b", Enter: "start", Backspace: "select", ShiftRight: "select", ShiftLeft: "select" };
const PAD = ["b", "a", "b", "a", null, null, null, null, "select", "start", null, null, "up", "down", "left", "right"]; // the buttons of a gamepad, by number
const HELP = `A keyboard

  Arrows, or W A S D     the cross
  X or K                 A
  Z or J                 B
  Enter                  Start
  Shift or Backspace     Select

  P                      pause
  Tab, held              faster
  F5                     save the state
  F8                     go back to it

Many Color cartridges also play on the original Game Boy.  To play them that way,
tick Original Game Boy, on the list of cartridges or below the picture.  The few
made for the Color alone play on that whatever is ticked.

A gamepad works too: its cross or left stick, the right button for A, the lower
one for B.  On a touch screen there are buttons below the picture (View > Buttons
on the Screen).

Cartridges and saved games are kept in the Gameboy folder, on the Disk.  What a
game saves by itself is beside its cartridge, in a file with the same name that
ends in .sav, which other emulators can read (and theirs can be put there).  A
state is another thing: all of the machine, at one moment.  There is one for each
cartridge, in the same folder, and it ends in .state.

In the Terminal:  gbemu cart.gb`;
const ink = (...sets) => sets.map((s) => s.split(" ").map((c) => (0xff000000 | (parseInt(c.slice(4), 16) << 16) | (parseInt(c.slice(2, 4), 16) << 8) | parseInt(c.slice(0, 2), 16)) >>> 0));
const same = (s) => ink(s, s, s), RED = "ffffff ff8484 943a3a 000000", LEAF = "ffffff 7bff31 008400 000000", BLUE = "ffffff 63a5ff 0000ff 000000";
const INKS = { // for games without colours: the background's four, and the objects' two sets
  green: ["Green", same("9bbc0f 8bac0f 306230 0f380f")], pocket: ["Pocket", same("c4cfa1 8b956d 4d533c 1f1f1f")], grey: ["Black and White", GREYS],
  color: ["Colored: Green and Red", ink("ffffff 7bff31 0063c5 000000", RED, RED)], red: ["Colored: Red", ink(RED, LEAF, BLUE)], blue: ["Colored: Blue", ink(BLUE, RED, LEAF)], brown: ["Colored: Brown", same("ffffff ffad63 843100 000000")],
};
const playing = new Map(); // path -> window: two of the same would write over each other's saved games

export default async function gbemu(app, file) {
  app.aboutText = "Plays the cartridges of the Game Boy and the Game Boy Color.\n\nNone come with it.  Use copies of your own, or the many that people write today and give away.";
  if (file && fs.stat(file)?.dir) file = null;
  if (playing.has(file)) return playing.get(file).activate();

  let gb = null, path = null, sav = null, player = null, paused = false, busy = 0, fast = false, last = 0, owed = 0, cost = 5, rest = 0, held = new Set(), unsaved = 0, complained = false;
  const keys = new Set(), touches = new Map(), touch = matchMedia("(pointer: coarse)").matches;
  const look = new Var(app.get("ink", "green")), first = new Var(app.get("first", false)), volume = new Var(app.get("volume", 70));
  let washed = app.get("washed", true), whole = app.get("whole", !touch), buttons = app.get("buttons", touch), behind = app.get("behind", false);

  // ------------------------------------------------------------- choosing a cartridge
  const list = List([], { render: (p) => h("span", fs.base(p), h("span.gb-where", fs.dirname(p).slice(1).replaceAll("/", " ▸ "))), onselect: () => (playBtn.disabled = false), onopen: (p) => begin(p) });
  const none = Label("There are no cartridges on the disk yet.\n\nPut .gb or .gbc files in the Gameboy folder, bring one in from this device, or drop one on the desktop.", { className: "message" });
  const playBtn = Button("Play", () => list.item && begin(list.item), { isDefault: true, minWidth: 80, disabled: true });
  const tidy = Button("Move All to Gameboy…", collect, { tip: "Puts the cartridges that are elsewhere on the disk, and their saved games, in the Gameboy folder" });
  const home = h("div.gb-home", row(Label("Choose a cartridge:"), spring(), tidy), list, none, Check("Original Game Boy, for Color games that allow it", first, (v) => app.set({ first: v })), row(Button("From This Device…", fromDevice), Button("Open…", choose), spring(), playBtn));
  let turn = 0;
  async function refresh() {
    if (gb) return;
    const mine = ++turn, all = await cartridges(), recent = app.get("last");
    if (mine !== turn || app.ended) return;
    const was = list.item ?? recent;
    list.setItems(all);
    list.hidden = !(none.hidden = !!all.length);
    if (all.length) list.select(Math.max(0, all.indexOf(was)), false);
    playBtn.disabled = !list.item;
    tidy.hidden = all.every(inFolder);
  }
  async function collect() {
    const there = (await cartridges()).filter((p) => !inFolder(p) && !playing.has(p)), n = there.length;
    if (!n || !(await confirm(`Move ${n === 1 ? `“${fs.base(there[0])}”` : `${n} cartridges`} to the Gameboy folder, with any saved games?`, { yes: "Move", owner: win }))) return;
    try {
      const left = await gather(there), last = app.get("last");
      if (there.includes(last) && !left.includes(last)) app.set({ last: fs.join(FOLDER, fs.base(last)) });
      if (left.length) await alert(`Left where they were, as their names are taken:\n\n${left.map((p) => p.slice(1).replaceAll("/", " ▸ ")).join("\n")}`, { owner: win });
    } catch (e) {
      await alert(`Not all could be moved.\n\n${e.message}`, { icon: "stop", owner: win });
    }
    refresh();
  }
  async function fromDevice() {
    const [f] = await waiting(() => fs.pickFromDevice());
    if (f && !app.ended) await begin(await bring(f));
  }
  async function choose() {
    const p = await waiting(() => openFile({ title: "Open a Cartridge", exts: EXTS, dir: FOLDER, owner: win }));
    if (p) await begin(p);
  }
  /** the game stands still meanwhile */
  async function waiting(fn) {
    busy++;
    try {
      return await fn();
    } finally {
      busy--;
      win.focusEl?.focus({ preventScroll: true });
    }
  }

  // ------------------------------------------------------------- the screen
  const canvas = h("canvas.gb-screen", { width: W, height: H, tabIndex: 0, ariaLabel: "The Game Boy's screen" }), g = canvas.getContext("2d", { alpha: false }), image = new ImageData(W, H), dots = new Uint32Array(image.data.buffer);
  const cross = h("div.gb-cross", h("i"), h("i")), btn = (key, name) => h(`div.gb-button.gb-${key}`, { ariaLabel: name }, h("span", name));
  const pads = { a: btn("a", "A"), b: btn("b", "B"), select: btn("select", "Select"), start: btn("start", "Start") };
  const glass = h("div.gb-glass", canvas), left = h("div.gb-left", cross), middle = h("div.gb-middle", pads.select, pads.start), right = h("div.gb-right", pads.b, pads.a);
  const machine = h("div.gb-machine", { hidden: true }, glass, left, middle, right), status = h("div.status");
  const force = Check("Original Game Boy", first, machineIs), foot = h("div.gb-foot", { hidden: true }, status, force);
  function fit() {
    machine.classList.toggle("bare", !buttons);
    machine.classList.toggle("wide", machine.clientWidth > machine.clientHeight * 1.2);
    const d = devicePixelRatio || 1, room = Math.min((glass.clientWidth * d) / W, (glass.clientHeight * d) / H), k = Math.max(whole ? Math.floor(room) : room, 0.5);
    canvas.style.width = (W * k) / d + "px";
    canvas.style.height = (H * k) / d + "px";
  }
  function draw() {
    dots.set(gb.front);
    g.putImageData(image, 0, 0);
  }
  const paint = () => gb?.paint((INKS[look.value] ?? INKS.green)[1], colors(washed));
  /** whether the cartridge plays on either Game Boy */
  const either = () => !!gb?.cart.info.color && !gb.cart.info.colorOnly;
  function say() {
    force.hidden = !either();
    status.textContent = !gb ? "" : [fs.stem(path), gb.color ? "Game Boy Color" : "Game Boy", paused && "paused (P goes on)", fast && "fast"].filter(Boolean).join("  •  ");
  }

  // ------------------------------------------------------------- a game
  const statePath = (dir = FOLDER) => `${dir}/${fs.stem(path)}-${gb.cart.info.check.toString(16).padStart(4, "0")}.state`;
  const savedState = () => [statePath(), statePath("/Documents/.gbemu")].find(fs.exists); // (they were kept in the second once)
  async function begin(p) {
    if (playing.has(p) && playing.get(p) !== win) return playing.get(p).activate();
    try {
      await keep();
      const rom = await readRom(p), places = savePlaces(p), charge = places.from ? await fs.bytes(places.from) : null;
      if (app.ended) return;
      player ??= new Player(volume.value);
      const next = new GameBoy(rom, { color: !first.value || header(rom).colorOnly, rate: player.rate });
      if (charge && next.cart.battery) next.cart.charge(charge);
      playing.delete(path);
      [gb, path, sav, paused, owed, rest, unsaved, held] = [next, p, places.to, false, 0, 0, 0, new Set()];
      playing.set(p, win);
    } catch (e) {
      return alert(`“${fs.base(p)}” could not be played.\n\n${e.message}`, { icon: "stop", owner: win });
    }
    app.set({ last: p });
    paint();
    win.title = fs.stem(p);
    home.hidden = true;
    machine.hidden = foot.hidden = false;
    win.focusEl = canvas;
    canvas.focus({ preventScroll: true });
    fit();
    say();
  }
  async function eject() {
    await keep();
    playing.delete(path);
    gb = path = null;
    win.title = "Game Boy";
    home.hidden = false;
    machine.hidden = foot.hidden = true;
    win.focusEl = list.list;
    list.list.focus();
    refresh();
  }
  /** writes down what the cartridge's battery would keep */
  async function keep() {
    if (!gb?.cart.battery || !(unsaved || gb.cart.changed || gb.cart.clocked)) return;
    unsaved = 0;
    gb.cart.changed = false;
    try {
      await fs.write(sav, gb.cart.battered());
      complained = false;
    } catch (e) {
      unsaved = 1;
      if (!complained && !app.ended) alert(`The saved game could not be written.\n\n${e.message}`, { icon: "stop", owner: win });
      complained = true;
    }
  }
  app.every(1000, () => { // when the game has finished writing, or has been at it for a while
    if (!gb) return;
    if (gb.cart.changed) {
      gb.cart.changed = false;
      if (++unsaved > 20) keep();
    } else if (unsaved) keep();
  });
  async function saveState() {
    if (!gb) return;
    try {
      await fs.write(statePath(), gb.freeze());
      status.textContent = "The state is saved (F8 goes back to it)";
    } catch (e) {
      alert(`The state could not be saved.\n\n${e.message}`, { icon: "stop", owner: win });
    }
  }
  async function loadState() {
    if (!gb) return;
    const from = savedState();
    if (!from) return void (status.textContent = "No state has been saved (F5 saves one)");
    try {
      gb.thaw(await fs.bytes(from));
      gb.cart.changed = true; // (its saved game is that of the state, now)
      draw();
      say();
    } catch (e) {
      alert(`The state could not be used.\n\n${e.message}`, { icon: "stop", owner: win });
    }
  }
  const restart = async (why, yes = "Restart") => (await waiting(() => confirm(why, { yes, owner: win }))) && (await begin(path), true);
  async function machineIs() {
    if (first.value === !gb.color) app.set({ first: first.value }); // (it is that one already)
    else if (await restart("The other Game Boy begins the game again.  What has not been saved in the game is lost.")) app.set({ first: first.value });
    else first.value = !gb.color;
  }
  async function picture() {
    const big = toCanvas(canvas, W * 4, H * 4), c = big.getContext("2d");
    c.imageSmoothingEnabled = false;
    c.drawImage(canvas, 0, 0, W * 4, H * 4);
    const p = await fs.write(fs.unused(`/Pictures/${fs.stem(path)}.png`), await toBlob(big));
    status.textContent = `The picture is ${fs.base(p)}, in Pictures`;
  }
  const pause = (on = !paused) => {
    paused = on;
    say();
    if (on) keep();
  };

  // ------------------------------------------------------------- time
  let frame = requestAnimationFrame(function loop(t) {
    frame = requestAnimationFrame(loop);
    const gone = t - last, front = activeWindow() === win;
    last = t;
    if (!gb) return;
    if (!front) {
      keys.clear();
      fast = false;
    }
    press(front && !menuOpen() ? gamepad() : []);
    const still = paused || busy || menuOpen() || (!front && !behind);
    if (still || gone > 1000) rest += gone;
    if (still) return;
    if (rest >= 1000) { // the cartridge's clock went on meanwhile
      gb.cart.pass(rest / 1000);
      rest %= 1000;
    }
    owed = Math.min(owed + (Math.min(gone, 100) / 1000) * (4194304 / FRAME) * (fast ? 4 : 1), 8);
    const n = Math.min(Math.floor(owed), Math.max(1, Math.floor(40 / cost))); // (no more than there is time for)
    if (!n) return;
    const from = performance.now();
    gb.frames(n);
    cost += ((performance.now() - from) / n - cost) * 0.2; // ms for a picture, lately
    owed -= n;
    if (owed >= 1) owed %= 1; // (too slow a computer: the game slows down with it)
    if (fast) gb.sound.take();
    else player.play(gb.sound);
    draw();
  });

  // ------------------------------------------------------------- buttons
  function press(more = []) {
    if (!gb) return;
    const now = new Set([...keys].map((k) => BOARD[k]).concat(more, ...touches.values()));
    if (now.has("left") && now.has("right")) now.delete("left"); // (its cross cannot do that, and games go wrong)
    if (now.has("up") && now.has("down")) now.delete("up");
    if (now.size === held.size && [...now].every((k) => held.has(k))) return; // (this is asked for every picture)
    for (const k of Object.keys(KEYS)) if (now.has(k) !== held.has(k)) gb.press(k, now.has(k));
    held = now;
    for (const [k, el] of Object.entries(pads)) el.classList.toggle("on", now.has(k));
    for (const k of ["up", "down", "left", "right"]) cross.classList.toggle(k, now.has(k));
  }
  function gamepad() {
    const out = [];
    for (const p of navigator.getGamepads?.() || []) if (p?.connected) {
      p.buttons.forEach((b, i) => b.pressed && PAD[i] && out.push(PAD[i]));
      const [x = 0, y = 0] = p.axes;
      if (Math.abs(x) > 0.5) out.push(x < 0 ? "left" : "right");
      if (Math.abs(y) > 0.5) out.push(y < 0 ? "up" : "down");
    }
    return out;
  }
  /** the buttons under a finger: two at once between A and B, or at a corner of the cross */
  function under(e) {
    const out = [], c = cross.getBoundingClientRect(), r = c.width / 2, x = (e.clientX - c.left) / r - 1, y = (e.clientY - c.top) / r - 1, far = Math.hypot(x, y);
    if (far < 1.7) {
      if (far < 0.2) return out;
      if (Math.abs(x) > far * 0.4) out.push(x < 0 ? "left" : "right");
      if (Math.abs(y) > far * 0.4) out.push(y < 0 ? "up" : "down");
      return out;
    }
    for (const [k, el] of Object.entries(pads)) {
      const b = el.getBoundingClientRect(), m = 14;
      if (e.clientX > b.left - m && e.clientX < b.right + m && e.clientY > b.top - m && e.clientY < b.bottom + m) out.push(k);
    }
    return out;
  }
  machine.addEventListener("pointerdown", (e) => {
    player?.wake();
    if (e.button || !buttons || glass.contains(e.target)) return;
    e.preventDefault();
    machine.setPointerCapture(e.pointerId);
    touches.set(e.pointerId, under(e));
    press();
  });
  machine.addEventListener("pointermove", (e) => {
    if (!touches.has(e.pointerId)) return;
    touches.set(e.pointerId, under(e));
    press();
  });
  for (const k of ["pointerup", "pointercancel", "lostpointercapture"]) machine.addEventListener(k, (e) => touches.delete(e.pointerId) && press());

  // ------------------------------------------------------------- the window
  const room = area(), tiny = room.w < 720 || room.h < 560, it = (label, command, accel, more) => ({ label, command, accel, ...more }), off = () => !gb;
  const flip = (key, value) => {
    app.set({ [key]: value });
    paint();
    fit();
  };
  const loud = (v) => it(v ? `${v}%` : "Off", () => {
    app.set({ volume: v });
    if (player) player.volume = v;
  }, null, { radio: volume, value: v });
  const win = app.window({ title: "Game Boy", width: tiny ? room.w : 500, height: tiny ? room.h - 50 : buttons ? 620 : 490, minWidth: 240, minHeight: 240, menus: [
    ["File", [it("Open…", choose, "Cmd+O"), it("From This Device…", fromDevice), it("Choose Another", eject, null, { disabled: off }), it("Show the Gameboy Folder", () => launch("files", fs.exists(FOLDER) ? FOLDER : "/")), "-", it("Save Picture", picture, null, { disabled: off }), "-", it("Close", () => win.close(), "Cmd+W")]],
    ["Game", () => [it("Pause", () => pause(), "P", { check: () => paused, disabled: off }), it("Restart", () => restart("Begin the game again?  What has not been saved in the game is lost."), null, { disabled: off }), "-",
      it("Save State", saveState, "F5", { disabled: off }), it("Load State", loadState, "F8", { disabled: () => !gb || !savedState() }), "-",
      it("On a Game Boy Color", machineIs, null, { radio: first, value: false, disabled: () => !gb?.cart.info.color }), it("On the Original Game Boy", machineIs, null, { radio: first, value: true, disabled: () => !either() }), "-",
      it("Play On Behind Other Windows", () => flip("behind", (behind = !behind)), null, { check: () => behind }), it("Keys…", () => helpWindow(app, "Keys", HELP, win))]],
    ["View", () => [...Object.entries(INKS).map(([value, [label]]) => it(label, () => flip("ink", look.value), null, { radio: look, value })), "-",
      it("Colors as on Its Screen", () => flip("washed", (washed = !washed)), null, { check: () => washed }), it("Whole Pixels Only", () => flip("whole", (whole = !whole)), null, { check: () => whole }), it("Buttons on the Screen", () => flip("buttons", (buttons = !buttons)), null, { check: () => buttons })]],
    ["Sound", [0, 10, 25, 40, 55, 70, 85, 100].map(loud)],
  ] }, home, machine, foot);
  win.focusEl = list.list;
  win.onresize = fit;
  win.onkey = (e) => {
    player?.wake();
    if (!gb || e.metaKey || e.ctrlKey || e.altKey) return;
    if (BOARD[e.code]) {
      e.preventDefault();
      keys.add(e.code);
      return press();
    }
    const fn = { KeyP: () => pause(), Tab: () => (fast ||= (setTimeout(say), true)), F5: saveState, F8: loadState }[e.code];
    if (!fn) return;
    e.preventDefault();
    if (!e.repeat) fn();
  };
  win.onkeyup = (e) => {
    if (keys.delete(e.code)) press();
    if (e.code === "Tab" && fast) {
      fast = false;
      say();
    }
  };
  win.onclose = async () => {
    await keep();
    return true;
  };
  const away = () => {
    keys.clear();
    touches.clear();
    fast = false;
    if (document.visibilityState === "hidden") keep(); // (a phone may never come back)
  };
  addEventListener("blur", away);
  addEventListener("pagehide", keep);
  document.addEventListener("visibilitychange", away);
  app.onEnd(fs.onFiles(refresh));
  app.onEnd(() => {
    cancelAnimationFrame(frame);
    removeEventListener("blur", away);
    removeEventListener("pagehide", keep);
    document.removeEventListener("visibilitychange", away);
    playing.delete(path);
    player?.end();
  });
  app.gbemu = { get gb() { return gb; }, get player() { return player; } }; // (for the tests)
  if (file) await begin(file);
  if (!gb) {
    await refresh();
    if (!app.ended) list.list.focus();
  }
}
