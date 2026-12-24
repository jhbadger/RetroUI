// MagicDeck's documents: stacks of cards with buttons, fields, graphics, paint
// layers and sounds, and the .deck files they are kept in.  The files have the
// same form as the Python MagicDeck's; only the language of the scripts differs.
import { STANDARD } from "../script.js";
import { clamp } from "../ui.js";

export const FORMAT = 2; // 1: scripts in Python (or none); 2: scripts in JavaScript
export const GRID = 8;
export const CARD_SIZES = [["Classic Mac (512 × 342)", 512, 342], ["Small (640 × 400)", 640, 400], ["VGA (640 × 480)", 640, 480], ["SVGA (800 × 600)", 800, 600], ["XGA (1024 × 768)", 1024, 768]];
export const BUTTON_STYLES = ["transparent", "opaque", "rectangle", "round", "shadow", "oval", "system", "checkbox", "radio"];
export const FIELD_STYLES = ["rect", "scroll", "transparent", "shadow"];
export const KIND_TITLES = { button: "Button", field: "Field", rect: "Rectangle", round: "Rounded Rectangle", oval: "Oval", line: "Line", poly: "Polygon", pencil: "Pencil Drawing", text: "Text", image: "Picture" };
export const BASE_NAMES = { button: "Button", field: "Field", rect: "Rect", round: "Round", oval: "Oval", line: "Line", poly: "Poly", pencil: "Pencil", text: "Text", image: "Picture" };
export const DEFAULT_SIZE = { button: [96, 28], field: [160, 80], rect: [100, 60], round: [100, 60], oval: [100, 60], line: [100, 60], poly: [90, 90], pencil: [100, 50], text: [120, 24], image: [100, 80] };
export const PER_CARD = ["text", "hilite", "runs"]; // what an object on a background keeps for each card
export const OBJECT_TOOLS = ["browse", "select", "button", "field", "rect", "round", "oval", "line", "poly", "text", "image"];
export const PAINT_TOOLS = ["p_pencil", "p_brush", "p_eraser", "p_spray", "p_fill", "p_line", "p_rect", "p_oval", "p_select"];
export const TOOL_TITLES = { browse: "Browse", select: "Select", button: "Button", field: "Field", rect: "Rectangle", round: "Rounded Rectangle", oval: "Oval", line: "Line", poly: "Polygon", text: "Text", image: "Picture",
  p_pencil: "Paint: Pencil", p_brush: "Paint: Brush", p_eraser: "Paint: Eraser", p_spray: "Paint: Spray Can", p_fill: "Paint: Fill", p_line: "Paint: Line", p_rect: "Paint: Rectangle", p_oval: "Paint: Oval", p_select: "Paint: Select Pixels" };
export const BRUSH_SIZES = [1, 2, 3, 4, 6, 8, 12, 16];
export const EFFECTS = ["none", "wipe left", "wipe right", "wipe up", "wipe down", "push left", "push right", "push up", "push down", "iris open", "iris close"];
export const EFFECT_SPEEDS = ["slow", "normal", "fast"];
export const EFFECT_MS = { slow: 900, normal: 500, fast: 250 };
export const isPaint = (tool) => tool.startsWith("p_");

const POINTER = ["mouseUp", "mouseDown", "mouseDoubleClick", "mouseEnter", "mouseLeave", "mouseWithin", "mouseMove", "mouseDrag"];
export const HANDLERS = {
  button: POINTER,
  field: [...POINTER, "openField", "closeField", "textChange", "keyDown"],
  card: ["openCard", "closeCard", "onNewCard", "onDeleteCard", "mouseUp", "mouseDown", "mouseDoubleClick", "mouseMove", "mouseDrag", "keyDown", "idle"],
  background: ["openBackground", "closeBackground", "openCard", "closeCard", "onNewCard", "onDeleteCard"],
  stack: ["openStack", "closeStack", "openCard", "closeCard", "onNewCard", "onDeleteCard", "keyDown", "idle"],
};
export const HANDLER_ARGS = { mouseUp: "x, y", mouseDown: "x, y", mouseDoubleClick: "x, y", mouseWithin: "x, y", mouseMove: "x, y", mouseDrag: "x, y", keyDown: "key" };
// Names that scripts already use for something.
export const API = ["me", "target", "card", "bg", "stack", "cards", "g", "store", "go", "nextCard", "prevCard", "firstCard", "lastCard", "back", "effect", "newCard", "deleteCard", "addButton", "addField",
  "answer", "ask", "beep", "print", "after", "every", "cancel", "wait", "play", "stopSound", "sounds", "send", "passMessage", "random", "alert"];
const WORDS = new Set("await break case catch class const continue debugger default delete do else enum export extends false finally for function if import in instanceof let new null return static super switch this throw true try typeof var void while with yield".split(" "));

export const isName = (s) => /^[\p{L}_$][\p{L}\p{N}_$]*$/u.test(s) && !WORDS.has(s) && !API.includes(s) && !STANDARD.has(s) && !s.startsWith("__");
// The name a script uses for an object called `name`.
export const alias = (name) => (name || "").replace(/[^\p{L}\p{N}_$]/gu, "_").replace(/^(?=\d)/, "_");
export function toNumber(s) {
  if (typeof s === "number") return s;
  const t = String(s).trim();
  return t !== "" && Number.isFinite(+t) ? +t : s;
}
export const fmtNumber = (v) => String(typeof v === "number" ? +v.toPrecision(15) : v);
export const isColour = (s) => /^#[0-9a-f]{6}$/i.test(s || "");

export function wrapLines(text, measure, width) {
  const out = [];
  width = Math.max(1, width);
  for (const para of text.split("\n")) {
    let cur = "";
    for (let word of para.match(/\S+\s*/g) || [para]) {
      if (measure((cur + word).trimEnd()) <= width) {
        cur += word;
        continue;
      }
      if (cur) out.push(cur.trimEnd());
      while (measure(word.trimEnd()) > width && word.length > 1) {
        let k = word.length;
        while (k > 1 && measure(word.slice(0, k)) > width) k--;
        out.push(word.slice(0, k));
        word = word.slice(k);
      }
      cur = word;
    }
    out.push(cur.trimEnd());
  }
  return out;
}

export function segDistance(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  if (!dx && !dy) return Math.hypot(px - ax, py - ay);
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy), 0, 1);
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

// ==========================================================================
// Bytes and base64
// ==========================================================================
export function toBase64(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
export const fromBase64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
// The address of a picture kept as base64.
export const pictureUrl = (data) => `data:image/${data.startsWith("R0lG") ? "gif" : data.startsWith("/9j/") ? "jpeg" : "png"};base64,${data}`;

// ==========================================================================
// Paint layers: a bitmap under the objects of every card and background
// ==========================================================================
export const parseColour = (s) => (isColour(s) ? [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)).concat(255) : [0, 0, 0, 255]);
const masks = new Map();
const packer = new Uint32Array(1), unpacked = new Uint8Array(packer.buffer);
const pack = (c) => {
  if (!c[3]) return 0;
  unpacked.set(c);
  return packer[0];
};
// Offsets of a round brush `size` pixels across.
function brushMask(size) {
  if (!masks.has(size)) {
    const c = (size - 1) / 2, r = size / 2, m = [];
    for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) if ((i - c) ** 2 + (j - c) ** 2 <= r * r) m.push([i, j]);
    masks.set(size, m);
  }
  return masks.get(size);
}

