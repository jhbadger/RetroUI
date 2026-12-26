// The rest of the core primitives: lists, symbols, functions, structures, the system (src/prims_core.c) and numbers (src/prims_num.c).
import {
  NIL, UNBOUND, UNSUPPLIED, Cons, Sym, Flo, Ratio, Cpx, Str, Struct, Clo, Code, EvalFn, Prim, Pkg, Advec, Char, SF_SPECIAL, SF_CONSTANT, MAXI,
  cons, list1, list2, list3, listOf, toArray, car, cdr, listLength, mkStr, mkSym, chr, jsOf, strLen, strRef, substring, isFix, isInt, needFix, needIx, hooks, lispError, typeError, Weak,
} from "./types.js";
import { T, Q, MV, M, bool, values2, prim, primMV, primVA, needSym, needStr } from "./state.js";
import * as N from "./numbers.js";
import { eql, equal, avCharP } from "./arrays.js";
import { P, symLockCheck } from "./packages.js";
import { call, nameOf, opArgs, OPS } from "./vm.js";

const isVec = Array.isArray;
// ---- lists --------------------------------------------------------------------------------------------------------------------------
prim("CONS", cons, 2); prim("CAR", car, 1); prim("CDR", cdr, 1); prim("FIRST", car, 1); prim("REST", cdr, 1);
const needCons = x => x instanceof Cons ? x : typeError("CONS", x);
prim("RPLACA", (c, x) => { needCons(c).a = x; return c; }, 2); prim("RPLACD", (c, x) => { needCons(c).d = x; return c; }, 2);
prim("CAAR", x => car(car(x)), 1); prim("CDAR", x => cdr(car(x)), 1); prim("CDDR", x => cdr(cdr(x)), 1); prim("CDDDR", x => cdr(cdr(cdr(x))), 1);
for (const n of ["CADR", "SECOND"]) prim(n, x => car(cdr(x)), 1);
for (const n of ["CADDR", "THIRD"]) prim(n, x => car(cdr(cdr(x))), 1);
prim("CADDDR", x => car(cdr(cdr(cdr(x)))), 1); prim("CDDDDR", x => cdr(cdr(cdr(cdr(x)))), 1);
primVA("LIST", (S, at, n) => { let l = NIL; for (let i = at + n - 1; i >= at; i--) l = new Cons(S[i], l); return l; }, 0);
primVA("LIST*", (S, at, n) => { let l = S[at + n - 1]; for (let i = at + n - 2; i >= at; i--) l = new Cons(S[i], l); return l; }, 1);
primVA("APPEND", (S, at, n) => {
  if (n === 0) return NIL;
  let result = S[at + n - 1];
  for (let i = at + n - 2; i >= at; i--) {
    let l = S[i];
    if (l === NIL) continue;
    const head = new Cons(NIL, NIL);
    let tail = head;
    for (; l instanceof Cons; l = l.d) tail = tail.d = new Cons(l.a, NIL);
    if (l !== NIL) typeError("LIST", S[i]);
    tail.d = result; result = head.d;
  }
  return result;
}, 0);
primVA("NCONC", (S, at, n) => {
  let result = NIL, tail = null;
  for (let i = 0; i < n; i++) {
    const l = S[at + i];
    if (l === NIL) continue;
    if (tail === null) result = l; else tail.d = l;
    if (i === n - 1 || !(l instanceof Cons)) break;
    for (tail = l; tail.d instanceof Cons;) tail = tail.d;
  }
  return result;
}, 0);
const nthcdr = (n, l) => { n = needIx(n); while (n-- > 0 && l instanceof Cons) l = l.d; return l; };
prim("NTH", (n, l) => car(nthcdr(n, l)), 2); prim("NTHCDR", nthcdr, 2);
prim("LAST", (l, n) => {
  n = n === undefined ? 1 : needIx(n);
  if (n < 0) typeError("(INTEGER 0 *)", n);
  let len = 0;
  for (let slow = l, fast = l; fast instanceof Cons; len++) { fast = fast.d; if (len & 1) { slow = slow.d; if (slow === fast && fast instanceof Cons) typeError("LIST", l); } }
  for (let i = len - n; i > 0; i--) l = l.d;
  return l;
}, 1, 2);
function copyList(l, tree) {
  if (!(l instanceof Cons)) return tree ? l : NIL;
  const head = new Cons(NIL, NIL);
  let tail = head;
  for (; l instanceof Cons; l = l.d) tail = tail.d = new Cons(tree && l.a instanceof Cons ? copyList(l.a, true) : l.a, NIL);
  tail.d = l;
  return head.d;
}
prim("COPY-LIST", l => copyList(l, false), 1); prim("COPY-TREE", l => copyList(l, true), 1);
prim("MEMQ", (x, l) => { for (; l instanceof Cons; l = l.d) if (l.a === x) return l; return NIL; }, 2);
prim("MEMQL", (x, l) => { for (; l instanceof Cons; l = l.d) if (eql(l.a, x)) return l; return NIL; }, 2);
prim("%MEMBER-EQUAL", (x, l) => { for (; l instanceof Cons; l = l.d) if (equal(l.a, x)) return l; return NIL; }, 2);
prim("ASSQ", (x, l) => { for (; l instanceof Cons; l = l.d) if (l.a instanceof Cons && l.a.a === x) return l.a; return NIL; }, 2);
prim("ASSQL", (x, l) => { for (; l instanceof Cons; l = l.d) if (l.a instanceof Cons && eql(l.a.a, x)) return l.a; return NIL; }, 2);
prim("%ASSOC-EQUAL", (x, l) => { for (; l instanceof Cons; l = l.d) if (l.a instanceof Cons && equal(l.a.a, x)) return l.a; return NIL; }, 2);
prim("%GETF-KEY", (p, key) => { for (; p instanceof Cons && p.d instanceof Cons; p = p.d.d) if (p.a === key) return p.d.a; return UNSUPPLIED; }, 2);
prim("%UNSUPPLIED", () => UNSUPPLIED, 0); prim("%UNSUPPLIED-P", x => bool(x === UNSUPPLIED), 1); prim("IDENTITY", x => x, 1);

