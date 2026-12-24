// Windows with theme-painted frames, and which one is in front.
import { Painter } from "./tkcanvas.js";
import { getTheme, onTheme } from "./theme.js";
import { clamp, drag, h, soon } from "./ui.js";
import { MenuBar, menuOpen, popup } from "./menus.js";

export const windows = []; // bottom to top
let active = null;
let cascade = 0;
const listeners = new Set();
export const onWindows = (fn) => listeners.add(fn);
const changed = () => listeners.forEach((fn) => fn());
export const activeWindow = () => active;

// The part of the page windows live in (the shell sets the bottom margin).
const layer = () => document.getElementById("windows");
export const area = () => ({ w: layer().clientWidth, h: layer().clientHeight });

export class Win {
  // width / height size the contents; leave them out and the window fits what is in it.
  constructor({ title = "Untitled", width, height, menus = null, kind = "document", resizable = true, closable = true,
    zoomable, x, y, modal = false, owner = null, app = null, onclose = null, minWidth = 0, minHeight = 0, pad = 0, className = "" } = {}, ...kids) {
    this.fits = width === undefined;
    Object.assign(this, { kind, modal, owner, app, onclose, minWidth, minHeight });
    this.resizable = resizable && !this.fits && kind === "document";
    this.closable = closable && kind === "document";
    this.zoomable = (zoomable ?? this.resizable) && kind === "document";
    this._title = title;
    this.chrome = new Painter();
    this.menubar = menus && new MenuBar(menus);
    this.body = h("div.win-body" + (this.fits ? "" : ".sized"), { style: pad ? { padding: pad + "px" } : {} }, ...kids);
    this.client = h("div.win-client", this.menubar?.el, this.body);
    this.el = h("div.window." + kind + (className ? "." + className : ""), { tabIndex: -1, role: "dialog", ariaLabel: title }, this.chrome.el, this.client);
    this.regions = {};
    if (this.resizable) {
      this.growPainter = new Painter();
      this.grow = h("div.grow", this.growPainter.el);
      this.el.append(this.grow);
      this.grow.addEventListener("pointerdown", (e) => this.#resize(e));
    }
    this.el.addEventListener("pointerdown", () => this.activate(), true);
    this.chrome.el.addEventListener("pointerdown", (e) => this.#press(e));
    this.chrome.el.addEventListener("dblclick", (e) => this.zoomable && this.#region(e) === "title" && this.zoom());
    this.el.addEventListener("contextmenu", (e) => {
      if (e.target.matches("input, textarea, [contenteditable], [contenteditable] *")) return;
      e.preventDefault();
      if (floating() && this.menubar) popup(this.menubar.mainMenu(), e);
    });
    if (modal) {
      this.shade = h("div.shade", { onpointerdown: (e) => {
        e.preventDefault();
        this.activate();
      } });
      layer().append(this.shade);
    }
    layer().append(this.el);
    windows.push(this);
    this.cw = width;
    this.ch = height;
    if (this.fits) {
      this.el.classList.add("fits");
      this.fitter = new ResizeObserver(() => this.#fit());
      this.fitter.observe(this.client);
    } else {
      const a = area(), m = getTheme().window_metrics(kind);
      this.cw = Math.min(width, a.w - m.left - m.right);
      this.ch = Math.min(height, a.h - m.top - m.bottom - (this.menubar ? getTheme().menubar_height() : 0));
      if (this.menubar) this.ch += getTheme().menubar_height();
    }
    this.restyle();
    if (x === undefined) this.#place();
    else this.moveTo(x, y);
    this.activate();
  }

  #place() {
    const a = area();
    if (this.kind !== "document" || this.modal) {
      const r = this.owner && !this.owner.closed ? this.owner : { x: 0, y: 0, w: a.w, h: a.h };
      this.moveTo(clamp(r.x + (r.w - this.w) / 2, 0, Math.max(0, a.w - this.w)), clamp(r.y + (r.h - this.h) / 3, 0, Math.max(0, a.h - this.h)));
      this.centred = true;
      return;
    }
    const n = cascade++ % 8;
    this.moveTo(Math.min(100 + 28 * n, Math.max(0, a.w - this.w)), Math.min(24 + 26 * n, Math.max(0, a.h - this.h)));
  }

  #fit() {
    if (this.closed) return;
    const w = this.client.offsetWidth, ht = this.client.offsetHeight;
    if (w === this.cw && ht === this.ch) return;
    this.cw = w;
    this.ch = ht;
    this.#layout();
    if (this.centred) this.#place();
    else if (!this.moved) this.#inside();
  }

  // A window that grew before anyone moved it stays on the screen.
  #inside() {
    const a = area();
    this.moveTo(clamp(this.x, 0, Math.max(0, a.w - this.w)), clamp(this.y, 0, Math.max(0, a.h - this.h)));
  }

  restyle() {
    const t = getTheme(), m = (this.metrics = t.window_metrics(this.kind));
    this.client.style.left = m.left + "px";
    this.client.style.top = m.top + "px";
    this.client.style.minWidth = this.fits ? Math.min(m.min_w, 220) + "px" : "";
    if (this.menubar) this.menubar.el.style.display = floating() ? "none" : "";
    if (this.fits) {
      this.cw = this.client.offsetWidth;
      this.ch = this.client.offsetHeight;
    }
    this.#layout();
  }

  #layout() {
    const m = this.metrics;
    this.w = Math.max(this.cw, m.min_w, this.minWidth) + m.left + m.right;
    this.h = Math.max(this.ch, m.min_h, this.minHeight) + m.top + m.bottom;
    this.el.style.width = this.w + "px";
    this.el.style.height = this.h + "px";
    if (!this.fits) {
      this.client.style.width = this.w - m.left - m.right + "px";
      this.client.style.height = this.h - m.top - m.bottom + "px";
    }
    this.paint();
    this.onresize?.();
  }

