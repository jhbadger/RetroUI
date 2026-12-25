// The module "shell" of the ported game: what its Python keeps in classes and
// functions of the desktop's, made of what a browser has.
import { $err } from "../grognard/py.js";
import { names } from "./tiles.js";

// A Uint8Array of noughts and ones, eight to a byte, as text.
const pack_bits = (bits) => {
  let s = "";
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let k = 0; k < 8; k++) if (bits[i + k]) b |= 1 << k;
    s += String.fromCharCode(b);
  }
  return btoa(s);
};
const unpack_bits = (text, n) => {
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
function Gamepad(pads) {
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

// touch: whether fingers do the pointing; Sound(): what plays; pads(): see above;
// load() and store(data): the saved game, a dictionary.
export const hooks = ({ touch, Sound, pads, load, store }) => ({
  ANDROID: touch, Sound, TILE_PNG: names, Gamepad: () => Gamepad(pads), load_saved: load, write_saved: store, pack_bits, unpack_bits,
});
