// Themed controls.  Buttons, check boxes, scroll bars and so on are small
// canvases painted by the theme; text fields and lists are real HTML controls
// styled from the theme's colours, so typing, selection and touch just work.
import { Painter, dpr } from "./tkcanvas.js";
import { getTheme, onTheme } from "./theme.js";

// --------------------------------------------------------------------------
// Building DOM
// --------------------------------------------------------------------------
// h("div.row", {onclick, style: {...}}, ...children)
export function h(spec, ...kids) {
  const [name, ...classes] = spec.split("."), [tag, id] = name.split("#");
  const el = document.createElement(tag || "div");
  if (id) el.id = id;
  if (classes.length) el.className = classes.join(" ");
  if (kids.length && kids[0] && kids[0].constructor === Object) {
    for (const [k, v] of Object.entries(kids.shift())) {
      if (v === undefined || v === null) continue;
      if (k === "style") {
        if (typeof v === "string") el.style.cssText = v;
        else for (const [p, q] of Object.entries(v)) p.startsWith("--") ? el.style.setProperty(p, q) : (el.style[p] = q);
      } else if (k.startsWith("on") || k in el) el[k] = v;
      else el.setAttribute(k, v);
    }
  }
  el.append(...kids.flat(3).filter((x) => x !== null && x !== undefined && x !== false));
  return el;
}
export const row = (...kids) => h("div.row", ...kids);
export const col = (...kids) => h("div.col", ...kids);
export const spring = () => h("div.spring");
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// Follow the pointer from a press until it is let go.
export function drag(e, move, up) {
  const id = e.pointerId;
  const mv = (ev) => ev.pointerId === id && move(ev);
  document.body.classList.add("dragging"); // web pages in frames must not take the pointer
  const done = (ev) => {
    if (ev.pointerId !== id) return;
    document.body.classList.remove("dragging");
    removeEventListener("pointermove", mv, true);
    removeEventListener("pointerup", done, true);
    removeEventListener("pointercancel", done, true);
    up?.(ev);
  };
  addEventListener("pointermove", mv, true);
  addEventListener("pointerup", done, true);
  addEventListener("pointercancel", done, true);
}

// A value that tells its listeners when it changes (Tk's variables).
export class Var {
  constructor(value) {
    this.v = value;
    this.subs = new Set();
  }
  get value() {
    return this.v;
  }
  set value(v) {
    if (v === this.v) return;
    this.v = v;
    for (const fn of [...this.subs]) fn(v);
  }
  watch(fn) {
    this.subs.add(fn);
    return () => this.subs.delete(fn);
  }
}

// --------------------------------------------------------------------------
// Painted elements
// --------------------------------------------------------------------------
const pending = new Set();
let frame = 0;
function flushPaint() {
  frame = 0;
  const now = [...pending];
  pending.clear();
  for (const el of now) if (el.isConnected) el.repaint();
}
export function soon(el) {
  pending.add(el);
  if (!frame) frame = requestAnimationFrame(flushPaint);
}

onTheme(() => {
  for (const el of document.querySelectorAll(".painted")) {
    el.measure?.();
    el.repaint?.();
  }
});

const watcher = new ResizeObserver((entries) => {
  for (const e of entries) if (e.target.isConnected) e.target.repaint?.();
});

// The colour a painted control sits on.
export function backdrop(el) {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const bg = getComputedStyle(p).backgroundColor;
    if (bg && bg !== "transparent" && !/, 0\)$/.test(bg)) return bg;
  }
  return getTheme().colors.window;
}

// An element whose look comes from paint(painter, w, h).  `measure` sets its size.
export function painted(spec, { paint, measure, props = {}, fluid = false }) {
  const el = h(spec + ".painted", props);
  const p = new Painter();
  el.append(p.el);
  el.painter = p;
  el.measure = measure && (() => measure(el));
  el.repaint = () => {
    const w = el.clientWidth, ht = el.clientHeight;
    if (!w || !ht) return;
    p.size(w, ht);
    p.paint((c) => paint(c, w, ht), backdrop(el));
  };
  el.update = () => {
    el.measure?.();
    soon(el);
  };
  el.measure?.();
  watcher.observe(el);
  if (!fluid) soon(el);
  return el;
}

const px = (el, w, ht) => {
  if (w !== null) el.style.width = w + "px";
  if (ht !== null) el.style.height = ht + "px";
};

