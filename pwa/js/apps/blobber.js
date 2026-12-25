// BlobberRPG: seven dungeon crawls for a party of six, seen through its eyes, in one window.
//
// The games and their engine are the Python ones, put into JavaScript by
// tools/port_blobber.py (see blobber/).  This is what blobber/tkshell.py is to them
// there: it shows the picture they draw, scaled to fit, and passes on the keys and the
// taps.  And it has what the Python ones don't need: a list to choose a game from.
import { Button, List, Scroller, h, row, spring } from "../ui.js";
import { alert } from "../dialogs.js";
import { audio, playSamples } from "../sound.js";
import { area } from "../windows.js";
import { modules } from "./blobber/engine.js";
import { games } from "./blobber/index.js";
import { shell } from "./blobber/shell.js";
import { $err, $isa, engine, toText } from "./grognard/py.js";

const WIDE = [640, 400], SCALES = [1, 1.5, 2, 2.5, 3], SLOTS = 6;
const KEYS = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", Enter: "enter", Escape: "esc", Backspace: "backspace", Delete: "backspace", Tab: "tab", " ": "space", F1: "f1" };

// ---------------------------------------------------------------- the disk
// Each game's saved games: the one it keeps by itself, and six slots.  They are under
// the names the games give them, as a sequel looks for those of the game before it.
const PREFIX = "retroui.blobber.", plain = (path) => path.replace(/^\./, "");
const memory = new Map(), stamps = new Map(); // what the browser would not keep, until the page closes; and when each was written
let writes = 0;
const read = (key) => {
  if (memory.has(key)) return memory.get(key);
  try {
    return localStorage.getItem(PREFIX + key);
  } catch {
    return null; // private browsing
  }
};
const keep = (key, text) => {
  stamps.set(key, ++writes);
  try {
    localStorage.setItem(PREFIX + key, text);
    memory.delete(key);
    return true;
  } catch {
    memory.set(key, text);
    return false;
  }
};
const disk = {
  get: (path) => read(plain(path)),
  put: (path, text) => void memory.set(plain(path), text), // (all are written by another name first)
  rename(from, to) {
    const text = memory.get(plain(from));
    memory.delete(plain(from));
    if (!keep(plain(to), text)) throw $err("OSError", "the browser won't keep it. It lasts until this page is closed.");
  },
  stamp: (path) => stamps.get(plain(path)) || 0,
};
const saved = (id) => [`${id}.json`, ...Array.from({ length: SLOTS }, (_, i) => `${id}-${i + 1}.json`)].some((k) => read(k) !== null);
// How a person likes to play goes with them from one game to the next.
const habits = () => {
  try {
    return JSON.parse(read("settings")) || {};
  } catch {
    return {};
  }
};

// ------------------------------------------------------------------- sound
// Stands in for the engine's Sound.  Everything is worked out from its recipes, in a
// worker; an effect wanted before the worker has got there is made here.
class Sound {
  constructor() {
    Object.assign(this, { on: true, music_on: true, available: true, made: new Map(), tunes: new Map(), going: [], want: null, playing: null, now: null });
  }
  prepare($req, tunes) {
    this.effects = $req("sound").EFFECTS;
    this.loops = (name) => tunes.get(name)?.get("loop", true) ?? true;
    try {
      this.worker = new Worker(new URL("./blobber/sounds.js", import.meta.url), { type: "module" });
    } catch {
      return; // (no music without one: it takes too long)
    }
    this.worker.onmessage = ({ data: [kind, name, samples] }) => this[kind].set(name, samples);
    this.worker.postMessage([toText(tunes), ["title", "town"]]);
  }
  play(name) {
    if (!this.on || !this.effects?.has(name)) return null;
    this.going = this.going.filter((s) => s.playing);
    if (this.going.length >= 4) return null;
    if (!this.made.has(name)) this.made.set(name, Float32Array.from(this.effects.get(name)()));
    this.going.push(playSamples(this.made.get(name)));
    return null;
  }
  music(name) {
    this.want = name;
    return null;
  }
  tick() {
    const want = this.on && this.music_on ? this.want : null;
    if (want !== this.playing) {
      this.stop_music();
      this.playing = null;
    } else if (this.now && (this.now.playing || !this.loops(want))) return null; // (a fanfare plays once)
    if (want && this.tunes.has(want) && audio().state === "running") {
      this.now = playSamples(this.tunes.get(want));
      this.playing = want;
    }
    return null;
  }
  stop_music() {
    if (this.now?.playing) this.now.stop();
    this.now = null;
    return null;
  }
  end() {
    this.worker?.terminate();
    for (const s of this.going) if (s.playing) s.stop();
    this.stop_music();
  }
}

