// The scenery: for every scene a backdrop (1000 by 500), one wing for the left side (200 by 560, and turned
// round for the right), and a border to hang across the top (1000 by 100).  And the front of the theatre.
import { tatter, yellowSign } from "./figures.js";
import { Drawing, band, box, chance, curve, oval, poly, puffs } from "./ink.js";

// ---- pieces the scenes are put together from -----------------------------------------------------------
const lin = (a, b, n) => [...Array(n)].map((_, i) => a + ((b - a) * i) / Math.max(1, n - 1));
function sky(D, color = "sky", low = 420) {
  D.shape("sky", box(0, 0, 1000, low), color, { shade: "none", w: 0 });
  for (let y = 10; y < 130; y += 7) D.line(poly([[0, y], [1000, y]], false), 0.45);
}
// "The congregated clouds themselves up-roll, as stiff as bolsters."
function clouds(D, list, color = null, seed = 4) {
  const r = chance(seed);
  for (const [x, y, w] of list) for (const [dx, dy, k] of [[-0.55, 0.1, 0.6], [0.6, 0.12, 0.55], [0, 0, 1]]) D.shape("clouds", puffs(x + dx * w, y + dy * w, w * k * 0.75, w * k * 0.36, 9, r, 0.14), color, { shade: "b", deep: w * 0.1 });
}
function hills(D, y, pts, id, color, tone) {
  D.shape(id, curve([[-20, 510, 1], [-20, y, 1], ...pts.map(([x, h]) => [x, y - h]), [1020, y, 1], [1020, 510, 1]]), color, { shade: "l", deep: 0.1, tone });
}
function rock(D, pts, id = "rocks", color = "stone") {
  D.shape(id, poly(pts), color, { shade: "l", deep: 24 });
  const r = chance(pts.length * 31 + Math.round(pts[0][0]));
  for (let i = 0; i < pts.length - 1; i++) {
    const [x, y] = pts[i], [a, b] = pts[i + 1];
    if (y > 470 && b > 470) continue;
    D.line(poly([[x, y], [x + (a - x) * 0.3 + 6 * r(), y + 22 + r() * 26], [x + (a - x) * 0.2, y + 44 + r() * 30]], false), 1.1);
  }
}
// The oak of these parts, "Quercus Skeltica".
function oak(D, x, y, size, seed = 1, lean = 0) {
  const r = chance(seed * 97), q = (a, b) => [x + a * size, y + b * size];
  D.shape("trunks", curve([[...q(-20, 0), 1], q(-9, -10), q(-8 + lean, -50), [...q(-22 + lean, -84), 1], [...q(-14 + lean, -90), 1], q(-2 + lean, -66), [...q(8 + lean, -92), 1], [...q(16 + lean, -88), 1], q(9 + lean, -52), q(10, -10), [...q(24, 0), 1]]), "umber", { shade: "l", deep: 8 * size });
  D.line(curve([q(-2, -8), q(-1 + lean, -34), q(2 + lean, -56)], false), 1).line(curve([q(4, -10), q(4 + lean, -28)], false), 1);
  for (const [a, b, k] of [[-34, -92, 26], [34, -90, 26], [-16, -116, 28], [20, -118, 27], [0, -96, 27]]) {
    const [cx, cy] = q(a + lean, b);
    D.shape("leaves", puffs(cx, cy, k * size, k * 0.78 * size, 9, r), "green", { shade: "l", deep: 9 * size });
    for (let i = 0; i < 5; i++) {
      const lx = cx + (r() - 0.3) * k * size, ly = cy + (r() - 0.6) * k * size * 0.8, s = 3.4 * size;
      D.line(curve([[lx - s, ly], [lx - s * 0.5, ly - s * 0.7], [lx, ly, 1], [lx + s * 0.5, ly - s * 0.7], [lx + s, ly]], false), 0.9);
    }
  }
}
function fir(D, x, y, size) {
  D.shape("trunks", box(x - 3 * size, y - 14 * size, 6 * size, 14 * size), "umber", { shade: "none", w: 1.1 });
  for (const [b, w, t] of [[-10, 26, 34], [-32, 21, 30], [-52, 15, 30]]) D.shape("firs", poly([[x, y + (b - t) * size], [x + w * size, y + b * size], [x + w * 0.5 * size, y + (b - 3) * size], [x, y + (b + 2) * size], [x - w * 0.5 * size, y + (b - 3) * size], [x - w * size, y + b * size]]), "bottle", { shade: "l", deep: 6 * size });
}
function hollyhock(D, x, y, h, seed) {
  const r = chance(seed);
  D.line(curve([[x, y], [x + 3, y - h / 2], [x, y - h]], false), 2.4);
  for (const [a, b] of [[-13, -12], [12, -18], [-10, -30], [11, -36]]) D.shape("leaves", puffs(x + a, y + b, 12, 9, 5, r), "green", { shade: "b", deep: 4 });
  for (let i = 0; i < h / 17; i++) {
    const v = i / (h / 17), s = 9.5 - v * 6, cx = x + (i % 2 ? 6 : -6) * (1 - v), cy = y - 46 - i * 14;
    if (cy < y - h) break;
    D.shape("hollyhocks", puffs(cx, cy, s, s, 5, r, 0.1), i % 3 ? "crimson" : "rose", { shade: "none", w: 1.1 }).line(oval(cx, cy, 1.8), 0.9);
  }
}
function cottage(D, x, y, k, flip = 1) {
  const q = (a, b) => [x + a * k * flip, y + b * k], quad = (a, b, w, h) => poly([q(a, b), q(a + w, b), q(a + w, b + h), q(a, b + h)]);
  D.shape("chimney", quad(34, -128, 16, 40), "vermilion", { shade: "l", deep: 5 });
  D.shape("walls", quad(-60, -72, 120, 72), "straw", { shade: "r", deep: 14 });
  for (const a of [-60, -20, 22, 54]) D.shape("timbers", quad(a, -72, 6, 72), "umber", { shade: "none", w: 1 });
  D.shape("timbers", quad(-60, -38, 120, 5), "umber", { shade: "none", w: 1 });
  D.shape("roof", curve([[...q(-78, -66), 1], q(-40, -102), [...q(-34, -122), 1], [...q(42, -122), 1], q(48, -102), [...q(80, -66), 1], q(40, -72), q(0, -67), q(-40, -72)]), "umber", { shade: "l", deep: 14 });
  for (const b of [-110, -98, -86]) D.line(curve([q(-38 - (b + 122) * 0.9, b), q(0, b + 5), q(44 + (b + 122) * 0.9, b)], false), 0.8);
  D.shape("doors", quad(-10, -50, 24, 50), "bottle", { shade: "l", deep: 5 }).line(oval(...q(9, -24), 1.6), 1, { solid: true });
  for (const a of [-48, 32]) {
    D.shape("windows", quad(a, -60, 18, 18), "gamboge", { shade: "none" });
    D.line(poly([q(a + 9, -60), q(a + 9, -42)], false), 1).line(poly([q(a, -51), q(a + 18, -51)], false), 1);
  }
}
function windmill(D, x, y, k) {
  const q = (a, b) => [x + a * k, y + b * k];
  D.shape("mill", poly([q(-34, 0), q(-22, -120), q(22, -120), q(34, 0)]), "stone", { shade: "r", deep: 16 * k });
  for (let i = 0; i < 8; i++) for (const s of [0, 1]) D.line(poly([q(-22 + ((i * 17 + s * 9) % 40), -14 - i * 13), q(-14 + ((i * 17 + s * 9) % 40), -14 - i * 13)], false), 0.9);
  D.shape("millcap", curve([[...q(-26, -120), 1], q(-20, -142), q(0, -152), q(20, -142), [...q(26, -120), 1]]), "vermilion", { shade: "r", deep: 8 * k });
  for (const b of [-88, -50]) D.shape("windows", curve([[...q(-6, b), 1], q(-6, b - 12), q(0, b - 17), q(6, b - 12), [...q(6, b), 1]]), "gamboge", { shade: "none" });
  D.shape("doors", curve([[...q(-11, 0), 1], q(-11, -20), q(0, -30), q(11, -20), [...q(11, 0), 1]]), "umber", { shade: "l", deep: 4 });
  for (let i = 0; i < 4; i++) {
    const a = 0.45 + (i * Math.PI) / 2, c = Math.cos(a), s = Math.sin(a), p = (u, v) => q(c * u - s * v, -128 + s * u + c * v);
    D.shape("sails", poly([p(14, 0), p(84, 0), p(84, 17), p(14, 13)]), null, { shade: "none", w: 1.2 });
    for (const u of [28, 42, 56, 70]) D.line(poly([p(u, 0), p(u, 14 + (u - 14) / 20)], false), 0.8);
    D.line(poly([p(26, 7), p(84, 8.5)], false), 0.8).line(poly([p(0, 0), p(86, 0)], false), 2.4);
  }
  D.shape("doors", oval(...q(0, -128), 5 * k), "umber", { shade: "none" });
}
function castle(D, x, y, k) {
  const q = (a, b) => [x + a * k, y + b * k], tower = (a, w, h, cone) => {
    const teeth = [];
    for (let i = 0; i <= 6; i++) teeth.push(q(a + (w * i) / 6, -h - (i % 2 ? 8 : 0)), q(a + (w * Math.min(6, i + 1)) / 6, -h - (i % 2 ? 8 : 0)));
    D.shape("castle", poly([q(a, 0), ...teeth, q(a + w, 0)]), "stone", { shade: "r", deep: w * 0.3 * k });
    if (cone) {
      D.shape("cones", poly([q(a - 4, -h - 2), q(a + w / 2, -h - w * 1.5), q(a + w + 4, -h - 2)]), "crimson", { shade: "r", deep: w * 0.25 * k });
      D.shape("flags", poly([q(a + w / 2, -h - w * 1.5 - 18), q(a + w / 2 + 20, -h - w * 1.5 - 12), q(a + w / 2, -h - w * 1.5 - 6)]), "gamboge", { shade: "none", w: 1.1 }).line(poly([q(a + w / 2, -h - w * 1.5), q(a + w / 2, -h - w * 1.5 - 18)], false), 1.3);
    }
    D.line(curve([[...q(a + w / 2 - 3, -h * 0.6), 1], q(a + w / 2, -h * 0.6 - 9), [...q(a + w / 2 + 3, -h * 0.6), 1]]), 1, { solid: true });
  };
  tower(-20, 40, 132, true);
  tower(-64, 34, 96, false);
  tower(32, 34, 102, true);
  tower(-92, 188, 56, false);
  tower(-104, 26, 78, true);
  tower(82, 26, 74, false);
  D.shape("gates", curve([[...q(-15, 0), 1], q(-15, -26), q(0, -40), q(15, -26), [...q(15, 0), 1]]), "umber", { tone: 3.4 });
}
function sea(D, y, h = 510 - y) {
  D.shape("sea", box(-5, y, 1010, h), "blue", { shade: "none" });
  const r = chance(y);
  for (let v = y + 9; v < y + h; v += 9 + (v - y) * 0.09) for (let x = r() * 60; x < 1000; x += 50 + r() * 70) {
    const s = 8 + (v - y) * 0.1;
    D.line(curve([[x, v], [x + s, v - s * 0.35], [x + s * 2, v], [x + s * 3, v - s * 0.35], [x + s * 4, v]], false), 1.1, { ink: "#f7f0dd" });
  }
}
function planks(D, y, id = "floor", color = "umber") {
  D.shape(id, box(-5, y, 1010, 510 - y), color, { shade: "none" });
  for (const x of lin(-500, 1500, 24)) D.line(poly([[500 + (x - 500) * 0.72, y], [x, 505]], false), 0.9);
}
function flags(D, y) { // a floor of stone
  D.shape("floor", box(-5, y, 1010, 510 - y), "stone", { shade: "none" });
  for (const v of [y + 14, y + 34, y + 62]) D.line(poly([[0, v], [1000, v]], false), 0.9);
  for (const x of lin(-300, 1300, 17)) D.line(poly([[500 + (x - 500) * 0.75, y], [x, 505]], false), 0.9);
}
function stones(D, id, x, y, w, h, color, bw = 58, bh = 28) {
  D.shape(id, box(x, y, w, h), color, { shade: "none" });
  const r = chance(w + h);
  for (let j = 0; j * bh < h; j++) {
    D.line(poly([[x, y + j * bh], [x + w, y + j * bh]], false), 0.8);
    for (let i = j % 2 ? bw / 2 : bw; i < w; i += bw) if (r() > 0.18) D.line(poly([[x + i, y + j * bh], [x + i, Math.min(y + h, y + (j + 1) * bh)]], false), 0.8);
  }
}
function arch(D, id, x, y, w, h, color, how) { // standing on y
  D.shape(id, curve([[x - w / 2, y, 1], [x - w / 2, y - h + w / 2, 1], [x - w * 0.36, y - h + w * 0.14], [x, y - h], [x + w * 0.36, y - h + w * 0.14], [x + w / 2, y - h + w / 2, 1], [x + w / 2, y, 1]]), color, how);
}
function lattice(D, x, y, w, h, color = "sky", curtain = null) {
  D.shape("windows", box(x, y, w, h), color, { shade: "none" });
  for (const v of lin(-h, w, Math.round((w + h) / 18))) {
    const cut = (a, b, c, d) => D.line(poly([[a, b], [c, d]], false), 0.8), x0 = Math.max(0, v), x1 = Math.min(w, v + h);
    cut(x + x0, y + x0 - v, x + x1, y + x1 - v);
    cut(x + x0, y + h - (x0 - v), x + x1, y + h - (x1 - v));
  }
  for (const [a, b, c, d] of [[x - 7, y - 7, w + 14, 8], [x - 7, y + h - 1, w + 14, 9], [x - 7, y, 8, h], [x + w - 1, y, 8, h], [x + w / 2 - 3, y, 6, h]]) D.shape("frames", box(a, b, c, d), "umber", { shade: "none", w: 1.1 });
  if (curtain) for (const s of [1, -1]) {
    const e = s > 0 ? x - 12 : x + w + 12;
    D.shape("curtains", curve([[e, y - 16, 1], [e + s * w * 0.46, y - 16, 1], [e + s * w * 0.34, y + h * 0.4], [e + s * 12, y + h * 0.66], [e + s * 18, y + h + 12, 1], [e, y + h + 12, 1]]), curtain, { shade: s > 0 ? "l" : "r", deep: 9 });
  }
}
function fireplace(D, x, y, w, h) {
  D.shape("hearth", box(x - w / 2, y - h, w, h), "stone", { shade: "l", deep: 14 });
  D.shape("hearth", box(x - w / 2 - 14, y - h - 14, w + 28, 16), "stone", { shade: "none" });
  arch(D, "fireback", x, y, w * 0.68, h * 0.78, "sepia", { tone: 3 });
  D.shape("flames", curve([[x - w * 0.2, y - 4, 1], [x - w * 0.22, y - h * 0.24], [x - w * 0.1, y - h * 0.4, 1], [x - w * 0.03, y - h * 0.28], [x + w * 0.04, y - h * 0.56, 1], [x + w * 0.12, y - h * 0.28], [x + w * 0.2, y - h * 0.36, 1], [x + w * 0.2, y - 4, 1]]), "vermilion", { shade: "none" });
  D.shape("frames", band([[x - w * 0.26, y - 4], [x + w * 0.26, y - 4]], [5, 5]), "umber", { shade: "none" });
}
function pillar(D, x, y, w, h, id = "pillars", color = "stone") {
  D.shape(id, curve([[x - w * 0.5, y - 18, 1], [x - w * 0.42, y - h + 22, 1], [x + w * 0.42, y - h + 22, 1], [x + w * 0.5, y - 18, 1]]), color, { shade: "r", deep: w * 0.36 });
  for (const k of [-0.24, 0, 0.2]) D.line(poly([[x + k * w, y - 20], [x + k * w * 0.86, y - h + 24]], false), 0.8);
  D.shape("capitals", box(x - w * 0.68, y - 18, w * 1.36, 18), "gamboge", { shade: "none" }).shape("capitals", poly([[x - w * 0.46, y - h + 24], [x - w * 0.72, y - h], [x + w * 0.72, y - h], [x + w * 0.46, y - h + 24]]), "gamboge", { shade: "b", deep: 6 });
}
function drape(D, id, x0, x1, y, drop, n, color) { // hung in loops, with a fringe
  const w = (x1 - x0) / n, pts = [[x0, y, 1], [x1, y, 1]], low = [];
  for (let i = n; i > 0; i--) low.push([x0 + i * w, y + drop * 0.42, 1], [x0 + (i - 0.5) * w, y + drop]);
  low.push([x0, y + drop * 0.42, 1]);
  D.shape(id, curve([...pts, ...low]), color, { shade: "b", deep: drop * 0.24 });
  for (let i = 0; i < n; i++) for (const k of [0.3, 0.55]) D.line(curve([[x0 + i * w + 4, y + drop * k * 0.5], [x0 + (i + 0.5) * w, y + drop * k * 1.35], [x0 + (i + 1) * w - 4, y + drop * k * 0.5]], false), 0.9);
  D.shape("fringe", band([...low].reverse().map(([a, b]) => [a, b]), low.map(() => 2.6)), "gamboge", { shade: "none", w: 1 });
}

// A shelf of books from x0 to x1, standing on y.
function books(D, x0, x1, y, high, r) {
  const inks = ["crimson", "bottle", "blue", "umber", "straw", "purple"];
  for (let x = x0 + 2; x < x1 - 8;) {
    const w = Math.min(x1 - x - 1, 7 + r() * 8), h = high * (0.72 + r() * 0.28), k = Math.floor(r() * 6);
    if (r() < 0.07) x += 9;
    else {
      D.shape("books" + (k + 1), box(x, y - h, w, h), inks[k], { shade: "none", w: 1 }).line(poly([[x + 1, y - h * 0.78], [x + w - 1, y - h * 0.78]], false), 0.8);
      x += w;
    }
  }
}
function vase(D, x, y, k) {
  D.shape("china", curve([[x - 7 * k, y, 1], [x - 15 * k, y - 20 * k], [x - 11 * k, y - 36 * k], [x - 4 * k, y - 42 * k], [x - 7 * k, y - 52 * k, 1], [x + 7 * k, y - 52 * k, 1], [x + 4 * k, y - 42 * k], [x + 11 * k, y - 36 * k], [x + 15 * k, y - 20 * k], [x + 7 * k, y, 1]]), "sky", { shade: "r", deep: 5 * k });
  D.shape("pattern", puffs(x - 1, y - 23 * k, 8 * k, 7 * k, 5, chance(Math.round(x + y))), "blue", { shade: "none", w: 0.8 });
}
function cherry(D, x, y, k, r) {
  D.shape("blossom", puffs(x, y, k, k * 0.74, 12, r), r() < 0.35 ? null : "rose", { shade: "l", deep: k * 0.24 });
  for (let i = 0; i < k / 9; i++) {
    const a = x + (r() - 0.45) * k * 1.3, b = y + (r() - 0.5) * k;
    for (let j = 0; j < 5; j++) D.line(oval(a + Math.cos(j * 1.257) * 3.4, b + Math.sin(j * 1.257) * 3.4, 2.4), 0.7);
  }
}
// The feathers of a peacock: an eye, in rings of gold.
function eyes(D, x, y, k) {
  D.shape("gilding", curve([[x, y + k, 1], [x - k * 0.8, y + k * 0.1], [x - k * 0.5, y - k * 0.7], [x, y - k * 0.95], [x + k * 0.5, y - k * 0.7], [x + k * 0.8, y + k * 0.1]]), "gamboge", { shade: "none", w: 1.1 }).shape("eyes", oval(x, y - k * 0.12, k * 0.42, k * 0.5), "blue", { shade: "none", w: 1 }).shape("gilding", oval(x, y - k * 0.04, k * 0.17, k * 0.22), "gamboge", { shade: "none", w: 0.9 });
}
function peacock(D, x, y, k, f) {
  const q = (a, b) => [x + a * k * f, y + b * k];
  for (let i = 0; i < 7; i++) {
    const a = -3.1 + i * 0.25, n = 118 + (i % 2) * 22, [ex, ey] = q(-22 + Math.cos(a) * n, -44 + Math.sin(a) * n);
    D.line(curve([q(-14, -36), q(-18 + Math.cos(a) * n * 0.5, -46 + Math.sin(a) * n * 0.55), [ex, ey]], false), 2.2, { ink: "#c98f14" });
    eyes(D, ex, ey, 17 * k);
  }
  D.shape("peacocks", curve([[...q(-30, -30), 1], q(-6, -52), q(20, -56), q(26, -84), q(24, -104), q(32, -114), [...q(40, -108), 1], [...q(56, -100), 1], q(42, -98), q(44, -74), q(36, -40), q(12, -22), q(-10, -20)]), "gamboge", { shade: "b", deep: 9 * k });
  for (const [a, b] of [[24, -128], [32, -132], [40, -128]]) D.line(poly([q(32, -113), q(a, b)], false), 1.4).shape("peacocks", oval(...q(a, b), 2.6), "gamboge", { shade: "none", w: 0.9 });
  for (const a of [2, 16]) D.line(poly([q(a, -24), q(a + 4, 0), q(a + 15, 0)], false), 2.4);
  D.line(oval(...q(36, -107), 1.6), 1, { solid: true });
  for (const [a, b] of [[-4, -40], [8, -44], [20, -48], [2, -31], [16, -34]]) D.line(curve([q(a - 5, b), q(a, b + 5), q(a + 5, b)], false), 1);
}
// The Red Line: carriages from x, with people in the windows, "all the bright little rooms".
function redLine(D, x, y, n, k = 1) {
  for (let i = 0; i < n; i++) {
    const a = x + i * 214 * k, w = 208 * k;
    D.shape("train", curve([[a, y, 1], [a, y - 58 * k], [a + 5 * k, y - 65 * k], [a + w - 5 * k, y - 65 * k], [a + w, y - 58 * k], [a + w, y, 1]]), "stone", { shade: "b", deep: 6 * k }).shape("redline", box(a, y - 18 * k, w, 6 * k), "crimson", { shade: "none", w: 1 });
    for (let j = 0; j < 5; j++) {
      const b = a + (12 + j * 39) * k, door = j % 3 === 1;
      D.shape("lights", box(b, y - 53 * k, 28 * k, (door ? 50 : 29) * k), "gamboge", { shade: "none", w: 1.1 });
      if (door) D.line(poly([[b + 14 * k, y - 53 * k], [b + 14 * k, y - 3 * k]], false), 1.2);
      else if ((i + j) % 2) D.line(curve([[b + 6 * k, y - 25 * k], [b + 7 * k, y - 33 * k], [b + 13 * k, y - 35 * k], [b + 19 * k, y - 32 * k], [b + 20 * k, y - 25 * k]]), 1, { solid: true }).line(oval(b + 13 * k, y - 40 * k, 4 * k, 5 * k), 1, { solid: true });
    }
    for (const b of [32, 60, 150, 178]) D.line(oval(a + b * k, y + 3 * k, 6 * k), 1, { solid: true });
  }
}
// Snow lying along the top of something, from x0 to x1.
function lying(D, x0, x1, y, deep = 9) {
  const n = Math.max(3, Math.round((x1 - x0) / 34));
  D.shape("snow", curve([[x0 - 3, y + 3, 1], ...lin(x0, x1, n).map((x, i) => [x, y - deep * (i % 2 ? 0.75 : 1)]), [x1 + 3, y + 3, 1], ...lin(x1, x0, n).map((x, i) => [x, y + (i % 2 ? 6 : 2)])]), null, { shade: "none", w: 1.2 });
}

// One of the pines of the island: a red column, with its needles in shelves at the top.
function pine(D, x, y, k, seed = 1) {
  const r = chance(seed * 19), q = (a, b) => [x + a * k, y + b * k];
  D.shape("pines", curve([[...q(-17, 0), 1], q(-9, -30), q(-7, -150), [...q(-4, -268), 1], [...q(4, -268), 1], q(8, -150), q(10, -30), [...q(20, 0), 1]]), "vermilion", { shade: "r", deep: 7 * k, tone: 3 });
  for (let i = 0; i < 9; i++) { const b = -14 - i * 17; D.line(curve([q(-5, b), q(0, b - 5), q(5, b)], false), 0.8); }
  for (const [a, b, w] of [[-38, -176, 34], [40, -196, 34], [-32, -224, 32], [30, -240, 30], [0, -272, 34]]) {
    if (a) D.line(curve([q(0, b + 16), q(a * 0.5, b + 12), q(a, b + 4)], false), 3 * k);
    D.shape("needles", puffs(...q(a, b), w * k, w * 0.46 * k, 9, r, 0.12), "bottle", { shade: "b", deep: 7 * k });
  }
}
function cypress(D, x, y, h) {
  D.shape("trunks", box(x - 3, y - h * 0.12, 6, h * 0.12), "umber", { shade: "none", w: 1 });
  D.shape("cypresses", curve([[x, y - h, 1], [x + h * 0.075, y - h * 0.66], [x + h * 0.115, y - h * 0.3], [x + h * 0.06, y - h * 0.07], [x - h * 0.06, y - h * 0.07], [x - h * 0.115, y - h * 0.3], [x - h * 0.075, y - h * 0.66]]), "bottle", { shade: "r", deep: h * 0.06 });
  for (const [a, b] of [[0, 0.72], [-0.03, 0.5], [0.02, 0.36], [-0.04, 0.24]]) D.line(curve([[x + a * h, y - b * h], [x + a * h - h * 0.012, y - b * h - h * 0.05], [x + a * h + h * 0.01, y - b * h - h * 0.1]], false), 0.8);
}
// Letters on a sign, cut out of the paper with a knife.
const STROKES = { A: "0,9 3,0 6,9|1.2,6 4.8,6", C: "6,1.6 4,0 1.6,.6 0,3 0,6 1.6,8.4 4,9 6,7.4", D: "0,0 0,9 3.4,9 6,6.6 6,2.4 3.4,0 0,0", E: "6,0 0,0 0,9 6,9|0,4.4 4.4,4.4", É: "6,0 0,0 0,9 6,9|0,4.4 4.4,4.4|2.4,-1.6 4.6,-3.2", F: "6,0 0,0 0,9|0,4.4 4.4,4.4", G: "6,1.6 4,0 1.6,.6 0,3 0,6 1.6,8.4 4,9 6,7.6 6,5 3.6,5", H: "0,0 0,9|6,0 6,9|0,4.5 6,4.5", I: "3,0 3,9", L: "0,0 0,9 5.6,9", M: "0,9 .6,0 3,6 5.4,0 6,9", N: "0,9 0,0 6,9 6,0", O: "3,0 .6,1.6 0,4.5 .6,7.4 3,9 5.4,7.4 6,4.5 5.4,1.6 3,0", P: "0,9 0,0 4.4,0 6,1.4 6,3.4 4.4,5 0,5", R: "0,9 0,0 4.4,0 6,1.4 6,3.4 4.4,5 0,5|3,5 6,9", S: "6,1.4 4,0 1.4,.4 .3,2.4 1.6,4 4.8,5 6,6.8 4.6,8.8 1.8,9 0,7.4", T: "0,0 6,0|3,0 3,9", U: "0,0 0,6.4 1.4,8.6 3,9 4.6,8.6 6,6.4 6,0", W: "0,0 1.4,9 3,3.4 4.6,9 6,0", Y: "0,0 3,4.6 6,0|3,4.6 3,9" };
function lettering(D, words, cx, base, high, ink) {
  const k = high / 9, step = 8.6 * k;
  [...words].forEach((ch, i) => {
    const x = cx + (i - words.length / 2) * step + 1.3 * k;
    for (const bit of (STROKES[ch] || "").split("|").filter(Boolean)) D.line(poly(bit.split(" ").map((q) => q.split(",").map(Number)).map(([a, b]) => [x + a * k, base - high + b * k]), false), Math.max(1.2, high / 8), ink ? { ink } : {});
  });
}
// A plane tree in winter, cut hard back, with snow along it.
function plane(D, x, y, k, seed = 1) {
  const r = chance(seed * 13), q = (a, b) => [x + a * k, y + b * k];
  D.shape("planes", curve([[...q(-15, 0), 1], q(-9, -60), q(-8, -150), [...q(-34, -204), 1], [...q(-26, -210), 1], q(-2, -168), [...q(-2, -226), 1], [...q(6, -226), 1], q(7, -166), [...q(34, -212), 1], [...q(41, -205), 1], q(10, -146), q(11, -60), [...q(18, 0), 1]]), "umber", { shade: "l", deep: 7 * k, w: Math.max(1, 1.6 * k) });
  for (const [a, b] of [[-30, -207], [2, -228], [38, -209]]) for (let i = 0; i < 5; i++) {
    const t = -1.1 + i * 0.5 + r() * 0.2;
    D.line(curve([q(a, b), q(a + Math.sin(t) * 16, b - Math.cos(t) * 20), q(a + Math.sin(t) * 26, b - Math.cos(t) * 44)], false), Math.max(0.7, 1.5 * k));
  }
}

// Titipu, which is no nearer to Japan than the tea-caddy it came off.
function fuji(D, x, y, w, h) {
  D.shape("mountain", curve([[x - w, y, 1], [x - w * 0.46, y - h * 0.36], [x - w * 0.13, y - h, 1], [x + w * 0.13, y - h, 1], [x + w * 0.46, y - h * 0.36], [x + w, y, 1]]), "blue", { shade: "r", deep: w * 0.16, tone: 6 });
  D.shape("peak", poly([[x - w * 0.13, y - h], [x + w * 0.13, y - h], [x + w * 0.275, y - h * 0.62], [x + w * 0.19, y - h * 0.7], [x + w * 0.12, y - h * 0.55], [x + w * 0.03, y - h * 0.69], [x - w * 0.05, y - h * 0.52], [x - w * 0.13, y - h * 0.7], [x - w * 0.19, y - h * 0.58], [x - w * 0.27, y - h * 0.62]]), null, { shade: "none" });
}
function tiledRoof(D, x0, x1, y, h, rise = 16) { // turned up at the corners
  const m = (x0 + x1) / 2, w = (x1 - x0) / 2;
  D.shape("tiles", curve([[x0 - 14, y - rise, 1], [x0 + w * 0.2, y - h * 0.34], [x0 + w * 0.36, y - h, 1], [x1 - w * 0.36, y - h, 1], [x1 - w * 0.2, y - h * 0.34], [x1 + 14, y - rise, 1], [x1 - w * 0.3, y], [m, y + 3], [x0 + w * 0.3, y]]), "bottle", { shade: "b", deep: h * 0.2 });
  for (const v of lin(-0.88, 0.88, Math.round(w / 15))) D.line(curve([[m + v * w * 0.64, y - h + 2], [m + v * w * 0.8, y - h * 0.38], [m + v * w, y - Math.abs(v) ** 5 * rise * 0.8]], false), 0.9);
  D.shape("ridge", box(x0 + w * 0.34, y - h - 7, w * 1.32, 9), "bottle", { shade: "none" }).shape("finials", oval(x0 + w * 0.34, y - h - 5, 8), "gamboge", { shade: "none" }).shape("finials", oval(x1 - w * 0.34, y - h - 5, 8), "gamboge", { shade: "none" });
}
function paperScreen(D, x, y, w, h, lit = null) {
  D.shape("screens", box(x, y, w, h), lit, { shade: "none" });
  for (const a of lin(x, x + w, 4).slice(1, -1)) D.line(poly([[a, y], [a, y + h]], false), 1.2);
  for (const b of lin(y, y + h, 6).slice(1, -1)) D.line(poly([[x, b], [x + w, b]], false), 1.2);
  D.shape("frames", box(x, y + h * 0.8, w, h * 0.2), "umber", { shade: "none", w: 1.2 });
}
function paperLantern(D, x, y, k, color = "vermilion") {
  D.line(poly([[x, y - 30 * k], [x, y - 17 * k]], false), 1.4);
  D.shape("lanterns", oval(x, y, 15 * k, 17 * k), color, { shade: "r", deep: 5 * k });
  for (const b of [-9, -3, 3, 9]) D.line(curve([[x - 14 * k * Math.sqrt(1 - (b / 17) ** 2), y + b * k], [x, y + (b + 2) * k], [x + 14 * k * Math.sqrt(1 - (b / 17) ** 2), y + b * k]], false), 0.8);
  for (const b of [-18, 14]) D.shape("caps", box(x - 7 * k, y + b * k, 14 * k, 4 * k), "black", { shade: "none", w: 1 });
  D.shape("tassels", poly([[x - 2 * k, y + 18 * k], [x + 2 * k, y + 18 * k], [x + 4 * k, y + 32 * k], [x - 4 * k, y + 32 * k]]), "gamboge", { shade: "none", w: 0.9 });
}
function stoneLantern(D, x, y, k) {
  const q = (list) => list.map(([a, b, c]) => [x + a * k, y + b * k, c]);
  D.shape("lamp", poly(q([[-20, 0], [20, 0], [15, -10], [-15, -10]])), "stone", { shade: "r", deep: 6 * k }).shape("lamp", box(x - 7 * k, y - 52 * k, 14 * k, 42 * k), "stone", { shade: "r", deep: 4 * k });
  D.shape("lamp", poly(q([[-18, -62], [18, -62], [10, -51], [-10, -51]])), "stone", { shade: "none" }).shape("lamp", box(x - 12 * k, y - 84 * k, 24 * k, 22 * k), "stone", { shade: "none" }).shape("glow", box(x - 6 * k, y - 80 * k, 12 * k, 14 * k), "gamboge", { shade: "none", w: 1.1 });
  D.shape("lamp", curve(q([[-30, -84, 1], [-16, -92], [-5, -104, 1], [5, -104, 1], [16, -92], [30, -84, 1], [0, -80]])), "stone", { shade: "r", deep: 7 * k }).shape("lamp", curve(q([[-5, -104, 1], [-6, -110], [0, -118, 1], [6, -110], [5, -104, 1]])), "stone", { shade: "none" });
}
function willow(D, x, y, k, seed, lean = 1) {
  const r = chance(seed), q = (a, b) => [x + a * k * lean, y + b * k];
  D.shape("trunks", curve([[...q(-20, 0), 1], q(-10, -60), q(-16, -130), q(4, -200), [...q(48, -262), 1], [...q(56, -254), 1], q(20, -190), q(8, -126), q(12, -60), [...q(24, 0), 1]]), "umber", { shade: "l", deep: 8 * k });
  D.shape("trunks", curve([[...q(-2, -170), 1], q(-30, -220), [...q(-66, -246), 1], [...q(-60, -254), 1], q(-20, -232), [...q(12, -192), 1]]), "umber", { shade: "none" });
  for (const [a, b, w] of [[-64, -248, 44], [44, -262, 58], [-8, -276, 50]]) D.shape("leaves", puffs(...q(a, b), w * k, w * 0.5 * k, 9, r, 0.12), "green", { shade: "b", deep: 7 * k });
  for (let i = 0; i < 17; i++) {
    const a = -106 + i * 13.4, top = -240 - 20 * Math.sin((i / 16) * 3.1), n = 86 + r() * 92, p = [q(a, top), q(a + 5, top + n * 0.5), q(a - 3, top + n)];
    D.line(curve(p, false), 1);
    for (let j = 1; j < 8; j++) { const [u, v] = q(a + (j % 2 ? 6 : -6), top + (n * j) / 8); D.shape("leaves", oval(u, v, 3 * k, 6.4 * k), "green", { shade: "none", w: 0.7 }); }
  }
}

