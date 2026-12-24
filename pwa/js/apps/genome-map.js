// The circular map and the detail strip of Genome, and their SVG twin.
import { bp, niceStep, tick } from "./genbank.js";
import { Stage, clamp, soon } from "../ui.js";
import { mods } from "../accessories.js";

const HL = "#ff0000", LABELS = 90, RAD = Math.PI / 180, BAR = 13;
const TOP = -Math.PI / 2; // angles are degrees clockwise from the top

// Two things that draw alike: on a canvas, and into an SVG file.
export class CanvasPen {
  constructor(g) {
    this.g = g;
  }
  arc(cx, cy, r, a0, a1, color, width) {
    const { g } = this;
    g.beginPath();
    g.arc(cx, cy, Math.max(0, r), a0 * RAD + TOP, a1 * RAD + TOP);
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
  }
  line(x0, y0, x1, y1, color, width = 1) {
    const { g } = this;
    g.beginPath();
    g.moveTo(x0, y0);
    g.lineTo(x1, y1);
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
  }
  rect(x0, y0, x1, y1, fill) {
    this.g.fillStyle = fill;
    this.g.fillRect(x0, y0, x1 - x0, y1 - y0);
  }
  text(x, y, s, color = "#000", size = 10, anchor = "center", bold = false) {
    const { g } = this;
    g.font = `${bold ? "bold " : ""}${size * 1.2}px Helvetica, Arial, sans-serif`;
    g.fillStyle = color;
    g.textAlign = { w: "left", e: "right" }[anchor] || "center";
    g.textBaseline = "middle";
    g.fillText(s, x, y);
  }
}
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export class SvgPen {
  constructor(w, h) {
    Object.assign(this, { w, h, out: [] });
  }
  arc(cx, cy, r, a0, a1, color, width) {
    const n = (v) => v.toFixed(2), pt = (a) => `${n(cx + r * Math.sin(a * RAD))} ${n(cy - r * Math.cos(a * RAD))}`, pen = `fill="none" stroke="${color}" stroke-width="${n(width)}"/>`;
    this.out.push(a1 - a0 >= 359.9 ? `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" ${pen}` : `<path d="M${pt(a0)} A${n(r)} ${n(r)} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${pt(a1)}" ${pen}`);
  }
  line(x0, y0, x1, y1, color, width = 1) {
    this.out.push(`<line x1="${x0.toFixed(2)}" y1="${y0.toFixed(2)}" x2="${x1.toFixed(2)}" y2="${y1.toFixed(2)}" stroke="${color}" stroke-width="${width.toFixed(2)}"/>`);
  }
  rect(x0, y0, x1, y1, fill) {
    this.out.push(`<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="${fill}"/>`);
  }
  text(x, y, s, color = "#000", size = 10, anchor = "center", bold = false) {
    this.out.push(`<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" fill="${color}" font-size="${(size * 1.33).toFixed(1)}" font-family="Helvetica,Arial,sans-serif" font-weight="${bold ? "bold" : "normal"}" text-anchor="${{ w: "start", e: "end" }[anchor] || "middle"}" dominant-baseline="central">${esc(s)}</text>`);
  }
  svg() {
    return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${this.w}" height="${this.h}" viewBox="0 0 ${this.w} ${this.h}">\n<rect width="100%" height="100%" fill="white"/>\n${this.out.join("\n")}\n</svg>\n`;
  }
}

