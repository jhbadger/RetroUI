// What is in the wardrobe, and how each cut is made.  Most of it was in The
// Fitting Room (fitting-room/paperdoll/catalogue.py and garments.py).
//
// To add a piece in a cut there is already, add a line to CATALOGUE.  For a new
// cut, add a function to CUTS: it gets the cutting table (see doll-kit.js), the
// piece's two colours, and its name.
import { CLEAR, CROTCH, SOLE, TAU, THREE, WAIST, ball, clamp, curve, dark, hex, legWeights, lerp, lite, loft, luma, material, merge, mix, only, plain, sideName, skull, smooth, surface, sweep, torsoWeights } from "./doll-kit.js";
import { SKINS, TIES, foot } from "./doll-figure.js";
import { cloth, designs, mainInks, oneInk } from "./doll-patterns.js";

const { sin, cos, abs, floor, hypot, atan2, max, min, PI, sqrt } = Math;

// --------------------------------------------------------------------------
// Patterns: functions of where it is on the cloth.  size is how often it repeats
// --------------------------------------------------------------------------
const sized = (size, f) => Object.assign(f, { size });
const mod = (a, n) => { // (% is slow for fractions)
  const r = a - n * floor(a / n);
  return r < 0 || r >= n ? 0 : r;
};
const hash = (i, j) => {
  let n = (Math.imul(i, 374761393) + Math.imul(j, 668265263)) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) & 0xffff) / 65536;
};
const stripes = (c, d, every = 4, w = 1.7) => (x, y) => (mod(y, every) < w ? d : c);
const pinstripe = (c, d) => sized(4, (x, y, z, s) => (mod(s, 4) < 0.55 ? d : c));
const upright = (c, d, every = 5, w = 2.2) => sized(every, (x, y, z, s) => (mod(s, every) < w ? d : c));
const gingham = (c, d, n = 2.6) => {
  const half = mix(c, d, 0.5);
  return sized(2 * n, (x, y, z, s) => [c, half, d][(mod(s, 2 * n) < n) + (mod(y, 2 * n) < n)]);
};
const plaid = (c, d = mix(c, 0x2a2a2a, 0.6), e = mix(c, 0xffffff, 0.6), n = 9) => {
  const both = mix(c, d, 0.92), half = mix(c, d, 0.55);
  return sized(n, (x, y, z, s) => {
    const u = mod(s, n), v = mod(y, n), a = u < 2.6, b = v < 2.6;
    return a && b ? both : abs(u - 5.8) < 0.32 || abs(v - 5.8) < 0.32 ? e : a || b ? half : c;
  });
};
const TOOTH = [".##..", "####.", ".###.", "..##.", "#...."];
const houndstooth = (c, d) => sized(4, (x, y, z, s) => (TOOTH[floor(mod(y, 4) * 1.25)][floor(mod(s, 4) * 1.25)] === "#" ? d : c));
// A motif(dx, dy, n) here and there: it gives a colour, or null
const scatter = (c, motif, cell = 10) => {
  const at = (x, y, z, s) => {
    const per = at.around || 1e6, j = floor(y / cell), off = (mod(j, 2) * cell) / 2, i = floor((s + off) / cell), n = hash(mod(i, per), j);
    const cx = (i + 0.5 + (n - 0.5) * 0.35) * cell - off, cy = (j + 0.5 + (hash(j, mod(i, per)) - 0.5) * 0.35) * cell;
    return motif(s - cx, y - cy, n) ?? c;
  };
  return sized(cell, at);
};
const dot = (c, r = 1.2) => (dx, dy) => (dx * dx + dy * dy < r * r ? c : null);
// A kitten's face (Mochi-Neko), and lace: both are printed on solid cloth
const kitten = (c) => (dx, dy) => {
  const x = dx * 1.25, y = dy * 1.25, ax = abs(x);
  if (hypot(ax - 0.95, (y - 0.1) * 0.8) < 0.3) return 0x3a2a3a;
  if (hypot(x, y - 0.6) < 0.24) return 0xe0304a;
  if (hypot(ax - 1.65, (y - 0.85) * 1.3) < 0.38) return 0xf8b8d0;
  return hypot(x / 2.5, y / 1.95) < 1 || (y < 0 && y > -2.9 && abs(ax - 1.45) < (y + 2.9) * 0.34) ? c : null;
};
const lace = (c, d) => {
  const net = mix(c, d, 0.45);
  return over(scatter(c, blossom(d, d, 1.9), 5), (x, y, z, s) => (mod(s + y, 2.5) < 0.4 || mod(s - y, 2.5) < 0.4 ? net : null));
};
const blossom = (c, heart = 0xf8e060, r = 3) => (dx, dy, n) => {
  const d = hypot(dx, dy);
  return d < r * 0.3 ? heart : d < r * (0.72 + 0.34 * cos(5 * (atan2(dy, dx) + n * 6))) ? c : null;
};
const inHeart = (x, y, r) => {
  const u = x / r, v = -y / r + 0.15;
  return (u * u + v * v - 0.62) ** 3 - 1.4 * u * u * v * v * v < 0;
};
const inStar = (x, y, r, turn = 0) => {
  const a = mod(atan2(x, -y) + turn, TAU / 5) - PI / 5;
  return hypot(x, y) * cos(PI / 5 - abs(a) + 0.62) < r * 0.52 * 0.92;
};
const hearts = (c, r = 1.6) => (dx, dy) => (inHeart(dx, dy, r) ? c : null);
const stars = (c, r = 1.7) => (dx, dy, n) => (inStar(dx, dy, r, n) ? c : null);
const fish = (c) => (dx, dy, n) => {
  if (n > 0.5) dx = -dx;
  if ((dx / 2.9) ** 2 + (dy / 1.6) ** 2 < 1) return hypot(dx + 1.7, dy + 0.3) < 0.35 ? 0x2a1e2e : c;
  return dx > 2.2 && dx < 4.8 && abs(dy) < (dx - 1.7) * 0.75 ? lite(c, 0.35) : null;
};
const cherries = (c) => (dx, dy) => (min(hypot(dx + 1.5, dy - 1.4), hypot(dx - 1.5, dy - 1.4)) < 1.25 ? c : dy > -2.4 && dy < 0.6 && abs(abs(dx) - (dy + 2.4) * 0.5) < 0.24 ? 0x3a9a4a : null);
const leopard = (c, d) => scatter(c, (dx, dy, n) => {
  const r = hypot(dx * (1 + 0.3 * n), dy);
  return r < 0.95 ? mix(c, d, 0.35) : r < 1.95 && atan2(dy, dx) < 1.6 + n ? d : null;
}, 4.6);
const cow = (c, d) => (x, y, z) => {
  const n = sin(x * 0.31 + 1.3 * sin(y * 0.17 + z * 0.1)) + sin(y * 0.29 + 1.2 * sin(z * 0.24 + 2)) + sin(z * 0.33 + x * 0.11 + 4);
  return n > 0.55 ? d : c;
};
const denim = (c) => (x, y, z, s) => mix(c, hash(floor(s * 5), floor(y * 3)) > 0.5 ? 0xffffff : 0x102040, 0.07 * hash(floor(s * 7), floor(y * 7)));
const ribs = (c, n = 1.5) => sized(n, (x, y, z, s) => dark(c, 0.09 * (0.5 + 0.5 * cos((s / n) * TAU))));

// What is in the dye pot: each is made from the cloth's colour and its own.
export const PATTERNS = { Plain: (c) => plain(c), Stripes: (c, d) => stripes(c, d), Pinstripes: pinstripe, Gingham: gingham, Tartan: (c, d) => plaid(c, d), Houndstooth: houndstooth, Spots: (c, d) => scatter(c, dot(d, 1.2), 5),
  Flowers: (c, d) => scatter(c, blossom(d), 9), Hearts: (c, d) => scatter(c, hearts(d), 6), Stars: (c, d) => scatter(c, stars(d), 6.5), Leopard: leopard, Cow: cow };

// --------------------------------------------------------------------------
// Pictures printed on things, drawn with a pen
// --------------------------------------------------------------------------
const PEN = 14;
function print(w, h, draw) {
  const c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true });
  c.width = w * PEN;
  c.height = h * PEN;
  g.scale(PEN, PEN);
  g.translate(w / 2, h / 2);
  g.lineCap = g.lineJoin = "round";
  draw(g);
  const px = g.getImageData(0, 0, c.width, c.height).data;
  // over a colour, at (x, y) from its middle
  return (x, y, under) => {
    const i = floor((x + w / 2) * PEN), j = floor((y + h / 2) * PEN);
    if (i < 0 || j < 0 || i >= c.width || j >= c.height) return under;
    const k = (j * c.width + i) * 4, a = px[k + 3];
    return a ? mix(under, (px[k] << 16) | (px[k + 1] << 8) | px[k + 2], a / 255) : under;
  };
}
const disc = (g, x, y, a, b = a, turn = 0) => {
  g.beginPath();
  g.ellipse(x, y, a, b, turn, 0, 7);
  g.fill();
};
const heartPath = (g, r) => {
  g.beginPath();
  g.moveTo(0, r);
  g.bezierCurveTo(-r * 1.9, -r * 0.2, -r * 0.8, -r * 1.35, 0, -r * 0.4);
  g.bezierCurveTo(r * 0.8, -r * 1.35, r * 1.9, -r * 0.2, 0, r);
};
const PRINTS = {
  t_tee: () => print(22, 9, (g) => {
    g.fillStyle = "#f0f0f0";
    g.font = "900 4.2px Impact, 'Arial Black', sans-serif";
    g.textAlign = "center";
    g.fillText("FRAG", 0, -0.4, 14);
    g.fillText("MASTER", 0, 3.6, 16);
  }),
  t_tee_bunny: (c) => print(14, 16, (g) => {
    g.fillStyle = c;
    disc(g, -1.8, -4.4, 1.1, 3);
    disc(g, 1.8, -4.4, 1.1, 3);
    disc(g, 0, 1.4, 4.2, 3.8);
    g.fillStyle = "#fff";
    disc(g, 0, 2.6, 1.6, 1.2);
    g.fillStyle = "#4a2030";
    disc(g, -1.7, 0.7, 0.45, 0.6);
    disc(g, 1.7, 0.7, 0.45, 0.6);
    disc(g, 0, 2.1, 0.45, 0.32);
  }),
  t_tee_berry: (c) => print(14, 15, (g) => {
    g.fillStyle = c;
    g.beginPath();
    g.moveTo(0, 6.2);
    g.bezierCurveTo(-7.4, 1, -5.6, -5, 0, -3.3);
    g.bezierCurveTo(5.6, -5, 7.4, 1, 0, 6.2);
    g.fill();
    g.fillStyle = "#ffe08a";
    for (const [x, y] of [[-2.6, -0.8], [0, -1.2], [2.6, -0.8], [-1.4, 1.2], [1.4, 1.2], [0, 3.2]]) disc(g, x, y, 0.24, 0.42);
    g.fillStyle = "#3a9a4a";
    for (const a of [-1.1, -0.4, 0.4, 1.1]) disc(g, a * 2, -4, 0.8, 1.7, a);
  }),
  t_tee_cat: (c) => print(9, 8, (g) => {
    g.fillStyle = c;
    disc(g, 0, 0.9, 3.2, 2.5);
    for (const s of [-1, 1]) {
      g.beginPath();
      g.moveTo(s * 2.9, -0.2);
      g.lineTo(s * 2.5, -3);
      g.lineTo(s * 0.7, -1.2);
      g.fill();
    }
    g.strokeStyle = "#f8f0ff";
    g.lineWidth = 0.32;
    for (const s of [-1, 1]) {
      g.beginPath();
      g.arc(s * 1.3, 0.5, 0.65, 0.2, PI - 0.2);
      g.stroke();
    }
    g.fillStyle = "#f8a0b8";
    disc(g, 0, 1.5, 0.3, 0.22);
  }),
  t_croptee: (c) => print(12, 11, (g) => {
    g.fillStyle = c;
    heartPath(g, 4);
    g.fill();
  }),
  t_hoodie: (c) => print(22, 8, (g) => {
    g.fillStyle = c;
    g.font = "900 3.6px Impact, 'Arial Black', sans-serif";
    g.textAlign = "center";
    g.fillText("RAID NIGHT", 0, 1.3, 19);
  }),
  t_knights: (c) => print(20, 6, (g) => {
    g.fillStyle = c;
    g.font = "900 4.6px Impact, 'Arial Black', sans-serif";
    g.textAlign = "center";
    g.fillText("KNIGHTS", 0, 1.7, 17);
  }),
  moon: (c) => print(16, 14, (g) => {
    g.fillStyle = c;
    g.beginPath();
    g.arc(-0.5, 0.5, 5, 0.5, TAU - 1.3);
    g.bezierCurveTo(-4.6, -2.8, -2, 3.6, 3.9, 2.9);
    g.fill();
    g.strokeStyle = "#7a5a20";
    g.lineWidth = 0.3;
    g.beginPath();
    g.arc(-3.1, 0.6, 0.7, 0.1, 2.4);
    g.stroke();
    g.fillStyle = c;
    g.font = "bold 3.2px sans-serif";
    g.fillText("z", 3.2, -1.2);
    g.font = "bold 2.2px sans-serif";
    g.fillText("z", 5.2, -3.4);
  }),
  star: (c) => print(16, 16, (g) => {
    g.fillStyle = c;
    g.beginPath();
    for (let i = 0; i < 10; i++) g.lineTo(sin((i * PI) / 5) * (i % 2 ? 2.8 : 7), -cos((i * PI) / 5) * (i % 2 ? 2.8 : 7));
    g.fill();
  }),
  tote: (c) => print(12, 12, (g) => {
    g.fillStyle = "#2a2a32";
    g.font = "bold 4px 'American Typewriter', Courier, serif";
    g.textAlign = "center";
    g.fillText("I", -2, -0.6);
    g.fillText("NY", 0, 4);
    g.translate(1.6, -1.9);
    g.fillStyle = c;
    heartPath(g, 1.6);
    g.fill();
  }),
  deer: () => print(20, 20, (g) => {
    g.strokeStyle = "#5a3418";
    g.lineWidth = 0.7;
    for (const s of [-1, 1]) {
      g.beginPath();
      g.moveTo(s * 1.4, -3);
      g.lineTo(s * 4.6, -8);
      g.moveTo(s * 3, -5.4);
      g.lineTo(s * 6.4, -6);
      g.stroke();
    }
    g.fillStyle = "#a8703c";
    disc(g, -4.4, -2, 1.9, 0.9, 0.4);
    disc(g, 4.4, -2, 1.9, 0.9, -0.4);
    disc(g, 0, 0.6, 3.8, 5);
    g.fillStyle = "#e0b080";
    disc(g, 0, 3.4, 2.7, 2.2);
    g.fillStyle = "#fff";
    disc(g, -1.5, -0.8, 1, 1.2);
    disc(g, 1.5, -0.8, 1, 1.2);
    g.fillStyle = "#1a1010";
    disc(g, -1.3, -0.6, 0.45, 0.6);
    disc(g, 1.3, -0.6, 0.45, 0.6);
    g.fillStyle = "#ff2030";
    disc(g, 0, 2.5, 1.3);
    g.fillStyle = "#fff";
    disc(g, -0.4, 2.1, 0.35);
  }),
};

// --------------------------------------------------------------------------
// Ways of cutting
// --------------------------------------------------------------------------
// Where a neck hole is: so deep in front and behind, so wide.
const neckline = (front, back, w, { base = 37.4, vee = false } = {}) => (x, y, z) => {
  if (y < base) return true;
  const q = abs(x) / w;
  return q < 1 && y < base + (z > 0 ? front : back) * (vee ? 1 - q : sqrt(1 - q * q));
};
const sleeveless = (neck, w = 12, y1 = 54) => (x, y, z) => neck(x, y, z) || (y < y1 && abs(x) > w + (max(0, y - 47) / 5) ** 2);
// Shoulder straps: cut away over a line across the bust, but for the straps.
const strappy = (apex, top = -8, { at = 8.2, width = 0.8, back = 49, dip = 0 } = {}) => (x, y, z) => {
  const ax = abs(x), edge = z > 0 ? apex + top + (dip * (1 - ax / 7) > 0 ? dip * (1 - ax / 7) : max(0, ax - 7) * 0.35) : back;
  return y < edge && (abs(ax - at) > width || y < 38);
};
// A cord lying on her: a string through [x, y, behind?] points, on what she has on.
const cord = (k, pts, w, c) => k.skin(sweep(pts.map(([x, y, behind]) => {
  const [a, , b] = k.fig.torso(y);
  return [x, y, behind ? -b * sqrt(max(0, 1 - (x / a) ** 2)) - 0.45 : frontAt(k, x, y) + 0.15];
}), w, 0.25, { steps: 60, segs: 8, round: 0, across: () => [1, 0, 0], weights: torsoWeights }), material("satin", { color: c }));
// How far outside a shape on her front something is (less than 0 is inside it).
// The shape is a ring of points, [out from the middle, down], the same on both
// sides of her; it takes an angle round her, so that it fits whatever her size.
const ROUND = 13.6;
const within = (pts) => (t, y) => {
  const x = abs(t) * ROUND;
  let best = 1e9, inside = false;
  pts.forEach(([ax, ay], i) => {
    const [bx, by] = pts[(i + 1) % pts.length], dx = bx - ax, dy = by - ay, k = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0, 1);
    best = min(best, hypot(x - ax - k * dx, y - ay - k * dy));
    if (ay > y !== by > y && x < ax + ((y - ay) / dy) * dx) inside = !inside;
  });
  return inside ? -best : best;
};
const strapless = (y0, dip = 0) => (x, y, z) => y < y0 + (z > 0 ? dip * max(0, 1 - abs(x) / 6) : 2.5);
const gathers = (y0, n = 14, amp = 1.6, over = 30) => (t, y) => amp * clamp((y - y0) / over, 0, 1) * (sin(t * n + 0.6) + 0.35 * sin(t * floor(n * 2.3) + 1));
const pleats = (y0, n = 28, amp = 1.7) => (t, y) => amp * clamp((y - y0) / 8, 0, 1) * (((((t * n) / TAU) % 1) + 1) % 1 - 0.5); // (not mod(): its last digit decides which side of a pleat a point is on)
const soft = (y0, amp = 0.5) => (t, y) => amp * clamp((y - y0) / 14, 0, 1) * sin(t * 9 + y * 0.12 + 1.3 * sin(y * 0.07));
const bands = (base, ...list) => sized(base.size, (x, y, z, s, t, side) => {
  for (const [y0, y1, c] of list) if (y >= y0 && y < y1) return c;
  return base(x, y, z, s, t, side);
});
const over = (base, f) => sized(base.size, (...a) => f(...a) ?? base(...a));
const edged = (base, inner, c) => over(base, (x, y, z) => (inner(x, y, z) ? c : null));
// (at: the middle of its front, and how big a kitten there is room for)
const smalls = (c, d, name, [y0, size, apart = 0]) => (/striped/.test(name) ? (x, y) => (mod(y, 3) < 1.3 ? d : c) : /lace/.test(name) ? lace(c, d) : /leopard/.test(name) ? leopard(c, d) : /kitten/.test(name) ? ((face) => (x, y, z) => (z > 0 ? face((apart ? abs(x) - apart : x) / size, (y - y0) / size) : null) ?? c)(kitten(d)) : null);
const collar = (k, c, { y0 = 36.4, y1 = 44, w = 11, ease = 1.7, open = 0.35, wave = 0, stuff = "cotton", square = 0, along = null, round = 0 } = {}) =>
  k.hang({ y0, y1: y1 + 2, paint: plain(c), ease, cling: 6, room: false, gap: 0.6, stuff, sharp: 10, cut: (x, y, z) => {
    const ax = abs(x);
    return ax > w || y > y1 - abs(ax - w * 0.55) * square + wave * sin(x * 1.4) - round * (1 - sqrt(max(0, 1 - ((ax - w * 0.52) / (w * 0.5)) ** 2))) || (z > 0 && (along ? along(x * 1.12, y, z) || ax < (y - y1 + 3) * 1.2 : ax < 0.4 + (y1 - y) * open * 0.12 + (y - 37) * open)) || (z < 0 && y > y1 - 1);
  } });
const buttons = (k, list, c, { r = 0.62, stuff = "plastic" } = {}) => {
  k.skin(merge(list.map(([x, y]) => ball([x, y, frontAt(k, x, y) + 0.15], [r, r, 0.3], { segs: 10, steps: 6, weights: torsoWeights }))), material(stuff, { color: c }));
};
const frontAt = (k, x, y) => k.front(x, y);

function skirt(k, { y0 = 76, y1, paint, flare = 0.3, n = 14, amp = 1.6, fold = null, ease = 0.8, waist = null, ...more }) {
  const p = waist === null ? paint : bands(paint, [0, y0 + 3.4, waist]);
  return k.hang({ y0, y1, paint: p, ease, cling: 1, flare, belt: y0 + 3, fold: fold || gathers(y0 + 3, n, amp), ...more });
}
function dress(k, { y0 = 36.6, y1, paint, flare = 0.3, belt = 79, n = 13, amp = 1.7, ease = 0.8, cling = 0.8, fold = null, ...more }) {
  return k.hang({ y0, y1, paint, ease, cling, flare, belt, fold: fold || gathers(belt, n, amp), ...more });
}
const petticoat = (k, y1, flare, c = 0xffffff) => k.hang({ y0: 82, y1, paint: plain(c), ease: 0.4, cling: 0.5, flare: flare - 0.05, belt: 82, fold: gathers(82, 22, 0.8), depth: 0.9 });

