// Menus: a menu is a list of entries, painted by the theme.
//
//   {label, command, accel: "Cmd+S", disabled}   a command
//   {label, check: Var | () => bool, command}    a check mark that toggles
//   {label, radio: Var, value, command}          one of a set
//   {label, menu: [...] | () => [...]}           a submenu
//   "-"                                          a separator
//
// Press on a title, slide to an item and let go, or click once to keep the
// menu open and then click an item: both work, as on the originals.
import { Painter } from "./tkcanvas.js";
import { getTheme } from "./theme.js";
import { APPLE } from "./theme-base.js";
import { Var, h, painted, soon } from "./ui.js";

export { APPLE };
export const isMac = /Mac|iPhone|iPad/.test(navigator.platform);

const resolve = (m) => (typeof m === "function" ? m() : m).filter(Boolean);

function rendered(entries) {
  return entries.map((e) => {
    if (e === "-") return { type: "separator", label: "", accel: "", enabled: false, checked: false };
    let type = "command", checked = false;
    if (e.menu) type = "cascade";
    else if (e.radio) {
      type = "radio";
      checked = e.radio.value === e.value;
    } else if (e.check !== undefined) {
      type = "check";
      checked = !!(e.check instanceof Var ? e.check.value : typeof e.check === "function" ? e.check() : e.check);
    }
    const off = typeof e.disabled === "function" ? e.disabled() : e.disabled;
    return { type, label: e.label, accel: e.accel || "", enabled: !off, checked };
  });
}

export function invoke(e) {
  const off = typeof e.disabled === "function" ? e.disabled() : e.disabled;
  if (e === "-" || e.menu || off) return;
  if (e.radio) e.radio.value = e.value;
  else if (e.check instanceof Var) e.check.value = !e.check.value;
  e.command?.();
}

// --------------------------------------------------------------------------
// One open menu
// --------------------------------------------------------------------------
class Popup {
  constructor(entries, x, y, minWidth = 0) {
    const t = getTheme();
    this.source = resolve(entries);
    this.entries = rendered(this.source);
    this.lay = t.menu_layout(this.entries);
    if (this.lay.width < minWidth) this.lay.width = minWidth;
    this.highlight = null;
    this.child = null;
    const w = this.lay.width + t.menu_shadow, ht = this.lay.height + t.menu_shadow;
    this.p = new Painter();
    const vh = innerHeight;
    this.x = Math.max(0, Math.min(x, innerWidth - w));
    this.y = Math.max(0, Math.min(y, vh - ht));
    this.el = h("div.menu-popup", { role: "menu", style: { left: this.x + "px", top: this.y + "px" } }, this.p.el);
    if (ht > vh) { // too long for the screen: let it scroll
      this.el.style.height = vh + "px";
      this.el.style.overflowY = "auto";
    }
    this.p.size(w, ht);
    this.paint();
    document.body.append(this.el);
  }
  paint() {
    this.p.paint((c) => getTheme().paint_menu(c, this.lay, this.entries, this.highlight));
  }
  setHighlight(i) {
    if (i !== this.highlight) {
      this.highlight = i;
      this.paint();
    }
  }
  // null outside, -1 inside but not on an entry, else the entry's index
  hit(cx, cy) {
    const x = cx - this.x, y = cy - this.y + this.el.scrollTop;
    if (x < 0 || x >= this.lay.width || cy < this.y || y >= this.lay.height) return null;
    return this.lay.rows.findIndex(([a, b], i) => y >= a && y <= b && this.entries[i].type !== "separator");
  }
}

let session = null;
export const menuOpen = () => !!session;