// Egypt, as it was built for Cairo and Milan in 1871.
function pyramid(D, x, y, w, h) {
  D.shape("pyramids", poly([[x - w, y], [x, y - h], [x + w, y]]), "gamboge", { shade: "none", tone: 9 }).shape("pyramids", poly([[x + w * 0.22, y], [x, y - h], [x + w, y]]), "umber", { shade: "none", tone: 5 });
}
function lotusColumn(D, x, y, w, h) { // painted all the way up
  const q = (a, b) => [x + a * w, y - b], z = w * 0.72;
  D.shape("columns", curve([[...q(-0.42, 12), 1], q(-0.5, 40), [...q(-0.4, h - z), 1], [...q(0.4, h - z), 1], q(0.5, 40), [...q(0.42, 12), 1]]), "straw", { shade: "r", deep: w * 0.3 });
  D.shape("bases", curve([[...q(-0.7, 0), 1], q(-0.66, 13), q(0.66, 13), [...q(0.7, 0), 1]]), "stone", { shade: "b", deep: 5 });
  for (const [i, k] of [-0.4, -0.2, 0, 0.2, 0.4].entries()) D.shape("buds", poly([q(k - 0.1, 14), q(k, 14 + w * 0.85), q(k + 0.1, 14)]), i % 2 ? "sky" : "green", { shade: "none", w: 0.9 });
  const n = Math.max(1, Math.round((h - z - w) / (w * 1.5)));
  for (let i = 0; i < n; i++) {
    const b = 20 + w * 0.95 + ((h - z - w - 30) * (i + 0.5)) / n;
    for (const [j, c] of ["blue", "vermilion", "blue"].entries()) D.shape("bands", box(x - w * 0.44, y - b - w * 0.44 - j * 5, w * 0.88, 5), c, { shade: "none", w: 0.8 });
    glyphs(D, x - w * 0.32, y - b - w * 0.28, 3, 2, w * 0.21, i * 7 + 3);
  }
  for (const j of [0, 1, 2]) D.shape("bands", box(x - w * 0.43, y - h + z + j * 5, w * 0.86, 5), ["vermilion", "gamboge", "blue"][j], { shade: "none", w: 0.8 });
  D.shape("capitals", curve([[...q(-0.42, h - z), 1], q(-0.52, h - z * 0.6), [...q(-0.86, h - 9), 1], [...q(0.86, h - 9), 1], q(0.52, h - z * 0.6), [...q(0.42, h - z), 1]]), "green", { shade: "r", deep: w * 0.2 });
  for (const k of [-0.62, -0.31, 0, 0.31, 0.62]) D.shape("petals", curve([[...q(k * 0.6 - 0.05, h - z), 1], q(k * 0.9 - 0.11, h - z * 0.45), [...q(k * 1.12, h - 11), 1], q(k * 0.9 + 0.11, h - z * 0.45), [...q(k * 0.6 + 0.05, h - z), 1]]), k % 0.62 ? "vermilion" : "sky", { shade: "none", w: 0.9 });
  D.shape("bases", box(x - w * 0.5, y - h - 2, w, 12), "stone", { shade: "none", w: 1.1 });
}
// Hieroglyphs that say nothing at all.
function glyphs(D, x, y, nx, ny, k, seed, ink) {
  const r = chance(seed + 40), u = k * 0.36, how = ink ? { ink } : {}, w = Math.max(0.7, k * 0.09);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const a = x + (i + 0.5) * k, b = y + (j + 0.5) * k * 1.1, L = (pts, closed = false) => D.line((pts.some((p) => p[2] !== undefined) ? curve : poly)(pts.map(([m, n, c]) => [a + m * u, b + n * u, c]), closed), w, how);
    [() => L([[-1, 0.3], [-0.5, -0.3], [0, 0.3], [0.5, -0.3], [1, 0.3]]), // water
      () => D.line(oval(a, b, u * 0.8), w, how).line(oval(a, b, u * 0.2), w, how), // the sun
      () => { L([[-1, 0, 1], [0, -0.6, 0], [1, 0, 1], [0, 0.4, 0]], true); D.line(oval(a, b - u * 0.1, u * 0.3), w, how); }, // an eye
      () => { L([[0, 1], [0, 0], [-0.7, 0], [0.7, 0]]); D.line(oval(a, b - u * 0.5, u * 0.34, u * 0.5), w, how); }, // life
      () => L([[-0.9, 0.7, 1], [-0.7, -0.4, 0], [-0.1, -0.9, 0], [0.4, -0.5, 1], [0, -0.4, 0], [0.4, 0.5, 0], [1, 0.8, 1]]), // a bird
      () => L([[-0.9, -0.5], [0.9, -0.5], [0.9, 0.5], [-0.9, 0.5]], true), // a house
      () => { L([[0, 1, 1], [-0.1, 0, 0], [0.2, -1, 1], [0.6, -0.4, 0], [0.1, 0.3, 1]]); }, // a reed
      () => L([[-1, 0.4, 1], [-0.3, -0.2, 0], [0.4, 0.4, 0], [1, -0.4, 1]]), // a snake
    ][Math.floor(r() * 8)]();
  }
}
function cornice(D, x0, x1, y, h, sun = false) { // a hollow one, with a winged sun on it
  D.shape("cornice", curve([[x0, y, 1], [x0 - h * 0.1, y - h * 0.5], [x0 - h * 0.4, y - h, 1], [x1 + h * 0.4, y - h, 1], [x1 + h * 0.1, y - h * 0.5], [x1, y, 1]]), "straw", { shade: "none" });
  const n = Math.round((x1 - x0) / (h * 0.42));
  for (let i = 0; i < n; i++) { const a = x0 + ((x1 - x0) * i) / n, w = (x1 - x0) / n; D.shape("stripes", box(a, y - h * 0.86, w * 0.62, h * 0.8), ["blue", "vermilion", "green"][i % 3], { shade: "none", w: 0.7 }); }
  D.shape("roll", box(x0 - 3, y - 2, x1 - x0 + 6, h * 0.2), "gamboge", { shade: "none", w: 1.1 });
  if (sun) wingedSun(D, (x0 + x1) / 2, y - h * 0.45, Math.min(h * 0.034, (x1 - x0) / 170));
}
function wingedSun(D, x, y, k) {
  for (const f of [-1, 1]) {
    const q = (a, b, c) => [x + a * k * f, y + b * k, c];
    D.shape("wings", curve([q(8, -9, 1), q(44, -17), q(92, -8, 1), q(80, 1), q(66, 6), q(48, 10), q(26, 12), q(8, 9, 1)]), "blue", { shade: "none", w: 1.2 }).shape("feathers", curve([q(8, -9, 1), q(44, -17), q(92, -8, 1), q(48, -6), q(8, 0, 1)]), "vermilion", { shade: "none", w: 1 });
    for (const a of [18, 30, 42, 54, 66]) D.line(poly([q(a, -4), q(a - 5, 11 - (a - 18) * 0.08)].map((p) => p.slice(0, 2)), false), 0.8);
    D.shape("snakes", curve([q(8, 8, 1), q(20, 14), q(18, 2), q(23, -4, 1), q(27, 4), q(22, 20), q(8, 14, 1)]), "gamboge", { shade: "none", w: 1 });
  }
  D.shape("disc", oval(x, y, 11 * k), "vermilion", { shade: "r", deep: 3 * k });
}
function palmTree(D, x, y, h, lean = 0, seed = 1, k = 1) {
  const r = chance(seed), top = [x + lean, y - h], at = (t) => [x + lean * t * t, y - h * t];
  D.shape("trunks", band([at(0), at(0.05), at(0.35), at(0.7), at(1)], [13 * k, 9 * k, 6.6 * k, 5.6 * k, 6.4 * k]), "umber", { shade: "l", deep: 5 * k });
  for (let t = 0.05; t < 0.97; t += 11 / h) { const [a, b] = at(t); D.line(curve([[a - 6 * k, b - 2], [a, b + 3], [a + 6 * k, b - 2]], false), 0.9); }
  for (const [i, a] of [-100, 100, -72, 74, -44, 46, -122, 124, -16, 18].entries()) {
    const n = (78 + r() * 18) * k, R = Math.PI / 180, e = [top[0] + Math.sin(a * R) * n, top[1] - Math.cos(a * R) * n * 0.62 + n * 0.32], m = [(top[0] + e[0]) / 2 + Math.sin(a * R) * 6 * k, Math.min(top[1], e[1]) - n * 0.16];
    const up = [], low = [];
    for (let j = 0; j <= 8; j++) { const t = j / 8, u = [(1 - t) ** 2 * top[0] + 2 * t * (1 - t) * m[0] + t * t * e[0], (1 - t) ** 2 * top[1] + 2 * t * (1 - t) * m[1] + t * t * e[1]], w = 15 * k * Math.sin(Math.PI * (0.12 + t * 0.88)); up.push([u[0], u[1] - w * 0.3]); low.push([u[0] + (a > 0 ? 3 : -3) * k, u[1] + w * (j % 2 ? 1.25 : 0.7)]); }
    D.shape("fronds", poly([...up, ...low.reverse()]), i % 3 === 2 ? "bottle" : "green", { shade: "none", w: 1.1 });
    D.line(curve([top, m.map((v, q) => (v * 2 + top[q] + e[q]) / 4), e], false), 1);
  }
  for (const [a, b] of [[-9, 7], [2, 11], [11, 6]]) D.shape("dates", oval(top[0] + a * k, top[1] + b * k, 5.5 * k, 7 * k), "vermilion", { shade: "none", w: 1 });
}
function sphinx(D, x, y, k, f = 1) {
  const q = (list) => list.map(([a, b, c]) => [x + a * k * f, y + b * k, c]);
  D.shape("plinths", box(x - 62 * k, y - 20 * k, 124 * k, 20 * k), "stone", { shade: "b", deep: 6 * k });
  D.shape("sphinxes", curve(q([[-52, -20, 1], [-56, -40], [-44, -56], [-10, -58], [14, -72], [30, -60], [30, -34], [58, -32], [62, -20, 1]])), "gamboge", { shade: "b", deep: 7 * k });
  D.shape("sphinxes", curve(q([[-50, -21, 1], [-50, -38], [-34, -44], [-22, -32], [-14, -21, 1]])), "gamboge", { shade: "none", w: 1.2 });
  D.shape("nemes", curve(q([[10, -58, 1], [8, -84], [20, -98], [34, -92], [36, -80, 1], [28, -76], [30, -52, 1]])), "blue", { shade: "none" });
  for (const v of [-86, -78, -70, -62]) D.line(poly(q([[9, v], [27, v - 2]]).map((p) => p.slice(0, 2)), false), 1, { ink: "#f7f0dd" });
  D.shape("faces", curve(q([[27, -90, 1], [36, -88], [37, -82], [41, -77, 1], [37, -75], [36, -67], [28, -65, 1]])), "gamboge", { shade: "none", w: 1.2 }).line(poly(q([[31, -82], [35, -82]]).map((p) => p.slice(0, 2)), false), 1.2);
}
function seated(D, x, y, k, f = 1) { // one of the kings in stone
  const q = (list) => list.map(([a, b, c]) => [x + a * k * f, y + b * k, c]);
  D.shape("plinths", box(x - 44 * k, y - 26 * k, 88 * k, 26 * k), "stone", { shade: "b", deep: 7 * k });
  D.shape("statues", poly(q([[-36, -26], [-36, -96], [0, -96], [0, -26]])), "stone", { shade: "l", deep: 8 * k });
  D.shape("statues", curve(q([[-24, -92, 1], [-26, -140], [-18, -164], [8, -164], [14, -140], [12, -112], [34, -108], [36, -90], [32, -40], [42, -32], [42, -26, 1], [16, -26, 1], [14, -84], [-24, -84, 1]])), "stone", { shade: "l", deep: 9 * k });
  D.shape("statues", band(q([[-6, -156], [-4, -122], [24, -112]]).map((p) => p.slice(0, 2)), [7 * k, 6 * k, 4 * k]), "stone", { shade: "none", w: 1.2 });
  D.shape("nemes", curve(q([[-10, -150, 1], [-16, -176], [-8, -198], [6, -202], [16, -192, 1], [8, -182], [12, -150, 1]])), "blue", { shade: "none" });
  D.shape("statues", curve(q([[6, -192, 1], [16, -190], [17, -182], [21, -176, 1], [17, -174], [15, -164], [5, -166, 1]])), "stone", { shade: "none", w: 1.2 });
}
function pylon(D, x0, x1, y, h, flags = 2) { // half a gate
  const s = h * 0.09;
  for (let i = 0; i < flags; i++) { const x = x0 + ((x1 - x0) * (i + 1)) / (flags + 1); D.shape("poles", box(x - 3, y - h - 74, 6, h + 74), "umber", { shade: "none", w: 1 }); D.shape("pennants", curve([[x + 3, y - h - 72, 1], [x + 24, y - h - 66], [x + 52, y - h - 74, 1], [x + 34, y - h - 58], [x + 48, y - h - 48, 1], [x + 20, y - h - 50], [x + 3, y - h - 46, 1]]), i % 2 ? "crimson" : "sky", { shade: "none", w: 1.1 }); }
  D.shape("pylons", poly([[x0, y], [x0 + s, y - h + 22], [x1 - s, y - h + 22], [x1, y]]), "gamboge", { shade: "r", deep: 16, tone: 8 });
  cornice(D, x0 + s, x1 - s, y - h + 22, 24);
  // the king, very large, among his enemies' names
  const m = (x0 + x1) / 2, b = y - h * 0.3, k = h / 300, q = (list) => list.map(([u, v, c]) => [m + u * k, b + v * k, c]);
  D.shape("carving", curve(q([[-22, 56, 1], [-8, 14], [-14, -10], [-16, -48], [-30, -64], [-44, -92, 1], [-36, -96, 1], [-22, -72], [-8, -76], [-8, -94], [-2, -112], [10, -108], [12, -92], [6, -78], [16, -70], [36, -72, 1], [36, -64, 1], [14, -58], [12, -14], [24, 6], [40, 52, 1], [28, 54, 1], [6, 20], [-8, 56, 1]])), "umber", { shade: "none", w: 1.3 }).shape("carving", poly(q([[-15, -22], [13, -22], [24, 12], [-14, 14]]).map((p) => p.slice(0, 2))), null, { shade: "none", w: 1.1 });
  D.line(poly(q([[-40, -100], [-10, -128]]).map((p) => p.slice(0, 2)), false), 2.4);
  glyphs(D, x0 + s + 8, y - h + 46, Math.floor((x1 - x0 - 2 * s - 16) / 17), 2, 17, Math.round(x0));
}

function frieze(D) {
  D.shape("beams", box(-10, -10, 1020, 34), "gamboge", { shade: "none", tone: 9 });
  glyphs(D, 0, 2, 50, 1, 20, 3);
  for (let i = 0; i < 48; i++) D.shape("stripes", box(i * 21, 30, 13, 34), ["blue", "vermilion", "green"][i % 3], { shade: "none", w: 0.9 });
  D.shape("roll", box(-10, 22, 1020, 9), "vermilion", { shade: "none" }).shape("roll", box(-10, 63, 1020, 10), "gamboge", { shade: "b", deep: 4 });
}