export function constrainLine(x0, y0, x1, y1) {
  const dx = x1 - x0, dy = y1 - y0, m = Math.max(Math.abs(dx), Math.abs(dy));
  if (Math.abs(dx) > 2 * Math.abs(dy)) return [x1, y0];
  if (Math.abs(dy) > 2 * Math.abs(dx)) return [x0, y1];
  return [x0 + (dx >= 0 ? m : -m), y0 + (dy >= 0 ? m : -m)];
}
export function constrainSquare(x0, y0, x1, y1) {
  const dx = x1 - x0, dy = y1 - y0, m = Math.max(Math.abs(dx), Math.abs(dy));
  return [x0 + (dx >= 0 ? m : -m), y0 + (dy >= 0 ? m : -m)];
}

export class PaintLayer {
  constructor(w, h, px = null) {
    this.w = w;
    this.h = h;
    this.px = px || new Uint8ClampedArray(w * h * 4);
    this.v = new Uint32Array(this.px.buffer, this.px.byteOffset, w * h);
    this.version = 0;
  }
  touch() {
    this.version++;
    this._empty = this._packed = undefined;
  }
  get empty() {
    return (this._empty ??= this.v.every((p) => p === 0));
  }
  get(x, y) {
    return x >= 0 && x < this.w && y >= 0 && y < this.h ? [...this.px.subarray((y * this.w + x) * 4, (y * this.w + x) * 4 + 4)] : null;
  }
  #dot(x, y, val) {
    if (x >= 0 && x < this.w && y >= 0 && y < this.h) this.v[y * this.w + x] = val;
  }
  #span(x0, x1, y, val) {
    x0 = Math.max(0, x0);
    x1 = Math.min(this.w - 1, x1);
    if (y >= 0 && y < this.h && x0 <= x1) this.v.fill(val, y * this.w + x0, y * this.w + x1 + 1);
  }
  stamp(x, y, size, rgba, touch = true) {
    const val = pack(rgba), ox = x - (size >> 1), oy = y - (size >> 1);
    for (const [i, j] of brushMask(size)) this.#dot(ox + i, oy + j, val);
    if (touch) this.touch();
  }
  line(x0, y0, x1, y1, size, rgba) {
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    for (let err = dx + dy; ;) {
      this.stamp(x0, y0, size, rgba, false);
      if (x0 === x1 && y0 === y1) break;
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
    this.touch();
  }
  fillRect(x0, y0, x1, y1, rgba) {
    [x0, x1] = [Math.min(x0, x1), Math.max(x0, x1)];
    [y0, y1] = [Math.min(y0, y1), Math.max(y0, y1)];
    const val = pack(rgba);
    for (let y = y0; y <= y1; y++) this.#span(x0, x1, y, val);
    this.touch();
  }
  clearRect(x, y, w, h) {
    this.fillRect(x, y, x + w - 1, y + h - 1, [0, 0, 0, 0]);
  }
  rect(x0, y0, x1, y1, size, rgba, fill = null) {
    if (fill) this.fillRect(x0, y0, x1, y1, fill);
    for (const a of [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]]) this.line(...a, size, rgba);
  }
  oval(x0, y0, x1, y1, size, rgba, fill = null) {
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = Math.abs(x1 - x0) / 2, ry = Math.abs(y1 - y0) / 2;
    if (fill && rx > 0 && ry > 0) {
      const val = pack(fill);
      for (let y = Math.max(0, Math.min(y0, y1)); y <= Math.min(this.h - 1, Math.max(y0, y1)); y++) {
        const t = (y - cy) / ry;
        if (Math.abs(t) > 1) continue;
        const half = rx * Math.sqrt(1 - t * t);
        this.#span(Math.round(cx - half), Math.round(cx + half), y, val);
      }
    }
    const n = Math.max(24, Math.trunc(2 * (rx + ry))), at = (k) => [Math.round(cx + rx * Math.cos((2 * Math.PI * k) / n)), Math.round(cy + ry * Math.sin((2 * Math.PI * k) / n))];
    for (let k = 0; k < n; k++) this.line(...at(k), ...at(k + 1), size, rgba);
  }
  spray(x, y, radius, rgba, count = 14) {
    const val = pack(rgba);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * 2 * Math.PI, r = radius * Math.sqrt(Math.random());
      this.#dot(Math.round(x + r * Math.cos(a)), Math.round(y + r * Math.sin(a)), val);
    }
    this.touch();
  }
  // Fill the connected area of one colour around (x, y).
  flood(x, y, rgba) {
    const { w, h, v } = this;
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const val = pack(rgba), old = v[y * w + x];
    if (val === old) return;
    const todo = [[x, y]];
    while (todo.length) {
      const [px, py] = todo.pop(), base = py * w;
      if (v[base + px] !== old) continue;
      let a = px, b = px;
      while (a > 0 && v[base + a - 1] === old) a--;
      while (b < w - 1 && v[base + b + 1] === old) b++;
      v.fill(val, base + a, base + b + 1);
      for (const yy of [py - 1, py + 1]) {
        if (yy < 0 || yy >= h) continue;
        for (let xx = a, run = false; xx <= b; xx++) {
          const same = v[yy * w + xx] === old;
          if (same && !run) todo.push([xx, yy]);
          run = same;
        }
      }
    }
    this.touch();
  }
  // A new layer holding the pixels of the box, or null if it lies outside.
  crop(x, y, w, h) {
    const x0 = Math.max(0, x), y0 = Math.max(0, y), x1 = Math.min(this.w, x + w), y1 = Math.min(this.h, y + h);
    if (x1 <= x0 || y1 <= y0) return null;
    const out = new PaintLayer(x1 - x0, y1 - y0);
    for (let r = 0; r < out.h; r++) out.v.set(this.v.subarray((y0 + r) * this.w + x0, (y0 + r) * this.w + x1), r * out.w);
    return out;
  }
  // Lay `src` on this layer; its transparent pixels leave this one alone.
  paste(src, x, y) {
    for (let r = 0; r < src.h; r++) for (let c = 0; c < src.w; c++) if (src.v[r * src.w + c]) this.#dot(x + c, y + r, src.v[r * src.w + c]);
    this.touch();
  }
  copy() {
    return new PaintLayer(this.w, this.h, this.px.slice());
  }
  fit(w, h) {
    if (w === this.w && h === this.h) return this;
    const out = new PaintLayer(w, h), n = Math.min(w, this.w);
    for (let r = 0; r < Math.min(h, this.h); r++) out.v.set(this.v.subarray(r * this.w, r * this.w + n), r * w);
    return out;
  }
  // The layer as something to draw (kept until it changes).
  get image() {
    if (this._drawn !== this.version) {
      this._canvas ||= Object.assign(document.createElement("canvas"), { width: this.w, height: this.h });
      this._canvas.getContext("2d").putImageData(new ImageData(this.px, this.w, this.h), 0, 0);
      this._drawn = this.version;
    }
    return this._canvas;
  }
  get png() {
    return this.image.toDataURL("image/png").split(",")[1];
  }
  // For undo: runs of equal pixels, [how many, which, ...], kept until it changes.
  get packed() {
    if (!this._packed) {
      const out = [], v = this.v;
      for (let i = 0; i < v.length;) {
        let j = i + 1;
        while (j < v.length && v[j] === v[i]) j++;
        out.push(j - i, v[i]);
        i = j;
      }
      this._packed = Uint32Array.from(out);
    }
    return this._packed;
  }
  toDict(undo) {
    return undo ? { w: this.w, h: this.h, runs: this.packed } : { w: this.w, h: this.h, png: this.png };
  }
  static fromDict(dd) {
    if (!dd) return null;
    if (dd.px) return new PaintLayer(dd.w, dd.h, dd.px.slice());
    const out = new PaintLayer(dd.w, dd.h);
    let at = 0;
    for (let i = 0; i < dd.runs.length; i += 2) out.v.fill(dd.runs[i + 1], at, (at += dd.runs[i]));
    out._packed = dd.runs;
    return out;
  }
}

