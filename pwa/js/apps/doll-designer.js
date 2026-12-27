// The Fitting Room's pattern designer: a window to draw a pattern in, dot by dot,
// or to make one from a picture.  What a pattern is, is in doll-patterns.js.
import * as fs from "../fs.js";
import * as d from "../draw.js";
import { getTheme } from "../theme.js";
import { Button, Label, Slider, Stage, clamp, h, row, soon, spring } from "../ui.js";
import { ColorWell, alert, askString, dialog, openFile } from "../dialogs.js";
import { mods, pasteItem, itemPicture } from "../accessories.js";
import { is_macpaint, read_macpaint } from "../bits.js";
import { Choice, IMAGES_EXT, loadImage, toBlob, toCanvas } from "./common.js";
import { area } from "../windows.js";
import { TOOL_ICONS } from "./paint-icons.js";
import { Bitmap } from "./paint.js";
import { LARGEST, SIZE, STARTERS, WAYS, background, drawnPart, pack, sample, toDots, unpack } from "./doll-patterns.js";

const TOOLS = [["pencil", "Pencil"], ["eraser", "Eraser"], ["line", "Line"], ["fill", "Fill"], ["rect", "Box"], ["frect", "Solid box"], ["oval", "Oval"], ["foval", "Solid oval"], ["picker", "Pick up a colour"]];
const SHAPES = new Set(["line", "rect", "frect", "oval", "foval"]), GRIDS = [8, 12, 16, 24, 32, 48, 64, 96], CELL = 28;
// Paint's dots are the other way about, and nothing at all is clear.
const there = (c) => (c < 0 ? 0 : (0xff000000 | ((c & 255) << 16) | (c & 0xff00) | (c >> 16)) >>> 0), back = (v) => (v ? ((v & 255) << 16) | (v & 0xff00) | ((v >> 16) & 255) : -1);
const css = (c) => "#" + c.toString(16).padStart(6, "0"), num = (c) => parseInt(c.slice(1), 16);
const bitmapOf = ({ w, h: ht, px }) => {
  const b = new Bitmap(w, ht, 0);
  px.forEach((c, i) => (b.px[i] = there(c)));
  return b;
};
const redrawn = (b, w, ht) => { // the same picture in more dots, or fewer
  const n = new Bitmap(w, ht, 0);
  for (let y = 0; y < ht; y++) for (let x = 0; x < w; x++) n.px[y * w + x] = b.get(Math.floor(((x + 0.5) * b.w) / w), Math.floor(((y + 0.5) * b.h) / ht));
  return n;
};

