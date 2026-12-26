// The objects of the JavaScript NeoGenera kernel: what src/neogenera.h, src/memory.c and src/strings.c are to the C one.
//
// An integer is a JavaScript number when it is a safe integer and a BigInt otherwise (never the other way round, so
// === compares integers).  A float is a Flo.  A simple vector is a JavaScript array.  Everything else is one of the
// classes below; each carries its type number T on its prototype.  The numbers are the C kernel's, as the heap image
// uses them.
//
// A string is a sequence of characters (code points).  It is held as a JavaScript string (S) while nobody has stored
// into it and no character needs a surrogate pair, and as an array of codes (D: bytes, or 32-bit words once a character
// above 255 is there) after that.

export const T_SYMBOL = 1, T_STRING = 2, T_VECTOR = 3, T_FLONUM = 4, T_EVALFN = 5, T_CLOSURE = 6, T_CODE = 7, T_PRIM = 8,
  T_STREAM = 9, T_PACKAGE = 10, T_STRUCT = 11, T_ADVEC = 12, T_BIGNUM = 13, T_RATIO = 14, T_COMPLEX = 15, T_MDARRAY = 16,
  T_WSTRING = 17, T_STRBOX = 18, T_WEAK = 19, T_CONS = 30, T_CHAR = 31, T_SPECIAL = 32;

export class Special { constructor(name, bits) { this.name = name; this.bits = bits; } }
Special.prototype.t = T_SPECIAL;
export const UNBOUND = new Special("UNBOUND", 0x00b), EOF_OBJ = new Special("EOF", 0x10b),
  UNSUPPLIED = new Special("UNSUPPLIED", 0x20b), NOVALUE = new Special("NOVALUE", 0x90b);

export class Cons { constructor(a, d) { this.a = a; this.d = d; } }
Cons.prototype.t = T_CONS;

export const SF_SPECIAL = 1, SF_CONSTANT = 2;          // symbol flags; the special-form number is flags >> 8
export class Sym {
  constructor(name) { this.name = name; this.value = UNBOUND; this.fn = null; this.plist = null; this.pkg = null; this.flags = 0; this.h = -1; }
}
Sym.prototype.t = T_SYMBOL;

export class Flo { constructor(v) { this.v = v; } }
Flo.prototype.t = T_FLONUM;
export class Ratio { constructor(n, d) { this.n = n; this.d = d; } }
Ratio.prototype.t = T_RATIO;
export class Cpx { constructor(re, im) { this.re = re; this.im = im; } }
Cpx.prototype.t = T_COMPLEX;
export class Str { constructor(s, d) { this.s = s; this.d = d; } }
Str.prototype.t = T_STRING;
export class Char { constructor(c) { this.c = c; } }
Char.prototype.t = T_CHAR;
export class Struct { constructor(s) { this.s = s; } }
Struct.prototype.t = T_STRUCT;
export class Clo { constructor(code, fv) { this.code = code; this.fv = fv; } }
Clo.prototype.t = T_CLOSURE;
export class Code {
  constructor(name, nreq, nopt, rest, ip, consts, arglist) {
    this.name = name; this.nreq = nreq; this.nopt = nopt; this.rest = rest; this.ip = ip; this.consts = consts; this.arglist = arglist;
    this.simple = nopt === 0 && !rest;                 // takes exactly NREQ arguments
    this.hot = 0; this.js = null;                      // the translator's count of entries, and the translation
  }
}
Code.prototype.t = T_CODE;
export class EvalFn {
  constructor(name, lambda, body, vars, funs) { this.name = name; this.lambda = lambda; this.body = body; this.vars = vars; this.funs = funs; this.simple = -1; }
}
EvalFn.prototype.t = T_EVALFN;
// FN is called with the arguments themselves, or with (stack, first, count) when VA; MV: it sets the values count itself;
// CTL: a control primitive, done inside the interpreter loop (see vm.js)
export class Prim {
  constructor(name, fn, min, max, mv, va, ctl) { this.name = name; this.fn = fn; this.min = min; this.max = max; this.mv = mv; this.va = va; this.ctl = ctl; }
}
Prim.prototype.t = T_PRIM;
export class Pkg {
  constructor(name, nick) { this.name = name; this.nick = nick; this.internal = new Map(); this.external = new Map(); this.uses = NIL; this.usedby = NIL; this.shadow = NIL; this.lock = NIL; }
}
Pkg.prototype.t = T_PACKAGE;
export class Advec {
  constructor(data, fill, flags, etype, disp, off, dim) { this.data = data; this.fill = fill; this.flags = flags; this.etype = etype; this.disp = disp; this.off = off; this.dim = dim; }
}
Advec.prototype.t = T_ADVEC;
export const AVF_NOFP = 1, AVF_FIXED = 2;
export class MdArray { constructor(data, dims, offset, etype) { this.data = data; this.dims = dims; this.offset = offset; this.etype = etype; } }
MdArray.prototype.t = T_MDARRAY;
export const AE_BIT = 1, AE_UB2 = 2, AE_UB4 = 3, AE_UB8 = 4, AE_UB16 = 5, AE_UB32 = 6, AE_UB64 = 7, AE_SB8 = 8, AE_SB16 = 9,
  AE_SB32 = 10, AE_SB64 = 11, AE_FIXNUM = 12, AE_SINGLE = 13, AE_DOUBLE = 14, AE_CHAR = 15, AE_LAST = 15;

