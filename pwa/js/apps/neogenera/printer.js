// The printer: src/printer.c.
import {
  NIL, UNBOUND, EOF_OBJ, UNSUPPLIED, Cons, Sym, Flo, Ratio, Cpx, Str, Char, Struct, Clo, Code, EvalFn, Prim, Pkg, Advec, MdArray, Special, Weak, AE_BIT,
  WKM_POINTER, WKM_FINAL, WKM_FIRED, WKM_BROKEN, isInt, needIx, lispError, hooks, jsOf, mkStr, chr, listLength, rawStr,
} from "./types.js";
import { T, Q, bool, isTrue, prim } from "./state.js";
import { iprint, formatDouble, needNum } from "./numbers.js";
import { avCharP, avToString, rmRef, isVec } from "./arrays.js";
import { P, findSymbol, status, currentPackage } from "./packages.js";
import { Stream, outStream, writeText, putc } from "./streams.js";

let out = "";                                           // the text of the print in progress
// the printer variables as they were when the outermost print started
let base = 10, radix = false, letterCase = 0, level = -1, length = -1, readably = false, arrays = true, circ = null, nextLabel = 0;

/** the readtable case: 0 :UPCASE, 1 :DOWNCASE, 2 :PRESERVE, 3 :INVERT */
function rtCase() { const rt = Q.readtable.value; return rt instanceof Struct && typeof rt.s[1] === "number" ? rt.s[1] : 0; }
const NUMERIC = /^[+-]?[0-9.ED+-]*$/, SPECIAL = /[\0- ()'";,`|\\:]|^#/;
function needsBars(s) {
  if (s === "" || s === ".") return true;
  if (NUMERIC.test(s) && /[0-9]/.test(s)) return true;
  const rc = rtCase();
  if ((rc === 0 && /[a-z]/.test(s)) || (rc === 1 && /[A-Z]/.test(s))) return true;
  return SPECIAL.test(s);
}
function cased(s) {
  const rc = rtCase();
  if (rc === 2 || (rc === 0 && letterCase === 0)) return s;
  const lower = x => x.replace(/[A-Z]+/g, y => y.toLowerCase()), upper = x => x.replace(/[a-z]+/g, y => y.toUpperCase());
  if (rc === 3) {
    const up = /[A-Z]/.test(s), low = /[a-z]/.test(s);
    return up === low ? s : up ? lower(s) : upper(s);
  }
  return s.replace(/[A-Za-z0-9]+/g, w => Array.from(w, (c, i) => {
    if (!(rc === 0 ? /[A-Z]/ : /[a-z]/).test(c)) return c;
    return letterCase === 0 || (letterCase === 2 && i === 0) ? c.toUpperCase() : c.toLowerCase();
  }).join(""));
}
const nameText = (s, escape) => escape && needsBars(s) ? "|" + s.replace(/[|\\]/g, "\\$&") + "|" : cased(s);
function symText(sym, escape, readable) {
  const name = jsOf(sym.name), pkg = sym.pkg;
  if (!escape) return cased(name);
  if (pkg === NIL && sym !== NIL) return "#:" + nameText(name, true);
  if (pkg === P.keyword) return ":" + nameText(name, true);
  if (!readable && findSymbol(name, currentPackage()) === sym) return nameText(name, true);
  findSymbol(name, pkg);
  const sep = status() === 2 ? ":" : "::";
  return (pkg === P.cl ? cased("CL") : nameText(pkg.name === NIL ? "NIL" : jsOf(pkg.name), true)) + sep + nameText(name, true);
}
const strText = (s, escape) => escape ? '"' + jsOf(s).replace(/["\\]/g, "\\$&") + '"' : jsOf(s);
const CHARS = { 10: "Newline", 9: "Tab", 13: "Return", 12: "Page", 127: "Rubout", 8: "Backspace", 0: "Nul", 27: "Escape" };
const charText = (c, escape) => !escape ? chr(c) : "#\\" + (CHARS[c] || (c < 32 || (c >= 128 && c < 160) ? "U" + c.toString(16).toUpperCase() : chr(c)));
const notReadable = () => lispError("The object cannot be printed readably (*PRINT-READABLY* is true)");

function rational(o) {
  const ratio = o instanceof Ratio;
  if (radix) out += base === 10 ? (ratio ? "#10r" : "") : base === 2 ? "#b" : base === 8 ? "#o" : base === 16 ? "#x" : `#${base}r`;
  out += numText(o, base);
  if (radix && base === 10 && !ratio) out += ".";
}
const numText = (o, r) => o instanceof Ratio ? iprint(o.n, r) + "/" + iprint(o.d, r) : iprint(o, r);

// *PRINT-CIRCLE*: a first pass finds what is met twice.  A label is 0 (met once), -1 (shared, not printed yet) or its number.
const composite = o => o instanceof Cons || isVec(o) || o instanceof MdArray || o instanceof Struct || (o instanceof Advec && !avCharP(o));
function scan(t, o) {
  for (;;) {
    if (!composite(o)) return;
    const l = t.get(o);
    if (l !== undefined) { if (l === 0) t.set(o, -1); return; }
    t.set(o, 0);
    if (o instanceof Cons) { scan(t, o.a); o = o.d; continue; }
    if (isVec(o)) for (const x of o) scan(t, x);
    else if (o instanceof Advec) for (let i = 0; i < o.fill; i++) scan(t, rmRef(o, i));
    else if (o instanceof Struct) for (let i = 1; i < o.s.length; i++) scan(t, o.s[i]);
    else if (o.offset === NIL && !(o.data instanceof Str)) scan(t, o.data);
    return;
  }
}
const shared = o => circ !== null && !!circ.get(o);
const unreadableArray = (kind, dims) => { out += `#<${kind}${dims.map(d => " " + d).join("")}>`; };

function md(a, dims, start, escape, readable, depth) {
  if (dims === NIL) { rec(rmRef(a, start), escape, readable, depth + 1); return start + 1; }
  out += "(";
  for (let i = 0; i < dims.a; i++) { if (i) out += " "; start = md(a, dims.d, start, escape, readable, depth + 1); }
  out += ")";
  return start;
}
function rec(o, escape, readable, depth) {
  if (depth > 2000) { out += "..."; return; }
  if (isInt(o)) { rational(o); return; }
  if (o instanceof Sym) { out += symText(o, escape, readable); return; }
  if (composite(o)) {
    const tooDeep = level >= 0 && depth >= level;
    if (circ !== null) {
      const l = circ.get(o);
      if (l > 0) { out += `#${l}#`; return; }
      if (l === -1 && !tooDeep) { circ.set(o, ++nextLabel); out += `#${nextLabel}=`; }
    }
    if (tooDeep) { out += "#"; return; }
  }
  if (o instanceof Cons) {
    if (o.d instanceof Cons && o.d.d === NIL && (o.a === Q.quote || o.a === Q.function) && !shared(o.d)) {
      out += o.a === Q.quote ? "'" : "#'"; rec(o.d.a, escape, readable, depth + 1); return;
    }
    out += "(";
    for (let n = 0; ;) {
      if (length >= 0 && n >= length) { out += "..."; break; }
      rec(o.a, escape, readable, depth + 1);
      n++; o = o.d;
      if (o === NIL) break;
      if (!(o instanceof Cons)) { out += " . "; rec(o, escape, readable, depth + 1); break; }
      if (shared(o)) { out += " . "; rec(o, escape, readable, depth); break; }
      out += " ";
      if (n > 100000) { out += "..."; break; }
    }
    out += ")";
  } else if (o instanceof Str) out += strText(o, escape);
  else if (o instanceof Char) out += charText(o.c, escape);
  else if (o instanceof Flo) out += formatDouble(o.v);
  else if (o instanceof Ratio) rational(o);
  else if (o instanceof Cpx) { out += "#C("; rec(o.re, true, false, 0); out += " "; rec(o.im, true, false, 0); out += ")"; }
  else if (isVec(o)) {
    if (!arrays && !readably) return unreadableArray("SIMPLE-VECTOR", [o.length]);
    out += "#(";
    for (let i = 0; i < o.length; i++) { if (i) out += " "; if (length >= 0 && i >= length) { out += "..."; break; } rec(o[i], escape, readable, depth + 1); }
    out += ")";
  } else if (o instanceof MdArray) {
    const dims = []; for (let d = o.dims; d instanceof Cons; d = d.d) dims.push(d.a);
    if (!arrays && !readably) return unreadableArray("ARRAY", dims);
    if (readably) {                                     // #nA cannot give a specialised array, or (0 3) dimensions
      const z = dims.indexOf(0);
      if (o.etype !== NIL || (z >= 0 && dims.length > 1 && dims.some(d => d !== 0))) notReadable();
    }
    out += `#${dims.length}A`; md(o, o.dims, 0, escape, readable, depth);
  } else if (o instanceof Advec) {
    if (avCharP(o)) { out += strText(avToString(o), escape); return; }
    const bits = o.etype === AE_BIT;
    if (!arrays && !readably) return unreadableArray(bits ? "BIT-VECTOR" : "VECTOR", [o.fill]);
    if (readably && !bits && o.etype !== NIL) notReadable();
    out += bits ? "#*" : "#(";
    for (let i = 0; i < o.fill; i++) {
      if (bits) { out += rmRef(o, i) ? "1" : "0"; continue; }
      if (i) out += " ";
      if (length >= 0 && i >= length) { out += "..."; break; }
      rec(rmRef(o, i), escape, readable, depth + 1);
    }
    if (!bits) out += ")";
  } else if (o instanceof Struct) struct(o, escape, readable, depth);
  else if (o instanceof Special) out += o === UNBOUND ? "#<UNBOUND>" : o === EOF_OBJ ? "#<EOF>" : o === UNSUPPLIED ? "#<UNSUPPLIED>" : "#<IMMEDIATE>";
  else if (o instanceof Weak) {
    const m = o.mode;
    if (m === WKM_BROKEN || m === WKM_FIRED) { out += "#<WEAK-POINTER broken>"; return; }
    out += m === WKM_FINAL ? "#<FINALIZER " : m === WKM_POINTER ? "#<WEAK-POINTER " : "#<WEAK-ENTRY ";
    rec(o.key, escape, readable, depth + 1); out += ">";
  } else {
    if (readably) notReadable();
    if (o instanceof Pkg) out += o.name === NIL ? "#<PACKAGE (deleted)>" : `#<PACKAGE ${jsOf(o.name)}>`;
    else if (o instanceof Stream) out += "#<STREAM>";
    else if (o instanceof Clo) named("COMPILED-FUNCTION", o.code.name, depth);
    else if (o instanceof EvalFn) named("FUNCTION", o.name, depth);
    else if (o instanceof Code) named("CODE", o.name, depth);
    else if (o instanceof Prim) named("PRIMITIVE", o.name, depth);
    else out += "#<OBJECT>";
  }
}
function named(kind, name, depth) { out += `#<${kind} `; rec(name, true, false, depth + 1); out += ">"; }
function struct(o, escape, readable, depth) {
  const hook = Q.printHook.fn;
  if (hook !== NIL && !(hook instanceof Cons)) {
    const r = hooks.call(hook, [o, bool(escape)]);
    if (r instanceof Str) { out += jsOf(r); return; }
  }
  const type = o.s[0];
  if (type instanceof Struct) { if (readably) notReadable(); out += "#<INSTANCE>"; return; }
  out += "#S(";
  rec(type instanceof Cons ? type.a : type, escape, readable, depth + 1);
  let slots = type instanceof Cons ? type.d : NIL;
  for (let i = 1; i < o.s.length; i++) {
    out += " ";
    if (slots instanceof Cons) { out += ":"; rec(slots.a, false, false, depth + 1); slots = slots.d; out += " "; }
    rec(o.s[i], escape, readable, depth + 1);
  }
  out += ")";
}
const limit = v => typeof v === "number" && v >= 0 ? v : -1;
function toText(o, escape, readable) {
  const saved = [out, base, radix, letterCase, level, length, readably, arrays, circ, nextLabel];
  try {
    out = "";
    readably = Q.printReadably.value !== NIL; arrays = Q.printArray.value !== NIL;
    if (readably) escape = true;
    const b = Q.printBase.value;
    base = typeof b === "number" && b >= 2 && b <= 36 ? b : 10; radix = Q.printRadix.value !== NIL;
    level = readably ? -1 : limit(Q.printLevel.value); length = readably ? -1 : limit(Q.printLength.value);
    const c = Q.printCase.value, cn = c instanceof Sym && c !== NIL ? jsOf(c.name) : "";
    letterCase = cn === "DOWNCASE" ? 1 : cn === "CAPITALIZE" ? 2 : 0;
    circ = null; nextLabel = 0;
    if (Q.printCircle.value !== NIL && composite(o)) { circ = new Map(); scan(circ, o); }
    rec(o, escape, readable, 0);
    return out;
  } finally { [out, base, radix, letterCase, level, length, readably, arrays, circ, nextLabel] = saved; }
}
/** *PRINT-PRETTY*: the layout that %PP-HOOK makes, or null to print flat */
function pretty(o, escape, stream) {
  if (Q.printPretty.value === NIL || (!(o instanceof Cons) && !isTrue(Q.ppDispatchOn))) return null;
  if (Q.printCircle.value !== NIL || Q.printLevel.value !== NIL) return null;
  const hook = Q.ppHook.fn;
  if (hook === NIL || hook instanceof Cons) return null;
  const r = hooks.call(hook, [o, bool(escape), stream]);
  return r instanceof Str ? jsOf(r) : null;
}
export function printToString(o, escape, readable) {
  if (!readable) { const p = pretty(o, escape, NIL); if (p !== null) return p; }
  return toText(o, escape, readable);
}
hooks.printToString = printToString;
export function printObj(stream, o, escape) { const p = pretty(o, escape, stream); writeText(stream, p !== null ? p : toText(o, escape, false)); }

const prin1 = (o, st) => { printObj(outStream(st), o, true); return o; }, princ = (o, st) => { printObj(outStream(st), o, false); return o; };
const print = (o, st) => { const s = outStream(st); putc(s, 10); printObj(s, o, true); putc(s, 32); return o; };
for (const pre of ["", "%C-"]) { prim(pre + "PRIN1", prin1, 1, 2); prim(pre + "PRINC", princ, 1, 2); prim(pre + "PRINT", print, 1, 2); }
prim("PRIN1-TO-STRING", o => mkStr(printToString(o, true, false)), 1);
prim("PRINC-TO-STRING", o => mkStr(printToString(o, false, false)), 1);
prim("%READABLE-TO-STRING", o => mkStr(printToString(o, true, true)), 1);
prim("%NUMBER-TO-STRING", (n, r) => {
  needNum(n); r = r === undefined ? 10 : needIx(r);
  return n instanceof Flo ? rawStr(formatDouble(n.v)) : n instanceof Cpx ? mkStr(printToString(n, true, true)) : rawStr(numText(n, r));
}, 1, 2);
export { T, listLength };
