// Changeling's pictures: the letters of sprites.js coloured in, and the dungeon itself, drawn by rule.
import { ITEMS } from "./data.js";
import { INK, LOOK, SHAPE, THING, THINGLOOK } from "./sprites.js";

export const TILE = 16;
const rgb = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const toward = (s, to, k) => "#" + rgb(s).map((v, i) => Math.round(v + (rgb(to)[i] - v) * k).toString(16).padStart(2, "0")).join("");
const dark = (s, k = 0.35) => toward(s, "#181028", k), light = (s, k = 0.3) => toward(s, "#fffbe8", k);
const canvas = () => {
  const c = document.createElement("canvas");
  c.width = c.height = TILE;
  return c;
};

/** letters into a picture: lit from above, with a dark line round it */
function draw(rows, own, alpha = 1) {
  const c = canvas(), g = c.getContext("2d"), top = TILE - rows.length, ink = { ...INK, ...own };
  if (ink.a) {
    ink.b ??= dark(ink.a);
    ink.c ??= light(ink.a, 0.5);
  }
  const wide = rows.map((r) => (r.length === 8 ? r + [...r].reverse().join("") : r.padEnd(16, "."))), px = (x, y) => (wide[y - top]?.[x] ?? ".") !== ".";
  for (let y = 0; y < TILE; y++) for (let x = 0; x < TILE; x++) {
    if (px(x, y)) {
      const s = ink[wide[y - top][x]] ?? "#ff00ff", flat = "kwyr".includes(wide[y - top][x]);
      g.globalAlpha = alpha;
      g.fillStyle = flat ? s : !px(x, y - 1) ? light(s) : !px(x, y + 1) || !px(x + 1, y) ? dark(s, 0.25) : s;
    } else if (px(x - 1, y) || px(x + 1, y) || px(x, y - 1) || px(x, y + 1)) {
      g.globalAlpha = alpha;
      g.fillStyle = "#120c18";
    } else continue;
    g.fillRect(x, y, 1, 1);
  }
  return c;
}

const kept = new Map();
const keep = (key, make) => {
  if (!kept.has(key)) kept.set(key, make());
  return kept.get(key);
};
export const creature = (kind, cloak = null) => keep(kind + (cloak || ""), () => {
  const [shape, own, alpha] = LOOK[kind];
  return draw(SHAPE[shape], cloak ? { ...own, a: cloak } : own, alpha);
});
/** a thing; what is unknown shows only its look */
export function thing(kind, looks) {
  const cls = ITEMS[kind].cls, color = looks[kind]?.[1];
  return keep(cls + kind + color, () => draw(THING[kind] ?? THING[cls === "armour" ? "leather" : cls], THINGLOOK[kind] ?? (color ? { a: color, c: cls === "wand" ? light(color, 0.6) : undefined } : {})));
}