// Things that sit on her head: a dome over her hair, down to y1.
const hatRoom = (look) => ({ Curls: 5.6, Waves: 4.1, Pixie: 3.9 })[look.hairdo] || 3.7;
function dome(k, look, { y1 = 8, y0 = -0.8, g = 0, tall = 0, paint, stuff = "wool", lean = 0, cut = null, flat = 0, sharp }) {
  const G = hatRoom(look) + g, nu = 73, nv = 40, rows = [];
  for (let j = 0; j < nv - 2; j++) {
    const e = j / (nv - 3), y = e < 0.3 ? -0.8 + (e / 0.3) ** 2 * 3 : 2.2 + ((e - 0.3) / 0.7) * (y1 - 2.2), [a, f, b] = skull(y), top = 1 - smooth(-0.8, 10, y);
    const rise = (G + tall) * (flat ? 1 - smooth(1.2, y1, y) : top) + (flat ? tall * 0 : 0), w = flat ? max(smooth(-0.9, 1.4, y), 0) : 1;
    rows.push(flat ? [y - rise, (skull(9)[0] + G) * w, (skull(9)[1] + G) * w, (skull(9)[2] + G) * w] : [y - rise, a + G * (1 - top * 0.35), f + G * (1 - top * 0.35), b + G * (1 - top * 0.35)]);
  }
  const l = rows.at(-1);
  rows.push([l[0] + 0.1, l[1] - 0.8, l[2] - 0.8, l[3] - 0.8], [l[0] - 2, l[1] - 1, l[2] - 1, l[3] - 1]);
  const geo = surface(nu, rows.length, (i, j) => {
    const t = (i / (nu - 1) - 0.5) * TAU, [y, a, f, b] = rows[j], c = cos(t);
    return [a * sin(t), y - lean * c, (c > 0 ? f : b) * c];
  }, { weights: only("head"), flip: false });
  k.dress(geo, nu, rows.length, sized(paint.size, (...a) => (cut?.(...a) ? CLEAR : paint(...a))), stuff, { sharp });
  return l;
}
function brim(k, look, { y = 8, wide = 12, droop = 0.2, wave = 0, g = 0, paint, stuff = "straw", from = -PI, to = PI, up = 0 }) {
  const G = hatRoom(look) + g, [a, f, b] = skull(y), nu = 97, nv = 14, whole = to - from > 6;
  const geo = surface(nu, nv * 2, (i, jj) => {
    const j = jj < nv ? jj : 2 * nv - 1 - jj, t = lerp(from, to, i / (nu - 1)), e = j / (nv - 1), edge = whole ? 1 : sin((i / (nu - 1)) * PI) ** 0.5, r = e * wide * edge, c = cos(t);
    return [(a + G - 0.3 + r) * sin(t), y + droop * r + up * e * e + wave * e * sin(t * 5 + 1) * 1.3 + (jj < nv ? -0.22 : 0.22), ((c > 0 ? f : b) + G - 0.3 + r) * c];
  }, { wrap: whole, weights: only("head"), flip: false });
  k.dress(geo, nu, nv * 2, paint, stuff);
}
const headband = (k, look, c, { w = 1.1, stuff = "velvet", z = -1 } = {}) => {
  const r = hatRoom(look) + 11.7, pts = Array.from({ length: 15 }, (_, i) => {
    const a = (i / 14 - 0.5) * 3.7;
    return [(r + 0.5) * sin(a), 12 - (r - 0.4) * cos(a), z];
  });
  k.fix(sweep(pts, w, 0.55, { steps: 40, segs: 10, round: 0.1, across: () => [0, 0, 1] }), material(stuff, { color: c }), "head");
  return { r, at: (a, more = 0) => [(r + more) * sin(a), 12 - (r - 0.4 + more) * cos(a), z] };
};
// A hairband: it lies on her hair, a little in front of the crown, and goes
// down behind her ears.
const hairband = (k, look, c, stuff = "satin") => {
  const side = [];
  for (let i = 0; i <= 11; i++) {
    const y = lerp(-0.6, 16, (i / 11) ** 1.6), [a, f, b] = skull(y), top = 1 - smooth(-0.8, 10, y), g = lerp(min(hatRoom(look), 5.3) - 1, hatRoom(look) - 0.5, smooth(2, 10, y)), z = lerp(3.4, -1.5, smooth(-0.6, 16, y));
    const q = min(1, abs(z) / ((z > 0 ? f : b) + g * (1 - top * 0.35)));
    side.push([i ? (a + g * (1 - top * 0.35)) * sqrt(1 - q * q) : 0, y - g * top, z]);
  }
  const pts = [...side.slice(1).reverse().map(([x, y, z]) => [-x, y, z]), ...side];
  k.fix(sweep(pts, 1.4, 0.45, { steps: 56, segs: 12, round: 0.1, across: (v) => [0, 0.45 * sin(v * PI), 1] }), material(stuff, { color: c }), "head");
};
const ears = (k, look, make) => {
  const b = headband(k, look, k.c1);
  for (const s of [-1, 1]) make(s, b);
};
const ringAt = (k, side, d, r, thick, c, stuff, more = {}) => { // round her wrist, d down her arm
  const [x, z, w] = k.fig.arm(d), pts = Array.from({ length: 25 }, (_, i) => [side * x + (w + r) * sin((i / 24) * TAU), d + (more.tilt || 0) * sin((i / 24) * TAU), z + (w + r) * cos((i / 24) * TAU)]);
  k.fix(sweep(pts, thick, undefined, { steps: 36, segs: 8, round: 0 }), material(stuff, { color: c }), (d > 90 ? "hand" : "fore") + sideName(side));
};

// --------------------------------------------------------------------------
// Shoes
// --------------------------------------------------------------------------
// How far each cut lifts her heel, and how thick it is under her toes.
export const HEEL = { pumps: [7, 0.5], stiletto: [10.5, 0.4], platform: [9, 4], strappy: [8, 0.5], ankleboot: [6, 1], kneeboot: [4.5, 1], maryjane: [1.6, 1], wedge: [6.5, 2], fluffy: [0, 1.6], sneakers: [0, 1.8], hightops: [0, 1.7], rainboot: [0.6, 1.4],
  sandal: [0, 0.9], flipflop: [0, 1], bunnyslipper: [0, 1.2], mule: [6, 0.5], bare: [0, 0] };
function shoes(k, c1, c2, kind, name) {
  const [drop, thick] = HEEL[kind], ground = SOLE + drop + thick, sink = (z) => drop * smooth(0.5, 9, z), long = 1 - drop * 0.012;
  const patent = /patent|shiny|stiletto|court|bunny suit/.test(name) || kind === "stiletto", stuff = kind === "fluffy" || kind === "bunnyslipper" ? "fur" : kind === "sneakers" || kind === "hightops" ? "cotton" : kind === "rainboot" ? "rubber" : /satin/.test(name) ? "satin" : patent ? "patent" : "leather";
  const cloth = k.main(), pale = luma(c1) > 0.8, soleC = { sneakers: 0xf8f8f8, hightops: 0xf8f8f8, wedge: c2, fluffy: 0xd8ccc0, platform: c2, rainboot: dark(c1, 0.25), flipflop: c2, sandal: 0x7a4a28, bunnyslipper: 0xe8d8dc }[kind] ?? (kind === "stiletto" ? c1 : 0x2a1c1c);
  for (const side of [1, -1]) {
    const on = (g, paint, more = {}) => {
      const geo = foot(side, drop, g, more), nu = 29, nv = geo.attributes.position.count / 29;
      return k.dress(geo, nu, nv, paint, more.stuff || stuff, { sharp: 14 });
    };
    const across = (x) => (x - side * 6.4) * side; // from the middle of her foot, outwards
    const lineY = curve([-5, 184.6], [-2, 186.4], [3, 188.4], [6, 188.2]); // the top line of a court shoe
    const court = (deep) => (x, y, z) => z < deep + 1.2 * cos(across(x - z * 0.1 * side) * 0.5) && y < lineY(z) + sink(z) + 0.6;
    const rod = (pts, w, h, c, st = stuff, wrap = "foot") => k.skin(sweep(pts.map(([x, y, z]) => [side * (6.4 + x) + side * z * 0.1, y, z]), w, h, { segs: 8, steps: 18, weights: wrap === "foot" ? only("foot" + sideName(side)) : legWeights(side), round: 0 }), material(st, { color: c }));
    if (["pumps", "stiletto", "platform", "mule"].includes(kind)) {
      on(0.45, (x, y, z, s, t) => (court(kind === "mule" ? 6.5 : 9.2)(x, y, z) || (kind === "mule" && z < 6) ? CLEAR : cloth(x, y, z, s, t)), { toe: kind === "stiletto" ? 0.8 : 1 });
      if (kind === "platform") rod([[-3.6, 184.6, 1.5], [-2, 183.2, 3.6], [0, 182.6, 4.2], [2, 183.2, 3.6], [3.6, 184.6, 1.5]], 0.75, 0.3, c1);
      if (kind === "mule") for (let i = 0; i < 9; i++) k.skin(ball([side * (6.9 + (i / 8 - 0.5) * 5.4), 187.2 + sink(8) - 1.6 * cos((i / 8 - 0.5) * 2.6), 7.6], [1.5, 1.3, 1.5], { weights: only("foot" + sideName(side)) }), material("fur", { color: c2 }));
    } else if (kind === "maryjane") {
      const sock = c2, frill = /frilly/.test(name);
      k.legs({ y0: 172, y1: 186, sides: [side], ease: 0.35, room: false, paint: (x, y) => (y < 174.2 ? lite(sock, 0.4) : sock), stuff: "knit", fold: frill ? (t, y) => (y < 176 ? 0.7 + 0.45 * sin(t * 14) : 0) : (t, y) => (y < 174.5 ? 0.35 : 0) });
      on(0.25, plain(sock), { stuff: "cotton" });
      on(0.6, (x, y, z, s, t) => (court(7.8)(x, y, z) ? CLEAR : cloth(x, y, z, s, t)));
      rod([[-3.7, 188, 3.6], [-2.6, 185.5, 4.4], [0, 184.2, 4.8], [2.6, 185.5, 4.4], [3.7, 188, 3.6]], 0.7, 0.3, c1);
      rod([[2.9, 186.5, 4.6], [3.1, 187, 4.6]], 0.5, 0.5, 0xe8c050, "metal");
    } else if (kind === "sneakers" || kind === "hightops") {
      const high = kind === "hightops", stripe = !/pink laces|two sizes|canvas/.test(name) || /sneakers, two/.test(name);
      on(0.75, (x, y, z, s, t) => {
        const top = high ? 0 : z < 5 ? curve([-5, 183.4], [-1, 185.6], [5, 184.2])(z) : 0;
        if (y < top) return CLEAR;
        if (high && z > 9.6) return 0xf8f8f8;
        if (z > 3.4 && z < 9.6 && abs(across(x) - z * 0.1) < 1.9) return mod(z, 1.7) < 0.62 ? (high ? 0xf8f8f8 : /pink/.test(name) ? c2 : 0xffffff) : dark(cloth(x, y, z, s, t), 0.12);
        if (stripe && !high && abs(across(x)) > 1.8 && abs(mod(z + (y - 186) * 0.9, 3) - 1) < 0.55 && z > 0 && z < 7) return c2;
        return z < -3.6 && !high ? mix(c1, c2, 0.5) : cloth(x, y, z, s, t);
      });
      if (high) k.legs({ y0: 170, y1: 186.5, sides: [side], ease: 1, room: false, stuff: "cotton", paint: (x, y, z, s, t) => (z > 0 && abs(t) < 0.5 ? (mod(y, 2.4) < 0.7 ? 0xf8f8f8 : dark(c1, 0.15)) : y < 171 ? c2 : cloth(x, y, z, s, t)) });
      else k.legs({ y0: 178.5, y1: 186, sides: [side], ease: 0.35, room: false, paint: plain(0xfafafa), stuff: "knit" });
    } else if (["ankleboot", "kneeboot", "fluffy", "rainboot"].includes(kind)) {
      const top = { ankleboot: 170, kneeboot: 148, fluffy: 164, rainboot: 153 }[kind], ease = { ankleboot: 0.8, kneeboot: 0.8, fluffy: 2.4, rainboot: 1.9 }[kind];
      on(kind === "fluffy" ? 1.5 : 0.7, cloth, { toe: 1.15 });
      k.legs({ y0: top, y1: 187, sides: [side], ease, cling: kind === "rainboot" ? 0.12 : kind === "fluffy" ? 0.15 : 0.6, stuff, fold: kind === "kneeboot" ? (t, y) => 0.25 * smooth(172, 180, y) * sin(y * 1.6 + 2 * cos(t)) : null,
        paint: (x, y, z, s, t) => (kind !== "kneeboot" && y < top + 2.4 ? c2 : kind === "kneeboot" && abs(t - PI / 2) < 0.12 ? dark(c1, 0.35) : cloth(x, y, z, s, t)) });
      if (kind === "fluffy") k.skin(sweep(Array.from({ length: 17 }, (_, i) => {
        const [cx, a, f, b] = k.fig.leg(top), t = (i / 16) * TAU;
        return [side * cx + (a + 2.6) * sin(t), top, ((cos(t) > 0 ? f : b) + 2.6) * cos(t)];
      }), 1.7, 2, { steps: 32, segs: 10, round: 0, weights: legWeights(side) }), material("fur", { color: c2 }));
      if (kind === "ankleboot") k.bow([side * 10.4, 173, 1], 2.8, c2, dark(c2, 0.15), { dir: (side * PI) / 2, bone: "shin" + sideName(side), tails: 0.7 });
    } else if (kind === "bunnyslipper") {
      on(1.7, (x, y, z, s, t) => (z < 2.5 && y < 186.8 - z * 0.3 ? CLEAR : z > 12.4 && hypot(across(x) - 1.3, (y - 187.8) * 1.3) < 0.75 ? c2 : z > 9 && hypot(abs(across(x) - 1.2) - 1.7, y - 185.8) < 0.45 ? 0x2a1a24 : cloth(x, y, z, s, t)), { toe: 1.4 });
      for (const d of [-1, 1]) for (const [w, c, up] of [[1.35, c1, 0], [0.75, c2, 0.45]]) k.skin(sweep([[side * 7.2 + d * 1.5, 184.4, 8], [side * 7.3 + d * 2.1, 181.5 - up, 6.4 + up], [side * 7.3 + d * 2.9, 180.6 - up, 2.6 + up]], w, w * 0.5, { weights: only("foot" + sideName(side)), segs: 10, across: () => [1, 0, 0] }), material("fur", { color: c }));
    } else { // sandals: straps
      const strap = (z, y, w, wid = 3.9) => rod([[-wid, 190.4 + sink(z), z], [-wid * 0.8, y + 1.2 + sink(z), z], [0, y + sink(z), z + 0.4], [wid * 0.8, y + 1.2 + sink(z), z], [wid, 190.4 + sink(z), z]], w, 0.3, c1);
      if (kind === "flipflop") {
        rod([[0.6, 190, 11.4], [0.6, 187.2, 10.4], [2.6, 187, 7], [3.4, 190, 3.6]], 0.5, 0.35, c1);
        rod([[0.6, 187.2, 10.4], [-1.8, 186.6, 7], [-3, 190, 3.6]], 0.5, 0.35, c1);
      } else {
        strap(9.4, 187.2, kind === "wedge" ? 1.9 : 0.85);
        if (kind !== "wedge") strap(6.6, 185.6, 0.7, 3.5);
        for (const y of kind === "wedge" ? [178, 175.5] : [181]) k.legs({ y0: y, y1: y + 1.4, sides: [side], ease: 0.35, room: false, paint: plain(c1), stuff });
        rod([[0, 181.5, -3.2], [0, 186, -4], [0, 190.2, -4.4]], 1, 0.35, c1);
        if (kind === "sandal") rod([[2.7, 181.8, 1.6], [2.9, 181.8, 1.6]], 0.6, 0.6, c2, "metal");
      }
    }
    // what is under it all
    const plan = curve([-4.9, 0.9], [-4, 2.4], [-2, 3], [2, 2.7], [6, 3.4], [9, 4.1], [11.5, 3.9], [13.8, 2.6], [14.9, 0.7]), extra = { sneakers: 0.9, hightops: 0.9, fluffy: 1.4, bunnyslipper: 1.7, rainboot: 0.9 }[kind] ?? 0.45, rows = [];
    for (let i = 0; i <= 26; i++) {
      const z = lerp(-4.9, 14.9, 0.5 - 0.5 * cos((i / 26) * PI)), up = kind === "wedge" || kind === "sneakers" || kind === "hightops" ? 1 : 0.5, bottom = kind === "wedge" || drop < 1 ? ground : SOLE + sink(z) + max(0.35, thick * smooth(2, 9, z));
      rows.push([z * long + extra * (z < 0 ? -0.6 : z > 11 ? 0.6 : 0), plan(z) + extra, SOLE + sink(z) - up, max(bottom, SOLE + sink(z) + 0.35)]);
    }
    k.skin(loft(side, 6.4, rows, 5), material(kind === "wedge" ? "straw" : kind === "sneakers" ? "rubber" : stuff, { color: soleC }));
    if (drop > 1 && kind !== "wedge") { // and her heel
      const slim = { stiletto: 0.55, strappy: 0.8, pumps: 1, mule: 0.9, platform: 1.8, ankleboot: 2, kneeboot: 2.3, maryjane: 2.7 }[kind];
      rod([[0, 190.6, -2.4], [0, 192.4, -3], [0, (190 + ground) / 2 + 1, -3.4], [0, ground, -3.5]], (v) => lerp(2.7, slim, min(1, v * 2.2) ** 0.6), (v) => lerp(2.4, slim, min(1, v * 2.2) ** 0.6), kind === "stiletto" || kind === "pumps" || kind === "platform" ? c1 : soleC);
    }
  }
}

