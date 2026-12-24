// Paint: a simple paint program in colour.  After demo_paint.py.
import * as fs from "../fs.js";
import * as d from "../draw.js";
import { getTheme } from "../theme.js";
import { Scroller, Separator, Stage, h, row, soon, spring } from "../ui.js";
import { askColor, askForm, openFile } from "../dialogs.js";
import { hex } from "../appearance.js";
import { parseColor } from "../tkcanvas.js";
import { round } from "../pyish.js";
import { mods, printPages } from "../accessories.js";
import { Doc, loadImage, toBlob } from "./common.js";
import { TOOL_ICONS } from "./paint-icons.js";

const SIZES = [1, 2, 4, 7, 11], PAD = 8, UNDO = 30;
const TOOLS = [["pencil", "Pencil"], ["brush", "Brush"], ["eraser", "Eraser"], ["line", "Line"], ["rect", "Rectangle"], ["frect", "Filled rectangle"],
  ["oval", "Oval"], ["foval", "Filled oval"], ["fill", "Paint bucket"], ["picker", "Colour picker"]];
const NAMES = Object.fromEntries(TOOLS), SHAPES = new Set(["line", "rect", "frect", "oval", "foval"]);
const PALETTE = ("000000 808080 800000 808000 008000 008080 000080 800080 808040 004040 0080ff 004080 8000ff 804000 " +
  "ffffff c0c0c0 ff0000 ffff00 00ff00 00ffff 0000ff ff00ff ffff80 00ff80 80ffff 8080ff ff0080 ff8040").split(" ").map((c) => "#" + c);
const rgba = (c) => {
  const [r, g, b] = parseColor(c);
  return (0xff000000 | (b << 16) | (g << 8) | r) >>> 0;
};
const css = (v) => hex(v & 255, (v >> 8) & 255, (v >> 16) & 255);

