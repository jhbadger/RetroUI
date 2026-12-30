// The desktop: its backdrop and icons, and the bar with the Programs menu.
import * as config from "./config.js";
import * as fs from "./fs.js";
import * as art from "./shell-art.js";
import * as d from "./draw.js";
import { Painter } from "./tkcanvas.js";
import { paint_desktop } from "./appearance.js";
import { getTheme, onTheme } from "./theme.js";
import { Button, clamp, drag, h } from "./ui.js";
import { menuHeight, popup } from "./menus.js";
import { onWindows, startMainMenu, windows, activeWindow } from "./windows.js";
import { apps, iconImage, launch, openPath, running, themeMenu } from "./app.js";
import { alert, confirm } from "./dialogs.js";

const $ = (id) => document.getElementById(id);

const NAMES = {
  trash: { win95: "Recycle Bin", luna: "Recycle Bin", amiga: "Trashcan", nextstep: "Recycler", star: "Wastebasket", geos: "Waste Basket" },
  home: { win95: "My Computer", luna: "My Computer", amiga: "Workbench", win31: "File Manager", warp4: "OS/2 System", beos: "Home", cde: "File Manager", riscos: "!Filer" },
  settings: { system6: "Control Panels", platinum: "Control Panels", tiger: "System Preferences", win31: "Control Panel", win95: "Control Panel",
    luna: "Control Panel", gem: "Control Panel", amiga: "Prefs", beos: "Preferences", nextstep: "Preferences", warp4: "System Setup",
    geos: "Preferences", star: "Desktop Settings", cde: "Style Manager", sunview: "Defaults", riscos: "Configure", palmos: "Prefs", turbovision: "Options" },
};
const themed = (what, fallback) => NAMES[what][getTheme().name] || fallback;
export const trashName = () => themed("trash", "Trash");

// --------------------------------------------------------------------------
// Icons
// --------------------------------------------------------------------------
const isGrey = (c) => {
  const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  return Math.max(...v) - Math.min(...v) < 24;
};
// kind: a drawing from shell-art; image: a picture; label; wrap: a long label takes two lines
export function iconElement({ kind, image, label, title, wrap }) {
  const p = new Painter();
  p.size(32, 32);
  const el = h("div.desk-icon" + (wrap ? ".wraps" : ""), { tabIndex: 0, role: "button", ariaLabel: label, title: title || label }, p.el, h("span", label));
  el.draw = () => {
    const c = getTheme().colors, on = el.classList.contains("on");
    p.size(32, 32);
    p.clear();
    if (image) {
      if (on) p.create_rectangle(0, 0, 32, 32, { fill: c.select });
      p.ctx.imageSmoothingEnabled = true;
      p.ctx.imageSmoothingQuality = "high";
      p.ctx.drawImage(image, on ? 2 : 0, on ? 2 : 0, on ? 28 : 32, on ? 28 : 32);
      return;
    }
    const mono = isGrey(c.accent) && isGrey(c.desktop);
    let pal = { k: "#000000", w: "#ffffff", g: "#9a9a9a", y: mono ? "#ffffff" : "#f2d26b" };
    if (on) pal = mono ? { k: "#ffffff", w: "#000000", g: "#666666", y: "#000000" } : { ...pal, w: c.select, y: c.select, g: c.select_fg };
    d.art(p, 0, 0, art.ART[kind] || art.ART.document, pal, 2);
  };
  el.pick = (on) => {
    el.classList.toggle("on", on);
    el.draw();
  };
  el.draw();
  return el;
}

const programs = new Map(); // Builder programs' icons, by path
export async function programIcon(path) {
  const m = fs.stat(path);
  if (programs.get(path)?.time !== m?.time) {
    let image = iconImage("builder"), name = fs.stem(path), desktop = false;
    try {
      const p = JSON.parse(await fs.text(path));
      name = p.name || name;
      desktop = !!p.desktop;
      if (p.icon) image = await createImageBitmap(await (await fetch(p.icon)).blob());
    } catch {
      // not a program after all: keep the plain icon
    }
    programs.set(path, { time: m?.time, image, name, desktop });
  }
  return programs.get(path);
}

