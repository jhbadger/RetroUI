// The card on the screen: drawing it, browsing it, and changing it with the tools.
import * as d from "../draw.js";
import { Painter, make_font } from "../tkcanvas.js";
import { getTheme } from "../theme.js";
import { Stage, clamp, dpr, h, soon } from "../ui.js";
import * as M from "./deck-model.js";

// ==========================================================================
// Drawing
// ==========================================================================
export function cardFont({ size = 12, bold, italic, font } = {}) {
  const ui = getTheme().font("ui").families, serif = /times|roman|georgia|garamond|palatino|bookman/i.test(font || "");
  return make_font(font ? [font, ...(serif ? ["Times New Roman"] : [])] : ui, Math.max(6, Math.trunc(size)), bold ? "bold" : "normal", italic ? "italic" : "normal");
}
const known = new Map();
export function colour(value, other = "") {
  if (!value) return other;
  if (!known.has(value)) known.set(value, CSS.supports("color", value));
  return known.get(value) ? value : other;
}

export class Artist {
  constructor(onload) {
    this.images = new Map();
    this.onload = onload;
    this.scroll = new Map(); // "card part" -> first visible line of a scrolling field
  }
  // A picture kept as base64, or null until it has been read.
  image(data) {
    if (!data) return null;
    let im = this.images.get(data);
    if (!im) {
      if (this.images.size > 60) this.images.clear();
      im = new Image();
      im.onload = () => this.onload();
      im.src = M.pictureUrl(data);
      this.images.set(data, im);
    }
    return im.complete && im.naturalWidth ? im : null;
  }

  // Draw `card` as it is when browsed, or with extras for the tools:
  // pressed, editing (parts), outlines, bgOnly.
  card(c, card, look = {}) {
    const g = c.ctx;
    const one = (p) => {
      if (p.visible) this.part(c, p, card, look);
      if (look.outlines && (!p.visible || (p.kind === "button" && p.p.style === "transparent"))) this.hotspot(c, p);
    };
    g.fillStyle = colour(card.bg.color, "#ffffff");
    g.fillRect(0, 0, look.w, look.h);
    this.layer(g, card.bg.paint);
    card.bg.parts.forEach(one);
    if (look.bgOnly) return;
    this.layer(g, card.paint);
    card.parts.forEach(one);
  }
  // A canvas showing the card at scale k.
  picture(card, w, ht, k = 1) {
    const p = new Painter();
    p.size(w * k, ht * k);
    p.ctx.scale(k, k);
    this.card(p, card, { w, h: ht });
    return p.el;
  }
  layer(g, layer) {
    if (!layer || layer.empty) return;
    g.imageSmoothingEnabled = g.getTransform().a < 1;
    g.drawImage(layer.image, 0, 0);
  }
  part(c, p, card, look) {
    const { kind } = p, g = c.ctx, col = p.p;
    if (kind === "button") return this.button(c, p, card, look);
    if (kind === "field") return this.field(c, p, card, look);
    const line = colour(col.outline), width = Math.max(1, col.width || 1), fill = colour(col.fill);
    if (kind === "rect") c.create_rectangle(p.x, p.y, p.x + p.w, p.y + p.h, { fill, outline: line, width });
    else if (kind === "oval") c.create_oval(p.x, p.y, p.x + p.w, p.y + p.h, { fill, outline: line, width });
    else if (kind === "round") this.roundBox(g, p.x, p.y, p.w, p.h, 12, fill, line, width);
    else if (kind === "line" || kind === "pencil") {
      const pts = p.points();
      if (pts.length > 1) this.stroke(c, pts, line || "#000000", width, col.arrow);
    } else if (kind === "poly") {
      const pts = p.points();
      if (col.closed && pts.length > 2) c.create_polygon(...pts.flat(), { fill, outline: line, width });
      else if (pts.length > 1) this.stroke(c, pts, line || "#000000", width);
    } else if (kind === "text") {
      const font = cardFont(col), lh = font.metrics();
      M.wrapLines(col.text, (s) => font.measure(s), p.w).forEach((s, i) => this.text(c, s, col, colour(col.fore, "#000000"), { left: p.x, center: p.x + p.w / 2, right: p.x + p.w }[col.align], p.y + i * lh, col.align));
    } else if (kind === "image") {
      const im = this.image(col.data), w = col.stretch ? p.w : im?.naturalWidth, ht = col.stretch ? p.h : im?.naturalHeight;
      if (!im) return this.box(g, p, "#808080", "(picture)");
      g.imageSmoothingEnabled = w < im.naturalWidth || ht < im.naturalHeight;
      g.drawImage(im, p.x, p.y, w, ht);
    }
    return undefined;
  }
  box(g, p, ink, label = "") {
    g.save();
    g.strokeStyle = g.fillStyle = ink;
    g.setLineDash([4, 3]);
    g.strokeRect(p.x + 0.5, p.y + 0.5, p.w, p.h);
    g.font = cardFont({ size: 10 }).css;
    if (label) g.fillText(label, p.x + 3, p.y + 12);
    g.restore();
  }
  hotspot(c, p) {
    this.box(c.ctx, p, p.visible ? "#3070d0" : "#a0a0a0", p.visible ? "" : p.name + " (hidden)");
  }
  roundBox(g, x, y, w, ht, r, fill, line, width = 1) {
    g.beginPath();
    g.roundRect(x + 0.5, y + 0.5, w, ht, Math.max(0, Math.min(r, w / 2, ht / 2)));
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (line) {
      g.strokeStyle = line;
      g.lineWidth = width;
      g.stroke();
    }
  }
  stroke(c, pts, ink, width, arrow = "") {
    pts = pts.map((p) => [...p]);
    const heads = [];
    for (const [end, near] of [arrow === "first" || arrow === "both" ? [0, 1] : [], arrow === "last" || arrow === "both" ? [pts.length - 1, pts.length - 2] : []]) {
      if (end === undefined) continue;
      const [x, y] = pts[end], a = Math.atan2(y - pts[near][1], x - pts[near][0]), long = 8 + width * 2, wide = 3 + width;
      const at = (back, side) => [x - back * Math.cos(a) - side * Math.sin(a), y - back * Math.sin(a) + side * Math.cos(a)];
      heads.push([[x, y], at(long, wide), at(long * 0.8, 0), at(long, -wide)]);
      pts[end] = at(long * 0.7, 0);
    }
    c.create_line(...pts.flat(), { fill: ink, width, capstyle: "round" });
    for (const s of heads) c.create_polygon(...s.flat(), { fill: ink });
  }
  // One line of text in a style, with its underline.
  text(c, s, style, ink, x, y, align = "left") {
    if (!s) return;
    const font = cardFont(style), w = font.measure(s), left = Math.round(align === "center" ? x - w / 2 : align === "right" ? x - w : x);
    c.create_text(left, Math.round(y), { text: s, font, fill: ink, anchor: "nw" });
    if (style.underline) d.fill(c, left, Math.round(y) + font.metrics("ascent") + 1, left + w - 1, Math.round(y) + font.metrics("ascent") + Math.max(1, Math.round(font.px / 14)), ink);
  }