const is = (name, f) => prim(name, x => f(x) ? T : NIL, 1);
is("NULL", x => x === NIL); is("NOT", x => x === NIL); is("ATOM", x => !(x instanceof Cons)); is("CONSP", x => x instanceof Cons); is("LISTP", x => x instanceof Cons || x === NIL);
is("SYMBOLP", x => x instanceof Sym); is("STRINGP", x => x instanceof Str || (x instanceof Advec && avCharP(x))); is("CHARACTERP", x => x instanceof Char);
is("VECTORP", x => isVec(x) || x instanceof Str || x instanceof Advec); is("SIMPLE-VECTOR-P", isVec); is("PACKAGEP", x => x instanceof Pkg); is("STRUCTP", x => x instanceof Struct);
is("COMPILED-FUNCTION-P", x => x instanceof Clo); is("%CODEP", x => x instanceof Code);
is("FUNCTIONP", x => {
  if (x instanceof Struct) { const h = Q.funcallableP.fn; return h !== NIL && !(h instanceof Cons) && call(h, [x]) !== NIL; }
  return x instanceof Clo || x instanceof Prim || x instanceof EvalFn;
});

// ---- symbols ----------------------------------------------------------------------------------------------------------------------------
prim("SYMBOL-NAME", s => needSym(s).name, 1);
prim("SYMBOL-VALUE", s => needSym(s).value === UNBOUND ? lispError(`The variable ${jsOf(s.name)} is unbound`) : s.value, 1);
prim("SET", (s, v) => { if (needSym(s).flags & SF_CONSTANT) lispError(`Cannot assign to the constant ${jsOf(s.name)}`); return s.value = v; }, 2);
prim("SYMBOL-FUNCTION", s => { const f = needSym(s).fn; return f === NIL ? lispError(`The function ${jsOf(s.name)} is undefined`) : f instanceof Cons ? f.d : f; }, 1);
prim("%SET-SYMBOL-FUNCTION", (s, f) => { symLockCheck(needSym(s), "define a function on"); return s.fn = f; }, 2);
for (const n of ["MACRO-FUNCTION", "%MACRO-FUNCTION"]) prim(n, s => s instanceof Sym && s.fn instanceof Cons && s.fn.a === Q.macroMarker ? s.fn.d : NIL, 1, 2);
prim("%SET-MACRO-FUNCTION", (s, f) => { symLockCheck(needSym(s), "define a macro on"); s.fn = cons(Q.macroMarker, f); return f; }, 2);
const SPECIALS = new Set([1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 34, 26, 27, 28, 25, 35]);
is("SPECIAL-OPERATOR-P", s => s instanceof Sym && SPECIALS.has(s.flags >> 8));
prim("SYMBOL-PLIST", s => needSym(s).plist, 1); prim("%SET-SYMBOL-PLIST", (s, l) => needSym(s).plist = l, 2); prim("SYMBOL-PACKAGE", s => needSym(s).pkg, 1);
function plistGet(l, key, value) { for (; l instanceof Cons && l.d instanceof Cons; l = l.d.d) if (l.a === key) return l.d.a; return value; }
prim("GET", (s, key, value) => plistGet(needSym(s).plist, key, value === undefined ? NIL : value), 2, 3);
prim("%PUT", (s, key, v) => {
  for (let l = needSym(s).plist; l instanceof Cons && l.d instanceof Cons; l = l.d.d) if (l.a === key) return l.d.a = v;
  s.plist = cons(key, cons(v, s.plist));
  return v;
}, 3);
is("BOUNDP", s => needSym(s).value !== UNBOUND); is("FBOUNDP", s => needSym(s).fn !== NIL);
prim("MAKUNBOUND", s => { symLockCheck(needSym(s), "remove the value of"); s.value = UNBOUND; return s; }, 1);
prim("FMAKUNBOUND", s => { symLockCheck(needSym(s), "remove the function definition of"); s.fn = NIL; return s; }, 1);
prim("MAKE-SYMBOL", s => { s = needStr(s); return mkSym(substring(s, 0, strLen(s))); }, 1);
is("KEYWORDP", s => s instanceof Sym && s.pkg === P.keyword);
prim("%PROCLAIM-SPECIAL", s => { if (!(needSym(s).flags & SF_SPECIAL)) symLockCheck(s, "proclaim as special"); s.flags |= SF_SPECIAL; return s; }, 1);
prim("%PROCLAIM-CONSTANT", s => { if (!(needSym(s).flags & SF_CONSTANT)) symLockCheck(s, "define as a constant"); s.flags |= SF_SPECIAL | SF_CONSTANT; return s; }, 1);
is("%SPECIAL-P", s => s instanceof Sym && (s.flags & SF_SPECIAL) !== 0); is("%CONSTANT-P", s => s instanceof Sym && (s.flags & SF_CONSTANT) !== 0);