// The picture: 32-bit dots, painted without smoothing.
export class Bitmap {
  constructor(w, ht, color = 0xffffffff) {
    this.w = w;
    this.h = ht;
    this.px = new Uint32Array(w * ht).fill(color);
  }
  copy() {
    const b = new Bitmap(0, 0);
    return Object.assign(b, { w: this.w, h: this.h, px: this.px.slice() });
  }
  get(x, y) {
    return this.px[y * this.w + x];
  }
  inside(x, y) {
    return x >= 0 && y >= 0 && x < this.w && y < this.h;
  }
  box(x0, y0, x1, y1, c) {
    x0 = Math.max(0, x0);
    x1 = Math.min(this.w, x1);
    for (let y = Math.max(0, y0); y < Math.min(this.h, y1); y++) if (x1 > x0) this.px.fill(c, y * this.w + x0, y * this.w + x1);
  }
  stamp(x, y, size, c, disc) {
    const x0 = x - (size >> 1), y0 = y - (size >> 1);
    if (!disc || size <= 2) return this.box(x0, y0, x0 + size, y0 + size, c);
    for (let j = 0; j < size; j++) {
      const r = size / 2, dy = j + 0.5 - r, half = Math.sqrt(Math.max(0, r * r - dy * dy));
      this.box(x0 + round(r - half), y0 + j, x0 + round(r + half), y0 + j + 1, c);
    }
  }
  line(x0, y0, x1, y1, size, c, disc = true) {
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    for (let err = dx + dy; ; ) {
      this.stamp(x0, y0, size, c, disc);
      if (x0 === x1 && y0 === y1) return;
      const e2 = 2 * err;
      if (e2 >= dy) (err += dy), (x0 += sx);
      if (e2 <= dx) (err += dx), (y0 += sy);
    }
  }
  rect(xa, ya, xb, yb, size, c, filled) {
    const x0 = Math.min(xa, xb), x1 = Math.max(xa, xb) + 1, y0 = Math.min(ya, yb), y1 = Math.max(ya, yb) + 1;
    if (filled) return this.box(x0, y0, x1, y1, c);
    const s = Math.max(1, Math.min(size, (x1 - x0 + 1) >> 1, (y1 - y0 + 1) >> 1));
    this.box(x0, y0, x1, y0 + s, c);
    this.box(x0, y1 - s, x1, y1, c);
    this.box(x0, y0, x0 + s, y1, c);
    this.box(x1 - s, y0, x1, y1, c);
  }
  oval(xa, ya, xb, yb, size, c, filled) {
    const x0 = Math.min(xa, xb), x1 = Math.max(xa, xb) + 1, y0 = Math.min(ya, yb), y1 = Math.max(ya, yb) + 1;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2, ry = (y1 - y0) / 2;
    const span = (a, b, yc) => {
      const t = (yc - cy) / b;
      if (a <= 0 || b <= 0 || Math.abs(t) > 1) return null;
      const half = a * Math.sqrt(1 - t * t), l = round(cx - half), r = round(cx + half);
      return r > l ? [l, r] : null;
    };
    const rows = new Map();
    for (let y = y0; y < y1; y++) {
      const o = span(rx, ry, y + 0.5);
      if (o) rows.set(y, o);
    }
    for (const [y, [l, r]] of rows) {
      const inner = filled ? null : span(rx - size, ry - size, y + 0.5), near = [rows.get(y - 1), rows.get(y + 1)].filter(Boolean);
      const a = inner && Math.max(inner[0], ...near.map((n) => n[0])), b = inner && Math.min(inner[1], ...near.map((n) => n[1]));
      if (!inner || a >= b) this.box(l, y, r, y + 1, c);
      else {
        this.box(l, y, a, y + 1, c);
        this.box(b, y, r, y + 1, c);
      }
    }
  }
  shape(tool, x0, y0, x1, y1, size, c) {
    if (tool === "line") this.line(x0, y0, x1, y1, size, c);
    else this[tool.replace(/^f/, "")](x0, y0, x1, y1, size, c, tool[0] === "f");
  }
  flood(x, y, c) {
    const { w, h: ht, px } = this;
    if (!this.inside(x, y) || this.get(x, y) === c) return;
    const want = this.get(x, y), stack = [y * w + x];
    px[stack[0]] = c;
    const go = (i) => px[i] === want && ((px[i] = c), stack.push(i));
    while (stack.length) {
      const i = stack.pop(), at = i % w;
      if (at > 0) go(i - 1);
      if (at < w - 1) go(i + 1);
      if (i >= w) go(i - w);
      if (i < w * (ht - 1)) go(i + w);
    }
  }
  flipH() {
    for (let y = 0; y < this.h; y++) this.px.subarray(y * this.w, (y + 1) * this.w).reverse();
  }
  flipV() {
    this.px.reverse();
    this.flipH();
  }
  invert() {
    this.px.forEach((v, i) => (this.px[i] = (v ^ 0xffffff) >>> 0));
  }
  canvas(c = document.createElement("canvas")) {
    if (c.width !== this.w || c.height !== this.h) Object.assign(c, { width: this.w, height: this.h });
    c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(this.px.buffer, this.px.byteOffset, this.px.byteLength), this.w, this.h), 0, 0);
    return c;
  }
  static of(im) {
    const c = document.createElement("canvas");
    c.width = im.naturalWidth || im.width || 300;
    c.height = im.naturalHeight || im.height || 300;
    const g = c.getContext("2d");
    g.fillStyle = "#fff";
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(im, 0, 0);
    const b = new Bitmap(0, 0);
    return Object.assign(b, { w: c.width, h: c.height, px: new Uint32Array(g.getImageData(0, 0, c.width, c.height).data.buffer) });
  }
}

let made = 0;
export default async function paint(app, file) {
  await open(app, file);
}

