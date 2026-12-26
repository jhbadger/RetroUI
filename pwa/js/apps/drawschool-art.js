// The Drawing School's pictures.  Everything is made of strokes, written as points that a smooth
// curve goes through, so that a picture can be drawn again line by line, and compared with one.
//
//   "0 0, 10 5, 20 0"      a smooth curve through three points
//   "0 0, 10 5 | 20 0"     the same, with a corner at the second
//   "... z"                closed

export const PAGE = { w: 600, h: 720 };
export const INK = "#2b2230";

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** the points of a path, close together */
export function points(path, closed = false) {
  if (typeof path !== "string") return path;
  if (/z\s*$/.test(path)) return points(path.replace(/z\s*$/, ""), true);
  const runs = path.split("|").map((r) => r.split(",").filter((p) => p.trim()).map((p) => p.trim().split(/\s+/).map(Number)));
  for (let i = 1; i < runs.length; i++) runs[i].unshift(runs[i - 1].at(-1));
  const first = runs[0][0];
  if (closed && runs.length > 1 && dist(runs.at(-1).at(-1), first) > 0.1) runs.push([runs.at(-1).at(-1), first]);
  const loop = closed && runs.length === 1, out = [first];
  for (const r of runs) {
    const n = r.length, at = (i) => (loop ? r[(i + n) % n] : r[Math.max(0, Math.min(n - 1, i))]);
    for (let i = 0; i < (loop ? n : n - 1); i++) {
      const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)], steps = Math.max(2, Math.ceil(dist(p1, p2) / 2.5));
      // centripetal, so that points at uneven distances make no loops
      const d1 = Math.sqrt(dist(p0, p1)) || 1e-3, d2 = Math.sqrt(dist(p1, p2)) || 1e-3, d3 = Math.sqrt(dist(p2, p3)) || 1e-3;
      const m = (k) => {
        const m1 = d1 < 0.01 ? p2[k] - p1[k] : d2 * ((p1[k] - p0[k]) / d1 - (p2[k] - p0[k]) / (d1 + d2) + (p2[k] - p1[k]) / d2);
        const m2 = d3 < 0.01 ? p2[k] - p1[k] : d2 * ((p2[k] - p1[k]) / d2 - (p3[k] - p1[k]) / (d2 + d3) + (p3[k] - p2[k]) / d3);
        return [m1, m2];
      };
      const [mx, my] = [m(0), m(1)];
      for (let s = 1; s <= steps; s++) {
        const t = s / steps, t2 = t * t, t3 = t2 * t, h = [2 * t3 - 3 * t2 + 1, t3 - 2 * t2 + t, -2 * t3 + 3 * t2, t3 - t2];
        out.push([0, 1].map((k) => h[0] * p1[k] + h[1] * (k ? my : mx)[0] + h[2] * p2[k] + h[3] * (k ? my : mx)[1]));
      }
    }
  }
  return out;
}
/** part of an oval; the angles are in degrees, clockwise from three o'clock */
export function oval(cx, cy, rx, ry = rx, from = 0, to = from + 360, turn = 0) {
  const n = Math.max(12, Math.ceil((Math.max(rx, ry) * Math.abs(to - from) * Math.PI) / 180 / 2.5)), c = Math.cos((turn * Math.PI) / 180), s = Math.sin((turn * Math.PI) / 180);
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180, x = rx * Math.cos(a), y = ry * Math.sin(a);
    return [cx + x * c - y * s, cy + x * s + y * c];
  });
}
export const line = (x0, y0, x1, y1) => [[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2], [x1, y1]].flatMap((p, i, all) => (i ? Array.from({ length: 20 }, (_, k) => all[i - 1].map((v, j) => v + ((p[j] - v) * (k + 1)) / 20)) : [p]));
export const flip = (path) => points(path).map(([x, y]) => [-x, y]);

export function inside([x, y], poly) {
  let on = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) on = !on;
  }
  return on;
}
/** what is left of a line where the shape does not cover it */
function outside(pts, poly) {
  const out = [];
  let run = null;
  for (const p of pts) {
    if (inside(p, poly)) run = null;
    else if (run) run.push(p);
    else out.push((run = [p]));
  }
  return out.filter((r) => r.reduce((n, p, i) => n + (i ? dist(p, r[i - 1]) : 0), 0) > 5);
}