// ---- functions and structures ---------------------------------------------------------------------------------------------------------------
prim("%MAKE-CODE", (name, nreq, nopt, rest, instrs, consts, arglist) => {
  if (listLength(instrs) < 0) typeError("LIST", instrs);
  return new Code(name, needIx(nreq), needIx(nopt), rest !== NIL, Int32Array.from(toArray(instrs), needIx), consts, arglist);
}, 7);
prim("%CODE-PARTS", c => {
  if (c instanceof Clo) c = c.code;
  if (!(c instanceof Code)) typeError("CODE", c);
  return listOf([c.name, c.nreq, c.nopt, bool(c.rest), listOf(c.ip), c.consts, c.arglist]);
}, 1);
prim("%CODE-CLOSURE", (c, free) => c instanceof Code ? new Clo(c, toArray(free)) : typeError("CODE", c), 2);
prim("%FUNCTION-NAME", f => f instanceof EvalFn || f instanceof Prim ? f.name : f instanceof Clo ? f.code.name : NIL, 1);
prim("%SET-FUNCTION-NAME", (f, name) => { if (f instanceof EvalFn) f.name = name; else if (f instanceof Clo) f.code.name = name; return f; }, 2);
prim("%FUNCTION-LAMBDA-EXPRESSION", f => f instanceof EvalFn ? cons(f.lambda, f.body) : NIL, 1);
primVA("%MAKE-STRUCT", (S, at, n) => new Struct(S.slice(at, at + n)), 1);
const slotIx = (s, i) => {
  if (!(s instanceof Struct)) typeError("STRUCTURE", s);
  i = needIx(i);
  return i < 0 || i >= s.s.length ? lispError("structure index out of range") : i;
};
prim("%STRUCT-REF", (s, i) => s.s !== undefined && s instanceof Struct && typeof i === "number" && i >= 0 && i < s.s.length ? s.s[i] : s.s[slotIx(s, i)], 2);
prim("%STRUCT-SET", (s, i, v) => s.s[slotIx(s, i)] = v, 3);
prim("%STRUCT-TYPE", s => s instanceof Struct ? s.s[0] : NIL, 1);
function structTypep(o, name) {
  if (!(o instanceof Struct)) return false;
  const d = o.s[0];
  let n = d instanceof Cons ? d.a : d;
  while (n instanceof Sym && n !== NIL) { if (n === name) return true; n = plistGet(n.plist, Q.structParent, NIL); }
  return false;
}
prim("%STRUCT-TYPEP", (o, name) => bool(structTypep(o, name)), 2);
prim("%STRUCT-REF-TYPED", (o, i, name) => structTypep(o, name) ? o.s[i] : typeError(nameOf(name), o), 3);
prim("%STRUCT-SET-TYPED", (o, i, name, v) => structTypep(o, name) ? o.s[i] = v : typeError(nameOf(name), o), 4);
prim("%COPY-STRUCT", s => s instanceof Struct ? new Struct(s.s.slice()) : typeError("STRUCTURE", s), 1);
prim("%MAKE-INSTANCE", (cls, n) => {
  n = needIx(n);
  if (n < 0 || n > 100000) lispError("%MAKE-INSTANCE: bad slot count");
  const s = [cls];
  for (let i = 0; i < n; i++) s.push(UNSUPPLIED);
  return new Struct(s);
}, 2);
prim("%UTF8-ENCODE", c => mkStr(chr(needIx(c))), 1);
primMV("%UTF8-DECODE", (s, i) => { s = needStr(s); i = needIx(i); if (i < 0 || i >= strLen(s)) lispError("%UTF8-DECODE: index out of range"); return values2(strRef(s, i), i + 1); }, 2);

