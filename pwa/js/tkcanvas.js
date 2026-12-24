// The slice of the Tk canvas API that the ported themes draw with, on a <canvas>.
// Everything is painted straight away; coordinates are CSS pixels and the
// bitmap is kept at the screen's own resolution so text stays sharp.

const scratch = document.createElement("canvas").getContext("2d");

class Font {
  constructor(families, px, weight = "normal", slant = "normal") {
    this.families = typeof families === "string" ? [families] : [...families];
    this.px = px;
    this.weight = weight;
    this.slant = slant;
    const mono = this.families.some((f) => /mono|menlo|courier|monaco|consolas|topaz/i.test(f));
    const serif = this.families.some((f) => /times|serif|roman|georgia/i.test(f) && !/sans/i.test(f));
    const names = this.families.map((f) => (/^(serif|sans-serif|monospace)$/.test(f) ? f : `"${f}"`));
    this.family = [...names, mono ? "monospace" : serif ? "serif" : "sans-serif"].join(", ");
    this.css = `${slant === "italic" ? "italic " : ""}${weight === "bold" ? "bold " : ""}${px}px ${this.family}`;
    this.widths = new Map();
  }

  measure(s) {
    s = String(s);
    let w = this.widths.get(s);
    if (w === undefined) {
      scratch.font = this.css;
      w = Math.ceil(scratch.measureText(s).width);
      if (this.widths.size > 4000) this.widths.clear();
      this.widths.set(s, w);
    }
    return w;
  }

  metrics(what = "linespace") {
    if (!this._m) {
      scratch.font = this.css;
      const m = scratch.measureText("Mg");
      const ascent = Math.ceil(m.fontBoundingBoxAscent ?? this.px * 0.95);
      const descent = Math.ceil(m.fontBoundingBoxDescent ?? this.px * 0.25);
      this._m = { ascent, descent, linespace: ascent + descent };
    }
    return this._m[what];
  }

  actual(what) {
    return { family: this.families[0], size: -this.px, weight: this.weight }[what];
  }
}

const fonts = new Map();
export function make_font(families, px, weight = "normal", slant = "normal") {
  const key = `${families}|${px}|${weight}|${slant}`;
  if (!fonts.has(key)) fonts.set(key, new Font(families, px, weight, slant));
  return fonts.get(key);
}

export const dpr = () => Math.max(1, window.devicePixelRatio || 1);

export function parseColor(c) {
  if (/^#[0-9a-f]{6}$/i.test(c)) return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  scratch.fillStyle = "#000000";
  scratch.fillStyle = c;
  const v = scratch.fillStyle;
  if (v[0] === "#") return [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16));
  return v.match(/[\d.]+/g).slice(0, 3).map(Number);
}

const tiles = new Map();

export class Painter {
  constructor(canvas = document.createElement("canvas")) {
    this.el = canvas;
    this.ctx = canvas.getContext("2d");
    this.w = this.h = 0;
    this.bg = null;
    this.clear_bg = null; // this colour paints as see-through (window corners)
  }

  size(w, h) {
    const k = dpr();
    w = Math.max(1, Math.round(w));
    h = Math.max(1, Math.round(h));
    if (w !== this.w || h !== this.h || k !== this.k) {
      this.w = w;
      this.h = h;
      this.k = k;
      this.el.width = Math.round(w * k);
      this.el.height = Math.round(h * k);
      this.el.style.width = w + "px";
      this.el.style.height = h + "px";
    }
    this.ctx.setTransform(k, 0, 0, k, 0, 0);
    return this;
  }

  // Run a theme painter, then lay the configured background under it.
  paint(fn, bg = null) {
    this.bg = bg;
    const out = fn(this);
    if (this.bg) {
      const g = this.ctx;
      g.globalCompositeOperation = "destination-over";
      g.fillStyle = this.bg;
      g.fillRect(0, 0, this.w, this.h);
      g.globalCompositeOperation = "source-over";
    }
    return out;
  }

  clear() {
    this.ctx.clearRect(0, 0, this.w, this.h);
  }
  delete() {
    this.clear();
  }
  configure(o) {
    if (o && o.bg) this.bg = o.bg;
  }
  cget(k) {
    return k === "bg" ? this.bg || "#ffffff" : null;
  }
  winfo_rgb(c) {
    return parseColor(c).map((v) => v * 257);
  }
  winfo_width() {
    return this.w;
  }
  winfo_height() {
    return this.h;
  }

  create_rectangle(x1, y1, x2, y2, { fill, outline, width = 1 } = {}) {
    const g = this.ctx;
    if (fill) {
      if (fill === this.clear_bg) g.clearRect(x1, y1, x2 - x1, y2 - y1);
      else {
        g.fillStyle = fill;
        g.fillRect(x1, y1, x2 - x1, y2 - y1);
      }
    }
    if (outline) {
      g.strokeStyle = outline;
      g.lineWidth = width;
      g.strokeRect(x1 + 0.5, y1 + 0.5, x2 - x1, y2 - y1);
    }
  }

