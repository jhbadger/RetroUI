// Draws slides: the designs, the words, shapes, charts and tables, and the ways from one
// slide to the next.  Everything is in the slide's own dots; whoever calls sets the scale.
import { H, cells, chartCells, colorOf, designOf, familyOf, isEmpty, number, paragraphs, promptOf, stylesOf } from "./slides-model.js";
import { scale as ticksOf } from "./sheet-chart.js";

const pen = document.createElement("canvas").getContext("2d");
export function canvasOf(w, h) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}
const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mix = (a, b, t) => {
  const p = rgb(a), q = rgb(b);
  return "#" + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, "0")).join("");
};
const isDark = (c) => rgb(c).reduce((n, v, i) => n + v * [0.3, 0.59, 0.11][i], 0) < 140;
export const readable = (c) => (isDark(c) ? "#ffffff" : "#000000");

// ---------------------------------------------------------------------------
// Pictures
// ---------------------------------------------------------------------------
const pictures = new Map(); // data address -> Image
export function pictureOf(url, ready) {
  if (!url) return null;
  let im = pictures.get(url);
  if (!im) {
    im = new Image();
    im.src = url;
    pictures.set(url, im);
    if (pictures.size > 200) pictures.delete(pictures.keys().next().value);
  }
  if (im.complete && im.naturalWidth) return im;
  if (ready) im.decode().then(ready, () => {});
  return null;
}
export const picturesReady = (deck) => Promise.all(Object.values(deck.pictures).map((url) => {
  pictureOf(url);
  return pictures.get(url).decode().catch(() => {});
}));

// ---------------------------------------------------------------------------
// Words
// ---------------------------------------------------------------------------
const PAD = 8, LEVELS = [1, 0.88, 0.8, 0.74, 0.7], MARKS = ["•", "–", "•", "–", "•"];
const layouts = new Map();
// Shapes hold their words where there is room for them: parts of the width and height left out at each side.
const INSETS = { oval: [0.13, 0.13], diamond: [0.23, 0.23], triangle: [0.24, 0.46, 0.04], star: [0.28, 0.34, 0.26], arrow: [0.04, 0.24], bubble: [0.02, 0.02, 0.24], cloud: [0.14, 0.18], burst: [0.2, 0.22] };
export function wordsBox(o) {
  const [sx, top, bottom = top] = INSETS[o.shape] || [0, 0];
  return [o.x + o.w * sx + PAD, o.y + o.h * top + PAD, Math.max(10, o.w * (1 - 2 * sx) - 2 * PAD), Math.max(0, o.h * (1 - top - bottom) - 2 * PAD)];
}
const cssOf = (o, st, size, family) => `${(st.i ?? o.i) ? "italic " : ""}${(st.b ?? o.b) ? "bold " : ""}${size}px ${family}`;

