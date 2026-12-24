// Easel: black-and-white painting in the manner of 1984.  After demo_easel.py.
//
// A page of 576 by 720 square dots, 38 patterns and twenty tools; the engine is
// ../bits.js.  Shift, Option and Command change what the tools do, and can be
// "held down" from the Goodies menu where there is no keyboard.
import * as fs from "../fs.js";
import * as d from "../draw.js";
import * as B from "../bits.js";
import { getTheme } from "../theme.js";
import { Button as Btn, Label, Radio, Slider, Stage, Var, clamp, col, h, row, soon } from "../ui.js";
import { alert, askForm, confirm, dialog, openFile } from "../dialogs.js";
import { round } from "../pyish.js";
import { accessoryItems, bitPages, copyItem, fontMenus, holdMenu, itemPicture, mods, pasteItem, pictureItem, printPages } from "../accessories.js";
import { Doc, loadImage, toBlob } from "./common.js";
import { ART } from "./easel-art.js";

const { Bits, BLACK, WHITE, GRAY, PAGE_W: W, PAGE_H: H, show } = B;
const FAT = 8, WIDTHS = [0, 1, 2, 4, 8], GAPS = { 0: 1, 1: 2, 2: 4, 4: 8, 8: 16 }, UNDO = 40;
const TOOLS = [["lasso", "Lasso"], ["marquee", "Marquee"], ["hand", "Hand"], ["text", "Text"], ["fill", "Paint can"], ["spray", "Spray can"],
  ["brush", "Brush"], ["pencil", "Pencil"], ["line", "Line"], ["eraser", "Eraser"], ["rect", "Rectangle"], ["frect", "Filled rectangle"],
  ["rrect", "Rounded rectangle"], ["frrect", "Filled rounded rectangle"], ["oval", "Oval"], ["foval", "Filled oval"], ["free", "Freehand shape"],
  ["ffree", "Filled freehand shape"], ["poly", "Polygon"], ["fpoly", "Filled polygon"]];
const NAMES = Object.fromEntries(TOOLS), SHAPES = new Set(["rect", "rrect", "oval", "free", "poly"]);
const filled = (key) => !SHAPES.has(key);
const boxy = new Set(["line", "rect", "frect", "rrect", "frrect", "oval", "foval"]), freehand = new Set(["pencil", "brush", "eraser", "spray"]);

// ---- brushes ------------------------------------------------------------------
const BRUSHES = (() => {
  const out = [], add = (spans) => out.push(new Bits(16, 16).fill(spans));
  for (const n of [16, 12, 8, 4]) add(B.rect_spans(8 - n / 2, 8 - n / 2, 8 + n / 2, 8 + n / 2));
  for (const n of [15, 11, 7, 5]) add(B.oval_spans(8 - (n + 1) / 2, 8 - (n + 1) / 2, 8 - (n + 1) / 2 + n, 8 - (n + 1) / 2 + n));
  for (const n of [16, 12, 8, 4]) add(B.rect_spans(8, 8 - n / 2, 9, 8 + n / 2));
  for (const n of [16, 12, 8, 4]) add(B.rect_spans(8 - n / 2, 8, 8 + n / 2, 9));
  for (const s of [1, -1]) for (const n of [15, 11, 7, 3]) add(B.stroke_spans([[8 - (n >> 1), 8 + s * (n >> 1)], [8 + (n >> 1), 8 - s * (n >> 1)]]));
  for (const [step, n] of [[2, 14], [3, 15], [4, 12], [5, 15]]) {
    const dots = [];
    for (let x = 8 - (n >> 1); x <= 8 + (n >> 1); x += step) dots.push([8, x, x + 1]);
    add(dots);
  }
  for (const step of [3, 4, 5, 7]) {
    const dots = [];
    for (let y = 1; y < 16; y += step) for (let x = 1; x < 16; x += step) dots.push([y, x, x + 1]);
    add(dots);
  }
  return out;
})();

// ---- shapes ---------------------------------------------------------------------
export function shape_spans(tool, x0, y0, x1, y1, inset = 0) {
  const a = Math.min(x0, x1) + inset, b = Math.max(x0, x1) + 1 - inset, c = Math.min(y0, y1) + inset, e = Math.max(y0, y1) + 1 - inset;
  if (a >= b || c >= e) return [];
  if (tool === "rect") return B.rect_spans(a, c, b, e);
  if (tool === "rrect") return B.round_rect_spans(a, c, b, e, Math.max(1, 8 - inset));
  return B.oval_spans(a, c, b, e);
}
// tool: rect, rrect, oval, free or poly.  fill: a pattern or null; width 0 has no border.
export function draw_shape(page, tool, points, width, fill = null, border = BLACK, mode = "copy", closed = true) {
  if (tool === "rect" || tool === "rrect" || tool === "oval") {
    const c = [...points[0], ...points.at(-1)], outer = page.mask(shape_spans(tool, ...c));
    let inner = width ? page.mask(shape_spans(tool, ...c, width)) : outer;
    if (width && tool !== "rect") inner = inner.and(outer.eroded()); // the rim always belongs to the border
    if (fill) page.fill(mode === "copy" ? outer : inner, fill, mode);
    if (width) page.fill(outer.minus(inner), border, mode);
    return;
  }
  if (fill) page.fill(B.poly_spans(points), fill, mode);
  if (width) page.fill(B.stroke_spans(points, width, closed), border, mode);
}
function constrain(tool, x0, y0, x, y) {
  const dx = x - x0, dy = y - y0, n = Math.max(Math.abs(dx), Math.abs(dy));
  if (tool === "line" || tool === "poly") {
    if (Math.abs(dx) > 2 * Math.abs(dy)) return [x, y0];
    if (Math.abs(dy) > 2 * Math.abs(dx)) return [x0, y];
  }
  return [x0 + (dx >= 0 ? n : -n), y0 + (dy >= 0 ? n : -n)];
}