/** why an instruction stream from outside cannot be run, or null */
export function validateCode(ip, nconsts) {
  const n = ip.length, start = new Uint8Array(n);
  if (n === 0) return "empty code";
  let last = 0;
  for (let pc = 0; pc < n;) {
    const op = ip[pc], na = opArgs(op), x = ip[pc + 1];
    if (na < 0 || op >= OPS) return "bad opcode";
    if (pc + 1 + na > n) return "truncated instruction";
    start[pc] = 1; last = op;
    if ([0, 4, 5, 6, 19, 71, 73, 79, 94, 15].includes(op) && (x < 0 || x >= nconsts)) return "constant index out of range";
    if (op === 72 && (x < 0 || x > 7)) return "bad wrap kind";
    if (op === 15 && ip[pc + 2] < 0) return "bad closure size";
    if ([1, 2, 3, 20, 21, 12, 13].includes(op) && x < 0) return "negative operand";
    if (op === 70 && (x < 0 || x > 13)) return "bad type code";
    pc += 1 + na;
  }
  if (![14, 34, 13, 9].includes(last)) return "code can fall off its end";
  for (let pc = 0; pc < n; pc += 1 + opArgs(ip[pc])) if (ip[pc] >= 9 && ip[pc] <= 11 && !(ip[pc + 1] >= 0 && ip[pc + 1] < n && start[ip[pc + 1]])) return "jump target is not an instruction";
  return null;
}

// ---- the system ------------------------------------------------------------------------------------------------------------------------------
prim("%GC-STRESS", x => x, 1);
prim("GET-INTERNAL-REAL-TIME", () => Math.floor((performance.timeOrigin + performance.now()) * 1000), 0);
prim("GET-UNIVERSAL-TIME", () => Math.floor(Date.now() / 1000) + 2208988800, 0);
primMV("%LOCAL-OFFSET", t => {
  const d = new Date((Number(needFix(t)) - 2208988800) * 1000);
  if (isNaN(d)) return values2(0, NIL);
  const off = -d.getTimezoneOffset() * 60, y = d.getFullYear(), std = Math.min(-new Date(y, 0, 1).getTimezoneOffset(), -new Date(y, 6, 1).getTimezoneOffset()) * 60;
  return values2(Math.round(off), bool(off > std));
}, 1);
prim("%SAVE-IMAGE", () => 1, 1); prim("%REQUEST-SAVE", () => 1, 1); prim("%SAVE-RESULT", () => NIL, 0);

