// The objects a Drafting drawing is made of, and how they are drawn, moved and
// aligned.  After demo_drafting.py, whose .draft files these are.
//
// Plain objects, so that a drawing is JSON as it stands.  Measurements are
// points (1/72 inch) from the drawing's top-left corner.
//   line               pts (two), arrow (0 none, 1 end, 2 start, 3 both)
//   rect rrect oval    box [x0, y0, x1, y1], r (corner radius)
//   arc                box of the whole ellipse, start, extent (degrees)
//   poly free          pts, closed, smooth
//   text               x, y, width (null: only breaks at returns), text, font, size, style, align, spacing
//   picture            box, bits, mask
//   group              items
// All but pictures and groups have pen and fill (pattern numbers or null) and w, the line width.
import * as B from "../bits.js";
import { round } from "../pyish.js";

const { Bits, BLACK } = B;
export const INCH = 72, CM = 72 / 2.54, MAX_COLS = 12, MAX_ROWS = 5;
export const clone = (v) => JSON.parse(JSON.stringify(v));

const kept = (limit, make) => {
  const m = new Map();
  return (key, ...a) => {
    if (!m.has(key)) {
      if (m.size > limit) m.clear();
      m.set(key, make(...a));
    }
    return m.get(key);
  };
};
const layouts = kept(400, (o, w) => new B.TextLayout(o.text, o.font, o.size, o.style, o.align, w, o.spacing));
export function layout(o) {
  const w = o.width === null || o.width === undefined ? null : Math.max(8, round(o.width));
  return layouts(JSON.stringify([o.text, o.font, o.size, o.style, o.align, w, o.spacing]), o, w);
}
const pictures = kept(100, (o) => {
  const b = Bits.from_json(o.bits);
  return [b, o.mask ? Bits.from_json(o.mask) : Bits.solid(b.w, b.h)];
});
export const picture = (o) => pictures(o.bits.z + "|" + (o.mask?.z || ""), o);

// The points a line, arc, polygon or freehand shape is drawn through.
export function outline(o) {
  if (o.k === "arc") return B.arc_points(...o.box, o.start, o.extent);
  return o.smooth ? B.smooth_points(o.pts, !!o.closed) : o.pts;
}
export function bounds(o) {
  if (o.k === "group") return union(o.items);
  if (o.k === "text") {
    const t = layout(o);
    return [o.x, o.y, o.x + t.width, o.y + t.height];
  }
  if (["rect", "rrect", "oval", "picture"].includes(o.k)) return [...o.box];
  const p = o.k === "arc" ? outline(o) : o.pts, xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}
export function union(objs) {
  const b = objs.map(bounds);
  return [Math.min(...b.map((v) => v[0])), Math.min(...b.map((v) => v[1])), Math.max(...b.map((v) => v[2])), Math.max(...b.map((v) => v[3]))];
}
// Every object, those inside groups included, but not the groups.
export const each = (objs) => objs.flatMap((o) => (o.k === "group" ? each(o.items) : [o]));

