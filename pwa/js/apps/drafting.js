// Drafting: drawing with lines and shapes that stay movable.  After demo_drafting.py.
import * as fs from "../fs.js";
import * as d from "../draw.js";
import * as B from "../bits.js";
import { getTheme } from "../theme.js";
import { Button, Label, Radio, Scrollbar, Stage, Var, clamp, col, h, row, soon, spring } from "../ui.js";
import { alert, confirm, dialog, openFile, saveFile } from "../dialogs.js";
import { round } from "../pyish.js";
import { beep } from "../sound.js";
import { accessoryItems, bitPages, copyItem, fontMenus, holdMenu, itemPicture, mods, pasteItem, pictureItem, printPages } from "../accessories.js";
import { Doc, toBlob } from "./common.js";
import * as O from "./drafting-objects.js";

const { Bits, BLACK, WHITE, GRAY, show, write, every8 } = B;
const { bounds, union, each, shift, remap, layout, clone } = O;
const PENS = [0, 1, 2, 4, 6], CLOSED = ["rect", "rrect", "oval", "poly", "free"], RULER = 17;
const TOOLS = [["arrow", "Pointer"], ["text", "Text"], ["hv", "Level and upright lines"], ["line", "Line"], ["rect", "Rectangle"],
  ["rrect", "Rounded rectangle"], ["oval", "Oval"], ["arc", "Arc"], ["free", "Freehand"], ["poly", "Polygon"]];
const NAMES = Object.fromEntries(TOOLS);
const ARROW = "K.......... KK......... KKK........ KKKK....... KKKKK...... KKKKKK..... KKKKKKK.... KKKKKKKK... KKKKKK..... KK.KKK..... K...KK..... ....KKK.... .....KK....";
const LETTER = "......KK...... ......KK...... .....KKKK..... .....K.KK..... ....K..KKK.... ....K...KK.... ...KKKKKKK.... ...K....KKK... ..K......KK... ..K......KKK.. KKKK....KKKKKK";
const SAMPLES = {
  hv: [{ k: "line", pts: [[10, 1], [10, 13]] }, { k: "line", pts: [[3, 7], [17, 7]] }], line: [{ k: "line", pts: [[2, 1], [17, 13]] }],
  rect: [{ k: "rect", box: [2, 2, 17, 12] }], rrect: [{ k: "rrect", box: [2, 2, 17, 12], r: 5 }], oval: [{ k: "oval", box: [2, 1, 17, 13] }],
  arc: [{ k: "arc", box: [-12, 2, 16, 24], start: 90, extent: -90 }], free: [{ k: "free", pts: [[2, 10], [4, 0], [8, 14], [12, 1], [14, 14], [18, 5]], smooth: true }],
  poly: [{ k: "poly", pts: [[2, 5], [9, 1], [17, 4], [11, 7], [15, 13], [4, 13]], closed: true }],
};
const icons = {};
const toolIcon = (key) => (icons[key] ||= key === "arrow" ? ARROW.split(" ") : key === "text" ? LETTER.split(" ") : (() => {
  const b = new Bits(20, 15);
  for (const o of SAMPLES[key]) O.draw_object(b, { pen: 0, fill: null, w: 1, ...o });
  return b.rows();
})());

// A dialog of columns of radio buttons: [[title, Var, [[value, label], ...]], ...]
async function radios(title, groups, extra) {
  const got = await dialog(h("div.row.top.wrap", ...groups.map(([t, v, choices]) => col(Label(t), h("div.radio-grid", { style: { gridTemplateColumns: `repeat(${choices.length > 6 ? 2 : 1}, auto)` } },
    ...choices.map(([val, label]) => Radio(label, v, val)))))), { title, buttons: ["Cancel", "OK"], extra });
  return got === "OK";
}
const box = (x0, y0, x1, y1) => [Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)];
const inside = (b, q) => b[0] >= q[0] && b[1] >= q[1] && b[2] <= q[2] && b[3] <= q[3];
// Hold a line to level or upright, or 45 degrees if `diagonal`.
function level(x0, y0, x1, y1, diagonal = true) {
  const dx = x1 - x0, dy = y1 - y0, n = Math.max(Math.abs(dx), Math.abs(dy));
  if (Math.abs(dx) > Math.abs(dy) * (diagonal ? 2 : 1)) return [x1, y0];
  if (!diagonal || Math.abs(dy) > 2 * Math.abs(dx)) return [x0, y1];
  return [x0 + (dx < 0 ? -n : n), y0 + (dy < 0 ? -n : n)];
}
const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

let made = 0;
export default async function drafting(app, file) {
  app.aboutText = "Drawing with lines and shapes that stay movable.\n\nClick Fill or Pen below the drawing, then a pattern.  Hold Command to keep a tool.";
  await open(app, file);
}