// --------------------------------------------------------------------------
// The cuts
// --------------------------------------------------------------------------
// Jeans worn pale and through at the thighs and knees, and a belt of pyramid
// studs whose end, black with eyelets, is buckled at her left hip.
const WORN = [[-1, 0.05, 117.5, 0.5, 5], [-1, -0.25, 129.5, 0.42, 2], [-1, 0.15, 142, 0.5, 2.8], [1, 0, 121, 0.55, 9.5], [1, 0.1, 145, 0.45, 2.3]]; // side, angle, height, and how big
function studded(k, c1, c2) {
  const p = k.main(denim(c1)), y0 = 77.9, top = 78.6, low = 82.4, y1 = 185, seam = 0xb8a078, black = 0x1c1a20, loops = [0.42, 1.75, PI];
  const belt = (y, s, t) => {
    if (loops.some((l) => abs(abs(t) - l) < 0.05)) return dark(c1, 0.12);
    if (t > 0.62 && t < 1.25) return abs(abs(y - (top + low) / 2) - 0.85) < 0.28 && mod(s, 1.3) < 0.56 ? c2 : black;
    const n = (low - top) / 3, u = (mod(s, n) / n) * 2 - 1, v = (mod(y - top, n) / n) * 2 - 1; // three rows, each stud with four sides
    return max(abs(u), abs(v)) > 0.88 ? dark(c2, 0.75) : abs(u) > abs(v) ? (u < 0 ? lite(c2, 0.25) : dark(c2, 0.3)) : v < 0 ? lite(c2, 0.65) : dark(c2, 0.5);
  };
  const seat = over(p, (x, y, z, s, t) => {
    if (y > top && y < low) return belt(y, s, t);
    if (y < top) return dark(c1, 0.2);
    if (z > 0 && ((abs(x - 0.2) < 0.2 && y < 98) || (abs(hypot(x - 1.5, (y - 90) * 0.5) - 3) < 0.16 && x > 0.2 && y < 97))) return seam;
    if (z > 0 && abs(hypot(abs(x) - 15, y - 82) - 7.4) < 0.2) return seam;
    return z < 0 && abs(max(abs(abs(x) - 7) / 4, abs(y - 92.5) / 4.6) - 1) < 0.045 ? seam : null;
  });
  const leg = over(p, (x, y, z, s, t, side) => {
    if (abs(abs(t) - PI / 2) < 0.045) return dark(c1, 0.25);
    if (y > y1 - 2 && y < y1 - 1.7) return seam;
    let pale = 0.3 * Math.exp(-((t / 0.75) ** 2)) * smooth(105, 121, y) * (1 - smooth(146, 172, y));
    const thread = hash(floor(y * 4.5), floor(t * 5 + 9));
    for (const [d, a, h, w, tall] of WORN) if (d === side) {
      const r = hypot((t - a) / w, (y - h) / tall) + 0.3 * (thread - 0.5);
      pale = max(pale, (1 - smooth(0.45, 1.15, r)) * (0.62 + 0.33 * thread));
    }
    return pale > 0.02 ? mix(p(x, y, z, s, t, side), 0xeef1f2, pale) : null;
  });
  k.trousers({ y0, y1, ease: 0.8, wide: (y) => 1.7 * smooth(140, 184, y), paint: leg, seat, stuff: "denim" });
  const at = (x, y) => [x, y, frontAt(k, x, y) + 0.45], [a, b, c, d] = [6.9, 9.9, top - 0.5, low + 0.5], mid = (c + d) / 2, metal = () => material("metal", { color: c2 });
  k.skin(merge([[[a, c], [b, c]], [[a, d], [b, d]], [[a, c], [a, d]], [[b, c], [b, d]], [[a, mid], [b, mid]]].map(([p, q]) => sweep([at(...p), at((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), at(...q)], 0.4, 0.3, { segs: 8, steps: 8, round: 0.2, weights: torsoWeights }))), metal());
}

const CUTS = {
  // ---- tops
  tee(k, c1, c2, kind, name) {
    const crop = /crop/.test(name), y1 = crop ? 73.5 : 91, m = k.main(), art = !k.once && PRINTS[k.piece]?.("#" + c2.toString(16).padStart(6, "0")), small = k.piece === "t_tee_cat", cy = small ? 53 : crop ? 58 : 59.5, cx = small ? 6.5 : 0;
    k.hang({ y0: 36.6, y1, cling: 0.22, ease: 1, cut: neckline(3.4, 0.8, 6.6), paint: over(bands(edged(m, neckline(4.5, 1.8, 7.7), art && luma(c1) > 0.5 ? dark(c1, 0.1) : dark(c1, 0.14)), [y1 - 0.9, 99, dark(c1, 0.08)]), art ? (x, y, z, s, t) => (z > 0 && abs(x) < 12 ? art((x - cx) * 1.02, y - cy, m(x, y, z, s, t)) : null) : () => null), fold: crop ? null : soft(76, 0.35) });
    k.sleeves({ y1: 57, ease: 1.3, cling: -0.06, paint: bands(k.piece === "t_tee_sakura" ? scatter(c1, blossom(c2), 7) : m, [56, 60, dark(c1, 0.08)]) });
  },
  stripe(k, c1, c2) {
    const p = k.main(stripes(c1, c2, 4, 1.7));
    k.hang({ y0: 36.6, y1: 90, cling: 0.3, cut: neckline(2.6, 1.2, 9), paint: edged(p, neckline(3.6, 2.2, 10), c2) });
    k.sleeves({ y1: 88, ease: 0.8, paint: p });
  },
  hoodie(k, c1, c2, kind, name) {
    const crop = /crop/.test(name), y1 = crop ? 75 : 97, m = k.main(), art = !k.once && PRINTS[k.piece]?.("#" + c2.toString(16).padStart(6, "0")), rib = dark(c1, 0.12);
    k.hang({ y0: 36.6, y1, ease: 2.2, cling: 0.05, stuff: "wool", cut: neckline(2.6, 0, 5.6), paint: over(bands(m, [y1 - 5, 200, rib]), (x, y, z, s, t) => {
      if (z > 0 && abs(abs(x) - 2.6) < 0.35 && y < 53) return c2;
      if (art && z > 0 && abs(x) < 12 && y > 52 && y < 64) return art(x, y - 58, m(x, y, z, s, t));
      if (!crop && z > 0 && y > 76 && y < 90) {
        const e = 10 - max(0, 82 - y) * 0.7;
        if (abs(abs(x) - e) < 0.3 || (abs(x) < e && abs(y - 76.6) < 0.4) || (abs(x) < e && abs(y - 89.6) < 0.4)) return rib;
      }
      return null;
    }), fold: soft(60, 0.4) });
    k.sleeves({ y1: 98, ease: 1.9, cling: 0.08, wide: (y) => -0.7 * smooth(91, 94, y), stuff: "wool", paint: bands(m, [93, 200, rib]) });
    // the hood, down behind her
    k.skin(sweep([[8.5, 42.5, 4.5], [10.5, 38.5, -1], [7.5, 39.5, -8], [0, 43, -11.5], [-7.5, 39.5, -8], [-10.5, 38.5, -1], [-8.5, 42.5, 4.5]], (v) => 1.6 + 2.6 * sin(v * PI) ** 1.5, (v) => 1.5 + 1.1 * sin(v * PI), { steps: 36, segs: 14, round: 0.3, across: (v, p) => [p.x * 0.08, -1, -0.5], weights: only("chest") }), material("wool", { color: c1 }));
  },
  blouse(k, c1, c2, kind, name) {
    const puffed = /puffed/.test(name), m = k.main();
    k.hang({ y0: 36.6, y1: 88, ease: 0.9, cling: 0.5, cut: neckline(1.5, 0, 5), paint: over(m, (x, y, z) => (z > 0 && abs(abs(x) - 1.5) < 0.18 ? dark(c1, 0.13) : null)) });
    if (puffed) k.sleeves({ y1: 60, ease: 0.8, puff: 3.4, paint: bands(m, [57, 70, c2]), fold: (t, y) => 0.35 * sin(t * 9) * smooth(41, 45, y) });
    else k.sleeves({ y1: 93, ease: 1.2, paint: bands(m, [90, 99, dark(c1, 0.06)]) });
    collar(k, puffed ? c2 : c1, { y1: 43.5, w: 10, square: puffed ? 0 : 0.7, round: puffed ? 4.5 : 0 });
    buttons(k, [47, 54, 61, 68, 75].map((y) => [0, y]), puffed ? c2 : dark(c1, 0.12));
  },
  silk(k, c1, c2) {
    const m = k.main();
    k.hang({ y0: 36.6, y1: 88, ease: 1.1, cling: 0.4, stuff: "satin", cut: neckline(14, 0, 5.6, { vee: true }), paint: over(m, (x, y, z) => (z > 0 && y > 50 && abs(x - 1) < 0.2 ? dark(c1, 0.25) : null)), fold: soft(50, 0.35) });
    k.sleeves({ y1: 95, ease: 1.3, cling: 0.06, wide: (y) => 1.2 * smooth(70, 88, y) - 2.6 * smooth(89, 92, y), stuff: "satin", paint: bands(m, [91.5, 99, c2]) });
    collar(k, c1, { y1: 45.5, w: 10, square: 0.6, along: neckline(14, 0, 5.6, { vee: true }), stuff: "satin" });
    buttons(k, [54, 61, 68, 75].map((y) => [1, y]), c2, { stuff: "pearl" });
  },
  tank(k, c1, c2, kind, name, look) {
    const crop = /crop|camisole/.test(name), cami = /camisole/.test(name), y1 = crop ? (cami ? 84 : 72) : 88, m = k.main(/ribbed/.test(name) ? ribs(c1) : null), hole = cami ? strappy(k.fig.apex, -9.5, { width: 0.9, back: 50 }) : sleeveless(neckline(9, 5, 7.6), 11.4), trim = cami ? strappy(k.fig.apex + 1.3, -9.5, { width: 0, back: 51.2 }) : /piped/.test(name) ? sleeveless(neckline(9.9, 5.9, 8.5), 10.7, 55.1) : sleeveless(neckline(10.4, 6.4, 9), 10.2, 56);
    k.hang({ y0: 36.6, y1, ease: 0.65, cling: 0.6, cut: hole, stuff: cami ? "satin" : "cotton", sharp: 11, paint: over(edged(m, trim, c2), (x, y, z, s, t) => (/track/.test(name) && abs(abs(t) - PI / 2) < 0.14 ? c2 : null)) });
    if (cami && !BUTTONED.has(CLOTHES[look.wear.outer]?.cut)) { // the pink of the hair and neck bows, unless she has dyed it
      const y = k.fig.apex - 8, [b1, b2] = k.dyed ? [dark(c1, 0.2), dark(c1, 0.4)] : [0xf070a4, 0xe03a6a];
      k.bow([0, y, max(frontAt(k, 0, y), frontAt(k, 0, y + 4)) + 0.5], 3, b1, b2, { tails: 0.9 });
    }
  },
  offshoulder(k, c1, c2) {
    const p = k.main();
    k.hang({ y0: 44, y1: 88, ease: 0.7, cling: 0.6, cut: (x, y, z) => y < 48.5 + (z > 0 ? 1.5 * cos(x * 0.2) : 0), paint: p });
    k.hang({ y0: 46, y1: 54, ease: 1.3, cling: 0, paint: bands(p, [53, 60, c2]), room: false, fold: (t, y) => 0.6 * sin(t * 18) * smooth(46, 54, y) });
    k.sleeves({ y0: 48.5, y1: 91, ease: 0.8, paint: p });
  },
  turtleneck(k, c1) {
    const p = k.main(ribs(c1));
    k.hang({ y0: 30, y1: 88, ease: 0.75, cling: 0.6, stuff: "knit", paint: bands(p, [34.2, 34.8, dark(c1, 0.16)]) });
    k.hang({ y0: 30.4, y1: 34.6, ease: 1.3, cling: 0, stuff: "knit", paint: p, room: false });
    k.sleeves({ y1: 82, ease: 0.9, paint: p, stuff: "knit" });
  },
  scoopknit(k, c1, c2) {
    const p = k.main(ribs(c1, 1));
    k.hang({ y0: 36.6, y1: 86, ease: 0.6, cling: 0.8, stuff: "knit", cut: neckline(12, 3, 9), paint: edged(p, neckline(13.2, 4, 10.2), c2) });
    k.sleeves({ y1: 95, ease: 0.6, paint: bands(p, [94, 99, c2]), stuff: "knit" });
  },
  uglysweater(k, c1, c2) {
    const art = PRINTS.deer(), lights = [0xffe040, 0x40c0ff, 0xff70b0, 0x60e060];
    const knit = k.main((x, y, z, s) => {
      const v = mod(y, 22);
      if (v < 1 || (v > 9 && v < 10)) return 0xf8f6f0;
      if (v > 2.4 && v < 7.6) {
        const u = mod(s, 6) - 3, w = v - 5;
        return abs(u) + abs(w) < 2.4 ? (abs(u) + abs(w) < 1.1 ? 0xf0c040 : 0xf8f6f0) : c2;
      }
      return hash(floor(s * 1.3), floor(y * 1.3)) > 0.97 ? 0xffffff : c1;
    });
    knit.size = 6;
    k.hang({ y0: 36.6, y1: 95, ease: 2, cling: 0.05, stuff: "knit", cut: neckline(1.6, 0, 5.6), paint: over(bands(edged(knit, neckline(3.4, 1.8, 7.2), c2), [91, 200, c2]), (x, y, z) => (z > 0 && y > 47 && y < 73 && abs(x) < 10.5 ? (hypot(x / 10, (y - 60) / 12.5) < 1 ? art(x, y - 60.5, c1) : null) : null)) });
    k.sleeves({ y1: 97, ease: 1.7, cling: 0.08, paint: bands(knit, [92.5, 200, c2]), stuff: "knit" });
    for (let i = 0; i < 9; i++) {
      const x = (i / 8 - 0.5) * 19, y = 74.5 + 2.6 * cos((i / 8 - 0.5) * 6);
      k.skin(ball([x, y, frontAt(k, x, y) + 0.7], [0.9, 1.25, 0.9], { weights: torsoWeights, segs: 10, steps: 8 }), material("glow", { color: lights[i % 4], glow: 0.7 }));
    }
  },
  santatop(k, c1, c2) {
    const m = k.main();
    k.hang({ y0: 44, y1: 80, ease: 0.8, cling: 0.9, stuff: "velvet", cut: strapless(49, 3), paint: m });
    const pts = Array.from({ length: 33 }, (_, i) => {
      const t = (i / 32) * TAU, c = cos(t), y = c > 0 ? 49.6 + 2.8 * max(0, 1 - abs(sin(t)) * 2.2) : 51.6, [a, f, b] = k.extent(y);
      return [a * sin(t), y, (c > 0 ? f : b) * c];
    });
    k.skin(sweep(pts, 1.5, 1.7, { steps: 64, segs: 10, round: 0, weights: torsoWeights }), material("fur", { color: c2 }));
    k.sleeves({ y0: 56, y1: 95, ease: 1, paint: m, stuff: "velvet" });
    for (const s of [1, -1]) for (const d of [56, 95]) {
      const [x, z, w] = k.fig.arm(d), n = sideName(s);
      k.skin(sweep(Array.from({ length: 17 }, (_, i) => [s * x + (w + 1.1) * sin((i / 16) * TAU), d, z + (w + 1.1) * cos((i / 16) * TAU)]), 1.35, undefined, { steps: 30, segs: 9, round: 0, weights: only((d < 70 ? "arm" : "fore") + n) }), material("fur", { color: c2 }));
    }
    buttons(k, [[0, 58], [0, 65], [0, 72]], 0x201820, { r: 0.8 });
  },
  // Cropped, with a white V and red below it, and its straps tied in bows.
  cheertop(k, c1, c2, kind, name, look) {
    const ax = k.fig.apex, y1 = ax + 12.6, m = k.main(), art = !k.once && PRINTS.t_knights("#" + c2.toString(16).padStart(6, "0")), red = 0xd8283c, white = 0xf8f6f8;
    const under = (x, y, z, s, t) => {
      if (y > y1 - 2) return c1;
      const v = y - (ax + 11 - abs(s) * 0.62);
      return z > 0 && abs(v) < 0.9 ? white : z > 0 && v > 0 ? red : z > 0 && abs(x) < 6.6 && y < ax - 6 ? white : m(x, y, z, s, t);
    };
    k.hang({ y0: 36.6, y1, ease: 0.65, cling: 0.7, sharp: 13, cut: strappy(ax, -7.4, { at: 8.4, width: 1.5, back: 48 }), paint: (x, y, z, s, t) => (art && z > 0 && abs(s) < 10 ? art(s, y - ax + 0.6, under(x, y, z, s, t)) : under(x, y, z, s, t)) });
    if (!look.wear.outer) for (const s of [1, -1]) k.bow([s * 8.6, 39.4, 3], 3.6, c1, dark(c1, 0.25), { tails: 0.7, dir: s * 0.35, stuff: "cotton" });
  },
  // It has slipped off her left shoulder, and its collar is black lace.
  lacytee(k, c1, c2) {
    const m = k.main(), hem = dark(c1, 0.2), neck = (x) => 38.6 + max(0, x + 5) * 0.62, off = (x, y) => y < neck(x);
    k.hang({ y0: 36.6, y1: 88, ease: 1.2, cling: 0.45, cut: off, fold: soft(60, 0.5), paint: m });
    k.sleeves({ y1: 61, ease: 1.7, sides: [-1], paint: bands(m, [59.4, 64, hem]) });
    k.sleeves({ y0: 49, y1: 65, ease: 1.9, sides: [1], paint: bands(m, [49, 51, c2], [63.4, 68, hem]) });
    k.hang({ y0: 36.6, y1: 62, ease: 1.4, cling: 0.45, gap: 0.35, sharp: 13, room: false, roll: false, cut: off, paint: (x, y, z, s) => {
      const d = y - neck(x), edge = 7.6 + 1.4 * abs(sin(s * 0.62));
      return d > edge ? CLEAR : d > 1.3 && edge - d > 1.3 && hypot(mod(s, 2) - 1, mod(y + (mod(s, 4) < 2 ? 1 : 0), 2) - 1) < 0.5 ? CLEAR : c2;
    } });
  },
  pjshirt(k, c1, c2, kind, name) {
    const own = /tartan/.test(name) ? plaid(c1, c2) : /striped/.test(name) ? upright(c1, c2, 4, 1.4) : null, p = k.main(own), satin = /satin/.test(name), stuff = satin ? "satin" : "cotton", pipe = satin || !own ? c2 : 0xffffff;
    k.hang({ y0: 36.6, y1: 99, ease: 1.9, cling: 0.1, stuff, cut: neckline(9, 0, 5.4, { vee: true }), fold: soft(60, 0.5), paint: over(p, (x, y, z) => (z > 0 && abs(x - 1.6) < 0.25 ? pipe : z > 0 && y > 54 && y < 55 && abs(x - 7) < 3 ? pipe : y > 97.6 ? pipe : null)) });
    k.sleeves({ y1: satin ? 60 : 95, ease: 1.7, cling: satin ? 0.02 : 0.08, stuff, paint: bands(p, satin ? [58.6, 70, pipe] : [92.5, 100, pipe]) });
    collar(k, own ? dark(c1, 0.04) : c1, { y1: 46, w: 10.5, square: 0.6, along: neckline(9, 0, 5.4, { vee: true }), ease: 2.6, stuff });
    buttons(k, [50, 60, 70, 80, 90].map((y) => [0, y]), pipe, { r: 0.75 });
  },
  pjtee(k, c1, c2, kind, name) {
    const long = /enormous/.test(name), art = PRINTS.moon("#" + c2.toString(16).padStart(6, "0")), m = k.main();
    k.hang({ y0: 36.6, y1: long ? 118 : 93, ease: 2, cling: 0.05, flare: long ? 0.08 : 0, cut: neckline(3, 0.6, 7), fold: soft(60, 0.3), paint: over(edged(m, neckline(4.2, 1.6, 8.1), c2), (x, y, z, s, t) => (z > 0 && abs(x) < 9 ? art(x, y - 60, m(x, y, z, s, t)) : null)) });
    k.sleeves({ y1: 62, ease: 2, cling: -0.05, paint: bands(m, [61, 70, long ? dark(c1, 0.1) : c2]) });
  },
  // ---- jackets
  jacket(k, c1, c2, kind, name) { // open down the front; what differs is in the table
    const o = { o_denim: { y1: 80, stuff: "denim", own: denim(c1), gap: 5, collar: 1 }, o_leather: { y1: 82, stuff: "leather", gap: 4.4, collar: 1, zips: true }, o_varsity: { y1: 88, stuff: "wool", gap: 4.2, ribs: true, arms: c2 }, o_cardigan: { y1: 92, stuff: "knit", own: ribs(c1, 2), gap: 4.6 }, o_plaid: { y1: 96, stuff: "wool", own: plaid(c1, c2, 0xffffff, 8), gap: 4, collar: 1.6 },
      o_beach: { y1: 106, stuff: "cotton", own: upright(c1, c2, 4, 1.6), gap: 6.5, collar: 1 } }[k.piece], p = k.main(o.own), star = o.ribs && PRINTS.star("#" + c2.toString(16).padStart(6, "0")), rib = dark(c1, 0.15);
    const edge = (y) => o.gap + (kind === "blazer" ? -max(0, y - 66) * 0.1 : 0) - max(0, 46 - y) * 0.12;
    k.hang({ y0: 36.6, y1: o.y1, ease: 1.7, cling: 0.12, gap: 0.8, stuff: o.stuff, cut: (x, y, z) => neckline(2, 0, 5.4)(x, y, z) || (z > 0 && abs(x) < edge(y)), fold: soft(60, 0.25), paint: over(p, (x, y, z, s, t) => {
      const e = abs(x) - edge(y);
      if (k.piece === "o_denim") {
        if (y > 76.4) return abs(y - 76.8) < 0.22 ? c2 : z > 0 && e < 1 ? c2 : p(x, y, z, s, t);
        if (abs(y - 51) < 0.2 || (z > 0 && abs(e - 2.2) < 0.2) || (z > 0 && y > 51 && abs(abs(x) - 9 - (y - 51) * -0.08) < 0.16)) return c2;
        if (z > 0 && e < 1.3 && mod(y - 44, 6.4) < 1) return 0xf0d890;
      }
      if (o.zips && z > 0 && (e < 0.55 || (abs(y - 66 - (abs(x) - 8) * 0.3) < 0.35 && abs(abs(x) - 9) < 2.4))) return c2;
      if (o.ribs && (y > 83.5 || (z > 0 && e < 0.8))) return mod(y, 1.8) < 0.7 && y > 83.5 ? c2 : rib;
      if (star && z < 0 && abs(x) < 8) return star(-x, y - 60, p(x, y, z, s, t));
      if (k.piece === "o_cardigan" && ((z > 0 && e < 1.7) || y > 88.5)) return dark(c1, 0.1);
      if (kind === "blazer" && z > 0 && y < 64 && y > 40 && e < (64 - y) * 0.26) return e < 0.35 || e > (64 - y) * 0.26 - 0.35 ? dark(c2, 0.1) : dark(p(x, y, z, s, t), 0.12);
      return null;
    }) });
    const arm = o.arms ? plain(o.arms) : p;
    k.sleeves({ y1: 95, ease: 1.4, cling: 0.1, stuff: o.arms ? "leather" : o.stuff, tight: false, paint: k.piece === "o_denim" ? bands(arm, [90.6, 91, c2], [91, 99, p(0, 0, 1, 0, 0)]) : o.ribs ? bands(arm, [91, 99, rib]) : arm });
    if (o.collar) collar(k, o.own && k.piece !== "o_denim" ? dark(c1, 0.12) : k.print ? c1 : lite(c1, 0.05), { y1: 43 + o.collar * 1.6, w: 10.5, square: 0.5, open: 0.55, ease: 2.6, stuff: o.stuff });
    if (k.piece === "o_cardigan") buttons(k, [52, 60, 68, 76, 84].map((y) => [edge(y) + 0.9, y]), c2, { r: 0.8 });
  },
  airjacket(k, c1, c2) {
    const p = k.main();
    k.hang({ y0: 36.6, y1: 88, ease: 1.4, cling: 0.4, flare: 0.2, gap: 0.7, stuff: "wool", cut: neckline(9, 0, 6, { vee: true }), paint: over(p, (x, y, z) => (z > 0 && abs(x - 0.4) < 0.18 && y > 46 ? dark(c1, 0.2) : null)) });
    k.sleeves({ y1: 88, ease: 1.2, stuff: "wool", paint: p });
    collar(k, c1, { y1: 46, w: 10.5, along: neckline(9, 0, 6, { vee: true }), ease: 2.2, stuff: "wool" });
    buttons(k, [52, 60, 68, 76].flatMap((y) => [[-2.4, y], [3.2, y]]), c2, { stuff: "metal", r: 0.8 });
    const z = frontAt(k, 9, 50) + 0.5;
    k.skin(merge([-1, 1].map((d) => sweep([[8.5, 50, z], [8.5 + d * 1.8, 49.5, z], [8.5 + d * 3.4, 48.7, z - 0.4]], (v) => 0.75 * (1 - v * 0.7), 0.25, { weights: torsoWeights, across: () => [0, 1, 0], segs: 8 }))), material("metal", { color: c2 }));
  },
  coat(k, c1, c2, kind, name) {
    const robe = kind === "bathrobe", wool = k.piece === "o_wool", y1 = robe ? 158 : wool ? 132 : 138, p = k.main(), stuff = robe ? "fur" : wool ? "wool" : "cotton", belt = robe ? c2 : wool ? dark(c1, 0.4) : c2, deep = robe ? 22 : 7;
    k.hang({ y0: 36.6, y1, ease: robe ? 2 : 1.7, cling: 0.5, flare: robe ? 0.1 : 0.22, belt: 81, gap: 0.8, stuff, cut: neckline(deep, 0, 6.4, { vee: true }), fold: gathers(82, 9, 1.2), sway: (y) => clamp((y - 95) / 60, 0, 0.8), paint: over(p, (x, y, z) => {
      if (y > 76.5 && y < 80.5) return belt;
      if (z > 0 && abs(x - 1 - (y > 80 ? (y - 80) * 0.05 : 0)) < 0.24) return dark(c1, 0.28);
      if (robe && neckline(deep + 4, 2.5, 9.5, { vee: true })(x, y, z)) return c2;
      return wool && y > y1 - 6 ? c2 : null;
    }) });
    k.sleeves({ y1: 96, ease: robe ? 2.2 : 1.5, cling: 0.08, stuff, paint: bands(p, robe ? [88, 99, c2] : wool ? [90, 99, c2] : [90, 91.4, dark(c1, 0.3)]) });
    if (!robe) {
      buttons(k, [52, 60, 68, 88, 98].flatMap((y) => (wool ? [[1, y]] : [[-3.4, y], [5, y]])), wool ? c2 : c2, { r: 1, stuff: "plastic" });
      if (wool) k.skin(sweep(Array.from({ length: 21 }, (_, i) => {
        const t = (i / 20 - 0.5) * 5.6, c = cos(t);
        return [9.6 * sin(t), 41.5 + (c > 0 ? 4 * c * c : -2.5), (c > 0 ? frontAt(k, 5, 45) + 1 : k.extent(42)[2] + 1) * c];
      }), 2.7, 2.2, { steps: 44, segs: 12, weights: only("chest") }), material("fur", { color: c2 }));
      else collar(k, lite(c1, 0.06), { y1: 48, w: 12.5, square: 0.6, along: neckline(deep, 0, 6.4, { vee: true }), ease: 3 });
    }
    const zf = frontAt(k, 2, 78) + 0.6;
    if (robe) k.bow([2, 78.5, zf + 0.4], 4.4, c2, dark(c2, 0.1), { bone: "hips", tails: 2, stuff: "wool" });
    else k.skin(sweep([[-1, 76.6, zf], [3.6, 76.6, zf], [3.6, 80.6, zf], [-1, 80.6, zf], [-1, 76.6, zf]], 0.4, undefined, { steps: 24, segs: 6, round: 0, weights: only("hips") }), material("metal", { color: 0xe0c060 }));
  },
  // ---- below
  jeans(k, c1, c2, kind, name) {
    if (/studded/.test(name)) return studded(k, c1, c2);
    const skinny = /skinny/.test(name), short = /shorts/.test(name), seam = 0xd8a860, p = k.main(denim(c1)), y1 = short ? 117 : 184, ripped = /ripped/.test(name);
    const cloth = (seat) => over(p, (x, y, z, s, t) => {
      if (seat) {
        if (y < 81.4) return /belted/.test(name) ? (z > 0 && abs(x) < 1.8 ? (abs(x) < 1 && abs(y - 79.6) < 1 ? c2 : 0xe0c060) : c2) : abs(y - 81) < 0.25 ? seam : null;
        if (z > 0 && ((abs(x - 0.2) < 0.2 && y < 98) || (abs(hypot(x - 1.5, (y - 90) * 0.5) - 3) < 0.16 && x > 0.2 && y < 97 && y > 82))) return seam;
        if (z > 0 && abs(hypot(abs(x) - 15, y - 81) - 7.4) < 0.2) return seam;
        if (z < 0 && abs(max(abs(abs(x) - 7) / 4, abs(y - 91.5) / 4.6) - 1) < 0.045) return seam;
      } else {
        if (abs(abs(t) - PI / 2) < 0.045) return dark(c1, 0.25);
        if (y > y1 - 1.6 && y < y1 - 1.3) return seam;
        if (ripped && y > y1 - 1.6) return hash(floor(s * 3), 1) > 0.45 ? c2 : CLEAR;
        if (ripped && t > 0 && t < 0.7 && abs(y - 110) < 1.7) return mod(y, 0.8) < 0.4 ? c2 : dark(c1, 0.3);
      }
      return null;
    });
    k.trousers({ y0: 76.4, y1, ease: skinny || short ? 0.6 : 0.8, wide: skinny ? null : short ? (y) => 0.9 * smooth(104, 117, y) : (y) => 1.9 * smooth(140, 184, y), paint: cloth(false), seat: cloth(true), stuff: "denim" });
  },
  trousers(k, c1, c2, kind, name) {
    const o = { slacks: { wide: (y) => 0.6 + 2 * smooth(112, 180, y), y1: 186 }, track: { wide: (y) => 1 + 0.9 * smooth(110, 160, y) - 1.4 * smooth(176, 183, y), y1: 184 }, cargo: { wide: (y) => 1.4 + 2.2 * smooth(108, 150, y) - 1.2 * smooth(178, 184, y), y1: 184 }, pjlegs: { wide: (y) => 1.2 + 2 * smooth(108, 160, y), y1: 183 }, pjshorts: { wide: (y) => 1.6 + smooth(100, 116, y), y1: 116 } }[kind];
    const own = /tartan/.test(name) ? plaid(c1, c2) : /striped/.test(name) ? upright(c1, c2, 4, 1.4) : /starry/.test(name) ? scatter(c1, stars(c2), 7) : null, p = k.main(own), stuff = /satin/.test(name) ? "satin" : "cotton";
    const leg = over(p, (x, y, z, s, t) => {
      if (kind === "slacks" && z > 0 && abs(t) < 0.035) return dark(c1, 0.16);
      if (kind === "track" && abs(t - PI / 2) < 0.16) return c2;
      if (kind === "track" && y > 180) return dark(c1, 0.15);
      if (kind === "cargo" && t > 0.9 && t < 2.3 && y > 124 && y < 142) return y < 129 || abs(t - 0.95) < 0.06 || abs(t - 2.25) < 0.06 || y > 141.3 ? dark(c1, 0.22) : dark(c1, 0.07);
      return kind === "pjshorts" && y > 114.8 ? c2 : null;
    });
    k.trousers({ y0: 76.4, y1: o.y1, wide: o.wide, ease: 0.8, paint: leg, stuff, fold: kind === "cargo" || kind === "pjlegs" ? (t, y) => 0.35 * sin(y * 0.5 + 3 * cos(t)) * smooth(110, 130, y) : null,
      seat: over(p, (x, y, z, s, t) => (y < 80.4 ? (kind === "slacks" ? dark(c1, 0.08) : kind === "cargo" ? c2 : kind === "track" ? c2 : dark(c1, 0.1)) : kind === "track" && abs(abs(t) - PI / 2) < 0.1 ? c2 : z > 0 && abs(x) < 0.16 && y < 98 ? dark(c1, 0.2) : null)) });
  },
  skirt(k, c1, c2, kind, name) {
    const belt = dark(c1, 0.14);
    if (kind === "pleated") {
      const own = /plaid|tartan/.test(name) ? plaid(c1, c2, /yellow/.test(name) ? 0xffffff : undefined, 8) : /tennis/.test(name) ? (x, y) => (y > 107.4 && y < 108.6 ? c2 : c1) : null, y1 = /mini|tennis/.test(name) ? 111 : 118;
      skirt(k, { y1, paint: k.main(own), flare: 0.42, fold: pleats(80, 30, 2), waist: /tennis/.test(name) ? c1 : belt, count: 240, stuff: "wool" });
    } else if (kind === "mini") skirt(k, { y1: 109, paint: over(k.main(/denim/.test(name) ? denim(c1) : null), (x, y, z) => (z < 0 && abs(x) < 0.25 && y < 90 ? c2 : y > 107.6 && y < 108 ? dark(c1, 0.25) : null)), flare: 0.05, ease: 0.7, fold: soft(90, 0.2), waist: belt, stuff: /leather/.test(name) ? "leather" : "cotton" });
    else if (kind === "pencil") skirt(k, { y1: 141, paint: k.main(), flare: -0.02, ease: 0.8, fold: soft(100, 0.15), waist: belt, stuff: "wool" });
    else if (kind === "long") skirt(k, { y1: 179, paint: over(k.main(), (x, y) => (y > 176.6 ? c2 : null)), flare: 0.24, n: 15, amp: 3, waist: belt, stuff: "satin", ease: 0.7 });
    else if (kind === "skater") {
      const art = PRINTS.t_croptee("#" + c2.toString(16).padStart(6, "0")), grid = /grid/.test(name), m = k.main(grid ? sized(5, (x, y, z, s) => (mod(s, 5) < 0.6 || mod(y, 5) < 0.6 ? c2 : c1)) : null);
      skirt(k, { y1: 115, paint: over(m, (x, y, z, s, t) => (!grid && z > 0 && abs(x - 8) < 6 ? art((x - 8) * 1.05, y - 102, m(x, y, z, s, t)) : null)), flare: 0.58, n: 12, amp: 2.4, waist: belt, stuff: grid ? "knit" : "cotton" });
    } else if (kind === "bowskirt") {
      skirt(k, { y1: 116, paint: k.main(), flare: 0.62, n: 13, amp: 2.6, waist: c2, stuff: "satin" });
      k.bow([0, 78.5, frontAt(k, 0, 78) + 1], 8, c2, dark(c2, 0.2), { bone: "hips", tails: 1.2 });
    } else if (kind === "ruffleskirt") {
      const p = k.main();
      skirt(k, { y1: 104, paint: p, flare: 0.5, n: 16, amp: 2, waist: dark(c1, 0.06) });
      k.hang({ y0: 100, y1: 120, belt: 90, paint: bands(p, [119, 130, c2]), ease: 1, flare: 0.55, over: (y) => [k.extent(100)[0] - 1.6, k.extent(100)[1] - 1.6, k.extent(100)[2] - 1.6].map((v) => v + (y - 100) * 0.3), fold: gathers(99, 22, 1.9, 12) });
    } else if (kind === "cheerskirt") { // every pleat has a red side
      const n = 15, white = 0xf8f6f8, m = k.main();
      skirt(k, { y0: 78, y1: 112, flare: 0.42, fold: pleats(84, n, 2.6), count: 240, stuff: "cotton", paint: (x, y, z, s, t) => (y < 82 ? c2 : y < 83.6 + (z > 0 ? max(0, 6 - abs(x)) * 0.5 : 0) ? white : y > 87 && mod((t * n) / TAU, 1) > 0.64 ? c2 : m(x, y, z, s, t)) });
      const z = frontAt(k, 0, 80) + 0.5;
      k.skin(sweep([[-2.1, 78.4, z], [2.1, 78.4, z], [2.1, 81.8, z], [-2.1, 81.8, z], [-2.1, 78.4, z]], 0.45, undefined, { steps: 24, segs: 6, round: 0, weights: only("hips") }), material("metal", { color: 0xf0c840 }));
    } else if (kind === "tierskirt") {
      const m = k.main(), trim = dark(c1, 0.3), pale = lite(c1, 0.35);
      [[121, 15], [109, 13], [97, 11]].forEach(([y1, waves], i) => {
        const edge = (t) => y1 - 1.5 + 1.4 * sin(t * floor(waves * 1.6) + y1);
        k.hang({ y0: 78, y1, belt: 80, ease: 0.7 + i * 0.5, cling: 1, flare: 0.62, fold: gathers(80, waves, 2, 14), roll: false, sharp: 10, paint: (x, y, z, s, t) => (y > edge(t) ? CLEAR : y > edge(t) - 1.1 ? trim : k.print || y < y1 - 5.5 ? m(x, y, z, s, t) : pale) });
      });
      k.hang({ y0: 71, y1: 82, belt: 78, ease: 1, cling: 1, flare: 0.3, stuff: "leather", paint: bands(plain(c2), [71, 72.1, lite(c2, 0.25)], [76, 76.8, dark(c2, 0.3)]) });
    } else if (kind === "santaskirt") {
      skirt(k, { y1: 113, paint: k.main(), flare: 0.6, n: 12, amp: 2, waist: 0x201820, stuff: "velvet" });
      furHem(k, 113, c2, 12, 2);
      const z = frontAt(k, 0, 78) + 0.6;
      k.skin(sweep([[-2.3, 76, z], [2.3, 76, z], [2.3, 80, z], [-2.3, 80, z], [-2.3, 76, z]], 0.55, undefined, { steps: 24, segs: 6, round: 0, weights: only("hips") }), material("metal", { color: 0xf0c840 }));
    }
  },
  // ---- legs
  tights(k, c1, c2, kind, name) {
    const skin = k.skinColour, own = /candy/.test(name) ? sized(1, (x, y, z, s, t, side) => (mod(y + (t || 0) * 1.9, 8) < 4 ? c2 : c1)) : /striped/.test(name) ? stripes(c1, c2, 8, 4) : /sheer/.test(name) ? () => mix(skin, c1, 0.62) : null, p = k.main(own);
    if (kind === "overknee") {
      k.legs({ y0: 124, y1: 187, paint: bands(p, [124, 128, dark(c1, 0.07)]), ease: 0.4, stuff: "knit" });
    } else {
      k.hang({ y0: 82, y1: 105, close: true, paint: p, ease: 0.42, cling: 2, stuff: "hose" });
      k.legs({ y0: 97, y1: 187, paint: p, ease: 0.32, stuff: "hose" });
    }
    for (const s of [1, -1]) k.skin(foot(s, k.drop, 0.22), material("hose", { color: k.print ? c1 : p(0, 190, 5, 0, 0) }));
  },
  warmers(k, c1, c2, kind, name, look) {
    if (["jeans", "slacks", "track", "cargo", "pjlegs"].includes(CLOTHES[look.wear.bottom]?.cut) || CLOTHES[look.wear.top]?.cut === "onesie") return; // they are under her trousers
    if (kind === "longwarmer") { // buttoned up the outside
      k.legs({ y0: 140, y1: 185, paint: bands(k.main(ribs(c1, 1.6)), [140, 143, dark(c1, 0.14)]), ease: 1.5, cling: 0.02, wide: (y) => 1.2 * smooth(150, 183, y), fold: (t, y) => 0.5 * sin(y * 0.8 + 1.1 * cos(t + y)), stuff: "knit" });
      for (const s of [1, -1]) k.skin(merge([148, 155, 162, 169, 176].map((y) => {
        const [cx, a] = k.fig.leg(y);
        return ball([s * (cx + a + (k.legRoom[y] || 2) + 0.7), y, 0], [0.5, 1.1, 1.1], { segs: 12, steps: 8, weights: legWeights(s) });
      })), material("plastic", { color: c2 }));
      return;
    }
    k.legs({ y0: 152, y1: 185, paint: k.main(ribs(c1, 1.6)), ease: 1.8, cling: 0.02, wide: (y) => 1.3 * smooth(172, 183, y), fold: (t, y) => 0.7 * sin(y * 1.15 + 1.2 * cos(t + y)), stuff: "knit" });
  },
  // ---- underwear: ordinary cotton things, and nothing you can see through
  corset(k, c1, c2) {
    const ax = k.fig.apex, seam = dark(c1, 0.14);
    k.hang({ y0: 36.6, y1: 91, sharp: 11, ease: 0.45, cling: 1.6, stuff: "satin", cut: strapless(ax - 7.5, 1.4), paint: over(k.main(), (x, y, z) => (y < ax - 5.6 || y > 89.4 ? c2 : z > 0 && y > ax + 6 && [0, 5, 9.5].some((a) => abs(abs(x) - a) < 0.3) ? seam : z < 0 && abs(abs(x) - (mod(y, 4) < 2 ? mod(y, 4) : 4 - mod(y, 4)) * 0.9) < 0.3 ? c2 : null)) });
  },
  bra(k, c1, c2, kind, name) {
    const sports = kind === "sports", ax = k.fig.apex, low = ax + (sports ? 11 : kind === "bralette" ? 9.6 : 8.6), p = k.main(smalls(c1, c2, name, [ax + 0.9, 1.65, 6.4 * k.fig.wide]));
    const top = strappy(ax, sports ? -10 : -8.5, { width: sports ? 1.8 : 0.9, back: sports ? 50 : 58.5 });
    k.hang({ y0: 36.6, y1: ax + 13, sharp: 11, ease: sports ? 0.45 : 0.4, cling: 2, cut: (x, y, z) => top(x, y, z) || y > low, paint: over(p, (x, y) => (y > low - 1.5 ? c2 : null)) });
  },
  briefs(k, c1, c2, kind, name) {
    const p = k.main(smalls(c1, c2, name, [96, 3.4])), short = kind === "boyshorts";
    const leg = (x, y, z) => !short && y > 97 && y - 97 > (abs(x) < 1.4 ? 30 : (z > 0 ? 11.5 : 13) * sqrt(max(0, 1 - ((abs(x) - 1.2) / k.fig.lower(98)[0]) ** 2)));
    k.hang({ y0: 82, y1: 105.4, close: true, sharp: 11, ease: 0.3, cling: 2, stuff: /velvet/.test(name) ? "velvet" : "cotton", cut: leg, paint: bands(p, [82, 83.6, c2]) });
    if (short) k.legs({ y0: 99, y1: 110, ease: 0.3, paint: bands(p, [109, 111, c2]) });
    if (/bow/.test(name)) k.bow([0, 83.4, frontAt(k, 0, 84) + 0.4], 1.5, c2, dark(c2, 0.12), { bone: "hips" });
  },
  camisole(k, c1, c2, kind, name) {
    k.hang({ y0: 36.6, y1: 90, sharp: 11, ease: 0.55, cling: 0.9, stuff: /silk/.test(name) ? "satin" : "cotton", cut: strappy(k.fig.apex, -9, { width: 0.9, back: 50 }), paint: bands(k.main(), [88.6, 91, c2]) });
  },
  // ---- swimsuits
  onepiece(k, c1, c2, kind, name) {
    const halter = /halter/.test(name), p = k.main(), ax = k.fig.apex, hole = halter ? (x, y, z) => (z > 0 ? y < 49 + abs(x) * 0.1 && (abs(abs(x) - 5.5 + (49 - y) * 0.08) > 1.5 || y < 37) : y < 66) : strappy(ax, -8.5, { width: 1.3, back: 62 }), trim = halter ? () => false : strappy(ax + 1.1, -8.5, { width: 0.5, back: 63.2 });
    const leg = (x, y, z) => y > 93 && y - 93 > (abs(x) < 1 ? 30 : (z > 0 ? 15.2 : 17.5) * sqrt(max(0, 1 - ((abs(x) - 1.2) / (k.fig.lower(98)[0] - 0.5)) ** 2)) ** 1.25);
    k.hang({ y0: 36.6, y1: 105.4, close: true, ease: 0.5, cling: 2, sharp: 11, stuff: "satin", cut: (x, y, z) => hole(x, y, z) || leg(x, y, z), paint: over(p, (x, y, z) => (!halter && (trim(x, y, z) || leg(x, y + 1.1, z)) ? c2 : null)), fold: halter ? (t, y) => 0.16 * sin(y * 2.2 + sin(t * 3)) * smooth(58, 66, y) * (1 - smooth(88, 94, y)) : null });
  },
  bikini(k, c1, c2, kind, name) {
    const ax = k.fig.apex, p = k.main(scatter(c1, dot(c2, 1), 4.6)), cup = strappy(ax, -7, { width: 0.7, back: 60 });
    k.hang({ y0: 36.6, y1: 67, sharp: 11, ease: 0.45, cling: 2, stuff: "satin", cut: (x, y, z) => cup(x, y, z) || (z > 0 ? y > ax + 7.4 - (abs(x) < 1.5 ? 2 : 0) : y > 63.5), paint: p });
    const leg = (x, y, z) => y - 94 > (abs(x) < 1.4 ? 30 : 14 * sqrt(max(0, 1 - ((abs(x) - 1.2) / k.fig.lower(98)[0]) ** 2)) ** 1.1);
    k.hang({ y0: 87, y1: 105.4, close: true, sharp: 11, ease: 0.45, cling: 2, stuff: "satin", cut: leg, paint: bands(p, [87, 88.4, c2]) });
    for (const s of [1, -1]) k.bow([s * (k.extent(89)[0] + 0.3), 89.5, 0], 2.6, c1, c2, { dir: (s * PI) / 2, bone: "hips" });
  },
  // Two triangles on a halter, edged in a scalloped frill; a bow, and a little
  // frill for a skirt, unless she has something on over it.  The third colour, between the two, is always white.
  frillbikini(k, c1, c2, kind, name, look) {
    const ax = k.fig.apex, p = k.main(stripes(c1, 0xffffff, 2.9, 0.5)), white = 0xffffff, [span] = k.fig.lower(98);
    const cup = within([[8, ax - 9.6], [0, ax + 1], [0, ax + 5.6], [7, ax + 7.4], [13, ax + 6.4], [15, ax + 1], [12, ax - 5], [8.8, ax - 9.6]]);
    const back = (y, t) => abs(t) > 1.1 && y > ax + 3.2 && y < ax + 5.8;
    // (how far from an edge, e, and how far along it, a)
    const frill = (e, a, wide) => {
      const d = e + 1.1 * (1 - abs(sin(a)));
      return d > wide ? CLEAR : d > wide - 0.55 || (d > wide - 1.45 && d < wide - 1.05) ? c2 : white;
    };
    k.hang({ y0: 36.6, y1: 69, sharp: 11, ease: 0.45, cling: 2, stuff: "satin", cut: (x, y, z, t) => !((z > 0 && cup(t, y) < 0) || back(y, t)), paint: over(p, (x, y, z, s, t) => (cup(t, y) >= 0 ? c2 : null)) });
    k.hang({ y0: ax - 11, y1: ax + 11, sharp: 11, ease: 0.75, cling: 1.4, stuff: "cotton", roll: false, paint: (x, y, z, s, t) => {
      const e = cup(t, y), u = abs(t) * ROUND;
      if (z < 0 || e < -0.3 || (u < 8.6 && y < ax + 4)) return CLEAR;
      return frill(e, atan2(y - ax, u - 7) * 7, 2.9);
    } });
    for (const s of [1, -1]) cord(k, [[8.1, ax - 8.6], [7.6, ax - 12], [6.9, 43], [6.1, 39.4], [5.4, 37.6], [4.6, 36.8, 1], [2.4, 36.8, 1], [0, 36.8, 1]].map(([x, y, b]) => [s * x, y, b]), 0.55, c2);
    if (!BUTTONED.has(CLOTHES[look.wear.outer]?.cut)) k.bow([0, ax + 3, k.front(0, ax + 3) + 0.5], 4, c2, dark(c2, 0.15));
    const leg = (x, y, z) => y - 94 > (abs(x) < 1.4 ? 30 : 14 * sqrt(max(0, 1 - ((abs(x) - 1.2) / span) ** 2)) ** 1.1);
    k.hang({ y0: 86.4, y1: 105.4, close: true, sharp: 11, ease: 0.45, cling: 2, stuff: "satin", cut: leg, paint: bands(p, [86, 89, c2]) });
    if (!look.wear.bottom) k.hang({ y0: 88.4, y1: 95.4, sharp: 11, ease: 0.6, cling: 0, flare: 0.36, belt: 88, stuff: "cotton", roll: false, fold: (t, y) => 0.45 * smooth(88.4, 94, y) * sin(t * 26), paint: (x, y, z, s, t) => frill(y - 88.4, t * 10, 6.2) });
  },
  // Two triangles on cords, with rings.  Its three stripes are the trim and two more.
  ringbikini(k, c1, c2, kind, name, look) {
    const ax = k.fig.apex, [span] = k.fig.lower(98), ringed = (...at) => (x, y) => [c2, 0xf4e018, 0xff4aa8].find((c, i) => y >= at[i] && y < at[i] + 2.3) ?? c1;
    const top = k.main(ringed(ax - 5.2, ax - 0.8, ax + 3.6)), low = k.main(ringed(90.6, 94.8, 99));
    const cup = within([[7.7, ax - 9], [1.2, ax + 5.4], [7, ax + 7.4], [14.2, ax + 5.6], [9.2, ax - 9]]), band = (y) => y > ax + 4.9 && y < ax + 6;
    k.hang({ y0: 36.6, y1: 69, sharp: 11, ease: 0.45, cling: 2, stuff: "satin", cut: (x, y, z, t) => !(band(y) || (z > 0 && cup(t, y) < 0)), paint: over(top, (x, y, z, s, t) => (z > 0 && cup(t, y) < 0 ? null : c1)) });
    for (const s of [1, -1]) cord(k, [[8.3, ax - 9.8], [8.3, ax - 13], [8.2, 43], [8, 40], [7.7, 38.9], [7.6, 38.9, 1], [7.9, 40, 1], [8, 44, 1], [8, 50, 1], [8, ax + 5.4, 1]].map(([x, y, b]) => [s * x, y, b]), 0.5, c1);
    const waist = (x) => 88.4 - 2 * min(1, abs(x) / span) ** 2;
    const leg = (x, y, z) => {
      const q = min(1, max(0, abs(x) - 1.2) / (span * 0.87));
      return y > waist(x) + 1.5 && abs(x) > 1.4 && y - 88.6 > (z > 0 ? 17.5 * (1 - q) ** 0.75 : 19 * sqrt(1 - q * q) ** 1.1);
    };
    k.hang({ y0: 86, y1: 105.4, close: true, sharp: 11, ease: 0.45, cling: 2, stuff: "satin", cut: (x, y, z) => y < waist(x) || leg(x, y, z), paint: over(low, (x, y) => (y < waist(x) + 1.1 ? c1 : null)) });
    const white = material("plastic", { color: c1 }), hoop = (at) => sweep(Array.from({ length: 25 }, (_, i) => at(cos((i / 24) * TAU), sin((i / 24) * TAU))), 0.45, undefined, { steps: 40, segs: 8, round: 0, weights: torsoWeights });
    k.skin(merge([1, -1].flatMap((s) => [
      hoop((u, v) => [s * 8.3 + 1.35 * u, ax - 9 + 1.35 * v, k.front(s * 8.3 + 1.35 * u, ax - 9 + 1.35 * v) + 0.35]),
      ...(look.wear.bottom ? [] : [hoop((u, v) => [s * (k.extent(88 + 2 * v)[0] + 0.5), 88 + 2 * v, 2 * u])])])), white);
  },
  // ---- dresses
  sundress(k, c1, c2, kind, name) {
    const p = k.main(scatter(c1, blossom(c2, 0xf0a030, 2.6), 9));
    dress(k, { y1: 134, sharp: 9, flare: 0.36, cut: strappy(k.fig.apex, -7.5, { width: 1, back: 51 }), paint: bands(p, [77, 80.5, c2]) });
  },
  shirtdress(k, c1, c2) {
    const p = k.main();
    dress(k, { y1: 141, ease: 1, cling: 0.5, flare: 0.25, n: 11, amp: 1.3, cut: neckline(5, 0, 4.6, { vee: true }), paint: over(p, (x, y, z) => (y > 77 && y < 80.6 ? (z > 0 && abs(x) < 2 ? 0xe0b860 : 0x8a5a2a) : z > 0 && abs(abs(x) - 1.4) < 0.18 ? dark(c1, 0.25) : null)) });
    collar(k, c2, { y1: 45, square: 0.7, w: 10.5, along: neckline(5, 0, 4.6, { vee: true }) });
    k.sleeves({ y1: 60, ease: 1.5, paint: bands(p, [57.6, 62, c2]) });
    buttons(k, [46, 54, 62, 70, 88, 97, 106, 115].map((y) => [0, y]), c2);
  },
  floral(k, c1, c2, kind, name) {
    const run = /runway/.test(name), p = k.main(scatter(c1, blossom(c2, run ? 0xf0788c : 0xffffff, run ? 3.4 : 2.8), run ? 10 : 8)), sash = run ? 0xffa8c4 : dark(c1, 0.24);
    dress(k, { y1: run ? 148 : 137, flare: run ? 0.42 : 0.32, n: run ? 14 : 12, amp: 2, cut: neckline(16, 5, 8.4, { vee: true }), stuff: run ? "satin" : "cotton", paint: over(edged(p, neckline(18, 6.6, 9.6, { vee: true }), sash), (x, y, z) => ((y > 76.5 && y < 80) || (z > 0 && y > 80 && abs(x - 4 - (y - 80) * 0.06) < 0.35) ? sash : null)) });
    k.sleeves({ y1: 60, ease: 1, cling: 0, wide: (y) => max(0, y - 46) * 0.2, paint: p });
    k.bow([6, 78.5, frontAt(k, 6, 78) + 0.6], 4.6, sash, dark(sash, 0.2), { bone: "hips", tails: 1.8, dir: 0.4 });
  },
  slip(k, c1, c2, kind, name) {
    const satin = /satin/.test(name), y1 = satin ? 128 : 122, p = k.main();
    dress(k, { y1, sharp: 11, ease: 0.6, cling: satin ? 0.8 : 1.3, flare: 0, belt: 99, fold: soft(74, satin ? 0.5 : 0.2), stuff: satin ? "satin" : "wool", cut: strappy(k.fig.apex, -7.5, { width: satin ? 0.7 : 1.5, back: satin ? 55 : 48, dip: 1.5 }), paint: over(p, (x, y) => (y > y1 - 1.3 ? c2 : null)) });
  },
  frilly(k, c1, c2) {
    const m = k.main();
    petticoat(k, 134, 0.56);
    dress(k, { y1: 129, flare: 0.6, n: 15, amp: 1.9, cut: neckline(2, 0, 5), paint: over(m, (x, y, z, s, t) => ([112, 127.6].some((h) => abs(y - h) < 1.5 + 0.6 * sin(t * 40)) || (y > 77 && y < 80) ? c2 : z > 0 && abs(x) < 5 && y > 46 && y < 76 ? (abs(x) > 3.9 || mod(y, 5) < 0.9 ? c2 : lite(c1, 0.45)) : null)) });
    collar(k, c2, { y1: 45.5, w: 11.5, wave: 0.7, open: 0.05 });
    k.sleeves({ y1: 60, ease: 0.8, puff: 3.4, paint: bands(m, [57, 62, c2]), fold: (t) => 0.35 * sin(t * 9) });
    k.bow([0, 47, frontAt(k, 0, 48) + 1.4], 4.4, mix(c1, 0x7a4ac0, 0.45), mix(c1, 0x5a2aa0, 0.6), {});
    k.bow([0, 80, -k.extent(80)[2] - 1], 8.5, c2, dark(c2, 0.12), { dir: PI, bone: "hips", tails: 1.6 });
  },
  maid(k, c1, c2) {
    const m = k.main();
    petticoat(k, 134, 0.5);
    dress(k, { y1: 130, flare: 0.54, n: 14, cut: neckline(1, 0, 4.6), paint: m });
    k.hang({ y0: 39, y1: 123, ease: 1.2, cling: 0.8, flare: 0.54, belt: 79, gap: 0.5, fold: gathers(80, 14, 1.5), paint: (x, y, z, s, t) => {
      if (y < 76) {
        if (z > 0 && abs(x) < 7.4 && y > 50) return abs(x) < 6.2 ? c2 : dark(c2, 0.1);
        const w = z > 0 ? 8.2 : 8.2 - max(0, y - 50) * 0.25;
        return abs(abs(x) - w) < 1.6 && y > 40 ? c2 : CLEAR;
      }
      if (y < 80.5) return c2;
      if (z < 0) return CLEAR;
      const e = 1.15 * sqrt(max(0, 1 - ((y - 80) / 43) ** 2)) + 0.03 * sin(y * 1.4);
      return abs(t) < e - 0.1 ? c2 : abs(t) < e ? dark(c2, 0.12) : CLEAR;
    } });
    collar(k, c2, { y1: 44, w: 10, square: 0.5, open: 0.12 });
    k.sleeves({ y1: 60, ease: 0.8, puff: 3.2, paint: bands(m, [57, 62, c2]) });
    k.bow([0, 45, frontAt(k, 0, 46) + 1.4], 3.6, 0xc82a3a, 0x8a1020, {});
    k.bow([0, 80, -k.extent(80)[2] - 1], 9.5, c2, dark(c2, 0.12), { dir: PI, bone: "hips", tails: 2 });
  },
  gown(k, c1, c2) {
    const m = k.main(scatter(c1, dot(0xffffff, 0.4), 6));
    dress(k, { y1: 187, ease: 0.7, cling: 1, flare: 0.27, n: 15, amp: 2.6, stuff: "satin", cut: neckline(8.4, 5.6, 10.6), paint: over(edged(m, neckline(10, 7.4, 12), c2), (x, y, z) => ((y > 77 && y < 80.2) || y > 184 || (z > 0 && y < 77 && abs(x) < 0.5) ? c2 : null)) });
    k.sleeves({ y1: 58, ease: 0.9, puff: 3.2, stuff: "satin", paint: bands(m, [55.5, 60, c2]) });
    k.skin(ball([0, 49.5, frontAt(k, 0, 50) + 0.7], [1.7, 1.7, 0.8], { weights: torsoWeights }), material("glass", { color: 0x5ac0f8 }));
  },
  magical(k, c1, c2) {
    const m = k.main();
    k.hang({ y0: 84, y1: 116, paint: plain(c2), ease: 0.4, flare: 0.72, belt: 82, fold: gathers(82, 22, 1, 16) });
    dress(k, { y1: 111, ease: 0.6, cling: 1.2, flare: 0.76, belt: 81, fold: gathers(81, 14, 2.2, 14), stuff: "satin", cut: neckline(9, 6, 10), paint: over(edged(m, neckline(11, 8, 11.6), c2), (x, y) => ((y > 78 && y < 81) || abs(y - 107.6) < 0.9 ? c2 : null)) });
    k.sleeves({ y1: 55, ease: 0.9, puff: 3.2, stuff: "satin", paint: bands(m, [52.5, 57, c2]) });
    k.sleeves({ y0: 84, y1: 98, ease: 0.7, cling: 0, stuff: "satin", paint: bands(plain(c2), [84, 86, c1]) });
    k.bow([0, 51, frontAt(k, 0, 51) + 1], 7, 0x8ad0f8, 0xf8e040, { tails: 0.9 });
    k.bow([0, 80, -k.extent(80)[2] - 1], 10, 0x8ad0f8, 0xf8e040, { dir: PI, bone: "hips", tails: 2 });
  },
  alice(k, c1, c2) {
    const m = k.main();
    petticoat(k, 126, 0.58);
    dress(k, { y1: 122, flare: 0.62, n: 14, cut: neckline(1.5, 0, 5), paint: bands(m, [118.4, 120, 0xffffff]) });
    k.hang({ y0: 46, y1: 114, ease: 1.2, cling: 0.8, flare: 0.62, belt: 79, gap: 0.5, fold: gathers(80, 14, 1.6), paint: (x, y, z, s, t) => {
      if (y < 76) return z > 0 && y > 49 && abs(x) < 7 ? (abs(x) > 5.8 ? 0xffffff : c2) : CLEAR;
      if (y < 80.5) return c2;
      const e = z < 0 ? 0 : 1.2 * sqrt(max(0, 1 - ((y - 80) / 34) ** 2)) + 0.03 * sin(y * 1.6);
      return abs(t) < e - 0.13 ? c2 : abs(t) < e ? 0xffffff : CLEAR;
    } });
    collar(k, 0xffffff, { y1: 44.5, w: 10.5, open: 0.1 });
    k.sleeves({ y1: 59, ease: 0.8, puff: 3.4, paint: bands(m, [56.4, 60, 0xffffff]) });
    k.bow([0, 45.5, frontAt(k, 0, 46) + 1.4], 4, c2, dark(c2, 0.2), {});
    k.bow([0, 80, -k.extent(80)[2] - 1], 10.5, c2, dark(c2, 0.15), { dir: PI, bone: "hips", tails: 1.8 });
  },
  yukata(k, c1, c2, kind, name) {
    const p = k.main(/goldfish/.test(name) ? scatter(c1, fish(0xf0602a), 13) : scatter(c1, blossom(0xf4f4fc, 0x9ab0e8, 3.9), 13)), edge = dark(c1, 0.3), lap = (y) => 6.2 - (y - 38) * 0.36;
    dress(k, { y1: 181, ease: 1.4, cling: 0.25, flare: 0.02, belt: 100, fold: soft(90, 0.4), sway: (y) => 0.35 * smooth(120, 180, y), cut: (x, y, z) => neckline(0, 0, 5.5)(x, y, z) || (z > 0 && y < 56 && x < lap(y) && -x < lap(y)), paint: over(p, (x, y, z) => {
      if (z > 0 && y < 68) {
        const d = x - lap(y), e = -x - lap(y);
        if ((abs(d) < 1.3 && d >= 0) || (e > -0.2 && e < 1.6 && d < 0)) return edge;
        if (d < 0 && e < 2.6 && d > -20 && e >= 1.6) return 0xf4f2ea;
      } else if (y < 41 && abs(x) < 8) return edge;
      return z > 0 && y > 82 && abs(x + 5) < 0.3 ? edge : null;
    }) });
    k.hang({ y0: 66.5, y1: 83, ease: 2.4, cling: 0.1, flare: 0, paint: bands(scatter(c2, dot(lite(c2, 0.35), 0.8), 5), [73.8, 75.4, dark(c2, 0.25)]), stuff: "satin" });
    k.sleeves({ y1: 95, ease: 2, cling: 0, wide: (y) => min(5.4, max(0, y - 50) * 0.45), paint: p });
    k.bow([0, 72, -k.extent(74)[2] - 2.4], 10.5, c2, dark(c2, 0.22), { dir: PI, tails: 1.3 });
  },
  nightgown(k, c1, c2) {
    const m = k.main();
    dress(k, { y1: 176, ease: 1.8, cling: 0.05, flare: 0.16, belt: 60, n: 13, amp: 1.7, cut: neckline(0.6, 0, 4.8), paint: over(m, (x, y, z, s, t) => (abs(y - 168) < 0.6 || abs(y - 52 - 0.6 * sin(t * 30)) < 0.5 ? c2 : null)) });
    collar(k, c1, { y1: 42, w: 9, wave: 0.6, open: 0.08 });
    k.sleeves({ y1: 96, ease: 1.5, cling: 0.05, wide: (y) => 1.4 * smooth(60, 86, y) - 2.4 * smooth(89, 91, y) + 1.6 * smooth(92, 96, y), paint: bands(m, [90, 91.4, c2]) });
    k.bow([0, 42.6, frontAt(k, 0, 44) + 1.3], 2.8, c2, dark(c2, 0.15), {});
  },
  onesie(k, c1, c2) {
    const m = k.main();
    k.trousers({ y0: 74, y1: 185, ease: 2.2, wide: (y) => 1.2 * smooth(110, 160, y) - 1.2 * smooth(180, 184, y), paint: m, stuff: "fur" });
    k.hang({ y0: 36.6, y1: 100, ease: 2.6, cling: 0.03, stuff: "fur", cut: neckline(3, 0, 6), paint: over(m, (x, y, z) => (z > 0 && hypot(x / 10, (y - 72) / 19) < 1 ? c2 : null)) });
    k.sleeves({ y1: 96, ease: 2.2, cling: 0.06, paint: bands(m, [92, 99, c2]), stuff: "fur" });
    k.skin(sweep([[8.5, 42.5, 5], [11, 38, -1], [8, 38.5, -9], [0, 42, -13], [-8, 38.5, -9], [-11, 38, -1], [-8.5, 42.5, 5]], (v) => 1.8 + 3 * sin(v * PI) ** 1.5, (v) => 1.7 + 1.3 * sin(v * PI), { steps: 36, segs: 14, across: (v, p) => [p.x * 0.08, -1, -0.5], weights: only("chest") }), material("fur", { color: c1 }));
    for (const s of [1, -1]) k.skin(ball([s * 6, 37.6, -12.6], [2.6, 2.6, 1.3], { weights: only("chest") }), material("fur", { color: c1 }));
    k.skin(ball([0, 95, -k.extent(95)[2] - 1.4], 2.6, { weights: only("hips") }), material("fur", { color: c1 }));
  },
  wedding(k, c1, c2) {
    const lace = lite(c2, 0.35), m = k.main();
    dress(k, { y1: 188, ease: 0.7, cling: 1, flare: 0.34, n: 15, amp: 2.6, stuff: "satin", train: (y) => max(0, (y - 130) / 58) ** 2 * 26, cut: strapless(47.5, 2.4), paint: over(m, (x, y, z, s, t) => (y > 181 + 1.6 * sin(t * 40) ? lace : y > 77 && y < 80 ? c2 : null)) });
    const net = (x, y, z, s) => ((mod(s + y, 2) < 0.45 || mod(s - y, 2) < 0.45 || hypot(mod(s, 6) - 3, mod(y, 6) - 3) < 1.5) ? lace : CLEAR);
    k.hang({ y0: 36.4, y1: 52, ease: 0.4, cling: 3, gap: -0.6, paint: over(sized(6, net), (x, y) => (y < 38 ? lace : null)), room: false, cut: neckline(0.5, 0, 4.6), sharp: 12 });
    k.sleeves({ y1: 96, ease: 0.35, paint: bands(sized(6, net), [94.6, 99, lace]) });
    k.bow([0, 82, -k.extent(82)[2] - 1], 10, c1, c2, { dir: PI, bone: "hips", tails: 3 });
  },
  reindeer(k, c1, c2) {
    const m = k.main();
    dress(k, { y1: 113, ease: 0.9, flare: 0.5, n: 11, amp: 1.8, stuff: "velvet", cut: neckline(3, 0, 7), paint: over(m, (x, y, z) => (z > 0 && hypot(x / 7.4, (y - 60) / 15) < 1 ? c2 : y > 77 && y < 80.4 ? 0xb01c2c : null)) });
    furHem(k, 113, c2, 11, 1.8);
    k.sleeves({ y1: 92, ease: 1, stuff: "velvet", paint: bands(m, [86, 99, c2]) });
    k.string(41.5, 7.6, 1).length && k.skin(sweep(k.string(42.5, 7.4, 0.8), 0.8, 0.4, { steps: 40, segs: 8, round: 0, weights: torsoWeights, across: () => [0, 1, 0] }), material("leather", { color: 0xb01c2c }));
    k.skin(ball([0, 45, frontAt(k, 0, 45) + 1.6], 1.7, { weights: torsoWeights }), material("metal", { color: 0xf0c040 }));
    k.skin(ball([0, 93, -k.extent(93)[2] - 1], [2.6, 3, 2.4], { weights: only("hips") }), material("fur", { color: c2 }));
  },
  treedress(k, c1, c2) {
    const p = k.main((x, y, z, s) => mix(c1, hash(floor(s * 3), floor(y * 2)) > 0.6 ? 0x60c070 : 0x0a3018, 0.35 * hash(floor(s * 4), floor(y * 3))));
    dress(k, { y1: 98, ease: 0.9, cling: 1, flare: 0.85, belt: 81, n: 13, amp: 1.5, stuff: "velvet", cut: strappy(k.fig.apex, -8, { width: 1.4, back: 50 }), paint: bands(p, [77.6, 80.6, c2]) });
    for (const [a, b] of [[94, 110], [106, 123]]) {
      const [w, f, d] = k.extent(a - 2).map((v) => v - 5);
      k.hang({ y0: a, y1: b, belt: 80, ease: 0.6, flare: 0.8, over: (y) => [w, f, d].map((v) => v + (y - a) * 0.75), paint: p, stuff: "velvet", fold: gathers(a - 4, 13, 1.6, 12), sway: (y) => 0.35 + 0.5 * clamp((y - 94) / 30, 0, 1) });
    }
    [[97.4, 0], [109.4, 1], [122.4, 2]].forEach(([y, j]) => {
      const n = 14 + j * 3, line = [];
      for (let i = 0; i <= 60; i++) {
        const t = (i / 60) * TAU, [a, f, b] = k.extent(y), c = cos(t);
        line.push(k.drape([(a + 0.4) * sin(t), y - 3.4 + 1.5 * cos(t * n * 0.5), ((c > 0 ? f : b) + 0.4) * c]));
      }
      k.skin(sweep(line, 0.5, undefined, { steps: 160, segs: 6, round: 0, weights: (y, v, p) => k.skirtWeights(p.x, y, p.z), sway: () => 0.3 + j * 0.24 }), material("metal", { color: c2 }));
      for (let i = 0; i < n; i++) {
        const t = ((i + 0.5 * j) / n) * TAU, [a, f, b] = k.extent(y), c = cos(t);
        const at = k.drape([(a + 0.6) * sin(t), y - 0.4, ((c > 0 ? f : b) + 0.6) * c]);
        k.skin(ball(at, 1.25, { segs: 10, steps: 8, weights: () => k.skirtWeights(...at) }), material("patent", { color: [0xe02838, 0xf0c040, 0x3a80e0, 0xe060a0][i % 4] })).geometry.attributes.aSway.array.fill(0.3 + j * 0.24);
      }
    });
  },
  // ---- on her head
  hat(k, c1, c2, kind, name, look) {
    const p = k.main(/gingham/.test(name) ? gingham(c1, c2, 1.8) : null), straw = /straw/.test(name) ? "straw" : "cotton", o = { strawhat: [10, 13.5, 0.1, 0, 6], floppyhat: [10, 14.5, 0.3, 1, 5.4], buckethat: [9.5, 5.6, 0.85, 0, 2] }[kind];
    const [y1, wide, droop, wave, tall] = o;
    dome(k, look, { y1, tall: tall * 0.5, g: 0.3, stuff: straw, paint: bands(p, [y1 - 3.6, y1 + 2, c2]) });
    brim(k, look, { y: y1 - 0.2, wide, droop, wave, g: 0.3, stuff: straw, paint: p });
    if (kind === "strawhat") k.bow([0, y1 - 2, -skull(9)[2] - hatRoom(look) - 1.2], 4.4, c2, dark(c2, 0.2), { dir: PI, bone: "head", tails: 1.6 });
  },
  cap(k, c1, c2, kind, name, look) {
    const p = k.main();
    dome(k, look, { y1: 9, g: 0.2, stuff: "cotton", paint: over(p, (x, y, z, s, t) => (abs(mod(t + PI / 6, PI / 3) - PI / 6) < 0.02 ? dark(c1, 0.25) : z > 0 && hypot(x / 5, (y - 7.6) / 3.4) < 1 ? c2 : null)) });
    brim(k, look, { y: 8.8, wide: 9, droop: 0.24, g: 0.1, stuff: "cotton", from: PI - 0.95, to: PI + 0.95, paint: p });
    k.fix(ball([0, -2.6 - hatRoom(look) + 1.2, 0], [1, 0.6, 1]), material("cotton", { color: c2 }), "head");
  },
  toque(k, c1, c2, kind, name, look) {
    const p = k.main(/striped/.test(name) ? stripes(c1, c2, 6, 3) : ribs(c1, 2));
    dome(k, look, { y1: 9, tall: 1.6, g: 0.3, stuff: "knit", paint: p });
    dome(k, look, { y1: 9.8, tall: 1.6, g: 1.2, stuff: "knit", paint: k.main(ribs(c1, 1.6)), cut: (x, y) => y < 4.6 });
    if (/pompom/.test(name)) k.fix(ball([0, -9.4 - (hatRoom(look) - 3.7), 0], 3.4, { segs: 20, steps: 14 }), material("fur", { color: c2 }), "head");
  },
  santahat(k, c1, c2, kind, name, look) {
    const G = hatRoom(look), r = 11 + G, pts = [[0, 7, -0.8], [0.4, -2, -1.4], [3, -11, -2.6], [9.5, -14.6, -3.6], [16, -9.6, -3.6], [18.4, -1.6, -3]];
    k.fix(sweep(pts, (v) => lerp(r + 0.4, 1.4, v ** 0.75), (v) => lerp(r + 0.9, 1.4, v ** 0.75), { steps: 40, segs: 40, round: 0, across: () => [1, 0.2, 0] }), material("velvet", { color: c1 }), "head");
    k.fix(sweep(Array.from({ length: 41 }, (_, i) => [(r + 0.6) * sin((i / 40) * TAU), 7.6, (r + 0.9) * cos((i / 40) * TAU) - 0.8]), 2, 1.9, { steps: 80, segs: 12, round: 0 }), material("fur", { color: c2 }), "head");
    k.fix(ball([18.6, 1, -3], 2.9, { segs: 18, steps: 12 }), material("fur", { color: c2 }), "head");
  },
  pillbox(k, c1, c2, kind, name, look) {
    const G = hatRoom(look), pts = [[0, 1.4, -2], [0, -7 - G + 3.7, -3.4]];
    k.fix(sweep(pts, (v) => (v < 0.5 ? 10.6 : 10.2), undefined, { steps: 18, segs: 36, round: 0.06, across: () => [1, 0, 0] }), material("wool", { color: c1 }), "head");
    k.fix(merge([-1, 1].map((d) => sweep([[0, -3 - G + 3.7, 7.7], [d * 2.4, -3.8 - G + 3.7, 7.5], [d * 4.4, -4.8 - G + 3.7, 6.6]], (v) => 1 - v * 0.7, 0.3, { across: () => [0, 1, 0], segs: 8 }))), material("metal", { color: c2 }), "head");
  },
  ribbon(k, c1, c2, kind, name, look) {
    const tie = TIES[look.hairdo];
    if (tie && look.hairdo !== "Twin tails" && look.hairdo !== "Braids") {
      const [x, y, z] = tie[0];
      k.bow([x, y - 1.5, z - (look.hairdo === "Bun" ? -1 : 4.4)], 8, c1, c2, { dir: PI, bone: "head", tails: 1.1 });
    } else if (tie) for (const [x, y, z] of tie) k.bow([x + Math.sign(x) * (look.hairdo === "Braids" ? 0 : 1.4), y, z + (look.hairdo === "Braids" ? k.extent(65)[1] - 9 : 2.4)], 4.6, c1, c2, { dir: look.hairdo === "Braids" ? 0 : Math.sign(x) * 0.9, bone: look.hairdo === "Braids" ? "chest" : "head", tails: 0.8 });
    else {
      const r = hatRoom(look) - 0.6;
      k.bow([8.4, -1.4 - r * 0.55, 1.6], 7, c1, c2, { bone: "head", tails: 0.45, dir: 0.3, tilt: 0.55 });
    }
  },
  // One round each of her tails; or on her wrist, if she has none.
  scrunchie(k, c1, c2, kind, name, look) {
    const tie = TIES[look.hairdo], puff = (v) => 1.35 + 0.35 * sin(v * TAU * 9), mat = () => material("satin", { color: c1 });
    if (!tie) return ringAt(k, -1, 93, 0.9, puff, c1, "satin");
    const low = look.hairdo === "Braids", r = low ? 1.7 : look.hairdo === "Bun" ? 5.6 : 2.5;
    for (const [x, y, z] of tie) {
      const side = low ? [0, 1, 0] : x ? [Math.sign(x) * 0.9, 0.15, -0.3] : look.hairdo === "Bun" ? [0, -0.5, -0.86] : [0, 0.2, -1]; // which way the tail goes
      const d = new THREE.Vector3(...side).normalize(), u = new THREE.Vector3(...(low ? [1, 0, 0] : [0, 1, 0])).cross(d).normalize(), v = d.clone().cross(u);
      const at = new THREE.Vector3(x, y, z + (low ? k.extent(65)[1] - 11 : 0));
      k.fix(sweep(Array.from({ length: 25 }, (_, i) => at.clone().addScaledVector(u, r * cos((i / 24) * TAU)).addScaledVector(v, r * sin((i / 24) * TAU)).toArray()), puff, undefined, { steps: 72, segs: 10, round: 0 }), mat(), low ? "chest" : "head");
    }
  },
  rosebow(k, c1, c2, kind, name, look) {
    const x = 8.8, y = 4 - hatRoom(look) * 0.8, z = 3.4;
    k.bow([x, y, z], 6, c1, dark(c1, 0.25), { bone: "head", tails: 0.4, dir: 0.3, tilt: 0.5 });
    const petals = [ball([x + 0.6, y, z + 2.6], 1.1, { segs: 10, steps: 8 })];
    for (const [n, far, size, back] of [[3, 0.8, 1.2, 0.3], [5, 1.8, 1.75, 1]]) for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + far;
      petals.push(ball([x + 0.6 + far * cos(a), y + far * sin(a), z + 2.6 - back], [size, size, 0.7], { segs: 12, steps: 8 }));
    }
    k.fix(merge(petals), material("satin", { color: c2 }), "head");
  },
  headband(k, c1, c2, kind, name, look) {
    if (kind === "sweatband") return void dome(k, look, { y1: 9.5, g: 0.5, stuff: "wool", cut: (x, y) => y < 5.4, paint: bands(plain(c1), [6.9, 8.1, c2]), sharp: 12 });
    if (kind === "hairband") return void hairband(k, look, c1);
    const b = headband(k, look, c1);
    if (kind === "startopper") {
      const s = new THREE.Shape();
      for (let i = 0; i < 10; i++) s[i ? "lineTo" : "moveTo"](sin((i * PI) / 5) * (i % 2 ? 2.7 : 6.4), cos((i * PI) / 5) * (i % 2 ? 2.7 : 6.4));
      const g = new THREE.ExtrudeGeometry(s, { depth: 0.8, bevelSize: 0.5, bevelThickness: 0.7, bevelSegments: 2 });
      g.translate(0, SOLE - (12 - b.r - 5.6), -1.4);
      k.fix(g, material("metal", { color: c1, glow: 0.35 }), "head");
    }
  },
  flower(k, c1, c2, kind, name, look) {
    const g = hatRoom(look) + 0.2, x = 11 + g, list = [];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU;
      list.push(ball([x, 8 - 2 * cos(a), 2 + 2 * sin(a)], [0.6, 1.6, 1.6], { segs: 12, steps: 8 }));
    }
    k.fix(merge(list), material("satin", { color: c1 }), "head");
    k.fix(ball([x + 0.5, 8, 2], 0.8), material("satin", { color: 0xf8e060 }), "head");
    k.fix(ball([x - 0.4, 12, 1.2], [0.6, 1.1, 1.1]), material("satin", { color: c2 }), "head");
  },
  tiara(k, c1, c2, kind, name, look) {
    const b = headband(k, look, c1, { w: 0.45, stuff: "metal", z: 3 });
    for (let i = -3; i <= 3; i++) {
      const [x, y] = b.at(i * 0.21), tall = 5.2 - abs(i) * 1.1;
      k.fix(sweep([[x, y + 0.5, 3], [x * 1.02, y - tall, 3.4]], (v) => 0.75 * (1 - v * 0.8), 0.35, { steps: 8, segs: 8, across: () => [1, 0, 0] }), material("metal", { color: c1 }), "head");
      k.fix(ball([x * 1.01, y - (i ? tall : 2.4), 3.5 + (i ? 0 : 0.4)], i ? 0.5 : 1.2), material("glass", { color: i ? 0xffffff : c2 }), "head");
    }
  },
  ears(k, c1, c2, kind, name, look) {
    const S = (pts, w, h, c, stuff = "velvet", across = () => [1, 0, 0]) => k.fix(sweep(pts, w, h, { steps: 20, segs: 14, across }), material(stuff, { color: c }), "head");
    ears(k, look, (s, b) => {
      if (kind === "catears") {
        const [x, y, z] = b.at(s * 0.62), tip = [x + s * 3, y - 9, z];
        S([[x, y + 1, z], [x + s * 1.3, y - 4, z], tip], (v) => 4.4 * (1 - v) ** 0.8 + 0.3, (v) => 1.3 * (1 - v) + 0.2, c1);
        S([[x, y + 0.5, z + 1], [x + s * 1.2, y - 3.6, z + 0.9], [x + s * 2.5, y - 7, z + 0.4]], (v) => 2.9 * (1 - v) ** 0.8 + 0.2, 0.5, c2);
      } else if (kind === "bunnyears") {
        const [x, y, z] = b.at(s * 0.4), bend = s > 0 ? [[x + 3, y - 21, z], [x + 7, y - 24, z + 2.6], [x + 10, y - 19, z + 4]] : [[x - 2.2, y - 16, z], [x - 3.6, y - 27, z - 0.6]];
        S([[x, y + 1, z], [x + s * 0.8, y - 9, z], ...bend], (v) => 1.5 + 1.9 * sin(v * PI) ** 0.8, 0.8, c1);
        S([[x, y - 2, z + 0.7], [x + s * 0.8, y - 9, z + 0.8], ...bend.map(([u, v, w]) => [u, v + 1, w + 0.75])], (v) => 0.6 + 1.3 * sin(v * PI), 0.4, c2);
      } else { // antlers, and little ears under them
        const [x, y, z] = b.at(s * 0.42), a = (v) => 1 - v * 0.45;
        S([[x, y + 1, z], [x + s * 2, y - 6, z], [x + s * 7, y - 11, z], [x + s * 7.6, y - 18, z + 1]], a, undefined, c2);
        S([[x + s * 2, y - 6, z], [x + s * 0.4, y - 10, z + 1], [x - s * 0.4, y - 13.4, z + 1.6]], a, undefined, c2);
        S([[x + s * 6.4, y - 10.4, z], [x + s * 10.4, y - 12, z + 1], [x + s * 12.6, y - 15, z + 1.6]], a, undefined, c2);
        const [u, v, w] = b.at(s * 1.05);
        S([[u, v, w], [u + s * 3.6, v - 1.6, w + 0.4], [u + s * 6.4, v - 0.4, w + 0.6]], (e) => 0.6 + 1.7 * sin(e * PI), 0.7, c1, "fur", () => [0, 1, 0]);
      }
    });
  },
  veil(k, c1, c2, kind, name, look) {
    const G = hatRoom(look), nu = 49, nv = 40, geo = surface(nu, nv, (i, j) => {
      const q = (i / (nu - 1)) * 2 - 1, e = j / (nv - 1), y = -0.6 - (G - 3.7) + e * 118, fall = smooth(0, 0.16, e), w = lerp(5, 15 + e * 9, fall), rip = (0.5 + e * 1.6) * sin(q * 14);
      const back = y < 30 ? skull(max(2, min(y, 24)))[2] + G + 1.4 : max(18, k.extent(clamp(y, 40, 118))[2] + 5);
      return [q * w, y, -lerp(6 + G, back + 2, fall) * sqrt(1 - 0.55 * q * q) + rip * 0.6];
    }, { wrap: false, weights: (i, j, p) => torsoWeights(p[1]), sway: (i, j) => (j / nv) * 0.9 });
    k.skin(geo, material("satin", { color: c1, opacity: 0.5 }), false);
    for (let i = 0; i < 9; i++) k.fix(ball([(i - 4) * 1.5, -2.4 - (G - 3.7) + 0.35 * abs(i - 4), -5.4], 0.85), material("pearl", { color: c2 }), "head");
  },
  // ---- on her face
  glasses(k, c1, c2, kind, name) {
    if (kind === "rednose") return void k.fix(ball([0, 20.7, 12.4], 1.7), material("patent", { color: c1, glow: 0.45 }), "head");
    const o = { round: [3.5, 3.4, 2, 0.24], square: [3.8, 2.9, 4, 0.5], cateye: [3.9, 2.7, 2.6, 0.5], shades: [4.6, 3.9, 2.8, 0.5], hearts_: [4, 3.7, 0, 0.42] }[kind], [w, h, n, th] = o, dark_ = kind === "shades" || kind === "hearts_", y0 = 17.3;
    const metal = kind === "round" ? "metal" : "plastic", rim = [], shape = (a, s) => {
      const c = cos(a), q = sin(a);
      if (n === 0) return [(16 * sin(a) ** 3 * w) / 15, (-(13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a)) * h) / 14];
      const x = Math.sign(c) * abs(c) ** (2 / n) * w, y = Math.sign(q) * abs(q) ** (2 / n) * h;
      return [x, y - (kind === "cateye" ? max(0, x * s) * 0.42 * (y < 0 ? 1.2 : 0.4) : 0)];
    };
    const zAt = (x) => 11.7 - 0.035 * x * x;
    for (const s of [-1, 1]) {
      const pts = Array.from({ length: 41 }, (_, i) => {
        const [x, y] = shape((i / 40) * TAU, s), u = s * 5.2 + x;
        return [u, y0 + y, zAt(u)];
      });
      rim.push(sweep(pts, th, undefined, { steps: 72, segs: 7, round: 0 }));
      const lens = surface(33, 4, (i, j) => {
        const [x, y] = shape((i / 32) * TAU, s), e = j / 3, u = s * 5.2 + x * e;
        return [u, y0 + y * e, zAt(u) + 0.1];
      }, { flip: false });
      k.fix(lens, material("glass", { color: dark_ ? c2 : 0xffffff, opacity: dark_ ? 0.78 : 0.1 }), "head").castShadow = false;
      rim.push(sweep([[s * (5.2 + w), y0 - 0.8, zAt(5.2 + w)], [s * 12.6, y0 - 1, 5], [s * 13, y0 - 0.6, -1], [s * 12.4, y0 + 1.4, -4]], th * 0.8, undefined, { segs: 6, steps: 16 }));
    }
    rim.push(sweep([[-5.2 + w * 0.98, y0 - 0.6, zAt(1.4)], [0, y0 - 1.3, 12.4], [5.2 - w * 0.98, y0 - 0.6, zAt(1.4)]], th * 0.9, undefined, { segs: 6, steps: 12 }));
    k.fix(merge(rim), material(metal, { color: c1 }), "head");
  },
  sleepmask(k, c1, c2, kind, name, look) {
    dome(k, look, { y1: 10, g: 0.35, stuff: "satin", sharp: 14, cut: (x, y, z) => (z > 2 ? y < 1.2 + 0.05 * x * x || y > 9.6 : y < 4.8 || y > 6), paint: (x, y, z) => {
      const u = abs(x) - 5.6, r = hypot(u, (y - 3.6) * 1.1);
      return z > 0 && y > 4 && ((abs(r - 3) < 0.28) || (r > 3 && r < 4.3 && abs(mod(atan2(u, y - 3.6) * 4, 1.6) - 0.8) < 0.2)) ? c2 : c1;
    } });
  },
  // ---- round her neck
  scarf(k, c1, c2, kind, name) {
    const neat = kind === "neckerchief", big = kind === "plaidscarf", p = neat ? scatter(c1, dot(c2, 0.6), 2.4) : big ? plaid(c1, 0x7a1420, c2, 7) : stripes(c1, c2, 9, 4.5), stuff = neat ? "satin" : "knit", m = k.main(p);
    const w = neat ? 1.1 : big ? 3.1 : 2.4, zf = frontAt(k, 3, 44), ring = sweep(Array.from({ length: 25 }, (_, i) => {
      const t = (i / 24) * TAU, c = cos(t);
      return [(neat ? 5.6 : 7.4) * sin(t), (neat ? 36.4 : 36.6) + (c > 0 ? 2 * c : 0), (c > 0 ? 6.6 : 7.4) * c - 0.3];
    }), w * 1.15, w, { steps: 48, segs: 16, round: 0, weights: only("chest") });
    k.dress(ring, 17, 49, sized(1, (x, y, z, s, t) => m(x, atan2(x, z) * 9, z, y * 2, t)), stuff);
    if (neat) k.bow([1.5, 38.6, 7.6], 2.9, c1, dark(c1, 0.12), { tails: 1.1 });
    else for (const [s, y1] of big ? [[1, 82], [-1, 76]] : [[1, 96], [-1, 84]]) {
      const nu = 25, nv = 50, geo = surface(nu, nv, (i, j) => {
        const t = (i / (nu - 1)) * TAU, y = lerp(39, y1, j / (nv - 1)), x = s * lerp(3, big ? 6.4 : 6, smooth(39, 60, y)), W = big ? 4.6 : 3.4;
        return [x + W * cos(t), y, k.extent(y)[1] * sqrt(1 - min(0.8, (abs(x) / (k.extent(y)[0] + 2)) ** 2)) + 1.4 + 0.75 * sin(t)];
      }, { weights: (i, j, q) => torsoWeights(q[1]), sway: (i, j) => 0.55 * (j / nv) });
      k.dress(geo, nu, nv, (x, y, z, S, t) => (y > y1 - 4 && mod(x, 1.1) < 0.4 ? CLEAR : m(x, y, z, x + 20, t)), stuff);
      for (let y = 40; y < y1; y++) { /* it takes room, but only in front */ }
    }
    if (!neat) k.skin(ball([1, 42, zf + 2.4], [3, 2.6, 2.2], { weights: only("chest") }), material(stuff, { color: c1 }));
  },
  necklace(k, c1, c2, kind) {
    if (kind === "choker") return void k.hang({ y0: 32.6, y1: 34.6, ease: 0.35, cling: 0, paint: plain(c1), stuff: "velvet", room: false });
    if (kind === "neckbow") {
      k.hang({ y0: 34, y1: 35.6, ease: 0.4, cling: 0, paint: plain(c1), stuff: "satin", room: false });
      return void k.bow([0, 36, 5.6], 4, c1, c2, { tails: 1 });
    }
    if (kind === "beadropes") {
      const beads = [[], []];
      [[52, 6.6], [60, 7.4], [68, 8.2]].forEach(([low, wide], n) => {
        new THREE.CatmullRomCurve3(k.string(low, wide, 0.8 + n * 0.15, 36.4).map((p) => new THREE.Vector3(...p))).getSpacedPoints(52 + n * 10).forEach((p, i) => beads[i % 4 ? 0 : 1].push(ball([p.x, p.y, p.z], i % 4 ? 0.62 : 0.8, { segs: 8, steps: 6, weights: torsoWeights })));
      });
      return void beads.forEach((list, i) => k.skin(merge(list), material("patent", { color: i ? c2 : c1 })));
    }
    if (kind === "pearlstrand") {
      const pts = new THREE.CatmullRomCurve3(k.string(43, 6.8, 0.9, 36).map((p) => new THREE.Vector3(...p))).getSpacedPoints(44);
      return void k.skin(merge(pts.map((p) => ball([p.x, p.y, p.z], 0.72, { segs: 10, steps: 8, weights: torsoWeights }))), material("pearl", { color: c1 }));
    }
    const low = kind === "locket" ? 56 : 47, pts = k.string(low, 6.8, 0.5, 36.4), z = pts[12][2] + 0.7;
    k.skin(sweep(pts, 0.17, undefined, { steps: 80, segs: 6, round: 0, weights: torsoWeights }), material("metal", { color: c1 }));
    if (kind === "locket") k.skin(ball([0, low + 1.7, z], [1.6, 1.8, 0.6], { weights: torsoWeights }), material("metal", { color: c1 }));
    else {
      const s = new THREE.Shape();
      for (let i = 0; i <= 30; i++) {
        const a = (i / 30) * TAU;
        s[i ? "lineTo" : "moveTo"](0.1 * 16 * sin(a) ** 3, 0.1 * (13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a)));
      }
      const g = new THREE.ExtrudeGeometry(s, { depth: 0.4, bevelSize: 0.2, bevelThickness: 0.2, bevelSegments: 2 });
      g.translate(0, SOLE - low - 1.2, z);
      k.fix(g, material("metal", { color: c2 }), "chest");
    }
  },
  earrings(k, c1, c2, kind) {
    for (const s of [1, -1]) {
      const x = s * 12.4, y = 21, z = -0.6, f = (g, c, stuff) => k.fix(g, material(stuff, { color: c }), "head");
      if (kind === "hoops") f(sweep(Array.from({ length: 21 }, (_, i) => [x + s * 0.3, y + 2.6 - 2.7 * cos((i / 20) * TAU), z + 2.7 * sin((i / 20) * TAU)]), 0.34, undefined, { steps: 36, segs: 8, round: 0 }), c1, "metal");
      else if (kind === "studs") f(ball([x, y, z], 1.05), c1, "pearl");
      else if (kind === "hearts") f(merge([ball([x, y, z - 0.6], [0.6, 0.9, 0.8]), ball([x, y, z + 0.6], [0.6, 0.9, 0.8]), ball([x, y + 0.9, z], [0.5, 0.9, 0.55])]), c1, "patent");
      else if (kind === "cherries") {
        for (const d of [-1, 1]) {
          f(sweep([[x, y, z], [x, y + 1.6, z + d * 0.7], [x, y + 3.2, z + d]], 0.15, undefined, { segs: 5, steps: 8 }), c2, "plastic");
          f(ball([x, y + 4 + d * 0.4, z + d], 1.05), c1, "patent");
        }
      } else {
        f(sweep([[x, y, z], [x, y + 2.6, z]], 0.16, undefined, { segs: 5, steps: 6 }), kind === "stars" ? c2 : c2, "metal");
        if (kind === "stars") f(merge([0, 1, 2, 3, 4].map((i) => ball([x, y + 4 - 0.9 * cos((i / 5) * TAU), z + 0.9 * sin((i / 5) * TAU)], [0.4, 0.62, 0.62], { segs: 8, steps: 6 }))), c1, "metal");
        else f(sweep([[x, y + 2.2, z], [x, y + 4.2, z], [x, y + 6, z]], (v) => 0.3 + 0.95 * v ** 1.4, undefined, { segs: 8, steps: 10 }), c1, "glass");
      }
    }
  },
  wrist(k, c1, c2, kind) {
    if (kind === "mitts") { // (the rest of them is made with her hands)
      k.mitts = { piece: k.piece, c1, c2 };
      return void k.sleeves({ y0: 90.5, y1: 98, ease: 0.6, cling: 0.05, paint: bands(k.main(), [90, 92.4, c2], [95.2, 95.6, dark(c1, 0.4)]), stuff: "leather", tight: true });
    }
    if (kind === "wristband") return void k.sleeves({ y0: 84, y1: 95, sides: [-1], ease: 0.5, cling: 0.05, paint: (x, y) => (mod(y - 84, 4.4) < 2.2 ? c1 : c2), stuff: "knit", tight: true });
    if (kind === "gloves") {
      k.glove = c1;
      return void k.sleeves({ y0: 90, y1: 98, ease: 0.3, paint: bands(plain(c1), [90, 91.2, c2]), stuff: "satin", tight: true });
    }
    if (kind === "bangles") [[88, c1], [90, c2], [91.8, c1], [93.6, c2]].forEach(([d, c], i) => ringAt(k, -1, d, 0.6, 0.42, c, "metal", { tilt: (i % 2 ? 1 : -1) * 0.5 }));
    else {
      const [x, z, w] = k.fig.arm(94), cs = [0xf04a4a, 0xf8a030, 0xf8e040, 0x50c060, 0x4ab0f0, 0x9a60e0];
      for (let i = 0; i < 15; i++) k.fix(ball([-x + (w + 0.6) * sin((i / 15) * TAU), 94, z + (w + 0.6) * cos((i / 15) * TAU)], 0.66, { segs: 8, steps: 6 }), material("patent", { color: k.print || k.dyed ? (i % 2 ? c1 : c2) : cs[i % 6] }), "foreR");
    }
  },
  // ---- to carry
  tote(k, c1, c2) {
    const art = PRINTS.tote("#" + c2.toString(16).padStart(6, "0")), nu = 49, nv = 24, m = k.main(), geo = surface(nu, nv, (i, j) => {
      const a = (i / (nu - 1) - 0.5) * TAU, e = min(1, j / (nv - 5)), shut = j > nv - 5 ? 1 - (j - nv + 5) / 4 : 1, sq = (v) => Math.sign(v) * abs(v) ** 0.35, y = 20 + e * 19;
      return [3 * sq(sin(a)) * shut * (0.75 + 0.25 * e) + 0.6, y, 9 * sq(cos(a)) * shut];
    }, { flip: false });
    // (the picture is on the outside of it)
    const bagz = k.baked(geo, nu, nv, (x, y, z, s, t) => (x > 1.2 ? art(-z, y - 30, m(x, y, z, s, t)) : m(x, y, z, s, t)), "cotton");
    k.hold(geo, bagz, 1);
    for (const x of [-1.6, 2.6]) k.hold(sweep([[x + 0.3, 21, 5], [x * 0.4 + 0.4, 12, 3], [0.2, 8.4, 0], [x * 0.4 + 0.4, 12, -3], [x + 0.3, 21, -5]], 0.8, 0.25, { steps: 30, segs: 8, across: () => [0, 0.4, 1], round: 0 }), material("cotton", { color: dark(c1, 0.1) }), 1);
  },
  cross(k, c1, c2) {
    const x0 = max(k.extent(98)[0], k.extent(104)[0]) + 2.4, pts = [];
    for (let i = 0; i <= 40; i++) { // a chain from her right shoulder to her left hip, and back behind her
      const t = (i / 40) * TAU, y = lerp(41.5, 92, (1 - cos(t)) / 2), across = lerp(-9.5, x0 - 1.6, ((1 - cos(t)) / 2) ** 1.25), front = sin(t) > 0, e = k.extent(y), q = sqrt(max(0, 1 - (across / (e[0] + 0.8)) ** 2));
      pts.push([across, y, front ? max(frontAt(k, across, y - 2), frontAt(k, across, y), frontAt(k, across, y + 2)) + 0.6 : -e[2] * q - 0.8]);
    }
    k.skin(sweep(pts, 0.42, 0.3, { steps: 90, segs: 6, round: 0, weights: torsoWeights }), material("metal", { color: c2 }));
    const nu = 41, nv = 20, geo = surface(nu, nv, (i, j) => {
      const a = (i / (nu - 1) - 0.5) * TAU, e = j / (nv - 1), p = sin(e * PI) ** 0.22, sq = (v) => Math.sign(v) * abs(v) ** 0.45;
      return [x0 + 1.9 * sq(sin(a)) * p, 92 + e * 11, 6.4 * sq(cos(a)) * p];
    }, { weights: only("hips"), flip: false });
    k.dress(geo, nu, nv, (x, y, z) => (abs(mod(z + y, 2.4) - 1.2) < 0.13 || abs(mod(z - y, 2.4) - 1.2) < 0.13 ? dark(c1, 0.22) : c1), "leather", { sharp: 12 });
    k.fix(ball([x0 + 2, 97, 0], [0.5, 0.8, 1.3]), material("metal", { color: c2 }), "hips");
  },
  backpack(k, c1, c2) {
    const zb = max(k.extent(50)[2], k.extent(60)[2]) + 5.6, nu = 49, nv = 24, geo = surface(nu, nv, (i, j) => {
      const a = (i / (nu - 1) - 0.5) * TAU, e = j / (nv - 1), p = sin(clamp(e, 0.02, 0.98) * PI) ** 0.25, sq = (v) => Math.sign(v) * abs(v) ** 0.6;
      return [9.4 * sq(sin(a)) * p, 47 + e * 25, -zb + 5 * sq(cos(a)) * p];
    }, { weights: only("chest"), flip: false }), m = k.main();
    k.dress(geo, nu, nv, over(m, (x, y, z) => (z < -zb && ((abs(y - 60) < 0.4 && abs(x) < 6.6) || (y > 60 && abs(abs(x) - 6.6) < 0.35 && y < 70)) ? c2 : abs(y - 52) < 0.35 ? c2 : null)), "cotton");
    for (const s of [1, -1]) k.skin(sweep([[s * 7, 47.5, -zb + 4], [s * 8.4, 40.6, -3], [s * 9, 43, frontAt(k, 9, 44) * 0.7 + 2.4], [s * 9.4, 52, frontAt(k, 9.4, 53) + 1.4], [s * 11.5, 56, frontAt(k, 11.5, 56) + 1], [s * k.extent(59)[0] * 0.94, 59, k.extent(59)[1] * 0.42], [s * (k.extent(61)[0] + 0.5), 61, -2], [s * k.extent(63)[0] * 0.7, 64, -k.extent(63)[2] * 0.8]], 1.15, 0.4, { steps: 44, segs: 8, round: 0, across: () => [1, 0, 0], weights: only("chest") }), material("cotton", { color: dark(c1, 0.12) }));
    k.holdsHair = zb + 5;
  },
  clutch(k, c1, c2) {
    const geo = sweep([[0.4, 6.5, -7], [0.4, 6.5, 0], [0.4, 6.5, 7]], 4.4, 1.3, { steps: 16, segs: 20, round: 0.12, across: () => [0, 1, 0] });
    k.hold(geo, material("satin", { color: c1 }), 1);
    k.hold(ball([1.9, 3.6, 0], [0.6, 0.8, 1.2]), material("metal", { color: c2 }), 1);
  },
  flightbag(k, c1, c2) {
    const nu = 49, nv = 24, geo = surface(nu, nv, (i, j) => {
      const a = (i / (nu - 1) - 0.5) * TAU, e = j / (nv - 1), p = sin(clamp(e, 0.02, 0.98) * PI) ** 0.2, sq = (v) => Math.sign(v) * abs(v) ** 0.4;
      return [3.8 * sq(sin(a)) * p + 0.8, 18 + e * 14, 10.4 * sq(cos(a)) * p];
    }, { flip: false }), wing = (z, y) => abs(z) < 6 && abs(y - 25 + abs(z) * 0.28) < 1.5 - abs(z) * 0.2;
    k.hold(geo, k.baked(geo, nu, nv, (x, y, z) => ((abs(x - 0.8) > 2 && (wing(z, y) || hypot(z, y - 25.4) < 1.5)) || abs(y - 20.4) < 0.4 ? c2 : c1), "leather"), 1);
    for (const x of [-1.2, 2]) k.hold(sweep([[x, 19, 5], [x * 0.5, 11, 3.4], [0.2, 8.4, 0], [x * 0.5, 11, -3.4], [x, 19, -5]], 0.6, 0.3, { steps: 26, segs: 8, round: 0, across: () => [0, 0.4, 1] }), material("leather", { color: c2 }), 1);
  },
  umbrella(k, c1, c2, kind) {
    const clear = kind === "bubble", R = clear ? 27 : 36, H = clear ? 25 : 15, top = -90, m = k.main(), nu = 97, nv = 22, geo = surface(nu, nv, (i, j) => {
      const t = (i / (nu - 1) - 0.5) * TAU, e = (j / (nv - 1)) * (clear ? 1.45 : 1.25), rib = abs(sin(t * 4)), r = (R * sin(e)) / sin(clear ? 1.45 : 1.25);
      return [r * sin(t) * (1 - 0.05 * rib * sin(e)), top + (H * (1 - cos(e))) / (1 - cos(clear ? 1.45 : 1.25)) - 1.6 * rib * sin(e) ** 3, r * cos(t) * (1 - 0.05 * rib * sin(e))];
    }, { flip: false });
    k.lean = [0.24, 0.05];
    if (clear) {
      k.hold(geo, material("glass", { color: c1, opacity: 0.26 }), 1).castShadow = false;
      k.hold(sweep(Array.from({ length: 41 }, (_, i) => [R * sin((i / 40) * TAU), top + H, R * cos((i / 40) * TAU)]), 0.7, undefined, { steps: 90, segs: 8, round: 0 }), material("plastic", { color: c2 }), 1);
    } else k.hold(geo, k.baked(geo, nu, nv, m, "satin"), 1);
    k.hold(merge([sweep([[0, top - 4, 0], [0, 8, 0]], 0.5, undefined, { steps: 8, segs: 8 }), sweep([[0, 7, 0], [0, 12, 0], [0.4, 15, 1.4], [0, 14.6, 4], [0, 12.6, 4.6]], 0.95, undefined, { steps: 20, segs: 10 })]), material("plastic", { color: c2 }), 1);
  },
  // It hangs from its handle, pointing at the ground.
  chainsaw(k, c1, c2) {
    const X = 2.6, black = 0x2a2630, flat = (shape, depth, bevel, x) => { // a shape [forward, down], so thick, facing sideways
      const g = new THREE.ExtrudeGeometry(shape, { depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 16 });
      g.translate(0, 0, -depth / 2);
      g.rotateY(-PI / 2);
      g.translate(x, SOLE, 0);
      return g;
    };
    const slab = (w, y0, y1, r) => { // rounded at the bottom
      const s = new THREE.Shape();
      s.moveTo(-w, -y0);
      s.lineTo(w, -y0);
      s.lineTo(w, -y1 + r);
      s.absellipse(0, -y1 + r, w, r, 0, -PI, true);
      s.lineTo(-w, -y0);
      return s;
    };
    const heart = (path, y, r) => {
      for (let i = 0; i <= 28; i++) {
        const a = (i / 28) * TAU;
        path[i ? "lineTo" : "moveTo"]((r * 16 * sin(a) ** 3) / 16, -y + (r * (13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a))) / 16);
      }
      return path;
    };
    const hold = (g, stuff, color) => k.hold(g, material(stuff, { color }), 1), end = 58, bar = slab(3.7, 12, end, 3.7);
    k.lean = [0.05, -0.14];
    for (let y = 21; y < end - 3; y += 7) bar.holes.push(heart(new THREE.Path(), y, 2));
    hold(flat(bar, 0.5, 0.15, X), "metal", 0xe4dce4);
    // the chain round it, and its teeth
    const edge = [];
    for (let y = 15; y < end - 3.7; y += 1.9) edge.push([3.9, y, 0]);
    for (let i = 0; i <= 6; i++) edge.push([3.9 * cos((i / 6) * PI), end - 3.7 + 3.9 * sin((i / 6) * PI), (i / 6) * PI]);
    for (let y = end - 5.6; y > 15; y -= 1.9) edge.push([-3.9, y, PI]);
    hold(sweep(edge.map(([z, y]) => [X, y, z]), 0.42, 0.6, { steps: 120, segs: 6, round: 0, across: () => [1, 0, 0] }), "metal", black);
    hold(merge(edge.map(([z, y, a]) => sweep([[X, y, z], [X, y + 0.9 * sin(a) + 0.3 * cos(a), z + 0.9 * cos(a)]], (v) => 0.6 * (1 - v * 0.7), 0.35, { steps: 4, segs: 6, across: () => [0, cos(a), -sin(a)] }))), "metal", 0xb0aeb8);
    // the motor, a heart on each side of it, and the handles
    hold(flat(slab(6, 3.4, 17, 4), 4.6, 0.9, X), "patent", c1);
    hold(flat(heart(new THREE.Shape(), 10, 3), 6.8, 0.2, X), "patent", c2);
    hold(sweep([[X, 5, -4.6], [X * 0.6, 1, -4.4], [0.3, -0.4, -2], [0.2, -0.4, 2], [X * 0.6, 1, 4.4], [X, 5, 4.6]], 1, undefined, { steps: 30, segs: 10 }), "rubber", c2);
    hold(sweep([[X + 2, 12, 4.4], [X + 5.6, 11, 5.6], [X + 5.6, 11, 9], [X, 11, 9.4], [X - 2, 12, 6]], 0.7, undefined, { steps: 30, segs: 8 }), "rubber", black);
  },
  bouquet(k, c1, c2) {
    const fl = [];
    for (let i = 0; i < 17; i++) {
      const a = i * 2.4, r = 1.55 * sqrt(i), x = r * cos(a), z = r * sin(a) * 0.85, y = -11.6 + r * r * 0.09;
      fl.push([[x, y, z], i % 3 ? c1 : c2]);
    }
    for (const [[x, y, z], c] of fl) {
      k.hold(merge([ball([x, y, z], [1.9, 1.7, 1.9], { segs: 10, steps: 8 }), ...[0, 1, 2, 3].map((q) => ball([x + 1.1 * cos(q * 1.57), y - 0.7, z + 1.1 * sin(q * 1.57)], [1.1, 1.2, 1.1], { segs: 8, steps: 6 }))]), material("satin", { color: c }), 1);
    }
    k.hold(sweep([[0, -10, 0], [0, -5, 0], [0, 9, 0]], (v) => lerp(6.4, 1.3, min(1, v * 2.6) ** 0.7), undefined, { steps: 16, segs: 14, round: 0.1 }), material("cotton", { color: 0x4a8a4a }), 1);
    const bow = [-1, 1].map((d) => sweep([[0, 0, 2], [d * 2, -1, 3], [d * 4, 0, 2.4]], (v) => 0.4 + 1.2 * sin(v * 3), 0.3, { segs: 8 }));
    bow.push(...[-1, 1].map((d) => sweep([[0, 0, 2.2], [d * 1.4, 7, 3], [d * 2, 14, 2.6]], 0.7, 0.12, { segs: 6, across: () => [1, 0, 0] })));
    k.hold(merge(bow), material("satin", { color: c2 }), 1);
  },
};
function furHem(k, y, c, n, amp) {
  const [a, f, b] = k.extent(y - 1), fold = gathers(80, n, amp);
  k.skin(sweep(Array.from({ length: 97 }, (_, i) => {
    const t = (i / 96) * TAU, q = cos(t), w = fold(t > PI ? t - TAU : t, y) - amp;
    return k.drape([(a + w) * sin(t), y - 0.5, ((q > 0 ? f : b) + w) * q]);
  }), 1.9, 2.1, { steps: 150, segs: 9, round: 0, weights: (y, v, p) => k.skirtWeights(p.x, y, p.z), sway: () => 1 }), material("fur", { color: c }));
}
// The things several names share
const SAME = { plaintee: "tee", printtee: "tee", croptee: "tee", crophoodie: "hoodie", croptank: "tank", camitop: "tank", blazer: "jacket", shorts: "jeans", trench: "coat", woolcoat: "coat", bathrobe: "coat", pjshorts: "trousers", pjlegs: "trousers", slacks: "trousers", track: "trousers", cargo: "trousers",
  pleated: "skirt", mini: "skirt", pencil: "skirt", long: "skirt", skater: "skirt", bowskirt: "skirt", ruffleskirt: "skirt", santaskirt: "skirt", cheerskirt: "skirt", tierskirt: "skirt", longwarmer: "warmers", overknee: "tights", haltersuit: "onepiece", sports: "bra", bralette: "bra", boyshorts: "briefs", lbd: "slip", strawhat: "hat", floppyhat: "hat", buckethat: "hat", sweatband: "headband", hairband: "headband", startopper: "headband", catears: "ears", bunnyears: "ears", antlers: "ears",
  round: "glasses", square: "glasses", cateye: "glasses", shades: "glasses", hearts_: "glasses", rednose: "glasses", knitscarf: "scarf", plaidscarf: "scarf", neckerchief: "scarf", choker: "necklace", neckbow: "necklace", pearlstrand: "necklace", beadropes: "necklace", locket: "necklace", heart: "necklace",
  hoops: "earrings", studs: "earrings", drops: "earrings", stars: "earrings", cherries: "earrings", hearts: "earrings", beads: "wrist", bangles: "wrist", gloves: "wrist", mitts: "wrist", wristband: "wrist", bubble: "umbrella" };