class Session {
  constructor(entries, x, y, { bar = null, index = null, sticky = false, minWidth = 0 } = {}) {
    session?.finish();
    session = this;
    Object.assign(this, { bar, index, sticky, moved: false, t0: performance.now() });
    this.stack = [new Popup(entries, x, y, minWidth)];
    this.on = {
      pointermove: (e) => this.motion(e),
      pointerdown: (e) => this.press(e),
      pointerup: (e) => this.release(e),
      keydown: (e) => this.key(e),
      contextmenu: (e) => e.preventDefault(),
      blur: () => this.finish(),
    };
    for (const [k, f] of Object.entries(this.on)) addEventListener(k, f, true);
  }
  locate(x, y) {
    for (let l = this.stack.length - 1; l >= 0; l--) {
      const i = this.stack[l].hit(x, y);
      if (i !== null) return [l, i];
    }
    return [null, null];
  }
  closeTo(level) {
    while (this.stack.length > level + 1) {
      this.stack.pop().el.remove();
      this.stack.at(-1).child = null;
    }
  }
  switchTo(i) {
    for (const p of this.stack) p.el.remove();
    this.index = i;
    this.moved = false;
    const [menu, x, y] = this.bar.openAt(i);
    this.bar.setActive(i);
    this.stack = [new Popup(menu, x, y)];
  }
  cascade(level, i) {
    this.closeTo(level);
    const p = this.stack[level];
    p.setHighlight(i);
    p.child = i;
    const w = p.lay.width;
    const sub = new Popup(p.source[i].menu, p.x + w - 3, p.y + p.lay.rows[i][0] - 3 - p.el.scrollTop);
    if (sub.x < p.x + w - 3) { // no room on the right: open to the left
      sub.x = Math.max(0, p.x - sub.lay.width + 3);
      sub.el.style.left = sub.x + "px";
    }
    this.stack.push(sub);
  }
  motion(e) {
    const [lvl, i] = this.locate(e.clientX, e.clientY);
    if (lvl === null) {
      const t = this.bar?.titleAt(e.clientX, e.clientY);
      if (t !== null && t !== undefined && t !== this.index) return this.switchTo(t);
      if (this.stack.at(-1).child === null) this.stack.at(-1).setHighlight(null);
      return;
    }
    const p = this.stack[lvl];
    if (i < 0) {
      if (this.stack.length === lvl + 1) p.setHighlight(null);
      return;
    }
    this.moved = true;
    p.setHighlight(i);
    if (this.stack.length > lvl + 1 && p.child !== i) this.closeTo(lvl);
    if (this.stack.length === lvl + 1 && p.entries[i].type === "cascade" && p.entries[i].enabled) this.cascade(lvl, i);
  }
  press(e) {
    e.preventDefault();
    e.stopPropagation();
    if (performance.now() - this.t0 < 100) return;
    const [lvl] = this.locate(e.clientX, e.clientY);
    if (lvl !== null) {
      this.motion(e);
      return;
    }
    const t = this.bar?.titleAt(e.clientX, e.clientY);
    if (t !== null && t !== undefined && t !== this.index) return this.switchTo(t);
    this.swallow = true;
    this.finish();
  }
  release(e) {
    const [lvl, i] = this.locate(e.clientX, e.clientY);
    if (lvl !== null && i >= 0) {
      const p = this.stack[lvl], ent = p.entries[i];
      if (!ent.enabled) return;
      if (ent.type === "cascade") {
        if (p.child !== i) this.cascade(lvl, i);
      } else if (this.moved || performance.now() - this.t0 > 300) this.finish(p.source[i]);
      return;
    }
    if (lvl !== null) return;
    if (!this.sticky && !this.moved) {
      this.sticky = true; // a simple click leaves the menu open
      return;
    }
    if (this.bar?.titleAt(e.clientX, e.clientY) === this.index) return;
    if (performance.now() - this.t0 > 300) this.finish();
  }
  key(e) {
    e.preventDefault();
    e.stopPropagation();
    const p = this.stack.at(-1), n = p.entries.length;
    const step = (d) => {
      let i = p.highlight ?? (d > 0 ? -1 : n);
      for (let k = 0; k < n; k++) {
        i = (i + d + n) % n;
        if (p.entries[i].type !== "separator" && p.entries[i].enabled) break;
      }
      p.setHighlight(i);
    };
    if (e.key === "Escape") this.finish();
    else if (e.key === "ArrowDown") step(1);
    else if (e.key === "ArrowUp") step(-1);
    else if (e.key === "ArrowRight" && p.entries[p.highlight]?.type === "cascade") {
      this.cascade(this.stack.length - 1, p.highlight);
      this.key(new KeyboardEvent("keydown", { key: "ArrowDown" }));
    } else if (e.key === "ArrowLeft" && this.stack.length > 1) this.closeTo(this.stack.length - 2);
    else if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && this.bar?.count) {
      this.switchTo((this.index + (e.key === "ArrowRight" ? 1 : -1) + this.bar.count()) % this.bar.count());
    } else if (e.key === "Enter" || e.key === " ") {
      if (p.highlight === null) return;
      if (p.entries[p.highlight].type === "cascade") this.cascade(this.stack.length - 1, p.highlight);
      else this.finish(p.source[p.highlight]);
    } else if (e.key.length === 1) {
      const i = p.entries.findIndex((x) => x.enabled && x.label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (i >= 0) p.setHighlight(i);
    }
  }
  finish(entry) {
    if (this.closed) return;
    this.closed = true;
    for (const [k, f] of Object.entries(this.on)) removeEventListener(k, f, true);
    for (const p of this.stack) p.el.remove();
    this.bar?.setActive(null);
    if (session === this) session = null;
    if (entry) setTimeout(() => invoke(entry), 10);
  }
}