// Click selects, double-click opens (a tap opens on a touch screen), and
// icons can be dragged.  drop(el, x, y) gets the element let go over.
export function iconBehaviour(el, { open, pick, menu, drop }) {
  let touch = false;
  el.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    touch = e.pointerType === "touch";
    pick(el, e);
    const x0 = e.clientX, y0 = e.clientY;
    let ghost = null;
    drag(e, (ev) => {
      if (!drop || (!ghost && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6)) return;
      if (!ghost) {
        const r = el.getBoundingClientRect();
        ghost = el.cloneNode(true);
        ghost.querySelector("canvas").getContext("2d").drawImage(el.querySelector("canvas"), 0, 0);
        Object.assign(ghost.style, { position: "fixed", left: r.left + "px", top: r.top + "px", opacity: 0.6, zIndex: 99999, pointerEvents: "none" });
        document.body.append(ghost);
      }
      ghost.style.transform = `translate(${ev.clientX - x0}px,${ev.clientY - y0}px)`;
    }, (ev) => {
      if (ghost) {
        ghost.remove();
        if (ev.type === "pointerup") drop(document.elementFromPoint(ev.clientX, ev.clientY), ev.clientX - x0, ev.clientY - y0);
      } else if (touch && ev.type === "pointerup") open();
    });
  });
  el.addEventListener("dblclick", () => !touch && open());
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      open();
    }
  });
  el.addEventListener("contextmenu", (e) => {
    pick(el, e);
    menu(e);
  });
}

// --------------------------------------------------------------------------
// The desktop
// --------------------------------------------------------------------------
const CELL_W = 90, CELL_H = 62;
let items = [];

async function desktopItems() {
  const out = [{ key: "home", kind: "disk", label: themed("home", "Disk"), open: () => launch("files", "/"), dropDir: "/Documents" }];
  if (inFolders()) for (const g of groups()) out.push({ key: "group:" + g, kind: "apps", label: g, wrap: true, open: () => openGroup(g) });
  else for (const a of apps.filter(shown)) out.push({ key: a.id, image: iconImage(a.icon), label: a.name, open: () => launch(a.id) });
  for (const m of fs.list("/Programs")) {
    if (fs.ext(m.path) !== ".rbp") continue;
    const p = await programIcon(m.path);
    if (p.desktop) out.push({ key: m.path, image: p.image, label: p.name, open: () => runProgram(m.path), path: m.path });
  }
  out.push({ key: "trash", kind: fs.trashed().length ? "trash_full" : "trash", label: trashName(), open: () => launch("files", "/Trash"), trash: true, corner: true });
  return out;
}
export const runProgram = (path) => import("./apps/program.js").then((m) => m.runFile(path));

// The programs, by category: the submenus of the Programs menu, and the folders on the desktop.
const shown = (a) => !a.hidden && a.id !== "settings";
const groups = () => [...new Set(apps.filter(shown).map((a) => a.group))];
export const groupApps = (g) => apps.filter((a) => a.group === g && shown(a));
const inFolders = () => config.get("icon_folders", true);
function openGroup(g) {
  const open = [...running].find((a) => a.info.id === "group:" + g);
  if (open?.windows.size) return [...open.windows].at(-1).activate();
  return launch({ id: "group:" + g, name: g, icon: "folder", about: "A folder of programs.", load: () => import("./apps/folder.js") }, g);
}

// Icons stand in columns from the top left, with the trash in the far corner,
// until one is dragged: from then on each stays where it is (icon_places).
const cellAt = (col, row) => [6 + col * CELL_W, 8 + row * CELL_H];
const overlap = ([x, y], [u, v]) => Math.abs(x - u) < CELL_W && Math.abs(y - v) < CELL_H;
function gridSize() {
  const box = $("icons"), W = box.clientWidth, H = box.clientHeight;
  return { W, H, rows: Math.max(1, Math.floor((H - 10) / CELL_H)), cols: Math.max(1, Math.floor((W - 6) / CELL_W)) };
}

function layoutIcons() {
  const { W, H, rows } = gridSize(), moved = config.get("icon_places", {});
  const inside = ([x, y]) => [clamp(x, 0, Math.max(0, W - CELL_W)), clamp(y, 0, Math.max(0, H - CELL_H))];
  const taken = [], rest = [];
  for (const it of items) {
    const at = moved[it.key] || (it.corner && [W - CELL_W - 4, H - CELL_H - 4]);
    if (at) taken.push(([it.x, it.y] = inside(at)));
    else rest.push(it);
  }
  let n = 0;
  for (const it of rest) {
    let at;
    do at = inside(cellAt(Math.floor(n / rows), n % rows));
    while (n++ < 500 && taken.some((t) => overlap(t, at)));
    [it.x, it.y] = at;
  }
  for (const it of items) {
    it.el.style.left = it.x + "px";
    it.el.style.top = it.y + "px";
  }
}