// ---- NIL and T ----------------------------------------------------------------------------------------------------
export const NIL = new Sym(null);
NIL.name = new Str("NIL", null);
NIL.value = NIL; NIL.fn = NIL; NIL.plist = NIL; NIL.pkg = NIL; NIL.flags = SF_SPECIAL | SF_CONSTANT;
export function mkSym(name) { const s = new Sym(name); s.fn = NIL; s.plist = NIL; s.pkg = NIL; return s; }
// T is the symbol of the image, so it is made by the image loader: see setT in packages.js

// ---- errors ---------------------------------------------------------------------------------------------------------
// A primitive signals a Lisp error by throwing one of these; the interpreter loop catches it and calls %SIGNAL-ERROR with
// the stack of Lisp frames intact.  (The evaluator signals before it unwinds: hooks.lispError is replaced by vm.js.)
export class LispError extends Error { }
export const hooks = { lispError(msg) { throw new LispError(msg); }, typeError: null };
export function lispError(msg) { return hooks.lispError(msg); }
export function typeError(what, got) { return hooks.typeError(what, got); }

// ---- integers -------------------------------------------------------------------------------------------------------
export const MAXI = Number.MAX_SAFE_INTEGER, FIX_MAX = (1n << 60n) - 1n, FIX_MIN = -(1n << 60n);
export const isFix = x => typeof x === "number" || (typeof x === "bigint" && x <= FIX_MAX && x >= FIX_MIN);
export const isInt = x => typeof x === "number" || typeof x === "bigint";
export function needFix(x) { return isFix(x) ? x : typeError("FIXNUM", x); }
/** a fixnum used as an index, count or code: always a JavaScript number (a huge one loses digits, which no index has) */
export function needIx(x) { return typeof x === "number" ? x : isFix(x) ? Number(x) : typeError("FIXNUM", x); }

// ---- lists ----------------------------------------------------------------------------------------------------------
export const cons = (a, d) => new Cons(a, d);
export const list1 = a => new Cons(a, NIL);
export const list2 = (a, b) => new Cons(a, new Cons(b, NIL));
export const list3 = (a, b, c) => new Cons(a, new Cons(b, new Cons(c, NIL)));
export function listOf(arr, tail = NIL) { let l = tail; for (let i = arr.length - 1; i >= 0; i--) l = new Cons(arr[i], l); return l; }
export function toArray(l) { const r = []; for (; l instanceof Cons; l = l.d) r.push(l.a); return r; }
export const car = x => x instanceof Cons ? x.a : x === NIL ? NIL : typeError("LIST", x);
export const cdr = x => x instanceof Cons ? x.d : x === NIL ? NIL : typeError("LIST", x);
/** the length of a proper list, or -1 */
export function listLength(l) {
  let n = 0, slow = l;
  while (l instanceof Cons) {
    l = l.d; n++;
    if (!(l instanceof Cons)) break;
    l = l.d; n++; slow = slow.d;
    if (l === slow) return -1;
  }
  return l === NIL ? n : -1;
}
export function nreverseList(l) { let p = NIL; while (l instanceof Cons) { const n = l.d; l.d = p; p = l; l = n; } return p; }

