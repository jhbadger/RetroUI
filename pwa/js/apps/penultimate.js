// Penultimate: a role-playing game of tiles, in the realm of Lord Canadian.
//
// The world, its people and the rules are the Python ones, put into JavaScript by
// tools/port_penultimate.py (see penultimate/game.js).  The window is the one TileRPG
// has too: see tilerpg/table.js.
import { Field, Label, Radio, Var, col, h, row } from "../ui.js";
import { alert, dialog } from "../dialogs.js";
import { activeWindow, area } from "../windows.js";
import { menuOpen } from "../menus.js";
import { $D, engine, fromText, toText } from "./grognard/py.js";
import { modules } from "./penultimate/game.js";
import { hooks } from "./penultimate/shell.js";
import { avg, names, sheet } from "./penultimate/tiles.js";
import { Screen, Sound, Table } from "./tilerpg/table.js";

const TILE = 16;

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

// ----------------------------------------------------------------- the map
class Tiles extends Screen {
  constructor(tiles) {
    super();
    this.tiles = tiles;
    this.at = new Map(names.map((n, i) => [n, i * TILE]));
  }
  load_tiles() {
    return new $D(Object.entries(avg));
  }
  tile(name) {
    const dark = name[0] === "~";
    return [this.tiles, this.at.get(dark ? name.slice(1) : name), dark ? TILE : 0];
  }
}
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
  const text = read(), sound = Sound((first) => {
    const worker = new Worker(new URL("./penultimate/sounds.js", import.meta.url), { type: "module" });
    worker.postMessage(first || "world");
    return worker;
  });
  const $req = engine({ ...modules, shell: ($r, $M) => Object.assign($M, hooks({
    touch, Sound: () => sound, load, store: (data) => keep(toText(data)),
    pads: () => (activeWindow() === win && !menuOpen() && document.hasFocus() ? [...(navigator.getGamepads?.() || [])].filter((p) => p?.connected) : []),
  })) });
  const { Game, UI, CLASSES, LOG_TAGS, font_px } = $req("penultimate"), screen = new Tiles(tiles);
  let asking = false;
  const table = new Table({ Game, UI, LOG_TAGS, font_px, screen, sound, banner: "Penultimate", banner_font: ["Helvetica", 16, "bold"], ask: "Your interest:", leave: () => win.destroy(),
    broken: (e) => alert(`Penultimate had to stop: ${e.message}`, { icon: "stop" }).then(() => win.destroy()),
    dialogs: { async ask_hero(name, done) {
      if (asking || table.over) return;
      asking = true;
      const who = Field(name, { size: 20, maxLength: 20 }), kind = new Var("Fighter");
      const got = await dialog(col(h("b", "Who art thou, traveller?"), row(Label("Name:"), who),
        ...CLASSES.items().flatMap(([c, info]) => [Radio(c, kind, c), h("div.pen-class.message", info.get("desc"))])), { title: "A new hero", buttons: ["Cancel", "Begin"], focus: who, owner: win });
      asking = false;
      table.run(() => done(got === "Begin" ? [who.value, kind.value] : null));
      table.focus();
    } } });

  // ------------------------------------------------------------- the window
  const room = area(), tiny = room.w < 720 || room.h < 560, act = (fn) => () => table.started && table.run(() => fn(table.game)), asked = (fn) => act((g) => table.ready() && fn(g));
  const win = app.window({ title: "Penultimate", width: tiny ? room.w : Math.min(1180, room.w * 0.92), height: tiny ? room.h - 50 : Math.min(860, room.h * 0.88), minWidth: 300, minHeight: 300, menus: [
    ["Game", () => [{ label: "New Game…", accel: "Cmd+N", command: asked((g) => g.ask_new_game()), disabled: !table.started }, { label: "Save", accel: "Cmd+S", command: () => table.save(), disabled: !table.started }, "-",
      { label: "Sound Effects", check: () => !sound.muted, command: act((g) => g.toggle_mute()) }, { label: "Music", check: () => !sound.music_off, command: act((g) => g.toggle_music()) }, "-",
      { label: "How to Play", command: asked((g) => g.show_help()) }, { label: "Close", accel: "Cmd+W", command: () => win.close() }]],
    ["View", () => [{ label: "Map", command: asked((g) => g.toggle_map()) }, { label: "Blueberry", command: asked((g) => g.blueberry()) }, { label: "Journal", command: asked((g) => g.journal()) }, "-",
      { label: "Zoom In", command: act((g) => g.zoom(1)) }, { label: "Zoom Out", command: act((g) => g.zoom(-1)) }, "-",
      { label: "Bigger Text", command: act((g) => g.text_size(1)) }, { label: "Smaller Text", command: act((g) => g.text_size(-1)) }]],
  ], onclose: () => table.end() }, table.view);
  win.focusEl = screen.el;
  win.onkey = (e, typing) => table.key(e, typing);

  table.begin();
  if (table.over) return;
  if (text && !table.started) {
    keep(text, SAVED + ".unreadable"); // a new game is about to take its place
    if (load().get("game")) console.warn("The saved game could not be read; it is kept as " + SAVED + ".unreadable");
  }

  // a phone may never come back to a page that was put away
  const save = () => table.save(), away = () => document.visibilityState === "hidden" && save();
  document.addEventListener("visibilitychange", away);
  addEventListener("pagehide", save);
  app.onEnd(() => {
    table.end();
    document.removeEventListener("visibilitychange", away);
    removeEventListener("pagehide", save);
  });
  table.focus();
  app.penultimate = { game: table.game, sound, screen }; // (for the tests)
}