// Move and scale: x becomes sx * x + tx, and y likewise.  Negative scales flip.
export function remap(o, sx, tx, sy, ty) {
  if (o.k === "group") return o.items.forEach((i) => remap(i, sx, tx, sy, ty));
  if (o.k === "text") { // keeps its size and stays readable; only its width changes
    const [x0, y0, x1, y1] = bounds(o);
    if (o.width !== null) o.width = Math.max(8, o.width * Math.abs(sx));
    const b = bounds(o), w = b[2] - x0, h = b[3] - y0;
    o.x = sx > 0 ? sx * x0 + tx : (sx * (x0 + x1)) / 2 + tx - w / 2;
    o.y = sy > 0 ? sy * y0 + ty : (sy * (y0 + y1)) / 2 + ty - h / 2;
    return;
  }
  if (o.pts) o.pts = o.pts.map(([x, y]) => [sx * x + tx, sy * y + ty]);
  if (o.box) {
    const [a, b] = [sx * o.box[0] + tx, sx * o.box[2] + tx].sort((p, q) => p - q), [c, e] = [sy * o.box[1] + ty, sy * o.box[3] + ty].sort((p, q) => p - q);
    o.box = [a, c, b, e];
  }
  if (o.k === "arc") {
    if (sx < 0) [o.start, o.extent] = [180 - o.start, -o.extent];
    if (sy < 0) [o.start, o.extent] = [-o.start, -o.extent];
  }
  if (o.k === "picture" && (sx < 0 || sy < 0)) {
    let [b, m] = picture(o);
    if (sx < 0) [b, m] = [b.flipped_h(), m.flipped_h()];
    if (sy < 0) [b, m] = [b.flipped_v(), m.flipped_v()];
    [o.bits, o.mask] = [b.to_json(), m.to_json()];
  }
}
export const shift = (o, dx, dy) => remap(o, 1, dx, 1, dy);

export function rotateLeft(o, cx, cy) {
  const turn = ([x, y]) => [cx + y - cy, cy - (x - cx)];
  if (o.k === "group") return o.items.forEach((i) => rotateLeft(i, cx, cy));
  if (o.k === "text") { // moves round, but stays upright
    const [x0, y0, x1, y1] = bounds(o), [x, y] = turn([(x0 + x1) / 2, (y0 + y1) / 2]);
    return shift(o, x - (x0 + x1) / 2, y - (y0 + y1) / 2);
  }
  if (o.pts) o.pts = o.pts.map(turn);
  if (o.box) {
    const [a, b] = turn(o.box.slice(0, 2)), [c, e] = turn(o.box.slice(2));
    o.box = [Math.min(a, c), Math.min(b, e), Math.max(a, c), Math.max(b, e)];
  }
  if (o.k === "arc") o.start += 90;
  if (o.k === "picture") {
    const [b, m] = picture(o);
    [o.bits, o.mask] = [b.rotated().to_json(), m.rotated().to_json()];
  }
}