  button(c, p, card, look) {
    const g = c.ctx, q = p.p, t = getTheme().colors, on = !!card.get(p, "hilite"), down = look.pressed === p && q.enabled;
    const text = q.show_name ? card.get(p, "text") : "", x1 = p.x, y1 = p.y, x2 = p.x + p.w - 1, y2 = p.y + p.h - 1, cx = (x1 + x2) >> 1, cy = (y1 + y2) >> 1;
    let ink = q.enabled ? colour(q.fore, "#000000") : "#808080", face = colour(q.back, "#ffffff");
    if (q.style === "checkbox" || q.style === "radio") {
      const by = cy - 6, fill = down ? ink : face, mark = down ? face : ink;
      if (q.style === "radio") {
        d.disc(c, x1 + 1, by, x1 + 13, by + 12, fill, ink);
        if (on) d.disc(c, x1 + 4, by + 3, x1 + 10, by + 9, mark, null);
      } else {
        d.fill(c, x1 + 1, by, x1 + 13, by + 12, ink);
        d.fill(c, x1 + 2, by + 1, x1 + 12, by + 11, fill);
        if (on) c.create_line(x1 + 4, by + 6, x1 + 6, by + 9, x1 + 10, by + 3, { fill: mark, width: 2 });
      }
      const font = cardFont(q), lines = M.wrapLines(text, (s) => font.measure(s), p.w - 20), lh = font.metrics();
      return lines.forEach((s, i) => this.text(c, s, q, ink, x1 + 20, cy - (lines.length * lh) / 2 + i * lh + 1));
    }
    if (q.style === "transparent") return this.content(c, p, text, ink, cx, cy); // never looks pressed: the picture under it must be left alone
    if (q.style === "system") {
      const [lo, hi] = down ? [t.light, t.shade] : [t.shade, t.light];
      ink = q.enabled ? colour(q.fore, t.fg) : t.disabled;
      d.fill(c, x1, y1, x2, y2, t.border);
      d.fill(c, x1 + 1, y1 + 1, x2 - 1, y2 - 1, down ? t.shade : colour(q.back, t.face));
      d.hline(c, x1 + 1, x2 - 2, y1 + 1, hi);
      d.vline(c, x1 + 1, y1 + 1, y2 - 2, hi);
      d.hline(c, x1 + 2, x2 - 1, y2 - 1, lo);
      d.vline(c, x2 - 1, y1 + 2, y2 - 1, lo);
      if (on) d.frame(c, x1 + 3, y1 + 3, x2 - 3, y2 - 3, ink);
      return this.content(c, p, text, ink, cx + down, cy + down);
    }
    if (on && q.style !== "opaque") [face, ink] = [ink, face];
    if (down) [face, ink] = [ink, face];
    const o = { fill: face, outline: ink };
    if (q.style === "opaque") d.fill(c, x1, y1, x2, y2, face);
    else if (q.style === "rectangle") c.create_rectangle(x1, y1, x2, y2, o);
    else if (q.style === "shadow") {
      d.fill(c, x1 + 3, y1 + 3, x2 + 3, y2 + 3, ink);
      c.create_rectangle(x1, y1, x2, y2, o);
    } else if (q.style === "oval") c.create_oval(x1, y1, x2, y2, o);
    else this.roundBox(g, x1, y1, p.w - 1, p.h - 1, 8, face, ink);
    return this.content(c, p, text, ink, cx, cy);
  }
  // A button's picture and title, centred.
  content(c, p, text, ink, cx, cy) {
    const q = p.p, font = cardFont(q), lh = font.metrics(), im = this.image(q.icon), wrap = (w) => M.wrapLines(text, (s) => font.measure(s), w);
    const write = (lines, x, y, align) => lines.forEach((s, i) => this.text(c, s, q, ink, x, y + i * lh, align));
    if (!im) {
      const lines = text ? wrap(p.w - 6) : [];
      return write(lines, cx, cy - (lines.length * lh) / 2 + 1, "center");
    }
    let k = 1;
    while (k < 64 && (im.naturalWidth / k > p.w - 8 || im.naturalHeight / k > p.h - 8)) k++;
    const w = Math.round(im.naturalWidth / k), ht = Math.round(im.naturalHeight / k);
    const draw = (x, y) => {
      c.ctx.imageSmoothingEnabled = k > 1;
      c.ctx.drawImage(im, Math.round(x), Math.round(y), w, ht);
    };
    if (q.icon_pos === "only" || !text) return draw(cx - w / 2, cy - ht / 2);
    if (q.icon_pos === "above") {
      const top = cy - (ht + 3 + lh) / 2;
      draw(cx - w / 2, top);
      return write(wrap(p.w - 6), cx, top + ht + 3, "center");
    }
    const room = Math.max(10, p.w - w - 16), lines = wrap(room), wide = Math.max(...lines.map((s) => font.measure(s))), left = cx - (w + 6 + wide) / 2;
    draw(left, cy - ht / 2);
    return write(lines, left + w + 6, cy - (lines.length * lh) / 2 + 1);
  }