// Decode a PNG kept as base64 into {w, h, px}.
async function decodeLayer(dd) {
  try {
    const im = new Image();
    im.src = pictureUrl(dd.png);
    await im.decode();
    const c = Object.assign(document.createElement("canvas"), { width: im.naturalWidth, height: im.naturalHeight }), g = c.getContext("2d", { willReadFrequently: true });
    g.drawImage(im, 0, 0);
    const px = g.getImageData(0, 0, c.width, c.height).data;
    for (let i = 3; i < px.length; i += 4) if (!px[i]) px[i - 1] = px[i - 2] = px[i - 3] = 0;
    return { w: c.width, h: c.height, px };
  } catch {
    throw new Error("A paint layer is damaged.");
  }
}

// ==========================================================================
// Sounds (WAV files kept inside the stack)
// ==========================================================================
export const SOUND_LIMIT = 3 * 1024 * 1024;
export function wavInfo(raw) {
  const v = new DataView(raw.buffer, raw.byteOffset, raw.byteLength), tag = (i) => String.fromCharCode(...raw.subarray(i, i + 4));
  if (raw.length < 44 || tag(0) !== "RIFF" || tag(8) !== "WAVE") throw new Error("That isn't a WAV sound file.");
  let fmt = null, size = 0;
  for (let i = 12; i + 8 <= raw.length; i += 8 + v.getUint32(i + 4, true) + (v.getUint32(i + 4, true) & 1)) {
    if (tag(i) === "fmt ") fmt = { kind: v.getUint16(i + 8, true), channels: v.getUint16(i + 10, true), rate: v.getUint32(i + 12, true), align: v.getUint16(i + 20, true), width: v.getUint16(i + 22, true) / 8 };
    if (tag(i) === "data") size = Math.min(v.getUint32(i + 4, true), raw.length - i - 8);
  }
  if (!fmt || !size || !fmt.align || !fmt.rate) throw new Error("That WAV file is empty.");
  if (fmt.kind !== 1) throw new Error("That WAV file is compressed.");
  const frames = Math.floor(size / fmt.align);
  return { ...fmt, frames, ms: Math.floor((frames * 1000) / fmt.rate), bytes: raw.length };
}
export function encodeWav(samples, rate = 22050) {
  const raw = new Uint8Array(44 + samples.length * 2), v = new DataView(raw.buffer), put = (i, s) => [...s].forEach((c, k) => (raw[i + k] = c.charCodeAt(0)));
  put(0, "RIFF");
  v.setUint32(4, raw.length - 8, true);
  put(8, "WAVEfmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, rate, true);
  v.setUint32(28, rate * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  put(36, "data");
  v.setUint32(40, samples.length * 2, true);
  samples.forEach((x, i) => v.setInt16(44 + i * 2, clamp(Math.round(x * 32767), -32768, 32767), true));
  return raw;
}
// A WAV file of notes [[Hz, milliseconds]], each starting sharply and fading out.
export function synthWav(notes, rate = 22050) {
  const out = [];
  for (const [freq, ms] of notes) {
    const n = Math.max(1, Math.floor((rate * ms) / 1000)), attack = Math.floor(rate * 0.004);
    for (let i = 0; i < n; i++) out.push(0.366 * (1 - i / n) ** 2 * Math.min(1, i / attack) * Math.sin((2 * Math.PI * freq * i) / rate));
  }
  return encodeWav(out, rate);
}

// ==========================================================================
// Parts, backgrounds, cards
// ==========================================================================
export function defaultProps(kind) {
  const text = { bold: false, italic: false, underline: false, font: "" };
  switch (kind) {
    case "button": return { text: "Button", style: "round", hilite: false, enabled: true, show_name: true, size: 12, ...text, back: "", fore: "", group: "", icon: "", icon_pos: "left" };
    case "field": return { text: "", style: "rect", locked: false, size: 12, ...text, align: "left", back: "", fore: "", runs: [] };
    case "rect": case "round": case "oval": return { fill: "", outline: "#000000", width: 1 };
    case "line": return { outline: "#000000", width: 2, pts: [0, 0, 1, 1], arrow: "" };
    case "poly": return { fill: "", outline: "#000000", width: 1, closed: true, pts: [0.5, 0, 1, 0.38, 0.81, 1, 0.19, 1, 0, 0.38] };
    case "pencil": return { outline: "#000000", width: 2, pts: [0, 0.5, 1, 0.5] };
    case "text": return { text: "Text", size: 16, ...text, fore: "#000000", align: "left" };
    case "image": return { data: "", stretch: true };
    default: throw new Error(`Unknown kind of object: ${kind}`);
  }
}

export class Part {
  constructor(kind, id, name, x = 0, y = 0, w = 0, h = 0, props = {}) {
    const p = defaultProps(kind);
    Object.assign(this, { kind, id, name, x: Math.trunc(x), y: Math.trunc(y), w: Math.trunc(w || DEFAULT_SIZE[kind][0]), h: Math.trunc(h || DEFAULT_SIZE[kind][1]), visible: true, script: "", p: Object.assign(p, props) });
  }
  get clickable() {
    return this.kind === "button" || this.kind === "field";
  }
  points() {
    const s = this.p.pts || [], out = [];
    for (let i = 0; i + 1 < s.length; i += 2) out.push([this.x + s[i] * this.w, this.y + s[i + 1] * this.h]);
    return out;
  }
  hit(px, py, slop = 0) {
    if (this.kind === "line" || this.kind === "pencil") {
      const s = this.points(), reach = Math.max(slop, (this.p.width || 1) / 2 + 3);
      return s.some((b, i) => i && segDistance(px, py, ...s[i - 1], ...b) <= reach);
    }
    return px >= this.x - slop && px <= this.x + this.w + slop && py >= this.y - slop && py <= this.y + this.h + slop;
  }
  toDict() {
    const { kind, id, name, x, y, w, h, visible, script } = this;
    return { kind, id, name, x, y, w, h, visible, script, p: structuredClone(this.p) };
  }
  static fromDict(dd) {
    const part = new Part(dd.kind, dd.id, String(dd.name), dd.x || 0, dd.y || 0, dd.w, dd.h, structuredClone(dd.p || {}));
    part.visible = dd.visible ?? true;
    part.script = dd.script || "";
    return part;
  }
}

export class Background {
  constructor(id, name = "Background", color = "#ffffff") {
    Object.assign(this, { id, name, color, script: "", parts: [], paint: null });
  }
  toDict(undo = false) {
    const { id, name, color, script } = this, dd = { id, name, color, script, parts: this.parts.map((p) => p.toDict()) };
    if (this.paint && !this.paint.empty) dd.paint = this.paint.toDict(undo);
    return dd;
  }
  static fromDict(dd) {
    const bg = new Background(dd.id, dd.name ?? "Background", dd.color || "#ffffff");
    bg.script = dd.script || "";
    bg.parts = (dd.parts || []).map(Part.fromDict);
    bg.paint = PaintLayer.fromDict(dd.paint);
    return bg;
  }
}

export class Card {
  constructor(id, bg, name = "") {
    // data: background part id -> {text, hilite, runs} for this card
    Object.assign(this, { id, bg, name, script: "", parts: [], data: {}, paint: null, effect: "none", effect_speed: "normal" });
  }
  allParts() {
    return [...this.bg.parts, ...this.parts];
  }
  get(part, key) {
    if (PER_CARD.includes(key) && this.bg.parts.includes(part)) {
      const held = this.data[part.id];
      if (held && key in held) return held[key];
    }
    return part.p[key] ?? (key === "text" ? "" : key === "runs" ? [] : false);
  }
  set(part, key, value) {
    if (PER_CARD.includes(key) && this.bg.parts.includes(part)) (this.data[part.id] ||= {})[key] = value;
    else part.p[key] = value;
  }
  find(name) {
    return this.allParts().findLast((p) => p.name === name || alias(p.name) === name) || null;
  }
  toDict(undo = false) {
    const dd = { id: this.id, name: this.name, bg: this.bg.id, script: this.script, parts: this.parts.map((p) => p.toDict()), data: structuredClone(this.data) };
    if (this.effect !== "none") Object.assign(dd, { effect: this.effect, effect_speed: this.effect_speed });
    if (this.paint && !this.paint.empty) dd.paint = this.paint.toDict(undo);
    return dd;
  }
  fill(cd) {
    this.script = cd.script || "";
    this.parts = (cd.parts || []).map(Part.fromDict);
    this.data = structuredClone(cd.data || {});
    this.effect = EFFECTS.includes(cd.effect) ? cd.effect : "none";
    this.effect_speed = EFFECT_SPEEDS.includes(cd.effect_speed) ? cd.effect_speed : "normal";
    this.paint = PaintLayer.fromDict(cd.paint);
    return this;
  }
}

// ==========================================================================
// The stack
// ==========================================================================
const newUid = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");

export class Stack {
  constructor(name = "Untitled", w = 640, h = 400) {
    Object.assign(this, { id: 0, uid: newUid(), name, w, h, script: "", store: {}, sounds: {}, nextId: 1 });
    this.backgrounds = [new Background(this.newId())];
    this.cards = [new Card(this.newId(), this.backgrounds[0])];
  }
  newId() {
    return this.nextId++;
  }

  // ---- cards
  newCard(after = null, bg = null, name = "") {
    const card = new Card(this.newId(), bg || after?.bg || this.backgrounds.at(-1), name);
    this.cards.splice(after ? this.cards.indexOf(after) + 1 : this.cards.length, 0, card);
    return card;
  }
  newBackground(name = "Background", color = "#ffffff") {
    const bg = new Background(this.newId(), name, color);
    this.backgrounds.push(bg);
    return bg;
  }
  #drop(bg) { // forget a background nobody uses now
    if (!this.cards.some((c) => c.bg === bg)) this.backgrounds = this.backgrounds.filter((b) => b !== bg);
  }
  deleteCard(card) {
    if (this.cards.length <= 1) throw new Error("A stack needs at least one card.");
    this.cards = this.cards.filter((c) => c !== card);
    this.#drop(card.bg);
  }
  number(card) {
    return this.cards.indexOf(card) + 1;
  }
  // Move cards to just before the card now at `index` (cards.length: the end).
  moveCards(cards, index) {
    const moving = this.cards.filter((c) => cards.includes(c)), rest = this.cards.filter((c) => !cards.includes(c));
    index -= this.cards.slice(0, index).filter((c) => cards.includes(c)).length;
    this.cards = [...rest.slice(0, index), ...moving, ...rest.slice(index)];
  }
  setBackground(card, bg) {
    const old = card.bg;
    if (old === bg) return;
    for (const part of old.parts) delete card.data[part.id];
    card.bg = bg;
    this.#drop(old);
  }

  // ---- copying cards and backgrounds, within a stack or between stacks
  exportCards(cards) {
    return { clip: "cards", stack: this.uid, backgrounds: [...new Set(cards.map((c) => c.bg))].map((b) => b.toDict(true)), cards: cards.map((c) => c.toDict(true)) };
  }
  exportBackground(bg) {
    return { clip: "background", stack: this.uid, background: bg.toDict(true) };
  }
  #cloneBackground(dd) {
    const bg = Background.fromDict(dd), ids = {};
    bg.id = this.newId();
    for (const part of bg.parts) part.id = ids[part.id] = this.newId();
    this.backgrounds.push(bg);
    return [bg, ids];
  }
  importBackground(clip) {
    const [bg] = this.#cloneBackground(clip.background);
    this.fitPaint();
    return bg;
  }
  // Cards copied from this very stack stay on their backgrounds; cards from
  // another stack bring copies of theirs.
  importCards(clip, after = null) {
    const made = new Map(), out = [];
    for (const bd of clip.backgrounds) {
      const known = clip.stack === this.uid && this.backgrounds.find((b) => b.id === bd.id);
      made.set(bd.id, known ? [known, null] : this.#cloneBackground(bd));
    }
    for (const cd of clip.cards) {
      const [bg, ids] = made.get(cd.bg), card = this.newCard(after, bg, cd.name).fill(cd);
      for (const part of card.parts) part.id = this.newId();
      if (ids) card.data = Object.fromEntries(Object.entries(card.data).map(([k, v]) => [ids[k] ?? k, v]));
      out.push((after = card));
    }
    this.fitPaint();
    return out;
  }
  // The card for a number (from 1), a name, "next"/"prev"/"first"/"last", or a card.
  findCard(where, current = null) {
    const { cards } = this, n = cards.length;
    if (where instanceof Card) return cards.includes(where) ? where : null;
    if (typeof where === "number") return cards[Math.trunc(where) - 1] || null;
    if (typeof where !== "string") return null;
    const w = where.trim().toLowerCase(), cur = Math.max(0, cards.indexOf(current));
    if (w === "next") return cards[(cur + 1) % n];
    if (w === "prev" || w === "previous") return cards[(cur - 1 + n) % n];
    if (w === "first") return cards[0];
    if (w === "last") return cards[n - 1];
    return cards.find((c) => c.name.toLowerCase() === w) || (/^\d+$/.test(w) ? cards[+w - 1] : null) || null;
  }

  // ---- sounds
  addSound(name, raw) {
    wavInfo(raw);
    this.sounds[name] = toBase64(raw);
  }
  uniqueSoundName(base) {
    let name = base, i = 2;
    while (name in this.sounds) name = `${base} ${i++}`;
    return name;
  }

  // ---- parts
  *owners() {
    yield this;
    for (const b of this.backgrounds) yield* [b, ...b.parts];
    for (const c of this.cards) yield* [c, ...c.parts];
  }
  findOwner(id) {
    for (const o of this.owners()) if (o.id === id) return o;
    return null;
  }
  uniqueName(kind, card) {
    const taken = new Set(card.allParts().map((p) => p.name));
    let i = 1;
    while (taken.has(BASE_NAMES[kind] + i)) i++;
    return BASE_NAMES[kind] + i;
  }
  makePart(kind, card, x, y, w, h, { background = false, name = "", script = "", ...props } = {}) {
    const part = new Part(kind, this.newId(), name || this.uniqueName(kind, card), x, y, w, h, props);
    part.script = script;
    (background ? card.bg : card).parts.push(part);
    return part;
  }
  removePart(part) {
    for (const o of [...this.backgrounds, ...this.cards]) if (o.parts.includes(part)) o.parts.splice(o.parts.indexOf(part), 1);
  }

  // ---- files
  scripts() {
    return [...this.owners()].map((o) => o.script).filter((s) => s.trim());
  }
  toDict(undo = false) {
    const dd = { magicdeck: this.scripts().length ? FORMAT : 1, language: "javascript", uid: this.uid, name: this.name, w: this.w, h: this.h, script: this.script, store: JSON.parse(JSON.stringify(this.store)), next_id: this.nextId,
      backgrounds: this.backgrounds.map((b) => b.toDict(undo)), cards: this.cards.map((c) => c.toDict(undo)) };
    if (Object.keys(this.sounds).length) dd.sounds = { ...this.sounds };
    return dd;
  }
  static fromDict(dd) {
    const st = Object.assign(new Stack(), { id: 0, uid: dd.uid || newUid(), name: dd.name ?? "Untitled", w: Math.trunc(dd.w || 640), h: Math.trunc(dd.h || 400), script: dd.script || "", store: structuredClone(dd.store || {}), sounds: { ...dd.sounds } });
    st.backgrounds = dd.backgrounds.map(Background.fromDict);
    st.cards = dd.cards.map((cd) => {
      const bg = st.backgrounds.find((b) => b.id === cd.bg);
      if (!bg) throw new Error("A card has no background.");
      return new Card(cd.id, bg, cd.name || "").fill(cd);
    });
    if (!st.cards.length) throw new Error("A stack needs at least one card.");
    st.nextId = Math.max(dd.next_id || 1, ...[...st.owners()].map((o) => o.id + 1));
    st.fitPaint();
    return st;
  }
  // Read a .deck file.  python: true when it has scripts still in Python.
  static async parse(text) {
    let dd;
    try {
      dd = JSON.parse(text);
    } catch {
      throw new Error("That is not a MagicDeck stack.");
    }
    if (!Array.isArray(dd?.cards) || !Array.isArray(dd.backgrounds)) throw new Error("That is not a MagicDeck stack.");
    if (dd.magicdeck > FORMAT) throw new Error("This stack was made by a newer MagicDeck.");
    for (const [name, data] of Object.entries(dd.sounds || {})) {
      try {
        wavInfo(fromBase64(data));
      } catch (e) {
        throw new Error(`The sound “${name}” is damaged. ${e.message}`);
      }
    }
    await Promise.all([...dd.cards, ...dd.backgrounds].map(async (o) => o.paint && (o.paint = await decodeLayer(o.paint))));
    const stack = Stack.fromDict(dd);
    stack.python = dd.language !== "javascript" && stack.scripts().length > 0;
    return stack;
  }
  fitPaint() {
    for (const o of [...this.backgrounds, ...this.cards]) if (o.paint) o.paint = o.paint.fit(this.w, this.h);
  }
  layer(owner, create = false) {
    if (!owner.paint && create) owner.paint = new PaintLayer(this.w, this.h);
    return owner.paint;
  }
  // A fingerprint of every script ("" when there are none, null when it can't be had).
  async digest() {
    const all = this.scripts();
    if (!all.length) return "";
    if (!globalThis.crypto?.subtle) return null;
    const raw = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(all.join("\0")));
    return [...new Uint8Array(raw)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
}

// ==========================================================================
// Styled text: runs of [start, end, style]
// ==========================================================================
export const STYLE_KEYS = ["font", "size", "bold", "italic", "underline", "fore"];
export const styleOf = (p, over = {}) => {
  const o = { ...p, ...over };
  return { font: o.font || "", size: Math.trunc(o.size || 12), bold: !!o.bold, italic: !!o.italic, underline: !!o.underline, fore: o.fore || "" };
};
const sameStyle = (a, b) => STYLE_KEYS.every((k) => a[k] === b[k]);

export function clipRuns(runs, n) {
  const out = [];
  for (const r of runs || []) {
    if (!Array.isArray(r) || !r[2]) continue;
    const s = Math.max(0, r[0]), e = Math.min(n, r[1]), st = Object.fromEntries(Object.entries(r[2]).filter(([k]) => STYLE_KEYS.includes(k)));
    if (e > s && Object.keys(st).length) out.push([s, e, st]);
  }
  return out.sort((a, b) => a[0] - b[0]);
}
// Style characters start..end; a value of null goes back to the field's own.
export function applyStyle(runs, start, end, change, n) {
  runs = clipRuns(runs, n);
  [start, end] = [Math.max(0, Math.min(start, end)), Math.min(n, Math.max(start, end))];
  if (end <= start) return runs;
  const cuts = [...new Set([0, n, start, end, ...runs.flatMap((r) => [r[0], r[1]])])].sort((a, b) => a - b), out = [];
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1], b = cuts[i], st = {};
    for (const [s, e, d] of runs) if (s <= a && b <= e) Object.assign(st, d);
    if (start <= a && b <= end) for (const [k, v] of Object.entries(change)) v === null ? delete st[k] : (st[k] = v);
    if (!Object.keys(st).length) continue;
    const last = out.at(-1);
    if (last && last[1] === a && Object.keys(last[2]).length === Object.keys(st).length && Object.keys(st).every((k) => last[2][k] === st[k])) last[1] = b;
    else out.push([a, b, st]);
  }
  return out;
}
export function styleAt(runs, i) {
  return Object.assign({}, ...(runs || []).filter(([s, e]) => s <= i && i < e).map((r) => r[2]));
}
// Wrap styled text to `width`: [{segments: [[text, style]], width, height}]
export function richLines(text, runs, base, measure, lineHeight, width) {
  const n = text.length, own = styleOf(base), styles = new Array(n).fill(own);
  for (const [s, e, st] of clipRuns(runs, n)) styles.fill(styleOf(base, st), s, e);
  const segs = (a, b) => {
    const out = [];
    for (let i = a, j; i < b; i = j) {
      j = i + 1;
      while (j < b && (styles[j] === styles[i] || sameStyle(styles[j], styles[i]))) j++;
      out.push([text.slice(i, j), styles[i]]);
    }
    return out;
  };
  const span = (a, b) => segs(a, b).reduce((w, [t, s]) => w + measure(t, s), 0), lines = [];
  let pos = 0;
  for (const para of text.split("\n")) {
    let from = pos;
    for (const m of para.matchAll(/\S+\s*/g)) {
      const ws = pos + m.index, ce = ws + m[0].trimEnd().length;
      while (span(from, ce) > width) {
        if (from < ws) {
          lines.push([from, ws]);
          from = ws;
          continue;
        }
        let k = from + 1;
        while (k < ce && span(from, k + 1) <= width) k++;
        lines.push([from, k]);
        from = k;
        if (k >= ce) break;
      }
    }
    lines.push([from, pos + para.length]);
    pos += para.length + 1;
  }
  return lines.map(([a, b]) => {
    const segments = segs(a, a + text.slice(a, b).trimEnd().length);
    return { segments, width: segments.reduce((w, [t, s]) => w + measure(t, s), 0), height: Math.max(...(segments.length ? segments.map(([, s]) => lineHeight(s)) : [lineHeight(own)])) };
  });
}

