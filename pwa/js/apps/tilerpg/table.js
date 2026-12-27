// The window of a role-playing game of tiles, for TileRPG, Penultimate and Apple Blossom: the map
// and the sound, and everything round the map, which is what their TkShell is to them
// in Python.
import { Button, clamp, h, spring } from "../../ui.js";
import { audio, playSamples } from "../../sound.js";
import { activeWindow } from "../../windows.js";
import { $D, $f } from "../grognard/py.js";

const TILE = 16, FAMILIES = { Menlo: 'Menlo, Consolas, "DejaVu Sans Mono", monospace', Helvetica: 'Helvetica, Arial, sans-serif', Georgia: 'Georgia, "Times New Roman", serif' };

// ------------------------------------------------------------------- sound
// Stands in for the game's Sound: a worker makes the effects and the tunes from
// the game's own recipes, and until they are made nothing plays.  ready(first) is
// to start the worker, first being the tune wanted first.
export function Sound(ready) {
  const made = new Map(), tunes = new Map();
  let worker = null, going = [], music = null;
  const s = {
    muted: false, music_off: false, tune: null, made, tunes,
    begin() {
      if (worker) return;
      try {
        worker = ready(s.tune);
      } catch {
        return; // (silent, then)
      }
      worker.onmessage = ({ data: [kind, name, samples] }) => s[kind].set(name, samples);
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
// missile over them, and over all of those the overlay of menus and pages.  Each
// program says how its tiles are loaded, and tile(name): the picture a tile is in,
// and where.  font(font) says what a font of the game's is in CSS.
export class Screen {
  constructor() {
    Object.assign(this, { w: 1, h: 1, ts: 32, ox: 0, oy: 0, cols: 0, cells: [], sprites: new Map(), over: [] });
    this.el = h("canvas.pen-map", { tabIndex: 0, role: "img", ariaLabel: "The map" });
    this.ink = this.el.getContext("2d", { alpha: false });
  }
  size() {
    return [this.w, this.h];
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
  // The anchor is the side (or corner) of the text that is at x, y: "center" for none.
  text(x, y, text, font, fill, anchor = "center", justify = "left") {
    const lines = text.split("\n"), [w, ht] = this.text_size(text, font), lh = ht / lines.length, at = anchor === "center" ? "" : anchor;
    const left = at.includes("w") ? x : at.includes("e") ? x - w : x - w / 2, top = at.includes("n") ? y : at.includes("s") ? y - ht : y - ht / 2;
    const slack = { left: 0, center: 0.5, right: 1 }[justify];
    this.over.push((g) => {
      g.font = this.font(font);
      g.fillStyle = fill;
      g.textBaseline = "middle";
      lines.forEach((s, i) => g.fillText(s, left + slack * (w - g.measureText(s).width), top + (i + 0.5) * lh));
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
      const X = Math.round(x * k), Y = Math.round(y * k);
      ink.drawImage(...this.tile(name), TILE, TILE, X, Y, Math.round((x + ts) * k) - X, Math.round((y + ts) * k) - Y);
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
  "+": "plus", "=": "equal", "-": "minus", _: "underscore", ".": "period", Backspace: "BackSpace", "<": "less", PageUp: "Prior", PageDown: "Next" };
const PAD_KEYS = { ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right", Enter: "Enter", "+": "Add", "-": "Subtract", Clear: "5", PageUp: "Prior" };
export const keysym = (e) => (e.location === 3 && (PAD_KEYS[e.key] || /^\d$/.test(e.key)) ? "KP_" + (PAD_KEYS[e.key] || e.key) : KEYS[e.key] || e.key);
export const JUST_A_KEY = /^(Shift|Control|Alt|Meta|CapsLock|Dead|Unidentified|Process|Fn.*|AltGraph)$/;

// ------------------------------------------------- the window round the map
// What is asked for: Game, UI, LOG_TAGS and font_px, the game's own; the screen and
// the sound; banner, and its font; ask, what the entry is for; side, how wide the
// panel is, wrap, whether what is in it does; letters, the buttons' least width; the
// dialogs, more of the shell; leave(), for when the game is quit, and broken(e).
export class Table {
  constructor({ Game, UI, LOG_TAGS, font_px, screen, sound, banner, banner_font, ask, side = 230, wrap = true, letters = 0, colours = {}, dialogs = {}, leave, broken }) {
    Object.assign(this, { Game, UI, screen, sound, broken, side, letters, colours, game: null, over: false, timers: new Set(), buttons: [], asking: false });
    this.px = (size) => -font_px(size);
    this.font = ([family, size, style]) => `${style ? style + " " : ""}${this.px(size)}px ${FAMILIES[family] || family}`;
    this.banner_font = banner_font;
    screen.font = this.font;
    const status = h("div.pen-status"), clock = h("div.pen-status"), panel = h("div"), panel2 = h("div"), condition = h("div.pen-condition");
    const log = h("div.pen-log.selectable", { role: "log", ariaLabel: "What happens", tabIndex: -1 });
    const prompt = h("label"), entry = h("input.pen-entry", { ariaLabel: "What to say", autocomplete: "off", autocapitalize: "off", spellcheck: false, enterKeyHint: "send" });
    const talk = h("div.pen-talk", { hidden: true }, prompt, entry);
    Object.assign(this, { entry, talk, log, bar: h("div.pen-bar"), host: h("div.pen-host", screen.el) });
    this.view = h("div.fill.pen", h("div.pen-top", h("b", banner), status, spring(), clock),
      h("div.pen-body", h("div.pen-left", this.host, talk, log), h("div.pen-side" + (wrap ? "" : ".nowrap"), h("div.pen-panels", panel, panel2), condition)), this.bar);
    for (const k in colours) this.view.style.setProperty("--pen-" + k, colours[k]);

    this.shell = {
      tap_guard: 0,
      btn: new $D(),
      screen_height: () => window.innerHeight,
      window_size: () => [Math.floor(this.view.clientWidth), Math.floor(this.view.clientHeight)],
      build: (g, list) => this.build(g, list),
      set_ui_scale: (u) => this.scale(u),
      arrange: (tall, W) => this.arrange(tall, W),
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
        prompt.textContent = ask;
        entry.value = "";
        if (focus) entry.focus({ preventScroll: true });
        log.scrollTop = log.scrollHeight;
        this.see();
      }, ["focus"]),
      set_prompt: (s) => (prompt.textContent = s),
      hide_entry: () => {
        if (talk.hidden) return;
        const had = talk.contains(document.activeElement);
        talk.hidden = true;
        if (had || activeWindow()?.focusEl === screen.el) this.focus();
        this.see();
      },
      take_entry() {
        const s = entry.value;
        entry.value = "";
        return s;
      },
      after: (ms, fn, ...args) => {
        const id = setTimeout(() => {
          this.timers.delete(id);
          this.run(() => fn(...args));
        }, ms);
        this.timers.add(id);
        return id;
      },
      after_idle: (fn, ...args) => this.shell.after(0, fn, ...args),
      cancel: (id) => {
        clearTimeout(id);
        this.timers.delete(id);
      },
      dialog_shrunk: () => false,
      close: leave,
      ...dialogs,
    };
    screen.el.addEventListener("mousedown", (e) => e.preventDefault()); // the entry keeps the keys
    screen.el.addEventListener("contextmenu", (e) => e.preventDefault());
    screen.el.addEventListener("pointerdown", (e) => {
      if (e.button || !e.isPrimary) return;
      const r = screen.el.getBoundingClientRect();
      this.tap(Math.floor(e.clientX - r.left), Math.floor(e.clientY - r.top));
    });
  }
  tap(x, y) {
    if (!this.started) return;
    this.run(() => this.game.tapped({ x, y }));
    if (!this.game.talk) this.focus();
  }
  focus() {
    this.screen.el.focus({ preventScroll: true });
  }
  // Runs part of the game, and looks after what comes of it.
  run(fn) {
    if (this.over) return;
    try {
      return fn();
    } catch (e) {
      console.error(e);
      this.end(false);
      this.broken(e);
    }
  }
  get started() {
    return !!(this.game?.area && (this.game.p ?? true));
  }
  save() {
    if (this.started) this.run(() => this.game.save());
  }
  end(keeping = true) {
    if (this.over) return;
    if (keeping) this.save();
    this.over = true;
    this.timers.forEach(clearTimeout);
    this.sound.end();
    this.fit?.disconnect();
  }
  // Begin, now that the window is there to be measured.
  begin() {
    this.scale(1);
    this.screen.resize(this.host.clientWidth, this.host.clientHeight);
    this.run(() => this.Game(this.shell));
    this.run(() => this.game.fit(true));
    if (this.over) return;
    this.fit = new ResizeObserver(() => {
      this.run(() => this.view.clientWidth && this.game.fit());
      this.see();
    });
    this.fit.observe(this.view);
    this.fit.observe(this.host);
  }
  build(g, list) {
    this.game = g;
    for (const [key, label, command] of list) {
      const b = Button(label, () => {
        this.run(command);
        if (!this.over && !g.talk) this.focus();
      });
      b.removeAttribute("tabindex"); // (space is the game's, and each has a key)
      b.dataset.key = key;
      this.buttons.push(b);
      this.shell.btn.set(key, { configure: $f((text) => (b.text = text), ["text"]) });
    }
    this.bar.append(...this.buttons);
    return this.screen;
  }
  scale(u) {
    const { style } = this.view, S = (n) => Math.max(1, Math.round(n * u));
    this.UI[0] = u;
    for (const [name, size] of [["label", 12], ["mono", 12]]) style.setProperty("--pen-" + name, this.px(size) + "px");
    style.setProperty("--pen-title", this.font(this.banner_font));
    style.setProperty("--pen-side", S(this.side) + "px");
  }
  arrange(tall, W) {
    const { buttons, view, bar } = this, n = buttons.length;
    view.classList.toggle("tall", tall);
    for (const b of buttons) b.width = undefined;
    const each = Math.max(this.letters * 7, ...buttons.map((b) => (b.measure(), parseFloat(b.style.width)))) + 6;
    let rows = tall ? 2 : 1;
    while (rows < n && Math.ceil(n / rows) * each > W - 22) rows++;
    const per = Math.ceil(n / rows);
    bar.style.gridTemplateColumns = `repeat(${per}, 1fr)`;
    for (const b of buttons) b.width = Math.floor(clamp((W - 22) / per - 6, 20, 160));
    this.see();
  }
  // The map has the room that the rest leaves it.
  see() {
    const w = this.host.clientWidth, ht = this.host.clientHeight, { screen } = this;
    if (this.over || !w || !ht || (Math.floor(w) === screen.w && Math.floor(ht) === screen.h)) return;
    screen.resize(w, ht);
    this.run(() => this.game?.layout());
  }
  // Menus and the like do nothing in the midst of a conversation, as the game's keys don't.
  ready() {
    const g = this.game;
    if (g.busy || g.talk) return false;
    g.walking = g.aim = g.menu = null;
    return true;
  }
  // A key; typing, if it is going into a field.
  key(e, typing) {
    if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || !this.started || JUST_A_KEY.test(e.key)) return;
    const { game, entry, talk } = this, press = () => this.run(() => game.on_key({ keysym: keysym(e), state: 0 }));
    if (typing) {
      if (e.target !== entry) return;
      if (e.key === "Enter") this.run(() => game.on_entry());
      else if (e.key === "Escape" || e.key === "ArrowUp" || e.key === "ArrowDown") press();
      else return;
    } else if (game.talk && !talk.hidden && e.key.length === 1) {
      entry.focus({ preventScroll: true }); // (what is typed after a tap on the map goes there too)
      return;
    } else press();
    e.preventDefault();
  }
}
