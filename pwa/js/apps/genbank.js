// GenBank files: reading them, their sequences, and searching their features.
// After demo_genome.py.
const RNA = new Set(["tRNA", "rRNA", "tmRNA", "ncRNA", "misc_RNA"]);

// Where a feature starts and ends on a circle.  The widest gap is where it is
// not, so one that crosses the origin has start > end.
export function span(segs, length) {
  const ss = [...segs].sort((a, b) => a[0] - b[0] || a[1] - b[1]), lo = ss[0][0], hi = Math.max(...ss.map((s) => s[1]));
  if (ss.length === 1 || !length) return [lo, hi];
  let best = lo + length - hi, at = -1, end = 0, most = ss[0][1];
  for (let i = 0; i < ss.length - 1; i++) {
    most = Math.max(most, ss[i][1]);
    if (ss[i + 1][0] - most > best) [best, at, end] = [ss[i + 1][0] - most, i, most];
  }
  return at < 0 ? [lo, hi] : [ss[at + 1][0], end];
}
function makeFeature(lines) {
  const f = { type: lines[0].slice(5, 21).trim(), qual: Object.create(null), quals: [], off: 0 }, found = [];
  let loc = lines[0].slice(21).trim();
  for (const line of lines.slice(1)) {
    const t = line.startsWith(" ".repeat(21)) ? line.slice(21).trim() : line.trim();
    if (t.startsWith("/")) {
      const i = t.indexOf("=");
      found.push(i < 0 ? [t.slice(1), [""]] : [t.slice(1, i), [t.slice(i + 1)]]);
    } else if (found.length) found.at(-1)[1].push(t);
    else loc += t;
  }
  f.loc = loc;
  f.segs = [...loc.replace(/[A-Za-z_][\w.]*:/g, "").matchAll(/(\d+)(?:(?:\.\.|\^|\.)[<>]?(\d+))?/g)].map(([, a, b]) => [Math.min(+a, +(b ?? a)), Math.max(+a, +(b ?? a))]);
  f.strand = loc.includes("complement") ? -1 : 1;
  if (!f.segs.length) return null;
  for (const [name, parts] of found) {
    let v = parts.join(name === "translation" ? "" : " ").trim();
    if (v.length >= 2 && v[0] === '"' && v.at(-1) === '"') v = v.slice(1, -1).replaceAll('""', '"');
    f.quals.push([name, v]);
    f.qual[name] ??= v;
  }
  return f;
}
export function parseGenbank(text) {
  const records = [];
  let rec = null, mode = null, feat = [], parts = [];
  const flush = () => {
    const f = feat.length && rec && makeFeature(feat);
    if (f) rec.features.push(f);
    feat = [];
  };
  const end = () => {
    flush();
    if (rec) {
      rec.seq = parts.join("").replace(/[\d\s]+/g, "").toLowerCase();
      finish(rec);
      records.push(rec);
    }
    rec = null;
    parts = [];
  };
  for (let line of text.split("\n")) {
    if (line.endsWith("\r")) line = line.slice(0, -1);
    if (line && line[0] !== " ") {
      const [kw] = line.split(" ", 1), rest = line.slice(kw.length).trim();
      if (kw === "LOCUS") {
        end();
        rec = { name: rest.split(/\s+/)[0] || "", definition: "", organism: "", length: +(/(\d+)\s+(?:bp|aa)\b/.exec(rest)?.[1] || 0), seq: "", features: [] };
        mode = "head";
      } else if (!rec) continue;
      else if (kw.startsWith("//")) {
        end();
        mode = null;
      } else if (kw === "FEATURES") mode = "feat";
      else if (kw === "ORIGIN") {
        flush();
        mode = "seq";
      } else if (kw === "DEFINITION") {
        rec.definition = rest;
        mode = "def";
      } else {
        flush();
        mode = "other";
      }
    } else if (!rec) continue;
    else if (mode === "seq") parts.push(line);
    else if (mode === "feat") {
      if (line.slice(5, 6).trim()) {
        flush();
        feat = [line];
      } else if (feat.length) feat.push(line);
    } else if (mode === "def") rec.definition += " " + line.trim();
    else if (mode === "other" && !rec.organism && line.trim().startsWith("ORGANISM")) rec.organism = line.trim().slice(8).trim();
  }
  end();
  return records.filter((r) => r.length);
}
function finish(rec) {
  if (rec.seq) rec.length = rec.seq.length;
  else if (!rec.length && rec.features.length) rec.length = rec.features.reduce((n, f) => Math.max(n, ...f.segs.map((s) => s[1])), 0);
  const counts = {};
  for (const f of rec.features) {
    const q = f.qual, n = (counts[f.type] = (counts[f.type] || 0) + 1);
    f.rec = rec;
    [f.start, f.end] = span(f.segs, rec.length);
    f.length = f.segs.reduce((a, [s, e]) => a + e - s + 1, 0);
    f.id = q.locus_tag || q.gene || q.protein_id || q.old_locus_tag || `${f.type}_${n}`;
    f.pseudo = "pseudo" in q || "pseudogene" in q;
    f.ann = (f.pseudo ? "(pseudo) " : "") + (q.product || q.note || q.function || q.gene || "");
    f.hay = [f.id, f.type, f.ann, q.gene || "", q.product || "", rec.name].join(" ").toLowerCase();
  }
}