// ==========================================================================
// Searching
// ==========================================================================
export function makeMatcher(query, { exact = false, whole = false, regex = false } = {}) {
  if (!query) throw new Error("Type something to look for.");
  let pat = regex ? query : query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (whole) pat = `(?<![\\p{L}\\p{N}_])(?:${pat})(?![\\p{L}\\p{N}_])`;
  try {
    return new RegExp(pat, "g" + (exact ? "" : "i") + (regex ? "m" : "") + (whole ? "u" : ""));
  } catch (e) {
    throw new Error(`That isn't a valid pattern: ${e.message.replace(/^.*: /, "")}`);
  }
}
const matchesIn = (text, matcher) => [...text.matchAll(matcher)].filter((m) => m[0]).map((m) => [m.index, m.index + m[0].length, m]);

function snippet(text, start, end, width = 80) {
  const from = text.lastIndexOf("\n", start - 1) + 1, to = text.indexOf("\n", end), line = text.slice(from, to < 0 ? undefined : to);
  if (line.length <= width) return line.trim();
  const lo = Math.max(0, start - from - Math.floor(width / 3));
  return ((lo ? "…" : "") + line.slice(lo, lo + width) + (lo + width < line.length ? "…" : "")).trim();
}
// Every match, card by card; the scripts of backgrounds and the stack come last.
export function searchStack(stack, matcher, scopes) {
  const hits = [];
  const add = (where, card, owner, key, text) => {
    for (const [start, end] of matchesIn(text, matcher)) hits.push({ where, card, owner, key, start, end, line: text.slice(0, start).split("\n").length, snippet: snippet(text, start, end) });
  };
  for (const card of stack.cards) {
    if (scopes.names) add("card name", card, card, "name", card.name);
    if (scopes.scripts) add("card script", card, card, "script", card.script);
    for (const part of card.allParts()) {
      if (scopes.names) add("name of " + part.kind, card, part, "name", part.name);
      if (scopes.text && ["field", "button", "text"].includes(part.kind)) add(part.kind, card, part, "text", card.get(part, "text"));
      if (scopes.scripts && !card.bg.parts.includes(part)) add(part.kind + " script", card, part, "script", part.script);
    }
  }
  if (scopes.scripts) {
    for (const bg of stack.backgrounds) {
      add("background script", null, bg, "script", bg.script);
      for (const part of bg.parts) add(part.kind + " script", null, part, "script", part.script);
    }
    add("stack script", null, stack, "script", stack.script);
  }
  return hits;
}
export function substitute(text, matcher, by, regex, only) {
  const edits = [];
  let out = "", at = 0;
  for (const [s, e, m] of matchesIn(text, matcher)) {
    if (!only.has(s)) continue;
    const put = regex ? by.replace(/\\n/g, "\n").replace(/[$\\](\d|&)/g, (_, k) => (k === "&" ? m[0] : m[+k] ?? "")) : by;
    out += text.slice(at, s) + put;
    edits.push([s, e, put.length]);
    at = e;
  }
  return [out + text.slice(at), edits];
}
function shiftRuns(runs, edits) {
  const where = (i) => {
    let delta = 0;
    for (const [s, e, n] of edits) {
      if (i <= s) break;
      if (i < e) return s + delta + n;
      delta += n - (e - s);
    }
    return i + delta;
  };
  return (runs || []).map(([s, e, st]) => [where(s), where(e), { ...st }]).filter(([s, e]) => e > s);
}
// Replace the text of hits (names are left alone); how many were replaced.
export function replaceHits(hits, matcher, by, regex) {
  const groups = new Map();
  let count = 0;
  for (const h of hits) {
    if (h.key === "name") continue;
    const key = `${h.owner.id} ${h.key} ${h.key === "script" ? "" : h.card?.id}`;
    groups.set(key, [...(groups.get(key) || []), h]);
  }
  for (const hs of groups.values()) {
    const { owner, card, key } = hs[0], old = key === "script" ? owner.script : card.get(owner, "text");
    const [now, edits] = substitute(old, matcher, by, regex, new Set(hs.map((h) => h.start)));
    if (key === "script") owner.script = now;
    else {
      card.set(owner, "text", now);
      if (owner.kind === "field") card.set(owner, "runs", shiftRuns(card.get(owner, "runs"), edits));
    }
    count += edits.length;
  }
  return count;
}