class Geo {
  constructor(scope, cx, cy, r0, rot, rect = null) {
    Object.assign(this, { scope, cx, cy, r0, rot, rect, L: scope.length, k: 360 / scope.length });
    this.lw = clamp(r0 * 0.05, 4, 40); // how thick the feature rings are
    this.off = this.lw * 0.6 + 1;
    this.H = this.lw * 2;
    this.gc = r0 - this.off - this.lw / 2 - 6 - this.H / 2;
    this.skew = this.gc - this.H - 6;
    this.inner = this.skew - this.H / 2;
  }
  ang(pos) {
    return (pos - this.rot) * this.k;
  }
  xy(a, r) {
    return [this.cx + r * Math.sin(a * RAD), this.cy - r * Math.cos(a * RAD)];
  }
  sees([x, y], m = 40) {
    const q = this.rect;
    return !q || (x >= -m && x <= q[0] + m && y >= -m && y <= q[1] + m);
  }
  arcSeen(a0, a1, r) {
    if (!this.rect) return true;
    const n = Math.trunc((r * (a1 - a0) * RAD) / 150) + 2;
    if (n > 40) return true;
    for (let j = 0; j <= n; j++) if (this.sees(this.xy(a0 + ((a1 - a0) * j) / n, r))) return true;
    return false;
  }
  ring(strand) {
    return this.r0 + (strand > 0 ? this.off : -this.off);
  }
}
const wrapTitle = (title, n) => title.split(/\s+/).reduce((out, w) => (out.length && (out.at(-1) + " " + w).length <= n ? out.push(out.pop() + " " + w) : out.push(w), out), []).slice(0, 3);
const titleLines = (sc, inner) => wrapTitle(sc.title, Math.max(10, Math.trunc((inner * 1.7) / 7)));
const strands = (v) => (f) => (f.strand > 0 ? v.show.plus : v.show.minus);
const name = (f) => f.qual.gene || f.id;