// ---- the page and its selection ----------------------------------------------------
class Selection {
  constructor(bits, mask, x, y, mode) {
    Object.assign(this, { bits, mask, x, y, mode });
  }
  copy() {
    return new Selection(this.bits.copy(), this.mask.copy(), this.x, this.y, this.mode);
  }
  near(x, y, reach = 0) {
    for (let i = -reach; i <= reach; i++) for (let j = -reach; j <= reach; j++) if (this.mask.get(x - this.x + i, y - this.y + j)) return true;
    return false;
  }
  stamp(page) {
    page.blit(this.bits, this.x, this.y, "copy", this.mask);
  }
}
export class Page {
  constructor(bits = new Bits(W, H)) {
    Object.assign(this, { bits, sel: null, done: [], undone: [], lastWasUndo: false });
  }
  state() {
    return [this.bits.copy(), this.sel && this.sel.copy()];
  }
  checkpoint() {
    this.done.push(this.state());
    if (this.done.length > UNDO) this.done.shift();
    this.undone.length = 0;
    this.lastWasUndo = false;
    this.changed?.();
  }
  step(from, to, undo) {
    if (!from.length) return;
    to.push(this.state());
    [this.bits, this.sel] = from.pop();
    this.lastWasUndo = undo;
    this.changed?.();
  }
  undo() {
    this.step(this.done, this.undone, true);
  }
  redo() {
    this.step(this.undone, this.done, false);
  }
  // The tilde key: undo the last change, or put it back.
  flicker() {
    this.lastWasUndo && this.undone.length ? this.redo() : this.undo();
  }
  composite() {
    const b = this.bits.copy();
    this.sel?.stamp(b);
    return b;
  }
  drop() {
    this.sel?.stamp(this.bits);
    this.sel = null;
  }
  lift(mask, box, mode) {
    const m = mask.crop(...box);
    this.sel = new Selection(this.bits.crop(...box).and(m), m, box[0], box[1], mode);
    this.bits.blit(m, box[0], box[1], "clear");
  }
  // Marquee: corners in any order.  `shrink` pulls it in around the black it holds.
  selectBox(xa, ya, xb, yb, shrink = false) {
    this.drop();
    let x0 = clamp(Math.min(xa, xb), 0, W), x1 = clamp(Math.max(xa, xb), 0, W), y0 = clamp(Math.min(ya, yb), 0, H), y1 = clamp(Math.max(ya, yb), 0, H);
    if (shrink) {
      const b = this.bits.crop(x0, y0, x1, y1).bbox();
      if (!b) return;
      [x0, y0, x1, y1] = [x0 + b[0], y0 + b[1], x0 + b[2], y0 + b[3]];
    }
    if (x1 > x0 && y1 > y0) this.lift(Bits.solid(W, H), [x0, y0, x1, y1], "marquee");
  }
  selectLasso(points) {
    this.drop();
    const m = this.bits.lasso(points);
    if (m) this.lift(m, m.bbox(), "lasso");
  }
  paste(bits, mask, x, y, mode) {
    this.drop();
    this.sel = new Selection(bits.and(mask), mask, x, y, mode);
  }
  // invert, fill, trace, shadow, flip_h, flip_v or rotate the selection
  edit(what, pattern = BLACK) {
    const s = this.sel;
    if (!s) return false;
    this.checkpoint();
    if (what === "invert") s.bits = s.bits.with(s.mask, (a, b) => a ^ b);
    else if (what === "fill") s.bits.fill(s.mask, pattern, "copy", { origin: [-s.x, -s.y] });
    else if (what === "trace" || what === "shadow") {
      if (s.mode === "lasso") { // room for the outline to grow into
        const n = what === "shadow" ? 2 : 1, wide = [-n, -n, s.bits.w + n, s.bits.h + n];
        s.bits = s.bits.crop(...wide);
        s.mask = s.mask.crop(...wide);
        s.x -= n;
        s.y -= n;
        for (let i = 0; i < n; i++) s.mask = s.mask.grown();
      }
      s.bits = s.bits.traced(what === "shadow").and(s.mask);
    } else {
      const f = (b) => (what === "flip_h" ? b.flipped_h() : what === "flip_v" ? b.flipped_v() : b.rotated());
      const { w, h: ht } = s.bits;
      s.bits = f(s.bits);
      s.mask = f(s.mask);
      s.x += Math.floor((w - s.bits.w) / 2);
      s.y += Math.floor((ht - s.bits.h) / 2);
    }
    return true;
  }
  clear() {
    if (!this.sel) return;
    this.checkpoint();
    this.sel = null;
  }
  // Leave copies of the selection every `gap` dots on the way to (x, y).
  trail(x, y, gap) {
    const s = this.sel;
    while (Math.max(Math.abs(x - s.x), Math.abs(y - s.y)) >= gap) {
      const dx = x - s.x, dy = y - s.y, n = Math.max(Math.abs(dx), Math.abs(dy));
      s.stamp(this.bits);
      s.x += round((dx * gap) / n);
      s.y += round((dy * gap) / n);
    }
  }
}
// The 8 by 8 pattern found around (x, y), lined up as painting would lay it.
function pickUp(page, x, y) {
  const out = new Uint8Array(8);
  for (let j = Math.max(0, y - 4); j < y + 4; j++) for (let i = Math.max(0, x - 4); i < x + 4; i++) if (page.get(i, j)) out[j % 8] |= 0x80 >> i % 8;
  return out;
}
function mirrored(x, y, cx, cy, axes) {
  const pts = [[x, y]];
  for (const a of axes) for (const [px, py] of [...pts]) {
    const q = { "|": [2 * cx - px, py], "-": [px, 2 * cy - py], "\\": [cx + py - cy, cy + px - cx], "/": [cx - py + cy, cy - px + cx] }[a];
    if (!pts.some((p) => p[0] === q[0] && p[1] === q[1])) pts.push(q);
  }
  return pts;
}

