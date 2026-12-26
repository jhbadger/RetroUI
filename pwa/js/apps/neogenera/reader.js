// The reader: src/reader.c.
import { NIL, UNBOUND, NOVALUE, EOF_OBJ, Cons, Sym, Str, Char, Struct, Flo, cons, list2, list3, listLength, nreverseList, lispError, typeError, hooks, mkChar, mkStr, mkSym, jsOf, chr, upcase, downcase, strRef, strLen } from "./types.js";
import { T, Q, M, prim, primMV, needStr, needIx, values2 } from "./state.js";
import { iparse, mkRatio, mkCpx } from "./numbers.js";
import { isVec } from "./arrays.js";
import { P, findSymbol, status, internName, findPackageNamed, currentPackage } from "./packages.js";
import { STD, getc, ungetc, peekc, inStream, eofOr, rereadable, strIn, Stream } from "./streams.js";

let qqDepth = 0, tokenEnd = -2, suppressDepth = 0, forced = false, labels = null, reading = NIL, uninterned = false, featureReading = 0, hashArg = -1, lastStart = 0;
const suppressing = () => suppressDepth > 0 || Q.readSuppress.value !== NIL;
const readError = msg => { STD.errorStream = reading; return lispError("READ error: " + msg); };
const eofError = msg => { STD.errorStream = reading; return lispError("End of file: " + msg); };

// ---- the readtable: a structure whose slots are the case, the macro functions, the terminating flags, the dispatch tables and the
// syntax overrides (NIL standard, T whitespace, 0 a constituent), the last four vectors indexed by character code below 128
const curRt = () => { const rt = Q.readtable.value; return rt instanceof Struct && rt.s.length >= 6 ? rt.s : null; };
function rtVec(slot, c) {
  const rt = curRt();
  if (rt === null || c < 0 || c >= 128) return NIL;
  const v = rt[slot];
  return isVec(v) && v.length >= 128 ? v[c] : NIL;
}
const rtCase = () => { const rt = curRt(); return rt !== null && typeof rt[1] === "number" ? rt[1] : 0; };
const builtinWs = c => c === 32 || (c >= 9 && c <= 13);
function isWs(c) { const syn = rtVec(5, c); return syn === T || (syn === NIL && builtinWs(c)); }
hooks.whitespace = isWs;
const standard = c => rtVec(5, c) === NIL;
const isTermChar = c => c === 40 || c === 41 || c === 39 || c === 34 || c === 59 || c === 96 || c === 44;
function isTerm(c) { return rtVec(2, c) !== NIL ? rtVec(3, c) !== NIL : isTermChar(c) && standard(c); }
const isDelim = c => c < 0 || isWs(c) || isTerm(c);

/** call a reader macro function; NOVALUE when it returned no values */
function callReader(fn, args) {
  const force = suppressDepth > 0 && Q.readSuppress.value === NIL;
  if (force) { Q.readSuppress.value = T; forced = true; }
  // the reader's own state belongs to the READ in progress; a macro may read something else entirely
  const r = hooks.call(fn, args), n = M.mvc;
  if (force) { Q.readSuppress.value = NIL; forced = false; }
  M.mvc = 1;
  return n === 0 ? NOVALUE : r;
}
function skipWs(s) {
  for (;;) {
    let c = getc(s);
    if (c < 0) return -1;
    if (isWs(c)) continue;
    if (c === 59 && standard(59) && rtVec(2, 59) === NIL) { while ((c = getc(s)) >= 0 && c !== 10); if (c < 0) return -1; continue; }
    ungetc(s, c);
    return c;
  }
}

