// One-bit pictures: the black-and-white graphics behind Easel and Drafting.
// A Bits holds one byte for each dot, 1 for black.  After retroui/bits.py.
import { round } from "./pyish.js";
import { CAIRO } from "./cairo.js";
import { deflate, fromBase64, inflate, joined, toBase64, wrapped } from "./zip.js";

// ---- patterns: 8 by 8, each eight row bytes --------------------------------
export const PATTERNS = ("FFFFFFFFFFFFFFFF DDFF77FFDDFF77FF DD77DD77DD77DD77 AA55AA55AA55AA55 " +
  "55FF55FF55FF55FF AAAAAAAAAAAAAAAA EEDDBB77EEDDBB77 8888888888888888 B130031BD8C00C8D 8010022001084004 " +
  "FF888888FF888888 FF808080FF080808 8000000000000000 8040200002040800 8244394482010101 F87422478F172271 " +
  "55A04040550A0404 2050888888880502 BF00BFBFB0B0B0B0 0000000000000000 8000080080000800 8800220088002200 " +
  "8822882288228822 AA00AA00AA00AA00 FF00FF00FF00FF00 1122448811224488 FF000000FF000000 0102040810204080 " +
  "AA00800088008000 FF80808080808080 081C22C180010204 881422418800AA00 40A00000040A0000 038448300C020101 " +
  "8080413E080814E3 102054AAFF020408 77898F8F7798F8F8 0008142A552A1408").split(" ").map((s) => Uint8Array.from(s.match(/../g), (b) => parseInt(b, 16)));
export const BLACK = PATTERNS[0], WHITE = PATTERNS[19], GRAY = PATTERNS[3];
export const every8 = (b) => new Uint8Array(8).fill(b);

// ---- shapes, as spans [y, x0, x1] with x1 exclusive --------------------------
export function rect_spans(x0, y0, x1, y1) {
  const out = [];
  if (x1 > x0) for (let y = y0; y < y1; y++) out.push([y, x0, x1]);
  return out;
}
export function oval_spans(x0, y0, x1, y1) {
  const w = x1 - x0, h = y1 - y0, out = [];
  if (w <= 0 || h <= 0) return out;
  for (let j = 0; j < h; j++) {
    const t = (2 * j + 1 - h) / h;
    let a = round(w / 2 - (w / 2) * Math.sqrt(Math.max(0, 1 - t * t)));
    if (2 * a >= w) a = Math.floor((w - 1) / 2);
    out.push([y0 + j, x0 + a, x1 - a]);
  }
  return out;
}
export function round_rect_spans(x0, y0, x1, y1, r) {
  const w = x1 - x0, h = y1 - y0, out = [];
  r = Math.trunc(Math.max(0, Math.min(r, Math.floor(w / 2), Math.floor(h / 2))));
  for (let j = 0; j < h; j++) {
    const k = Math.min(j, h - 1 - j), t = (r - k - 0.5) / r;
    const a = k < r ? round(r - r * Math.sqrt(Math.max(0, 1 - t * t))) : 0;
    if (w - 2 * a > 0) out.push([y0 + j, x0 + a, x1 - a]);
  }
  return out;
}
export function poly_spans(points) {
  const n = points.length, out = [], edges = [];
  if (n < 3) return out;
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < n; i++) {
    const a = points[i], b = points[(i + 1) % n];
    lo = Math.min(lo, a[1]);
    hi = Math.max(hi, a[1]);
    if (a[1] !== b[1]) edges.push(a[1] < b[1] ? [...a, ...b] : [...b, ...a]);
  }
  for (let y = Math.floor(lo); y <= Math.ceil(hi); y++) {
    const c = y + 0.5;
    const xs = edges.filter((e) => e[1] <= c && c < e[3]).map((e) => e[0] + ((c - e[1]) * (e[2] - e[0])) / (e[3] - e[1])).sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const a = Math.ceil(xs[i] - 0.5), b = Math.ceil(xs[i + 1] - 0.5);
      if (b > a) out.push([y, a, b]);
    }
  }
  return out;
}
export function line_points(x0, y0, x1, y1) {
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, out = [];
  let err = dx + dy;
  for (;;) {
    out.push([x0, y0]);
    if (x0 === x1 && y0 === y1) return out;
    const e2 = 2 * err;
    if (e2 >= dy) {
      err += dy;
      x0 += sx;
    }
    if (e2 <= dx) {
      err += dx;
      y0 += sy;
    }
  }
}
// A square pen `size` across; it hangs right of and below each point, or is centred on it.
export function stroke_spans(points, size = 1, closed = false, centred = false) {
  const off = centred ? -(size >> 1) : 0, pts = points.map(([x, y]) => [round(x), round(y)]), out = [];
  if (closed && pts.length > 1) pts.push(pts[0]);
  if (pts.length === 1) pts.push(pts[0]);
  for (let i = 0; i + 1 < pts.length; i++) {
    const rows = new Map();
    for (const [x, y] of line_points(...pts[i], ...pts[i + 1])) {
      const r = rows.get(y);
      if (!r) rows.set(y, [x, x]);
      else if (x < r[0]) r[0] = x;
      else if (x > r[1]) r[1] = x;
    }
    for (const [y, [a, b]] of rows) for (let k = 0; k < size; k++) out.push([y + off + k, a + off, b + off + size]);
  }
  return out;
}
export function arc_points(x0, y0, x1, y1, start, extent) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2, ry = (y1 - y0) / 2;
  const n = Math.max(8, Math.trunc((Math.abs(extent) / 360) * 4 * Math.sqrt(Math.max(1, Math.abs(rx) + Math.abs(ry)))) + 2);
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((start + (extent * i) / n) * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy - ry * Math.sin(a)];
  });
}
// A curve through the middles of a polygon's sides, its corners pulling.
export function smooth_points(p, closed = false, steps = 8) {
  if (p.length < 3) return [...p];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], out = [], n = p.length, trips = [];
  if (closed) p.forEach((q, i) => trips.push([mid(p.at(i - 1), q), q, mid(q, p[(i + 1) % n])]));
  else for (let i = 1; i < n - 1; i++) trips.push([i === 1 ? p[0] : mid(p[i - 1], p[i]), p[i], i === n - 2 ? p[n - 1] : mid(p[i], p[i + 1])]);
  for (const [a, c, b] of trips) for (let k = 0; k < steps; k++) {
    const t = k / steps;
    out.push([0, 1].map((i) => (1 - t) ** 2 * a[i] + 2 * t * (1 - t) * c[i] + t * t * b[i]));
  }
  if (!closed) out.push(p[n - 1]);
  return out;
}

