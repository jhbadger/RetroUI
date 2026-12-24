// Genome: shows a genome from a GenBank file.  After demo_genome.py.
import * as fs from "../fs.js";
import * as d from "../draw.js";
import { getTheme } from "../theme.js";
import { make_font } from "../tkcanvas.js";
import { Button, Check, Field, Label, Radio, Scrollbar, Separator, Stage, TextArea, Var, clamp, col, h, row, soon, spring } from "../ui.js";
import { Combo } from "../menus.js";
import { alert, openFile, saveFile } from "../dialogs.js";
import { mods } from "../accessories.js";
import { copyText, helpWindow } from "./common.js";
import { MODES, Scope, bp, findFeature, ntOf, parseGenbank, parsePosition, parseQuery, proteinOf } from "./genbank.js";
import { CircleView, StripView, exportSvg } from "./genome-map.js";

const DEFAULT = "Default (no gene/source)", ALL = "All (no source)", EXTS = [".gb", ".gbk", ".gbff", ".genbank", ".gz"], MOST = 500;
const SYNTAX = `Words must all match; "!" in front hides what matches.

dnaA                      in the id, type, product or gene
type:CDS  strand:-        feature type, strand
len>1000  start>=100000   compare len, start or end with a number
product:transpos  EC_number:2.7  note:frameshift   any qualifier
rec:name                  record name
!pseudo                   not pseudogenes

"Go to" takes a place (1234567, 1.2m, 500k, 1000-2000) or a gene or locus tag.

On the map: click a feature, drag to move, turn the wheel to zoom, Shift-drag
to rotate, double-click the background to start again.  Keys: + - 0, and the
arrows for the strip.`;
const wrap = (s) => s.replace(/.{60}(?=.)/g, "$&\n");
const COLS = [["id", "ID", 84], ["rec", "Record", 76], ["type", "Type", 34], ["start", "Start", 54, true], ["end", "End", 54, true], ["len", "Len", 42, true], ["strand", "±", 12], ["ann", "Annotation", 0]];
const cell = (f, k) => ({ id: f.id, rec: f.rec.name, type: f.type, start: f.start, end: f.end, len: f.length, strand: f.strand > 0 ? "+" : "-", ann: f.ann })[k];