// Press / release behaviour shared by buttons and toggles.
function pressable(el, state, fire) {
  el.tabIndex = 0;
  el.addEventListener("pointerdown", (e) => {
    if (e.button || state.disabled) return;
    state.down = true;
    soon(el);
    const inside = (ev) => {
      const r = el.getBoundingClientRect();
      return ev.clientX >= r.left && ev.clientX < r.right && ev.clientY >= r.top && ev.clientY < r.bottom;
    };
    drag(e, (ev) => {
      if (inside(ev) !== state.down) {
        state.down = inside(ev);
        soon(el);
      }
    }, (ev) => {
      const hit = state.down && ev.type === "pointerup" && inside(ev);
      state.down = false;
      soon(el);
      if (hit) fire(ev);
    });
  });
  el.addEventListener("keydown", (e) => {
    if ((e.key === " " || e.key === "Enter") && !state.disabled && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      e.stopPropagation();
      el.flash();
    }
  });
  el.flash = () => {
    state.down = true;
    soon(el);
    setTimeout(() => {
      state.down = false;
      soon(el);
      if (!state.disabled) fire();
    }, 90);
  };
  el.invoke = () => !state.disabled && fire();
}

function accessors(el, state, names, after) {
  for (const n of names) {
    Object.defineProperty(el, n, {
      configurable: true,
      get: () => state[n],
      set(v) {
        if (state[n] === v) return;
        state[n] = v;
        if (n === "text") el.setAttribute("aria-label", v);
        if (n === "disabled") el.setAttribute("aria-disabled", !!v);
        after ? after(n) : el.update();
      },
    });
  }
}

export function Button(text, onclick, opts = {}) {
  const st = { text, disabled: false, selected: false, isDefault: false, minWidth: 0, ...opts, down: false };
  const el = painted("div.button", {
    props: { role: "button", ariaLabel: text, title: opts.tip || "" },
    measure: (me) => {
      const [w, ht] = getTheme().button_size(st.text, st.minWidth);
      px(me, st.width || w, st.height || ht);
    },
    paint: (c, w, ht) => {
      const t = getTheme(), args = [c, w, ht, st.text, st.down || st.selected, !!st.disabled, !!st.isDefault, false];
      if (t.button_pulse && st.isDefault && !st.disabled && !st.down) {
        t.paint_button(...args, performance.now() / 1000);
        clearTimeout(el.pulse);
        el.pulse = setTimeout(() => soon(el), t.button_pulse);
      } else t.paint_button(...args);
    },
  });
  if (st.disabled) el.setAttribute("aria-disabled", true);
  accessors(el, st, ["text", "disabled", "selected", "isDefault", "minWidth", "width", "height"]);
  el.command = onclick;
  pressable(el, st, (e) => el.command?.(e));
  return el;
}

function Toggle(kind, text, variable, value, onchange, opts) {
  const st = { text, disabled: false, ...opts, down: false };
  const on = () => (kind === "radio" ? variable.value === value : !!variable.value);
  const el = painted("div.toggle", {
    props: { role: kind === "radio" ? "radio" : "checkbox", ariaLabel: text },
    measure: (me) => px(me, ...getTheme().toggle_size(st.text, kind)),
    paint: (c, w, ht) => getTheme().paint_toggle(c, w, ht, st.text, kind, on(), st.down, !!st.disabled),
  });
  accessors(el, st, ["text", "disabled"]);
  Object.defineProperty(el, "checked", {
    get: on,
    set: (v) => (variable.value = kind === "radio" ? (v ? value : variable.value) : !!v),
  });
  el.variable = variable;
  el.setAttribute("aria-checked", on());
  variable.watch(() => {
    el.setAttribute("aria-checked", on());
    soon(el);
  });
  pressable(el, st, () => {
    variable.value = kind === "radio" ? value : !variable.value;
    onchange?.(variable.value);
  });
  return el;
}
export const Check = (text, variable, onchange, opts) =>
  Toggle("check", text, variable instanceof Var ? variable : new Var(!!variable), true, onchange, opts);
export const Radio = (text, variable, value, onchange, opts) => Toggle("radio", text, variable, value, onchange, opts);

export function Icon(kind = "note") {
  return painted("div.icon", {
    measure: (me) => px(me, ...getTheme().icon_size),
    paint: (c) => getTheme().paint_icon(c, kind),
  });
}

export function Separator(orient = "horizontal") {
  return painted("div.sep." + orient, {
    paint: (c, w, ht) => getTheme().paint_separator(c, w, ht, orient),
  });
}