async function open(app, file) {
  let bmp = new Bitmap(480, 320), tool = "pencil", size = 2, fg = "#000000", bg = "#ffffff", drag = null, zoom = 1;
  const undo = [], redo = [], palette = app.get("palette") || [...PALETTE], shown = document.createElement("canvas");

  // ---- the picture
  const view = Stage((c, w, ht) => {
    c.create_rectangle(0, 0, w, ht, { fill: getTheme().colors.shade });
    let b = bmp;
    if (drag?.shape) {
      b = bmp.copy();
      b.shape(tool, ...drag.shape, size, rgba(fg));
    }
    c.create_image(PAD, PAD, { image: b.canvas(shown), w: b.w * zoom, h: b.h * zoom });
  }, { width: 10, height: 10, down: press, move, up, hover: (x, y) => status(x < 0 ? null : at(x, y)) });
  view.style.cursor = "crosshair";
  const at = (x, y) => [Math.floor((x - PAD) / zoom), Math.floor((y - PAD) / zoom)];
  const fit = () => {
    view.size(bmp.w * zoom + 2 * PAD, bmp.h * zoom + 2 * PAD);
    status();
  };
  const checkpoint = () => {
    undo.push(bmp.copy());
    if (undo.length > UNDO) undo.shift();
    redo.length = 0;
    doc.touch();
  };
  const change = (fn) => {
    checkpoint();
    fn(bmp);
    fit();
  };
  const back = (from, to) => {
    if (!from.length) return;
    to.push(bmp);
    bmp = from.pop();
    doc.touch();
    fit();
  };
  function stroke(x, y) {
    const [n, disc] = tool === "pencil" ? [1, false] : tool === "eraser" ? [size * 2 + 6, false] : [size, true];
    bmp.line(...drag.last, x, y, n, tool === "eraser" ? rgba(bg) : drag.ink, disc);
    drag.last = [x, y];
    soon(view);
  }
  function press(px, py) {
    const [x, y] = at(px, py), ink = rgba(fg);
    if (tool === "picker") {
      if (bmp.inside(x, y)) fg = css(bmp.get(x, y));
      soon(colours);
      return false;
    }
    checkpoint();
    if (tool === "fill") {
      bmp.flood(x, y, ink);
      soon(view);
      return false;
    }
    // MacPaint's pencil: start on ink to erase
    drag = { start: [x, y], last: [x, y], ink: tool === "pencil" && bmp.inside(x, y) && bmp.get(x, y) === ink ? rgba(bg) : ink };
    if (!SHAPES.has(tool)) stroke(x, y);
  }
  function move(px, py, e) {
    if (!drag) return;
    let [x, y] = at(px, py);
    status([x, y]);
    if (!SHAPES.has(tool)) return stroke(x, y);
    const [sx, sy] = drag.start;
    if (mods(e).shift) {
      const dx = x - sx, dy = y - sy, n = Math.max(Math.abs(dx), Math.abs(dy));
      if (tool === "line" && Math.abs(dx) > 2 * Math.abs(dy)) y = sy;
      else if (tool === "line" && Math.abs(dy) > 2 * Math.abs(dx)) x = sx;
      else [x, y] = [sx + (dx < 0 ? -n : n), sy + (dy < 0 ? -n : n)];
    }
    drag.shape = [sx, sy, x, y];
    soon(view);
  }
  function up() {
    if (SHAPES.has(tool) && drag) bmp.shape(tool, ...(drag.shape || [...drag.start, ...drag.start]), size, rgba(fg));
    drag = null;
    soon(view);
  }

  // ---- tools and colours
  const CELL = 26, LINE = 16, half = Math.ceil(TOOLS.length / 2), top = half * CELL + 10;
  const box = Stage((p) => {
    const c = getTheme().colors, w = 2 * CELL + 1;
    TOOLS.forEach(([key], i) => {
      const x = (i % 2) * CELL, y = (i >> 1) * CELL, on = key === tool;
      d.fill(p, x, y, x + CELL, y + CELL, c.border);
      d.fill(p, x + 1, y + 1, x + CELL - 1, y + CELL - 1, on ? c.select : c.field);
      d.art(p, x + 7, y + 7, TOOL_ICONS[key], { K: on ? c.select_fg : c.field_fg, G: on ? c.select_fg : c.shade });
    });
    d.fill(p, 0, top, w - 1, top + SIZES.length * LINE + 1, c.border);
    d.fill(p, 1, top + 1, w - 2, top + SIZES.length * LINE, c.field);
    SIZES.forEach((s, j) => {
      const y = top + 1 + j * LINE, mid = y + LINE / 2 - (s >> 1);
      if (s === size) d.fill(p, 1, y, w - 2, y + LINE - 1, c.select);
      d.fill(p, 8, mid, w - 9, mid + s - 1, s === size ? c.select_fg : c.field_fg);
    });
  }, { width: 2 * CELL + 1, height: top + SIZES.length * LINE + 2, down(x, y) {
    if (y < half * CELL) tool = TOOLS[Math.floor(y / CELL) * 2 + Math.min(1, Math.floor(x / CELL))]?.[0] || tool;
    else size = SIZES[Math.floor((y - top - 1) / LINE)] || size;
    soon(box);
    status();
  } });
  const SW = 16, LEFT = 40;
  const swatch = (x, y) => (x >= LEFT && x < LEFT + 14 * SW && y < 2 * SW ? Math.floor(y / SW) * 14 + Math.floor((x - LEFT) / SW) : -1);
  const choose = (x, y, back) => {
    const i = swatch(x, y);
    if (i >= 0) back ? (bg = palette[i]) : (fg = palette[i]);
    soon(colours);
  };
  const editColour = async (which) => {
    const got = await askColor(which === "fg" ? fg : bg, { title: which === "fg" ? "Foreground Colour" : "Background Colour" });
    if (got) which === "fg" ? (fg = got) : (bg = got);
    soon(colours);
  };
  const colours = Stage((p) => {
    const line = getTheme().colors.border;
    d.fill(p, 12, 10, 34, 32, line);
    d.fill(p, 13, 11, 33, 31, bg);
    d.fill(p, 2, 1, 24, 23, line);
    d.fill(p, 3, 2, 23, 22, fg);
    palette.forEach((k, i) => {
      const x = LEFT + (i % 14) * SW, y = Math.floor(i / 14) * SW;
      d.fill(p, x, y, x + SW, y + SW, line);
      d.fill(p, x + 1, y + 1, x + SW - 1, y + SW - 1, k);
    });
  }, { width: LEFT + 14 * SW + 1, height: 33, down: (x, y) => choose(x, y, false), menu: (x, y) => choose(x, y, true), async dbl(x, y) {
    if (x < LEFT) return editColour(x <= 24 && y <= 23 ? "fg" : "bg");
    const i = swatch(x, y), got = i >= 0 && (await askColor(palette[i], { title: "Edit Colour" }));
    if (!got) return;
    fg = palette[i] = got;
    app.set({ palette });
    soon(colours);
  } });

  const info = h("div.label.small", { style: "white-space: pre" });
  function status(xy = null) {
    info.textContent = NAMES[tool] + "    " + (xy && bmp.inside(...xy) ? xy.join(", ") : `${bmp.w} × ${bmp.h}`);
  }
  const area = h("div", view);
  area.style.background = "var(--shade)";
  const setZoom = (z) => {
    zoom = z;
    fit();
  };
  const win = app.window({ title: "Paint", width: 600, height: 460, menus: [
    ["File", [{ label: "New", accel: "Cmd+N", command: () => open(app) }, { label: "Open…", accel: "Cmd+O", async command() {
      const p = await openFile({ exts: [".png", ".gif", ".jpg", ".jpeg", ".webp", ".bmp"], dir: "/Pictures" });
      if (p) doc.path || doc.dirty ? open(app, p) : load(p);
    } }, "-", { label: "Close", accel: "Cmd+W", command: () => win.close() }, { label: "Save", accel: "Cmd+S", command: () => doc.save() },
    { label: "Save As…", accel: "Cmd+Shift+S", command: () => doc.saveAs() }, { label: "Print…", accel: "Cmd+P", command: () => printPages([bmp.canvas()], { margin: "0.5in" }) }]],
    ["Edit", () => [{ label: "Undo", accel: "Cmd+Z", disabled: !undo.length, command: () => back(undo, redo) },
      { label: "Redo", accel: "Cmd+Shift+Z", disabled: !redo.length, command: () => back(redo, undo) }, "-",
      { label: "Clear Picture", command: () => change((b) => b.px.fill(rgba(bg))) }]],
    ["Colours", [{ label: "Foreground Colour…", command: () => editColour("fg") }, { label: "Background Colour…", command: () => editColour("bg") }, "-",
      { label: "Swap Colours", accel: "Cmd+K", command: () => ([fg, bg] = [bg, fg]) && soon(colours) }]],
    ["Image", () => [{ label: "Flip Horizontal", command: () => change((b) => b.flipH()) }, { label: "Flip Vertical", command: () => change((b) => b.flipV()) },
      { label: "Invert Colours", accel: "Cmd+I", command: () => change((b) => b.invert()) }, "-",
      { label: "Picture Size…", async command() {
        const got = await askForm("Picture Size", [["Width:", "w", bmp.w, "number"], ["Height:", "h", bmp.h, "number"]]);
        if (!got) return;
        change(() => {
          const next = new Bitmap(...[got.w, got.h].map((v) => Math.max(1, Math.min(4000, Math.round(v)))), rgba(bg)), n = Math.min(bmp.w, next.w);
          for (let y = 0; y < Math.min(bmp.h, next.h); y++) next.px.set(bmp.px.subarray(y * bmp.w, y * bmp.w + n), y * next.w);
          bmp = next;
        });
      } }, "-", ...[1, 2, 4].map((z) => ({ label: z === 1 ? "Actual Size" : `${z} Times Larger`, check: zoom === z, command: () => setZoom(z) }))]],
  ] }, h("div.paint-main", h("div.tool-side", box), Scroller(area, { x: true })), Separator(), row(colours, spring(), info));
  win.body.lastChild.classList.add("pad");
  win.body.querySelector(".scroller").style.flex = "1";
  app.aboutText = "Tap a colour for the foreground; right-click it for the background, and double-click it to mix a new one.  Hold Shift for squares and circles.";
  const doc = new Doc({ win, name: `Untitled ${++made}`, ext: ".png", dir: "/Pictures", save: async (p) =>
    fs.write(p, await toBlob(bmp.canvas(), { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp" }[fs.ext(p)] || "image/png")) });
  async function load(p) {
    bmp = Bitmap.of(await loadImage(p));
    undo.length = redo.length = 0;
    doc.clean(p);
    fit();
  }
  if (file) await load(file);
  fit();
}
