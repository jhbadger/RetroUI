// Drawing on images (src/prims_gfx.c), compiled files (src/fasl.c), terminal events (src/term.c) and the profiler (src/prims_sys.c).
import {
  NIL, UNSUPPLIED, Cons, Sym, Flo, Ratio, Cpx, Str, Char, Struct, Code, Pkg, Advec, MdArray, AE_LAST, cons, list1, list2, list3, listOf, toArray, mkStr, mkSym, mkChar, jsOf,
  strLen, strRef, strBytes, bytesStr, codesStr, isFix, isInt, needIx, listLength, lispError, typeError,
} from "./types.js";
import { T, M, bool, kw, values2, prim, primMV } from "./state.js";
import { isNumber, isReal, toDouble, iparse, iprint, mkRatio, mkCpx, floatBits, norm } from "./numbers.js";
import { findPackageNamed, internName } from "./packages.js";
import { HOST, Stream, SK_STDOUT, expandTilde } from "./streams.js";
import { validateCode } from "./core.js";
import { nameOf, opArgs } from "./vm.js";

const isVec = Array.isArray;
// ---- images: a string of WIDTH * HEIGHT * 3 bytes -----------------------------------------------------------------------------------------
const pos = (w, h) => { if (typeof w !== "number" || typeof h !== "number" || w <= 0 || h <= 0) lispError("image size must be positive fixnums"); };
function image(s, w, h) {
  const px = s instanceof Str ? strBytes(s) : null;
  if (px === null) typeError("STRING (of bytes)", s);
  pos(w, h);
  if (px.length < w * h * 3) lispError(`image pixel string too short for ${w}x${h}`);
  return px;
}
const color = c => isFix(c) ? Number(BigInt.asUintN(24, BigInt(c))) : typeError("COLOR (an integer)", c);
const real = x => isNumber(x) ? toDouble(x) : typeError("REAL", x);
function blend(px, w, h, x, y, c, a) {
  if (x < 0 || y < 0 || x >= w || y >= h || !(a > 0)) return;
  if (a > 1) a = 1;
  const i = (y * w + x) * 3;
  px[i] += ((c >> 16) - px[i]) * a + 0.5; px[i + 1] = px[i + 1] + (((c >> 8) & 255) - px[i + 1]) * a + 0.5; px[i + 2] = px[i + 2] + ((c & 255) - px[i + 2]) * a + 0.5;
}
prim("%IMG-FILL-RECT", (s, w, h, x, y, rw, rh, c) => {
  const px = image(s, w, h), x0 = Math.floor(real(x)), y0 = Math.floor(real(y)), x1 = Math.min(w, x0 + Math.ceil(real(rw))), y1 = Math.min(h, y0 + Math.ceil(real(rh)));
  c = color(c);
  for (let j = Math.max(0, y0); j < y1; j++) for (let i = Math.max(0, x0), k = (j * w + i) * 3; i < x1; i++) { px[k++] = c >> 16; px[k++] = c >> 8; px[k++] = c; }
  return NIL;
}, 8);
prim("%IMG-LINE", (s, w, h, x0, y0, x1, y1, c, th) => {
  const px = image(s, w, h), ax = real(x0), ay = real(y0), bx = real(x1), by = real(y1);
  c = color(c);
  const rad = Math.max(0.5, real(th) / 2), dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy;
  const minx = Math.trunc(Math.max(0, Math.min(ax, bx) - rad - 1)), maxx = Math.trunc(Math.min(w - 1, Math.max(ax, bx) + rad + 1));
  const miny = Math.trunc(Math.max(0, Math.min(ay, by) - rad - 1)), maxy = Math.trunc(Math.min(h - 1, Math.max(ay, by) + rad + 1));
  for (let y = miny; y <= maxy; y++) for (let x = minx; x <= maxx; x++) {
    const t = len2 > 0 ? Math.min(1, Math.max(0, ((x + 0.5 - ax) * dx + (y + 0.5 - ay) * dy) / len2)) : 0;
    const qx = ax + t * dx - x - 0.5, qy = ay + t * dy - y - 0.5;
    blend(px, w, h, x, y, c, rad + 0.5 - Math.sqrt(qx * qx + qy * qy));
  }
  return NIL;
}, 9);
prim("%IMG-DISC", (s, w, h, x, y, rr, c) => {
  const px = image(s, w, h), cx = real(x), cy = real(y), r = real(rr);
  c = color(c);
  for (let j = Math.max(0, Math.floor(cy - r - 1)); j <= Math.min(h - 1, Math.ceil(cy + r + 1)); j++)
    for (let i = Math.max(0, Math.floor(cx - r - 1)); i <= Math.min(w - 1, Math.ceil(cx + r + 1)); i++) { const a = i + 0.5 - cx, b = j + 0.5 - cy; blend(px, w, h, i, j, c, r + 0.5 - Math.sqrt(a * a + b * b)); }
  return NIL;
}, 7);
prim("%IMG-PIXEL", (s, w, h, x, y) => {
  const px = image(s, w, h);
  if (!isFix(x) || !isFix(y)) lispError("pixel coordinates must be integers");
  if (x < 0 || y < 0 || x >= w || y >= h) lispError(`pixel ${x},${y} is outside the ${w}x${h} image`);
  const i = (y * w + x) * 3;
  return (px[i] << 16) | (px[i + 1] << 8) | px[i + 2];
}, 5);
prim("%IMG-CELL-COLORS", (s, w, h, cols, rows) => {
  const px = image(s, w, h), v = [], quo = (a, b) => Math.floor(a / b);
  if (typeof cols !== "number" || typeof rows !== "number" || cols <= 0 || rows <= 0) lispError("cell grid must be positive");
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) for (let half = 0; half < 2; half++) {
    const x0 = quo(c * w, cols), y0 = quo((2 * r + half) * h, 2 * rows), x1 = Math.min(w, Math.max(x0 + 1, quo((c + 1) * w, cols))), y1 = Math.min(h, Math.max(y0 + 1, quo((2 * r + half + 1) * h, 2 * rows)));
    let a = 0, b = 0, d = 0, n = 0;
    for (let y = y0; y < y1; y++) for (let x = x0, i = (y * w + x) * 3; x < x1; x++, i += 3) { a += px[i]; b += px[i + 1]; d += px[i + 2]; n++; }
    n = n || 1;
    v.push((Math.floor(a / n + 0.5) << 16) | (Math.floor(b / n + 0.5) << 8) | Math.floor(d / n + 0.5));
  }
  return v;
}, 5);
function indices(s, w, h) {
  const ix = s instanceof Str ? strBytes(s) : null;
  if (ix === null) typeError("STRING (of bytes)", s);
  pos(w, h);
  if (ix.length < w * h) lispError(`index string too short for ${w}x${h}`);
  return ix;
}
prim("%IDX-FILL", (s, w, h, k) => { indices(s, w, h).fill(needIx(k) & 255, 0, w * h); return NIL; }, 4);
prim("%IDX-DISC", (s, w, h, x, y, rr, base, n, style) => {
  const ix = indices(s, w, h), cx = real(x), cy = real(y), r = real(rr);
  if (!isFix(base) || !isFix(n) || !isFix(style)) lispError("base, count and style must be fixnums");
  if (n < 1 || base < 0 || base + n > 256) lispError(`palette indices ${base}..${base + n - 1} are outside 0..255`);
  if (r <= 0) return NIL;
  for (let j = Math.max(0, Math.floor(cy - r)); j <= Math.min(h - 1, Math.ceil(cy + r)); j++) for (let i = Math.max(0, Math.floor(cx - r)); i <= Math.min(w - 1, Math.ceil(cx + r)); i++) {
    const nx = (i + 0.5 - cx) / r, ny = (j + 0.5 - cy) / r, d2 = nx * nx + ny * ny;
    if (d2 > 1) continue;
    let t;
    if (style === 1) t = Math.sqrt(d2);
    else { const diff = Math.max(0, nx * -0.45 + ny * -0.55 + Math.sqrt(1 - d2) * 0.70); t = 0.08 + 0.72 * diff + 0.20 * Math.pow(diff, 24); }
    ix[j * w + i] = base + Math.min(n - 1, Math.max(0, Math.trunc(t * n)));
  }
  return NIL;
}, 9);
prim("%IDX-MAP", (s, p, w, h, pal) => {
  const ix = indices(s, w, h), px = image(p, w, h);
  if (!isVec(pal) || pal.length < 256) typeError("VECTOR of 256 colours", pal);
  const lut = pal.slice(0, 256).map(c => isFix(c) ? color(c) : 0);
  for (let i = 0, k = 0; i < w * h; i++) { const c = lut[ix[i]]; px[k++] = c >> 16; px[k++] = c >> 8; px[k++] = c; }
  return NIL;
}, 5);
prim("%STREAM-TERMINAL-P", s => bool(s instanceof Stream && s.kind === SK_STDOUT && HOST.tty), 1);

