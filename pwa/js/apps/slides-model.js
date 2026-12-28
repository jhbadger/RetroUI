// What a presentation is: its slides, layouts, designs and words.  Nothing here needs a browser.
//
// Plain objects, so that a presentation is JSON as it stands.  Measurements are in dots of
// a slide 540 high and 960 (or 720) wide, from its top-left corner.
//   slide   {id, layout, objs, notes, bg, trans, secs, skip}
//   text    x, y, w, h, shape (null: a plain text box), fill, line, lw, shadow, and the words:
//           text, font, size, color, b, i, u, align, valign, bullets, gap, fit, runs
//           (a tab at the start of a line sets it one level in)
//   line    x, y, x2, y2, line, lw, arrow (0 none, 1 end, 2 start, 3 both)
//   image   x, y, w, h, pic (an id in deck.pictures, or null while the place is empty)
//   chart   x, y, w, h, type, data (lines of cells, parted by commas or tabs), color
//   table   x, y, w, h, data, size, color, head
// All have an id, may have a role (the place of the layout they fill) and a build, {fx, n, by}.
// A colour is "#rrggbb" or "@" and a name of the design's: bg, tx, ti, 1 to 6 ("@on", for words: whatever can be read on the shape).  A font is a name
// in FONTS, or "@ti" or "@tx" for the design's.
export const H = 540, SIZES = { wide: [960, H], classic: [720, H] };
export const clone = (v) => JSON.parse(JSON.stringify(v));
let last = 0;
export const newId = () => Date.now().toString(36) + (last = (last + 1) % 46656).toString(36).padStart(3, "0");

export const FONTS = {
  Helvetica: "Helvetica, 'Helvetica Neue', Arial, 'Liberation Sans', Roboto, sans-serif",
  Verdana: "Verdana, Geneva, 'DejaVu Sans', sans-serif",
  Futura: "Futura, 'Century Gothic', 'Trebuchet MS', 'URW Gothic', sans-serif",
  Impact: "Impact, Haettenschweiler, 'Arial Narrow Bold', 'Roboto Condensed', sans-serif",
  Times: "'Times New Roman', Times, 'Liberation Serif', 'Noto Serif', serif",
  Palatino: "Palatino, 'Palatino Linotype', 'Book Antiqua', 'URW Palladio L', Georgia, 'Noto Serif', serif",
  Georgia: "Georgia, 'DejaVu Serif', 'Noto Serif', serif",
  Courier: "'Courier New', Courier, 'Liberation Mono', 'Cutive Mono', monospace",
  Monaco: "Monaco, Menlo, Consolas, 'DejaVu Sans Mono', 'Droid Sans Mono', monospace",
  Chalkboard: "'Chalkboard SE', Chalkboard, 'Comic Sans MS', 'Comic Neue', casual, cursive",
};

// ---- designs.  slides-draw.js paints what is behind the words.
const design = (id, name, ti, tx, colors) => {
  const [bg, ink, title, ...rest] = colors.split(" ").map((c) => "#" + c);
  return { id, name, fonts: { ti, tx }, colors: { bg, tx: ink, ti: title, ...Object.fromEntries(rest.map((c, i) => [i + 1, c])) } };
};
export const DESIGNS = [
  design("plain", "Plain", "Helvetica", "Helvetica", "ffffff 222222 000000 2f6fb5 d9572b 4b9a48 e0a526 8455a6 6d7880"),
  design("overhead", "Overhead 1987", "Palatino", "Palatino", "ffffff 000000 000000 000000 808080 c0c0c0 404040 a0a0a0 606060"),
  design("boardroom", "Boardroom", "Times", "Helvetica", "10206e ffffff ffe34d 4fc3f7 ffb030 7ddc74 ff6b6b c79bff b8c4e8"),
  design("teal", "Teal Marble", "Times", "Times", "0e5a5c f2fff8 ffd98a f2b84b 8fe0c8 ef8268 c5e86c 9bc4f0 d8d8c0"),
  design("chalk", "Chalkboard", "Chalkboard", "Chalkboard", "24463a f4f4ea ffef9a ffb3b3 a9dcff ffef9a b8f0b0 e6c3ff ffffff"),
  design("blueprint", "Blueprint", "Courier", "Courier", "1c4f9c e8f1ff ffffff ffffff 9cc4ff ffd866 ff9d8a a5f0d0 c7b8ff"),
  design("memphis", "Memphis", "Futura", "Futura", "fff6e6 2b2440 e0338a e0338a 18a8a8 f5b800 5a4fcf ff7043 2b2440"),
  design("sunset", "Sunset Grid", "Impact", "Futura", "1b0b3a ffe9ff ffcf4a ff4fa3 38e0ff ffcf4a a06bff ff8a3d 7dff9b"),
  design("terminal", "Green Screen", "Monaco", "Monaco", "041208 5dff8a c8ffd6 5dff8a 2fae58 c8ffd6 1c6e38 9affb5 3fd070"),
  design("paper", "Notebook", "Georgia", "Georgia", "fdfbf2 27324a a32638 a32638 2d5f9a 5f8a3a d08a1e 7a4a86 4a5568"),
];
export const designOf = (id) => DESIGNS.find((d) => d.id === id) || DESIGNS[0];
export const colorOf = (c, d) => (c?.[0] === "@" ? d.colors[c.slice(1)] || d.colors.tx : c || null);
export const familyOf = (f, d) => FONTS[f?.[0] === "@" ? d.fonts[f.slice(1)] : f] || FONTS.Helvetica;

