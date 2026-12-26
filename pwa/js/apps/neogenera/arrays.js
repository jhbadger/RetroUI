// Characters, strings, vectors and arrays: src/prims_data.c, src/prims_bio.c and the equality and hashing of src/symbols.c.
import {
  NIL, UNSUPPLIED, Cons, Sym, Flo, Ratio, Cpx, Str, Char, Struct, Advec, MdArray, Special, Weak, AVF_NOFP, AVF_FIXED, AE_CHAR, AE_BIT,
  AE_SINGLE, AE_DOUBLE, AE_FIXNUM, AE_UB64, AE_SB64, AE_LAST, WKM_POINTER, WKM_FINAL, WKM_BROKEN, isFix, isInt, needFix, needIx, lispError, typeError, hooks, cons, listLength,
  mkChar, mkStr, strLen, strRef, strSet, strEqual, strHash, hashHi, jsOf, rawStr, substring, codesStr, bytesStr, makeString, needNarrow, upcase, downcase, chr, P22, M22, P44,
} from "./types.js";
import { T, bool, prim, primVA, needStr } from "./state.js";
import { ilength, isNumber, numEqual, sameFloat, floatBits } from "./numbers.js";

// ---- arrays -------------------------------------------------------------------------------------------------------------
export const isVec = Array.isArray;
export const avCharP = v => v.etype === AE_CHAR || v.data instanceof Str;
const avDim = v => v.disp !== NIL ? v.dim : v.data instanceof Str ? strLen(v.data) : v.data.length;
export function arrTotal(a) {
  if (isVec(a)) return a.length;
  if (a instanceof Str) return strLen(a);
  if (a instanceof Advec) return avDim(a);
  if (a instanceof MdArray) { let n = 1; for (let d = a.dims; d instanceof Cons; d = d.d) { n *= d.a; if (n > 2 ** 40) lispError("array too large"); } return n; }
  return typeError("ARRAY", a);
}
export function arrEtype(a) {
  if (a instanceof Advec) return a.etype === NIL && a.data instanceof Str ? AE_CHAR : a.etype;
  if (a instanceof MdArray) return a.etype === NIL && a.offset === NIL && a.data instanceof Str ? AE_CHAR : a.etype;
  return a instanceof Str ? AE_CHAR : NIL;
}
const outOf = (i, n) => lispError(`Index ${i} out of bounds for an array of total size ${n}`);
export function rmRef(a, i) {
  const n = arrTotal(a);
  if (!(i >= 0 && i < n)) outOf(i, n);
  if (isVec(a)) return a[i];
  if (a instanceof Str) return mkChar(strRef(a, i));
  if (a instanceof Advec) { if (a.disp !== NIL) return rmRef(a.disp, a.off + i); }
  else if (a.offset !== NIL) return rmRef(a.data, a.offset + i);
  const d = a.data;
  return d instanceof Str ? mkChar(strRef(d, i)) : d[i];
}
const LO = [0, 0, 0, 0, 0, 0, 0, 0, -128, -32768, -2147483648], HI = [0, 1, 3, 15, 255, 65535, 4294967295, 0, 127, 32767, 2147483647];
const ENAMES = ["T", "BIT", "(UNSIGNED-BYTE 2)", "(UNSIGNED-BYTE 4)", "(UNSIGNED-BYTE 8)", "(UNSIGNED-BYTE 16)", "(UNSIGNED-BYTE 32)", "(UNSIGNED-BYTE 64)",
  "(SIGNED-BYTE 8)", "(SIGNED-BYTE 16)", "(SIGNED-BYTE 32)", "(SIGNED-BYTE 64)", "FIXNUM", "SINGLE-FLOAT", "DOUBLE-FLOAT", "CHARACTER"];
export function etypeOk(et, v) {
  if (et === NIL) return true;
  switch (et) {
    case AE_UB64: return isInt(v) && v >= 0 && (typeof v === "number" || v < 18446744073709551616n);
    case AE_SB64: return typeof v === "number" || (typeof v === "bigint" && v < 9223372036854775808n && v >= -9223372036854775808n);
    case AE_FIXNUM: return isFix(v);
    case AE_SINGLE: case AE_DOUBLE: return v instanceof Flo;
    case AE_CHAR: return v instanceof Char;
    default: return typeof v === "number" && v >= LO[et] && v <= HI[et];
  }
}
const etypeCheck = (et, v) => { if (!etypeOk(et, v)) typeError(ENAMES[et], v); };
const needChar = x => x instanceof Char ? x.c : typeError("CHARACTER", x);
export function rmSet(a, i, v) {
  const n = arrTotal(a);
  if (!(i >= 0 && i < n)) outOf(i, n);
  if (isVec(a)) { a[i] = v; return; }
  if (a instanceof Str) { strSet(a, i, needChar(v)); return; }
  const et = arrEtype(a);
  if (et !== NIL) etypeCheck(et, v);
  if (a instanceof Advec) { if (a.disp !== NIL) return rmSet(a.disp, a.off + i, v); }
  else if (a.offset !== NIL) return rmSet(a.data, a.offset + i, v);
  const d = a.data;
  if (d instanceof Str) strSet(d, i, needChar(v)); else d[i] = v;
}
export function avToString(v) {
  if (!avCharP(v)) return NIL;
  if (v.data instanceof Str) return substring(v.data, 0, v.fill);
  const codes = new Array(v.fill);
  for (let i = 0; i < v.fill; i++) codes[i] = rmRef(v, i).c;
  return codesStr(codes);
}
export const simpleStr = o => o instanceof Advec && avCharP(o) ? avToString(o) : o;
hooks.simpleStr = simpleStr;
export function strDesignator(o) {
  if (o instanceof Str) return o;
  if (o instanceof Advec) { const s = avToString(o); if (s !== NIL) return s; }
  if (o instanceof Sym) return o.name;
  if (o instanceof Char) return codesStr([o.c]);
  return typeError("STRING-DESIGNATOR", o);
}

