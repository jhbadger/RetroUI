// TileRPG: seventeen role-playing games of tiles, in one window.
//
// The games and their engine are the Python ones, put into JavaScript by
// tools/port_tilerpg.py (see tilerpg/).  The window round the map is table.js, and the
// dialogs that make a character are dialogs.js.  Here are the list to choose a game
// from, and what each has that the others mustn't touch: its saved game.
import { Button, List, Scroller, clamp, h, row, spring } from "../ui.js";
import { alert } from "../dialogs.js";
import { activeWindow, area } from "../windows.js";
import { menuOpen } from "../menus.js";
import { $D, engine, fromText, toText } from "./grognard/py.js";
import { modules } from "./tilerpg/engine.js";
import { games } from "./tilerpg/index.js";
import { hooks, textwrap, tilerpg } from "./tilerpg/shell.js";
import { askers } from "./tilerpg/dialogs.js";
import { Screen, Sound, Table } from "./tilerpg/table.js";

// ---------------------------------------------------------------- the disk
// How a person likes to play (these) goes with them from one game to the next.
const PREFIX = "retroui.tilerpg.", OURS = ["muted", "music_off", "zoom", "text"];
const memory = new Map(); // what the browser would not keep, until the page closes
const read = (key) => {
  try {
    return memory.get(key) ?? localStorage.getItem(PREFIX + key);
  } catch {
    return null; // private browsing
  }
};
const keep = (key, text) => {
  try {
    localStorage.setItem(PREFIX + key, text);
    memory.delete(key);
  } catch {
    memory.set(key, text);
  }
};
const forget = (key) => {
  memory.delete(key);
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // (it was never there)
  }
};
const parsed = (key) => {
  try {
    const all = fromText(read(key) || "null");
    if (all instanceof $D) return all;
  } catch {
    // (not one of ours)
  }
  return new $D();
};
const disk = (id) => ({
  load() {
    const all = parsed(id);
    for (const [k, v] of parsed("settings").items()) all.set(k, v);
    return all;
  },
  store(data) {
    keep("settings", toText(new $D(OURS.map((k) => [k, data.get(k) ?? null]))));
    keep(id, toText(data));
    return null;
  },
  forget: () => (forget(id), null),
});
const saved = (id) => !!parsed(id).get("game");

// --------------------------------------------------------------- the tiles
// Pixels, sixteen by sixteen, that the game makes as it starts (and more as it goes):
// each in a strip of them, with a darker one below, for squares remembered but not seen.
class Tiles extends Screen {
  constructor(figures) {
    super();
    Object.assign(this, { figures, at: new Map() });
  }
  load_tiles(tiles) {
    this.at.clear();
    this.add_tiles(tiles);
  }
  add_tiles(tiles) {
    const n = tiles.size, w = n * 16, strip = document.createElement("canvas");
    if (!n) return;
    [strip.width, strip.height] = [w, 32];
    const pen = strip.getContext("2d"), data = pen.createImageData(w, 32), to = new Uint32Array(data.data.buffer);
    [...tiles.items()].forEach(([name, rows], i) => {
      const dark = !this.figures.has(name.split("@")[0]);
      rows.forEach((r, y) => r.forEach((c, x) => {
        if (!c) return;
        const v = parseInt(c.slice(1), 16), rgb = [v >> 16, (v >> 8) & 255, v & 255], put = (at, [red, green, blue]) => (to[at] = 0xff000000 | (blue << 16) | (green << 8) | red);
        put(y * w + i * 16 + x, rgb);
        if (dark) put((y + 16) * w + i * 16 + x, rgb.map((k) => Math.trunc(k * 0.36)));
      }));
      this.at.set(name, [strip, i * 16]);
    });
    pen.putImageData(data, 0, 0);
    this.soon();
  }
  tile(name) {
    const dark = name[0] === "~";
    return [...this.at.get(dark ? name.slice(1) : name), dark ? 16 : 0];
  }
}

// Reads Greek aloud, for Kalokairi, if the browser has a voice for it.
function Voice() {
  const speech = window.speechSynthesis, greek = () => speech?.getVoices().find((v) => /^el\b/i.test(v.lang));
  greek(); // (which has some browsers go and look for them)
  return {
    off: false,
    get cmd() {
      return greek() ? "voice" : null;
    },
    ready() {
      return !this.off && !!greek();
    },
    stop: () => (speech?.cancel(), null),
    speak(text) {
      this.stop();
      text = text.replace(/[«»_[\]←→↑↓]/g, " ").trim();
      if (!this.ready() || !/\p{Script=Greek}/u.test(text)) return null;
      if (text === text.toUpperCase()) text = text.toLowerCase(); // (capitals get spelt out)
      speech.speak(Object.assign(new SpeechSynthesisUtterance(text), { voice: greek(), lang: "el-GR", rate: 0.85 }));
      return null;
    },
  };
}