// ---- layouts: [role, kind, x, y, w, h (parts of the slide), what is set otherwise]
export const textBox = (more) => ({ k: "text", shape: null, fill: null, line: null, lw: 2, shadow: false, text: "", font: "@tx", size: 28, color: "@tx", b: false, i: false, u: false, align: "left", valign: "top", bullets: false, gap: 1, fit: false, ...more });
const TITLE = { font: "@ti", color: "@ti", size: 40, b: true, valign: "middle", fit: true }, BODY = { bullets: true, fit: true };
const HEAD = ["title", "text", 0.06, 0.05, 0.88, 0.16, TITLE];
export const LAYOUTS = [
  ["title", "Title Slide", [["title", "text", 0.08, 0.24, 0.84, 0.3, { ...TITLE, size: 56, align: "center", valign: "bottom" }], ["sub", "text", 0.14, 0.58, 0.72, 0.2, { fit: true, size: 28, align: "center" }]]],
  ["bullets", "Title and Bullets", [HEAD, ["body", "text", 0.06, 0.25, 0.88, 0.64, BODY]]],
  ["two", "Two Columns", [HEAD, ["body", "text", 0.06, 0.25, 0.42, 0.64, { ...BODY, size: 24 }], ["body", "text", 0.52, 0.25, 0.42, 0.64, { ...BODY, size: 24 }]]],
  ["picture", "Bullets and Picture", [HEAD, ["body", "text", 0.06, 0.25, 0.42, 0.64, { ...BODY, size: 24 }], ["picture", "image", 0.52, 0.27, 0.42, 0.6]]],
  ["section", "New Section", [["title", "text", 0.08, 0.32, 0.84, 0.24, { ...TITLE, size: 52, valign: "bottom" }], ["sub", "text", 0.08, 0.58, 0.84, 0.16, { fit: true, size: 26 }]]],
  ["quote", "Quotation", [["body", "text", 0.12, 0.18, 0.76, 0.46, { fit: true, size: 38, i: true, align: "center", valign: "middle", font: "@ti" }], ["sub", "text", 0.12, 0.68, 0.76, 0.12, { fit: true, size: 24, align: "center", color: "@ti" }]]],
  ["only", "Title Only", [HEAD]],
  ["blank", "Blank", []],
];
const PROMPTS = { title: "Click to add a title", sub: "Click to add a subtitle", body: "Click to add text", picture: "Click to add a picture" };
export const promptOf = (o) => PROMPTS[o.role] || "";
export const isEmpty = (o) => (o.k === "text" ? !o.shape && !o.text.trim() : o.k === "image" && !o.pic);
const place = ([role, kind, x, y, w, h, more], W) => {
  const box = { id: newId(), role, x: Math.round(x * W), y: Math.round(y * H), w: Math.round(w * W), h: Math.round(h * H) };
  return kind === "image" ? { k: "image", pic: null, ...box } : textBox({ ...more, ...box });
};
const placesOf = (id) => LAYOUTS.find((l) => l[0] === id)?.[2] || [];
export const newSlide = (layout = "bullets", W = 960) => ({ id: newId(), layout, objs: placesOf(layout).map((p) => place(p, W)), notes: "", bg: null, trans: null, secs: 0, skip: false });