// ---- wings and borders -----------------------------------------------------------------------------
const wings = {
  lacquer(D) { // a red pillar, a paper screen and a paper lantern
    D.shape("walls", box(-10, 50, 74, 80), "straw", { shade: "none" });
    paperScreen(D, -10, 120, 74, 400);
    D.shape("sills", box(-10, 516, 90, 44), "umber", { shade: "b", deep: 8 });
    D.shape("pillars", box(64, 60, 32, 470), "vermilion", { shade: "r", deep: 11 }).shape("bases", box(56, 520, 48, 40), "stone", { shade: "r", deep: 10 }).shape("bands", box(61, 150, 38, 12), "gamboge", { shade: "none" }).shape("bands", box(61, 490, 38, 12), "gamboge", { shade: "none" });
    D.shape("beams", box(-10, 74, 156, 22), "vermilion", { shade: "b", deep: 6 }).shape("beams", poly([[52, 50], [108, 50], [98, 74], [62, 74]]), "vermilion", { shade: "none" });
    D.shape("tiles", curve([[-10, -10, 1], [84, -10, 1], [130, 24], [178, 34, 1], [140, 52], [-10, 54, 1]]), "bottle", { shade: "b", deep: 12 });
    for (const x of [10, 38, 66, 94, 122]) D.line(curve([[x - 6, -8], [x, 26], [x + 8, 51]], false), 0.9);
    paperLantern(D, 132, 158, 1.5);
  },
  bamboo(D) {
    const r = chance(19);
    for (const [x, w, top] of [[8, 13, -10], [40, 16, -10], [70, 12, 60], [94, 10, 150]]) {
      D.shape("canes", box(x - w / 2, top, w, 560 - top), "green", { shade: "r", deep: 4, tone: 4 });
      for (let y = 540 - r() * 40; y > top; y -= 66 + r() * 14) D.shape("joints", box(x - w / 2 - 2, y, w + 4, 5), "bottle", { shade: "none", w: 1 });
    }
    for (let i = 0; i < 40; i++) {
      const x = 6 + r() * 100, y = 20 + r() * 420, a = (r() - 0.35) * 1.8, n = 24 + r() * 16, e = [x + Math.sin(a) * n, y + Math.cos(a) * n];
      D.shape("leaves", curve([[x, y, 1], [(x + e[0]) / 2 + 5, (y + e[1]) / 2 - 2], [...e, 1], [(x + e[0]) / 2 - 5, (y + e[1]) / 2 + 2]]), "bottle", { shade: "none", w: 1 });
    }
    stoneLantern(D, 122, 560, 1.15);
  },
  marble(D) { // an end of the terrace: a pillar, and an urn that nobody waters
    D.shape("shafts", box(-10, 40, 78, 480), null, { shade: "r", deep: 22 });
    for (const x of [8, 26, 44]) D.line(poly([[x, 48], [x, 512]], false), 1);
    D.shape("capitals", poly([[-10, -10], [96, -10], [90, 18], [72, 44], [-10, 44]]), "stone", { shade: "b", deep: 12 }).line(curve([[72, 40], [88, 34], [84, 20], [74, 26]], false), 1.6);
    D.shape("bases", box(-10, 516, 96, 44), "stone", { shade: "b", deep: 10 });
    D.shape("urns", curve([[92, 560, 1], [100, 548], [94, 540], [82, 512], [88, 486, 1], [144, 486, 1], [150, 512], [136, 540], [130, 548], [138, 560, 1]]), "sky", { shade: "r", deep: 12 }).shape("urns", box(82, 480, 68, 8), "sky", { shade: "none" });
    for (const [a, b] of [[-22, -52], [-9, -78], [6, -62], [20, -44]]) D.line(curve([[116 + a * 0.3, 480], [116 + a * 0.7, 480 + b * 0.6], [116 + a * 1.4, 480 + b]], false), 1.4).line(curve([[116 + a * 0.6, 480 + b * 0.5], [110 + a * 1.2, 482 + b * 0.6]], false), 1.1);
  },
  leaning(D) { // a house in Carcosa
    D.shape("houses", poly([[-10, 560], [-10, 30], [84, 58], [118, 560]]), "purple", { shade: "r", deep: 26, tone: 9 });
    D.shape("roofs", poly([[-10, 70], [-10, -10], [30, -10], [104, 78]]), "black", { shade: "none" });
    for (const [y, x] of [[120, 14], [250, 24], [380, 32]]) D.shape("windows", curve([[x, y + 78, 1], [x + 2, y + 18], [x + 22, y, 1], [x + 44, y + 20], [x + 46, y + 80, 1]]), "black", { shade: "none" }).line(poly([[x + 22, y], [x + 24, y + 79]], false), 1);
    D.shape("doors", curve([[30, 560, 1], [30, 510], [54, 486, 1], [80, 512], [82, 560, 1]]), "black", { shade: "none" });
    D.shape("fog", curve([[-10, 562, 1], [-10, 530, 1], [30, 518], [64, 534], [104, 522], [150, 540], [178, 562, 1]]), null, { shade: "none" });
  },
  rags(D) {
    D.shape("dark", box(-10, -10, 92, 570), "black", { shade: "none" });
    const r = chance(41);
    for (const [x, y, w, h] of [[34, -8, 76, 420], [-14, -8, 74, 520], [78, -8, 52, 240], [6, 250, 60, 300]]) tatter(D, x, y, w, h, r);
  },
  pine(D) {
    pine(D, 44, 560, 1.86, 2);
    const r = chance(9);
    for (const [x, y, k] of [[14, 536, 26], [92, 546, 24], [54, 552, 20]]) D.shape("bushes", puffs(x, y, k * 1.4, k, 9, r), "green", { shade: "l", deep: 8 });
  },
  tiles(D) { // a pillar of the court, on its tiles, and a carpet hung out
    D.shape("walls", box(-10, -10, 74, 570), "straw", { shade: "none" });
    D.shape("tiles", box(-10, 380, 74, 180), "blue", { shade: "none" });
    for (const x of [6, 40]) for (let y = 398; y < 550; y += 34) D.shape("stars8", poly([...Array(16)].map((_, i) => [x + Math.sin(i * 0.3927) * (i % 2 ? 8 : 15), y - Math.cos(i * 0.3927) * (i % 2 ? 8 : 15)])), (x + y) % 3 ? null : "gamboge", { shade: "none", w: 1 });
    D.shape("carpet", box(-6, 120, 62, 214), "crimson", { shade: "none" }).shape("carpets", box(2, 130, 46, 194), "bottle", { shade: "none", w: 1 });
    for (const y of [166, 226, 286]) D.shape("medallions", poly([[25, y - 26], [43, y], [25, y + 26], [7, y]]), "gamboge", { shade: "none", w: 1.1 }).shape("medallion", poly([[25, y - 13], [34, y], [25, y + 13], [16, y]]), "crimson", { shade: "none", w: 1 });
    for (let x = -4; x < 58; x += 7) D.line(poly([[x, 334], [x, 344]], false), 1.4);
    D.shape("pillar", box(74, 84, 40, 446), null, { shade: "r", deep: 13 });
    D.shape("capitals", poly([[62, 34], [126, 34], [116, 86], [72, 86]]), "gamboge", { shade: "r", deep: 12 }).shape("capitals", box(58, 20, 72, 16), "gamboge", { shade: "none" });
    for (const y of [48, 62, 76]) D.line(poly([[66, y], [122, y]], false), 1);
    D.shape("arches", curve([[58, 22, 1], [130, 22, 1], [138, -10, 1], [50, -10, 1]]), "vermilion", { shade: "none" });
    D.shape("capitals", box(66, 526, 56, 34), "gamboge", { shade: "r", deep: 10 });
  },
  attic(D) { // the slope of the roof coming down, and a rope of washing
    D.shape("plaster", poly([[-10, -10], [90, -10], [128, 560], [-10, 560]]), "straw", { shade: "r", deep: 16 });
    D.shape("rafters", poly([[74, -10], [104, -10], [150, 560], [116, 560]]), "umber", { shade: "r", deep: 10 });
    for (const y of [90, 320]) D.shape("rafters", poly([[-10, y + 34], [86 + y * 0.06, y], [88 + y * 0.06, y + 20], [-10, y + 56]]), "umber", { shade: "b", deep: 5 });
    D.line(curve([[-5, 190], [40, 208], [98, 196]], false), 1.4);
    D.shape("washing", poly([[10, 197], [50, 208], [54, 280], [40, 274], [28, 282], [12, 274]]), null, { shade: "r", deep: 8 }).shape("stocking", curve([[64, 207, 1], [78, 206, 1], [77, 246], [92, 262], [84, 272], [66, 258]]), "crimson", { shade: "none" });
    D.shape("bottle", curve([[18, 508, 1], [18, 470], [26, 456], [26, 436, 1], [36, 436, 1], [36, 456], [44, 470], [44, 508, 1]]), "bottle", { shade: "r", deep: 6 }).shape("candle", box(28, 412, 7, 24), null, { shade: "none", w: 1.1 });
    D.shape("books", box(-6, 508, 92, 13), "crimson", { shade: "none" }).shape("books", box(0, 521, 80, 14), "blue", { shade: "none" }).shape("books", box(-8, 535, 98, 26), "umber", { shade: "none" });
  },
  shops(D) { // a corner of the Latin Quarter
    D.shape("walls", box(-10, -10, 120, 570), "rose", { shade: "r", deep: 14 });
    for (const y of [70, 190]) D.shape("lights", box(22, y, 48, 72), "gamboge", { shade: "none" }).line(poly([[46, y], [46, y + 72]], false), 1.6).line(poly([[22, y + 34], [70, y + 34]], false), 1.6).shape("shutters", box(2, y - 3, 18, 78), "green", { shade: "none" }).shape("shutters", box(72, y - 3, 18, 78), "green", { shade: "none" }).shape("snow", puffs(46, y + 78, 40, 8, 9, chance(y), 0.07), null, { shade: "none" });
    D.shape("signs", band([[104, 300], [150, 300]], [2, 2]), "black", { shade: "none" }).shape("signs", curve([[118, 316, 1], [124, 334], [116, 356], [136, 366], [156, 356], [148, 334], [154, 316, 1]]), "gamboge", { shade: "r", deep: 8 });
    D.shape("shopfronts", box(-6, 372, 108, 150), "gamboge", { shade: "none" }).line(poly([[48, 372], [48, 522]], false), 2);
    for (const [x, y, k] of [[14, 440, "crimson"], [34, 440, "green"], [66, 440, "sky"], [86, 440, "purple"], [22, 506, "umber"], [76, 506, "crimson"]]) D.shape("sweets", box(x - 8, y - 26, 16, 26), k, { shade: "none", w: 1.1 }).line(oval(x, y - 30, 7, 4), 1);
    D.line(poly([[-6, 441], [102, 441]], false), 1.6).line(poly([[-6, 507], [102, 507]], false), 1.6);
    D.shape("awnings", curve([[-10, 330, 1], [104, 330, 1], [130, 376, 1], [112, 386], [94, 378], [76, 388], [58, 378], [40, 388], [22, 378], [4, 388], [-10, 380, 1]]), "crimson", { shade: "b", deep: 8 });
    D.shape("shopfronts", box(-10, 520, 122, 40), "bottle", { shade: "none" });
  },
  plane(D) {
    plane(D, 50, 560, 2.1, 3);
    D.shape("snow", curve([[-10, 562, 1], [-10, 520, 1], [30, 510], [84, 530], [138, 526], [176, 562, 1]]), null, { shade: "none" });
    for (const [a, b] of [[-19, 134], [54, 86], [128, 118]]) D.shape("snow", puffs(a, b, 17, 7, 6, chance(b), 0.08), null, { shade: "none", w: 1.2 });
    for (const [a, b, c] of [[40, 300, 40], [48, 390, 30], [36, 470, 36]]) D.shape("bark", curve([[a, b], [a + 12, b - c * 0.4], [a + 20, b + 4], [a + 9, b + c * 0.4]]), "straw", { shade: "none", w: 1 });
  },
  brick(D) { // a corner of Halpine Court, with the snow on it
    stones(D, "bricks", -10, 0, 104, 560, "vermilion", 30, 14);
    D.shape("quoins", box(88, 0, 14, 560), "stone", { shade: "r", deep: 5 });
    for (const y of [90, 300]) {
      D.shape("windows", box(20, y, 48, 84), "gamboge", { shade: "none" }).line(poly([[44, y], [44, y + 84]], false), 1.6).line(poly([[20, y + 42], [68, y + 42]], false), 1.6);
      D.shape("snow", curve([[12, y + 94, 1], [14, y + 82], [44, y + 77], [74, y + 82], [78, y + 94, 1]]), null, { shade: "b", deep: 4 });
    }
    D.shape("snow", curve([[-10, 560, 1], [-10, 470, 1], [40, 462], [86, 492], [126, 520], [160, 560, 1]]), null, { shade: "r", deep: 14 });
  },
  books(D) {
    D.shape("shelves", box(-10, 0, 116, 560), "umber", { shade: "none" });
    const r = chance(61);
    for (let y = 8; y < 540; y += 76) {
      D.shape("backs", box(-4, y, 98, 64), "sepia", { shade: "none", tone: 4 });
      books(D, -4, 94, y + 64, 46, r);
      D.shape("labels", box(34, y + 65, 26, 9), null, { shade: "none", w: 0.8 });
    }
    D.shape("shelves", box(94, 0, 14, 560), "umber", { shade: "r", deep: 5 });
  },
  gilt(D) { // the shelves of the Peacock Room
    D.shape("leather", box(-10, 0, 112, 560), "bottle", { shade: "l", deep: 14 });
    for (let y = 16; y < 540; y += 92) {
      D.shape("gilding", box(-10, y + 72, 118, 7), "gamboge", { shade: "none" });
      vase(D, 24, y + 72, 0.8 + (y % 3) * 0.1);
      vase(D, 68, y + 72, 0.95 - (y % 3) * 0.12);
    }
    for (const x of [-4, 45, 96]) D.shape("gilding", box(x, 0, 7, 560), "gamboge", { shade: "r", deep: 2 });
  },
  blossom(D) {
    const r = chance(71);
    D.shape("trunks", curve([[-10, 560, 1], [-10, 90, 1], [36, 60, 1], [40, 200], [58, 330], [46, 440], [72, 530], [96, 560, 1]]), "sepia", { shade: "r", deep: 14 });
    D.shape("trunks", band([[38, 300], [84, 210], [150, 150]], [15, 9, 4]), "sepia", { shade: "b", deep: 5 });
    for (const y of [420, 350, 260]) D.line(curve([[2, y], [18, y + 5], [36, y - 3]], false), 1.4);
    for (const [x, y, k] of [[40, 60, 84], [122, 90, 60], [150, 160, 44], [30, 170, 50], [92, 214, 34]]) cherry(D, x, y, k, r);
  },
  tree(D) {
    const r = chance(21);
    D.shape("trunks", curve([[-10, 560, 1], [-10, 0, 1], [70, 0, 1], [62, 130], [74, 210], [66, 330], [84, 470], [132, 548], [140, 560, 1]]), "umber", { shade: "r", deep: 26 });
    for (const [x, a, b] of [[14, 60, 520], [34, 90, 470], [50, 150, 420]]) D.line(curve([[x, a], [x + 8, (a + b) / 2], [x - 4, b]], false), 1.1);
    D.shape("trunks", curve([[60, 226, 1], [96, 180], [132, 158, 1], [138, 168, 1], [106, 200], [72, 262, 1]]), "umber", { shade: "none" });
    for (const [x, y, k] of [[132, 146, 50], [60, 60, 86], [120, 62, 62], [40, 150, 46]]) {
      D.shape("leaves", puffs(x, y, k, k * 0.74, 11, r), "green", { shade: "l", deep: k * 0.3 });
      for (let i = 0; i < 7; i++) {
        const a = x + (r() - 0.4) * k * 1.2, b = y + (r() - 0.6) * k * 0.9;
        D.line(curve([[a - 7, b], [a - 3, b - 5], [a, b, 1], [a + 4, b - 5], [a + 8, b]], false), 1);
      }
    }
    for (const [x, y, k] of [[30, 540, 40], [96, 548, 30]]) D.shape("leaves", puffs(x, y, k, k * 0.7, 9, r), "green", { shade: "l", deep: 10 });
  },
  rock(D) {
    rock(D, [[-10, 560], [-10, 0], [96, 0], [70, 60], [104, 116], [66, 190], [92, 260], [60, 330], [104, 390], [92, 450], [146, 500], [170, 560]]);
    D.line(poly([[20, 40], [40, 120], [18, 200], [44, 300], [20, 380], [50, 480]], false), 1.2);
  },
  room(D) {
    D.shape("panels", box(-10, 0, 100, 560), "umber", { shade: "l", deep: 16 });
    for (const [y, h] of [[40, 150], [214, 150], [388, 130]]) D.shape("panels", box(14, y, 54, h), "umber", { shade: "l", deep: 7 });
    D.shape("posts", box(88, 0, 20, 560), "sepia", { shade: "r", deep: 8 });
  },
  palace(D) {
    pillar(D, 74, 560, 54, 560);
    D.shape("hangings", curve([[-10, 0, 1], [120, 0, 1], [104, 110], [48, 196], [38, 210, 1], [46, 330], [56, 440, 1], [-10, 452, 1]]), "crimson", { shade: "r", deep: 20 });
    for (const x of [8, 24]) D.line(curve([[x + 26, 10], [x + 12, 190], [x, 430]], false), 1);
    D.shape("fringe", band([[-10, 206], [20, 214], [42, 204]], [6, 6, 6]), "gamboge", { shade: "none" });
  },
  street(D) {
    D.shape("houses", poly([[-10, 560], [-10, 40], [104, 40], [104, 560]]), "vermilion", { shade: "r", deep: 20 });
    D.shape("tiles", poly([[-10, 60], [-10, 0], [70, 0], [124, 60]]), "sepia", { shade: "b", deep: 12 });
    D.shape("timbers", box(-10, 250, 130, 16), "umber", { shade: "none" });
    for (const y of [100, 300]) {
      D.shape("windows", box(26, y, 48, 72), "gamboge", { shade: "none" });
      D.line(poly([[50, y], [50, y + 72]], false), 1.6).line(poly([[26, y + 36], [74, y + 36]], false), 1.6);
      for (const x of [12, 74]) D.shape("shutters", box(x, y - 2, 14, 76), "bottle", { shade: "l", deep: 4 });
    }
    D.shape("doors", box(24, 440, 54, 120), "umber", { shade: "l", deep: 9 });
  },
  sails(D) {
    D.shape("masts", box(34, 0, 24, 560), "umber", { shade: "r", deep: 9 });
    D.shape("sails", curve([[-10, 40, 1], [150, 60, 1], [128, 150], [150, 262, 1], [60, 280], [-10, 262, 1]]), null, { shade: "b", deep: 22 });
    D.shape("masts", box(-10, 48, 170, 10), "umber", { shade: "none" });
    for (const x of [90, 112, 134]) D.line(poly([[46 + (x - 90) * 0.3, 40], [x + 30, 560]], false), 1.6);
    for (let y = 300; y < 560; y += 34) D.line(poly([[70 + (y - 300) * 0.24, y], [104 + (y - 300) * 0.22, y]], false), 1.6);
    D.shape("barrels", curve([[-8, 480, 1], [48, 480, 1], [56, 520], [48, 560, 1], [-8, 560, 1]]), "umber", { shade: "r", deep: 12 });
  },
  hedge(D) {
    const r = chance(51);
    D.shape("leaves", curve([[-10, 560, 1], [-10, 120, 1], [40, 96], [84, 130], [96, 200], [92, 400], [108, 560, 1]]), "green", { shade: "l", deep: 24 });
    for (let i = 0; i < 26; i++) {
      const a = 4 + r() * 78, b = 130 + r() * 410;
      D.line(curve([[a - 7, b], [a - 3, b - 5], [a, b, 1], [a + 4, b - 5], [a + 8, b]], false), 1);
    }
    for (const [x, h] of [[112, 300], [140, 230]]) hollyhock(D, x, 560, h, x);
  },
  fairy(D) {
    const r = chance(13);
    for (const [x, y, k] of [[20, 500, 70], [90, 530, 48], [16, 380, 56], [60, 300, 44], [20, 220, 54], [66, 130, 48], [24, 50, 66]]) {
      D.shape("petals", puffs(x, y, k, k * 0.92, 6, r, 0.2), "rose", { shade: "l", deep: 12 }).shape("hearts", oval(x, y, k * 0.26), "gamboge", { shade: "l", deep: 5 });
      for (let i = 0; i < 6; i++) D.line(poly([[x + Math.cos(i * 1.047) * k * 0.3, y + Math.sin(i * 1.047) * k * 0.3], [x + Math.cos(i * 1.047) * k * 0.66, y + Math.sin(i * 1.047) * k * 0.62]], false), 1);
    }
  },
  lotus(D) { // a painted column, with a piece of wall behind it
    D.shape("walls", box(-10, -10, 60, 550), "gamboge", { shade: "none", tone: 9 });
    glyphs(D, -8, 60, 2, 17, 25, 9);
    lotusColumn(D, 88, 560, 78, 556);
  },
  palm(D) {
    palmTree(D, 64, 548, 410, 26, 5, 1.35);
    palmTree(D, 26, 556, 250, -20, 9, 1);
    rock(D, [[-10, 560], [-10, 470], [22, 456], [48, 478], [84, 470], [112, 506], [150, 520], [164, 560]], "rocks", "vermilion");
    for (const [x, h] of [[96, 70], [108, 92], [122, 62], [134, 80]]) { D.line(curve([[x, 540], [x + 2, 540 - h * 0.6], [x + 6, 540 - h]], false), 2); for (const a of [-1, -0.5, 0, 0.5, 1]) D.line(poly([[x + 6, 540 - h], [x + 6 + a * 15, 524 - h + Math.abs(a) * 8]], false), 1.3); }
  },
  osiris(D) { // a king in stone, holding up the roof
    D.shape("walls", box(-10, -10, 74, 570), "stone", { shade: "none", tone: 6 });
    D.shape("pillars", box(44, -10, 96, 540), "stone", { shade: "r", deep: 14 }).shape("bases", box(30, 526, 126, 34), "stone", { shade: "b", deep: 9 });
    const X = 92;
    D.shape("statues", curve([[X - 24, 526, 1], [X - 26, 440], [X - 34, 330], [X - 38, 260], [X - 26, 232], [X, 226], [X + 26, 232], [X + 38, 260], [X + 34, 330], [X + 26, 440], [X + 24, 526, 1]]), "sepia", { shade: "l", deep: 13, tone: 6 });
    D.shape("statues", curve([[X - 19, 190], [X - 17, 218], [X, 238], [X + 17, 218], [X + 19, 190], [X, 172]]), "sepia", { shade: "none", tone: 6 }).shape("crowns", curve([[X - 20, 188, 1], [X - 22, 140], [X - 10, 110], [X, 92], [X + 10, 110], [X + 22, 140], [X + 20, 188, 1], [X, 180]]), "stone", { shade: "l", deep: 8 });
    for (const a of [-7, 7]) D.line(curve([[X + a - 5, 200], [X + a, 197], [X + a + 5, 200], [X + a, 203]]), 1.4, { ink: "#f7f0dd" });
    D.line(curve([[X - 6, 218], [X, 221], [X + 6, 218]], false), 1.4, { ink: "#f7f0dd" }).shape("beards", box(X - 5, 234, 10, 36), "sepia", { shade: "none", w: 1.2 });
    for (const f of [-1, 1]) D.shape("sceptres", band([[X + f * 26, 256], [X - f * 14, 318]], [3, 3]), "gamboge", { shade: "none", w: 1.2 });
    glyphs(D, X - 12, 350, 1, 7, 24, 5, "#f7f0dd");
  },
};
const borders = {
  frieze: (D) => frieze(D),
  winged(D) {
    frieze(D);
    wingedSun(D, 500, 84, 1.9);
  },
  fronds(D) {
    const r = chance(71);
    for (const [i, x] of lin(-10, 1010, 24).entries()) {
      const n = 74 + r() * 40, a = (r() - 0.5) * 90, e = [x + a, n], up = [], low = [];
      for (let j = 0; j <= 9; j++) { const t = j / 9, u = [x + a * t + Math.sin(t * 3) * 7, -14 + (n + 14) * t], w = 20 * Math.sin(Math.PI * (0.15 + t * 0.85)); up.push([u[0] - w * (j % 2 ? 1.2 : 0.7), u[1] + (j % 2 ? 9 : 0)]); low.push([u[0] + w * (j % 2 ? 1.2 : 0.7), u[1] + (j % 2 ? 9 : 0)]); }
      D.shape("fronds", poly([...up, ...low.reverse()]), i % 2 ? "green" : "bottle", { shade: "none", w: 1.2 }).line(curve([[x, -14], [x + a * 0.5 + 7, n / 2], e], false), 1.1);
    }
  },
  eaves(D) {
    D.shape("tiles", curve([[-10, 0, 1], [1010, 0, 1], [1010, 30, 1], [850, 45], [500, 50], [150, 45], [-10, 30, 1]]), "bottle", { shade: "b", deep: 10 });
    for (const x of lin(10, 990, 34)) D.line(poly([[x, 0], [x, 42]], false), 0.9);
    for (const [i, x] of lin(120, 880, 6).entries()) paperLantern(D, x, 72, 0.86, i % 2 ? "gamboge" : "vermilion");
  },
  willows(D) {
    const r = chance(61);
    for (const x of lin(0, 1000, 10)) D.shape("leaves", puffs(x, 4 + r() * 8, 66, 30, 9, r, 0.12), "green", { shade: "b", deep: 9 });
    for (const x of lin(6, 994, 52)) {
      const n = 38 + r() * 46;
      D.line(curve([[x, 14], [x + 3, 14 + n * 0.5], [x - 2, 14 + n]], false), 1);
      for (let j = 2; j < 8; j++) D.shape("leaves", oval(x + (j % 2 ? 5 : -5), 14 + (n * j) / 8, 2.6, 6), "green", { shade: "none", w: 0.7 });
    }
  },
  swags(D) {
    D.shape("hangings", curve([[-10, 0, 1], [1010, 0, 1], [1010, 34, 1], ...lin(1010, -10, 9).slice(1).flatMap((x) => [[x + 64, 86], [x, 34, 1]])]), "purple", { shade: "b", deep: 14 });
    for (const x of lin(117, 882, 7)) D.shape("tassels", curve([[x - 6, 26, 1], [x + 6, 26, 1], [x + 9, 60, 1], [x, 66], [x - 9, 60, 1]]), "grey", { shade: "none" });
    for (const x of lin(54, 946, 8)) D.line(curve([[x - 40, 22], [x, 52], [x + 40, 22]], false), 1).line(curve([[x - 46, 10], [x, 32], [x + 46, 10]], false), 0.8);
  },
  rags(D) {
    const r = chance(73);
    for (const x of lin(-20, 930, 13)) tatter(D, x, -8, 92, 74 + r() * 52, r);
  },
  lanterns(D) { // across the street, for Christmas Eve
    for (const [a, b] of [[-20, 260], [240, 520], [500, 780], [760, 1020]]) {
      D.line(curve([[a, 6], [(a + b) / 2, 46], [b, 6]], false), 1.6);
      for (const [i, k] of ["crimson", "gamboge", "green", "gamboge", "blue"].entries()) {
        const t = (i + 0.5) / 5, x = a + (b - a) * t, y = 6 + 160 * t * (1 - t);
        D.shape("lanterns" + (i % 3), oval(x, y + 20, 12, 15), k, { shade: "none" }).line(poly([[x - 7, y + 5], [x + 7, y + 5]], false), 2).line(poly([[x - 7, y + 35], [x + 7, y + 35]], false), 2).line(curve([[x - 5, y + 7], [x - 7, y + 20], [x - 5, y + 33]], false), 0.8).line(curve([[x + 5, y + 7], [x + 7, y + 20], [x + 5, y + 33]], false), 0.8);
      }
    }
  },
  bare(D) { // branches, with the snow on them
    const r = chance(71);
    for (const [x0, y0, x1, s] of [[-20, 10, 420, 1], [1020, 8, 560, -1], [300, -6, 640, 1]]) {
      const n = 7, pts = lin(x0, x1, n).map((x, i) => [x, y0 + 14 + 9 * Math.sin(i * 1.7) + i * 2]);
      for (let i = 1; i < n; i++) for (const d of [-1, 1]) {
        const [x, y] = pts[i], l = 24 + r() * 26;
        D.line(curve([[x, y], [x + s * l * 0.6, y + d * l * 0.5 + 8], [x + s * l * 1.2, y + d * l * 0.7 + 16]], false), 2).line(curve([[x + s * l * 0.6, y + d * l * 0.5 + 8], [x + s * l * 0.7, y + d * l * 0.5 + 26]], false), 1.2);
      }
      D.shape("branches", band(pts, lin(8, 2, n)), "umber", { shade: "b", deep: 4 });
      D.shape("snow", curve([...pts.map(([x, y], i) => [x, y - 9 + i]), ...pts.map(([x, y]) => [x, y - 3]).reverse()]), null, { shade: "none", w: 1 });
    }
  },
  blossoms(D) {
    const r = chance(37);
    for (const x of lin(-20, 1020, 14)) cherry(D, x, 6 + r() * 18, 54 + r() * 18, r);
  },
  gilding(D) {
    D.shape("leather", curve([[-10, 0, 1], [1010, 0, 1], [1010, 60, 1], ...lin(1010, -10, 13).slice(1).flatMap((x) => [[x + 42, 88], [x, 60, 1]])]), "bottle", { shade: "b", deep: 12 });
    for (const x of lin(32, 968, 12)) eyes(D, x, 34, 24);
    D.shape("gilding", box(-10, 0, 1020, 9), "gamboge", { shade: "none" });
  },
  leaves(D) {
    const r = chance(33);
    for (const x of lin(-20, 1020, 13)) {
      const k = 58 + r() * 18, y = 6 + r() * 16;
      D.shape("leaves", puffs(x, y, k, k * 0.86, 11, r), "green", { shade: "l", deep: 14 });
      for (let i = 0; i < 4; i++) {
        const a = x + (r() - 0.4) * k, b = y + 10 + r() * k * 0.5;
        D.line(curve([[a - 7, b], [a - 3, b - 5], [a, b, 1], [a + 4, b - 5], [a + 8, b]], false), 1);
      }
    }
  },
  clouds(D) {
    clouds(D, lin(0, 1000, 7).map((x, i) => [x, 8 + (i % 2) * 14, 110]), null, 8);
  },
  beams(D) {
    D.shape("beams", box(-10, 0, 1020, 34), "sepia", { shade: "b", deep: 10 });
    for (const x of lin(70, 930, 8)) D.shape("beams", poly([[x - 16, 30], [x + 16, 30], [x + 12, 68], [x - 12, 68]]), "umber", { shade: "r", deep: 8 });
  },
  rocks(D) {
    const r = chance(5), pts = [[-10, 0], [1010, 0], [1010, 60]];
    for (let x = 960; x > 0; x -= 46) pts.push([x + 14, 34 + r() * 18], [x, 62 + r() * 44]);
    rock(D, [...pts, [-10, 50]]);
  },
  drapes(D) {
    drape(D, "hangings", -10, 1010, -6, 88, 6, "crimson");
    for (const x of lin(160, 840, 5)) D.shape("fringe", curve([[x - 7, 26, 1], [x + 7, 26, 1], [x + 9, 58, 1], [x, 66], [x - 9, 58, 1]]), "gamboge", { shade: "l", deep: 5 });
  },
  rigging(D) {
    D.shape("sails", curve([[-10, 0, 1], [1010, 0, 1], [1010, 44, 1], [750, 74], [500, 48, 1], [250, 74], [-10, 44, 1]]), null, { shade: "b", deep: 16 });
    for (const x of lin(60, 940, 12)) D.line(poly([[x, 0], [x + 8, 50]], false), 1.4);
  },
};