// ---- numbers ---------------------------------------------------------------------------------------------------------------
const readBase = () => { const b = Q.readBase.value; return typeof b === "number" && b >= 2 && b <= 36 ? b : 10; };
function radixRational(tok, base) {
  const m = /^([+-]?[0-9A-Za-z]+)(?:\/([0-9A-Za-z]+))?$/.exec(tok);
  if (!m) return null;
  const n = iparse(m[1], base);
  if (n === null || m[2] === undefined) return n;
  const d = iparse(m[2], base);
  if (d === null) return null;
  return d === 0 ? readError("division by zero in a ratio") : mkRatio(n, d);
}
const INT = /^[+-]?[0-9]+$/, FLOAT = /^[+-]?(?:[0-9]*\.[0-9]+(?:[EDFSL][+-]?[0-9]+)?|[0-9]+\.?[EDFSL][+-]?[0-9]+)$/;
function parseNumber(tok) {
  const c = tok.charCodeAt(0), base = readBase();
  if (base !== 10) { const v = radixRational(tok, base); if (v !== null) return v; }
  if (!((c >= 48 && c <= 57) || c === 43 || c === 45 || c === 46)) return null;
  if (INT.test(tok)) return base !== 10 ? null : iparse(tok, 10);
  if (/^[+-]?[0-9]+\/[0-9]+$/.test(tok)) return base !== 10 ? null : radixRational(tok, 10);
  if (/^[+-]?[0-9]+\.$/.test(tok)) return iparse(tok.slice(0, -1), 10);
  return FLOAT.test(tok) && tok.length < 128 ? new Flo(parseFloat(tok.replace(/[DFSL]/, "e"))) : null;
}

// ---- tokens ----------------------------------------------------------------------------------------------------------------
function tokenSymbol(tok, colons) {
  if (uninterned) return colons.length ? readError("#: followed by a token with a package marker") : mkSym(mkStr(tok));
  if (!colons.length) return internName(tok, featureReading > 0 ? P.keyword : currentPackage());
  const first = colons[0], dbl = colons.length >= 2 && colons[1] === first + 1;
  if (colons.length > 2 || (colons.length === 2 && !dbl)) readError("too many colons in token");
  const name = tok.slice(first + (dbl ? 2 : 1));
  let pkg = P.keyword;
  if (first > 0) { const pn = tok.slice(0, first); pkg = findPackageNamed(pn); if (pkg === NIL) lispError("READ error: no package named " + pn); }
  if (dbl || pkg === P.keyword) return internName(name, pkg);
  const sym = findSymbol(name, pkg), st = status();
  if (st === 0 || (st === 1 && pkg !== P.cl)) lispError(`READ error: ${name} is not an external symbol of package ${jsOf(pkg.name)}`);
  return sym;
}
const cpLen = c => c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4;
const recase = (c, f) => { const d = f(c); return cpLen(d) === cpLen(c) ? d : c; };
/** a token starting with FIRST, which has been read; DOT is returned for a lone dot when DOT is given */
function readAtom(s, first, dot) {
  const mode = rtCase(), colons = [];
  let tok = "", mask = mode === 3 ? [] : null, escaped = false, c = first;
  const put = (ch, esc) => { if (!esc && mode < 2) ch = ch < 128 ? (mode === 0 ? (ch >= 97 && ch <= 122 ? ch - 32 : ch) : (ch >= 65 && ch <= 90 ? ch + 32 : ch)) : recase(ch, mode === 0 ? upcase : downcase); tok += chr(ch); if (mask) mask.push([ch, esc]); };
  for (;;) {
    if (c === 92) { const n = getc(s); if (n < 0) eofError("after a backslash"); put(n, true); escaped = true; }
    else if (c === 124) {
      escaped = true;
      for (;;) {
        let n = getc(s);
        if (n < 0) eofError("inside |...|");
        if (n === 124) break;
        if (n === 92) { n = getc(s); if (n < 0) eofError("inside |...|"); }
        put(n, true);
      }
    } else {
      if ((c === 8 || c === 127) && !suppressing()) readError("an invalid character (Backspace or Rubout) in a token");
      if (c === 58) { colons.push(tok.length); put(58, true); } else put(c, false);
    }
    c = getc(s);
    if (isDelim(c)) { ungetc(s, c); tokenEnd = c >= 0 && isWs(c) ? s.pos : -2; break; }
  }
  if (colons.length > 4) readError("too many colons");
  if (mask) {                                             // invert, if the unescaped letters all have one case
    let up = false, low = false;
    for (const [ch, esc] of mask) if (!esc) { if (downcase(ch) !== ch) up = true; else if (upcase(ch) !== ch) low = true; }
    if (up !== low) tok = mask.map(([ch, esc]) => chr(esc ? ch : recase(ch, up ? downcase : upcase))).join("");
  }
  if (!escaped && tok === ".") { if (!suppressing()) readError("a dot outside a list"); return NIL; }
  if (!escaped && /^\.\.+$/.test(tok) && !suppressing()) readError("a token of dots only");
  if (suppressing()) return NIL;
  if (!escaped && !colons.length && !uninterned) { const v = parseNumber(tok); if (v !== null) return v; }
  return tokenSymbol(tok, colons);
}

