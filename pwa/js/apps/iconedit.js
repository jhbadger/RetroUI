// Icon Editor: draw a program icon pixel by pixel.  After demo_iconedit.py.
import * as fs from "../fs.js";
import * as d from "../draw.js";
import { drawPixelIcon } from "../app.js";
import { hex } from "../appearance.js";
import { getTheme } from "../theme.js";
import { Button, Check, Group, Label, Radio, Stage, Var, col, h, row, soon, spring } from "../ui.js";
import { alert, askColor, dialog, openFile, saveFile } from "../dialogs.js";
import { line_points } from "../bits.js";
import { mods } from "../accessories.js";
import { Choice, Doc, copyText, helpWindow, loadImage, toBlob, toCanvas } from "./common.js";

const SIZES = [16, 24, 32], CELL = { 16: 20, 24: 13, 32: 10 }, PLATE = [[120, 150, 190], [60, 85, 130]];
const BASIC = [[0, 0, 0], [128, 128, 128], [192, 192, 192], [255, 255, 255], [128, 0, 0], [255, 0, 0], [128, 128, 0], [255, 255, 0],
  [0, 128, 0], [0, 255, 0], [0, 128, 128], [0, 255, 255], [0, 0, 128], [0, 0, 255], [128, 0, 128], [255, 0, 255]].map((c) => hex(...c));
const TOOLS = [["pencil", "Pencil", "p"], ["eraser", "Eraser", "e"], ["line", "Line", "l"], ["rect", "Rectangle", "r"], ["ellipse", "Ellipse", "o"], ["fill", "Fill", "f"], ["pick", "Picker", "k"]];
const LETTERS = "KWGRBYCMOPSDTLNAEFHIJQUVXZabcdefghijklmnopqrstuvwxyz0123456789";
const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));

export function shapePoints(kind, [x0, y0], [x1, y1], filled) {
  if (kind === "line") return line_points(x0, y0, x1, y1);
  const xa = Math.min(x0, x1), xb = Math.max(x0, x1), ya = Math.min(y0, y1), yb = Math.max(y0, y1), out = [];
  const cx = (xa + xb) / 2, cy = (ya + yb) / 2, rx = (xb - xa + 1) / 2, ry = (yb - ya + 1) / 2;
  const has = (x, y) => x >= xa && x <= xb && y >= ya && y <= yb && (kind === "rect" || ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1);
  for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) if (has(x, y) && (filled || !(has(x - 1, y) && has(x + 1, y) && has(x, y - 1) && has(x, y + 1)))) out.push([x, y]);
  return out;
}