// ---- the scenes ------------------------------------------------------------------------------------
// name: [title, wing, border, backdrop, what else]
export const SCENES = {
  mill: ["The Mill by the River", "tree", "leaves", (D) => {
    sky(D);
    clouds(D, [[180, 90, 90], [470, 60, 80], [850, 100, 96]]);
    hills(D, 330, [[140, 60], [300, 10], [520, 50], [760, 80], [900, 40]], "hills", "bottle", 6);
    rock(D, [[520, 430], [548, 352], [580, 330], [602, 268], [650, 250], [742, 246], [790, 270], [812, 332], [850, 356], [878, 430]]);
    windmill(D, 690, 250, 1.05);
    D.shape("bridge", poly([[602, 268], [500, 300], [440, 372], [448, 378], [508, 312], [604, 282]]), "umber", { shade: "none" });
    D.shape("river", curve([[-10, 404, 1], [300, 392], [600, 416], [1010, 396, 1], [1010, 510, 1], [-10, 510, 1]]), "blue", { shade: "none" });
    const r = chance(3);
    for (let i = 0; i < 34; i++) {
      const x = r() * 960, y = 418 + r() * 76;
      D.line(curve([[x, y], [x + 14, y - 5], [x + 28, y], [x + 42, y - 5], [x + 56, y]], false), 1.1, { ink: "#f7f0dd" });
    }
    cottage(D, 208, 420, 1.3);
    D.shape("banks", curve([[-10, 510, 1], [-10, 412, 1], [120, 410], [310, 424], [380, 462], [420, 510, 1]]), "green", { shade: "r", deep: 14 });
    hollyhock(D, 326, 438, 112, 5);
    hollyhock(D, 100, 432, 120, 8);
  }, { ruin: true }],
  ruins: ["The Mill Blown Up", "rock", "clouds", (D) => {
    D.shape("sky", box(0, 0, 1000, 510), "sepia", { shade: "none", tone: 7 });
    const burst = (x, y, r0, r1, n, id, color) => D.shape(id, poly([...Array(n * 2)].map((_, i) => {
      const a = (i / (n * 2)) * Math.PI * 2 + 0.1, k = i % 2 ? r0 : r1 * (0.82 + ((i * 7) % 5) * 0.08);
      return [x + Math.cos(a) * k, y + Math.sin(a) * k * 0.8];
    })), color, { shade: "none" });
    burst(560, 210, 210, 400, 17, "blast", "vermilion");
    burst(560, 214, 140, 270, 15, "flames", "gamboge");
    burst(560, 218, 70, 150, 11, "heart", null);
    clouds(D, [[250, 120, 100], [850, 110, 110], [180, 300, 90], [900, 300, 100]], "grey", 17);
    for (const [x, y, a, w, h] of [[430, 90, 0.5, 60, 14], [700, 80, -0.6, 70, 12], [360, 200, 1.2, 44, 16], [770, 200, 0.3, 52, 18], [560, 60, 0.1, 40, 30], [640, 150, 0.9, 34, 26], [460, 160, -0.4, 30, 24]]) {
      const c = Math.cos(a), s = Math.sin(a);
      D.shape("timbers", poly([[x, y], [x + c * w, y + s * w], [x + c * w - s * h, y + s * w + c * h], [x - s * h, y + c * h]]), "umber", { shade: "r", deep: 6 });
    }
    D.shape("sails", poly([[380, 40], [450, 20], [456, 40], [386, 60]]), null, { shade: "none" }).shape("sails", poly([[690, 260], [770, 292], [762, 312], [682, 280]]), null, { shade: "none" });
    rock(D, [[300, 510], [350, 430], [420, 408], [440, 340], [476, 376], [500, 330], [540, 390], [588, 360], [620, 312], [652, 384], [700, 396], [760, 440], [820, 510]]);
    D.shape("river", curve([[-10, 440, 1], [300, 432], [700, 448], [1010, 436, 1], [1010, 510, 1], [-10, 510, 1]]), "blue", { shade: "none", tone: 8 });
  }],
  forest: ["The Forest", "tree", "leaves", (D) => {
    sky(D);
    clouds(D, [[320, 90, 80], [660, 70, 90]]);
    hills(D, 350, [[200, 30], [480, 60], [800, 20]], "hills", "bottle", 6);
    for (const [x, k] of [[250, 1], [330, 1.3], [690, 1.25], [770, 0.95], [520, 0.8]]) fir(D, x, 390, k);
    D.shape("ground", curve([[-10, 510, 1], [-10, 384, 1], [260, 392], [520, 376], [760, 392], [1010, 382, 1], [1010, 510, 1]]), "green", { shade: "none" });
    D.shape("path", curve([[440, 510, 1], [500, 450], [470, 410], [508, 380, 1], [524, 380, 1], [506, 414], [560, 452], [640, 510, 1]]), "straw", { shade: "l", deep: 10 });
    oak(D, 140, 450, 2.5, 3, 4);
    oak(D, 860, 456, 2.6, 7, -4);
    oak(D, 390, 414, 1.35, 11);
    oak(D, 622, 412, 1.3, 14);
    const r = chance(77);
    for (let i = 0; i < 26; i++) {
      const x = r() * 980, y = 430 + r() * 66;
      D.line(poly([[x, y], [x - 5, y - 11]], false), 1.1).line(poly([[x, y], [x + 1, y - 14]], false), 1.1).line(poly([[x, y], [x + 7, y - 10]], false), 1.1);
    }
  }],
  cottage: ["The Cottage", "room", "beams", (D) => {
    D.shape("plaster", box(0, 0, 1000, 420), "straw", { shade: "none" });
    for (const x of [0, 236, 470, 716, 976]) D.shape("posts", box(x, 0, 24, 420), "umber", { shade: "r", deep: 7 });
    D.shape("posts", box(0, 64, 1000, 18), "umber", { shade: "none" });
    lattice(D, 300, 150, 130, 110, "sky", "crimson");
    fireplace(D, 602, 424, 170, 190);
    // the cloak upon the nail, the rosaries of onions, the gun and powder-horn, and the corner-cupboard
    D.shape("cloak", curve([[172, 134, 1], [190, 150], [214, 290], [206, 296, 1], [172, 286], [142, 298, 1], [150, 180]]), "blue", { shade: "l", deep: 14 }).line(oval(172, 130, 4), 1.4, { solid: true });
    for (const x of [500, 690]) {
      D.line(curve([[x, 88], [x + 3, 130], [x, 176]], false), 1.4);
      for (let i = 0; i < 6; i++) D.shape("onions", oval(x + (i % 2 ? 6 : -5), 104 + i * 14, 7.4, 6.6), "gamboge", { shade: "r", deep: 3 });
    }
    D.shape("gun", poly([[530, 196], [536, 188], [560, 192], [668, 168], [670, 174], [564, 201], [548, 210], [532, 212]]), "umber", { shade: "none" });
    D.shape("horn", curve([[576, 206, 1], [592, 224], [616, 222], [632, 206, 1], [626, 230], [598, 240], [572, 216, 1]]), "straw", { shade: "b", deep: 4 });
    D.shape("cupboard", poly([[790, 130], [900, 130], [910, 146], [900, 146], [900, 420], [790, 420], [790, 146], [780, 146]]), "umber", { shade: "l", deep: 14 });
    for (const y of [170, 226]) {
      D.line(poly([[800, y + 36], [890, y + 36]], false), 1.8);
      for (const x of [818, 846, 874]) D.shape("plates", oval(x, y + 20, 12, 14), "sky", { shade: "none" }).line(oval(x, y + 20, 7, 9), 0.9);
    }
    D.shape("cupboard", box(804, 290, 38, 116), "umber", { shade: "l", deep: 6 }).shape("cupboard", box(848, 290, 38, 116), "umber", { shade: "l", deep: 6 });
    planks(D, 420);
  }, { indoors: true }],
  cavern: ["The Robbers' Cavern", "rock", "rocks", (D) => {
    D.shape("dark", box(0, 0, 1000, 510), "sepia", { shade: "none", tone: 5 });
    D.shape("moonlight", curve([[390, 380, 1], [400, 210], [460, 130], [540, 116], [616, 170], [640, 270], [624, 380, 1]]), "sky", { shade: "none" });
    clouds(D, [[540, 190, 40]], null, 6);
    fir(D, 430, 384, 0.9);
    D.shape("waterfall", curve([[556, 128, 1], [600, 154, 1], [596, 260], [622, 400, 1], [530, 400, 1], [548, 260]]), "blue", { shade: "none" });
    for (const x of [560, 572, 584]) D.line(curve([[x, 150], [x - 2, 270], [x - 6 + (x - 560), 396]], false), 1.2, { ink: "#f7f0dd" });
    rock(D, [[0, 510], [0, 120], [60, 90], [120, 150], [190, 130], [260, 200], [330, 190], [360, 270], [410, 300], [396, 370], [440, 410], [430, 510]]);
    rock(D, [[570, 510], [590, 420], [640, 380], [630, 300], [690, 250], [700, 170], [790, 160], [840, 90], [920, 120], [1000, 60], [1000, 510]]);
    D.shape("pool", curve([[380, 430, 1], [470, 404], [600, 402], [680, 436], [600, 460], [440, 456]]), "blue", { shade: "none" });
    D.shape("ground", curve([[-10, 510, 1], [-10, 440, 1], [240, 446], [430, 470], [640, 466], [800, 446], [1010, 440, 1], [1010, 510, 1]]), "umber", { shade: "none", tone: 7 });
    for (const [x, y] of [[150, 440], [200, 446], [176, 400]]) D.shape("barrels", curve([[x - 22, y - 46, 1], [x + 22, y - 46, 1], [x + 28, y - 22], [x + 22, y, 1], [x - 22, y, 1], [x - 28, y - 22]]), "umber", { shade: "r", deep: 9 }).line(poly([[x - 26, y - 34], [x + 26, y - 34]], false), 2).line(poly([[x - 26, y - 12], [x + 26, y - 12]], false), 2);
    for (const x of [286, 740]) {
      D.shape("torches", band([[x, 300], [x + 4, 256]], [4, 7]), "umber", { shade: "none" });
      D.shape("flames", curve([[x - 6, 258], [x - 9, 238], [x + 2, 216, 1], [x + 14, 238], [x + 12, 258]]), "vermilion", { shade: "none" });
    }
  }, { indoors: true }],
  inn: ["The Inn", "room", "beams", (D) => {
    D.shape("plaster", box(0, 0, 1000, 420), "rose", { shade: "none" });
    D.shape("panels", box(0, 280, 1000, 140), "umber", { shade: "none" });
    for (const x of lin(20, 980, 25)) D.line(poly([[x, 284], [x, 420]], false), 0.9);
    // the red curtain, pipes, spittoons and eight-day clock
    lattice(D, 130, 130, 180, 120, "sky", "crimson");
    fireplace(D, 500, 424, 190, 200);
    for (const x of [430, 470, 510, 550]) D.line(curve([[x, 206], [x + 20, 200], [x + 34, 188]], false), 2).shape("pipes", box(x + 30, 178, 9, 12), null, { shade: "none", w: 1.1 });
    D.shape("clock", poly([[648, 420], [648, 180], [642, 180], [642, 120], [670, 96], [698, 120], [698, 180], [692, 180], [692, 420]]), "umber", { shade: "l", deep: 10 }).shape("dial", oval(670, 148, 20), null, { shade: "none" });
    D.line(poly([[670, 148], [670, 134]], false), 1.8).line(poly([[670, 148], [680, 152]], false), 1.8).shape("dial", oval(670, 260, 9), "gamboge", { shade: "none" }).line(poly([[670, 200], [670, 251]], false), 1.4);
    D.shape("bar", box(760, 300, 250, 120), "umber", { shade: "l", deep: 14 }).shape("bar", box(748, 288, 260, 14), "umber", { shade: "none" });
    for (const y of [140, 210]) {
      D.shape("shelves", box(760, y + 44, 250, 8), "umber", { shade: "none" });
      for (const x of lin(782, 980, 8)) D.shape("bottles", curve([[x - 8, y + 44, 1], [x - 8, y + 20], [x - 3, y + 12], [x - 3, y, 1], [x + 3, y, 1], [x + 3, y + 12], [x + 8, y + 20], [x + 8, y + 44, 1]]), "bottle", { shade: "r", deep: 3 });
    }
    planks(D, 420);
    for (const x of [360, 610]) D.shape("spittoons", curve([[x - 20, 440, 1], [x + 20, 440, 1], [x + 12, 450], [x + 19, 466], [x, 472], [x - 19, 466], [x - 12, 450]]), "gamboge", { shade: "r", deep: 8 });
  }, { indoors: true }],
  cove: ["The Smugglers' Cove", "rock", "clouds", (D) => {
    sky(D);
    clouds(D, [[230, 100, 90], [560, 70, 100], [830, 120, 80]]);
    sea(D, 290);
    D.add(shipFar(), 560, 312, 0.8);
    rock(D, [[1010, 510], [1010, 120], [940, 110], [900, 150], [850, 144], [826, 210], [780, 236], [790, 300], [740, 350], [752, 400], [700, 450], [690, 510]]);
    D.shape("cave", curve([[830, 440, 1], [836, 370], [870, 330], [912, 336], [940, 390], [944, 440, 1]]), "sepia", { shade: "none", tone: 3 });
    D.shape("beacon", poly([[880, 114], [888, 60], [920, 60], [928, 112]]), null, { shade: "r", deep: 8 }).shape("lamp", box(890, 42, 28, 18), "gamboge", { shade: "none" }).shape("dome", curve([[886, 42, 1], [904, 24], [922, 42, 1]]), "crimson", { shade: "none" });
    rock(D, [[-10, 510], [-10, 250], [50, 240], [80, 290], [130, 300], [150, 370], [210, 400], [230, 450], [290, 510]]);
    D.shape("sand", curve([[-10, 510, 1], [-10, 470, 1], [240, 440], [520, 452], [760, 434], [1010, 448, 1], [1010, 510, 1]]), "straw", { shade: "none" });
    D.shape("boat", curve([[330, 446, 1], [380, 462], [450, 462], [510, 440, 1], [496, 480], [470, 490, 1], [370, 490, 1], [346, 476]]), "vermilion", { shade: "b", deep: 9 });
  }],
  ship: ["The Deck of the Ship", "sails", "rigging", (D) => {
    sky(D);
    clouds(D, [[200, 130, 90], [760, 110, 100]]);
    sea(D, 300, 90);
    D.shape("masts", box(486, 0, 30, 430), "umber", { shade: "r", deep: 11 }).shape("masts", box(250, 66, 500, 14), "umber", { shade: "none" });
    D.shape("sails", curve([[272, 80, 1], [730, 80, 1], [712, 160], [738, 252, 1], [500, 226], [262, 252, 1], [288, 160]]), null, { shade: "b", deep: 26 });
    for (const x of lin(330, 670, 5)) D.line(curve([[x, 84], [500 + (x - 500) * 1.06, 160], [x, 236]], false), 0.9);
    for (const x of lin(24, 976, 23)) D.shape("rails", curve([[x - 5, 390, 1], [x - 9, 366], [x - 4, 344, 1], [x + 4, 344, 1], [x + 9, 366], [x + 5, 390, 1]]), null, { shade: "r", deep: 5 });
    D.shape("bulwark", box(-10, 330, 1020, 14), "umber", { shade: "none" }).shape("bulwark", box(-10, 388, 1020, 34), "gamboge", { shade: "b", deep: 10 });
    planks(D, 420, "deck", "straw");
    for (const x of [230, 760]) {
      D.shape("guns", curve([[x - 46, 402, 1], [x + 34, 396, 1], [x + 46, 404], [x + 46, 424], [x + 34, 432, 1], [x - 46, 424, 1]]), "sepia", { shade: "b", deep: 9 });
      D.shape("carriages", poly([[x - 26, 446], [x - 20, 424], [x + 34, 424], [x + 44, 446]]), "vermilion", { shade: "none" });
      for (const a of [-14, 30]) D.shape("carriages", oval(x + a, 450, 9), "vermilion", { shade: "r", deep: 4 });
    }
  }],
  dungeon: ["The Dungeon", "rock", "rocks", (D) => {
    stones(D, "stones", 0, 0, 1000, 430, "grey", 76, 38);
    for (const x of [250, 750]) arch(D, "vaults", x, 430, 260, 360, "sepia", { tone: 4.4 });
    D.shape("window", box(462, 90, 76, 76), "sky", { shade: "none" });
    for (const x of [476, 494, 512, 530]) D.shape("bars", box(x - 3, 86, 6, 84), "black", { shade: "none", w: 1 });
    D.shape("moonbeam", poly([[464, 168], [538, 168], [660, 430], [470, 430]]), "straw", { shade: "none", w: 0.8 });
    // "that impressive dungeon with the chains"
    for (const [x, n] of [[210, 9], [290, 7], [710, 8], [790, 10]]) {
      D.shape("rings", oval(x, 190, 9), "black", { shade: "none" });
      for (let i = 0; i < n; i++) D.line(oval(x + (i % 2) * 2, 208 + i * 14, i % 2 ? 3 : 6, 8), 2.6);
      D.line(oval(x, 214 + n * 14, 13, 9), 4.4);
    }
    D.shape("door", curve([[566, 430, 1], [566, 330], [606, 288], [646, 330], [646, 430, 1]]), "umber", { shade: "l", deep: 11 });
    for (const y of [344, 396]) D.shape("bars", box(566, y, 62, 8), "black", { shade: "none", w: 1 });
    D.shape("straw", curve([[350, 454, 1], [380, 430], [440, 436], [480, 426], [530, 452, 1], [440, 464]]), "gamboge", { tone: 3 });
    flags(D, 430);
    D.shape("straw", curve([[330, 462, 1], [370, 434], [440, 442], [490, 432], [540, 460, 1], [440, 472]]), "gamboge", { tone: 3 });
  }, { indoors: true }],
  castle: ["The Castle on the Hill", "tree", "leaves", (D) => {
    sky(D);
    clouds(D, [[170, 130, 110], [860, 90, 120], [330, 60, 70]]);
    hills(D, 340, [[150, 70], [360, 20], [820, 90]], "hills", "bottle", 6);
    D.shape("mount", curve([[190, 510, 1], [270, 420], [360, 356], [400, 290], [470, 262], [610, 262], [664, 300], [700, 370], [800, 430], [860, 510, 1]]), "green", { shade: "l", deep: 40 });
    castle(D, 536, 272, 1.12);
    D.shape("road", curve([[536, 272, 1], [552, 272, 1], [610, 320], [500, 366], [420, 400], [560, 446], [620, 510, 1], [500, 510, 1], [480, 460], [350, 410], [450, 354], [570, 318]]), "straw", { shade: "none" });
    for (const [x, y, k] of [[250, 440, 0.9], [300, 410, 0.7], [740, 420, 0.9], [800, 450, 1.1], [690, 380, 0.6]]) fir(D, x, y, k);
    D.shape("ground", curve([[-10, 510, 1], [-10, 446, 1], [200, 456], [420, 484], [640, 486], [820, 458], [1010, 446, 1], [1010, 510, 1]]), "green", { shade: "none" });
    // the inn-sign, and there the horse-trough
    D.shape("post", box(150, 300, 9, 160), "umber", { shade: "none" }).shape("post", box(150, 306, 60, 7), "umber", { shade: "none" }).shape("sign", box(166, 318, 46, 38), "gamboge", { shade: "none" }).line(poly([[176, 348], [190, 326], [202, 348]], false), 2);
    D.shape("trough", poly([[196, 440], [290, 440], [280, 468], [206, 468]]), "stone", { shade: "b", deep: 9 });
  }],
  garden: ["The Garden", "hedge", "leaves", (D) => {
    sky(D);
    clouds(D, [[260, 80, 90], [720, 100, 100]]);
    D.shape("house", box(300, 170, 400, 220), "vermilion", { shade: "r", deep: 26 });
    for (let y = 182; y < 384; y += 10) for (let x = 306 + (y % 20 ? 10 : 0); x < 690; x += 44) D.line(poly([[x, y], [x + 18, y]], false), 0.6);
    D.shape("roof", poly([[276, 176], [330, 108], [670, 108], [724, 176]]), "grey", { shade: "r", deep: 22 });
    for (const x of [360, 620]) D.shape("chimneys", box(x, 70, 28, 48), "vermilion", { shade: "r", deep: 8 });
    for (const y of [196, 288]) for (const x of [326, 406, 554, 634]) {
      D.shape("windows", box(x, y, 40, 62), null, { shade: "none" });
      D.line(poly([[x + 20, y], [x + 20, y + 62]], false), 1.3).line(poly([[x, y + 20], [x + 40, y + 20]], false), 1.3).line(poly([[x, y + 41], [x + 40, y + 41]], false), 1.3);
    }
    arch(D, "door", 500, 390, 52, 104, "bottle", { shade: "l", deep: 9 });
    D.shape("hedges", box(-10, 346, 330, 62), "bottle", { shade: "b", deep: 14 }).shape("hedges", box(680, 346, 330, 62), "bottle", { shade: "b", deep: 14 });
    D.shape("lawn", box(-10, 390, 1020, 120), "green", { shade: "none" });
    D.shape("path", curve([[474, 390, 1], [526, 390, 1], [560, 440], [640, 510, 1], [360, 510, 1], [440, 440]]), "straw", { shade: "l", deep: 12 });
    for (const [x, h] of [[170, 190], [206, 160], [240, 200], [286, 150], [720, 160], [760, 200], [800, 170], [838, 186]]) hollyhock(D, x, 414, h, x);
    D.shape("basin", curve([[150, 470, 1], [174, 498], [326, 498], [350, 470, 1]]), "stone", { shade: "b", deep: 8 });
    D.shape("dial", poly([[718, 500], [728, 446], [716, 440], [716, 434], [772, 434], [772, 440], [760, 446], [770, 500]]), "stone", { shade: "r", deep: 12 });
  }],
  kitchen: ["The Kitchen", "room", "beams", (D) => {
    stones(D, "walls", 0, 0, 1000, 420, "stone", 66, 32);
    fireplace(D, 350, 424, 330, 270);
    D.shape("pot", curve([[312, 318, 1], [388, 318, 1], [394, 350], [376, 378], [324, 378], [306, 350]]), "black", { shade: "r", deep: 12 }).line(curve([[314, 318], [350, 268], [386, 318]], false), 2.4).line(poly([[350, 222], [350, 270]], false), 3);
    D.shape("dresser", box(620, 120, 270, 300), "umber", { shade: "l", deep: 16 });
    for (const y of [140, 206]) {
      D.shape("dresser", box(620, y + 50, 270, 8), "umber", { shade: "none" });
      for (const x of lin(650, 860, 6)) D.shape("plates", oval(x, y + 28, 17, 20), "sky", { shade: "r", deep: 4 }).line(oval(x, y + 28, 10, 12), 0.9);
    }
    for (const x of [636, 722, 806]) D.shape("dresser", box(x, 290, 70, 112), "umber", { shade: "l", deep: 9 }).line(oval(x + 60, 346, 2.4), 1.4, { solid: true });
    for (const [x, r] of [[540, 22], [584, 17], [118, 24]]) D.line(poly([[x, 100], [x, 130]], false), 2).shape("coppers", oval(x, 130 + r, r), "vermilion", { shade: "r", deep: 7 }).line(poly([[x - 3, 100], [x + 3, 100]], false), 3);
    arch(D, "door", 940, 420, 84, 210, "bottle", { shade: "l", deep: 12 });
    flags(D, 420);
  }, { indoors: true }],
  ballroom: ["The Ball-room", "palace", "drapes", (D) => {
    D.shape("walls", box(0, 0, 1000, 420), "sky", { shade: "none" });
    for (const x of [180, 390, 610, 820]) {
      arch(D, "windows", x, 392, 128, 290, "blue", { shade: "none", tone: 8 });
      D.line(poly([[x, 104], [x, 392]], false), 2).line(poly([[x - 64, 220], [x + 64, 220]], false), 2).line(poly([[x - 64, 306], [x + 64, 306]], false), 2);
      for (const [a, b] of [[-36, 160], [26, 180], [-20, 260], [40, 250]]) D.shape("stars", poly([...Array(10)].map((_, i) => [x + a + Math.sin(i * 0.628) * (i % 2 ? 2 : 5), b - Math.cos(i * 0.628) * (i % 2 ? 2 : 5)])), "gamboge", { shade: "none", w: 0.8 });
    }
    for (const x of [75, 285, 500, 715, 925]) pillar(D, x, 420, 38, 420);
    for (const x of [285, 715]) {
      D.line(poly([[x, 0], [x, 76]], false), 2.4);
      D.shape("candelabra", curve([[x - 66, 112, 1], [x - 44, 140], [x, 150], [x + 44, 140], [x + 66, 112, 1], [x + 40, 124], [x + 8, 128], [x + 6, 74], [x - 6, 74], [x - 8, 128], [x - 40, 124]]), "gamboge", { shade: "b", deep: 6 });
      for (const a of [-64, -36, 0, 36, 64]) D.shape("candles", box(x + a - 3, 88, 6, 28), null, { shade: "none", w: 1.1 }).shape("flames", curve([[x + a - 4, 86], [x + a, 72, 1], [x + a + 4, 86], [x + a, 90]]), "vermilion", { shade: "none", w: 1 });
    }
    D.shape("floor", box(-5, 420, 1010, 90), "rose", { shade: "none" });
    for (const v of [434, 456, 484]) D.line(poly([[0, v], [1000, v]], false), 0.8);
    for (const x of lin(-400, 1400, 21)) D.line(poly([[500 + (x - 500) * 0.72, 420], [x, 505]], false), 0.9);
  }, { indoors: true }],
  street: ["The Street", "street", "clouds", (D) => {
    sky(D);
    clouds(D, [[320, 80, 90], [690, 60, 90]]);
    D.shape("church", poly([[470, 380], [470, 190], [500, 80], [530, 190], [530, 380]]), "stone", { shade: "r", deep: 13 }).shape("dial", oval(500, 226, 14), null, { shade: "none" }).line(poly([[500, 217], [500, 226], [507, 230]], false), 1.6);
    const house = (x, w, y, color, n) => {
      D.shape("houses", box(x, y, w, 410 - y), color, { shade: "r", deep: 18 });
      D.shape("gables", poly([[x - 8, y + 2], [x + w / 2, y - w * 0.52], [x + w + 8, y + 2]]), "umber", { shade: "r", deep: 16 });
      for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) {
        const a = x + (w / n) * (i + 0.5) - 12, b = y + 20 + j * 62;
        D.shape("windows", box(a, b, 24, 34), "gamboge", { shade: "none" }).line(poly([[a + 12, b], [a + 12, b + 34]], false), 1.1).line(poly([[a, b + 17], [a + 24, b + 17]], false), 1.1);
      }
      D.shape("doors", box(x + w / 2 - 14, 350, 28, 60), "bottle", { shade: "l", deep: 5 });
    };
    house(120, 130, 220, "vermilion", 2);
    house(262, 110, 250, "straw", 2);
    house(376, 88, 270, "rose", 2);
    house(540, 92, 262, "straw", 2);
    house(640, 112, 240, "rose", 2);
    house(762, 130, 210, "vermilion", 2);
    D.shape("cobbles", box(-5, 408, 1010, 102), "stone", { shade: "none" });
    for (let j = 0; j < 6; j++) for (let x = (j % 2) * 20 - 10; x < 1000; x += 40 + j * 4) D.line(curve([[x, 424 + j * 15], [x + 10, 418 + j * 15], [x + 22, 424 + j * 15]], false), 0.9);
    for (const x of [340, 700]) D.shape("lamps", box(x - 3, 300, 6, 120), "black", { shade: "none", w: 1 }).shape("lights", poly([[x - 11, 300], [x - 15, 272], [x + 15, 272], [x + 11, 300]]), "gamboge", { shade: "none" }).shape("lamps", poly([[x - 17, 272], [x, 256], [x + 17, 272]]), "black", { shade: "none", w: 1 });
  }],
  palace: ["The Palace", "palace", "drapes", (D) => {
    D.shape("walls", box(0, 0, 1000, 420), "straw", { shade: "none" });
    for (const x of [230, 500, 770]) {
      arch(D, "arches", x, 420, 200, 350, "gamboge", { shade: "none" });
      arch(D, "sky", x, 420, 168, 326, "sky", { shade: "none" });
    }
    for (const [x, h] of [[210, 60], [770, 70], [470, 50], [540, 66]]) D.shape("towers", curve([[x - 18, 420, 1], [x - 18, 330 - h, 1], [x - 26, 312 - h], [x - 14, 292 - h], [x, 268 - h, 1], [x + 14, 292 - h], [x + 26, 312 - h], [x + 18, 330 - h, 1], [x + 18, 420, 1]]), "rose", { shade: "r", deep: 9 });
    for (const x of [230, 500, 770]) D.shape("balustrade", box(x - 84, 374, 168, 46), "stone", { shade: "b", deep: 9 });
    for (const x of [95, 365, 635, 905]) pillar(D, x, 420, 44, 420, "pillars", "crimson");
    for (const [y, w] of [[420, 420], [440, 520], [462, 640], [486, 780]]) D.shape("steps", box(500 - w / 2, y, w, 26), "stone", { shade: "none" });
    D.shape("carpet", poly([[430, 420], [570, 420], [620, 510], [380, 510]]), "crimson", { shade: "none" }).line(poly([[444, 420], [402, 510]], false), 1.4).line(poly([[556, 420], [598, 510]], false), 1.4);
  }, { indoors: true }],
  fairyland: ["The Realms of Bliss", "fairy", "clouds", (D) => {
    sky(D, "rose", 510);
    for (let i = 0; i < 26; i += 2) {
      const a = Math.PI + (i / 26) * Math.PI, b = Math.PI + ((i + 1) / 26) * Math.PI;
      D.shape("rays", poly([[500, 400], [500 + Math.cos(a) * 800, 400 + Math.sin(a) * 800], [500 + Math.cos(b) * 800, 400 + Math.sin(b) * 800]]), "gamboge", { shade: "none", w: 0.8 });
    }
    for (const [r, c, id] of [[250, "crimson", "bow1"], [226, "gamboge", "bow2"], [202, "blue", "bow3"], [178, "rose", "bow4"]]) D.shape(id, curve([[500 - r * 1.3, 420, 1], ...lin(Math.PI * 1.08, Math.PI * 1.92, 7).map((a) => [500 + Math.cos(a) * r * 1.3, 420 + Math.sin(a) * r]), [500 + r * 1.3, 420, 1]]), c, { shade: "none" });
    castle(D, 500, 400, 0.94);
    clouds(D, [[120, 380, 120], [320, 420, 110], [500, 440, 120], [690, 420, 110], [880, 380, 120]], null, 12);
    const r = chance(40);
    for (let i = 0; i < 24; i++) {
      const x = 30 + r() * 940, y = 20 + r() * 220, s = 5 + r() * 9;
      D.shape("stars", poly([...Array(10)].map((_, j) => [x + Math.sin(j * 0.628) * (j % 2 ? s * 0.4 : s), y - Math.cos(j * 0.628) * (j % 2 ? s * 0.4 : s)])), "gamboge", { shade: "none", w: 1 });
    }
    for (const x of lin(60, 940, 8)) D.shape("petals", puffs(x, 492, 58, 42, 6, r, 0.2), "rose", { shade: "l", deep: 10 }).shape("hearts", oval(x, 490, 14), "gamboge", { shade: "none" });
  }],
  // ---- for Snow Depth at Twinbrook
  courtyard: ["The Courtyard in the Snow", "brick", "clouds", (D) => {
    sky(D, "blue");
    for (const [x, w, h] of [[200, 60, 150], [266, 74, 210], [612, 70, 190], [690, 90, 240], [786, 60, 170]]) { // the towers on the Pike
      D.shape("towers", box(x, 330 - h, w, h), "grey", { shade: "r", deep: 12 });
      for (let a = x + 9; a < x + w - 10; a += 15) for (let b = 342 - h; b < 300; b += 17) if ((a * 7 + b * 3) % 5 < 2) D.shape("lights", box(a, b, 7, 9), "gamboge", { shade: "none", w: 0.8 });
    }
    redLine(D, 120, 338, 4);
    D.shape("banks", box(-10, 342, 1020, 40), "grey", { shade: "none", tone: 6 });
    for (let x = -20; x < 1020; x += 12) D.line(poly([[x, 372], [x + 30, 334]], false), 0.6).line(poly([[x + 30, 372], [x, 334]], false), 0.6);
    for (const x of lin(20, 980, 11)) D.shape("posts", box(x - 2, 328, 5, 50), "stone", { shade: "none", w: 1 });
    lying(D, -10, 1010, 331, 5);
    // the laundry room, and the lamp over it
    stones(D, "bricks", 690, 236, 330, 200, "vermilion", 34, 15);
    D.shape("roof", box(676, 224, 340, 15), "sepia", { shade: "none" });
    lying(D, 676, 1016, 224, 17);
    D.shape("beam", poly([[764, 284], [780, 284], [872, 470], [672, 470]]), "straw", { shade: "none", w: 0.8 });
    D.shape("doors", box(742, 312, 58, 124), "bottle", { shade: "l", deep: 9 }).line(oval(790, 380, 3), 1, { solid: true });
    D.shape("lamp", curve([[756, 286, 1], [760, 272], [784, 272], [788, 286, 1]]), "gamboge", { shade: "none" });
    D.shape("ground", curve([[-10, 510, 1], [-10, 396, 1], [180, 388], [420, 402], [700, 420], [1010, 414, 1], [1010, 510, 1]]), null, { shade: "none" });
    for (const [x, y] of [[250, 408], [420, 410]]) { // "The parked cars were loaves."
      D.shape("cars", curve([[x - 62, y, 1], [x - 64, y - 24], [x - 38, y - 32], [x - 22, y - 52], [x + 22, y - 52], [x + 40, y - 32], [x + 64, y - 24], [x + 62, y, 1]]), "sky", { shade: "b", deep: 6 });
      D.shape("snow", curve([[x - 68, y - 14, 1], [x - 62, y - 38], [x - 36, y - 44], [x - 20, y - 68], [x + 24, y - 68], [x + 42, y - 44], [x + 64, y - 36], [x + 68, y - 14, 1], [x + 30, y - 28], [x - 30, y - 28]]), null, { shade: "r", deep: 12 });
    }
    // the board, with the ruler left standing by it
    D.shape("board", poly([[486, 462], [566, 462], [578, 480], [474, 480]]), "stone", { shade: "none" });
    D.shape("ruler", box(586, 424, 9, 52), "straw", { shade: "none", w: 1.2 });
    for (let y = 430; y < 474; y += 6) D.line(poly([[586, y], [590, y]], false), 0.8);
    for (const [x, y] of [[640, 440], [616, 454], [652, 466], [626, 482], [664, 492]]) D.line(oval(x, y, 7, 2.6), 1.1);
    for (const [x, y] of [[150, 440], [320, 452], [860, 470], [240, 484], [760, 490]]) D.line(curve([[x, y], [x + 40, y - 6], [x + 90, y]], false), 0.9);
  }],
  flat: ["The Flat over the Tracks", "room", "beams", (D) => {
    D.shape("plaster", box(0, 0, 1000, 420), "straw", { shade: "none" });
    // the window, with the trains going by
    D.shape("sky", box(376, 122, 220, 170), "blue", { shade: "none" });
    for (const [x, w, h] of [[388, 34, 82], [428, 42, 110], [520, 34, 92], [558, 34, 70]]) {
      D.shape("towers", box(x, 246 - h, w, h), "grey", { shade: "r", deep: 7 });
      for (let a = x + 6; a < x + w - 7; a += 11) for (let b = 254 - h; b < 230; b += 14) if ((a + b) % 3) D.shape("lights", box(a, b, 5, 7), "gamboge", { shade: "none", w: 0.7 });
    }
    D.shape("train", box(376, 244, 220, 28), "stone", { shade: "none" }).shape("redline", box(376, 264, 220, 4), "crimson", { shade: "none", w: 0.8 });
    for (const x of lin(386, 566, 7)) D.shape("lights", box(x, 249, 20, 11), "gamboge", { shade: "none", w: 0.9 });
    D.shape("snow", box(376, 272, 220, 20), null, { shade: "none" });
    for (const [a, b, c, d] of [[366, 112, 240, 12], [362, 288, 248, 14], [366, 112, 12, 186], [594, 112, 12, 186], [482, 122, 8, 168], [376, 202, 220, 6]]) D.shape("frames", box(a, b, c, d), null, { shade: "none", w: 1.2 });
    for (const [i, x] of [404, 440, 566].entries()) { // the marzipan deer, which are thought to be dogs
      D.shape("deer", curve([[x - 11, 288, 1], [x - 11, 276], [x + 3, 274], [x + 7, 264, 1], [x + 16, 268], [x + 9, 275], [x + 9, 288, 1], [x + 5, 288, 1], [x + 3, 281], [x - 6, 281], [x - 7, 288, 1]]), i ? "gamboge" : "umber", { shade: "none", w: 1.1 });
    }
    // the radiator, which nobody has ever found the valve of
    D.shape("radiator", box(400, 402, 172, 12), "stone", { shade: "none" });
    for (const x of lin(406, 552, 9)) D.shape("radiator", curve([[x - 6, 408, 1], [x - 7, 322], [x + 1, 314], [x + 9, 322], [x + 8, 408, 1]]), "stone", { shade: "r", deep: 4 });
    // his father's logbooks, thirty-one years of them, and his own
    D.shape("shelves", box(150, 120, 176, 300), "umber", { shade: "none" });
    for (const [j, y] of [130, 202, 274, 346].entries()) {
      D.shape("backs", box(158, y, 160, 62), "sepia", { shade: "none", tone: 4 });
      for (let i = 0; i < 16 - (j === 3 ? 9 : 0); i++) D.shape(j < 2 ? "logbooks" : "his", box(160 + i * 9.8, y + 14, 9, 48), j < 2 ? "crimson" : "bottle", { shade: "none", w: 1 }).shape("labels", box(161.5 + i * 9.8, y + 24, 6, 9), null, { shade: "none", w: 0.6 });
    }
    D.shape("logbook", box(248, 366, 13, 42), "blue", { shade: "none" });
    // the kitchen, through its doorway, with the light on
    D.shape("kitchen", box(664, 128, 176, 292), "gamboge", { shade: "none" });
    for (const [x, y] of [[694, 158], [728, 158], [762, 158], [796, 158], [694, 192], [728, 192], [762, 192], [796, 192]]) D.shape("pans", oval(x, y, 14), "sky", { shade: "r", deep: 4 }).line(oval(x, y, 10), 0.8); // eight
    D.shape("stove", box(690, 300, 80, 120), null, { shade: "l", deep: 9 }).shape("oven", box(700, 336, 60, 52), "sepia", { shade: "none", tone: 4 }).line(poly([[700, 326], [760, 326]], false), 3);
    D.shape("pot", curve([[704, 300, 1], [706, 270, 1], [754, 270, 1], [756, 300, 1]]), "crimson", { shade: "r", deep: 8 }).line(curve([[726, 262], [720, 250], [730, 240], [724, 228]], false), 1.2);
    D.shape("counter", box(770, 312, 70, 108), "umber", { shade: "l", deep: 8 }).shape("mustard", box(796, 288, 15, 24), "vermilion", { shade: "none" });
    for (const [a, b, c, d] of [[652, 116, 200, 13], [652, 116, 13, 304], [839, 116, 13, 304]]) D.shape("frames", box(a, b, c, d), null, { shade: "none", w: 1.2 });
    planks(D, 420);
    D.shape("rug", curve([[300, 498, 1], [350, 446, 1], [640, 446, 1], [700, 498, 1]]), "crimson", { shade: "b", deep: 9 }).line(poly([[326, 490], [364, 453], [628, 453], [674, 490], [326, 490]], false), 1.2);
  }, { indoors: true }],
  station: ["The Station in the Snow", "brick", "clouds", (D) => {
    sky(D, "purple");
    for (const [x, w, h] of [[250, 60, 120], [640, 74, 160], [722, 60, 120]]) {
      D.shape("towers", box(x, 270 - h, w, h), "grey", { shade: "r", deep: 12 });
      for (let a = x + 9; a < x + w - 10; a += 15) for (let b = 282 - h; b < 180; b += 17) if ((a * 7 + b * 3) % 5 < 2) D.shape("lights", box(a, b, 7, 9), "gamboge", { shade: "none", w: 0.8 });
    }
    // the platform, up on the embankment
    D.shape("canopy", poly([[210, 170], [232, 148], [768, 148], [790, 170]]), "umber", { shade: "b", deep: 7 });
    lying(D, 232, 768, 148, 12);
    for (const x of [280, 420, 580, 720]) D.shape("posts", box(x - 5, 170, 10, 104), "umber", { shade: "r", deep: 3 });
    redLine(D, -40, 266, 5, 1.03);
    D.shape("platform", box(-10, 270, 1020, 16), "stone", { shade: "none" });
    D.shape("banks", box(-10, 286, 1020, 130), "stone", { shade: "none" });
    for (const y of [312, 340, 368, 396]) D.line(poly([[0, y], [1000, y]], false), 0.8);
    // the way in, under the tracks, and the name on a brown post, with an M
    D.shape("passage", box(400, 306, 200, 112), "sepia", { shade: "none", tone: 4 });
    D.shape("glow", poly([[420, 418], [440, 322], [560, 322], [580, 418]]), "gamboge", { shade: "none", w: 0.9 });
    for (const x of [446, 482, 518, 552]) D.shape("gates", box(x - 6, 376, 12, 42), "grey", { shade: "r", deep: 4 });
    D.shape("lintel", box(384, 290, 232, 20), "sepia", { shade: "none" });
    D.shape("post", box(690, 250, 34, 176), "umber", { shade: "r", deep: 8 }).shape("sign", box(690, 250, 34, 36), "sepia", { shade: "none" }).line(poly([[697, 280], [697, 258], [707, 272], [717, 258], [717, 280]], false), 3.4, { ink: "#f7f0dd" }).shape("redline", box(690, 290, 34, 8), "crimson", { shade: "none", w: 1 });
    lying(D, 690, 724, 250, 9);
    D.shape("ground", curve([[-10, 510, 1], [-10, 420, 1], [300, 414], [700, 418], [1010, 412, 1], [1010, 510, 1]]), null, { shade: "none" });
    D.shape("walk", poly([[430, 416], [570, 416], [690, 510], [320, 510]]), "stone", { shade: "none", w: 1 });
    // the bike racks
    for (const x of [210, 246, 282, 318]) D.line(curve([[x, 452, 1], [x, 418], [x + 12, 408], [x + 24, 418], [x + 24, 452, 1]], false), 4);
    for (const x of [172, 806]) {
      D.shape("lamps", box(x - 3, 250, 6, 200), "black", { shade: "none", w: 1 }).shape("halo", oval(x, 250, 25), "straw", { shade: "none", w: 0.7 }).shape("lights", oval(x, 250, 12), "gamboge", { shade: "none" });
    }
  }],
  hall: ["The Front Hall of Halpine Court", "room", "beams", (D) => {
    D.shape("plaster", box(0, 0, 1000, 420), "sky", { shade: "none" });
    D.shape("panels", box(0, 306, 1000, 114), "bottle", { shade: "none" }).shape("rail", box(0, 298, 1000, 10), "umber", { shade: "none" });
    // the street door, and the snow through it
    D.shape("frames", box(166, 140, 144, 280), "umber", { shade: "r", deep: 8 }).shape("panes", box(180, 154, 116, 150), "blue", { shade: "none" }).shape("snow", curve([[180, 304, 1], [180, 270, 1], [220, 262], [260, 274], [296, 264, 1], [296, 304, 1]]), null, { shade: "none" });
    D.line(poly([[238, 154], [238, 304]], false), 3).line(poly([[180, 228], [296, 228]], false), 3).shape("frames", box(180, 316, 116, 92), "umber", { shade: "l", deep: 8 }).line(oval(286, 312, 4), 1.4, { solid: true });
    // the letter-boxes, and the bulb that buzzes
    D.shape("boxes", box(352, 196, 152, 92), "stone", { shade: "r", deep: 8 });
    for (let i = 0; i < 6; i++) {
      const x = 360 + (i % 3) * 47, y = 203 + Math.floor(i / 3) * 41;
      D.shape("boxes", box(x, y, 42, 36), "stone", { shade: "none", w: 1.1 }).shape("brass", box(x + 7, y + 6, 28, 8), "gamboge", { shade: "none", w: 0.9 }).line(oval(x + 21, y + 25, 2.4), 1, { solid: true });
    }
    D.line(poly([[428, 60], [428, 118]], false), 2).shape("bulb", curve([[420, 118, 1], [436, 118, 1], [444, 138], [428, 152], [412, 138]]), "gamboge", { shade: "none" });
    for (let i = 0; i < 8; i++) D.line(poly([[428 + Math.cos(i * 0.785) * 26, 136 + Math.sin(i * 0.785) * 26], [428 + Math.cos(i * 0.785) * 36, 136 + Math.sin(i * 0.785) * 36]], false), 1.1);
    // 1B, which is Mrs. Pell's
    D.shape("frames", box(530, 146, 112, 274), "umber", { shade: "none" }).shape("door", box(541, 157, 90, 263), "crimson", { shade: "l", deep: 11 });
    for (const y of [214, 316]) D.shape("door", box(556, y, 60, y > 300 ? 84 : 80), "crimson", { shade: "l", deep: 6 });
    D.shape("brass", box(570, 176, 32, 20), "gamboge", { shade: "none" }).line("M578 181L578 191M576 183L578 181M586 181L586 191L591 191L593 188L591 186L586 186L591 186L593 184L591 181Z", 1.4).line(oval(622, 300, 4), 1.2, { solid: true });
    // the stairs: seventeen, with a landing
    planks(D, 420);
    for (let i = 0; i < 9; i++) D.shape("stairs", box(668 + i * 25, 420 - (i + 1) * 23, 400, 24), "umber", { shade: "t", deep: 5 });
    for (let i = 0; i < 9; i++) D.shape("banisters", box(677 + i * 25, 334 - i * 23, 7, 70), null, { shade: "none", w: 1.1 });
    D.shape("rail", band([[664, 340], [900, 122]], [6, 6]), "sepia", { shade: "none" }).shape("rail", box(656, 326, 18, 96), "sepia", { shade: "r", deep: 5 }).shape("rail", oval(665, 322, 12), "sepia", { shade: "r", deep: 4 });
  }, { indoors: true }],
  parlour: ["The Librarian's Parlour", "books", "beams", (D) => {
    D.shape("shelves", box(0, 0, 1000, 424), "umber", { shade: "none" });
    const r = chance(83);
    for (const [x0, x1] of [[120, 368], [382, 616], [630, 880]]) for (let j = 0; j < 5; j++) {
      const y = 78 + j * 70, clear = x0 === 382 && j > 1;
      if (clear) continue;
      D.shape("backs", box(x0, y, x1 - x0, 60), "sepia", { shade: "none", tone: 4 });
      if (x0 === 630 && j === 0) { // the grey box: Manuscripts, Unidentified
        books(D, x0, 742, y + 60, 50, r);
        D.shape("archive", box(750, y + 14, 62, 46), "grey", { shade: "r", deep: 6 }).shape("labels", box(760, y + 26, 42, 15), null, { shade: "none", w: 0.9 });
        books(D, 818, x1, y + 60, 50, r);
      } else books(D, x0, x1, y + 60, 52, r);
      D.shape("labels", box((x0 + x1) / 2 - 24, y + 59, 48, 10), null, { shade: "none", w: 0.8 });
    }
    // the mantelpiece, with Harold on it, and the clock
    D.shape("paper", box(382, 218, 234, 202), "rose", { shade: "none" });
    fireplace(D, 499, 424, 150, 150);
    D.shape("clock", curve([[474, 260, 1], [474, 236], [499, 222], [524, 236], [524, 260, 1]]), "umber", { shade: "none" }).shape("dial", oval(499, 242, 10), null, { shade: "none", w: 1 }).line(poly([[499, 235], [499, 242], [505, 244]], false), 1.2);
    D.shape("frames", box(548, 226, 28, 34), "gamboge", { shade: "none" }).shape("photograph", box(552, 230, 20, 26), null, { shade: "none", w: 0.9 }).line(oval(562, 239, 4, 5), 1, { solid: true }).line(curve([[554, 255], [557, 247], [567, 247], [570, 255]]), 1, { solid: true });
    planks(D, 420);
    D.shape("rug", curve([[260, 500, 1], [320, 446, 1], [680, 446, 1], [740, 500, 1]]), "blue", { shade: "b", deep: 10 }).line(poly([[290, 492], [336, 453], [664, 453], [710, 492], [290, 492]], false), 1.2);
    // the good lamp
    D.shape("lampstand", box(716, 330, 6, 120), "umber", { shade: "none", w: 1 }).shape("lampstand", oval(719, 452, 22, 5), "umber", { shade: "none" }).shape("lampshade", poly([[698, 288], [740, 288], [760, 334], [678, 334]]), "gamboge", { shade: "r", deep: 9 });
  }, { indoors: true }],
  upstairs: ["The Convalescent House", "palace", "drapes", (D) => {
    D.shape("walls", box(0, 0, 1000, 420), "rose", { shade: "none" });
    for (let y = 100; y < 410; y += 38) for (let x = 130 + ((y / 38) % 2 ? 0 : 22); x < 900; x += 44) D.line(oval(x, y, 3), 0.8).line(poly([[x, y + 4], [x, y + 13]], false), 0.7);
    // the bay window, and the mountains
    D.shape("sky", box(300, 112, 400, 238), "sky", { shade: "none" });
    clouds(D, [[400, 150, 40], [610, 160, 46]]);
    D.shape("hills", curve([[300, 350, 1], [300, 250, 1], [370, 218], [450, 246], [540, 204], [630, 244], [700, 222, 1], [700, 350, 1]]), "blue", { shade: "none", tone: 6 });
    D.shape("snow", curve([[300, 350, 1], [300, 304, 1], [420, 292], [560, 300], [700, 288, 1], [700, 350, 1]]), null, { shade: "none" });
    for (const [x, k] of [[330, 0.8], [366, 0.6], [640, 0.7], [676, 0.95]]) fir(D, x, 328, k);
    D.shape("drive", curve([[480, 350, 1], [500, 320], [488, 298, 1], [500, 297, 1], [520, 320], [560, 350, 1]]), "stone", { shade: "none", w: 1 });
    for (const [a, b, c, d] of [[286, 98, 428, 14], [286, 348, 428, 12], [286, 98, 14, 262], [700, 98, 14, 262], [414, 112, 9, 238], [577, 112, 9, 238], [300, 196, 400, 6]]) D.shape("frames", box(a, b, c, d), null, { shade: "none", w: 1.2 });
    D.shape("sill", box(270, 360, 460, 60), null, { shade: "b", deep: 8 });
    // the white quilt, and the egg
    D.shape("bed", box(724, 262, 14, 170), "umber", { shade: "r", deep: 4 }).shape("bed", curve([[728, 300, 1], [728, 268], [760, 258], [790, 262, 1], [790, 300, 1]]), "umber", { shade: "none" });
    D.shape("pillow", puffs(776, 330, 34, 19, 5, chance(4), 0.06), null, { shade: "b", deep: 5 }).shape("quilt", curve([[742, 350, 1], [800, 338], [960, 342, 1], [966, 430, 1], [738, 430, 1]]), null, { shade: "b", deep: 14 });
    for (const x of [790, 838, 886]) D.line(poly([[x, 344], [x - 6, 428]], false), 0.8);
    D.line(poly([[741, 388], [960, 384]], false), 0.8);
    D.shape("table", box(196, 356, 66, 7), "umber", { shade: "none" }).shape("table", box(226, 362, 7, 66), "umber", { shade: "none" }).shape("tray", oval(229, 353, 27, 5), "gamboge", { shade: "none" }).shape("egg", oval(222, 340, 7, 9), null, { shade: "r", deep: 3 }).shape("eggcup", poly([[214, 342], [230, 342], [225, 353], [219, 353]]), "blue", { shade: "none" });
    D.shape("floor", box(-5, 420, 1010, 90), "umber", { shade: "none" });
    for (const x of lin(-500, 1500, 24)) D.line(poly([[500 + (x - 500) * 0.72, 420], [x, 505]], false), 0.9);
    D.shape("rug", oval(480, 474, 230, 25), "bottle", { shade: "none" }).line(oval(480, 474, 212, 20), 1.2);
  }, { indoors: true }],
  peacock: ["The Peacock Room", "gilt", "gilding", (D) => {
    D.shape("leather", box(0, 0, 1000, 420), "bottle", { shade: "none", tone: 7 });
    for (const x of lin(150, 850, 15)) for (const y of [368, 398]) eyes(D, x + (y > 380 ? 25 : 0), y, 13);
    // two golden peacocks, with their tails up, having a fight
    D.shape("panel", box(312, 108, 376, 236), "blue", { shade: "none" });
    peacock(D, 442, 322, 0.94, 1);
    peacock(D, 560, 322, 0.94, -1);
    for (const [a, b, c, d] of [[300, 96, 400, 12], [300, 340, 400, 12], [300, 96, 12, 256], [688, 96, 12, 256]]) D.shape("gilding", box(a, b, c, d), "gamboge", { shade: "none" });
    // the shutters, folded back, and shelves of blue-and-white
    for (const s of [-1, 1]) {
      const X = (a) => 500 + s * a;
      for (const y of [176, 256, 336]) {
        D.shape("gilding", box(Math.min(X(216), X(372)), y, 156, 7), "gamboge", { shade: "none" });
        for (const a of [240, 292, 344]) vase(D, X(a), y, 0.72 + ((a + y) % 4) * 0.07);
      }
      for (const a of [212, 266, 318, 372]) D.shape("gilding", box(X(a) - 3, 96, 6, 256), "gamboge", { shade: "none", w: 1.1 });
    }
    planks(D, 420, "floor", "sepia");
    D.shape("bench", box(386, 436, 228, 13), "umber", { shade: "none" });
    for (const x of [400, 590]) D.shape("bench", box(x, 449, 11, 34), "umber", { shade: "r", deep: 3 });
  }, { indoors: true }],
  basin: ["The Cherry Trees", "blossom", "blossoms", (D) => {
    sky(D, "rose");
    clouds(D, [[300, 150, 60], [720, 130, 70]]);
    // the Jefferson Memorial, "like a lit cup turned upside down"
    D.shape("dome", curve([[412, 246, 1], [424, 206], [462, 176], [500, 168], [538, 176], [576, 206], [588, 246, 1]]), null, { shade: "r", deep: 20 }).line(curve([[418, 226], [500, 214], [582, 226]], false), 0.9);
    D.shape("memorial", box(392, 244, 216, 18), null, { shade: "b", deep: 5 }).shape("glow", box(404, 262, 192, 58), "gamboge", { shade: "none" });
    for (const x of lin(410, 590, 10)) D.shape("memorial", box(x - 5, 262, 10, 58), null, { shade: "r", deep: 3 });
    D.shape("memorial", poly([[456, 262], [500, 232], [544, 262]]), null, { shade: "none" });
    for (const [y, w] of [[320, 226], [328, 250], [336, 276]]) D.shape("memorial", box(500 - w / 2, y, w, 9), null, { shade: "none", w: 1.1 });
    const r = chance(29);
    D.shape("bank", box(-10, 338, 1020, 12), "green", { shade: "none" });
    for (const x of [...lin(150, 380, 8), ...lin(622, 850, 8)]) {
      D.line(poly([[x, 344], [x, 322]], false), 2.6);
      cherry(D, x, 306 + r() * 8, 27, r);
    }
    D.shape("water", box(-10, 350, 1020, 160), "blue", { shade: "none" });
    for (const x of [...lin(150, 380, 8), ...lin(622, 850, 8)]) D.shape("reflections", puffs(x, 373, 25, 14, 8, r), "rose", { shade: "none", w: 0.7, tone: 5 }); // two of everything
    D.shape("reflections", curve([[422, 352, 1], [430, 386], [470, 408], [500, 412], [530, 408], [570, 386], [578, 352, 1]]), "rose", { shade: "none", w: 0.7, tone: 5 });
    for (let i = 0; i < 26; i++) {
      const x = r() * 950, y = 362 + r() * 70;
      D.line(curve([[x, y], [x + 12, y - 3], [x + 26, y]], false), 0.9, { ink: "#f7f0dd" });
    }
    D.shape("path", curve([[-10, 510, 1], [-10, 446, 1], [250, 434], [520, 446], [780, 436], [1010, 444, 1], [1010, 510, 1]]), "stone", { shade: "none" });
    for (const y of [464, 486]) D.line(curve([[0, y], [300, y - 8], [700, y + 2], [1000, y - 4]], false), 0.8);
    for (let i = 0; i < 40; i++) D.shape("fallen", oval(r() * 990, 454 + r() * 50, 4, 2), "rose", { shade: "none", w: 0.7 });
    // one that leans out over the water
    D.shape("trunks", curve([[236, 470, 1], [262, 400], [250, 330], [296, 262, 1], [308, 268, 1], [282, 334], [292, 400], [288, 470, 1]]), "sepia", { shade: "l", deep: 9 });
    for (const [x, y, k] of [[300, 232, 62], [226, 262, 48], [364, 250, 42]]) cherry(D, x, y, k, r);
    D.shape("trunks", curve([[742, 472, 1], [748, 396], [766, 330], [734, 268, 1], [746, 262, 1], [790, 322], [784, 400], [796, 472, 1]]), "sepia", { shade: "r", deep: 9 });
    for (const [x, y, k] of [[734, 234, 60], [806, 256, 50], [672, 256, 38]]) cherry(D, x, y, k, r);
  }],
  garret: ["The Garret in Paris", "attic", "beams", (D) => {
    D.shape("walls", box(0, 0, 1000, 420), "straw", { shade: "none", tone: 3 });
    for (const [x, y] of [[180, 330], [196, 210], [230, 380], [790, 300], [826, 360], [800, 170]]) D.line(poly([[x, y], [x + 16, y + 12], [x + 9, y + 24], [x + 28, y + 38]], false), 0.9).shape("bricks", poly([[x + 30, y], [x + 52, y + 2], [x + 48, y + 13], [x + 28, y + 11]]), "vermilion", { shade: "none", w: 0.9 });
    // the big window, and all Paris under the snow
    D.shape("sky", box(280, 110, 440, 236), "sky", { shade: "none" });
    clouds(D, [[370, 150, 44], [620, 162, 50]]);
    D.shape("towers", box(438, 196, 26, 90), "stone", { shade: "r", deep: 6 }).shape("towers", box(476, 196, 26, 90), "stone", { shade: "r", deep: 6 }).shape("towers", box(458, 226, 24, 60), "stone", { shade: "none" }).shape("rose", oval(470, 246, 8), "blue", { shade: "none", w: 1 });
    lying(D, 438, 464, 196, 6); lying(D, 476, 502, 196, 6);
    D.shape("dome", curve([[588, 262, 1], [590, 232], [612, 214], [634, 232], [636, 262, 1]]), "blue", { shade: "r", deep: 9 }).shape("dome", box(609, 200, 6, 16), "gamboge", { shade: "none", w: 1 });
    const r = chance(53);
    for (const [y, n, h] of [[290, 7, 40], [322, 6, 48], [356, 5, 52]]) for (let i = 0; i < n; i++) {
      const w = 440 / n, x = 280 + i * w, k = y - h * (0.72 + r() * 0.36);
      D.shape("houses", box(x, k + 13, w, 346 - k - 13), ["stone", "straw", "rose"][(i + n) % 3], { shade: "none", w: 1 });
      const c = x + w * (0.25 + r() * 0.4);
      D.shape("chimneys", box(c, k - 15, 10, 22), "vermilion", { shade: "none", w: 1 }).line(curve([[c + 5, k - 16], [c + 1, k - 25], [c + 9, k - 33], [c + 5, k - 42]], false), 0.9);
      D.shape("snow", poly([[x - 3, k + 15], [x + 9, k - 2], [x + w - 9, k - 2], [x + w + 3, k + 15]]), null, { shade: "none", w: 1.2 });
      for (let a = x + 12; a < x + w - 12; a += 19) D.shape("lights", box(a, k + 20, 6, 8), r() < 0.45 ? "gamboge" : "sepia", { shade: "none", w: 0.7 });
    }
    for (const [a, b, c, d] of [[266, 96, 468, 15], [266, 344, 468, 15], [266, 96, 15, 262], [719, 96, 15, 262], [388, 110, 8, 236], [496, 110, 8, 236], [604, 110, 8, 236], [280, 186, 440, 6], [280, 266, 440, 6]]) D.shape("frames", box(a, b, c, d), "sepia", { shade: "none", w: 1.2 });
    lying(D, 282, 718, 344, 8);
    // canvases with their faces to the wall, books, and a skull for a philosopher
    D.shape("canvases", poly([[758, 424], [772, 306], [846, 306], [836, 424]]), "stone", { shade: "r", deep: 9 }).line(poly([[766, 416], [838, 314]], false), 1).line(poly([[774, 314], [830, 416]], false), 1);
    D.shape("shelf", box(160, 292, 92, 7), "umber", { shade: "none" });
    books(D, 162, 222, 292, 32, r);
    D.shape("skull", curve([[226, 280], [226, 268], [236, 262], [247, 269], [246, 280], [242, 291, 1], [231, 291, 1]]), null, { shade: "r", deep: 4 }).line(oval(233, 276, 2.6), 1, { solid: true }).line(oval(241, 276, 2.6), 1, { solid: true });
    planks(D, 420);
  }, { indoors: true }],
  momus: ["The Café Momus", "shops", "lanterns", (D) => {
    sky(D, "purple");
    const r = chance(61);
    for (const [x, y] of [[200, 110], [330, 128], [470, 104], [560, 134], [676, 108], [804, 122]]) D.line(oval(x, y, 1.6), 1.6, { ink: "#f7f0dd", solid: true });
    for (const [x, w, h, c] of [[140, 120, 236, "stone"], [256, 104, 268, "rose"], [640, 110, 262, "straw"], [746, 124, 232, "stone"]]) {
      D.shape("houses", box(x, 400 - h, w, h), c, { shade: "r", deep: 12 });
      D.shape("mansards", poly([[x - 5, 402 - h], [x + 10, 366 - h], [x + w - 10, 366 - h], [x + w + 5, 402 - h]]), "blue", { shade: "r", deep: 8 });
      lying(D, x + 10, x + w - 10, 366 - h, 9);
      for (let a = x + 13; a < x + w - 18; a += 30) for (let b = 416 - h; b < 330; b += 44) D.shape(r() < 0.6 ? "lights" : "windows", box(a, b, 16, 26), r() < 2 && (a + b) % 7 < 4 ? "gamboge" : "sepia", { shade: "none", w: 1 }).line(poly([[a + 8, b], [a + 8, b + 26]], false), 0.8);
      D.shape("shopfronts", box(x + 6, 346, w - 12, 60), "gamboge", { shade: "none" }).shape("awnings", poly([[x + 4, 338], [x + w - 4, 338], [x + w + 4, 356], [x - 4, 356]]), ["crimson", "green"][Math.round(x / 100) % 2], { shade: "b", deep: 4 });
      for (let a = x + 22; a < x + w - 12; a += 22) D.line(poly([[a, 356], [a, 406]], false), 1);
    }
    // the Café Momus
    D.shape("cafe", box(352, 176, 296, 230), "vermilion", { shade: "none" });
    D.shape("cornice", box(342, 164, 316, 15), "gamboge", { shade: "b", deep: 4 });
    lying(D, 344, 656, 164, 12);
    D.shape("signboard", box(372, 188, 256, 42), "straw", { shade: "none" });
    lettering(D, "CAFÉ MOMUS", 500, 219, 27);
    for (const x of [368, 548]) {
      D.shape("glow", box(x, 244, 84, 152), "gamboge", { shade: "none" });
      for (const a of [28, 56]) D.line(poly([[x + a, 244], [x + a, 396]], false), 2);
      D.line(poly([[x, 290], [x + 84, 290]], false), 2);
      D.shape("curtains", curve([[x, 332, 1], [x + 84, 332, 1], [x + 84, 392, 1], [x, 392, 1]]), null, { shade: "none" });
      for (let a = 8; a < 84; a += 10) D.line(poly([[x + a, 333], [x + a - 2, 391]], false), 0.7);
    }
    for (const [x, k] of [[388, 1], [430, 0.94], [572, 0.95], [612, 1.02]]) D.line(oval(x, 316 - k * 4, 7 * k, 9 * k), 1, { solid: true }).line(curve([[x - 15, 332, 1], [x - 10, 322], [x + 10, 322], [x + 15, 332, 1]]), 1, { solid: true });
    D.shape("doors", box(464, 250, 72, 156), "bottle", { shade: "none" }).shape("glow", box(472, 260, 26, 82), "gamboge", { shade: "none" }).shape("glow", box(502, 260, 26, 82), "gamboge", { shade: "none" }).line(poly([[500, 250], [500, 406]], false), 1.4);
    D.shape("awnings", poly([[350, 236], [650, 236], [672, 262], [328, 262]]), "crimson", { shade: "b", deep: 5 });
    for (const x of lin(368, 632, 9)) D.line(poly([[x, 236], [500 + (x - 500) * 1.12, 262]], false), 1);
    D.shape("ground", curve([[-10, 510, 1], [-10, 406, 1], [500, 402], [1010, 406, 1], [1010, 510, 1]]), "stone", { shade: "none" });
    for (let i = 0; i < 70; i++) { const x = r() * 980, y = 416 + r() * 84; D.line(curve([[x, y], [x + 7, y - 4], [x + 15, y]], false), 0.8); }
    for (const [x, y, w] of [[40, 412, 230], [700, 410, 260]]) D.shape("snow", curve([[x, y + 6, 1], [x + w * 0.3, y - 4], [x + w * 0.7, y - 2], [x + w, y + 5, 1], [x + w * 0.6, y + 14]]), null, { shade: "none" });
    for (const x of [306, 694]) D.shape("lamps", box(x - 3.5, 282, 7, 150), "black", { shade: "none", w: 1 }).shape("halo", oval(x, 266, 27), "straw", { shade: "none", w: 0.7 }).shape("lights", poly([[x - 11, 254], [x + 11, 254], [x + 7, 282], [x - 7, 282]]), "gamboge", { shade: "none" }).shape("lamps", poly([[x - 14, 254], [x, 242], [x + 14, 254]]), "black", { shade: "none", w: 1 });
  }],
  tollgate: ["The Toll Gate", "plane", "bare", (D) => {
    sky(D, "stone");
    clouds(D, [[260, 130, 90], [560, 112, 80], [800, 140, 90]]);
    // the road to Orleans, going away in the mist
    D.shape("mist", curve([[-20, 420, 1], [-20, 300, 1], [200, 282], [420, 292], [620, 278], [820, 292], [1020, 284, 1], [1020, 420, 1]]), "sky", { shade: "none", w: 1 });
    for (const [x, k] of [[470, 0.34], [497, 0.28], [548, 0.28], [576, 0.34], [430, 0.46], [616, 0.46]]) plane(D, x, 318 + k * 90, k, Math.round(x));
    D.shape("ground", curve([[-10, 510, 1], [-10, 352, 1], [300, 342], [700, 344], [1010, 350, 1], [1010, 510, 1]]), null, { shade: "none" });
    D.shape("road", poly([[508, 344], [536, 344], [780, 510], [300, 510]]), "stone", { shade: "none", w: 1, tone: 3 });
    // the tavern on the left, with Marcello's Red Sea hung up for a sign
    D.shape("tavern", box(120, 228, 256, 182), "straw", { shade: "r", deep: 16 });
    D.shape("roof", poly([[104, 234], [140, 160], [360, 160], [396, 234]]), "vermilion", { shade: "none" });
    lying(D, 140, 360, 162, 20); lying(D, 104, 396, 232, 12);
    D.shape("chimney", box(300, 116, 26, 50), "vermilion", { shade: "r", deep: 7 });
    lying(D, 300, 326, 116, 8);
    D.line(curve([[312, 106], [304, 92], [318, 78], [310, 62]], false), 1.4);
    for (const x of [166, 302]) D.shape("lights", box(x, 306, 46, 54), "gamboge", { shade: "none" }).line(poly([[x + 23, 306], [x + 23, 360]], false), 1.6).line(poly([[x, 332], [x + 46, 332]], false), 1.6).shape("shutters", box(x - 16, 304, 15, 58), "green", { shade: "none" }).shape("shutters", box(x + 47, 304, 15, 58), "green", { shade: "none" });
    D.shape("doors", box(236, 316, 42, 94), "umber", { shade: "l", deep: 6 }).line(oval(270, 366, 2.4), 1, { solid: true });
    D.shape("signboard", box(188, 244, 138, 48), "sepia", { shade: "none" }).shape("seasky", box(193, 249, 128, 14), "gamboge", { shade: "none", w: 1 }).shape("redsea", curve([[193, 288, 1], [193, 262, 1], [214, 254], [238, 268], [246, 288, 1]]), "crimson", { shade: "none", w: 1.1 }).shape("redsea", curve([[321, 288, 1], [321, 262, 1], [300, 254], [276, 268], [268, 288, 1]]), "crimson", { shade: "none", w: 1.1 });
    for (const x of [252, 257, 262]) D.line(poly([[x, 275], [x - 2, 288], [x + 2, 288]]), 0.8, { solid: true });
    // the customs-house and the barrier on the right
    D.shape("customs", box(674, 262, 132, 148), "stone", { shade: "l", deep: 12 });
    D.shape("roof", poly([[662, 266], [740, 214], [818, 266]]), "blue", { shade: "none" });
    D.shape("snow", curve([[658, 268, 1], [700, 232], [740, 206, 1], [780, 232], [822, 268, 1], [782, 246], [740, 224, 1], [698, 246]]), null, { shade: "none" });
    D.shape("signboard", box(694, 276, 92, 20), null, { shade: "none" });
    lettering(D, "OCTROI", 740, 291, 14);
    D.shape("doors", box(696, 324, 34, 86), "blue", { shade: "none" }).shape("lights", box(752, 322, 34, 36), "gamboge", { shade: "none" }).line(poly([[769, 322], [769, 358]], false), 1.4);
    for (const x of [410, 654]) D.shape("gates", box(x, 316, 16, 108), "umber", { shade: "r", deep: 5 }).shape("snow", puffs(x + 8, 314, 13, 7, 5, chance(x), 0.08), null, { shade: "none" });
    for (let i = 0; i < 6; i++) D.shape("bar" + (i % 2), box(424 + i * 38.5, 352, 38.5, 12), i % 2 ? null : "crimson", { shade: "none" });
    for (const x of lin(440, 640, 11)) D.line(poly([[x, 364], [x, 412]], false), 2.4);
    D.line(poly([[424, 412], [654, 412]], false), 2.4);
    // the customs men's brazier
    for (const s of [-1, 1]) D.line(poly([[626 + s * 9, 442], [626 + s * 17, 470]], false), 3);
    D.shape("fire", curve([[606, 420, 1], [604, 404], [613, 390, 1], [619, 402], [627, 382, 1], [633, 402], [642, 394, 1], [646, 420, 1]]), "vermilion", { shade: "none" });
    D.shape("brazier", curve([[602, 418, 1], [650, 418, 1], [642, 442], [610, 442]]), "black", { shade: "none" });
  }],
  underworld: ["The Underworld", "rock", "rocks", (D) => {
    D.shape("dark", box(0, 0, 1000, 420), "purple", { shade: "none", tone: 5 });
    const r = chance(83);
    // the tower of brass, "the gates of adamant", and the way down on the left hand to the deepest hell
    D.shape("hellfire", curve([[120, 420, 1], [120, 330, 1], [170, 300], [214, 262, 1], [226, 306], [262, 276, 1], [276, 318], [330, 300, 1], [340, 420, 1]]), "vermilion", { shade: "none" });
    D.shape("hellfire", curve([[150, 420, 1], [160, 360], [196, 322, 1], [212, 354], [244, 326, 1], [262, 366], [296, 342, 1], [312, 420, 1]]), "gamboge", { shade: "none" });
    D.shape("tower", box(706, 164, 104, 232), "gamboge", { shade: "r", deep: 22 });
    for (let x = 698; x < 812; x += 28) D.shape("tower", box(x, 142, 18, 26), "gamboge", { shade: "r", deep: 5 });
    for (let y = 196; y < 390; y += 26) D.line(poly([[706, y], [810, y]], false), 0.8);
    for (const x of [728, 780]) D.shape("slits", curve([[x - 5, 240, 1], [x - 5, 222], [x, 214, 1], [x + 5, 222], [x + 5, 240, 1]]), "black", { shade: "none" });
    D.shape("adamant", curve([[732, 396, 1], [732, 336], [758, 306, 1], [784, 336], [784, 396, 1]]), "sky", { shade: "none" });
    for (const x of [745, 758, 771]) D.line(poly([[x, 318 + Math.abs(x - 758) * 0.6], [x, 396]], false), 1.4);
    // the gates of horn
    D.shape("dreams", curve([[408, 420, 1], [404, 300], [440, 210], [500, 176], [560, 210], [596, 300], [592, 420, 1]]), "blue", { shade: "none" });
    for (const [x, y, k] of [[470, 240, 5], [520, 214, 4], [548, 262, 5], [446, 292, 4], [500, 300, 6], [560, 320, 4], [470, 350, 4], [532, 372, 5]]) D.shape("stars", poly([...Array(10)].map((_, i) => [x + Math.sin(i * 0.628) * (i % 2 ? k * 0.4 : k), y - Math.cos(i * 0.628) * (i % 2 ? k * 0.4 : k)])), "gamboge", { shade: "none", w: 0.8 });
    for (const s of [-1, 1]) {
      const q = (a, b) => [500 + s * a, b];
      D.shape("horn", curve([[...q(128, 424), 1], q(142, 330), q(116, 218), q(60, 146), [...q(-14, 116), 1], q(40, 168), q(84, 236), q(98, 330), [...q(88, 424), 1]]), "straw", { shade: s < 0 ? "l" : "r", deep: 16 });
      for (const [a, b, c, d] of [[92, 392, 133, 386], [96, 350, 140, 338], [94, 306, 138, 290], [86, 262, 126, 240], [72, 222, 104, 194], [52, 186, 76, 158]]) D.line(curve([q(a, b), q((a + c) / 2, (b + d) / 2 + 8), q(c, d)], false), 1.2);
    }
    // cypresses, "green myrtle-trees and cypress shades"
    for (const [x, h] of [[352, 150], [646, 170], [680, 120], [846, 160]]) cypress(D, x, 412, h);
    // Acheron, and churlish Charon, only boatman there
    D.shape("river", curve([[-10, 510, 1], [-10, 414, 1], [250, 404], [500, 412], [760, 402], [1010, 410, 1], [1010, 510, 1]]), "bottle", { shade: "none", tone: 4 });
    for (let i = 0; i < 40; i++) { const x = r() * 960, y = 420 + r() * 76; D.line(curve([[x, y], [x + 11, y - 3], [x + 24, y]], false), 0.9); }
    D.shape("boat", curve([[212, 420, 1], [240, 436], [322, 436], [356, 416, 1], [344, 456], [232, 458]]), "sepia", { shade: "b", deep: 7 });
    D.shape("charon", curve([[262, 440, 1], [262, 400], [270, 378], [282, 370], [293, 380], [298, 402], [302, 440, 1]]), "black", { shade: "none" }).line(poly([[312, 352], [304, 452]], false), 2.6).shape("hand", oval(309, 398, 4), "stone", { shade: "none", w: 1 }).shape("face", oval(287, 384, 4, 6), "stone", { shade: "none", w: 1 });
    D.line(band([[296, 396], [309, 398]], [4, 3]), 1, { solid: true });
  }],
  alhambra: ["The Court of Spain", "tiles", "gilding", (D) => {
    D.shape("walls", box(0, 0, 1000, 420), "straw", { shade: "none" });
    // a frieze, cut like lace
    D.shape("frieze", box(0, 74, 1000, 40), "crimson", { shade: "none" });
    for (let x = 14; x < 1000; x += 34) D.shape("lace", poly([[x, 78], [x + 13, 94], [x, 110], [x - 13, 94]]), "gamboge", { shade: "none", w: 1.1 }).line(oval(x, 94, 4), 1);
    // the garden, through three horseshoe arches
    for (const [cx, w, top] of [[270, 78, 232], [500, 104, 208], [730, 78, 232]]) {
      const way = (k, t) => curve([[cx - w * 0.86 - k, 420, 1], [cx - w * 0.86 - k, 306, 1], [cx - w - k, 282], [cx - w * 0.92 - k, top + 6 - t], [cx, top - 58 - t], [cx + w * 0.92 + k, top + 6 - t], [cx + w + k, 282], [cx + w * 0.86 + k, 306, 1], [cx + w * 0.86 + k, 420, 1]]);
      D.shape("arches", way(26, 26), "vermilion", { shade: "none" });
      for (let i = 0; i < 11; i++) {
        const a = Math.PI * (1.02 - 1.04 * (i / 10)), c = Math.cos(a), n = Math.sin(a), y0 = 284;
        if (i % 2) D.shape("voussoirs", poly([[cx + c * w - 7 * n, y0 - n * (y0 - top + 58) - 7 * c], [cx + c * (w + 26) - 9 * n, y0 - n * (y0 - top + 84) - 9 * c], [cx + c * (w + 26) + 9 * n, y0 - n * (y0 - top + 84) + 9 * c], [cx + c * w + 7 * n, y0 - n * (y0 - top + 58) + 7 * c]]), null, { shade: "none", w: 1 });
      }
      D.shape("sky", way(0, 0), "sky", { shade: "none" });
    }
    D.shape("hills", curve([[414, 338, 1], [414, 300, 1], [450, 270], [490, 296], [540, 262], [588, 300, 1], [588, 338, 1]]), "blue", { shade: "none", tone: 5 });
    for (const [x, w] of [[270, 66], [500, 88], [730, 66]]) D.shape("garden", box(x - w, 336, w * 2, 84), "green", { shade: "none", w: 1 });
    for (const [x, h] of [[222, 120], [318, 104], [436, 126], [566, 126], [684, 104], [778, 120]]) cypress(D, x, 392, h);
    D.shape("pool", poly([[474, 420], [486, 352], [514, 352], [526, 420]]), "sky", { shade: "none" });
    D.line(curve([[500, 352], [492, 316], [480, 330]], false), 1.4).line(curve([[500, 352], [508, 316], [520, 330]], false), 1.4).shape("basin", curve([[474, 350, 1], [526, 350, 1], [514, 366], [486, 366]]), "stone", { shade: "b", deep: 4 });
    for (const x of [270, 730]) D.shape("oranges", puffs(x, 336, 34, 28, 10, chance(x)), "bottle", { shade: "l", deep: 8 }).shape("trunks", box(x - 4, 360, 8, 40), "umber", { shade: "none", w: 1 });
    for (const [x, y] of [[254, 330], [272, 346], [286, 326], [262, 350], [714, 330], [732, 346], [746, 326], [724, 350]]) D.shape("fruit", oval(x, y, 4.6), "vermilion", { shade: "none", w: 1 });
    // the slim pillars, and the tiles
    for (const x of [172, 368, 384, 616, 632, 828]) D.shape("pillars", box(x - 6, 306, 12, 114), null, { shade: "r", deep: 4 }).shape("capitals", poly([[x - 12, 290], [x + 12, 290], [x + 7, 308], [x - 7, 308]]), "gamboge", { shade: "none" });
    for (const [a, b] of [[-5, 164], [836, 1005]]) {
      D.shape("tiles", box(a, 330, b - a, 90), "blue", { shade: "none" });
      for (let x = a + 14; x < b; x += 28) for (const y of [346, 375, 404]) D.shape("stars8", poly([...Array(16)].map((_, i) => [x + Math.sin(i * 0.3927) * (i % 2 ? 7 : 12), y - Math.cos(i * 0.3927) * (i % 2 ? 7 : 12)])), (x + y) % 3 ? null : "gamboge", { shade: "none", w: 0.9 });
    }
    // the arms of Castile and of Leon, or near enough
    for (const [x, k] of [[385, "crimson"], [615, null]]) {
      D.shape(k ? "castile" : "leon", curve([[x - 22, 128, 1], [x + 22, 128, 1], [x + 21, 160], [x, 184, 1], [x - 21, 160]]), k, { shade: "none" });
      if (k) D.shape("tower", poly([[x - 12, 166], [x - 12, 138], [x - 7, 138], [x - 7, 144], [x - 3, 144], [x - 3, 134], [x + 3, 134], [x + 3, 144], [x + 7, 144], [x + 7, 138], [x + 12, 138], [x + 12, 166]]), "gamboge", { shade: "none", w: 1 });
      else D.shape("lion", curve([[x - 12, 172, 1], [x - 8, 156], [x - 10, 142], [x, 134], [x + 9, 140, 1], [x + 3, 148], [x + 12, 150, 1], [x + 4, 158], [x + 10, 170, 1], [x, 164]]), "purple", { shade: "none", w: 1 });
    }
    D.shape("floor", box(-5, 420, 1010, 90), "stone", { shade: "none" });
    for (const v of [434, 454, 482]) D.line(poly([[0, v], [1000, v]], false), 0.9);
    for (const x of lin(-300, 1300, 17)) D.line(poly([[500 + (x - 500) * 0.75, 420], [x, 505]], false), 0.9);
  }, { indoors: true }],
  arbour: ["Hieronimo's Garden", "hedge", "leaves", (D) => {
    sky(D, "blue");
    const r = chance(37);
    for (const [x, y] of [[190, 118], [270, 150], [420, 110], [520, 146], [600, 112], [820, 128], [860, 170]]) D.shape("stars", poly([...Array(10)].map((_, i) => [x + Math.sin(i * 0.628) * (i % 2 ? 2 : 5), y - Math.cos(i * 0.628) * (i % 2 ? 2 : 5)])), "gamboge", { shade: "none", w: 0.8 });
    D.shape("moon", curve([[700, 104, 1], [676, 116], [670, 142], [688, 164], [712, 166, 1], [692, 150], [688, 124]]), "straw", { shade: "none" });
    // the house, with a window alight upstairs
    D.shape("house", box(150, 196, 214, 200), "straw", { shade: "r", deep: 22 });
    D.shape("roof", poly([[132, 202], [170, 152], [346, 152], [384, 202]]), "vermilion", { shade: "b", deep: 10 });
    for (let x = 160; x < 360; x += 18) D.line(poly([[x + 8, 154], [x - 2 + (x - 250) * 0.06, 200]], false), 0.8);
    D.shape("lights", curve([[270, 272, 1], [270, 238], [288, 222], [306, 238], [306, 272, 1]]), "gamboge", { shade: "none" }).line(poly([[288, 224], [288, 272]], false), 1.4);
    D.shape("balcony", box(258, 272, 60, 6), "umber", { shade: "none", w: 1 });
    for (let x = 262; x < 318; x += 9) D.line(poly([[x, 278], [x, 298]], false), 1.6);
    D.shape("balcony", box(258, 297, 60, 5), "umber", { shade: "none", w: 1 });
    D.shape("windows", curve([[186, 272, 1], [186, 238], [204, 222], [222, 238], [222, 272, 1]]), "sepia", { shade: "none" });
    D.shape("doors", curve([[208, 396, 1], [208, 344], [234, 320], [260, 344], [260, 396, 1]]), "umber", { shade: "l", deep: 7 });
    // the wall, and what grows over it
    stones(D, "wall", 364, 322, 640, 76, "stone", 48, 19);
    D.shape("coping", box(360, 312, 650, 11), "stone", { shade: "none" });
    for (const [x, h] of [[404, 190], [812, 210], [858, 170]]) cypress(D, x, 398, h);
    for (const [x, k] of [[470, 34], [540, 27], [640, 30], [760, 36]]) {
      D.shape("vines", puffs(x, 326, k * 1.4, k * 0.7, 11, r), "green", { shade: "b", deep: 8 });
      for (let i = 0; i < 5; i++) D.shape("roses", oval(x + (r() - 0.5) * k * 2, 326 + (r() - 0.5) * k, 4.4), "rose", { shade: "none", w: 0.9 });
    }
    D.shape("grass", curve([[-10, 510, 1], [-10, 396, 1], [500, 392], [1010, 398, 1], [1010, 510, 1]]), "green", { shade: "none" });
    D.shape("path", curve([[204, 396, 1], [266, 396, 1], [320, 430], [470, 452], [540, 510, 1], [330, 510, 1], [270, 452]]), "straw", { shade: "none", w: 1.1 });
    for (const [x, y] of [[130, 440], [440, 426], [700, 430], [800, 458], [900, 440]]) for (let i = 0; i < 4; i++) D.shape("flowers", puffs(x + i * 15, y + (i % 2) * 9, 6, 6, 5, r, 0.1), ["crimson", "gamboge", null, "purple"][i], { shade: "none", w: 0.9 });
    // a sundial, for "Time is the author of both truth and right"
    D.shape("sundial", poly([[706, 442], [712, 396], [736, 396], [742, 442]]), "stone", { shade: "r", deep: 8 }).shape("sundial", oval(724, 394, 24, 6), "stone", { shade: "none" }).shape("sundial", poly([[718, 393], [736, 393], [736, 376]]), "gamboge", { shade: "none", w: 1 });
  }],
  library: ["The Squire's Library", "books", "drapes", (D) => {
    D.shape("walls", box(0, 0, 1000, 420), "bottle", { shade: "none", tone: 6 });
    const r = chance(67);
    for (const [x, w] of [[164, 150], [686, 150]]) {
      D.shape("shelves", box(x - 8, 96, w + 16, 320), "umber", { shade: "none" });
      for (const y of [160, 224, 288]) { D.shape("backs", box(x, y - 54, w, 54), "sepia", { shade: "none", tone: 4 }); books(D, x, x + w, y, 42, r); }
      for (const k of [0, 1]) D.shape("cupboards", box(x + (k * w) / 2 + 4, 304, w / 2 - 8, 102), "umber", { shade: "r", deep: 6 }).line(oval(x + w / 2 + (k ? 14 : -14), 354, 3), 1, { solid: true });
      D.shape("busts", curve([[x + w / 2 - 15, 96, 1], [x + w / 2 - 9, 82], [x + w / 2 - 10, 66], [x + w / 2, 58], [x + w / 2 + 10, 66], [x + w / 2 + 9, 82], [x + w / 2 + 15, 96, 1]]), null, { shade: "r", deep: 6 });
    }
    fireplace(D, 500, 420, 190, 170);
    // Admiral Hawke over the mantelpiece, and a pair of cutlasses
    D.shape("frames", box(430, 92, 140, 124), "gamboge", { shade: "none" }).shape("canvas", box(441, 103, 118, 102), "sky", { shade: "none", w: 1 }).shape("paintedsea", box(441, 166, 118, 39), "blue", { shade: "none", w: 1 });
    for (const [x, k] of [[478, 1], [526, 0.8]]) { D.shape("hulls", curve([[x - 20 * k, 172, 1], [x + 22 * k, 170, 1], [x + 15 * k, 184, 1], [x - 15 * k, 184, 1]]), "umber", { shade: "none", w: 1 }); for (const [a, h] of [[-9, 34], [5, 42]]) D.shape("paintedsails", poly([[x + (a - 6) * k, 168], [x + (a - 4) * k, 168 - h * k], [x + (a + 6) * k, 168 - h * k], [x + (a + 8) * k, 168]]), null, { shade: "none", w: 1 }); }
    for (const x of [366, 634]) {
      D.shape("sconces", box(x - 4, 214, 8, 30), "gamboge", { shade: "none" }).shape("candles", box(x - 4, 186, 8, 28), null, { shade: "none", w: 1 }).shape("flames", curve([[x, 186, 1], [x - 6, 176], [x, 160, 1], [x + 6, 176], [x, 186, 1]]), "gamboge", { shade: "none" });
    }
    planks(D, 420);
    D.shape("rug", oval(500, 472, 260, 26), "crimson", { shade: "none" }).line(oval(500, 472, 240, 21), 1.3);
    // a globe
    D.line(poly([[640, 470], [660, 420], [680, 470]], false), 4).shape("globe", oval(660, 384, 34), "sky", { shade: "r", deep: 10 }).shape("lands", curve([[640, 372], [652, 360], [668, 366], [662, 384], [650, 392]]), "green", { shade: "none", w: 1 }).shape("lands", curve([[672, 388], [686, 384], [682, 402], [670, 406]]), "green", { shade: "none", w: 1 }).line(curve([[626, 384], [660, 394], [694, 384]], false), 0.9);
  }, { indoors: true }],
  pines: ["Treasure Island", "pine", "leaves", (D) => {
    sky(D);
    clouds(D, [[300, 140, 76], [660, 120, 90]]);
    D.shape("sea", box(-10, 292, 1020, 60), "blue", { shade: "none" });
    const r = chance(41);
    for (let i = 0; i < 30; i++) { const x = r() * 980, y = 300 + r() * 40; D.line(curve([[x, y], [x + 9, y - 3], [x + 19, y]], false), 0.9, { ink: "#f7f0dd" }); }
    D.shape("ship", curve([[196, 300, 1], [208, 312], [258, 312], [276, 298, 1], [262, 320, 1], [206, 320, 1]]), "umber", { shade: "none" });
    for (const [x, h] of [[220, 46], [244, 54]]) D.line(poly([[x, 306], [x, 304 - h]], false), 1.6).shape("shipsails", poly([[x - 12, 302], [x - 9, 306 - h], [x + 9, 306 - h], [x + 12, 302]]), null, { shade: "r", deep: 4 });
    // the Spy-glass, "running up sheer from almost every side and then suddenly cut off at the top"
    D.shape("spyglass", poly([[330, 352], [420, 262], [470, 180], [494, 150], [604, 148], [634, 190], [684, 262], [790, 352]]), "stone", { shade: "r", deep: 34 });
    for (const [a, b, c, d] of [[494, 152, 476, 250], [540, 150, 536, 236], [590, 150, 612, 240], [470, 262, 440, 330], [560, 260, 556, 330], [640, 250, 668, 326]]) D.line(poly([[a, b], [(a + c) / 2 + 8, (b + d) / 2], [c, d]], false), 1.1);
    D.shape("woods", curve([[-20, 420, 1], [-20, 330, 1], [120, 344], [280, 332], [430, 342], [560, 326], [720, 338], [880, 322], [1020, 336, 1], [1020, 420, 1]]), "green", { shade: "l", deep: 0.1 });
    for (let i = 0; i < 34; i++) D.shape("treetops", puffs(120 + i * 23 + r() * 10, 344 + r() * 34, 20, 13, 7, r), "bottle", { shade: "b", deep: 5, w: 1.1 });
    pine(D, 388, 424, 0.66, 5);
    pine(D, 632, 430, 1.06, 8); // the tall tree
    pine(D, 802, 420, 0.6, 11);
    D.shape("sand", curve([[-10, 510, 1], [-10, 414, 1], [240, 404], [520, 416], [800, 402], [1010, 412, 1], [1010, 510, 1]]), "straw", { shade: "none" });
    for (const [x, y, k] of [[150, 424, 24], [270, 418, 17], [470, 424, 20], [720, 420, 24], [900, 428, 22]]) { D.shape("bushes", puffs(x, y, k * 1.5, k, 9, r), "green", { shade: "l", deep: 7 }); for (let i = 0; i < 4; i++) D.shape("azaleas", oval(x + (r() - 0.5) * k * 2, y + (r() - 0.6) * k, 3.6), "rose", { shade: "none", w: 0.8 }); }
    for (let i = 0; i < 26; i++) { const x = r() * 980, y = 446 + r() * 54; D.line(poly([[x, y], [x + 6, y - 1]], false), 1); }
  }],
  stockade: ["The Stockade", "pine", "leaves", (D) => {
    sky(D);
    clouds(D, [[240, 130, 70], [560, 110, 80]]);
    const r = chance(59);
    D.shape("woods", curve([[-20, 420, 1], [-20, 270, 1], [140, 252], [320, 266], [520, 248], [720, 262], [880, 246], [1020, 262, 1], [1020, 420, 1]]), "green", { shade: "l", deep: 0.1 });
    for (let i = 0; i < 36; i++) D.shape("treetops", puffs(110 + i * 22 + r() * 10, 262 + r() * 30, 22, 15, 7, r), "bottle", { shade: "b", deep: 5, w: 1.1 });
    pine(D, 214, 380, 0.72, 3);
    pine(D, 454, 372, 0.6, 6);
    // the paling, six feet high, without door or opening
    for (const y of [330, 366]) D.shape("rails", box(100, y, 420, 8), "umber", { shade: "none", w: 1 });
    for (let x = 108; x < 516; x += 23) D.shape("pales", poly([[x - 8, 404], [x - 8, 304 + r() * 6], [x, 290 + r() * 6], [x + 8, 304 + r() * 6], [x + 8, 404]]), "umber", { shade: "r", deep: 4 });
    // the log-house, with its loopholes and its colours flying
    D.line(poly([[794, 186], [794, 80]], false), 4);
    D.shape("flag", box(798, 82, 66, 40), "blue", { shade: "none" }).shape("saltire", poly([[798, 82], [806, 82], [864, 117], [864, 122], [856, 122], [798, 87]]), null, { shade: "none", w: 0.8 }).shape("saltire", poly([[864, 82], [856, 82], [798, 117], [798, 122], [806, 122], [864, 87]]), null, { shade: "none", w: 0.8 }).shape("cross", poly([[826, 82], [836, 82], [836, 97], [864, 97], [864, 107], [836, 107], [836, 122], [826, 122], [826, 107], [798, 107], [798, 97], [826, 97]]), "crimson", { shade: "none", w: 0.9 });
    for (let i = 0; i < 9; i++) D.shape("logs", box(540, 236 + i * 20, 320, 20), "umber", { shade: "b", deep: 6 });
    for (let i = 0; i < 9; i++) for (const x of [540, 860]) D.shape("logends", oval(x, 246 + i * 20, 9), "straw", { shade: "none" }).line(oval(x, 246 + i * 20, 4), 0.8);
    D.shape("roof", poly([[514, 240], [566, 178], [834, 178], [886, 240]]), "sepia", { shade: "b", deep: 10 });
    for (const y of [194, 210, 226]) D.line(poly([[566 - (y - 178) * 0.84, y], [834 + (y - 178) * 0.84, y]], false), 0.9);
    D.shape("doors", box(668, 304, 66, 112), "black", { shade: "none" });
    for (const x of [576, 628, 760, 812]) D.shape("loopholes", box(x, 300, 26, 12), "black", { shade: "none" });
    D.shape("knoll", curve([[-10, 510, 1], [-10, 408, 1], [240, 400], [540, 412], [900, 406], [1010, 410, 1], [1010, 510, 1]]), "straw", { shade: "none" });
    for (const [x, y] of [[190, 440], [330, 428], [470, 452], [880, 446], [600, 470]]) D.shape("stumps", curve([[x - 17, y, 1], [x - 13, y - 21, 1], [x + 13, y - 21, 1], [x + 17, y, 1]]), "umber", { shade: "r", deep: 6 }).shape("stumptops", oval(x, y - 21, 13, 4.6), "straw", { shade: "none" });
    // the spring, in "a great ship's kettle of iron"
    D.shape("kettle", curve([[738, 436, 1], [806, 436, 1], [798, 460], [746, 460]]), "black", { shade: "none" }).shape("spring", oval(772, 436, 34, 7), "sky", { shade: "none" });
    for (let i = 0; i < 26; i++) { const x = r() * 980, y = 450 + r() * 50; D.line(poly([[x, y], [x + 6, y - 1]], false), 1); }
  }],
  hastur: ["Hastur, by the Lake of Hali", "marble", "clouds", (D) => {
    sky(D, "sky");
    // "The twin suns sink behind the lake"
    for (const [x, y, k] of [[430, 214, 38], [566, 190, 26]]) {
      D.shape("halo", oval(x, y, k * 1.5), "rose", { shade: "none", w: 0.7 }).shape("suns", oval(x, y, k), null, { shade: "none" });
      for (let i = 0; i < 24; i++) D.line(poly([[x + Math.cos(i * 0.2618) * k * 1.6, y + Math.sin(i * 0.2618) * k * 1.6], [x + Math.cos(i * 0.2618) * k * (i % 2 ? 1.9 : 2.3), y + Math.sin(i * 0.2618) * k * (i % 2 ? 1.9 : 2.3)]], false), 0.8);
    }
    clouds(D, [[170, 128, 110], [820, 116, 120], [690, 160, 60]], null, 12);
    D.shape("lake", box(-5, 286, 1010, 140), "blue", { shade: "none" });
    const r = chance(29);
    for (let i = 0; i < 40; i++) { const x = r() * 960, y = 294 + r() * 40; D.line(curve([[x, y], [x + 12, y - 3], [x + 26, y]], false), 0.8); }
    // "Along the shore the cloud waves break"
    for (const [y, k, n] of [[352, 34, 17], [384, 46, 13]]) for (const x of lin(-10, 1010, n)) D.shape("cloudwaves", puffs(x + r() * 16, y + r() * 8, k * 1.25, k * 0.5, 9, r, 0.16), null, { shade: "b", deep: 8 }).line(curve([[x - k * 0.5, y + 2], [x - k * 0.1, y - k * 0.2], [x + k * 0.3, y + 1], [x, y + 5]], false), 1);
    terrace(D, r);
  }],
  carcosa: ["Carcosa", "marble", "rags", (D) => {
    sky(D, "stone");
    // "I saw the towers of Carcosa behind the moon", and black stars
    const r = chance(29);
    towers(D, [[196, 250, 30], [262, 178, 38], [330, 216, 30], [408, 118, 44], [486, 66, 50], [566, 130, 42], [640, 190, 34], [716, 150, 38], [794, 236, 30]], 330, "purple");
    D.shape("moon", oval(520, 196, 92), null, { shade: "l", deep: 26 });
    for (const [x, y, k] of [[486, 170, 13], [548, 226, 17], [560, 150, 8], [500, 240, 7]]) D.line(oval(x, y, k, k * 0.8), 0.8);
    for (const [x, y, k] of [[96, 96, 11], [168, 168, 8], [300, 84, 12], [386, 60, 8], [660, 74, 12], [762, 88, 8], [850, 136, 12], [930, 74, 9], [910, 210, 7], [70, 230, 8]]) blackStar(D, x, y, k);
    // "the lake of Hali, thin and blank, without a ripple or wind to stir it"
    D.shape("lake", box(-5, 316, 1010, 110), null, { shade: "none" });
    D.line(poly([[0, 316], [1000, 316]], false), 1.6);
    for (const [x, w] of [[486, 40], [408, 34], [566, 34], [262, 26], [716, 26]]) D.line(poly([[x - w * 0.4, 318], [x, 384 - Math.abs(x - 490) * 0.1], [x + w * 0.4, 318]], false), 0.7);
    terrace(D, r, true);
  }],
  masque: ["The Masque", "marble", "swags", (D) => {
    D.shape("walls", box(0, 0, 1000, 420), "purple", { shade: "none", tone: 10 });
    for (const x of [200, 400, 600, 800]) {
      arch(D, "windows", x, 396, 124, 292, "blue", { shade: "none" });
      for (const [a, b, k] of [[-30, 176, 6], [24, 156, 8], [-8, 226, 5], [36, 236, 6]]) blackStar(D, x + a, b, k);
      D.shape("lake", box(x - 60, 300, 120, 95), "sky", { shade: "none", w: 1 }).line(poly([[x, 104], [x, 396]], false), 2).line(poly([[x - 62, 214], [x + 62, 214]], false), 2).line(poly([[x - 62, 300], [x + 62, 300]], false), 2);
    }
    for (const x of [100, 300, 500, 700, 900]) {
      D.shape("columns", box(x - 17, 96, 34, 324), null, { shade: "r", deep: 11 }).shape("capitals", poly([[x - 28, 74], [x + 28, 74], [x + 17, 98], [x - 17, 98]]), "grey", { shade: "none" }).shape("bases", box(x - 24, 404, 48, 18), "grey", { shade: "none" });
      // on every column a mask is hung, and they are all the same one
      D.shape("masks", curve([[x - 15, 176], [x - 11, 158], [x, 153], [x + 11, 158], [x + 15, 176], [x + 9, 199], [x, 208], [x - 9, 199]]), null, { shade: "none" });
      for (const s of [-1, 1]) D.line(curve([[x + s * 10, 177], [x + s * 6, 174.5], [x + s * 2.6, 177]], false), 1.7);
      D.line(curve([[x - 4, 195], [x, 196], [x + 4, 195]], false), 1.1);
    }
    for (const x of [300, 700]) {
      D.line(poly([[x, 0], [x, 40]], false), 2);
      for (const a of [-44, -22, 0, 22, 44]) D.line(curve([[x, 38], [x + a * 0.8, 40], [x + a, 54]], false), 1.6).shape("lamps", oval(x + a, 62, 8, 10), "rose", { shade: "none" });
    }
    D.shape("floor", box(-5, 420, 1010, 90), null, { shade: "none" });
    const col = (i, t) => 500 + (i * 84 - 500) * (0.74 + 0.26 * t), rows = [420, 440, 468, 510];
    for (let j = 0; j < 3; j++) for (let i = -4; i < 17; i++) if ((i + j) % 2 === 0) { const a = (rows[j] - 420) / 90, b = (rows[j + 1] - 420) / 90; D.shape("squares", poly([[col(i, a), rows[j]], [col(i + 1, a), rows[j]], [col(i + 1, b), rows[j + 1]], [col(i, b), rows[j + 1]]]), "sepia", { shade: "none", w: 0.8 }); }
  }, { indoors: true }],
  streets: ["The Dim Streets", "leaning", "rags", (D) => {
    sky(D, "purple");
    for (const [x, y, k] of [[250, 90, 11], [410, 130, 8], [560, 74, 12], [700, 130, 8], [330, 170, 7]]) blackStar(D, x, y, k);
    D.shape("moon", oval(640, 120, 40), null, { shade: "l", deep: 12 });
    towers(D, [[430, 200, 26], [486, 130, 32], [548, 176, 28]], 372, "stone");
    // houses that lean together, and nobody at the windows
    for (const [x, w, y, lean, k] of [[60, 130, 150, 22, "grey"], [196, 104, 196, 16, "sepia"], [306, 84, 236, 10, "grey"], [612, 84, 232, -10, "sepia"], [700, 106, 190, -16, "grey"], [810, 134, 146, -22, "sepia"]]) {
      const q = (a, b) => [x + a * w + lean * (1 - b) * 1.6, y + b * (420 - y)];
      D.shape("houses", poly([q(0, 0), q(1, 0), q(1, 1), q(0, 1)]), k, { shade: lean > 0 ? "r" : "l", deep: 14 });
      D.shape("gables", poly([q(-0.12, 0.02), [q(0.5, 0)[0] + lean, y - w * 0.72], q(1.12, 0.02)]), "black", { shade: "none" });
      for (const b of [0.12, 0.42]) for (const a of [0.16, 0.58]) D.shape("windows", poly([q(a, b), q(a + 0.24, b), q(a + 0.24, b + 0.18), q(a, b + 0.18)]), "black", { shade: "none", w: 1.1 }).line(poly([q(a + 0.12, b), q(a + 0.12, b + 0.18)], false), 0.8);
      D.shape("doors", curve([[...q(0.36, 1), 1], [...q(0.36, 0.8), 1], q(0.5, 0.73), [...q(0.64, 0.8), 1], [...q(0.64, 1), 1]]), "black", { shade: "none" });
    }
    yellowSign(D, 752, 330, 1, 4); // chalked up over somebody's door
    D.shape("ground", curve([[-10, 510, 1], [-10, 414, 1], [300, 408], [700, 408], [1010, 414, 1], [1010, 510, 1]]), "stone", { shade: "none" });
    const r = chance(53);
    for (let i = 0; i < 60; i++) { const x = r() * 980, y = 424 + r() * 78; D.line(curve([[x, y], [x + 8, y - 4], [x + 17, y]], false), 0.8); }
    for (const [x, y, w] of [[140, 420, 200], [470, 414, 210], [830, 422, 220]]) D.shape("fog", curve([[x - w, y + 14, 1], [x - w * 0.6, y - 6], [x - w * 0.2, y + 2], [x + w * 0.2, y - 9], [x + w * 0.6, y], [x + w, y + 12, 1], [x + w * 0.3, y + 19], [x - w * 0.4, y + 18]]), null, { shade: "none", w: 1.1 });
  }],
  court: ["The Court of the King in Yellow", "rags", "rags", (D) => {
    D.shape("dark", box(0, 0, 1000, 420), "black", { shade: "none" });
    const r = chance(97);
    for (const [x, w, h] of [[-10, 120, 330], [120, 90, 250], [226, 96, 360], [676, 96, 356], [786, 90, 260], [890, 120, 330]]) tatter(D, x, -8, w, h, r, { folds: 4 });
    for (const [x, w, h] of [[330, 60, 130], [404, 52, 86], [470, 60, 70], [544, 52, 92], [610, 58, 134]]) tatter(D, x, -8, w, h, r, { folds: 2 });
    yellowSign(D, 500, 172, 4.4, 12);
    // the steps, and the seat at the top of them, with nothing in it
    D.shape("seat", curve([[448, 392, 1], [452, 300], [468, 272], [500, 262, 1], [532, 272], [548, 300], [552, 392, 1]]), "grey", { shade: "none" }).shape("empty", curve([[466, 366, 1], [468, 312], [500, 284], [532, 312], [534, 366, 1]]), "black", { shade: "none" });
    for (const s of [-1, 1]) D.shape("seat", box(500 + s * 52 - 9, 342, 18, 52), "grey", { shade: "none" });
    for (const [y, w] of [[384, 130], [398, 180], [414, 240]]) D.shape("steps", box(500 - w, y, w * 2, 16), "stone", { shade: "b", deep: 5 });
    for (const x of [214, 786]) D.shape("lamps", box(x - 3, 330, 6, 92), "grey", { shade: "none", w: 1 }).shape("lamps", curve([[x - 16, 328, 1], [x + 16, 328, 1], [x + 8, 342], [x - 8, 342]]), "grey", { shade: "none" }).shape("flames", curve([[x - 9, 328, 1], [x - 10, 312], [x, 290, 1], [x + 10, 312], [x + 9, 328, 1]]), null, { shade: "none" });
    D.shape("floor", box(-5, 428, 1010, 82), "stone", { shade: "none" });
    for (const v of [440, 460, 486]) D.line(poly([[0, v], [1000, v]], false), 0.9);
    for (const x of lin(-300, 1300, 15)) D.line(poly([[500 + (x - 500) * 0.75, 428], [x, 508]], false), 0.9);
  }, { indoors: true }],
  fan: ["A Screen and a Fan", "lacquer", "eaves", (D) => {
    // "On many a vase and jar, on many a screen and fan, we figure in lively paint"
    D.shape("walls", box(0, 0, 1000, 420), "gamboge", { shade: "none", tone: 10 });
    const r = chance(85);
    for (let j = 0; j < 7; j++) for (let i = 0; i < 17; i++) { const x = i * 62 + (j % 2) * 31, y = 40 + j * 56; for (const k of [26, 18, 10]) D.line(curve([[x - k, y], [x, y - k], [x + k, y]], false), 0.6); }
    const c = [500, 470], P = (a, n) => [c[0] + Math.sin(a) * n * 1.12, c[1] - Math.cos(a) * n], A = 1.2, arc = (n, m = 25) => lin(-A, A, m).map((a) => P(a, n));
    D.shape("leaf", poly([...arc(400), ...arc(120).reverse()]), "sky", { shade: "none", w: 2.4 });
    D.shape("fansun", oval(620, 176, 42), "vermilion", { shade: "none" });
    fuji(D, 480, 318, 200, 176);
    for (const [y, k] of [[296, 26], [322, 32]]) for (const x of lin(250 - (y - 296), 750 + (y - 296), 10)) D.shape("waves", curve([[x - k * 1.2, y + 22, 1], [x - k * 0.8, y], [x, y - k * 0.6], [x + k * 0.7, y - k * 0.1], [x + k * 0.5, y + k * 0.4, 1], [x + k * 0.1, y + k * 0.1], [x + k * 0.2, y + k * 0.7], [x + k * 1.2, y + 22, 1]]), "blue", { shade: "none", w: 1.2 });
    D.shape("fanfoot", poly([...arc(178), ...arc(118).reverse()]), "gamboge", { shade: "none", w: 1.4 });
    for (const [x, y, k] of [[268, 214, 34], [330, 168, 26], [748, 232, 30]]) cherry(D, x, y, k, r);
    D.shape("edge", poly([...arc(404), ...arc(392).reverse()]), "crimson", { shade: "none", w: 1.4 });
    for (const a of lin(-A, A, 15)) D.line(poly([P(a, 118), P(a, 398)], false), 0.8);
    for (const a of lin(-A, A, 15)) D.shape("sticks", band([P(a, 120), P(a, 8)], [5, 2]), "umber", { shade: "none", w: 1.1 });
    D.shape("floor", box(-5, 420, 1010, 90), "crimson", { shade: "none" });
    for (const y of [436, 462, 492]) D.line(poly([[0, y], [1000, y]], false), 0.9);
    for (const x of lin(-300, 1300, 13)) D.line(poly([[500 + (x - 500) * 0.72, 420], [x, 508]], false), 0.9);
    for (const x of [70, 930]) { // the jars
      D.shape("jars", curve([[x - 16, 258, 1], [x + 16, 258, 1], [x + 14, 282], [x + 46, 322], [x + 42, 372], [x + 22, 428, 1], [x - 22, 428, 1], [x - 42, 372], [x - 46, 322], [x - 14, 282]]), null, { shade: "r", deep: 14 });
      D.shape("jarbands", band([[x - 45, 316], [x, 324], [x + 45, 316]], [4, 4, 4]), "blue", { shade: "none", w: 1 }).shape("jarbands", band([[x - 32, 396], [x, 403], [x + 32, 396]], [4, 4, 4]), "blue", { shade: "none", w: 1 }).shape("jarbands", box(x - 19, 252, 38, 9), "blue", { shade: "none" });
      D.line(curve([[x - 26, 380], [x - 10, 356], [x + 4, 352], [x + 22, 338]], false), 1.6);
      for (const [a, b] of [[-14, 354], [2, 346], [18, 334], [8, 368]]) for (let j = 0; j < 5; j++) D.shape("jarflowers", oval(x + a + Math.cos(j * 1.257) * 5, b + Math.sin(j * 1.257) * 5, 3.6), "blue", { shade: "none", w: 0.8 });
    }
  }, { indoors: true }],
  titipu: ["The Courtyard at Titipu", "lacquer", "eaves", (D) => {
    sky(D, "sky");
    clouds(D, [[180, 104, 84], [822, 92, 90]], null, 21);
    fuji(D, 500, 326, 220, 92);
    const r = chance(14);
    D.shape("town", box(-10, 318, 1020, 100), "green", { shade: "none" });
    for (const [x, k] of [[300, 26], [372, 20], [444, 24], [566, 22], [640, 26], [706, 20]]) cherry(D, x, 330, k * 0.8, r);
    for (const x of [436, 562]) { D.shape("houses", box(x - 24, 300, 48, 30), null, { shade: "none", w: 1.1 }); tiledRoof(D, x - 32, x + 32, 302, 20, 5); }
    // the gate, open
    for (const x of [382, 618]) D.shape("gate", box(x - 13, 170, 26, 254), "vermilion", { shade: "r", deep: 9 }).shape("gatefeet", box(x - 19, 408, 38, 18), "stone", { shade: "r", deep: 6 });
    D.shape("gate", box(330, 196, 340, 17), "vermilion", { shade: "b", deep: 4 });
    D.shape("lane", poly([[486, 340], [514, 340], [560, 414], [440, 414]]), "straw", { shade: "none" });
    D.shape("plaque", box(456, 176, 88, 50), "gamboge", { shade: "none", w: 2 });
    lettering(D, "TITIPU", 500, 208, 13);
    tiledRoof(D, 318, 682, 178, 58, 24);
    // his house, on both sides of it
    for (const [a, b] of [[-20, 316], [684, 1020]]) {
      D.shape("walls", box(a, 222, b - a, 188), "straw", { shade: "none" });
      for (const x of lin(a + 34, b - 96, 3)) paperScreen(D, x, 250, 66, 142);
      for (const x of lin(a + 20, b - 14, 4)) D.shape("pillars", box(x - 7, 222, 14, 190), "vermilion", { shade: "r", deep: 5 });
      D.shape("veranda", box(a - 4, 392, b - a + 8, 20), "umber", { shade: "b", deep: 6 });
      tiledRoof(D, a - 10, b + 14, 236, 76, 22);
    }
    D.shape("paving", box(-5, 412, 1010, 98), "stone", { shade: "none" });
    for (const y of [430, 454, 484]) D.line(poly([[0, y], [1000, y]], false), 0.9);
    for (const x of lin(-300, 1300, 15)) D.line(poly([[500 + (x - 500) * 0.72, 412], [x, 508]], false), 0.9);
  }],
  kokos: ["Ko-Ko's Garden", "bamboo", "blossoms", (D) => {
    sky(D, "sky");
    clouds(D, [[250, 116, 78], [640, 88, 70]], null, 16);
    fuji(D, 780, 316, 250, 164);
    hills(D, 330, [[120, 34], [330, 20], [560, 40], [820, 16]], "hills", "green", 6);
    const r = chance(31);
    // a tea-house
    D.shape("house", box(84, 214, 190, 128), "straw", { shade: "none" });
    for (const x of [100, 188]) paperScreen(D, x, 226, 72, 108, x > 150 ? "gamboge" : null);
    for (const x of [84, 178, 268]) D.shape("posts", box(x - 5, 212, 10, 134), "vermilion", { shade: "r", deep: 3 });
    D.shape("veranda", box(68, 336, 222, 12), "umber", { shade: "none" });
    tiledRoof(D, 62, 296, 218, 66, 20);
    D.shape("lawn", curve([[-10, 510, 1], [-10, 346, 1], [300, 340], [700, 352], [1010, 342, 1], [1010, 510, 1]]), "green", { shade: "none" });
    D.shape("pond", curve([[330, 392], [470, 362], [690, 360], [860, 380], [880, 404], [760, 424], [520, 428], [370, 418]]), "blue", { shade: "none", w: 1.8 });
    for (const [x, y] of [[420, 396], [560, 380], [700, 406], [800, 392], [500, 412]]) D.line(curve([[x - 16, y], [x, y - 3], [x + 16, y]], false), 0.9, { ink: "#f7f0dd" });
    for (const [x, y, k] of [[448, 408, 13], [474, 414, 10], [790, 408, 12]]) D.shape("lilies", oval(x, y, k * 1.6, k * 0.5), "green", { shade: "none", w: 1 }).shape("lilyflowers", puffs(x + 2, y - 5, 7, 5, 5, r, 0.2), "rose", { shade: "none", w: 0.9 });
    // the bridge
    D.shape("bridge", curve([[488, 420, 1], [560, 362], [630, 346], [700, 362], [774, 420, 1], [742, 420, 1], [690, 382], [630, 368], [570, 382], [520, 420, 1]]), "vermilion", { shade: "b", deep: 8 });
    for (const v of lin(-1, 1, 7)) D.line(poly([[631 + v * 128, 352 + v * v * 52], [631 + v * 128, 318 + v * v * 52]], false), 3.4);
    D.shape("bridge", band(lin(-1.06, 1.06, 9).map((v) => [631 + v * 128, 316 + v * v * 52]), lin(4, 4, 9)), "vermilion", { shade: "none" });
    stoneLantern(D, 338, 424, 0.86);
    // cherry trees, in flower
    D.shape("trunks", curve([[892, 440, 1], [902, 380], [886, 320], [918, 250, 1], [930, 254, 1], [912, 322], [930, 380], [942, 440, 1]]), "sepia", { shade: "r", deep: 9 });
    for (const [x, y, k] of [[918, 220, 62], [856, 250, 44], [974, 252, 48]]) cherry(D, x, y, k, r);
    D.shape("trunks", curve([[24, 446, 1], [32, 380], [20, 300], [36, 240, 1], [46, 240, 1], [44, 306], [54, 380], [66, 446, 1]]), "sepia", { shade: "l", deep: 9 });
    for (const [x, y, k] of [[34, 208, 60], [84, 226, 38]]) cherry(D, x, y, k, r);
    for (let i = 0; i < 34; i++) D.shape("fallen", oval(r() * 990, 440 + r() * 62, 4, 2), "rose", { shade: "none", w: 0.7 });
    for (const [x, y, k] of [[300, 474, 1], [430, 490, 1.2], [580, 468, 0.9], [720, 488, 1.2]]) D.shape("stones", oval(x, y, 38 * k, 8 * k), "stone", { shade: "b", deep: 3 });
  }],
  riverside: ["A Tree by a River", "bamboo", "willows", (D) => {
    sky(D, "purple");
    const r = chance(47);
    D.shape("moon", oval(690, 132, 50), null, { shade: "l", deep: 10 });
    for (let i = 0; i < 26; i++) D.shape("stars", oval(r() * 990, 20 + r() * 200, 1.8), null, { shade: "none", w: 0.7 });
    D.shape("mist", curve([[560, 168, 1], [640, 156], [720, 164], [820, 158, 1], [760, 176], [660, 174]]), "stone", { shade: "none", w: 1 });
    fuji(D, 380, 322, 230, 150);
    hills(D, 326, [[150, 26], [380, 12], [650, 34], [880, 20]], "hills", "bottle", 5);
    D.shape("river", curve([[-10, 330, 1], [1010, 330, 1], [1010, 424, 1], [700, 432], [300, 424], [-10, 430, 1]]), "blue", { shade: "none" });
    for (let i = 0; i < 8; i++) D.shape("reflection", oval(690 + Math.sin(i * 2.1) * 8, 340 + i * 10, 30 - i * 2 + (i % 2) * 8, 2.4), null, { shade: "none", w: 0.6 });
    for (let i = 0; i < 30; i++) { const x = r() * 960, y = 338 + r() * 82; D.line(curve([[x, y], [x + 14, y - 3], [x + 30, y]], false), 0.9, { ink: "#f7f0dd" }); }
    D.shape("bank", curve([[-10, 510, 1], [-10, 420, 1], [220, 416], [480, 434], [760, 424], [1010, 418, 1], [1010, 510, 1]]), "green", { shade: "none" });
    willow(D, 178, 452, 1.36, 8);
    for (const x of [404, 424, 446, 846, 868, 890, 910]) { const h = 60 + r() * 50; D.line(curve([[x, 440], [x + 3, 440 - h * 0.6], [x + 8, 440 - h]], false), 1.8).shape("reeds", oval(x + 8, 436 - h, 3.6, 12), "umber", { shade: "none", w: 1 }); }
    for (let i = 0; i < 24; i++) { const x = r() * 980, y = 452 + r() * 46; D.line(poly([[x, y], [x - 3, y - 9]], false), 1).line(poly([[x + 3, y], [x + 5, y - 10]], false), 1); }
  }],
  memphis: ["The King's Hall at Memphis", "lotus", "winged", (D) => {
    // "at the back, a grand gate, from which may be seen the temples and palaces of Memphis and the Pyramids"
    sky(D, "sky");
    clouds(D, [[420, 90, 60]], null, 12);
    pyramid(D, 560, 316, 150, 176);
    pyramid(D, 392, 318, 92, 104);
    pyramid(D, 680, 318, 66, 68);
    D.shape("sand", curve([[-10, 510, 1], [-10, 318, 1], [300, 312], [640, 320], [1010, 314, 1], [1010, 510, 1]]), "straw", { shade: "none" });
    D.shape("nile", curve([[260, 352, 1], [420, 340], [600, 348], [760, 338, 1], [760, 366, 1], [560, 372], [260, 366, 1]]), "blue", { shade: "none" });
    for (const [x, y, w, h] of [[330, 340, 74, 40], [640, 336, 86, 52], [470, 334, 40, 24]]) { D.shape("houses", poly([[x, y], [x + 5, y - h], [x + w - 5, y - h], [x + w, y]]), null, { shade: "r", deep: 8 }); D.line(poly([[x + 3, y - h + 7], [x + w - 3, y - h + 7]], false), 1); for (let a = x + 14; a < x + w - 12; a += 15) D.shape("doors", box(a, y - h * 0.5, 7, h * 0.5), "sepia", { shade: "none", w: 0.9 }); }
    for (const [x, h, l] of [[300, 92, -8], [446, 70, 6], [612, 86, 10], [738, 104, -10]]) palmTree(D, x, 352, h, l, x, 0.42);
    flags(D, 404);
    // the gate at the back
    D.shape("walls", box(-10, 60, 270, 352), "gamboge", { shade: "none", tone: 10 }).shape("walls", box(740, 60, 270, 352), "gamboge", { shade: "none", tone: 10 });
    for (const x of [210, 740]) { D.shape("doorposts", box(x, 96, 50, 316), "straw", { shade: "r", deep: 9 }); glyphs(D, x + 8, 112, 1, 8, 34, x); }
    cornice(D, 206, 794, 96, 46, true);
    D.shape("walls", box(-10, -10, 1020, 62), "blue", { shade: "none" });
    for (let i = 0; i < 60; i++) { const a = 8 + (i % 30) * 34, b = 10 + Math.floor(i / 30) * 22 + (i % 2) * 6; D.line(poly([[a - 4, b], [a + 4, b]], false), 1, { ink: "#f7f0dd" }).line(poly([[a, b - 4], [a, b + 4]], false), 1, { ink: "#f7f0dd" }); }
    for (const x of [66, 176, 824, 934]) lotusColumn(D, x, 440, 62, 390);
    // "statues and flowering shrubs"
    for (const [x, f] of [[272, 1], [728, -1]]) seated(D, x, 440, 0.86, f);
    const r = chance(8);
    for (const x of [120, 878]) { D.shape("pots", curve([[x - 20, 470, 1], [x - 26, 446], [x - 18, 430, 1], [x + 18, 430, 1], [x + 26, 446], [x + 20, 470, 1]]), "vermilion", { shade: "r", deep: 8 }); D.shape("shrubs", puffs(x, 400, 38, 34, 10, r, 0.16), "green", { shade: "b", deep: 10 }); for (let i = 0; i < 9; i++) D.shape("flowers", oval(x - 28 + r() * 56, 378 + r() * 44, 5), "rose", { shade: "none", w: 0.9 }); }
  }],
  vulcan: ["The Temple of Vulcan", "lotus", "winged", (D) => {
    // "a mysterious light falls from above ... a long row of columns, one behind the other, vanishing in darkness"
    D.shape("dark", box(0, 0, 1000, 420), "sepia", { shade: "none", tone: 4 });
    D.shape("light", poly([[462, 0], [538, 0], [640, 400], [360, 400]]), "straw", { shade: "none", w: 0.8 });
    for (const [i, x] of [[0, 440], [1, 402], [2, 350]]) for (const f of [0, 1]) { const u = f ? 1000 - x : x; D.shape("far", poly([[u - 9 - i * 5, 372 + i * 12], [u - 7 - i * 5, 100 - i * 26], [u + 7 + i * 5, 100 - i * 26], [u + 9 + i * 5, 372 + i * 12]]), ["umber", "umber", "stone"][i], { shade: f ? "l" : "r", deep: 5 + i * 3 }).shape("far", poly([[u - 8 - i * 5, 106 - i * 26], [u - 16 - i * 8, 84 - i * 30], [u + 16 + i * 8, 84 - i * 30], [u + 8 + i * 5, 106 - i * 26]]), ["umber", "umber", "green"][i], { shade: "none" }); }
    D.shape("doorway", poly([[452, 372], [458, 190], [542, 190], [548, 372]]), "black", { shade: "none" });
    cornice(D, 450, 550, 190, 26, true);
    D.shape("floor", box(-5, 376, 1010, 134), "stone", { shade: "none" });
    for (const x of lin(-700, 1700, 25)) D.line(poly([[500 + (x - 500) * 0.4, 376], [x, 505]], false), 0.9);
    for (const y of [388, 406, 432, 466]) D.line(poly([[0, y], [1000, y]], false), 0.9);
    D.shape("carpet", poly([[462, 376], [538, 376], [640, 508], [360, 508]]), "crimson", { shade: "none", w: 1.6 });
    for (const [a, b] of [[455, 334], [545, 666]]) D.line(poly([[a + (a < 500 ? 14 : -14), 376], [b + (b < 500 ? 46 : -46), 508]], false), 1.4, { ink: "#f7f0dd" });
    for (const x of [262, 738]) lotusColumn(D, x, 428, 66, 440);
    for (const x of [116, 884]) lotusColumn(D, x, 456, 92, 480);
    for (const [x, f] of [[190, 1], [810, -1]]) seated(D, x, 440, 0.94, f);
    for (const x of [330, 670]) { // tripods, smoking
      for (const a of [-14, 0, 14]) D.line(poly([[x + a * 0.8, 404], [x + a * 1.3, 446]], false), 2.6);
      D.shape("bowls", curve([[x - 22, 396, 1], [x - 14, 410], [x + 14, 410], [x + 22, 396, 1]]), "gamboge", { shade: "b", deep: 5 }).shape("flames", curve([[x - 12, 396, 1], [x - 12, 384], [x - 2, 366, 1], [x + 4, 380], [x + 10, 374, 1], [x + 12, 396, 1]]), "vermilion", { shade: "none", w: 1.2 });
      D.line(curve([[x, 364], [x - 12, 330], [x + 10, 296], [x - 6, 250], [x + 8, 206]], false), 1.2, { ink: "#f7f0dd" });
    }
  }],
  amneris: ["The Rooms of Amneris", "lotus", "fronds", (D) => {
    D.shape("walls", box(0, 0, 1000, 420), "sky", { shade: "none" });
    for (let i = 0; i < 26; i++) { const x = 18 + i * 39; D.shape("frieze", curve([[x - 12, 62, 1], [x - 14, 44], [x - 8, 32, 1], [x - 4, 42], [x, 26, 1], [x + 4, 42], [x + 8, 32, 1], [x + 14, 44], [x + 12, 62, 1]]), i % 2 ? "rose" : "blue", { shade: "none", w: 1 }); }
    for (const [y, c] of [[62, "vermilion"], [70, "gamboge"], [78, "blue"]]) D.shape("bands", box(-5, y, 1010, 8), c, { shade: "none", w: 0.9 });
    // the open side, and the river
    D.shape("view", box(320, 110, 360, 296), "straw", { shade: "none" });
    pyramid(D, 580, 300, 74, 88);
    pyramid(D, 480, 300, 44, 50);
    D.shape("river", box(320, 300, 360, 70), "blue", { shade: "none" });
    for (let i = 0; i < 12; i++) { const a = 330 + (i * 83) % 320, b = 312 + (i * 17) % 50; D.line(curve([[a, b], [a + 10, b - 3], [a + 22, b]], false), 0.9, { ink: "#f7f0dd" }); }
    D.shape("sails", poly([[398, 326], [402, 268], [446, 318]]), null, { shade: "none", w: 1.1 }).shape("boats", curve([[384, 324, 1], [404, 330], [436, 328], [456, 320, 1], [440, 340], [402, 340]]), "umber", { shade: "none", w: 1.1 });
    D.shape("terrace", box(320, 366, 360, 42), "stone", { shade: "none" });
    for (const [x, h, l] of [[346, 170, 12], [652, 196, -14]]) palmTree(D, x, 374, h, l, x, 0.66);
    for (const x of [320, 440, 560, 680]) lotusColumn(D, x, 414, 34, 312);
    cornice(D, 306, 694, 106, 26);
    drape(D, "awning", 320, 680, 106, 40, 3, "crimson");
    // painted women, with a harp and a flute
    const lady = (x, y, k, f, c) => {
      const q = (l) => l.map(([a, b, e]) => [x + a * k * f, y + b * k, e]);
      D.shape("gowns", curve(q([[-13, 0, 1], [-10, -46], [-12, -76], [-5, -84, 1], [6, -84, 1], [10, -74], [6, -48], [14, 0, 1]])), c, { shade: "none", w: 1.2 }).shape("skin", band(q([[3, -80], [18, -64], [31, -72]]).map((p) => p.slice(0, 2)), [3.4 * k, 3 * k, 2.2 * k]), "umber", { shade: "none", w: 1 });
      D.shape("skin", curve(q([[-2, -86, 1], [-1, -104], [8, -106], [13, -97, 1], [9, -90], [4, -86, 1]])), "umber", { shade: "none", w: 1.1 }).shape("wigs", curve(q([[8, -107, 1], [-2, -112], [-11, -104], [-12, -82, 1], [-2, -84, 1], [0, -98]])), "black", { shade: "none", w: 1 });
    };
    D.shape("panels", box(40, 112, 220, 248), "straw", { shade: "none" }).shape("panels", box(740, 112, 220, 248), "straw", { shade: "none" });
    for (const x of [40, 740]) { for (let i = 0; i < 22; i++) D.shape("bands", box(x + i * 10, 104, 10, 9), ["blue", "vermilion", null, "green"][i % 4], { shade: "none", w: 0.8 }).shape("bands", box(x + i * 10, 360, 10, 9), ["blue", "vermilion", null, "green"][i % 4], { shade: "none", w: 0.8 }); glyphs(D, x + 6, 120, 9, 2, 23, x + 2); }
    lady(86, 350, 1.5, 1, "crimson"); lady(218, 350, 1.5, -1, null); lady(786, 350, 1.5, 1, "green"); lady(914, 350, 1.5, -1, "blue");
    D.shape("harps", band([[136, 350], [168, 336], [178, 280], [160, 216]], [7, 6, 4, 3]), "gamboge", { shade: "none", w: 1.2 }); for (const t of [0.15, 0.35, 0.55, 0.75, 0.92]) D.line(poly([[138 + t * 24, 344 - t * 124], [140 + t * 36, 344 - t * 34]], false), 0.9);
    D.shape("tables", poly([[826, 350], [830, 292], [870, 292], [874, 350]]), "umber", { shade: "none", w: 1.1 }).shape("lilies", curve([[840, 290, 1], [834, 262], [842, 268, 1], [850, 250, 1], [858, 268, 1], [866, 262], [860, 290, 1]]), "rose", { shade: "none", w: 1.1 });
    D.shape("floor", box(-5, 406, 1010, 104), "vermilion", { shade: "none" });
    for (let j = 0; j < 3; j++) for (const i of lin(-9, 9, 19)) { const y0 = 406 + j * j * 14 + j * 14, y1 = 406 + (j + 1) * (j + 1) * 14 + (j + 1) * 14, w0 = 58 + (y0 - 406) * 0.4, w1 = 58 + (y1 - 406) * 0.4; if ((i + j) % 2) D.shape("tiles", poly([[500 + i * w0, y0], [500 + (i + 1) * w0, y0], [500 + (i + 1) * w1, y1], [500 + i * w1, y1]]), "straw", { shade: "none", w: 0.9 }); }
    // her couch
    D.shape("couch", curve([[120, 470, 1], [124, 442], [250, 440], [288, 430], [300, 396, 1], [312, 398], [306, 440], [300, 470, 1], [290, 470, 1], [286, 454], [136, 456], [132, 470, 1]]), "gamboge", { shade: "b", deep: 6 }).shape("cushions", curve([[134, 442, 1], [136, 428], [256, 426], [262, 440, 1]]), "blue", { shade: "none" }).shape("cushions", oval(272, 420, 22, 13), "crimson", { shade: "b", deep: 5 });
    D.shape("rug", oval(214, 484, 130, 16), "purple", { shade: "none" });
    D.shape("tables", box(800, 440, 70, 7), "umber", { shade: "none" }).shape("tables", box(808, 447, 6, 30), "umber", { shade: "none", w: 1 }).shape("tables", box(856, 447, 6, 30), "umber", { shade: "none", w: 1 });
    D.shape("jars", curve([[812, 440, 1], [806, 424], [813, 410, 1], [823, 410, 1], [830, 424], [824, 440, 1]]), "sky", { shade: "r", deep: 4 }).shape("mirror", oval(850, 412, 13, 15), "gamboge", { shade: "r", deep: 4 }).shape("mirror", box(847.6, 426, 5, 14), "umber", { shade: "none", w: 1 });
  }],
  thebes: ["The Gate of Thebes", "palm", "fronds", (D) => {
    sky(D, "sky");
    clouds(D, [[180, 70, 56], [840, 84, 60]], null, 21);
    hills(D, 300, [[120, 46], [300, 70], [500, 34], [720, 62], [900, 44]], "hills", "vermilion", 7);
    // the city wall, and the temple of Ammon
    D.shape("citywall", box(-10, 250, 1020, 130), "umber", { shade: "none", tone: 7 });
    for (let x = -4; x < 1000; x += 26) D.shape("citywall", box(x, 238, 14, 14), "umber", { shade: "none", w: 1 });
    pylon(D, 268, 452, 392, 268, 2);
    pylon(D, 548, 732, 392, 268, 2);
    D.shape("distance", poly([[452, 392], [446, 220], [554, 220], [548, 392]]), "straw", { shade: "none" });
    D.shape("avenue", poly([[486, 330], [514, 330], [548, 392], [452, 392]]), null, { shade: "none", w: 1.1 });
    pyramid(D, 500, 330, 34, 44);
    for (const k of [0, 1, 2]) for (const f of [-1, 1]) sphinx(D, 500 + f * (28 + k * 9), 346 + k * 20, 0.16 + k * 0.07, -f);
    cornice(D, 440, 560, 220, 34, true);
    for (const x of [448, 536]) D.shape("jambs", box(x, 226, 16, 166), "straw", { shade: "none", w: 1.1 });
    for (const [x, f] of [[238, 1], [762, -1]]) seated(D, x, 404, 0.84, f);
    for (const x of [130, 870]) { // obelisks
      D.shape("obelisks", poly([[x - 20, 402], [x - 13, 96], [x + 13, 96], [x + 20, 402]]), "rose", { shade: "r", deep: 10 }).shape("points", poly([[x - 13, 96], [x, 66], [x + 13, 96]]), "gamboge", { shade: "none" }).shape("plinths", box(x - 28, 398, 56, 16), "stone", { shade: "none" });
      glyphs(D, x - 11, 108, 1, 11, 23, x);
    }
    D.shape("square", curve([[-10, 510, 1], [-10, 396, 1], [500, 390], [1010, 396, 1], [1010, 510, 1]]), "straw", { shade: "none" });
    for (const [x, h, l] of [[46, 214, 14], [190, 120, -10], [812, 126, 8], [956, 220, -16]]) palmTree(D, x, 412, h, l, x, 0.72);
    // the people: heads, and flags over them
    const r = chance(29);
    for (const side of [0, 1]) for (let j = 0; j < 2; j++) for (let i = 0; i < 9 - j; i++) {
      const x = side ? 990 - i * 31 - j * 14 : 10 + i * 31 + j * 14, y = 398 + j * 17 + r() * 5, f = side ? -1 : 1;
      D.shape("crowd", curve([[x - 15, y + 34, 1], [x - 13, y + 14], [x, y + 8], [x + 13, y + 14], [x + 15, y + 34, 1]]), [null, "blue", "crimson", "green", "gamboge"][Math.floor(r() * 5)], { shade: "none", w: 1.1 });
      D.shape("faces", oval(x + f * 1.5, y, 6.4, 8), ["umber", "sepia", "flesh"][Math.floor(r() * 3)], { shade: "none", w: 1 }).shape("wigs", curve([[x + f * 6, y - 6, 1], [x, y - 11], [x - f * 8, y - 6], [x - f * 9, y + 9, 1], [x - f * 2, y + 9, 1], [x - f * 1, y - 3]]), "black", { shade: "none", w: 0.9 });
      if (r() > 0.62) D.line(poly([[x + f * 9, y + 22], [x + f * 13, y - 24]], false), 1.2).shape("streamers", curve([[x + f * 13, y - 24, 1], [x + f * 26, y - 22], [x + f * 38, y - 28, 1], [x + f * 28, y - 15], [x + f * 12, y - 14, 1]]), r() > 0.5 ? "crimson" : "sky", { shade: "none", w: 0.9 });
    }
    for (let i = 0; i < 26; i++) D.shape("petals", oval(300 + r() * 400, 420 + r() * 80, 5, 2.6), r() > 0.5 ? "rose" : null, { shade: "none", w: 0.8 });
  }],
  nile: ["The Banks of the Nile", "palm", "fronds", (D) => {
    // "rocks of granite with palm trees; on the summit of the rocks the temple of Isis, half hidden by palms.  It is night: stars and a bright moon"
    sky(D, "blue");
    const r = chance(53);
    for (let i = 0; i < 46; i++) D.shape("stars", oval(r() * 990, 8 + r() * 220, 1 + r() * 1.6), null, { shade: "none", w: 0.6 });
    D.shape("moon", oval(330, 104, 44), null, { shade: "l", deep: 9 });
    hills(D, 330, [[120, 22], [320, 38], [560, 18], [800, 40]], "hills", "purple", 5);
    for (const [x, w, h] of [[90, 60, 52], [180, 40, 34]]) pyramid(D, x, 326, w, h);
    D.shape("river", curve([[-10, 326, 1], [1010, 326, 1], [1010, 436, 1], [640, 430], [300, 444], [-10, 436, 1]]), "blue", { shade: "none" });
    for (let i = 0; i < 10; i++) D.shape("reflection", oval(330 + Math.sin(i * 2.3) * 9, 336 + i * 9.6, 32 - i * 1.8 + (i % 2) * 10, 2.4), null, { shade: "none", w: 0.6 });
    for (let i = 0; i < 38; i++) { const x = r() * 960, y = 336 + r() * 88; D.line(curve([[x, y], [x + 13, y - 3], [x + 28, y]], false), 0.9, { ink: "#f7f0dd" }); }
    D.shape("sails", poly([[176, 356], [182, 286], [232, 346]]), "straw", { shade: "none", w: 1.1 }).shape("boats", curve([[158, 352, 1], [180, 360], [224, 358], [246, 348, 1], [228, 372], [178, 372]]), "sepia", { shade: "none", w: 1.1 });
    // the rocks, and the temple on them
    rock(D, [[560, 440], [574, 380], [610, 352], [626, 296], [676, 276], [712, 244], [800, 240], [880, 232], [1010, 226], [1010, 440]], "rocks", "umber");
    D.shape("temple", poly([[716, 246], [724, 150], [784, 150], [790, 244]]), "stone", { shade: "l", deep: 10 }).shape("temple", poly([[830, 242], [836, 150], [896, 150], [906, 236]]), "stone", { shade: "l", deep: 10 }).shape("temple", poly([[784, 246], [788, 172], [834, 172], [838, 244]]), "straw", { shade: "none" });
    cornice(D, 724, 784, 150, 15); cornice(D, 836, 896, 150, 15); cornice(D, 786, 836, 176, 14, true);
    D.shape("doorway", box(800, 192, 24, 52), "gamboge", { shade: "none" });
    glyphs(D, 732, 162, 3, 4, 16, 6); glyphs(D, 844, 162, 3, 4, 16, 8);
    for (let i = 0; i < 9; i++) D.shape("steps", box(800 - i * 8, 246 + i * 21, 44 + i * 4, 21), "stone", { shade: "b", deep: 6, w: 1.2 });
    rock(D, [[840, 440], [858, 372], [896, 342], [930, 300], [1010, 280], [1010, 440]], "rocks", "umber");
    for (const [x, y, h, l, k] of [[694, 270, 142, -18, 0.66], [926, 262, 156, 14, 0.7], [610, 376, 176, -22, 0.74], [966, 330, 210, -10, 0.8]]) palmTree(D, x, y, h, l, x, k);
    D.shape("bank", curve([[-10, 510, 1], [-10, 432, 1], [240, 440], [520, 430], [800, 440], [1010, 432, 1], [1010, 510, 1]]), "bottle", { shade: "none" });
    for (const x of [34, 48, 62, 78, 96, 420, 436, 452, 540, 556]) { const h = 62 + r() * 48; D.line(curve([[x, 456], [x + 3, 456 - h * 0.6], [x + 7, 456 - h]], false), 1.8); for (const a of [-1, -0.6, -0.2, 0.2, 0.6, 1]) D.line(poly([[x + 7, 456 - h], [x + 7 + a * 14, 443 - h + Math.abs(a) * 9]], false), 1.2); }
    for (const [x, y] of [[300, 430], [350, 424], [500, 428]]) D.shape("lilies", oval(x, y, 16, 4.6), "green", { shade: "none", w: 1 }).shape("lilyflowers", curve([[x - 8, y - 2, 1], [x - 9, y - 11, 1], [x - 3, y - 7], [x, y - 15, 1], [x + 3, y - 7], [x + 9, y - 11, 1], [x + 8, y - 2, 1]]), "rose", { shade: "none", w: 0.9 });
    for (let i = 0; i < 30; i++) { const x = r() * 980, y = 458 + r() * 42; D.line(poly([[x, y], [x - 3, y - 9]], false), 1).line(poly([[x + 3, y], [x + 5, y - 10]], false), 1); }
  }],
  judgment: ["Before the Hall of Judgment", "osiris", "frieze", (D) => {
    // "a large door on the left leads to the subterranean hall of judgment; a passage on the right to the prison of Radamès"
    D.shape("walls", box(0, 0, 1000, 420), "stone", { shade: "none", tone: 8 });
    for (const y of [60, 120, 180, 240, 300, 360]) D.line(poly([[0, y], [1000, y]], false), 0.9);
    const r = chance(37);
    for (let j = 0; j < 7; j++) for (let x = (j % 2) * 40; x < 1000; x += 80 + r() * 30) D.line(poly([[x, j * 60], [x, j * 60 + 60]], false), 0.8);
    // Osiris weighing a heart against a feather, over the middle
    D.shape("panel", box(352, 84, 296, 196), "straw", { shade: "none" });
    for (let i = 0; i < 37; i++) D.shape("bands", box(352 + i * 8, 76, 8, 9), ["blue", "vermilion", "green"][i % 3], { shade: "none", w: 0.7 }).shape("bands", box(352 + i * 8, 280, 8, 9), ["blue", "vermilion", "green"][i % 3], { shade: "none", w: 0.7 });
    D.shape("scales", box(497, 128, 6, 142), "umber", { shade: "none", w: 1 }).shape("scales", box(476, 266, 48, 8), "umber", { shade: "none", w: 1 }).shape("scales", band([[430, 142], [500, 134], [570, 142]], [2.4, 3, 2.4]), "gamboge", { shade: "none", w: 1 });
    for (const x of [432, 568]) { D.line(poly([[x, 142], [x - 18, 200]], false), 1).line(poly([[x, 142], [x + 18, 200]], false), 1); D.shape("scales", curve([[x - 22, 200, 1], [x, 214], [x + 22, 200, 1]]), "gamboge", { shade: "none", w: 1.1 }); }
    D.shape("heart", curve([[432, 200, 1], [420, 188], [424, 178], [432, 184, 1], [440, 178], [444, 188]]), "crimson", { shade: "none", w: 1.1 }).shape("feather", curve([[568, 200, 1], [560, 182], [564, 160], [574, 164], [574, 184]]), null, { shade: "none", w: 1.1 });
    for (const [x, f] of [[388, 1], [612, -1]]) { // two of the gods, with an animal's head apiece
      const q = (l) => l.map(([a, b, c]) => [x + a * f, 270 + b, c]);
      D.shape("gods", curve(q([[-12, 0, 1], [-8, -40], [-14, -78], [-6, -92], [8, -92], [14, -78], [8, -42], [14, 0, 1]])), f > 0 ? "green" : "umber", { shade: "none", w: 1.2 }).shape("gods", band(q([[6, -86], [22, -74], [34, -86]]).map((p) => p.slice(0, 2)), [3.6, 3, 2.4]), f > 0 ? "green" : "umber", { shade: "none", w: 1 });
      D.shape("heads", curve(q(f > 0 ? [[-8, -92, 1], [-10, -112], [-9, -132, 1], [-3, -118], [2, -132, 1], [5, -114], [22, -104], [21, -99], [6, -94, 1]] : [[-8, -92, 1], [-10, -112], [0, -122], [10, -116], [20, -106, 1], [12, -104], [6, -94, 1]])), f > 0 ? "black" : "gamboge", { shade: "none", w: 1.1 }).shape("kilts", poly(q([[-12, -50], [11, -50], [16, -20], [-14, -20]]).map((p) => p.slice(0, 2))), null, { shade: "none", w: 1 });
    }
    glyphs(D, 362, 90, 13, 1, 21, 11);
    // the door on the left, and stairs going down
    D.shape("doorposts", box(64, 110, 210, 300), "gamboge", { shade: "none", tone: 9 }).shape("doorway", box(98, 144, 142, 268), "black", { shade: "none" });
    glyphs(D, 70, 146, 1, 9, 24, 14); glyphs(D, 244, 146, 1, 9, 24, 15);
    cornice(D, 60, 278, 112, 38, true);
    for (let i = 0; i < 5; i++) D.shape("stairs", box(108 + i * 9, 392 - i * 15, 122 - i * 18, 15), "umber", { shade: "none", w: 1, tone: 5 + i });
    // the passage on the right
    D.shape("doorposts", box(756, 170, 156, 240), "gamboge", { shade: "none", tone: 9 }).shape("doorway", box(782, 196, 104, 216), "sepia", { shade: "none", tone: 2.6 });
    for (const x of [798, 816, 834, 852, 870]) D.shape("bars", box(x - 2, 196, 5, 216), "grey", { shade: "none", w: 1 });
    cornice(D, 752, 916, 172, 28);
    for (const x of [318, 690]) { // torches
      D.shape("brackets", band([[x, 330], [x, 296]], [4, 6]), "umber", { shade: "none", w: 1.1 }).shape("flames", curve([[x - 9, 296, 1], [x - 12, 280], [x - 3, 270], [x + 1, 248, 1], [x + 9, 274], [x + 11, 284], [x + 9, 296, 1]]), "vermilion", { shade: "none" });
    }
    flags(D, 410);
  }],
  tomb: ["The Temple, and the Vault beneath It", "osiris", "frieze", (D) => {
    // "the scene is divided into two floors: the upper is the temple of Vulcan, all gold and light; the lower a vault"
    D.shape("temple", box(0, 0, 1000, 224), "straw", { shade: "none" });
    D.shape("rays", poly([[430, 0], [570, 0], [700, 214], [300, 214]]), "gamboge", { shade: "none", w: 0.8 });
    for (const x of lin(60, 940, 9)) if (Math.abs(x - 500) > 60) lotusColumn(D, x, 214, 34, 208);
    D.shape("shrine", box(462, 60, 76, 154), "blue", { shade: "none" });
    cornice(D, 458, 542, 62, 22, true);
    D.shape("god", curve([[488, 214, 1], [485, 150], [482, 122], [492, 112, 1], [508, 112, 1], [518, 122], [515, 150], [512, 214, 1]]), null, { shade: "l", deep: 6 }).shape("face", oval(500, 101, 8, 10), "green", { shade: "none", w: 1.1 }).shape("sceptre", box(498, 124, 4, 84), "gamboge", { shade: "none", w: 1 });
    const priest = (x, f, c) => { const q = (l) => l.map(([a, b, e]) => [x + a * f, 216 + b, e]); D.shape("robes", curve(q([[-12, 0, 1], [-9, -36], [-10, -54], [0, -60], [9, -54], [8, -30], [13, 0, 1]])), c, { shade: "l", deep: 4 }).shape("skin", band(q([[4, -54], [16, -46], [26, -56]]).map((p) => p.slice(0, 2)), [3.4, 3, 2]), "umber", { shade: "none", w: 1 }).shape("skin", oval(x + 2 * f, 148, 7, 9), "umber", { shade: "none", w: 1.1 }); };
    for (const [x, f, c] of [[116, 1, null], [156, 1, "sky"], [226, 1, null], [270, 1, "sky"], [336, 1, null], [664, -1, null], [730, -1, "sky"], [774, -1, null], [844, -1, "sky"], [884, -1, null]]) priest(x, f, c);
    // the floor between
    D.shape("slabs", box(-10, 214, 1020, 26), "gamboge", { shade: "b", deep: 7 });
    for (const x of lin(-10, 1010, 15)) D.line(poly([[x, 214], [x, 240]], false), 1.1);
    // the vault: "long rows of arches lose themselves in the dark"
    D.shape("vault", box(-10, 240, 1020, 190), "sepia", { shade: "none", tone: 3 });
    for (const x of [140, 320, 500, 680, 860]) { D.shape("arches", curve([[x - 82, 430, 1], [x - 82, 310], [x - 58, 266], [x, 250], [x + 58, 266], [x + 82, 310], [x + 82, 430, 1]]), "grey", { shade: "none", tone: 4 }).shape("dark", curve([[x - 58, 430, 1], [x - 58, 324], [x - 42, 288], [x, 274], [x + 42, 288], [x + 58, 324], [x + 58, 430, 1]]), "black", { shade: "none" }).shape("arches", curve([[x - 30, 430, 1], [x - 30, 342], [x - 20, 322], [x, 314], [x + 20, 322], [x + 30, 342], [x + 30, 430, 1]]), "sepia", { shade: "none", w: 0.9 }); }
    for (const x of [230, 770]) { // Osiris, holding up the arches
      D.shape("statues", curve([[x - 22, 432, 1], [x - 24, 380], [x - 28, 336], [x - 18, 320], [x + 18, 320], [x + 28, 336], [x + 24, 380], [x + 22, 432, 1]]), "stone", { shade: "l", deep: 11, tone: 5 }).shape("statues", oval(x, 304, 14, 17), "stone", { shade: "l", deep: 5 }).shape("crowns", curve([[x - 15, 298, 1], [x - 15, 268], [x, 246], [x + 15, 268], [x + 15, 298, 1], [x, 292]]), "stone", { shade: "l", deep: 5 });
      for (const f of [-1, 1]) D.line(poly([[x + f * 18, 334], [x - f * 10, 364]], false), 3).line(oval(x + f * 5, 302, 1.6), 1, { solid: true });
    }
    D.shape("ground", curve([[-10, 510, 1], [-10, 424, 1], [300, 430], [700, 424], [1010, 430, 1], [1010, 510, 1]]), "grey", { shade: "none", tone: 6 });
    for (let i = 0; i < 5; i++) D.shape("stair", box(924 - i * 22, 254 + i * 35, 90 + i * 22, 36), "stone", { shade: "b", deep: 8 });
  }],
  pass: ["A Rocky Pass", "rock", "clouds", (D) => {
    // "a rocky neighbourhood, with trees here and there; on both sides are hills that can be walked upon, and a round temple"
    sky(D, "gamboge");
    clouds(D, [[240, 80, 80], [600, 54, 66], [860, 110, 84]], null, 31);
    hills(D, 330, [[120, 40], [330, 96], [470, 40], [660, 120], [880, 50]], "far", "sky", 7);
    hills(D, 372, [[180, 60], [420, 20], [700, 44], [900, 80]], "near", "purple", 5);
    rock(D, [[-10, 510], [-10, 170], [60, 150], [96, 196], [150, 190], [172, 262], [230, 270], [250, 340], [312, 360], [330, 430], [350, 510]], "rocks", "umber");
    rock(D, [[1010, 510], [1010, 130], [930, 112], [900, 176], [838, 188], [820, 262], [764, 282], [742, 356], [690, 380], [676, 440], [650, 510]], "rocks", "umber");
    // the temple, up its own steps
    for (let i = 0; i < 6; i++) D.shape("steps", box(420 - i * 9, 330 + i * 12, 160 + i * 18, 12), "stone", { shade: "b", deep: 4, w: 1.2 });
    D.shape("shadow", box(436, 210, 128, 120), "blue", { shade: "none" });
    D.shape("door", curve([[482, 330, 1], [482, 250], [500, 232], [518, 250], [518, 330, 1]]), "gamboge", { shade: "none" });
    for (const x of [434, 462, 538, 566]) pillar(D, x, 332, 15, 126);
    D.shape("entablature", box(420, 190, 160, 18), "straw", { shade: "b", deep: 5 });
    D.shape("dome", curve([[428, 190, 1], [436, 150], [470, 124], [530, 124], [564, 150], [572, 190, 1]]), "vermilion", { shade: "r", deep: 14 });
    for (const x of [-38, 0, 38]) D.line(curve([[500 + x * 0.3, 122], [500 + x, 150], [500 + x * 1.2, 189]], false), 0.9);
    D.shape("moon", curve([[508, 78, 1], [488, 84], [482, 100], [492, 116], [510, 118, 1], [498, 108], [498, 88]]), "gamboge", { shade: "none", w: 1.1 });
    for (const [x, k] of [[352, 0.8], [650, 0.9], [390, 0.6]]) fir(D, x, 400, k);
    cypress(D, 116, 200, 96); cypress(D, 896, 190, 100); cypress(D, 800, 288, 84);
    D.shape("ground", curve([[-10, 510, 1], [-10, 420, 1], [250, 410], [500, 402], [760, 412], [1010, 424, 1], [1010, 510, 1]]), "green", { shade: "none" });
    D.shape("path", curve([[400, 510, 1], [440, 460], [470, 404, 1], [530, 404, 1], [560, 460], [620, 510, 1]]), "straw", { shade: "l", deep: 10 });
    const r = chance(91);
    for (let i = 0; i < 24; i++) { const x = r() * 980, y = 430 + r() * 66; D.line(poly([[x, y], [x - 5, y - 10]], false), 1.1).line(poly([[x, y], [x + 1, y - 13]], false), 1.1).line(poly([[x, y], [x + 7, y - 9]], false), 1.1); }
  }],
  stars: ["The Hall of Stars", "rock", "clouds", (D) => {
    // the mountains open, and there is this; it is laid out as Schinkel painted it for Berlin in 1816, with the stars in ranks
    D.shape("night", box(-10, -10, 1020, 530), "blue", { shade: "none" });
    for (let i = 1; i < 6; i++) D.shape("vault", oval(500, 420, 620 - i * 100, 500 - i * 76), i % 2 ? "purple" : "blue", { shade: "none", w: 0.8 });
    for (let j = 0; j < 9; j++) for (let i = 0; i < 21; i++) {
      const a = (-90 + i * 9) * (Math.PI / 180), n = 1 - j * 0.094, x = 500 + Math.sin(a) * 600 * n, y = 420 - Math.cos(a) * 480 * n, z = (7.4 - j * 0.6) * (i % 2 ? 1 : 0.72);
      if (x > 4 && x < 996 && y > 4 && y < 400) D.shape("stars", poly([...Array(10)].map((_, k) => [x + Math.sin(k * 0.6283) * (k % 2 ? z * 0.42 : z), y - Math.cos(k * 0.6283) * (k % 2 ? z * 0.42 : z)])), "gamboge", { shade: "none", w: 0.7 });
    }
    D.shape("halo", oval(500, 420, 190, 152), "sky", { shade: "none", w: 0.8 }).shape("halo", oval(500, 420, 150, 116), null, { shade: "none", w: 0.8 });
    clouds(D, [[90, 440, 150], [910, 440, 150], [290, 470, 140], [710, 470, 140], [500, 490, 150]], "purple", 7);
    clouds(D, [[190, 494, 120], [810, 494, 120], [400, 508, 110], [610, 508, 110]], "sky", 11);
  }],
  threegates: ["The Grove, with Three Temples", "palm", "leaves", (D) => {
    // "at the back a beautiful temple, inscribed Temple of Wisdom; it is joined by colonnades to two more, of Reason and of Nature"
    sky(D);
    clouds(D, [[330, 80, 74], [700, 70, 80]], null, 17);
    hills(D, 330, [[140, 60], [360, 90], [640, 96], [860, 56]], "hills", "bottle", 6);
    for (const x of [262, 300, 338, 662, 700, 738]) cypress(D, x, 372, 128);
    D.shape("colonnade", box(230, 246, 540, 26), "straw", { shade: "b", deep: 6 }).shape("shade", box(230, 272, 540, 120), "sky", { shade: "none", tone: 5 });
    for (const x of [262, 300, 338, 662, 700, 738]) pillar(D, x, 396, 14, 124);
    const temple = (x, w, h, y, words, color) => {
      const top = y - h;
      D.shape("temples", box(x - w * 0.44, top, w * 0.88, h), color, { shade: "none", tone: 8 });
      arch(D, "doors", x, y, w * 0.26, h * 0.62, "umber", { shade: "none" });
      D.line(poly([[x, y], [x, y - h * 0.6]], false), 1.2).line(oval(x - 5, y - h * 0.28, 2), 1, { solid: true }).line(oval(x + 5, y - h * 0.28, 2), 1, { solid: true });
      for (const k of [-0.4, -0.24, 0.24, 0.4]) pillar(D, x + k * w, y, w * 0.075, h);
      D.shape("lintels", box(x - w * 0.52, top - 24, w * 1.04, 26), null, { shade: "none" });
      lettering(D, words, x, top - 5, 13);
      D.shape("pediments", poly([[x - w * 0.56, top - 24], [x, top - 24 - w * 0.27], [x + w * 0.56, top - 24]]), color, { shade: "b", deep: 8 });
      return top - 24 - w * 0.1;
    };
    let y = temple(150, 180, 146, 408, "REASON", "sky");
    D.shape("emblems", oval(150, y, 11, 8), "gamboge", { shade: "none", w: 1 }).line(oval(150, y, 3), 1, { solid: true });
    y = temple(850, 180, 146, 408, "NATURE", "green");
    for (const a of [-1, 0, 1]) D.shape("emblems", curve([[850, y + 9, 1], [850 + a * 12 - 4, y], [850 + a * 13, y - 10, 1], [850 + a * 12 + 4, y]]), "gamboge", { shade: "none", w: 1 });
    y = temple(500, 260, 196, 412, "WISDOM", "gamboge");
    D.shape("rays", poly([...Array(24)].map((_, i) => { const a = i * 0.2618, z = i % 2 ? 11 : 18; return [500 + Math.sin(a) * z, y - Math.cos(a) * z]; })), "vermilion", { shade: "none", w: 1 }).shape("emblems", oval(500, y, 8), "gamboge", { shade: "none", w: 1 });
    for (let i = 0; i < 4; i++) D.shape("steps", box(372 - i * 12, 410 + i * 9, 256 + i * 24, 9), "stone", { shade: "b", deep: 3, w: 1.1 });
    D.shape("grass", curve([[-10, 510, 1], [-10, 414, 1], [160, 408], [330, 440], [500, 446], [680, 440], [850, 408], [1010, 414, 1], [1010, 510, 1]]), "green", { shade: "none" });
    const r = chance(64);
    for (const [x, b] of [[250, 446], [752, 446], [40, 440], [962, 440]]) { D.shape("bushes", puffs(x, b - 16, 42, 24, 10, r, 0.16), "bottle", { shade: "b", deep: 8 }); for (let i = 0; i < 6; i++) D.shape("flowers", oval(x - 30 + r() * 60, b - 30 + r() * 26, 4), i % 2 ? "rose" : null, { shade: "none", w: 0.9 }); }
  }],
  moongarden: ["A Garden by Moonlight", "palm", "leaves", (D) => {
    // "a pleasant garden: trees planted in a horseshoe; in the midst a bower of flowers and roses; the moon shines upon it"
    sky(D, "blue");
    const r = chance(29);
    for (let i = 0; i < 52; i++) D.shape("stars", oval(r() * 990, 8 + r() * 230, 1 + r() * 1.5), null, { shade: "none", w: 0.6 });
    D.shape("moon", oval(690, 150, 44), "straw", { shade: "l", deep: 9 });
    hills(D, 316, [[160, 40], [420, 18], [700, 34], [900, 60]], "hills", "purple", 5);
    pyramid(D, 236, 316, 96, 112); pyramid(D, 356, 318, 54, 58);
    D.shape("lake", curve([[-10, 330, 1], [500, 322], [1010, 330, 1], [1010, 430, 1], [500, 430], [-10, 430, 1]]), "sky", { shade: "none", tone: 7 });
    for (let i = 0; i < 9; i++) D.shape("reflection", oval(690 + Math.sin(i * 2.1) * 8, 332 + i * 8.4, 34 - i * 2 + (i % 2) * 9, 2.2), null, { shade: "none", w: 0.6 });
    for (const x of [70, 140, 870, 938]) cypress(D, x, 410, 210 - Math.abs(500 - x) * 0.1);
    sphinx(D, 392, 420, 0.8, 1); sphinx(D, 860, 432, 0.9, -1);
    D.shape("lawn", curve([[-10, 510, 1], [-10, 412, 1], [260, 424], [500, 416], [760, 424], [1010, 412, 1], [1010, 510, 1]]), "bottle", { shade: "none" });
    // the bower
    D.shape("bower", curve([[528, 452, 1], [522, 340], [560, 262], [640, 236], [720, 262], [758, 340], [752, 452, 1], [716, 452, 1], [716, 350], [686, 298], [640, 284], [594, 298], [564, 350], [564, 452, 1]]), "green", { shade: "none" });
    for (let i = 0; i < 54; i++) { const side = i % 5 < 2, a = side ? 1.52 * (i % 5 ? 1 : -1) : -1.4 + (i / 53) * 2.8, n = 0.86 + r() * 0.24, x = 640 + Math.sin(a) * 104 * n, y = side ? 336 + (i / 53) * 108 : 350 - Math.cos(a) * 100 * n; D.shape("leaves", oval(x + 6, y + 4, 8, 4.4), "bottle", { shade: "none", w: 0.7 }); D.shape("roses", oval(x, y, 6.4), i % 3 ? "rose" : "crimson", { shade: "none", w: 0.9 }).line(oval(x, y, 2.6), 0.7); }
    D.shape("seat", box(578, 420, 124, 12), "stone", { shade: "b", deep: 4 }).shape("seat", box(588, 432, 14, 22), "stone", { shade: "none" }).shape("seat", box(678, 432, 14, 22), "stone", { shade: "none" });
    for (const [x, b] of [[210, 470], [300, 494], [470, 480], [820, 484], [900, 468]]) { D.shape("bushes", puffs(x, b - 14, 36, 20, 9, r, 0.16), "green", { shade: "b", deep: 7 }); for (let i = 0; i < 6; i++) D.shape("roses", oval(x - 26 + r() * 52, b - 28 + r() * 24, 4.4), i % 2 ? "rose" : null, { shade: "none", w: 0.9 }); }
  }],
  ordeal: ["The Caverns of Fire and Water", "osiris", "rocks", (D) => {
    // "two large mountains; within one a waterfall, that can be heard to rush and roar; the other spits out fire"
    D.shape("night", box(-10, -10, 1020, 530), "sepia", { shade: "none", tone: 6 });
    rock(D, [[-10, 510], [-10, 60], [70, 34], [130, 70], [210, 30], [300, 58], [372, 40], [430, 118], [452, 220], [470, 430], [470, 510]], "rocks", "umber");
    rock(D, [[1010, 510], [1010, 44], [920, 30], [840, 64], [760, 26], [680, 60], [606, 48], [566, 126], [546, 230], [530, 430], [530, 510]], "rocks", "stone");
    const mouth = (x, id, color) => D.shape(id, curve([[x - 118, 432, 1], [x - 126, 300], [x - 88, 170], [x - 10, 124], [x + 74, 160], [x + 112, 280], [x + 110, 432, 1]]), color, { shade: "none" });
    mouth(270, "firecave", "crimson");
    const r = chance(38);
    for (const [k, id, c] of [[1, "blaze", "vermilion"], [0.72, "flames", "gamboge"], [0.4, "heart", null]]) {
      const pts = [];
      for (let i = 0; i <= 14; i++) { const x = 270 + (-104 + i * 14.6) * (0.55 + k * 0.45), hi = 250 * k * Math.sin(Math.PI * (0.1 + i * 0.057)); pts.push([x, 432 - (i % 2 ? hi * (0.8 + r() * 0.2) : hi * 0.45), i % 2 ? 1 : 0]); }
      D.shape(id, curve([[270 - 106 * (0.55 + k * 0.45), 432, 1], ...pts, [270 + 106 * (0.55 + k * 0.45), 432, 1]]), c, { shade: "none", w: 1.3 });
    }
    mouth(730, "watercave", "blue");
    D.shape("fall", curve([[664, 176, 1], [724, 130, 1], [790, 164, 1], [796, 250], [806, 420, 1], [654, 420, 1], [664, 280]]), "sky", { shade: "none" });
    for (let i = 0; i < 12; i++) { const x = 672 + i * 11; D.line(curve([[x, 172 + r() * 30], [x - 3, 260 + r() * 30], [x - 6 + i * 0.8, 330 + r() * 70]], false), i % 3 ? 1.1 : 2.2, i % 3 ? {} : { ink: "#f7f0dd" }); }
    for (const [x, w] of [[640, 44], [700, 50], [764, 48], [816, 40]]) D.shape("spray", puffs(x, 420, w, 17, 9, r, 0.2), null, { shade: "none", w: 1.1 });
    // the gate between, and the writing on it
    D.shape("gateposts", box(446, 206, 22, 230), "straw", { shade: "r", deep: 7 }).shape("gateposts", box(532, 206, 22, 230), "straw", { shade: "r", deep: 7 });
    D.shape("dark", box(468, 206, 64, 226), "black", { shade: "none" });
    for (const x of [479, 490, 500, 510, 521]) D.line(poly([[x, 208], [x, 430]], false), 1.8, { ink: "#f7f0dd" });
    for (const y of [250, 310, 370]) D.line(poly([[469, y], [531, y]], false), 1.8, { ink: "#f7f0dd" });
    cornice(D, 442, 558, 206, 38, true);
    glyphs(D, 450, 222, 1, 9, 22, 3); glyphs(D, 536, 222, 1, 9, 22, 5);
    D.shape("ground", curve([[-10, 510, 1], [-10, 430, 1], [250, 436], [500, 428], [750, 436], [1010, 430, 1], [1010, 510, 1]]), "stone", { shade: "none", tone: 7 });
    for (let i = 0; i < 16; i++) { const x = r() * 960, y = 446 + r() * 54; D.line(poly([[x, y], [x + 14, y - 5], [x + 34, y + 2]], false), 1); }
  }],
  suntemple: ["The Temple of the Sun", "lotus", "winged", (D) => {
    // "the whole theatre is changed into a sun"
    D.shape("light", box(-10, -10, 1020, 530), "straw", { shade: "none" });
    const ray = (n, a, w) => [[500 + Math.sin(a - w) * 118, 226 - Math.cos(a - w) * 118], [500 + Math.sin(a) * n, 226 - Math.cos(a) * n], [500 + Math.sin(a + w) * 118, 226 - Math.cos(a + w) * 118]];
    for (let i = 0; i < 32; i++) D.shape(i % 2 ? "longrays" : "rays", poly(ray(i % 2 ? 700 : 320, (i * Math.PI) / 16, 0.085)), i % 2 ? "gamboge" : "vermilion", { shade: "none", w: 1.1 });
    D.shape("sun", oval(500, 226, 122), "gamboge", { shade: "r", deep: 22 });
    D.line(oval(500, 226, 108), 1.2);
    for (const f of [-1, 1]) {
      const e = (a, b) => [500 + a * f, 226 + b];
      D.line(curve([e(18, -36), e(40, -46), e(64, -34)], false), 3).line(curve([e(22, -16), e(40, -26), e(60, -16), e(40, -8)]), 1.5).line(oval(...e(41, -17), 6), 1, { solid: true }).shape("cheeks", oval(...e(56, 20), 15, 12), "rose", { shade: "none", w: 0.8 });
    }
    D.line(curve([[504, 192], [494, 218], [486, 236], [500, 242], [514, 238]], false), 2.2).line(curve([[456, 256], [478, 274], [500, 279], [522, 274], [544, 256]], false), 3).line(curve([[482, 288], [500, 293], [518, 288]], false), 1.4);
    for (const x of [90, 210, 790, 910]) lotusColumn(D, x, 436, 58, 380);
    for (let i = 0; i < 6; i++) D.shape("steps", box(330 - i * 26, 372 + i * 13, 340 + i * 52, 13), i % 2 ? "straw" : null, { shade: "b", deep: 4, w: 1.2 });
    flags(D, 450);
    for (const x of [286, 714]) { D.shape("braziers", poly([[x - 20, 400], [x + 20, 400], [x + 7, 420], [x + 12, 452], [x - 12, 452], [x - 7, 420]]), "gamboge", { shade: "r", deep: 6 }); D.shape("flames", curve([[x - 16, 400, 1], [x - 15, 380], [x - 7, 368, 1], [x - 3, 376], [x + 2, 352, 1], [x + 8, 374], [x + 13, 366, 1], [x + 16, 382], [x + 16, 400, 1]]), "vermilion", { shade: "none", w: 1.1 }); }
  }],
};
// The terrace, which is the same one in both cities.
function terrace(D, r, old = false) {
  D.shape("rail", box(-5, 356, 1010, 13), "stone", { shade: "b", deep: 4 });
  for (const x of lin(24, 976, 29)) if (!old || r() > 0.3) D.shape("balusters", curve([[x - 5, 369, 1], [x + 5, 369, 1], [x + 8, 388], [x + 4, 404], [x + 6, 412, 1], [x - 6, 412, 1], [x - 4, 404], [x - 8, 388]]), null, { shade: "r", deep: 4, w: 1.2 });
  for (const x of [120, 374, 626, 880]) D.shape("posts", box(x - 14, 348, 28, 68), "stone", { shade: "r", deep: 8 }).shape("posts", oval(x, 338, 12), "stone", { shade: "r", deep: 6 });
  D.shape("paving", box(-5, 412, 1010, 98), null, { shade: "none" });
  for (const v of [430, 454, 484]) D.line(poly([[0, v], [1000, v]], false), 0.9);
  for (const x of lin(-300, 1300, 15)) D.line(poly([[500 + (x - 500) * 0.72, 412], [x, 508]], false), 0.9);
  if (old) for (let i = 0; i < 9; i++) { const x = 40 + r() * 900, y = 424 + r() * 60; D.line(poly([[x, y], [x + 12, y + 7], [x + 9, y + 15], [x + 24, y + 22]], false), 1.5); }
}
function blackStar(D, x, y, k) {
  D.line(poly([...Array(16)].map((_, i) => [x + Math.sin(i * 0.3927) * (i % 2 ? k * 0.3 : i % 4 ? k * 0.62 : k), y - Math.cos(i * 0.3927) * (i % 2 ? k * 0.3 : i % 4 ? k * 0.62 : k)])), 0.8, { solid: true });
}
function towers(D, list, foot, color) {
  for (const [x, y, w] of [...list].sort((a, b) => a[2] - b[2])) {
    D.shape("towers", poly([[x - w / 2, foot], [x - w * 0.42, y + w], [x + w * 0.42, y + w], [x + w / 2, foot]]), color, { shade: "r", deep: w * 0.34 });
    D.shape("spires", poly([[x - w * 0.56, y + w + 3], [x - w * 0.1, y - w * 0.5], [x, y - w * 1.3], [x + w * 0.1, y - w * 0.5], [x + w * 0.56, y + w + 3]]), "black", { shade: "none", w: 1.1 });
    for (let b = y + w * 1.6; b < foot - w; b += w * 1.3) D.shape("slits", box(x - w * 0.08, b, w * 0.16, w * 0.5), "black", { shade: "none", w: 0.8 });
  }
}
function shipFar() {
  const D = new Drawing();
  for (const [x, h] of [[-34, 80], [0, 100], [34, 74]]) {
    D.line(poly([[x, -8], [x, -h - 10]], false), 1.8);
    for (const [k, w] of [[0.1, 16], [0.42, 13], [0.72, 9]]) D.shape("shipsails", poly([[x - w, -h * k - 16], [x - w * 0.8, -h * (k + 0.24) - 14], [x + w * 0.8, -h * (k + 0.24) - 14], [x + w, -h * k - 16]]), null, { shade: "r", deep: 4 });
  }
  return D.shape("ship", curve([[-68, -20, 1], [-46, -11], [40, -11], [78, -24, 1], [56, 0, 1], [-54, 0, 1]]), "umber", { shade: "b", deep: 6 });
}