// v: {scope, feats, sel, primary, mark, color(f), legend, show: {plus, minus, gc, skew, legend, labels}}
export function drawCircle(p, v, g) {
  const sc = v.scope, { L, r0, lw, off } = g, rt = r0 + off + lw / 2, feats = v.feats.filter(strands(v));
  const ring = (r, color) => {
    for (let j = 0; j < 360; j += 10) if (g.arcSeen(j, j + 10, r)) p.arc(g.cx, g.cy, r, j, j + 10, color, 1);
  };
  ring(r0, "#999999");
  const labels = labelsFor(v, g, feats), step = niceStep((L * 55) / (2 * Math.PI * r0));
  for (let pos = 0; pos < L - step * 0.25; pos += step) {
    const a = g.ang(pos), at = g.xy(a, rt + 2);
    if (!g.sees(at)) continue;
    p.line(...at, ...g.xy(a, rt + 9), "#555555");
    // a number gives way to the leader of a label
    if (!labels.some(([b]) => Math.abs(((((a - b + 180) % 360) + 360) % 360) - 180) * RAD * (rt + 24) < 20)) p.text(...g.xy(a, rt + 24), tick(pos, step), "#555555", 9);
  }
  if (sc.bounds.length > 1) for (const [, o] of sc.bounds) p.line(...g.xy(g.ang(o), r0 - off - lw), ...g.xy(g.ang(o), r0 + off + lw + 4), "#000000", 2);
  if (sc.seq && (v.show.gc || v.show.skew)) {
    const b = sc.gc();
    for (const [on, r, vals, mean, dev, up, down] of [[v.show.gc, g.gc, b.gc, b.mean, b.dev, "#444444", "#999999"], [v.show.skew, g.skew, b.skew, 0, b.sdev, "#2e9e48", "#8e44ad"]]) {
      if (!on || r < 4) continue;
      ring(r, "#d0d0d0");
      for (let i = 0; i < b.n; i++) {
        const a = g.ang(((i + 0.5) * L) / b.n), at = g.xy(a, r), d = clamp((vals[i] - mean) / dev, -1, 1);
        if (g.sees(at)) p.line(...at, ...g.xy(a, r + (d * g.H) / 2), d >= 0 ? up : down, Math.max(1, (2 * Math.PI * r) / b.n));
      }
    }
  }
  const mark = (f, least, color, width) => {
    const r = g.ring(f.strand);
    for (const [s, e] of f.gsegs) {
      const a0 = g.ang(s - 1), a1 = a0 + Math.min(359.9, Math.max(least / Math.max(r, 1) / RAD, (e - s + 1) * g.k));
      if (g.arcSeen(a0, a1, r)) p.arc(g.cx, g.cy, r, a0, a1, color, width);
    }
  };
  for (const f of feats) mark(f, 1.5, v.color(f), lw);
  drawLabels(p, g, labels);
  if (v.mark !== null) p.line(...g.xy(g.ang(v.mark), r0 - off - lw - 4), ...g.xy(g.ang(v.mark), r0 + off + lw + 10), "#1e8e3e", 2);
  const middle = g.sees([g.cx, g.cy], 0) && g.inner > 45, lines = titleLines(sc, g.inner);
  if (middle) {
    const rows = [...lines.map((t) => [t, 11, true, "#222222"]), [`${sc.length.toLocaleString("en")} bp`, 9, false, "#555555"], [`${v.feats.length} features shown`, 9, false, "#555555"], ...(g.inner > 85 ? [["outer: + strand   inner: - strand", 8, false, "#777777"]] : [])];
    rows.forEach(([s, size, bold, color], i) => p.text(g.cx, g.cy - rows.length * 7.5 + 7 + i * 15, s, color, size, "center", bold));
  }
  if (!v.sel.length) return;
  for (const i of v.sel) mark(sc.features[i], 3, HL, lw + 5);
  const f = sc.features[v.primary ?? v.sel.at(-1)], a = g.ang((f.gsegs[0][0] + f.gsegs[0][1]) / 2);
  p.line(...g.xy(a, r0 - off - lw), ...g.xy(a, r0 + off + lw), HL, 1);
  if (middle) {
    const y = g.cy + (lines.length + 3) * 7.5 + (g.inner > 85 ? 14 : 8);
    p.text(g.cx, y, f.id + (v.sel.length > 1 ? `  (+${v.sel.length - 1})` : ""), HL, 10, "center", true);
    p.text(g.cx, y + 14, `${f.start}..${f.end} (${f.strand > 0 ? "+" : "-"})`, HL, 9);
  }
}
// [angle, colour, words] for each gene in view, or none if there are too many.
function labelsFor(v, g, feats) {
  if (!v.show.labels) return [];
  const out = [], seen = new Set(), rt = g.r0 + g.off + g.lw / 2;
  for (const f of feats) {
    const key = [name(f), f.gmin, f.gmax].join();
    if (seen.has(key)) continue;
    seen.add(key);
    const a = g.ang((f.gsegs[0][0] + f.gsegs[0][1]) / 2);
    if (g.sees(g.xy(a, rt + 3), 0)) out.push([((a % 360) + 360) % 360, v.color(f), name(f)]);
    if (out.length > LABELS) return [];
  }
  return out;
}
// Each leader runs out past the numbers, then bends to a column of labels.
function drawLabels(p, g, items) {
  const rt = g.r0 + g.off + g.lw / 2, far = rt + 58, gap = 11;
  const pts = items.map(([a, color, s]) => ({ from: g.xy(a, rt + 3), at: g.xy(a, rt + 38), color, s }));
  for (const side of [1, -1]) {
    const grp = pts.filter((t) => t.at[0] >= g.cx === side > 0).sort((a, b) => a.at[1] - b.at[1]), ys = [];
    if (!grp.length || grp.length * gap > 2 * far) continue; // no room for so many
    let prev = g.cy - far - gap;
    for (const t of grp) ys.push((prev = Math.max(t.at[1], prev + gap)));
    ys[ys.length - 1] = Math.min(ys.at(-1), g.cy + far);
    for (let i = ys.length - 2; i >= 0; i--) ys[i] = Math.min(ys[i], ys[i + 1] - gap);
    grp.forEach((t, i) => {
      let x = g.cx + side * Math.sqrt(Math.max(far * far - (ys[i] - g.cy) ** 2, 100));
      if (side * (x - t.at[0]) < 4) x = t.at[0] + side * 4;
      p.line(...t.from, ...t.at, t.color);
      p.line(...t.at, x - side * 3, ys[i], t.color);
      p.text(x, ys[i], t.s, "#222222", 8, side > 0 ? "w" : "e");
    });
  }
}
const drawLegend = (p, v, x, y) => v.legend.forEach(([color, label], i) => {
  p.rect(x, y + i * 14 - 5, x + 10, y + i * 14 + 5, color);
  p.text(x + 16, y + i * 14, label, "#333333", 9, "w");
});
export function exportSvg(v, rot) {
  const p = new SvgPen(1000, 1000);
  drawCircle(p, v, new Geo(v.scope, 500, 500, v.show.labels && v.feats.length <= LABELS ? 310 : 380, rot));
  if (v.show.legend) drawLegend(p, v, 14, 20);
  return p.svg();
}