// ------------------------------------------------------------- the program
export default async function tilerpgs(app) {
  app.aboutText = `Role-playing games of tiles: ${games.length} of them, from Arkham in 1925 to a Greek island's summer, each with its own rules.\n\nThe worlds, their people and the rules are those of the Python TileRPG games.`;
  let table = null, playing = null, wanted = 0;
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
    const g = chosen, capital = (s) => s[0].toUpperCase() + s.slice(1);
    words.replaceChildren(h("div.grog-title", picture(g, 48), h("div", h("b", g.title))), h("p", capital(g.setting) + "."), h("p", `Rules: ${g.rules}.`), ...(saved(g.id) ? [h("p", "You have a saved game.")] : []));
    words.scrollTop = 0;
  };

  // ------------------------------------------------------------- the window
  const host = h("div.fill.trpg-host", { hidden: true }), room = area(), tiny = room.w < 720 || room.h < 560;
  const act = (fn) => () => table?.started && table.run(() => fn(table.game)), asked = (fn) => act((g) => table.ready() && fn(g));
  const win = app.window({ title: "TileRPG", width: tiny ? room.w : Math.min(1180, room.w * 0.92), height: tiny ? room.h - 50 : Math.min(860, room.h * 0.88), minWidth: 300, minHeight: 300, menus: [
    ["Game", () => [{ label: "Choose a Game…", command: back, disabled: !table }, { label: "New Game…", accel: "Cmd+N", command: asked((g) => g.ask_new_game()), disabled: !table?.started },
      { label: "Save", accel: "Cmd+S", command: () => table?.save(), disabled: !table?.started }, "-",
      { label: "Sound Effects", check: () => !!table && !table.sound.muted, command: act((g) => g.toggle_mute()), disabled: !table }, { label: "Music", check: () => !!table && !table.sound.music_off, command: act((g) => g.toggle_music()), disabled: !table }, "-",
      { label: "How to Play", command: asked((g) => g.show_help()), disabled: !table?.started }, { label: "Close", accel: "Cmd+W", command: () => win.close() }]],
    ["Games", () => games.map((g) => ({ label: g.title, check: () => playing === g, command: () => open(g) }))],
    ["View", () => [["Map", asked((g) => g.toggle_map())], ["Journal", asked((g) => g.journal())], null, ["Zoom In", act((g) => g.zoom(1))], ["Zoom Out", act((g) => g.zoom(-1))], null,
      ["Bigger Text", act((g) => g.text_size(1))], ["Smaller Text", act((g) => g.text_size(-1))]].map((m) => (m ? { label: m[0], command: m[1], disabled: !table?.started } : "-"))],
  ] }, chooser, host);

  const put = () => {
    table?.end();
    table = playing = null;
    window.speechSynthesis?.cancel();
    host.replaceChildren();
  };
  function back() {
    wanted++;
    put();
    host.hidden = true;
    chooser.hidden = false;
    win.title = "TileRPG";
    list.setItems(games, true);
    list.select(games.indexOf(chosen));
    win.focusEl = list.list;
    list.list.focus({ preventScroll: true });
  }
  // A game's own window parts, round its own copy of the engine.
  function lay(info, start) {
    const { load, store, forget } = disk(info.id), sound = Sound((first) => {
      const worker = new Worker(new URL("./tilerpg/sounds.js", import.meta.url), { type: "module" });
      worker.postMessage([info.id, first]);
      return worker;
    });
    const $req = engine({ ...modules, textwrap, tilerpg, [info.id]: start, shell: hooks({
      touch: matchMedia("(pointer: coarse)").matches, Sound: () => sound, Voice, load, store, forget,
      pads: () => (table === t && activeWindow() === win && !menuOpen() && document.hasFocus() ? [...(navigator.getGamepads?.() || [])].filter((p) => p?.connected) : []),
    }) });
    const { Game } = $req(info.id), { G } = $req("shell"), { UI, font_px } = $req("ui");
    const colours = { panel: G.PANEL, field: G.LOG_BG, ink: G.INK, dim: G.INK_DIM, accent: G.ACCENT, bad: G.BAD };
    const t = new Table({ Game, UI, LOG_TAGS: G.LOG_TAGS, font_px, screen: new Tiles(G.SPRITES), sound, colours, banner: G.BANNER, banner_font: G.BANNER_FONT, ask: "Ask about:",
      side: 250, wrap: G.PANEL_WRAP !== null, letters: G.BUTTON_WIDTH, leave: back, broken: (e) => {
        back();
        alert(`${info.title} had to stop: ${e.message}`, { icon: "stop" });
      } });
    Object.assign(t.shell, askers(G, t, () => win));
    return t;
  }
  async function open(g) {
    if (playing === g) return;
    const turn = ++wanted;
    let mod;
    try {
      mod = await import(`./tilerpg/games/${g.id}.js`);
    } catch (e) {
      console.error(e);
      return void alert(`${g.title} could not be loaded.`, { icon: "stop" });
    }
    if (turn !== wanted || win.closed) return; // (something else was chosen meanwhile)
    put();
    chosen = g;
    app.set({ last: g.id });
    const text = read(g.id), had = saved(g.id);
    try {
      table = lay(g, mod.default);
    } catch (e) {
      console.error(e);
      back();
      return void alert(`${g.title} could not start.`, { icon: "stop" });
    }
    const t = table;
    playing = g;
    chooser.hidden = true;
    host.hidden = false;
    host.append(t.view);
    win.title = g.title;
    win.focusEl = t.screen.el;
    t.begin();
    if (t.over) return;
    if (had && !t.started) {
      keep(g.id + ".unreadable", text); // a new game is about to take its place
      console.warn(`The saved game could not be read; it is kept as ${PREFIX}${g.id}.unreadable`);
    }
    t.focus();
  }

  win.onkey = (e, typing) => table?.key(e, typing);
  // a phone may never come back to a page that was put away
  const save = () => table?.save(), away = () => document.visibilityState === "hidden" && save();
  document.addEventListener("visibilitychange", away);
  addEventListener("pagehide", save);
  app.onEnd(() => {
    wanted++;
    document.removeEventListener("visibilitychange", away);
    removeEventListener("pagehide", save);
    put();
  });
  list.select(clamp(games.indexOf(chosen), 0, games.length - 1));
  win.focusEl = list.list;
  list.list.focus({ preventScroll: true });
  app.tilerpg = { open, back, get table() { return table; } }; // (for the tests)
}