  field(c, p, card, look) {
    const q = p.p, x1 = p.x, y1 = p.y, x2 = p.x + p.w - 1, y2 = p.y + p.h - 1, clear = q.style === "transparent", back = colour(q.back, clear ? "" : "#ffffff"), fore = colour(q.fore, "#000000");
    if (q.style === "shadow") d.fill(c, x1 + 3, y1 + 3, x2 + 3, y2 + 3, "#000000");
    if (!clear || back) c.create_rectangle(x1, y1, x2, y2, { fill: back, outline: clear ? "" : "#000000" });
    const bar = q.style === "scroll" ? 16 : 0, key = `${card.id} ${p.id}`;
    const lines = M.richLines(card.get(p, "text"), card.get(p, "runs"), { ...q, fore }, (s, st) => cardFont(st).measure(s), (st) => cardFont(st).metrics(), p.w - 8 - bar);
    let page = 0, used = 0;
    for (const l of lines.toReversed()) {
      if ((used += l.height) > p.h - 6) break;
      page++;
    }
    const most = Math.max(0, lines.length - Math.max(1, page)), first = clamp(this.scroll.get(key) || 0, 0, most);
    this.scroll.set(key, first);
    if (look.editing !== p) {
      let y = y1 + 3;
      for (const l of lines.slice(first)) {
        if (y > y1 + 3 && y + l.height > y1 + p.h - 2) break;
        const left = x1 + 4, right = x2 - bar - 3;
        let x = q.align === "right" ? right - l.width : q.align === "center" ? Math.floor((left + right - l.width) / 2) : left;
        for (const [s, st] of l.segments) {
          this.text(c, s, st, colour(st.fore, fore), x, y + l.height - cardFont(st).metrics());
          x += cardFont(st).measure(s);
        }
        y += l.height;
      }
    }
    if (bar) {
      const sx = x2 - bar + 1, span = Math.max(1, p.h - 30), thumb = most ? Math.max(10, (span * page) / lines.length) : span, top = y1 + 14 + (most ? ((span - thumb) * first) / most : 0);
      c.create_rectangle(sx, y1, x2, y2, { fill: "#e0e0e0", outline: "#000000" });
      c.create_rectangle(sx + 2, Math.round(top), x2 - 2, Math.round(top + thumb), { fill: "#a0a0a0", outline: "#000000" });
      const m = (sx + x2) / 2;
      c.create_polygon(m, y1 + 4, m + 4, y1 + 9, m - 4, y1 + 9, { fill: "#000000" });
      c.create_polygon(m, y2 - 4, m + 4, y2 - 9, m - 4, y2 - 9, { fill: "#000000" });
    }
  }
}