// Turn a grey picture into dots: size, brightness, contrast and method.
export async function digitizer(grey, title = "Digitize Picture") {
  const method = new Var(grey.is_two_tone() ? "line" : "dither"), info = Label("", { className: "label small" });
  const biggest = Math.max(10, Math.trunc(Math.min(W / grey.w, H / grey.h, 4) * 100));
  const start = clamp(Math.trunc(Math.min(440 / grey.w, 330 / grey.h, 1) * 100), 10, biggest);
  let bits = null, timer = 0;
  const view = Stage((c, w, ht) => {
    c.create_rectangle(0, 0, w, ht, { fill: "#ffffff" });
    if (bits) show(c, bits, Math.floor((w - bits.w) / 2), Math.floor((ht - bits.h) / 2));
    d.frame(c, 0, 0, w - 1, ht - 1, "#000000");
  }, { width: 300, height: 300 });
  const update = () => {
    timer = 0;
    const k = size.value / 100;
    bits = grey.resized(clamp(Math.round(grey.w * k), 1, W), clamp(Math.round(grey.h * k), 1, H)).to_bits(method.value, bright.value, contrast.value);
    info.textContent = `${bits.w} × ${bits.h} dots, ${(bits.w / 72).toFixed(2)} × ${(bits.h / 72).toFixed(2)} inches`;
    soon(view);
  };
  const later = () => (timer ||= setTimeout(update, 80));
  const slider = (min, max, value) => Slider({ min, max, value, step: 1, page: 10, onchange: later });
  const size = slider(Math.max(1, Math.floor(biggest / 20)), biggest, start), bright = slider(-100, 100, 0), contrast = slider(-100, 100, 0);
  method.watch(later);
  update();
  const side = col(Radio("Scattered dots", method, "dither"), Radio("Even screen", method, "halftone"), Radio("Black and white only", method, "line"),
    ...[["Size", size], ["Brightness", bright], ["Contrast", contrast]].flatMap(([t, s]) => [Label(t), h("div.slider-box", s)]), info);
  const got = await dialog(h("div.row.top.wrap", view, side), { title, buttons: ["Cancel", "OK"] });
  if (timer) clearTimeout(timer), update();
  return got === "OK" ? bits : null;
}
export const PICTURES = [".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp", ".svg"];

const POLY = [[1, 3], [9, 1], [7, 6], [16, 5], [16, 12], [1, 12]], FREE = [[1, 5], [4, 1], [8, 4], [12, 1], [16, 4], [15, 9], [9, 13], [3, 11]];
function toolIcon(key) {
  if (ART[key]) return ART[key].split(" ");
  const b = new Bits(18, 14);
  if (key === "marquee") {
    draw_shape(b, "rect", [[1, 1], [16, 12]], 1);
    for (let i = 3; i < 18; i += 4) b.fill([[1, i, i + 1], [12, i, i + 1], [i, 1, 2], [i, 16, 17]], WHITE);
  } else if (key === "line") b.fill(B.stroke_spans([[1, 1], [16, 12]]));
  else {
    const kind = filled(key) ? key.slice(1) : key;
    draw_shape(b, kind, { poly: POLY, free: B.smooth_points(FREE, true) }[kind] || [[1, 1], [16, 12]], 1, filled(key) ? GRAY : null);
  }
  return b.rows();
}
const icons = {};

const SHORT_CUTS = `Shift\tstraight lines, squares, circles; drag one way only
Option\tborders in the pattern; drag a copy
Command\tpaint see-through; stretch a selection
Option-Command\tdrag a trail of copies, spaced by the line width
\` or ~\tundo, then redo
Backspace\tclear the selection
Arrow keys\tnudge the selection one dot

Double-click:
Marquee\tselect the whole window
Eraser\tclear the window
Hand\tshow the page
Pencil\tFatBits
Brush\tbrush shapes
A pattern\tedit it

In FatBits, Option is the hand, and a click in the small
picture (or Command-click with the pencil) goes back.
No keyboard?  Goodies > Hold Down does the same.`;

let made = 0;
export default async function easel(app, file) {
  app.aboutText = "Black-and-white painting, one dot at a time.  Goodies > Short Cuts lists what the Shift, Option and Command keys do.";
  await open(app, file);
}

