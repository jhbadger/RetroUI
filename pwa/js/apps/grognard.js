// Grognard: hex-and-counter wargames, thirty-six of them, in one window.
//
// The games and their engine are the Python ones, put into JavaScript by
// tools/port_grognard.py (see grognard/).  This is what grognard/tkshell.py is to
// them there: it shows the picture they draw, scaled to fit, with their words
// over it in a smooth font, and passes on the keys and the pointer.  And it has
// what the Python ones don't need: a list to choose a scenario from.
import { Button, List, Scroller, clamp, drag, h, row, spring } from "../ui.js";
import { alert } from "../dialogs.js";
import { audio, playSamples } from "../sound.js";
import { area } from "../windows.js";
import { games } from "./grognard/index.js";
import { modules } from "./grognard/engine.js";
import { $isa, engine, fromText, module, toText } from "./grognard/py.js";

const SCALES = [1, 1.5, 2, 2.5, 3, 3.5, 4, 5], GROUPS = [...new Set(games.map((g) => g.group))];
const KEYS = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", Enter: "enter", Escape: "esc", Backspace: "backspace", Delete: "backspace", Tab: "tab", " ": "space", F1: "f1" };
const css = ([r, g, b]) => `rgb(${r},${g},${b})`;

// ---------------------------------------------------------------- the disk
// Saved games and settings, one of each to a scenario.  How a person likes to
// play (these settings) goes with them from one scenario to the next.
const PREFIX = "retroui.grognard.", OURS = ["speed", "skill", "sound", "music", "smooth_text"], isSettings = (path) => path.endsWith("-settings.json");
const read = (key) => {
  try {
    return localStorage.getItem(PREFIX + key);
  } catch {
    return null; // private browsing
  }
};
const memory = new Map(); // what the browser would not keep, until the page closes
const keep = (path, text) => {
  try {
    localStorage.setItem(PREFIX + path, text);
    memory.delete(path);
  } catch {
    memory.set(path, text);
  }
};
const disk = {
  get(path) {
    const text = memory.get(path) ?? read(path);
    if (!isSettings(path)) return text;
    const ours = JSON.parse(memory.get("settings") ?? read("settings") ?? "{}"), all = text ? fromText(text) : fromText("{\"d\":[]}");
    for (const k in ours) all.set(k, ours[k]);
    return all.size ? toText(all) : null;
  },
  put(path, text) {
    if (path.endsWith(".tmp")) return void memory.set(path, text); // (about to be renamed)
    if (isSettings(path)) {
      const all = fromText(text);
      keep("settings", JSON.stringify(Object.fromEntries(OURS.map((k) => [k, all.get(k)]))));
    }
    keep(path, text);
  },
  rename(from, to) {
    const text = this.get(from);
    memory.delete(from);
    this.put(to, text);
  },
};
const saved = (id) => disk.get(id + ".json") !== null;

// ------------------------------------------------------------------- sound
// Stands in for the engine's Sound.  Everything is worked out from the game's
// own recipes, in a worker; an effect wanted before it has got there is made here.
class Sound {
  constructor($req, id) {
    Object.assign(this, { on: true, music_on: true, available: true, effects: $req("sound").EFFECTS, made: new Map(), going: [], id, tunes: new Map(), stings: [], names: [], tune: null, music: null, sting_until: 0 });
  }
  get has_music() {
    return this.names.length > 0;
  }
  prepare() {}
  prepare_music(music) {
    this.names = music ? music.keys() : [];
    try {
      this.worker = new Worker(new URL("./grognard/sounds.js", import.meta.url), { type: "module" });
    } catch {
      this.names = []; // (no music without one: it takes too long)
      return;
    }
    this.worker.onmessage = ({ data: [kind, name, samples] }) => this[kind].set(name, samples);
    this.worker.postMessage([this.id, this.tune]);
  }
  play(name) {
    if (!this.on || !this.effects.has(name)) return;
    this.going = this.going.filter((s) => s.playing);
    if (this.going.length >= 4) return;
    if (!this.made.has(name)) this.made.set(name, Float32Array.from(this.effects.get(name)()));
    this.going.push(playSamples(this.made.get(name)));
  }
  set_tune(name) {
    this.tune = name;
  }
  sting(name) {
    if (this.music_on && this.names.includes(name)) this.stings.push([name, performance.now() + 3000]);
  }
  tick() {
    if (!this.has_music) return;
    const now = performance.now();
    this.stings = this.music_on ? this.stings.filter((s) => s[1] > now) : [];
    if (!this.music_on) return this.hush();
    const next = this.stings.findIndex((s) => this.tunes.has(s[0]));
    if (next >= 0) {
      const [name] = this.stings.splice(0, next + 1)[next];
      this.start(name);
      this.sting_until = now + this.music.secs * 1000;
      return;
    }
    const busy = this.music?.playing;
    if (busy && (now < this.sting_until || this.music.name === this.tune)) return;
    this.hush();
    if (this.tune && this.tunes.has(this.tune) && audio().state === "running") this.start(this.tune);
  }
  start(name) {
    this.hush();
    this.music = Object.assign(playSamples(this.tunes.get(name)), { name });
  }
  hush() {
    if (this.music?.playing) this.music.stop();
    this.music = null;
    this.sting_until = 0;
  }
  stop() {
    for (const s of this.going) if (s.playing) s.stop();
    this.going = [];
    this.hush();
    this.worker?.terminate();
  }
}

