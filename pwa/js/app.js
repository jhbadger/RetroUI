// What a program is to the desktop: a name, an icon, windows and settings.
import * as config from "./config.js";
import * as fs from "./fs.js";
import { ICONS } from "./icons.js";
import { Win } from "./windows.js";
import { APPLE } from "./menus.js";
import { about, alert } from "./dialogs.js";
import { Var } from "./ui.js";
import { getTheme, onTheme, setTheme, themes } from "./theme.js";

// --------------------------------------------------------------------------
// Icons
// --------------------------------------------------------------------------
const drawn = new Map();
export function drawPixelIcon({ rows, palette, plate }, size = 128) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const w = Math.max(...rows.map((r) => r.length)), n = Math.max(w, rows.length);
  const margin = plate ? 0.14 : 0, cell = (size * (1 - 2 * margin)) / n;
  const rgb = (v) => `rgba(${v[0]},${v[1]},${v[2]},${v.length > 3 ? v[3] / 255 : 1})`;
  if (plate) {
    const grad = g.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, rgb(plate[0]));
    grad.addColorStop(1, rgb(plate[1]));
    g.fillStyle = grad;
    g.beginPath();
    g.roundRect(0, 0, size, size, size * 0.2);
    g.fill();
  }
  const ox = size * margin + (cell * (n - w)) / 2, oy = size * margin + (cell * (n - rows.length)) / 2;
  rows.forEach((r, j) => [...r].forEach((ch, i) => {
    if (!palette[ch]) return;
    g.fillStyle = rgb(palette[ch]);
    const x = Math.round(ox + i * cell), y = Math.round(oy + j * cell);
    g.fillRect(x, y, Math.round(ox + (i + 1) * cell) - x, Math.round(oy + (j + 1) * cell) - y);
  }));
  return c;
}
export function iconImage(name) {
  const art = typeof name === "object" ? name : ICONS[name]; // (a program with no Python twin brings its own)
  if (!art) return null;
  if (!drawn.has(name)) drawn.set(name, drawPixelIcon(art));
  return drawn.get(name);
}

// --------------------------------------------------------------------------
// Programs
// --------------------------------------------------------------------------
export const apps = []; // every program: {id, name, icon, group, opens, load}
export const running = new Set(); // App instances
const watchers = new Set();
export const onRunning = (fn) => watchers.add(fn);
const tell = () => watchers.forEach((fn) => fn());

export class App {
  constructor(info) {
    this.info = info;
    this.name = info.name;
    this.windows = new Set();
    this.cleanups = [];
    this.started = Date.now();
  }
  // A window belonging to this program.  Its menus start with the system menu.
  window(opts, ...kids) {
    const menus = opts.menus && [[APPLE, this.systemMenu()], ...opts.menus];
    const win = new Win({ title: this.name, ...opts, menus, app: this }, ...kids);
    this.windows.add(win);
    return win;
  }
  systemMenu() {
    return [{ label: `About ${this.name}…`, command: () => this.about() }, "-",
      { label: "Theme", menu: themeMenu }, { label: "Control Panels…", command: () => launch("settings") }];
  }
  about() {
    return about(this.name, this.aboutText || this.info.about || "Part of RetroUI, the JavaScript edition.", this.icon);
  }
  get icon() {
    return this.info.image || iconImage(this.info.icon);
  }
  windowGone(win) {
    this.windows.delete(win);
    if (!this.windows.size && !this.staysOpen) this.end();
  }
  // Run fn when the program ends.
  onEnd(fn) {
    this.cleanups.push(fn);
    return fn;
  }
  every(ms, fn) {
    const id = setInterval(fn, ms);
    this.onEnd(() => clearInterval(id));
    return id;
  }
  onTheme(fn) {
    this.onEnd(onTheme(fn));
  }
  end() {
    if (this.ended) return;
    this.ended = true;
    for (const w of [...this.windows]) w.destroy();
    for (const fn of this.cleanups) fn();
    running.delete(this);
    tell();
  }
  // Settings that are remembered: app.get("mode", "basic"), app.set({mode: "rpn"})
  get(key, fallback = null) {
    return (config.get("app_" + this.info.id) || {})[key] ?? fallback;
  }
  set(changes) {
    config.set({ ["app_" + this.info.id]: { ...(config.get("app_" + this.info.id) || {}), ...changes } });
  }
}

export function themeMenu() {
  const v = new Var(getTheme().name);
  return themes.map((t) => ({ label: t.title, radio: v, value: t.name, command: () => setTheme(t.name) }));
}

export async function launch(id, file = null, extra = null) {
  const info = typeof id === "string" ? apps.find((a) => a.id === id) : id;
  if (!info) return null;
  if (info.single && !file) {
    const open = [...running].find((a) => a.info.id === info.id);
    if (open?.windows.size) {
      [...open.windows].at(-1).activate();
      return open;
    }
    if (open?.staysOpen) { // it has no window, but it is there
      open.again?.();
      return open;
    }
  }
  const app = new App(info);
  running.add(app);
  try {
    const mod = await info.load();
    await mod.default(app, file, extra);
    if (!app.windows.size && !app.staysOpen) app.end();
  } catch (err) {
    console.error(err);
    app.end();
    alert(`${info.name} could not start.\n\n${err.message}`, { icon: "stop" });
  }
  tell();
  return app;
}

export const appFor = (path) => apps.find((a) => a.opens?.includes(fs.ext(path)));

/** the same, for a file whose name does not settle it: a .gb is a cartridge or a GenBank file */
export async function programFor(path) {
  for (const a of apps) if (a.claims?.[fs.ext(path)] && (await a.claims[fs.ext(path)](path).catch(() => false))) return a;
  return appFor(path);
}

export async function openPath(path) {
  if (fs.stat(path)?.dir) return launch("files", path);
  const app = await programFor(path);
  if (app) return launch(app.id, path);
  return alert(`No program here opens “${fs.base(path)}”.`);
}
