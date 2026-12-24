// Desk accessories shared by the drawing and writing programs: the picture
// clipboard, the Scrapbook, Key Caps, the font menus and printing.
//
// An item is {kind: "text", text} or {kind: "picture", bits, mask, mode} (bits
// and mask as Bits.to_json gives them), to which Drafting adds `objects`.
import * as fs from "./fs.js";
import { isMac } from "./menus.js";
import { Scrollbar, Stage, Var, h, row, soon, spring } from "./ui.js";
import { getTheme } from "./theme.js";
import { BLACK, Bits, FONTS, FONT_SIZES, TextLayout, WHITE, face, show } from "./bits.js";
import { copyText, pasteText } from "./apps/common.js";
import { Win } from "./windows.js";
import { alert } from "./dialogs.js";

// Shift, Option and Command, from the keyboard or held down with a menu (for touch screens).
export const holding = { shift: new Var(false), option: new Var(false), command: new Var(false) };
export const mods = (e) => ({ shift: e.shiftKey || holding.shift.value, option: e.altKey || holding.option.value, command: (isMac ? e.metaKey : e.ctrlKey) || holding.command.value });
export const holdMenu = () => ({ label: "Hold Down", menu: [
  { label: "Shift", check: holding.shift }, { label: "Option", check: holding.option }, { label: "Command", check: holding.command }] });

// ---- the clipboard ----------------------------------------------------------
let clip = null, mark = null; // our own item, and the text the system clipboard had then
const clipWatchers = new Set();
export async function copyItem(item) {
  clip = item;
  mark = item.kind === "text" ? item.text : `[RetroUI picture ${Math.random().toString(16).slice(2, 10)}]`;
  await copyText(mark);
  clipWatchers.forEach((fn) => fn());
  return true;
}
export async function pasteItem() {
  const t = await pasteText();
  if (t === null || t === mark || (clip && !t)) return clip;
  return t && !t.startsWith("[RetroUI picture ") ? { kind: "text", text: t } : clip;
}
export const pictureItem = (bits, mask = null, mode = "marquee", more = {}) => ({ kind: "picture", bits: bits.to_json(), mode, mask: mask && mask.to_json(), ...more });
export function itemPicture(item) {
  const bits = Bits.from_json(item.bits);
  let mask = item.mask ? Bits.from_json(item.mask) : null;
  if (!mask || mask.w !== bits.w || mask.h !== bits.h) mask = Bits.solid(bits.w, bits.h);
  return [bits, mask];
}

function drawItem(c, w, ht, item) {
  c.create_rectangle(0, 0, w, ht, { fill: "#ffffff" });
  if (!item) return;
  if (item.kind === "text") {
    const f = getTheme().font("text");
    let y = 8;
    for (const para of item.text.slice(0, 2000).split("\n")) {
      let line = "";
      for (const word of (para + " ").split(/(?<= )/)) {
        if (line && f.measure(line + word) > w - 20) {
          c.create_text(10, y, { text: line, anchor: "nw", font: f });
          y += f.metrics();
          line = "";
        }
        line += word;
      }
      c.create_text(10, y, { text: line, anchor: "nw", font: f });
      y += f.metrics();
    }
    return;
  }
  let [bits] = itemPicture(item);
  const k = Math.min((w - 8) / Math.max(1, bits.w), (ht - 8) / Math.max(1, bits.h));
  if (k < 1) bits = bits.scaled(bits.w * k, bits.h * k);
  show(c, bits, (w - bits.w) >> 1, (ht - bits.h) >> 1);
}

export function clipboardWindow(app, owner) {
  let item = null;
  const view = Stage((c, w, ht) => drawItem(c, w, ht, item));
  const win = app.window({ title: "Clipboard", width: 360, height: 220, owner }, view);
  const refresh = async () => {
    item = await pasteItem();
    soon(view);
  };
  win.onactivate = refresh;
  clipWatchers.add(refresh);
  win.ondestroy = () => clipWatchers.delete(refresh);
  refresh();
}