// ---- sequences
const COMP = Object.fromEntries([..."acgtnrykmswbdhv"].map((c, i) => [c, "tgcanyrmkswvhdb"[i]])), BASES = "tcag", AMINO = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
const STARTS = new Set(["gtg", "ttg", "ctg", "att", "atc", "ata"]);
export const revcomp = (s) => [...s].reverse().map((c) => COMP[c] || c).join("");
export function translate(nt, table = 11, first = 1, partial = false) {
  const s = nt.slice(Math.max(0, first - 1)).toLowerCase(), out = [];
  for (let i = 0; i + 3 <= s.length; i += 3) {
    const n = [0, 1, 2].map((k) => BASES.indexOf(s[i + k]));
    out.push(n.includes(-1) ? "X" : table === 4 && s.slice(i, i + 3) === "tga" ? "W" : AMINO[16 * n[0] + 4 * n[1] + n[2]]);
  }
  if (out.length && !partial && first === 1 && table !== 4 && STARTS.has(s.slice(0, 3))) out[0] = "M";
  if (out.at(-1) === "*") out.pop();
  return out.join("");
}
export function ntOf(f) {
  if (!f.rec.seq) return null;
  const nt = f.segs.map(([a, b]) => f.rec.seq.slice(a - 1, b)).join("");
  return f.strand < 0 ? revcomp(nt) : nt;
}
// [protein, whether it was worked out here], or null
export function proteinOf(f) {
  if (f.qual.translation) return [f.qual.translation.replaceAll(" ", ""), false];
  const nt = f.type === "CDS" && ntOf(f), num = (k, d) => (/^\d+$/.test(f.qual[k] || "") ? +f.qual[k] : d);
  return nt ? [translate(nt, num("transl_table", 11), num("codon_start", 1), /[<>]/.test(f.loc)), true] : null;
}