// Pop a menu up at a point, or for a right-click event.
export function popup(entries, x, y, opts = {}) {
  if (typeof x === "object") {
    x.preventDefault();
    x.stopPropagation();
    [x, y] = [x.clientX, x.clientY];
    opts = { sticky: true, ...opts };
  }
  return new Session(entries, x, y, opts);
}
// The height a menu will have, for menus that open upwards.
export const menuHeight = (entries) => getTheme().menu_layout(rendered(resolve(entries))).height;

// --------------------------------------------------------------------------
// Menu bar.  menus: [[title, entries], ...]
// --------------------------------------------------------------------------
export class MenuBar {
  constructor(menus) {
    this.menus = menus;
    this.active = null;
    this.el = painted("div.menubar", {
      props: { role: "menubar" },
      measure: (me) => (me.style.height = getTheme().menubar_height() + "px"),
      paint: (c, w, ht) => {
        const labels = this.labels();
        getTheme().paint_menubar(c, w, ht, labels, getTheme().menubar_layout(labels), this.active);
      },
    });
    this.el.addEventListener("pointerdown", (e) => {
      const i = this.titleAt(e.clientX, e.clientY);
      if (i === null || session || e.button) return;
      e.preventDefault();
      const [menu, x, y] = this.openAt(i);
      this.setActive(i);
      new Session(menu, x, y, { bar: this, index: i });
    });
  }
  labels() {
    return this.menus.map((m) => m[0]);
  }
  count() {
    return this.menus.length;
  }
  setActive(i) {
    this.active = i;
    soon(this.el);
  }
  titleAt(x, y) {
    const r = this.el.getBoundingClientRect();
    if (y < r.top || y >= r.bottom || x > r.right) return null;
    const i = getTheme().menubar_layout(this.labels()).findIndex(([a, b]) => x - r.left >= a && x - r.left < b);
    return i < 0 ? null : i;
  }
  openAt(i) {
    const r = this.el.getBoundingClientRect();
    return [this.menus[i][1], r.left + getTheme().menubar_layout(this.labels())[i][0], r.bottom - 1];
  }
  // The same menus as one pop-up "Main Menu" (NeXTSTEP).
  mainMenu() {
    return this.menus.map(([label, menu]) => ({ label: label === APPLE ? "Info" : label, menu }));
  }
  // Run the command whose shortcut matches a key press.
  key(e) {
    const find = (entries) => {
      for (const en of resolve(entries)) {
        if (en.menu) {
          if (typeof en.menu !== "function" && find(en.menu)) return true;
        } else if (en.accel && matches(en.accel, e) && !(en.native && isText(e.target))) {
          e.preventDefault();
          invoke(en);
          return true;
        }
      }
      return false;
    };
    return this.menus.some(([, m]) => find(m));
  }
}