for (const s of Object.keys(HEEL)) SAME[s] = "shoes";
CUTS.shoes = shoes;

// --------------------------------------------------------------------------
// The catalogue
// --------------------------------------------------------------------------
// key; what it is; its styles (c cute, k cool, e elegant, s sporty, a casual,
// b bold, o boyish, p cosplay); its two colours; its cut; how stylish it is
// (0 to 4); and what it would cost new, in dollars, in 2026.
const TAGS = { c: "cute", k: "cool", e: "elegant", s: "sporty", a: "casual", b: "bold", o: "boyish", p: "cosplay" };
const CATALOGUE = `
top
t_tee|your old grey T-shirt (it says FRAG MASTER)|ao|8a8a96 f0f0f0|tee|0|28
t_hoodie|your old Raid Night hoodie|ao|3a3a5a e0c040|hoodie|0|60
t_tee_white|plain white T-shirt|ak|f8f8f8 e0e0e6|plaintee|1|20
t_tee_bunny|white T-shirt with a little pink bunny|ca|f8f8f8 f890b8|printtee|1|28
t_tee_berry|pink T-shirt with a big strawberry on it|ca|f8c0d4 e0303a|printtee|1|28
t_tee_cat|lilac T-shirt, a sleepy cat on the pocket|ca|c8b0f0 3a3048|printtee|1|28
t_tee_sakura|mint baby tee, cherry blossoms on the sleeves|c|bcecd8 ff9cc0|printtee|2|30
t_croptee|cropped white T-shirt with a red heart|ca|f8f8f8 e0304a|croptee|2|26
t_stripe|navy-and-white striped top|ae|f4f4f4 2a3a6a|stripe|1|38
t_blouse|white blouse with puffed sleeves|ce|fafafa f0c0d0|blouse|2|55
t_blouse_white|plain white blouse, crisply ironed|ea|fbfbf9 f1f1ee|blouse|1|50
t_silk|emerald silk blouse|ek|2a9a6a 8af0c0|silk|3|130
t_tank|red track tank top|s|d83a3a f4f4f4|tank|1|30
t_crop_white|white ribbed crop top|ak|f4f4f0 d8d8d0|croptank|1|28
t_hitomi|Hitomi's cropped white top, piped in purple|ksa|eef1f5 a02cb4|croptank|2|34
t_cami|pink camisole top|ca|f8b0c8 fde8f0|camitop|1|28
t_crop_hoodie|lilac cropped hoodie|ac|c8a8f0 ffffff|crophoodie|2|48
t_offshoulder|black off-shoulder top|bk|22202a 4a4a5a|offshoulder|3|35
t_turtle|yellow ribbed turtleneck, three-quarter sleeves|ac|f2d24a d8b42c|turtleneck|2|45
t_scoop|burgundy fine-knit top, a deep scoop neck piped in white|ab|861c38 ece6ee|scoopknit|2|42
t_ugly|ugly Christmas sweater: a reindeer, fairy lights, and far too much else|ac|c01f30 1f7a45|uglysweater|2|45
t_santa|red velvet Santa top, edged in fur|cbp|c8102e fbf8f4|santatop|2|45
t_knights|San Romero Knights cheer top, tied at the shoulders|ps|2c40c0 f8dc30|cheertop|2|45
t_lacy|magenta tee with a black lace collar, off one shoulder|pb|c8309c 2a2030|lacytee|2|38
dress
d_sundress|yellow sundress|c|f8d850 ffffff|sundress|2|70
d_shirt|navy shirt dress|ea|2a3a6a f4f4f4|shirtdress|2|85
d_floral|floral wrap dress|ce|f4a0b0 fff4a0|floral|2|95
d_runway|Petal Boutique's spring runway dress, white with cherry blossoms|ec|faf6f2 ffa8c4|floral|4|420
d_black|little black dress|eb|1e1a22 5a4a62|lbd|3|120
d_red|red satin slip dress|be|c8102e f04a5a|lbd|3|110
d_lolita|frilly lavender dress|c|c8a8f0 ffffff|frilly|3|180
d_maid|maid uniform (Ribbon Café's)|c|2a2230 ffffff|maid|2|95
d_alice|pink-and-blue Alice dress, with an apron|cp|f8b4ca 6cb4ec|alice|3|160
d_princess|Princess Seren's Moonveil gown (Starfall Online)|pe|a8c8f8 f0c840|gown|3|380
d_magical|Pastel Comet magical-girl dress|pc|f878b0 ffffff|magical|2|190
d_yukata_navy|Mika's old yukata: navy, with white morning glories and a red obi|ec|24305a d83a4a|yukata|3|130
d_yukata_pink|pink yukata with goldfish, yellow obi|c|f8b0c4 f0c838|yukata|3|120
d_reindeer|little brown reindeer dress, with cream fur, a bell, and a tail|cp|8a5a3a f8f0e2|reindeer|2|65
d_tree|Christmas-tree dress in three tiers, hung with baubles and tinsel|cbp|1f7a45 f0c040|treedress|2|70
d_wedding|ivory satin wedding dress, lace sleeves, a bow behind and a train|e|fbf6ec e6d8c4|wedding|3|1800
bottom
s_jeans|your old jeans, belted tight|ao|3a5a8a 8a5a2a|jeans|0|70
s_skinny|dark indigo skinny jeans|ak|1c2850 1c2850|jeans|2|70
s_hitomi|Hitomi's jeans, faded and worn through, with a studded belt|ksa|22384e ccd0d8|jeans|3|120
s_shorts|denim shorts|as|5a7ab0 f4f4f4|shorts|1|45
s_ripped_shorts|faded denim shorts, high-waisted, ripped and frayed|ab|9db4cc f2f1ec|shorts|2|55
s_white|white slacks|e|f4f4f0 d0d0c8|slacks|2|75
s_black|black slacks|ek|26242c 4a4a52|slacks|2|75
s_track|track pants with a white stripe|s|2a3a8a f4f4f4|track|1|55
s_cargo|baggy olive cargo pants, pockets full of gadgets|ksa|7c8450 5a3a24|cargo|2|65
s_pleated|red plaid pleated skirt|c|c83a3a 2a2a3a|pleated|2|48
s_plaid_mini|yellow plaid pleated mini (matches the blazer)|cb|f0c830 2a2a2a|pleated|2|50
s_plaid_blue|blue tartan pleated mini|cb|2c5cc4 2a2a2a|pleated|2|48
s_micro_pleat|white pleated tennis skirt|sc|f8f8f8 c8c8d8|pleated|2|50
s_mini|pink mini skirt|cb|f070a0 ffd0e0|mini|2|40
s_micro_denim|denim mini skirt|ab|5a7ab0 c8d8f0|mini|1|45
s_leather|black faux-leather skirt|kb|1a1a1e 5a5a66|mini|3|60
s_airline|sky-blue pencil skirt|ep|7ca6d4 6288b6|pencil|2|60
s_long|long flowing skirt, sea green|e|4aa0a0 a0e0d8|long|3|65
s_skater_heart|red skater skirt with a white heart|ca|e0304a f8f8f8|skater|2|42
s_grid|black-and-white grid-knit skater skirt|ca|1c1a20 f4f2f2|skater|2|50
s_bow|pink flared skirt with a big bow at the waist|c|f8a0c0 e03a6a|bowskirt|2|48
s_ruffle|white cotton skirt in two ruffled tiers|ca|fbfafc dcd8e6|ruffleskirt|2|52
s_santa|red velvet Santa skirt, with a black belt and fur at the hem|cp|c8102e fbf8f4|santaskirt|2|35
s_knights|blue cheer skirt with red pleats and a red belt|ps|2c40c0 d8283c|cheerskirt|2|45
s_tiers|ruffled grey skirt in three tiers, wide teal belt|pk|b4a8c0 1f5a66|tierskirt|3|65
outer
o_denim|denim jacket|ka|4a6aa0 d8b070|jacket|2|90
o_cardigan|cream cardigan|c|f0e4c8 a08050|jacket|2|65
o_plaid|yellow plaid blazer|eb|f0c830 2a2a2a|blazer|3|110
o_leather|black leather biker jacket|bk|2c2a34 d0d0d8|jacket|3|280
o_varsity|navy varsity jacket, cream sleeves, a star on the back|sa|2a3a6a f4ecd8|jacket|2|110
o_beach|big striped shirt, worn open (a beach cover-up)|ak|fbfbf8 a0c8ec|jacket|1|45
o_airline|sky-blue 1960s stewardess jacket, with gold wings|ep|7ca6d4 f0c850|airjacket|2|110
o_trench|belted trench coat|ek|d8bc8c 6a4a2c|trench|3|180
o_wool|red wool winter coat with a fluffy white collar|ce|c0283a fbf7f0|woolcoat|3|240
night
z_long|long white cotton nightgown, frilled to the chin|ec|faf7f2 a8c0e8|nightgown|2|75
z_shirt|enormous old T-shirt, with the moon asleep on it|ac|7a88c0 f8e080|pjtee|0|25
z_bear|bear onesie (the hood has ears)|ca|b08058 f4d8b8|onesie|1|60
z_stripe|blue-and-white striped pyjama jacket|ae|f8f8fa 88aee0|pjshirt|1|40
z_tartan|red tartan flannel pyjama jacket|ac|c83038 24305a|pjshirt|1|40
z_shortie|emerald satin shortie pyjama jacket, piped|ek|1f7a5c f4ecd8|pjshirt|2|45
z_moon|lilac pyjama top, with the moon asleep on it|ca|dccdf6 f8d860|pjtee|1|35
z_stripe_legs|blue-and-white striped pyjama trousers|ae|f8f8fa 88aee0|pjlegs|1|35
z_tartan_legs|red tartan flannel pyjama trousers|ac|c83038 24305a|pjlegs|1|35
z_shortie_legs|emerald satin pyjama shorts, piped|ek|1f7a5c f4ecd8|pjshorts|2|30
z_moon_legs|starry violet pyjama trousers|ca|6a52a8 f8e080|pjlegs|1|32
z_robe|fluffy pink dressing gown|ca|f6b8cc fdf4f4|bathrobe|1|55
z_bunny|bunny slippers|ca|f8f4f2 f490b4|bunnyslipper|1|28
z_mules|satin mules with a puff of swansdown|ebc|f0a0bc fdf2f4|mule|2|55
z_mask|satin sleep mask, with eyelashes|ce|4a3a78 f4d8e8|sleepmask|1|18
under
b_white|plain white bra||f8f8f8 e0e0e8|bra|0|35
b_stripes|blue-and-white striped bra (it matches the knickers)|c|f8f8f8 6aa0e8|bra|0|35
b_pink|pink bra with a paler edge|c|f8b0c8 fff0f6|bra|0|42
b_sports|grey sports bra|s|9a9aa8 6a6a78|sports|0|45
b_bralette|lavender bralette|e|c8a8f0 f4ecff|bralette|0|32
b_kitty|pink bra, a little Mochi-Neko kitten on each cup|c|f498bc ffffff|bra|0|38
b_lace_white|white lace bra, lined|e|fbf8f4 d0bfae|bra|0|48
b_black|black lace bra, lined|b|1e1a22 6a5874|bra|0|48
b_leopard|leopard-print bra|b|d8a050 3a2414|bra|0|42
b_corset|red satin corset, laced up the back|be|c01830 3a0812|corset|0|110
c_cami|white cotton camisole||f8f8f4 e8e8e0|camisole|0|25
c_silk|champagne silk camisole||f0dcc0 fff4e4|camisole|0|85
p_white|white cotton briefs||f8f8f8 e0e0e8|briefs|0|10
p_bow|pink briefs with a tiny bow|c|f8b0c8 e04a7a|briefs|0|12
p_stripes|blue-and-white striped knickers|c|f8f8f8 6aa0e8|briefs|0|12
p_boyshorts|grey boyshorts|s|9a9aa8 7a7a88|boyshorts|0|14
p_kitty|pink knickers with a big Mochi-Neko kitten on the front|c|f498bc ffffff|briefs|0|14
p_lace_white|white lace knickers, lined|e|fbf8f4 d0bfae|briefs|0|18
p_lace_black|black lace knickers, lined|b|1e1a22 6a5874|briefs|0|18
p_lace_lav|lavender lace knickers, lined|e|c8a8f0 f4ecff|briefs|0|18
p_leopard|leopard-print knickers|b|d8a050 3a2414|briefs|0|14
p_velvet|red velvet knickers (they match the corset)|b|b01028 e8506a|briefs|0|20
p_period|period knickers (black, very sensible)||2a2a32 4a4a56|briefs|0|28
swim
w_navy|navy one-piece, white piping, low at the back|se|26356e f8f8f8|onepiece|2|80
w_red|red halter one-piece, ruched, like a 1950s film star|be|d01c34 f8f4f0|haltersuit|3|95
w_polka|yellow polka-dot bikini, just like in the song|cb|f8cc18 ffffff|bikini|2|60
w_frill|mint striped halter bikini, a purple bow and scalloped frills|cb|6adcc8 5a3cb4|frillbikini|3|75
w_rings|white string bikini, stripes of aqua, yellow and pink, white rings|bs|fbfbfb 30d8bc|ringbikini|2|65
legs
l_black|opaque black tights|ek|26222c 3a3440|tights|1|16
l_white|white tights|c|f4f2f0 ffffff|tights|1|16
l_sheer|sheer black tights|eb|2a2228 000000|tights|1|14
l_striped|black-and-grey striped tights|kbp|26222c 8c8898|tights|1|18
l_candy|candy-cane tights, red and white|cp|fbf8f4 c8102e|tights|2|18
l_overknee|white over-the-knee socks|csp|f8f6f4 dcd8e0|overknee|1|16
l_overknee_black|black over-the-knee socks|cb|1e1c22 38363e|overknee|2|16
m_red|slouchy red leg warmers|sp|d0243a 8a1426|warmers|1|20
m_purple|long purple leg warmers, buttons up the side|kcp|7a52c8 2a2036|longwarmer|1|24
shoes
x_sneakers|your old sneakers, two sizes too big|ao|e8e8ec 3a6ad0|sneakers|0|75
x_canvas|white canvas sneakers, pink laces|as|f8f8f8 f070a0|sneakers|1|60
x_runners|proper running shoes, red and white|s|e8303a f8f8f8|sneakers|2|140
x_trainers|white trainers with a red stripe|sp|f8f8f8 c8203a|sneakers|1|65
x_hightops|black canvas high-tops|ka|1e1c24 f4f4f4|hightops|2|70
x_maryjane|black Mary Janes, with white socks|ce|1e1a22 f8f8f8|maryjane|2|80
x_maryjane_red|red patent Mary Janes, frilly socks|c|d02a3a fff0f4|maryjane|2|85
x_pumps|black court heels|e|1e1a22 5a4a52|pumps|2|95
x_satin|ivory satin court shoes|e|f8f0e2 dccdb8|pumps|2|130
x_stiletto|red stilettos (you can barely walk)|be|c81a2a 2a0a10|stiletto|3|110
x_strappy|gold strappy sandals, with heels|ec|e8c040 b08a20|strappy|2|90
x_platform|pink platform heels|bc|f070a0 f8f8f8|platform|2|95
x_wedge|rope-soled wedges, tied round the ankle|ce|e05a78 dcb878|wedge|2|80
x_ankleboot|pink ankle boots with a bow|cb|e87aa8 ffffff|ankleboot|2|100
x_kneeboot|brown knee-high boots|ke|6a3a22 8a5a3a|kneeboot|3|170
x_fluffy|fluffy white boots|c|f4f0ec ffffff|fluffy|2|90
x_rainboot|shiny yellow rain boots|ca|f8cc38 f8f4e8|rainboot|1|65
x_sandal|flat tan leather sandals|ak|b4753e f0c84c|sandal|1|60
x_flipflop|coral flip-flops|as|f8705c 2fa8a8|flipflop|0|20
hair
h_ribbon|big red ribbon|c|e03a4a ff8a9a|ribbon|1|14
h_bow|pink satin hair bow|c|f890b8 e03a6a|ribbon|1|14
h_rosebow|grey bow with a green rose on it|kp|a094ac 38a860|rosebow|1|16
h_headband|black velvet headband|e|26222c 5a5a66|headband|1|15
h_hitomi|Hitomi's coral hairband|ksc|f0647c f8a0ac|hairband|1|12
h_sweatband|white terry sweatband with a red stripe|s|f4f4f0 e8303a|sweatband|1|10
h_scrunchie_pink|pink satin scrunchies|csp|f880b0 fcc0d8|scrunchie|1|8
h_flower|cherry-blossom hairpin|ce|ffc0d8 ffffff|flower|2|16
h_straw|wide straw sun hat with a red ribbon|ca|eccf8a d8344c|strawhat|1|40
h_floppy|big floppy white sun hat|ek|fbf7ee 26356e|floppyhat|2|38
h_bucket|pink gingham bucket hat|ca|f8b4cc fdeef4|buckethat|1|28
h_cap|baseball cap, backwards|so|2a6ad0 f4f4f4|cap|1|28
h_toque|red-and-white toque with a pompom, striped|ca|d02a3c f8f6f2|toque|1|28
h_airline|sky-blue pillbox hat, with gold wings|ep|7ca6d4 f0c850|pillbox|2|40
h_tiara|Princess Seren's star tiara|pe|f0c840 8ad0f8|tiara|1|45
h_catears|cat-ear headband|pc|2a2230 f8a8c8|catears|1|15
h_bunnyears|bunny-ear headband|cbp|2a2632 f4a8bc|bunnyears|1|16
h_antlers|reindeer antlers on a headband, with little ears|cp|c8a070 8a5a3a|antlers|2|16
h_santa|red velvet Santa hat, with a fur edge and a pompom|cp|c8102e fbf8f4|santahat|2|18
h_treestar|gold star off the top of the tree, on a headband|cp|f6c02c fff4c0|startopper|2|14
h_veil|tulle veil on a pearl comb|e|f4f2fa fffaf0|veil|2|140
extras
v_round|round gold wire-rimmed glasses|ca|c89a30 ffffff|round|1|120
v_black|big black-framed glasses|ko|24222c ffffff|square|1|120
v_cateye|red cat-eye glasses|eb|c02038 f8e8b0|cateye|2|130
v_shades|enormous film-star sunglasses|ek|24222c 4a3a40|shades|2|45
v_hearts|heart-shaped sunglasses|cb|e02848 f07890|hearts_|1|18
v_rudolph|Rudolph's shiny red nose (it clips on)|cp|e01c2c ffffff|rednose|2|6
n_knit|long striped woolly scarf|ac|3f9a8a f6ead0|knitscarf|1|35
n_plaid|huge red plaid scarf, like a blanket|ka|b82a38 f4ecd8|plaidscarf|2|45
n_silk|red silk neckerchief with white spots|ce|d02a3c ffffff|neckerchief|2|40
g_tote|Mika's old canvas tote (it says I ♥ NY; she has never been)|a|e8dcc0 d03a5a|tote|0|20
g_cross|little pink quilted crossbody bag|c|f8a8c8 f0c840|cross|1|65
g_backpack|lilac mini backpack|ca|c8a8f0 f4f4f4|backpack|1|48
g_clutch|black clutch with a gold clasp|e|1e1c22 e0c050|clutch|2|45
g_airline|airline flight bag, with wings on the side|ekp|3068b0 f8f8f8|flightbag|1|50
g_umbrella|big red umbrella, up|ce|d8344c 7a4a2a|umbrella|2|30
g_bubble|see-through bubble umbrella, with a pink edge|ck|d4e8f4 f078a8|bubble|2|28
g_bouquet|bouquet of pink and cream roses, tied with a ribbon|ec|f49ab4 fbf2e0|bouquet|2|150
g_chainsaw|pink chainsaw with hearts cut in it (a prop!)|pb|e87aa4 d02438|chainsaw|1|45
jewels
j_heart|silver heart necklace|c|e0e4f0 ff7aa0|heart|1|55
j_locket|gold locket on a long chain (it's empty, so far)|ec|e8b840 fff2c0|locket|2|85
j_pearlstrand|a single strand of pearls (real-ish)|e|fff8f0 d8ccc0|pearlstrand|2|60
j_choker|black velvet choker|kb|1a1a1e c8c8d0|choker|1|15
j_bow|pink satin bow, tied round your neck|c|f890b8 e03a6a|neckbow|1|14
j_ropes|long strings of beads, lots of them|bkp|4a5a34 e8b83c|beadropes|1|22
j_pearls|pearl earrings (clip-on: you are not ready)|e|fff8f0 e0d8d0|studs|2|30
e_hoops|big gold hoops|bk|f0c840 b88a20|hoops|2|28
e_drops|crystal drop earrings|e|c8ecff e0e4f0|drops|2|35
e_ruby|ruby-red drop earrings (glass; nobody needs to know)|b|d0102a f0c840|drops|2|25
e_stars|dangly star earrings|cb|f8e040 c8c8d0|stars|1|24
e_cherries|cherry earrings, slightly silly|ca|e0303a 4aa040|cherries|1|18
e_hearts|little red heart earrings|c|e0304a e0e4f0|hearts|1|20
j_beads|rainbow bead bracelet|ac|f04a4a 4ab0f0|beads|1|15
i_bangles|a stack of bangles|bkp|c03a78 e0902c|bangles|1|25
i_band|black-and-white striped wristband|sp|24222a f8f8f8|wristband|1|8
i_gloves|short white gloves|ec|fbfbf9 dcdce2|gloves|2|25
i_hitomi|Hitomi's fingerless gloves, red leather and black|ksb|9c1c28 1c1a20|mitts|2|45
makeup
k_natural|natural make-up (a bit of tint, a bit of mascara)|ca|e88a98 f4a0b0|natural|1|60
k_boldlip|a bold red lip (and nothing else: that's the point)|be|c8102e 8a0a20|boldlip|2|25
k_glam|full glam (winged liner, shimmer, gloss)|bke|d04870 8a5ac8|glam|2|110`;