// ---- drawing ------------------------------------------------------------------
// Draw at scale s with the point (ox, oy) in the corner of b.  `solid` blackens
// everything the object covers, to make a mask.
export function draw_object(b, o, s = 1, ox = 0, oy = 0, solid = false) {
  if (o.k === "group") return o.items.forEach((i) => draw_object(b, i, s, ox, oy, solid));
  const X = (x) => round((x - ox) * s), Y = (y) => round((y - oy) * s);
  if (o.k === "picture") {
    let [bits, mask] = picture(o);
    const x0 = X(o.box[0]), y0 = Y(o.box[1]), w = Math.max(1, X(o.box[2]) - x0), h = Math.max(1, Y(o.box[3]) - y0);
    if (w !== bits.w || h !== bits.h) [bits, mask] = [bits.scaled(w, h), mask.scaled(w, h)];
    b.blit(solid ? mask : bits, x0, y0, "copy", mask);
    return;
  }
  const how = { origin: [round(-ox * s), round(-oy * s)], scale: Math.max(1, Math.trunc(s)) };
  const paint = (where, p) => b.fill(where, solid ? BLACK : B.PATTERNS[p], "copy", how);
  const { fill, pen } = o, n = o.w && pen !== null ? Math.max(1, round(o.w * s)) : 0;
  if (o.k === "text") {
    const [x0, y0, x1, y1] = bounds(o), t = layout(o);
    if (fill !== null) paint(B.rect_spans(X(x0), Y(y0), X(x1), Y(y1)), fill);
    if (!solid) return t.draw(b, (x0 - ox) * s, (y0 - oy) * s, s);
    let part = new Bits(b.w, b.h);
    t.draw(part, (x0 - ox) * s, (y0 - oy) * s, s);
    for (const st of ["outline", "shadow"]) if (o.style.includes(st)) part = part.grown();
    b.blit(part, 0, 0, "or");
    return;
  }
  if (["rect", "rrect", "oval"].includes(o.k)) {
    const [x0, y0, x1, y1] = o.box, q = [X(x0), Y(y0), X(x1) + n, Y(y1) + n], r = (o.r || 0) * s;
    const spans = (i) => {
      const c = [q[0] + i, q[1] + i, q[2] - i, q[3] - i];
      if (c[0] >= c[2] || c[1] >= c[3]) return [];
      return o.k === "oval" ? B.oval_spans(...c) : o.k === "rrect" ? B.round_rect_spans(...c, r - i) : B.rect_spans(...c);
    };
    const outer = b.mask(spans(0));
    let inner = n ? b.mask(spans(n)) : outer;
    if (n && o.k !== "rect") inner = inner.and(outer.eroded()); // thin curves stay unbroken
    if (fill !== null) paint(inner, fill);
    if (n) paint(outer.minus(inner), pen);
    return;
  }
  const pts = outline(o).map(([x, y]) => [(x - ox) * s, (y - oy) * s]);
  if (fill !== null && fill !== undefined && o.k !== "line") {
    const c = o.box;
    paint(B.poly_spans(o.k === "arc" ? [...pts, [((c[0] + c[2]) / 2 - ox) * s, ((c[1] + c[3]) / 2 - oy) * s]] : pts), fill);
  }
  if (!n) return;
  paint(B.stroke_spans(pts, n, !!o.closed), pen);
  for (const end of [1, 2]) if ((o.arrow || 0) & end) {
    const [[xa, ya], [xb, yb]] = end === 1 ? [pts.at(-2), pts.at(-1)] : [pts[1], pts[0]], size = (7 + 2.5 * o.w) * s, a = Math.atan2(yb - ya, xb - xa), h = n / 2;
    paint(B.poly_spans([[xb + h, yb + h], ...[0.38, -0.38].map((v) => [xb + h - size * Math.cos(a + v), yb + h - size * Math.sin(a + v)])]), pen);
  }
}
// A w by h picture of `objs` over under(bits, ox, oy).
export function render(objs, w, h, s = 1, ox = 0, oy = 0, under = null) {
  const b = new Bits(w + 4, h + 4), pad = 24 + 4 / s; // a margin, so clipped curves stay open
  ox -= 2 / s;
  oy -= 2 / s;
  under?.(b, ox, oy);
  for (const o of objs) {
    const [x0, y0, x1, y1] = bounds(o);
    if (x1 + pad >= ox && y1 + pad >= oy && x0 - pad <= ox + b.w / s && y0 - pad <= oy + b.h / s) draw_object(b, o, s, ox, oy);
  }
  return b.crop(2, 2, w + 2, h + 2);
}
// [bits, mask] of some objects at actual size, trimmed.
export function snapshot(objs) {
  const [x0, y0, x1, y1] = union(objs), ox = Math.floor(x0) - 24, oy = Math.floor(y0) - 24;
  const w = Math.min(4096, Math.trunc(x1 - ox) + 26), h = Math.min(4096, Math.trunc(y1 - oy) + 26), bits = render(objs, w, h, 1, ox, oy);
  let mask = new Bits(w, h);
  for (const o of objs) draw_object(mask, o, 1, ox, oy, true);
  mask = mask.with(bits, (a, b) => a | b);
  const box = mask.bbox() || [0, 0, 1, 1];
  return [bits.crop(...box), mask.crop(...box)];
}
// Is (x, y) on the object?  The inside counts only if it is filled.
export function touches(o, x, y, s = 1) {
  if (o.k === "text" || o.k === "picture") {
    const [x0, y0, x1, y1] = bounds(o);
    return x0 - 1 <= x && x <= x1 + 1 && y0 - 1 <= y && y <= y1 + 1;
  }
  if (o.k === "group") return o.items.some((i) => touches(i, x, y, s));
  const b = new Bits(11, 11), seen = (o.w && o.pen !== null) || o.fill !== null;
  draw_object(b, seen ? o : { ...o, w: 1, pen: 0 }, s, x - 5 / s, y - 5 / s, true);
  return b.crop(3, 3, 8, 8).count() > 0;
}

