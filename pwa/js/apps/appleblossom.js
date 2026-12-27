// Apple Blossom Village: a farm, a valley and the people in it.
//
// The valley, its people and the rules are the Python ones, put into JavaScript by
// tools/port_appleblossom.py (see appleblossom/game.js).  The window is much the one
// TileRPG and Penultimate have: see appleblossom/village.js and tilerpg/table.js.
import { alert } from "../dialogs.js";
import { activeWindow, area } from "../windows.js";
import { menuOpen } from "../menus.js";
import { $D, engine, fromText, toText } from "./grognard/py.js";
import { modules } from "./appleblossom/game.js";
import { hooks } from "./appleblossom/shell.js";
import { Farm, Village, tags } from "./appleblossom/village.js";
import { Sound } from "./tilerpg/table.js";

// ---------------------------------------------------------------- the disk
const SAVED = "retroui.appleblossom";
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

// ------------------------------------------------------------- the program
export default function appleblossom(app) {
  app.aboutText = "A farm of your own by the sea, and a village full of people to get to know: crops and animals, fishing, the mine, festivals, and courting whoever you like best.\n\nThe valley, its people and the rules are those of the Python Apple Blossom Village.";
  const touch = matchMedia("(pointer: coarse)").matches, text = read(), sound = Sound((first) => {
    const worker = new Worker(new URL("./appleblossom/sounds.js", import.meta.url), { type: "module" });
    worker.postMessage(first || "spring");
    return worker;
  });
  const $req = engine({ ...modules, shell: ($r, $M) => Object.assign($M, hooks({
    touch, Sound: () => sound, load, store: (data) => keep(toText(data)),
    pads: () => (activeWindow() === win && !menuOpen() && document.hasFocus() ? [...(navigator.getGamepads?.() || [])].filter((p) => p?.connected) : []),
  })) });
  const M = $req("appleblossom"), screen = new Village(M.GOLD);
  const table = new Farm({ Game: M.Game, Key: M.Key, UI: M.UI, LOG_TAGS: tags(M), screen, sound, font_px: (size) => -Math.max(6, Math.round(size * M.UI[0])),
    banner: "APPLE BLOSSOM VILLAGE", banner_font: ["Helvetica", 16, "bold"], ask: "Ask about:", side: 250, letters: 6,
    colours: { panel: M.PANEL, field: M.LOG_BG, ink: M.INK, dim: M.INK_DIM, accent: M.ACCENT, bad: M.GOLD }, leave: () => win.destroy(),
    broken: (e) => alert(`Apple Blossom Village had to stop: ${e.message}`, { icon: "stop" }).then(() => win.destroy()) });

  // ------------------------------------------------------------- the window
  const room = area(), tiny = room.w < 720 || room.h < 560, act = (fn) => () => table.started && table.run(() => fn(table.game)), asked = (fn) => act((g) => table.ready() && fn(g));
  const win = app.window({ title: "Apple Blossom Village", width: tiny ? room.w : Math.min(1180, room.w * 0.92), height: tiny ? room.h - 50 : Math.min(860, room.h * 0.88), minWidth: 300, minHeight: 300, menus: [
    ["Game", () => [{ label: "New Game…", accel: "Cmd+N", command: asked((g) => g.ask_new_game()), disabled: !table.started }, { label: "Save", accel: "Cmd+S", command: () => table.save(), disabled: !table.started }, "-",
      { label: "Sound Effects", check: () => !sound.muted, command: act((g) => g.toggle_mute()) }, { label: "Music", check: () => !sound.music_off, command: act((g) => g.toggle_music()) }, "-",
      { label: "How to Play", command: asked((g) => g.show_help()) }, { label: "Close", accel: "Cmd+W", command: () => win.close() }]],
    ["View", () => [{ label: "Map", command: asked((g) => g.toggle_map()) }, { label: "Friends", command: asked((g) => g.show_friends()) }, { label: "Diary", command: asked((g) => g.show_diary()) }, { label: "Bag", command: asked((g) => g.bag_menu()) }, "-",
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
  app.appleblossom = { game: table.game, sound, screen, table }; // (for the tests)
}