export function Progress({ value = 0, max = 100, busy = false } = {}) {
  const st = { value, max, busy };
  let phase = 0, timer = 0;
  const el = painted("div.progress", {
    measure: (me) => px(me, null, getTheme().progress_height),
    paint: (c, w, ht) => {
      getTheme().paint_progress(c, w, ht, st.max ? st.value / st.max : 0, st.busy, phase);
      clearTimeout(timer);
      if (st.busy) {
        phase += 0.2;
        timer = setTimeout(() => soon(el), 60);
      }
    },
  });
  accessors(el, st, ["value", "max", "busy"]);
  return el;
}

// Titled box; put things in group.body (or pass them as children).
export function Group(text, ...kids) {
  const body = h("div.group-body", ...kids);
  const st = { text };
  const el = painted("div.group", {
    measure: (me) => {
      const [l, t, r, b] = getTheme().group_insets(st.text);
      me.style.padding = `${t}px ${r}px ${b}px ${l}px`;
    },
    paint: (c, w, ht) => getTheme().paint_group(c, w, ht, st.text),
  });
  el.append(body);
  el.body = body;
  accessors(el, st, ["text"]);
  return el;
}

// --------------------------------------------------------------------------
// Scroll bars
// --------------------------------------------------------------------------
// onscroll("moveto", fraction) or onscroll("scroll", ±1, "units" | "pages")
export function Scrollbar(orient, onscroll, borders = "ltrb") {
  const vert = orient === "vertical";
  let first = 0, last = 1, pressed = null, timer = 0;
  const layout = () => getTheme().scrollbar_layout(el.clientWidth, el.clientHeight, orient, first, last);
  const el = painted("div.scrollbar." + orient, {
    measure: (me) => px(me, vert ? getTheme().scroll_thickness : null, vert ? null : getTheme().scroll_thickness),
    paint: (c, w, ht) => {
      const lay = layout();
      getTheme().paint_scrollbar(c, w, ht, orient, lay, pressed, lay.thumb !== null, borders);
      el.onthumb?.(lay.thumb);
    },
  });
  el.set = (a, b) => {
    if (a === first && b === last) return;
    [first, last] = [a, b];
    soon(el);
  };
  const act = (part) => {
    if (part === "dec" || part === "inc") onscroll("scroll", part === "dec" ? -1 : 1, "units");
    else onscroll("scroll", part === "before" ? -1 : 1, "pages");
  };
  el.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    e.preventDefault();
    const at = (ev) => {
      const r = el.getBoundingClientRect(), k = r.width / el.offsetWidth || 1;
      return [(ev.clientX - r.left) / k, (ev.clientY - r.top) / k];
    };
    const hit = (x, y) => {
      const lay = layout();
      return ["dec", "inc", "thumb", "before", "after"].find((n) => {
        const r = lay[n];
        return r && x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3];
      });
    };
    let [x, y] = at(e);
    pressed = hit(x, y) || null;
    const start = vert ? y : x, lay = layout();
    const thumb0 = lay.thumb && lay.thumb[vert ? 1 : 0];
    if (pressed && pressed !== "thumb") {
      act(pressed);
      const auto = () => {
        if (hit(x, y) === pressed) act(pressed);
        timer = setTimeout(auto, 60);
      };
      timer = setTimeout(auto, 400);
    }
    soon(el);
    drag(e, (ev) => {
      [x, y] = at(ev);
      if (pressed === "thumb") {
        const [ts, , , travel] = lay.axis;
        if (travel > 0) {
          const pos = clamp(thumb0 + (vert ? y : x) - start - ts, 0, travel);
          onscroll("moveto", (pos / travel) * (1 - (last - first)));
        }
      }
    }, () => {
      clearTimeout(timer);
      pressed = null;
      soon(el);
    });
  });
  return el;
}