export const HEADINGS = [["top", "Tops"], ["dress", "Dresses"], ["bottom", "Skirts & trousers"], ["outer", "Jackets & coats"], ["night", "Nightwear"], ["under", "Underwear"], ["swim", "Swimsuits"], ["legs", "Tights & socks"], ["shoes", "Shoes"], ["hair", "Hats & bows"], ["extras", "Glasses, scarves, bags"], ["jewels", "Jewellery"], ["makeup", "Make-up"]];
export const CLOTHES = {};
{
  let heading = "";
  const place = (key, cut) => {
    if (heading === "dress") return "top";
    if (heading === "night") return cut === "bathrobe" ? "outer" : /slipper|mule/.test(cut) ? "shoes" : cut === "sleepmask" ? "hair" : /legs|shorts/.test(cut) ? "bottom" : "top";
    if (heading === "legs") return key[0] === "m" ? "warmers" : "legs";
    if (heading === "under") return { b: "bra", c: "cami", p: "briefs" }[key[0]];
    if (heading === "extras") return { v: "specs", n: "scarf", g: "bag" }[key[0]];
    if (heading === "jewels") return SAME[cut] === "earrings" ? "ears" : SAME[cut] === "wrist" ? "wrist" : cut === "heart" || cut === "locket" ? "pendant" : "jewel";
    return heading === "makeup" ? "face" : heading;
  };
  for (const line of CATALOGUE.trim().split("\n")) {
    const [key, name, tags, colours, cut, quality, price] = line.split("|");
    if (!name) heading = key;
    else CLOTHES[key] = { key, name, heading, slot: place(key, cut), tags: [...tags].map((t) => TAGS[t]), colours: colours.split(" ").map((c) => "#" + c), cut, quality: +quality, price: +price };
  }
}
export const DRESSES = new Set(Object.values(CLOTHES).filter((c) => c.heading === "dress" || ["z_long", "z_shirt", "z_bear"].includes(c.key)).map((c) => c.key));
export const UNDER = ["briefs", "bra", "cami"];
export const NIGHTWEAR = new Set(Object.keys(CLOTHES).filter((k) => k[0] === "z"));

