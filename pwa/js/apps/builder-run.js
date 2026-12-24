// Running a Builder program: its windows, and the objects its code uses.
import { Button, Check, Field, Group, List, Progress, Radio, Slider, TextArea, Var, clamp, h, painted, tooltip } from "../ui.js";
import { Combo } from "../menus.js";
import { Win } from "../windows.js";
import { getTheme, onTheme } from "../theme.js";
import { make_font, dpr } from "../tkcanvas.js";
import { Runtime, explain, show } from "../script.js";
import * as dialogs from "../dialogs.js";
import * as fs from "../fs.js";
import { beep, melody } from "../sound.js";
import * as d from "../draw.js";
import { FOCUSABLE, cleanMenu, menuHasKids, refOf, splitItems } from "./builder-model.js";

export const CURSORS = { default: "", hand: "pointer", cross: "crosshair", text: "text", wait: "wait", help: "help" };
export const validColor = (s) => s === "" || CSS.supports("color", s);

// ---------------------------------------------------------------- the canvas
function DrawBox() {
  const cv = h("canvas"), el = h("div.b-canvas", cv);
  let w = 0, ht = 0;
  const c = cv.getContext("2d");
  el.fit = (nw, nh) => {
    nw = Math.max(1, nw - 2);
    nh = Math.max(1, nh - 2);
    if (nw === w && nh === ht) return;
    const old = w ? cv.cloneNode() : null, k = dpr();
    old?.getContext("2d").drawImage(cv, 0, 0);
    [w, ht] = [nw, nh];
    cv.width = Math.round(w * k);
    cv.height = Math.round(ht * k);
    c.setTransform(1, 0, 0, 1, 0, 0);
    if (old) c.drawImage(old, 0, 0);
    c.setTransform(k, 0, 0, k, 0, 0);
  };
  const paint = (color, fill, width) => {
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (color) {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke();
    }
  };
  el.api = {
    line(x1, y1, x2, y2, color = "black", width = 1) {
      c.beginPath();
      c.lineCap = "round";
      c.moveTo(x1 + 0.5, y1 + 0.5);
      c.lineTo(x2 + 0.5, y2 + 0.5);
      paint(color, "", width);
    },
    rect(x1, y1, x2, y2, color = "black", fill = "", width = 1) {
      c.beginPath();
      c.rect(Math.min(x1, x2) + 0.5, Math.min(y1, y2) + 0.5, Math.abs(x2 - x1), Math.abs(y2 - y1));
      paint(color, fill, width);
    },
    oval(x1, y1, x2, y2, color = "black", fill = "", width = 1) {
      c.beginPath();
      c.ellipse((x1 + x2) / 2, (y1 + y2) / 2, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 2, 0, 0, 7);
      paint(color, fill, width);
    },
    circle(x, y, r, color = "black", fill = "", width = 1) {
      this.oval(x - r, y - r, x + r, y + r, color, fill, width);
    },
    polygon(points, color = "black", fill = "", width = 1) {
      const p = points.flat();
      c.beginPath();
      for (let i = 0; i + 1 < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
      c.closePath();
      paint(color, fill, width);
    },
    write(x, y, s, color = "black", size = 0, bold = false, anchor = "nw") {
      const f = getTheme().font("ui");
      c.font = make_font(f.families, size || f.px, bold ? "bold" : f.weight, f.slant).css;
      c.fillStyle = color || "black";
      c.textAlign = /w/.test(anchor) ? "left" : /e/.test(anchor) ? "right" : "center";
      c.textBaseline = /n/.test(anchor) ? "top" : /s/.test(anchor) ? "bottom" : "middle";
      const lh = (size || f.px) * 1.25;
      String(s).split("\n").forEach((t, i) => c.fillText(t, x, y + i * lh));
    },
    pset(x, y, color = "black") {
      c.fillStyle = color;
      c.fillRect(Math.floor(x), Math.floor(y), 1, 1);
    },
    clear() {
      c.clearRect(0, 0, w, ht);
    },
  };
  return el;
}

// ------------------------------------------------- one control, as an element
// The same elements are used while designing; `design` keeps them still.
export function makeWidget(c, { design = false, group = null, on = {} } = {}) {
  const items = () => splitItems(c.items);
  switch (c.kind) {
    case "Label": return h("div.b-label", c.text);
    case "Button": return Button(c.text, null, { isDefault: c.default });
    case "TextBox": {
      const f = Field(c.text, { readOnly: c.locked, type: c.password ? "password" : "text", autocomplete: "off" });
      if (c.maxlength) f.maxLength = c.maxlength;
      return f;
    }
    case "TextArea": return TextArea(c.text, { wrap: c.wrap });
    case "CheckBox": return Check(c.text, c.checked, () => on.click?.());
    case "RadioButton": return Radio(c.text, group || new Var(c.checked ? c : null), c, () => on.click?.());
    case "ListBox": return List(items(), { onselect: () => on.select?.(), onopen: () => on.doubleClick?.() });
    case "ComboBox": {
      const b = Combo(items(), c.index, () => on.select?.());
      b.index = c.index;
      return b;
    }
    case "Slider": return Slider({ min: c.minimum, max: Math.max(c.minimum, c.maximum), value: clamp(c.value, c.minimum, Math.max(c.minimum, c.maximum)), orient: c.vertical ? "vertical" : "horizontal", page: Math.max(1, Math.round((c.maximum - c.minimum) / 10)), onchange: () => on.change?.() });
    case "Image": {
      const im = h("img", { draggable: false, alt: "" }), el = h("div.b-image", im);
      Object.defineProperty(el, "picture", { get: () => c.picture, set(v) {
        c.picture = v || "";
        im.hidden = !v;
        im.src = v || "";
        el.dataset.empty = design && !v ? "(picture)" : "";
      } });
      el.picture = c.picture;
      return el;
    }
    case "Canvas": {
      const el = DrawBox();
      if (design) el.dataset.empty = "(canvas)";
      return el;
    }
    case "GroupBox": return Group(c.text);
    case "ProgressBar": return Progress({ value: c.value, max: Math.max(1, c.maximum) });
    default: return painted("div.b-timer", { paint: (p, w, ht) => {
      const t = getTheme().colors;
      d.fill(p, 0, 0, w - 1, ht - 1, t.face);
      d.bevel(p, 0, 0, w - 1, ht - 1, t.light, t.shade);
      d.frame(p, 0, 0, w - 1, ht - 1, t.border);
      d.disc(p, 5, (ht >> 1) - 7, 18, (ht >> 1) + 6, t.field, t.fg);
      d.vline(p, 11, (ht >> 1) - 5, ht >> 1, t.fg);
      d.hline(p, 11, 15, ht >> 1, t.fg);
      d.text(p, 23, ht >> 1, "Timer", getTheme().font("small"), t.fg, "w");
    } });
  }
}

// Size and dress a control's element from its properties.
export function styleWidget(el, c) {
  const { w, h: ht, kind } = c, s = el.style;
  if (kind === "Button") Object.assign(el, { width: w, height: ht });
  else if (kind === "ComboBox") el.width = w;
  else if (kind === "CheckBox" || kind === "RadioButton") s.maxWidth = w + "px";
  else if (kind === "Slider") c.vertical ? (s.height = ht + "px") : (s.width = w + "px");
  else {
    s.width = w + "px";
    s.height = kind === "ProgressBar" ? Math.min(ht, 40) + "px" : ht + "px";
  }
  if (kind === "Canvas") el.fit(w, ht);
  if (kind === "Image") el.classList.toggle("stretch", !!c.stretch);
  if (kind === "Label") {
    s.justifyContent = { w: "flex-start", center: "center", e: "flex-end" }[c.anchor] || "";
    s.textAlign = { w: "left", center: "center", e: "right" }[c.anchor] || "";
  }
  if ("back" in c) (kind === "GroupBox" ? el.body.style : s).backgroundColor = c.back || "";
  if ("fore" in c) s.color = c.fore || "";
  if ("fontsize" in c) {
    const f = getTheme().font(kind === "Label" ? c.font : "text"), plain = !c.fontsize && !c.bold && !c.italic;
    const css = plain && kind !== "Label" ? "" : make_font(f.families, c.fontsize || f.px, c.bold ? "bold" : f.weight, c.italic ? "italic" : f.slant).css;
    (el.text instanceof Element ? el.text : el.list || el).style.font = css;
  }
  s.cursor = CURSORS[c.pointer] ?? "";
}
export const boxFor = (c, el) => h("div.b-ctl.b-" + c.kind, { style: { left: c.x + "px", top: c.y + "px", width: c.w + "px", height: c.h + "px" } }, el);

const number = (s) => {
  const t = String(s).trim();
  return t === "" ? 0 : Number.isNaN(+t) ? s : +t;
};

// An array whose changes show at once in the list it came from.
function liveItems(get, set) {
  return new Proxy([...get()], {
    set(t, k, v) {
      t[k] = v;
      set(t.map((x) => String(x ?? "")));
      return true;
    },
    deleteProperty(t, k) {
      delete t[k];
      set([...t].filter((x) => x !== undefined));
      return true;
    },
  });
}

class Control {
  constructor(c, el, box) {
    this.c = c;
    this.el = el;
    this.box = box;
    this.on = true;
  }
  #place() {
    const { c, box } = this;
    Object.assign(box.style, { left: c.x + "px", top: c.y + "px", width: c.w + "px", height: c.h + "px" });
    styleWidget(this.el, c);
  }
  #style(k, v) {
    if (!(k in this.c)) throw new TypeError(`${refOf(this.c)} (a ${this.c.kind}) has no “${k}”.`);
    this.c[k] = v;
    this.#place();
  }
  get describe() {
    return `${refOf(this.c)} (${this.c.kind})`;
  }
  get kind() {
    return this.c.kind;
  }
  get name() {
    return this.c.name;
  }
  get slot() {
    return this.c.slot;
  }
  get widget() {
    return this.el;
  }
  get inner() {
    return this.kind === "TextArea" ? this.el.text : this.kind === "ListBox" ? this.el.list : this.el;
  }
  get text() {
    const { el, kind } = this;
    if (kind === "TextArea") return el.text.value;
    if (kind === "TextBox") return el.value;
    if (kind === "ListBox") return el.item ?? "";
    if (kind === "Label") return el.textContent;
    return el.text ?? "";
  }
  set text(v) {
    v = String(v ?? "");
    const { el, kind } = this;
    if (kind === "TextArea") el.text.value = v;
    else if (kind === "TextBox") el.value = v;
    else if (kind === "ListBox" || kind === "ComboBox") this.index = el.items.indexOf(v);
    else if (kind === "Label") el.textContent = v;
    else if ("text" in this.c) {
      this.c.text = v;
      el.text = v;
    } else throw new TypeError(`${this.describe} has no text.`);
  }
  get value() {
    const { el, kind } = this;
    if (kind === "CheckBox" || kind === "RadioButton") return this.checked;
    if (kind === "ProgressBar" || kind === "Slider") return el.value;
    if (kind === "ListBox" || kind === "ComboBox") return this.text;
    return number(this.text);
  }
  set value(v) {
    const { el, kind } = this;
    if (kind === "CheckBox" || kind === "RadioButton") this.checked = v;
    else if (kind === "ProgressBar") el.value = clamp(+v || 0, 0, el.max);
    else if (kind === "Slider") el.value = Math.round(+v || 0);
    else this.text = v;
  }
  get checked() {
    return !!this.el.checked;
  }
  set checked(on) {
    if (this.kind === "RadioButton") {
      if (on) this.el.variable.value = this.c;
      else if (this.checked) this.el.variable.value = null;
    } else this.el.checked = !!on;
  }
  get maximum() {
    return this.el.max;
  }
  set maximum(v) {
    this.el.max = +v;
  }
  get minimum() {
    return this.el.min;
  }
  set minimum(v) {
    this.el.min = +v;
  }
  get items() {
    const { el } = this;
    return liveItems(() => el.items, (v) => (el.setItems ? el.setItems(v, true) : (el.items = v)));
  }
  set items(v) {
    v = [...v].map(String);
    this.el.setItems ? this.el.setItems(v) : (this.el.items = v);
  }
  get index() {
    return this.el.index;
  }
  set index(i) {
    this.el.index = i >= 0 && i < this.el.items.length ? i : -1;
  }
  get password() {
    return this.el.type === "password";
  }
  set password(on) {
    this.el.type = on ? "password" : "text";
  }
  get locked() {
    return this.el.readOnly;
  }
  set locked(on) {
    this.el.readOnly = !!on;
  }
  get maxlength() {
    return Math.max(0, this.el.maxLength);
  }
  set maxlength(n) {
    n > 0 ? (this.el.maxLength = n) : this.el.removeAttribute("maxlength");
  }
  get picture() {
    return this.el.picture;
  }
  set picture(v) {
    if (typeof v === "string" && v.startsWith("/")) fs.blob(v).then((b) => (this.el.picture = URL.createObjectURL(b)), () => {});
    else this.el.picture = v instanceof Blob ? URL.createObjectURL(v) : v;
  }
  get stretch() {
    return !!this.c.stretch;
  }
  set stretch(on) {
    this.#style("stretch", !!on);
  }
  get tip() {
    return this.c.tip || "";
  }
  set tip(s) {
    this.c.tip = String(s);
  }
  get enabled() {
    return this.on;
  }
  set enabled(on) {
    this.on = !!on;
    if (["Button", "CheckBox", "RadioButton", "ComboBox"].includes(this.kind)) this.el.disabled = !on;
    else if (this.kind === "TextBox" || this.kind === "TextArea") this.inner.disabled = !on;
    this.box.classList.toggle("off", !on);
  }
  get visible() {
    return !this.box.hidden;
  }
  set visible(on) {
    this.box.hidden = !on;
  }
  move(x, y, w = this.c.w, ht = this.c.h) {
    Object.assign(this.c, { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(ht) });
    this.#place();
  }
  focus() {
    this.inner.focus({ preventScroll: true });
  }
  restyle() {
    this.#place();
  }
  style(k, v) {
    this.#style(k, v);
  }
}
for (const [name, k] of [["left", "x"], ["top", "y"], ["width", "w"], ["height", "h"]]) {
  Object.defineProperty(Control.prototype, name, { get() {
    return this.c[k];
  }, set(v) {
    this.style(k, Math.round(+v || 0));
  } });
}
for (const k of ["back", "fore", "fontsize", "bold", "italic", "pointer"]) {
  Object.defineProperty(Control.prototype, k, { get() {
    return this.c[k];
  }, set(v) {
    if ((k === "back" || k === "fore") && !validColor(String(v))) throw new TypeError(`“${v}” isn't a colour.`);
    this.style(k, v);
  } });
}