// Wrap `content` in a box with the theme's scroll bars.
export function Scroller(content, { x = false, y = true, unit = 24, flush = true } = {}) {
  content.classList.add("scroll-content");
  const move = (axis) => (what, n, unitName) => {
    const len = axis === "y" ? "scrollHeight" : "scrollWidth", view = axis === "y" ? "clientHeight" : "clientWidth";
    const key = axis === "y" ? "scrollTop" : "scrollLeft";
    if (what === "moveto") content[key] = n * content[len];
    else content[key] += n * (unitName === "units" ? unit : content[view] * 0.9);
  };
  const vbar = y && Scrollbar("vertical", move("y"), flush ? "" : "ltrb");
  const hbar = x && Scrollbar("horizontal", move("x"), flush ? "" : "ltrb");
  const el = h("div.scroller", { style: `grid-template-columns: 1fr ${y ? "auto" : ""}; grid-template-rows: 1fr ${x ? "auto" : ""}` },
    content, vbar, hbar, x && y && h("div.corner"));
  const sync = () => {
    const { scrollTop, scrollLeft, clientHeight, clientWidth, scrollHeight, scrollWidth } = content;
    if (vbar) vbar.set(scrollTop / scrollHeight, Math.min(1, (scrollTop + clientHeight + 1) / scrollHeight));
    if (hbar) hbar.set(scrollLeft / scrollWidth, Math.min(1, (scrollLeft + clientWidth + 1) / scrollWidth));
  };
  content.addEventListener("scroll", sync, { passive: true });
  content.addEventListener("input", sync);
  new ResizeObserver(sync).observe(content);
  new MutationObserver(() => requestAnimationFrame(sync)).observe(content, { childList: true, subtree: true, characterData: true });
  el.content = content;
  el.vbar = vbar;
  el.sync = sync;
  return el;
}

// A scroll bar that holds a value.
export function Slider({ min = 0, max = 100, value = 0, step = 1, page = 10, orient = "horizontal", onchange } = {}) {
  const st = { min, max, value };
  const THUMB = 0.12;
  const sync = () => {
    const f = ((st.value - st.min) / Math.max(1e-9, st.max - st.min)) * (1 - THUMB);
    el.set(f, f + THUMB);
    el.setAttribute("aria-valuenow", st.value);
  };
  const change = (v) => {
    v = clamp(st.min + Math.round((v - st.min) / step) * step, st.min, st.max);
    if (v === st.value) return;
    st.value = v;
    sync();
    onchange?.(v);
  };
  const el = Scrollbar(orient, (what, n, unit) => {
    if (what === "moveto") change(st.min + (n / (1 - THUMB)) * (st.max - st.min));
    else change(st.value + n * (unit === "units" ? step : page));
  });
  el.classList.add("slider");
  el.setAttribute("role", "slider");
  el.tabIndex = 0;
  el.addEventListener("keydown", (e) => {
    const n = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key];
    if (n) {
      e.preventDefault();
      change(st.value + n * step);
    }
  });
  accessors(el, st, ["min", "max", "value"], () => {
    st.value = clamp(st.value, st.min, st.max);
    sync();
  });
  sync();
  return el;
}

// --------------------------------------------------------------------------
// Text and lists
// --------------------------------------------------------------------------
export const Label = (text, props = {}) => h("div.label", props, text);

export function Field(value = "", props = {}) {
  const el = h("input.field", { type: "text", spellcheck: false, autocomplete: "off", ...props });
  el.setAttribute("autocapitalize", "off");
  el.value = value;
  return el;
}

// For a field's onkeydown: runs fn on Return.  It gives nothing back, since a
// handler that returns false (as `e.key === "Enter" && fn()` does) cancels the key.
export const onEnter = (fn) => (e) => {
  if (e.key === "Enter") fn();
};

export function TextArea(value = "", { wrap = true, ...props } = {}) {
  const ta = h("textarea.textarea", { spellcheck: false, ...props });
  ta.value = value;
  ta.wrap = wrap ? "soft" : "off";
  ta.setAttribute("autocapitalize", "off");
  const el = Scroller(ta, { x: !wrap });
  el.classList.add("text-box");
  el.text = ta;
  const val = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value");
  Object.defineProperty(ta, "value", {
    get: () => val.get.call(ta),
    set(v) {
      val.set.call(ta, v);
      requestAnimationFrame(el.sync);
    },
  });
  return el;
}