// Another layout: what fills a place moves to the new place of that kind; an empty place goes.
export function relayout(slide, layout, W) {
  const left = [...slide.objs], fresh = [];
  for (const p of placesOf(layout)) {
    const n = place(p, W), i = left.findIndex((o) => o.role === n.role && o.k === n.k && !isEmpty(o));
    if (i < 0) fresh.push(n);
    else {
      const [o] = left.splice(i, 1), { x, y, w, h } = n;
      if (o.k === "image") o.role = n.role;
      else Object.assign(o, { x, y, w, h, size: n.size, align: n.align, valign: n.valign, bullets: n.bullets, i: n.i, font: n.font, color: n.color });
      fresh.push(o);
    }
  }
  slide.layout = layout;
  slide.objs = [...fresh, ...left.filter((o) => !(o.role && isEmpty(o)))];
}

// ---- words with styles.  `runs` is [[length, {b, i, u, color}], ...] over the box's own style.
const KEYS = ["b", "i", "u", "color"], sameStyle = (a, b) => KEYS.every((k) => a[k] === b[k]);
export function stylesOf(o) { // one for each letter
  const out = [];
  for (const [n, st] of o.runs || []) for (let i = 0; i < n && out.length < o.text.length; i++) out.push(st);
  while (out.length < o.text.length) out.push(NONE);
  return out;
}
const NONE = Object.freeze({});
function setStyles(o, list) {
  const runs = [];
  for (const st of list) {
    if (runs.length && sameStyle(runs.at(-1)[1], st)) runs.at(-1)[0]++;
    else runs.push([1, { ...st }]);
  }
  if (runs.some(([, st]) => KEYS.some((k) => st[k] !== undefined))) o.runs = runs;
  else delete o.runs;
}
// The box's words are now `text`; the letters that stayed keep their style, and new ones
// take that of the letter before.  `caret` is where typing stopped, if that is known.
export function retype(o, text, caret = text.length) {
  const old = o.text;
  if (old === text) return;
  if (o.runs) {
    const st = stylesOf(o), most = Math.min(old.length, text.length);
    let b = 0, a = 0;
    while (b < most && b < text.length - caret && old[old.length - 1 - b] === text[text.length - 1 - b]) b++;
    while (a < most - b && old[a] === text[a]) a++;
    const like = st[a - 1] || st[a] || NONE;
    o.text = text;
    setStyles(o, [...st.slice(0, a), ...Array(text.length - a - b).fill(like), ...st.slice(old.length - b)]);
  } else o.text = text;
}
// Set b, i, u or color, for the letters from `a` up to `b`, or for the whole box.
export function restyle(o, key, value, a = 0, b = o.text.length) {
  const all = a === b || (a === 0 && b === o.text.length), st = stylesOf(o).map((s, i) => {
    if (!all && (i < a || i >= b)) return s;
    const { [key]: _, ...rest } = s;
    return all || value === o[key] ? rest : { ...rest, [key]: value };
  });
  if (all) o[key] = value;
  setStyles(o, st);
}
export function styleAt(o, a = 0, b = o.text.length) { // of what is chosen, or the letter before the caret
  const st = stylesOf(o), at = a === b ? st[a - 1] || st[a] : st[a];
  return Object.fromEntries(KEYS.map((k) => [k, at?.[k] ?? o[k]]));
}
export const paragraphs = (o) => {
  let at = 0;
  return o.text.split("\n").map((s) => {
    const level = Math.min(4, /^\t*/.exec(s)[0].length), p = { level, start: at + level, end: at + s.length };
    at += s.length + 1;
    return p;
  });
};
// Move the lines between two letters a level in or out.  Gives the letters' new places.
export function indent(o, a, b, by) {
  let at = 0, na = a, nb = b;
  const st = stylesOf(o), styles = [], lines = o.text.split("\n").map((s) => {
    const from = at, end = at + s.length, tabs = /^\t*/.exec(s)[0].length, hit = end >= a && from <= b;
    at = end + 1;
    const d = hit ? (by > 0 ? +(tabs < 4) : -(tabs > 0)) : 0;
    if (a > from || (d > 0 && a === from)) na += d;
    if (b > from || (d > 0 && b === from)) nb += d;
    const own = st.slice(from, Math.min(st.length, end + 1));
    styles.push(...(d > 0 ? [NONE, ...own] : d < 0 ? own.slice(1) : own));
    return d > 0 ? "\t" + s : d < 0 ? s.slice(1) : s;
  });
  o.text = lines.join("\n");
  setStyles(o, styles);
  return [Math.max(0, na), Math.max(0, nb)];
}