// --------------------------------------------------------------------------
// The picture
// --------------------------------------------------------------------------
export class Bits {
  constructor(w, h, d = null) {
    this.w = Math.max(0, Math.trunc(w));
    this.h = Math.max(0, Math.trunc(h));
    this.d = d || new Uint8Array(this.w * this.h);
  }
  static solid(w, h) {
    const b = new Bits(w, h);
    b.d.fill(1);
    return b;
  }
  static art(lines, ink = "K#") {
    const b = new Bits(Math.max(...lines.map((l) => l.length)), lines.length);
    lines.forEach((l, y) => [...l].forEach((c, x) => ink.includes(c) && (b.d[y * b.w + x] = 1)));
    return b;
  }
  copy() {
    return new Bits(this.w, this.h, this.d.slice());
  }
  equals(o) {
    return this.w === o.w && this.h === o.h && this.d.every((v, i) => v === o.d[i]);
  }
  get(x, y) {
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0;
  }
  set(x, y, on = 1) {
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = on ? 1 : 0;
  }
  count() {
    let n = 0;
    for (const v of this.d) n += v;
    return n;
  }
  // [x0, y0, x1, y1] around the black, ends exclusive, or null
  bbox() {
    const { w, h, d } = this;
    let x0 = w, y0 = -1, x1 = 0, y1 = 0;
    for (let y = 0; y < h; y++) {
      const r = y * w, a = d.subarray(r, r + w), i = a.indexOf(1);
      if (i < 0) continue;
      if (y0 < 0) y0 = y;
      y1 = y + 1;
      x0 = Math.min(x0, i);
      x1 = Math.max(x1, a.lastIndexOf(1) + 1);
    }
    return y0 < 0 ? null : [x0, y0, x1, y1];
  }

  // ---- filling
  // A picture of the same size, black in `spans`.
  mask(spans) {
    const m = new Bits(this.w, this.h);
    for (const [y, a, b] of spans) if (y >= 0 && y < this.h && b > 0) m.d.fill(1, y * this.w + Math.min(this.w, Math.max(0, a)), y * this.w + Math.min(this.w, b));
    return m;
  }
  // Paint `pattern` through spans or a mask.  mode: "copy" covers, "or" adds only black, "xor" flips.
  fill(where, pattern = BLACK, mode = "copy", { origin = [0, 0], scale = 1 } = {}) {
    const { w, h, d } = this, ox = origin[0], oy = origin[1];
    const run = (y, a, b, m) => {
      const byte = pattern[(((Math.floor((y - oy) / scale) % 8) + 8) % 8)], r = y * w;
      if (!m && mode === "copy" && (byte === 0 || byte === 255)) {
        d.fill(byte & 1, r + a, r + b);
        return;
      }
      if (byte === 0 && mode !== "copy") return;
      for (let x = a; x < b; x++) {
        if (m && !m[r + x]) continue;
        const v = byte === 255 ? 1 : (byte >> (7 - ((((scale === 1 ? x - ox : Math.floor((x - ox) / scale)) % 8) + 8) % 8))) & 1;
        if (mode === "copy") d[r + x] = v;
        else if (mode === "or") d[r + x] |= v;
        else d[r + x] ^= v;
      }
    };
    if (mode === "xor" && !(where instanceof Bits)) where = this.mask(where);
    if (where instanceof Bits) {
      for (let y = 0; y < h; y++) {
        const row = where.d.subarray(y * w, y * w + w), a = row.indexOf(1);
        if (a >= 0) run(y, a, row.lastIndexOf(1) + 1, where.d);
      }
    } else for (const [y, a, b] of where) if (y >= 0 && y < h && b > 0 && a < w) run(y, Math.max(0, a), Math.min(w, b));
    return this;
  }
  box(x0, y0, x1, y1, pattern = BLACK, mode = "copy") {
    return this.fill(rect_spans(x0, y0, x1, y1), pattern, mode);
  }