// Entries marked `native` leave their shortcut to a text field that has the focus.
export const isText = (el) => !!el?.matches?.("input:not([type=color]), textarea, [contenteditable], [contenteditable] *");

export function matches(accel, e) {
  const parts = accel.split("+"), key = accel.endsWith("++") ? "+" : parts.at(-1);
  const want = { cmd: false, shift: false, alt: false, ctrl: false };
  for (const m of parts.slice(0, -1)) {
    if (/cmd/i.test(m)) want.cmd = true;
    else if (/shift/i.test(m)) want.shift = true;
    else if (/opt|alt/i.test(m)) want.alt = true;
    else if (/ctrl/i.test(m)) want.ctrl = true;
  }
  const cmd = isMac ? e.metaKey : e.ctrlKey, ctrl = isMac ? e.ctrlKey : want.cmd ? want.ctrl : e.ctrlKey;
  if (cmd !== want.cmd && !(want.ctrl && !isMac)) return false;
  if (isMac && ctrl !== want.ctrl) return false;
  if (e.altKey !== want.alt) return false;
  const names = { left: "ArrowLeft", right: "ArrowRight", up: "ArrowUp", down: "ArrowDown", space: " ", return: "Enter", del: "Delete" };
  const k = names[key.toLowerCase()] || key;
  if (k.length === 1 && !/[a-z]/i.test(k)) return e.key === k;
  return e.shiftKey === want.shift && e.key.toLowerCase() === k.toLowerCase();
}

// A push button that drops a menu of choices.
export function Combo(items, index = 0, onchange) {
  const st = { items: [...items], index };
  const label = () => (st.items[st.index] ?? "          ") + "  ▾";
  const el = painted("div.button.combo", {
    props: { role: "combobox", tabIndex: 0 },
    measure: (me) => {
      const t = getTheme();
      const w = Math.max(60, ...st.items.map((s) => t.button_size(s + "  ▾", 0)[0]));
      me.style.width = (st.width || w) + "px";
      me.style.height = t.button_size("x")[1] + "px";
    },
    paint: (c, w, ht) => getTheme().paint_button(c, w, ht, label(), !!st.open, !!st.disabled, false, false),
  });
  const open = () => {
    if (st.disabled || !st.items.length) return;
    const r = el.getBoundingClientRect();
    popup(st.items.map((s, i) => ({ label: s, check: i === st.index, command: () => {
      if (i === st.index) return;
      el.index = i;
      onchange?.(i, s);
    } })), r.left, r.bottom - 1, { minWidth: r.width });
  };
  el.addEventListener("pointerdown", (e) => {
    if (e.button || session) return;
    e.preventDefault();
    el.focus();
    open();
  });
  el.addEventListener("keydown", (e) => {
    if (["Enter", " ", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      open();
    }
  });
  const prop = (k, get, set) => Object.defineProperty(el, k, { get, set(v) {
    set(v);
    el.setAttribute("aria-label", st.items[st.index] ?? "");
    el.update();
  } });
  prop("index", () => st.index, (v) => (st.index = v >= 0 && v < st.items.length ? v : -1));
  prop("items", () => st.items, (v) => {
    st.items = [...v];
    if (st.index >= v.length) st.index = -1;
  });
  prop("text", () => st.items[st.index] ?? "", (v) => (st.index = st.items.indexOf(v)));
  prop("disabled", () => st.disabled, (v) => (st.disabled = v));
  prop("width", () => st.width, (v) => (st.width = v));
  return el;
}