// ---- the Scrapbook ------------------------------------------------------------
const SCRAPS = "/.scrapbook.json";
let scrapbook = null;
export async function openScrapbook() {
  if (scrapbook && !scrapbook.closed) return scrapbook.activate();
  let items = [], at = 0;
  try {
    items = JSON.parse(await fs.text(SCRAPS));
  } catch {
    // nothing kept yet
  }
  const view = Stage((c, w, ht) => drawItem(c, w, ht, items[at]));
  const where = h("div.label"), what = h("div.label");
  const go = (i) => {
    at = Math.max(0, Math.min(items.length - 1, i));
    where.textContent = items.length ? `${at + 1} / ${items.length}` : "Empty Scrapbook";
    what.textContent = items[at]?.kind.toUpperCase() || "";
    const span = 1 / Math.max(1, items.length);
    bar.set(at * span, (at + 1) * span);
    soon(view);
  };
  const bar = Scrollbar("horizontal", (how, n) => go(how === "moveto" ? Math.round(n * items.length) : at + n), "tb");
  const save = () => fs.write(SCRAPS, JSON.stringify(items));
  const clear = async () => {
    items.splice(at, 1);
    go(at);
    await save();
  };
  const copy = () => items[at] && copyItem(items[at]);
  scrapbook = new Win({ title: "Scrapbook", width: 380, height: 260, menus: [["Edit", [
    { label: "Cut", accel: "Cmd+X", command: async () => (await copy()) && clear() },
    { label: "Copy", accel: "Cmd+C", command: copy },
    { label: "Paste", accel: "Cmd+V", async command() {
      const it = await pasteItem();
      if (!it) return;
      items.splice(at, 0, it);
      go(at);
      await save();
    } },
    { label: "Clear", command: clear }]]] }, view, bar, h("div.row.pad", where, spring(), what));
  scrapbook.onkey = (e) => {
    if (e.key === "ArrowLeft") go(at - 1);
    else if (e.key === "ArrowRight") go(at + 1);
    else if (e.key === "Backspace") clear();
  };
  go(0);
}

// ---- Key Caps -------------------------------------------------------------------
const KEY_ROWS = {
  "": ["`1234567890-=", "qwertyuiop[]\\", "asdfghjkl;'", "zxcvbnm,./"],
  s: ["~!@#$%^&*()_+", "QWERTYUIOP{}|", 'ASDFGHJKL:"', "ZXCVBNM<>?"],
  o: ["`¡™£¢∞§¶•ªº–≠", "œ∑´®†¥¨ˆøπ“‘«", "åß∂ƒ©˙∆˚¬…æ", "Ω≈ç√∫˜µ≤≥÷"],
  so: ["`⁄€‹›ﬁﬂ‡°·‚—±", "Œ„´‰ˇÁ¨ˆØ∏”’»", "ÅÍÎÏ˝ÓÔÒÚÆ", "¸˛Ç◊ı˜Â¯˘¿"],
};
export function keyCaps(font = "Chicago") {
  const K = 30, W = 15 * K + 16, H = 5 * K + 54, held = { shift: false, option: false }, name = new Var(font);
  let typed = "";
  const keys = () => {
    const out = [], rows = KEY_ROWS[(held.shift ? "s" : "") + (held.option ? "o" : "")];
    rows.forEach((r, j) => [...r].forEach((c, i) => out.push([8 + Math.trunc(([0, 1.5, 1.75, 2.25][j] + i) * K), 44 + j * K, K, K, c])));
    const y = 44 + 3 * K;
    return [...out, [8, y, 2.25 * K | 0, K, "Shift"], [8 + (1.25 * K | 0), y + K, 1.5 * K, K, "Option"], [8 + (2.75 * K | 0), y + K, 7 * K, K, " "]];
  };
  const view = Stage((p) => {
    const page = new Bits(W, H), size = name.value === "Cairo" ? 18 : 14;
    const box = (x, y, a, b, on) => page.box(x, y, x + a, y + b) && (on || page.box(x + 1, y + 1, x + a - 1, y + b - 1, WHITE));
    box(8, 6, W - 16, 30);
    const t = new TextLayout(typed, name.value, size);
    t.draw(page, Math.min(14, W - 24 - t.width), 21 - (t.height >> 1));
    for (const [x, y, a, b, c] of keys()) {
      const on = held[c.toLowerCase()] === true;
      box(x, y, a + 1, b + 1, on);
      if (c === " ") continue;
      const g = c.length > 1 ? new TextLayout(c, "Geneva", 10) : new TextLayout(c, name.value, size), part = new Bits(a - 1, b - 1);
      g.draw(part, (a - g.width) >> 1, (b - g.height) >> 1);
      page.blit(on ? part.inverted() : part, x + 1, y + 1);
    }
    show(p, page);
  }, { width: W, height: H, down(x, y) {
    const k = keys().find((q) => x >= q[0] && x < q[0] + q[2] && y >= q[1] && y < q[1] + q[3]);
    if (!k) return;
    if (k[4].length > 1) held[k[4].toLowerCase()] = !held[k[4].toLowerCase()];
    else typed += k[4];
    soon(view);
  } });
  const win = new Win({ title: "Key Caps", menus: [
    ["Edit", [{ label: "Copy", accel: "Cmd+C", command: () => typed && copyItem({ kind: "text", text: typed }) }, { label: "Clear", command: () => ((typed = ""), soon(view)) }]],
    ["Font", Object.keys(FONTS).map((f) => ({ label: f, radio: name, value: f, command: () => soon(view) }))]] }, view);
  const hold = (e, on) => {
    if (e.key === "Shift") held.shift = on;
    else if (e.key === "Alt") held.option = on;
    else return;
    soon(view);
  };
  win.onkey = (e) => hold(e, true);
  win.onkeyup = (e) => hold(e, false);
}