async function open(app, file) {
  let page = new Page(), patterns = B.PATTERNS.map((p) => p.slice()), pat = 0, tool = "pencil", width = 1, brush = 5, mirrors = "";
  let ox = 0, oy = 0, under = null, drag = null, preview = null, poly = null, text = null, editor = null, phase = 0;
  const grid = new Var(false), double = new Var(false), fat = new Var(false), tracing = new Var(true);
  const font = new Var("Geneva"), size = new Var(12), align = new Var("left");
  const styles = Object.fromEntries(B.STYLES.map((s) => [s, new Var(false)]));
  const pattern = () => patterns[pat], zoom = () => (fat.value ? FAT : double.value ? 2 : 1);

  // ---- looking at the page
  const viewSize = () => {
    const z = zoom();
    return [clamp(Math.floor((view.clientWidth - 2) / z), 8, W), clamp(Math.floor((view.clientHeight - 2) / z), 8, H)];
  };
  const scrollTo = (x, y) => {
    const [w, ht] = viewSize();
    ox = clamp(Math.trunc(x), 0, W - w);
    oy = clamp(Math.trunc(y), 0, H - ht);
    render();
  };
  const setFat = (on, x, y) => {
    const s = page.sel;
    let [w, ht] = viewSize();
    if (x === undefined) [x, y] = s ? [s.x + (s.bits.w >> 1), s.y + (s.bits.h >> 1)] : [ox + (w >> 1), oy + (ht >> 1)];
    fat.value = on;
    [w, ht] = viewSize();
    scrollTo(x - (w >> 1), y - (ht >> 1));
  };
  const picture = () => {
    const b = page.composite();
    preview?.(b);
    if (text) drawText(b);
    return b;
  };
  const view = Stage((c, cw, ch) => {
    c.create_rectangle(0, 0, cw, ch, { fill: "#ffffff" });
    const b = picture(), [w, ht] = viewSize(), s = page.sel;
    ox = clamp(ox, 0, W - w);
    oy = clamp(oy, 0, H - ht);
    if (s && drag?.kind !== "trail") {
      const ants = Uint8Array.from({ length: 8 }, (_, i) => (0xf0f0 >> (i + phase) % 8) & 255);
      b.fill(new Bits(W, H).blit(s.mask.minus(s.mask.eroded()), s.x, s.y), ants);
    }
    if (text && phase & 4) {
      const [x, y, n] = caret();
      b.box(x, y, x + 1, y + n, BLACK, "xor");
    }
    const z = zoom(), part = [ox, oy, ox + w, oy + ht], seen = b.crop(...part);
    show(c, seen, 1, 1, z, { grid: fat.value, under: under && tracing.value ? under.crop(...part) : null });
    if (fat.value) show(c, new Bits(w + 2, ht + 2).box(0, 0, w + 2, ht + 2).blit(seen, 1, 1), 1, 1);
    d.frame(c, 0, 0, cw - 1, ch - 1, "#000000");
  }, { down: press, move, up: release, hover, dbl: doubleClick, tab: true, wheel(x, y, e) {
    const n = 1 / zoom(), side = e.shiftKey && !e.deltaX;
    ox += (side ? e.deltaY : e.deltaX) * n;
    oy += side ? 0 : e.deltaY * n;
    scrollTo(ox, oy);
  } });
  view.style.flex = "1";
  const render = () => soon(view);
  const status = h("div.status");
  const tell = (xy = null, wh = null) => {
    status.textContent = [NAMES[tool], grid.value && "Grid", xy && xy.join(", "), wh && `${wh[0]} × ${wh[1]} dots  (${(wh[0] / 72).toFixed(2)} × ${(wh[1] / 72).toFixed(2)} in)`].filter(Boolean).join("    ");
  };
  app.every(110, () => {
    phase = (phase + 1) % 8;
    if (win.closed) return;
    if (page.sel || text) render();
    if (drag?.kind === "spray") spray(...drag.last);
  });
  const toPage = (x, y, snap = false) => {
    const z = zoom(), p = [ox + Math.floor((x - 1) / z), oy + Math.floor((y - 1) / z)];
    return snap && grid.value ? p.map((v) => Math.floor((v + 4) / 8) * 8) : p;
  };

  // ---- tools
  const finish = () => {
    endText();
    endPoly();
    page.drop();
  };
  const setTool = (key) => {
    endText();
    endPoly();
    if (!["lasso", "marquee", "hand"].includes(key)) page.drop();
    tool = key;
    view.style.cursor = { hand: "grab", text: "text" }[key] || "crosshair";
    soon(tools);
    render();
    tell();
  };
  const toolDouble = (key) => {
    const [w, ht] = viewSize();
    if (key === "marquee") page.selectBox(ox, oy, ox + w, oy + ht);
    else if (key === "eraser") {
      page.checkpoint();
      page.bits.box(ox, oy, ox + w, oy + ht, WHITE);
    } else if (key === "hand") showPage();
    else if (key === "pencil") setFat(!fat.value);
    else if (key === "brush") chooseBrush();
    render();
  };
  function press(px, py, e) {
    const { shift, option, command } = mods(e), at = toPage(px, py), [x, y] = at;
    if (editor) return editor.set(pickUp(picture(), x, y)), false;
    if (fat.value) {
      const [w, ht] = viewSize();
      if (px <= w + 2 && py <= ht + 2) return setFat(false), false;
    }
    if (tool === "pencil" && command) return setFat(!fat.value, x, y), false;
    if (tool === "hand" || (fat.value && option && tool === "pencil")) {
      drag = { kind: "hand", start: [px, py], at: [ox, oy] };
      return;
    }
    if (tool === "lasso" || tool === "marquee") return pressSelect(at, option, command);
    if (tool === "text") {
      endText();
      const [tx, ty] = toPage(px, py, true);
      text = { x: tx, y: ty - B.face(font.value, size.value).ascent, s: "" };
      phase = 4;
      typist.focus();
      e.preventDefault();
      render();
      return false;
    }
    page.drop();
    if (tool === "poly" || tool === "fpoly") return pressPoly(px, py, shift, option, command), false;
    page.checkpoint();
    const mode = command ? "or" : "copy";
    if (tool === "fill") {
      page.bits.fill(page.bits.flood(x, y), pattern(), mode);
      render();
      return false;
    }
    drag = { kind: tool, start: at, last: at, mode, axis: null, border: option ? pattern() : BLACK };
    if (tool === "pencil") drag.ink = page.bits.get(x, y) ? 0 : 1;
    else if (tool === "brush") {
      const [w, ht] = viewSize();
      drag.centre = [ox + (w >> 1), oy + (ht >> 1)];
    } else if (boxy.has(tool)) drag.start = toPage(px, py, true);
    else if (tool === "free" || tool === "ffree") drag.points = [at];
    if (freehand.has(tool)) draw(e, x, y);
  }
  const snap8 = (v) => Math.floor((v + 4) / 8) * 8;
  // Pencil, brush, eraser and spray can, from the last point to here.
  function draw(e, x, y) {
    const b = page.bits, [sx, sy] = drag.start;
    if (mods(e).shift) { // stay on one line
      if (!drag.axis && Math.max(Math.abs(x - sx), Math.abs(y - sy)) > 2) drag.axis = Math.abs(x - sx) >= Math.abs(y - sy) ? "x" : "y";
      [x, y] = [drag.axis === "x" ? x : sx, drag.axis === "y" ? y : sy];
    }
    let path = B.line_points(...drag.last, x, y);
    if (drag.kind === "pencil") for (const [px, py] of path) b.set(px, py, drag.ink);
    else if (drag.kind === "spray") path.forEach((p, i) => i % 3 === 0 && spray(...p));
    else {
      if (drag.kind === "eraser") for (let [px, py] of path) {
        [px, py] = grid.value ? [snap8(px - 8), snap8(py - 8)] : [px - 8, py - 8];
        b.box(px, py, px + 16, py + 16, WHITE);
      } else {
        if (grid.value) path = path.map((p) => p.map(snap8));
        const m = new Bits(W, H), pts = mirrors ? path.flatMap((p) => mirrored(...p, ...drag.centre, mirrors)) : path;
        for (const [px, py] of pts) m.blit(BRUSHES[brush], px - 8, py - 8, "or");
        b.fill(m, pattern(), drag.mode);
      }
    }
    drag.last = [x, y];
    render();
  }
  function spray(x, y) {
    const spans = [];
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * 2 * Math.PI, r = 8 * Math.sqrt(Math.random()), px = Math.trunc(x + r * Math.cos(a));
      spans.push([Math.trunc(y + r * Math.sin(a)), px, px + 1]);
    }
    page.bits.fill(spans, pattern(), drag.mode);
    render();
  }
  function move(px, py, e) {
    if (!drag) return;
    const { kind } = drag;
    let [x, y] = toPage(px, py);
    if (kind === "hand") scrollTo(drag.at[0] - (px - drag.start[0]) / zoom(), drag.at[1] - (py - drag.start[1]) / zoom());
    else if (freehand.has(kind)) {
      draw(e, x, y);
      tell([x, y]);
    } else if (drag.points) {
      const pts = drag.points, border = drag.border, last = pts.at(-1);
      if (x !== last[0] || y !== last[1]) pts.push([x, y]);
      preview = kind === "lasso" ? (b) => b.fill(B.stroke_spans(pts), BLACK, "xor") : (b) => b.fill(B.stroke_spans(pts, Math.max(1, width)), border);
      render();
    } else if (kind === "marquee") {
      const from = drag.start;
      if (mods(e).shift) [x, y] = constrain("rect", ...from, x, y);
      drag.end = [x, y];
      preview = (b) => draw_shape(b, "rect", [from, [x, y]], 1, null, GRAY);
      tell([x, y], [Math.abs(x - from[0]), Math.abs(y - from[1])]);
      render();
    } else if (["move", "trail", "stretch"].includes(kind)) dragSelection(e, x, y);
    else {
      const from = drag.start, { border, mode } = drag;
      [x, y] = toPage(px, py, true);
      if (mods(e).shift) [x, y] = constrain(kind, ...from, x, y);
      if (kind === "line") preview = (b) => b.fill(B.stroke_spans([from, [x, y]], Math.max(1, width)), border, mode);
      else preview = (b) => draw_shape(b, filled(kind) ? kind.slice(1) : kind, [from, [x, y]], width, filled(kind) ? pattern() : null, border, mode);
      tell([x, y], [Math.abs(x - from[0]) + 1, Math.abs(y - from[1]) + 1]);
      render();
    }
  }
  function release() {
    const g = drag, p = preview;
    drag = preview = null;
    if (!g) return;
    if (boxy.has(g.kind)) p ? p(page.bits) : page.bits.fill([[g.start[1], g.start[0], g.start[0] + 1]], g.border, g.mode);
    else if (g.kind === "free" || g.kind === "ffree") draw_shape(page.bits, "free", g.points, width, g.kind === "ffree" ? pattern() : null, g.border, g.mode, false);
    else if (g.kind === "lasso") page.selectLasso(g.points);
    else if (g.kind === "marquee" && g.end) page.selectBox(...g.start, ...g.end, g.shrink);
    render();
  }

  // ---- polygons: a click for each corner
  function pressPoly(px, py, shift, option, command) {
    let [x, y] = toPage(px, py, true);
    if (!poly) {
      poly = { points: [[x, y]], filled: tool === "fpoly", border: option ? pattern() : BLACK, mode: command ? "or" : "copy" };
      return;
    }
    const pts = poly.points, last = pts.at(-1);
    if (shift) [x, y] = constrain("poly", ...last, x, y);
    if (pts.length > 2 && Math.max(Math.abs(x - pts[0][0]), Math.abs(y - pts[0][1])) <= 3) {
      pts.push(pts[0]);
      endPoly();
    } else if (x === last[0] && y === last[1]) endPoly();
    else {
      pts.push([x, y]);
      polyTip([x, y]);
    }
  }
  function polyTip(tip) {
    const pts = [...poly.points, tip], { border } = poly;
    preview = (b) => b.fill(B.stroke_spans(pts, Math.max(1, width)), border);
    render();
  }
  function endPoly() {
    const p = poly;
    if (!p) return;
    poly = preview = null;
    if (p.points.length > 1) {
      page.checkpoint();
      draw_shape(page.bits, "poly", p.points, width, p.filled ? pattern() : null, p.border, p.mode, p.filled);
    }
    render();
  }
  function doubleClick() {
    if (poly) endPoly();
  }
  function hover(px, py, e) {
    if (px < 0) return tell();
    const [x, y] = toPage(px, py), s = page.sel;
    if (poly) {
      let tip = toPage(px, py, true);
      if (mods(e).shift) tip = constrain("poly", ...poly.points.at(-1), ...tip);
      polyTip(tip);
    }
    if (tool === "lasso" || tool === "marquee") view.style.cursor = s && s.near(x, y, 3) ? "default" : "crosshair";
    tell([x, y], s && [s.bits.w, s.bits.h]);
  }

  // ---- the selection
  function pressSelect([x, y], option, command) {
    const s = page.sel;
    if (s && s.near(x, y, 3)) {
      page.checkpoint();
      const kind = option && command ? "trail" : command ? "stretch" : "move", { w, h: ht } = s.bits;
      drag = { kind, start: [x, y], at: [s.x, s.y], axis: null };
      if (kind === "stretch") Object.assign(drag, { bits: s.bits, mask: s.mask, box: [s.x, s.y, w, ht],
        left: (x - s.x) * 3 < w, top: (y - s.y) * 3 < ht, midx: w <= (x - s.x) * 3 && (x - s.x) * 3 <= 2 * w, midy: ht <= (y - s.y) * 3 && (y - s.y) * 3 <= 2 * ht });
      else if (option) s.stamp(page.bits); // the copy left behind
      return;
    }
    page.drop();
    drag = tool === "marquee" ? { kind: "marquee", start: [x, y], shrink: command } : { kind: "lasso", points: [[x, y]] };
    render();
  }
  function dragSelection(e, x, y) {
    const s = page.sel, { shift } = mods(e);
    let dx = x - drag.start[0], dy = y - drag.start[1];
    if (drag.kind === "stretch") return stretch(dx, dy, shift);
    if (shift) {
      if (!drag.axis && Math.max(Math.abs(dx), Math.abs(dy)) > 2) drag.axis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
      [dx, dy] = [drag.axis === "x" ? dx : 0, drag.axis === "y" ? dy : 0];
    }
    if (grid.value) [dx, dy] = [round(dx / 8) * 8, round(dy / 8) * 8];
    const nx = drag.at[0] + dx, ny = drag.at[1] + dy;
    if (drag.kind === "trail") page.trail(nx, ny, grid.value ? Math.max(8, GAPS[width]) : GAPS[width]);
    else [s.x, s.y] = [nx, ny];
    tell([s.x, s.y], [s.bits.w, s.bits.h]);
    render();
  }
  function stretch(dx, dy, proportional) {
    const g = drag, s = page.sel, [x, y, w, ht] = g.box, both = g.midx && g.midy;
    let dw = g.midx && !both ? 0 : g.left ? -dx : dx, dh = g.midy && !both ? 0 : g.top ? -dy : dy, nw = w + dw, nh = ht + dh;
    if (grid.value) [nw, nh] = [w + round(dw / 8) * 8, ht + round(dh / 8) * 8];
    if (proportional) {
      const k = Math.max(1 / Math.max(w, ht), 1 + (Math.abs(dw / w) >= Math.abs(dh / ht) ? dw / w : dh / ht));
      [nw, nh] = [round(w * k), round(ht * k)];
    }
    nw = clamp(nw, 1, 2 * W);
    nh = clamp(nh, 1, 2 * H);
    s.bits = g.bits.scaled(nw, nh);
    s.mask = g.mask.scaled(nw, nh);
    s.x = g.left ? x + w - nw : x;
    s.y = g.top ? y + ht - nh : y;
    tell([s.x, s.y], [nw, nh]);
    render();
  }
  const edit = (what) => {
    endText();
    if (!page.edit(what, pattern())) status.textContent = "Select something with the lasso or marquee first.";
    render();
  };
  const copy = () => page.sel && copyItem(pictureItem(page.sel.bits, page.sel.mode === "lasso" ? page.sel.mask : null, page.sel.mode));
  const clear = () => {
    page.clear();
    render();
  };
  async function paste() {
    const item = await pasteItem();
    if (!item) return;
    const [w, ht] = viewSize(), cx = ox + (w >> 1), cy = oy + (ht >> 1);
    if (item.kind === "text") {
      if (!text) {
        setTool("text");
        const t = new B.TextLayout(item.text, font.value, size.value);
        text = { x: Math.max(0, cx - (t.width >> 1)), y: Math.max(0, cy - (t.height >> 1)), s: "" };
        typist.focus();
      }
      text.s += item.text.replaceAll("\t", "    ");
      return render();
    }
    const [bits, mask] = itemPicture(item), mode = item.mode === "lasso" ? "lasso" : "marquee";
    finish();
    page.checkpoint();
    setTool(mode);
    page.paste(bits, mask, cx - (bits.w >> 1), cy - (bits.h >> 1), mode);
    render();
  }
  const undo = () => {
    if (text || poly) text = poly = preview = null;
    else page.undo();
    render();
  };

  // ---- text: a hidden field catches what is typed, so phones show their keyboard
  const typist = h("textarea.ghost-field", { ariaLabel: "Text for the picture", oninput() {
    if (text) {
      text.s += typist.value;
      phase = 4;
      render();
    }
    typist.value = "";
  } });
  const layout = () => new B.TextLayout(text.s, font.value, size.value, B.STYLES.filter((k) => styles[k].value), align.value);
  const origin = (t) => [text.x - { left: 0, center: t.width >> 1, right: t.width }[align.value], text.y];
  const drawText = (b) => {
    const t = layout();
    t.draw(b, ...origin(t), 1, false);
  };
  const caret = () => {
    const t = layout(), [x, y] = origin(t), [cx, cy, n] = t.caret(t.text.length);
    return [x + cx, y + cy, n];
  };
  function endText() {
    if (text?.s.trim()) {
      page.checkpoint();
      drawText(page.bits);
    }
    text = null;
  }

  // ---- palettes
  const CW = 28, CH = 23, RH = 15, top = (TOOLS.length / 2) * CH + 8;
  const hit = (x, y) => (y < top - 8 ? TOOLS[Math.floor(y / CH) * 2 + clamp(Math.floor(x / CW), 0, 1)]?.[0] : WIDTHS[Math.floor((y - top - 4) / RH)]);
  let lastTool = 0;
  const tools = Stage((c) => {
    const k = getTheme().colors, w = 2 * CW;
    TOOLS.forEach(([key], i) => {
      const x = (i % 2) * CW, y = (i >> 1) * CH, on = key === tool, art = (icons[key] ||= toolIcon(key));
      d.fill(c, x, y, x + CW, y + CH, k.border);
      d.fill(c, x + 1, y + 1, x + CW - 1, y + CH - 1, on ? k.select : k.field);
      d.art(c, x + 1 + ((CW - Math.max(...art.map((r) => r.length))) >> 1), y + 1 + ((CH - art.length) >> 1), art, { K: on ? k.select_fg : k.field_fg });
    });
    d.fill(c, 0, top, w, top + WIDTHS.length * RH + 8, k.border);
    d.fill(c, 1, top + 1, w - 1, top + WIDTHS.length * RH + 7, k.field);
    WIDTHS.forEach((n, j) => {
      const y = top + 4 + j * RH + (RH >> 1);
      if (n) d.fill(c, 17, y - (n >> 1), w - 6, y - (n >> 1) + n - 1, k.field_fg);
      else for (let x = 17; x < w - 5; x += 3) d.fill(c, x, y, x, y, k.field_fg);
      if (n === width) d.art(c, 4, y - 4, ["......KK", ".....KK.", "K...KK..", "KK.KK...", ".KKK....", "..K....."], { K: k.field_fg });
    });
  }, { width: 2 * CW + 1, height: top + WIDTHS.length * RH + 9, down(x, y, e) {
    const k = hit(x, y);
    if (typeof k === "string") {
      const again = k === tool && e.timeStamp - lastTool < 400;
      lastTool = again ? 0 : e.timeStamp;
      again ? toolDouble(k) : setTool(k);
    } else if (k !== undefined) {
      width = k;
      soon(tools);
    }
    return false;
  } });
  const PW = 25, PH = 19, LEFT = 58;
  const patAt = (x, y) => (x >= LEFT && x < LEFT + 19 * PW && y < 2 * PH ? Math.floor(y / PH) * 19 + Math.floor((x - LEFT) / PW) : -1);
  const bar = Stage((c) => {
    const b = Bits.solid(LEFT + 19 * PW + 1, 2 * PH + 1);
    b.box(1, 1, LEFT, b.h - 1, WHITE).box(9, 6, LEFT - 8, b.h - 6).box(10, 7, LEFT - 9, b.h - 7, pattern());
    patterns.forEach((p, i) => {
      const x = LEFT + (i % 19) * PW, y = Math.floor(i / 19) * PH;
      b.box(x + 1, y + 1, x + PW, y + PH, p);
    });
    show(c, b);
  }, { width: LEFT + 19 * PW + 1, height: 2 * PH + 1, down(x, y) {
    const i = patAt(x, y);
    if (i < 0) return;
    pat = i;
    soon(bar);
    editor?.load(i);
  }, dbl: (x, y) => patAt(x, y) >= 0 && editPattern() });

  // ---- small windows
  function editPattern() {
    if (editor) return editor.win.activate();
    const C = 14, n = 8 * C;
    let p = pattern().slice(), index = pat, on = 1;
    const dot = (x, y, first) => {
      const i = Math.floor((x - 1) / C), j = Math.floor((y - 1) / C);
      if (i < 0 || j < 0 || i > 7 || j > 7) return;
      if (first) on = (p[j] >> (7 - i)) & 1 ? 0 : 1;
      p[j] = on ? p[j] | (0x80 >> i) : p[j] & ~(0x80 >> i);
      soon(cells);
    };
    const cells = Stage((c) => {
      const b = new Bits(2 * n + 14, n + 2);
      for (const x0 of [0, n + 12]) b.box(x0, 0, x0 + n + 2, n + 2).box(x0 + 1, 1, x0 + n + 1, n + 1, WHITE);
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((p[y] >> (7 - x)) & 1) b.box(1 + x * C, 1 + y * C, (x + 1) * C, (y + 1) * C);
      show(c, b.box(n + 13, 1, 2 * n + 13, n + 1, p));
    }, { width: 2 * n + 14, height: n + 2, down: (x, y) => dot(x, y, true), move: (x, y) => dot(x, y, false) });
    const ok = () => {
      patterns[index] = p;
      soon(bar);
      doc.touch();
      w.close();
    };
    const w = app.window({ title: "Edit Pattern", resizable: false, owner: win, x: Math.max(0, win.x + win.w - 270), y: win.y + 60, pad: 12 },
      col(cells, Label("Click dots, or click anywhere\nin the picture to pick up its pattern.", { className: "label small message" }), buttons(["Cancel", () => w.close()], ["OK", ok])));
    w.ondestroy = () => (editor = null);
    editor = { win: w, set: (q) => ((p = q.slice()), soon(cells)), load: (i) => ((index = i), editor.set(patterns[i])) };
  }
  async function chooseBrush() {
    const C = 26;
    const cv = Stage((c) => {
      const b = new Bits(8 * C + 1, 4 * C + 1);
      BRUSHES.forEach((br, i) => {
        const x = (i % 8) * C, y = (i >> 3) * C;
        if (i === brush) draw_shape(b, "rect", [[x + 1, y + 1], [x + C - 1, y + C - 1]], 2);
        b.blit(br, x + 5, y + 5, "or");
      });
      show(c, b);
    }, { width: 8 * C + 1, height: 4 * C + 1, down(x, y) {
      brush = clamp(Math.floor(y / C), 0, 3) * 8 + clamp(Math.floor(x / C), 0, 7);
      soon(cv);
      setTool("brush");
    } });
    await dialog(cv, { title: "Brush Shape" });
  }
  async function chooseMirrors() {
    const got = await askForm("Brush Mirrors", [["Left and right", "|", mirrors.includes("|"), "check"], ["Top and bottom", "-", mirrors.includes("-"), "check"],
      ["Across the rising diagonal", "/", mirrors.includes("/"), "check"], ["Across the falling diagonal", "\\", mirrors.includes("\\"), "check"]]);
    if (!got) return;
    mirrors = Object.keys(got).filter((k) => got[k]).join("");
    setTool("brush");
  }
  // The whole page at half size: drag the frame, or the picture on the page.
  async function showPage() {
    finish();
    const b = page.bits, at = [ox, oy], shift = [0, 0], fatter = b.copy();
    fatter.blit(b, -1, 0, "or").blit(fatter.copy(), 0, -1, "or");
    const small = fatter.scaled(W / 2, H / 2), [vw, vh] = viewSize();
    let moving = at, from = null;
    const cv = Stage((c) => {
      const v = new Bits(W / 2, H / 2).blit(small, shift[0] >> 1, shift[1] >> 1);
      draw_shape(v, "rect", [[at[0] >> 1, at[1] >> 1], [(Math.min(W, at[0] + vw) >> 1) - 1, (Math.min(H, at[1] + vh) >> 1) - 1]], 1, null, GRAY);
      c.create_rectangle(0, 0, W / 2 + 2, H / 2 + 2, { fill: "#000000" });
      show(c, v, 1, 1);
    }, { width: W / 2 + 2, height: H / 2 + 2, down(x, y) {
      moving = x * 2 >= at[0] && x * 2 < at[0] + vw && y * 2 >= at[1] && y * 2 < at[1] + vh ? at : shift;
      from = [x, y, ...moving];
    }, move(x, y) {
      moving[0] = Math.round(from[2] + (x - from[0]) * 2);
      moving[1] = Math.round(from[3] + (y - from[1]) * 2);
      if (moving === at) [at[0], at[1]] = [clamp(at[0], 0, W - vw), clamp(at[1], 0, H - vh)];
      soon(cv);
    } });
    const got = await dialog(h("div.row.top.wrap", cv, Label("Drag the frame to move\nthe window, or drag\noutside it to slide the\npicture on the page.", { className: "label small message" })), { title: "Show Page", buttons: ["Cancel", "OK"] });
    if (got !== "OK") return;
    if (shift[0] || shift[1]) {
      page.checkpoint();
      page.bits = page.bits.crop(-shift[0], -shift[1], W - shift[0], H - shift[1]);
    }
    scrollTo(...at);
  }
  const shortCuts = () => app.window({ title: "Short Cuts", resizable: false, owner: win, pad: 14 }, h("table.keys", ...SHORT_CUTS.split("\n").map((l) => {
    const [a, b] = l.split("\t");
    return b ? h("tr", h("td", a), h("td", b)) : h("tr", h("td", { colSpan: 2 }, a || "\u00a0"));
  })));

  // ---- pictures from outside
  async function original(title) {
    const p = await openFile({ title, exts: PICTURES, dir: "/Pictures" });
    if (!p) return null;
    try {
      return await digitizer(B.GreyPicture.of(await loadImage(p)), title);
    } catch (e) {
      alert(`Could not read “${fs.base(p)}”.\n\n${e.message}`, { icon: "stop" });
      return null;
    }
  }
  const place = (bits) => {
    finish();
    page.checkpoint();
    setTool("marquee");
    const [w, ht] = viewSize();
    page.paste(bits, Bits.solid(bits.w, bits.h), clamp(ox + ((w - bits.w) >> 1), 0, W - bits.w), clamp(oy + ((ht - bits.h) >> 1), 0, H - bits.h), "marquee");
    render();
  };

  // ---- files
  const adopt = (bits, pats, path) => {
    text = poly = preview = drag = null;
    page = new Page(bits);
    page.changed = () => doc.touch();
    patterns = (pats || B.PATTERNS).map((p) => p.slice());
    if (path !== undefined) doc.clean(path);
    soon(bar);
    scrollTo(0, 0);
  };
  async function load(path) {
    try {
      const data = await fs.bytes(path);
      if (data[0] !== 0x89 && B.is_macpaint(data)) {
        const got = B.read_macpaint(data);
        return adopt(got.page, got.patterns, path);
      }
      const grey = B.GreyPicture.of(await loadImage(path));
      if (grey.is_two_tone() && grey.w <= W && grey.h <= H) return adopt(new Bits(W, H).blit(grey.to_bits("line"), 0, 0), null, path);
      const bits = await digitizer(grey, "Open Picture");
      if (bits) place(bits);
    } catch (e) {
      alert(`Could not open “${fs.base(path)}”.\n\n${e.message}`, { icon: "stop" });
    }
  }
  const catalog = async () => {
    const all = fs.list("/Pictures").filter((m) => /\.(pntg|mac|macp)$/i.test(m.path)), pages = [];
    for (const [i, m] of all.entries()) {
      const { page: b } = B.read_macpaint(await fs.bytes(m.path)), x = 48 + (i % 3) * 180, y = 40 + Math.floor((i % 12) / 3) * 184;
      if (i % 12 === 0) pages.push([]);
      const t = new B.TextLayout(fs.base(m.path), "Geneva", 18), label = new Bits(Math.min(320, t.width + 8), t.height);
      t.draw(label, 2, 0);
      pages.at(-1).push([Bits.solid(W + 8, H + 8).blit(b, 4, 4), x, y, 126, 157], [label, x, y + 160, label.w / 2, label.h / 2]);
    }
    if (pages.length) printPages(bitPages(pages));
    else alert("There are no MacPaint pictures in the Pictures folder.");
  };
  const print = (final) => printPages(bitPages([[[final ? B.smoothed(picture()) : picture(), 18, 36, W, H]]]));
  const restyle = render;

  const win = app.window({ title: "Easel", width: 646, height: 470, minWidth: 200, menus: [
    ["File", () => [{ label: "New", accel: "Cmd+N", command: () => open(app) }, { label: "Open…", accel: "Cmd+O", async command() {
      const p = await openFile({ exts: [".pntg", ".mac", ".macp", ".png"], dir: "/Pictures" });
      if (p) doc.path || doc.dirty ? open(app, p) : load(p);
    } }, { label: "Close", accel: "Cmd+W", command: () => win.close() }, { label: "Save", accel: "Cmd+S", command: () => doc.save() },
    { label: "Save As…", accel: "Cmd+Shift+S", command: () => doc.saveAs() },
    { label: "Revert", disabled: !doc.path, command: async () => (await confirm(`Go back to the saved version of “${fs.base(doc.path)}”?`, { yes: "Revert" })) && load(doc.path) }, "-",
    { label: "Digitize Picture…", command: async () => {
      const b = await original("Digitize Picture");
      if (b) place(b);
    } }, { label: "Tracing Sheet…", command: async () => {
      const b = await original("Tracing Sheet");
      if (!b) return;
      under = new Bits(W, H).blit(b, clamp(ox, 0, W - b.w), clamp(oy, 0, H - b.h));
      tracing.value = true;
      render();
    } }, { label: "Show Tracing Sheet", check: tracing, disabled: !under, command: render }, "-",
    { label: "Print Draft…", command: () => print(false) }, { label: "Print Final…", accel: "Cmd+P", command: () => print(true) }, { label: "Print Catalog…", command: catalog }]],
    ["Edit", [{ label: "Undo", accel: "Cmd+Z", command: undo }, { label: "Redo", accel: "Cmd+Shift+Z", command: () => (page.redo(), render()) }, "-",
      { label: "Cut", accel: "Cmd+X", command: () => copy() && clear() }, { label: "Copy", accel: "Cmd+C", command: copy }, { label: "Paste", accel: "Cmd+V", command: paste }, { label: "Clear", command: clear }, "-",
      ...[["Invert", "invert"], ["Fill", "fill"], ["Trace Edges", "trace", "Cmd+E"], ["Trace with Shadow", "shadow", "Cmd+Shift+E"], ["Flip Horizontal", "flip_h"], ["Flip Vertical", "flip_v"], ["Rotate", "rotate"]]
        .map(([label, what, accel]) => ({ label, accel, command: () => edit(what) }))]],
    ["Goodies", [{ label: "Grid", check: grid, accel: "Cmd+G", command: () => tell() }, { label: "FatBits", check: fat, accel: "Cmd+F", command: () => {
      fat.value = !fat.value; // set by setFat, which must see the old view
      setFat(!fat.value);
    } }, { label: "Show Page", command: showPage }, { label: "Edit Pattern", command: editPattern }, { label: "Brush Shape", command: chooseBrush }, { label: "Brush Mirrors", command: chooseMirrors }, "-",
    { label: "Double Size", check: double, accel: "Cmd+D", command: () => scrollTo(ox, oy) }, { label: "Short Cuts", command: shortCuts }, holdMenu(), "-", ...accessoryItems(app, () => win)]],
    ...fontMenus({ font, size, styles, changed: restyle, extra: [["left", "Align Left"], ["center", "Align Middle"], ["right", "Align Right"]].map(([v, label]) => ({ label, radio: align, value: v, command: restyle })) }),
  ] }, h("div.paint-main.easel", h("div.tool-side", tools), view), h("div.sideways.pad", bar), status, typist);
  win.onresize = () => scrollTo(ox, oy);
  win.onkey = (e) => {
    if (e.metaKey || e.ctrlKey) return;
    const s = page.sel, k = e.key;
    if (text) {
      if (k === "Backspace") text.s = [...text.s].slice(0, -1).join("");
      else if (k === "Escape") endText();
      else if (k === "Enter") text.s += "\n";
      else if (k.length === 1 && e.target !== typist) text.s += k;
      else return;
    } else if (k === "`" || k === "~") {
      if (poly) undo();
      page.flicker();
    } else if (k === "Backspace" || k === "Delete") page.clear();
    else if (k === "Escape") {
      endPoly();
      page.drop();
    } else if (s && k.startsWith("Arrow")) {
      page.checkpoint();
      const n = grid.value ? 8 : 1;
      s.x += { ArrowLeft: -n, ArrowRight: n }[k] || 0;
      s.y += { ArrowUp: -n, ArrowDown: n }[k] || 0;
    } else return;
    phase = 4;
    e.preventDefault();
    render();
  };
  const doc = new Doc({ win, name: `Untitled ${++made}`, ext: ".pntg", dir: "/Pictures", async save(p) {
    endText();
    endPoly();
    const bits = page.composite();
    await fs.write(p, fs.ext(p) === ".png" ? await toBlob(bits.canvas()) : B.write_macpaint(bits, patterns));
  } });
  page.changed = () => doc.touch();
  setTool("pencil");
  if (file) await load(file);
}
function buttons(...list) {
  return row(h("div.spring"), ...list.map(([t, f], i) => Btn(t, f, { minWidth: 60, isDefault: i === list.length - 1 })));
}