// Properties only some kinds have; asking the others for them is a mistake.
const ONLY = { checked: ["CheckBox", "RadioButton"], maximum: ["Slider", "ProgressBar"], minimum: ["Slider"], items: ["ListBox", "ComboBox"], index: ["ListBox", "ComboBox"],
  password: ["TextBox"], locked: ["TextBox"], maxlength: ["TextBox"], picture: ["Image"], stretch: ["Image"] };
// What the code sees: a spelling mistake says so instead of doing nothing.
const face = (o, what) => new Proxy(o, {
  has: (t, k) => k in t || k in (t.el?.api || {}),
  get(t, k) {
    const no = ONLY[k] && t.c && !ONLY[k].includes(t.c.kind);
    const v = !no && k in t ? t[k] : t.el?.api?.[k];
    if (v === undefined && !(k in t && !no)) {
      if (typeof k === "symbol" || ["then", "toJSON", "constructor"].includes(k)) return undefined;
      throw new TypeError(`${what} has no “${k}”.`);
    }
    return typeof v === "function" ? v.bind(k in t ? t : t.el.api) : v;
  },
  set(t, k, v) {
    if (!(k in t) || (ONLY[k] && t.c && !ONLY[k].includes(t.c.kind))) throw new TypeError(`${what} has no “${String(k)}”.`);
    t[k] = v;
    return true;
  },
});

