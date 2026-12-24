// Builder's projects: forms with controls, menus and code.  No windows here.
import { renameWord } from "../script.js";

const common = { pointer: "", tip: "" };
const looks = { fontsize: 0, bold: false, italic: false, back: "", fore: "" };
// kind: name prefix, default size, events (the first is the one a double-click
// opens) and properties.
export const KINDS = {
  Label: { prefix: "Label", size: [96, 20], events: ["click"], props: { text: "Label", font: "ui", anchor: "w", ...looks, ...common } },
  Button: { prefix: "Button", size: [88, 26], events: ["click"], props: { text: "Button", default: false, ...common } },
  TextBox: { prefix: "Text", size: [136, 22], events: ["change", "enter"], props: { text: "", password: false, maxlength: 0, locked: false, ...looks, tab: 0, ...common } },
  TextArea: { prefix: "Memo", size: [176, 88], events: ["change"], props: { text: "", wrap: true, ...looks, tab: 0, ...common } },
  CheckBox: { prefix: "Check", size: [112, 22], events: ["click"], props: { text: "Check", checked: false, ...common } },
  RadioButton: { prefix: "Option", size: [112, 22], events: ["click"], props: { text: "Option", checked: false, group: "group1", ...common } },
  ListBox: { prefix: "List", size: [136, 88], events: ["select", "doubleClick"], props: { items: "One, Two, Three", ...looks, tab: 0, ...common } },
  ComboBox: { prefix: "Combo", size: [136, 24], events: ["select"], props: { items: "One, Two, Three", index: 0, ...common } },
  Slider: { prefix: "Slider", size: [136, 18], events: ["change"], props: { value: 0, minimum: 0, maximum: 100, vertical: false, ...common } },
  Image: { prefix: "Image", size: [64, 64], events: ["click"], props: { picture: "", stretch: false, back: "", ...common } },
  Canvas: { prefix: "Canvas", size: [160, 120], events: ["click"], props: { back: "", ...common } },
  GroupBox: { prefix: "Group", size: [176, 104], events: [], props: { text: "Group", back: "", ...common } },
  ProgressBar: { prefix: "Progress", size: [136, 18], events: [], props: { value: 50, maximum: 100, ...common } },
  Timer: { prefix: "Timer", size: [64, 24], events: ["timer"], props: { interval: 1000, enabled: true } },
};
export const NO_ARRAY = ["GroupBox", "Timer"];
export const FOCUSABLE = ["TextBox", "TextArea", "ListBox"];
const KEYS = ["keyPress", "keyDown", "keyUp", "gotFocus", "lostFocus"];
const MOUSE = ["mouseDown", "mouseMove", "mouseUp"];
export const FORM_EVENTS = ["load", "unload", "resize", "keyPress", "keyDown", "keyUp", ...MOUSE];
export const EVENT_ARGS = { keyPress: ["key"], keyDown: ["key"], keyUp: ["key"], mouseDown: ["button", "x", "y"], mouseMove: ["x", "y"], mouseUp: ["button", "x", "y"] };
export const ALL_EVENTS = [...new Set([...Object.values(KINDS).flatMap((k) => k.events), ...KEYS, ...MOUSE, ...FORM_EVENTS])];
export const kindEvents = (kind) => (kind === "Timer" ? ["timer"] : [...KINDS[kind].events, ...(FOCUSABLE.includes(kind) ? KEYS : []), ...MOUSE]);

const RESERVED = new Set(("Form print console msgbox inputbox wait readFile writeFile chooseFile chooseSaveFile chooseColor beep play setTimeout setInterval " +
  "clearTimeout clearInterval requestAnimationFrame cancelAnimationFrame Math JSON Date Array Object String Number Boolean RegExp Map Set Promise Symbol Error undefined NaN Infinity eval arguments document window globalThis " +
  "async await break case catch class const continue debugger default delete do else enum export extends false finally for function if implements import in instanceof interface let new null package private protected public return static super switch this throw true try typeof var void while with yield").split(" "));

export const defaultForm = () => ({ name: "Form1", title: "Form1", w: 320, h: 232, resizable: false, icon: "", back: "", center: false, menu: [] });
export const newMenuItem = (name, caption = "", level = 0, more = {}) => ({ name, caption, level, shortcut: "", enabled: true, checkable: false, checked: false, ...more });

// Menu items with sane levels: each at most one deeper than the one before.
export function cleanMenu(items) {
  const out = [];
  for (const it of items || []) {
    const m = newMenuItem(String(it.name || ""), String(it.caption || ""), +it.level || 0);
    Object.assign(m, { shortcut: String(it.shortcut || ""), enabled: it.enabled ?? true, checkable: !!it.checkable, checked: !!it.checked });
    m.level = Math.max(0, Math.min(m.level, (out.at(-1)?.level ?? -1) + 1, 3));
    if (!m.level && m.caption === "-") m.caption = m.name;
    out.push(m);
  }
  return out;
}
export const menuHasKids = (items, i) => items[i + 1]?.level > items[i].level;
export const clickable = (items, i) => items[i].level > 0 && items[i].caption !== "-" && !menuHasKids(items, i);