// Some come with a wig, and contact lenses.
export const OUTFITS = [
  ["First morning", "t_blouse s_pleated x_maryjane h_ribbon"], ["The old you", "t_hoodie s_jeans x_sneakers"], ["Heart set", "t_croptee s_skater_heart e_hearts x_canvas"], ["Bow set", "t_cami s_bow h_bow j_bow x_ankleboot"],
  ["Pearl set (Opera Night)", "d_black j_pearlstrand j_pearls x_pumps g_clutch"], ["Red set (Red Alert)", "d_red x_stiletto e_ruby k_boldlip"], ["Team set (Personal Best)", "t_tank s_track x_runners h_sweatband"], ["Double denim", "o_denim t_tee_white s_micro_denim x_hightops l_black"],
  ["Yellow plaid", "o_plaid t_tee_white s_plaid_mini l_white x_maryjane h_headband"], ["Office", "t_silk s_black x_pumps e_drops"], ["Picnic", "d_sundress x_canvas h_flower g_cross"], ["Autumn walk", "t_stripe s_long x_kneeboot g_tote e_hoops"], ["Burgundy and grid", "t_scoop s_grid j_choker e_hoops x_hightops"],
  ["Rainy Monday", "o_trench t_silk s_black x_pumps e_drops g_umbrella"], ["Puddles", "t_stripe s_shorts l_white x_rainboot g_bubble"], ["Leather and satin", "o_leather d_red x_stiletto e_hoops k_boldlip"], ["First snow", "o_wool d_lolita n_knit l_white x_kneeboot h_toque"], ["A day at the beach", "w_polka h_straw v_hearts x_flipflop g_tote"],
  ["Riviera", "d_shirt h_floppy v_shades n_silk x_wedge"], ["Ribbon Café", "d_maid x_maryjane l_white h_catears"], ["Sakura Night", "d_yukata_navy x_sandal h_flower"], ["Alice", "d_alice x_maryjane l_white h_headband"], ["Wedding day", "d_wedding h_veil g_bouquet x_satin j_pearls"], ["Stewardess, 1963", "o_airline t_blouse_white s_airline h_airline i_gloves g_airline x_pumps j_pearls"],
  ["Princess Seren", "d_princess h_tiara x_strappy e_stars k_glam"], ["Pastel Comet", "d_magical x_platform h_bow l_white e_stars"], ["Sleepover", "z_moon z_moon_legs z_mask z_bunny"], ["Sunday morning", "z_robe z_tartan z_tartan_legs z_bunny"], ["Santa", "t_santa s_santa h_santa l_candy x_fluffy"], ["Rudolph", "d_reindeer h_antlers v_rudolph l_black x_kneeboot"],
  ["Ugly sweater day", "t_ugly s_jeans x_sneakers h_antlers"], ["O Christmas tree", "d_tree h_treestar l_white x_kneeboot"], ["Hitomi", "t_hitomi s_hitomi i_hitomi h_hitomi x_canvas"],
  ["Juliet Starling", "t_knights s_knights l_overknee m_red x_trainers i_band h_scrunchie_pink g_chainsaw", { hairdo: "Twin tails", hair: "#f0dfb4", streak: "", eyes: "#3a7ad8" }], ["Rosalind Starling", "t_lacy s_tiers l_striped m_purple x_pumps j_ropes i_bangles h_rosebow", { hairdo: "Pixie", hair: "#f0dfb4", streak: "#f050a8", eyes: "#3a7ad8" }],
].map(([name, list, wig = {}]) => ({ name, wig, wear: Object.fromEntries(list.split(" ").map((k) => [CLOTHES[k].slot, k])) }));