class Timer {
  constructor(rt, c, fire) {
    Object.assign(this, { rt, ms: c.interval, fire, id: null, describe: `${c.name} (Timer)` });
    this.want = c.enabled;
  }
  get interval() {
    return this.ms;
  }
  set interval(v) {
    this.ms = Math.max(1, +v || 1);
    if (this.id !== null) {
      this.enabled = false;
      this.enabled = true;
    }
  }
  get enabled() {
    return this.id !== null;
  }
  set enabled(on) {
    if (this.id !== null) this.rt.cancel(this.id);
    this.id = on ? this.rt.after(this.ms, this.fire, true) : null;
  }
}

class MenuItem {
  constructor(m, bar) {
    this.m = m;
    this.bar = bar;
    this.describe = `${m.name} (menu)`;
  }
  get caption() {
    return this.m.caption;
  }
  set caption(s) {
    this.m.caption = String(s);
    this.bar()?.el.update();
  }
  get enabled() {
    return this.m.enabled;
  }
  set enabled(on) {
    this.m.enabled = !!on;
  }
  get checked() {
    return this.m.checked;
  }
  set checked(on) {
    if (!this.m.checkable) throw new TypeError("This menu entry can't be ticked: turn on Checkable in the Menu Editor.");
    this.m.checked = !!on;
  }
}