// ---- compiled files --------------------------------------------------------------------------------------------------------------------------
const FASL_VERSION = 3, HEADER = 16, MAGIC = [0x7f, 78, 70, 65, 83, 76, 13, 10];
let crcTable = null;
function crc32(p, n) {
  if (!crcTable) crcTable = Uint32Array.from({ length: 256 }, (_, i) => { for (let k = 0; k < 8; k++) i = i & 1 ? 0xEDB88320 ^ (i >>> 1) : i >>> 1; return i; });
  let c = -1;
  for (let i = 0; i < n; i++) c = crcTable[(c ^ p[i]) & 255] ^ (c >>> 8);
  return ~c >>> 0;
}
const utf8 = new TextEncoder(), unutf8 = new TextDecoder();
class Encoder {
  constructor() { this.b = []; this.syms = new Map(); }
  uvar(v) { if (typeof v === "bigint") { for (; v >= 128n; v >>= 7n) this.b.push(Number(v & 127n) | 128); this.b.push(Number(v)); return; } for (; v >= 128; v = Math.floor(v / 128)) this.b.push((v % 128) | 128); this.b.push(v); }
  svar(v) { if (typeof v === "number" && Math.abs(v) < 2 ** 51) this.uvar(v < 0 ? -2 * v - 1 : 2 * v); else { v = BigInt(v); this.uvar(v < 0n ? -2n * v - 1n : 2n * v); } }
  text(s) { const u = utf8.encode(s); this.uvar(u.length); for (const c of u) this.b.push(c); }
  obj(o) {
    const b = this.b;
    if (o === NIL) b.push(0);
    else if (o === T) b.push(1);
    else if (isFix(o)) { b.push(2); this.svar(o); }
    else if (isInt(o)) { b.push(3); this.text(iprint(o, 10)); }
    else if (o instanceof Ratio) { b.push(4); this.obj(o.n); this.obj(o.d); }
    else if (o instanceof Cpx) { b.push(5); this.obj(o.re); this.obj(o.im); }
    else if (o instanceof Flo) { b.push(6); let u = floatBits(o.v); for (let i = 0; i < 8; i++) { b.push(Number(u & 255n)); u >>= 8n; } }
    else if (o instanceof Str) {
      const n = strLen(o);
      let wide = false;
      for (let i = 0; i < n; i++) if (strRef(o, i) > 255) { wide = true; break; }
      b.push(wide ? 8 : 7); this.uvar(n);
      for (let i = 0; i < n; i++) if (wide) this.uvar(strRef(o, i)); else b.push(strRef(o, i));
    } else if (o instanceof Char) { b.push(9); this.uvar(o.c); }
    else if (o === UNSUPPLIED) b.push(16);
    else if (o instanceof Cons) {
      let n = 0, l = o;
      for (; l instanceof Cons; l = l.d) if (++n > 67108864) lispError("Cannot dump a circular list to a fasl file");
      b.push(10); this.uvar(n);
      for (l = o; l instanceof Cons; l = l.d) this.obj(l.a);
      this.obj(l);
    } else if (isVec(o)) { b.push(11); this.uvar(o.length); for (const x of o) this.obj(x); }
    else if (o instanceof Sym) {
      const i = this.syms.get(o);
      if (i !== undefined) { b.push(14); this.uvar(i); return; }
      if (o.pkg instanceof Pkg) { b.push(12); this.text(jsOf(o.pkg.name)); } else b.push(13);
      this.text(jsOf(o.name)); this.syms.set(o, this.syms.size);
    } else if (o instanceof Struct) {
      if (o.s[0] instanceof Struct) lispError("Cannot dump an instance of a CLOS class to a fasl file (COMPILE-FILE found no MAKE-LOAD-FORM for it)");
      b.push(17); this.uvar(o.s.length); for (const x of o.s) this.obj(x);
    } else if (o instanceof MdArray) {
      if (o.offset !== NIL) lispError("Cannot dump a displaced array into a fasl file");
      b.push(18); this.obj(o.data); this.obj(o.dims); this.obj(o.etype);
    } else if (o instanceof Code) {
      b.push(15); this.obj(o.name); this.obj(o.nreq); this.obj(o.nopt); b.push(o.rest ? 1 : 0);
      this.uvar(o.ip.length); for (const w of o.ip) this.svar(w);
      this.uvar(o.consts.length); for (const x of o.consts) this.obj(x);
      this.obj(o.arglist);
    } else lispError(`Cannot dump ${nameOf(o)} to a fasl file`);
  }
}
const needCode = c => c instanceof Code ? c : typeError("CODE", c), needPath = p => p instanceof Str ? expandTilde(jsOf(p)) : typeError("STRING", p);
prim("%FASL-ENCODE", c => { const e = new Encoder(); e.obj(needCode(c)); return bytesStr(Uint8Array.from(e.b)); }, 1);
function writeFile(path, bytes) { if (!HOST.writeFile(path, bytes)) lispError(`Cannot open ${path} for writing`); return bytes.length; }
prim("%FASL-WRITE-FILE", (path, payloads) => {
  path = needPath(path);
  if (listLength(payloads) < 0) typeError("LIST", payloads);
  const parts = toArray(payloads).map(p => (p instanceof Str && strBytes(p)) || typeError("fasl payload", p));
  const out = new Uint8Array(HEADER + parts.reduce((n, p) => n + 4 + p.length, 0) + 4), v = new DataView(out.buffer);
  out.set(MAGIC); out[8] = FASL_VERSION; v.setUint32(12, parts.length, true);
  let at = HEADER;
  for (const p of parts) { v.setUint32(at, p.length, true); out.set(p, at + 4); at += 4 + p.length; }
  v.setUint32(at, crc32(out, at), true);
  return writeFile(path, out);
}, 2);
prim("%FASL-WRITE-RAW", (path, s) => writeFile(needPath(path), ((s instanceof Str && strBytes(s)) || typeError("narrow string", s)).slice()), 2);
prim("%FASL-READ-FILE", path => { const d = HOST.readFile(needPath(path)); return d ? bytesStr(Uint8Array.from(d)) : NIL; }, 1);