function mdIndex(x, st, b, n) {
  const r = listLength(x.dims);
  if (r !== n) lispError(`Wrong number of subscripts: ${n} for an array of rank ${r}`);
  let idx = 0, d = x.dims;
  for (let k = 0; k < n; k++, d = d.d) {
    const s = needIx(st[b + k]);
    if (s < 0 || s >= d.a) lispError(`Subscript ${s} out of bounds for dimension ${k} (size ${d.a})`);
    idx = idx * d.a + s;
  }
  return idx;
}
export function aref2(x, ix) {
  if (x instanceof MdArray) return rmRef(x, mdIndex(x, [ix], 0, 1));
  const i = needIx(ix);
  if (isVec(x)) { if (i < 0 || i >= x.length) lispError(`Index ${i} out of bounds for vector of length ${x.length}`); return x[i]; }
  if (x instanceof Str) { const n = strLen(x); if (i < 0 || i >= n) lispError(`Index ${i} out of bounds for string of length ${n}`); return mkChar(strRef(x, i)); }
  if (x instanceof Advec) { const d = avDim(x); if (i < 0 || i >= d) lispError(`Index ${i} out of bounds for a vector of dimension ${d}`); return rmRef(x, i); }
  return typeError("ARRAY", x);
}
export function aset3(x, ix, v) {
  if (x instanceof MdArray) { rmSet(x, mdIndex(x, [ix], 0, 1), v); return v; }
  const i = needIx(ix);
  if (isVec(x)) { if (i < 0 || i >= x.length) lispError(`Index ${i} out of bounds`); x[i] = v; return v; }
  if (x instanceof Str) { if (i < 0 || i >= strLen(x)) lispError(`Index ${i} out of bounds`); strSet(x, i, needChar(v)); return v; }
  if (x instanceof Advec) { const d = avDim(x); if (i < 0 || i >= d) lispError(`Index ${i} out of bounds for a vector of dimension ${d}`); rmSet(x, i, v); return v; }
  return typeError("ARRAY", x);
}
primVA("AREF", (st, b, n) => {
  const x = st[b];
  if (n === 2) return aref2(x, st[b + 1]);
  if (x instanceof MdArray) return rmRef(x, mdIndex(x, st, b + 1, n - 1));
  return lispError(`Wrong number of subscripts: ${n - 1} for a vector`);
}, 1);
prim("SVREF", aref2, 2); prim("CHAR", aref2, 2); prim("SCHAR", aref2, 2);
primVA("%ASET", (st, b, n) => {
  const x = st[b], v = st[b + n - 1];
  if (n === 3) return aset3(x, st[b + 1], v);
  if (x instanceof MdArray) { rmSet(x, mdIndex(x, st, b + 1, n - 2), v); return v; }
  return lispError(`Wrong number of subscripts: ${n - 2} for a vector`);
}, 2);