// Menu entries for the window code, from a form's list of menu items.
export function menusOf(items, choose) {
  const make = (i, level) => {
    const out = [];
    for (; i < items.length && items[i].level >= level; i++) {
      const m = items[i];
      if (m.level > level) continue;
      if (m.caption === "-" && level) out.push("-");
      else if (menuHasKids(items, i)) {
        const at = i + 1;
        out.push({ label: m.caption, menu: () => make(at, level + 1), disabled: !m.enabled });
      } else out.push({ label: m.caption, accel: m.shortcut || undefined, disabled: !m.enabled, check: m.checkable ? () => m.checked : undefined, command: () => {
        if (m.checkable) m.checked = !m.checked;
        choose(m);
      } });
    }
    return out;
  };
  // the title is read afresh each time, as code can change it
  return items.map((m, i) => [m, i]).filter(([m]) => !m.level).map(([m, i]) => ({ get 0() {
    return m.caption || " ";
  }, 1: () => (menuHasKids(items, i) ? make(i + 1, 1) : []), * [Symbol.iterator]() {
    yield this[0];
    yield this[1];
  } }));
}

const BUTTONS = { ok: ["OK"], okcancel: ["Cancel", "OK"], yesno: ["No", "Yes"], yesnocancel: ["Cancel", "No", "Yes"], retrycancel: ["Cancel", "Retry"] };
const ICONS = { "": null, info: "note", note: "note", question: "note", warning: "caution", caution: "caution", error: "stop", stop: "stop" };

