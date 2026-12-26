// Compares what was drawn with the lines of the lesson, and says what to look at.
//   targets: [{name, pts}]; drawn and others: lists of lines, each a list of [x, y]
// `others` are lines of the lesson that are not asked for now, but are no mistake.

const near = (index, [x, y], reach) => {
  let best = reach * reach, at = null;
  const { cell, map } = index, r = Math.ceil(reach / cell), cx = Math.floor(x / cell), cy = Math.floor(y / cell);
  for (let j = cy - r; j <= cy + r; j++) for (let i = cx - r; i <= cx + r; i++) for (const p of map.get(i + "," + j) || []) {
    const d = (p[0] - x) ** 2 + (p[1] - y) ** 2;
    if (d <= best) [best, at] = [d, p];
  }
  return at && { p: at, d: Math.sqrt(best) };
};
const indexOf = (pts, cell = 16) => {
  const map = new Map();
  for (const p of pts) {
    const k = Math.floor(p[0] / cell) + "," + Math.floor(p[1] / cell);
    map.has(k) ? map.get(k).push(p) : map.set(k, [p]);
  }
  return { cell, map };
};
/** points at even distances along a line, so that slow drawing counts no more than fast */
export function even(pts, gap = 4) {
  if (!pts.length) return [];
  const out = [pts[0]];
  let left = gap;
  for (let i = 1; i < pts.length; i++) {
    let [x, y] = pts[i - 1], d = Math.hypot(pts[i][0] - x, pts[i][1] - y);
    while (d >= left) {
      const t = left / d;
      [x, y] = [x + (pts[i][0] - x) * t, y + (pts[i][1] - y) * t];
      out.push([x, y]);
      d -= left;
      left = gap;
    }
    left -= d;
  }
  return out;
}
const box = (pts) => pts.reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)], [1e9, 1e9, -1e9, -1e9]);

/** how to move and scale a drawing made on a blank page so that it lies on the lesson's */
export function lineUp(drawn, wanted) {
  const from = drawn.flatMap((l) => even(l, 8)), to = wanted.flatMap((l) => even(l, 8)), same = { k: 1, dx: 0, dy: 0 };
  if (from.length < 8 || to.length < 8) return same;
  const index = indexOf(to, 24), apply = (f, [x, y]) => [x * f.k + f.dx, y * f.k + f.dy];
  const error = (f) => from.reduce((n, p) => n + (near(index, apply(f, p), 60)?.d ?? 60), 0) / from.length;
  const a = box(from), b = box(to), k0 = Math.max(0.5, Math.min(2, Math.hypot(b[2] - b[0], b[3] - b[1]) / (Math.hypot(a[2] - a[0], a[3] - a[1]) || 1)));
  const boxed = { k: k0, dx: (b[0] + b[2]) / 2 - ((a[0] + a[2]) / 2) * k0, dy: (b[1] + b[3]) / 2 - ((a[1] + a[3]) / 2) * k0 };
  let best = same, least = error(same);
  for (let f of [same, boxed]) for (let i = 0; i < 10; i++) {
    const pairs = from.map((p) => [p, near(index, apply(f, p), 60)?.p]).filter((q) => q[1]), n = pairs.length;
    if (n < 8) break;
    const m = (s, k) => pairs.reduce((t, q) => t + q[s][k], 0) / n, [ax, ay, bx, by] = [m(0, 0), m(0, 1), m(1, 0), m(1, 1)];
    let up = 0, down = 0;
    for (const [p, q] of pairs) {
      up += (p[0] - ax) * (q[0] - bx) + (p[1] - ay) * (q[1] - by);
      down += (p[0] - ax) ** 2 + (p[1] - ay) ** 2;
    }
    const k = Math.max(0.5, Math.min(2, up / (down || 1)));
    f = { k, dx: bx - ax * k, dy: by - ay * k };
    const e = error(f);
    if (e < least) [best, least] = [f, e];
  }
  return best;
}

const list = (names) => (names.length < 2 ? names.join("") : names.slice(0, -1).join(", ") + " and " + names.at(-1));
const PLURAL = /s$/, be = (name) => (PLURAL.test(name) ? "are" : "is");

/** {score: 0 to 1, stars: 0 to 3, say, missed: [lines to look at]} */
export function compare(drawn, targets, { others = [], reach = 13, fit = null } = {}) {
  const move = fit ? (l) => l.map(([x, y]) => [x * fit.k + fit.dx, y * fit.k + fit.dy]) : (l) => l;
  const mine = drawn.map((l) => even(move(l)));
  const flat = mine.flat();
  if (!flat.length) return { score: 0, stars: 0, say: "There is nothing to look at yet.  Draw the lines of this step first.", missed: [] };
  const index = indexOf(flat), missed = [], groups = new Map();
  let total = 0, met = 0;
  for (const t of targets) {
    const pts = even(t.pts), g = groups.get(t.name) || { n: 0, hit: 0, dx: 0, dy: 0, near: 0 };
    let run = null;
    groups.set(t.name, g);
    for (const p of pts) {
      const q = near(index, p, reach * 2.6), hit = !!q && q.d <= reach;
      g.n++;
      if (hit) {
        g.hit++;
        run = null;
      } else run ? run.push(p) : missed.push((run = [p]));
      if (q) {
        g.near++;
        g.dx += q.p[0] - p[0];
        g.dy += q.p[1] - p[1];
      }
    }
    // a short line counts too: a nose is as much of a face as the jaw
    const weight = Math.sqrt(pts.length);
    total += weight;
    met += (weight * pts.filter((p) => near(index, p, reach)).length) / pts.length;
  }
  const known = indexOf([...targets.map((t) => t.pts), ...others].flatMap((l) => even(l)));
  const stray = flat.filter((p) => !near(known, p, reach * 1.35)).length / flat.length;
  const cover = met / (total || 1), score = Math.max(0, cover * (1 - 0.6 * stray)), stars = score >= 0.88 ? 3 : score >= 0.72 ? 2 : score >= 0.5 ? 1 : 0;

  const not = [], off = [];
  for (const [name, g] of groups) {
    if (g.near < g.n * 0.45) not.push(name);
    else if (g.hit < g.n * 0.75) {
      const dx = g.dx / g.near, dy = g.dy / g.near, way = [Math.abs(dy) > reach * 0.35 && (dy < 0 ? "high" : "low"), Math.abs(dx) > reach * 0.35 && `far to the ${dx < 0 ? "left" : "right"}`].filter(Boolean);
      off.push(way.length ? `${name} ${be(name)} a little too ${way.join(" and ")}` : `${name} ${be(name)} not quite the right shape`);
    }
  }
  const say = [];
  if (not.length) say.push(`Still to draw: ${list(not.slice(0, 3))}.`);
  if (off.length) say.push(off.slice(0, 2).map((s) => s[0].toUpperCase() + s.slice(1) + ".").join("  "));
  if (stray > 0.25 && !not.length) say.push("Some lines are not part of this step: rub them out, or leave them if you like them.");
  const praise = ["Not there yet.", "A good start.", "Well drawn!", "Beautifully done!"][stars];
  return { score, stars, say: [praise, ...say].join("  ") + (stars === 3 && !say.length ? "  Go on to the next step." : ""), missed: missed.filter((r) => r.length > 3) };
}