export const uid = (c) => (c.slot < 0 ? c.name : `${c.name}(${c.slot})`);
export const refOf = (c) => (c.slot < 0 ? c.name : `${c.name}[${c.slot}]`);
export const splitItems = (s) => s.split(",").map((x) => x.trim()).filter(Boolean);

export function renameInCode(code, from, to, events = ALL_EVENTS) {
  for (const ev of events) code = renameWord(code, `${from}_${ev}`, `${to}_${ev}`);
  return renameWord(code, from, to);
}
export const stub = (name, ev, array) => `function ${name}_${ev}(${[...(array ? ["index"] : []), ...(EVENT_ARGS[ev] || [])].join(", ")}) {\n  \n}\n`;

// Line up, size, centre or space controls; ref is the one the others follow.
export function layout(ctrls, how, ref = ctrls.at(-1), area = [0, 0]) {
  const half = (n) => Math.floor(n / 2);
  for (const c of ctrls) {
    const sizes = c.kind !== "Timer";
    if (how === "left") c.x = ref.x;
    else if (how === "right") c.x = ref.x + ref.w - c.w;
    else if (how === "midX") c.x = ref.x + half(ref.w - c.w);
    else if (how === "top") c.y = ref.y;
    else if (how === "bottom") c.y = ref.y + ref.h - c.h;
    else if (how === "midY") c.y = ref.y + half(ref.h - c.h);
    if (sizes && (how === "width" || how === "size")) c.w = ref.w;
    if (sizes && (how === "height" || how === "size")) c.h = ref.h;
    if (how === "formX") c.x = Math.max(0, half(area[0] - c.w));
    if (how === "formY") c.y = Math.max(0, half(area[1] - c.h));
  }
  if (how.startsWith("space") && ctrls.length > 2) {
    const [pos, size] = how === "spaceX" ? ["x", "w"] : ["y", "h"];
    const order = [...ctrls].sort((a, b) => a[pos] - b[pos]), last = order.at(-1);
    const gap = (last[pos] + last[size] - order[0][pos] - order.reduce((a, c) => a + c[size], 0)) / (order.length - 1);
    let at = order[0][pos];
    for (const c of order) {
      c[pos] = Math.round(at);
      at += c[size] + gap;
    }
  }
}

const like = (v, was) => {
  if (v === undefined || v === null) return was;
  if (typeof was === "number") return Math.round(+v) || 0;
  if (typeof was === "boolean") return !!v;
  return String(v);
};

export class Project {
  constructor(data = null) {
    this.desktop = false;
    this.current = 0;
    this.forms = [{ form: defaultForm(), controls: [], code: "" }];
    if (data) this.setState(data);
  }
  get here() {
    return this.forms[this.current];
  }
  get form() {
    return this.here.form;
  }
  get controls() {
    return this.here.controls;
  }
  get code() {
    return this.here.code;
  }
  set code(v) {
    this.here.code = v;
  }
  // What the code calls form i: the first one is Form.
  formObject(i = this.current) {
    return i ? this.forms[i].form.name : "Form";
  }

  state() {
    return structuredClone({ forms: this.forms, current: this.current, desktop: this.desktop });
  }
  // `codes` false keeps the code there is now (forms are matched by name).
  setState(st, codes = true) {
    const old = this.forms;
    if (!st.forms?.length) throw new Error("This is not a Builder program.");
    this.desktop = !!st.desktop;
    this.forms = st.forms.map((ent, i) => {
      const form = { ...defaultForm(), ...ent.form };
      form.menu = cleanMenu(form.menu);
      let code = String(ent.code || "");
      if (!codes) code = (old.length === st.forms.length ? old[i] : old.find((o) => o.form.name === form.name))?.code ?? code;
      return { form, controls: [], code };
    });
    this.current = Math.min(st.current || 0, this.forms.length - 1);
    st.forms.forEach((ent, i) => {
      const list = this.forms[i].controls;
      for (const c of ent.controls || []) {
        const spec = KINDS[c.kind];
        if (!spec) continue;
        const o = { kind: c.kind, name: c.name || this.uniqueName(spec.prefix), x: like(c.x, 0), y: like(c.y, 0), w: like(c.w, spec.size[0]), h: like(c.h, spec.size[1]),
          parent: c.parent || "", slot: NO_ARRAY.includes(c.kind) ? -1 : like(c.slot, -1) };
        for (const k in spec.props) o[k] = like(c[k], spec.props[k]);
        list.push(o);
      }
      for (const c of list) {
        const seen = new Set([c]);
        for (let p = c; p.parent;) {
          const q = list.find((x) => x.name === p.parent && x.kind === "GroupBox");
          if (!q || seen.has(q)) {
            c.parent = "";
            break;
          }
          seen.add((p = q));
        }
      }
    });
  }