let building = 0;
async function rebuildIcons() {
  const turn = ++building, next = await desktopItems();
  if (turn !== building) return;
  items = next;
  const pick = (el) => items.forEach((it) => it.el.pick(it.el === el));
  $("icons").replaceChildren(...items.map((it) => {
    it.el = iconElement(it);
    if (it.trash) it.el.dataset.trash = "1";
    if (it.dropDir) it.el.dataset.dir = it.dropDir;
    iconBehaviour(it.el, {
      open: it.open,
      pick,
      menu: (e) => popup([{ label: "Open", command: it.open },
        it.trash && { label: `Empty ${trashName()}…`, command: emptyTrash, disabled: !fs.trashed().length },
        it.path && { label: "Edit in Builder", command: () => launch("builder", it.path) }, "-",
        ...desktopMenu()], e),
      drop: (target, dx, dy) => {
        // the others stay put (but the trash keeps to its corner until it is dragged itself)
        const still = items.filter((o) => !o.corner).map((o) => [o.key, [o.x, o.y]]);
        config.set({ icon_places: { ...config.get("icon_places", {}), ...Object.fromEntries(still), [it.key]: [it.x + dx, it.y + dy] } });
        layoutIcons();
      },
    });
    return it.el;
  }));
  layoutIcons();
}

export async function emptyTrash() {
  const n = fs.trashed().length;
  if (n && (await confirm(`Delete the ${n} item${n > 1 ? "s" : ""} in the ${trashName()} for good?  This can't be undone.`, { yes: "Delete" }))) await fs.emptyTrash();
}

// Clean Up, as in the Finder: every icon goes to the nearest free place on the grid.
function cleanUp() {
  const { rows, cols } = gridSize(), places = { ...config.get("icon_places", {}) };
  const corner = items.find((it) => it.corner && !places[it.key]);
  let free = [];
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) free.push(cellAt(c, r));
  if (corner) free = free.filter((at) => !overlap(at, [corner.x, corner.y]));
  const far = (it, at) => Math.hypot(it.x - at[0], it.y - at[1]);
  const nearest = (it) => free.reduce((a, b) => (far(it, b) < far(it, a) ? b : a));
  let left = items.filter((it) => it !== corner);
  while (left.length && free.length) { // the icon nearest to a place has first claim to it
    const [it, at] = left.map((i) => [i, nearest(i)]).reduce((a, b) => (far(...b) < far(...a) ? b : a));
    places[it.key] = at;
    free.splice(free.indexOf(at), 1);
    left = left.filter((i) => i !== it);
  }
  config.set({ icon_places: places });
  layoutIcons();
}
// Back to the columns they started in.
function putBack() {
  const places = { ...config.get("icon_places", {}) };
  for (const it of items) delete places[it.key];
  config.set({ icon_places: places });
  layoutIcons();
}
export const desktopMenu = () => [
  { label: "Clean Up Desktop", command: cleanUp },
  { label: "Put Icons Back in Order", command: putBack },
  { label: "Folders by Category", check: inFolders, command: () => {
    config.set({ icon_folders: !inFolders() });
    rebuildIcons();
  } },
];
// The Finder's old Special menu, for windows of icons.
export const specialMenu = () => [...desktopMenu(), "-",
  { label: `Empty ${trashName()}…`, command: emptyTrash, disabled: !fs.trashed().length }];

const backdrop = new Painter($("backdrop"));
function paintBackdrop() {
  const box = $("desktop");
  backdrop.size(box.clientWidth, box.clientHeight).paint((c) => paint_desktop(c, c.w, c.h, getTheme()));
}