  // ---- moving pictures about
  // mode: copy, or, xor, clear.  With `mask` (the same size as src) only its dots are touched.
  blit(src, x, y, mode = "copy", mask = null) {
    const a = Math.max(0, -x), b = Math.min(src.w, this.w - x);
    if (b <= a) return this;
    for (let j = Math.max(0, -y); j < Math.min(src.h, this.h - y); j++) {
      const s = j * src.w, t = (y + j) * this.w + x;
      if (mode === "copy" && !mask) this.d.set(src.d.subarray(s + a, s + b), t + a);
      else for (let i = a; i < b; i++) {
        const v = src.d[s + i];
        if (mode === "or") this.d[t + i] |= v;
        else if (mode === "xor") this.d[t + i] ^= v;
        else if (mode === "clear") v && (this.d[t + i] = 0);
        else if (mask.d[s + i]) this.d[t + i] = v;
      }
    }
    return this;
  }
  crop(x0, y0, x1, y1) {
    return new Bits(x1 - x0, y1 - y0).blit(this, -x0, -y0);
  }
  // Every dot from f(x, y) of the old picture.
  #made(w, h, f) {
    const b = new Bits(w, h);
    for (let y = 0, i = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) b.d[i++] = f(x, y);
    return b;
  }
  // Combine with another picture of the same size, dot by dot.
  with(o, f) {
    const b = new Bits(this.w, this.h);
    for (let i = 0; i < b.d.length; i++) b.d[i] = f(this.d[i], o.d[i]);
    return b;
  }
  and(o) {
    return this.with(o, (a, b) => a & b);
  }
  minus(o) {
    return this.with(o, (a, b) => a & ~b & 1);
  }
  inverted() {
    return new Bits(this.w, this.h, this.d.map((v) => v ^ 1));
  }
  flipped_h() {
    return this.#made(this.w, this.h, (x, y) => this.d[y * this.w + this.w - 1 - x]);
  }
  flipped_v() {
    return this.#made(this.w, this.h, (x, y) => this.d[(this.h - 1 - y) * this.w + x]);
  }
  rotated(left = true) {
    const { w, h, d } = this;
    return this.#made(h, w, left ? (x, y) => d[x * w + w - 1 - y] : (x, y) => d[(h - 1 - x) * w + y]);
  }
  scaled(w, h) {
    w = Math.max(1, Math.trunc(w));
    h = Math.max(1, Math.trunc(h));
    return this.#made(w, h, (x, y) => this.d[Math.floor((y * this.h) / h) * this.w + Math.floor((x * this.w) / w)]);
  }
  // Every black dot spread to its eight neighbours.
  grown() {
    const { w, h, d } = this, b = new Bits(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[y * w + x])
      for (let j = Math.max(0, y - 1); j <= Math.min(h - 1, y + 1); j++) b.d.fill(1, j * w + Math.max(0, x - 1), j * w + Math.min(w, x + 2));
    return b;
  }
  // Only the black dots whose four neighbours are black too.
  eroded() {
    const { w, h, d } = this, b = new Bits(w, h);
    for (let y = 1; y < h - 1; y++) for (let x = 1, i = y * w + 1; x < w - 1; x++, i++) b.d[i] = d[i] & d[i - 1] & d[i + 1] & d[i - w] & d[i + w];
    return b;
  }
  traced(shadow = false) {
    const g = this.grown(), out = g.minus(this);
    return shadow ? out.with(new Bits(this.w, this.h).blit(g, 1, 1, "or").minus(this), (a, b) => a | b) : out;
  }

  // ---- regions
  // The mask of everything joined to the seed dots along dots where ok(i).
  spread(seeds, ok) {
    const { w, h } = this, m = new Bits(w, h), stack = [];
    for (const i of seeds) if (ok(i) && !m.d[i]) {
      m.d[i] = 1;
      stack.push(i);
    }
    while (stack.length) {
      const i = stack.pop(), x = i % w;
      if (x > 0 && !m.d[i - 1] && ok(i - 1)) (m.d[i - 1] = 1), stack.push(i - 1);
      if (x < w - 1 && !m.d[i + 1] && ok(i + 1)) (m.d[i + 1] = 1), stack.push(i + 1);
      if (i >= w && !m.d[i - w] && ok(i - w)) (m.d[i - w] = 1), stack.push(i - w);
      if (i < w * (h - 1) && !m.d[i + w] && ok(i + w)) (m.d[i + w] = 1), stack.push(i + w);
    }
    return m;
  }
  flood(x, y) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return new Bits(this.w, this.h);
    const want = this.get(x, y);
    return this.spread([y * this.w + x], (i) => this.d[i] === want);
  }
  // What a loop drawn through `points` catches: the loop pulled tight around the
  // black inside it, walled-in white included.  A mask, or null.
  lasso(points) {
    const { w, h, d } = this, inside = this.mask([...poly_spans(points), ...stroke_spans(points, 1, true)]);
    const seeds = [];
    for (let i = 0; i < d.length; i++) {
      const x = i % w;
      if (!inside.d[i] || x === 0 || x === w - 1 || i < w || i >= w * (h - 1)) seeds.push(i);
    }
    const out = this.spread(seeds, (i) => !inside.d[i] || !d[i]), m = inside.minus(out);
    return m.count() ? m : null;
  }

  // ---- out to the world
  to_bytes() {
    const n = (this.w + 7) >> 3, out = new Uint8Array(n * this.h);
    for (let y = 0, i = 0; y < this.h; y++) for (let x = 0; x < this.w; x++, i++) if (this.d[i]) out[y * n + (x >> 3)] |= 0x80 >> (x & 7);
    return out;
  }
  static from_bytes(w, h, data) {
    const b = new Bits(w, h), n = (w + 7) >> 3;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++) b.d[i++] = (data[y * n + (x >> 3)] >> (7 - (x & 7))) & 1;
    return b;
  }
  to_json() {
    return { w: this.w, h: this.h, z: toBase64(wrapped(this.to_bytes())) };
  }
  static from_json({ w, h, z }) {
    if (!(w >= 0 && w <= 20000 && h >= 0 && h <= 20000)) throw new Error("The picture's size is out of range.");
    const data = inflate(fromBase64(z));
    if (data.length !== ((w + 7) >> 3) * h) throw new Error("The picture is damaged.");
    return Bits.from_bytes(w, h, data);
  }
  // A <canvas>; dots outside `mask` are see-through, `under` shows through in pale grey.
  canvas({ mask = null, under = null, ink = 0xff000000, paper = 0xffffffff, into = null } = {}) {
    const c = into || document.createElement("canvas");
    if (c.width !== this.w || c.height !== this.h) {
      c.width = Math.max(1, this.w);
      c.height = Math.max(1, this.h);
    }
    const im = new ImageData(Math.max(1, this.w), Math.max(1, this.h)), px = new Uint32Array(im.data.buffer), d = this.d;
    for (let i = 0; i < d.length; i++) px[i] = mask && !mask.d[i] ? 0 : d[i] ? ink : under && under.d[i] ? 0xffb4b4b4 : paper;
    c.getContext("2d").putImageData(im, 0, 0);
    return c;
  }
  rows() {
    return Array.from({ length: this.h }, (_, y) => Array.from(this.d.subarray(y * this.w, y * this.w + this.w), (v) => (v ? "K" : ".")).join(""));
  }
}

