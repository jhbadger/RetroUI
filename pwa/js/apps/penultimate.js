// Penultimate: a role-playing game of tiles, in the realm of Lord Canadian.
//
// The world, its people and the rules are the Python ones, put into JavaScript by
// tools/port_penultimate.py (see penultimate/game.js).  This is what its TkShell and
// TkScreen are to them there: the window round the map, and the map.
import { Button, Field, Label, Radio, Var, clamp, col, h, row, spring } from "../ui.js";
import { alert, dialog } from "../dialogs.js";
import { audio, playSamples } from "../sound.js";
import { activeWindow, area } from "../windows.js";
import { menuOpen } from "../menus.js";
import { $D, $f, engine, fromText, toText } from "./grognard/py.js";
import { modules } from "./penultimate/game.js";
import { hooks } from "./penultimate/shell.js";
import { avg, names, sheet } from "./penultimate/tiles.js";

const TILE = 16, FAMILIES = { Menlo: 'Menlo, Consolas, "DejaVu Sans Mono", monospace', Helvetica: 'Helvetica, Arial, sans-serif' };

// ---------------------------------------------------------------- the disk
const SAVED = "retroui.penultimate";
let memory = null; // what the browser would not keep, until the page closes
const read = () => {
  try {
    return memory ?? localStorage.getItem(SAVED);
  } catch {
    return memory; // private browsing
  }
};
const keep = (text, key = SAVED) => {
  try {
    localStorage.setItem(key, text);
    if (key === SAVED) memory = null;
  } catch {
    if (key === SAVED) memory = text;
  }
};
const load = () => {
  try {
    const all = fromText(read() || '{"d":[]}');
    if (all instanceof $D) return all;
  } catch {
    // (not a saved game)
  }
  return new $D();
};

// ------------------------------------------------------------------- sound
// Stands in for the game's Sound: a worker makes the effects and the tunes from
// the game's own recipes, and until they are made nothing plays.
function Sound() {
  const made = new Map(), tunes = new Map();
  let worker = null, going = [], music = null;
  const s = {
    muted: false, music_off: false, tune: null, made, tunes,
    begin() {
      if (worker) return;
      try {
        worker = new Worker(new URL("./penultimate/sounds.js", import.meta.url), { type: "module" });
      } catch {
        return; // (silent, then)
      }
      worker.onmessage = ({ data: [kind, name, samples] }) => s[kind].set(name, samples);
      worker.postMessage(s.tune || "world");
    },
    play(name) {
      if (s.muted || !made.has(name)) return;
      going = going.filter((g) => g.playing);
      if (going.length < 4) going.push(playSamples(made.get(name)));
    },
    tick() {
      const want = !s.music_off && tunes.has(s.tune) ? s.tune : null;
      if (music?.playing && music.name === want) return;
      s.stop_music();
      if (want && audio().state === "running") music = Object.assign(playSamples(tunes.get(want)), { name: want });
    },
    stop_music() {
      if (music?.playing) music.stop();
      music = null;
    },
    end() {
      s.stop_music();
      for (const g of going) if (g.playing) g.stop();
      worker?.terminate();
    },
  };
  return s;
}