const isArray = x => isVec(x) || x instanceof Str || x instanceof Advec || x instanceof MdArray;
const needArray = x => isArray(x) ? x : typeError("ARRAY", x);
prim("%MAKE-ADJUSTABLE", (cap, str) => {
  cap = Math.max(4, needIx(cap));
  return new Advec(str !== NIL ? makeString(cap, 0) : new Array(cap).fill(NIL), 0, NIL, NIL, NIL, NIL, NIL);
}, 2);
function etypeArg(et) {
  if (et === NIL || et === undefined) return NIL;
  if (typeof et !== "number" || et < 1 || et > AE_LAST) lispError("bad array element type code");
  return et;
}
prim("%MAKE-ADVEC", (data, fill, flags, et, disp, off, dim) => {
  et = etypeArg(et); fill = needIx(fill); flags = needIx(flags);
  if (disp !== NIL) {
    needArray(disp); off = needIx(off); dim = needIx(dim);
    if (data !== NIL) lispError("MAKE-ARRAY: displaced array with storage");
    if (off < 0 || dim < 0 || off + dim > arrTotal(disp)) lispError(`MAKE-ARRAY: the displaced array is too small (offset ${off}, size ${dim}, target size ${arrTotal(disp)})`);
    if (arrEtype(disp) !== et) lispError("MAKE-ARRAY: the element type must match the array it is displaced to");
  } else {
    const str = data instanceof Str;
    if (!isVec(data) && !str) typeError("SIMPLE-VECTOR", data);
    dim = str ? strLen(data) : data.length; off = 0;
    if (str !== (et === AE_CHAR) && !(str && et === NIL)) lispError("MAKE-ARRAY: storage does not fit the element type");
  }
  if (fill < 0 || fill > dim) lispError(`MAKE-ARRAY: bad fill pointer ${fill} for dimension ${dim}`);
  return new Advec(data, fill, flags, et, disp, off, dim);
}, 7);
export function typedVec(data, et) { const n = data instanceof Str ? strLen(data) : data.length; return new Advec(data, n, AVF_NOFP | AVF_FIXED, et, NIL, 0, n); }
const flagsOf = v => typeof v.flags === "number" ? v.flags : 0;
prim("VECTOR-PUSH-EXTEND", (x, v, ext) => {
  if (!(v instanceof Advec)) typeError("ADJUSTABLE-VECTOR", v);
  if ((flagsOf(v) & AVF_NOFP) || v.disp !== NIL) lispError("VECTOR-PUSH-EXTEND: the vector has no fill pointer or is displaced");
  if (v.etype !== NIL) etypeCheck(v.etype, x);
  let d = v.data;
  const f = v.fill, str = d instanceof Str, cap = str ? strLen(d) : d.length;
  if (f >= cap) {
    const n = Math.max(4, cap * 2, cap + (typeof ext === "number" && ext > 0 ? ext : 0));
    if (str) { const nd = makeString(n, d.d instanceof Uint32Array ? 256 : 0); if (d.d instanceof Uint32Array) nd.d.fill(0); for (let i = 0; i < f; i++) strSet(nd, i, strRef(d, i)); v.data = d = nd; }
    else { d = d.slice(0, f); for (let i = f; i < n; i++) d.push(NIL); v.data = d; }
  }
  if (str) strSet(d, f, needChar(x)); else d[f] = x;
  v.fill = f + 1;
  return f;
}, 2, 3);
prim("FILL-POINTER", v => !(v instanceof Advec) || (flagsOf(v) & AVF_NOFP) ? NIL : v.fill, 1);
prim("%SET-FILL-POINTER", (v, n) => {
  if (!(v instanceof Advec) || (flagsOf(v) & AVF_NOFP)) typeError("VECTOR-WITH-FILL-POINTER", v);
  const k = needIx(n);
  if (k < 0 || k > avDim(v)) lispError(`Fill pointer ${k} is out of range for a vector of dimension ${avDim(v)}`);
  v.fill = k;
  return n;
}, 2);
prim("%ADVEC-P", x => bool(x instanceof Advec), 1);
prim("%MAKE-MD-ARRAY", (data, dims, off = NIL, et) => {
  et = etypeArg(et);
  let n = 1;
  for (let d = dims; d !== NIL; d = d.d) {
    if (!(d instanceof Cons) || typeof d.a !== "number" || d.a < 0) lispError("MAKE-ARRAY: bad dimensions");
    n *= d.a; if (n > 2 ** 40) lispError("MAKE-ARRAY: array too large");
  }
  if (off !== NIL) {
    if (typeof off !== "number" || off < 0) lispError("MAKE-ARRAY: bad displacement offset");
    needArray(data);
    if (off + n > arrTotal(data)) lispError(`MAKE-ARRAY: the displaced array is too small (offset ${off}, size ${n}, target size ${arrTotal(data)})`);
    if (arrEtype(data) !== et) lispError("MAKE-ARRAY: the element type must match the array it is displaced to");
  } else {
    if (!isVec(data) && !(data instanceof Str)) typeError("SIMPLE-VECTOR", data);
    if (arrTotal(data) < n) lispError("MAKE-ARRAY: the storage is too small for the dimensions");
  }
  return new MdArray(data, dims, off, et);
}, 2, 4);
const needMd = x => x instanceof MdArray ? x : typeError("ARRAY", x);
prim("%MD-ARRAY-P", x => bool(x instanceof MdArray), 1);
prim("%MD-DATA", x => needMd(x).data, 1);
prim("%MD-DIMS", x => needMd(x).dims, 1);
prim("%ARRAY-ETYPE", x => arrEtype(needArray(x)), 1);
prim("%ARRAY-TOTAL-SIZE", x => arrTotal(needArray(x)), 1);
prim("%ARRAY-DISPLACED-TO", a => a instanceof Advec ? a.disp : a instanceof MdArray ? (a.offset !== NIL ? a.data : NIL) : (needArray(a), NIL), 1);
prim("%ARRAY-DISPLACEMENT-OFFSET", a => a instanceof Advec && a.disp !== NIL ? a.off : a instanceof MdArray && a.offset !== NIL ? a.offset : (needArray(a), 0), 1);
prim("%ADVEC-FLAGS", a => a instanceof Advec ? flagsOf(a) : AVF_FIXED | AVF_NOFP, 1);
prim("%ROW-MAJOR-REF", (a, i) => rmRef(needArray(a), needIx(i)), 2);
prim("%ROW-MAJOR-SET", (a, i, v) => { rmSet(needArray(a), needIx(i), v); return v; }, 3);
prim("%ARRAY-BECOME", (a, n) => {
  if (!(a instanceof Advec && n instanceof Advec) && !(a instanceof MdArray && n instanceof MdArray)) lispError("ADJUST-ARRAY: cannot change the kind of array");
  return Object.assign(a, n);
}, 2);