// ==========================================================================
// Geometry
// ==========================================================================
// Where the pictures of an effect are when it is p (0..1) done: old is the card
// being left, new the one arriving; [x, y, w, h, from x, from y].
export function effectGeometry(name, p, w, h) {
  const [kind, way] = name.split(" "), dx = Math.round(p * w), dy = Math.round(p * h);
  if (kind === "wipe") return { old: { left: [0, 0, w - dx, h, 0, 0], right: [dx, 0, w - dx, h, dx, 0], up: [0, 0, w, h - dy, 0, 0], down: [0, dy, w, h - dy, 0, dy] }[way] };
  if (kind === "push") {
    const [ox, oy] = { left: [-dx, 0], right: [dx, 0], up: [0, -dy], down: [0, dy] }[way];
    return { old: [ox, oy, w, h, 0, 0], new: [ox + (way === "left" ? w : way === "right" ? -w : 0), oy + (way === "up" ? h : way === "down" ? -h : 0), w, h, 0, 0] };
  }
  const q = way === "close" ? 1 - p : p, cw = Math.round(w * q), ch = Math.round(h * q), x = (w - cw) >> 1, y = (h - ch) >> 1, box = [x, y, cw, ch, x, y];
  return way === "close" ? { old: box } : { old: [0, 0, w, h, 0, 0], new: box };
}

