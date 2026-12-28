// Changeling: a dungeon in tiles, where nobody keeps their shape for long.
//
// The rules are in changeling/game.js, which knows nothing of windows.  This is the map, what moves on
// it, the bag, and the ways to say what to do.
import * as fs from "../fs.js";
import { Button, Field, Label, List, Radio, Stage, Var, clamp, col, h, row, soon, spring } from "../ui.js";
import { alert, askString, confirm } from "../dialogs.js";
import { Win, activeWindow, area } from "../windows.js";
import { menuOpen, popup } from "../menus.js";
import { playSamples } from "../sound.js";
import { helpWindow } from "./common.js";
import { creature, ground16, placeColors, thing } from "./changeling/art.js";
import { CALLINGS, DEPTHS, ITEMS, MON, POWERS, SHAPES, placeOf } from "./changeling/data.js";
import { H, W, at, inside, line } from "./changeling/dungeon.js";
import { Game, an } from "./changeling/game.js";

const FILE = "/Documents/.changeling/game.json", cap = (s) => s[0].toUpperCase() + s.slice(1);
const STEPS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], Home: [-1, -1], PageUp: [1, -1], End: [-1, 1], PageDown: [1, 1], k: [0, -1], j: [0, 1], h: [-1, 0], l: [1, 0], y: [-1, -1], u: [1, -1], b: [-1, 1], n: [1, 1] };
const PAD = { Numpad8: "k", Numpad2: "j", Numpad4: "h", Numpad6: "l", Numpad7: "y", Numpad9: "u", Numpad1: "b", Numpad3: "n", Numpad5: "s" };
const HELP = `The Glass Heart is on the ${DEPTHS}th level down.  Fetch it.  You have one life, though not one shape.

WITH A FINGER OR THE MOUSE
  Tap a place to walk there; tap a creature beside you to fight it.
  Tap yourself to take the stairs, pick things up, or wait a turn.
  Hold a finger on anything (or right-click) to hear what it is.
  Tap things in the bag to use, throw or drop them.

WITH THE KEYBOARD
  Arrows, the number pad, or H J K L and Y U B N    walk and fight
  O   explore by yourself        R   rest until better
  S   search, and wait a turn    G   pick up
  >   go to the stairs down, and take them         <   up
  Enter   stairs, or pick up
  I   the bag     Q   drink      Z   zap a wand
  T   throw       E   eat        W   wield or wear
  D   drop        ;   look       C   creatures you have met
  P   use the trick of your shape
  X   try to be yourself again
  V   tell your friends to stay, or to come along
  When aiming: arrows, Tab for the next target, Enter, Esc.
  (R is rest, so a scroll is read with A, for aloud.)

CHANGING SHAPE
Potions, wands, scrolls, witches and mirror pools turn you into something else for a while.  You then have
its strength, speed and tricks: bats fly, ghosts walk through walls, dragons breathe fire, slimes come apart
into friends.  Creatures of the same kind take you for one of their own.  When your new body is killed you
are yourself again, no worse for it.  Shapes without hands can't wield, wear or zap, but can still drink
and read.  With a ring of shape control you choose, from all the creatures you have met.

Monsters change as easily, for good: a dragon can become a newt, or a newt a dragon.  A wand of polymorph
also changes things lying on the floor, and so does the potion when it is thrown.

FRIENDS
Throw a piece of meat to a dog, a cat, a wolf, a bear or a snake, and an apple to a pony or a sheep, and it
may follow you.  Scrolls of taming and wands of charming work on nearly anything.  Friends fight for you,
learn from it, and grow up: a kitten will be a panther.  They keep their loyalty in any shape, so you may
want to try your wand on them.  Walk into them to change places, and have them near you on the stairs.

MAGIC
You don't know what a potion, scroll, wand or ring is until you try it, or read identify.  All of them
can be thrown, and a thrown potion works on whoever it hits.  A wand can be turned on yourself.`;

// ------------------------------------------------------------- sounds
const RATE = 22050, samples = (secs, f) => Float32Array.from({ length: secs * RATE }, (_, i) => f(i / RATE) * Math.min(1, (secs - i / RATE) / 0.01));
const slide = (secs, a, b, amp = 0.2, square = false) => {
  let ph = 0;
  return samples(secs, (t) => {
    ph += (a + ((b - a) * t) / secs) / RATE;
    return amp * (square ? (ph % 1 < 0.5 ? 0.6 : -0.6) : Math.sin(2 * Math.PI * ph));
  });
};
const hiss = (secs, amp, decay) => samples(secs, (t) => amp * (Math.random() * 2 - 1) * Math.exp(-decay * t));
const tune = (notes, each, amp = 0.18) => samples(notes.length * each, (t) => {
  const n = Math.min(notes.length - 1, Math.floor(t / each)), u = t - n * each;
  return amp * Math.sin(2 * Math.PI * notes[n] * t) * Math.exp(-5 * u) * Math.min(1, u / 0.004);
});
const SOUNDS = {
  hit: () => slide(0.08, 220, 70, 0.3, true), miss: () => hiss(0.09, 0.08, 25), take: () => tune([660, 880], 0.05), coin: () => tune([988, 1319], 0.08), door: () => hiss(0.08, 0.15, 40),
  stairs: () => tune([392, 330, 262, 196], 0.09), level: () => tune([523, 659, 784, 1047], 0.1), death: () => tune([330, 311, 294, 220, 165], 0.22), win: () => tune([523, 659, 784, 1047, 784, 1047, 1319], 0.14),
  zap: () => slide(0.22, 900, 300, 0.12, true), fire: () => hiss(0.4, 0.25, 6), frost: () => slide(0.35, 1800, 2600, 0.08), shock: () => hiss(0.25, 0.3, 12), drink: () => tune([300, 360, 300, 380], 0.06), eat: () => hiss(0.12, 0.12, 20),
  read: () => hiss(0.15, 0.06, 8), glass: () => tune([2600, 3100, 2300, 3500], 0.04, 0.12), change: () => slide(0.4, 200, 1200, 0.15), howl: () => slide(0.7, 300, 520, 0.18), bleat: () => samples(0.4, (t) => 0.2 * Math.sin(2 * Math.PI * 340 * t) * (0.5 + 0.5 * Math.sin(2 * Math.PI * 22 * t))), love: () => tune([784, 988, 1175], 0.08),
};
const made = new Map();