  create_text(x, y, { text = "", font, fill = "#000000", anchor = "center", width = 0, justify } = {}) {
    const g = this.ctx;
    font ||= make_font(["Helvetica"], 12);
    if (Array.isArray(font)) font = make_font([font[0], font[0] === "Helvetica" ? "Arial" : "serif"], Math.abs(font[1]), /bold/.test(font[2]) ? "bold" : "normal", /italic/.test(font[2]) ? "italic" : "normal");
    g.font = font.css;
    g.fillStyle = fill;
    g.textBaseline = "alphabetic";
    const asc = font.metrics("ascent"), lh = font.metrics("linespace");
    const lines = String(text).split("\n");
    const wmax = Math.max(...lines.map((l) => font.measure(l)));
    let top = y;
    if (/^(w|e|center)$/.test(anchor)) top = y - Math.floor((lh * lines.length) / 2);
    else if (/^s/.test(anchor)) top = y - lh * lines.length;
    let left = x;
    if (/^(n|s|center)$/.test(anchor)) left = x - Math.floor(wmax / 2);
    else if (/e$/.test(anchor)) left = x - wmax;
    lines.forEach((l, i) => {
      const dx = justify === "center" ? (wmax - font.measure(l)) / 2 : 0;
      g.fillText(l, left + dx, top + asc + i * lh);
    });
  }

  _path(pts, { fill, outline, width = 1, smooth }) {
    const g = this.ctx;
    g.beginPath();
    for (let i = 0; i < pts.length; i += 2) g.lineTo(pts[i] + 0.5, pts[i + 1] + 0.5);
    if (fill !== undefined || outline !== undefined) g.closePath();
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (outline) {
      g.strokeStyle = outline;
      g.lineWidth = width;
      g.lineJoin = "round";
      g.stroke();
    }
  }

  create_polygon(...a) {
    const o = typeof a.at(-1) === "object" && !Array.isArray(a.at(-1)) ? a.pop() : {};
    this._path(a.flat(), { fill: "#000000", ...o });
  }

  create_line(...a) {
    const o = typeof a.at(-1) === "object" && !Array.isArray(a.at(-1)) ? a.pop() : {};
    const pts = a.flat(), g = this.ctx;
    g.beginPath();
    for (let i = 0; i < pts.length; i += 2) g.lineTo(pts[i] + 0.5, pts[i + 1] + 0.5);
    g.strokeStyle = o.fill || "#000000";
    g.lineWidth = o.width || 1;
    g.lineCap = o.capstyle || "butt";
    g.lineJoin = "round";
    g.setLineDash(o.dash || []);
    g.stroke();
    g.setLineDash([]);
  }

  create_oval(x1, y1, x2, y2, { fill, outline = "#000000", width = 1 } = {}) {
    const g = this.ctx;
    g.beginPath();
    g.ellipse((x1 + x2) / 2, (y1 + y2) / 2, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 2, 0, 0, 7);
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (outline) {
      g.strokeStyle = outline;
      g.lineWidth = width;
      g.stroke();
    }
  }

  // Tk's arcs: degrees anticlockwise from three o'clock.
  create_arc(x1, y1, x2, y2, { start = 0, extent = 90, style = "pieslice", fill, outline = "#000000", width = 1 } = {}) {
    const g = this.ctx, cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, a = (-start * Math.PI) / 180, b = (-(start + extent) * Math.PI) / 180;
    g.beginPath();
    if (style === "pieslice" && Math.abs(extent) < 360) g.moveTo(cx, cy);
    g.ellipse(cx, cy, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 2, 0, a, b, extent > 0);
    if (style !== "arc") g.closePath();
    if (fill && style !== "arc") {
      g.fillStyle = fill;
      g.fill();
    }
    if (outline) {
      g.strokeStyle = outline;
      g.lineWidth = width;
      g.stroke();
    }
  }

  create_image(x, y, { image, w, h, anchor = "nw" } = {}) {
    if (!image) return;
    w ||= image.width;
    h ||= image.height;
    if (anchor === "center") {
      x -= w / 2;
      y -= h / 2;
    }
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.drawImage(image, x, y, w, h);
  }

  tile(x, y, w, h, rows, fg, bg) {
    const key = `${rows}|${fg}|${bg}`;
    let pat = tiles.get(key);
    if (!pat) {
      pat = document.createElement("canvas");
      pat.width = rows[0].length;
      pat.height = rows.length;
      const g = pat.getContext("2d");
      rows.forEach((row, j) => [...row].forEach((ch, i) => {
        g.fillStyle = ch === "#" ? fg : bg;
        g.fillRect(i, j, 1, 1);
      }));
      tiles.set(key, pat);
    }
    const g = this.ctx;
    g.save();
    g.beginPath();
    g.rect(x, y, w, h);
    g.clip();
    g.imageSmoothingEnabled = false;
    g.translate(x, y);
    g.fillStyle = g.createPattern(pat, "repeat");
    g.fillRect(0, 0, w, h);
    g.restore();
  }
}