// ---- characters -----------------------------------------------------------------------------------------------------
const lowChars = Array.from({ length: 256 }, (_, i) => new Char(i)), highChars = new Map();
export function mkChar(c) {
  if (c < 256) return lowChars[c];
  let x = highChars.get(c);
  if (x === undefined) highChars.set(c, x = new Char(c));
  return x;
}
export const chr = c => c < 0x10000 ? String.fromCharCode(c) : String.fromCodePoint(c);

// ---- strings --------------------------------------------------------------------------------------------------------
const PAIR = /[\ud800-\udbff][\udc00-\udfff]/;
/** a Lisp string of JavaScript text (a surrogate pair is one character) */
export function mkStr(s) { return PAIR.test(s) ? new Str(null, Uint32Array.from(s, c => c.codePointAt(0))) : new Str(s, null); }
export const rawStr = s => new Str(s, null);           // for text known to have no surrogate pair
export const strLen = o => o.s !== null ? o.s.length : o.d.length;
export const strRef = (o, i) => o.s !== null ? o.s.charCodeAt(i) : o.d[i];
function decode(d, a, b) {
  let r = "";
  if (d instanceof Uint8Array) for (; a < b; a += 8192) r += String.fromCharCode.apply(null, d.subarray(a, Math.min(b, a + 8192)));
  else for (; a < b; a += 8192) r += String.fromCodePoint.apply(null, d.subarray(a, Math.min(b, a + 8192)));
  return r;
}
/** the characters of a Lisp string as JavaScript text */
export const jsOf = o => o.s !== null ? o.s : decode(o.d, 0, o.d.length);
/** give a string its array of codes, for storing into it */
function toCodes(o) {
  const s = o.s, n = s.length;
  let d = new Uint8Array(n);
  for (let i = 0; i < n; i++) { const c = s.charCodeAt(i); if (c > 255) { d = new Uint32Array(n); for (let k = 0; k < n; k++) d[k] = s.charCodeAt(k); break; } d[i] = c; }
  o.s = null; o.d = d;
  return d;
}
export function strSet(o, i, c) {
  let d = o.s !== null ? toCodes(o) : o.d;
  if (c > 255 && d instanceof Uint8Array) o.d = d = Uint32Array.from(d);
  d[i] = c;
}
/** the bytes of a string whose characters are all below 256 (the string's own storage: storing into them changes it), or null */
export function strBytes(o) {
  let d = o.s !== null ? toCodes(o) : o.d;
  if (d instanceof Uint8Array) return d;
  for (let i = 0; i < d.length; i++) if (d[i] > 255) return null;
  return o.d = Uint8Array.from(d);
}
export const bytesStr = d => new Str(null, d);
export function codesStr(codes) {                       // from an array of codes
  let max = 0;
  for (let i = 0; i < codes.length; i++) if (codes[i] > max) max = codes[i];
  return new Str(null, max < 256 ? Uint8Array.from(codes) : Uint32Array.from(codes));
}
export function makeString(n, c) { const d = c > 255 ? new Uint32Array(n) : new Uint8Array(n); if (c) d.fill(c); return new Str(null, d); }
export function substring(o, a, b) {
  if (o.s !== null) return new Str(o.s.slice(a, b), null);
  const d = o.d;
  if (d instanceof Uint32Array) { for (let i = a; i < b; i++) if (d[i] > 0xffff) return new Str(null, d.slice(a, b)); }
  return new Str(decode(d, a, b), null);
}
export function strEqual(a, b) {
  if (a.s !== null && b.s !== null) return a.s === b.s;
  const n = strLen(a);
  if (n !== strLen(b)) return false;
  for (let i = 0; i < n; i++) if (strRef(a, i) !== strRef(b, i)) return false;
  return true;
}
export function needNarrow(o) {
  o = hooks.simpleStr(o);
  if (!(o instanceof Str)) typeError("STRING", o);
  const d = strBytes(o);
  if (d === null) lispError("This operation needs a string of characters below 256");
  return d;
}