// --------------------------------------------------------- one game, on show
class Table {
  // `leave` is called when the game is quit, `broken` with what went wrong in it.
  constructor(info, start, { leave, broken }) {
    const $req = engine(modules, disk), $M = module(info.id);
    start($req, $M);
    const { Game, TitleMode } = $req("game"), textfont = $req("textfont"), relabel = (list, label) => list.map((o) => (o[0] === "Quit" ? [label, ...o.slice(1)] : o));
    // quitting a scenario goes back to the others
    const { options } = TitleMode.$made.prototype, { menus } = Game.$made.prototype;
    TitleMode.$made.prototype.options = function (g) {
      return relabel(options.call(this, g), "Choose another scenario");
    };
    Game.$made.prototype.menus = function () {
      return menus.call(this).map(([name, items]) => [name, relabel(items, "Scenarios...")]);
    };
    Object.assign(this, { info, leave, broken, $req, textfont, TitleMode, z: 1, ox: 0, oy: 0, fonts: new Map(), last: performance.now() });
    this.spec = textfont.spec($M);
    this.sound = new Sound($req, info.id);
    this.g = Game($M, this.sound, info.id + ".json");
    this.g.measure = (s, scale) => {
      this.ink.font = this.font(scale).css;
      return this.ink.measureText(s).width / this.z;
    };
    this.el = h("canvas.grog-view", { tabIndex: 0, role: "img", ariaLabel: info.title });
    this.ink = this.el.getContext("2d", { alpha: false });
    this.small = document.createElement("canvas"); // the picture, as the game draws it
    this.big = document.createElement("canvas"); // and in whole pixels, when it doesn't scale evenly
    this.wx = this.wy = 0;
    this.el.addEventListener("pointerdown", (e) => this.press(e));
    this.el.addEventListener("wheel", (e) => this.wheel(e), { passive: false });
    this.el.addEventListener("contextmenu", (e) => e.preventDefault());
  }
  // Runs part of the game, and looks after what comes of it.
  run(fn) {
    if (this.over) return;
    try {
      if (this.g.dirty) this.draw(); // (its buttons are where they were last drawn)
      fn(this.g);
      if (this.g.quit) return this.leave();
      if (this.g.dirty) this.draw();
    } catch (e) {
      console.error(e);
      this.stop(false);
      this.broken(e);
    }
  }
  font(scale) {
    const key = scale + " " + this.z;
    if (!this.fonts.has(key)) {
      const size = this.textfont.pixels(scale, this.z, this.spec.get("size")), family = this.spec.get("family");
      const face = (px) => `${this.spec.get("bold") || scale >= 2 ? "bold " : ""}${px}px ${family ? JSON.stringify(family) + ", " : ""}system-ui, "Helvetica Neue", Arial, sans-serif`;
      this.fonts.set(key, { size, css: face(size), at: face });
    }
    return this.fonts.get(key);
  }
  // Choose the scale for the space there is, and tell the game how big a screen fills it.
  fit(w, ht) {
    if (!w || !ht || this.over) return;
    let [z, size, upright] = this.$req("widgets").screen_size(w, ht, SCALES);
    z = Math.min(z, w / size[0], ht / size[1]); // (a phone on its side is smaller than the smallest)
    if (z !== this.z) {
      this.z = z;
      this.$req("font").forget_widths();
    }
    this.room = [w, ht];
    this.run((g) => {
      g.set_screen(size, upright);
      g.dirty = true;
    });
  }
  draw() {
    if (!this.room) return;
    const { ink, el, small, big, z, room: [w, ht] } = this, k = window.devicePixelRatio || 1;
    const W = Math.round(w * k), H = Math.round(ht * k), s = this.g.frame();
    if (el.width !== W || el.height !== H) {
      [el.width, el.height] = [W, H];
      [el.style.width, el.style.height] = [w + "px", ht + "px"];
    }
    if (small.width !== s.w || small.height !== s.h) {
      [small.width, small.height] = [s.w, s.h];
      this.data = null;
    }
    const pen = small.getContext("2d");
    this.data ||= pen.createImageData(s.w, s.h);
    const to = new Uint32Array(this.data.data.buffer), from = s.buf;
    for (let i = 0, j = 0; i < to.length; i++, j += 3) to[i] = 0xff000000 | (from[j + 2] << 16) | (from[j + 1] << 8) | from[j];
    pen.putImageData(this.data, 0, 0);
    this.ox = Math.max(0, Math.floor((w - s.w * z) / 2));
    this.oy = Math.max(0, Math.floor((ht - s.h * z) / 2));
    ink.fillStyle = "#000";
    ink.fillRect(0, 0, W, H);
    const even = Number.isInteger(z * k);
    let src = small;
    if (!even && z * k > 1) {
      const n = Math.ceil(z * k), bg = big.getContext("2d");
      if (big.width !== s.w * n || big.height !== s.h * n) [big.width, big.height] = [s.w * n, s.h * n];
      bg.imageSmoothingEnabled = false;
      bg.drawImage(small, 0, 0, big.width, big.height);
      src = big;
    }
    ink.imageSmoothingEnabled = !even;
    ink.drawImage(src, Math.round(this.ox * k), Math.round(this.oy * k), Math.round(s.w * z * k), Math.round(s.h * z * k));
    ink.textBaseline = "alphabetic";
    for (const [x, y, text, colour, shadow, scale] of s.texts || []) {
      const { size, at } = this.font(scale), X = (this.ox + x * z) * k, Y = (this.oy + y * z + size * this.textfont.CAPS) * k;
      ink.font = at(size * k);
      if (shadow) {
        const d = Math.max(1, Math.round(z * (scale < 1 ? 0.6 : 1))) * k;
        ink.fillStyle = css(shadow);
        ink.fillText(text, X + d, Y + d);
      }
      ink.fillStyle = css(colour);
      ink.fillText(text, X, Y);
    }
  }
  at(e) {
    const r = this.el.getBoundingClientRect();
    return [Math.floor((e.clientX - r.left - this.ox) / this.z), Math.floor((e.clientY - r.top - this.oy) / this.z)];
  }
  press(e) {
    if (e.button || !e.isPrimary) return;
    this.el.focus({ preventScroll: true });
    const [x, y] = this.at(e), { W, H } = this.g.layout;
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    this.run((g) => g.press(x, y));
    drag(e, (ev) => this.run((g) => g.drag(...this.at(ev))), (ev) => this.run((g) => (ev.type === "pointerup" ? g.release(...this.at(ev)) : (g._press = null))));
  }
  // The map goes thirty of its pixels at a time.
  wheel(e) {
    e.preventDefault();
    const unit = e.deltaMode ? 30 : 1, step = 30 * this.z;
    this.wx += e.deltaX * unit;
    this.wy += e.deltaY * unit;
    const dx = Math.trunc(this.wx / step), dy = Math.trunc(this.wy / step);
    if (!dx && !dy) return;
    this.wx -= dx * step;
    this.wy -= dy * step;
    this.run((g) => g.wheel(dx, dy));
  }
  key(e) {
    const k = KEYS[e.key] || ([...e.key].length === 1 ? e.key.toLowerCase() : null);
    if (!k) return false;
    this.run((g) => g.key(k));
    return true;
  }
  tick() {
    const now = performance.now(), dt = Math.min(0.25, (now - this.last) / 1000);
    this.last = now;
    this.run((g) => g.update(dt));
  }
  // A game has been begun, and isn't over: something to keep.  (At the title
  // there is only the scenario as it starts, which mustn't replace a saved game.)
  get begun() {
    return !this.g.quit && !this.g.e.over && !this.g.modes.some((m) => $isa(m, this.TitleMode));
  }
  save() {
    if (!this.over && this.begun) this.g.save();
  }
  stop(keep = true) {
    if (this.over) return;
    if (keep) this.save();
    this.over = true;
    this.sound.stop();
  }
}