// design is changed as it is drawn, and changed() is told.  ground() is the
// colour of the cloth it is for; done() comes when the window closes.
export function openDesigner(app, owner, design, { dyes, ground, changed, done }) {
  let bmp = bitmapOf({ ...design, px: unpack(design) }), tool = "pencil", pen = 1, ink = design.inks[0] || (luma(ground()) > 0.6 ? "#d82a3a" : "#fbfaf8"), press = null, waiting = 0;
  const past = [], ahead = [];

  const commit = () => {
    clearTimeout(waiting);
    waiting = 0;
    changed();
  };
  const touch = () => { // it goes on her when the hand has stopped for a moment
    Object.assign(design, { w: bmp.w, h: bmp.h, ...pack(Array.from(bmp.px, back)) });
    clearTimeout(waiting);
    waiting = setTimeout(commit, 250);
    render();
  };
  const checkpoint = () => {
    past.push(bmp.copy());
    if (past.length > 60) past.shift();
    ahead.length = 0;
  };
  const edit = (fn) => {
    checkpoint();
    bmp = fn(bmp) || bmp;
    touch();
  };
  const go = (from, to) => {
    if (!from.length) return;
    to.push(bmp);
    bmp = from.pop();
    touch();
  };

  // ---- the dots
  const held = document.createElement("canvas"), board = document.createElement("canvas");
  const fit = (w, ht) => {
    const n = Math.max(1, Math.floor(Math.min((w - 2) / bmp.w, (ht - 2) / bmp.h)));
    return [n, Math.floor((w - n * bmp.w) / 2), Math.floor((ht - n * bmp.h) / 2)];
  };
  const grid = Stage((c, w, ht) => {
    let b = bmp;
    if (press?.shape) shape((b = bmp.copy()));
    const [n, x0, y0] = fit(w, ht), W = n * b.w, H = n * b.h, base = css(ground()), dark = luma(ground()) < 0.5;
    d.fill(c, 0, 0, w, ht, getTheme().colors.shade);
    Object.assign(board, { width: W, height: H });
    const g = board.getContext("2d");
    g.fillStyle = base;
    g.fillRect(0, 0, W, H);
    g.imageSmoothingEnabled = false;
    g.drawImage(b.canvas(held), 0, 0, W, H);
    if (n >= 4) {
      g.fillStyle = dark ? "#ffffff30" : "#00000024";
      for (let x = 1; x < b.w; x++) g.fillRect(x * n, 0, 1, H);
      for (let y = 1; y < b.h; y++) g.fillRect(0, y * n, W, 1);
      g.fillStyle = dark ? "#ffffff80" : "#00000060"; // a speck where the cloth shows through
      const m = Math.max(1, Math.round(n / 8)), at = (n - m) >> 1;
      for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) if (!b.get(x, y)) g.fillRect(x * n + at, y * n + at, m, m);
    }
    c.create_image(x0, y0, { image: board, w: W, h: H });
  }, { down(px, py, e) {
    const [x, y] = at(px, py), on = bmp.inside(x, y);
    if (tool === "picker") {
      if (on && bmp.get(x, y)) setInk(css(back(bmp.get(x, y))));
      return false;
    }
    if (tool === "fill") {
      if (on) edit((b) => b.flood(x, y, there(num(ink))));
      return false;
    }
    checkpoint();
    // the pencil, begun on its own colour, takes dots away
    press = { from: [x, y], last: [x, y], ink: tool === "eraser" || (tool === "pencil" && on && bmp.get(x, y) === there(num(ink))) ? 0 : there(num(ink)) };
    if (SHAPES.has(tool)) press.shape = [x, y, x, y];
    else stroke(x, y);
    soon(grid);
  }, move(px, py, e) {
    if (!press) return;
    let [x, y] = at(px, py);
    if (!press.shape) return stroke(x, y);
    const [sx, sy] = press.from, dx = x - sx, dy = y - sy, n = Math.max(Math.abs(dx), Math.abs(dy));
    if (mods(e).shift) {
      if (tool === "line" && Math.abs(dx) > 2 * Math.abs(dy)) y = sy;
      else if (tool === "line" && Math.abs(dy) > 2 * Math.abs(dx)) x = sx;
      else [x, y] = [sx + (dx < 0 ? -n : n), sy + (dy < 0 ? -n : n)];
    }
    press.shape = [sx, sy, x, y];
    soon(grid);
  }, up() {
    if (press?.shape) shape(bmp);
    press = null;
    touch();
  } });
  grid.classList.add("fd-grid");
  const at = (px, py) => {
    const [n, x0, y0] = fit(grid.clientWidth, grid.clientHeight);
    return [Math.floor((px - x0) / n), Math.floor((py - y0) / n)];
  };
  // What goes over an edge comes in at the other, where the next one along begins.
  const around = (fn) => {
    const { w, h: ht } = bmp, over = design.how === "rows" || design.how === "brick";
    if (!over) return fn(0, 0);
    for (const j of [-1, 0, 1]) for (const i of [-1, 0, 1]) fn(i * w + (design.how === "brick" && j ? w >> 1 : 0), j * ht);
    if (design.how === "brick") for (const j of [-1, 1]) fn(-w - (w >> 1), j * ht);
  };
  function stroke(x, y) {
    around((ox, oy) => bmp.line(press.last[0] + ox, press.last[1] + oy, x + ox, y + oy, pen, press.ink, pen > 2));
    press.last = [x, y];
    soon(grid);
  }
  function shape(b) {
    const [x0, y0, x1, y1] = press.shape;
    around((ox, oy) => b.shape(tool, x0 + ox, y0 + oy, x1 + ox, y1 + oy, pen, press.ink));
  }

  // ---- the tools
  const rows = Math.ceil(TOOLS.length / 2);
  const box = Stage((p) => {
    const c = getTheme().colors;
    TOOLS.forEach(([key], i) => {
      const x = (i % 2) * CELL, y = (i >> 1) * CELL, on = key === tool;
      d.fill(p, x, y, x + CELL, y + CELL, c.border);
      d.fill(p, x + 1, y + 1, x + CELL - 1, y + CELL - 1, on ? c.select : c.field);
      d.art(p, x + 8, y + 8, TOOL_ICONS[key], { K: on ? c.select_fg : c.field_fg, G: on ? c.select_fg : c.shade });
    });
  }, { width: 2 * CELL + 1, height: rows * CELL + 1, down(x, y) {
    const got = TOOLS[Math.floor(y / CELL) * 2 + Math.min(1, Math.floor(x / CELL))];
    if (got) setTool(got[0]);
    return false;
  } });
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", "Drawing tools");
  const said = h("div.label.small.fd-said");
  const setTool = (t) => {
    tool = t;
    said.textContent = TOOLS.find(([k]) => k === t)[1];
    soon(box);
  };
  const setInk = (c) => {
    ink = c;
    if (tool === "eraser" || tool === "picker") setTool("pencil");
    inks();
  };
  const colours = h("div.fr-chips");
  function inks() {
    const mine = design.inks.filter((c) => !dyes.includes(c)).slice(0, 12), chip = (c) => h("button.fr-chip" + (c === ink ? ".on" : ""), { title: c, ariaLabel: `Draw in ${c}`, ariaPressed: c === ink, style: { background: c }, onclick: () => setInk(c) });
    const well = ColorWell(ink, setInk);
    colours.replaceChildren(...dyes.map(chip), ...mine.map(chip), well);
  }

  // ---- how it goes on
  const cloths = h("canvas.fd-cloth", { width: 150, height: 150, role: "img", ariaLabel: "How it looks on the cloth" });
  const longer = () => Math.max(bmp.w, bmp.h), gridNames = () => [...new Set([...GRIDS, longer()])].sort((a, b) => a - b).map((n) => [n, `${n} dots`]);
  const gridAt = h("div"), how = Choice(Object.entries(WAYS), design.how, (v) => {
    design.how = v;
    if (v === "once" && design.size < 14) design.size = size.value = 20;
    touch();
  });
  const size = Slider({ min: SIZE[0], max: SIZE[1], step: 1, page: 4, value: design.size, onchange: (v) => {
    design.size = v;
    touch();
  } });
  size.setAttribute("aria-label", "Size on her");
  function render() {
    soon(grid);
    const g = ground();
    sample(design, 150, 150, { ground: g, onto: cloths, wide: 44 });
    if (gridAt.dots !== longer()) {
      gridAt.dots = longer();
      gridAt.replaceChildren(Choice(gridNames(), longer(), (n) => edit((b) => redrawn(b, ...[b.w, b.h].map((v) => Math.max(1, Math.round((v * n) / longer())))))));
    }
    if (colours.has !== design.inks.join()) {
      colours.has = design.inks.join();
      inks();
    }
  }

  // ---- pictures
  const adopt = ({ w, h: ht, px }) => {
    edit(() => bitmapOf({ w, h: ht, px }));
    const c = design.inks[0];
    if (c) setInk(c);
  };
  async function fromFile() {
    const path = await openFile({ title: "Make a Pattern from a Picture", exts: [...IMAGES_EXT, ".pntg", ".mac", ".macp"], dir: "/Pictures", owner: win });
    if (!path) return;
    let picture;
    try {
      const data = await fs.bytes(path);
      picture = data[0] !== 0x89 && /^\.(pntg|macp?)$/.test(fs.ext(path)) && is_macpaint(data) ? read_macpaint(data).page.canvas() : await loadImage(path);
    } catch (e) {
      return void alert(`Could not read “${fs.base(path)}”.\n\n${e.message}`, { icon: "stop", owner: win });
    }
    const got = await cutOut(picture, win, ground());
    if (got && !win.closed) adopt(got);
  }
  async function paste() {
    const item = await pasteItem();
    if (item?.kind !== "picture") return void alert("There is no picture to paste.  Copy one in Easel, or choose Picture… to open a file from Paint or Easel.", { owner: win });
    const got = await cutOut(itemPicture(item)[0].canvas(), win, ground());
    if (got && !win.closed) adopt(got);
  }
  const slide = (dx, dy) => edit((b) => {
    const n = new Bitmap(b.w, b.h, 0);
    for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) n.px[((y + dy + b.h) % b.h) * b.w + ((x + dx + b.w) % b.w)] = b.get(x, y);
    return n;
  });
  const turn = () => edit((b) => {
    const n = new Bitmap(b.h, b.w, 0);
    for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) n.px[x * n.w + (b.h - 1 - y)] = b.get(x, y);
    return n;
  });
  const start = (s) => {
    Object.assign(design, { how: s.how, size: s.size });
    how.pick(s.how);
    size.value = s.size;
    adopt(s);
  };
  async function rename() {
    const name = (await askString("What is this pattern called?", { title: "Rename", initial: design.name, owner: win }))?.trim();
    if (!name) return;
    design.name = name.slice(0, 60);
    win.title = `Pattern: ${design.name}`;
    commit();
  }
  async function savePicture() {
    const path = fs.unused(`/Pictures/${design.name.replaceAll("/", "-")}.png`);
    await fs.write(path, await toBlob(bmp.canvas()));
    said.textContent = `Saved in Pictures, as ${fs.base(path)}`;
  }

  const win = app.window({ title: `Pattern: ${design.name}`, owner, width: 560, height: 420, minWidth: 290, minHeight: 330, menus: [
    ["File", [{ label: "Make from a Picture…", accel: "Cmd+O", command: fromFile }, { label: "Save as a Picture", accel: "Cmd+S", command: savePicture }, { label: "Rename…", command: rename }, "-", { label: "Close", accel: "Cmd+W", command: () => win.close() }]],
    ["Edit", () => [{ label: "Undo", accel: "Cmd+Z", disabled: !past.length, command: () => go(past, ahead) }, { label: "Redo", accel: "Cmd+Shift+Z", disabled: !ahead.length, command: () => go(ahead, past) }, "-",
      { label: "Paste a Picture…", accel: "Cmd+V", command: paste }, { label: "Clear", command: () => edit((b) => b.px.fill(0) && null) }]],
    ["Dots", [{ label: "Slide Left", command: () => slide(-1, 0) }, { label: "Slide Right", command: () => slide(1, 0) }, { label: "Slide Up", command: () => slide(0, -1) }, { label: "Slide Down", command: () => slide(0, 1) }, "-",
      { label: "Flip Horizontal", command: () => edit((b) => b.flipH()) }, { label: "Flip Vertical", command: () => edit((b) => b.flipV()) }, { label: "Turn", command: turn }]],
    ["Start With", Object.entries(STARTERS).map(([label, s]) => ({ label, command: () => start(s) }))],
  ] }, h("div.fill.fd",
    h("div.fd-tools", box, Choice([[1, "Fine"], [2, "Medium"], [4, "Broad"]], 1, (n) => (pen = n)), said),
    grid,
    h("div.fd-side", cloths, h("div.fd-set", Label("Repeats"), how, Label("Size"), size, Label("Drawn in"), gridAt), row(Button("Picture…", fromFile, { tip: "Make it from a picture by Paint, Easel or anybody" }), spring(), Button("Done", () => win.close(), { isDefault: true }))),
    colours));
  win.onkey = (e, typing) => {
    if (typing || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || document.activeElement?.matches?.(".slider, .combo")) return;
    const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!by) return;
    e.preventDefault();
    slide(...by);
  };
  win.ondestroy = () => {
    if (waiting) commit();
    done();
  };
  win.repaint = render; // (the cloth has been dyed)
  // beside her, where there is room, so that she can be seen
  win.moveTo(Math.max(0, Math.min(owner.x + Math.round(owner.w * 0.58), area().w - win.w)), Math.max(0, Math.min(owner.y + 40, area().h - win.h)));
  setTool("pencil");
  render();
  return win;
}
const luma = (c) => (0.299 * (c >> 16) + 0.587 * ((c >> 8) & 255) + 0.114 * (c & 255)) / 255;