// Draw a picture on a Painter, each dot `zoom` across.
const held = document.createElement("canvas");
export function show(p, bits, x = 0, y = 0, zoom = 1, { grid = false, under = null } = {}) {
  const g = p.ctx, w = bits.w * zoom, h = bits.h * zoom;
  g.imageSmoothingEnabled = false;
  g.drawImage(bits.canvas({ under, into: held }), x, y, w, h);
  if (grid && zoom > 2) {
    g.fillStyle = "#ffffff";
    for (let i = 1; i <= bits.w; i++) g.fillRect(x + i * zoom - 1, y, 1, h);
    for (let j = 1; j <= bits.h; j++) g.fillRect(x, y + j * zoom - 1, w, 1);
  }
}

// --------------------------------------------------------------------------
// Greys to dots
// --------------------------------------------------------------------------
export class GreyPicture {
  constructor(w, h, data) {
    Object.assign(this, { w, h, data });
  }
  // From an image or canvas, laid on white.
  static of(im, limit = 1200) {
    const iw = im.naturalWidth || im.width || 300, ih = im.naturalHeight || im.height || 300, k = Math.min(1, limit / Math.max(iw, ih));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(iw * k));
    c.height = Math.max(1, Math.round(ih * k));
    const g = c.getContext("2d");
    g.fillStyle = "#fff";
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(im, 0, 0, c.width, c.height);
    const px = g.getImageData(0, 0, c.width, c.height).data, out = new Uint8Array(c.width * c.height);
    for (let i = 0; i < out.length; i++) out[i] = (px[i * 4] * 77 + px[i * 4 + 1] * 150 + px[i * 4 + 2] * 29) >> 8;
    return new GreyPicture(c.width, c.height, out);
  }
  resized(w, h) {
    w = Math.max(1, Math.trunc(w));
    h = Math.max(1, Math.trunc(h));
    const out = new Uint8Array(w * h);
    for (let j = 0; j < h; j++) {
      const y0 = Math.floor((j * this.h) / h), y1 = Math.max(y0 + 1, Math.floor(((j + 1) * this.h) / h));
      for (let i = 0; i < w; i++) {
        const x0 = Math.floor((i * this.w) / w), x1 = Math.max(x0 + 1, Math.floor(((i + 1) * this.w) / w));
        let s = 0;
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) s += this.data[y * this.w + x];
        out[j * w + i] = s / ((x1 - x0) * (y1 - y0));
      }
    }
    return new GreyPicture(w, h, out);
  }
  is_two_tone() {
    return this.data.every((v) => v === 0 || v === 255);
  }
  // method: "dither" (Atkinson's), "halftone" or "line"; the others run from -100 to 100
  to_bits(method = "dither", brightness = 0, contrast = 0) {
    const k = contrast <= 0 ? (100 + contrast) / 100 : 1 + contrast / 25, { w, h } = this, b = new Bits(w, h);
    const lut = Array.from({ length: 256 }, (_, v) => Math.max(0, Math.min(255, Math.trunc((v - 128) * k + 128 + brightness * 1.28))));
    if (method === "dither") {
      const f = Float32Array.from(this.data, (v) => lut[v]);
      for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
        const on = f[i] < 128, e = (on ? f[i] : f[i] - 255) / 8;
        b.d[i] = on ? 1 : 0;
        if (x + 1 < w) f[i + 1] += e;
        if (x + 2 < w) f[i + 2] += e;
        if (x > 0) f[i + w - 1] += e;
        f[i + w] += e;
        if (x + 1 < w) f[i + w + 1] += e;
        f[i + 2 * w] += e;
      }
      return b;
    }
    const m = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) b.d[i] = lut[this.data[i]] < (method === "halftone" ? m[(y & 3) * 4 + (x & 3)] * 16 + 8 : 128) ? 1 : 0;
    return b;
  }
}