export default async function changeling(app) {
  let g = null, aim = null, auto = null, timer = 0, writing = Promise.resolve(), dirty = false, looking = false, box = null, lastItem = null;
  let zoom = app.get("zoom", 0), side = app.get("side", true), sound = app.get("sound", true);
  const facing = new Map();

  // ------------------------------------------------------------- what moves: { moves, bolts, puffs … }, by time
  let show = { moves: new Map(), late: new Map(), parts: [], ghosts: [], end: 0 }, drawing = 0;
  const now = () => performance.now();
  function stage(events, quick) {
    const from = now(), dur = quick ? 55 : 95, moves = new Map(), late = new Map(), ghosts = [], parts = show.parts.filter((p) => p.end > from && p.text);
    let t = from, end = from;
    const part = (o) => {
      parts.push(o);
      end = Math.max(end, o.end);
    };
    const heard = new Set(), play = (name) => {
      if (!sound || heard.has(name) || !SOUNDS[name]) return;
      heard.add(name);
      if (!made.has(name)) made.set(name, SOUNDS[name]());
      try {
        playSamples(made.get(name));
      } catch { /* (no sound here) */ }
    };
    for (const e of events) switch (e.type) {
      case "level":
        moves.clear();
        late.clear();
        ghosts.length = parts.length = 0;
        break;
      case "move": {
        const was = moves.get(e.id);
        moves.set(e.id, { x: was?.x ?? e.x, y: was?.y ?? e.y, t: was?.t ?? t, dur });
        if (e.tx !== e.x) facing.set(e.id, e.tx > e.x);
        end = Math.max(end, t + dur);
        break;
      }
      case "jump":
        moves.delete(e.id);
        part({ puff: 1, x: e.x, y: e.y, t, end: t + 300, color: "#c0d8ff" });
        break;
      case "lunge":
        if (!moves.has(e.id)) moves.set(e.id, { lunge: [e.x, e.y], t, dur: 130 });
        if (e.id !== undefined) {
          const a = e.id === 0 ? g.p : g.level.mons.find((m) => m.id === e.id);
          if (a && a.x !== e.x) facing.set(e.id, e.x > a.x);
        }
        end = Math.max(end, t + 130);
        break;
      case "bolt": {
        const each = e.item ? 28 : 20, over = t + e.path.length * each;
        part({ bolt: e, t, each, end: over + (e.item ? 0 : 140) });
        t = over;
        break;
      }
      case "hurt":
        part({ text: String(e.dmg), x: e.x, y: e.y, t, end: t + 650, color: e.mine ? "#ff6060" : "#ffffff" });
        break;
      case "die":
        if (e.kind) ghosts.push({ kind: e.kind, x: e.x, y: e.y, t, end: t + 260, id: e.id });
        end = Math.max(end, t + 260);
        break;
      case "change":
        late.set(e.id, { kind: e.from, until: t + 60 });
        part({ puff: 1, x: e.x, y: e.y, t, end: t + 420, color: "#e080ff" });
        play("change");
        break;
      case "puff":
      case "ring":
        part({ puff: 1, big: e.type === "ring", x: e.x, y: e.y, t, end: t + 380, color: e.color ?? "#d0d0f0" });
        break;
      case "love":
        part({ text: "♥", x: e.x, y: e.y, t, end: t + 900, color: "#ff80a8" });
        play("love");
        break;
      case "sound":
        play(e.name);
    }
    show = { moves, late, parts, ghosts, end };
    const run = () => {
      soon(map);
      drawing = now() < show.end && !app.ended ? requestAnimationFrame(run) : 0;
    };
    cancelAnimationFrame(drawing);
    run();
  }

  // ------------------------------------------------------------- the map
  const view = { px: 32, ox: 0, oy: 0, k: 1 };
  /** where a creature is drawn just now, in squares */
  function spot(a, t) {
    const m = show.moves.get(a.id);
    if (!m || t >= m.t + m.dur) return [a.x, a.y];
    const f = clamp((t - m.t) / m.dur, 0, 1);
    if (m.lunge) {
      const s = Math.sin(f * Math.PI) * 0.4;
      return [a.x + Math.sign(m.lunge[0] - a.x) * s, a.y + Math.sign(m.lunge[1] - a.y) * s];
    }
    return [m.x + (a.x - m.x) * f, m.y + (a.y - m.y) * f];
  }
  const wallish = (t) => t === "#" || t === "S";
  function tileAt(l, x, y) {
    const t = l.tiles[at(x, y)];
    if (wallish(t)) return y + 1 < H && !wallish(l.tiles[at(x, y + 1)]) ? "face" : "top";
    const trap = l.traps.find((o) => o.seen && o.x === x && o.y === y);
    return trap ? trap.kind : { ".": "floor", '"': "grass", "+": "door", "'": "open", "<": "up", ">": "down", "~": "water", "=": "lava", "&": "statue" }[t];
  }
  function paint(c, w, ht) {
    const ink = c.ctx, k = w ? c.k : 1, wide = Math.round(w * k), high = Math.round(ht * k), t = now(), l = g?.level;
    ink.save();
    ink.setTransform(1, 0, 0, 1, 0, 0);
    ink.imageSmoothingEnabled = false;
    ink.fillStyle = "#08060c";
    ink.fillRect(0, 0, wide, high);
    if (!l) return ink.restore();
    const px = view.px = 16 * clamp(Math.round(Math.min(wide / 12.5, high / 10.5) / 16) + zoom, 1, 12);
    const p = g.p, [mx, my] = aim?.cam ?? spot(p, t), centre = (size, m, n) => (n * px <= size ? (size - n * px) / 2 : clamp(size / 2 - (m + 0.5) * px, size - n * px, 0));
    const ox = view.ox = Math.round(centre(wide, mx, W)), oy = view.oy = Math.round(centre(high, my, H));
    view.k = k;
    const place = placeOf(g.depth), X = (x) => Math.round(ox + x * px), Y = (y) => Math.round(oy + y * px);
    const x0 = Math.max(0, Math.floor(-ox / px)), x1 = Math.min(W, Math.ceil((wide - ox) / px)), y0 = Math.max(0, Math.floor(-oy / px)), y1 = Math.min(H, Math.ceil((high - oy) / px));
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const i = at(x, y);
      if (!l.seen[i]) continue;
      const what = tileAt(l, x, y), flow = what === "water" || what === "lava" ? Math.floor(t / 700) : 0;
      ink.drawImage(ground16(what, place, (x * 7 + y * 13 + ((x * y) >> 2) + flow) & 3), X(x), Y(y), px, px);
    }
    const put = (im, x, y, { flip = false, alpha = 1, grow = 1, lift = 0 } = {}) => {
      const s = Math.round(px * grow), dx = X(x) + ((px - s) >> 1), dy = Y(y) + px - s - Math.round(lift * px);
      ink.globalAlpha = alpha;
      if (flip) {
        ink.save();
        ink.translate(dx + s, dy);
        ink.scale(-1, 1);
        ink.drawImage(im, 0, 0, s, s);
        ink.restore();
      } else ink.drawImage(im, dx, dy, s, s);
      ink.globalAlpha = 1;
    };
    for (const it of l.items) if (l.seen[at(it.x, it.y)]) put(thing(it.kind, g.looks), it.x, it.y, { grow: 0.8, lift: 0.06 });
    // out of sight it is dark, and dimmer further from you
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const i = at(x, y);
      if (!l.seen[i]) continue;
      const dim = g.vis[i] ? clamp((Math.hypot(x - mx, y - my) - 4) / 14, 0, 0.45) : 0.62;
      if (dim < 0.02) continue;
      ink.fillStyle = `rgba(10,6,20,${dim.toFixed(2)})`;
      ink.fillRect(X(x), Y(y), X(x + 1) - X(x), Y(y + 1) - Y(y));
    }
    const beat = Math.floor(t / 420);
    const figure = (a, kind, cloak) => {
      const old = show.late.get(a.id), [x, y] = spot(a, t), flying = g.flies(a), shape = old && t < old.until ? old.kind : kind;
      const bob = a.fx.sleep || a.asleep ? 0 : flying ? 0.12 + 0.05 * Math.sin(t / 220 + a.id) : (beat + a.id) % 2 ? 0 : 0.03;
      const seen = a === g.p || g.sees(a), big = MON[shape].big ? 1.25 : 1;
      ink.fillStyle = "rgba(0,0,0,0.3)";
      ink.beginPath();
      ink.ellipse(X(x) + px / 2, Y(y) + px * 0.94, px * 0.34 * big, px * 0.1, 0, 0, 7);
      ink.fill();
      put(creature(shape, shape === "human" ? cloak : null), x, y, { flip: facing.get(a.id), alpha: a.fx.unseen ? 0.45 : seen ? 1 : 0.5, grow: big, lift: bob });
      const mark = (s, color, side2) => {
        ink.font = `bold ${Math.round(px * 0.36)}px sans-serif`;
        ink.textAlign = "center";
        ink.lineWidth = Math.max(2, px / 14);
        ink.strokeStyle = "#120c18";
        ink.strokeText(s, X(x) + px * side2, Y(y) + px * 0.24);
        ink.fillStyle = color;
        ink.fillText(s, X(x) + px * side2, Y(y) + px * 0.24);
      };
      if (a.asleep || a.fx.sleep) mark("z", "#c0d0ff", 0.9);
      else if (a.fx.confused) mark("?", "#f8d048", 0.9);
      else if (a.fx.scared) mark("!", "#f8d048", 0.9);
      if (a.fx.stuck) {
        ink.strokeStyle = "rgba(235,235,245,0.8)";
        ink.lineWidth = Math.max(1, px / 24);
        ink.beginPath();
        for (let n = 0; n < 4; n++) {
          ink.moveTo(X(x) + px * 0.1, Y(y) + px * (0.4 + n * 0.17));
          ink.lineTo(X(x) + px * 0.9, Y(y) + px * (0.3 + ((n * 5) % 4) * 0.2));
        }
        ink.stroke();
      }
      if (a === g.p) return;
      if (a.tame) mark("♥", "#ff80a8", 0.12);
      if (a.hp < a.max) {
        const bw = Math.round(px * 0.8), bh = Math.max(2, Math.round(px / 12));
        ink.fillStyle = "#120c18";
        ink.fillRect(X(x) + ((px - bw) >> 1) - 1, Y(y) - bh - 1, bw + 2, bh + 2);
        ink.fillStyle = a.tame ? "#60d060" : "#e04840";
        ink.fillRect(X(x) + ((px - bw) >> 1), Y(y) - bh, Math.max(1, Math.round((bw * a.hp) / a.max)), bh);
      }
    };
    for (const d of show.ghosts) if (t < d.end && g.vis[at(d.x, d.y)]) put(creature(d.kind), d.x, d.y, { flip: facing.get(d.id), alpha: t < d.t ? 1 : 1 - (t - d.t) / (d.end - d.t), grow: MON[d.kind].big ? 1.25 : 1 });
    for (const m of [...l.mons].sort((a, b) => a.y - b.y)) if (g.sensed(m)) figure(m, m.kind);
    if (g.p.hp > 0) figure(p, p.form?.kind ?? "human", CALLINGS[p.calling].look);
    // what flies and bursts
    for (const o of show.parts) {
      if (t < o.t || t > o.end) continue;
      const f = (t - o.t) / (o.end - o.t);
      if (o.bolt) {
        const { path, color, item } = o.bolt, n = Math.floor((t - o.t) / o.each);
        if (item) path[n] && put(thing(item, g.looks), ...path[n], { grow: 0.8, lift: 0.1 });
        else for (let j = Math.max(0, n - 5); j <= Math.min(n, path.length - 1); j++) {
          const r = px * (0.24 - 0.035 * (n - j)) * (1 + 0.2 * Math.sin(t / 30 + j));
          if (r <= 0) continue;
          ink.fillStyle = color;
          ink.beginPath();
          ink.arc(X(path[j][0]) + px / 2, Y(path[j][1]) + px / 2, r, 0, 7);
          ink.fill();
          ink.fillStyle = "#ffffff";
          ink.beginPath();
          ink.arc(X(path[j][0]) + px / 2, Y(path[j][1]) + px / 2, r * 0.45, 0, 7);
          ink.fill();
        }
      } else if (o.puff) for (let n = 0; n < (o.big ? 24 : 12); n++) {
        const a = n * 2.4, r = px * (o.big ? 2.3 : 0.75) * Math.sqrt(f) * (0.5 + ((n * 7) % 10) / 20), s = Math.max(1, Math.round((px / 7) * (1 - f)));
        ink.fillStyle = n % 3 ? o.color : "#ffffff";
        ink.fillRect(X(o.x) + px / 2 + Math.cos(a) * r - s / 2, Y(o.y) + px / 2 + Math.sin(a) * r - s / 2, s, s);
      } else if (o.text) {
        ink.font = `bold ${Math.round(px * 0.48)}px sans-serif`;
        ink.textAlign = "center";
        ink.globalAlpha = f < 0.6 ? 1 : (1 - f) / 0.4;
        ink.lineWidth = Math.max(2, px / 11);
        ink.strokeStyle = "#120c18";
        ink.strokeText(o.text, X(o.x) + px / 2, Y(o.y) + px * (0.35 - f * 0.7));
        ink.fillStyle = o.color;
        ink.fillText(o.text, X(o.x) + px / 2, Y(o.y) + px * (0.35 - f * 0.7));
        ink.globalAlpha = 1;
      }
    }
    if (aim) {
      ink.fillStyle = "rgba(255,240,160,0.75)";
      const far = Math.max(Math.abs(aim.x - p.x), Math.abs(aim.y - p.y));
      if (!aim.look) for (const [x, y] of line(p.x, p.y, aim.x, aim.y, far - 1)) ink.fillRect(X(x) + px * 0.42, Y(y) + px * 0.42, px * 0.16, px * 0.16);
      ink.strokeStyle = "#ffe060";
      ink.lineWidth = Math.max(2, px / 12);
      ink.strokeRect(X(aim.x) + 1, Y(aim.y) + 1, px - 2, px - 2);
    }
    ink.restore();
  }
  const square = (x, y) => [Math.floor((x * view.k - view.ox) / view.px), Math.floor((y * view.k - view.oy) / view.px)];
  let held = 0;
  const map = Stage(paint, {
    tab: true,
    down(x, y, e) {
      if (!g || box) return false;
      const [i, j] = square(x, y);
      clearTimeout(held);
      map.press = [i, j, x, y];
      if (e.pointerType !== "mouse") held = setTimeout(() => {
        map.press = null;
        tell(i, j);
      }, 550);
    },
    move(x, y) {
      if (map.press && Math.hypot(x - map.press[2], y - map.press[3]) > 14) {
        map.press = null;
        clearTimeout(held);
      }
    },
    up() {
      clearTimeout(held);
      if (map.press) tap(map.press[0], map.press[1]);
      map.press = null;
    },
    hover(x, y) {
      if (!aim || x < 0) return;
      const [i, j] = square(x, y);
      if (inside(i, j) && (i !== aim.x || j !== aim.y)) {
        [aim.x, aim.y] = [i, j];
        soon(map);
      }
    },
    menu(x, y, e) {
      clearTimeout(held);
      const was = map.press;
      map.press = null;
      if (g && !box && (e.pointerType === "mouse" || was)) tell(...square(x, y));
    },
  });

  // ------------------------------------------------------------- the words and numbers beside it
  const log = h("div.cl-log", { ariaLive: "polite", title: "All that has happened", onclick: () => messages() }), stats = h("div.cl-stats"), little = h("canvas.cl-map", { width: W * 3, height: H * 3, title: "The map: tap to go there" }), bag = h("div.cl-bag"), about = h("div.cl-near"), bar = h("div.row.cl-bar");
  const sidebar = h("div.cl-side", little, bag, about), game = h("div.cl", { hidden: true }, h("div.cl-main", map, stats, log), sidebar);
  const picture = (im, cls = "") => {
    const c = h("canvas.cl-pic" + cls, { width: 16, height: 16 });
    c.getContext("2d").drawImage(im, 0, 0);
    return c;
  };
  const icon = (it) => picture(thing(it.kind, g.looks));
  const gauge = (value, max, color, text) => h("div.cl-gauge", h("i", { style: { width: clamp((100 * value) / max, 0, 100) + "%", background: color } }), h("span", text));
  const FX = { confused: "Confused", blind: "Blind", slow: "Slow", fast: "Fast", unseen: "Invisible", floating: "Floating", sight: "Second sight", poison: "Poisoned", stuck: "Caught", sleep: "Asleep" };
  function changed() {
    soon(map);
    if (!g) return;
    const p = g.p, f = p.form;
    stats.replaceChildren(
      gauge(p.hp, p.max, p.hp < p.max * 0.3 ? "#d83030" : "#b03848", `${Math.max(0, p.hp)} / ${p.max}`),
      ...(f ? [gauge(f.hp, f.max, "#9048c0", `${cap(MON[f.kind].name)} ${f.hp} / ${f.max}, ${f.left} turns`)] : []),
      h("span", `Depth ${g.depth}`), h("span", `Level ${p.lv}`), h("span", `Str ${g.str()}`), h("span", `Def ${g.defence(p)}`), h("span", `${p.gold} gold`),
      ...(p.food <= 150 ? [h("b", p.food <= 50 ? "Weak with hunger" : "Hungry")] : []), ...Object.keys(FX).filter((k) => p.fx[k]).map((k) => h("b", FX[k])));
    const recent = g.log.slice(-5);
    log.replaceChildren(...(aim ? [h("div.ask", aim.prompt)] : []), ...recent.slice(aim ? 1 : 0).map((m, i, all) => h("div" + (m.kind ? "." + m.kind : "") + (m.turn < g.turn - 3 && i < all.length - 1 ? ".old" : ""), m.text + (m.n > 1 ? ` (${m.n} times)` : ""))));
    // the bag, the little map, and who is about
    const worn = g.worn;
    bag.replaceChildren(...p.pack.map((it) => h("button.cl-slot" + (worn.has(it.id) ? ".worn" : ""), { title: `${it.letter}: ${g.itemName(it)}`, onclick: (e) => itemMenu(it, e) }, icon(it), h("i", it.letter), it.n > 1 && h("b", String(it.n)))));
    const c = little.getContext("2d"), l = g.level, hue = placeColors(placeOf(g.depth)), dot = (x, y, color, s = 3) => {
      c.fillStyle = color;
      c.fillRect(x * 3 - ((s - 3) >> 1), y * 3 - ((s - 3) >> 1), s, s);
    };
    c.fillStyle = "#0c0912";
    c.fillRect(0, 0, W * 3, H * 3);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (l.seen[at(x, y)]) {
      const t = l.tiles[at(x, y)];
      dot(x, y, wallish(t) ? hue.wall : t === "+" ? "#b07840" : t === "~" ? "#3868b0" : t === "=" ? "#e05820" : hue.floor);
    }
    for (const it of l.items) if (l.seen[at(it.x, it.y)]) dot(it.x, it.y, "#f0d060");
    l.tiles.forEach((t, i) => (t === "<" || t === ">") && l.seen[i] && dot(i % W, (i / W) | 0, "#ffffff", 5));
    for (const m of l.mons) if (g.sensed(m)) dot(m.x, m.y, m.tame ? "#60e060" : "#ff4040");
    dot(p.x, p.y, "#80c0ff", 5);
    about.replaceChildren(...l.mons.filter((m) => g.sensed(m)).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y)).slice(0, 12).map((m) => h("div", { onclick: () => tell(m.x, m.y) }, picture(creature(m.kind)), h("span" + (m.tame ? ".good" : ""), m.name || cap(MON[m.kind].name)), gauge(m.hp, m.max, m.tame ? "#40a040" : "#b03838", ""))));
    buttons();
  }
  let barFor = "";
  function buttons() {
    const power = g.p.form && MON[g.p.form.kind].power, key = [!!aim, aim?.self, power, !!g.p.form, g.stay, g.pets.length > 0, !!g.over, auto?.kind].join();
    if (key === barFor) return;
    barFor = key;
    bar.replaceChildren(...(g.over ? [Button("New Game", home, { isDefault: true })]
      : aim ? [...(aim.self ? [Button("Myself", () => aimed(g.p.x, g.p.y))] : []), ...(aim.look ? [] : [Button("Next Target", nextTarget)]), Button("Cancel", cancel)]
      : auto ? [Button("Stop", halt)]
      : [Button("Bag", () => openBag()), Button("Explore", explore), Button("Rest", rest), Button("Search", () => act({ type: "wait" })), Button("Stairs", () => stairs(true)), Button("Throw", () => openBag("throw")), Button("Look", look),
        ...(power ? [Button(POWERS[power].name, trick)] : []), ...(g.p.form ? [Button("Be Myself", () => act({ type: "self" }))] : []), ...(g.pets.length ? [Button(g.stay ? "Pets: Come" : "Pets: Stay", order)] : [])]));
  }

  // ------------------------------------------------------------- doing things
  /** true if it took a turn */
  function act(a, quick = false) {
    if (!g || g.over) return false;
    const done = g.act(a);
    stage(g.events, quick);
    if (done) keepSoon();
    changed();
    if (g.pending && !box) ask();
    if (g.over) {
      halt();
      setTimeout(ended, 900);
    }
    return done;
  }
  function halt() {
    clearTimeout(timer);
    if (!auto) return;
    auto = null;
    changed();
  }
  /** goes on by itself until something happens */
  function begin(kind, next, step = 60) {
    halt();
    cancel();
    if (!g || g.over || box) return;
    const known = new Set(g.foesInSight.map((m) => m.id)), depth = g.depth;
    let n = 0;
    auto = { kind };
    const go = () => {
      const body = g.p.form ?? g.p, hp = body.hp, words = g.log.length && g.log.at(-1), a = next(n++);
      if (!a || !act(a, true)) return halt();
      const fresh = g.foesInSight.find((m) => !known.has(m.id)), at_ = g.log.indexOf(words), news = g.log.slice(at_ + 1);
      if (fresh && auto) g.say(`${cap(an(MON[fresh.kind].name))} comes into view${fresh.asleep ? ", asleep" : ""}.`);
      if (!auto || g.over || g.pending || fresh || g.depth !== depth || (g.p.form ?? g.p) !== body || body.hp < hp || news.some((m) => m.kind === "bad" || m.text.startsWith("You find a"))) return halt();
      timer = setTimeout(go, step);
    };
    go();
  }
  const say = (s) => {
    g.say(s);
    changed();
  };
  const danger = (what) => {
    const f = g.foesInSight.find((m) => !m.fx.sleep && !m.asleep);
    if (f) say(`Not ${what} with ${g.the(f)} about.`);
    return !!f;
  };
  const move = (s) => s && { type: "move", dx: s[0], dy: s[1] };
  function explore() {
    if (!g || g.over || danger("exploring")) return;
    if (!g.explore()) return say(g.toStairs(true) || g.level.tiles[at(g.p.x, g.p.y)] === ">" ? "There is nothing more to find here that you know of.  Press Stairs to go down." : "There is nowhere new to go.  Search for hidden doors, or look for another way.");
    begin("explore", () => move(g.explore()));
  }
  function rest() {
    if (!g || g.over || danger("resting")) return;
    const well = () => (g.p.form ? g.p.form.hp >= g.p.form.max : g.p.hp >= g.p.max) && !["confused", "blind", "poison", "slow"].some((k) => g.p.fx[k]);
    if (well()) return void act({ type: "wait" });
    begin("rest", (n) => (well() || n > 400 || g.p.food < 60 ? null : { type: "wait" }), 12);
  }
  function stairs(down) {
    if (!g || g.over) return;
    if (g.level.tiles[at(g.p.x, g.p.y)] === (down ? ">" : "<")) return void act({ type: "stairs", down });
    if (!g.toStairs(down)) return say(g.depth === DEPTHS && down ? "There are no stairs down from here." : `You have not found the way ${down ? "down" : "up"} yet.`);
    begin("stairs", () => move(g.toStairs(down)));
  }
  const order = () => act({ type: "order", stay: !g.stay });
  function trick() {
    const power = g?.p.form && MON[g.p.form.kind].power;
    if (!power || !POWERS[power].aim || g.p.cool) return act({ type: "power" });
    target(`${POWERS[power].name} at what?`, (x, y) => act({ type: "power", x, y }));
  }
  /** a tap on a square */
  function tap(x, y) {
    if (auto) return halt();
    if (aim) return inside(x, y) && aimed(x, y);
    const p = g.p;
    if (g.over || !inside(x, y)) return;
    const dx = x - p.x, dy = y - p.y, near = Math.max(Math.abs(dx), Math.abs(dy));
    if (!near) return context();
    const m = g.who(x, y), foe = m && g.sensed(m) && g.foes(p, m);
    if (near === 1 && (foe || g.wayTo(x, y))) return void act({ type: "move", dx, dy });
    if (foe || g.foesInSight.length) { // a step at a time, when there is trouble
      const s = g.wayTo(x, y);
      return void (s ? act(move(s)) : say("You see no way there."));
    }
    if (!g.wayTo(x, y)) return say(g.level.seen[at(x, y)] ? "You see no way there." : "You have not seen that part yet.");
    begin("walk", () => (p.x === x && p.y === y ? null : move(g.wayTo(x, y))));
  }
  /** Enter, or a tap on yourself */
  function context() {
    const t = g.level.tiles[at(g.p.x, g.p.y)];
    if (g.here().length) act({ type: "get" });
    else if (t === ">" || (t === "<" && g.depth > 1)) act({ type: "stairs", down: t === ">" });
    else act({ type: "wait" });
  }
  // ---- aiming
  const targets = () => g.foesInSight.sort((a, b) => Math.hypot(a.x - g.p.x, a.y - g.p.y) - Math.hypot(b.x - g.p.x, b.y - g.p.y));
  function target(prompt, done, more = {}) {
    halt();
    const t = more.look ? null : targets()[0];
    aim = { prompt: `${prompt}  Tap it, or use the arrows and Enter.`, done, x: t?.x ?? g.p.x, y: t?.y ?? g.p.y, n: 0, ...more };
    follow();
    changed();
    map.focus({ preventScroll: true });
  }
  /** keeps a target that is far off in the picture */
  function follow() {
    const p = g.p, wide = (map.clientWidth * view.k) / view.px / 2 - 1, high = (map.clientHeight * view.k) / view.px / 2 - 1;
    aim.cam = Math.abs(aim.x - p.x) > wide || Math.abs(aim.y - p.y) > high ? [(aim.x + p.x) / 2, (aim.y + p.y) / 2] : null;
    soon(map);
  }
  function nextTarget() {
    const all = targets();
    if (!all.length) return;
    const t = all[++aim.n % all.length];
    [aim.x, aim.y] = [t.x, t.y];
    follow();
  }
  function cancel() {
    if (!aim) return;
    aim = null;
    changed();
  }
  function aimed(x, y) {
    const a = aim;
    if (!a || (!a.self && !a.look && x === g.p.x && y === g.p.y)) return;
    aim = null;
    a.done(x, y);
    changed();
  }
  const look = () => target("Look at what?", tell, { look: 1 });
  /** what is there, in a box of its own */
  async function tell(x, y) {
    if (looking || !g || !inside(x, y)) return;
    looking = true;
    halt();
    const m = g.who(x, y), mine = m?.tame && g.sensed(m), im = m && g.sensed(m) ? creature(g.kindOf(m).id, g.kindOf(m).id === "human" ? CALLINGS[g.p.calling].look : null) : g.level.seen[at(x, y)] && g.here(x, y)[0] ? thing(g.here(x, y)[0].kind, g.looks) : null;
    try {
      const said = await alert(g.describe(x, y).join("\n"), { icon: null, title: "Look", owner: win, buttons: mine ? ["Rename…", "OK"] : ["OK"], extra: im && picture(im, ".big") });
      if (said === "Rename…") {
        const name = (await askString("What will you call it?", { initial: m.name, owner: win }))?.trim().slice(0, 24);
        if (name) {
          m.name = name;
          keepSoon();
        }
      }
    } finally {
      looking = false;
      if (!app.ended) changed(), map.focus({ preventScroll: true });
    }
  }

  // ---- the bag
  const TITLES = { throw: "Throw What?", drop: "Drop What?", drink: "Drink What?", read: "Read What?", zap: "Zap What?", eat: "Eat What?", equip: "Wield or Wear What?" };
  const CLASSES = { drink: ["potion"], read: ["scroll"], zap: ["wand"], eat: ["food"], equip: ["weapon", "armour", "shield", "ring"] };
  function use(it) {
    lastItem = it.kind;
    if (g.verb(it) === "zap" && g.hands) return target(`Zap the ${g.itemName(it)} at what?`, (x, y) => act({ type: "use", id: it.id, x, y }), { self: 1 });
    act({ type: "use", id: it.id });
  }
  const hurl = (it) => target(`Throw the ${g.itemName(it, 1)} at what?`, (x, y) => act({ type: "throw", id: it.id, x, y }));
  const deed = (it, what) => (what === "throw" ? hurl(it) : what === "drop" ? act({ type: "drop", id: it.id }) : use(it));
  const VERBS = { eat: "Eat", drink: "Drink", read: "Read", zap: "Zap…", wield: "Wield", wear: "Wear", "put away": "Put Away", "take off": "Take Off" };
  function itemMenu(it, e) {
    if (auto || aim) halt(), cancel();
    if (g.over || box) return;
    popup([{ label: `${it.letter}: ${g.itemName(it)}`, disabled: true }, "-", { label: VERBS[g.verb(it)], command: () => use(it) }, { label: "Throw…", command: () => hurl(it) }, { label: "Drop", command: () => act({ type: "drop", id: it.id }) }], e);
  }
  /** a list to choose from; resolves to the thing chosen, and the button */
  function choose({ title, items, render, buttons: names, letters = true, must = false }) {
    halt();
    cancel();
    return new Promise((done) => {
      const close = (v) => {
        box = null;
        w.destroy();
        done(v);
        if (!app.ended) map.focus({ preventScroll: true });
      };
      const list = List(items, { render, onopen: (it) => close([it, names(it)[0]]), onselect: () => fit() });
      const foot = h("div.row.buttons.cl-foot");
      const fit = () => foot.replaceChildren(...(list.item ? names(list.item) : []).slice().reverse().map((n, i, all) => Button(cap(n), () => close([list.item, n]), { isDefault: i === all.length - 1 })), spring(), ...(must ? [] : [Button("Close", () => close(null))]));
      list.classList.add("cl-list");
      const w = new Win({ title, modal: true, owner: win, resizable: false, pad: 10, onclose: () => (close(null), true), closable: !must }, col(list, foot));
      box = w;
      w.onkey = (e) => {
        const n = letters ? items.findIndex((it) => it.letter === e.key) : -1;
        if (e.key === "Escape" && !must) close(null);
        else if (n >= 0 && !e.ctrlKey && !e.metaKey && !e.altKey) names(items[n]).length > 1 ? list.select(n) : close([items[n], names(items[n])[0]]);
        else if (e.key === "Enter" && list.item) close([list.item, names(list.item)[0]]);
        else return;
        e.preventDefault();
      };
      list.select(Math.max(0, items.findIndex((it) => it.kind && it.kind === lastItem)));
      list.list.focus();
    });
  }
  const line_ = (it) => h("span.cl-item", icon(it), `${it.letter}: ${g.itemName(it)}` + (g.worn.has(it.id) ? (ITEMS[it.kind].cls === "weapon" ? "  (in hand)" : "  (worn)") : ""));
  async function openBag(what = null) {
    if (!g || g.over || box) return;
    const items = g.p.pack.filter((it) => !CLASSES[what] || CLASSES[what].includes(ITEMS[it.kind].cls));
    if (!items.length) return say(what ? `You have nothing to ${what === "equip" ? "wield or wear" : what}.` : "Your bag is empty.");
    const got = await choose({ title: TITLES[what] ?? "Your Bag", items, render: line_, buttons: (it) => (what ? [what === "equip" ? g.verb(it) : what] : [g.verb(it), "throw", "drop"]) });
    if (got && !app.ended) deed(got[0], got[1]);
  }
  /** a choice the game is waiting for */
  async function ask() {
    const { type, top } = g.pending;
    let value;
    if (type === "form") {
      const got = await choose({ title: "Which Shape Will You Take?", must: true, letters: false, items: g.shapes(top).sort((a, b) => MON[b].lv - MON[a].lv), render: (k) => h("span.cl-item", picture(creature(k, k === "human" ? CALLINGS[g.p.calling].look : null)), cap(MON[k].name) + (k === "human" ? "" : `  (level ${MON[k].lv})`)), buttons: () => ["become"] });
      value = got?.[0];
    } else {
      const got = await choose({ title: "Identify What?", must: true, items: g.p.pack.filter((it) => g.unsure(it)), render: line_, buttons: () => ["identify"] });
      value = got?.[0].id;
    }
    if (!app.ended) act({ type: "choose", value });
  }
  function creatures() {
    const met = Object.keys(g?.met ?? {}).filter((k) => k !== "human" && MON[k]), all = SHAPES.length + 1;
    const list = List(met.sort((a, b) => MON[a].lv - MON[b].lv), { render: (k) => h("span.cl-item", picture(creature(k)), h("span", h("b", cap(MON[k].name)), `  Level ${MON[k].lv}.  ${MON[k].text}` + (MON[k].eats ? `  Likes ${MON[k].eats === "meat" ? "meat" : "apples"}.` : "") + (MON[k].power ? `  ${POWERS[MON[k].power].name}.` : ""))) });
    list.classList.add("cl-list", "wrap");
    app.window({ title: `Creatures Met: ${met.length} of ${all}`, width: 460, height: 420, owner: win }, h("div.fill.col.pad", list));
  }
  function messages() {
    helpWindow(app, "What Has Happened", (g?.log ?? []).map((m) => `${String(m.turn).padStart(6)}  ${m.text}${m.n > 1 ? ` (${m.n} times)` : ""}`).join("\n"), win);
  }

  // ------------------------------------------------------------- keeping the game
  let keeping = 0;
  function keepSoon() {
    dirty = true;
    keeping ||= setTimeout(keep, 1200);
  }
  function keep() {
    clearTimeout(keeping);
    keeping = 0;
    if (!g || !dirty) return writing;
    dirty = false;
    const text = JSON.stringify(g);
    return (writing = writing.then(() => fs.write(FILE, text)).catch((e) => {
      dirty = true;
      console.warn("Changeling's game could not be kept:", e.message);
    }));
  }
  const best = () => app.get("best", []);
  function scores() {
    alert(best().length ? best().map((b, i) => `${i + 1}.  ${b.score}  ${b.name}, ${b.won ? "who brought back the Glass Heart" : `killed on level ${b.depth} by ${b.how}`}`).join("\n") : "Nobody has gone down yet, or nobody has come to an end.", { icon: null, title: "Best Scores", owner: win });
  }
  let told = null;
  async function ended() {
    if (app.ended || !g?.over || told === g) return;
    told = g;
    const o = g.over, name = `${CALLINGS[g.p.calling].name} of level ${o.lv}`;
    app.set({ best: [...best(), { score: o.score, name, won: o.won, depth: o.depth, how: o.how }].sort((a, b) => b.score - a.score).slice(0, 10) });
    keep();
    const friends = g.pets.map((m) => m.name), kin = friends.length ? `\n\n${friends.join(", ")} ${o.won ? (friends.length > 1 ? "come" : "comes") + " home with you." : (friends.length > 1 ? "wait" : "waits") + " beside you for a while."}` : "";
    const said = await alert(`${o.won ? "You have the Glass Heart, and you are out in the sun again, more or less the shape you were." : `Here lies ${an(name.toLowerCase())}, killed on level ${o.depth} by ${o.how}.`}${kin}\n\n${o.turn} turns, ${g.kills} killed, ${g.changes} changes of shape, ${o.gold} gold.\n\nScore: ${o.score}`, { icon: null, title: o.won ? "The Glass Heart" : "The End", owner: win, buttons: ["Look Round", "New Game"], extra: picture(o.won ? thing("heart", {}) : creature("ghost"), ".big") });
    if (said === "New Game" && !app.ended) home();
  }

  // ------------------------------------------------------------- a new game
  const calling = new Var(app.get("calling", "shaper")), pet = new Var(app.get("pet", "kitten")), petName = Field("", { size: 14, placeholder: "a name, if you like", maxLength: 24, ariaLabel: "Your friend's name" });
  petName.addEventListener("keydown", (e) => e.key === "Enter" && (e.preventDefault(), e.stopPropagation(), start()));
  const intro = h("div.cl-home", { hidden: true },
    Label(`Ten levels down lies the Glass Heart, in the coils of a wyrm.  On the way there are potions, scrolls and wands, and little keeps its shape for long: not the monsters, and not you.`, { className: "label message" }),
    Label("Who are you?"),
    h("div.cl-callings", ...Object.entries(CALLINGS).map(([k, c]) => h("div.cl-calling", { onclick: (e) => e.target.closest(".toggle") || (calling.value = k) }, picture(creature("human", c.look), ".big"), h("div", Radio(c.name, calling, k), Label(c.text, { className: "label message" }))))),
    Label("Who is coming with you?"),
    h("div.row.cl-pets", picture(creature("kitten"), ".mid"), Radio("A kitten", pet, "kitten"), picture(creature("puppy"), ".mid"), Radio("A puppy", pet, "puppy"), petName),
    row(Button("How to Play…", () => helpWindow(app, "How to Play", HELP, win)), Button("Best Scores…", scores), spring(), Button("Go Down", start, { isDefault: true, minWidth: 90 })));
  function start() {
    app.set({ calling: calling.value, pet: pet.value });
    g = new Game({ calling: calling.value, pet: pet.value, petName: petName.value.trim() });
    dirty = true;
    keep();
    play();
  }
  function play() {
    intro.hidden = true;
    game.hidden = bar.hidden = false;
    facing.clear();
    barFor = "";
    aim = auto = null;
    show = { moves: new Map(), late: new Map(), parts: [], ghosts: [], end: 0 };
    win.focusEl = map;
    map.focus({ preventScroll: true });
    changed();
    if (g.pending) ask();
  }
  function home() {
    halt();
    cancel();
    intro.hidden = false;
    game.hidden = bar.hidden = true;
    win.focusEl = win.el;
    win.el.focus({ preventScroll: true });
  }
  async function askNew() {
    if (g && !g.over && !intro.hidden) return;
    if (g && !g.over && g.turn > 20 && !(await confirm("Give up this game, and start another?", { yes: "Give Up", owner: win }))) return;
    if (!app.ended) home();
  }

  // ------------------------------------------------------------- the window
  const room = area(), tiny = room.w < 720 || room.h < 560, off = () => !g || !!g.over || game.hidden;
  const it = (label, command, accel, more) => ({ label, command, accel, disabled: off, ...more });
  const flip = (key, v) => app.set({ [key]: v });
  function layout() {
    sidebar.hidden = !side;
    soon(map);
  }
  const win = app.window({ title: "Changeling", width: tiny ? room.w : Math.min(room.w - 40, 860), height: tiny ? room.h - 50 : Math.min(room.h - 70, 640), minWidth: 300, minHeight: 320, menus: [
    ["Game", () => [it("New Game…", askNew, "Cmd+N", { disabled: false }), it("Go Back to the Game", play, null, { disabled: !g || !!g.over || !game.hidden }), "-", it("What Has Happened…", messages, null, { disabled: !g }), it("Creatures You Have Met…", creatures, "C", { disabled: !g }), it("Best Scores…", scores, null, { disabled: false }), "-", it("How to Play…", () => helpWindow(app, "How to Play", HELP, win), "?", { disabled: false }), "-", it("Close", () => win.close(), "Cmd+W", { disabled: false })]],
    ["Do", () => [it("Explore", explore, "O"), it("Rest", rest, "R"), it("Search", () => act({ type: "wait" }), "S"), it("Pick Up", () => act({ type: "get" }), "G"), it("Look…", look, ";"), "-", it("Stairs Down", () => stairs(true), ">"), it("Stairs Up", () => stairs(false), "<"), "-",
      it(g?.p.form && MON[g.p.form.kind].power ? POWERS[MON[g.p.form.kind].power].name : "Use Your Shape's Trick", trick, "P", { disabled: off() || !g.p.form || !MON[g.p.form.kind].power }), it("Be Yourself Again", () => act({ type: "self" }), "X", { disabled: off() || !g.p.form }), it(g?.stay ? "Pets: Come Along" : "Pets: Stay Here", order, "V", { disabled: off() || !g.pets.length })]],
    ["Things", [it("Bag…", () => openBag(), "I"), "-", it("Drink…", () => openBag("drink"), "Q"), it("Read…", () => openBag("read"), "A"), it("Zap…", () => openBag("zap"), "Z"), it("Eat…", () => openBag("eat"), "E"), it("Wield or Wear…", () => openBag("equip"), "W"), it("Throw…", () => openBag("throw"), "T"), it("Drop…", () => openBag("drop"), "D")]],
    ["View", () => [it("Bigger", () => (flip("zoom", (zoom = Math.min(4, zoom + 1))), soon(map)), "+", { disabled: false }), it("Smaller", () => (flip("zoom", (zoom = Math.max(-4, zoom - 1))), soon(map)), "-", { disabled: false }), "-",
      it("Map and Bag at the Side", () => (flip("side", (side = !side)), layout()), null, { check: () => side, disabled: false }), it("Sound", () => flip("sound", (sound = !sound)), null, { check: () => sound, disabled: false })]],
  ] }, intro, game, bar);
  little.addEventListener("click", (e) => {
    const r = little.getBoundingClientRect(), x = Math.floor(((e.clientX - r.left) / r.width) * W), y = Math.floor(((e.clientY - r.top) / r.height) * H);
    if (g && !aim && !box && Math.max(Math.abs(x - g.p.x), Math.abs(y - g.p.y)) > 1) tap(x, y);
  });
  const KEYS = { o: explore, R: rest, r: rest, s: () => act({ type: "wait" }), ".": () => act({ type: "wait" }), g: () => act({ type: "get" }), ",": () => act({ type: "get" }), ">": () => stairs(true), "<": () => stairs(false), Enter: context, i: () => openBag(), q: () => openBag("drink"), a: () => openBag("read"), z: () => openBag("zap"), t: () => openBag("throw"), e: () => openBag("eat"), w: () => openBag("equip"), d: () => openBag("drop"), ";": look, c: creatures, p: trick, x: () => act({ type: "self" }), v: order };
  win.onkey = (e, typing) => {
    if (typing || e.metaKey || e.ctrlKey || e.altKey || menuOpen()) return;
    if (e.key === "?") return helpWindow(app, "How to Play", HELP, win);
    if (game.hidden) return void (e.key === "Enter" && !e.target.matches?.(".button, .toggle") && (e.preventDefault(), start()));
    if (e.target.matches?.(".button, .cl-slot") && (e.key === "Enter" || e.key === " ")) return;
    if (e.key === "+" || e.key === "=" || e.key === "-") {
      zoom = clamp(zoom + (e.key === "-" ? -1 : 1), -4, 4);
      flip("zoom", zoom);
      return soon(map);
    }
    const pad = PAD[e.code] && !e.shiftKey ? PAD[e.code] : null, raw = pad ?? e.key, key = raw.length === 1 ? raw.toLowerCase() : raw, s = STEPS[key];
    if (aim) {
      if (s) {
        if (inside(aim.x + s[0], aim.y + s[1])) aim.x += s[0], (aim.y += s[1]), follow();
      } else if (e.key === "Tab") nextTarget();
      else if (e.key === "Escape") cancel();
      else if (e.key === "Enter" || e.key === " " || key === ".") aimed(aim.x, aim.y);
      else return;
      return e.preventDefault();
    }
    if (e.key === "Escape") return halt();
    const fn = s ? () => act({ type: "move", dx: s[0], dy: s[1] }, e.repeat) : KEYS[key];
    if (!fn) return;
    e.preventDefault();
    if (auto) return halt();
    if (e.repeat && (!s || now() < show.end - 20)) return;
    fn();
  };
  win.onresize = layout;
  win.onclose = async () => {
    halt();
    await keep();
    return true;
  };
  app.every(420, () => { // they shift from foot to foot
    if (g && !game.hidden && !drawing && !document.hidden && activeWindow() === win) soon(map);
  });
  const away = () => document.visibilityState === "hidden" && keep();
  document.addEventListener("visibilitychange", away);
  addEventListener("pagehide", keep);
  app.onEnd(() => {
    keep();
    clearTimeout(timer);
    clearTimeout(held);
    cancelAnimationFrame(drawing);
    document.removeEventListener("visibilitychange", away);
    removeEventListener("pagehide", keep);
  });
  app.aboutText = "Changeling, a game of dungeons in the manner of Rogue and NetHack.\n\nYou, your friends and your enemies can all be turned into something else.  How to Play, in the Game menu, has the rest.";
  app.changeling = { get g() { return g; }, set g(v) { g = v; play(); }, act, view, get auto() { return auto; } }; // (for the tests)
  layout();
  home();
  if (fs.exists(FILE)) {
    try {
      const old = Game.from(JSON.parse(await fs.text(FILE)));
      if (!old.over && !app.ended) {
        g = old;
        play();
      }
    } catch (e) {
      console.warn("The game that was kept can't be read:", e.message);
    }
  }
}