// ---- the dungeon
const PLACE = [ // wall's face, wall's top, floor, mortar or cracks
  { face: "#8c6a54", top: "#3a2c34", floor: "#5c5048", brick: 1, grass: "#5c9048" },
  { face: "#6c7058", top: "#282c28", floor: "#4c4c3c", brick: 0, grass: "#4c9850" },
  { face: "#7078a0", top: "#282a44", floor: "#484c64", brick: 1, grass: "#6890a0" },
  { face: "#8c4438", top: "#301820", floor: "#50383a", brick: 0, grass: "#a06838" },
];
function noise(seed) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}
function ground(g, color, r) {
  g.fillStyle = color;
  g.fillRect(0, 0, 16, 16);
  for (let n = 0; n < 16; n++) {
    g.fillStyle = r() < 0.5 ? dark(color, 0.18) : light(color, 0.07);
    g.fillRect(Math.floor(r() * 16), Math.floor(r() * 16), r() < 0.4 ? 2 : 1, 1);
  }
}
/** what: floor, grass, face, top, door, open, up, down, water, lava, statue, or a trap's name; v: which of four */
export const ground16 = (what, place, v = 0) => keep([what, place, v].join(), () => {
  const c = canvas(), g = c.getContext("2d"), P = PLACE[place], r = noise(v * 97 + what.length * 13 + place * 7 + 5), box = (color, x, y, w, h) => {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  };
  const flags = () => {
    ground(g, P.floor, r);
    if (P.brick) { // paving
      box(dark(P.floor, 0.3), 0, 15, 16, 1);
      box(dark(P.floor, 0.3), v % 2 ? 7 : 15, 0, 1, 16);
      box(light(P.floor, 0.08), 0, 0, v % 2 ? 7 : 15, 1);
    }
  };
  if (what === "face") {
    ground(g, P.face, r);
    if (P.brick) for (let y = 0; y < 16; y += 4) {
      box(dark(P.face, 0.5), 0, y + 3, 16, 1);
      box(light(P.face, 0.15), 0, y, 16, 1);
      for (let x = (y / 4) % 2 ? 3 : 7; x < 16; x += 8) box(dark(P.face, 0.5), x, y, 1, 4);
    } else for (let n = 0; n < 9; n++) {
      const x = Math.floor(r() * 14), y = Math.floor(r() * 13), w = 2 + Math.floor(r() * 4);
      box(light(P.face, 0.18), x, y, w, 1);
      box(dark(P.face, 0.35), x, y + 2, w, 1);
    }
    box(dark(P.top, 0.2), 0, 0, 16, 2);
    g.globalAlpha = 0.35;
    box("#100818", 0, 13, 16, 3);
  } else if (what === "top") {
    ground(g, P.top, r);
  } else if (what === "door" || what === "open") {
    flags();
    box("#2c1c14", 1, 0, 14, 16);
    if (what === "door") {
      for (let x = 2; x < 14; x += 3) {
        box("#a06838", x, 1, 3, 15);
        box("#6c4024", x + 2, 1, 1, 15);
      }
      box("#c08850", 2, 1, 12, 1);
      box("#484858", 2, 4, 12, 1);
      box("#484858", 2, 12, 12, 1);
      box("#f8d048", 11, 8, 2, 2);
    } else {
      box(P.floor, 3, 2, 10, 14);
      box("#a06838", 1, 1, 2, 15);
      box("#a06838", 13, 1, 2, 15);
      box("#c08850", 1, 0, 14, 2);
    }
  } else if (what === "up" || what === "down") {
    flags();
    for (let n = 0; n < 5; n++) {
      const y = 1 + n * 3, k = what === "up" ? n / 5 : 1 - n / 5, x = what === "up" ? n >> 1 : 0;
      box(dark(light(P.face, 0.35), what === "up" ? 0.5 - k * 0.6 : 0.95 - k * 0.8), 2 + (2 - x) * (what === "up" ? 1 : 0), y, 12 - (2 - x) * (what === "up" ? 2 : 0), 3);
      box(light(P.face, what === "up" ? 0.5 : 0.5 * k), 2 + (2 - x) * (what === "up" ? 1 : 0), y, 12 - (2 - x) * (what === "up" ? 2 : 0), 1);
    }
    if (what === "down") {
      box("#d8b050", 1, 0, 1, 16);
      box("#d8b050", 14, 0, 1, 16);
    }
  } else if (what === "water" || what === "lava") {
    const [a, b, d] = what === "water" ? ["#2c58a0", "#6c9cd8", "#204080"] : ["#d84818", "#f8c040", "#a02c14"];
    box(a, 0, 0, 16, 16);
    for (let n = 0; n < 6; n++) box(n % 2 ? b : d, Math.floor(r() * 13), Math.floor(r() * 16), 2 + Math.floor(r() * 4), 1);
  } else {
    flags();
    if (what === "grass") for (let n = 0; n < 15; n++) {
      const x = Math.floor(r() * 16), y = 2 + Math.floor(r() * 13);
      box(r() < 0.5 ? P.grass : dark(P.grass, 0.25), x, y, 1, 3);
      box(light(P.grass, 0.25), x, y - 1, 1, 1);
    } else if (what === "statue") {
      box("#100818", 2, 13, 13, 2);
      box("#787c90", 3, 11, 10, 3);
      box("#b0b4c8", 3, 11, 10, 1);
      g.drawImage(keep("stone", () => draw(SHAPE.human.slice(0, 11), Object.fromEntries("habsSkyN".split("").map((k) => [k, { h: "#989cb0", s: "#b8bcd0", k: "#686c80", b: "#7c8094" }[k] ?? "#a4a8bc"])))), 0, -4);
    } else if (what === "mirror") {
      box("#403050", 3, 4, 10, 9), box("#403050", 2, 5, 12, 7);
      box("#d0b8f8", 4, 5, 8, 7), box("#d0b8f8", 3, 6, 10, 5);
      box("#ffffff", 5, 6, 3, 1), box("#ffffff", 4, 7, 1, 2), box("#9870d8", 9, 9, 3, 1), box("#f090d0", 7, 10, 3, 1);
    } else if (what === "hole") box("#08040c", 3, 3, 10, 10), box(light(P.floor, 0.3), 3, 13, 10, 1);
    else if (what === "dart") for (const [x, y] of [[4, 4], [10, 4], [7, 7], [4, 10], [10, 10]]) box("#08040c", x, y, 2, 2), box("#d0d4e0", x, y, 1, 1);
    else if (what === "gas") for (const [x, y] of [[4, 5], [9, 4], [6, 9], [11, 10]]) box("#70c058", x, y, 3, 3), box("#c0f0a0", x, y, 1, 1);
    else if (what === "portal") box("#4868e0", 3, 3, 10, 10), box(P.floor, 5, 5, 6, 6), box("#a0c0ff", 7, 7, 2, 2);
    else if (what === "snare") for (let n = 3; n < 13; n++) box("#c8b088", n, n, 1, 1), box("#c8b088", 15 - n, n, 1, 1), n % 3 || (box("#c8b088", n, 3, 2, 1), box("#c8b088", n, 12, 2, 1), box("#c8b088", 3, n, 1, 2), box("#c8b088", 12, n, 1, 2));
    else if (what === "bell") box("#e0b040", 6, 4, 4, 2), box("#e0b040", 5, 6, 6, 4), box("#f8e090", 6, 5, 1, 5), box("#b08020", 4, 10, 8, 2), box("#604010", 7, 12, 2, 1);
  }
  return c;
});
/** the tone of a place, for what is out of sight and for the little map */
export const placeColors = (place) => ({ floor: light(PLACE[place].floor, 0.35), wall: PLACE[place].top });