const bad = why => lispError("Bad fasl file: " + why);
class Decoder {
  constructor(p, at, n) { this.p = p; this.at = at; this.end = at + n; this.syms = []; }
  byte() { return this.at < this.end ? this.p[this.at++] : bad("truncated"); }
  uvar() {
    let v = 0, m = 1;
    for (let k = 0; k < 7; k++) { const c = this.byte(); v += (c & 127) * m; if (c < 128) return v; m *= 128; }
    let b = BigInt(v), shift = 49n;
    for (;;) { const c = this.byte(); if (shift === 63n && c & 0x7e) bad("integer too large"); b |= BigInt(c & 127) << shift; if (c < 128) return norm(b); shift += 7n; if (shift > 63n) bad("integer too large"); }
  }
  svar() { const u = this.uvar(); return typeof u === "number" ? (u % 2 ? -(u + 1) / 2 : u / 2) : norm(u & 1n ? -((u + 1n) >> 1n) : u >> 1n); }
  len() { const n = this.uvar(); return n > this.end - this.at ? bad("length exceeds the data") : n; }
  raw(n) { if (n > this.end - this.at) bad("truncated"); this.at += n; return this.p.subarray(this.at - n, this.at); }
  text() { return unutf8.decode(this.raw(this.len())); }
  note(s) { this.syms.push(s); return s; }
  count(what) { const v = this.obj(); return typeof v === "number" && v >= 0 && v <= 1000000 ? v : bad(what); }
  code() {
    const name = this.obj(), nreq = this.count("bad required-argument count"), nopt = this.count("bad optional-argument count"), rest = this.byte() !== 0;
    const ip = new Int32Array(this.len());
    for (let i = 0; i < ip.length; i++) { const w = this.svar(); if (w < -2147483648 || w > 2147483647) bad("instruction word out of range"); ip[i] = w; }
    const consts = [];
    for (let n = this.len(); n > 0; n--) consts.push(this.obj());
    const arglist = this.obj(), why = validateCode(ip, consts.length);
    if (why) bad(why);
    for (let i = 0; i < ip.length; i += 1 + opArgs(ip[i])) {
      const op = ip[i], c = consts[ip[i + 1]];
      if (op === 15 && !(c instanceof Code)) bad("CLOSURE constant is not code");
      if (op === 71 && !(c instanceof Cons && isFix(c.a) && isFix(c.d))) bad("CHKRANGE constant is not a pair of fixnums");
      if (op === 73 && !(c instanceof Cons)) bad("CHKUNDEF constant is not a pair");
      if (op === 94 && !(c instanceof Cons && c.a instanceof Sym && c.d instanceof Cons && c.d.d instanceof Sym)) bad("BINDFL constant is malformed");
      if (op === 79 && !(c instanceof Cons && isFix(c.a) && c.d instanceof Cons && (isFix(c.d.a) || c.d.a === NIL) && c.d.d instanceof Cons && c.d.d.a instanceof Sym)) bad("IXCHK constant is malformed");
      if ((op === 4 || op === 5 || op === 6 || op === 19) && !(c instanceof Sym)) bad("global operand is not a symbol");
    }
    return new Code(name, nreq, nopt, rest, ip, consts, arglist);
  }
  obj() {
    switch (this.byte()) {
      case 0: return NIL;
      case 1: return T;
      case 2: { const v = this.svar(); return isFix(v) ? v : bad("fixnum out of range"); }
      case 3: { const v = iparse(this.text(), 10); return v === null ? bad("bad integer") : v; }
      case 4: { const n = this.obj(), d = this.obj(); return isInt(n) && isInt(d) && d > 0 ? mkRatio(n, d) : bad("bad ratio"); }
      case 5: { const a = this.obj(), b = this.obj(); return isReal(a) && isReal(b) ? mkCpx(a, b) : bad("bad complex number"); }
      case 6: { const b = this.raw(8); return new Flo(new DataView(b.buffer, b.byteOffset, 8).getFloat64(0, true)); }
      case 7: { const n = this.len(); return bytesStr(this.raw(n).slice()); }
      case 8: { const c = new Array(this.len()); for (let i = 0; i < c.length; i++) if ((c[i] = this.uvar()) > 0x10FFFF) bad("bad character"); return codesStr(c); }
      case 9: { const c = this.uvar(); return c > 0x10FFFF ? bad("bad character") : mkChar(c); }
      case 10: { const n = this.len(), v = []; if (n === 0) bad("empty list run"); for (let i = 0; i < n; i++) v.push(this.obj()); return listOf(v, this.obj()); }
      case 11: { const n = this.len(), v = []; for (let i = 0; i < n; i++) v.push(this.obj()); return v; }
      case 12: { const pn = this.text(), name = this.text(), pkg = findPackageNamed(pn); return pkg === NIL ? lispError(`Bad fasl file: the package ${pn} does not exist`) : this.note(internName(name, pkg)); }
      case 13: return this.note(mkSym(mkStr(this.text())));
      case 14: { const i = this.uvar(); return i < this.syms.length ? this.syms[i] : bad("bad symbol reference"); }
      case 15: return this.code();
      case 16: return UNSUPPLIED;
      case 17: { const n = this.len(), v = []; if (n === 0) bad("empty structure"); for (let i = 0; i < n; i++) v.push(this.obj()); return new Struct(v); }
      case 18: {
        const data = this.obj(), dims = this.obj(), et = this.obj();
        if (!isVec(data) && !(data instanceof Str)) bad("bad array data");
        if (et !== NIL && !(isFix(et) && et >= 1 && et <= AE_LAST)) bad("bad array element type");
        let n = 1;
        for (let d = dims; d !== NIL; d = d.d) { if (!(d instanceof Cons) || !isFix(d.a) || d.a < 0 || (n *= Number(d.a)) > 2 ** 40) bad("bad array dimensions"); }
        if (n > (isVec(data) ? data.length : strLen(data))) bad("array data too short");
        return new MdArray(data, dims, NIL, et);
      }
      default: return bad("unknown object tag");
    }
  }
}
const faslBytes = s => (s instanceof Str && strBytes(s)) || typeError("fasl bytes", s);
const u32 = (p, i) => (p[i] | (p[i + 1] << 8) | (p[i + 2] << 16) | (p[i + 3] << 24)) >>> 0;
prim("%FASL-ENTRIES", s => {
  const p = faslBytes(s), n = p.length;
  if (n < HEADER + 4 || MAGIC.some((c, i) => p[i] !== c)) bad("not a NeoGenera binary fasl file");
  if (p[8] !== FASL_VERSION) bad(`format version ${p[8]}, this system reads version ${FASL_VERSION} (recompile it)`);
  if (crc32(p, n - 4) !== u32(p, n - 4)) bad("checksum mismatch (the file is damaged or truncated)");
  const count = u32(p, 12);
  let at = HEADER;
  for (let i = 0; i < count; i++) {
    if (n - 4 - at < 4) bad("truncated entry table");
    const len = u32(p, at); at += 4;
    if (len > n - 4 - at) bad("entry runs past the end of the file");
    at += len;
  }
  if (at !== n - 4) bad("trailing bytes after the last entry");
  return count;
}, 1);
prim("%FASL-DECODE", (s, at) => {
  const p = faslBytes(s), n = p.length;
  at = needIx(at);
  if (at < HEADER || at + 4 > n - 4) bad("bad entry position");
  const len = u32(p, at); at += 4;
  if (len > n - 4 - at) bad("entry runs past the end of the file");
  const d = new Decoder(p, at, len), c = d.obj();
  if (!(c instanceof Code)) bad("entry is not a code object");
  if (d.at !== d.end) bad("trailing bytes inside an entry");
  return cons(c, at + len);
}, 2);