// ---- cells typed as text: tabs (as copied from a Sheet) or commas between them
export function cells(text) {
  const rows = text.replace(/\s+$/, "").split(/\r?\n/).map((line) => {
    if (line.includes("\t")) return line.split("\t").map((s) => s.trim());
    const out = [""];
    let quoted = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"' && (quoted || !out.at(-1).trim())) {
        if (quoted && line[i + 1] === '"') out[out.length - 1] += line[++i];
        else quoted = !quoted;
      } else if (c === "," && !quoted) out.push("");
      else out[out.length - 1] += c;
    }
    return out.map((s) => s.trim());
  });
  const w = Math.max(...rows.map((r) => r.length));
  return rows.map((r) => [...r, ...Array(w - r.length).fill("")]);
}
export const number = (s) => {
  const t = s.replace(/[$€£%\s,]/g, "");
  return t && Number.isFinite(+t) ? +t : null;
};
// {cats, series: [{name, values}]}: the first column names the rows, and a first row without numbers the series.
export function chartCells(text) {
  const rows = cells(text), head = rows.length > 1 && rows[0].slice(1).every((s) => number(s) === null || (/^(1[89]|20)\d\d$/.test(s) && !rows[0][0])), body = head ? rows.slice(1) : rows;
  if (rows[0].length === 1) return { cats: rows.map((_, i) => String(i + 1)), series: [{ name: "", values: rows.map((r) => number(r[0])) }] };
  return { cats: body.map((r) => r[0]), series: rows[0].slice(1).map((s, j) => ({ name: head ? s : "", values: body.map((r) => number(r[j + 1])) })) };
}

// ---- the show: what appears at each step after the first
export const BUILDS = [["appear", "Appear"], ["fade", "Fade In"], ["left", "Fly In from the Left"], ["right", "Fly In from the Right"], ["bottom", "Fly In from Below"], ["wipe", "Wipe Across"], ["grow", "Grow"]];
export const TRANSITIONS = [[null, "None"], ["fade", "Fade"], ["push", "Push"], ["wipe", "Wipe"], ["split", "Barn Door"], ["iris", "Iris"], ["blinds", "Blinds"], ["checker", "Checkerboard"], ["dissolve", "Dissolve"]];
export const built = (slide) => slide.objs.filter((o) => o.build).sort((a, b) => a.build.n - b.build.n);
export function stepsOf(slide) { // [{id, fx, from, to}]: the lines that come, all of them unless it is line by line
  return built(slide).filter((o) => !isEmpty(o)).flatMap((o) => {
    const { fx, by } = o.build, whole = [{ id: o.id, fx, from: 0, to: Infinity }];
    if (o.k !== "text" || by !== "line") return whole;
    // a line brings the ones further in under it
    const ps = paragraphs(o), heads = ps.map((_, i) => i).filter((i) => !i || (ps[i].level === 0 && ps[i].end > ps[i].start));
    return heads.length < 2 ? whole : heads.map((from, k) => ({ id: o.id, fx, from, to: heads[k + 1] ?? Infinity }));
  });
}
// After `n` steps: a Map of id to how many of its lines show (0: not there), for what is built.
export function shownAfter(slide, n) {
  const out = new Map(slide.objs.filter((o) => o.build && !isEmpty(o)).map((o) => [o.id, 0]));
  for (const s of stepsOf(slide).slice(0, n)) out.set(s.id, s.to);
  return out;
}