function flow(o, k, width, family) {
  const st = stylesOf(o), lines = [], widths = new Map();
  let y = 0;
  const measure = (css, s) => {
    const key = css + s;
    let w = widths.get(key);
    if (w === undefined) {
      pen.font = css;
      widths.set(key, (w = pen.measureText(s).width));
    }
    return w;
  };
  paragraphs(o).forEach((p, pi) => {
    const size = o.size * k * LEVELS[p.level], hang = o.bullets ? size * 1.05 : 0, left = p.level * o.size * k * 0.95 + hang, room = Math.max(size, width - left), high = size * 1.2 * o.gap;
    if (pi && o.bullets) y += size * 0.32;
    // pieces of one style, and the places a line may break
    const css = (i) => cssOf(o, st[i] || {}, size, family), wide = (a, b) => {
      let w = 0;
      for (let i = a; i < b;) {
        let j = i + 1;
        while (j < b && st[j] === st[i]) j++;
        w += measure(css(i), o.text.slice(i, j));
        i = j;
      }
      return w;
    };
    const put = (a, b, first) => {
      const segs = [];
      let x = 0;
      for (let i = a; i < b;) {
        let j = i + 1;
        while (j < b && st[j] === st[i]) j++;
        const text = o.text.slice(i, j), w = measure(css(i), text);
        segs.push({ x, w, text, css: css(i), start: i, color: st[i]?.color ?? o.color, u: st[i]?.u ?? o.u });
        x += w;
        i = j;
      }
      const seen = a + o.text.slice(a, b).trimEnd().length, w = seen === b ? x : wide(a, seen);
      const x0 = left + (o.align === "center" ? (room - w) / 2 : o.align === "right" ? room - w : 0) - (hang && o.align === "center" ? hang / 2 : 0);
      lines.push({ text: o.text.slice(a, b), para: pi, level: p.level, a, b, from: first ? p.start - p.level : a, x: x0, w: x, y, h: high, base: y + high * 0.5 + size * 0.35, size, segs, mark: hang && first && p.end > p.start ? x0 - hang : null });
      y += high;
    };
    let a = p.start, first = true;
    const words = [...o.text.slice(p.start, p.end).matchAll(/\S+\s*|\s+/g)];
    let end = a;
    for (const m of words) {
      const from = p.start + m.index, to = from + m[0].length, solid = from + m[0].trimEnd().length;
      if (from > a && wide(a, solid) > room) {
        put(a, from, first);
        first = false;
        a = from;
      }
      while (solid - a > 1 && wide(a, solid) > room) { // a word too long for a line
        let n = a + 1;
        while (n < solid && wide(a, n + 1) <= room) n++;
        if (/[\udc00-\udfff]/.test(o.text[n]) && n - a > 1) n--; // not through the middle of an emoji
        put(a, n, first);
        first = false;
        a = n;
      }
      end = to;
    }
    put(a, Math.max(a, end), first);
  });
  return { lines, height: y, k, width };
}
// {lines, height, top, left}: where everything goes, from the box's corner of words.
export function layoutWords(o, d) {
  const [, , w, h] = wordsBox(o), family = familyOf(o.font, d), key = JSON.stringify([o.text, o.runs, o.size, family, o.b, o.i, o.u, o.color, o.align, o.valign, o.bullets, o.gap, o.fit, w, h]);
  let got = layouts.get(key);
  if (!got) {
    let k = 1;
    got = flow(o, k, w, family);
    while (o.fit && got.height > h && k > 0.3) got = flow(o, (k *= 0.93), w, family);
    got.top = o.valign === "middle" ? (h - got.height) / 2 : o.valign === "bottom" ? h - got.height : 0;
    if (layouts.size > 600) layouts.clear();
    layouts.set(key, got);
  }
  return got;
}
export const heightOf = (o, d) => layoutWords(o, d).height + 2 * PAD;
const widthTo = (line, i) => {
  let x = 0;
  for (const s of line.segs) {
    if (i <= s.start) break;
    if (i >= s.start + s.text.length) x = s.x + s.w;
    else {
      pen.font = s.css;
      return s.x + pen.measureText(s.text.slice(0, i - s.start)).width;
    }
  }
  return x;
};
// The line a letter is on.  At a wrap, a letter belongs to the line it begins.
const lineOf = (lay, i) => Math.max(0, lay.lines.findLastIndex((l) => l.from <= i));
export function caretAt(o, d, i) { // [x, y, height] on the slide
  const lay = layoutWords(o, d), [x, y] = wordsBox(o), l = lay.lines[lineOf(lay, i)];
  return [x + l.x + widthTo(l, i), y + lay.top + l.y, l.h];
}
function letterIn(l, x) {
  let best = l.a, near = Infinity;
  for (let i = l.a; i <= l.b; i++) {
    if (i > l.a && i < l.b && /[\udc00-\udfff]/.test(l.text[i - l.a])) continue;
    const d = Math.abs(widthTo(l, i) - x);
    if (d < near) [near, best] = [d, i];
  }
  return best;
}
export function letterAt(o, d, px, py) {
  const lay = layoutWords(o, d), [x, y] = wordsBox(o), n = lay.lines.findIndex((l) => py < y + lay.top + l.y + l.h), l = lay.lines.at(n);
  return endOf(lay, l, letterIn(l, px - x - l.x));
}
// The end of a line that wraps is the start of the next, so stay before its last space.
const endOf = (lay, l, i) => (i === l.b && i > l.a && lay.lines[lay.lines.indexOf(l) + 1]?.para === l.para ? i - 1 : i);
export function letterBeside(o, d, i, way) { // up, down, home or end from a letter
  const lay = layoutWords(o, d), n = lineOf(lay, i), l = lay.lines[n];
  if (way === "home") return l.a;
  if (way === "end") return endOf(lay, l, l.b);
  const to = lay.lines[n + (way === "up" ? -1 : 1)];
  return to ? endOf(lay, to, letterIn(to, l.x + widthTo(l, i) - to.x)) : way === "up" ? 0 : o.text.length;
}
export function chosenBoxes(o, d, a, b) { // what to paint behind the letters from a to b
  const lay = layoutWords(o, d), [x, y] = wordsBox(o);
  return lay.lines.filter((l) => l.b >= a && l.a < b).map((l) => {
    const from = widthTo(l, Math.max(a, l.a)), to = widthTo(l, Math.min(b, l.b)) + (b > l.b ? l.size * 0.25 : 0);
    return [x + l.x + from, y + lay.top + l.y, to - from, l.h];
  });
}
// "@on" is black or white, whichever can be read on the shape's own colour.
export const inkOf = (c, o, d) => (c === "@on" ? (o.fill ? readable(colorOf(o.fill, d)) : d.colors.tx) : colorOf(c, d));
function drawWords(g, o, d, from = 0, to = Infinity) {
  const lay = layoutWords(o, d), [x, y] = wordsBox(o), ink = (c) => inkOf(c, o, d);
  g.textAlign = "left";
  g.textBaseline = "alphabetic";
  for (const l of lay.lines) {
    if (l.para < from || l.para >= to) continue;
    const base = y + lay.top + l.base;
    if (l.mark !== null) {
      g.font = `${l.size}px Helvetica, Arial, sans-serif`;
      g.fillStyle = ink(o.color === "@tx" ? "@1" : o.color);
      g.fillText(MARKS[l.level], x + l.mark + l.size * 0.2, base);
    }
    for (const s of l.segs) {
      g.font = s.css;
      g.fillStyle = ink(s.color);
      g.fillText(s.text, x + l.x + s.x, base);
      if (s.u) g.fillRect(x + l.x + s.x, base + l.size * 0.1, s.w, Math.max(1, l.size * 0.06));
    }
  }
}