// ------------------------------------------------------------- the program
export default async function grognard(app) {
  app.aboutText = `Wargames with hexagons and counters: ${games.length} scenarios, from Carrhae to the stars, against the computer or a friend.\n\nThe rules, the maps and the computer's play are those of the Python Grognard.`;
  let table = null, wanted = 0;
  const known = (id) => games.find((g) => g.id === id);
  let chosen = known(app.get("last")) || games[0];

  // ---------------------------------------------------- choosing a scenario
  const rows = GROUPS.flatMap((g) => [{ heading: g }, ...games.filter((x) => x.group === g)]);
  const picture = (g, size) => h("img", { src: g.icon, width: size, height: size, alt: "", draggable: false });
  const list = List(rows, {
    render: (g) => (g.heading ? h("b.grog-heading", g.heading) : h("div.grog-row", picture(g, 24), h("span.grog-name", g.title, saved(g.id) && h("small", " (saved game)")))),
    onselect: (g, i) => {
      if (g.heading) return list.select(rows.indexOf(chosen) === i + 1 && i ? i - 1 : i + 1); // (past the heading, either way)
      chosen = g;
      tell();
    },
    onopen: (g) => !g.heading && open(g),
  });
  const words = h("div.grog-words.selectable", { tabIndex: -1 }), play = Button("Play", () => open(chosen), { isDefault: true });
  const about = Scroller(words), chooser = h("div.fill.grog", list, h("div.grog-about.col", about, row(spring(), play)));
  about.classList.add("list-box");
  const tell = () => {
    const g = chosen;
    words.replaceChildren(h("div.grog-title", picture(g, 48), h("div", h("b", g.title), h("div", g.subtitle))),
      h("p", `${g.sides.join(" against ")}, in ${g.turns} turns.`, saved(g.id) && " You have a saved game."), ...g.intro.map((t) => h("p", t)));
    words.scrollTop = 0;
  };

  // ------------------------------------------------------------- the window
  const host = h("div.fill.grog-host", { hidden: true });
  const room = area(), scale = Math.min(2, SCALES.findLast((s) => 640 * s <= room.w * 0.92 && 480 * s <= room.h * 0.85) || 1), tiny = room.w < 680 || room.h < 540; // (a phone: all there is)
  const win = app.window({ title: "Grognard", width: tiny ? room.w : 640 * scale, height: tiny ? room.h - 50 : 480 * scale, minWidth: 300, minHeight: 300, menus: [
    ["Game", () => [{ label: "Choose a Scenario…", command: back, disabled: !table }, { label: "Save", accel: "Cmd+S", command: () => table?.run((g) => g.save_now()), disabled: !table?.begun }, "-",
      { label: "Close", accel: "Cmd+W", command: () => win.close() }]],
    ["Scenarios", () => GROUPS.map((group) => ({ label: group, menu: games.filter((g) => g.group === group).map((g) => ({ label: g.title, check: () => table?.info === g, command: () => open(g) })) }))],
  ] }, chooser, host);

  const put = () => {
    table?.stop();
    table = null;
    host.replaceChildren();
  };
  function back() {
    wanted++;
    put();
    host.hidden = true;
    chooser.hidden = false;
    win.title = "Grognard";
    list.setItems(rows, true);
    list.select(rows.indexOf(chosen));
    win.focusEl = list.list;
    list.list.focus({ preventScroll: true });
  }
  async function open(g) {
    if (table?.info === g) return;
    const turn = ++wanted;
    let mod;
    try {
      mod = await import(`./grognard/games/${g.id}.js`);
    } catch (e) {
      console.error(e);
      return void alert(`${g.title} could not be loaded.`, { icon: "stop" });
    }
    if (turn !== wanted || win.closed) return; // (something else was chosen meanwhile)
    put();
    chosen = g;
    app.set({ last: g.id });
    try {
      table = new Table(g, mod.default, { leave: back, broken: (e) => {
        back();
        alert(`${g.title} had to stop: ${e.message}`, { icon: "stop" });
      } });
    } catch (e) {
      console.error(e);
      back();
      return void alert(`${g.title} could not start.`, { icon: "stop" });
    }
    chooser.hidden = true;
    host.hidden = false;
    host.append(table.el);
    win.title = g.title;
    win.focusEl = table.el;
    table.fit(host.clientWidth, host.clientHeight);
    table?.el.focus({ preventScroll: true });
  }

  const fit = new ResizeObserver(() => table?.fit(host.clientWidth, host.clientHeight));
  fit.observe(host);
  win.onkey = (e, typing) => {
    if (!table || typing || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
    if (table.key(e)) e.preventDefault();
  };
  app.every(33, () => table?.tick());
  // a phone may never come back to a page that was put away
  const away = () => document.visibilityState === "hidden" && table?.save();
  document.addEventListener("visibilitychange", away);
  addEventListener("pagehide", away);
  app.onEnd(() => {
    wanted++;
    fit.disconnect();
    document.removeEventListener("visibilitychange", away);
    removeEventListener("pagehide", away);
    put();
  });
  list.select(clamp(rows.indexOf(chosen), 1, rows.length - 1));
  win.focusEl = list.list;
  list.list.focus({ preventScroll: true });
  app.grognard = { open, back, get table() { return table; } }; // (for the tests)
}
