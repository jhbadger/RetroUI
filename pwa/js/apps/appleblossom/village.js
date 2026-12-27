// Apple Blossom Village's own play area and window: tilerpg/table.js's, with what
// this game asks of them besides (see TkScreen and TkShell in the Python).
import { h } from "../../ui.js";
import { activeWindow } from "../../windows.js";
import { $D, $f } from "../grognard/py.js";
import { JUST_A_KEY, Screen, Table, keysym } from "../tilerpg/table.js";

// --------------------------------------------------------------- pictures
// Rows of colours, painted when first looked at: the game makes thousands as a season
// starts, and shows a few dozen.  A picture can be another one, bigger.
class Picture {
  constructor(rows, z = 1, of = null) {
    Object.assign(this, { rows, z, of, made: null });
  }
  get canvas() {
    if (this.of) return this.of.canvas;
    if (this.made) return this.made;
    const { rows } = this, w = rows[0].length, el = (this.made = document.createElement("canvas"));
    [el.width, el.height] = [w, rows.length];
    const pen = el.getContext("2d"), data = pen.createImageData(w, rows.length), to = new Uint32Array(data.data.buffer);
    rows.forEach((r, y) => r.forEach((c, x) => {
      if (!c) return;
      const v = parseInt(c.slice(1), 16);
      to[y * w + x] = 0xff000000 | ((v & 255) << 16) | (v & 0xff00) | (v >> 16);
    }));
    pen.putImageData(data, 0, 0);
    return el;
  }
}

// A line at a time, words kept whole where they fit, as Tk wraps print.
function wrapped(text, width, wide) {
  const out = [];
  for (const para of text.split("\n")) {
    let left = para;
    while (width && left && wide(left) > width) {
      let lo = 1, hi = left.length; // how many letters fit
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (wide(left.slice(0, mid)) <= width) lo = mid;
        else hi = mid - 1;
      }
      const gap = left[lo] === " " ? lo : left.lastIndexOf(" ", lo - 1);
      out.push(left.slice(0, gap > 0 ? gap : lo));
      left = left.slice(gap > 0 ? gap + 1 : lo);
    }
    out.push(left);
  }
  return out;
}

// ---------------------------------------------------------- the play area
export class Village extends Screen {
  constructor(gold) {
    super();
    Object.assign(this, { gold, mark: null, layers: { weather: [], overlay: [] }, sizes: new Map() });
    this.measure = this.measure.bind(this); // (the menus take it by itself)
  }
  listen() {} // (the window tells the game of a new size)
  make_image(rows, z = 1) {
    return new Picture(rows, z);
  }
  paint_image(img, rows) {
    Object.assign(img, { rows, made: null });
    this.soon();
  }
  zoom_image(img, z) {
    return new Picture(null, z, img);
  }
  zoom_into(big, img, z) {
    Object.assign(big, { of: img, z });
    this.soon();
  }
  tile(img) {
    return [img.canvas, 0, 0];
  }

  // Print.
  measure(font, s) {
    this.ink.font = this.font(font);
    return Math.ceil(this.ink.measureText(s).width);
  }
  metrics(font) {
    const key = this.font(font);
    let got = this.sizes.get(key);
    if (!got) {
      this.ink.font = key;
      const m = this.ink.measureText("Mg"), up = Math.ceil(m.fontBoundingBoxAscent);
      this.sizes.set(key, (got = [up, up + Math.ceil(m.fontBoundingBoxDescent)]));
    }
    return got;
  }
  lines(text, font, width) {
    this.ink.font = this.font(font);
    const wide = (s) => this.ink.measureText(s).width, lines = wrapped(text, width, wide);
    return [lines, Math.ceil(Math.max(...lines.map(wide)))];
  }
  text_box(s, font, x = 0, y = 0, width = null) {
    if (!s) return null;
    const [lines, w] = this.lines(s, font, width);
    return [Math.floor(x), Math.floor(y), Math.floor(x) + w, Math.floor(y) + lines.length * this.metrics(font)[1]];
  }
  text_size(s, font, width = null) {
    const box = this.text_box(s, font, 0, 0, width);
    return box ? [box[2], box[3]] : [0, this.metrics(font)[1]];
  }

  // The squares: three pictures each, the last whoever stands there.
  grid_build(cols, rows, ox, oy, ts) {
    this.grid(cols, rows, ox, oy, ts);
    this.mark = null;
    this.layers = { weather: [], overlay: [] };
  }
  grid_set(index, layer, img) {
    this.cell(index, layer, img);
  }
  cursor(rect) {
    this.mark = rect;
    this.soon();
  }
  effect(x, y, img) {
    this.sprite("fx", x, y, img);
  }