// ---------------------------------------------------------------------------
// Shapes
// ---------------------------------------------------------------------------
export const SHAPES = [["rect", "Rectangle"], ["round", "Rounded Rectangle"], ["oval", "Oval"], ["triangle", "Triangle"], ["diamond", "Diamond"], ["arrow", "Arrow"], ["star", "Star"], ["burst", "Starburst"], ["bubble", "Speech Bubble"], ["cloud", "Cloud"]];
export function shapePath({ shape, x, y, w, h }) {
  const p = new Path2D(), poly = (...pts) => {
    pts.forEach(([a, b], i) => p[i ? "lineTo" : "moveTo"](x + a * w, y + b * h));
    p.closePath();
  }, star = (n, inner) => poly(...Array.from({ length: n * 2 }, (_, i) => {
    const a = (i * Math.PI) / n - Math.PI / 2, r = i % 2 ? inner : 0.5;
    return [0.5 + r * Math.cos(a), 0.5 + r * Math.sin(a)];
  }));
  if (shape === "round") p.roundRect(x, y, w, h, Math.min(w, h) * 0.18);
  else if (shape === "oval") p.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 7);
  else if (shape === "triangle") poly([0.5, 0], [1, 1], [0, 1]);
  else if (shape === "diamond") poly([0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]);
  else if (shape === "arrow") poly([0, 0.24], [0.62, 0.24], [0.62, 0], [1, 0.5], [0.62, 1], [0.62, 0.76], [0, 0.76]);
  else if (shape === "star") star(5, 0.2);
  else if (shape === "burst") star(14, 0.38);
  else if (shape === "bubble") {
    const r = Math.min(w, h) * 0.14, b = y + h * 0.78;
    p.moveTo(x + r, y);
    p.arcTo(x + w, y, x + w, b, r);
    p.arcTo(x + w, b, x, b, r);
    p.lineTo(x + w * 0.4, b);
    p.lineTo(x + w * 0.16, y + h);
    p.lineTo(x + w * 0.22, b);
    p.arcTo(x, b, x, y, r);
    p.arcTo(x, y, x + w, y, r);
    p.closePath();
  } else if (shape === "cloud") {
    const n = 9, at = (i) => [x + w / 2 + w * 0.39 * Math.cos((i * 2 * Math.PI) / n), y + h / 2 + h * 0.36 * Math.sin((i * 2 * Math.PI) / n)];
    p.moveTo(...at(0));
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) * 2 * Math.PI) / n;
      p.quadraticCurveTo(x + w / 2 + w * 0.64 * Math.cos(a), y + h / 2 + h * 0.66 * Math.sin(a), ...at(i + 1));
    }
    p.closePath();
  } else p.rect(x, y, w, h);
  return p;
}
function drawLine(g, o, d) {
  const a = Math.atan2(o.y2 - o.y, o.x2 - o.x), head = 8 + o.lw * 2.6, at = (x, y, back) => [x - Math.cos(a) * back, y - Math.sin(a) * back];
  g.strokeStyle = g.fillStyle = colorOf(o.line, d);
  g.lineWidth = o.lw;
  g.lineCap = o.arrow ? "butt" : "round";
  g.beginPath();
  g.moveTo(...(o.arrow & 2 ? at(o.x, o.y, -head * 0.8) : [o.x, o.y]));
  g.lineTo(...(o.arrow & 1 ? at(o.x2, o.y2, head * 0.8) : [o.x2, o.y2]));
  g.stroke();
  for (const [on, x, y, way] of [[o.arrow & 1, o.x2, o.y2, a], [o.arrow & 2, o.x, o.y, a + Math.PI]]) if (on) {
    g.beginPath();
    g.moveTo(x, y);
    for (const t of [0.42, -0.42]) g.lineTo(x - head * Math.cos(way + t) * 1.1, y - head * Math.sin(way + t) * 1.1);
    g.fill();
  }
}

