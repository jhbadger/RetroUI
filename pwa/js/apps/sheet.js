// Sheet: a spreadsheet.  After demo_spreadsheet.py, with the manners of the first Excels for the Macintosh.
import * as fs from "../fs.js";
import * as d from "../draw.js";
import { getTheme } from "../theme.js";
import { make_font } from "../tkcanvas.js";
import { GreyPicture } from "../bits.js";
import { Field, Label, List, Radio, Scrollbar, Stage, Var, clamp, col, drag, h, soon } from "../ui.js";
import { alert, askForm, askString, confirm, dialog, openFile } from "../dialogs.js";
import { copyItem, pictureItem, printPages } from "../accessories.js";
import { beep } from "../sound.js";
import { Doc, copyText, pasteText } from "./common.js";
import { COLS, CellError, FORMATS, ROWS, Sheet, cellName, colName, functionNames, parseRef, shifted, show, written } from "./sheet-core.js";
import { TYPES, chartCanvas, chartData, drawChart, newChart } from "./sheet-chart.js";

const HW = 36, CHAR = 7, CW = 10 * CHAR + 5, KIND = "retroui-sheet"; // a column holds ten characters
const refName = ([a, b, x, y]) => cellName(a, b) + (a === x && b === y ? "" : ":" + cellName(x, y));
const box = ([a, b], [x, y]) => [Math.min(a, x), Math.min(b, y), Math.max(a, x), Math.max(b, y)];
function parseRange(s) {
  const [a, b] = String(s).split(":").map(parseRef), z = String(s).includes(":") ? b : a;
  return a && z ? box(a, z) : null;
}
let made = 0, clip = null; // clip: what was last copied from a Sheet
export default async function sheet(app, file) {
  app.aboutText = "Formulas start with “=”, as in =A1+B2 or =SUM(A1:A9).  Select some cells and choose New Chart to draw them.\n\nSheets keep their charts and formats; saved as CSV, only the cells.";
  await open(app, file);
}
async function open(app, file) {
  const sh = new Sheet(), undo = [], redo = [], formats = new Map(), widths = new Map(), charts = [], windows = new Map();
  const display = { grid: true, formulas: false, heads: true };
  // cur is the active cell; the selection runs from it to end
  let cur = [0, 0], end = [0, 0], top = 0, left = 0, editing = false, wanted = "", pointed = null;
  const text = () => getTheme().font("text"), rowH = () => text().metrics() + 6;
  const styled = (f) => {
    const t = text();
    return f?.b || f?.i ? make_font(t.families, t.px, f.b ? "bold" : "normal", f.i ? "italic" : "normal") : t;
  };
  const headW = () => (display.heads ? HW : 0), headH = () => (display.heads ? rowH() : 0);
  const formatOf = (c, r) => formats.get(c + "," + r), numberFormat = (c, r) => formatOf(c, r)?.n;
  const width = (c) => widths.get(c) ?? CW;
  const colX = (c) => { // where a column starts on the screen
    let x = headW();
    for (let i = left; i < c; i++) x += width(i);
    for (let i = c; i < left; i++) x -= width(i);
    return x;
  };
  const range = () => box(cur, end), many = () => cur[0] !== end[0] || cur[1] !== end[1];
  const fits = () => { // how many columns, from the left one, can be seen whole
    let n = 0;
    for (let x = headW(); left + n < COLS && (x += width(left + n)) <= grid.clientWidth; ) n++;
    return Math.max(1, n);
  };
  const visible = () => [fits(), Math.max(1, Math.floor((grid.clientHeight - headH()) / rowH()))];
  const colAt = (x) => {
    let c = left;
    if (x < headW()) return Math.max(0, left - 1);
    while (c < COLS - 1 && x >= colX(c + 1)) c++;
    return c;
  };
  const cellAt = (x, y) => [colAt(x), clamp(top + Math.floor((y - headH()) / rowH()), 0, ROWS - 1)];
  // The part of a range that has something in it.
  function used([a, b, x, y] = [0, 0, COLS - 1, ROWS - 1]) {
    let X = -1, Y = -1;
    for (const key of sh.cells.keys()) {
      const [c, r] = key.split(",").map(Number);
      if (c >= a && c <= x && r >= b && r <= y) [X, Y] = [Math.max(X, c), Math.max(Y, r)];
    }
    return X < 0 ? null : [a, b, X, Y];
  }

  const grid = Stage((p, w, ht) => {
    const k = getTheme().colors, small = getTheme().font("small"), rh = rowH(), hw = headW(), hh = headH(), q = range(), several = many();
    let lastC = left;
    while (lastC < COLS && colX(lastC) < w) lastC++;
    const lastR = Math.min(ROWS, top + Math.ceil((ht - hh) / rh)), xs = Array.from({ length: lastC - left + 1 }, (_, i) => colX(left + i)), X = (c) => xs[clamp(c, left, lastC) - left], Y = (r) => hh + (clamp(r, top, lastR) - top) * rh, right = X(lastC), bottom = Y(lastR);
    d.fill(p, 0, 0, w, ht, k.field);
    const isCur = (c, r) => c === cur[0] && r === cur[1], ink = (c, r) => (several && c >= q[0] && c <= q[2] && r >= q[1] && r <= q[3] && !isCur(c, r) ? k.select_fg : k.field_fg);
    if (display.grid) {
      const g = p.ctx;
      g.fillStyle = k.field_fg;
      for (let c = left + 1; c <= lastC; c++) for (let y = hh; y < bottom; y += 2) g.fillRect(X(c) - 1, y, 1, 1);
      for (let r = top + 1; r <= lastR; r++) for (let x = hw; x < right; x += 2) g.fillRect(x, Y(r) - 1, 1, 1);
    }
    if (several) {
      d.fill(p, X(q[0]), Y(q[1]), X(q[2] + 1) - 1, Y(q[3] + 1) - 1, k.select);
      if (cur[0] >= left && cur[0] < lastC && cur[1] >= top && cur[1] < lastR) d.fill(p, X(cur[0]), Y(cur[1]), X(cur[0] + 1) - 1, Y(cur[1] + 1) - 1, k.field);
    }
    for (const key of sh.cells.keys()) {
      const [c, r] = key.split(",").map(Number);
      if (c < left || c >= lastC || r < top || r >= lastR || (editing && isCur(c, r))) continue;
      const v = display.formulas ? sh.raw(c, r) : sh.result(c, r), fm = formatOf(c, r), f = styled(fm), x = X(c), y = Y(r), mid = y + rh / 2, cw = width(c);
      let s = display.formulas ? v : written(v, fm?.n);
      const side = fm?.a || (display.formulas ? "left" : typeof v === "number" ? "right" : v instanceof CellError ? "center" : "left");
      let span = 1;
      if (typeof v === "number") {
        if (f.measure(s) > cw - 6) s = "#".repeat(Math.max(1, Math.floor((cw - 6) / f.measure("#"))));
      } else {
        // words run on over empty cells to the right
        if (side === "left") while (c + span < lastC && !sh.raw(c + span, r) && f.measure(s) > X(c + span) - x - 8) span++;
        if (span > 1 && !several) d.fill(p, x, y, X(c + span) - 2, y + rh - 2, k.field);
        s = d.ellipsize(s, f, X(c + span) - x - 6);
      }
      side === "right" ? d.text(p, x + cw - 4, mid, s, f, ink(c, r), "e") : side === "center" ? d.text(p, x + cw / 2, mid, s, f, ink(c, r), "center") : d.text(p, x + 3, mid, s, f, ink(c, r));
    }
    if (right < w) d.fill(p, right, hh, w, ht, k.window);
    if (bottom < ht) d.fill(p, hw, bottom, w, ht, k.window);
    const [c, r] = cur;
    if (c >= left && c < lastC && r >= top && r < lastR) {
      const x = X(c), y = Y(r), z = X(c + 1) - 1, b = y + rh - 1;
      if (editing) { // what is being typed shows in its place
        const f = styled(formatOf(c, r));
        let s = entry.value;
        while (s && f.measure(s) > z - x - 6) s = s.slice(1);
        d.fill(p, x, y, z, b, k.field);
        d.text(p, x + 3, y + rh / 2, s, f, k.field_fg);
      }
      d.frame(p, Math.max(hw, x - 1), Math.max(hh, y - 1), z, b, k.field_fg);
      d.frame(p, x, y, z - 1, b - 1, k.field_fg);
    }
    if (!display.heads) return;
    d.fill(p, 0, 0, w, hh - 1, k.face);
    d.fill(p, 0, 0, hw - 1, ht, k.face);
    const title = (x1, y1, x2, y2, s, on) => {
      if (on) d.fill(p, x1, y1, x2 - 1, y2 - 1, k.select);
      d.text(p, (x1 + x2) / 2, (y1 + y2) / 2, s, small, on ? k.select_fg : k.fg, "center");
    };
    for (let c = left; c < lastC; c++) {
      title(X(c), 0, X(c + 1), hh, colName(c), several && c >= q[0] && c <= q[2] && q[1] === 0 && q[3] === ROWS - 1);
      d.vline(p, X(c + 1) - 1, 0, hh - 1, k.border);
    }
    for (let r = top; r < lastR; r++) {
      title(0, Y(r), hw, Y(r + 1), String(r + 1), several && r >= q[1] && r <= q[3] && q[0] === 0 && q[2] === COLS - 1);
      d.hline(p, 0, hw - 1, Y(r + 1) - 1, k.border);
    }
    d.hline(p, 0, w, hh - 1, k.border);
    d.vline(p, hw - 1, 0, ht, k.border);
  }, { tab: true, down(x, y, e) {
    const inHead = y < headH(), inSide = x < headW(), [c, r] = cellAt(x, y);
    if (inHead) { // the right edge of a column's title sets how wide it is
      const near = edgeAt(x);
      if (near >= 0) {
        const was = width(near);
        drag(e, (ev) => {
          widths.set(near, clamp(Math.round(was + grid.at(ev)[0] - x), 12, 600));
          scrollTo(left, top);
        }, () => {
          const now = width(near);
          widths.set(near, was);
          change([["width", near, now]]);
        });
        return false;
      }
    }
    if (editing) {
      if (!inHead && !inSide && point(c, r)) {
        e.preventDefault();
        pointed.from = [c, r];
        drag(e, (ev) => point(...cellAt(...grid.at(ev)), true), () => entry.focus());
        return false;
      }
      commit(0, 0);
    }
    dragging = inHead && inSide ? null : inHead ? "col" : inSide ? "row" : "cell";
    if (!dragging) return selectAll(), false;
    if (e.shiftKey) stretch(x, y);
    else if (dragging === "col") choose([c, 0], [c, ROWS - 1]);
    else if (dragging === "row") choose([0, r], [COLS - 1, r]);
    else select(c, r);
  }, move: (x, y) => stretch(x, y), hover: (x, y) => (grid.style.cursor = y < headH() && edgeAt(x) >= 0 ? "col-resize" : ""),
  dbl: (x, y) => x >= headW() && y >= headH() && edit(), wheel(x, y, e) {
    const n = (v) => (v ? clamp(Math.round(v / 24), -5, 5) || Math.sign(v) : 0), side = e.shiftKey && !e.deltaX;
    scrollTo(left + (side ? n(e.deltaY) : Math.trunc(e.deltaX / 40)), top + (side ? 0 : n(e.deltaY)));
  } });
  let dragging = "cell";
  function edgeAt(x) {
    for (let c = left; c < COLS && colX(c) < grid.clientWidth; c++) if (Math.abs(x - colX(c + 1)) <= 3 && x > headW()) return c;
    return -1;
  }
  function stretch(x, y) {
    const [c, r] = cellAt(x, y);
    if (dragging === "col") return choose([cur[0], 0], [c, ROWS - 1]);
    if (dragging === "row") return choose([0, cur[1]], [COLS - 1, r]);
    select(c, r, true);
  }
  function scrollTo(l, t) {
    const vr = visible()[1];
    let last = COLS - 1; // the furthest the left column goes
    for (let room = grid.clientWidth - headW() - width(last); last > 0 && (room -= width(last - 1)) >= 0; ) last--;
    left = clamp(l, 0, last);
    top = clamp(t, 0, Math.max(0, ROWS - vr));
    const vc = visible()[0];
    vbar.set(top / ROWS, Math.min(1, (top + vr) / ROWS));
    hbar.set(left / COLS, Math.min(1, (left + vc) / COLS));
    soon(grid);
  }
  const scroll = (axis) => (what, n, unit) => {
    const [total, seen, at] = axis === "y" ? [ROWS, visible()[1], top] : [COLS, visible()[0], left], to = what === "moveto" ? Math.round(n * total) : at + n * (unit === "pages" ? Math.max(1, seen - 1) : 1);
    axis === "y" ? scrollTo(left, to) : scrollTo(to, top);
  };
  const vbar = Scrollbar("vertical", scroll("y"), ""), hbar = Scrollbar("horizontal", scroll("x"), "");
  const ref = Label("A1"), entry = Field("", { ariaLabel: "Contents of the cell", autocapitalize: "off", autocomplete: "off", spellcheck: false, onfocus: () => {
    editing = true;
    mode();
  }, oninput: () => soon(grid) }), status = h("div.status");
  const tick = (sign, name, fn) => h("div.sheet-tick.off", { role: "button", ariaLabel: name, onpointerdown: (e) => {
    e.preventDefault();
    if (editing) fn();
  } }, sign);
  const ticks = [tick("✕", "Cancel", () => cancel()), tick("✓", "Enter", () => commit(0, 0))];
  function mode() {
    for (const t of ticks) t.classList.toggle("off", !editing);
    if (editing) status.textContent = "Enter";
    soon(grid);
  }
  function cancel() {
    editing = false;
    grid.focus();
    selected();
  }

  function show1([c, r]) { // scroll until a cell can be seen
    const [vc, vr] = visible();
    let l = Math.min(left, c);
    if (c >= left + vc) { // as few columns as will do
      l = c;
      for (let room = grid.clientWidth - headW() - width(c); l > 0 && (room -= width(l - 1)) >= 0; ) l--;
    }
    scrollTo(l, r < top ? r : r >= top + vr ? r - vr + 1 : top);
  }
  function select(c, r, extend = false) {
    end = [clamp(c, 0, COLS - 1), clamp(r, 0, ROWS - 1)];
    if (!extend) cur = [...end];
    show1(end);
    selected();
  }
  function choose(a, b) { // without scrolling
    [cur, end] = [a, b];
    selected();
  }
  function selected() {
    const [c, r] = cur, q = range(), some = many() && used(q), nums = [];
    ref.textContent = cellName(c, r);
    entry.value = sh.raw(c, r);
    editing = false;
    pointed = null;
    if (some) for (let j = q[1]; j <= some[3]; j++) for (let i = q[0]; i <= some[2]; i++) if (typeof sh.result(i, j) === "number") nums.push(sh.result(i, j));
    status.textContent = "Ready" + (nums.length ? `    ${refName(q)}    Sum ${show(nums.reduce((a, b) => a + b, 0))}    Count ${nums.length}` : "");
    mode();
  }
  // ---- changes: [what, where, new], where what is "cell", "format" or "width"
  const now = { cell: (k) => sh.cells.get(k) || "", format: (k) => formats.get(k) ?? null, width: (k) => widths.get(k) ?? null };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  function set(what, k, v) {
    if (what === "cell") return sh.set(...k.split(",").map(Number), v);
    const map = what === "format" ? formats : widths;
    v === null ? map.delete(k) : map.set(k, v);
  }
  function redrawn() {
    doc.touch();
    scrollTo(left, top);
    for (const w of windows.values()) soon(w.stage);
  }
  function change(list) {
    const step = list.map(([what, k, v]) => [what, k, now[what](k), v]).filter(([, , a, b]) => !same(a, b));
    if (!step.length) return;
    undo.push(step);
    redo.length = 0;
    for (const [what, k, , v] of step) set(what, k, v);
    redrawn();
  }
  const inside = (c, r) => c >= 0 && r >= 0 && c < COLS && r < ROWS;
  const put = (list) => change(list.filter(([c, r]) => inside(c, r)).map(([c, r, t]) => ["cell", c + "," + r, t]));
  function commit(dc, dr) {
    put([[...cur, entry.value]]);
    editing = false;
    grid.focus();
    select(cur[0] + dc, cur[1] + dr);
  }
  function edit(t) {
    if (t !== undefined) entry.value = t;
    entry.focus();
    entry.setSelectionRange(entry.value.length, entry.value.length);
  }
  // While typing a formula, clicking a cell puts in its name, and dragging a range.
  function point(c, r, more = false) {
    if (more && pointed) entry.setSelectionRange(pointed.at, pointed.at + pointed.name.length);
    else if (pointed && entry.selectionStart === pointed.at + pointed.name.length && entry.value.slice(pointed.at, entry.selectionStart) === pointed.name) entry.setSelectionRange(pointed.at, entry.selectionStart); // another one instead
    else if (!entry.value.startsWith("=") || !/[=(,:+\-*/^&]\s*$/.test(entry.value.slice(0, entry.selectionStart))) return false;
    const at = entry.selectionStart, name = refName(box(more ? pointed.from : [c, r], [c, r]));
    entry.setRangeText(name, at, entry.selectionEnd, "end");
    pointed = { ...pointed, at, name };
    soon(grid);
    return true;
  }
  const cellsIn = ([a, b, x, y] = range()) => {
    const out = [];
    for (let r = b; r <= y; r++) for (let c = a; c <= x; c++) out.push([c, r]);
    return out;
  };
  const clear = () => {
    put(cellsIn().map(([c, r]) => [c, r, ""]));
    selected();
  };
  const step = (from, to, i) => {
    if (editing || !from.length) return;
    const s = from.pop();
    to.push(s);
    for (const q of s) set(q[0], q[1], q[i]);
    redrawn();
    const first = s.find((q) => q[0] !== "width");
    first ? select(...first[1].split(",").map(Number)) : selected();
  };
  const copy = (cut = false) => {
    if (editing) return copyText(entry.value.slice(entry.selectionStart, entry.selectionEnd) || entry.value);
    const q = used(range()) || [...cur, ...cur], [a, b, x, y] = q;
    const t = Array.from({ length: y - b + 1 }, (_, j) => Array.from({ length: x - a + 1 }, (_, i) => sh.raw(a + i, b + j)).join("\t")).join("\n");
    clip = { text: t, cut, cells: cellsIn(q).map(([c, r]) => [c - a, r - b, sh.raw(c, r), formatOf(c, r) ?? null]), at: [a, b], one: a === x && b === y };
    return copyText(t);
  };
  async function paste() {
    const t = (await pasteText()) ?? clip?.text ?? null;
    if (t === null) return;
    if (editing) return entry.setRangeText(t.split("\n")[0], entry.selectionStart, entry.selectionEnd, "end"), soon(grid);
    const [c, r] = range();
    if (clip && t.replace(/\r/g, "") === clip.text) { // our own: formulas follow, unless they were moved
      const places = clip.one ? cellsIn() : [[c, r]];
      change(places.flatMap(([c, r]) => clip.cells.filter(([i, j]) => inside(c + i, r + j)).flatMap(([i, j, raw, f]) => {
        const k = `${c + i},${r + j}`;
        return [["cell", k, clip.cut ? raw : shifted(raw, c - clip.at[0], r - clip.at[1])], ["format", k, f]];
      })));
    } else put(t.replace(/\r/g, "").replace(/\n+$/, "").split("\n").flatMap((l, j) => l.split("\t").map((v, i) => [c + i, r + j, v])));
    selected();
  }
  function fill(down) {
    const [a, b, x, y] = range();
    if (down ? b === y : a === x) return beep();
    change(cellsIn().flatMap(([c, r]) => {
      const [i, j] = down ? [c, b] : [a, r];
      return [["cell", c + "," + r, shifted(sh.raw(i, j), c - i, r - j)], ["format", c + "," + r, formatOf(i, j) ?? null]];
    }));
    selected();
  }
  function selectAll() {
    if (editing) return entry.select();
    choose([0, 0], [COLS - 1, ROWS - 1]);
  }
  // ---- how cells look
  function look(more) {
    change(cellsIn().map(([c, r]) => {
      const f = Object.fromEntries(Object.entries({ ...formatOf(c, r), ...more }).filter(([, v]) => v));
      return ["format", c + "," + r, Object.keys(f).length ? f : null];
    }));
  }
  async function askNumber() {
    const was = numberFormat(...cur) || "General";
    let got = was;
    const list = List(FORMATS, { onselect: (f) => (got = f) });
    list.classList.add("font-list");
    list.select(FORMATS.indexOf(was), false);
    if ((await dialog(list, { title: "Format Number", buttons: ["Cancel", "OK"], owner: win })) === "OK") look({ n: got === "General" ? null : got });
  }
  async function askAlignment() {
    const v = new Var(formatOf(...cur)?.a || ""), ask = col(...[["", "General"], ["left", "Left"], ["center", "Center"], ["right", "Right"]].map(([k, l]) => Radio(l, v, k)));
    if ((await dialog(ask, { title: "Alignment", buttons: ["Cancel", "OK"], owner: win })) === "OK") look({ a: v.value });
  }
  async function askWidth() {
    const got = await askForm("Column Width", [["Column width:", "n", +((width(cur[0]) - 5) / CHAR).toFixed(1), "number"]], { owner: win });
    if (!got) return;
    if (!(got.n >= 1 && got.n <= 80)) return beep();
    const [a, , x] = range();
    change(Array.from({ length: x - a + 1 }, (_, i) => ["width", a + i, Math.round(got.n * CHAR + 5)]));
  }
  async function askDisplay() {
    const got = await askForm("Display", [["Formulas", "formulas", display.formulas, "check"], ["Gridlines", "grid", display.grid, "check"], ["Row & Column Headings", "heads", display.heads, "check"]], { owner: win });
    if (!got) return;
    Object.assign(display, got);
    redrawn();
  }
  // ---- Formula and Data
  async function pasteFunction() {
    let got = functionNames()[0];
    const list = List(functionNames(), { onselect: (f) => (got = f) });
    list.classList.add("font-list");
    list.select(0, false);
    const was = editing ? [entry.value, entry.selectionStart, entry.selectionEnd] : null;
    if ((await dialog(list, { title: "Paste Function", buttons: ["Cancel", "OK"], owner: win })) !== "OK") return was && entry.focus();
    const [t, a, b] = was || ["=", 1, 1], head = t ? t.slice(0, a) : "=";
    edit(`${head}${got}()${t.slice(b)}`);
    entry.setSelectionRange(head.length + got.length + 1, head.length + got.length + 1);
    soon(grid);
  }
  async function goTo() {
    const got = await askString("Go to which cell or range?", { title: "Goto", owner: win });
    if (got === null) return;
    const q = parseRange(got);
    if (!q) return beep();
    select(q[0], q[1]);
    choose([q[0], q[1]], [q[2], q[3]]);
  }
  function findNext() {
    const w = wanted.toLowerCase(), [c, r] = cur, order = ([a, b]) => b * COLS + a, here = order([c, r]);
    const all = [...sh.cells].filter(([k, t]) => t.toLowerCase().includes(w) || written(sh.result(...k.split(",").map(Number)), formats.get(k)?.n).toLowerCase().includes(w)).map(([k]) => k.split(",").map(Number)).sort((a, b) => order(a) - order(b));
    const got = all.find((p) => order(p) > here) || all[0];
    got ? select(...got) : alert(`“${wanted}” is not in this sheet.`, { owner: win });
  }
  async function find() {
    const got = await askString("Find what?", { title: "Find", initial: wanted, owner: win });
    if (!got) return;
    wanted = got;
    findNext();
  }
  async function sort() {
    const q = many() ? used(range()) : null;
    if (!q || q[1] === q[3]) return alert("Select the rows to sort first.", { owner: win });
    const [a, b, x, y] = q, names = Array.from({ length: x - a + 1 }, (_, i) => [a + i, "Column " + colName(a + i)]);
    const got = await askForm("Sort", [["Sort by:", "key", clamp(cur[0], a, x), names], ["Order:", "down", false, [[false, "Ascending"], [true, "Descending"]]]], { owner: win });
    if (!got) return;
    const kind = (v) => (v === null ? 3 : v instanceof CellError ? 2 : typeof v === "string" ? 1 : 0), way = got.down ? -1 : 1;
    const rows = Array.from({ length: y - b + 1 }, (_, i) => [b + i, sh.result(got.key, b + i)]);
    rows.sort(([, p], [, r]) => {
      if (kind(p) === 3 || kind(r) === 3) return kind(p) - kind(r); // blanks come last either way
      return way * (kind(p) - kind(r) || (typeof p === "string" ? p.localeCompare(r) : typeof p === "number" ? p - r : 0));
    });
    change(rows.flatMap(([was], i) => names.flatMap(([c]) => [["cell", `${c},${b + i}`, shifted(sh.raw(c, was), 0, b + i - was)], ["format", `${c},${b + i}`, formatOf(c, was) ?? null]])));
    selected();
  }
  async function series() {
    const [a, b, x, y] = range();
    if (!many()) return alert("Put the first number in a cell, then select it and the cells to fill.", { owner: win });
    const got = await askForm("Series", [["Series in:", "down", y - b >= x - a, [[false, "Rows"], [true, "Columns"]]], ["Step value:", "step", 1, "number"]], { owner: win });
    if (!got) return;
    const { down } = got;
    put(cellsIn().flatMap(([c, r]) => {
      const first = down ? sh.result(c, b) : sh.result(a, r), i = down ? r - b : c - a;
      return typeof first !== "number" || !i ? [] : [[c, r, show(+(first + i * got.step).toPrecision(12))]];
    }));
    selected();
  }
  // ---- charts
  // The cells to draw: the selection, or the block of cells around the active one.
  function toChart() {
    if (many()) return used(range());
    let q = [...cur, ...cur];
    const busy = (c, r) => inside(c, r) && !!sh.raw(c, r), any = (z) => cellsIn(z).some(([c, r]) => busy(c, r));
    for (let grew = true; grew; ) {
      grew = false;
      const [a, b, x, y] = q;
      for (const [i, z, by] of [[0, [a - 1, b, a - 1, y], -1], [1, [a, b - 1, x, b - 1], -1], [2, [x + 1, b, x + 1, y], 1], [3, [a, y + 1, x, y + 1], 1]]) if (any(z)) {
        q = [...q];
        q[i] += by;
        grew = true;
        break;
      }
    }
    return sh.raw(...cur) || q[0] !== q[2] || q[1] !== q[3] ? q : used();
  }
  function addChart() {
    if (editing) commit(0, 0);
    const q = toChart();
    if (!q || !cellsIn(q).some(([c, r]) => typeof sh.result(c, r) === "number")) return alert("Select the cells to draw first.  Some of them must have numbers in them.", { owner: win });
    let n = 1;
    while (charts.some((c) => c.name === "Chart" + n)) n++;
    const c = newChart("Chart" + n, q);
    charts.push(c);
    doc.touch();
    openChart(c);
  }
  function openChart(c) {
    if (windows.get(c) && !windows.get(c).closed) return windows.get(c).activate();
    const data = () => chartData(sh, numberFormat, c), redraw = () => {
      doc.touch();
      soon(stage);
    };
    const stage = Stage((p, w, ht) => drawChart(p.ctx, w, ht, c, data())), size = () => [Math.max(200, stage.clientWidth), Math.max(150, stage.clientHeight)];
    const flag = (label, key, get = () => c[key]) => ({ label, check: get, command: () => {
      c[key] = !get();
      redraw();
    } });
    const kind = new Var(c.type), way = () => c.by ?? (c.range[3] - c.range[1] >= c.range[2] - c.range[0] ? "cols" : "rows");
    const w = app.window({ title: c.name, width: 440, height: 300, owner: win, menus: [
      ["File", [it("New…", askNew, "Cmd+N"), "-", it("Close", () => w.close(), "Cmd+W"), it("Save", () => doc.save(), "Cmd+S"), "-", it("Print…", () => printPages([h("img", { src: chartCanvas(c, data(), ...size(), 3).toDataURL(), alt: c.name, style: { width: "100%" } })], { margin: "1in", wide: true }), "Cmd+P"), "-", it("Quit", quit, "Cmd+Q")]],
      ["Edit", [it("Copy Chart", () => copyItem(pictureItem(GreyPicture.of(chartCanvas(c, data(), ...size())).to_bits("threshold"))), "Cmd+C"), "-", it("Delete Chart…", async () => {
        if (!(await confirm(`Delete “${c.name}”?`, { yes: "Delete", owner: w }))) return;
        charts.splice(charts.indexOf(c), 1);
        doc.touch();
        w.destroy();
      })]],
      ["Gallery", () => [...TYPES.map((t) => ({ label: t, radio: kind, value: t, command: () => {
        c.type = kind.value = t;
        redraw();
      } })), "-", { ...flag("Stacked", "stacked", () => c.type === "Area" || c.stacked), disabled: !["Bar", "Column"].includes(c.type) }]],
      ["Chart", () => [it("Titles…", async () => {
        const got = await askForm("Titles", [["Chart title:", "title", c.title ?? (data().series.length === 1 || c.type === "Pie" ? data().series[0].name : "")], ["Category (X) axis:", "x", c.x], ["Value (Y) axis:", "y", c.y]], { owner: w });
        if (!got) return;
        Object.assign(c, got);
        redraw();
      }), it("Data Range…", async () => {
        const got = await askString("Draw which cells?", { title: "Data Range", initial: refName(c.range), owner: w });
        if (got === null) return;
        const q = parseRange(got);
        if (!q) return beep();
        c.range = q;
        redraw();
      }), "-", flag("Legend", "legend", () => c.legend ?? (c.type === "Pie" || data().series.length > 1)), flag("Gridlines", "grid"), "-",
      ...[["cols", "Series in Columns"], ["rows", "Series in Rows"]].map(([k, label]) => ({ label, check: () => way() === k, command: () => {
        c.by = k;
        redraw();
      } }))]],
      ["Window", windowMenu],
    ] }, stage);
    w.stage = stage;
    windows.set(c, w);
  }
  const windowMenu = () => [it(win.title.replace("• ", ""), () => win.activate()), ...(charts.length ? ["-"] : []), ...charts.map((c) => it(c.name, () => openChart(c)))];
  async function askNew() {
    const v = new Var("sheet"), ask = col(Radio("Worksheet", v, "sheet"), Radio("Chart", v, "chart"));
    if ((await dialog(ask, { title: "New", buttons: ["Cancel", "OK"] })) === "OK") v.value === "sheet" ? open(app) : addChart();
  }
  // ---- files and printing
  const save = () => JSON.stringify({ kind: KIND, version: 1, cells: Object.fromEntries([...sh.cells].map(([k, t]) => [cellName(...k.split(",").map(Number)), t])), formats: Object.fromEntries([...formats].map(([k, f]) => [cellName(...k.split(",").map(Number)), f])),
    widths: Object.fromEntries([...widths].map(([c, w]) => [colName(c), w])), display, charts: charts.map((c) => ({ ...c, range: refName(c.range) })) }, null, 1);
  function read(source) {
    let o = null;
    try {
      o = JSON.parse(source);
    } catch { /* said below */ }
    if (o?.kind !== KIND) throw new Error("This is not a Sheet file.");
    const each = (map, fn) => Object.entries(map || {}).forEach(([k, v]) => {
      const at = parseRef(k);
      if (at) fn(at, v);
    });
    each(o.cells, (at, t) => sh.set(...at, String(t)));
    each(o.formats, (at, f) => f && formats.set(at.join(), { ...(FORMATS.includes(f.n) && { n: f.n }), ...(["left", "center", "right"].includes(f.a) && { a: f.a }), ...(f.b && { b: true }), ...(f.i && { i: true }) }));
    for (const [k, w] of Object.entries(o.widths || {})) if (parseRef(k + "1") && w > 0) widths.set(parseRef(k + "1")[0], clamp(+w, 12, 600));
    for (const k of Object.keys(display)) if (typeof o.display?.[k] === "boolean") display[k] = o.display[k];
    for (const c of Array.isArray(o.charts) ? o.charts : []) {
      const q = parseRange(c.range);
      if (q) charts.push({ ...newChart(String(c.name || "Chart"), q, TYPES.includes(c.type) ? c.type : "Column"), by: ["cols", "rows"].includes(c.by) ? c.by : null, title: typeof c.title === "string" ? c.title : null, x: String(c.x || ""), y: String(c.y || ""), legend: typeof c.legend === "boolean" ? c.legend : null, grid: !!c.grid, stacked: !!c.stacked });
    }
  }
  async function load(path) {
    const source = await fs.text(path), ours = /\.sheet$/i.test(path);
    if (ours && !source.includes(KIND)) throw new Error("This is not a Sheet file.");
    for (const w of windows.values()) w.destroy();
    for (const x of [windows, formats, widths, sh.cells, sh.cache]) x.clear();
    charts.length = undo.length = redo.length = 0;
    Object.assign(display, { grid: true, formulas: false, heads: true });
    const cut = ours ? read(source) : sh.readCsv(source);
    doc.clean(path);
    select(0, 0);
    if (cut) alert(`Only the first ${ROWS} rows and ${COLS} columns were loaded.`, { icon: "caution" });
  }
  function print() {
    const q = used();
    if (!q) return alert("There is nothing to print.", { owner: win });
    const table = h("table.sheet-paper" + (display.grid ? ".lined" : ""), ...Array.from({ length: q[3] + 1 }, (_, r) => h("tr", ...Array.from({ length: q[2] + 1 }, (_, c) => {
      const v = sh.result(c, r), f = formatOf(c, r);
      return h("td", { style: { width: width(c) + "pt", textAlign: f?.a || (typeof v === "number" ? "right" : v instanceof CellError ? "center" : "left"), fontWeight: f?.b ? "bold" : "", fontStyle: f?.i ? "italic" : "" } }, display.formulas ? sh.raw(c, r) : written(v, f?.n));
    }))));
    printPages([table], { margin: "0.75in" });
  }
  async function quit() {
    for (const w of [...app.windows]) {
      await w.close();
      if (!w.closed) return;
    }
  }
  const it = (label, command, accel, more) => ({ label, command, accel, ...more });
  const win = app.window({ title: "Sheet", width: 600, height: 440, menus: [
    ["File", [it("New…", askNew, "Cmd+N"), it("New Chart", addChart, "Cmd+Shift+N"), it("Open…", async () => {
      const p = await openFile({ exts: [".sheet", ".csv"] });
      if (!p) return;
      try {
        doc.path || doc.dirty ? await open(app, p) : await load(p);
      } catch (e) {
        alert(e.message, { icon: "stop" });
      }
    }, "Cmd+O"), "-", it("Close", () => win.close(), "Cmd+W"), it("Save", () => doc.save(), "Cmd+S"), it("Save As…", () => doc.saveAs(), "Cmd+Shift+S"), "-", it("Print…", print, "Cmd+P"), "-", it("Quit", quit, "Cmd+Q")]],
    ["Edit", () => [it("Undo", () => step(undo, redo, 2), "Cmd+Z", { disabled: !undo.length }), it("Redo", () => step(redo, undo, 3), "Cmd+Shift+Z", { disabled: !redo.length }), "-", it("Cut", async () => {
      await copy(true);
      if (!editing) return clear();
      entry.setRangeText("");
      soon(grid);
    }, "Cmd+X"), it("Copy", () => copy(), "Cmd+C"), it("Paste", paste, "Cmd+V"), it("Clear", clear), "-", it("Fill Right", () => fill(false), "Cmd+R"), it("Fill Down", () => fill(true), "Cmd+D"), "-", it("Select All", selectAll, "Cmd+A")]],
    ["Formula", [it("Paste Function…", pasteFunction), "-", it("Goto…", goTo, "Cmd+Shift+G"), it("Find…", find, "Cmd+F"), it("Find Next", () => (wanted ? findNext() : find()), "Cmd+G")]],
    ["Format", () => [it("Number…", askNumber), it("Alignment…", askAlignment), { label: "Bold", accel: "Cmd+B", check: () => !!formatOf(...cur)?.b, command: () => look({ b: !formatOf(...cur)?.b }) }, { label: "Italic", accel: "Cmd+I", check: () => !!formatOf(...cur)?.i, command: () => look({ i: !formatOf(...cur)?.i }) }, "-", it("Column Width…", askWidth)]],
    ["Data", [it("Sort…", sort), it("Series…", series)]],
    ["Options", [it("Display…", askDisplay)]],
    ["Window", windowMenu],
  ] }, h("div.sheet-bar", ref, ...ticks, entry), h("div.scroller.grow1", { style: "grid-template-columns: 1fr auto; grid-template-rows: 1fr auto" }, grid, vbar, hbar, h("div.corner")), status);
  win.focusEl = grid;
  win.onresize = () => scrollTo(left, top);
  win.onkey = (e) => {
    const k = e.key, inEntry = e.target === entry, s = e.shiftKey ? -1 : 1, far = e.shiftKey ? end : cur;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const moves = { ArrowUp: [0, -1], ArrowDown: [0, 1], Enter: [0, s], Tab: [s, 0], ...(inEntry ? {} : { ArrowLeft: [-1, 0], ArrowRight: [1, 0], PageUp: [0, -visible()[1]], PageDown: [0, visible()[1]], Home: [-COLS, 0] }) };
    if (moves[k]) {
      const grow = e.shiftKey && k.startsWith("Arrow"), at = grow ? far : cur;
      inEntry ? commit(...moves[k]) : select(at[0] + moves[k][0], at[1] + moves[k][1], grow);
    } else if (k === "Escape" && inEntry) cancel();
    else if (inEntry) return;
    else if (k === "Backspace" || k === "Delete") clear();
    else if (k === "F2") edit();
    else if ([...k].length === 1) edit(k);
    else return;
    e.preventDefault();
  };
  const doc = new Doc({ win, name: `Worksheet${++made}`, ext: ".sheet", async save(p) {
    if (editing) commit(0, 0);
    const plain = !/\.sheet$/i.test(p);
    await fs.write(p, plain ? sh.csv() : save());
    if (plain && (charts.length || formats.size || widths.size)) await alert(`“${fs.base(p)}” keeps only what is in the cells.  To keep the charts, formats and column widths too, use Save As with a name ending in .sheet.`, { icon: "caution" });
  } });
  app.onTheme(() => scrollTo(left, top));
  if (file) await load(file);
  select(0, 0);
  grid.focus();
}