// ==========================================================================
// Typing in a field: styled text in an editable box over the card
// ==========================================================================
class FieldEditor {
  constructor(text, runs, base, onchange) {
    this.base = base;
    this.onchange = onchange;
    this.past = [];
    this.future = [];
    this.sel = [text.length, text.length];
    const el = this.el = h("div.deck-editor", { spellcheck: false, tabIndex: 0, role: "textbox", ariaMultiLine: true });
    el.contentEditable = "true";
    try {
      el.contentEditable = "plaintext-only";
    } catch {
      // an older browser: ordinary editing, with the styles pasted text brings ignored
    }
    el.setAttribute("autocapitalize", "off");
    const font = cardFont(base);
    Object.assign(el.style, { font: font.css, lineHeight: font.metrics() + "px", color: colour(base.fore, "#000000"), background: colour(base.back, base.style === "transparent" ? "transparent" : "#ffffff"), textAlign: base.align || "left", textDecoration: base.underline ? "underline" : "" });
    this.put(text, runs, null);
    el.addEventListener("input", (e) => !e.isComposing && this.#changed());
    el.addEventListener("compositionend", () => this.#changed());
    this.watch = () => {
      const s = this.#where();
      if (s) this.sel = s;
    };
    document.addEventListener("selectionchange", this.watch);
  }
  end() {
    document.removeEventListener("selectionchange", this.watch);
    this.el.remove();
  }
  // Show text.  A last line break is always there, so that the caret can be
  // put on an empty last line.
  put(text, runs, sel = this.sel) {
    this.text = text;
    this.runs = M.clipRuns(runs, text.length);
    this.sel = sel?.map((i) => clamp(i, 0, text.length)) || [text.length, text.length];
    const cuts = [...new Set([0, text.length, ...this.runs.flatMap((r) => [r[0], r[1]])])].sort((a, b) => a - b), out = [];
    cuts.forEach((b, i) => {
      if (!i) return;
      const st = M.styleAt(this.runs, cuts[i - 1]), piece = text.slice(cuts[i - 1], b);
      if (!Object.keys(st).length) return out.push(piece);
      const all = M.styleOf(this.base, st), f = cardFont(all), s = h("span", { style: { font: f.css, color: colour(all.fore, ""), textDecoration: all.underline ? "underline" : "none", lineHeight: f.metrics() + "px" } }, piece);
      s.dataset.style = JSON.stringify(st);
      return out.push(s);
    });
    this.el.replaceChildren(...out, "\n");
    if (sel && this.el.isConnected) this.select(...this.sel);
  }
  #read(root) {
    let text = "";
    const runs = [];
    (function walk(n, st) {
      for (const k of n.childNodes) {
        if (k.nodeType === 3) {
          if (st) runs.push([text.length, text.length + k.data.length, st]);
          text += k.data;
        } else if (k.nodeName === "BR") text += "\n";
        else {
          if (/^(DIV|P)$/.test(k.nodeName) && text && !text.endsWith("\n")) text += "\n";
          walk(k, k.dataset?.style ? JSON.parse(k.dataset.style) : st);
        }
      }
    })(root, null);
    return { text, runs };
  }
  #where() {
    const s = getSelection();
    if (!s.rangeCount || !this.el.contains(s.anchorNode)) return null;
    const r = s.getRangeAt(0), upTo = (node, at) => {
      const q = document.createRange();
      q.setStart(this.el, 0);
      q.setEnd(node, at);
      return Math.min(this.text.length, this.#read(q.cloneContents()).text.length);
    };
    return [upTo(r.startContainer, r.startOffset), upTo(r.endContainer, r.endOffset)];
  }
  select(a, b) {
    const find = (i) => {
      const walk = document.createTreeWalker(this.el, NodeFilter.SHOW_TEXT);
      let n = walk.nextNode(), last = n;
      while (n) {
        if (i <= n.data.length) return [n, i];
        i -= n.data.length;
        last = n;
        n = walk.nextNode();
      }
      return [last || this.el, last ? last.data.length : 0];
    };
    getSelection().setBaseAndExtent(...find(a), ...find(b));
    this.sel = [a, b];
  }
  #keep() {
    this.past.push([this.text, this.runs, this.sel]);
    if (this.past.length > 300) this.past.shift();
    this.future = [];
  }
  #changed() {
    this.#keep();
    const got = this.#read(this.el), whole = got.text.endsWith("\n"), text = whole ? got.text.slice(0, -1) : got.text;
    this.text = text;
    this.runs = M.clipRuns(got.runs, text.length);
    this.sel = this.#where() || this.sel;
    if (!whole || this.el.querySelector("br, div")) this.put(text, this.runs);
    this.onchange();
  }
  // Put `s` in place of the selection (or of `range`), in the style there.
  type(s, range = this.sel) {
    this.#keep();
    const [a, b] = range, st = M.styleAt(this.runs, a > 0 ? a - 1 : a), grow = s.length - (b - a);
    const runs = this.runs.flatMap(([p, q, r]) => [[p, Math.min(q, a), r], [Math.max(p, b) + grow, q + grow, r]]).filter(([p, q]) => q > p);
    if (s && Object.keys(st).length) runs.push([a, a + s.length, st]);
    this.put(this.text.slice(0, a) + s + this.text.slice(b), runs, [a + s.length, a + s.length]);
    this.onchange();
  }
  // What an ordinary key does.
  key(k) {
    const [a, b] = this.sel;
    if (k.length === 1) this.type(k);
    else if (k === "Enter") this.type("\n");
    else if (a !== b) this.type("");
    else if (k === "Backspace" && a) this.type("", [a - 1, a]);
    else if (k === "Delete" && a < this.text.length) this.type("", [a, a + 1]);
  }
  style(change) {
    this.#keep();
    this.put(this.text, M.applyStyle(this.runs, ...this.sel, change, this.text.length));
    this.onchange();
  }
  travel(from, to) {
    if (!from.length) return;
    to.push([this.text, this.runs, this.sel]);
    this.put(...from.pop());
    this.onchange();
  }
  undo() {
    this.travel(this.past, this.future);
  }
  redo() {
    this.travel(this.future, this.past);
  }
}

// ==========================================================================
// The card window's contents
// ==========================================================================
const CURSORS = { nw: "nwse", n: "ns", ne: "nesw", e: "ew", se: "nwse", s: "ns", sw: "nesw", w: "ew" };
const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

