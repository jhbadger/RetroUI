// Printing in the manner of the penny sheets: shapes with a black outline and hatched shadows, each
// with a name, so that it can be coloured by hand.  A drawing is a list of such shapes and knows
// nothing of the browser; print() at the end puts it on a canvas.

// ---- lines -----------------------------------------------------------------------------------------
const n1 = (v) => Math.round(v * 10) / 10;
// A curve through points [x, y]; a point [x, y, 1] is a corner.
export function curve(pts, closed = true) {
  const n = pts.length, at = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  const pull = (i) => (at(i)[2] ? [0, 0] : [(at(i + 1)[0] - at(i - 1)[0]) / 6, (at(i + 1)[1] - at(i - 1)[1]) / 6]);
  let d = `M${n1(pts[0][0])} ${n1(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = at(i), b = at(i + 1), p = pull(i), q = pull(i + 1);
    d += `C${n1(a[0] + p[0])} ${n1(a[1] + p[1])} ${n1(b[0] - q[0])} ${n1(b[1] - q[1])} ${n1(b[0])} ${n1(b[1])}`;
  }
  return d + (closed ? "Z" : "");
}
export const poly = (pts, closed = true) => "M" + pts.map((p) => `${n1(p[0])} ${n1(p[1])}`).join("L") + (closed ? "Z" : "");
export const box = (x, y, w, h) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
export function oval(x, y, rx, ry = rx) {
  const k = 0.5523, a = rx * k, b = ry * k;
  return `M${n1(x - rx)} ${n1(y)}C${n1(x - rx)} ${n1(y - b)} ${n1(x - a)} ${n1(y - ry)} ${n1(x)} ${n1(y - ry)}C${n1(x + a)} ${n1(y - ry)} ${n1(x + rx)} ${n1(y - b)} ${n1(x + rx)} ${n1(y)}` +
    `C${n1(x + rx)} ${n1(y + b)} ${n1(x + a)} ${n1(y + ry)} ${n1(x)} ${n1(y + ry)}C${n1(x - a)} ${n1(y + ry)} ${n1(x - rx)} ${n1(y + b)} ${n1(x - rx)} ${n1(y)}Z`;
}
// A band along points, `ws` its half-widths at each: limbs, branches, blades.
export function band(pts, ws, soft = true) {
  const l = [], r = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1, w = ws[i];
    l.push([p[0] - (dy / m) * w, p[1] + (dx / m) * w]);
    r.push([p[0] + (dy / m) * w, p[1] - (dx / m) * w]);
  });
  const all = [...l, ...r.reverse()];
  if (soft) for (const i of [0, l.length - 1, l.length, all.length - 1]) all[i][2] = 1;
  return soft ? curve(all) : poly(all);
}
// Numbers that look like chance but are the same every time.
export function chance(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}
// The scalloped outline of leaves, clouds and smoke.
export function puffs(x, y, rx, ry, n, r, depth = 0.16) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, k = 0.92 + r() * 0.16;
    pts.push([x + Math.cos(a) * rx * (1 - depth), y + Math.sin(a) * ry * (1 - depth), 1]);
    for (const t of [0.35, 1, 1.65]) {
      const c = a + (Math.PI / n) * t, out = t === 1 ? 1.06 * k : k;
      pts.push([x + Math.cos(c) * rx * out, y + Math.sin(c) * ry * out]);
    }
  }
  return curve(pts);
}

// ---- a drawing -------------------------------------------------------------------------------------
// shape(name, path, colour, how): a part to colour.  In `how`, shade is where the hatched shadow falls
// (l, r, b, t or none), deep how wide it is, tone the spacing of hatching all over, w the outline.
export class Drawing {
  constructor() {
    this.items = [];
  }
  shape(id, d, color, how = {}) {
    this.items.push({ id, d, color, shade: "r", w: 1.6, ...how });
    return this;
  }
  line(d, w = 1.1, how = {}) {
    this.items.push({ d, w, ...how });
    return this;
  }
  // Another drawing, moved: x + sx * its x, and so on.
  add(other, x = 0, y = 0, sx = 1, sy = sx) {
    for (const it of other.items) this.items.push({ ...it, d: moved(it.d, x, y, sx, sy), w: it.w * Math.abs(sy), shade: sx < 0 && it.shade === "r" ? "l" : sx < 0 && it.shade === "l" ? "r" : it.shade });
    return this;
  }
  get parts() { // name -> the shop's colour
    const out = {};
    for (const it of this.items) if (it.id && !(it.id in out)) out[it.id] = it.color;
    return out;
  }
}
const moved = (d, x, y, sx, sy) => {
  let odd = false;
  return d.replace(/-?\d+(\.\d+)?/g, (v) => ((odd = !odd) ? n1(x + sx * v) : n1(y + sy * v)));
};
export function bounds(d) {
  const v = d.match(/-?\d+(\.\d+)?/g).map(Number);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let i = 0; i < v.length; i += 2) {
    x0 = Math.min(x0, v[i]);
    x1 = Math.max(x1, v[i]);
    y0 = Math.min(y0, v[i + 1]);
    y1 = Math.max(y1, v[i + 1]);
  }
  return [x0, y0, x1, y1];
}

// ---- colours ---------------------------------------------------------------------------------------
// The paint-box, with Stevenson's three first.  Twopence coloured used little else.
export const PAINTS = { crimson: ["Crimson Lake", "#c2203f"], blue: ["Prussian Blue", "#1f4a86"], gamboge: ["Gamboge", "#efb21e"], vermilion: ["Vermilion", "#dd4a26"], umber: ["Burnt Umber", "#7a4526"], sepia: ["Sepia", "#4a3a30"],
  green: ["Sap Green", "#5b8a34"], bottle: ["Bottle Green", "#1f5c46"], purple: ["Titian Purple", "#6b2f78"], sky: ["Sky Tint", "#9cc6dc"], rose: ["Rose Tint", "#ef9fa8"], flesh: ["Flesh Tint", "#f6cfae"], straw: ["Straw", "#f3dc8e"], stone: ["Stone", "#c9bda4"], grey: ["Payne's Grey", "#6e7780"], black: ["Lamp Black", "#2e2b2e"] };
export const FOILS = { gold: ["Gold Tinsel", "#e0a82a", "#fff3b0", "#8a5a10"], silver: ["Silver Tinsel", "#b9c2cc", "#ffffff", "#66707c"], red: ["Red Tinsel", "#cf2036", "#ffb0a8", "#70091a"], emerald: ["Green Tinsel", "#189a5c", "#b4ffd4", "#054a2a"], sapphire: ["Blue Tinsel", "#2458c4", "#b8d4ff", "#0a2464"] };
export const PAPER = "#f7f0dd", INK = "#1d1815";
export const hex = (c) => (c && PAINTS[c] ? PAINTS[c][1] : c);
export const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const toHex = (v) => "#" + v.map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0")).join("");
// Drops of paint in a saucer: each takes its share of the light away, and water lets the paper through.
export function mix(drops) {
  const paint = drops.filter((c) => c !== "water"), water = drops.length - paint.length;
  if (!paint.length) return PAPER;
  const out = [0, 1, 2].map((i) => Math.exp(paint.reduce((s, c) => s + Math.log(Math.max(6, rgb(hex(c))[i]) / 255), 0) / paint.length) * 255);
  const paper = rgb(PAPER), k = water / (water + paint.length * 1.4);
  return toHex(out.map((v, i) => v + (paper[i] - v) * k));
}

// ---- on to a canvas --------------------------------------------------------------------------------
const paths = new WeakMap();
export const pathOf = (it) => {
  if (!paths.has(it)) paths.set(it, new Path2D(it.d));
  return paths.get(it);
};
let foils = {};
function foil(g, name) { // embossed in dots, as it was sold
  if (!foils[name]) {
    const c = document.createElement("canvas"), q = c.getContext("2d"), [, mid, hi, lo] = FOILS[name];
    c.width = c.height = 36;
    q.fillStyle = mid;
    q.fillRect(0, 0, 36, 36);
    for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) {
      const cx = x * 6 + (y % 2) * 3 + 1.5, cy = y * 6 + 3;
      for (const [col, dx, r] of [[lo, 0.7, 2.1], [mid, 0, 1.9], [hi, -0.6, 1]]) {
        q.fillStyle = col;
        q.beginPath();
        q.arc(cx + dx, cy + dx, r, 0, 7);
        q.fill();
      }
    }
    foils[name] = c;
  }
  const p = g.createPattern(foils[name], "repeat");
  p.setTransform(new DOMMatrix().scale(0.62));
  return p;
}

// colourOf(id, shop's colour) gives a colour, "foil:gold", or null for plain paper.
export function print(g, items, colorOf, { cut = 0 } = {}) {
  g.lineJoin = "round";
  g.lineCap = "round";
  if (cut) { // the scissors leave a little paper all round
    g.strokeStyle = PAPER;
    g.fillStyle = PAPER;
    for (const it of items) {
      if (!it.id && !it.edge) continue;
      g.lineWidth = cut * 2 + it.w;
      g.stroke(pathOf(it));
    }
  }
  items.forEach((it, k) => {
    const p = pathOf(it);
    if (!it.id) {
      g.strokeStyle = it.ink || INK;
      g.lineWidth = it.w;
      if (it.solid) {
        g.fillStyle = it.ink || INK;
        g.fill(p);
      } else g.stroke(p);
      return;
    }
    const b = bounds(it.d), w = b[2] - b[0], h = b[3] - b[1], c = colorOf(it.id, it.color);
    g.fillStyle = PAPER;
    g.fill(p);
    g.save();
    g.clip(p);
    if (c?.startsWith("foil:")) {
      g.fillStyle = foil(g, c.slice(5));
      g.fillRect(b[0], b[1], w, h);
      const shine = g.createLinearGradient(b[0], b[1], b[2], b[3]);
      [["#fff0", 0.2], ["#ffffff88", 0.38], ["#fff0", 0.55], ["#0003", 1]].forEach(([s, t]) => shine.addColorStop(t, s));
      g.fillStyle = shine;
      g.fillRect(b[0], b[1], w, h);
    } else if (c) {
      g.fillStyle = hex(c);
      g.globalAlpha = 0.9;
      g.fillRect(b[0], b[1], w, h);
      if (w * h > 900) { // the brush was wetter in some places than in others
        const r = chance(k * 77 + Math.round(w));
        for (let i = 0; i < Math.min(9, 2 + (w * h) / 9000); i++) {
          const x = b[0] + r() * w, y = b[1] + r() * h, s = 14 + Math.min(150, Math.max(w, h)) * (0.25 + r() * 0.5), blot = g.createRadialGradient(x, y, 0, x, y, s);
          blot.addColorStop(0, i % 2 ? "#ffffff30" : hex(c));
          blot.addColorStop(1, i % 2 ? "#ffffff00" : hex(c) + "00");
          g.globalAlpha = 0.55;
          g.fillStyle = blot;
          g.fillRect(x - s, y - s, s * 2, s * 2);
        }
      }
      g.globalAlpha = 1;
    }
    // the engraver's shadows
    const hatch = (gap, x0, y0, x1, y1, lw, lean = 0.55) => {
      g.beginPath();
      for (let y = y0 - (x1 - x0) * lean; y < y1 + gap; y += gap) {
        g.moveTo(x0, y + (x1 - x0) * lean);
        g.lineTo(x1, y);
      }
      g.lineWidth = lw;
      g.strokeStyle = INK;
      g.stroke();
    };
    if (it.tone) hatch(it.tone, ...b, 0.75);
    if (it.shade !== "none" && Math.min(w, h) > 5) {
      const deep = it.deep ?? Math.min(26, Math.min(w, h) * 0.32), [dx, dy] = { r: [-deep, -deep * 0.35], l: [deep, -deep * 0.35], b: [0, -deep], t: [0, deep] }[it.shade];
      const rest = new Path2D();
      rest.rect(b[0] - 60, b[1] - 60, w + 120, h + 120);
      rest.addPath(p, new DOMMatrix([1, 0, 0, 1, dx, dy]));
      g.clip(rest, "evenodd");
      hatch(it.gap || (Math.min(w, h) > 60 ? 4.2 : 3), ...b, 0.8, it.shade === "l" ? -0.55 : 0.55);
    }
    g.restore();
    if (it.w) {
      g.strokeStyle = INK;
      g.lineWidth = it.w;
      g.stroke(p);
    }
  });
}
// The part at a place in the drawing.
let probe = null;
export function partAt(items, x, y) {
  probe ||= document.createElement("canvas").getContext("2d");
  for (let i = items.length - 1; i >= 0; i--) if (items[i].id && probe.isPointInPath(pathOf(items[i]), x, y)) return items[i].id;
  return null;
}
