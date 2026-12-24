// The current theme, and telling the page when it changes.
import { registry } from "./theme-base.js";
import "./themes/index.js";
import * as config from "./config.js";
import { luminance } from "./appearance.js";

const instances = new Map();
let current = null;
const listeners = new Set();

export const themes = [...registry.values()]
  .map((cls) => cls.prototype)
  .sort((a, b) => (a.year || 9999) - (b.year || 9999) || (a.name < b.name ? -1 : 1))
  .map((p) => ({ name: p.name, title: p.year ? `${p.title} (${p.year})` : p.title }));

export function themeNamed(name) {
  if (!instances.has(name)) {
    const T = registry.get(name) || registry.get("system6");
    instances.set(name, new T());
  }
  return instances.get(name);
}

export const getTheme = () => current || (current = themeNamed(config.get("theme", "system6")));

export function setTheme(name, save = true) {
  current = themeNamed(name);
  if (save) config.set({ theme: current.name });
  restyle();
}

// Repaint everything: after a theme change, or a change of fonts or desktop.
export function restyle() {
  for (const t of instances.values()) t._fonts = {};
  applyCSS();
  for (const fn of [...listeners]) fn(getTheme());
}

export function onTheme(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// Plain HTML controls take their look from these CSS variables.
function applyCSS() {
  const t = getTheme(), c = t.colors, css = document.documentElement.style;
  const put = (k, v) => css.setProperty("--" + k, v);
  for (const k of ["window", "fg", "field", "field_fg", "border", "face", "shade", "light", "accent",
    "accent_fg", "disabled", "desktop", "trough", "select", "select_fg"]) put(k.replace("_", "-"), c[k]);
  for (const k of ["ui", "title", "menu", "text", "small"]) put("font-" + k, t.font(k).css);
  const box = t.native_options("entry"), list = t.native_options("listbox");
  put("list-select", list.selectbackground);
  put("list-select-fg", list.selectforeground);
  if (box.relief === "sunken" && t.sunken_rings) {
    put("field-pad", box.bd + "px");
    put("field-ring", t.sunken_rings.slice(0, box.bd).flatMap(([a, b], i) => [
      `inset ${i + 1}px ${i + 1}px 0 ${a}`, `inset ${-i - 1}px ${-i - 1}px 0 ${b}`]).join(", "));
    put("field-focus", "var(--field-ring)");
  } else {
    put("field-pad", "1px");
    put("field-ring", `inset 0 0 0 1px ${box.highlightbackground || c.border}`);
    put("field-focus", `inset 0 0 0 1px ${box.highlightcolor || c.border}`);
  }
  document.documentElement.dataset.theme = t.name;
  document.documentElement.style.colorScheme = luminance(c.field) < 0.4 ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = c.window;
}