export class CardView {
  constructor(deck) {
    Object.assign(this, { deck, k: 1, pressed: null, inside: false, cardPress: false, drag: null, hover: null, edit: null, poly: null, pointer: [0, 0], effect: null, flashing: null });
    this.artist = new Artist(() => this.paint());
    const at = (fn) => (x, y, e) => fn.call(this, Math.round(x / this.k), Math.round(y / this.k), e);
    this.stage = Stage((c, w) => this.draw(c, w), { width: 640, height: 400, down: at(this.down), move: at(this.move), up: at(this.up), hover: at(this.over), dbl: at(this.double), menu: at(this.context), wheel: at(this.wheel) });
    this.el = h("div.deck-card", this.stage);
  }
  paint() {
    soon(this.stage);
  }
  // Show cards of this size, smaller when the screen is small.
  fit(w, ht, k) {
    this.k = k;
    this.stage.size(Math.round(w * k), Math.round(ht * k));
    if (this.edit) this.#place();
  }
  snap(v) {
    return this.deck.snapOn ? Math.round(v / M.GRID) * M.GRID : Math.trunc(v);
  }
  editable() {
    const { card, editBg } = this.deck;
    return editBg ? card.bg.parts : card.parts;
  }
  shown() {
    const { card, editBg } = this.deck;
    return editBg ? card.bg.parts : card.allParts();
  }
  hitBrowse(x, y) {
    return this.shown().findLast((p) => p.visible && p.clickable && p.hit(x, y)) || null;
  }
  hitSelect(x, y) {
    return this.editable().findLast((p) => p.hit(x, y, 2)) || null;
  }
  handleAt(p, x, y) {
    const reach = 5 / Math.min(1, this.k);
    return M.handlePoints(p).find(([, a, b]) => Math.abs(a - x) <= reach && Math.abs(b - y) <= reach)?.[0] || null;
  }

  // ------------------------------------------------------------ painting
  draw(c) {
    const { deck } = this, { stack, card, tool } = deck, g = c.ctx, w = stack.w, ht = stack.h;
    g.save();
    g.scale(this.k, this.k);
    this.artist.card(c, card, { w, h: ht, pressed: this.inside ? this.pressed : null, editing: this.edit?.part, outlines: tool !== "browse" || deck.showButtons, bgOnly: deck.editBg });
    if (this.flashing && this.shown().includes(this.flashing)) {
      const p = this.flashing;
      c.create_rectangle(p.x - 4, p.y - 4, p.x + p.w + 4, p.y + p.h + 4, { outline: "#e02020", width: 3 });
    }
    if (M.isPaint(tool)) {
      if (deck.paintSel && this.drag?.mode !== "pmove") this.ants(g, ...deck.paintSel);
    } else if (tool !== "browse") this.selection(c);
    this.rubber(c);
    if (this.effect) this.effectFrame(g, w, ht);
    g.restore();
  }
  ants(g, x, y, w, ht, ink = "#000000", shape = "rect") {
    g.save();
    g.lineWidth = 1;
    g.beginPath();
    if (shape === "oval") g.ellipse(x + w / 2 + 0.5, y + ht / 2 + 0.5, Math.abs(w / 2), Math.abs(ht / 2), 0, 0, 7);
    else if (shape === "line") {
      g.moveTo(x + 0.5, y + 0.5);
      g.lineTo(x + w + 0.5, y + ht + 0.5);
    } else g.rect(x + 0.5, y + 0.5, w, ht);
    g.strokeStyle = "#ffffff";
    g.stroke();
    g.strokeStyle = ink;
    g.setLineDash([4, 3]);
    g.stroke();
    g.restore();
  }
  selection(c) {
    const list = this.editable(), sel = this.deck.sel.filter((p) => list.includes(p));
    for (const p of sel) this.ants(c.ctx, p.x - 1, p.y - 1, p.w + 2, p.h + 2);
    if (sel.length !== 1) return;
    for (const [, x, y] of M.handlePoints(sel[0])) {
      d.fill(c, x - 4, y - 4, x + 4, y + 4, "#ffffff");
      d.fill(c, x - 3, y - 3, x + 3, y + 3, "#000000");
    }
  }
  rubber(c) {
    const dr = this.drag, g = c.ctx, blue = "#3070d0";
    if (dr?.moved && ["create", "marquee", "psel", "pshape"].includes(dr.mode)) {
      const [x0, y0, x1, y1] = this.ends(dr), kind = dr.mode === "psel" || dr.mode === "marquee" ? "" : dr.tool.replace("p_", "");
      if (kind === "line") this.ants(g, x0, y0, x1 - x0, y1 - y0, blue, "line");
      else this.ants(g, Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.abs(y1 - y0), dr.mode === "pshape" ? blue : "#000000", kind);
    } else if (dr?.mode === "pencil" && dr.pts.length > 1) c.create_line(...dr.pts.flat(), { fill: blue });
    else if (dr?.mode === "pmove") {
      const [x, y, w, ht] = dr.rect;
      g.imageSmoothingEnabled = false;
      g.drawImage(dr.buf.image, x + dr.dx, y + dr.dy);
      this.ants(g, x + dr.dx, y + dr.dy, w, ht);
    }
    if (this.poly) c.create_line(...this.poly.flat(), ...this.pointer, { fill: blue, dash: [4, 3] });
  }
  // The ends of a line or box being dragged out, Shift making it true.
  ends({ x0, y0, x1, y1, tool, shift, mode }) {
    if (shift && mode === "pshape") [x1, y1] = (tool === "p_line" ? M.constrainLine : M.constrainSquare)(x0, y0, x1, y1);
    return [x0, y0, x1, y1];
  }
  // Ring an object for a moment so that the eye finds it.
  flash(part) {
    this.flashing = part;
    this.paint();
    clearTimeout(this.flashTimer);
    this.flashTimer = setTimeout(() => {
      this.flashing = null;
      this.paint();
    }, 1600);
  }