// ---- weak objects ---------------------------------------------------------------------------------------------------------
const needWeak = x => x instanceof Weak ? x : typeError("WEAK-POINTER", x);
prim("%MAKE-WEAK", (mode, k, v) => {
  needIx(mode);
  if (mode < WKM_POINTER || mode > WKM_FINAL) lispError(`bad weak object mode ${mode}`);
  const w = new Weak(mode, k, v);
  if (mode === WKM_FINAL) finals.push(w);
  return w;
}, 3);
prim("%WEAKP", x => bool(x instanceof Weak), 1);
prim("%WEAK-MODE", w => needWeak(w).mode, 1);
prim("%WEAK-KEY", w => needWeak(w).key, 1);
prim("%WEAK-VALUE", w => needWeak(w).value, 1);
prim("%WEAK-SET-VALUE", (w, v) => { needWeak(w).check(); if (w.m !== WKM_BROKEN) w.set(w.key, v); return v; }, 2);
prim("%WEAK-BREAK", w => { needWeak(w); w.m = WKM_BROKEN; w.k = NIL; w.v = NIL; w.link = null; return NIL; }, 1);
prim("%FINALIZERS-PENDING", clear => { const was = Weak.fired; if (clear !== undefined && clear !== NIL) Weak.fired = false; return bool(was); }, 0, 1);
let finals = [];
/** look whether any finalizer's object has been collected (called now and then) */
export function pollFinalizers() { if (finals.length) { for (const w of finals) w.check(); finals = finals.filter(w => w.m === WKM_FINAL); } return Weak.fired; }

// ---- characters -----------------------------------------------------------------------------------------------------------
prim("CHAR-CODE", needChar, 1); prim("CHAR-INT", needChar, 1);
prim("CODE-CHAR", c => { c = needIx(c); return c < 0 || c > 0x10FFFF ? NIL : mkChar(c); }, 1);
prim("CHAR-UPCASE", c => mkChar(upcase(needChar(c))), 1);
prim("CHAR-DOWNCASE", c => mkChar(downcase(needChar(c))), 1);
const digit = c => c >= 48 && c <= 57;
function alpha(c) {
  if (c < 128) return (c >= 65 && c <= 90) || (c >= 97 && c <= 122);
  if (c === 0xD7 || c === 0xF7 || c < 0xC0) return false;
  if (upcase(c) !== c || downcase(c) !== c) return true;
  return !((c >= 0x2000 && c <= 0x2BFF) || (c >= 0x3000 && c <= 0x303F) || (c >= 0xFE10 && c <= 0xFE6F) || (c >= 0xFF00 && c <= 0xFF20) || (c >= 0x1F000 && c <= 0x1FAFF));
}
prim("ALPHA-CHAR-P", c => bool(alpha(needChar(c))), 1);
prim("ALPHANUMERICP", c => bool(digit(needChar(c)) || alpha(c.c)), 1);
prim("UPPER-CASE-P", c => bool(downcase(needChar(c)) !== c.c), 1);
prim("LOWER-CASE-P", c => bool(upcase(needChar(c)) !== c.c), 1);
prim("DIGIT-CHAR-P", (ch, radix) => {
  const c = needChar(ch), r = radix === undefined ? 10 : needIx(radix);
  const d = digit(c) ? c - 48 : (c >= 65 && c <= 90) ? c - 55 : (c >= 97 && c <= 122) ? c - 87 : 99;
  return d < r ? d : NIL;
}, 1, 2);
prim("DIGIT-CHAR", w => { w = needIx(w); return w < 0 || w > 35 ? NIL : mkChar(w < 10 ? 48 + w : 55 + w); }, 1, 2);

// ---- strings --------------------------------------------------------------------------------------------------------------
prim("STRING", strDesignator, 1);
function cmpStrings(a, b, ci) {
  if (!ci && a.s !== null && b.s !== null) return a.s === b.s ? 0 : a.s < b.s ? -1 : 1;
  const la = strLen(a), lb = strLen(b), n = Math.min(la, lb);
  for (let i = 0; i < n; i++) {
    let x = strRef(a, i), y = strRef(b, i);
    if (ci) { x = downcase(x); y = downcase(y); }
    if (x !== y) return x < y ? -1 : 1;
  }
  return la < lb ? -1 : la > lb ? 1 : 0;
}
prim("%STRING-COMPARE", (a, b, ci) => cmpStrings(strDesignator(a), strDesignator(b), ci !== NIL), 3);
const stringEq = (a, b) => bool(strEqual(strDesignator(a), strDesignator(b)));
prim("STRING=", stringEq, 2); prim("%STRING=", stringEq, 2);
function mapCase(s, f) {
  const n = strLen(s), codes = new Array(n);
  for (let i = 0; i < n; i++) codes[i] = f(strRef(s, i));
  return codesStr(codes);
}
prim("STRING-UPCASE", s => mapCase(strDesignator(s), upcase), 1);
prim("STRING-DOWNCASE", s => mapCase(strDesignator(s), downcase), 1);
primVA("%STRING-CONCAT", (st, b, n) => {
  const parts = [];
  let total = 0, wide = false;
  for (let i = 0; i < n; i++) { const s = strDesignator(st[b + i]); parts.push(s); total += strLen(s); if (s.d instanceof Uint32Array) wide = true; }
  if (!wide && total >= 4096) wide = parts.some(s => s.s !== null && /[^\x00-\xff]/.test(s.s));
  if (total > MAX_STR) lispError("Heap exhausted: cannot allocate " + Math.ceil(total / 8) + " words");
  if (!wide && total < 4096) { let text = ""; for (const s of parts) text += s.s !== null ? s.s : jsOf(s); return rawStr(text); }
  const d = wide ? new Uint32Array(total) : new Uint8Array(total);
  let at = 0;
  for (const s of parts) { const l = strLen(s); if (s.s === null) d.set(s.d, at); else for (let k = 0; k < l; k++) d[at + k] = s.s.charCodeAt(k); at += l; }
  return new Str(null, d);
}, 0);
const MAX_STR = 268435456;
const makeStr = (n, c) => { n = needIx(n); if (n < 0) lispError("MAKE-STRING: negative length"); if (n > MAX_STR) lispError("Heap exhausted: cannot allocate " + Math.ceil(n / 8) + " words"); return makeString(n, c instanceof Char ? c.c : 0); };
prim("MAKE-STRING", makeStr, 1, 2); prim("%MAKE-STRING", makeStr, 1, 2);
prim("%STRING-SEARCH", (nn, hh, start) => {
  const n = strDesignator(nn), h = strDesignator(hh), ln = strLen(n), lh = strLen(h);
  start = Math.max(0, needIx(start));
  if (ln === 0) return start <= lh ? start : NIL;
  if (n.s !== null && h.s !== null) { const i = start > lh ? -1 : h.s.indexOf(n.s, start); return i < 0 ? NIL : i; }
  outer: for (let i = start; i + ln <= lh; i++) { for (let k = 0; k < ln; k++) if (strRef(h, i + k) !== strRef(n, k)) continue outer; return i; }
  return NIL;
}, 3);
prim("%STRING-POSITION-CHAR", (str, ch, start) => {
  const s = needStr(str), c = needChar(ch), n = strLen(s);
  for (let i = Math.max(0, needIx(start)); i < n; i++) if (strRef(s, i) === c) return i;
  return NIL;
}, 3);

