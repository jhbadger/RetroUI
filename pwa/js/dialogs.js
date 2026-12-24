// Modal dialogs.  Each returns a promise for the answer (null when cancelled).
import * as fs from "./fs.js";
import * as config from "./config.js";
import { Button, Check, Field, Icon, Label, List, Radio, Slider, Var, col, h, painted, row, spring } from "./ui.js";
import { Combo, popup } from "./menus.js";
import { Win, activeWindow } from "./windows.js";
import { getTheme } from "./theme.js";
import { make_font } from "./tkcanvas.js";

// Show `content` with a row of buttons; resolves to the label pressed.
// `check(label)` may return false (or a promise of it) to keep the dialog open.
export function dialog(content, { title = "", buttons = ["OK"], ok = buttons.length - 1, cancel = buttons.length > 1 ? 0 : -1,
  owner = activeWindow(), focus = null, check = null, kind = "dialog", extra = null } = {}) {
  return new Promise((resolve) => {
    const finish = async (label) => {
      if (check && (await check(label)) === false) return;
      win.destroy();
      resolve(label);
    };
    const bs = buttons.map((b, i) => Button(b, () => finish(b), { isDefault: i === ok, minWidth: 70 }));
    const win = new Win({ title, kind, modal: true, owner, resizable: false, pad: 14, onclose: () => finish(cancel >= 0 ? buttons[cancel] : null), closable: cancel >= 0 },
      col(content, h("div.row.buttons", extra, spring(), ...bs)));
    win.onkey = (e) => {
      if (e.key === "Enter" && !(e.target.tagName === "TEXTAREA")) {
        e.preventDefault();
        bs[ok]?.flash();
      } else if (e.key === "Escape" && cancel >= 0) {
        e.preventDefault();
        bs[cancel].flash();
      }
    };
    const f = focus || content.querySelector?.("input, textarea");
    if (f) {
      f.focus();
      f.select?.();
    }
  });
}

export const alert = (message, { icon = "note", buttons = ["OK"], ...opts } = {}) =>
  dialog(h("div.row.alert", icon && Icon(icon), Label(String(message), { className: "message" })), { buttons, ...opts });

export const confirm = async (message, { yes = "OK", no = "Cancel", icon = "caution", ...opts } = {}) =>
  (await alert(message, { icon, buttons: [no, yes], ...opts })) === yes;

export async function askString(prompt, { initial = "", ...opts } = {}) {
  const f = Field(initial, { size: 36 });
  const got = await dialog(col(Label(prompt, { className: "message" }), f), { buttons: ["Cancel", "OK"], focus: f, ...opts });
  return got === "OK" ? f.value : null;
}

// Rows of [label, key, value, kind]: kind is "text" (default), "number",
// "check", "area", "color", "font", a list of choices, or {slider: [min, max]}.
// `more` adds buttons that also accept the form; `pressed` in the answer names it.
export async function askForm(title, rows, { more = [], ...opts } = {}) {
  const get = {}, parts = {};
  const grid = h("div.form" + (rows.length > 9 ? ".long" : ""));
  for (const [label, key, value, kind] of rows) {
    let el;
    if (kind === "check") {
      el = Check(label, !!value);
      get[key] = () => el.checked;
      parts[key] = el;
      grid.append(h("span"), el);
      continue;
    }
    if (Array.isArray(kind)) {
      const names = kind.map((k) => (Array.isArray(k) ? k[1] : k)), vals = kind.map((k) => (Array.isArray(k) ? k[0] : k));
      el = Combo(names, vals.indexOf(value));
      get[key] = () => vals[el.index];
    } else if (kind === "color") {
      el = ColorWell(value || "", null, true);
      get[key] = () => el.value;
    } else if (kind === "font") {
      const f = Field(value ?? "", { size: 16 });
      el = row(f, Button("Choose…", async () => {
        const on = (k) => !!parts[k]?.checked, got = await askFont({ family: f.value || getTheme().font("ui").families[0], size: +parts.size?.value || 12, bold: on("bold"), italic: on("italic") });
        if (!got) return;
        f.value = got.family;
        if (parts.size) parts.size.value = got.size;
        for (const k of ["bold", "italic"]) if (parts[k]) parts[k].checked = got[k];
      }));
      get[key] = () => f.value.trim();
    } else if (kind === "area") {
      el = h("textarea.field", { rows: 5, cols: 36, value: value ?? "" });
      get[key] = () => el.value;
    } else if (kind?.slider) {
      el = h("div.slider-box", Slider({ min: kind.slider[0], max: kind.slider[1], value }));
      get[key] = () => el.firstChild.value;
    } else {
      el = Field(value ?? "", { size: kind === "number" ? 8 : 28 });
      get[key] = kind === "number" ? () => (Number.isFinite(+el.value) ? +el.value : value) : () => el.value;
    }
    parts[key] = el;
    grid.append(Label(label), el);
  }
  const values = () => Object.fromEntries(Object.entries(get).map(([k, f]) => [k, f()]));
  const got = await dialog(grid, { title, buttons: [...more, "Cancel", "OK"], cancel: more.length, kind: "document", ...opts,
    check: opts.check && ((b) => (b && b !== "Cancel" ? opts.check(values()) : true)) });
  return got && got !== "Cancel" ? { ...values(), ...(more.length && { pressed: got }) } : null;
}