export default async function genome(app, file) {
  app.aboutText = "A circular map, a detail strip, a table of features and their sequences, from a GenBank file.";
  const show = { plus: true, minus: true, gc: true, skew: true, legend: true, labels: true };
  const v = { scope: null, feats: [], sel: [], primary: null, mark: null, show, color: MODES["Type / strand"][0], legend: MODES["Type / strand"][1], window: () => strip.range(), click(idx, add, from) {
    if (idx === null) return add || select([], null, from);
    const ids = add ? (v.sel.includes(idx) ? v.sel.filter((i) => i !== idx) : [...v.sel, idx]) : [idx];
    select(ids, ids.includes(idx) ? idx : ids.at(-1) ?? null, from);
  }, center };
  let records = [], want = DEFAULT, rows = [], sort = null, back = false, top = 0;
  const strip = StripView(v, () => soon(circle)), circle = CircleView(v);
  strip.style.cssText = "flex: 0 0 130px; height: 130px";

  // ---- the table: only the rows in sight are drawn
  const RH = 16, small = make_font(["Menlo", "Consolas", "DejaVu Sans Mono", "Courier New"], 11, "normal", "roman");
  const cols = () => {
    let x = 4;
    return COLS.filter((c) => c[0] !== "rec" || v.scope?.records.length > 1).map(([k, t, w, right]) => {
      const c = { k, t, x, w: w || 2000, right };
      x += w + 8;
      return c;
    });
  };
  const fits = () => Math.max(1, Math.floor((table.clientHeight - RH) / RH));
  const table = Stage((c, w, ht) => {
    const k = getTheme().colors, f = small, sel = new Set(v.sel);
    d.fill(c, 0, 0, w, ht, k.field);
    rows.slice(top, top + fits() + 1).forEach((q, i) => {
      const y = RH + i * RH, on = sel.has(q.idx);
      if (on) d.fill(c, 0, y, w, y + RH, k.select);
      for (const { k: key, x, w: cw, right } of cols()) {
        const s = String(cell(q, key));
        c.create_text(right ? x + cw : x, y + RH / 2, { text: right ? s : d.ellipsize(s, f, Math.min(cw, w - x)), anchor: right ? "e" : "w", font: f, fill: on ? k.select_fg : k.field_fg });
      }
    });
    d.fill(c, 0, 0, w, RH - 1, k.face);
    d.hline(c, 0, w, RH - 1, k.border);
    for (const { k: key, t, x, w: cw, right } of cols()) c.create_text(right ? x + cw : x, RH / 2 - 1, { text: t + (key === sort ? (back ? "▼" : "▲") : ""), anchor: right ? "e" : "w", font: getTheme().font("small"), fill: k.fg });
  }, { tab: true, down(x, y, e) {
    if (y < RH) {
      const c = cols().findLast((q) => x >= q.x - 4);
      if (c) {
        back = sort === c.k && !back;
        sort = c.k;
        order();
      }
      return false;
    }
    const at = rows[top + Math.floor((y - RH) / RH)];
    if (!at) return false;
    if (e.shiftKey && v.primary !== null) {
      const a = rows.findIndex((r) => r.idx === v.primary), b = rows.indexOf(at);
      select(rows.slice(Math.min(a, b), Math.max(a, b) + 1).map((r) => r.idx), at.idx, table);
    } else v.click(at.idx, mods(e).command || e.metaKey, table);
  }, wheel: (x, y, e) => scrollTo(top + (Math.trunc(e.deltaY / RH) || Math.sign(e.deltaY))) });
  const tbar = Scrollbar("vertical", (what, n, unit) => scrollTo(what === "moveto" ? Math.round(n * rows.length) : top + n * (unit === "pages" ? fits() - 1 : 1)), "");
  function scrollTo(n) {
    top = clamp(n, 0, Math.max(0, rows.length - fits()));
    tbar.set(top / Math.max(1, rows.length), Math.min(1, (top + fits()) / Math.max(1, rows.length)));
    soon(table);
  }
  function order() {
    rows = [...v.feats];
    if (sort) {
      const key = (f) => (typeof cell(f, sort) === "number" ? cell(f, sort) : cell(f, sort).toLowerCase());
      rows.sort((a, b) => {
        const [x, y] = [key(a), key(b)];
        return (x < y ? -1 : x > y ? 1 : a.idx - b.idx) * (back ? -1 : 1);
      });
    }
    reveal();
  }
  function reveal() {
    const i = rows.findIndex((r) => r.idx === v.primary);
    scrollTo(i < 0 ? top : i < top ? i : i >= top + fits() ? i - fits() + 1 : top);
  }

  // ---- choosing what to show
  let timer = 0;
  const filter = Field("", { size: 18, ariaLabel: "Filter", placeholder: "type:CDS len>1000", oninput() {
    clearTimeout(timer);
    timer = setTimeout(refresh, 250);
  } }), goto = Field("", { size: 12, ariaLabel: "Go to", onkeydown: (e) => e.key === "Enter" && go() }), status = h("div.status");
  const recBox = Combo(["—"], 0, (i) => setScope(i ? [records[i - 1]] : records)), typeBox = Combo([DEFAULT, ALL], 0, (i, t) => {
    want = t;
    refresh();
  });
  recBox.hidden = true;
  function refresh() {
    const sc = v.scope;
    if (!sc) return;
    const real = sc.features.filter((f) => f.type !== "source");
    v.feats = real.filter((f) => (want === DEFAULT ? f.type !== "gene" : want === ALL || f.type === want));
    if (want === DEFAULT && !v.feats.length) v.feats = real;
    if (filter.value.trim()) v.feats = v.feats.filter(parseQuery(filter.value));
    const have = new Set(v.feats.map((f) => f.idx));
    v.sel = v.sel.filter((i) => have.has(i));
    if (!v.sel.includes(v.primary)) v.primary = v.sel.at(-1) ?? null;
    order();
    changed();
  }
  function changed() {
    for (const s of [circle, strip, table]) soon(s);
    const sc = v.scope, f = v.primary !== null && sc.features[v.primary];
    status.textContent = !sc ? "" : f ? [`${f.type} ${f.id}`, f.loc.slice(0, 160), bp(f.length), f.qual.gene && "gene " + f.qual.gene, f.ann, v.sel.length > 1 && `${v.sel.length} selected`].filter(Boolean).join("  |  ") : `${v.feats.length} features shown   (${bp(sc.length)})`;
    picked.textContent = `${v.sel.length} feature${v.sel.length === 1 ? "" : "s"} selected`;
    showSeq();
  }
  function select(ids, primary, from = null) {
    v.sel = ids;
    v.primary = primary;
    if (primary !== null && from !== strip) center(v.scope.features[primary]);
    if (from !== table) reveal();
    changed();
  }
  function center(f, fit = false) {
    const whole = f.gsegs.length > 1 && f.gmax - f.gmin <= v.scope.length / 2, [s, e] = whole ? [f.gmin, f.gmax] : f.gsegs[0], ext = e - s + 1, [a, b] = strip.range(), wide = fit ? Math.max(ext * 1.6, 500) : Math.max(b - a, ext * 1.6);
    strip.set((s + e - wide) / 2, (s + e + wide) / 2);
  }
  function go() {
    const sc = v.scope, t = goto.value.trim(), at = parsePosition(t);
    if (!sc || !t) return;
    if (at) {
      const [a, b] = at, [w0, w1] = strip.range(), pad = b === null ? (w1 - w0) / 2 : Math.max(100, Math.abs(b - a) * 0.1);
      v.mark = clamp(a, 0, sc.length);
      strip.set(Math.min(a, b ?? a) - pad, Math.max(a, b ?? a) + pad);
      soon(circle);
      status.textContent = `position ${Math.trunc(a).toLocaleString("en")}`;
      return;
    }
    const f = findFeature(sc, t);
    if (!f) return void (status.textContent = "Not found: " + t);
    if (!v.feats.includes(f)) {
      want = ALL;
      typeBox.index = 1;
      filter.value = "";
      refresh();
    }
    select([f.idx], f.idx);
    center(f, true);
  }

  // ---- sequences
  const tab = new Var("Nucleotide"), text = TextArea("", { wrap: true }), picked = Label("0 features selected", { className: "label small" });
  text.text.readOnly = true;
  text.text.style.fontFamily = "Menlo, Consolas, monospace";
  function showSeq() {
    const feats = v.sel.slice(0, MOST).map((i) => v.scope.features[i]), note = v.sel.length > MOST ? `\n(the first ${MOST} of ${v.sel.length})` : "";
    const head = (f) => `>${f.id} ${f.type} ${f.rec.name}:${f.start}..${f.end}(${f.strand > 0 ? "+" : "-"})`;
    let out = "";
    if (tab.value === "Nucleotide") out = feats.length ? feats.map((f) => (f.rec.seq ? `${head(f)} ${f.ann}\n${wrap(ntOf(f).toUpperCase())}` : `${head(f)}\n(no sequence in the file)`)).join("\n") + note : "Select a feature to see its sequence.";
    else if (tab.value === "Protein") {
      const got = feats.map((f) => [f, proteinOf(f)]).filter((p) => p[1]);
      out = got.length ? got.map(([f, [aa, made]]) => `>${f.id} ${f.ann} [${aa.length} aa]${made ? " (computed)" : ""}\n${wrap(aa)}`).join("\n") + note : "No protein-coding feature selected.";
    } else {
      const f = v.primary !== null ? v.scope.features[v.primary] : feats.at(-1);
      out = f ? `${f.type}  ${f.loc}\n\n${f.quals.map(([k, q]) => (q ? `/${k}=${q}` : "/" + k)).join("\n")}` : "Select a feature to see its qualifiers.";
    }
    text.text.value = out;
    text.text.dispatchEvent(new Event("input"));
  }
  async function write(initial, data) {
    const p = v.scope && (await saveFile({ initial }));
    if (p) await fs.write(p, data());
  }

  // ---- files
  function setScope(recs) {
    v.scope = new Scope(recs);
    Object.assign(v, { sel: [], primary: null, mark: null });
    want = DEFAULT;
    typeBox.items = [DEFAULT, ALL, ...[...new Set(v.scope.features.map((f) => f.type))].filter((t) => t !== "source").sort()];
    typeBox.index = 0;
    filter.value = "";
    top = 0;
    for (const k of ["gc", "skew"]) checks[k].disabled = !v.scope.seq;
    circle.reset(true);
    strip.reset();
    refresh();
  }
  async function load(path) {
    status.textContent = "Reading…";
    try {
      let bytes = await fs.bytes(path);
      if (bytes[0] === 0x1f && bytes[1] === 0x8b) bytes = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
      const got = parseGenbank(new TextDecoder().decode(bytes));
      if (!got.length) throw new Error("There are no GenBank records in it.");
      records = got;
      recBox.hidden = got.length < 2;
      if (got.length > 1) {
        recBox.items = [`All records (${got.length})`, ...got.map((r) => `${r.name}  ${r.definition.slice(0, 30)} (${bp(r.length)})`)];
        recBox.index = 0;
      }
      win.title = fs.base(path);
      setScope(got);
    } catch (e) {
      status.textContent = "";
      alert(`“${fs.base(path)}” could not be read.\n\n${e.message}`, { icon: "stop" });
    }
  }
  async function choose() {
    const p = await openFile({ exts: EXTS, title: "Open a GenBank File" });
    if (p) load(p);
  }
  const resetAll = () => {
    circle.reset();
    strip.reset();
  };
  const toTop = () => {
    const f = v.scope?.features[v.primary], at = f ? (f.gsegs[0][0] + f.gsegs[0][1]) / 2 : v.mark;
    if (at !== null && at !== undefined) circle.turn(at % v.scope.length);
  };
  const svg = () => write("genome.svg", () => exportSvg(v, circle.rot));
  const it = (label, command, accel) => ({ label, command, accel });
  const checks = Object.fromEntries([["plus", "+ strand"], ["minus", "− strand"], ["gc", "GC"], ["skew", "GC skew"], ["legend", "Legend"], ["labels", "Labels"]].map(([k, label]) => {
    const on = new Var(true);
    return [k, Check(label, on, () => {
      show[k] = on.value;
      soon(circle);
    })];
  }));
  const modes = Object.keys(MODES);
  const win = app.window({ title: "Genome", width: 940, height: 640, menus: [
    ["File", [it("Open…", choose, "Cmd+O"), "-", it("Export Figure (SVG)…", svg), it("Export Table (TSV)…", () => write("features.tsv", () => ["record\tid\ttype\tstart\tend\tstrand\tlength\tannotation", ...rows.map((f) => ["rec", "id", "type", "start", "end", "strand", "len", "ann"].map((k) => cell(f, k)).join("\t"))].join("\n") + "\n")), it("Save Sequence…", () => write("sequence.fasta", () => text.text.value + "\n")), "-", it("Close", () => win.close(), "Cmd+W")]],
    ["Edit", [it("Copy Sequence", () => copyText(text.text.value), "Cmd+C")]],
    ["View", [it("Zoom In", () => circle.zoomBy(1.4), "Cmd+="), it("Zoom Out", () => circle.zoomBy(1 / 1.4), "Cmd+-"), it("Reset View", resetAll, "Cmd+0"), "-", it("Rotate Selection to Top", toTop), it("Reset Rotation", () => circle.turn(0)), "-", it("Filter Syntax", () => helpWindow(app, "Filter Syntax", SYNTAX, win))]],
  ] }, h("div.row.wrap.genome-bar", Button("Open…", choose), recBox, Label("Show:"), typeBox, Label("Filter:"), filter, Button("?", () => helpWindow(app, "Filter Syntax", SYNTAX, win), { minWidth: 26 }), Label("Go to:"), goto, Button("Go", go, { minWidth: 30 })),
  h("div.row.wrap.genome-bar", ...Object.values(checks), Label("Colour by:"), Combo(modes, 0, (i) => {
    [v.color, v.legend] = MODES[modes[i]];
    changed();
  }), Button("Reset view", resetAll), Button("Rotate to top", toTop)), Separator(),
  h("div.genome-main", h("div.col.tight.genome-map", circle, strip), h("div.col.tight.genome-side", h("div.scroller.grow1", { style: "grid-template-columns: 1fr auto" }, table, tbar), h("div.row.wrap.genome-bar", ...["Nucleotide", "Protein", "Qualifiers"].map((n) => Radio(n, tab, n, () => v.scope && showSeq())), spring(), picked), h("div.genome-seq", text))), status);
  win.onresize = reveal;
  win.onkey = (e, typing) => {
    if (typing || e.metaKey || e.ctrlKey) return;
    const onStrip = document.activeElement === strip, move = (n) => {
      const i = clamp(rows.findIndex((r) => r.idx === v.primary) + n, 0, rows.length - 1);
      if (rows[i]) select([rows[i].idx], rows[i].idx);
    };
    const fn = { "+": () => (onStrip ? strip : circle).zoomBy(1.4), "=": () => (onStrip ? strip : circle).zoomBy(1.4), "-": () => (onStrip ? strip : circle).zoomBy(1 / 1.4), 0: () => (onStrip ? strip : circle).reset(), ArrowLeft: () => strip.pan(-0.2), ArrowRight: () => strip.pan(0.2), ArrowUp: () => move(-1), ArrowDown: () => move(1) }[e.key];
    if (!fn) return;
    e.preventDefault();
    fn();
  };
  app.onEnd(() => clearTimeout(timer));
  app.onTheme(() => reveal());
  if (file) await load(file);
}
