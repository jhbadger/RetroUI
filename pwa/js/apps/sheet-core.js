// The spreadsheet itself: cells, formulas and CSV.  After demo_spreadsheet.py.
export const COLS = 26, ROWS = 200;
export const colName = (c) => String.fromCharCode(65 + c);
export const cellName = (c, r) => colName(c) + (r + 1);
export function parseRef(s) {
  const m = /^\$?([A-Za-z])\$?(\d+)$/.exec(s.trim());
  if (!m) return null;
  const c = m[1].toUpperCase().charCodeAt(0) - 65, r = +m[2] - 1;
  return r >= 0 && r < ROWS ? [c, r] : null;
}
// An error value such as #DIV/0!, shown in the cell.
export class CellError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}
const fail = (code = "#ERROR!") => {
  throw new CellError(code);
};
const TOKEN = /\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|("[^"]*")|(\$?[A-Za-z]+\$?\d*)|([-+*/^&(),:%])|(#REF!))/y;
function tokenize(src) {
  const out = [];
  src = src.trimEnd();
  for (let at = 0; at < src.length; at = TOKEN.lastIndex) {
    TOKEN.lastIndex = at;
    const m = TOKEN.exec(src);
    if (!m) fail();
    const i = m.findIndex((v, j) => j && v !== undefined);
    out.push([["", "num", "str", "name", "op", "gone"][i], m[i]]);
  }
  return out;
}
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const average = (xs) => (xs.length ? sum(xs) / xs.length : fail("#DIV/0!"));
// name: [function, whether it takes every argument's numbers in one list]
const FUNCTIONS = {
  SUM: [sum, true], AVERAGE: [average, true], AVG: [average, true], MIN: [(xs) => (xs.length ? Math.min(...xs) : 0), true], MAX: [(xs) => (xs.length ? Math.max(...xs) : 0), true], COUNT: [(xs) => xs.length, true],
  ABS: [Math.abs], INT: [Math.floor], SQRT: [(x) => (x < 0 ? fail("#NUM!") : Math.sqrt(x))],
  ROUND: [(x, n = 0) => {
    const q = 10 ** Math.trunc(n);
    return (Math.floor(Math.abs(x) * q + 0.5) / q) * (x >= 0 ? 1 : -1);
  }],
};
export const functionNames = () => Object.keys(FUNCTIONS).filter((n) => n !== "AVG").sort();
// A formula as it should read when it is put elsewhere: only the parts of a
// name without a $ move.
export function shifted(text, dc, dr) {
  if (!text.startsWith("=")) return text;
  return text.replace(/"[^"]*"|(?<![\w$])(\$?)([A-Za-z])(\$?)(\d+)(?![\w(])/g, (all, fixC, c, fixR, r) => {
    if (c === undefined) return all;
    const col = c.toUpperCase().charCodeAt(0) - 65 + (fixC ? 0 : dc), row = +r - 1 + (fixR ? 0 : dr);
    return col < 0 || col >= COLS || row < 0 || row >= ROWS ? "#REF!" : fixC + colName(col) + fixR + (row + 1);
  });
}
// How numbers can be written.
export const FORMATS = ["General", "0", "0.00", "#,##0", "#,##0.00", "$#,##0", "$#,##0.00", "0%", "0.00%", "0.00E+00"];
export function written(v, format = "General") {
  if (typeof v !== "number" || format === "General" || !FORMATS.includes(format)) return show(v);
  const places = /\.(0+)/.exec(format)?.[1].length || 0;
  if (format.includes("E")) return v.toExponential(places).toUpperCase().replace(/E([+-])(\d)$/, "E$10$2");
  let s = Math.abs(format.endsWith("%") ? v * 100 : v).toFixed(places);
  if (format.includes(",") && !s.includes("e")) s = s.replace(/^\d+/, (n) => n.replace(/\B(?=(\d{3})+$)/g, ","));
  if (format.startsWith("$")) s = "$" + s;
  if (format.endsWith("%")) s += "%";
  return v < 0 && /[1-9]/.test(s) ? (format.startsWith("$") ? `(${s})` : "-" + s) : s;
}
const num = (v) => (v === null ? 0 : typeof v === "string" ? fail("#VALUE!") : v);