// ---- numbers ---------------------------------------------------------------------------------------------------------------------------------
const { needNum, needInt, add, sub, mul, div, cmp, numEqual, sign, toDouble, mkRatio, mkCpx, num, den, isRational } = N;
const fl = v => new Flo(v);
const fold = (name, f, start, check) => primVA(name, (S, at, n) => { let r = start; for (let i = 0; i < n; i++) r = f(r, check(S[at + i])); return r; }, 0);
fold("+", add, 0, needNum); fold("*", mul, 1, needNum);
fold("LOGAND", N.iand, -1, needInt); fold("LOGIOR", N.ior, 0, needInt); fold("LOGXOR", N.ixor, 0, needInt); fold("GCD", N.igcd, 0, needInt);
primVA("-", (S, at, n) => { let r = needNum(S[at]); if (n === 1) return sub(0, r); for (let i = 1; i < n; i++) r = sub(r, S[at + i]); return r; }, 1);
primVA("/", (S, at, n) => { let r = S[at]; if (n === 1) return div(1, r); for (let i = 1; i < n; i++) r = div(r, S[at + i]); return r; }, 1);
const chain = (name, ok) => primVA(name, (S, at, n) => {
  for (let i = 0; i < n; i++) needNum(S[at + i]);
  for (let i = 0; i + 1 < n; i++) if (!ok(S[at + i], S[at + i + 1])) return NIL;
  return T;
}, 1);
chain("=", numEqual); chain("<", (a, b) => cmp(a, b) < 0); chain(">", (a, b) => cmp(a, b) > 0); chain("<=", (a, b) => cmp(a, b) <= 0); chain(">=", (a, b) => cmp(a, b) >= 0);
prim("/=", (a, b) => bool(!numEqual(needNum(a), needNum(b))), 2);
prim("1+", x => add(x, 1), 1); prim("1-", x => sub(x, 1), 1);
prim("ABS", x => { needNum(x); if (x instanceof Cpx) return fl(Math.hypot(toDouble(x.re), toDouble(x.im))); return sign(x) < 0 ? sub(0, x) : x; }, 1);
primVA("MIN", (S, at, n) => { let r = needNum(S[at]); for (let i = 1; i < n; i++) if (cmp(needNum(S[at + i]), r) < 0) r = S[at + i]; return r; }, 1);
primVA("MAX", (S, at, n) => { let r = needNum(S[at]); for (let i = 1; i < n; i++) if (cmp(needNum(S[at + i]), r) > 0) r = S[at + i]; return r; }, 1);
is("ZEROP", x => { needNum(x); return x instanceof Cpx ? sign(x.re) === 0 && sign(x.im) === 0 : sign(x) === 0; });
is("PLUSP", x => sign(needNum(x)) > 0); is("MINUSP", x => sign(needNum(x)) < 0); is("EVENP", x => N.ieven(needInt(x))); is("ODDP", x => !N.ieven(needInt(x)));
is("NUMBERP", N.isNumber); is("INTEGERP", isInt); is("FLOATP", x => x instanceof Flo); is("FIXNUMP", isFix); is("BIGNUMP", x => isInt(x) && !isFix(x));
is("RATIOP", x => x instanceof Ratio); is("RATIONALP", isRational); is("REALP", N.isReal); is("COMPLEXP", x => x instanceof Cpx);
prim("COMPLEX", (re, im) => {
  const one = im === undefined;
  needNum(re); im = one ? 0 : needNum(im);
  if (re instanceof Cpx || im instanceof Cpx) typeError("REAL", re instanceof Cpx ? re : im);
  return mkCpx(re, one && re instanceof Flo ? fl(0) : im);
}, 1, 2);
prim("REALPART", x => needNum(x) instanceof Cpx ? x.re : x, 1); prim("IMAGPART", x => needNum(x) instanceof Cpx ? x.im : x instanceof Flo ? fl(0 * x.v) : 0, 1);
prim("CONJUGATE", x => needNum(x) instanceof Cpx ? mkCpx(x.re, sub(0, x.im)) : x, 1);
prim("PHASE", x => { const [a, b] = N.pair(needNum(x)); return fl(Math.atan2(b, a)); }, 1);
prim("CIS", x => { const t = toDouble(x); return N.fromPair([Math.cos(t), Math.sin(t)]); }, 1);
["FLOOR", "CEILING", "TRUNCATE", "ROUND"].forEach((name, mode) => primMV(name, (x, y) => { const q = N.divide(needNum(x), y === undefined ? 1 : needNum(y), mode); return values2(q, N.rem()); }, 1, 2));
prim("MOD", (x, y) => { N.divide(needNum(x), needNum(y), 0); return N.rem(); }, 2); prim("REM", (x, y) => { N.divide(needNum(x), needNum(y), 2); return N.rem(); }, 2);
prim("EXPT", (b, e) => {
  needNum(b); needNum(e);
  if (isInt(e) && isRational(b)) {
    if (!isFix(e)) return b === 1 || b === 0 ? b : lispError("EXPT: exponent too large");
    const an = N.iabs(e), p = N.ipow(num(b), an), q = N.ipow(den(b), an);
    return e >= 0 ? mkRatio(p, q) : q === 0 || p === 0 ? div(1, 0) : mkRatio(q, p);
  }
  if (isInt(e) && isFix(e) && b instanceof Cpx && !(b.re instanceof Flo)) {
    let n = Number(N.iabs(e)), r = 1, x = b;
    while (n > 0) { if (n % 2) r = mul(r, x); n = Math.floor(n / 2); if (n) x = mul(x, x); }
    return e >= 0 ? r : div(1, r);
  }
  if (isInt(e) && b instanceof Flo) return fl(pow(b.v, Number(e)));
  if (b instanceof Cpx || e instanceof Cpx) return !(b instanceof Cpx) && sign(b) === 0 ? fl(0) : N.realOrPair(N.cpow(N.pair(b), N.pair(e)));
  const d = toDouble(b);
  return d < 0 && !isInt(e) ? N.fromPair(N.cpow([d, 0], [toDouble(e), 0])) : fl(pow(d, toDouble(e)));
}, 2);
const pow = (x, y) => x === 1 || (x === -1 && Math.abs(y) === Infinity) ? 1 : Math.pow(x, y);        // as in C, where 1 to the NaN is 1
prim("SQRT", x => {
  if (needNum(x) instanceof Cpx) return N.fromPair(N.csqrt(N.pair(x)));
  const d = toDouble(x);
  return d < 0 ? mkCpx(fl(0), fl(Math.sqrt(-d))) : fl(Math.sqrt(d));
}, 1);
prim("ISQRT", x => N.isqrt(needInt(x)), 1);
prim("EXP", x => needNum(x) instanceof Cpx ? N.fromPair(N.cexp(N.pair(x))) : fl(Math.exp(toDouble(x))), 1);
prim("LOG", (x, b) => {
  needNum(x);
  if (b !== undefined) {
    needNum(b);
    if (x instanceof Cpx || b instanceof Cpx || sign(x) < 0 || sign(b) < 0) return N.realOrPair(N.cdivp(N.clog(N.pair(x)), N.clog(N.pair(b))));
    const d = toDouble(x);
    return d === 0 ? lispError("LOG of zero") : fl(Math.log(d) / Math.log(toDouble(b)));
  }
  if (x instanceof Cpx) return N.fromPair(N.clog(N.pair(x)));
  const d = toDouble(x);
  return d === 0 ? lispError("LOG of zero") : d < 0 ? N.fromPair(N.clog([d, 0])) : fl(Math.log(d));
}, 1, 2);
const trig = (name, f, c, ok = () => true) => prim(name, x => {
  if (needNum(x) instanceof Cpx) return N.fromPair(c(N.pair(x)));
  const d = toDouble(x);
  return ok(d) ? fl(f(d)) : N.realOrPair(c([d, 0]));
}, 1);
trig("SIN", Math.sin, N.csin); trig("COS", Math.cos, N.ccos); trig("TAN", Math.tan, N.ctan);
trig("ASIN", Math.asin, N.casin, d => d >= -1 && d <= 1); trig("ACOS", Math.acos, N.cacos, d => d >= -1 && d <= 1);
prim("ATAN", (y, x) => x !== undefined ? fl(Math.atan2(toDouble(y), toDouble(x))) : needNum(y) instanceof Cpx ? N.fromPair(N.catan(N.pair(y))) : fl(Math.atan(toDouble(y))), 1, 2);
prim("FLOAT", x => x instanceof Flo ? x : fl(toDouble(x)), 1, 2);
prim("RATIONAL", x => needNum(x) instanceof Flo ? N.floatToRational(x.v) : x, 1);
prim("NUMERATOR", x => isRational(x) ? num(x) : typeError("RATIONAL", x), 1); prim("DENOMINATOR", x => isRational(x) ? den(x) : typeError("RATIONAL", x), 1);
prim("ASH", (n, k) => { needInt(n); if (!isFix(k)) { if (n === 0) return n; if (needInt(k) < 0) return n < 0 ? -1 : 0; lispError("ASH: shift count too large"); } return N.iash(n, Number(k)); }, 2);
prim("LOGNOT", x => N.isub(N.ineg(needInt(x)), 1), 1); prim("INTEGER-LENGTH", x => N.ilength(needInt(x)), 1);