  allNames() {
    const names = new Map();
    for (const f of this.forms) {
      names.set(f.form.name, f.form);
      f.controls.forEach((c) => names.set(c.name, c));
      f.form.menu.forEach((m) => names.set(m.name, m));
    }
    return names;
  }
  find(name) {
    return this.controls.find((c) => c.name === name) || null;
  }
  findUid(key) {
    return this.controls.find((c) => uid(c) === key) || null;
  }
  isArray(name) {
    return this.forms.some((f) => f.controls.some((c) => c.slot >= 0 && c.name === name));
  }
  uniqueName(prefix) {
    const used = this.allNames();
    let n = 1;
    while (used.has(prefix + n)) n++;
    return prefix + n;
  }
  nextTab() {
    return 1 + Math.max(0, ...this.controls.map((c) => c.tab || 0));
  }
  add(kind, x, y, w, ht, parent = "") {
    const spec = KINDS[kind], name = this.uniqueName(spec.prefix), timer = kind === "Timer";
    const c = { kind, name, x, y, w: (!timer && w) || spec.size[0], h: (!timer && ht) || spec.size[1], parent: timer ? "" : parent, slot: -1, ...spec.props };
    if ("tab" in c) c.tab = this.nextTab();
    if (["Label", "Button", "CheckBox", "RadioButton", "GroupBox"].includes(kind)) c.text = name;
    if (kind === "RadioButton" && !this.controls.some((o) => o.kind === kind)) c.checked = true;
    this.controls.push(c);
    return c;
  }
  // Another control of the same name (Size[0], Size[1]...).
  addMember(c) {
    if (NO_ARRAY.includes(c.kind)) return null;
    if (c.slot < 0) c.slot = 0;
    const o = { ...c, x: c.x + 8, y: c.y + 8, slot: 1 + Math.max(...this.controls.filter((q) => q.name === c.name).map((q) => q.slot)) };
    if (o.kind === "RadioButton") o.checked = false;
    if ("tab" in o) o.tab = this.nextTab();
    this.controls.push(o);
    return o;
  }
  descendants(c) {
    const kids = this.controls.filter((o) => o.parent === c.name && c.kind === "GroupBox");
    return kids.flatMap((k) => [k, ...this.descendants(k)]);
  }
  remove(c) {
    const gone = new Set([c, ...this.descendants(c)]);
    this.here.controls = this.controls.filter((o) => !gone.has(o));
  }
  // Why a control, menu item or (null) the form can't have this name; null if it can.
  checkName(name, what = null) {
    if (!/^[A-Za-z_$][\w$]*$/.test(name)) return `“${name}” isn't a valid name.  Use letters, digits and _, starting with a letter.`;
    if (name.startsWith("__") || RESERVED.has(name)) return `“${name}” already means something in JavaScript or Builder; please pick another name.`;
    const clash = this.allNames().get(name), me = what || this.form;
    return clash && clash !== me && !(clash.kind && clash.name === me.name) ? `There is already something called “${name}”.` : null;
  }
  recode(fn) {
    for (const f of this.forms) f.code = fn(f.code);
  }
  rename(c, name) {
    const old = c.name;
    if (c.kind) this.controls.filter((o) => o.name === old).forEach((o) => (o.name = name));
    c.name = name;
    this.controls.forEach((o) => o.parent === old && (o.parent = name));
    this.recode((s) => renameInCode(s, old, name));
  }
  renameForm(name) {
    const old = this.form.name;
    this.form.name = name;
    if (this.current) this.recode((s) => renameInCode(s, old, name, FORM_EVENTS));
  }
  eventsOf(name) {
    if (name === this.formObject()) return FORM_EVENTS;
    const c = this.find(name);
    if (c) return kindEvents(c.kind);
    const i = this.form.menu.findIndex((m) => m.name === name);
    return i >= 0 && clickable(this.form.menu, i) ? ["click"] : [];
  }
  addForm() {
    const form = defaultForm();
    form.name = form.title = this.uniqueName("Form");
    this.forms.push({ form, controls: [], code: "" });
    return this.forms.length - 1;
  }
  // The old and the new first form swap names in the code.
  setStartup(i) {
    const a = this.forms[0].form.name, b = this.forms[i].form.name;
    this.recode((s) => {
      s = renameInCode(s, "Form", "__startA", FORM_EVENTS);
      s = renameInCode(s, b, "__startB", FORM_EVENTS);
      return renameInCode(renameInCode(s, "__startA", a, FORM_EVENTS), "__startB", "Form", FORM_EVENTS);
    });
    this.forms.unshift(...this.forms.splice(i, 1));
    this.current = 0;
  }
  removeForm(i) {
    this.forms.splice(i, 1);
    this.current = Math.min(this.current, this.forms.length - 1);
  }
  serialize() {
    return JSON.stringify({ format: "retroui-builder", version: 1, name: this.forms[0].form.name, icon: this.forms[0].form.icon, desktop: this.desktop, forms: this.forms }, null, 1);
  }
}