// ---- vectors and sequences --------------------------------------------------------------------------------------------------
prim("%LIST-TO-VECTOR", l => { if (listLength(l) < 0) typeError("PROPER-LIST", l); const v = []; for (; l instanceof Cons; l = l.d) v.push(l.a); return v; }, 1);
primVA("VECTOR", (st, b, n) => st.slice(b, b + n), 0);
prim("%MAKE-VECTOR", (n, x) => {
  n = needIx(n);
  if (n < 0 || n > 2 ** 32) lispError("MAKE-ARRAY: bad size");
  if (n > 5e7) lispError("Heap exhausted: a vector of " + n + " elements is too large here");
  if (n < 32768) return new Array(n).fill(x);
  const v = [];                                         // (grown by pushing, a big array stays a fast one)
  for (let i = 0; i < n; i++) v.push(x);
  return v;
}, 2);
prim("%VECTOR-TO-LIST", x => {
  let l = NIL;
  if (x instanceof Str) { for (let i = strLen(x) - 1; i >= 0; i--) l = new Cons(mkChar(strRef(x, i)), l); return l; }
  if (isVec(x)) { for (let i = x.length - 1; i >= 0; i--) l = new Cons(x[i], l); return l; }
  if (x instanceof Advec) { for (let i = x.fill - 1; i >= 0; i--) l = new Cons(rmRef(x, i), l); return l; }
  return x === NIL || x instanceof Cons ? x : typeError("SEQUENCE", x);
}, 1);
function strReverse(s) { const n = strLen(s), codes = new Array(n); for (let i = 0; i < n; i++) codes[i] = strRef(s, n - 1 - i); return codesStr(codes); }
function avCopy(x, s, e, rev) {
  if (avCharP(x)) { const str = substring(avToString(x), s, e); return rev ? strReverse(str) : str; }
  let v;
  if (isVec(x.data)) v = x.data.slice(s, e); else { v = []; for (let i = s; i < e; i++) v.push(rmRef(x, i)); }
  if (rev) v.reverse();
  return x.etype !== NIL ? typedVec(v, x.etype) : v;
}
prim("SUBSEQ", (x, start, end) => {
  const s = needIx(start);
  if (x === NIL || x instanceof Cons) {
    const len = listLength(x); if (len < 0) typeError("PROPER-LIST", x);
    const e = end !== undefined && end !== NIL ? needIx(end) : len;
    if (s < 0 || e > len || s > e) lispError(`SUBSEQ: bad bounds ${s} ${e}`);
    for (let i = 0; i < s; i++) x = x.d;
    let head = NIL, tail = NIL;
    for (let i = s; i < e; i++, x = x.d) { const c = new Cons(x.a, NIL); if (head === NIL) head = c; else tail.d = c; tail = c; }
    return head;
  }
  const len = x instanceof Str ? strLen(x) : isVec(x) ? x.length : x instanceof Advec ? x.fill : typeError("SEQUENCE", x);
  const e = end !== undefined && end !== NIL ? needIx(end) : len;
  if (s < 0 || e > len || s > e) lispError(`SUBSEQ: bad bounds ${s} ${e} for length ${len}`);
  return x instanceof Str ? substring(x, s, e) : isVec(x) ? x.slice(s, e) : avCopy(x, s, e, false);
}, 2, 3);
prim("LENGTH", x => {
  if (x === NIL) return 0;
  if (x instanceof Cons) { const n = listLength(x); return n < 0 ? typeError("PROPER-LIST", x) : n; }
  return x instanceof Str ? strLen(x) : isVec(x) ? x.length : x instanceof Advec ? x.fill : typeError("SEQUENCE", x);
}, 1);
const reverse = x => {
  if (x === NIL || x instanceof Cons) { let r = NIL; for (; x instanceof Cons; x = x.d) r = new Cons(x.a, r); return r; }
  return x instanceof Str ? strReverse(x) : isVec(x) ? x.slice().reverse() : x instanceof Advec ? avCopy(x, 0, x.fill, true) : typeError("SEQUENCE", x);
};
prim("REVERSE", reverse, 1);
prim("NREVERSE", x => {
  if (!(x instanceof Cons)) return reverse(x);
  let p = NIL; while (x instanceof Cons) { const n = x.d; x.d = p; p = x; x = n; }
  return p;
}, 1);