// --------------------------------------------------------------------------
// Getting dressed
// --------------------------------------------------------------------------
const TUCKED = new Set(["blouse", "silk", "tank", "scoopknit", "santatop", "turtleneck", "offshoulder", "plaintee", "printtee", "stripe", "camitop", "lacytee"]);
const SHORT_TOPS = new Set(["cheertop", "croptank", "crophoodie", "croptee"]), LEGS = new Set(["jeans", "slacks", "track", "shorts", "cargo", "pjshorts", "pjlegs"]);
// Cuts with no cloth to print on
const UNPRINTED = new Set(("sleepmask ribbon headband hairband sweatband flower pillbox tiara catears bunnyears antlers santahat startopper veil round square cateye shades hearts_ rednose cross clutch flightbag bouquet " +
  "heart locket pearlstrand choker neckbow studs hoops drops stars cherries hearts beads bangles gloves wristband scrunchie rosebow beadropes chainsaw").split(" "));
const BUTTONED = new Set(["airjacket", "trench", "woolcoat"]); // coats that close over a bow in front
const HATS = new Set(["strawhat", "floppyhat", "buckethat", "cap", "toque", "santahat", "pillbox"]);
export const heelOf = (wear) => (wear.shoes ? HEEL[CLOTHES[wear.shoes].cut] : [0, 0]);
export const wearsHat = (wear) => !!wear.hair && HATS.has(CLOTHES[wear.hair].cut);
export const longSkirt = (wear) => ["gown", "wedding", "yukata", "nightgown", "long", "onesie"].includes(CLOTHES[wear.top]?.cut) || CLOTHES[wear.bottom]?.cut === "long" || ["trench", "woolcoat", "bathrobe", "pencil"].includes(CLOTHES[wear.outer]?.cut);
export const makeupOf = (look) => {
  const p = look.wear.face, c = p && look.dyed[p];
  return p ? { kind: CLOTHES[p].cut, c1: hex((c || CLOTHES[p].colours)[0]), c2: hex((c || CLOTHES[p].colours)[1]) } : null;
};
export const holding = (wear) => (wear.bag ? { tote: { 1: "hang" }, clutch: { 1: "hang" }, flightbag: { 1: "hang" }, chainsaw: { 1: "hang" }, umbrella: { 1: "up" }, bubble: { 1: "up" }, bouquet: { 1: "both", "-1": "both" } }[CLOTHES[wear.bag].cut] || {} : {});