// ---- the terminal ----------------------------------------------------------------------------------------------------------------------------
// The Listener is not a character terminal: the window system's terminal backend finds none.  The parser of a terminal's input is here
// because it is a function like any other.
const key = (code, mods) => list3(kw("KEY"), typeof code === "string" ? kw(code) : code, mods);
const TILDE = { 1: "HOME", 7: "HOME", 2: "INSERT", 3: "DELETE", 4: "END", 8: "END", 5: "PGUP", 6: "PGDN", 11: "F1", 12: "F2", 13: "F3", 14: "F4", 15: "F5", 17: "F6", 18: "F7", 19: "F8", 20: "F9", 21: "F10", 23: "F11", 24: "F12" };
const FINAL = { A: "UP", B: "DOWN", C: "RIGHT", D: "LEFT", H: "HOME", F: "END", P: "F1", Q: "F2", R: "F3", S: "F4" };
function parseEvents(b) {
  const events = [], n = b.length;
  let i = 0;
  const wide = c => c >= 0xF0 ? 4 : c >= 0xE0 ? 3 : c >= 0xC0 ? 2 : 1;
  const code = (at, need) => { let c = need === 4 ? b[at] & 7 : need === 3 ? b[at] & 15 : need === 2 ? b[at] & 31 : b[at]; for (let k = 1; k < need; k++) c = (c << 6) | (b[at + k] & 63); return c; };
  while (i < n) {
    const c0 = b[i];
    if (c0 !== 27) { const need = wide(c0); if (i + need > n) break; events.push(key(code(i, need), 0)); i += need; continue; }
    if (i + 1 === n) { events.push(key(27, 0)); break; }
    const c = b[i + 1], ch = String.fromCharCode(c), third = i + 2 < n ? String.fromCharCode(b[i + 2]) : "";
    if ((ch === "_" && third === "G") || (ch === "P" && third !== "" && ">10".includes(third))) {
      let k = i + 2;
      while (k + 1 < n && !(b[k] === 27 && b[k + 1] === 92)) k++;
      if (k + 1 >= n) { if (n - i >= 4096) { i = n; continue; } break; }
      i = k + 2; continue;
    }
    if (ch === "[") {
      let k = i + 2;
      while (k < n && !(b[k] >= 0x40 && b[k] <= 0x7e)) k++;
      if (k >= n) break;
      const fin = String.fromCharCode(b[k]), params = String.fromCharCode(...b.subarray(i + 2, Math.min(k, i + 65)));
      i = k + 1;
      if (params[0] === "<" && (fin === "M" || fin === "m")) {
        const m = /^<(-?\d+);(-?\d+);(-?\d+)/.exec(params);
        if (m) {
          const f = +m[1], btn = f & 3, kind = f & 64 ? (f & 1 ? "WHEEL-DOWN" : "WHEEL-UP") : f & 32 ? (btn === 3 ? "MOVE" : "DRAG") : fin === "M" ? "PRESS" : "RELEASE";
          events.push(listOf([kw("MOUSE"), kw(kind), m[2] - 1, m[3] - 1, f & 64 ? 0 : btn, (f & 4 ? 1 : 0) | (f & 8 ? 2 : 0) | (f & 16 ? 4 : 0)]));
        }
        continue;
      }
      const pv = params.split(";").slice(0, 4).map(x => parseInt(x, 10) || 0), np = params === "" ? 0 : pv.length, p1 = pv[0] || 0, p2 = pv[1] || 0, mods = p2 > 1 ? (p2 - 1) & 7 : 0;
      if (params[0] === "?") continue;
      if (fin === "u") { if (!(p2 > 1 && (p2 - 1) & 0x38) && p1 > 0 && p1 < 57344) events.push(key(p1 === 47 && mods === 4 ? 95 : p1, mods)); continue; }
      if (fin === "~" && p1 === 27 && np >= 3 && pv[2] > 0) { events.push(key(pv[2], mods)); continue; }
      if (fin === "Z") { events.push(key(9, 1)); continue; }
      if (fin === "~" && p1 === 200) {
        let e = i;
        while (e < n && !(b[e] === 27 && String.fromCharCode(...b.subarray(e, e + 6)) === "\x1b[201~")) e++;
        events.push(list2(kw("PASTE"), mkStr(unutf8.decode(b.subarray(i, e)))));
        i = e < n ? e + 6 : n; continue;
      }
      const name = fin === "~" ? TILDE[p1] : FINAL[fin];
      if (name) events.push(key(name, mods));
      continue;
    }
    if (ch === "O") { if (i + 3 > n) break; if (FINAL[third]) events.push(key(FINAL[third], 0)); i += 3; continue; }
    const need = wide(c);
    if (i + 1 + need > n) break;
    events.push(key(code(i + 1, need), 2)); i += 1 + need;
  }
  return listOf(events);
}
prim("%TERM-PARSE", s => s instanceof Str ? parseEvents(utf8.encode(jsOf(s)).subarray(0, 8192)) : typeError("STRING", s), 1);
const nothing = () => NIL;
// The terminal is HOST.screen (term.js), when there is one: { start(), stop(), mouse(on), size() -> [rows, columns], cell: [width, height] of a
// character in pixels, name, write(codes), image(id, rgb, w, h, columns, rows), forget(id) }
const onScreen = (f, none = NIL) => (...a) => HOST.screen ? f(HOST.screen, ...a) : none;
prim("%TERM-ISATTY", onScreen(() => T), 0);
prim("%TERM-INIT", onScreen(s => { s.start(); return T; }), 0);
prim("%TERM-RESTORE", onScreen(s => { s.stop(); return NIL; }), 0);
prim("%TERM-KITTY-KEYS", x => bool(HOST.screen && x !== NIL), 1);      // (modified keys always come as what they are)
prim("%TERM-MOUSE", x => { if (HOST.screen) HOST.screen.mouse(x !== NIL); return bool(x !== NIL); }, 1);
prim("%TERM-GRAPHICS-PROBE", onScreen(s => listOf([T, mkStr(s.name), ...s.cell])), 1);
prim("%TERM-IMAGE-DELETE", id => { if (HOST.screen) HOST.screen.forget(isFix(id) ? id : 0); return NIL; }, 1);
primMV("%TERM-SIZE", () => values2(...(HOST.screen ? HOST.screen.size() : [24, 80])), 0);
/** for HOST.screen's events: (:KEY code mods), code a character's or a name; (:MOUSE kind column row button mods); (:RESIZE rows columns); (:PASTE string) */
export const EVENT = {
  key, mouse: (kind, col, row, button, mods) => listOf([kw("MOUSE"), kw(kind), col, row, button, mods]),
  resize: (rows, cols) => listOf([kw("RESIZE"), rows, cols]), paste: text => list2(kw("PASTE"), mkStr(text)),
};
prim("%TERM-CLIPBOARD-SET", s => { if (!(s instanceof Str)) typeError("STRING", s); if (HOST.clipboard) HOST.clipboard(jsOf(s)); return s; }, 1);
prim("%TERM-WRITE-CODES", v => {
  const d = isVec(v) ? v : v instanceof Advec && v.disp === NIL && isVec(v.data) ? v.data.slice(0, v.fill) : typeError("VECTOR", v);
  if (HOST.screen) return HOST.screen.write(d);
  const text = d.filter(c => typeof c === "number" && c >= 0 && c < 0x110000).map(c => String.fromCodePoint(c)).join("");
  HOST.write(1, text);
  return utf8.encode(text).length;
}, 1);
const needImage = (s, w, h) => { if (!(s instanceof Str)) typeError("STRING", s); pos(w, h); if (strLen(s) < w * h * 3) lispError("image pixel string too short"); };
prim("%TERM-IMAGE-SEND", (id, s, w, h, cols, rows) => { needImage(s, w, h); if (HOST.screen) HOST.screen.image(id, strBytes(s).slice(0, w * h * 3), w, h, cols, rows); return NIL; }, 6);
prim("%TERM-IMAGE-INLINE", (s, w, h, cols, rows) => { needImage(s, w, h); if (HOST.image) HOST.image(strBytes(s).slice(0, w * h * 3), w, h, cols, rows); return NIL; }, 5);

prim("%RUN-TIME", () => HOST.cpuTime ? HOST.cpuTime() : Math.floor(performance.now() * 1000), 0);
export { M };