  paint() {
    const t = getTheme();
    this.chrome.size(this.w, this.h);
    this.chrome.clear_bg = this.kind === "document" ? t.colors.desktop : null; // see-through corners
    if (t.see_through_chrome && this.kind === "document") this.chrome.clear_bg = "clear";
    this.regions = this.chrome.paint((c) => t.paint_window(c, this.w, this.h, this.kind, this._title,
      this === active, this.pressed || null, this.closable, this.zoomable, this.resizable)) || {};
    this.#shape();
    if (this.grow) {
      const gs = t.grow_size;
      this.grow.style.display = gs ? "" : "none";
      if (gs) {
        Object.assign(this.grow.style, { width: gs[0] + "px", height: gs[1] + "px", right: this.metrics.right + "px", bottom: this.metrics.bottom + "px" });
        this.growPainter.size(...gs).paint((c) => t.paint_grow(c, gs[0], gs[1], this === active));
      }
    }
  }

  // Themes with a frame that isn't a rectangle say which parts are solid.
  #shape() {
    const s = getTheme().see_through_chrome && this.regions.shape;
    this.el.style.clipPath = s
      ? `path("${s.map(([a, b, c, d]) => `M${a} ${b}H${c + 1}V${d + 1}H${a}Z`).join("")}")` : "";
  }

  #region(e) {
    const r = this.el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    return ["close", "zoom", "grow", "title"].find((n) => {
      const b = this.regions[n];
      return b && x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3];
    });
  }

  #press(e) {
    if (e.button) return;
    const hit = this.#region(e);
    e.preventDefault();
    if (hit === "close" || hit === "zoom") {
      this.pressed = hit;
      this.paint();
      drag(e, (ev) => {
        const now = this.#region(ev) === hit ? hit : null;
        if (now !== this.pressed) {
          this.pressed = now;
          this.paint();
        }
      }, (ev) => {
        const go = this.#region(ev) === hit;
        this.pressed = null;
        this.paint();
        if (go) hit === "close" ? this.close() : this.zoom();
      });
    } else if (hit === "grow") this.#resize(e);
    else if (hit === "title") {
      const dx = e.clientX - this.x, dy = e.clientY - this.y, a = area();
      drag(e, (ev) => {
        this.centred = false;
        this.moved = true;
        this.moveTo(clamp(ev.clientX - dx, 40 - this.w, a.w - 40), clamp(ev.clientY - dy, 0, a.h - 20));
      });
    }
  }

  #resize(e) {
    e.preventDefault();
    const x0 = e.clientX, y0 = e.clientY, w0 = this.cw, h0 = this.ch;
    drag(e, (ev) => this.resize(w0 + ev.clientX - x0, h0 + ev.clientY - y0));
  }

  resize(cw, ch) {
    const m = this.metrics;
    this.cw = Math.max(cw, m.min_w, this.minWidth);
    this.ch = Math.max(ch, m.min_h, this.minHeight);
    this.#layout();
  }

  moveTo(x, y) {
    this.x = Math.round(x);
    this.y = Math.round(y);
    this.el.style.left = this.x + "px";
    this.el.style.top = this.y + "px";
  }

  zoom() {
    const m = this.metrics, a = area();
    if (this.saved) {
      const s = this.saved;
      this.saved = null;
      this.moveTo(s.x, s.y);
      this.resize(s.cw, s.ch);
    } else {
      this.saved = { x: this.x, y: this.y, cw: this.cw, ch: this.ch };
      this.moveTo(0, 0);
      this.resize(a.w - m.left - m.right, a.h - m.top - m.bottom);
    }
  }

  get title() {
    return this._title;
  }
  set title(s) {
    if (s === this._title) return;
    this._title = s;
    this.el.setAttribute("aria-label", s);
    this.paint();
    changed();
  }

  activate() {
    const top = windows.findLast((w) => w.modal);
    if (top && top !== this && windows.indexOf(top) > windows.indexOf(this)) return top.activate();
    if (this.hidden) this.show();
    if (active !== this) {
      const old = active;
      active = this;
      windows.splice(windows.indexOf(this), 1);
      windows.push(this);
      windows.forEach((w, i) => {
        w.el.style.zIndex = i * 2 + 2;
        if (w.shade) w.shade.style.zIndex = i * 2 + 1;
      });
      old?.paint();
      this.paint();
      this.onactivate?.();
      changed();
    }
    if (!this.el.contains(document.activeElement)) (this.focusEl || this.el).focus({ preventScroll: true });
  }

  hide() {
    this.hidden = true;
    this.el.style.display = "none";
    if (active === this) this.#passOn();
    changed();
  }
  show() {
    this.hidden = false;
    this.el.style.display = "";
    this.restyle();
    changed();
  }

  #passOn() {
    active = null;
    const next = (this.owner && !this.owner.closed && !this.owner.hidden && this.owner) || windows.findLast((w) => !w.hidden && !w.closed && w !== this);
    if (next) next.activate();
    else changed();
  }

  // Ask first (onclose may return false to stay open), then go.
  async close() {
    if (this.closed || this.closing) return;
    this.closing = true;
    const ok = await this.onclose?.();
    this.closing = false;
    if (ok !== false) this.destroy();
  }

  destroy() {
    if (this.closed) return;
    this.closed = true;
    this.fitter?.disconnect();
    windows.splice(windows.indexOf(this), 1);
    this.el.remove();
    this.shade?.remove();
    for (const w of windows.filter((x) => x.owner === this)) w.destroy();
    if (active === this) this.#passOn();
    this.ondestroy?.();
    this.app?.windowGone(this);
    changed();
  }
}