// ----------------------------------------------------------------- the map
// Squares of two tiles each (the ground, and what stands on it), a flash and a
// missile over them, and over all of those the overlay of menus and pages.
class Screen {
  constructor(tiles, font) {
    Object.assign(this, { tiles, font, w: 1, h: 1, ts: 32, ox: 0, oy: 0, cols: 0, cells: [], sprites: new Map(), over: [] });
    this.el = h("canvas.pen-map", { tabIndex: 0, role: "img", ariaLabel: "The map" });
    this.ink = this.el.getContext("2d", { alpha: false });
    this.at = new Map(names.map((n, i) => [n, i * TILE]));
  }
  size() {
    return [this.w, this.h];
  }
  load_tiles() {
    return new $D(Object.entries(avg));
  }
  set_scale() {} // (grid() says how big a square is)
  grid(cols, rows, ox, oy, ts) {
    Object.assign(this, { cols, ox, oy, ts, cells: Array.from({ length: cols * rows }, () => [null, null]) });
    this.sprites.clear();
    this.over = [];
    this.soon();
  }
  cell(idx, layer, name) {
    this.cells[idx][layer] = name;
    this.soon();
  }
  sprite(which, x, y, name) {
    this.sprites.delete(which);
    if (name !== null) this.sprites.set(which, [x, y, name]);
    this.soon();
  }
  clear_overlay() {
    this.over = [];
    this.soon();
  }
  rect(x0, y0, x1, y1, fill = "", outline = "", width = 1) {
    this.over.push((g) => {
      if (fill) {
        g.fillStyle = fill;
        g.fillRect(x0, y0, x1 - x0, y1 - y0);
      }
      if (outline) {
        g.strokeStyle = outline;
        g.lineWidth = width;
        g.strokeRect(x0, y0, x1 - x0, y1 - y0);
      }
    });
  }
  text(x, y, text, font, fill, anchor = "center") {
    const lines = text.split("\n"), [w, ht] = this.text_size(text, font), lh = ht / lines.length, left = anchor === "w" ? x : x - w / 2;
    this.over.push((g) => {
      g.font = this.font(font);
      g.fillStyle = fill;
      g.textBaseline = "middle";
      lines.forEach((s, i) => g.fillText(s, left, y - ht / 2 + (i + 0.5) * lh));
    });
  }
  measure(font, s) {
    this.ink.font = this.font(font);
    return Math.ceil(this.ink.measureText(s).width);
  }
  linespace(font) {
    this.ink.font = this.font(font);
    const m = this.ink.measureText("Mg");
    return Math.ceil(m.fontBoundingBoxAscent + m.fontBoundingBoxDescent);
  }
  text_size(text, font) {
    const lines = text.split("\n");
    return [Math.max(...lines.map((s) => this.measure(font, s))), lines.length * this.linespace(font)];
  }
  map_image(rows, z, x, y) {
    const pic = document.createElement("canvas"), g = pic.getContext("2d");
    [pic.width, pic.height] = [rows[0].length, rows.length];
    rows.forEach((r, j) => r.forEach((c, i) => {
      g.fillStyle = c;
      g.fillRect(i, j, 1, 1);
    }));
    this.over.push((to) => to.drawImage(pic, x, y, pic.width * z, pic.height * z));
  }
  resize(w, ht) {
    this.w = Math.floor(w);
    this.h = Math.floor(ht);
    this.soon();
  }
  soon() {
    this.frame ||= requestAnimationFrame(() => this.draw());
  }
  draw() {
    this.frame = 0;
    const { el, ink, ox, oy, ts, cols } = this, k = window.devicePixelRatio || 1, W = Math.round(this.w * k), H = Math.round(this.h * k);
    if (el.width !== W || el.height !== H) {
      [el.width, el.height] = [W, H];
      [el.style.width, el.style.height] = [this.w + "px", this.h + "px"];
    }
    ink.setTransform(1, 0, 0, 1, 0, 0);
    ink.fillStyle = "#000";
    ink.fillRect(0, 0, W, H);
    ink.imageSmoothingEnabled = false;
    // whole pixels, so that no line shows between one tile and the next
    const tile = (name, x, y) => {
      const dark = name[0] === "~", X = Math.round(x * k), Y = Math.round(y * k);
      ink.drawImage(this.tiles, this.at.get(dark ? name.slice(1) : name), dark ? TILE : 0, TILE, TILE, X, Y, Math.round((x + ts) * k) - X, Math.round((y + ts) * k) - Y);
    };
    this.cells.forEach((c, i) => {
      for (const name of c) if (name) tile(name, ox + (i % cols) * ts, oy + Math.floor(i / cols) * ts);
    });
    for (const [x, y, name] of this.sprites.values()) tile(name, x, y);
    ink.setTransform(k, 0, 0, k, 0, 0);
    for (const paint of this.over) paint(ink);
  }
}
$f(Screen.prototype.rect, ["x0", "y0", "x1", "y1", "fill", "outline", "width"]);
$f(Screen.prototype.text, ["x", "y", "text", "font", "fill", "anchor", "justify"]);