export function alignParts(parts, how, ref, area) {
  for (const c of parts) {
    if (how === "left") c.x = ref.x;
    else if (how === "right") c.x = ref.x + ref.w - c.w;
    else if (how === "mid_x") c.x = ref.x + Math.floor((ref.w - c.w) / 2);
    else if (how === "top") c.y = ref.y;
    else if (how === "bottom") c.y = ref.y + ref.h - c.h;
    else if (how === "mid_y") c.y = ref.y + Math.floor((ref.h - c.h) / 2);
    else if (how === "width" || how === "size") c.w = ref.w;
    if (how === "height" || how === "size") c.h = ref.h;
    if (how === "card_x") c.x = Math.max(0, Math.floor((area[0] - c.w) / 2));
    else if (how === "card_y") c.y = Math.max(0, Math.floor((area[1] - c.h) / 2));
  }
  if (how.startsWith("space") && parts.length > 2) {
    const [pos, size] = how === "space_x" ? ["x", "w"] : ["y", "h"], order = [...parts].sort((a, b) => a[pos] - b[pos]), last = order.at(-1);
    const gap = (last[pos] + last[size] - order[0][pos] - order.reduce((n, c) => n + c[size], 0)) / (order.length - 1);
    let at = order[0][pos];
    for (const c of order) {
      c[pos] = Math.round(at);
      at += c[size] + gap;
    }
  }
}