// What is being looked at: one record, or several laid end to end.
export class Scope {
  constructor(records) {
    Object.assign(this, { records, bounds: [], features: [], length: 0 });
    for (const r of records) {
      this.bounds.push([r.name, this.length, r.length]);
      for (const f of r.features) {
        f.gsegs = f.segs.map(([s, e]) => [s + this.length, e + this.length]);
        f.gmin = Math.min(...f.gsegs.map((s) => s[0]));
        f.gmax = Math.max(...f.gsegs.map((s) => s[1]));
        f.idx = this.features.length;
        this.features.push(f);
      }
      this.length += r.length;
    }
    this.seq = records.every((r) => r.seq) ? records.map((r) => r.seq).join("") : "";
    const clean = (s) => {
      s = (s || "").trim().replace(/^\.+|\.+$/g, "").replaceAll("_", " ").trim(); // some programs write "." for nothing
      return ["", "unknown", "na", "n/a"].includes(s.toLowerCase()) ? "" : s;
    }, r = records[0], base = clean(r.organism) || clean(r.definition) || clean(r.name) || r.name;
    this.title = records.length === 1 ? base : `${base} (${records.length} records)`;
  }
  // GC content and skew in up to 1000 pieces, each averaged over at least 300 bases.
  gc() {
    if (this.bins) return this.bins;
    const s = this.seq, L = this.length, n = Math.max(1, Math.min(1000, Math.floor(L / 50))), step = L / n, win = Math.trunc(Math.min(L, Math.max(step, 300)));
    const g = new Uint32Array(L + 1), c = new Uint32Array(L + 1);
    for (let i = 0; i < L; i++) {
      g[i + 1] = g[i] + (s[i] === "g");
      c[i + 1] = c[i] + (s[i] === "c");
    }
    const count = (p, a, b) => (a < 0 ? p[b] + p[L] - p[L + a] : b > L ? p[L] - p[a] + p[b - L] : p[b] - p[a]), gc = [], skew = [];
    for (let i = 0; i < n; i++) {
      const a = Math.trunc((i + 0.5) * step - win / 2), x = count(g, a, a + win), y = count(c, a, a + win);
      gc.push((x + y) / win);
      skew.push(x + y ? (x - y) / (x + y) : 0);
    }
    const mean = (g[L] + c[L]) / L;
    return (this.bins = { n, gc, mean, dev: Math.max(...gc.map((v) => Math.abs(v - mean))) || 1e-9, skew, sdev: Math.max(...skew.map(Math.abs)) || 1e-9 });
  }
}

// ---- colours
const CLASSES = [["RNA gene", "#2e9e48"], ["Pseudogene", "#8d6e63"],
  ["Mobile element / phage", "#d4a017", /transpos|integrase|insertion sequence|\bIS\d|phage|resolvase|recombinase|mobile|retron|reverse transcriptase|invertase/i],
  ["Translation", "#7b4fc4", /ribosom|tRNA|elongation factor|initiation factor|translation|release factor|aminoacyl/i],
  ["Transport / secretion", "#1aa3a3", /transporter|permease|\bABC\b|efflux|porin|channel|exporter|importer|porter|secretion|\bSec[A-Z]\b/i],
  ["Regulation", "#d63f8f", /regulator|transcription|sigma|repressor|activator/i],
  ["DNA replication / repair", "#6d8f1f", /\bDNA\b|replication|helicase|gyrase|topoisomerase|repair|recombination|primase|nuclease/i],
  ["Enzyme / metabolism", "#3a7bd5", /ase\b|synthetase|synthase/i],
  ["Hypothetical / unknown", "#9e9e9e", /hypothetical|uncharacteri|DUF|domain-containing|family protein|unknown/i], ["Other", "#4a6fa5"]];
const classOf = (f) => (f.cls ??= RNA.has(f.type) ? 0 : f.pseudo ? 1 : (CLASSES.findIndex((c) => c[2]?.test(f.ann)) + CLASSES.length) % CLASSES.length || CLASSES.length - 1);
const TYPES = { CDS: ["#2f6fd0", "#e8892b"], tRNA: ["#2e9e48"], rRNA: ["#a4239a"], tmRNA: ["#2aa6a6"], ncRNA: ["#7a56c8"], gene: ["#8aa6d6", "#e6b98a"] }, OTHER = "#777777";
export const MODES = {
  "Type / strand": [(f) => (TYPES[f.type] ? (f.strand < 0 && TYPES[f.type][1]) || TYPES[f.type][0] : OTHER), [["#2f6fd0", "CDS +"], ["#e8892b", "CDS -"], ["#2e9e48", "tRNA"], ["#a4239a", "rRNA"], ["#7a56c8", "ncRNA"], ["#2aa6a6", "tmRNA"], [OTHER, "other"]]],
  Strand: [(f) => (f.strand > 0 ? "#2f6fd0" : "#e8892b"), [["#2f6fd0", "+ strand"], ["#e8892b", "- strand"]]],
  "Functional class": [(f) => CLASSES[classOf(f)][1], CLASSES.map((c) => [c[1], c[0]])],
  "Pseudo / hypothetical": [(f) => (RNA.has(f.type) ? "#2e9e48" : f.pseudo ? "#8d6e63" : f.type === "CDS" ? (classOf(f) === CLASSES.length - 2 ? "#9e9e9e" : "#2f6fd0") : OTHER), [["#2f6fd0", "annotated CDS"], ["#9e9e9e", "hypothetical"], ["#8d6e63", "pseudogene"], ["#2e9e48", "RNA gene"], [OTHER, "other"]]],
};