// ---------------------------------------------------------------------------
// Charts and tables
// ---------------------------------------------------------------------------
export const CHARTS = ["Column", "Bar", "Line", "Area", "Pie"];
const tidy = (v) => (Math.abs(v) >= 1e4 ? v.toLocaleString("en-US") : String(+v.toPrecision(6)));
function drawChart(g, o, d) {
  const { cats, series } = chartCells(o.data), ink = colorOf(o.color, d), size = Math.max(10, Math.min(20, o.h * 0.055)), family = familyOf("@tx", d), pie = o.type === "Pie";
  const color = (i) => d.colors[(i % 6) + 1], faint = mix(d.colors.bg, d.colors.tx, 0.25);
  const say = (s, x, y, align = "center", most = Infinity) => {
    g.textAlign = align;
    while (s.length > 1 && g.measureText(s).width > most) s = s.replace(/…$/, "").slice(0, -1) + "…";
    g.fillStyle = ink;
    g.fillText(s, x, y);
  };
  g.font = `${size}px ${family}`;
  g.textBaseline = "middle";
  let { x, y, w, h } = o;
  // the key
  const key = pie ? cats : series.length > 1 ? series.map((s) => s.name) : [];
  if (key.some((s) => s) && (!pie || w > h * 0.9)) {
    const wide = Math.min(w * 0.34, Math.max(...key.map((s) => g.measureText(s).width)) + size * 1.8), step = Math.min(size * 1.6, h / key.length), top = y + (h - step * key.length) / 2;
    key.forEach((s, i) => {
      g.fillStyle = color(i);
      g.fillRect(x + w - wide + size * 0.4, top + step * i + (step - size) / 2, size, size);
      say(s, x + w - wide + size * 1.8, top + step * (i + 0.5), "left", wide - size * 1.8);
    });
    w -= wide + size * 0.6;
  }
  if (pie) {
    const v = series[0].values.map((n) => Math.max(0, n || 0)), all = v.reduce((a, b) => a + b, 0) || 1, r = Math.min(w, h) / 2 - 2, cx = x + w / 2, cy = y + h / 2;
    let a = -Math.PI / 2;
    v.forEach((n, i) => {
      const b = a + (n / all) * 2 * Math.PI, m = (a + b) / 2;
      if (!n) return;
      g.beginPath();
      if (n < all) g.moveTo(cx, cy);
      g.arc(cx, cy, r, a, b);
      g.closePath();
      g.fillStyle = color(i);
      g.fill();
      g.strokeStyle = d.colors.bg;
      g.lineWidth = 2;
      g.stroke();
      if (b - a > 0.3) {
        g.fillStyle = readable(color(i));
        g.textAlign = "center";
        g.fillText(Math.round((n / all) * 100) + "%", cx + r * 0.66 * Math.cos(m), cy + r * 0.66 * Math.sin(m));
      }
      a = b;
    });
    return;
  }
  const vals = series.flatMap((s) => s.values).filter((v) => v !== null), bar = o.type === "Bar", t = ticksOf(Math.min(...vals, 0), Math.max(...vals, 0), true, bar ? 4 : 5), names = t.ticks.map(tidy);
  const left = bar ? Math.min(w * 0.35, Math.max(...cats.map((s) => g.measureText(s).width)) + size * 0.7) : Math.max(...names.map((s) => g.measureText(s).width)) + size * 0.7, low = size * 1.7, top = size * 0.6;
  const px = x + left, py = y + top, pw = w - left - size * 0.6, ph = h - low - top, along = (v) => (v - t.lo) / (t.hi - t.lo), n = cats.length, m = series.length;
  g.lineWidth = 1;
  t.ticks.forEach((v, i) => {
    g.fillStyle = v === 0 ? ink : faint;
    if (bar) {
      g.fillRect(px + along(v) * pw - 0.5, py, 1, ph);
      say(names[i], px + along(v) * pw, py + ph + low * 0.55);
    } else {
      g.fillRect(px, py + ph - along(v) * ph - 0.5, pw, 1);
      say(names[i], px - size * 0.5, py + ph - along(v) * ph, "right");
    }
  });
  const step = (bar ? ph : pw) / n, every = bar ? 1 : Math.ceil(n / Math.max(1, Math.floor(pw / Math.min(size * 4, Math.max(...cats.map((s) => g.measureText(s).width)) + size))));
  cats.forEach((s, i) => (bar ? say(s, px - size * 0.4, py + step * (i + 0.5), "right", left - size * 0.4) : i % every || say(s, px + step * (i + 0.5), py + ph + low * 0.55, "center", step * every)));
  const zero = along(Math.max(t.lo, Math.min(t.hi, 0)));
  series.forEach((s, j) => {
    g.fillStyle = g.strokeStyle = color(j);
    if (o.type === "Column" || bar) {
      const wide = (step * 0.72) / m;
      s.values.forEach((v, i) => {
        if (v === null) return;
        const at = step * (i + 0.14) + wide * j, a = Math.min(zero, along(v)), len = Math.abs(along(v) - zero), thick = Math.max(1, wide - (m > 1 ? 1 : 0));
        g.fillStyle = color(j);
        if (bar) g.fillRect(px + a * pw, py + at, len * pw, thick);
        else g.fillRect(px + at, py + ph - (a + len) * ph, thick, len * ph);
      });
      return;
    }
    const pts = s.values.map((v, i) => v !== null && [px + step * (i + 0.5), py + ph - along(v) * ph]);
    g.lineWidth = Math.max(2, size * 0.2);
    g.lineJoin = "round";
    let run = [];
    const flush = () => {
      if (run.length) {
        g.beginPath();
        run.forEach((p, i) => g[i ? "lineTo" : "moveTo"](...p));
        g.stroke();
        if (o.type === "Area") {
          g.lineTo(run.at(-1)[0], py + ph - zero * ph);
          g.lineTo(run[0][0], py + ph - zero * ph);
          g.save();
          g.globalAlpha *= 0.45;
          g.fill();
          g.restore();
        } else for (const p of run) {
          g.beginPath();
          g.arc(...p, size * 0.26, 0, 7);
          g.fill();
        }
      }
      run = [];
    };
    for (const p of pts) p ? run.push(p) : flush();
    flush();
  });
}
function drawTable(g, o, d) {
  const rows = cells(o.data), n = rows[0].length, high = o.h / rows.length, family = familyOf("@tx", d), line = mix(d.colors.bg, d.colors.tx, 0.35), head = colorOf("@1", d);
  const cssFor = (r, size) => `${o.head && !r ? "bold " : ""}${size}px ${family}`;
  // columns as wide as what is in them, shared out over the whole width
  let size = Math.min(o.size, high * 0.72);
  const need = () => rows[0].map((_, c) => Math.max(size, ...rows.map((r, i) => ((g.font = cssFor(i, size)), g.measureText(r[c]).width))) + size);
  let wide = need();
  for (; size > 7 && wide.reduce((a, b) => a + b, 0) > o.w; size *= 0.94) wide = need();
  const more = (o.w - wide.reduce((a, b) => a + b, 0)) / n;
  const at = [0];
  for (const v of wide) at.push(at.at(-1) + v + more);
  g.textBaseline = "middle";
  rows.forEach((r, i) => {
    const y = o.y + i * high, top = o.head && !i;
    if (top || i % 2 === (o.head ? 0 : 1)) {
      g.fillStyle = top ? head : mix(d.colors.bg, d.colors.tx, 0.08);
      g.fillRect(o.x, y, o.w, high);
    }
    g.font = cssFor(i, size);
    r.forEach((s, c) => {
      const right = rows.slice(o.head ? 1 : 0).some((q) => q[c]) && rows.slice(o.head ? 1 : 0).every((q) => !q[c] || number(q[c]) !== null);
      g.textAlign = right ? "right" : "left";
      g.fillStyle = top ? readable(head) : colorOf(o.color, d);
      g.fillText(s, o.x + (right ? at[c + 1] - size / 2 : at[c] + size / 2), y + high / 2 + 1);
    });
    g.fillStyle = line;
    g.fillRect(o.x, y + high - 0.5, o.w, 1);
  });
}