// Points on the card -> [x, y, w, h, fractions] for a part's pts.
export function normalise(points) {
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]), x = Math.min(...xs), y = Math.min(...ys), w = Math.max(1, Math.max(...xs) - x), h = Math.max(1, Math.max(...ys) - y);
  return [x, y, w, h, points.flatMap(([a, b]) => [+((a - x) / w).toFixed(4), +((b - y) / h).toFixed(4)])];
}

export const HANDLES = [["nw", 0, 0], ["n", 1, 0], ["ne", 2, 0], ["e", 2, 1], ["se", 2, 2], ["s", 1, 2], ["sw", 0, 2], ["w", 0, 1]];
export const handlePoints = (p) => HANDLES.map(([name, i, j]) => [name, p.x + ((p.w * i) >> 1), p.y + ((p.h * j) >> 1)]);
export function resized([x, y, w, h], handle, dx, dy, snap, least = 4) {
  let x1 = x, y1 = y, x2 = x + w, y2 = y + h;
  if (handle.includes("w")) x1 = Math.min(snap(x1 + dx), x2 - least);
  if (handle.includes("e")) x2 = Math.max(snap(x2 + dx), x1 + least);
  if (handle.includes("n")) y1 = Math.min(snap(y1 + dy), y2 - least);
  if (handle.includes("s")) y2 = Math.max(snap(y2 + dy), y1 + least);
  return [x1, y1, x2 - x1, y2 - y1];
}

// ==========================================================================
// The sample stack
// ==========================================================================
const HOME_SCRIPT = `function openCard() {
  Visits.value += 1            // a field on this card; .value reads numbers
}

function mouseUp() {
  // the card hears clicks nobody else wanted
}
`;
const COUNTER_SCRIPT = `function mouseUp() {
  play("click")
  Count.value += 1
  if (Count.value === 10) {
    answer("Ten already!  Time for a break?", "Not yet", "Go home")
    if (answer("Back to the start?", "No", "Yes") === "Yes") go("Home")
  }
}
`;
const MOON_SCRIPT = `function mouseUp() {
  // an invisible button laid over the moon: the picture is the click target
  play("chime")
  const n = Moon.value + 1
  Moon.value = n
  Note.text = \`You poked the moon \${n} time\${n === 1 ? "" : "s"}.\`
  Star.visible = !Star.visible
}

function mouseEnter() {
  Note.text = "Click the moon."
}
`;
const CHOICES_SCRIPT = `function update() {
  const f = Sample
  f.bold = OptBold.checked
  f.size = OptShout.checked ? 26 : 18
  f.fore = ColourRed.checked ? "#c02020" : ColourGreen.checked ? "#208020" : "#2040c0"
}

function openCard() {
  update()
}
`;
const click = (code) => `function mouseUp() {\n  ${code}\n}\n`;

function demoIcon(kind) {
  const L = new PaintLayer(18, 18);
  if (kind === "Moon") {
    L.oval(1, 1, 16, 16, 1, [150, 140, 60, 255], [250, 235, 140, 255]);
    L.oval(9, 3, 13, 7, 1, [200, 190, 110, 255], [215, 205, 120, 255]);
  } else {
    L.line(3, 15, 11, 7, 3, [200, 60, 40, 255]);
    L.line(11, 7, 15, 3, 2, [120, 80, 30, 255]);
    L.stamp(3, 15, 3, [40, 40, 40, 255]);
  }
  return L.png;
}