// Units, divisions and the zero point.  `step` is the grid.
export class Ruler {
  constructor(o = {}) {
    Object.assign(this, { unit: "inch", major: 1, minor: 8, count: 1, zero: [0, 0], locked: false }, o);
  }
  get big() {
    return (this.unit === "inch" ? INCH : CM) * this.major;
  }
  get step() {
    return this.big / this.minor;
  }
  snap(x, y) {
    const [a, b] = this.zero, n = this.step;
    return [a + round((x - a) / n) * n, b + round((y - b) / n) * n];
  }
  measure(v) {
    return (v / this.big) * this.count;
  }
}

export class Drawing {
  constructor() {
    Object.assign(this, { objs: [], ruler: new Ruler(), cols: 1, rows: 1, wide: false, done: [], undone: [] });
  }
  get page() {
    return this.wide ? [B.PAGE_H, B.PAGE_W] : [B.PAGE_W, B.PAGE_H];
  }
  get size() {
    return [this.page[0] * this.cols, this.page[1] * this.rows];
  }
  get paper() {
    return this.wide ? [792, 612] : [612, 792];
  }
  state() {
    return JSON.stringify([this.objs, this.cols, this.rows, this.wide]);
  }
  checkpoint() {
    this.done.push(this.state());
    if (this.done.length > 60) this.done.shift();
    this.undone.length = 0;
    this.changed?.();
  }
  undo(back = true) {
    const [a, b] = back ? [this.done, this.undone] : [this.undone, this.done];
    if (!a.length) return;
    b.push(this.state());
    [this.objs, this.cols, this.rows, this.wide] = JSON.parse(a.pop());
    this.changed?.();
  }
  to_json() {
    const { cols, rows, wide, objs, ruler } = this;
    return { retroui: "drafting", version: 1, cols, rows, wide, ruler: { ...ruler }, objects: objs };
  }
  static from_json(data) {
    if (data?.retroui !== "drafting") throw new Error("It is not a Drafting drawing.");
    const q = new Drawing();
    try {
      q.cols = Math.max(1, Math.min(MAX_COLS, Math.trunc(data.cols)));
      q.rows = Math.max(1, Math.min(MAX_ROWS, Math.trunc(data.rows)));
      q.wide = !!data.wide;
      q.ruler = new Ruler(data.ruler);
      q.objs = data.objects;
      for (const o of q.objs) draw_object(new Bits(4, 4), o); // anything missing shows up now
    } catch (e) {
      throw new Error(`The drawing is damaged (${e.message}).`);
    }
    return q;
  }
  // Pages of [Bits, x, y, w, h] for make_pdf, blank ones left out.
  printout(dpi = 288) {
    const s = dpi / 72, [pw, ph] = this.page, out = [];
    for (let r = 0; r < this.rows; r++) for (let c = 0; c < this.cols; c++) {
      const b = render(this.objs, pw * s, ph * s, s, c * pw, r * ph);
      if (b.count()) out.push([[b, this.wide ? 36 : 18, this.wide ? 18 : 36, pw, ph]]);
    }
    return out;
  }
}

// across: left, centers, right; down: tops, centers, bottoms
export function alignObjects(objs, across, down) {
  const [x0, y0, x1, y1] = union(objs);
  for (const o of objs) {
    const [a, b, c, e] = bounds(o);
    shift(o, { left: x0 - a, right: x1 - c, centers: (x0 + x1 - a - c) / 2 }[across] || 0, { tops: y0 - b, bottoms: y1 - e, centers: (y0 + y1 - b - e) / 2 }[down] || 0);
  }
}