// Hashes.  The C kernel's are 64-bit; hash tables saved in the image were filled by SXHASH, which keeps the low 44 bits, and
// those depend only on the low 44 bits of every step.  A hash is held here as two halves of 22 bits.
export const M22 = 0x3fffff, P22 = 4194304, P44 = P22 * P22;
const FNV = 1469598103934665603n, FLO = Number(FNV & 0x3fffffn), FHI = Number((FNV >> 22n) & 0x3fffffn);
let hhi = 0;
/** FNV-1a of the characters; the low half is the result, the high half is left in hashHi() */
export function strHash(o) {
  let lo = FLO, hi = FHI;
  const n = strLen(o), s = o.s, d = o.d;
  for (let i = 0; i < n; i++) {
    const c = s !== null ? s.charCodeAt(i) : d[i];
    if (c < 256) {
      lo ^= c;
      const l = lo * 435; hi = (hi * 435 + (l >>> 22) + ((lo & 15) << 18)) & M22; lo = l & M22;
    } else for (let k = 0; k < 32; k += 8) {
      lo ^= (c >>> k) & 255;
      const l = lo * 435; hi = (hi * 435 + (l >>> 22) + ((lo & 15) << 18)) & M22; lo = l & M22;
      lo ^= 0xa5;
    }
  }
  hhi = hi;
  return lo;
}
export const hashHi = () => hhi;

// ---- case: the same mapping as src/strings.c and lisp/core/63-unicode.lisp ---------------------------------------------
export function upcase(c) {
  if (c >= 97 && c <= 122) return c - 32;
  if (c < 128) return c;
  if (c >= 0xE0 && c <= 0xFE) return c === 0xF7 ? c : c - 32;
  if (c === 0xFF) return 0x178;
  if (c === 0xB5) return 0x39C;
  if (c < 0x100) return c;
  if (c <= 0x17F) {
    if (c === 0x131) return 73;
    if (c === 0x17F) return 83;
    if (c <= 0x137 || (c >= 0x14A && c <= 0x177)) return c & 1 ? c - 1 : c;
    if ((c >= 0x139 && c <= 0x148) || (c >= 0x179 && c <= 0x17E)) return c & 1 ? c : c - 1;
    return c;
  }
  if (c >= 0x3B1 && c <= 0x3C9) return c === 0x3C2 ? 0x3A3 : c - 32;
  if (c >= 0x3CA && c <= 0x3CB) return c - 32;
  if (c === 0x3AC) return 0x386;
  if (c >= 0x3AD && c <= 0x3AF) return c - 37;
  if (c === 0x3CC) return 0x38C;
  if (c >= 0x3CD && c <= 0x3CE) return c - 63;
  if (c >= 0x430 && c <= 0x44F) return c - 32;
  if (c >= 0x450 && c <= 0x45F) return c - 80;
  if ((c >= 0x460 && c <= 0x481) || (c >= 0x48A && c <= 0x4BF) || (c >= 0x4D0 && c <= 0x52F)) return c & 1 ? c - 1 : c;
  if (c >= 0x4C1 && c <= 0x4CE) return c & 1 ? c : c - 1;
  if (c === 0x4CF) return 0x4C0;
  if (c >= 0x561 && c <= 0x586) return c - 48;
  if (c >= 0x1E00 && c <= 0x1EFF) return (c & 1) && !(c >= 0x1E96 && c <= 0x1E9F) ? c - 1 : c;
  if (c >= 0xFF41 && c <= 0xFF5A) return c - 32;
  return c;
}
export function downcase(c) {
  if (c >= 65 && c <= 90) return c + 32;
  if (c < 128) return c;
  if (c >= 0xC0 && c <= 0xDE) return c === 0xD7 ? c : c + 32;
  if (c < 0x100) return c;
  if (c <= 0x17F) {
    if (c === 0x130) return 105;
    if (c === 0x178) return 0xFF;
    if (c <= 0x137 || (c >= 0x14A && c <= 0x177)) return c & 1 ? c : c + 1;
    if ((c >= 0x139 && c <= 0x148) || (c >= 0x179 && c <= 0x17E)) return c & 1 ? c + 1 : c;
    return c;
  }
  if (c >= 0x391 && c <= 0x3A9) return c === 0x3A2 ? c : c + 32;
  if (c >= 0x3AA && c <= 0x3AB) return c + 32;
  if (c === 0x386) return 0x3AC;
  if (c >= 0x388 && c <= 0x38A) return c + 37;
  if (c === 0x38C) return 0x3CC;
  if (c >= 0x38E && c <= 0x38F) return c + 63;
  if (c >= 0x410 && c <= 0x42F) return c + 32;
  if (c >= 0x400 && c <= 0x40F) return c + 80;
  if ((c >= 0x460 && c <= 0x481) || (c >= 0x48A && c <= 0x4BF) || (c >= 0x4D0 && c <= 0x52F)) return c & 1 ? c : c + 1;
  if (c >= 0x4C1 && c <= 0x4CE) return c & 1 ? c + 1 : c;
  if (c === 0x4C0) return 0x4CF;
  if (c >= 0x531 && c <= 0x556) return c + 48;
  if (c >= 0x1E00 && c <= 0x1EFF) return !(c & 1) && !(c >= 0x1E96 && c <= 0x1E9F) ? c + 1 : c;
  if (c >= 0xFF21 && c <= 0xFF3A) return c + 32;
  return c;
}