export function demoStack() {
  const st = new Stack("Welcome", 640, 400), put = st.makePart.bind(st);
  st.addSound("click", synthWav([[1000, 35]]));
  st.addSound("chime", synthWav([[880, 150], [1320, 320]]));
  const home = st.cards[0];
  Object.assign(home.bg, { name: "Plain", color: "#f4f0e0" });
  Object.assign(home, { name: "Home", script: HOME_SCRIPT });
  put("text", home, 40, 24, 560, 40, { text: "Welcome to MagicDeck", size: 30, bold: true, font: "Times" });
  put("text", home, 40, 70, 560, 50, { text: "A stack of cards you can browse, change and script in JavaScript.  Pick a card to visit:", size: 14 });
  [["Counter", "A button, a field and a script", "push left"], ["Moon", "An invisible button over a picture", "iris open"], ["Choices", "Check boxes, radio buttons, styles", "wipe right"],
    ["Scribbles", "Graphics: shapes, lines, polygons", "wipe down"], ["Paint", "A bitmap layer under the objects", "iris open"]].forEach(([card, why, effect], i) => {
    const y = 126 + i * 42, icon = card === "Moon" || card === "Paint" ? demoIcon(card) : "";
    put("button", home, 40, y, 150, 32, { text: card, style: "round", name: "Go" + card, icon, script: click(`go("${card}", {effect: "${effect}"})`) });
    put("text", home, 210, y + 6, 380, 24, { text: why, size: 14, name: "Why" + card });
  });
  put("text", home, 40, 340, 200, 24, { text: "Times you have been here:", size: 12 });
  put("field", home, 244, 338, 40, 24, { text: "0", style: "rect", locked: true, name: "Visits", align: "center" });

  // a shared background with Back / Home / Next buttons
  const nav = st.newBackground("Navigation", "#e8efff");
  let last = home;
  const [counter, moon, choices, scribbles, paint] = ["Counter", "Moon", "Choices", "Scribbles", "Paint"].map((n) => (last = st.newCard(last, nav, n)));
  for (const [text, name, x, code] of [["◀ Back", "BackBtn", 20, 'back({effect: "push right"})'], ["Home", "HomeBtn", 100, 'go("Home", {effect: "iris close"})'], ["Next ▶", "NextBtn", 550, 'nextCard({effect: "push left"})']])
    put("button", counter, x, 360, 70, 26, { text, name, style: "system", background: true, script: click(code) });
  put("text", counter, 190, 362, 260, 22, { text: "MagicDeck tour", size: 12, background: true, name: "Heading", align: "center" });

  put("text", counter, 40, 24, 400, 36, { text: "Counter", size: 26, bold: true });
  put("text", counter, 40, 70, 560, 40, { text: "Each click runs the button's mouseUp() function.", size: 14 });
  put("field", counter, 40, 130, 120, 60, { text: "0", style: "shadow", locked: true, name: "Count", size: 36, align: "center", back: "#ffffff" });
  put("button", counter, 180, 138, 110, 44, { text: "Count up", style: "shadow", name: "Up", script: COUNTER_SCRIPT });
  put("button", counter, 300, 138, 110, 44, { text: "Reset", style: "rectangle", name: "Reset", script: click("Count.value = 0") });
  put("text", counter, 40, 220, 560, 90, { size: 12, text: "Count is a field; Count.value reads it as a number and sets it from one.\nanswer() asks a question and returns the button pressed; go() visits a card." });

  put("text", moon, 40, 24, 400, 36, { text: "The Moon", size: 26, bold: true });
  put("rect", moon, 40, 80, 560, 260, { fill: "#101a40", name: "Sky" });
  put("oval", moon, 420, 110, 120, 120, { fill: "#f6f1c8", outline: "#d8d29a", width: 2, name: "MoonPicture" });
  put("oval", moon, 450, 140, 26, 26, { fill: "#dcd6a8", outline: "", name: "Crater1" });
  put("oval", moon, 490, 176, 18, 18, { fill: "#dcd6a8", outline: "", name: "Crater2" });
  put("poly", moon, 120, 130, 40, 40, { fill: "#ffe066", outline: "#ffe066", name: "Star" });
  put("button", moon, 420, 110, 120, 120, { style: "transparent", show_name: false, name: "Moon", text: "0", script: MOON_SCRIPT });
  put("field", moon, 60, 290, 360, 30, { text: "Click the moon.", style: "transparent", locked: true, name: "Note", fore: "#ffffff", size: 14 });

  put("text", choices, 40, 24, 400, 36, { text: "Choices", size: 26, bold: true });
  ["Bold", "Shout"].forEach((text, i) => put("button", choices, 40, 90 + i * 30, 140, 24, { text, style: "checkbox", name: "Opt" + text, script: click("update()") }));
  ["Red", "Green", "Blue"].forEach((text, i) => put("button", choices, 220, 90 + i * 30, 100, 24, { text, style: "radio", name: "Colour" + text, group: "colour", hilite: !i, script: click("update()") }));
  put("field", choices, 40, 200, 560, 90, { style: "scroll", name: "Sample", text: "Type here: this field is editable.", size: 18 });
  choices.script = CHOICES_SCRIPT;
  put("text", choices, 40, 310, 560, 40, { size: 12, text: "A card script can define its own helper functions, like update()." });
  put("field", choices, 330, 80, 270, 100, { style: "shadow", locked: true, name: "Fancy", size: 13,
    text: "One field can mix fonts, sizes, colours, bold, italic and underline: select text while you edit and use the Text menu.",
    runs: [[18, 23, { font: "Times", size: 20 }], [32, 39, { fore: "#c02020" }], [41, 45, { bold: true }], [47, 53, { italic: true }], [58, 67, { underline: true }]] });

  put("text", scribbles, 40, 24, 400, 36, { text: "Scribbles", size: 26, bold: true });
  put("rect", scribbles, 40, 80, 120, 80, { fill: "#ffd9d9", outline: "#a02020", width: 3 });
  put("round", scribbles, 180, 80, 120, 80, { fill: "#d9ffd9", outline: "#208020", width: 2 });
  put("oval", scribbles, 320, 80, 120, 80, { fill: "#d9d9ff", outline: "#2020a0", width: 2 });
  put("poly", scribbles, 460, 80, 110, 90, { fill: "#ffeeb0", outline: "#b08000", width: 2 });
  put("line", scribbles, 40, 200, 200, 100, { outline: "#444444", width: 3, arrow: "last" });
  put("pencil", scribbles, 270, 200, 300, 100, { outline: "#8030a0", width: 3, pts: Array.from({ length: 11 }, (_, i) => [i / 10, i % 2 ? 0.3 : 0.8]).flat() });
  put("text", scribbles, 40, 316, 560, 30, { size: 12, text: "Graphics have no scripts: lay a transparent button over one to make it live." });

  put("text", paint, 40, 24, 400, 36, { text: "Paint", size: 26, bold: true });
  put("text", paint, 40, 66, 340, 70, { size: 13, text: "This picture is the card's paint layer.  Choose a Paint tool in the palette and draw on it; Edit Background (Cmd+B) paints on the background instead." });
  put("button", paint, 440, 300, 150, 32, { text: "Clear my painting", style: "round", name: "Wipe", script: click("card.clearPaint()") });
  const art = st.layer(paint, true), ink = [0, 0, 0, 255];
  art.oval(60, 150, 340, 420, 1, [30, 140, 60, 255], [60, 180, 80, 255]);
  art.oval(430, 60, 530, 160, 3, [230, 140, 20, 255], [255, 210, 40, 255]);
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6, at = (r) => [Math.trunc(480 + r * Math.cos(a)), Math.trunc(110 + r * Math.sin(a))];
    art.line(...at(62), ...at(86), 3, [255, 190, 30, 255]);
  }
  art.oval(150, 190, 250, 290, 3, ink, [255, 225, 90, 255]);
  art.stamp(185, 225, 8, ink);
  art.stamp(215, 225, 8, ink);
  for (const l of [[172, 255, 185, 266], [185, 266, 215, 266], [215, 266, 228, 255]]) art.line(...l, 3, ink);
  st.layer(nav, true).fillRect(0, 352, st.w - 1, 353, [120, 140, 200, 255]);
  return st;
}