const made = new Map();
export function scene(name) {
  if (!SCENES[name]) name = "forest";
  if (!made.has(name)) {
    const [title, wing, border, back, more = {}] = SCENES[name], out = { name, title, ...more, back: new Drawing(), wing: new Drawing(), border: new Drawing() };
    back(out.back);
    wings[wing](out.wing);
    borders[border](out.border);
    made.set(name, out);
  }
  return made.get(name);
}

// ---- the front of the theatre: 1240 by 900, with a hole from (120, 130) to (1120, 690) ------------------
export const HOLE = { x: 120, y: 130, w: 1000, h: 560 };
let front = null;
export function theatreFront() {
  if (front) return front;
  const D = new Drawing(), { x, y, w, h } = HOLE, r = x + w, low = y + h;
  // the wall, in four pieces round the opening
  D.shape("wall", poly([[0, 0], [1240, 0], [1240, 900], [r + 6, 900], [r + 6, y + 70], [r - 60, y + 14], [620, y - 6], [x + 60, y + 14], [x - 6, y + 70], [x - 6, 900], [0, 900]]), "straw", { shade: "none" });
  // boxes, with company in them
  for (const s of [0, 1]) {
    const at = (a) => (s ? 1240 - a : a);
    for (const yy of [250, 420]) {
      D.shape("boxes", poly([[at(18), yy], [at(18), yy - 84], [at(74), yy - 84], [at(74), yy]]), "crimson", { shade: "none", tone: 4 });
      D.shape("skin", oval(at(38), yy - 34, 9, 11), "flesh", { shade: "none" }).shape("hats", yy === 250 ? curve([[at(27), yy - 38, 1], [at(28), yy - 56], [at(50), yy - 56], [at(51), yy - 38, 1], [at(38), yy - 44]]) : curve([[at(26), yy - 40, 1], [at(38), yy - 62], [at(51), yy - 40, 1]]), "umber", { shade: "none" });
      D.shape("dress", curve([[at(22), yy, 1], [at(28), yy - 21], [at(48), yy - 21], [at(56), yy, 1]]), yy === 250 ? "blue" : "rose", { shade: "none" });
      D.line(oval(at(38 + 5), yy - 35, 1.3), 1, { solid: true });
      D.shape("hangings", curve([[at(14), yy - 90, 1], [at(78), yy - 90, 1], [at(76), yy - 62], [at(60), yy - 74], [at(46), yy - 68], [at(32), yy - 76], [at(16), yy - 62]]), "crimson", { shade: "b", deep: 6 });
      D.shape("gilding", curve([[at(8), yy - 2, 1], [at(84), yy - 2, 1], [at(78), yy + 28], [at(46), yy + 40], [at(14), yy + 28]]), "gamboge", { shade: "b", deep: 11 });
      D.line(curve([[at(18), yy + 8], [at(46), yy + 20], [at(74), yy + 8]], false), 1.2).line(oval(at(46), yy + 24, 5), 1.2);
    }
    // a column on each side
    D.shape("pillars", poly([[at(88), 690], [at(88), 214], [at(114), 214], [at(114), 690]]), "crimson", { shade: s ? "l" : "r", deep: 9 });
    for (let q = 240; q < 680; q += 44) D.shape("gilding", band([[at(88), q + 18], [at(101), q + 6], [at(114), q]], [4, 4, 4]), "gamboge", { shade: "none", w: 1 });
    D.shape("gilding", box(Math.min(at(82), at(120)), 676, 38, 16), "gamboge", { shade: "none" }).shape("gilding", poly([[at(88), 214], [at(80), 192], [at(122), 192], [at(114), 214]]), "gamboge", { shade: "b", deep: 6 });
  }
  // the head of it
  D.shape("cornice", poly([[0, 0], [1240, 0], [1240, 34], [0, 34]]), "crimson", { shade: "b", deep: 10 });
  for (const a of lin(20, 1220, 41)) D.shape("gilding", box(a - 8, 34, 16, 12), "gamboge", { shade: "none", w: 1 });
  drape(D, "pelmet", 66, 1174, 52, 118, 7, "crimson");
  for (const a of lin(66, 1174, 8)) D.shape("gilding", oval(a, 70, 11), "gamboge", { shade: "r", deep: 4 }).shape("fringe", curve([[a - 6, 82, 1], [a + 6, 82, 1], [a + 9, 118, 1], [a, 126], [a - 9, 118, 1]]), "gamboge", { shade: "l", deep: 5 });
  // the plate for the name, between two trumpets
  D.shape("plate", curve([[440, 66, 1], [452, 40], [430, 16, 1], [620, 6], [810, 16, 1], [788, 40], [800, 66, 1], [620, 76]]), null, { shade: "none", w: 2.2 }).line(curve([[454, 60], [464, 40], [448, 24], [620, 14], [792, 24], [776, 40], [786, 60], [620, 68], [454, 60]], false), 1);
  // the stage's edge, and the orchestra
  D.shape("stagefront", box(66, low, 1108, 34), "umber", { shade: "none" }).line(poly([[66, low + 8], [1174, low + 8]], false), 1);
  D.shape("pit", box(66, low + 34, 1108, 80), "sepia", { shade: "none", tone: 4 });
  const players = lin(130, 1110, 11);
  players.forEach((a, i) => {
    const yy = low + 84 + (i % 2) * 6, kind = i % 4;
    if (i === 5) { // the leader, with a stick
      D.line(poly([[a + 14, yy - 12], [a + 36, yy - 44]], false), 2.2);
      D.shape("coats", band([[a + 6, yy + 6], [a + 18, yy - 14]], [6, 4]), "black", { shade: "none" });
    } else if (kind === 0) D.shape("fiddles", curve([[a + 14, yy + 14], [a + 6, yy + 4], [a + 16, yy - 2], [a + 18, yy - 12], [a + 28, yy - 8], [a + 26, yy + 2], [a + 28, yy + 12]]), "umber", { shade: "r", deep: 5 }).line(poly([[a + 24, yy - 10], [a + 34, yy - 38]], false), 3).line(poly([[a, yy + 8], [a + 48, yy - 6]], false), 1.4, { ink: "#f7f0dd" });
    else if (kind === 1) D.shape("brass", curve([[a + 8, yy - 14, 1], [a + 26, yy - 18], [a + 44, yy - 32, 1], [a + 48, yy - 10, 1], [a + 28, yy - 14], [a + 9, yy - 10, 1]]), "gamboge", { shade: "b", deep: 4 });
    else if (kind === 2) D.shape("fiddles", box(a + 14, yy - 34, 9, 60), "umber", { shade: "r", deep: 3 }).shape("fiddles", curve([[a + 4, yy + 26, 1], [a + 6, yy + 2], [a + 18, yy - 10], [a + 32, yy + 2], [a + 34, yy + 26, 1]]), "umber", { shade: "r", deep: 8 });
    else D.shape("drums", box(a + 6, yy - 2, 34, 28), "crimson", { shade: "r", deep: 8 }).shape("drumheads", oval(a + 23, yy - 2, 17, 6), null, { shade: "none" });
    D.shape("coats", curve([[a - 20, yy + 30, 1], [a - 17, yy + 4], [a - 5, yy - 4], [a + 6, yy - 2], [a + 16, yy + 8], [a + 18, yy + 30, 1]]), i % 3 ? "black" : "blue", { shade: "l", deep: 7 });
    D.shape("skin", oval(a, yy - 14, 10, 12), "flesh", { shade: "none" }).shape("wigs", curve([[a - 11, yy - 10], [a - 12, yy - 22], [a - 2, yy - 29], [a + 9, yy - 24], [a + 4, yy - 20], [a - 4, yy - 12], [a - 6, yy - 4]]), i % 3 === 1 ? "umber" : "stone", { shade: "none", w: 1.3 });
  });
  D.shape("rail", box(0, low + 114, 1240, 20), "crimson", { shade: "none" }).shape("rail", box(0, low + 134, 1240, 80), "umber", { shade: "none" });
  for (const a of lin(60, 1180, 10)) D.shape("gilding", box(a - 48, low + 144, 96, 50), "gamboge", { shade: "none", w: 1.2 }).shape("rail", box(a - 42, low + 150, 84, 38), "umber", { shade: "l", deep: 7 });
  return (front = D);
}
// The painted curtain, 1000 by 560.
let curtain = null;
export function tableauCurtain() {
  if (curtain) return curtain;
  const D = new Drawing();
  D.shape("curtain", box(0, 0, 1000, 560), "bottle", { shade: "none" });
  for (const x of lin(20, 980, 25)) D.line(curve([[x, 0], [x + 5, 180], [x - 4, 360], [x, 524]], false), 1.1);
  for (const x of lin(33, 953, 24)) D.line(curve([[x, 330], [x + 2, 430], [x, 520]], false), 0.7);
  D.shape("fringe", box(0, 520, 1000, 10), "gamboge", { shade: "none" });
  for (const x of lin(5, 995, 67)) D.shape("fringe", poly([[x - 6, 530], [x + 6, 530], [x + 4, 556], [x - 4, 556]]), "gamboge", { shade: "none", w: 0.8 });
  return (curtain = D);
}