// --------------------------------------------------------- one game, on show
class Scene {
  // `leave` is called when the game is quit, `broken` with what went wrong in it.
  constructor(info, parts, { leave, broken }) {
    const $req = engine({ ...modules, ...parts, shell: shell(disk) }), $M = $req(info.id), { Game, TextInput } = $req("game"), like = habits();
    Object.assign(this, { info, leave, broken, TextInput, z: 1, ox: 0, oy: 0, last: performance.now() });
    this.sound = new Sound();
    this.sound.on = like.sound ?? true;
    this.sound.music_on = like.music ?? true;
    this.g = Game($M, this.sound);
    this.g.speed = like.speed ?? 1;
    this.liked = this.likes();
    this.sound.prepare($req, this.g.tunes);
    this.el = h("canvas.grog-view", { tabIndex: 0, role: "img", ariaLabel: info.title });
    this.ink = this.el.getContext("2d", { alpha: false });
    this.small = document.createElement("canvas"); // the picture, as the game draws it
    this.big = document.createElement("canvas"); // and in whole pixels, when it doesn't scale evenly
    this.el.addEventListener("pointerdown", (e) => this.press(e));
    this.el.addEventListener("contextmenu", (e) => e.preventDefault());
  }
  likes() {
    return JSON.stringify({ sound: this.sound.on, music: this.sound.music_on, speed: this.g.speed });
  }
  // Runs part of the game, and looks after what comes of it.
  run(fn) {
    if (this.over) return;
    try {
      fn(this.g);
      const now = this.likes();
      if (now !== this.liked) keep("settings", (this.liked = now));
      if (this.g.quit) return this.leave();
      if (this.g.dirty) this.draw();
    } catch (e) {
      console.error(e);
      this.stop(false);
      this.broken(e);
    }
  }
  // A window taller than it is wide (a phone held upright) gets the game's upright layout.
  fit(w, ht) {
    if (!w || !ht) return;
    this.room = [w, ht];
    this.run((g) => {
      g.portrait = ht > w * 1.05;
      g.dirty = true;
    });
  }
  draw() {
    if (!this.room) return;
    const { ink, el, small, big, room: [w, ht] } = this, k = window.devicePixelRatio || 1, W = Math.round(w * k), H = Math.round(ht * k), s = this.g.frame();
    if (el.width !== W || el.height !== H) {
      [el.width, el.height] = [W, H];
      [el.style.width, el.style.height] = [w + "px", ht + "px"];
    }
    if (small.width !== s.w || small.height !== s.h || !this.data) {
      [small.width, small.height] = [s.w, s.h];
      this.data = small.getContext("2d").createImageData(s.w, s.h);
    }
    const to = new Uint32Array(this.data.data.buffer), from = s.buf;
    for (let i = 0, j = 0; i < to.length; i++, j += 3) to[i] = 0xff000000 | (from[j + 2] << 16) | (from[j + 1] << 8) | from[j];
    small.getContext("2d").putImageData(this.data, 0, 0);
    // the biggest that fits, in whole or half pixels of the screen's own if they are small enough
    let z = Math.min(W / s.w, H / s.h), src = small;
    if (z >= 2) z = Math.floor(z * 2) / 2;
    const even = Number.isInteger(z);
    if (!even && z > 1) {
      const n = Math.ceil(z), pen = big.getContext("2d");
      if (big.width !== s.w * n || big.height !== s.h * n) [big.width, big.height] = [s.w * n, s.h * n];
      pen.imageSmoothingEnabled = false;
      pen.drawImage(small, 0, 0, big.width, big.height);
      src = big;
    }
    const x = Math.floor((W - s.w * z) / 2), y = Math.floor((H - s.h * z) / 2);
    ink.fillStyle = "#000";
    ink.fillRect(0, 0, W, H);
    ink.imageSmoothingEnabled = !even;
    ink.drawImage(src, x, y, Math.round(s.w * z), Math.round(s.h * z));
    Object.assign(this, { z: z / k, ox: x / k, oy: y / k, size: [s.w, s.h] });
  }
  press(e) {
    if (e.button || !e.isPrimary || !this.size) return;
    this.el.focus({ preventScroll: true });
    const r = this.el.getBoundingClientRect(), x = Math.floor((e.clientX - r.left - this.ox) / this.z), y = Math.floor((e.clientY - r.top - this.oy) / this.z);
    if (x >= 0 && y >= 0 && x < this.size[0] && y < this.size[1]) this.put((g) => g.tap(x, y));
  }
  // (the games don't always say that something has changed after a key or a tap)
  put(fn) {
    this.run((g) => {
      fn(g);
      g.dirty = true;
    });
  }
  key(e) {
    let k = KEYS[e.key] || ([...e.key].length === 1 ? e.key : null);
    if (!k) return false;
    if (k.length === 1 && !$isa(this.g.mode, this.TextInput)) k = k.toLowerCase();
    this.put((g) => g.key(k));
    return true;
  }
  tick() {
    const now = performance.now(), dt = Math.min(0.25, (now - this.last) / 1000);
    this.last = now;
    this.run((g) => g.update(dt));
  }
  // A game has been begun: something to keep.
  get begun() {
    return !this.over && !this.g.quit && !!this.g.st;
  }
  save(quiet = true) {
    if (this.begun) this.run((g) => g.save(quiet));
  }
  stop(keep = true) {
    if (this.over) return;
    try {
      if (keep && this.begun) this.g.save();
    } catch (e) {
      console.error(e);
    }
    this.over = true;
    this.sound.end();
  }
}

