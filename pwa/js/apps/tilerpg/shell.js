// The module "shell" of the ported role-playing games: what their Python keeps in
// classes and functions of the desktop's, made of what a browser has.  (Penultimate,
// which their engine grew out of, uses some of it as well.)
import { $D, $err, $f } from "../grognard/py.js";

// A Uint8Array of noughts and ones, eight to a byte, as text.
export const pack_bits = (bits) => {
  let s = "";
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let k = 0; k < 8; k++) if (bits[i + k]) b |= 1 << k;
    s += String.fromCharCode(b);
  }
  return btoa(s);
};
export const unpack_bits = (text, n) => {
  let s;
  try {
    s = atob(text);
  } catch {
    throw $err("ValueError", "bad map");
  }
  if (s.length !== Math.ceil(n / 8)) throw $err("ValueError", "bad map");
  return Uint8Array.from({ length: n }, (_, i) => (s.charCodeAt(i >> 3) >> (i & 7)) & 1);
};

// The browser's numbers for the buttons, and the ones the game knows them by.
const BUTTONS = new Map([[0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [8, 6], [9, 7], [14, 11], [15, 12], [12, 13], [13, 14]]);

// Stands in for the reader of Linux's joystick device: a queue of (1 for a
// button or 2 for a stick, which, how far).  pads() gives the pads to listen to.
export function Gamepad(pads) {
  const queue = [], held = new Map();
  let looked = false;
  const note = (kind, number, value) => {
    const key = kind * 100 + number;
    if ((held.get(key) || 0) === value) return;
    held.set(key, value);
    queue.push([kind, number, value]);
  };
  const look = () => {
    const pad = pads();
    for (const [i, n] of BUTTONS) note(1, n, pad.some((p) => p.buttons[i]?.pressed) ? 1 : 0);
    for (const n of [0, 1]) {
      const v = pad.map((p) => p.axes[n] || 0).reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0);
      note(2, n, Math.round(v * 10) * 3276); // (in steps, or it would never keep still)
    }
  };
  return { events: { get_nowait() {
    if (!queue.length && !looked) {
      look();
      looked = true;
    }
    if (queue.length) return queue.shift();
    looked = false;
    throw $err("queue.Empty");
  } } };
}

// What is saved goes through JSON in Python, where every key becomes a word.
export const worded = (x) => {
  if (Array.isArray(x)) return x.map(worded);
  if (!(x instanceof $D)) return x;
  return new $D(x.items().map(([k, v]) => {
    if (Array.isArray(k)) throw $err("TypeError", "a key that can't be saved");
    return [k === null ? "null" : String(k), worded(v)];
  }));
};

// Python's textwrap.wrap.
const PIECES = /(\s+|(?<=[\p{L}\p{N}_!"'&.,?])-{2,}(?=[\p{L}\p{N}_])|\S+?(?:-(?:(?<=[\p{L}_]{2}-)|(?<=[\p{L}_]-[\p{L}_]-))(?=[\p{L}_]-?[\p{L}_])|(?=\s|$)|(?<=[\p{L}\p{N}_!"'&.,?])(?=-{2,}[\p{L}\p{N}_])))/u;
function wrap(text, width = 70, initial_indent = "", subsequent_indent = "") {
  const left = text.replace(/\s/g, " ").split(PIECES).filter(Boolean).reverse(), lines = [];
  while (left.length) {
    const line = [];
    let n = 0;
    const indent = lines.length ? subsequent_indent : initial_indent, wide = width - indent.length;
    if (!left.at(-1).trim() && lines.length) left.pop();
    while (left.length && n + left.at(-1).length <= wide) {
      line.push(left.pop());
      n += line.at(-1).length;
    }
    if (left.length && left.at(-1).length > wide) { // (too long for any line)
      const room = Math.max(1, wide - n), long = left.pop();
      line.push(long.slice(0, room));
      left.push(long.slice(room));
    }
    if (line.length && !line.at(-1).trim()) line.pop();
    if (line.length) lines.push(indent + line.join(""));
  }
  return lines;
}
export const textwrap = ($req, $M) => {
  $M.wrap = $f(wrap, ["text", "width", "initial_indent", "subsequent_indent"]);
};

// What a game needn't say.
const DEFAULTS = {
  BANNER: (g) => g.TITLE, BANNER_FONT: () => ["Helvetica", 16, "bold"], BUTTON_WIDTH: () => 6, PANEL_WRAP: () => 230, MENU_SELECT: () => "#3a2a18", BOXED: () => [],
};
const ENGINE = ["game", "sound", "ui", "art", "core"];

// touch: whether fingers do the pointing; Sound(): what plays; Voice(): what reads
// Greek aloud; pads(): see above; load(), store(data) and forget(): the saved game.
export const hooks = ({ touch = false, Sound, Voice, pads, load, store, forget }) => ($req, $M) => {
  // G, by which the engine reads the game: the game's own, or the usual, or the engine's.
  let game = null;
  const own = { Sound, write_saved: (data) => store(worded(data)) };
  const G = new Proxy({}, { get(_, name) {
    if (name in own) return own[name];
    if (name in game) return game[name];
    if (name in DEFAULTS) return DEFAULTS[name](G);
    for (const m of ENGINE) if (name in $req(m)) return $req(m)[name];
    throw $err("AttributeError", "the game has no " + String(name));
  } });
  Object.assign($M, { G, use: (module) => (game = module), ANDROID: touch, HOME_DIR: "", Voice, Gamepad: () => Gamepad(pads), load_saved: load, forget_saved: forget, pack_bits, unpack_bits });
};
// The games' `import tilerpg`: tilerpg.game.Game.
export const tilerpg = ($req, $M) => {
  for (const m of ENGINE) Object.defineProperty($M, m, { get: () => $req(m) });
};