// What code can call besides the program's own things.  owner() is the window
// that questions belong to.
export function scriptTools(rt, { print, owner = () => null }) {
  const tools = {
    print: (...a) => print(a.map((x) => show(x)).join(" ")),
    msgbox: async (message, opts = {}) => {
      if (typeof opts === "string") opts = { title: opts };
      const labels = Array.isArray(opts.buttons) ? opts.buttons.map(String) : BUTTONS[String(opts.buttons || "ok").toLowerCase()] || ["OK"];
      const cancel = ["Cancel", "No"].map((x) => labels.indexOf(x)).find((i) => i >= 0) ?? -1;
      const ok = labels.includes(opts.default) ? labels.indexOf(opts.default) : labels.length - 1;
      return (await dialogs.alert(show(message), { buttons: labels, icon: ICONS[opts.icon ?? "info"] ?? null, title: opts.title || "", ok, cancel, owner: owner() })) ?? labels.at(-1);
    },
    inputbox: (prompt, opts = {}) => dialogs.askString(show(prompt), { title: opts.title || "", initial: String((typeof opts === "object" ? opts.default : opts) ?? ""), owner: owner() }),
    wait: (seconds) => new Promise((done) => rt.after(Math.max(0, seconds * 1000), done)),
    readFile: (path) => fs.text(path),
    writeFile: (path, text) => fs.write(path, String(text)),
    chooseFile: (exts) => dialogs.openFile({ exts }),
    chooseSaveFile: (name = "Untitled.txt") => dialogs.saveFile({ initial: name }),
    chooseColor: (from = "#000000") => dialogs.askColor(from),
    beep: () => beep(),
    play: (notes, opts) => melody(notes, opts),
    setTimeout: (fn, ms = 0, ...a) => rt.after(ms, () => fn(...a)),
    setInterval: (fn, ms = 0, ...a) => rt.after(ms, () => fn(...a), true),
    requestAnimationFrame: (fn) => rt.after(16, () => fn(performance.now())),
    clearTimeout: (id) => rt.cancel(id),
    clearInterval: (id) => rt.cancel(id),
    cancelAnimationFrame: (id) => rt.cancel(id),
  };
  tools.console = { log: tools.print, info: tools.print, warn: tools.print, error: tools.print };
  return tools;
}
export const WAITS = ["msgbox", "inputbox", "wait", "readFile", "writeFile", "chooseFile", "chooseSaveFile", "chooseColor"];