// ---------------------------------------------------------------------------
// One thing on a slide, and a whole one
// ---------------------------------------------------------------------------
export const boundsOf = (o) => (o.k === "line" ? [Math.min(o.x, o.x2), Math.min(o.y, o.y2), Math.abs(o.x2 - o.x), Math.abs(o.y2 - o.y)] : [o.x, o.y, o.w, o.h]);
export function drawObject(g, deck, o, { editing = false, from = 0, to = Infinity, ready = null } = {}) {
  const d = designOf(deck.design);
  g.save();
  if (isEmpty(o)) {
    if (editing) {
      const ink = mix(d.colors.bg, d.colors.tx, 0.5);
      g.strokeStyle = ink;
      g.setLineDash([5, 5]);
      g.strokeRect(o.x + 0.5, o.y + 0.5, o.w, o.h);
      if (o.k === "text" && editing !== o.id) drawWords(g, { ...o, text: promptOf(o), runs: null, color: ink }, d);
      else if (o.k === "image") drawWords(g, { x: o.x, y: o.y, w: o.w, h: o.h, text: promptOf(o), size: 20, font: "@tx", color: ink, align: "center", valign: "middle", gap: 1 }, d);
    }
  } else if (o.k === "line") drawLine(g, o, d);
  else if (o.k === "image") {
    const im = pictureOf(deck.pictures[o.pic], ready);
    if (im) {
      g.imageSmoothingQuality = "high";
      g.drawImage(im, o.x, o.y, o.w, o.h);
    } else {
      g.fillStyle = "#8886";
      g.fillRect(o.x, o.y, o.w, o.h);
    }
  } else if (o.k === "chart") drawChart(g, o, d);
  else if (o.k === "table") drawTable(g, o, d);
  else {
    if (o.shape && !from) {
      const p = shapePath(o), fill = colorOf(o.fill, d), line = o.lw ? colorOf(o.line, d) : null;
      g.save();
      if (o.shadow) Object.assign(g, { shadowColor: "#0007", shadowOffsetX: 5 * g.getTransform().a, shadowOffsetY: 5 * g.getTransform().a, shadowBlur: 6 * g.getTransform().a });
      g.fillStyle = fill;
      if (fill) g.fill(p);
      if (fill) g.shadowColor = "#0000";
      g.strokeStyle = line;
      g.lineWidth = o.lw;
      g.lineJoin = "round";
      if (line) g.stroke(p);
      g.restore();
    }
    if (o.text) drawWords(g, o, d, from, to);
  }
  g.restore();
}