// --------------------------------------------------------------------------
// The bar and the Programs menu
// --------------------------------------------------------------------------
export function programsMenu(desktop = true) {
  const entry = (a) => ({ label: a.name, command: () => launch(a.id) });
  const mine = fs.list("/Programs").filter((m) => fs.ext(m.path) === ".rbp");
  return [
    ...groups().map((g) => ({ label: g, menu: groupApps(g).map(entry) })),
    mine.length && { label: "My Programs", menu: mine.map((m) => ({ label: fs.stem(m.path), command: () => runProgram(m.path) })) },
    "-",
    { label: "Files", command: () => launch("files", "/") },
    { label: "Documents", command: () => launch("files", "/Documents") },
    { label: trashName(), command: () => launch("files", "/Trash") },
    "-",
    ...(desktop ? [...desktopMenu(), "-"] : []),
    { label: "Theme", menu: themeMenu },
    { label: themed("settings", "Settings"), command: () => launch("settings") },
    "-",
    installer && { label: "Install RetroUI…", command: install },
    { label: "Full Screen", check: () => !!document.fullscreenElement, command: fullScreen },
    { label: "About RetroUI…", command: aboutRetro },
  ];
}
const fullScreen = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.());
const aboutRetro = () => alert("RetroUI Desktop\n\nA desktop of small programs in the look of 20 classic systems.  This is the JavaScript edition: it works without a network, and keeps your files in this browser on this device.  Use “Save a Copy to This Device” in Files to take them elsewhere.");

let installer = null;
addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installer = e;
});
async function install() {
  installer.prompt();
  await installer.userChoice;
  installer = null;
}

let bar;
function buildBar() {
  const start = Button("Programs", null, { minWidth: 90 });
  // the menu opens upwards from the button, on press like any other menu
  const open = () => {
    const r = start.getBoundingClientRect(), menu = programsMenu();
    start.selected = true;
    popup(menu, r.left, r.top - menuHeight(menu), { bar: { titleAt: () => null, setActive: () => (start.selected = false) } });
  };
  start.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    open();
  }, true);
  start.command = open;
  const tasks = h("div.tasks"), clock = h("div.clock");
  $("bar").replaceChildren(start, tasks, clock);
  const tick = () => (clock.textContent = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
  tick();
  setInterval(tick, 5000);
  bar = { tasks, sig: "" };
}

function syncTasks() {
  const show = windows.filter((w) => w.kind === "document" && !w.modal && !w.owner).sort((a, b) => (a.n ??= ++count) - (b.n ??= ++count));
  const front = activeWindow(), sig = JSON.stringify(show.map((w) => [w.n, w.title, w === front || front?.owner === w, w.hidden])) + getTheme().name + innerWidth;
  if (sig === bar.sig) return;
  bar.sig = sig;
  const f = getTheme().font("ui"), room = Math.min(150, Math.max(44, Math.floor((bar.tasks.clientWidth - 4) / Math.max(1, show.length)) - 3));
  bar.tasks.replaceChildren(...show.map((w) => {
    const on = !w.hidden && (w === front || front?.owner === w);
    return Button(d.ellipsize(w.title, f, room - 24), () => (on ? w.hide() : w.activate()), { width: room, selected: on, tip: w.title });
  }));
}
let count = 0;

export function start() {
  paintBackdrop();
  buildBar();
  rebuildIcons();
  startMainMenu();
  onWindows(syncTasks);
  syncTasks();
  onTheme(() => {
    paintBackdrop();
    rebuildIcons();
    syncTasks();
  });
  fs.onFiles(rebuildIcons);
  addEventListener("resize", () => {
    paintBackdrop();
    layoutIcons();
    syncTasks();
  });
  $("icons").addEventListener("pointerdown", (e) => {
    if (e.target === $("icons")) items.forEach((it) => it.el.pick(false));
  });
  $("icons").addEventListener("contextmenu", (e) => {
    if (e.target === $("icons")) popup([...desktopMenu(), "-", ...programsMenu(false)], e);
    e.preventDefault();
  });
  // files dragged in from the computer
  addEventListener("dragover", (e) => e.preventDefault());
  addEventListener("drop", async (e) => {
    e.preventDefault();
    const files = [...(e.dataTransfer?.files || [])];
    if (!files.length) return;
    const onto = e.target.closest?.("[data-dir]")?.dataset.dir, dir = onto || "/Documents", paths = [];
    for (const f of files) {
      const gameboy = !onto && /\.(gbc?|sav)$/i.test(f.name) && (await import("./apps/gbemu/disk.js")); // (these have a folder of their own)
      paths.push(gameboy && (await gameboy.belongs(f)) ? await gameboy.bring(f) : (await fs.bringIn([f], dir))[0]);
    }
    if (paths.length === 1 && fs.ext(paths[0]) !== ".sav") openPath(paths[0]);
    else if (paths.every((p) => fs.dirname(p) === fs.dirname(paths[0]))) launch("files", fs.dirname(paths[0]));
    else launch("files", dir);
  });
}