// ---- weak objects ---------------------------------------------------------------------------------------------------
// Modes as in the C kernel.  JavaScript has no way to ask for a collection, so when a weak object breaks is up to the browser.
export const WKM_POINTER = 0, WKM_KEY = 1, WKM_VALUE = 2, WKM_AND = 3, WKM_OR = 4, WKM_FINAL = 5, WKM_FIRED = 6, WKM_BROKEN = 7;
const held = x => (typeof x === "object" && x !== NIL && !(x instanceof Char) && !(x instanceof Special));
const ref = x => held(x) ? new WeakRef(x) : x;
const deref = r => r instanceof WeakRef ? r.deref() : r;
export class Weak {
  constructor(mode, key, value) { this.m = mode; this.set(key, value); }
  set(key, value) {
    const m = this.m;
    this.k = m === WKM_BROKEN || m === WKM_FIRED ? key : ref(key);
    this.link = null;
    if (m === WKM_FINAL || m === WKM_FIRED || m === WKM_BROKEN || m === WKM_POINTER) { this.v = value; return; }
    this.v = ref(value);
    if (m === WKM_AND) return;
    const l = this.link = new WeakMap();                // an ephemeron: the value lives as long as the key, or the other way round
    if (m !== WKM_VALUE) { if (held(key)) l.set(key, value); else this.v = value; }
    if (m !== WKM_KEY) { if (held(value)) l.set(value, key); else this.k = key; }
  }
  check() {                                             // notice what the collector has taken
    if (this.m >= WKM_FIRED) return;
    const k = deref(this.k), v = deref(this.v);
    if (k !== undefined && v !== undefined) return;
    if (this.m === WKM_FINAL) { this.m = WKM_FIRED; this.k = NIL; Weak.fired = true; return; }
    this.m = WKM_BROKEN; this.k = NIL; this.v = NIL; this.link = null;
  }
  get mode() { this.check(); return this.m; }
  get key() { this.check(); return deref(this.k); }
  get value() { this.check(); return deref(this.v); }
}
Weak.prototype.t = T_WEAK;
Weak.fired = false;