// Which part of a picture, and in how many dots?  Gives {w, h, px}, or null.
async function cutOut(image, owner, ground) {
  const iw = image.naturalWidth || image.width || 300, ih = image.naturalHeight || image.height || 300, k = Math.min(1, 800 / Math.max(iw, ih));
  const canvas = toCanvas(image, iw * k, ih * k), { width: W, height: H } = canvas, data = canvas.getContext("2d").getImageData(0, 0, W, H), px = data.data;
  let two = true;
  for (let i = 0; two && i < px.length; i += 4) two = px[i + 3] < 128 || (px[i] === px[i + 1] && px[i] === px[i + 2] && (px[i] < 40 || px[i] > 215));
  let leave = two ? "all" : "edge", most = 48, bare = background(data, leave), part = drawnPart(W, H, bare), got = null, from = null;
  // (by the size of the page, not the window: this opens before there is one)
  const z = Math.min(1, 300 / W, 260 / H, Math.max(120, document.documentElement.clientWidth - 90) / W), result = h("canvas.fd-cloth", { width: 120, height: 120, role: "img", ariaLabel: "The pattern it makes" });
  const make = () => {
    got = toDots(data, bare, part, most);
    sample({ w: got.w, h: got.h, ...pack(got.px), how: "once", size: Math.min(28, (28 * got.w) / got.h) }, 120, 120, { ground, wide: 30, onto: result });
    soon(view);
  };
  const view = Stage((c, w, ht) => {
    c.create_image(0, 0, { image: canvas, w, h: ht });
    const [x, y, a, b] = part.map((v) => Math.round(v * z));
    for (const [i, colour] of [[0, "#ffffff"], [1, "#000000"]]) {
      const [x0, y0, x1, y1] = [x + i, y + i, Math.max(x + i, Math.min(w, x + a) - 1 - i), Math.max(y + i, Math.min(ht, y + b) - 1 - i)];
      d.fill(c, x0, y0, x1, y0, colour);
      d.fill(c, x0, y1, x1, y1, colour);
      d.fill(c, x0, y0, x0, y1, colour);
      d.fill(c, x1, y0, x1, y1, colour);
    }
  }, { width: Math.max(1, Math.round(W * z)), height: Math.max(1, Math.round(H * z)), down(x, y) {
    from = [x, y];
  }, move(x, y) {
    const [ax, bx] = [from[0], x].map((v) => Math.round(clamp(v / z, 0, W))).sort((a, b) => a - b), [ay, by] = [from[1], y].map((v) => Math.round(clamp(v / z, 0, H))).sort((a, b) => a - b);
    if (bx - ax < 2 || by - ay < 2) return;
    part = [ax, ay, bx - ax, by - ay];
    soon(view);
  }, up: () => make() });
  view.style.cursor = "crosshair";
  view.classList.add("fd-cloth");
  const again = () => {
    bare = background(data, leave);
    make();
  };
  const pane = h("div.col", Label("Drag over the part you want.", { className: "message" }), h("div.row.fd-cut", view, h("div.col", result, Choice(GRIDS.filter((n) => n >= 16 && n <= LARGEST).map((n) => [n, `${n} dots`]), most, (n) => {
    most = n;
    make();
  }))), row(Label("Background"), Choice([["none", "Keep it"], ["edge", "Clear round the edge"], ["all", "Clear everywhere"]], leave, (v) => {
    leave = v;
    again();
  })));
  make();
  return (await dialog(pane, { title: "Make a Pattern", buttons: ["Cancel", "Use It"], owner })) === "Use It" ? got : null;
}