// ---- equality ---------------------------------------------------------------------------------------------------------------
export function eql(a, b) {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object") return false;
  if (a instanceof Flo) return b instanceof Flo && sameFloat(a.v, b.v);
  if (a instanceof Ratio) return b instanceof Ratio && a.n === b.n && a.d === b.d;
  if (a instanceof Cpx) return b instanceof Cpx && eql(a.re, b.re) && eql(a.im, b.im);
  return false;
}
function pathnameP(o) {
  if (!(o instanceof Struct)) return false;
  const type = o.s[0], name = type instanceof Cons ? type.a : type;
  if (!(name instanceof Sym) || !(name.name instanceof Str)) return false;
  const s = name.name.s;
  return s === "PATHNAME" || s === "LOGICAL-PATHNAME";
}
export function equal(a, b) {
  for (;;) {
    if (eql(a, b)) return true;
    a = simpleStr(a); b = simpleStr(b);
    if (a instanceof Cons) { if (!(b instanceof Cons) || !equal(a.a, b.a)) return false; a = a.d; b = b.d; continue; }
    if (a instanceof Str) return b instanceof Str && strEqual(a, b);
    if (a instanceof Advec && b instanceof Advec && a.etype === AE_BIT && b.etype === AE_BIT) {
      if (a.fill !== b.fill) return false;
      for (let i = 0; i < a.fill; i++) if (rmRef(a, i) !== rmRef(b, i)) return false;
      return true;
    }
    if (pathnameP(a) && pathnameP(b) && a.s[0] === b.s[0] && a.s.length === b.s.length) {
      for (let i = 1; i < a.s.length; i++) if (!equal(a.s[i], b.s[i])) return false;
      return true;
    }
    return false;
  }
}
const chEqi = (a, b) => a === b || downcase(a) === downcase(b);
export function equalp(a, b) {
  for (;;) {
    if (eql(a, b)) return true;
    a = simpleStr(a); b = simpleStr(b);
    const va = isVec(a), vb = isVec(b), aa = a instanceof Advec, ab = b instanceof Advec;
    if ((aa && (ab || vb)) || (ab && va)) {
      const n = aa ? a.fill : a.length;
      if (n !== (ab ? b.fill : b.length)) return false;
      for (let i = 0; i < n; i++) if (!equalp(aa ? rmRef(a, i) : a[i], ab ? rmRef(b, i) : b[i])) return false;
      return true;
    }
    if (isNumber(a)) return isNumber(b) && numEqual(a, b);
    if (a instanceof Char) return b instanceof Char && chEqi(a.c, b.c);
    if (a instanceof Cons) { if (!(b instanceof Cons) || !equalp(a.a, b.a)) return false; a = a.d; b = b.d; continue; }
    if (a instanceof Str) {
      if (!(b instanceof Str)) return false;
      const n = strLen(a);
      if (n !== strLen(b)) return false;
      for (let i = 0; i < n; i++) if (!chEqi(strRef(a, i), strRef(b, i))) return false;
      return true;
    }
    if (va && vb) { if (a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (!equalp(a[i], b[i])) return false; return true; }
    if (a instanceof MdArray && b instanceof MdArray) {
      if (!equal(a.dims, b.dims)) return false;
      if (a.offset !== NIL || b.offset !== NIL) { for (let i = 0, n = arrTotal(a); i < n; i++) if (!equalp(rmRef(a, i), rmRef(b, i))) return false; return true; }
      a = a.data; b = b.data; continue;
    }
    return false;
  }
}
prim("EQ", (a, b) => bool(a === b), 2);
prim("EQL", (a, b) => bool(eql(a, b)), 2);
prim("EQUAL", (a, b) => bool(equal(a, b)), 2);
prim("EQUALP", (a, b) => bool(equalp(a, b)), 2);

// ---- hashing: the low 44 bits of the C kernel's hashes -------------------------------------------------------------------------
const GL = 0x9B97F4A7C15 % P22, GH = Math.floor(0x9B97F4A7C15 / P22);
function golden(m) {                                    // m * 0x9E3779B97F4A7C15, for 0 <= m < 2^44
  const lo = m % P22, hi = (m - lo) / P22, l = lo * GL;
  return ((lo * GH + hi * GL + Math.floor(l / P22)) % P22) * P22 + l % P22;
}
const low44 = v => typeof v === "number" ? (v % P44 + P44) % P44 : Number(BigInt.asUintN(44, v));
function mul44(h, k) { return Number(BigInt.asUintN(44, BigInt(h) * k)); }
function hashInt(v) {
  if (isFix(v)) return golden(low44(v));
  let h = v < 0n ? 77 : 33, m = v < 0n ? -v : v;
  for (; m > 0n; m >>= 32n) h = (mul44(h, 1099511628211n) + Number(m & 0xffffffffn)) % P44;
  return h;
}
function hashNum(x) {
  if (x instanceof Ratio) return (hashInt(x.n) * 31 + hashInt(x.d)) % P44;
  if (x instanceof Cpx) return (part(x.re) * 131 + part(x.im)) % P44;
  return hashInt(x);
}
const part = r => r instanceof Flo ? (Number.isFinite(r.v) ? low44(typeof r.v === "number" && Number.isSafeInteger(Math.trunc(r.v)) ? Math.trunc(r.v) : BigInt(Math.trunc(r.v))) : 0) : isFix(r) ? low44(r) : hashNum(r);
const str44 = s => { const lo = strHash(s); return hashHi() * P22 + lo; };
const symHash = s => { const lo = strHash(s.name); return (hashHi() ^ (0x5bd1e995 >>> 22)) * P22 + (lo ^ (0x5bd1e995 & M22)); };
export function sxhash(o, depth) {
  if (typeof o === "number") return golden(low44(o));
  if (o instanceof Sym) return o.h >= 0 ? o.h : (o.h = symHash(o));
  if (o instanceof Cons) {
    if (depth <= 0) return 17;
    let h = 1, n = 0;
    while (o instanceof Cons && n < 8) { h = (h * 31 + sxhash(o.a, depth - 1)) % P44; o = o.d; n++; }
    if (!(o instanceof Cons) && o !== NIL) h = (h * 31 + sxhash(o, depth - 1)) % P44;
    return h;
  }
  if (o instanceof Str) return str44(o);
  if (o instanceof Char) return o.c * 31 + 7;
  if (typeof o === "bigint" || o instanceof Ratio || o instanceof Cpx) return hashNum(o);
  if (o instanceof Flo) return golden(Number(BigInt.asUintN(44, floatBits(o.v))));
  if (isVec(o)) return 0x1234 + o.length;
  if (o instanceof Special) return o.bits;
  return 99;
}
prim("SXHASH", x => sxhash(x, 4), 1);

// ---- kernels for biological sequences (src/prims_bio.c) ---------------------------------------------------------------------------
const NEG = -(1 << 28);
prim("%DP-ALIGN", (as, bs, tab, open, ext, mode, band) => {
  const A = needNarrow(as), B = needNarrow(bs), n = A.length, m = B.length, w = m + 1;
  open = needIx(open); ext = needIx(ext); mode = needIx(mode); band = needIx(band);
  if (!isVec(tab) || tab.length < 65536) lispError("DP-ALIGN: bad score table");
  if ((n + 1) * w > 2 ** 31) lispError("DP-ALIGN: sequences too long for a full matrix (use a band)");
  const sc = new Int32Array(65536);
  for (let i = 0; i < 65536; i++) sc[i] = typeof tab[i] === "number" ? tab[i] : -4;
  const tr = new Uint8Array((n + 1) * w), row = () => new Int32Array(w);
  let Mp = row(), Xp = row(), Yp = row(), Mc = row(), Xc = row(), Yc = row(), dlo = 0, dhi = 0;
  if (band >= 0) { dlo = (m > n ? 0 : m - n) - band; dhi = (m > n ? m - n : 0) + band; }
  for (let j = 0; j <= m; j++) {
    Mp[j] = NEG; Xp[j] = NEG; Yp[j] = NEG;
    if (mode === 0) { if (j === 0) Mp[0] = 0; else { Yp[j] = -(open + (j - 1) * ext); tr[j] = (j === 1 ? 3 : 2) << 4; } }
    else { Mp[j] = 0; tr[j] = 3; }
  }
  const MIN = -2147483648;
  let best = mode === 1 ? 0 : MIN, bi = 0, bj = 0, bs2 = 0;
  for (let i = 1; i <= n; i++) {
    Mc.fill(NEG); Xc.fill(NEG); Yc.fill(NEG);
    if (mode === 0) { Xc[0] = -(open + (i - 1) * ext); tr[i * w] = (i === 1 ? 3 : 1) << 2; } else { Mc[0] = 0; tr[i * w] = 3; }
    for (let j = 1; j <= m; j++) {
      if (band >= 0 && (j - i < dlo || j - i > dhi)) continue;
      const s = sc[(A[i - 1] << 8) | B[j - 1]];
      let bp = Mp[j - 1], bo = 0, mval, mfrom;
      if (Xp[j - 1] > bp) { bp = Xp[j - 1]; bo = 1; }
      if (Yp[j - 1] > bp) { bp = Yp[j - 1]; bo = 2; }
      if (mode === 1) { if (bp > 0) { mval = bp + s; mfrom = bo; } else { mval = s; mfrom = 3; } if (mval <= 0) { mval = 0; mfrom = 3; } }
      else { mval = bp <= NEG / 2 ? NEG : bp + s; mfrom = bo; }
      let xv = Mp[j] - open, xo = 0;
      if (Xp[j] - ext > xv) { xv = Xp[j] - ext; xo = 1; }
      if (Yp[j] - open > xv) { xv = Yp[j] - open; xo = 2; }
      if (xv < NEG) xv = NEG;
      let yv = Mc[j - 1] - open, yo = 0;
      if (Yc[j - 1] - ext > yv) { yv = Yc[j - 1] - ext; yo = 2; }
      if (Xc[j - 1] - open > yv) { yv = Xc[j - 1] - open; yo = 1; }
      if (yv < NEG) yv = NEG;
      Mc[j] = mval; Xc[j] = xv; Yc[j] = yv;
      tr[i * w + j] = mfrom | (xo << 2) | (yo << 4);
      if (mode === 1 && mval > best) { best = mval; bi = i; bj = j; bs2 = 0; }
    }
    if (mode === 2 && m > 0 && Mc[m] > best) { best = Mc[m]; bi = i; bj = m; bs2 = 0; }
    [Mp, Mc, Xp, Xc, Yp, Yc] = [Mc, Mp, Xc, Xp, Yc, Yp];
  }
  if (mode === 0) {
    best = Mp[m]; bs2 = 0; bi = n; bj = m;
    if (Xp[m] > best) { best = Xp[m]; bs2 = 1; }
    if (Yp[m] > best) { best = Yp[m]; bs2 = 2; }
  } else if (mode === 2) {
    for (let j = 0; j <= m; j++) if (Mp[j] > best) { best = Mp[j]; bi = n; bj = j; bs2 = 0; }
    if (n === 0 || best === MIN) { best = 0; bi = 0; bj = 0; bs2 = 0; }
  } else if (mode === 1 && best === 0) { bi = 0; bj = 0; }
  return cons(best, cons(bi, cons(bj, cons(bs2, cons(bytesStr(tr), NIL)))));
}, 7);
prim("%SUFFIX-ARRAY", str => {
  const s = needNarrow(str), n = s.length, sa = new Int32Array(n);
  let rank = Int32Array.from(s), tmp = new Int32Array(n);
  for (let i = 0; i < n; i++) sa[i] = i;
  for (let k = 1; n > 0; k *= 2) {
    const cmp = (i, j) => rank[i] !== rank[j] ? rank[i] - rank[j] : (i + k < n ? rank[i + k] : -1) - (j + k < n ? rank[j + k] : -1);
    sa.sort(cmp);
    tmp[sa[0]] = 0;
    for (let i = 1; i < n; i++) tmp[sa[i]] = tmp[sa[i - 1]] + (cmp(sa[i - 1], sa[i]) < 0 ? 1 : 0);
    [rank, tmp] = [tmp, rank];
    if (rank[sa[n - 1]] === n - 1 || k > n) break;
  }
  return Array.from(sa);
}, 1);
prim("%STRING-TRANSLATE", (str, from, to) => {
  const s = needNarrow(str), f = needNarrow(from), t = needNarrow(to), map = new Uint8Array(256);
  if (t.length < f.length) lispError("STRING-TRANSLATE: TO is shorter than FROM");
  for (let i = 0; i < 256; i++) map[i] = i;
  for (let i = f.length - 1; i >= 0; i--) map[f[i]] = t[i];
  return bytesStr(s.map(c => map[c]));
}, 3);
prim("%STRING-REVERSE", s => bytesStr(needNarrow(s).slice().reverse()), 1);
const charSet = set => { const r = new Uint8Array(256); for (const c of needNarrow(set)) r[c] = 1; return r; };
prim("%STRING-ALL-IN", (str, set) => { const s = needNarrow(str), r = charSet(set); for (let i = 0; i < s.length; i++) if (!r[s[i]]) return NIL; return T; }, 2);
prim("%COUNT-CHARS", (str, set, a, b) => {
  const s = needNarrow(str), r = charSet(set);
  a = needIx(a); b = needIx(b);
  if (a < 0 || b < a || b > s.length) lispError("COUNT-CHARS: bad range");
  let n = 0;
  for (let i = a; i < b; i++) n += r[s[i]];
  return n;
}, 4);
const BASES = new Int8Array(256).fill(-1);
"TUtuCcAaGg".split("").forEach((c, i) => { BASES[c.charCodeAt(0)] = i < 4 ? 0 : i < 6 ? 1 : i < 8 ? 2 : 3; });
const codon = (d, i) => { const a = BASES[d[i]], b = BASES[d[i + 1]], c = BASES[d[i + 2]]; return a < 0 || b < 0 || c < 0 ? -1 : a * 16 + b * 4 + c; };
prim("%TRANSLATE-CODONS", (str, frame, aminos, stop) => {
  const s = needNarrow(str), am = needNarrow(aminos);
  frame = needIx(frame);
  if (am.length !== 64 || frame < 0) lispError("TRANSLATE-CODONS: bad arguments");
  const count = s.length > frame + 2 ? Math.floor((s.length - frame) / 3) : 0, r = new Uint8Array(count);
  let len = 0;
  for (let k = 0; k < count; k++) { const ci = codon(s, frame + 3 * k), aa = ci < 0 ? 88 : am[ci]; if (stop !== NIL && aa === 42) break; r[len++] = aa; }
  return bytesStr(r.slice(0, len));
}, 4);
prim("%ORF-SCAN", (str, frame, aminos, starts, min) => {
  const s = needNarrow(str), am = needNarrow(aminos), st = needNarrow(starts);
  frame = needIx(frame); min = needIx(min);
  if (am.length !== 64 || st.length !== 64 || frame < 0) lispError("ORF-SCAN: bad arguments");
  const r = [];
  let open = -1;
  for (let i = frame; i + 3 <= s.length; i += 3) {
    const ci = codon(s, i);
    if (ci < 0) continue;
    if (open < 0 && st[ci] === 49) open = i;
    else if (open >= 0 && am[ci] === 42) { if (Math.floor((i - open) / 3) >= min) r.push(cons(open, i)); open = -1; }
  }
  let l = NIL; for (let i = r.length - 1; i >= 0; i--) l = cons(r[i], l);
  return l;
}, 5);
export { mkStr, UNSUPPLIED, chr, needFix };