// Start a program.  Resolves to {stop, rt, evaluate(text)}; onerror(message,
// form index, line), onstop({form, line, name, locals, globals, stack}).
export async function runProgram(project, { app, breakpoints = [], step = false, print = (s) => console.log(s), onerror, onstop, ongo, onend, started, debug = false, at = null }) {
  const codes = project.forms.map((f) => f.code.replace(/\n+$/, ""));
  const starts = [];
  let n = 0;
  for (const c of codes) {
    starts.push(n);
    n += c.split("\n").length;
  }
  const locate = (line) => {
    const form = Math.max(0, starts.findLastIndex((s) => line > s));
    return { form, line: line - starts[form] };
  };
  const linesOf = (sets) => new Set(sets.flatMap((set, i) => [...(set || [])].map((b) => b + starts[i])));
  const vars = {}, forms = [], controls = [], values = new Set();
  let functions = {}, program = null, over = false;
  const report = (e, line = e?.scriptLine) => onerror?.(explain(e), line ? locate(line).form : 0, line ? locate(line).line : null);
  const rt = new Runtime({ vars, waits: WAITS, methods: ["show"], breakpoints: linesOf(breakpoints), debug, step, onerror: report, ongo,
    onstop: (info) => {
      const globals = program ? values_() : [];
      onstop?.({ ...info, ...locate(info.line), stack: info.stack.map(([name, l]) => [name, l ? locate(l).line : 0]), globals });
    } });
  const values_ = () => {
    const out = [];
    for (const [k, get] of Object.entries(program.globals)) {
      try {
        out.push([k, get()]);
      } catch {
        // not set yet
      }
    }
    for (const k of values) if (k in vars) out.push([k, vars[k]]);
    return out;
  };
  const fire = (name, ...args) => {
    const fn = functions[name];
    return fn && !rt.paused && !rt.stopped ? rt.call(fn, ...args) : undefined;
  };
  const has = (name) => !!functions[name];

  const listen = (el, target, name, first, form = false) => {
    // name: Text1, first: [index] in a control array
    const ev = (e) => `${name}_${e}`;
    const off = () => target && !target.enabled;
    const at = (e) => {
      const r = el.getBoundingClientRect();
      return [Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)];
    };
    el.addEventListener("keydown", (e) => {
      if (off() || e.isComposing) return;
      const no = (r) => r === false && (e.preventDefault(), e.stopPropagation());
      if (has(ev("keyDown"))) no(fire(ev("keyDown"), ...first, e.key));
      if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && has(ev("keyPress"))) {
        const r = fire(ev("keyPress"), ...first, e.key);
        if (r instanceof Promise && e.target.matches("input, textarea")) {
          // the answer comes later: hold the key back until then
          e.preventDefault();
          r.then((v) => v !== false && document.execCommand("insertText", false, e.key));
        } else no(r);
      }
    });
    el.addEventListener("keyup", (e) => !off() && fire(ev("keyUp"), ...first, e.key));
    if (!form) {
      el.addEventListener("focusin", () => fire(ev("gotFocus"), ...first));
      el.addEventListener("focusout", () => fire(ev("lostFocus"), ...first));
    }
    el.addEventListener("pointerdown", (e) => {
      if (off()) return;
      if (has(ev("mouseMove")) || has(ev("mouseUp"))) {
        const up = (u) => {
          removeEventListener("pointermove", go);
          removeEventListener("pointerup", up);
          fire(ev("mouseUp"), ...first, u.button + 1, ...at(u));
        }, go = (m) => fire(ev("mouseMove"), ...first, ...at(m));
        addEventListener("pointermove", go);
        addEventListener("pointerup", up);
        if (!form && ["Canvas", "Image", "Label"].includes(target.kind)) e.preventDefault();
      }
      fire(ev("mouseDown"), ...first, e.button + 1, ...at(e));
    });
    el.addEventListener("pointermove", (e) => !e.buttons && !off() && fire(ev("mouseMove"), ...first, ...at(e)));
  };

  // A form: its contents live on while its window is put away.
  class FormWindow {
    constructor(i) {
      const { form, controls: list } = project.forms[i];
      Object.assign(this, { i, form: { ...form }, obj: project.formObject(i), win: null, loaded: i === 0, describe: `${project.formObject(i)} (Form)` });
      this.at = i || form.center ? null : at;
      this.menu = cleanMenu(form.menu).filter((m) => /^[\w$]+$/.test(m.name)).map((m) => ({ ...m }));
      this.page = h("div.b-form", { style: { backgroundColor: form.back } });
      this.mine = [];
      const groups = new Map(), bodies = new Map([["", this.page]]);
      const add = (c0) => {
        const c = { ...c0 }, name = c.name, first = c.slot >= 0 ? [c.slot] : [];
        if (c.kind === "Timer") {
          vars[name] = face(this.timer(c), name);
          return;
        }
        if (c.kind === "RadioButton" && !groups.has(c.group)) groups.set(c.group, new Var(null));
        const on = {}, el = makeWidget(c, { group: groups.get(c.group), on }), box = boxFor(c, el), ctl = new Control(c, el, box);
        if (c.kind === "RadioButton" && c.checked) groups.get(c.group).value = c;
        styleWidget(el, c);
        bodies.get(c.parent || "").append(box);
        if (c.kind === "GroupBox") bodies.set(name, el.body);
        tooltip(box, () => c.tip);
        listen(box, ctl, name, first);
        const go = (ev) => () => ctl.enabled && fire(`${name}_${ev}`, ...first);
        if (c.kind === "Button") el.command = go("click");
        else if (["Label", "Image", "Canvas"].includes(c.kind)) box.addEventListener("click", go("click"));
        else if (c.kind === "TextBox") {
          el.addEventListener("input", go("change"));
          el.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && has(`${name}_enter`)) {
              e.preventDefault();
              e.stopPropagation();
              go("enter")();
            }
          });
        } else if (c.kind === "TextArea") el.text.addEventListener("input", go("change"));
        for (const k of ["click", "select", "doubleClick", "change"]) on[k] = go(k);
        const pub = face(ctl, refOf(c));
        if (c.slot >= 0) (vars[name] ||= [])[c.slot] = pub;
        else vars[name] = pub;
        this.mine.push(ctl);
        controls.push(ctl);
      };
      // Group boxes go behind the rest, outer ones first.
      const depth = (c) => (c.parent ? 1 + depth(list.find((o) => o.name === c.parent) || { parent: "" }) : 0);
      const boxes = list.filter((c) => c.kind === "GroupBox").sort((a, b) => depth(a) - depth(b));
      [...boxes, ...list.filter((c) => c.kind !== "GroupBox")].forEach(add);
      this.menu.forEach((m) => (vars[m.name] = face(new MenuItem(m, () => this.win?.menubar), m.name)));
      this.hop = this.mine.filter((c) => FOCUSABLE.includes(c.kind)).sort((a, b) => a.c.tab - b.c.tab);
      this.page.addEventListener("keydown", (e) => {
        if (e.key !== "Tab" || this.hop.length < 2) return;
        const at = this.hop.findIndex((c) => c.inner === e.target);
        if (at < 0 || this.hop[at].kind === "TextArea") return;
        e.preventDefault();
        for (let k = 1; k <= this.hop.length; k++) {
          const c = this.hop[(at + (e.shiftKey ? -k : k) + this.hop.length * 2) % this.hop.length];
          if (c.visible && c.enabled) return c.focus();
        }
      });
    }
    timer(c) {
      const t = new Timer(rt, c, () => fire(`${c.name}_timer`));
      timers.push(t);
      return t;
    }
    #open(modal) {
      const f = this.form, place = this.at || {};
      const win = new Win({ title: f.title, width: f.w, height: f.h, resizable: f.resizable, app, modal, ...place, owner: modal ? forms.findLast((o) => o !== this && o.win)?.win : null,
        menus: this.menu.length ? menusOf(this.menu, (m) => fire(`${m.name}_click`)) : null, className: "b-window", onclose: () => {
          this.close();
          return false;
        } }, this.page);
      this.win = win;
      listen(win.el, null, this.obj, [], true);
      win.onresize = () => {
        const w = this.page.clientWidth, ht = this.page.clientHeight;
        if (this.win && (w !== f.w || ht !== f.h)) {
          [f.w, f.h] = [w, ht];
          fire(`${this.obj}_resize`);
        }
      };
      win.onkey = (e) => {
        if (e.key === "Enter" && !e.defaultPrevented && !e.target.matches?.("textarea, .button")) {
          const b = this.mine.find((c) => c.kind === "Button" && c.c.default && c.enabled && c.visible);
          if (b) {
            e.preventDefault();
            b.el.flash();
          }
        }
      };
      if (f.center && !this.at) this.center();
    }
    get title() {
      return this.form.title;
    }
    set title(s) {
      this.form.title = String(s);
      if (this.win) this.win.title = this.form.title;
    }
    get width() {
      return this.form.w;
    }
    set width(v) {
      this.size(+v, this.form.h);
    }
    get height() {
      return this.form.h;
    }
    set height(v) {
      this.size(this.form.w, +v);
    }
    size(w, ht) {
      if (this.win) this.win.resize(w, ht + this.win.ch - this.page.clientHeight);
      else Object.assign(this.form, { w, h: ht });
    }
    get back() {
      return this.form.back;
    }
    set back(v) {
      this.page.style.backgroundColor = this.form.back = v;
    }
    get visible() {
      return !!this.win;
    }
    get left() {
      return this.win?.x ?? this.at?.x ?? 0;
    }
    set left(v) {
      this.move(v, this.top);
    }
    get top() {
      return this.win?.y ?? this.at?.y ?? 0;
    }
    set top(v) {
      this.move(this.left, v);
    }
    move(x, y) {
      this.win ? this.win.moveTo(x, y) : (this.at = { x, y });
    }
    center() {
      const w = this.win, room = w?.el.parentElement;
      if (w) w.moveTo(Math.max(0, (room.clientWidth - w.w) / 2), Math.max(0, (room.clientHeight - w.h) / 2.4));
    }
    // With {modal: true}, waits until the form is closed.
    async show({ modal = false } = {}) {
      if (this.win) this.win.activate();
      else {
        this.#open(modal);
        if (!this.loaded) {
          this.loaded = true;
          await fire(`${this.obj}_load`);
        }
      }
      if (modal && this.win) await new Promise((done) => (this.waiting = done));
    }
    hide() {
      const w = this.win;
      if (!w) return;
      this.at = { x: w.x, y: w.y };
      this.win = null;
      this.page.remove();
      w.destroy();
      this.waiting?.();
      this.waiting = null;
      if (!forms.some((f) => f.win)) stop();
    }
    async close() {
      if ((await fire(`${this.obj}_unload`)) !== false) this.hide();
    }
  }
  const timers = [];

  const stop = () => {
    if (over) return;
    over = true;
    rt.stop();
    offTheme();
    for (const f of forms) {
      const w = f.win;
      f.win = null;
      w?.destroy();
    }
    onend?.();
  };
  const offTheme = onTheme(() => controls.forEach((c) => c.restyle()));

  const handle = { stop, rt, setBreaks: (sets) => (rt.breakpoints = linesOf(sets)), get over() {
    return over;
  }, evaluate: (text) => program ? rt.evaluate(text, rt.paused?.run || ((s) => program.eval(s))) : Promise.reject(new Error("The program isn't running.")) };

  const base = scriptTools(rt, { print, owner: () => forms.findLast((f) => f.win)?.win || null });
  Object.assign(vars, base);
  try {
    project.forms.forEach((_, i) => {
      const f = new FormWindow(i);
      forms.push(f);
      vars[f.obj] = new Proxy(f, { get: (t, k) => {
        const v = Reflect.get(t, k, t);
        return typeof v === "function" && k !== "constructor" && !Object.hasOwn(t, k) ? v.bind(t) : v;
      }, set: (t, k, v) => Reflect.set(t, k, v, t) });
    });
    const own = new Set(Object.keys(vars));
    forms[0].show();
    started?.(handle);
    program = await rt.load(codes.join("\n"));
    for (const k of rt.assigned) if (!own.has(k)) values.add(k);
    functions = program.functions;
    timers.forEach((t) => (t.enabled = t.want && !rt.stopped));
    await fire("Form_load");
  } catch (e) {
    report(e);
    if (!program) stop();
  }
  return handle;
}
