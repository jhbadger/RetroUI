// Small things several programs need.
import { Combo } from "../menus.js";
import { TextArea, h } from "../ui.js";
import * as fs from "../fs.js";

// A window of plain text to read.
export function helpWindow(app, title, text, owner) {
  const box = TextArea(text);
  box.text.readOnly = true;
  return app.window({ title, width: 540, height: 440, owner }, h("div.fill.col.pad", box));
}

export const IMAGES_EXT = [".png", ".gif", ".jpg", ".jpeg", ".webp", ".bmp", ".svg"];

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
export async function pasteText() {
  try {
    return await navigator.clipboard.readText();
  } catch {
    return null;
  }
}

// Decode a picture (a Blob, a disk path or an address) into something to draw.
export async function loadImage(src) {
  const own = typeof src === "string" && src.startsWith("/") && fs.exists(src) ? await fs.blob(src) : src;
  const url = own instanceof Blob ? URL.createObjectURL(own) : own;
  try {
    const im = new Image();
    im.src = url;
    await im.decode();
    return im;
  } catch {
    throw new Error("That does not seem to be a picture.");
  } finally {
    if (own instanceof Blob) setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
}
export function toCanvas(im, w = im.naturalWidth || im.width || 300, ht = im.naturalHeight || im.height || 300) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(ht));
  c.getContext("2d", { willReadFrequently: true }).drawImage(im, 0, 0, c.width, c.height);
  return c;
}
export const toBlob = (canvas, type = "image/png") => new Promise((done) => canvas.toBlob(done, type, 0.92));

// The usual New / Open / Save document handling.
//   load(path) reads a file, save(path) writes it, title(name) says what to call the window
export class Doc {
  constructor({ win, name = "Untitled", ext = ".txt", save, dir = "/Documents", onchange }) {
    Object.assign(this, { win, name, ext, write: save, dir, path: null, dirty: false, onchange });
    win.onclose = () => (this.dirty ? this.ask() : true);
    this.show();
  }
  show() {
    this.win.title = (this.dirty ? "• " : "") + (this.path ? fs.base(this.path) : this.name);
    this.onchange?.();
  }
  touch() {
    if (this.dirty) return;
    this.dirty = true;
    this.show();
  }
  clean(path = this.path) {
    this.path = path;
    this.dirty = false;
    this.show();
  }
  // True when it is fine to throw away what is there now.
  async ask() {
    const { saveFirst } = await import("../dialogs.js");
    return !this.dirty || saveFirst(this.path ? fs.base(this.path) : this.name, () => this.save());
  }
  async save() {
    return this.path ? this.saveTo(this.path) : this.saveAs();
  }
  async saveAs() {
    const { saveFile } = await import("../dialogs.js");
    const p = await saveFile({ initial: this.path || this.name + this.ext, dir: this.dir });
    return p ? this.saveTo(p) : false;
  }
  async saveTo(path) {
    await this.write(path);
    this.clean(path);
    return true;
  }
}

// A row of choices from a plain list of [value, label].
export function Choice(pairs, value, onchange) {
  const c = Combo(pairs.map((p) => p[1]), Math.max(0, pairs.findIndex((p) => p[0] === value)), (i) => onchange(pairs[i][0]));
  c.pick = (v) => (c.index = Math.max(0, pairs.findIndex((p) => p[0] === v)));
  return c;
}