// --------------------------------------------------------------------------
// Files
// --------------------------------------------------------------------------
function browser(start, exts, onpick, onopen) {
  let dir = fs.stat(start)?.dir ? start : "/Documents";
  const where = h("div.label.where");
  const list = List([], {
    render: (m) => h("span", m.up ? "↑ Up" : m.dir ? "▸ " + fs.base(m.path) : "\u2003" + fs.base(m.path)),
    onselect: (m) => onpick(m.dir || m.up ? null : m.path),
    onopen: (m) => (m.up ? go(fs.dirname(dir)) : m.dir ? go(m.path) : onopen(m.path)),
  });
  list.classList.add("file-list");
  const go = (d) => {
    dir = d;
    where.textContent = d === "/" ? "Disk" : "Disk" + d.replaceAll("/", " ▸ ");
    const all = fs.list(d).filter((m) => m.dir || !exts?.length || exts.includes(fs.ext(m.path)));
    list.setItems([...(d === "/" ? [] : [{ up: true }]), ...all]);
    onpick(null);
  };
  go(dir);
  return { el: col(where, list), go, get dir() { return dir; }, list };
}

const lastDir = (d) => config.get("last_dir_" + d, null);

export function openFile({ title = "Open", exts = null, dir = "/Documents", owner = activeWindow() } = {}) {
  return new Promise((resolve) => {
    let picked = null;
    const done = (p) => {
      if (p) config.set({ ["last_dir_" + dir]: fs.dirname(p) });
      win.destroy();
      resolve(p);
    };
    const open = Button("Open", () => {
      const it = b.list.item;
      if (picked) done(picked);
      else if (it) it.up ? b.go(fs.dirname(b.dir)) : b.go(it.path);
    }, { isDefault: true, minWidth: 80 });
    const b = browser(fs.exists(lastDir(dir)) ? lastDir(dir) : dir, exts, (p) => (picked = p), done);
    const win = new Win({ title, modal: true, owner, resizable: false, pad: 12, onclose: () => (resolve(null), true) },
      col(b.el, h("div.row.buttons",
        Button("From This Device…", async () => {
          const files = await fs.pickFromDevice({ accept: exts ? exts.join(",") : "" });
          if (files.length) done((await fs.bringIn(files.slice(0, 1), b.dir === "/" ? dir : b.dir))[0]);
        }), spring(), Button("Cancel", () => done(null), { minWidth: 80 }), open)));
    win.onkey = (e) => {
      if (e.key === "Escape") done(null);
      else if (e.key === "Enter") open.flash();
    };
    b.list.list.focus();
  });
}

export function saveFile({ title = "Save As", initial = "Untitled.txt", dir = "/Documents", owner = activeWindow(), exts = null } = {}) {
  return new Promise((resolve) => {
    if (initial.startsWith("/")) [dir, initial] = [fs.dirname(initial), fs.base(initial)];
    const want = fs.ext(initial);
    const name = Field(initial, { size: 32 });
    const b = browser(dir, exts || (want ? [want] : null), (p) => p && (name.value = fs.base(p)), () => save());
    const save = async () => {
      let n = name.value.trim().replaceAll("/", "-");
      if (!n) return;
      if (!fs.ext(n)) n += want;
      const path = fs.join(b.dir, n);
      if (fs.exists(path) && !(await confirm(`“${n}” is already there. Replace it?`, { yes: "Replace" }))) return;
      win.destroy();
      resolve(path);
    };
    const ok = Button("Save", save, { isDefault: true, minWidth: 80 });
    const win = new Win({ title, modal: true, owner, resizable: false, pad: 12, onclose: () => (resolve(null), true) },
      col(b.el, row(Label("Name:"), name), h("div.row.buttons",
        Button("New Folder…", async () => {
          const n = await askString("Name of the new folder:", { initial: "New Folder" });
          if (n) {
            const p = fs.unused(fs.join(b.dir, n.replaceAll("/", "-")));
            await fs.mkdir(p);
            b.go(p);
          }
        }), spring(), Button("Cancel", () => win.close(), { minWidth: 80 }), ok)));
    win.onkey = (e) => {
      if (e.key === "Escape") win.close();
      else if (e.key === "Enter") ok.flash();
    };
    name.focus();
    name.setSelectionRange(0, fs.stem(initial).length);
  });
}

// "Save changes first?"  True to go ahead, false to stay.  save() returns false if cancelled.
export async function saveFirst(name, save) {
  const a = await alert(`Save changes to “${name}” first?`, { icon: "caution", buttons: ["Don't Save", "Cancel", "Save"], ok: 2, cancel: 1 });
  if (a === "Save") return (await save()) !== false;
  return a === "Don't Save";
}