// items: strings, or {text, ...anything}.  onselect(item, index), onopen(item, index).
export function List(items = [], { onselect, onopen, oncontext, multi = false, render } = {}) {
  const body = h("div.list-body", { role: "listbox", tabIndex: 0 });
  const el = Scroller(body);
  el.classList.add("list-box");
  let data = [], index = -1, picked = new Set();
  const mark = () => {
    [...body.children].forEach((r, i) => {
      const on = multi ? picked.has(i) : i === index;
      r.classList.toggle("on", on);
      r.setAttribute("aria-selected", on);
    });
  };
  const rowOf = (e) => {
    const r = e.target.closest(".list-row");
    return r ? [...body.children].indexOf(r) : -1;
  };
  el.setItems = (list, keep = false) => {
    data = [...list];
    if (!keep || index >= data.length) index = -1;
    picked = new Set(keep ? [...picked].filter((i) => i < data.length) : []);
    body.replaceChildren(...data.map((it) => {
      const r = h("div.list-row", { role: "option" });
      const got = render ? render(it) : typeof it === "object" ? it.text : String(it);
      r.append(got === "" ? "\u00a0" : got);
      return r;
    }));
    mark();
  };
  el.select = (i, tell = true) => {
    index = i;
    picked = new Set(i >= 0 ? [i] : []);
    mark();
    body.children[i]?.scrollIntoView({ block: "nearest" });
    if (tell && i >= 0) onselect?.(data[i], i);
  };
  body.addEventListener("pointerdown", (e) => {
    const i = rowOf(e);
    if (i < 0) return;
    if (multi && (e.ctrlKey || e.metaKey)) {
      picked.has(i) ? picked.delete(i) : picked.add(i);
      index = i;
      mark();
      onselect?.(data[i], i);
    } else if (multi && e.shiftKey && index >= 0) {
      picked = new Set();
      for (let k = Math.min(i, index); k <= Math.max(i, index); k++) picked.add(k);
      mark();
      onselect?.(data[i], i);
    } else if (e.button === 0) el.select(i);
  });
  body.addEventListener("dblclick", (e) => {
    const i = rowOf(e);
    if (i >= 0) onopen?.(data[i], i);
  });
  body.addEventListener("contextmenu", (e) => {
    const i = rowOf(e);
    if (!oncontext) return;
    e.preventDefault();
    e.stopPropagation();
    if (i >= 0 && !picked.has(i)) el.select(i);
    oncontext(e, data[i], i);
  });
  body.addEventListener("keydown", (e) => {
    const step = { ArrowUp: -1, ArrowDown: 1, PageUp: -10, PageDown: 10, Home: -1e9, End: 1e9 }[e.key];
    if (step && data.length) {
      e.preventDefault();
      el.select(clamp(index + step, 0, data.length - 1));
    } else if (e.key === "Enter" && index >= 0 && onopen) {
      e.preventDefault();
      e.stopPropagation();
      onopen(data[index], index);
    }
  });
  Object.defineProperties(el, {
    items: { get: () => data, set: (v) => el.setItems(v) },
    index: { get: () => index, set: (v) => el.select(v, false) },
    selected: { get: () => (multi ? [...picked].sort((a, b) => a - b) : index) },
    item: { get: () => data[index] },
  });
  el.list = body;
  el.setItems(items);
  return el;
}

export { dpr };

// A drawing surface: draw(painter, w, h) paints it whenever it needs painting.
// With a width and height it is that size; without, it fills the space it gets.
// The pointer handlers get (x, y, event).
export function Stage(draw, { width = null, height = null, down, move, up, hover, dbl, menu, wheel, tab = false } = {}) {
  const el = painted("div.stage" + (width === null ? ".fill" : ""), { paint: draw });
  px(el, width, height);
  if (tab) el.tabIndex = 0;
  const at = (e) => {
    const r = el.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  el.at = at;
  el.size = (w, ht) => {
    px(el, w, ht);
    soon(el);
  };
  // draw now, not on the next frame (for games mid-drag)
  if (down) el.addEventListener("pointerdown", (e) => {
    if (e.button === 2 || (e.button === 0 && e.ctrlKey && menu)) return;
    if (tab) el.focus();
    if (down(...at(e), e) === false) return;
    if (move || up) drag(e, (ev) => move?.(...at(ev), ev), (ev) => up?.(...at(ev), ev));
  });
  if (hover) {
    el.addEventListener("pointermove", (e) => !e.buttons && hover(...at(e), e));
    el.addEventListener("pointerleave", (e) => hover(-1, -1, e));
  }
  if (dbl) el.addEventListener("dblclick", (e) => dbl(...at(e), e));
  el.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    if (menu) {
      e.stopPropagation();
      menu(...at(e), e);
    }
  });
  if (wheel) el.addEventListener("wheel", (e) => {
    e.preventDefault();
    wheel(...at(e), e);
  }, { passive: false });
  return el;
}

// Hint that appears when the pointer rests on something.
export function tooltip(el, text) {
  let timer = 0, tip = null;
  const hide = () => {
    clearTimeout(timer);
    tip?.remove();
    tip = null;
  };
  el.addEventListener("pointerenter", (e) => {
    hide();
    const s = typeof text === "function" ? text() : text;
    if (s) timer = setTimeout(() => {
      tip = h("div.tip", { style: { left: e.clientX + 12 + "px", top: e.clientY + 16 + "px" } }, s);
      document.body.append(tip);
    }, 500);
  });
  for (const k of ["pointerleave", "pointerdown"]) el.addEventListener(k, hide);
  return el;
}
