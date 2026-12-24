// Sheet: a spreadsheet.  After demo_spreadsheet.py.
import * as fs from "../fs.js";
import * as d from "../draw.js";
import { getTheme } from "../theme.js";
import { Field, Label, Scrollbar, Separator, Stage, clamp, h, row, soon } from "../ui.js";
import { alert, openFile } from "../dialogs.js";
import { Doc, copyText, pasteText } from "./common.js";
import { COLS, CellError, ROWS, Sheet, cellName, colName, parseRef, show } from "./sheet-core.js";

const CW = 84, HW = 36;
let made = 0;
export default async function sheet(app, file) {
  app.aboutText = "Formulas start with “=”, as in =A1+B2 or =SUM(A1:A9).  Also AVERAGE, MIN, MAX, COUNT, ABS, ROUND, INT and SQRT.\n\nSheets are kept as CSV, formulas and all.";
  await open(app, file, !file);
}
async function open(app, file, sample) {
  const sh = new Sheet(), undo = [], redo = [];
  let cur = [0, 0], from = [0, 0], top = 0, left = 0, editing = false;
  const text = () => getTheme().font("text"), rowH = () => text().metrics() + 6;
  const range = () => [Math.min(cur[0], from[0]), Math.min(cur[1], from[1]), Math.max(cur[0], from[0]), Math.max(cur[1], from[1])];
  const inRange = (c, r, [a, b, x, y] = range()) => c >= a && c <= x && r >= b && r <= y;
  const visible = () => [Math.max(1, Math.floor((grid.clientWidth - HW) / CW)), Math.max(1, Math.floor((grid.clientHeight - rowH()) / rowH()))];
  const cellAt = (x, y) => [clamp(left + Math.floor((x - HW) / CW), 0, COLS - 1), clamp(top + Math.floor((y - rowH()) / rowH()), 0, ROWS - 1)];

  const grid = Stage((p, w, ht) => {
    const k = getTheme().colors, f = text(), small = getTheme().font("small"), rh = rowH(), [vc, vr] = visible(), many = cur[0] !== from[0] || cur[1] !== from[1];
    const lastC = Math.min(COLS, left + vc + 1), lastR = Math.min(ROWS, top + vr + 1), right = HW + (lastC - left) * CW, bottom = rh + (lastR - top) * rh;
    d.fill(p, 0, 0, w, ht, k.field);
    d.fill(p, 0, 0, w, rh, k.face);
    d.fill(p, 0, 0, HW, ht, k.face);
    for (let c = left; c < lastC; c++) {
      const x = HW + (c - left) * CW, on = c === cur[0];
      if (on) d.fill(p, x, 0, x + CW, rh, k.select);
      d.text(p, x + CW / 2, rh / 2, colName(c), small, on ? k.select_fg : k.fg, "center");
    }
    for (let r = top; r < lastR; r++) {
      const y = rh + (r - top) * rh, on = r === cur[1];
      if (on) d.fill(p, 0, y, HW, y + rh, k.select);
      d.text(p, HW / 2, y + rh / 2, String(r + 1), small, on ? k.select_fg : k.fg, "center");
    }
    const q = range(), ink = (c, r) => (many && inRange(c, r, q) ? k.select_fg : k.field_fg);
    if (many) d.fill(p, HW + (Math.max(q[0], left) - left) * CW, rh + (Math.max(q[1], top) - top) * rh, HW + (Math.max(left, q[2] + 1) - left) * CW, rh + (Math.max(top, q[3] + 1) - top) * rh, k.select);
    for (let c = left; c <= lastC; c++) d.vline(p, HW + (c - left) * CW, rh, bottom, k.shade);
    for (let r = top; r <= lastR; r++) d.hline(p, HW, right, rh + (r - top) * rh, k.shade);
    d.hline(p, 0, w, rh - 1, k.border);
    d.vline(p, HW - 1, 0, ht, k.border);
    if (right < w) d.fill(p, right + 1, rh, w, ht, k.window);
    if (bottom < ht) d.fill(p, HW, bottom + 1, w, ht, k.window);
    for (const key of sh.cells.keys()) {
      const [c, r] = key.split(",").map(Number);
      if (c < left || c >= lastC || r < top || r >= lastR) continue;
      const v = sh.result(c, r), x = HW + (c - left) * CW, y = rh + (r - top) * rh, mid = y + rh / 2;
      let s = show(v);
      if (typeof v === "number") {
        if (f.measure(s) > CW - 8) s = "#".repeat(Math.max(1, Math.floor((CW - 8) / f.measure("#"))));
        d.text(p, x + CW - 4, mid, s, f, ink(c, r), "e");
      } else if (v instanceof CellError) d.text(p, x + CW / 2, mid, s, f, ink(c, r), "center");
      else { // words run on over empty cells to the right
        let span = 1;
        while (c + span < lastC && !sh.raw(c + span, r) && f.measure(s) > span * CW - 8) span++;
        if (span > 1 && !many) d.fill(p, x + 1, y + 1, x + span * CW - 1, y + rh - 1, k.field);
        d.text(p, x + 4, mid, d.ellipsize(s, f, span * CW - 8), f, ink(c, r));
      }
    }
    const [c, r] = cur;
    if (c >= left && c < lastC && r >= top && r < lastR) {
      const x = HW + (c - left) * CW, y = rh + (r - top) * rh;
      d.frame(p, x, y, x + CW, y + rh, k.border);
      d.frame(p, x + 1, y + 1, x + CW - 1, y + rh - 1, k.border);
    }
  }, { tab: true, down(x, y, e) {
    if (x < HW || y < rowH()) return false;
    const [c, r] = cellAt(x, y);
    if (editing && point(c, r)) {
      e.preventDefault();
      setTimeout(() => entry.focus());
      return false;
    }
    if (editing) commit(0, 0);
    e.shiftKey ? select(c, r, true) : select(c, r);
  }, move: (x, y) => select(...cellAt(x, y), true), dbl: () => edit(), wheel(x, y, e) {
    const n = (v) => (v ? clamp(Math.round(v / 24), -5, 5) || Math.sign(v) : 0), side = e.shiftKey && !e.deltaX;
    scrollTo(left + (side ? n(e.deltaY) : Math.trunc(e.deltaX / 40)), top + (side ? 0 : n(e.deltaY)));
  } });
  function scrollTo(l, t) {
    const [vc, vr] = visible();
    left = clamp(l, 0, Math.max(0, COLS - vc));
    top = clamp(t, 0, Math.max(0, ROWS - vr));
    vbar.set(top / ROWS, Math.min(1, (top + vr) / ROWS));
    hbar.set(left / COLS, Math.min(1, (left + vc) / COLS));
    soon(grid);
  }
  const scroll = (axis) => (what, n, unit) => {
    const [total, seen, at] = axis === "y" ? [ROWS, visible()[1], top] : [COLS, visible()[0], left], to = what === "moveto" ? Math.round(n * total) : at + n * (unit === "pages" ? Math.max(1, seen - 1) : 1);
    axis === "y" ? scrollTo(left, to) : scrollTo(to, top);
  };
  const vbar = Scrollbar("vertical", scroll("y"), ""), hbar = Scrollbar("horizontal", scroll("x"), "");
  const ref = Label("A1", { style: "min-width: 5ch" }), entry = Field("", { ariaLabel: "Contents of the cell", autocapitalize: "off", autocomplete: "off", onfocus: () => (editing = true) }), status = h("div.status");

  function select(c, r, extend = false) {
    cur = [clamp(c, 0, COLS - 1), clamp(r, 0, ROWS - 1)];
    if (!extend) from = [...cur];
    const [vc, vr] = visible();
    scrollTo(cur[0] < left ? cur[0] : cur[0] >= left + vc ? cur[0] - vc + 1 : left, cur[1] < top ? cur[1] : cur[1] >= top + vr ? cur[1] - vr + 1 : top);
    selected();
  }
  function selected() {
    const [c, r] = cur, raw = sh.raw(c, r), q = range(), nums = [];
    ref.textContent = cellName(c, r);
    entry.value = raw;
    editing = false;
    if (q[0] !== q[2] || q[1] !== q[3]) {
      for (let j = q[1]; j <= q[3]; j++) for (let i = q[0]; i <= q[2]; i++) if (typeof sh.result(i, j) === "number") nums.push(sh.result(i, j));
      status.textContent = `${cellName(q[0], q[1])}:${cellName(q[2], q[3])}` + (nums.length ? `    Sum ${show(nums.reduce((a, b) => a + b, 0))}    Count ${nums.length}` : "");
    } else status.textContent = raw.startsWith("=") ? `${cellName(c, r)} = ${show(sh.result(c, r))}` : "Type a value or a formula such as =SUM(A1:A9)";
  }
  // Change cells, [[c, r, text], ...], as one step.
  function put(list) {
    const step = list.filter(([c, r, t]) => c < COLS && r < ROWS && sh.raw(c, r) !== t).map(([c, r, t]) => [c, r, sh.raw(c, r), t]);
    if (!step.length) return;
    undo.push(step);
    redo.length = 0;
    for (const [c, r, , t] of step) sh.set(c, r, t);
    doc.touch();
    soon(grid);
  }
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
  // While typing a formula, clicking a cell puts in its name.
  function point(c, r) {
    if (!entry.value.startsWith("=") || !/[=(,:+\-*/^&]\s*$/.test(entry.value.slice(0, entry.selectionStart))) return false;
    entry.setRangeText(cellName(c, r), entry.selectionStart, entry.selectionEnd, "end");
    return true;
  }
  const cellsIn = () => {
    const [a, b, x, y] = range(), out = [];
    for (let r = b; r <= y; r++) for (let c = a; c <= x; c++) out.push([c, r]);
    return out;
  };
  const clear = () => {
    put(cellsIn().map(([c, r]) => [c, r, ""]));
    selected();
  };
  const step = (a, b, i) => {
    if (editing || !a.length) return;
    const s = a.pop();
    b.push(s);
    for (const q of s) sh.set(q[0], q[1], q[i]);
    doc.touch();
    select(s[0][0], s[0][1]);
  };
  const copy = () => {
    if (editing) return copyText(entry.value.slice(entry.selectionStart, entry.selectionEnd) || entry.value);
    const [a, b, x, y] = range();
    return copyText(Array.from({ length: y - b + 1 }, (_, j) => Array.from({ length: x - a + 1 }, (_, i) => sh.raw(a + i, b + j)).join("\t")).join("\n"));
  };
  async function paste() {
    const t = await pasteText();
    if (t === null) return;
    if (editing) return entry.setRangeText(t.split("\n")[0], entry.selectionStart, entry.selectionEnd, "end");
    const [c, r] = range(), list = t.replace(/\r/g, "").replace(/\n+$/, "").split("\n").flatMap((l, j) => l.split("\t").map((v, i) => [c + i, r + j, v]));
    put(list);
    selected();
  }
  async function load(path) {
    const cut = sh.readCsv(await fs.text(path));
    undo.length = redo.length = 0;
    doc.clean(path);
    select(0, 0);
    if (cut) alert(`Only the first ${ROWS} rows and ${COLS} columns were loaded.`, { icon: "caution" });
  }
  const it = (label, command, accel, more) => ({ label, command, accel, ...more });
  const win = app.window({ title: "Sheet", width: 600, height: 440, menus: [
    ["File", [it("New", () => open(app), "Cmd+N"), it("Open…", async () => {
      const p = await openFile({ exts: [".csv"] });
      if (p) doc.path || doc.dirty ? open(app, p) : load(p);
    }, "Cmd+O"), "-", it("Close", () => win.close(), "Cmd+W"), it("Save", () => doc.save(), "Cmd+S"), it("Save As…", () => doc.saveAs(), "Cmd+Shift+S")]],
    ["Edit", () => [it("Undo", () => step(undo, redo, 2), "Cmd+Z", { disabled: !undo.length }), it("Redo", () => step(redo, undo, 3), "Cmd+Shift+Z", { disabled: !redo.length }), "-", it("Cut", async () => {
      await copy();
      editing ? entry.setRangeText("") : clear();
    }, "Cmd+X"), it("Copy", copy, "Cmd+C"), it("Paste", paste, "Cmd+V"), it("Clear", clear), "-", it("Select All", () => {
      const rows = sh.rows();
      if (editing) return entry.select();
      from = [0, 0];
      cur = [Math.max(0, (rows[0]?.length || 1) - 1), Math.max(0, rows.length - 1)];
      selected();
      soon(grid);
    }, "Cmd+A")]],
  ] }, row(ref, entry), Separator(), h("div.scroller.grow1", { style: "grid-template-columns: 1fr auto; grid-template-rows: 1fr auto" }, grid, vbar, hbar, h("div.corner")), status);
  win.body.firstChild.classList.add("pad");
  entry.style.flex = "1";
  win.focusEl = grid;
  win.onresize = () => scrollTo(left, top);
  win.onkey = (e) => {
    const k = e.key, inEntry = e.target === entry, s = e.shiftKey ? -1 : 1;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const moves = { ArrowUp: [0, -1], ArrowDown: [0, 1], Enter: [0, s], Tab: [s, 0], ...(inEntry ? {} : { ArrowLeft: [-1, 0], ArrowRight: [1, 0], PageUp: [0, -visible()[1]], PageDown: [0, visible()[1]], Home: [-COLS, 0] }) };
    if (moves[k]) inEntry ? commit(...moves[k]) : select(cur[0] + moves[k][0], cur[1] + moves[k][1], e.shiftKey && k.startsWith("Arrow"));
    else if (k === "Escape" && inEntry) {
      selected();
      grid.focus();
    } else if (inEntry) return;
    else if (k === "Backspace" || k === "Delete") clear();
    else if (k === "F2") edit();
    else if ([...k].length === 1) edit(k);
    else return;
    e.preventDefault();
  };
  const doc = new Doc({ win, name: `Untitled ${++made}`, ext: ".csv", async save(p) {
    if (editing) commit(0, 0);
    await fs.write(p, sh.csv());
  } });
  app.onTheme(() => scrollTo(left, top));
  if (file) await load(file);
  else if (sample) {
    for (const [at, t] of Object.entries({ A1: "Item", B1: "Qty", C1: "Price", D1: "Total", A2: "Floppies", B2: "10", C2: "1.25", D2: "=B2*C2", A3: "Mouse pad", B3: "2", C3: "4.50", D3: "=B3*C3", A4: "Modem 2400", B4: "1", C4: "89.95", D4: "=B4*C4", A6: "Grand total", D6: "=SUM(D2:D4)", A7: "Average price", D7: "=ROUND(AVERAGE(C2:C4), 2)" })) sh.set(...parseRef(at), t);
  }
  select(0, 0);
  grid.focus();
}