// --------------------------------------------------------------------------
// Colours and fonts
// --------------------------------------------------------------------------
export const BASIC_COLORS = ["#000000", "#404040", "#808080", "#c0c0c0", "#ffffff", "#800000", "#ff0000", "#ff8080",
  "#804000", "#ff8000", "#ffc080", "#808000", "#ffff00", "#ffff99", "#008000", "#00c000", "#99ff99", "#008080",
  "#00ffff", "#a0ffff", "#000080", "#0000ff", "#80a0ff", "#400080", "#8000ff", "#c0a0ff", "#800080", "#ff00ff", "#ffa0ff", "#c06080", "#5a3a1a", "#e8d0b0"];

export async function askColor(initial = "#000000", { title = "Colour", ...opts } = {}) {
  let c = /^#[0-9a-f]{6}$/i.test(initial) ? initial : "#000000";
  const sample = h("div.swatch.big"), hex = Field(c, { size: 9 });
  const any = h("input", { type: "color", value: c, title: "Mix a colour" });
  const set = (v) => {
    c = v;
    sample.style.background = any.value = hex.value = v;
  };
  any.oninput = () => set(any.value);
  hex.oninput = () => /^#[0-9a-f]{6}$/i.test(hex.value) && ((c = hex.value), (sample.style.background = any.value = c));
  const chips = [...BASIC_COLORS, ...config.get("custom_colors", [])];
  set(c);
  const got = await dialog(col(h("div.swatches", chips.map((v) => h("button.swatch", { style: { background: v }, title: v, onclick: () => set(v) }))),
    row(sample, hex, any)), { title, buttons: ["Cancel", "OK"], focus: hex, ...opts });
  if (got !== "OK") return null;
  if (!chips.includes(c)) config.set({ custom_colors: [c, ...config.get("custom_colors", [])].slice(0, 8) });
  return c;
}

// A small square of colour that opens the colour dialog.  allowNone adds "no colour".
export function ColorWell(value, onchange, allowNone = false) {
  const el = h("button.swatch.well", { title: "Choose a colour", onclick: async (e) => {
    const go = async () => {
      const c = await askColor(el.value || "#ffffff");
      if (c) put(c);
    };
    if (allowNone && el.value) popup([{ label: "Choose…", command: go }, { label: "None", command: () => put("") }], e);
    else go();
  } });
  const put = (v) => {
    el.value = v;
    onchange?.(v);
  };
  let val = "";
  Object.defineProperty(el, "value", { get: () => val, set(v) {
    val = v;
    el.style.background = v || "repeating-linear-gradient(45deg,#fff 0 3px,#bbb 3px 6px)";
  } });
  el.value = value;
  return el;
}

export const FAMILIES = ["Helvetica", "Arial", "Verdana", "Tahoma", "Trebuchet MS", "Geneva", "Lucida Grande", "Times New Roman", "Times", "Georgia",
  "Palatino", "Garamond", "Bookman Old Style", "Courier New", "Monaco", "Menlo", "Consolas", "Comic Sans MS", "Impact", "Chicago", "Charcoal", "Papyrus"];
export function installedFamilies() {
  const g = document.createElement("canvas").getContext("2d"), probe = "mmmmmwwwllliii@#";
  const width = (f) => ((g.font = `40px ${f}`), g.measureText(probe).width);
  const mono = width("monospace"), serif = width("serif");
  return FAMILIES.filter((f) => width(`"${f}", monospace`) !== mono || width(`"${f}", serif`) !== serif);
}

export async function askFont(spec = {}, { title = "Font", ...opts } = {}) {
  const f = { family: "Helvetica", size: 14, bold: false, italic: false, ...spec };
  const sample = h("div.font-sample", "The quick brown fox jumps over the lazy dog. 0123456789");
  const show = () => (sample.style.font = `${f.italic ? "italic " : ""}${f.bold ? "bold " : ""}${f.size}px "${f.family}"`);
  const fams = installedFamilies();
  const list = List(fams, { onselect: (v) => ((f.family = v), show()) });
  list.classList.add("font-list");
  const size = Field(f.size, { size: 4, oninput: () => +size.value > 3 && ((f.size = +size.value), show()) });
  list.select(fams.indexOf(f.family), false);
  show();
  const got = await dialog(col(row(list, col(row(Label("Size:"), size), Check("Bold", f.bold, (v) => ((f.bold = v), show())),
    Check("Italic", f.italic, (v) => ((f.italic = v), show())))), sample), { title, buttons: ["Cancel", "OK"], ...opts });
  return got === "OK" ? f : null;
}

export function about(name, text, icon = null) {
  const big = icon && painted("div.icon", { measure: (me) => ((me.style.width = me.style.height = "64px")),
    paint: (c) => c.create_image(0, 0, { image: icon, w: 64, h: 64 }) });
  const font = getTheme().font("title");
  return dialog(h("div.row.alert", big, col(Label(name, { style: { font: make_font(font.families, Math.round(font.px * 1.4), "bold").css } }),
    Label(text, { className: "message" }))));
}

export { Radio, Var };