// The slide on 0, 0, W, H.  `shown` (from shownAfter) says how much is there of what is built.
export function drawSlide(g, deck, slide, { shown = null, editing = false, ready = null } = {}) {
  drawBack(g, deck, slide, ready);
  for (const o of slide.objs) {
    const to = shown?.get(o.id) ?? Infinity;
    if (to) drawObject(g, deck, o, { editing, to, ready });
  }
  const { text, numbers } = deck.footer, d = designOf(deck.design), n = deck.slides.indexOf(slide);
  if ((text || numbers) && slide.layout !== "title") {
    g.save();
    g.font = `14px ${familyOf("@tx", d)}`;
    g.fillStyle = mix(d.colors.bg, d.colors.tx, 0.7);
    g.textBaseline = "middle";
    g.textAlign = "left";
    g.fillText(text, deck.W * 0.06, H - 22);
    g.textAlign = "right";
    if (numbers) g.fillText(String(n + 1), deck.W * 0.94, H - 22);
    g.restore();
  }
}
export function slideCanvas(deck, slide, height, more = {}) {
  const k = height / H, c = canvasOf(deck.W * k, height), g = c.getContext("2d");
  g.scale(k, k);
  drawSlide(g, deck, slide, more);
  return c;
}

// ---------------------------------------------------------------------------
// What is behind: the designs
// ---------------------------------------------------------------------------
function chance(seed) { // the same numbers every time
  return () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
}
const marble = new Map();
function clouds(W, dark, light) { // soft veins, worked out once for each size
  const key = W + dark + light;
  if (!marble.has(key)) {
    const c = canvasOf(W / 4, H / 4), g = c.getContext("2d"), im = g.createImageData(c.width, c.height), a = rgb(dark), b = rgb(light), rnd = chance(7);
    const waves = Array.from({ length: 7 }, (_, i) => [(rnd() - 0.5) * 0.05 * (i + 1), (rnd() - 0.5) * 0.05 * (i + 1), rnd() * 6.3, 1 / (i + 1)]);
    for (let y = 0, p = 0; y < c.height; y++) for (let x = 0; x < c.width; x++, p += 4) {
      let v = 0;
      for (const [fx, fy, ph, amp] of waves) v += Math.sin(x * fx + y * fy + ph + v * 1.4) * amp;
      const t = Math.exp(-Math.abs(v) * 2.4);
      for (let i = 0; i < 3; i++) im.data[p + i] = a[i] + (b[i] - a[i]) * t;
      im.data[p + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    marble.set(key, c);
  }
  return marble.get(key);
}
const down = (g, W, ...stops) => {
  const s = g.createLinearGradient(0, 0, 0, H);
  stops.forEach(([at, c]) => s.addColorStop(at, c));
  g.fillStyle = s;
  g.fillRect(0, 0, W, H);
};
// where a line goes under a big title: x, y and how long
const under = (W, big, part) => [W * (big === "title" ? 0.5 - part / 2 : 0.08) + (big === "title" ? 0 : 8), H * 0.565, W * part];
// Each gets the title slide's or a section's name in `big`, and in `head` whether there is a title at the top.
const BACKS = {
  plain(g, W, c, big, head) {
    g.fillStyle = c[1];
    if (big) g.fillRect(...under(W, big, 0.2), 4);
    else if (head) g.fillRect(W * 0.06 + 8, H * 0.215, W * 0.88 - 16, 2);
  },
  overhead(g, W, c, big, head) {
    g.strokeStyle = c.tx;
    g.lineWidth = 2;
    g.strokeRect(14, 14, W - 28, H - 28);
    g.lineWidth = 1;
    g.strokeRect(19.5, 19.5, W - 39, H - 39);
    if (head) for (let x = 20; x < W - 20; x += 4) g.fillRect(x, H * 0.22 + (x % 8 ? 2 : 0), 2, 2);
  },
  boardroom(g, W, c, big, head) {
    down(g, W, [0, "#050a3c"], [1, "#2a49c4"]);
    if (!big && !head) return;
    const s = g.createLinearGradient(0, 0, W, 0), y = big ? H * 0.555 : H * 0.215;
    [[0, "#ffe34d00"], [0.15, "#ffe34d"], [0.85, "#ffb030"], [1, "#ffb03000"]].forEach((v) => s.addColorStop(...v));
    g.fillStyle = s;
    g.fillRect(0, y, W, 4);
  },
  teal(g, W, c, big, head) {
    g.imageSmoothingEnabled = true;
    g.drawImage(clouds(W, "#0a4648", "#1f7a78"), 0, 0, W, H);
    g.fillStyle = c[1];
    if (big) for (const y of [H * 0.2, H * 0.8]) g.fillRect(W * 0.08, y, W * 0.84, 3);
    else if (head) g.fillRect(0, H * 0.22, W, 3);
  },
  chalk(g, W) {
    g.drawImage(clouds(W, "#214239", "#2d5447"), 0, 0, W, H);
    g.strokeStyle = "#8a5a34";
    g.lineWidth = 20;
    g.strokeRect(0, 0, W, H);
    g.strokeStyle = "#5e3a1e";
    g.lineWidth = 2;
    g.strokeRect(10, 10, W - 20, H - 20);
    g.fillStyle = "#f4f4ea";
    g.fillRect(W * 0.76, H - 14, 46, 7);
    g.fillStyle = "#ffb3b3";
    g.fillRect(W * 0.76 + 54, H - 14, 30, 7);
  },
  blueprint(g, W, c) {
    for (let n = 0; n <= W; n += 20) {
      g.fillStyle = n % 100 ? "#ffffff14" : "#ffffff30";
      g.fillRect(n, 0, 1, H);
      if (n <= H) g.fillRect(0, n, W, 1);
    }
    g.strokeStyle = c.tx;
    g.lineWidth = 2;
    g.strokeRect(12, 12, W - 24, H - 24);
  },
  memphis(g, W, c, big) {
    const rnd = chance(big ? 11 : 5), n = big ? 34 : 15;
    for (let i = 0; i < n; i++) {
      // round the edges, clear of the words
      const side = i % 4, x = side < 2 ? rnd() * W : side === 2 ? rnd() * W * 0.045 : W * (0.955 + rnd() * 0.045), y = side === 0 ? rnd() * H * (big ? 0.2 : 0.035) : side === 1 ? H * (1 - rnd() * (big ? 0.2 : 0.045)) : rnd() * H;
      g.save();
      g.translate(x, y);
      g.rotate(rnd() * 6.3);
      g.fillStyle = g.strokeStyle = c[1 + Math.floor(rnd() * 5)];
      g.lineWidth = 5;
      g.beginPath();
      if (i % 5 === 0) g.arc(0, 0, 13, 0, 7);
      else if (i % 5 === 1) [-24, -12, 0, 12, 24].forEach((v, j) => g.lineTo(v, j % 2 ? -8 : 8));
      else if (i % 5 === 2) [-14, 12, 14, 12, 0, -14].forEach((v, j, a) => j % 2 || g.lineTo(v, a[j + 1]));
      else if (i % 5 === 3) g.rect(-22, -3, 44, 6);
      else for (let j = 0; j < 9; j++) g.rect((j % 3) * 11 - 13, Math.floor(j / 3) * 11 - 13, 4, 4);
      i % 5 === 1 ? g.stroke() : g.fill();
      g.restore();
    }
  },
  sunset(g, W, c, big) {
    down(g, W, [0, "#120626"], [0.55, "#3a1060"], [0.78, "#7a1c74"], [0.781, "#0d0420"], [1, "#1b0b3a"]);
    const flat = H * 0.78, cx = W * 0.8, r = 100;
    g.save();
    g.beginPath();
    g.rect(0, 0, W, flat);
    g.clip();
    const s = g.createLinearGradient(0, flat - r * 1.2, 0, flat);
    s.addColorStop(0, "#ffcf4a");
    s.addColorStop(1, "#ff2f8f");
    g.fillStyle = s;
    g.globalAlpha = big ? 0.75 : 0.35;
    g.beginPath();
    g.arc(cx, flat - r * 0.2, r, 0, 7);
    g.fill();
    g.globalAlpha = 1;
    g.fillStyle = "#5a1768";
    for (let i = 0; i < 6; i++) g.fillRect(cx - r, flat - 8 - i * r * 0.17, r * 2, 7 - i);
    g.restore();
    g.strokeStyle = "#ff4fa380";
    g.lineWidth = 1.5;
    g.beginPath();
    for (let i = -26; i <= 12; i++) {
      g.moveTo(cx + i * 34, flat);
      g.lineTo(cx + i * 150, H);
    }
    for (let i = 0; i < 8; i++) {
      const y = flat + (H - flat) * (i / 7) ** 2;
      g.moveTo(0, y);
      g.lineTo(W, y);
    }
    g.stroke();
  },
  terminal(g, W) {
    const s = g.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, W * 0.62);
    s.addColorStop(0, "#0c2c16");
    s.addColorStop(1, "#020804");
    g.fillStyle = s;
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#00000038";
    for (let y = 0; y < H; y += 4) g.fillRect(0, y, W, 2);
  },
  paper(g, W, c, big, head) {
    g.fillStyle = "#b9cfe6";
    if (head) for (let y = H * 0.225; y < H; y += 32) g.fillRect(0, y, W, 1);
    g.fillStyle = "#e39a9f";
    g.fillRect(W * 0.047, 0, 1.5, H);
    g.fillStyle = "#d8d3c4";
    for (const y of [0.15, 0.5, 0.85]) {
      g.beginPath();
      g.arc(W * 0.02, H * y, 8, 0, 7);
      g.fill();
    }
  },
};
export function drawBack(g, deck, slide, ready) {
  const d = designOf(deck.design), { W } = deck, im = slide.bg?.pic && pictureOf(deck.pictures[slide.bg.pic], ready);
  g.save();
  g.fillStyle = colorOf(slide.bg?.color, d) || d.colors.bg;
  g.fillRect(0, 0, W, H);
  if (im) { // over all of the slide, what does not fit cut off
    const k = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
    g.beginPath();
    g.rect(0, 0, W, H);
    g.clip();
    g.imageSmoothingQuality = "high";
    g.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
  } else if (!slide.bg) {
    g.fillStyle = d.colors.tx;
    const big = ["title", "section"].includes(slide.layout) && slide.layout;
    BACKS[d.id](g, W, d.colors, big, !big && !["quote", "blank"].includes(slide.layout));
  }
  g.restore();
}

// ---------------------------------------------------------------------------
// From one picture to the next.  p goes from 0 to 1; a and b are as big as g's canvas.
// ---------------------------------------------------------------------------
const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);
export function drawTransition(g, kind, a, b, p) {
  const W = a.width, HH = a.height, through = (path) => {
    g.drawImage(a, 0, 0);
    g.save();
    g.beginPath();
    path();
    g.clip();
    g.drawImage(b, 0, 0);
    g.restore();
  }, e = ease(p);
  if (kind === "push") {
    g.drawImage(a, Math.round(-W * e), 0);
    g.drawImage(b, Math.round(W * (1 - e)), 0);
  } else if (kind === "wipe") through(() => g.rect(0, 0, W * e, HH));
  else if (kind === "split") through(() => g.rect((W / 2) * (1 - e), 0, W * e, HH));
  else if (kind === "iris") through(() => g.arc(W / 2, HH / 2, (Math.hypot(W, HH) / 2) * e, 0, 7));
  else if (kind === "blinds") through(() => {
    for (let i = 0; i < 8; i++) g.rect(0, (HH / 8) * i, W, (HH / 8) * p + 1);
  });
  else if (kind === "checker") through(() => {
    const n = HH / 6;
    for (let j = 0; j < 6; j++) for (let i = 0; i * n < W; i++) {
      const q = Math.max(0, Math.min(1, p * 2 - ((i + j) % 2)));
      if (q) g.rect(i * n, j * n, n * q + 1, n + 1);
    }
  });
  else if (kind === "dissolve") through(() => {
    const n = HH / 36, rnd = chance(3);
    for (let y = 0; y < HH; y += n) for (let x = 0; x < W; x += n) if (rnd() < p) g.rect(x, y, n + 1, n + 1);
  });
  else {
    g.drawImage(a, 0, 0);
    g.globalAlpha = p;
    g.drawImage(b, 0, 0);
    g.globalAlpha = 1;
  }
}
// The same for one thing coming on to a slide: `part` has it alone, `box` says where it is.
export function drawBuild(g, fx, before, part, box, p) {
  const [x, y, w, h] = box, e = 1 - (1 - p) ** 3, W = before.width, HH = before.height;
  g.drawImage(before, 0, 0);
  g.save();
  if (fx === "left") g.translate(-(x + w) * (1 - e), 0);
  else if (fx === "right") g.translate((W - x) * (1 - e), 0);
  else if (fx === "bottom") g.translate(0, (HH - y) * (1 - e));
  else if (fx === "wipe") {
    g.beginPath();
    g.rect(0, 0, x + w * p, HH);
    g.clip();
  } else if (fx === "grow") {
    g.translate(x + w / 2, y + h / 2);
    g.scale(Math.max(0.01, e), Math.max(0.01, e));
    g.translate(-x - w / 2, -y - h / 2);
  } else g.globalAlpha = p;
  g.drawImage(part, 0, 0);
  g.restore();
}