// A square of colours ("#rrggbb", or null for nothing) and the plate behind it.
export class IconDoc {
  constructor(size = 16, plate = PLATE) {
    this.size = size;
    this.px = Array.from({ length: size }, () => Array(size).fill(null));
    this.plate = plate;
    this.chars = {}; // colour -> the letter it had in the file it came from
  }
  rows_and_palette() {
    const chars = {}, used = new Set(), colours = [...new Set(this.px.flat().filter(Boolean))];
    const give = (c, ch) => {
      chars[c] = ch;
      used.add(ch);
    };
    for (const c of colours) if (this.chars[c] && !used.has(this.chars[c])) give(c, this.chars[c]);
    for (const [c, ch] of [["#000000", "K"], ["#ffffff", "W"]]) if (colours.includes(c) && !chars[c] && !used.has(ch)) give(c, ch);
    for (const c of colours) if (!chars[c]) give(c, [...LETTERS].find((ch) => !used.has(ch)) || "?");
    return [this.px.map((r) => r.map((c) => (c ? chars[c] : ".")).join("")), Object.fromEntries(colours.map((c) => [chars[c], rgb(c)]))];
  }
  picture(size) {
    const [rows, palette] = this.rows_and_palette();
    return drawPixelIcon({ rows, palette, plate: this.plate && (Array.isArray(this.plate[0]) ? this.plate : [this.plate, this.plate]) }, size);
  }
  bare() {
    const c = document.createElement("canvas"), g = c.getContext("2d");
    c.width = c.height = this.size;
    this.px.forEach((r, y) => r.forEach((v, x) => {
      if (!v) return;
      g.fillStyle = v;
      g.fillRect(x, y, 1, 1);
    }));
    return c;
  }
  // The pixel_art(...) call, as Python or as the object the JavaScript desktop uses.
  code(python) {
    const [rows, palette] = this.rows_and_palette(), t = (c) => (python ? `(${c.join(", ")})` : `[${c.join(", ")}]`);
    const plate = this.plate && (Array.isArray(this.plate[0]) ? (python ? `(${this.plate.map(t).join(", ")})` : `[${this.plate.map(t).join(", ")}]`) : t(this.plate));
    const pairs = Object.entries(palette).map(([k, c]) => (python ? `"${k}": ` : /^\d/.test(k) ? `"${k}": ` : `${k}: `) + t(c)).join(", "), lines = rows.map((r) => `    "${r}",`).join("\n");
    return python ? `ru.Icon.pixel_art([\n${lines}\n], {${pairs}}${plate ? `,\n    plate=${plate}` : ""})` : `{\n  rows: [\n${lines}\n  ],\n  palette: { ${pairs} },\n  plate: ${plate || "null"},\n}`;
  }
  static of(im) {
    const c = toCanvas(im), side = Math.max(c.width, c.height), size = SIZES.find((s) => s >= side) || 32, doc = new IconDoc(size, null);
    const { data } = c.getContext("2d").getImageData(0, 0, c.width, c.height), k = Math.max(1, side / size);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const sx = Math.floor(x * k), sy = Math.floor(y * k), i = 4 * (sy * c.width + sx);
      if (sx < c.width && sy < c.height && data[i + 3] >= 128) doc.px[y][x] = hex(data[i], data[i + 1], data[i + 2]);
    }
    return doc;
  }
  static from_rows(rows, palette, plate = null) {
    const side = Math.max(rows.length, ...rows.map((r) => r.length)), size = SIZES.find((s) => s >= side);
    if (!side || !size) return null;
    const doc = new IconDoc(size, plate);
    rows.forEach((r, y) => [...r].forEach((ch, x) => {
      const c = palette[ch];
      if (!c || (c[3] ?? 255) < 128) return;
      doc.px[y][x] = hex(...c.slice(0, 3));
      doc.chars[doc.px[y][x]] ??= ch;
    }));
    return doc;
  }
}

// Every pixel_art(...) of plain values in Python source: [{name, doc, start, end}]
export function findPixelArt(text) {
  const out = [];
  for (const m of text.matchAll(/(?:^[ \t]*(\w+)\s*=\s*)?([\w.]*\bpixel_art)\(/gm)) {
    const start = m.index + m[0].length - m[2].length - 1;
    let i = m.index + m[0].length, depth = 1, json = "[";
    for (; i < text.length && depth; i++) {
      const c = text[i];
      if (c === '"' || c === "'") {
        const end = text.indexOf(c, i + 1);
        if (end < 0) break;
        json += JSON.stringify(text.slice(i + 1, end));
        i = end;
      } else if (c === "#") i = Math.max(i, text.indexOf("\n", i));
      else {
        depth += "([{".includes(c) ? 1 : ")]}".includes(c) ? -1 : 0;
        json += c === "(" ? "[" : c === ")" ? "]" : c;
      }
    }
    try { // the literals become JSON; anything else fails here and is skipped
      const [rows, palette, plate] = JSON.parse(json.replace(/\bplate\s*=/g, "").replace(/\bNone\b/g, "null").replace(/,(\s*[\]}])/g, "$1"));
      const doc = IconDoc.from_rows(rows, palette, plate ?? null);
      if (doc) out.push({ name: m[1] || `line ${text.slice(0, start).split("\n").length}`, doc, start, end: i });
    } catch { /* not plain values */ }
  }
  return out;
}