// The accessories' entries for a program's Apple menu are in every such program's Goodies.
export const accessoryItems = (app, win) => [
  { label: "Show Clipboard", command: () => clipboardWindow(app, win()) },
  { label: "Scrapbook", command: openScrapbook }, { label: "Key Caps", command: () => keyCaps() }];

// Font, FontSize and Style menus.  `styles` maps a style's name to a Var.
export function fontMenus({ font, size, styles, changed, extra = [] }) {
  return [
    ["Font", Object.keys(FONTS).map((f) => ({ label: f, radio: font, value: f, command: changed }))],
    ["FontSize", FONT_SIZES.map((n) => ({ label: `${n} point`, radio: size, value: n, command: changed }))],
    ["Style", [{ label: "Plain", command: () => {
      for (const v of Object.values(styles)) v.value = false;
      changed();
    } }, ...Object.entries(styles).map(([k, v]) => ({ label: k[0].toUpperCase() + k.slice(1), check: v, command: changed })), "-", ...extra]],
  ];
}

// ---- printing --------------------------------------------------------------------
// Hands finished pages to the browser's own print sheet.  Each page is an element.
export async function printPages(pages, { wide = false, margin = "0" } = {}) {
  document.getElementById("print")?.remove();
  const box = h("div#print", h("style", `@page { size: letter ${wide ? "landscape" : "portrait"}; margin: ${margin}; }`), ...pages.map((p) => h("div.print-page", p)));
  document.body.append(box);
  await Promise.all([...box.querySelectorAll("img")].map((im) => im.decode().catch(() => 0)));
  try {
    window.print();
  } catch {
    alert("This browser cannot print from here.", { icon: "stop" });
  }
  addEventListener("afterprint", () => box.remove(), { once: true });
}
// Pages of [Bits, x, y, width, height] in points on letter paper, as for make_pdf.
export const bitPages = (pages, paper = [612, 792]) => pages.map((items) => h("div.print-sheet", { style: { width: paper[0] + "pt", height: paper[1] - 1 + "pt" } },
  ...items.map(([b, x, y, w, ht]) => {
    const c = b.canvas();
    Object.assign(c.style, { left: x + "pt", top: y + "pt", width: w + "pt", height: ht + "pt" });
    return c;
  })));
export { BLACK, face };