export function exampleProject() {
  const p = new Project(), set = Object.assign;
  set(p.form, { name: "Hello", title: "Hello", w: 304, h: 200 });
  p.add("Label", 16, 16, 272, 20).text = "What's your name?";
  p.add("TextBox", 16, 40, 176, 24);
  set(p.add("Button", 200, 40, 88, 26), { text: "Greet", default: true });
  p.add("Label", 16, 80, 272, 20).text = "";
  p.add("CheckBox", 16, 112, 160, 22).text = "Shout";
  p.add("ProgressBar", 16, 160, 272, 18).value = 0;
  p.code = `function Form_load() {
  Text1.focus()
}

function Button1_click() {
  const name = Text1.text.trim() || "stranger"
  let greeting = "Hello, " + name + "!"
  if (Check1.checked) greeting = greeting.toUpperCase()
  Label2.text = greeting
  Progress1.value += 10
  print(greeting)
}

function Text1_enter() {
  Button1_click()
}
`;
  return p;
}

export function tourProject() {
  const p = new Project(), set = Object.assign, M = newMenuItem;
  set(p.form, { name: "Tour", title: "Tour of Builder", w: 472, h: 316, center: true });
  p.form.menu = [M("mnuFile", "File"), M("mnuClear", "Clear Canvas", 1, { shortcut: "Cmd+K" }), M("mnuSep", "-", 1), M("mnuQuit", "Quit", 1), M("mnuHelp", "Help"), M("mnuAbout", "About…", 1)];
  const box = p.add("GroupBox", 8, 8, 208, 168);
  box.text = "Pen";
  p.add("ComboBox", 8, 8, 184, 24, box.name).items = "Red, Green, Blue, Black";
  set(p.add("Slider", 8, 44, 184, 18, box.name), { minimum: 1, maximum: 20, value: 6, tip: "Pen size" });
  p.add("CheckBox", 8, 72, 184, 22, box.name).text = "Filled";
  [["Small", 8, 56], ["Medium", 68, 64], ["Large", 136, 56]].forEach(([text, x, w], slot) => set(p.add("Button", x, 104, w, 26, box.name), { name: "Size", text, slot }));
  p.add("Canvas", 224, 8, 240, 168).pointer = "cross";
  p.add("Label", 8, 184, 456, 20).text = "Click on the canvas to draw.";
  p.add("Label", 8, 214, 176, 20).text = "Type here (no digits):";
  p.add("TextBox", 192, 212, 184, 24).tip = "Digits are refused by Text1_keyPress";
  p.add("Button", 8, 256, 104, 28).text = "About…";
  p.add("Button", 360, 256, 104, 28).text = "Quit";
  p.current = p.addForm();
  set(p.form, { name: "About", title: "About the tour", w: 360, h: 168, center: true });
  ["Made with RetroUI Builder.", "This is a second form,", "opened with About.show({modal: true})."].forEach((s, i) => (p.add("Label", 16, 16 + 24 * i, 328, 20).text = s));
  set(p.add("Button", 128, 108, 104, 28), { name: "OkButton", text: "OK", default: true });
  p.code = `function OkButton_click() {
  About.hide()
}
`;
  p.current = 0;
  p.code = `function Form_load() {
  Canvas1.write(8, 8, "Click to draw with the pen", "gray")
}

function Canvas1_mouseDown(button, x, y) {
  const colour = Combo1.text.toLowerCase()
  Canvas1.circle(x, y, Slider1.value, colour, Check1.checked ? colour : "")
  Label1.text = \`Drew a \${colour} circle at \${Math.round(x)}, \${Math.round(y)}\`
}

function Size_click(index) {
  // a control array: Size[0], Size[1] and Size[2] share this procedure
  Slider1.value = [3, 8, 15][index]
}

function Text1_keyPress(key) {
  if (key >= "0" && key <= "9") return false   // false cancels the key
}

function mnuClear_click() {
  Canvas1.clear()
}

function mnuAbout_click() {
  About.show({modal: true})
}

function Button1_click() {
  mnuAbout_click()
}

function mnuQuit_click() {
  // msgbox waits for the answer
  if (msgbox("Quit the tour?", {buttons: "yesno", icon: "question"}) === "Yes") {
    Form.close()
  }
}

function Button2_click() {
  mnuQuit_click()
}
`;
  return p;
}