// --------------------------------------------------------------------------
// Pictures: parts, each in front of the ones before
// --------------------------------------------------------------------------
export class Picture {
  /** (cx, cy) is where 0, 0 goes, and `scale` the size of 100 */
  constructor(cx = 0, cy = 0, scale = 100) {
    this.parts = [];
    this.frame(cx, cy, scale);
  }
  frame(cx, cy, scale, turn = 0) {
    const k = scale / 100, c = k * Math.cos((turn * Math.PI) / 180), s = k * Math.sin((turn * Math.PI) / 180);
    this.k = k;
    this.at = (path) => points(path).map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]);
    return this;
  }
  /** fills: [colour, path, hides what is behind?]; lines: path, or [path, width], or [path, width, colour to fill it with] */
  part(name, fills = [], lines = []) {
    const shapes = fills.map(([colour, path, hides = true]) => ({ colour, pts: this.at(path), hides }));
    for (const s of shapes) if (s.hides) for (const p of this.parts) p.lines = p.lines.flatMap((l) => (l.filled ? [l] : outside(l.pts, s.pts).map((pts) => ({ ...l, pts }))));
    this.parts.push({ name, shapes, lines: lines.map((l) => {
      const plain = typeof l === "string" || typeof l[0]?.[0] === "number", [path, width = 3, filled = null] = plain ? [l] : l;
      return { pts: this.at(path), width: width * Math.max(0.55, Math.min(1.3, this.k)), filled };
    }) });
    return this;
  }
  /** the lines of the parts named */
  lines(...names) {
    return this.parts.filter((p) => !names.length || names.includes(p.name)).flatMap((p) => p.lines);
  }
}

/** draw one line, thin at both ends as a pen's is; `upto`, 0 to 1, is how much of it */
export function drawLine(g, { pts, width = 3, filled = null }, { colour = INK, upto = 1, plain = false } = {}) {
  const n = Math.max(1, Math.round((pts.length - 1) * upto));
  g.strokeStyle = colour;
  g.lineCap = g.lineJoin = "round";
  if (filled && upto === 1) {
    g.fillStyle = filled === true ? colour : filled;
    g.beginPath();
    pts.forEach((p) => g.lineTo(...p));
    g.fill();
  }
  if (plain || dist(pts[0], pts.at(-1)) < 1) {
    g.lineWidth = width;
    g.beginPath();
    for (let i = 0; i <= n; i++) g.lineTo(...pts[i]);
    return g.stroke();
  }
  // a shape of its own, not many short lines: those show their joints
  const all = pts.length - 1, left = [], right = [], room = Math.min(0.3, 14 / Math.max(1, all));
  for (let i = 0; i <= n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(all, i + 1)], len = dist(a, b) || 1, t = i / all;
    const w = (width / 2) * (0.3 + 0.7 * Math.min(1, t / room, (1 - t) / room)), nx = (-(b[1] - a[1]) / len) * w, ny = ((b[0] - a[0]) / len) * w;
    left.push([pts[i][0] + nx, pts[i][1] + ny]);
    right.unshift([pts[i][0] - nx, pts[i][1] - ny]);
  }
  g.fillStyle = colour;
  g.beginPath();
  [...left, ...right].forEach((p) => g.lineTo(...p));
  g.closePath();
  g.fill();
  g.lineWidth = width * 0.25; // rounds the ends and corners off
  g.stroke();
}
export function drawPicture(g, picture, { colours = true } = {}) {
  if (colours) for (const p of picture.parts) for (const s of p.shapes) {
    g.fillStyle = s.colour;
    g.beginPath();
    s.pts.forEach((q) => g.lineTo(...q));
    g.fill();
  }
  for (const p of picture.parts) for (const l of p.lines) drawLine(g, l);
}

// --------------------------------------------------------------------------
// Parts of an anime girl, seen from the front.  The head is a ball of radius
// 100 round 0, 0; the chin is at 153, and the eyes are on the line at 60.
// --------------------------------------------------------------------------
export const SKIN = "#ffe6d6", SHADE = "#f7c9b4", BLUSH = "#ffc4bc";
const place = (path, x, y, side = 1) => points(path).map(([a, b]) => [x + side * a, y + b]);
const FACE = "-97 5, -96 45, -88 88, -66 120, -34 142, -9 152, 0 153, 9 152, 34 142, 66 120, 88 88, 96 45, 97 5";