class Parser {
  constructor(sheet, tokens) {
    Object.assign(this, { sheet, toks: tokens, i: 0 });
  }
  op(...ops) {
    const [k, v] = this.toks[this.i] || [];
    return k === "op" && ops.includes(v) ? (this.i++, v) : null;
  }
  need(v) {
    if (!this.op(v)) fail();
  }
  parse() {
    const v = this.expr();
    return this.i < this.toks.length ? fail() : v;
  }
  expr() {
    let v = this.sum();
    while (this.op("&")) v = show(v) + show(this.sum());
    return v;
  }
  sum() {
    let v = this.term();
    for (let op; (op = this.op("+", "-")); ) {
      const w = num(this.term());
      v = op === "+" ? num(v) + w : num(v) - w;
    }
    return v;
  }
  term() {
    let v = this.power();
    for (let op; (op = this.op("*", "/")); ) {
      const w = num(this.power());
      v = op === "*" ? num(v) * w : w === 0 ? fail("#DIV/0!") : num(v) / w;
    }
    return v;
  }
  power() {
    let v = this.unary();
    while (this.op("^")) {
      v = num(v) ** num(this.unary());
      if (!Number.isFinite(v)) fail("#NUM!");
    }
    return v;
  }
  unary() {
    const op = this.op("-", "+");
    if (!op) return this.postfix();
    const v = num(this.unary());
    return op === "-" ? -v : v;
  }
  postfix() {
    const v = this.atom();
    return this.op("%") ? num(v) / 100 : v;
  }
  atom() {
    if (this.op("(")) {
      const v = this.expr();
      this.need(")");
      return v;
    }
    const [kind, val] = this.toks[this.i++] || [];
    if (kind === "num") return +val;
    if (kind === "str") return val.slice(1, -1);
    if (kind === "gone") fail("#REF!");
    if (kind !== "name") fail();
    if (this.op("(")) return this.call(val.toUpperCase());
    const ref = parseRef(val);
    if (!ref) fail(/^[a-z]+$/i.test(val) ? "#NAME?" : "#REF!");
    if (this.op(":")) fail("#VALUE!"); // a range outside a function
    return this.sheet.value(...ref);
  }
  call(name) {
    const [fn, flat] = Object.hasOwn(FUNCTIONS, name) ? FUNCTIONS[name] : fail("#NAME?"), args = [];
    if (!this.op(")")) {
      do args.push(this.argument()); while (this.op(","));
      this.need(")");
    }
    // ranges skip text and blanks
    if (flat) return fn(args.flatMap((v) => (Array.isArray(v) ? v.filter((x) => typeof x === "number") : [num(v)])));
    if (!args.length || args.length > (name === "ROUND" ? 2 : 1)) fail();
    return fn(...args.map((v) => (Array.isArray(v) ? fail("#VALUE!") : num(v))));
  }
  // A range like A1:B3, or any expression.
  argument() {
    const [kind, val] = this.toks[this.i] || [], next = this.toks[this.i + 1];
    if (kind !== "name" || next?.[1] !== ":") return this.expr();
    const a = parseRef(val), b = parseRef(this.toks[this.i + 2]?.[1] || "");
    this.i += 3;
    if (!a || !b) fail("#REF!");
    const out = [];
    for (let r = Math.min(a[1], b[1]); r <= Math.max(a[1], b[1]); r++) for (let c = Math.min(a[0], b[0]); c <= Math.max(a[0], b[0]); c++) out.push(this.sheet.value(c, r));
    return out;
  }
}
export function show(v) {
  if (v === null) return "";
  if (v instanceof CellError) return v.code;
  if (typeof v === "string") return v;
  if (!Number.isFinite(v)) return "#NUM!";
  if (Number.isInteger(v) && Math.abs(v) < 1e15) return String(v);
  if (Math.abs(v) < 1e10 && Math.abs(v) >= 1e-4) return String(+v.toPrecision(10));
  const [m, e] = v.toExponential(9).split("e"); // as Python's %.10g writes it
  return `${+m}e${e[0]}${e.slice(1).padStart(2, "0")}`;
}

export class Sheet {
  constructor() {
    this.cells = new Map(); // "c,r" -> what was typed
    this.cache = new Map();
    this.busy = new Set();
  }
  raw(c, r) {
    return this.cells.get(c + "," + r) || "";
  }
  set(c, r, text) {
    if (text.trim()) this.cells.set(c + "," + r, text);
    else this.cells.delete(c + "," + r);
    this.cache.clear();
  }
  // For formulas: throws the error in a cell that has one.
  value(c, r) {
    const v = this.result(c, r);
    if (v instanceof CellError) throw new CellError(v.code);
    return v;
  }
  // null (empty), a number, a string or a CellError.
  result(c, r) {
    const key = c + "," + r;
    if (this.cache.has(key)) return this.cache.get(key);
    if (this.busy.has(key)) throw new CellError("#CIRC!");
    const raw = this.raw(c, r);
    let v;
    if (raw.startsWith("=") && raw.length > 1) {
      this.busy.add(key);
      try {
        v = new Parser(this, tokenize(raw.slice(1))).parse();
      } catch (e) {
        v = e instanceof CellError ? e : new CellError(e instanceof RangeError ? "#CIRC!" : "#ERROR!");
      } finally {
        this.busy.delete(key);
      }
    } else v = Sheet.literal(raw);
    this.cache.set(key, v);
    return v;
  }
  static literal(raw) {
    if (!raw) return null;
    const s = raw.trim().replaceAll(",", ""), m = /^([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(%?)$/i.exec(s);
    return m ? (m[2] ? +m[1] / 100 : +m[1]) : raw;
  }
  rows() {
    const at = [...this.cells.keys()].map((k) => k.split(",").map(Number)), w = Math.max(0, ...at.map((p) => p[0] + 1)), n = Math.max(0, ...at.map((p) => p[1] + 1));
    return Array.from({ length: n }, (_, r) => Array.from({ length: w }, (_, c) => this.raw(c, r)));
  }
  csv() {
    return this.rows().map((r) => (r.length === 1 && !r[0] ? '""' : r.map((t) => (/[",\r\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t)).join(","))).join("\r\n") + (this.cells.size ? "\r\n" : "");
  }
  // True if some of it did not fit.
  readCsv(text) {
    const data = parseCsv(text.replace(/^\ufeff/, ""));
    this.cells.clear();
    this.cache.clear();
    data.slice(0, ROWS).forEach((row, r) => row.slice(0, COLS).forEach((t, c) => t && this.cells.set(c + "," + r, t)));
    return data.length > ROWS || data.some((r) => r.length > COLS);
  }
}
export function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", quoted = false, any = false;
  const end = () => {
    row.push(cell);
    cell = "";
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch !== '"') cell += ch;
      else if (text[i + 1] === '"') cell += text[++i];
      else quoted = false;
      continue;
    }
    any = true;
    if (ch === '"' && !cell) quoted = true;
    else if (ch === ",") end();
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      end();
      rows.push(row);
      row = [];
      any = false;
    } else cell += ch;
  }
  if (any || cell) {
    end();
    rows.push(row);
  }
  return rows;
}