export function colours(look, piece) {
  return look.dyed[piece] || CLOTHES[piece].colours;
}
const contrast = (c1, c2) => (abs(luma(c1) - luma(c2)) > 0.18 ? c2 : luma(c1) > 0.55 ? 0x2a2a3a : 0xffffff);
export const printColour = (look, piece) => look.prints[piece]?.[1] || "#" + contrast(...colours(look, piece).map(hex)).toString(16).padStart(6, "0");

// A print is [the name of a pattern, its colour], or [the id of one of your own, a
// colour or ""]: only one of a single colour can be had in another.
export const isPrint = (v) => Array.isArray(v) && (Object.hasOwn(PATTERNS, v[0]) ? !!v[1] : designs.has(v[0]));
export const printInks = (look, piece) => {
  const v = look.prints[piece];
  return !v ? [] : designs.has(v[0]) ? mainInks(designs.get(v[0]), v[1]) : [v[1]];
};
export const canPrint = (piece) => !UNPRINTED.has(CLOTHES[piece].cut) && CLOTHES[piece].slot !== "face";
// Where one that isn't to repeat goes: on her chest, the back of a coat, the
// front of a skirt or the leg of her trousers.  most is how big it can be.
function spotOn({ key, slot, cut, name }) {
  if (slot === "top") return { x: 0, y: SHORT_TOPS.has(cut) ? 58 : DRESSES.has(key) ? 65 : 60, most: SHORT_TOPS.has(cut) ? 20 : 26 };
  if (slot === "outer") return { x: 0, y: 63, most: 28, back: true };
  if (slot === "swim") return cut === "onepiece" || cut === "haltersuit" ? { x: 0, y: 76, most: 16 } : null;
  if (slot !== "bottom") return null;
  if (LEGS.has(cut)) return /short/.test(cut + name) ? { x: 9, y: 109, most: 10, side: 1 } : { x: 9, y: 122, most: 14, side: 1 };
  return { x: 0, y: 95, most: 20 };
}

function make(k, look, piece) {
  const { cut, name } = CLOTHES[piece], [c1, c2] = colours(look, piece).map(hex), p = isPrint(look.prints[piece]) && look.prints[piece], mine = p && designs.get(p[0]), spot = mine && spotOn(CLOTHES[piece]);
  k.once = !!spot && mine.how === "once";
  k.start(piece, c1, c2, mine ? cloth(mine, c1, oneInk(mine) ? p[1] || null : null, spot) : p ? PATTERNS[p[0]](c1, hex(p[1])) : null, [p, mine || null, look.skin, look.hairdo, look.hair, !!look.dyed[piece]]);
  k.dyed = !!look.dyed[piece];
  CUTS[SAME[cut] || cut](k, c1, c2, cut, name, look);
}

// Everything she has on, from the skin out, on the cutting table k.
export function wear(k, look, makeHair) {
  const w = look.wear, on = (slot) => w[slot] && make(k, look, w[slot]);
  k.skinColour = hex(SKINS[look.skin]);
  // She is never without a plain white bra and briefs, whatever she has or hasn't got on.
  if (!w.swim) {
    const plainly = (cut) => {
      k.start("under", 0xf8f8f8, 0xe0e0e8, null);
      CUTS[cut](k, 0xf8f8f8, 0xe0e0e8, cut, "");
    };
    if (w.bottom || DRESSES.has(w.top)) { // under a skirt all that matters is that there's something, and that it's out of the way
      const [c1, c2] = w.briefs ? colours(look, w.briefs).map(hex) : [0xf8f8f8, 0xe0e0e8];
      k.start(w.briefs || "under", c1, c2);
      k.hang({ y0: 80, y1: 98, close: true, belt: 200, room: false, ease: 0.12, cling: 2, paint: bands(plain(c1), [80, 82, c2]) });
    } else if (w.briefs) on("briefs");
    else plainly("briefs");
    if (!w.top) {
      if (w.bra) on("bra");
      else if (!w.cami) plainly("bra");
      on("cami");
    }
  }
  for (const s of ["swim", "legs", "shoes", "warmers"]) on(s);
  // Crouching in a skirt, she has shorts on under it: dark ones, or under a long
  // one its own colour, in case they show through where it folds.
  const skirt = w.bottom || (DRESSES.has(w.top) && w.top);
  if (k.low === "Crouching" && skirt && !w.swim && !LEGS.has(CLOTHES[skirt].cut) && CLOTHES[skirt].cut !== "onesie") {
    const c = longSkirt({ [CLOTHES[skirt].slot]: skirt }) ? hex(colours(look, skirt)[0]) : 0x2a2a34;
    k.start("under", c, c, null);
    k.trousers({ y0: 82, y1: 113, paint: plain(c), ease: 0.25 });
  }
  const tucked = w.bottom && w.top && TUCKED.has(CLOTHES[w.top].cut);
  for (const s of tucked ? ["top", "bottom"] : ["bottom", "top"]) {
    k.tucked = tucked && s === "top";
    on(s);
  }
  for (const s of ["wrist", "outer", "jewel", "pendant", "scarf"]) on(s);
  if (CLOTHES[w.bag]?.cut === "backpack" || CLOTHES[w.bag]?.cut === "cross") on("bag");
  makeHair(k, look, { hat: wearsHat(w) });
  for (const s of ["hair", "specs", "ears"]) on(s);
  if (w.bag && !["backpack", "cross"].includes(CLOTHES[w.bag].cut)) on("bag");
}