// The names Tk has for keys, which the game goes by.
const KEYS = { ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right", Enter: "Return", " ": "space", "?": "question", "/": "slash",
  "+": "plus", "=": "equal", "-": "minus", _: "underscore", ".": "period", Backspace: "BackSpace", PageUp: "Prior", PageDown: "Next" };
const PAD_KEYS = { ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right", Enter: "Enter", "+": "Add", "-": "Subtract", Clear: "5" };
const keysym = (e) => (e.location === 3 && (PAD_KEYS[e.key] || /^\d$/.test(e.key)) ? "KP_" + (PAD_KEYS[e.key] || e.key) : KEYS[e.key] || e.key);
const JUST_A_KEY = /^(Shift|Control|Alt|Meta|CapsLock|Dead|Unidentified|Process|Fn.*|AltGraph)$/;

let picture = null; // the tiles
async function tilesReady() {
  if (!picture) {
    const img = new Image();
    img.src = sheet;
    await img.decode();
    picture = img;
  }
  return picture;
}

// ------------------------------------------------------------- the program
export default async function penultimate(app) {
  app.aboutText = "A role-playing game of tiles, in the spirit of the first Ultimas. Four relics are stolen, Moosedain the Wicked is behind it, and Lord Canadian is very sorry to trouble you.\n\nThe world, its people and the rules are those of the Python Penultimate.";
  const tiles = await tilesReady(), touch = matchMedia("(pointer: coarse)").matches;
  if (app.ended) return;
  let game = null, over = false;
  const sound = Sound(), text = read();
  const $req = engine({ ...modules, shell: ($r, $M) => Object.assign($M, hooks({
    touch, Sound: () => sound, load, store: (data) => keep(toText(data)),
    pads: () => (activeWindow() === win && !menuOpen() && document.hasFocus() ? [...(navigator.getGamepads?.() || [])].filter((p) => p?.connected) : []),
  })) });
  const { Game, UI, CLASSES, LOG_TAGS, font_px } = $req("penultimate");
  const px = (size) => -font_px(size), S = (n) => Math.max(1, Math.round(n * UI[0]));
  const font = ([family, size, style]) => `${style ? style + " " : ""}${px(size)}px ${FAMILIES[family] || family}`;

  // Runs part of the game, and looks after what comes of it.
  const run = (fn) => {
    if (over) return;
    try {
      return fn();
    } catch (e) {
      console.error(e);
      end(false);
      alert(`Penultimate had to stop: ${e.message}`, { icon: "stop" }).then(() => win.destroy());
    }
  };
  const started = () => !!(game?.area && game.p);
  const save = () => started() && run(() => game.save());
  const timers = new Set();
  function end(keeping = true) {
    if (over) return;
    if (keeping) save();
    over = true;
    timers.forEach(clearTimeout);
    sound.end();
  }

  // ------------------------------------------------------------- the window
  const screen = new Screen(tiles, font);
  const status = h("div.pen-status"), clock = h("div.pen-status"), panel = h("div"), panel2 = h("div"), condition = h("div.pen-condition");
  const log = h("div.pen-log.selectable", { role: "log", ariaLabel: "What happens", tabIndex: -1 });
  const prompt = h("label"), entry = h("input.pen-entry", { ariaLabel: "What to say", autocomplete: "off", autocapitalize: "off", spellcheck: false, enterKeyHint: "send" });
  const talk = h("div.pen-talk", { hidden: true }, prompt, entry), bar = h("div.pen-bar"), host = h("div.pen-host", screen.el);
  const view = h("div.fill.pen", h("div.pen-top", h("b", "Penultimate"), status, spring(), clock),
    h("div.pen-body", h("div.pen-left", host, talk, log), h("div.pen-side", h("div.pen-panels", panel, panel2), condition)), bar);
  const room = area(), tiny = room.w < 720 || room.h < 560, act = (fn) => () => started() && run(fn);
  const win = app.window({ title: "Penultimate", width: tiny ? room.w : Math.min(1180, room.w * 0.92), height: tiny ? room.h - 50 : Math.min(860, room.h * 0.88), minWidth: 300, minHeight: 300, menus: [
    ["Game", () => [{ label: "New Game…", accel: "Cmd+N", command: act(() => ready() && game.ask_new_game()), disabled: !started() }, { label: "Save", accel: "Cmd+S", command: save, disabled: !started() }, "-",
      { label: "Sound Effects", check: () => !sound.muted, command: act(() => game.toggle_mute()) }, { label: "Music", check: () => !sound.music_off, command: act(() => game.toggle_music()) }, "-",
      { label: "How to Play", command: act(() => ready() && game.show_help()) }, { label: "Close", accel: "Cmd+W", command: () => win.close() }]],
    ["View", () => [{ label: "Map", command: act(() => ready() && game.toggle_map()) }, { label: "Blueberry", command: act(() => ready() && game.blueberry()) }, { label: "Journal", command: act(() => ready() && game.journal()) }, "-",
      { label: "Zoom In", command: act(() => game.zoom(1)) }, { label: "Zoom Out", command: act(() => game.zoom(-1)) }, "-",
      { label: "Bigger Text", command: act(() => game.text_size(1)) }, { label: "Smaller Text", command: act(() => game.text_size(-1)) }]],
  ], onclose: () => end() }, view);
  // The game's keys do nothing in the midst of a conversation; nor do its menus' twins.
  const ready = () => {
    if (game.busy || game.talk) return false;
    game.walking = game.aim = game.menu = null;
    return true;
  };

  // ------------------------------------------------- what the game asks for
  const buttons = [];
  let asking = false;
  const shell = {
    tap_guard: 0,
    screen_height: () => window.innerHeight,
    window_size: () => [Math.floor(view.clientWidth), Math.floor(view.clientHeight)],
    build(g, list) {
      game = g;
      for (const [key, label, command] of list) {
        const b = Button(label, () => {
          run(command);
          if (!game.talk) screen.el.focus({ preventScroll: true });
        });
        b.removeAttribute("tabindex"); // (space is the game's, and each has a key)
        b.dataset.key = key;
        buttons.push(b);
      }
      bar.append(...buttons);
      return screen;
    },
    set_ui_scale(u) {
      UI[0] = u;
      for (const [name, size] of [["title", 16], ["label", 12], ["mono", 12]]) view.style.setProperty("--pen-" + name, px(size) + "px");
      view.style.setProperty("--pen-side", S(230) + "px");
    },
    arrange(tall, W) {
      view.classList.toggle("tall", tall);
      for (const b of buttons) b.width = undefined;
      const n = buttons.length, each = Math.max(...buttons.map((b) => (b.measure(), parseFloat(b.style.width)))) + 6;
      let rows = tall ? 2 : 1;
      while (rows < n && Math.ceil(n / rows) * each > W - 22) rows++;
      const per = Math.ceil(n / rows);
      bar.style.gridTemplateColumns = `repeat(${per}, 1fr)`;
      for (const b of buttons) b.width = Math.floor(clamp((W - 22) / per - 6, 20, 160));
      see();
    },
    set_status: (s) => (status.textContent = s),
    set_clock: (s) => (clock.textContent = s),
    set_condition: (s) => (condition.textContent = s),
    set_panel(first, second = null) {
      panel.textContent = first.join("\n");
      panel2.textContent = second ? second.join("\n") : "";
      panel2.hidden = !second;
    },
    log_add(s, tag = null) {
      log.append(h("div", { style: { color: tag ? LOG_TAGS.get(tag) : "", fontWeight: tag === "quest" ? "bold" : "" } }, s));
      if (log.childElementCount > 500) [...log.children].slice(0, 100).forEach((el) => el.remove());
      log.scrollTop = log.scrollHeight;
    },
    log_clear: () => log.replaceChildren(),
    show_entry: $f((focus) => {
      talk.hidden = false;
      prompt.textContent = "Your interest:";
      entry.value = "";
      if (focus) entry.focus({ preventScroll: true });
      log.scrollTop = log.scrollHeight;
      see();
    }, ["focus"]),
    set_prompt: (s) => (prompt.textContent = s),
    hide_entry() {
      if (talk.hidden) return;
      const had = talk.contains(document.activeElement);
      talk.hidden = true;
      if (had || activeWindow() === win) screen.el.focus({ preventScroll: true });
      see();
    },
    take_entry() {
      const s = entry.value;
      entry.value = "";
      return s;
    },
    after(ms, fn, ...args) {
      const id = setTimeout(() => {
        timers.delete(id);
        run(() => fn(...args));
      }, ms);
      timers.add(id);
      return id;
    },
    cancel(id) {
      clearTimeout(id);
      timers.delete(id);
    },
    dialog_shrunk: () => false,
    async ask_hero(name, done) {
      if (asking || over) return;
      asking = true;
      const who = Field(name, { size: 20, maxLength: 20 }), kind = new Var("Fighter");
      const got = await dialog(col(h("b", "Who art thou, traveller?"), row(Label("Name:"), who),
        ...CLASSES.items().flatMap(([c, info]) => [Radio(c, kind, c), h("div.pen-class.message", info.get("desc"))])), { title: "A new hero", buttons: ["Cancel", "Begin"], focus: who, owner: win });
      asking = false;
      run(() => done(got === "Begin" ? [who.value, kind.value] : null));
      screen.el.focus({ preventScroll: true });
    },
    close: () => win.destroy(),
  };
  // The map has the room that the rest leaves it.
  function see() {
    const w = host.clientWidth, ht = host.clientHeight;
    if (over || !w || !ht || (Math.floor(w) === screen.w && Math.floor(ht) === screen.h)) return;
    screen.resize(w, ht);
    run(() => game?.layout());
  }

  shell.set_ui_scale(1);
  screen.resize(host.clientWidth, host.clientHeight);
  run(() => Game(shell));
  if (over) return;
  if (text && !started()) {
    keep(text, SAVED + ".unreadable"); // a new game is about to take its place
    if (load().get("game")) console.warn("The saved game could not be read; it is kept as " + SAVED + ".unreadable");
  }
  run(() => game.fit(true));
  const fit = new ResizeObserver(() => {
    if (over) return;
    run(() => game.fit());
    see();
  });
  fit.observe(view);
  fit.observe(host);

  // ------------------------------------------------------ keys and pointers
  win.onkey = (e, typing) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || !started() || JUST_A_KEY.test(e.key)) return;
    if (typing) {
      if (e.target !== entry) return;
      if (e.key === "Enter") run(() => game.on_entry());
      else if (e.key === "Escape" || e.key === "ArrowUp" || e.key === "ArrowDown") run(() => game.on_key({ keysym: keysym(e), state: 0 }));
      else return;
    } else if (game.talk && !talk.hidden && e.key.length === 1) {
      entry.focus({ preventScroll: true }); // (what is typed after a tap on the map goes there too)
      return;
    } else run(() => game.on_key({ keysym: keysym(e), state: 0 }));
    e.preventDefault();
  };
  screen.el.addEventListener("mousedown", (e) => e.preventDefault()); // the entry keeps the keys
  screen.el.addEventListener("contextmenu", (e) => e.preventDefault());
  screen.el.addEventListener("pointerdown", (e) => {
    if (e.button || !e.isPrimary) return;
    const r = screen.el.getBoundingClientRect();
    run(() => game.tapped({ x: Math.floor(e.clientX - r.left), y: Math.floor(e.clientY - r.top) }));
    if (!game.talk) screen.el.focus({ preventScroll: true });
  });

  // a phone may never come back to a page that was put away
  const away = () => document.visibilityState === "hidden" && save();
  document.addEventListener("visibilitychange", away);
  addEventListener("pagehide", save);
  app.onEnd(() => {
    end();
    fit.disconnect();
    document.removeEventListener("visibilitychange", away);
    removeEventListener("pagehide", save);
  });
  win.focusEl = screen.el;
  screen.el.focus({ preventScroll: true });
  app.penultimate = { game, sound, screen }; // (for the tests)
}