// --------------------------------------------------------------------------
// MacPaint documents: a 512-byte header with 38 patterns, then 720 PackBits rows
// --------------------------------------------------------------------------
export const PAGE_W = 576, PAGE_H = 720;

function pack_bits(data) {
  const out = [], n = data.length;
  for (let i = 0; i < n; ) {
    let j = i + 1;
    while (j < n && data[j] === data[i] && j - i < 128) j++;
    if (j - i >= 3) {
      out.push(257 - (j - i), data[i]);
      i = j;
      continue;
    }
    j = i;
    while (j < n && j - i < 128 && !(j + 2 < n && data[j] === data[j + 1] && data[j] === data[j + 2])) j++;
    out.push(j - i - 1, ...data.subarray(i, j));
    i = j;
  }
  return out;
}
function unpack_bits(data, size) {
  const out = new Uint8Array(size);
  let n = 0, i = 0;
  while (n < size && i < data.length) {
    const c = data[i++];
    if (c < 128) {
      for (let k = 0; k <= c; k++) out[n++] = data[i++];
    } else if (c > 128) {
      out.fill(data[i++], n, n + 257 - c);
      n += 257 - c;
    }
  }
  if (n < size) throw new Error("The document is cut short.");
  return out;
}
const tag = (data) => String.fromCharCode(...data.subarray(65, 69));
export const is_macpaint = (data) => tag(data) === "PNTG" || (data.length > 512 && !data[0] && !data[1] && !data[2] && data[3] < 4);
export function write_macpaint(page, patterns = PATTERNS) {
  const head = new Uint8Array(512), data = page.crop(0, 0, PAGE_W, PAGE_H).to_bytes(), n = PAGE_W / 8;
  head[3] = 2;
  patterns.slice(0, 38).forEach((p, i) => head.set(p, 4 + i * 8));
  return joined([head, ...Array.from({ length: PAGE_H }, (_, i) => pack_bits(data.subarray(i * n, (i + 1) * n)))]);
}
export function read_macpaint(data) {
  if (tag(data) === "PNTG") data = data.subarray(128); // with a MacBinary header
  if (data.length <= 512) throw new Error("It is not a MacPaint document.");
  const patterns = data[3] ? Array.from({ length: 38 }, (_, i) => data.slice(4 + i * 8, 12 + i * 8)) : null;
  return { page: Bits.from_bytes(PAGE_W, PAGE_H, unpack_bits(data.subarray(512), (PAGE_W / 8) * PAGE_H)), patterns };
}