export default async function iconedit(app, file) {
  app.aboutText = "Draws program icons pixel by pixel.\n\nThe right button, or Shift, erases.  A Python program's own icon can be opened, changed and put back.";
  await open(app, file);
}
async function open(app, file) {
  let it = new IconDoc(), colour = BASIC[0], stroke = null, source = null, spot = null;
  const undo = [], redo = [], tool = new Var("pencil"), filled = new Var(false), grid = new Var(app.get("grid", true)), plateMode = new Var("gradient");
  let ends = PLATE.map((c) => hex(...c));
  const state = () => JSON.stringify([it.px, it.plate]);
  const put = (s) => {
    [it.px, it.plate] = JSON.parse(s);
    it.size = it.px.length;
    plateMode.value = !it.plate ? "none" : Array.isArray(it.plate[0]) ? "gradient" : "solid";
    if (it.plate) ends = (Array.isArray(it.plate[0]) ? it.plate : [it.plate, it.plate]).map((c) => hex(...c));
    changed();
  };
  const checkpoint = () => {
    undo.push(state());
    if (undo.length > 100) undo.shift();
    redo.length = 0;
    doc.touch();
  };
  const back = (a, b) => {
    if (!a.length) return;
    b.push(state());
    put(a.pop());
    doc.touch();
  };
  const alter = (fn) => {
    checkpoint();
    fn();
    changed();
  };
  const inside = ([x, y]) => x >= 0 && y >= 0 && x < it.size && y < it.size;
  const paint = (pts, c) => pts.filter(inside).forEach(([x, y]) => (it.px[y][x] = c));
  const cell = (x, y) => [Math.floor(x / CELL[it.size]), Math.floor(y / CELL[it.size])];

  const canvas = Stage((c) => {
    const n = it.size, k = CELL[n];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const v = it.px[y][x] || ((x + y) % 2 ? "#d4d4d4" : "#ffffff");
      d.fill(c, x * k, y * k, x * k + k, y * k + k, grid.value ? "#9a9a9a" : v);
      if (grid.value) d.fill(c, x * k + 1, y * k + 1, x * k + k - 1, y * k + k - 1, v);
    }
    for (const [x, y] of (stroke?.ghost || []).filter(inside)) {
      d.fill(c, x * k + 2, y * k + 2, x * k + k - 2, y * k + k - 2, stroke.ink ? "#202020" : "#d03030");
      d.fill(c, x * k + 3, y * k + 3, x * k + k - 3, y * k + k - 3, stroke.ink || "#ffffff");
    }
  }, { down: press, move: dragged, up: release, hover: (x, y) => tell(x < 0 ? null : cell(x, y)), width: 10, height: 10 });
  canvas.style.cursor = "crosshair";
  canvas.addEventListener("pointerdown", (e) => { // the right button, which Stage leaves alone
    if (e.button !== 2) return;
    press(...canvas.at(e), e, true);
    const mv = (ev) => dragged(...canvas.at(ev), ev);
    addEventListener("pointermove", mv);
    addEventListener("pointerup", () => {
      removeEventListener("pointermove", mv);
      release();
    }, { once: true });
  });
  function press(px, py, e, erase = false) {
    const at = cell(px, py);
    if (!inside(at)) return false;
    const t = tool.value;
    if (t === "pick") {
      pick(it.px[at[1]][at[0]]);
      return false;
    }
    const ink = erase || t === "eraser" || mods(e).shift || e.ctrlKey ? null : colour;
    checkpoint();
    if (t === "fill") {
      const want = it.px[at[1]][at[0]], todo = [at];
      while (want !== ink && todo.length) {
        const p = todo.pop(), [x, y] = p;
        if (!inside(p) || it.px[y][x] !== want) continue;
        it.px[y][x] = ink;
        todo.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
      }
      changed();
      return false;
    }
    stroke = { from: at, last: at, ink, shape: ["line", "rect", "ellipse"].includes(t) && t };
    if (stroke.shape) stroke.ghost = [at];
    else paint([at], ink);
    soon(canvas);
  }
  function dragged(px, py) {
    if (!stroke) return;
    const at = cell(px, py);
    if (stroke.shape) stroke.ghost = shapePoints(stroke.shape, stroke.from, at, filled.value);
    else paint(line_points(...stroke.last, ...at), stroke.ink);
    stroke.last = at;
    soon(canvas);
    tell(at);
  }
  function release() {
    if (!stroke) return;
    if (stroke.ghost) paint(stroke.ghost, stroke.ink);
    stroke = null;
    changed();
  }

  // ---- colours, plate and preview
  const CHIP = 20, entries = () => [null, ...BASIC, ...new Set(it.px.flat().filter((c) => c && !BASIC.includes(c)))].slice(0, 40);
  const chipAt = (p, x, y, w, ht, c) => {
    d.fill(p, x, y, x + w, y + ht, getTheme().colors.fg);
    d.fill(p, x + 1, y + 1, x + w - 1, y + ht - 1, c || "#ffffff");
    if (!c) p.create_line(x + 2, y + ht - 2, x + w - 2, y + 2, { fill: "#d03030", width: 2 });
  };
  const swatches = Stage((p) => entries().forEach((c, i) => {
    const x = (i % 8) * CHIP, y = Math.floor(i / 8) * CHIP;
    chipAt(p, x + 1, y + 1, CHIP - 2, CHIP - 2, c);
    if (c === colour) d.frame(p, x + 3, y + 3, x + CHIP - 3, y + CHIP - 3, c && rgb(c).reduce((a, b) => a + b) < 300 ? "#ffffff" : "#000000");
  }), { width: CHIP * 8 + 1, height: CHIP * 5 + 1, down(x, y) {
    const got = entries()[Math.floor(y / CHIP) * 8 + Math.floor(x / CHIP)];
    if (got !== undefined) pick(got);
  } });
  const chip = Stage((p) => chipAt(p, 0, 0, 33, 19, colour), { width: 34, height: 20 });
  const plateChips = [0, 1].map((i) => Stage((p) => chipAt(p, 0, 0, 33, 19, ends[i]), { width: 34, height: 20, async down() {
    const got = await askColor(ends[i], { title: i ? "Bottom of the Plate" : "Top of the Plate" });
    if (!got) return;
    ends[i] = got;
    if (plateMode.value === "none") plateMode.value = "solid";
    setPlate();
  } }));
  const setPlate = () => alter(() => (it.plate = { none: null, solid: rgb(ends[0]), gradient: ends.map(rgb) }[plateMode.value]));
  function pick(c) {
    colour = c;
    soon(swatches);
    soon(chip);
  }
  const preview = Stage((c, w, ht) => {
    d.fill(c, 0, 0, w, ht, getTheme().colors.desktop);
    let x = 10;
    for (const n of [64, 32, 16]) {
      c.create_image(x, 74 - n, { image: it.picture(n * 2), w: n, h: n });
      x += n + 12;
    }
  }, { width: 162, height: 84 });
  const status = h("div.status");
  const tell = (at = spot) => {
    spot = at && inside(at) ? at : null;
    const used = new Set(it.px.flat().filter(Boolean)).size;
    status.textContent = [`${it.size} × ${it.size}`, `${used} colour${used === 1 ? "" : "s"}`, spot && `${spot.join(", ")}  ${it.px[spot[1]][spot[0]] || "clear"}`, source && `from ${source.name} in ${fs.base(source.path)}`].filter(Boolean).join("    ");
  };
  function changed() {
    canvas.size(it.size * CELL[it.size] + 1, it.size * CELL[it.size] + 1);
    for (const s of [swatches, chip, preview, ...plateChips]) soon(s);
    tell();
  }

  // ---- files
  async function load(path) {
    try {
      let got = null;
      source = null;
      if (fs.ext(path) === ".py") {
        const all = findPixelArt(await fs.text(path));
        if (!all.length) throw new Error("There is no pixel_art icon in that program.");
        let n = 0;
        if (all.length > 1) {
          const c = Choice(all.map((f, i) => [i, f.name]), 0, (i) => (n = i));
          if ((await dialog(col(Label("Which icon?"), c), { title: "Open", buttons: ["Cancel", "OK"] })) !== "OK") return;
        }
        got = all[n].doc;
        source = { path, name: all[n].name };
      } else got = IconDoc.of(await loadImage(path));
      it = got;
      undo.length = redo.length = 0;
      put(state());
      doc.clean(source ? null : path);
      if (source) doc.name = fs.stem(path);
      doc.show();
    } catch (e) {
      alert(`“${fs.base(path)}” could not be opened.\n\n${e.message}`, { icon: "stop" });
    }
  }
  async function update() {
    const text = await fs.text(source.path), at = findPixelArt(text).find((f) => f.name === source.name);
    if (!at) return alert(`The icon ${source.name} is no longer in ${fs.base(source.path)}.`, { icon: "caution" });
    await fs.write(source.path, text.slice(0, at.start) + it.code(true) + text.slice(at.end));
    doc.clean(null);
  }
  const move = (label, dx, dy) => ({ label, command: () => alter(() => {
    const n = it.size, was = it.px;
    it.px = was.map((_, y) => was.map((_, x) => was[(y - dy + n) % n][(x - dx + n) % n]));
  }) });
  const op = (label, fn) => ({ label, command: () => alter(() => (it.px = fn(it.px))) });
  const sizeVar = new Var(16);
  const win = app.window({ title: "Icon Editor", resizable: false, menus: [
    ["File", () => [{ label: "New", accel: "Cmd+N", command: () => open(app) }, { label: "Open…", accel: "Cmd+O", async command() {
      const p = await openFile({ exts: [".png", ".gif", ".jpg", ".jpeg", ".webp", ".py"], dir: "/Pictures" });
      if (p && (await doc.ask())) load(p);
    } }, "-", { label: "Close", accel: "Cmd+W", command: () => win.close() }, { label: "Save", accel: "Cmd+S", command: () => (source ? update() : doc.save()) },
    { label: "Save As…", accel: "Cmd+Shift+S", command: () => doc.saveAs() }, { label: "Export Icon…", async command() {
      const p = await saveFile({ title: "Export Icon", initial: "Icon.png", dir: "/Pictures", exts: [".png"] });
      if (p) await fs.write(p, await toBlob(it.picture(512)));
    } }, "-", { label: "Update Icon in Program", disabled: !source, command: update }]],
    ["Edit", () => [{ label: "Undo", accel: "Cmd+Z", disabled: !undo.length, command: () => back(undo, redo) }, { label: "Redo", accel: "Cmd+Shift+Z", disabled: !redo.length, command: () => back(redo, undo) }, "-",
      { label: "Copy JavaScript", accel: "Cmd+C", command: () => copyText(it.code(false)) }, { label: "Copy Python", command: () => copyText(it.code(true)) },
      { label: "Show Code…", command: () => helpWindow(app, "Icon Code", `// JavaScript\nconst ICON = ${it.code(false)};\n\n# Python\nICON = ${it.code(true)}\n`, win) }, "-",
      op("Clear", (p) => p.map((r) => r.map(() => null))), op("Flip Horizontal", (p) => p.map((r) => [...r].reverse())), op("Flip Vertical", (p) => [...p].reverse()),
      op("Rotate Right", (p) => p.map((_, y) => p.map((_, x) => p[p.length - 1 - x][y]))), op("Rotate Left", (p) => p.map((_, y) => p.map((_, x) => p[x][p.length - 1 - y]))), "-",
      move("Move Left", -1, 0), move("Move Right", 1, 0), move("Move Up", 0, -1), move("Move Down", 0, 1)]],
    ["View", () => {
      sizeVar.value = it.size;
      return [{ label: "Grid", check: grid, command: () => {
        app.set({ grid: grid.value });
        soon(canvas);
      } }, "-", ...SIZES.map((n) => ({ label: `${n} × ${n} pixels`, radio: sizeVar, value: n, command: () => n !== it.size && alter(() => {
        const was = it.px;
        it.px = Array.from({ length: n }, (_, y) => Array.from({ length: n }, (_, x) => was[y]?.[x] ?? null));
        it.size = n;
      }) }))];
    }],
  ] }, h("div.row.top.pad", Group("Tools", ...TOOLS.map(([k, label]) => Radio(label, tool, k)), Check("Filled", filled)), canvas,
    col(Group("Preview", preview), Group("Colour", swatches, row(chip, Button("Custom…", async () => {
      const got = await askColor(colour || "#000000");
      if (got) pick(got);
    }), spring())), Group("Plate", row(...[["none", "None"], ["solid", "Solid"], ["gradient", "Gradient"]].map(([v, l]) => Radio(l, plateMode, v, setPlate))), row(...plateChips)))), status);
  win.onkey = (e) => {
    const t = !e.metaKey && !e.ctrlKey && TOOLS.find((q) => q[2] === e.key.toLowerCase());
    if (t) tool.value = t[0];
  };
  const doc = new Doc({ win, name: "Icon", ext: ".png", dir: "/Pictures", save: async (p) => {
    await fs.write(p, await toBlob(it.bare()));
    source = null;
  } });
  app.onTheme(() => changed());
  changed();
  if (file) await load(file);
}