function tipBox(p, w, h, [x, y, idx], v) {
  const f = v.scope.features[idx], lines = [`${f.id}  [${f.type}]  ${f.start}..${f.end} (${f.strand > 0 ? "+" : "-"})  ${bp(f.length)}`, v.scope.records.length > 1 && "record " + f.rec.name, f.qual.gene && "gene " + f.qual.gene, f.ann.slice(0, 100)].filter(Boolean);
  p.g.font = "10.8px Helvetica, Arial, sans-serif";
  const tw = Math.max(...lines.map((l) => p.g.measureText(l).width)) + 8, th = lines.length * 13 + 5, tx = Math.max(0, Math.min(x + 12, w - tw - 2)), ty = Math.max(0, Math.min(y + 12, h - th - 2));
  p.rect(tx, ty, tx + tw, ty + th, "#888888");
  p.rect(tx + 1, ty + 1, tx + tw - 1, ty + th - 1, "#ffffe0");
  lines.forEach((l, i) => p.text(tx + 4, ty + 9 + i * 13, l, "#000", 9, "w"));
}
// The nearest feature on one of `sides` to a place: one under the pointer, then the shortest.
function nearest(v, sides, spots, tol) {
  let best = null, key = [Infinity, Infinity];
  for (const f of v.feats) if (sides.includes(f.strand)) for (const [s, e] of f.gsegs) for (const q of spots) if (s - 1 - tol <= q && q <= e + tol) {
    const k = [Math.max(s - 1 - q, q - e, 0), e - s];
    if (k[0] < key[0] || (k[0] === key[0] && k[1] < key[1])) [best, key] = [f.idx, k];
  }
  return best;
}
// What the two views share: press, drag, click, hover and pinch.
function pointer(v, { hit, start, drag, zoom }) {
  let press = null, moved = false;
  const tip = (el, x, y) => {
    const idx = x < 0 || !v.scope ? null : hit(x, y);
    if (idx !== (el.tip?.[2] ?? null)) {
      el.tip = idx === null ? null : [x, y, idx];
      soon(el);
    }
  };
  return (el) => ({
    down(x, y) {
      if (!v.scope) return false;
      press = [x, y, start(x, y)];
      moved = false;
      tip(el(), -1, -1);
    },
    move(x, y, e) {
      if (!moved && Math.hypot(x - press[0], y - press[1]) < 4) return;
      moved = true;
      drag(press[2], x - press[0], y - press[1], x, y, e);
    },
    up: (x, y, e) => moved || v.click(hit(x, y), mods(e).command || e.metaKey || e.ctrlKey, el()),
    hover: (x, y) => tip(el(), x, y),
    wheel: (x, y, e) => v.scope && zoom(x, y, 1.15 ** clamp(-e.deltaY / (Math.abs(e.deltaY) >= 100 ? 100 : 10), -3, 3)),
  });
}