/** an eye round x, y; side is 1 when its outer corner is on the right */
export function eye(pic, x, y, side, { w = 1, h = 1, iris = "#6a8fd8", dark = "#34467e", look = 0, name = "eyes", brow = 0, browY = -52 } = {}) {
  const at = (path) => points(path).map(([a, b]) => [x + side * a * w, y + b * h]), ix = side * look;
  const round = (cx, cy, rx, ry, a, b) => oval(x + (cx + ix * side) * w, y + cy * h, rx * w, ry * h, a, b);
  pic.part(name + " white", [["#ffffff", at("-26 2, -20 -17, 0 -29, 20 -22, 30 -2, 26 18, 10 29, -12 28, -22 18 z"), false]]);
  pic.part(name + " iris", [[iris, round(0, 1, 18, 28), false], [dark, round(0, 1, 18, 28, 180, 360), false], ["#ffffff55", round(0, 17, 10, 8), false]],
    [[round(0, 1, 18, 28, 212, -32), 2.6], [round(0, 0, 7.5, 13), 2, true]]);
  pic.part(name + " shine", [], [[oval(x - 7 * w, y - 12 * h, 5.5 * w, 7.5 * h), 1.6, "#ffffff"]]);
  pic.part(name + " lid", [], [[at("-28 -2, -20 -19, 0 -29, 20 -23, 32 -4"), 7.5], [at("24 -18, 33 -20, 40 -26"), 4], [at("-10 31, 4 32, 18 27"), 2.6]]);
  pic.part(name + " fold", [], [[at("-17 -31, 2 -39, 21 -32"), 1.8]]);
  pic.part(name + " brow", [], [[place(`-22 ${4 + brow}, 2 ${-4 + brow / 3}, 26 ${2 - brow / 2}`, x, y + browY, side), 3]]);
  return pic;
}
export const shutEye = (pic, x, y, side, name = "eyes") => pic.part(name + " lid", [], [[place("-28 6, -16 -8, 2 -13, 20 -7, 31 8", x, y, side), 6], [place("26 0, 35 -1, 41 -6", x, y, side), 3.5]])
  .part(name + " brow", [], [[place("-20 0, 2 -8, 26 -2", x, y - 54, side), 3]]);

export const MOUTHS = {
  smile: (pic, x = 0, y = 125) => pic.part("mouth", [], [[place("-15 -3, 0 3, 15 -3", x, y), 2.8]]),
  open: (pic, x = 0, y = 122) => pic.part("mouth", [["#c8505c", place("-17 -4, 0 0, 17 -4 | 12 12, 0 18, -12 12 z", x, y), false], ["#f58f95", oval(x, y + 13, 8, 4), false]], [[place("-19 -5, 0 0, 19 -5", x, y), 2.8], [place("-16 -3, -10 13, 0 18, 10 13, 16 -3", x, y), 2.6]]),
  o: (pic, x = 0, y = 128) => pic.part("mouth", [["#c8505c", oval(x, y, 6, 8), false]], [[oval(x, y, 6, 8), 2.6]]),
  frown: (pic, x = 0, y = 127) => pic.part("mouth", [], [[place("-12 4, 0 -3, 12 4", x, y), 2.8]]),
  cat: (pic, x = 0, y = 124) => pic.part("mouth", [], [[place("-18 -2, -10 5, 0 -1 | 10 5, 18 -2", x, y), 2.8]]),
};
export const face = (pic) => pic.part("face", [[SKIN, FACE + ", 80 -60, 0 -100, -80 -60 z"], [BLUSH, oval(-58, 98, 15, 7), false], [BLUSH, oval(58, 98, 15, 7), false]], [FACE]);
export const nose = (pic, x = 0, y = 101) => pic.part("nose", [], [[place("-1 -3, 3 2, -2 4", x, y), 2.2]]);

/** the guides for a head from the front: [name, line] */
export const headGuides = (at) => ({ ball: at(oval(0, 0, 100, 100, -90, 270)), middle: at(line(0, -108, 0, 162)), eyes: at(line(-104, 60, 104, 60)), jaw: at("-97 25, -85 92, -42 138, 0 154, 42 138, 85 92, 97 25") });

// hair: the fringe falls in locks, each a curve to a point
export const FRINGE = "-100 58, -80 12, -72 -14 | -66 14, -54 32 | -40 10, -30 -24 | -25 6, -14 28 | 2 4, 8 -30 | 15 2, 26 30 | 42 6, 46 -22 | 54 12, 67 33 | 76 10, 78 -12 | 86 20, 100 58";
export const CAP = "-100 58, -114 10, -101 -58, -58 -104, 0 -119, 58 -104, 101 -58, 114 10, 100 58";

/** the hair on top of the head and the fringe */
export function crown(pic, colour, light) {
  pic.part("fringe", [[colour, [...points(CAP), ...points(FRINGE).reverse()]],
    [light, "-78 -44, -42 -66, 0 -72, 42 -66, 78 -44 | 62 -40, 50 -52 | 28 -44, 14 -58 | -8 -46, -22 -57 | -44 -40, -54 -50 | -66 -36, -78 -44", false]], [[FRINGE, 3.2]]);
  return pic.part("crown", [], [[CAP, 3.6]]);
}