// ---- the filter box
export const qget = (f, name) => f.qual[name] ?? Object.entries(f.qual).find(([k]) => k.toLowerCase() === name)?.[1] ?? "";
const OPS = { ">": (a, b) => a > b, "<": (a, b) => a < b, ">=": (a, b) => a >= b, "<=": (a, b) => a <= b, "=": (a, b) => a === b };
export function parseQuery(text) {
  const words = [...text.matchAll(/(?:[^\s"']+|"[^"]*"?|'[^']*'?)+/g)].map((m) => m[0].replace(/"([^"]*)"?|'([^']*)'?/g, "$1$2"));
  const tests = words.map((t) => {
    const not = t.startsWith("!") && t.length > 1;
    if (not) t = t.slice(1);
    const m = /^(len|start|end)(>=|<=|>|<|=)(\d+)$/i.exec(t);
    let fn;
    if (m) {
      const key = { len: "length", start: "start", end: "end" }[m[1].toLowerCase()];
      fn = (f) => OPS[m[2]](f[key], +m[3]);
    } else if (t.includes(":")) {
      const i = t.indexOf(":"), col = t.slice(0, i).toLowerCase(), v = t.slice(i + 1).toLowerCase();
      fn = { type: (f) => f.type.toLowerCase() === v, strand: (f) => f.strand === (["+", "plus", "fwd", "1"].includes(v) ? 1 : -1), id: (f) => f.id.toLowerCase().includes(v), rec: (f) => f.rec.name.toLowerCase().includes(v),
        ann: (f) => f.ann.toLowerCase().includes(v), annotation: (f) => f.ann.toLowerCase().includes(v) }[col] || ((f) => qget(f, col).toLowerCase().includes(v));
    } else {
      const v = t.toLowerCase();
      fn = (f) => f.hay.includes(v);
    }
    return (f) => fn(f) !== not;
  });
  return (f) => tests.every((t) => t(f));
}
// [a, b] from "1234567", "1.2m", "500k", "1000-2000" or "1k..2k" (b null for one place), or null.
export function parsePosition(text) {
  const m = /^\s*(\d+(?:\.\d+)?)\s*([km]?)(?:\s*(?:\.\.|-|:)\s*(\d+(?:\.\d+)?)\s*([km]?))?\s*$/i.exec(text.replaceAll(",", "")), val = (a, u) => +a * { "": 1, k: 1e3, m: 1e6 }[(u || "").toLowerCase()];
  return m && [val(m[1], m[2]), m[3] ? val(m[3], m[4]) : null];
}
export function findFeature(scope, text) {
  const low = text.toLowerCase(), all = scope.features.filter((f) => f.type !== "source");
  return all.find((f) => [f.id, qget(f, "gene"), qget(f, "locus_tag"), qget(f, "old_locus_tag")].some((v) => v.toLowerCase() === low)) || all.find((f) => f.hay.includes(low)) || null;
}
export const bp = (n) => (n >= 1e6 ? (n / 1e6).toFixed(2) + " Mb" : n >= 1e3 ? (n / 1e3).toFixed(1) + " kb" : Math.trunc(n) + " bp");
export function niceStep(raw) {
  raw = Math.max(raw, 1);
  const mag = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 5, 10].map((m) => m * mag).find((v) => v >= raw);
}
export function tick(pos, step) {
  if (!pos) return "0";
  if (step < 1e3) return String(Math.trunc(pos));
  const [u, name] = step >= 1e6 ? [1e6, "Mb"] : [1e3, "kb"];
  return (pos / u).toFixed(Math.max(0, Math.ceil(-Math.log10(step / u) - 1e-9))) + " " + name;
}