// ---- an outline: a line at the left is a title, and lines set in under it are its text.
// Markdown's # and - are understood too.
export function fromOutline(text, W) {
  const slides = [], marked = /^#{1,6}\s/m.test(text);
  let body = null;
  for (const raw of text.replaceAll("\r", "").split("\n")) {
    if (!raw.trim()) continue;
    const m = /^(\s*)(#{1,6}\s+|[-*•+]\s+|\d+[.)]\s+)?(.*)$/.exec(raw), head = m[2]?.[0] === "#", item = m[2] && !head, deep = [...m[1]].reduce((n, c) => n + (c === "\t" ? 2 : 1), 0);
    const words = m[3].replace(/\*\*(.+?)\*\*/g, "$1").trim();
    if (head || (!marked && !deep && !item) || !slides.length) {
      const s = newSlide("bullets", W);
      s.objs[0].text = words;
      body = s.objs[1];
      slides.push(s);
    } else {
      const level = Math.min(4, Math.max(0, Math.floor(marked || item ? deep / 2 : (deep - 1) / 2)));
      body.text += (body.text ? "\n" : "") + "\t".repeat(level) + words;
    }
  }
  const [first] = slides;
  if (first && slides.length > 1 && !first.objs[1].text.includes("\n") && !first.objs[1].text.startsWith("\t")) { // a title, and at most a line under it
    const sub = first.objs[1].text;
    slides[0] = { ...newSlide("title", W) };
    slides[0].objs[0].text = first.objs[0].text;
    slides[0].objs[1].text = sub;
  }
  return slides;
}
export const titleOf = (slide) => (slide.objs.find((o) => o.role === "title" && !isEmpty(o)) || slide.objs.find((o) => o.k === "text" && o.text.trim()))?.text.replace(/\s+/g, " ").trim() || "";

// ---- the presentation
export class Deck {
  constructor(size = "wide", design = "plain") {
    Object.assign(this, { size, design, slides: [newSlide("title", SIZES[size][0])], footer: { text: "", numbers: false }, loop: false, pictures: {}, past: [], future: [] });
  }
  get W() {
    return SIZES[this.size][0];
  }
  state() {
    const { size, design, slides, footer, loop } = this;
    return JSON.stringify({ size, design, slides, footer, loop });
  }
  // Call before a change.  Changes with the same tag, close together, are undone as one.
  checkpoint(tag = null, now = Date.now()) {
    if (!(tag && tag === this.tag && now - this.when < 1200)) {
      this.past.push(this.state());
      if (this.past.length > 100) this.past.shift();
    }
    this.future.length = 0;
    this.tag = tag;
    this.when = now;
    this.changed?.();
  }
  // Forget a checkpoint that came to nothing.
  drop() {
    if (this.past.at(-1) === this.state()) this.past.pop();
  }
  undo(back = true) {
    const [a, b] = back ? [this.past, this.future] : [this.future, this.past];
    if (!a.length) return false;
    b.push(this.state());
    Object.assign(this, JSON.parse(a.pop()));
    this.tag = null;
    this.changed?.();
    return true;
  }
  resize(size) {
    const k = SIZES[size][0] / this.W;
    this.size = size;
    if (k !== 1) for (const o of this.slides.flatMap((s) => s.objs)) {
      if (o.k === "image" && o.pic) o.x = o.x * k + (o.w * (k - 1)) / 2; // pictures keep their shape
      else {
        o.x *= k;
        if (o.k === "line") o.x2 *= k;
        else o.w *= k;
      }
    }
  }
  toJson() {
    const used = new Set(this.slides.flatMap((s) => [s.bg?.pic, ...s.objs.map((o) => o.pic)]));
    return { retroui: "slides", version: 1, ...JSON.parse(this.state()), pictures: Object.fromEntries(Object.entries(this.pictures).filter(([id]) => used.has(id))) };
  }
  static fromJson(data) {
    if (data?.retroui !== "slides") throw new Error("It is not a presentation.");
    if (!Array.isArray(data.slides) || !data.slides.length || !data.slides.every((s) => Array.isArray(s?.objs))) throw new Error("The presentation is damaged.");
    const d = new Deck(SIZES[data.size] ? data.size : "wide", designOf(data.design).id), kinds = ["text", "line", "image", "chart", "table"];
    d.slides = data.slides.map((s) => ({ ...newSlide("blank"), ...s, objs: s.objs.filter((o) => kinds.includes(o?.k) && [o.x, o.y].every(Number.isFinite)).map((o) => (o.k === "text" ? { ...textBox(), ...o, text: String(o.text ?? "") } : o)) }));
    d.footer = { ...d.footer, ...data.footer };
    d.loop = !!data.loop;
    d.pictures = Object.fromEntries(Object.entries(data.pictures || {}).filter(([, u]) => /^data:image\//.test(u))); // only what is in the file itself
    return d;
  }
}

// Which guide lines a box moved to [x, y, w, h] comes near: gives how far to shift it, and the lines.
export function snapTo([x, y, w, h], others, W, near) {
  const lines = (v0, len, total, i) => {
    const marks = [0, total / 2, total, total * 0.06, total * 0.94, ...others.flatMap((b) => [b[i], b[i] + b[i + 2] / 2, b[i] + b[i + 2]])];
    let best = null;
    for (const m of marks) for (const at of [v0, v0 + len / 2, v0 + len]) if (Math.abs(m - at) <= near && (!best || Math.abs(m - at) < Math.abs(best.d))) best = { d: m - at, at: m };
    return best;
  };
  const a = lines(x, w, W, 0), b = lines(y, h, H, 1);
  return { dx: a?.d || 0, dy: b?.d || 0, guides: [a && ["x", a.at], b && ["y", b.at]].filter(Boolean) };
}