  // Over them, the weather, and over that everything else.
  clear(layer = "overlay") {
    this.layers[layer] = [];
    this.soon();
  }
  has(layer) {
    return this.layers[layer].length > 0;
  }
  lift() {} // (the overlay is always on top)
  put(layer, paint) {
    this.layers[layer].push(paint);
    this.soon();
  }
  // A shape, filled and then gone round; Tk's own colour for a line is black.
  shape(layer, fill, outline, width, path) {
    this.put(layer, (g) => {
      g.beginPath();
      path(g);
      if (fill) {
        g.fillStyle = fill;
        g.fill();
      }
      if (outline !== "") {
        g.strokeStyle = outline ?? "#000";
        g.lineWidth = width;
        g.stroke();
      }
    });
  }
  text(x, y, text = "", font = null, fill = null, anchor = "center", width = 0, justify = "left", layer = "overlay") {
    if (!text) return;
    const [lines, w] = this.lines(text, font, width), [up, lh] = this.metrics(font), ht = lines.length * lh, at = anchor === "center" ? "" : anchor;
    const left = at.includes("w") ? x : at.includes("e") ? x - w : x - w / 2, top = at.includes("n") ? y : at.includes("s") ? y - ht : y - ht / 2;
    const slack = { left: 0, center: 0.5, right: 1 }[justify], css = this.font(font);
    this.put(layer, (g) => {
      g.font = css;
      g.fillStyle = fill ?? "#000";
      g.textBaseline = "alphabetic";
      lines.forEach((s, i) => g.fillText(s, left + (slack && slack * (w - g.measureText(s).width)), top + i * lh + up));
    });
  }
  rect(x0, y0, x1, y1, fill = "", outline = null, width = 1, layer = "overlay") {
    this.shape(layer, fill, outline, width, (g) => g.rect(x0, y0, x1 - x0, y1 - y0));
  }
  oval(x0, y0, x1, y1, fill = "", outline = null, width = 1, layer = "overlay") {
    this.shape(layer, fill, outline, width, (g) => g.ellipse((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, 0, 0, 2 * Math.PI));
  }
  line(x0, y0, x1, y1, fill = null, width = 1, layer = "overlay") {
    this.shape(layer, "", fill, width, (g) => (g.moveTo(x0, y0), g.lineTo(x1, y1)));
  }
  // Smooth, it curves from the middle of each side to the middle of the next; a corner
  // given twice stays a corner.
  polygon(points, fill = null, outline = "", width = 1, smooth = false, layer = "overlay") {
    const all = points.flat(), at = Array.from({ length: all.length / 2 }, (_, i) => [all[2 * i], all[2 * i + 1]]), n = at.length;
    this.shape(layer, fill ?? "#000", outline, width, (g) => {
      if (smooth) at.forEach(([x, y], i) => {
        const [x1, y1] = at[(i + 1) % n], [x0, y0] = at[(i + n - 1) % n];
        if (!i) g.moveTo((x0 + x) / 2, (y0 + y) / 2);
        g.quadraticCurveTo(x, y, (x + x1) / 2, (y + y1) / 2);
      });
      else at.forEach(([x, y]) => g.lineTo(x, y));
      g.closePath();
    });
  }
  image(x, y, image = null, anchor = "center", layer = "overlay") {
    const pic = image.canvas, w = pic.width * image.z, ht = pic.height * image.z;
    const left = anchor.includes("w") ? x : x - w / 2, top = anchor.includes("n") ? y : y - ht / 2;
    this.put(layer, (g) => g.drawImage(pic, left, top, w, ht));
  }
  draw() {
    const { mark, layers } = this, frame = mark && ((g) => {
      g.strokeStyle = this.gold;
      g.lineWidth = 2;
      g.strokeRect(mark[0], mark[1], mark[2] - mark[0], mark[3] - mark[1]);
    });
    this.over = [...(frame ? [frame] : []), ...layers.weather, ...layers.overlay];
    super.draw();
  }
}
const SHAPE = ["x0", "y0", "x1", "y1", "fill", "outline", "width", "layer"], proto = Village.prototype;
for (const [name, args] of Object.entries({
  text_box: ["s", "font", "x", "y", "width"], text_size: ["s", "font", "width"], text: ["x", "y", "text", "font", "fill", "anchor", "width", "justify", "layer"],
  rect: SHAPE, oval: SHAPE, line: ["x0", "y0", "x1", "y1", "fill", "width", "layer"], polygon: ["points", "fill", "outline", "width", "smooth", "layer"],
  image: ["x", "y", "image", "anchor", "layer"], clear: ["layer"], make_image: ["rows", "z"],
})) $f(proto[name], args);

// ------------------------------------------------- the window round it
// Key makes the game's key presses.  Names are typed just where they show, over the
// play area, as well as in the entry under it.
export class Farm extends Table {
  constructor({ Key, ...more }) {
    super(more);
    const { entry, screen, shell } = this, prompt = this.talk.querySelector("label");
    prompt.textContent = more.ask;
    const inline = h("input.pen-entry.abv-name", { ariaLabel: "The name", hidden: true, maxLength: 40, autocomplete: "off", autocapitalize: "words", spellcheck: false, enterKeyHint: "done" });
    Object.assign(this, { Key, inline, typing_to: entry });
    this.host.append(inline);
    // (the browser's own menu has nothing for a game)
    const place = ([x0, y0, x1, y1]) => Object.assign(inline.style, { left: x0 + "px", top: y0 + "px", width: x1 - x0 + "px", height: y1 - y0 + "px" });
    Object.assign(shell, {
      listen() {},
      build: $f((game, buttons) => this.build(game, buttons), ["game", "buttons", "big"]),
      show_entry: $f((say = null, text = null, select = false, focus = false, box = null, font = null) => {
        const el = (this.typing_to = box ? inline : entry);
        if (box) {
          inline.hidden = false;
          if (font) inline.style.font = screen.font(font);
          place(box);
        } else {
          this.talk.hidden = false;
          this.log.scrollTop = this.log.scrollHeight;
        }
        if (say !== null) prompt.textContent = say;
        if (text !== null) el.value = text;
        if (focus) el.focus({ preventScroll: true });
        if (select) el.select();
        this.see();
      }, ["prompt", "text", "select", "focus", "box", "font"]),
      move_entry: place,
      hide_entry: $f((say = null) => {
        if (say !== null) prompt.textContent = say;
        if (this.talk.hidden && inline.hidden) return;
        const had = [entry, inline].includes(document.activeElement);
        this.talk.hidden = inline.hidden = true;
        if (had) this.focus();
        this.see();
      }, ["prompt"]),
      take_entry: () => {
        const el = this.typing_to, s = el.value;
        el.value = "";
        return s;
      },
      type_into_entry: (char) => {
        this.typing_to = entry;
        entry.focus({ preventScroll: true });
        entry.value += char;
      },
      focus_play: () => {
        if (activeWindow()?.focusEl === screen.el) this.focus();
      },
    });
  }
  // Awake once there is a farm, or somebody to have one.
  get awake() {
    return !!this.game && (this.started || !!this.game.creating);
  }
  tap(x, y) {
    if (!this.awake) return;
    this.run(() => this.game.tapped(x, y));
    const { game } = this;
    if (!this.over && !game.talk && game.naming === null && !game.creating?.get("typing")) this.focus();
  }
  // Nothing from the window's menus in the midst of something.
  ready() {
    const g = this.game;
    if (g.busy || g.talk || g.creating || g.naming !== null) return false;
    Object.assign(g, { walking: null, menu: null, aim: false });
    return true;
  }
  key(e, typing) {
    if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || !this.awake || JUST_A_KEY.test(e.key)) return;
    const { game, entry, inline, Key } = this, press = (inside) => this.run(() => game.on_key(Key(e.shiftKey && e.key === "Tab" ? "ISO_Left_Tab" : keysym(e), e.key.length === 1 ? e.key : "", false, inside)));
    if (typing) {
      if (e.target !== entry && e.target !== inline) return;
      if (e.isComposing) return;
      if (e.key === "Enter") this.run(() => game.on_entry());
      else if (e.key === "Escape") this.run(() => game.on_entry_escape());
      else if (e.key === "ArrowUp" || e.key === "ArrowDown") press(true);
      else return;
    } else if (game.naming !== null && e.key !== "Escape" && (e.key.length === 1 || e.key === "Enter")) {
      entry.focus({ preventScroll: true }); // (somebody tapped elsewhere before typing)
      return;
    } else press(false);
    e.preventDefault();
  }
}

// What colours the log's lines have, by their tags; the Python has them in its window.
export const tags = (M) => new $D([["info", M.INK_DIM], ["talk", M.TALK], ["you", M.ACCENT], ["bad", M.BAD], ["good", M.GOOD], ["gold", M.GOLD], ["heart", M.HEARTC], ["quest", M.ACCENT]]);