// ------------------------------------------------------------- the program
export default async function blobber(app) {
  app.aboutText = `Dungeons seen through the eyes of a party of six: ${games.length} games, from the crypt under Hollowmere to Port Valencia, Florida.\n\nThe rules, the maps and every picture are those of the Python Blobber.`;
  let scene = null, wanted = 0;
  const known = (id) => games.find((g) => g.id === id);
  let chosen = known(app.get("last")) || games[0];

  // -------------------------------------------------------- choosing a game
  const picture = (g, size) => h("img", { src: g.icon, width: size, height: size, alt: "", draggable: false });
  const list = List(games, {
    render: (g) => h("div.grog-row", picture(g, 24), h("span.grog-name", g.title, saved(g.id) && h("small", " (saved game)"))),
    onselect: (g) => {
      chosen = g;
      tell();
    },
    onopen: (g) => open(g),
  });
  const words = h("div.grog-words.selectable", { tabIndex: -1 }), play = Button("Play", () => open(chosen), { isDefault: true });
  const about = Scroller(words), chooser = h("div.fill.grog", list, h("div.grog-about.col", about, row(spring(), play)));
  about.classList.add("list-box");
  const tell = () => {
    const g = chosen, before = known(g.follows);
    words.replaceChildren(h("div.grog-title", picture(g, 48), h("div", h("b", g.title), h("div", g.subtitle))), h("p", g.about),
      ...(before ? [h("p", saved(before.id) ? `The party from your saved game of ${before.title} can go on in this one.` : `It follows ${before.title}: a party saved there can go on in this one.`)] : []),
      ...(saved(g.id) ? [h("p", "You have a saved game.")] : []));
    words.scrollTop = 0;
  };

  // ------------------------------------------------------------- the window
  const host = h("div.fill.grog-host", { hidden: true });
  const room = area(), scale = SCALES.findLast((s) => WIDE[0] * s <= room.w * 0.92 && WIDE[1] * s <= room.h * 0.85) || 1, tiny = room.w < 680 || room.h < 460; // (a phone: all there is)
  const act = (fn) => () => scene?.put(fn), switched = (what) => () => scene?.run(() => (scene.sound[what] = !scene.sound[what]));
  const win = app.window({ title: "BlobberRPG", width: tiny ? room.w : WIDE[0] * scale, height: tiny ? room.h - 50 : WIDE[1] * scale, minWidth: 300, minHeight: 300, menus: [
    ["Game", () => [{ label: "Choose a Game…", command: back, disabled: !scene }, { label: "Save", accel: "Cmd+S", command: () => scene?.save(false), disabled: !scene?.begun }, "-",
      { label: "Sound Effects", check: () => !!scene?.sound.on, command: switched("on"), disabled: !scene }, { label: "Music", check: () => !!scene?.sound.music_on, command: switched("music_on"), disabled: !scene }, "-",
      { label: "How to Play", command: act((g) => g.key("?")), disabled: !scene?.begun }, { label: "Close", accel: "Cmd+W", command: () => win.close() }]],
    ["Games", () => games.map((g) => ({ label: g.title, check: () => scene?.info === g, command: () => open(g) }))],
  ] }, chooser, host);

  const put = () => {
    scene?.stop();
    scene = null;
    host.replaceChildren();
  };
  function back() {
    wanted++;
    put();
    host.hidden = true;
    chooser.hidden = false;
    win.title = "BlobberRPG";
    list.setItems(games, true);
    list.select(games.indexOf(chosen));
    win.focusEl = list.list;
    list.list.focus({ preventScroll: true });
  }
  async function open(g) {
    if (scene?.info === g) return;
    const turn = ++wanted;
    let parts;
    try {
      parts = Object.fromEntries(await Promise.all(g.parts.map(async (m) => [m, (await import(`./blobber/games/${m}.js`)).default])));
    } catch (e) {
      console.error(e);
      return void alert(`${g.title} could not be loaded.`, { icon: "stop" });
    }
    if (turn !== wanted || win.closed) return; // (something else was chosen meanwhile)
    put();
    chosen = g;
    app.set({ last: g.id });
    try {
      scene = new Scene(g, parts, { leave: back, broken: (e) => {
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
    host.append(scene.el);
    win.title = g.title;
    win.focusEl = scene.el;
    scene.fit(host.clientWidth, host.clientHeight);
    scene?.el.focus({ preventScroll: true });
  }

  const fit = new ResizeObserver(() => scene?.fit(host.clientWidth, host.clientHeight));
  fit.observe(host);
  win.onkey = (e, typing) => {
    if (!scene || typing || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
    if (scene.key(e)) e.preventDefault();
  };
  app.every(33, () => scene?.tick());
  // a phone may never come back to a page that was put away
  const save = () => scene?.save(), away = () => document.visibilityState === "hidden" && save();
  document.addEventListener("visibilitychange", away);
  addEventListener("pagehide", save);
  app.onEnd(() => {
    wanted++;
    fit.disconnect();
    document.removeEventListener("visibilitychange", away);
    removeEventListener("pagehide", save);
    put();
  });
  list.select(games.indexOf(chosen));
  win.focusEl = list.list;
  list.list.focus({ preventScroll: true });
  app.blobber = { open, back, get scene() { return scene; } }; // (for the tests)
}