export function CircleView(v) {
  let z = 1, ox = 0, oy = 0, rot = 0;
  const size = () => [Math.max(1, el.clientWidth), Math.max(1, el.clientHeight)];
  const geo = () => {
    const [w, h] = size(), base = Math.max(60, Math.min(w, h) / 2 - (v.show.labels && v.feats.length <= LABELS ? 134 : 62));
    return new Geo(v.scope, w / 2 + ox, h / 2 + oy, base * z, rot, [w, h]);
  };
  function hit(x, y) {
    const g = geo(), dx = x - g.cx, dy = y - g.cy, d = Math.hypot(dx, dy), sides = [1, -1].filter((s) => (s > 0 ? v.show.plus : v.show.minus) && Math.abs(d - g.ring(s)) <= g.lw / 2 + 3);
    if (!sides.length || d < 1) return null;
    const pos = ((((Math.atan2(dx, -dy) / RAD / 360) * g.L + rot) % g.L) + g.L) % g.L;
    return nearest(v, sides, [pos, pos - g.L, pos + g.L], (3 * g.L) / (2 * Math.PI * g.r0));
  }
  function zoom(mx, my, k) {
    const [w, h] = size(), nz = clamp(z * k, 1, 40);
    k = nz / z;
    ox = mx - (mx - (w / 2 + ox)) * k - w / 2;
    oy = my - (my - (h / 2 + oy)) * k - h / 2;
    z = nz;
    if (z <= 1) ox = oy = 0;
    soon(el);
  }
  const angle = (x, y) => {
    const [w, h] = size();
    return Math.atan2(x - (w / 2 + ox), -(y - (h / 2 + oy)));
  };
  const on = pointer(v, { hit, zoom, start: (x, y) => [ox, oy, rot, angle(x, y)], drag([sx, sy, r, a], dx, dy, x, y, e) {
    if (mods(e).shift) rot = (((r - ((((angle(x, y) - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI) / (Math.PI * 2)) * v.scope.length) % v.scope.length) + v.scope.length) % v.scope.length;
    else [ox, oy] = [sx + dx, sy + dy];
    soon(el);
  } })(() => el);
  const el = Stage((c, w, h) => {
    const p = new CanvasPen(c.ctx);
    p.rect(0, 0, w, h, "#ffffff");
    if (!v.scope) return p.text(w / 2, h / 2, "Open a GenBank file", "#888888", 13);
    const g = geo();
    drawCircle(p, v, g);
    const [w0, w1] = v.window(), a0 = g.ang(w0), a1 = a0 + Math.max(0.4, (w1 - w0) * g.k); // what the strip shows
    if (a1 - a0 < 359.9) p.arc(g.cx, g.cy, g.r0, a0, a1, "#111111", Math.min(3, g.lw * 0.25 + 1));
    if (v.show.legend) drawLegend(p, v, 12, 16);
    if (el.tip) tipBox(p, w, h, el.tip, v);
  }, { ...on, tab: true, dbl: (x, y) => v.scope && hit(x, y) === null && el.reset() });
  el.reset = (all) => {
    [z, ox, oy] = [1, 0, 0];
    if (all) rot = 0;
    soon(el);
  };
  el.zoomBy = (k) => zoom(size()[0] / 2, size()[1] / 2, k);
  el.turn = (pos) => {
    rot = pos;
    soon(el);
  };
  Object.defineProperty(el, "rot", { get: () => rot });
  return el;
}

export function StripView(v, onmove) {
  let w0 = 0, w1 = 20000;
  const ya = 62, width = () => Math.max(1, el.clientWidth);
  function set(a, b) {
    if (!v.scope) return;
    const L = v.scope.length, wide = Math.max(Math.min(100, L), Math.min(L, b - a));
    w0 = clamp(a, 0, L - wide);
    w1 = w0 + wide;
    soon(el);
    onmove();
  }
  function hit(x, y) {
    const scale = width() / (w1 - w0);
    return nearest(v, [y < ya ? 1 : -1], [w0 + x / scale], 3 / scale);
  }
  function zoom(x, y, k) {
    const wide = w1 - w0, pos = w0 + (wide * x) / width();
    set(pos - ((x / width()) * wide) / k, pos + ((1 - x / width()) * wide) / k);
  }
  const on = pointer(v, { hit, zoom, start: () => [w0, w1], drag([a, b], dx) {
    const d = (dx * (b - a)) / width();
    set(a - d, b - d);
  } })(() => el);
  const el = Stage((c, w, h) => {
    const p = new CanvasPen(c.ctx), sc = v.scope, g = c.ctx;
    p.rect(0, 0, w, h, "#fafafa");
    if (!sc) return;
    const wide = w1 - w0, X = (pos) => ((pos - w0) * w) / wide, step = niceStep((wide * 80) / w);
    p.line(0, 24, w, 24, "#888888");
    for (let pos = Math.ceil(w0 / step) * step; pos <= w1; pos += step) {
      p.line(X(pos), 24, X(pos), 29, "#666666");
      p.text(X(pos), 13, tick(pos, step), "#555555", 8);
    }
    p.line(0, ya, w, ya, "#cccccc");
    p.text(6, ya - 9, "+", "#999999", 9, "w");
    p.text(6, ya + 9, "-", "#999999", 9, "w");
    if (sc.bounds.length > 1) for (const [rec, o] of sc.bounds) if (w0 <= o && o <= w1) {
      g.setLineDash([3, 3]);
      p.line(X(o), 30, X(o), h, "#999999");
      g.setLineDash([]);
      p.text(X(o) + 3, h - 10, rec, "#777777", 8, "w");
    }
    const seen = v.feats.filter((f) => (f.gmax >= w0 && f.gmin - 1 <= w1) || (f.gsegs.length > 1 && f.gmax - f.gmin > sc.length / 2)), sel = new Set(v.sel);
    for (const f of [...seen.filter((q) => !sel.has(q.idx)), ...seen.filter((q) => sel.has(q.idx))]) feature(p, g, f, X, w, sel.has(f.idx));
    if (v.mark !== null && w0 <= v.mark && v.mark <= w1) p.line(X(v.mark), 26, X(v.mark), h - 18, "#1e8e3e", 2);
    p.text(w - 6, h - 10, `${(Math.trunc(w0) + 1).toLocaleString("en")}..${Math.trunc(w1).toLocaleString("en")}  (${bp(wide)})`, "#777777", 8, "e");
    if (el.tip) tipBox(p, w, h, el.tip, v);
  }, { ...on, tab: true, width: null, dbl: () => v.primary !== null && v.center(v.scope.features[v.primary], true) });
  function feature(p, g, f, X, w, selected) {
    const color = v.color(f), top = f.strand > 0 ? ya - 4 - BAR - 4 : ya + 4, mid = top + BAR / 2, gs = f.gsegs, headAt = f.strand > 0 ? gs.length - 1 : 0;
    if (gs.length > 1 && f.gmax - f.gmin <= v.scope.length / 2) p.line(Math.max(-5, X(f.gmin)), mid, Math.min(w + 5, X(f.gmax)), mid, color);
    gs.forEach(([s, e], i) => {
      const x0 = X(s - 1), x1 = X(e);
      if (x1 < -5 || x0 > w + 5) return;
      const point = f.strand > 0 ? x1 : x0, a = Math.max(x0, -6), b = Math.max(Math.min(x1, w + 6), a + 2), hw = i === headAt && point >= -6 && point <= w + 6 ? Math.min(8, b - a) : 0;
      const pts = f.strand > 0 ? [[a, top], [b - hw, top], [b, mid], [b - hw, top + BAR], [a, top + BAR]] : [[b, top], [a + hw, top], [a, mid], [a + hw, top + BAR], [b, top + BAR]];
      if (!hw) f.strand > 0 ? (pts[2] = [b, top]) : (pts[2] = [a, top]);
      g.beginPath();
      pts.forEach((q) => g.lineTo(...q));
      g.closePath();
      g.fillStyle = color;
      g.fill();
      if (selected) {
        g.strokeStyle = HL;
        g.lineWidth = 2;
        g.stroke();
      }
      if (b - a > name(f).length * 6 + 14) p.text((a + b) / 2, mid, name(f), "#ffffff", 8, "center", true);
    });
  }
  el.set = set;
  el.range = () => [w0, w1];
  el.reset = () => set(0, Math.min(v.scope?.length ?? 20000, 20000));
  el.pan = (k) => set(w0 + k * (w1 - w0), w1 + k * (w1 - w0));
  el.zoomBy = (k) => zoom(width() / 2, 0, k);
  return el;
}