// RANDOM: xorshift64, as in the C kernel, so that a seed gives the same numbers in both.  The state is two 32-bit halves.
let hi = 0x2545F491, lo = 0x4F6CDD1D;
function next() {
  hi ^= (hi << 13) | (lo >>> 19); lo ^= lo << 13;
  lo ^= (lo >>> 7) | (hi << 25); hi ^= hi >>> 7;
  hi ^= (hi << 17) | (lo >>> 15); lo ^= lo << 17;
}
const setState = big => { big = BigInt.asUintN(64, big) || 1n; hi = Number(big >> 32n) | 0; lo = Number(big & 0xffffffffn) | 0; };
const random = n => {
  if (n instanceof Flo) { next(); return fl(n.v * ((hi >>> 0) * 2097152 + (lo >>> 11)) / 9007199254740992); }
  if (needInt(n) <= 0) lispError("RANDOM: argument must be positive");
  if (typeof n === "number" && n <= 2097152) { next(); return ((hi >>> 0) % n * (4294967296 % n) + (lo >>> 0) % n) % n; }
  if (isFix(n)) { next(); return N.norm(((BigInt(hi >>> 0) << 32n) | BigInt(lo >>> 0)) % BigInt(n)); }
  let acc = 0n;
  for (let bits = 0, len = N.ilength(n) + 64; bits < len; bits += 32) { next(); acc = (acc << 32n) + BigInt(lo >>> 0); }
  return N.norm(acc % n);
};
prim("RANDOM", random, 1, 2); prim("%RANDOM", random, 1, 2);
prim("%SEED-RANDOM", n => { setState(BigInt(needFix(n)) * 2654435761n + 88172645463325252n); return NIL; }, 1);
prim("%RNG-GET", w => needIx(w) ? lo >>> 0 : hi >>> 0, 1);
prim("%RNG-SET", (a, b) => { setState((BigInt.asUintN(32, BigInt(needFix(a))) << 32n) | BigInt.asUintN(32, BigInt(needFix(b)))); return NIL; }, 2);
prim("%PARSE-INTEGER", (s, a, b, radix) => {
  s = hooks.simpleStr(s);
  if (!(s instanceof Str)) typeError("STRING", s);
  a = needIx(a); b = b === NIL ? strLen(s) : needIx(b); radix = needIx(radix);
  if (a < 0 || b > strLen(s) || a > b) lispError("PARSE-INTEGER: bad bounds");
  const r = N.iparse(jsOf(s).slice(a, b).replace(/^[ \t\n]+|[ \t\n]+$/g, ""), radix);
  return r === null ? NIL : r;
}, 4);
export { list1, list2, list3, Weak, MAXI };