onTheme(() => {
  for (const w of windows) if (!w.hidden) w.restyle();
});

// Keys go to the front window: its menu shortcuts, then its own handler.
addEventListener("keydown", (e) => {
  if (menuOpen() || !active || e.isComposing) return;
  const typing = e.target.matches?.("input, textarea, select, [contenteditable]");
  if (active.menubar && (e.metaKey || e.ctrlKey || e.altKey || !typing) && active.menubar.key(e)) return;
  if (active.app?.passKeys && typing) return;
  active.onkey?.(e, !!typing);
});
addEventListener("keyup", (e) => active?.onkeyup?.(e));

addEventListener("resize", () => {
  const a = area();
  for (const w of windows) {
    if (w.menubar && getTheme().popup_menus) w.restyle();
    if (w.saved) {
      const m = w.metrics;
      w.resize(a.w - m.left - m.right, a.h - m.top - m.bottom);
    } else w.moveTo(clamp(w.x, 40 - w.w, Math.max(0, a.w - 40)), clamp(w.y, 0, Math.max(0, a.h - 24)));
  }
});

// --------------------------------------------------------------------------
// The floating Main Menu of themes without menu bars (NeXTSTEP)
// --------------------------------------------------------------------------
// (on a phone it would cover the window, so there it is a menu bar after all)
function floating() {
  return getTheme().popup_menus && innerWidth > 600;
}
const HEAD = 20;
class MainMenu {
  constructor() {
    this.head = new Painter();
    this.list = new Painter();
    this.el = h("div.main-menu", this.head.el, this.list.el);
    this.x = 12;
    this.y = 12;
    this.active = null;
    this.head.el.addEventListener("pointerdown", (e) => {
      const dx = e.clientX - this.x, dy = e.clientY - this.y;
      drag(e, (ev) => {
        this.x = clamp(ev.clientX - dx, 0, innerWidth - 40);
        this.y = clamp(ev.clientY - dy, 0, innerHeight - 40);
        this.#move();
      });
    });
    this.list.el.addEventListener("pointerdown", (e) => {
      const i = this.titleAt(e.clientX, e.clientY);
      if (i === null || menuOpen()) return;
      e.preventDefault();
      const [m, x, y] = this.openAt(i);
      this.setActive(i);
      popup(m, x, y, { bar: this, index: i });
    });
    document.body.append(this.el);
  }
  #move() {
    this.el.style.left = this.x + "px";
    this.el.style.top = this.y + "px";
  }
  sync() {
    const win = active?.menubar ? active : active?.owner?.menubar ? active.owner : null;
    const show = floating() && win;
    this.el.style.display = show ? "" : "none";
    if (!show) return;
    this.entries = win.menubar.mainMenu();
    this.title = win.app?.name || win.title;
    this.paint();
    this.#move();
  }
  paint() {
    const t = getTheme(), f = t.font("title");
    const es = this.entries.map((e) => ({ type: "cascade", label: e.label, accel: "", enabled: true, checked: false }));
    const lay = (this.lay = t.menu_layout(es));
    lay.width = Math.max(lay.width, f.measure(this.title) + 16);
    this.head.size(lay.width, HEAD).paint((c) => {
      c.create_rectangle(0, 0, lay.width, HEAD, { fill: t.colors.accent });
      c.create_text(lay.width / 2, HEAD / 2, { text: this.title, font: f, fill: t.colors.accent_fg });
    });
    this.list.size(lay.width, lay.height).paint((c) => t.paint_menu(c, lay, es, this.active));
  }
  count() {
    return this.entries.length;
  }
  setActive(i) {
    this.active = i;
    this.paint();
  }
  titleAt(x, y) {
    const r = this.list.el.getBoundingClientRect();
    if (x < r.left || x >= r.right) return null;
    const i = this.lay.rows.findIndex(([a, b]) => y - r.top >= a && y - r.top <= b);
    return i < 0 ? null : i;
  }
  openAt(i) {
    const r = this.list.el.getBoundingClientRect();
    return [this.entries[i].menu, r.right - 3, r.top + this.lay.rows[i][0] - 3];
  }
}
let mainMenu = null;
export function startMainMenu() {
  mainMenu = new MainMenu();
  const sync = () => mainMenu.sync();
  onWindows(sync);
  onTheme(sync);
  sync();
}
export { soon };