async function open(app, file) {
  let dw = new O.Drawing(), sel = [], tool = "arrow", target = "fill", reshaping = false, radius = 9;
  let s = 1, ox = 0, oy = 0, drag = null, typing = null, poly = null, lastDup = null, caretOn = true;
  const style = { pen: 0, fill: null, w: 1 };
  const V = (v) => new Var(v), rulers = V(false), grid = V(true), lines = V(false), showSize = V(false), breaks = V(true), arrows = V(0), widthVar = V(1);
  const font = V("Geneva"), size = V(12), align = V("left"), spacing = V(1), styles = Object.fromEntries(B.STYLES.map((k) => [k, V(false)]));
  const edge = () => (rulers.value ? RULER : 0);

  // ---- the view
  const viewSize = () => [Math.max(20, view.clientWidth - 2 - edge()), Math.max(20, view.clientHeight - 2 - edge())];
  function lookAt(x = ox, y = oy) {
    const [w, ht] = viewSize(), [W, H] = dw.size, whole = (v) => round(v * s) / s;
    ox = whole(Math.max(0, Math.min(W + 8 / s - w / s, x)));
    oy = whole(Math.max(0, Math.min(H + 8 / s - ht / s, y)));
    hbar.set(ox / W, Math.min(1, (ox + w / s) / W));
    vbar.set(oy / H, Math.min(1, (oy + ht / s) / H));
    refresh();
  }
  const scroll = (axis) => (what, n, unit) => {
    const [w, ht] = viewSize(), i = axis === "x" ? 0 : 1, total = dw.size[i], seen = [w, ht][i];
    let at = [ox, oy];
    at[i] = what === "moveto" ? n * total : at[i] + (n * (unit === "units" ? 16 : seen - 32)) / s;
    lookAt(...at);
  };
  function zoom(k) {
    const [w, ht] = viewSize(), b = sel.length ? union(sel) : [ox, oy, ox + w / s, oy + ht / s], cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
    s = clamp(k, 1 / 16, 8);
    if (s >= 1) s = Math.trunc(s);
    lookAt(cx - w / 2 / s, cy - ht / 2 / s);
    tell();
  }
  // Ruler lines and page breaks, behind everything.
  function under(b, ax, ay) {
    const [W, H] = dw.size, r = dw.ruler, X = (x) => round((x - ax) * s), Y = (y) => round((y - ay) * s);
    const rule = (xs, ys, pattern) => {
      const sp = ys.map((y) => [Y(y), Math.max(0, X(0)), X(W)]);
      for (const x of xs) for (let y = Math.max(0, Y(0)); y < Math.min(b.h, Y(H)); y++) sp.push([y, X(x), X(x) + 1]);
      b.fill(sp, pattern, "or", { origin: [round(-ax * s), round(-ay * s)] });
    };
    const marks = (zero, end) => {
      const out = [];
      for (let i = Math.ceil(-zero / r.big); zero + i * r.big <= end; i++) out.push(zero + i * r.big);
      return out;
    };
    if (lines.value) {
      rule(marks(r.zero[0], W), [], Uint8Array.of(255, 0, 0, 0, 255, 0, 0, 0));
      rule([], marks(r.zero[1], H), every8(0x88));
    }
    if (breaks.value) {
      const [pw, ph] = dw.page, n = (k, v) => Array.from({ length: k - 1 }, (_, i) => v * (i + 1));
      rule(n(dw.cols, pw), [], Uint8Array.of(255, 255, 0, 0, 255, 255, 0, 0));
      rule([], n(dw.rows, ph), every8(0xcc));
    }
    b.box(X(W), 0, b.w, Math.max(0, Y(H)), GRAY).box(0, Math.max(0, Y(H)), b.w, b.h, GRAY); // beyond the drawing
  }
  // [name, x, y] of the knobs to grab.
  function handles(o) {
    if (o.k === "line") return o.pts.map((p, i) => [i, ...p]);
    if (reshaping && o.pts) return o.pts.map((p, i) => [i, ...p]);
    if (reshaping && o.k === "arc") {
      const p = O.outline(o);
      return [["start", ...p[0]], ["end", ...p.at(-1)]];
    }
    const [x0, y0, x1, y1] = bounds(o), out = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== 1 || j !== 1) out.push([[i, j], x0 + ((x1 - x0) * i) / 2, y0 + ((y1 - y0) * j) / 2]);
    return out;
  }
  const view = Stage((c, cw, ch) => {
    c.create_rectangle(0, 0, cw, ch, { fill: "#ffffff" });
    const [w, ht] = viewSize(), ghost = drag?.ghost;
    let b = O.render(dw.objs, w, ht, s, ox, oy, under);
    if (ghost) { // not there yet: inverts what it crosses
      const t = new Bits(w, ht);
      O.draw_object(t, { ...ghost, fill: null, pen: 0, w: Math.max(1, ghost.w || 1) }, s, ox, oy, true);
      b.blit(t, 0, 0, "xor");
    }
    const knob = (x, y, p) => b.box(round((x - ox) * s) - 2, round((y - oy) * s) - 2, round((x - ox) * s) + 3, round((y - oy) * s) + 3, p, "xor");
    if (typing) {
      const o = typing.obj, [x, y, n] = layout(o).caret(typing.at), X = round((o.x + x - ox) * s), Y = round((o.y + y - oy) * s);
      if (caretOn) b.box(X, Y, X + 1, Y + Math.max(4, round(n * s)), BLACK, "xor");
    } else for (const o of sel) for (const [, x, y] of handles(o)) knob(x, y, o.lock ? GRAY : BLACK);
    if (edge()) b = withRulers(b);
    show(c, b, 1, 1);
    d.frame(c, 0, 0, cw - 1, ch - 1, "#000000");
    if (showSize.value && drag?.tip) {
      const [tw, th, x, y] = drag.tip, r = dw.ruler, f = getTheme().font("small"), text = `${r.measure(Math.abs(tw)).toFixed(2)} × ${r.measure(Math.abs(th)).toFixed(2)}`;
      const px = (x - ox) * s + edge() + 14, py = (y - oy) * s + edge() + 14, pw = f.measure(text);
      d.fill(c, px - 4, py - 3, px + pw + 3, py + f.metrics() + 2, "#000000");
      d.fill(c, px - 3, py - 2, px + pw + 2, py + f.metrics() + 1, "#ffffff");
      c.create_text(px, py, { text, anchor: "nw", font: f });
    }
  }, { down: press, move, up: release, hover, dbl: doubleClick, tab: true, wheel(x, y, e) {
    const side = e.shiftKey && !e.deltaX;
    lookAt(ox + (side ? e.deltaY : e.deltaX) / s, oy + (side ? 0 : e.deltaY / s));
  } });
  function withRulers(v) {
    const n = RULER, r = dw.ruler, out = new Bits(v.w + n, v.h + n).blit(v, n, n), small = r.step * s;
    let skip = 1, mark = 1;
    while (small * skip < 3) skip *= 2;
    while (r.big * s * mark < 22) mark *= 2;
    [[v.w, ox], [v.h, oy]].forEach(([length, o], axis) => {
      const strip = new Bits(length, n).fill([[n - 1, 0, length]]);
      for (let i = Math.floor((o - r.zero[axis]) / r.step) - r.minor; ; i++) {
        const p = round((r.zero[axis] + i * r.step - o) * s);
        if (p > length) break;
        if (i % r.minor === 0) {
          if ((i / r.minor) % mark) continue;
          strip.box(p, 0, p + 1, n);
          const t = new B.TextLayout(String((i / r.minor) * r.count), "Geneva", 9);
          if (axis === 0) t.draw(strip, p + 3, -1);
          else { // kept upright on the turned ruler
            const part = new Bits(t.width + 2, t.height);
            t.draw(part, 0, 0);
            strip.blit(part.rotated(false).flipped_h(), p + 3, 0, "or");
          }
        } else if (i % skip === 0) strip.box(p, n - (r.minor % 2 === 0 && Math.abs(i % r.minor) * 2 === r.minor ? 7 : 4), p + 1, n);
      }
      axis === 0 ? out.blit(strip, n, 0) : out.blit(strip.rotated(false).flipped_h(), 0, n);
    });
    return out.box(3, n >> 1, n - 3, (n >> 1) + 1).box(n >> 1, 3, (n >> 1) + 1, n - 3);
  }
  const refresh = () => {
    soon(view);
    soon(bar);
  };
  const status = h("div.status");
  function tell(xy = null) {
    const r = dw.ruler, out = [NAMES[tool]];
    if (s !== 1) out.push(`${+(s * 100).toFixed(1)}%`);
    if (xy) out.push(xy.map((v, i) => r.measure(v - r.zero[i]).toFixed(2)).join(", "));
    if (sel.length) {
      const [x0, y0, x1, y1] = union(sel);
      out.push(`${sel.length} selected, ${r.measure(x1 - x0).toFixed(2)} × ${r.measure(y1 - y0).toFixed(2)} ${r.major === r.count && r.count === 1 ? { inch: "in", cm: "cm" }[r.unit] : "units"}`);
    }
    status.textContent = out.join("    ");
  }
  app.every(500, () => {
    caretOn = !caretOn;
    if (typing) soon(view);
  });

  // ---- attributes
  const unlocked = () => sel.filter((o) => !o.lock);
  const attributes = () => each(sel).find((o) => "pen" in o) || style;
  function setAttribute(key, value) {
    let list = each(unlocked()).filter((o) => "pen" in o);
    if (key === "arrow") list = list.filter((o) => o.k === "line");
    if (sel.length) list.length && dw.checkpoint();
    else if (key !== "arrow") style[key] = value;
    for (const o of list) o[key] = value;
    widthVar.value = attributes().w;
    refresh();
  }
  const textStyle = () => ({ font: font.value, size: size.value, align: align.value, spacing: spacing.value, style: B.STYLES.filter((k) => styles[k].value) });
  // A Font, FontSize or Style choice, for the selected text or the next.
  function restyle() {
    const texts = typing ? [typing.obj] : each(unlocked()).filter((o) => o.k === "text");
    if (texts.length && !typing) dw.checkpoint();
    for (const o of texts) Object.assign(o, textStyle());
    refresh();
  }
  function adoptStyle() {
    const o = each(sel).find((q) => q.k === "text");
    if (o) {
      [font.value, size.value, align.value, spacing.value] = [o.font, o.size, o.align, o.spacing];
      for (const k of B.STYLES) styles[k].value = o.style.includes(k);
    }
    widthVar.value = attributes().w;
  }

  // ---- the pointer
  function setTool(key) {
    endTyping();
    endPoly();
    tool = key;
    view.style.cursor = { arrow: "default", text: "text" }[key] || "crosshair";
    soon(tools);
    refresh();
    tell();
  }
  const where = (x, y, snap = false) => {
    const p = [ox + (x - 1 - edge()) / s, oy + (y - 1 - edge()) / s];
    return snap && grid.value ? dw.ruler.snap(...p) : p;
  };
  const find = (x, y) => dw.objs.findLast((o) => O.touches(o, x, y, s));
  const select = (objs) => {
    sel = [...objs];
    adoptStyle();
    refresh();
    tell();
  };
  const isLocked = (objs) => {
    if (!objs.some((o) => o.lock)) return false;
    alert("That is locked.  Choose Unlock from the Arrange menu to change it.", { icon: "caution" });
    return true;
  };
  function press(px, py, e) {
    const { shift: sh, command } = mods(e);
    if (edge() && (px <= edge() || py <= edge())) {
      if (dw.ruler.locked) return beep(), false;
      drag = { kind: "zero", x: py <= edge(), y: px <= edge() };
      return;
    }
    let [x, y] = where(px, py);
    if (typing) {
      const o = typing.obj, [x0, y0, x1, y1] = bounds(o);
      if (x0 - 2 <= x && x <= x1 + 2 && y0 <= y && y <= y1) {
        typing.at = layout(o).index_at(x - o.x, y - o.y);
        caretOn = true;
        e.preventDefault();
        typist.focus();
        refresh();
        return false;
      }
      endTyping();
    }
    if (tool === "arrow") return pressArrow(x, y, sh);
    if (tool === "text") {
      const o = find(x, y);
      if (o?.k === "text") {
        e.preventDefault();
        if (!isLocked([o])) typeInto(o, layout(o).index_at(x - o.x, y - o.y));
        return false;
      }
      drag = { kind: "text", start: where(px, py, true) };
      return;
    }
    if (!command) sel = [];
    [x, y] = where(px, py, true);
    if (tool === "poly") return pressPoly(x, y, sh, command), false;
    drag = { kind: "draw", start: [x, y] };
    if (tool === "free") drag.pts = [[x, y]];
    refresh();
  }
  function pressArrow(x, y, sh) {
    for (const o of [...sel].reverse()) for (const [name, hx, hy] of handles(o)) if (Math.max(Math.abs(hx - x), Math.abs(hy - y)) * s <= 5) {
      if (isLocked([o])) return false;
      dw.checkpoint();
      drag = { kind: "handle", obj: o, name, was: clone(o), start: [x, y], moved: false };
      return;
    }
    const o = find(x, y);
    if (!o) {
      reshaping = false;
      drag = { kind: "marquee", start: [x, y], add: sh ? [...sel] : [] };
      return select(drag.add);
    }
    const chosen = sel.includes(o);
    if (sh) select(chosen ? sel.filter((q) => q !== o) : [...sel, o]);
    else if (!chosen) {
      reshaping = false;
      select([o]);
    }
    if (sel.includes(o)) {
      dw.checkpoint();
      drag = { kind: "move", start: [x, y], at: [0, 0], axis: null, moved: false };
    }
  }
  function move(px, py, e) {
    if (!drag) return;
    const { shift: sh } = mods(e), [x, y] = where(px, py), g = drag;
    if (g.kind === "zero") {
      if (g.x) dw.ruler.zero[0] = Math.max(0, round(x));
      if (g.y) dw.ruler.zero[1] = Math.max(0, round(y));
    } else if (g.kind === "marquee") {
      const q = box(...g.start, x, y);
      g.ghost = { k: "rect", box: q, w: 1 / Math.max(1, s) };
      sel = [...g.add, ...dw.objs.filter((o) => !g.add.includes(o) && inside(bounds(o), q))];
    } else if (g.kind === "move") dragMove(x, y, sh);
    else if (g.kind === "handle") dragHandle(...where(px, py, true), sh);
    else if (g.kind === "text") g.ghost = { k: "rect", box: box(...g.start, ...where(px, py, true)), w: 1 };
    else if (g.pts) {
      if (near([x, y], g.pts.at(-1)) * s >= 3) g.pts.push([x, y]);
      g.ghost = { k: "free", pts: g.pts, w: style.w };
    } else {
      g.ghost = shape(...g.start, ...where(px, py, true), sh);
      const b = bounds(g.ghost);
      g.tip = [b[2] - b[0], b[3] - b[1], x, y];
    }
    refresh();
    tell([x, y]);
  }
  // The object the current tool makes between two points.
  function shape(x0, y0, x1, y1, sh) {
    if (tool === "line" || tool === "hv") {
      if (tool === "hv" || sh) [x1, y1] = level(x0, y0, x1, y1, tool === "line");
      return { ...style, k: "line", pts: [[x0, y0], [x1, y1]], arrow: arrows.value };
    }
    if (sh) {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
      [x1, y1] = [x0 + (x1 < x0 ? -n : n), y0 + (y1 < y0 ? -n : n)];
    }
    if (tool === "arc") { // a quarter turn, starting out level
      const rx = Math.abs(x1 - x0), ry = Math.abs(y1 - y0), top = y1 >= y0, right = x1 >= x0;
      return { ...style, k: "arc", box: [x0 - rx, y1 - ry, x0 + rx, y1 + ry], start: top ? 90 : 270, extent: top === right ? -90 : 90 };
    }
    return { ...style, k: tool, box: box(x0, y0, x1, y1), ...(tool === "rrect" ? { r: radius } : {}) };
  }
  function dragMove(x, y, sh) {
    const g = drag;
    let dx = x - g.start[0], dy = y - g.start[1];
    if (sel.some((o) => o.lock)) {
      drag = null;
      dw.done.pop();
      isLocked(sel);
      return;
    }
    if (!g.moved && Math.max(Math.abs(dx), Math.abs(dy)) * s < 3) return;
    if (sh) {
      g.axis ||= Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
      g.axis === "x" ? (dy = 0) : (dx = 0);
    }
    if (grid.value) {
      const n = dw.ruler.step;
      [dx, dy] = [round(dx / n) * n, round(dy / n) * n];
    }
    g.moved = true;
    for (const o of sel) shift(o, dx - g.at[0], dy - g.at[1]);
    g.at = [dx, dy];
    g.tip = [dx, dy, x, y];
  }
  function dragHandle(x, y, sh) {
    const { obj: o, was, name } = drag;
    drag.moved = true;
    for (const k of Object.keys(o)) delete o[k];
    Object.assign(o, clone(was));
    if (typeof name === "number") { // an end of a line, a corner of a polygon
      if (sh) [x, y] = level(...o.pts.at(name - 1), x, y);
      o.pts[name] = [x, y];
    } else if (typeof name === "string") { // of an arc
      const [x0, y0, x1, y1] = o.box, a = (Math.atan2(-(y - (y0 + y1) / 2) / Math.max(1, y1 - y0), (x - (x0 + x1) / 2) / Math.max(1, x1 - x0)) * 180) / Math.PI;
      const stop = o.start + o.extent, sign = o.extent >= 0 ? 1 : -1, turn = (v) => (((v % 360) + 360) % 360 || 360) * sign;
      if (name === "start") [o.start, o.extent] = [a, turn((stop - a) * sign)];
      else o.extent = turn((a - o.start) * sign);
    } else {
      const [x0, y0, x1, y1] = bounds(was), [i, j] = name, w = Math.max(x1 - x0, 1e-6), ht = Math.max(y1 - y0, 1e-6);
      let nw = Math.max(1, i === 2 ? x - x0 : i === 0 ? x1 - x : w), nh = Math.max(1, j === 2 ? y - y0 : j === 0 ? y1 - y : ht);
      if (sh && i !== 1 && j !== 1) {
        const k = Math.max(nw / w, nh / ht);
        [nw, nh] = [w * k, ht * k];
      }
      if (o.k === "text" && o.width === null && i !== 1) o.width = w;
      const sx = w > 1e-3 ? nw / w : 1, sy = ht > 1e-3 ? nh / ht : 1;
      remap(o, sx, (i === 0 ? x1 : x0) * (1 - sx), sy, (j === 0 ? y1 : y0) * (1 - sy));
    }
    const b = bounds(o);
    drag.tip = [b[2] - b[0], b[3] - b[1], x, y];
  }
  function release(px, py, e) {
    const g = drag;
    drag = null;
    if (!g) return;
    let { ghost } = g;
    if ((g.kind === "move" || g.kind === "handle") && !g.moved) dw.done.pop(); // a click, not a change
    else if (g.kind === "text") {
      const b = ghost?.box, wide = b && b[2] - b[0] >= 16;
      wide ? newText(b[0], b[1], b[2] - b[0]) : newText(g.start[0], g.start[1] - B.face(font.value, size.value).ascent);
      return;
    } else if (g.kind === "draw" && ghost) {
      if (ghost.k === "free") ghost = { ...style, k: "free", pts: ghost.pts, smooth: true, closed: ghost.pts.length > 3 && near(ghost.pts[0], ghost.pts.at(-1)) * s < 6 };
      const b = bounds(ghost);
      if (Math.max(b[2] - b[0], b[3] - b[1]) >= 1) add(ghost, mods(e).command);
    }
    adoptStyle();
    refresh();
    tell();
  }
  // Put in a new object.  Then it is back to the pointer, unless `keep`.
  function add(o, keep = false) {
    dw.checkpoint();
    dw.objs.push(o);
    sel = keep ? [...sel, o] : [o];
    reshaping = false;
    if (!keep) setTool("arrow");
  }

  // ---- polygons
  function pressPoly(x, y, sh, keep) {
    if (!poly) {
      poly = { pts: [[x, y]], keep };
      return;
    }
    const { pts } = poly, last = pts.at(-1);
    if (sh) [x, y] = level(...last, x, y);
    poly.keep = keep;
    if (pts.length > 2 && near([x, y], pts[0]) * s <= 4) endPoly(true);
    else if (x !== last[0] || y !== last[1]) {
      pts.push([x, y]);
      polyTip(x, y);
    }
  }
  function polyTip(x, y) {
    const last = poly.pts.at(-1);
    drag = { kind: "poly", ghost: { k: "poly", pts: [...poly.pts, [x, y]], w: style.w }, tip: [x - last[0], y - last[1], x, y] };
    view.repaint();
    drag = null;
  }
  function endPoly(closed = false) {
    const p = poly;
    poly = null;
    if (p?.pts.length > 1) add({ ...style, k: "poly", pts: p.pts, closed }, p.keep);
    refresh();
  }
  function hover(px, py, e) {
    if (px < 0) return tell();
    if (poly) {
      let p = where(px, py, true);
      if (mods(e).shift) p = level(...poly.pts.at(-1), ...p);
      polyTip(...p);
    }
    tell(where(px, py));
  }
  function doubleClick(px, py) {
    if (poly) return endPoly();
    const [x, y] = where(px, py), o = find(x, y);
    if (tool === "arrow" && o?.k === "text" && !o.lock) {
      drag = null;
      typeInto(o, layout(o).index_at(x - o.x, y - o.y));
    }
  }

  // ---- text
  const typist = h("textarea.ghost-field", { ariaLabel: "Text for the drawing", oninput() {
    if (typing) insert(typist.value);
    typist.value = "";
    caretOn = true;
    refresh();
  } });
  function newText(x, y, width = null, fill = 19, text = "") {
    endTyping();
    const o = { ...textStyle(), k: "text", x, y, width, text, pen: 0, fill, w: 0 };
    dw.checkpoint();
    dw.objs.push(o);
    typing = { obj: o, at: [...text].length, isNew: true };
    sel = [o];
    typist.focus();
    refresh();
  }
  function typeInto(o, at) {
    endTyping();
    dw.checkpoint();
    typing = { obj: o, at, isNew: false };
    typist.focus();
    select([o]);
  }
  function endTyping() {
    const t = typing;
    typing = null;
    if (!t) return;
    if (!t.obj.text.trim()) {
      dw.objs = dw.objs.filter((o) => o !== t.obj);
      sel = [];
      if (t.isNew) dw.done.pop();
    } else if (tool === "text") setTool("arrow");
  }
  function insert(more) {
    const { obj: o, at } = typing, s0 = [...o.text];
    o.text = [...s0.slice(0, at), more, ...s0.slice(at)].join("");
    typing.at = at + [...more].length;
    dw.changed();
  }
  function key(e) {
    if (e.metaKey || e.ctrlKey) return;
    const k = e.key, printable = [...k].length === 1;
    if (!typing) {
      if (k === "Backspace" || k === "Delete") clear();
      else if (k === "Escape") {
        poly = null;
        refresh();
      } else if (k.startsWith("Arrow") && unlocked().length) {
        const n = grid.value ? dw.ruler.step : 1;
        dw.checkpoint();
        for (const o of unlocked()) shift(o, { ArrowLeft: -n, ArrowRight: n }[k] || 0, { ArrowUp: -n, ArrowDown: n }[k] || 0);
        refresh();
      } else if (printable && sel.length === 1 && CLOSED.includes(sel[0].k)) { // words inside the shape
        const [x0, y0, x1] = bounds(sel[0]), n = 4 + sel[0].w;
        if (x1 - x0 < 16) return;
        newText(x0 + n, y0 + n, Math.max(8, x1 - x0 - 2 * n), null);
        insert(k);
      } else return;
      return e.preventDefault();
    }
    const { obj: o, at } = typing, text = [...o.text];
    if (k === "Backspace") {
      if (at) {
        o.text = [...text.slice(0, at - 1), ...text.slice(at)].join("");
        typing.at--;
        dw.changed();
      }
    } else if (k === "Escape") endTyping();
    else if (k === "ArrowLeft" || k === "ArrowRight") typing.at = clamp(at + (k === "ArrowRight" ? 1 : -1), 0, text.length);
    else if (k === "ArrowUp" || k === "ArrowDown") {
      const q = layout(o), [x, y, n] = q.caret(at);
      typing.at = q.index_at(x, y + (k === "ArrowDown" ? n : -n));
    } else if (k === "Enter") insert("\n");
    else if (printable && e.target !== typist) insert(k);
    else return;
    e.preventDefault();
    caretOn = true;
    refresh();
  }

  // ---- the Edit menu
  // Get ready to alter the selection: false if there is nothing to alter.
  const change = () => {
    endTyping();
    if (!sel.length || isLocked(sel)) return false;
    dw.checkpoint();
    return true;
  };
  const mine = () => dw.objs.filter((o) => sel.includes(o)), rest = () => dw.objs.filter((o) => !sel.includes(o));
  const undo = (back) => {
    typing = poly = drag = lastDup = null;
    reshaping = false;
    dw.undo(back);
    select([]);
  };
  const copy = () => {
    if (typing) return copyItem({ kind: "text", text: typing.obj.text });
    return sel.length ? copyItem(pictureItem(...O.snapshot(mine()), "lasso", { objects: clone(mine()) })) : false;
  };
  const clear = () => {
    if (!change()) return;
    dw.objs = rest();
    select([]);
  };
  async function paste(front = true) {
    const item = await pasteItem();
    if (!item) return;
    const [w, ht] = viewSize(), cx = ox + w / 2 / s, cy = oy + ht / 2 / s;
    if (item.kind === "text") {
      if (typing) {
        insert(item.text);
        refresh();
      } else newText(cx - 100, cy - 20, 200, 19, item.text.replaceAll("\t", "    "));
      return;
    }
    endTyping();
    let objs = item.objects && clone(item.objects);
    if (!objs) {
      const [b] = itemPicture(item);
      objs = [{ k: "picture", box: [0, 0, b.w, b.h], bits: item.bits, mask: item.mask }];
    }
    const [x0, y0, x1, y1] = union(objs);
    let dx = round(cx - (x0 + x1) / 2), dy = round(cy - (y0 + y1) / 2);
    if (grid.value) {
      const [gx, gy] = dw.ruler.snap(x0 + dx, y0 + dy);
      [dx, dy] = [gx - x0, gy - y0];
    }
    dw.checkpoint();
    for (const o of objs) {
      delete o.lock;
      shift(o, dx, dy);
    }
    dw.objs = front ? [...dw.objs, ...objs] : [...objs, ...dw.objs];
    setTool("arrow");
    select(objs);
  }
  // A copy a little way off; or, after the last copy has been moved, one more the same step on.
  function duplicate() {
    endTyping();
    if (!sel.length) return;
    const objs = mine(), [x0, y0] = union(objs), n = grid.value ? dw.ruler.step : 9;
    let step = [n, n];
    if (lastDup && lastDup.objs.length === objs.length && lastDup.objs.every((o, i) => o === objs[i])) step = [x0 - lastDup.at[0], y0 - lastDup.at[1]];
    dw.checkpoint();
    const fresh = clone(objs);
    for (const o of fresh) {
      delete o.lock;
      shift(o, ...step);
    }
    dw.objs.push(...fresh);
    lastDup = { objs: fresh, at: [x0, y0] };
    select(fresh);
  }
  const smooth = (on) => {
    const shapes = sel.filter((o) => o.k === "poly" || o.k === "free");
    if (!shapes.length || !change()) return;
    for (const o of shapes) o.smooth = on;
    refresh();
  };
  async function roundCorners() {
    const boxes = each(unlocked()).filter((o) => o.k === "rect" || o.k === "rrect"), r = new Var(boxes.length ? boxes[0].r || 0 : radius);
    if (!(await radios("Round Corners", [["Corner radius", r, [0, 4, 8, 12, 18, 27, 36, 54].map((n) => [n, n ? `${n} points` : "Square"])]]))) return;
    if (!boxes.length) return void (radius = r.value);
    dw.checkpoint();
    for (const o of boxes) Object.assign(o, { r: r.value, k: r.value ? "rrect" : "rect" });
    refresh();
  }

  // ---- Arrange
  const restack = (front) => {
    if (!change()) return;
    dw.objs = front ? [...rest(), ...mine()] : [...mine(), ...rest()];
    refresh();
  };
  function turn(how) {
    if (!change()) return;
    const [x0, y0, x1, y1] = union(sel);
    for (const o of sel) {
      if (how === "h") remap(o, -1, x0 + x1, 1, 0);
      else if (how === "v") remap(o, 1, 0, -1, y0 + y1);
      else for (let i = how === "left" ? 1 : 3; i; i--) O.rotateLeft(o, (x0 + x1) / 2, (y0 + y1) / 2);
    }
    refresh();
  }
  function group() {
    if (sel.length < 2 || !change()) return;
    const items = mine(), g = { k: "group", items };
    dw.objs = dw.objs.flatMap((o) => (o === items.at(-1) ? [g] : items.includes(o) ? [] : [o]));
    select([g]);
  }
  function ungroup() {
    if (!sel.some((o) => o.k === "group") || !change()) return;
    const chosen = [];
    dw.objs = dw.objs.flatMap((o) => {
      const parts = sel.includes(o) && o.k === "group" ? o.items : [o];
      if (sel.includes(o)) chosen.push(...parts);
      return parts;
    });
    select(chosen);
  }
  const lock = (on) => {
    endTyping();
    if (!sel.length) return;
    dw.checkpoint();
    for (const o of sel) o.lock = on;
    refresh();
  };
  async function alignThem() {
    if (sel.length < 2) return beep();
    const a = new Var(""), b = new Var("");
    if (!(await radios("Align Objects", [["Across", a, [["left", "Left sides"], ["centers", "Centers"], ["right", "Right sides"], ["", "Leave alone"]]],
      ["Up and down", b, [["tops", "Tops"], ["centers", "Centers"], ["bottoms", "Bottoms"], ["", "Leave alone"]]]]))) return;
    if ((a.value || b.value) && change()) O.alignObjects(sel, a.value, b.value);
    refresh();
  }

  // ---- Layout
  async function customRulers() {
    const r = dw.ruler, unit = V(r.unit), major = V(r.major), minor = V(r.minor), count = V(r.count), locked = V(!!r.locked), DIV = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 24, 32].map((v) => [v, String(v)]);
    const ok = await radios("Custom Rulers", [["Units", unit, [["inch", "Inches"], ["cm", "Centimeters"]]], ["Zero point", locked, [[false, "Unlocked"], [true, "Locked"]]],
      ["Major division", major, [0.5, 1, 1.5, 2].map((v) => [v, String(v)])], ["Minor divisions", minor, DIV], ["Number by", count, DIV]],
    Button("Standard", () => {
      major.value = count.value = 1;
      minor.value = unit.value === "inch" ? 8 : 10;
    }));
    if (!ok) return;
    dw.ruler = new O.Ruler({ unit: unit.value, major: major.value, minor: minor.value, count: count.value, locked: locked.value, zero: r.zero });
    rulers.value = true;
    dw.changed();
    lookAt();
  }
  async function drawingSize() {
    const [w, ht] = dw.wide ? [30, 24] : [24, 30], label = Label("");
    let c = dw.cols, r = dw.rows;
    const pick = (x, y) => {
      c = clamp(Math.floor(x / w) + 1, 1, O.MAX_COLS);
      r = clamp(Math.floor(y / ht) + 1, 1, O.MAX_ROWS);
      label.textContent = `${c * r} page${c * r === 1 ? "" : "s"}, ${(c * dw.page[0]) / 72} × ${(r * dw.page[1]) / 72} inches`;
      soon(cv);
    };
    const cv = Stage((p) => {
      for (let j = 0; j < O.MAX_ROWS; j++) for (let i = 0; i < O.MAX_COLS; i++) {
        d.fill(p, i * w, j * ht, (i + 1) * w, (j + 1) * ht, "#000000");
        d.fill(p, i * w + 1, j * ht + 1, (i + 1) * w - 1, (j + 1) * ht - 1, i < c && j < r ? "#999999" : "#ffffff");
      }
    }, { width: O.MAX_COLS * w + 1, height: O.MAX_ROWS * ht + 1, down: pick, move: pick });
    pick((c - 1) * w, (r - 1) * ht);
    if ((await dialog(col(cv, label), { title: "Drawing Size", buttons: ["Cancel", "OK"] })) !== "OK") return;
    dw.checkpoint();
    [dw.cols, dw.rows] = [c, r];
    lookAt();
  }
  async function pageSetup() {
    const v = V(dw.wide);
    if (!(await radios("Page Setup", [["Orientation", v, [[false, "Tall"], [true, "Wide"]]]]))) return;
    dw.checkpoint();
    dw.wide = v.value;
    lookAt();
  }

  // ---- files
  async function load(path) {
    try {
      const got = O.Drawing.from_json(JSON.parse(await fs.text(path)));
      typing = poly = drag = lastDup = null;
      dw = got;
      dw.changed = () => doc.touch();
      sel = [];
      doc.clean(path);
      lookAt(0, 0);
    } catch (e) {
      alert(`Could not open “${fs.base(path)}”.\n\n${e.message}`, { icon: "stop" });
    }
  }
  async function exportIt() {
    endTyping();
    if (!dw.objs.length) return beep();
    const p = await saveFile({ title: "Export (.png, .pdf or .pntg)", initial: (doc.path ? fs.stem(doc.path) : doc.name) + ".png", dir: "/Pictures", exts: [".png", ".pdf", ".pntg"] });
    if (!p) return;
    if (fs.ext(p) === ".pdf") await fs.write(p, await B.make_pdf(dw.printout(), dw.paper));
    else if (fs.ext(p) === ".pntg") await fs.write(p, B.write_macpaint(O.render(dw.objs, B.PAGE_W, B.PAGE_H)));
    else await fs.write(p, await toBlob(O.snapshot(dw.objs)[0].canvas()));
  }
  const print = (dpi) => {
    endTyping();
    const pages = dw.printout(dpi);
    pages.length ? printPages(bitPages(pages, dw.paper), { wide: dw.wide }) : beep();
  };

  // ---- palettes
  const TW = 34, TH = 25;
  const tools = Stage((c) => {
    const k = getTheme().colors;
    d.fill(c, 0, 0, TW, TOOLS.length * TH, k.border);
    TOOLS.forEach(([name], i) => {
      const on = name === tool, art = toolIcon(name), y = i * TH;
      d.fill(c, 1, y + 1, TW - 1, y + TH - 1, on ? k.select : k.field);
      d.art(c, 1 + ((TW - art[0].length) >> 1), y + 1 + ((TH - art.length) >> 1), art, { K: on ? k.select_fg : k.field_fg });
    });
  }, { width: TW + 1, height: TOOLS.length * TH + 1, down: (x, y) => setTool(TOOLS[clamp(Math.floor(y / TH), 0, TOOLS.length - 1)][0]) });
  const CW = 23, CH = 19, LEFT = 104, X0 = LEFT + 125;
  const cells = [[X0 + 1, 1, null], ...B.PATTERNS.map((_, i) => {
    const k = i + 1 + (i >= 19 ? 1 : 0);
    return [X0 + 1 + (k % 20) * CW, 1 + Math.floor(k / 20) * CH, i];
  })];
  const bar = Stage((c) => {
    const a = attributes(), b = Bits.solid(X0 + 20 * CW + 1, 2 * CH + 1);
    [["fill", "Fill"], ["pen", "Pen"]].forEach(([k, label], i) => {
      const x = 1 + i * 52;
      b.box(x, 1, x + 51, b.h - 1, WHITE);
      const part = new Bits(51, 14);
      write(part, label, 14, 0);
      b.blit(target === k ? part.inverted() : part, x, 1).box(x + 8, 18, x + 43, b.h - 3).box(x + 9, 19, x + 42, b.h - 4, a[k] === null ? WHITE : B.PATTERNS[a[k]]);
      if (a[k] === null) write(b, "N", x + 21, 20);
    });
    PENS.forEach((w, i) => {
      const x = LEFT + 1 + i * 25;
      b.box(x, 1, x + 24, b.h - 1, WHITE);
      if (w) b.box(x + 4, 13 - (w >> 1), x + 20, 13 - (w >> 1) + w);
      else for (let j = x + 4; j < x + 20; j += 3) b.set(j, 13);
      if (a.w === w) b.box(x + 7, 28, x + 17, 31);
    });
    for (const [x, y, p] of cells) {
      b.box(x, y, x + CW - 1, y + CH - 1, p === null ? WHITE : B.PATTERNS[p]);
      if (p === null) write(b, "N", x + 7, y + 2);
    }
    show(c, b);
  }, { width: X0 + 20 * CW + 1, height: 2 * CH + 1, down(x, y) {
    if (x < LEFT) {
      target = x < 52 ? "fill" : "pen";
      soon(bar);
    } else if (x < X0) setAttribute("w", PENS[Math.min(4, Math.floor((x - LEFT) / 25))]);
    else {
      const got = cells.find(([cx, cy]) => cx <= x && x < cx + CW && cy <= y && y < cy + CH);
      if (got) setAttribute(target, got[2]);
    }
  } });
  const vbar = Scrollbar("vertical", scroll("y"), ""), hbar = Scrollbar("horizontal", scroll("x"), "");

  const it = (label, command, accel) => ({ label, command, accel });
  const win = app.window({ title: "Drafting", width: 760, height: 540, menus: [
    ["File", () => [it("New", () => open(app), "Cmd+N"), it("Open…", async () => {
      const p = await openFile({ exts: [".draft"] });
      if (p) doc.path || dw.objs.length ? open(app, p) : load(p);
    }, "Cmd+O"), it("Close", () => win.close(), "Cmd+W"), it("Save", () => doc.save(), "Cmd+S"), it("Save As…", () => doc.saveAs(), "Cmd+Shift+S"),
    { label: "Revert", disabled: !doc.path, command: async () => (await confirm(`Go back to the saved version of “${fs.base(doc.path)}”?`, { yes: "Revert" })) && load(doc.path) },
    it("Export…", exportIt), "-", it("Page Setup…", pageSetup), it("Print Draft…", () => print(72)), it("Print…", () => print(288), "Cmd+P")]],
    ["Edit", [it("Undo", () => undo(true), "Cmd+Z"), it("Redo", () => undo(false), "Cmd+Shift+Z"), "-",
      it("Cut", () => {
        endTyping();
        if (sel.length && !isLocked(sel) && copy()) clear();
      }, "Cmd+X"), it("Copy", copy, "Cmd+C"), it("Paste", () => paste(), "Cmd+V"), it("Clear", clear), "-",
      it("Duplicate", duplicate, "Cmd+D"), it("Select All", () => {
        setTool("arrow");
        select(dw.objs);
      }, "Cmd+A"), "-", it("Reshape", () => {
        reshaping = !reshaping && sel.some((o) => o.pts || o.k === "arc");
        refresh();
      }, "Cmd+R"), it("Smooth", () => smooth(true)), it("Unsmooth", () => smooth(false)), it("Round Corners…", roundCorners), "-", ...accessoryItems(app, () => win), holdMenu()]],
    ...fontMenus({ font, size, styles, changed: restyle, extra: [
      ...[["left", "Align Left"], ["center", "Align Middle"], ["right", "Align Right"], ["full", "Align Both Sides"]].map(([v, label]) => ({ label, radio: align, value: v, command: restyle })), "-",
      ...[[1, "Single Space"], [1.5, "1½ Space"], [2, "Double Space"]].map(([v, label]) => ({ label, radio: spacing, value: v, command: restyle }))] }),
    ["Layout", [{ label: "Show Rulers", check: rulers, command: () => lookAt() }, it("Custom Rulers…", customRulers), "-", it("Normal Size", () => zoom(1)), it("Reduce To Fit", () => {
      const [w, ht] = viewSize();
      s = Math.min(1, (w - 8) / dw.size[0], (ht - 8) / dw.size[1]);
      lookAt(0, 0);
      tell();
    }), it("Reduce", () => zoom(s / 2), "Cmd+-"), it("Enlarge", () => zoom(s * 2), "Cmd+="), "-", { label: "Grid", check: grid, accel: "Cmd+Y", command: refresh },
    { label: "Show Ruler Lines", check: lines, command: refresh }, { label: "Show Size", check: showSize }, { label: "Show Page Breaks", check: breaks, command: refresh }, it("Drawing Size…", drawingSize)]],
    ["Arrange", [it("Bring to Front", () => restack(true)), it("Send to Back", () => restack(false)), it("Paste in Front", () => paste(true)), it("Paste in Back", () => paste(false)), "-",
      it("Rotate Left", () => turn("left")), it("Rotate Right", () => turn("right")), it("Flip Horizontal", () => turn("h")), it("Flip Vertical", () => turn("v")), "-",
      it("Group", group, "Cmd+G"), it("Ungroup", ungroup, "Cmd+U"), it("Lock", () => lock(true)), it("Unlock", () => lock(false)), "-",
      it("Align to Grid", () => {
        if (!change()) return;
        for (const o of sel) {
          const [x, y] = bounds(o), [gx, gy] = dw.ruler.snap(x, y);
          shift(o, gx - x, gy - y);
        }
        refresh();
      }), it("Align Objects…", alignThem, "Cmd+K")]],
    ["Lines", [...PENS.map((w) => ({ label: w ? `${w} Point${w > 1 ? "s" : ""}` : "No Line", radio: widthVar, value: w, command: () => setAttribute("w", w) })), "-",
      ...["Plain Ends", "Arrow at End", "Arrow at Start", "Arrows at Both Ends"].map((label, v) => ({ label, radio: arrows, value: v, command: () => setAttribute("arrow", v) }))]],
  ] }, h("div.paint-main", h("div.tool-side", tools), h("div.scroller.grow1", { style: "grid-template-columns: 1fr auto; grid-template-rows: 1fr auto" }, view, vbar, hbar, h("div.corner"))),
  h("div.sideways.pad", bar), status, typist);
  win.onkey = key;
  win.onresize = () => lookAt();
  const doc = new Doc({ win, name: `Untitled ${++made}`, ext: ".draft", async save(p) {
    endTyping();
    endPoly();
    await fs.write(p, JSON.stringify(dw.to_json()));
  } });
  dw.changed = () => doc.touch();
  setTool("arrow");
  if (file) await load(file);
  requestAnimationFrame(() => lookAt());
}