// PDF bytes.  Each page is a list of [Bits, x, y, width, height] in points.
export async function make_pdf(pages, paper = [612, 792]) {
  const objs = [["<< /Type /Catalog /Pages 2 0 R >>"], []], kids = [];
  for (const items of pages) {
    const names = [], ops = [];
    for (const [i, [b, x, y, w, h]] of items.entries()) {
      const data = await deflate(b.inverted().to_bytes());
      objs.push([`<< /Type /XObject /Subtype /Image /Width ${b.w} /Height ${b.h} /ColorSpace /DeviceGray /BitsPerComponent 1 /Filter /FlateDecode /Length ${data.length} >>\nstream\n`, data, "\nendstream"]);
      names.push(`/P${i} ${objs.length} 0 R`);
      ops.push(`q ${w} 0 0 ${h} ${x} ${paper[1] - y - h} cm /P${i} Do Q`);
    }
    const body = ops.join("\n");
    objs.push([`<< /Length ${body.length} >>\nstream\n${body}\nendstream`]);
    objs.push([`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${paper}] /Contents ${objs.length} 0 R /Resources << /XObject << ${names.join(" ")} >> >> >>`.replace(/\[0 0 (\d+),(\d+)\]/, "[0 0 $1 $2]")]);
    kids.push(`${objs.length} 0 R`);
  }
  objs[1] = [`<< /Type /Pages /Count ${kids.length} /Kids [${kids.join(" ")}] >>`];
  return pdfFile(objs);
}
// A PDF of its objects: lists of text and bytes, the catalogue first.
export function pdfFile(objs) {
  const parts = ["%PDF-1.4\n"], at = [];
  let n = 9;
  const put = (p) => {
    parts.push(p);
    n += p.length;
  };
  objs.forEach((o, i) => {
    at.push(n);
    put(`${i + 1} 0 obj\n`);
    o.forEach(put);
    put("\nendobj\n");
  });
  const start = n;
  put(`xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + at.map((a) => String(a).padStart(10, "0") + " 00000 n \n").join(""));
  put(`trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`);
  return joined(parts);
}

// Twice the dots, with stepped diagonals filled in (Scale2x).
export function smoothed(b) {
  const out = new Bits(b.w * 2, b.h * 2), W = out.w;
  for (let y = 0, i = 0; y < b.h; y++) for (let x = 0; x < b.w; x++, i++) {
    const e = b.d[i], u = b.get(x, y - 1), n = b.get(x, y + 1), l = b.get(x - 1, y), r = b.get(x + 1, y), o = 2 * y * W + 2 * x;
    out.d[o] = u === l && u !== r && l !== n ? u : e;
    out.d[o + 1] = u === r && u !== l && r !== n ? u : e;
    out.d[o + W] = n === l && n !== r && l !== u ? n : e;
    out.d[o + W + 1] = n === r && n !== l && r !== u ? n : e;
  }
  return out;
}

// --------------------------------------------------------------------------
// Letters
// --------------------------------------------------------------------------
// the classic font names, and what stands in for them on today's machines
export const FONTS = {
  Chicago: ["ChicagoFLF", "Chicago", "Krungthep", "Silom", "DejaVu Sans Bold", "Arial Black", "sans-serif"],
  Geneva: ["Geneva", "Verdana", "DejaVu Sans", "Arial", "sans-serif"],
  "New York": ["New York", "Charter", "Times New Roman", "Liberation Serif", "DejaVu Serif", "serif"],
  Monaco: ["Monaco", "Menlo", "Consolas", "DejaVu Sans Mono", "Courier New", "monospace"],
  Venice: ["Apple Chancery", "Snell Roundhand", "URW Chancery L", "Monotype Corsiva", "cursive"],
  London: ["Luminari", "Old English Text MT", "UnifrakturMaguntia", "Papyrus", "fantasy"],
  Athens: ["American Typewriter", "Rockwell", "DejaVu Serif Bold", "Courier New", "serif"],
  "San Francisco": ["Marker Felt", "Party LET", "Jokerman", "Comic Sans MS", "cursive"],
  Toronto: ["Georgia", "Palatino", "DejaVu Serif", "serif"],
  Seattle: ["Trebuchet MS", "Tahoma", "Helvetica Neue", "DejaVu Sans", "sans-serif"],
  "Los Angeles": ["Bradley Hand", "Noteworthy", "Chalkboard", "Segoe Script", "Comic Sans MS", "cursive"],
  Cairo: [], // pictures
};
export const cssFamily = (name) => (FONTS[name]?.length ? FONTS[name] : [name, "sans-serif"]).map((f) => (/^(serif|sans-serif|monospace|cursive|fantasy)$/.test(f) ? f : `"${f}"`)).join(", ");
export const FONT_SIZES = [9, 10, 12, 14, 18, 24, 36, 48, 72];
export const STYLES = ["bold", "italic", "underline", "outline", "shadow"];

const pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true });

class Face {
  constructor(name, size) {
    Object.assign(this, { name, size, cache: new Map(), pad: Math.max(3, size >> 2) });
    if (name === "Cairo") {
      this.ascent = Math.max(1, round((16 * size) / 18));
      this.descent = Math.max(1, round((3 * size) / 18));
    } else {
      this.css = `${size}px ${cssFamily(name)}`;
      pen.font = this.css;
      const m = pen.measureText("Mg");
      this.ascent = Math.ceil(m.fontBoundingBoxAscent ?? size);
      this.descent = Math.max(1, Math.ceil(m.fontBoundingBoxDescent ?? size / 4));
    }
    this.height = this.ascent + this.descent;
  }
  // [Bits with `pad` dots of margin each side, advance]
  glyph(ch) {
    let g = this.cache.get(ch);
    if (!g) this.cache.set(ch, (g = this.#make(ch)));
    return g;
  }
  #blank(adv) {
    return new Bits(Math.max(1, adv) + 2 * this.pad, this.height);
  }
  #make(ch) {
    const { size, pad } = this;
    if (this.name === "Cairo") {
      if (ch === " " || ch === "\u00a0") return [this.#blank(round(size / 3)), round(size / 3)];
      const k = size / 18;
      let b;
      if (CAIRO[ch]) {
        b = Bits.art(CAIRO[ch].split(" "));
        if (k !== 1) b = b.scaled(Math.max(1, round(b.w * k)), Math.max(1, round(b.h * k)));
      } else {
        const n = Math.max(3, size >> 1);
        b = Bits.solid(n, n).box(1, 1, n - 1, n - 1, WHITE);
      }
      const adv = b.w + Math.max(1, round(2 * k));
      return [this.#blank(adv).blit(b, pad + 1, this.ascent - b.h, "or"), adv];
    }
    pen.font = this.css;
    let adv = round(pen.measureText(ch).width);
    const b = this.#blank(adv);
    let best = null, least = Infinity;
    // small letters: try a few fractions of a dot sideways and keep the sharpest
    for (const shift of this.height < 24 ? [0, 0.25, 0.5, -0.25] : [0]) {
      if (pen.canvas.width < b.w || pen.canvas.height < b.h) {
        pen.canvas.width = Math.max(pen.canvas.width, b.w);
        pen.canvas.height = Math.max(pen.canvas.height, b.h);
      }
      pen.clearRect(0, 0, b.w, b.h);
      pen.font = this.css;
      pen.textBaseline = "alphabetic";
      pen.fillStyle = "#000";
      pen.fillText(ch, pad + shift, this.ascent);
      const px = pen.getImageData(0, 0, b.w, b.h).data;
      let grey = 0;
      for (let i = 3; i < px.length; i += 4) grey += Math.min(px[i], 255 - px[i]);
      if (grey < least * 0.9 || !best) (best = px), (least = grey);
    }
    for (let i = 0; i < b.d.length; i++) b.d[i] = best[i * 4 + 3] > 105 ? 1 : 0;
    if (this.height < 24 && /[\p{L}\p{N}]/u.test(ch)) {
      const box = b.bbox(); // never touching the next letter
      if (box) adv = Math.max(adv, box[2] - pad + 1);
    }
    return [b, adv];
  }
}
const faces = new Map();
export function face(name, size) {
  size = Math.max(4, Math.trunc(size));
  const key = name + "|" + size;
  if (!faces.has(key)) faces.set(key, new Face(name, size));
  return faces.get(key);
}

const thicker = (style, size) => (style.has("bold") ? Math.max(1, Math.trunc(size / 24)) : 0) + (style.has("outline") || style.has("shadow") ? 1 : 0) + (style.has("shadow") ? 1 : 0);

// One line of text: {ink, body, margin}.  `body` also covers the white insides of
// outlined letters.  extra(i) adds space after character i.
export function draw_line(text, font, size, style = new Set(), extra = null) {
  const f = face(font, size), more = thicker(style, size), slant = style.has("italic") ? f.height >> 2 : 0, margin = f.pad + 2, chars = [...text];
  const w = chars.reduce((n, c, i) => n + f.glyph(c)[1] + more + (extra ? extra(i) : 0), 0);
  let ink = new Bits(w + 2 * margin + slant + 4, f.height + 4), x = 2;
  chars.forEach((c, i) => {
    const [g, adv] = f.glyph(c);
    ink.blit(g, x, 1, "or");
    x += adv + more + (extra ? extra(i) : 0);
  });
  if (style.has("bold")) for (let n = Math.max(1, Math.trunc(size / 24)); n; n--) for (let i = ink.d.length - 1; i > 0; i--) if (i % ink.w) ink.d[i] |= ink.d[i - 1];
  if (slant) {
    const t = new Bits(ink.w, ink.h);
    for (let y = 0; y < ink.h; y++) t.blit(ink.crop(0, y, ink.w, y + 1), y <= f.ascent ? Math.max(0, f.ascent + 1 - y) >> 2 : 0, y);
    ink = t;
  }
  if (style.has("underline") && w) {
    const y = Math.min(ink.h - 1, f.ascent + 2 + Math.trunc(size / 24));
    for (let k = 0; k < Math.max(1, Math.trunc(size / 18)); k++) ink.fill([[y + k, margin, margin + w]]);
  }
  if (style.has("outline") || style.has("shadow")) {
    let body = ink.grown(), out = body.minus(ink);
    if (style.has("shadow")) {
      const sh = new Bits(ink.w, ink.h);
      for (let k = 1; k <= 1 + (style.has("outline") ? 1 : 0) + Math.trunc(size / 36); k++) sh.blit(body, k, k, "or");
      out = out.with(sh.minus(body), (a, b) => a | b);
      body = body.with(sh, (a, b) => a | b);
    }
    return { ink: out, body, margin };
  }
  return { ink, body: ink, margin };
}

// Text broken into lines.  width: wrap at that many dots (null: only at returns).
export class TextLayout {
  constructor(text, font = "Geneva", size = 12, style = [], align = "left", width = null, spacing = 1) {
    this.text = [...text];
    this.style = new Set(style);
    Object.assign(this, { font, size: Math.trunc(size), align, spacing, wrap: width });
    const f = face(font, size);
    this.ascent = f.ascent;
    this.line_height = Math.max(1, round(f.height * spacing));
    this.more = thicker(this.style, this.size);
    this.adv = this.text.map((c) => (c === "\n" ? 0 : f.glyph(c)[1] + this.more));
    this.lines = this.#break();
    this.width = width ?? Math.max(1, ...this.lines.map(([a, b]) => this.#sum(a, b)));
    this.height = this.line_height * this.lines.length;
  }
  #sum(a, b) {
    let n = 0;
    for (let i = a; i < b; i++) n += this.adv[i];
    return n;
  }
  #break() {
    const out = [], n = this.text.length;
    let start = 0, x = 0, space = null;
    for (let i = 0; i < n; i++) {
      const c = this.text[i];
      if (c === "\n") {
        out.push([start, i, true]);
        start = i + 1;
        x = 0;
        space = null;
        continue;
      }
      x += this.adv[i];
      if (this.wrap !== null && x > this.wrap && i > start && c !== " ") {
        const cut = space ?? i - 1;
        out.push([start, cut + 1, false]);
        start = cut + 1;
        x = this.#sum(start, i + 1);
        space = null;
      }
      if (c === " ") space = i;
    }
    out.push([start, n, true]);
    return out;
  }
  #place(k) {
    const [a, b, hard] = this.lines[k];
    let end = b;
    if (!hard) while (end > a && this.text[end - 1] === " ") end--;
    const w = this.#sum(a, end);
    if (this.align === "center") return [Math.floor((this.width - w) / 2), null];
    if (this.align === "right") return [this.width - w, null];
    if (this.align === "full" && !hard && this.wrap !== null) {
      const gaps = [];
      for (let i = a; i < end; i++) if (this.text[i] === " ") gaps.push(i - a);
      const slack = this.width - w;
      if (gaps.length && slack > 0) {
        const each = Math.floor(slack / gaps.length), left = slack % gaps.length, add = new Map(gaps.map((g, n) => [g, each + (n < left ? 1 : 0)]));
        return [0, (i) => add.get(i) || 0];
      }
    }
    return [0, null];
  }
  line_of(i) {
    const last = this.lines.length - 1, k = this.lines.findIndex(([, b, hard], n) => i <= b && (hard || i < b || n === last));
    return k < 0 ? last : k;
  }
  caret(i) {
    const k = this.line_of(i), a = this.lines[k][0];
    let [x, extra] = this.#place(k);
    for (let j = a; j < i; j++) x += this.adv[j] + (extra ? extra(j - a) : 0);
    return [x, k * this.line_height, this.line_height];
  }
  index_at(x, y) {
    const k = Math.max(0, Math.min(this.lines.length - 1, Math.floor(y / this.line_height))), [a, b, hard] = this.lines[k];
    let [at, extra] = this.#place(k);
    const end = hard ? b : Math.max(a, b - 1);
    for (let j = a; j < end; j++) {
      const w = this.adv[j] + (extra ? extra(j - a) : 0);
      if (x < at + w / 2) return j;
      at += w;
    }
    return end;
  }
  // `scale` redraws the letters at another size but keeps the line breaks.
  draw(target, x, y, scale = 1, opaque = true) {
    const size = Math.max(4, round(this.size * scale));
    this.lines.forEach(([a, b], k) => {
      const t = this.text.slice(a, b).join("");
      if (!t.trim() && !this.style.has("underline")) return;
      const [at, extra] = this.#place(k);
      let line;
      if (scale === 1) line = draw_line(t, this.font, size, this.style, extra);
      else {
        const f = face(this.font, size), more = thicker(this.style, size), fix = [];
        let err = 0;
        [...t].forEach((c, i) => {
          err += (this.adv[a + i] + (extra ? extra(i) : 0)) * scale - f.glyph(c)[1] - more;
          const d = round(err);
          err -= d;
          fix.push(d);
        });
        line = draw_line(t, this.font, size, this.style, (i) => fix[i]);
      }
      const px = round(x + at * scale) - line.margin, py = round(y + k * this.line_height * scale) - 1;
      if (opaque && line.body !== line.ink) target.blit(line.body, px, py, "clear");
      target.blit(line.ink, px, py, "or");
    });
  }
}
export const write = (b, text, x, y, size = 10, font = "Geneva", style = []) => new TextLayout(text, font, size, style).draw(b, x, y);