// ---- backquote ---------------------------------------------------------------------------------------------------------------
const isForm = (x, head) => x instanceof Cons && x.a === head && x.d instanceof Cons && x.d.d === NIL;
function expandInner(e) {
  if (!(e instanceof Cons)) return e;
  if (isForm(e, Q.quasiquote)) return bq(expandInner(e.d.a), 1);
  if (e.a === Q.quote) return e;
  let head = NIL, tail = NIL, l = e;
  for (; l instanceof Cons; l = l.d) { const c = cons(expandInner(l.a), NIL); if (head === NIL) head = c; else tail.d = c; tail = c; }
  if (l !== NIL) tail.d = l;
  return head;
}
function bqList(x, depth) {
  let segs = NIL, cur = NIL, l = x;
  while (l instanceof Cons) {
    if (isForm(l, Q.unquote) || isForm(l, Q.quasiquote)) break;
    const e = l.a, splice = isForm(e, Q.unquoteSplicing);
    if (splice && depth === 1) {
      if (cur !== NIL) { segs = cons(cons(Q.list, nreverseList(cur)), segs); cur = NIL; }
      segs = cons(expandInner(e.d.a), segs);
    } else cur = cons(splice ? list3(Q.list, list2(Q.quote, Q.unquoteSplicing), bq(e.d.a, depth - 1)) : bq(e, depth), cur);
    l = l.d;
  }
  if (cur !== NIL) segs = cons(cons(Q.list, nreverseList(cur)), segs);
  if (l !== NIL) segs = cons(bq(l, depth), segs);
  segs = nreverseList(segs);
  return segs === NIL ? NIL : segs.d === NIL ? segs.a : cons(Q.append, segs);
}
const variable = x => x instanceof Sym && x !== NIL && x !== T && x.pkg !== P.keyword;
function bq(x, depth) {
  if (!(x instanceof Cons)) {
    if (variable(x)) return list2(Q.quote, x);
    if (isVec(x)) { let l = NIL; for (let i = x.length - 1; i >= 0; i--) l = cons(x[i], l); return list2(Q.listToVector, bq(l, depth)); }
    return x;
  }
  if (isForm(x, Q.unquote)) return depth === 1 ? expandInner(x.d.a) : list3(Q.list, list2(Q.quote, Q.unquote), bq(x.d.a, depth - 1));
  if (isForm(x, Q.quasiquote)) return list3(Q.list, list2(Q.quote, Q.quasiquote), bq(x.d.a, depth + 1));
  if (isForm(x, Q.unquoteSplicing)) {
    if (depth === 1) readError(",@ not in a list");
    return list3(Q.list, list2(Q.quote, Q.unquoteSplicing), bq(x.d.a, depth - 1));
  }
  const r = bqList(x, depth);
  if (r instanceof Cons && r.a === Q.list) {              // a list of constants is a constant
    for (let l = r.d; l !== NIL; l = l.d) if (l.a instanceof Cons ? l.a.a !== Q.quote : variable(l.a)) return r;
    return list2(Q.quote, x);
  }
  return r;
}