  // ------------------------------------------------------------ visual effects
  play(old, [name, speed]) {
    this.effect = null;
    const { deck } = this, { stack } = deck, k = this.k * dpr();
    if (deck.tool !== "browse" || document.hidden) return;
    this.effect = { name, ms: M.EFFECT_MS[speed], from: performance.now(), k, old: this.artist.picture(old, stack.w, stack.h, k), new: this.artist.picture(deck.card, stack.w, stack.h, k) };
    this.paint();
  }
  effectFrame(g, w, ht) {
    const fx = this.effect, p = (performance.now() - fx.from) / fx.ms;
    if (p >= 1) return (this.effect = null);
    for (const [which, [x, y, cw, ch, sx, sy]] of Object.entries(M.effectGeometry(fx.name, p, w, ht))) {
      if (cw < 1 || ch < 1) continue;
      const im = fx[which], s = im.width / w;
      g.drawImage(im, sx * s, sy * s, cw * s, ch * s, x, y, cw, ch);
    }
    return requestAnimationFrame(() => this.paint());
  }

  // ------------------------------------------------------------ typing in a field
  beginEdit(part) {
    if (this.edit?.part === part) return;
    this.endEdit();
    const { deck } = this, { card, engine } = deck;
    const ed = new FieldEditor(card.get(part, "text"), card.get(part, "runs"), part.p, () => {
      card.set(part, "text", ed.text);
      card.set(part, "runs", ed.runs);
      deck.markDirty();
      engine.tell(part, "textChange");
    });
    this.edit = { part, card, ed };
    ed.el.addEventListener("keydown", (e) => this.#editKey(e, part, ed));
    this.el.append(ed.el);
    this.#place();
    ed.el.focus({ preventScroll: true });
    ed.select(...ed.sel);
    engine.tell(part, "openField");
    this.paint();
  }
  #editKey(e, part, ed) {
    if (e.isComposing) return;
    const { engine } = this.deck, cmd = e.metaKey || e.ctrlKey, key = e.key, done = () => {
      e.preventDefault();
      e.stopPropagation();
    };
    if (cmd && key.toLowerCase() === "z") {
      done();
      return e.shiftKey ? ed.redo() : ed.undo();
    }
    if (key === "Escape") {
      done();
      return this.endEdit();
    }
    if (key === "Tab" && !cmd && !e.altKey) { // on to the next field that can be typed in
      done();
      const all = this.shown().filter((p) => p.kind === "field" && p.visible && !p.p.locked), next = all[(all.indexOf(part) + (e.shiftKey ? all.length - 1 : 1)) % all.length];
      if (next !== part) this.beginEdit(next);
      return undefined;
    }
    if (cmd || e.altKey) return undefined;
    const edits = key.length === 1 || ["Enter", "Backspace", "Delete"].includes(key);
    if (engine.wants(part, "keyDown")) {
      if (edits) done();
      engine.tell(part, "keyDown", key).then((r) => r !== false && edits && this.edit?.ed === ed && ed.key(key));
    } else if (key === "Enter") {
      done();
      ed.key(key);
    }
    return undefined;
  }
  #place() {
    const { part, ed } = this.edit, bar = part.p.style === "scroll" ? 16 : 0, k = this.k;
    Object.assign(ed.el.style, { left: (part.x + 2) * k + "px", top: (part.y + 2) * k + "px", width: part.w - 4 - bar + "px", height: part.h - 4 + "px", transform: k === 1 ? "" : `scale(${k})` });
  }
  // quiet: leave it to the caller to tell the field.
  endEdit(quiet = false) {
    const e = this.edit;
    if (!e) return null;
    this.edit = null;
    const held = e.ed.el.contains(document.activeElement);
    e.ed.end();
    if (held) this.deck.win.el.focus({ preventScroll: true });
    if (!quiet && e.card === this.deck.card) this.deck.engine.tell(e.part, "closeField");
    this.paint();
    return e.part;
  }
  // After a script changed something: show it in the field being typed in.
  refresh() {
    const e = this.edit;
    if (e) {
      if (!e.card.allParts().includes(e.part)) this.endEdit();
      else {
        const text = e.card.get(e.part, "text"), runs = e.card.get(e.part, "runs");
        if (text !== e.ed.text) e.ed.put(text, runs, [text.length, text.length]);
        this.#place();
      }
    }
    this.paint();
  }

  // ------------------------------------------------------------ the pointer
  // Nothing happens while an effect plays or a script is stopped in the debugger.
  get blocked() {
    return !!this.effect || !!this.deck.engine.paused;
  }
  down(x, y, e) {
    if (this.blocked || e.button) return false;
    this.endEdit();
    this.deck.win.el.focus({ preventScroll: true });
    this.pointer = [x, y];
    const { tool } = this.deck;
    if (tool === "browse") this.browseDown(x, y);
    else if (tool === "select") this.selectDown(x, y, e);
    else if (M.isPaint(tool)) this.paintDown(x, y, e, tool);
    else this.createDown(x, y, tool);
    return true;
  }
  move(x, y, e) {
    this.pointer = [x, y];
    if (this.deck.tool === "browse") this.browseMove(x, y);
    else if (this.drag) this.dragMove(x, y, e);
  }
  up(x, y, e) {
    if (this.deck.tool === "browse") this.browseUp(x, y);
    else if (this.drag) this.dragUp(x, y, e);
  }
  double(x, y) {
    const { deck } = this;
    if (deck.tool === "poly") this.finishPoly();
    else if (deck.tool === "select") {
      const p = this.hitSelect(x, y);
      if (p) {
        deck.select([p]);
        deck.objectInfo(p);
      }
    } else if (deck.tool === "browse" && !this.blocked) {
      const p = this.hitBrowse(x, y);
      if (!p || !this.edit) deck.engine.tell(p || deck.card, "mouseDoubleClick", x, y);
    }
  }

  // ---- Browse
  browseDown(x, y) {
    const { deck } = this, part = this.hitBrowse(x, y);
    Object.assign(this, { pressed: part, inside: true, cardPress: !part });
    if (part?.kind === "field" && part.p.style === "scroll" && x >= part.x + part.w - 16) {
      this.pressed = null;
      return this.scrollBy(part, y < part.y + part.h / 2 ? -3 : 3);
    }
    deck.engine.tell(part || deck.card, "mouseDown", x, y);
    return this.paint();
  }
  browseMove(x, y) {
    const part = this.pressed, inside = !!part?.hit(x, y);
    if (part && inside !== this.inside) {
      this.inside = inside;
      this.paint();
    }
    if (part || this.cardPress) this.deck.engine.tell(part || this.deck.card, "mouseDrag", x, y);
  }
  browseUp(x, y) {
    const { deck } = this, { engine } = deck, part = this.pressed, own = this.cardPress;
    this.pressed = null;
    this.cardPress = false;
    this.paint();
    if (!part) return own && engine.tell(deck.card, "mouseUp", x, y);
    if (!deck.card.allParts().includes(part) || !part.hit(x, y)) return undefined;
    if (part.kind === "field" && !part.p.locked) return this.beginEdit(part);
    const { card } = deck;
    return engine.enabled ? engine.post(() => card === deck.card && engine.clickPart(card, part, x, y)) : engine.clickPart(card, part);
  }
  over(x, y) {
    this.pointer = [x, y];
    const { deck } = this, { engine } = deck, out = x < 0, style = this.stage.style;
    if (this.blocked) return;
    if (deck.tool === "browse") {
      const part = out ? null : this.hitBrowse(x, y);
      this.setHover(part);
      if (out) return;
      engine.tell(part || deck.card, "mouseMove", x, y);
      if (part) engine.tell(part, "mouseWithin", x, y);
      style.cursor = part?.kind === "button" ? "pointer" : part && !part.p.locked ? "text" : "";
    } else if (deck.tool === "select") {
      const at = !out && deck.sel.length === 1 && this.handleAt(deck.sel[0], x, y);
      style.cursor = at ? CURSORS[at] + "-resize" : "";
    } else {
      style.cursor = "crosshair";
      if (this.poly) this.paint();
    }
  }
  setHover(part) {
    if (part === this.hover) return;
    const { card, engine } = this.deck, old = this.hover;
    this.hover = part;
    if (old && card.allParts().includes(old)) engine.tell(old, "mouseLeave");
    if (part) engine.tell(part, "mouseEnter");
  }
  scrollBy(part, n) {
    const key = `${this.deck.card.id} ${part.id}`;
    this.artist.scroll.set(key, Math.max(0, (this.artist.scroll.get(key) || 0) + n));
    this.paint();
  }
  wheel(x, y, e) {
    const p = this.hitBrowse(x, y);
    if (p?.kind === "field" && p.p.style === "scroll") this.scrollBy(p, Math.sign(e.deltaY));
  }
  // Keys for the card (a field being typed in sees its own first).
  key(e) {
    const { deck } = this, { key } = e, { sel, tool } = deck, erase = key === "Delete" || key === "Backspace";
    if (this.blocked || e.metaKey || e.ctrlKey || e.altKey) return;
    if (tool === "browse") {
      if (!["Shift", "CapsLock"].includes(key)) deck.engine.tell(deck.card, "keyDown", key);
      return;
    }
    const step = e.shiftKey ? M.GRID : 1, to = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[key];
    if (erase) deck.deleteSelection();
    else if (key === "Escape") {
      this.poly = deck.paintSel = null;
      deck.select([]);
    } else if (key === "Enter" && this.poly) this.finishPoly();
    else if (to && sel.length) deck.nudge(...to);
    else return;
    e.preventDefault();
  }

  // ---- Select, and drawing new objects
  selectDown(x, y, e) {
    const { deck } = this, more = e.shiftKey, at = deck.sel.length === 1 && !more && this.handleAt(deck.sel[0], x, y);
    if (at) {
      const p = deck.sel[0];
      this.drag = { mode: "resize", handle: at, part: p, x0: x, y0: y, rect: [p.x, p.y, p.w, p.h] };
      return;
    }
    const part = this.hitSelect(x, y);
    if (part && more) return deck.select(deck.sel.includes(part) ? deck.sel.filter((q) => q !== part) : [...deck.sel, part]);
    if (part && !deck.sel.includes(part)) deck.select([part]);
    if (!part && !more) deck.select([]);
    this.drag = part ? { mode: "move", x0: x, y0: y, from: deck.sel.map((q) => [q, q.x, q.y]) } : { mode: "marquee", x0: x, y0: y, x1: x, y1: y };
  }
  createDown(x, y, tool) {
    const at = [this.snap(x), this.snap(y)];
    if (tool === "poly") {
      if (this.poly?.length >= 3 && near(at, this.poly[0]) < 8) return this.finishPoly();
      if (!this.poly || near(at, this.poly.at(-1)) > 0) this.poly = [...(this.poly || []), at];
      return this.paint();
    }
    this.drag = { mode: "create", tool, x0: at[0], y0: at[1], x1: at[0], y1: at[1] };
    return undefined;
  }
  dragMove(x, y, e) {
    const { deck } = this, dr = this.drag, far = Math.abs(x - dr.x0) + Math.abs(y - dr.y0) >= 3, first = !dr.moved && far;
    if (dr.mode === "stroke" || dr.mode === "pmove" || dr.mode === "pshape" || dr.mode === "psel") return this.paintMove(x, y, e, far);
    if (far) dr.moved = true;
    if (dr.mode === "move" && dr.moved) {
      if (first) deck.checkpoint();
      for (const [q, ox, oy] of dr.from) [q.x, q.y] = [this.snap(ox + x - dr.x0), this.snap(oy + y - dr.y0)];
    } else if (dr.mode === "resize" && dr.moved) {
      if (first) deck.checkpoint();
      [dr.part.x, dr.part.y, dr.part.w, dr.part.h] = M.resized(dr.rect, dr.handle, x - dr.x0, y - dr.y0, (v) => this.snap(v));
    } else [dr.x1, dr.y1] = dr.mode === "create" ? [this.snap(x), this.snap(y)] : [x, y];
    return this.paint();
  }
  dragUp() {
    const { deck } = this, dr = this.drag;
    this.drag = null;
    if (["stroke", "pmove", "pshape", "psel"].includes(dr.mode)) this.paintUp(dr);
    else if (dr.mode === "marquee" && dr.moved) {
      const [a, b] = [Math.min(dr.x0, dr.x1), Math.max(dr.x0, dr.x1)], [t, u] = [Math.min(dr.y0, dr.y1), Math.max(dr.y0, dr.y1)];
      deck.select([...new Set([...deck.sel, ...this.editable().filter((p) => p.x < b && p.x + p.w > a && p.y < u && p.y + p.h > t)])]);
    } else if (dr.mode === "create") deck.finishCreate(dr);
    this.paint();
  }
  finishPoly() {
    const pts = this.poly;
    this.poly = null;
    if (pts?.length >= 3) {
      const [x, y, w, ht, fr] = M.normalise(pts);
      this.deck.addPart("poly", x, y, w, ht, { pts: fr });
    } else this.paint();
  }
  context(x, y, e) {
    const { deck } = this;
    if (deck.tool === "browse" || M.isPaint(deck.tool)) return;
    const p = this.hitSelect(x, y);
    if (p && !deck.sel.includes(p)) deck.select([p]);
    deck.contextMenu(e, p);
  }

  // ---- the paint tools
  stroke(layer, tool, a, b) {
    const { paintSize: n, paintRgba: ink } = this.deck;
    if (tool === "p_pencil") layer.line(...a, ...b, 1, ink);
    else if (tool === "p_brush") layer.line(...a, ...b, n, ink);
    else if (tool === "p_eraser") layer.line(...a, ...b, Math.max(6, n * 3), [0, 0, 0, 0]);
    else layer.spray(...b, Math.max(6, n * 3), ink, 10 + n * 2);
  }
  paintDown(x, y, e, tool) {
    const { deck } = this, sel = deck.paintSel;
    if (tool === "p_select") {
      if (sel && x >= sel[0] && x < sel[0] + sel[2] && y >= sel[1] && y < sel[1] + sel[3]) {
        const layer = deck.paintLayer(true), buf = layer.crop(...sel);
        if (buf) {
          deck.checkpoint();
          if (!e.altKey) layer.clearRect(...sel);
          this.drag = { mode: "pmove", buf, rect: sel, x0: x, y0: y, dx: 0, dy: 0 };
          return this.paint();
        }
      }
      deck.paintSel = null;
      this.drag = { mode: "psel", x0: x, y0: y, x1: x, y1: y };
      return this.paint();
    }
    if (tool === "p_fill") {
      deck.checkpoint();
      deck.paintLayer(true).flood(x, y, deck.paintRgba);
    } else if (["p_line", "p_rect", "p_oval"].includes(tool)) this.drag = { mode: "pshape", tool, x0: x, y0: y, x1: x, y1: y, shift: e.shiftKey };
    else {
      deck.checkpoint();
      this.drag = { mode: "stroke", tool, last: [x, y] };
      this.stroke(deck.paintLayer(true), tool, [x, y], [x, y]);
    }
    return this.paint();
  }
  paintMove(x, y, e, far) {
    const dr = this.drag;
    if (dr.mode === "stroke") {
      this.stroke(this.deck.paintLayer(true), dr.tool, dr.last, [x, y]);
      dr.last = [x, y];
    } else if (dr.mode === "pmove") [dr.dx, dr.dy] = [x - dr.x0, y - dr.y0];
    else Object.assign(dr, { x1: x, y1: y, shift: e.shiftKey, moved: dr.moved || far });
    this.paint();
  }
  paintUp(dr) {
    const { deck } = this, { stack } = deck;
    if (dr.mode === "pmove") {
      const [x, y, w, ht] = dr.rect;
      deck.paintLayer(true).paste(dr.buf, x + dr.dx, y + dr.dy);
      deck.paintSel = [x + dr.dx, y + dr.dy, w, ht];
    } else if (dr.mode === "psel") {
      const x0 = Math.max(0, Math.min(dr.x0, dr.x1)), y0 = Math.max(0, Math.min(dr.y0, dr.y1)), x1 = Math.min(stack.w, Math.max(dr.x0, dr.x1)), y1 = Math.min(stack.h, Math.max(dr.y0, dr.y1));
      deck.paintSel = dr.moved && x1 > x0 && y1 > y0 ? [x0, y0, x1 - x0, y1 - y0] : null;
    } else if (dr.mode === "pshape" && dr.moved) {
      deck.checkpoint();
      const layer = deck.paintLayer(true), args = [...this.ends(dr), deck.paintSize, deck.paintRgba];
      if (dr.tool === "p_line") layer.line(...args);
      else layer[dr.tool === "p_rect" ? "rect" : "oval"](...args, deck.paintFill ? deck.paintRgba : null);
    }
    deck.cardsChanged();
  }
}