// ---- the syntaxes ---------------------------------------------------------------------------------------------------------------
function featureTest(f) {
  if (f instanceof Sym) { for (let l = Q.features.value; l instanceof Cons; l = l.d) if (l.a === f) return true; return false; }
  if (f instanceof Cons && f.a instanceof Sym) {
    const n = jsOf(f.a.name);
    if (n === "NOT") return !featureTest(f.d.a);
    if (n === "AND") { for (let l = f.d; l instanceof Cons; l = l.d) if (!featureTest(l.a)) return false; return true; }
    if (n === "OR") { for (let l = f.d; l instanceof Cons; l = l.d) if (featureTest(l.a)) return true; return false; }
  }
  return readError("bad feature expression");
}
function readList(s, close) {
  let head = NIL, tail = NIL;
  const add = x => { const c = cons(x, NIL); if (head === NIL) head = c; else tail.d = c; tail = c; };
  for (;;) {
    const c = skipWs(s);
    if (c < 0) eofError("inside a list");
    if (c === close) { getc(s); return head; }
    if (c === 41 && standard(41) && rtVec(2, 41) === NIL) readError("mismatched close parenthesis");
    if (c === 46 && rtVec(2, 46) === NIL) {
      getc(s);
      if (isDelim(peekc(s))) {
        if (head === NIL) readError("nothing before dot");
        const last = rd(s);
        if (skipWs(s) !== close) readError("expected ) after dotted tail");
        getc(s);
        tail.d = last;
        return head;
      }
      add(readAtom(s, 46));
      continue;
    }
    const x = rd1(s);
    if (x !== NOVALUE) add(x);
  }
}
const NAMES = { SPACE: 32, NEWLINE: 10, TAB: 9, RETURN: 13, LINEFEED: 10, PAGE: 12, RUBOUT: 127, BACKSPACE: 8, NUL: 0, NULL: 0, ESCAPE: 27, BELL: 7 };
function readChar(s) {
  const c = getc(s);
  if (c < 0) eofError("after #\\");
  let text = chr(c), count = 1;
  for (;;) { const n = getc(s); if (isDelim(n)) { ungetc(s, n); break; } text += chr(n); count++; }
  if (count === 1) return mkChar(c);
  if (suppressing()) return NIL;
  const up = text.replace(/[a-z]/g, x => x.toUpperCase());
  if (Object.hasOwn(NAMES, up)) return mkChar(NAMES[up]);
  if (up[0] === "U" || up[0] === "X") return mkChar(parseInt(up.slice(1), 16) || 0);
  return lispError("READ error: unknown character name #\\" + text);
}
function patch(x, placeholder, value, seen) {
  while (x instanceof Cons || isVec(x)) {
    if (seen.has(x)) return;
    seen.add(x);
    if (isVec(x)) { for (let i = 0; i < x.length; i++) if (x[i] === placeholder) x[i] = value; else patch(x[i], placeholder, value, seen); return; }
    if (x.a === placeholder) x.a = value; else patch(x.a, placeholder, value, seen);
    if (x.d === placeholder) { x.d = value; return; }
    x = x.d;
  }
}
function readHash(s) {
  let c = getc(s), arg = -1;
  if (c < 0) eofError("after #");
  while (c >= 48 && c <= 57) { arg = Math.min(100000000, (arg < 0 ? 0 : arg) * 10 + c - 48); c = getc(s); }
  hashArg = arg;
  if (c === 61 || c === 35) {
    if (suppressing()) { if (c === 61) rd(s); return NIL; }
    if (arg < 0) readError("#= and ## need a number");
    const had = labels.get(arg);
    if (c === 35) return !had ? readError("## refers to a label that is not defined") : had.value === UNBOUND ? had.placeholder : had.value;
    if (had) readError("#= defines a label twice");
    const cell = { placeholder: cons(NIL, NIL), value: UNBOUND };
    labels.set(arg, cell);
    const v = rd(s);
    if (v === cell.placeholder) readError("#n= #n# refers only to itself");
    cell.value = v;
    patch(v, cell.placeholder, v, new Set());
    return v;
  }
  const table = rtVec(4, 35);
  if (isVec(table) && table.length >= 128 && c >= 0 && c < 128) {
    const fn = table[c >= 97 && c <= 122 ? c - 32 : c];
    if (fn !== NIL) return callReader(fn, [s, mkChar(c), arg < 0 ? NIL : arg]);
  }
  return hashBuiltin(s, c);
}
function hashBuiltin(s, c) {
  switch (c >= 65 && c <= 90 ? c + 32 : c) {
    case 39: { const f = rd(s); return suppressing() ? NIL : list2(Q.function, f); }
    case 40: {
      const count = hashArg;
      let l = readList(s, 41);
      if (suppressing()) return NIL;
      for (let t = l; t !== NIL; t = t.d) if (!(t instanceof Cons)) readError("a dot is not allowed in #( )");
      const v = [];
      for (; l instanceof Cons; l = l.d) v.push(l.a);
      if (count >= 0) {
        if (v.length > count) readError("#n( ) has more elements than n");
        if (!v.length && count > 0) readError("#n( ) with n > 0 needs an element");
        const last = v[v.length - 1];
        while (v.length < count) v.push(last);
      }
      return v;
    }
    case 92: return readChar(s);
    case 58: {
      const first = getc(s);
      if (first < 0) eofError("after #:");
      if (isDelim(first)) return mkSym(mkStr(""));
      uninterned = true;
      const sym = readAtom(s, first);
      uninterned = false;
      return suppressing() ? NIL : sym;
    }
    case 124: {
      for (let depth = 1, prev = 0; depth > 0;) {
        const n = getc(s);
        if (n < 0) eofError("inside a #| comment");
        if (prev === 124 && n === 35) { depth--; prev = 0; } else if (prev === 35 && n === 124) { depth++; prev = 0; } else prev = n;
      }
      return NOVALUE;
    }
    case 43: case 45: {
      featureReading++;
      const feat = rd(s);
      featureReading--;
      let ok = !suppressing() && featureTest(feat);
      if (c === 45 && !suppressing()) ok = !ok;
      if (ok) return rd(s);
      suppressDepth++; rd(s); suppressDepth--;
      return NOVALUE;
    }
    case 114: case 120: case 98: case 111: {
      const k = c | 32, base = k === 120 ? 16 : k === 98 ? 2 : k === 111 ? 8 : hashArg;
      if (k === 114 && !suppressing() && (hashArg < 2 || hashArg > 36)) readError("#r needs a radix from 2 to 36");
      let text = "";
      for (;;) { const n = getc(s); if (isDelim(n)) { ungetc(s, n); break; } text += chr(n); }
      if (suppressing()) return NIL;
      const v = radixRational(text, base);
      return v === null ? readError("bad radix number") : v;
    }
    case 46: {
      if (suppressing()) { rd(s); return NIL; }
      if (Q.readEval.value === NIL) readError("#. disabled");
      return hooks.eval(rd(s));
    }
    case 99: {
      const p = rd(s);
      if (suppressing()) return NIL;
      if (!(p instanceof Cons) || !(p.d instanceof Cons) || p.d.d !== NIL) readError("#C needs a list of two real numbers");
      return mkCpx(p.a, p.d.a);
    }
    case 60: return readError("unreadable object #<");
    default: return suppressing() ? NIL : lispError("READ error: unknown # dispatch character " + (c < 0 ? "" : chr(c)));
  }
}
function rd1(s) {
  if (skipWs(s) < 0) eofError("in the middle of an object");
  const c = getc(s), fn = rtVec(2, c);
  if (fn !== NIL) return callReader(fn, [s, mkChar(c)]);
  return standard(c) ? builtin(s, c) : readAtom(s, c);
}
function rd(s) { for (;;) { const x = rd1(s); if (x !== NOVALUE) return x; } }
function builtin(s, c) {
  switch (c) {
    case 40: { const l = readList(s, 41); return suppressing() ? NIL : l; }
    case 41: return readError("unmatched close parenthesis");
    case 39: return list2(Q.quote, rd(s));
    case 96: { qqDepth++; const x = rd(s); qqDepth--; return qqDepth > 0 ? list2(Q.quasiquote, x) : bq(x, 1); }
    case 44:
      if (qqDepth === 0) readError("comma not inside backquote");
      if (peekc(s) === 64) { getc(s); return list2(Q.unquoteSplicing, rd(s)); }
      return list2(Q.unquote, rd(s));
    case 34: {
      let text = "";
      for (;;) {
        let n = getc(s);
        if (n < 0) eofError("inside a string");
        if (n === 34) return mkStr(text);
        if (n === 92) { n = getc(s); if (n < 0) eofError("inside a string"); }
        text += chr(n);
      }
    }
    case 35: return readHash(s);
    default: return readAtom(s, c);
  }
}
/** the next object of the stream, or EOF_OBJ at its end: a READ of its own */
export function readForm(s) {
  reading = s; uninterned = false; qqDepth = 0; labels = new Map(); suppressDepth = 0; featureReading = 0;
  if (forced) { Q.readSuppress.value = NIL; forced = false; }
  for (;;) {
    if (skipWs(s) < 0) return EOF_OBJ;
    lastStart = s.pos; tokenEnd = -2;
    const x = rd1(s);
    if (x === NOVALUE) continue;
    if (tokenEnd >= 0 && tokenEnd === s.pos) { const w = getc(s); if (!isWs(w)) ungetc(s, w); }
    return x;
  }
}
function readRecursive(s) { reading = s; return skipWs(s) < 0 ? EOF_OBJ : rd(s); }

const read = (st, errorp, value, recursive) => rereadable(() => {
  const s = inStream(st), r = recursive !== undefined && recursive !== NIL ? readRecursive(s) : readForm(s);
  return r === EOF_OBJ ? eofOr(s, errorp, value, "End of file while reading") : r;
});
prim("READ", read, 0, 4); prim("%C-READ", read, 0, 4);
primMV("%READ-FROM-STRING", (str, start) => { const s = strIn(needStr(str)); s.pos = needIx(start); const r = readForm(s); return values2(r, s.pos); }, 2);
const oneOrNone = x => { if (x === NOVALUE) { M.mvc = 0; return NIL; } M.mvc = 1; return x; };
const needChar = c => c instanceof Char ? c.c : typeError("CHARACTER", c), needStream = s => s instanceof Stream ? s : typeError("STREAM", s);
if (labels === null) labels = new Map();
primMV("%READ-STANDARD-MACRO", (s, ch) => { const c = needChar(ch); needStream(s); return rereadable(() => oneOrNone(c === 35 ? readHash(s) : builtin(s, c))); }, 2);
primMV("%READ-STANDARD-DISPATCH", (s, ch, arg) => { const c = needChar(ch); needStream(s); return rereadable(() => { hashArg = typeof arg === "number" ? arg : -1; return oneOrNone(hashBuiltin(s, c)); }); }, 3);
prim("%READ-DELIMITED-LIST", (ch, s) => { const c = needChar(ch); needStream(s); return rereadable(() => readList(s, c)); }, 2);
prim("%BQ-EXPAND", x => bq(x, 1), 1);
prim("%LAST-READ-START", () => lastStart, 0);
export { strRef, strLen, Str, listLength };
