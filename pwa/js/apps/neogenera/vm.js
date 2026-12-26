// The bytecode interpreter: src/vm.c, src/vm_dataops.h, the control part of src/eval.c, and the scheduler of src/proc.c.
//
// The C kernel nests its interpreter for FUNCALL, CATCH, UNWIND-PROTECT and so on, and gives every Lisp process a thread.
// JavaScript has neither, so all of that happens inside one loop over explicit stacks:
//   S      the value stack: each frame's arguments and temporaries
//   FC FI  the frames: FC[i] the closure (or a Kont, below), FI[4i] pc, [4i+1] base, [4i+2] special-binding depth
//   SY SO  the special bindings: symbol, value to put back
//   ctl    what a non-local exit looks for: CATCH tags, blocks, cleanups, the bottom of the process
// A control primitive leaves a Kont in the frame stack that says what to do with the value when it comes.  A process is a set
// of these stacks, so switching processes only swaps them, and the loop can stop at any call and go on later: that is how the
// page stays alive, and how the kernel waits for typing.
//
// Lisp called from a JavaScript primitive (a print function, a reader macro) runs in a nested loop, which cannot switch or stop.
import {
  NIL, UNBOUND, UNSUPPLIED, Cons, Sym, Flo, Str, Char, Struct, Clo, Code, EvalFn, Prim, Advec, MdArray, Ratio, SF_CONSTANT, AE_SINGLE, AE_DOUBLE,
  AVF_NOFP, AVF_FIXED, MAXI, LispError, hooks, isFix, isInt, cons, list3, listOf, toArray, car, cdr, mkStr, mkChar, jsOf, lispError, typeError, strLen, strRef, needIx,
} from "./types.js";
import { MV, M, Q, T, bool, cl, kw, prim, primMV, primVAMV, primCTL } from "./state.js";
import { add, sub, mul, cmp, numEqual, isNumber, isReal, fxadd, fxsub, fxmul, fxash, iand, ior, ixor, idiv, rem, toDouble, icmp } from "./numbers.js";
import { aref2, aset3, etypeOk, pollFinalizers } from "./arrays.js";
import { printToString } from "./printer.js";
import { Blocked, HOST, INPUT, flushAll } from "./streams.js";
import { JIT, translate, RETURN, TAILCALL, RETREAT, PAUSE } from "./jit.js";

const isVec = Array.isArray;
hooks.typeError = (what, got) => hooks.lispError(`The value ${printToString(got, true, false).slice(0, 1000)} is not of type ${what}`.slice(0, 2047));
export const nameOf = o => printToString(o, true, false);

// ---- processes ------------------------------------------------------------------------------------------------------------------
const EXEC = 0, CALLING = 1, DELIVER = 2, THROWING = 3;
const CATCH = 1, BLOCK = 2, UNWIND = 3, RUN = 4, TOP = 5;
export const TAGBODY = 6, E_BLOCK = BLOCK, E_CATCH = CATCH, E_UNWIND = UNWIND;
const MAX_PROCS = 256, QUANTUM = 20;
let S, FC, FI, SY, SO, ctl;                              // the stacks of the running process
let fpLimit = 0, spLimit = 0, depth = 0, noPreempt = 0, attention = false;
class Entry { constructor(kind, tag, js, fp, sp) { this.kind = kind; this.tag = tag; this.js = js; this.fp = fp; this.sp = sp; this.spsp = M.spsp; this.at = ctl.length; } }
class Proc {
  constructor(id, frames, stack, fn, obj) {
    this.id = id; this.obj = obj; this.maxFp = frames; this.maxSp = stack;
    this.S = [fn]; this.FC = []; this.FI = new Int32Array(1024); this.SY = []; this.SO = []; this.ctl = [];
    this.fp = 0; this.sp = 1; this.spsp = 0; this.act = CALLING; this.n = 0; this.tail = false; this.r = NIL; this.vals = null;
    this.arrested = false; this.waiting = false; this.interrupt = false; this.initial = false; this.parked = false; this.exitTo = null; this.dead = false;
    this.wake = 0; this.input = 0; this.file = null; this.brk = null; this.event = false; this.until = -1; this.noPreempt = 0; this.runUs = 0; this.tIn = 0; this.switches = 0;
  }
}
let procs = [], me = null, nextId = 1, rr = 0;
const nowMs = () => performance.now();
function resetLimits() { fpLimit = me.maxFp - Math.min(me.maxFp >> 3, 8192); spLimit = me.maxSp - Math.min(me.maxSp >> 3, 32768); }
function newProc(fn, obj, frames, stack) {
  let i = 0;
  while (procs[i]) i++;
  if (i >= MAX_PROCS) lispError(`Too many processes (at most ${MAX_PROCS})`);
  return procs[i] = new Proc(nextId++, frames, stack, fn, obj);
}
function swapBindings(up) {                              // undo the bindings of the running process keeping their values, or redo them
  const n = M.spsp;
  for (let k = 0; k < n; k++) { const i = up ? k : n - 1 - k, s = SY[i], v = s.value; s.value = SO[i]; SO[i] = v; }
}
function saveProc() {
  const p = me;
  swapBindings(false);
  p.fp = M.fp; p.sp = M.sp; p.spsp = M.spsp; p.FI = FI; p.vals = saveMV(); p.noPreempt = noPreempt; p.runUs += (nowMs() - p.tIn) * 1000;
}
function loadProc(p) {
  me = p; S = p.S; FC = p.FC; FI = p.FI; SY = p.SY; SO = p.SO; ctl = p.ctl;
  M.S = S; M.SY = SY; M.SO = SO; M.fp = p.fp; M.sp = p.sp; M.spsp = p.spsp; noPreempt = p.noPreempt;
  restoreMV(NIL, p.vals); resetLimits(); swapBindings(true);
  if (!ctl.length) ctl.push(new Entry(TOP, NIL, false, 0, 0));
  p.tIn = nowMs(); p.switches++; p.input = 0; p.event = false; p.wake = 0;
  if (p.interrupt || p.arrested) attention = true;
}
const ready = (p, now) => !p.parked && !p.arrested && (p.wake <= now || (p.event && EVENTS.length > 0)) && !p.file && (p.interrupt || !(p.input && p.input > INPUT.fed && !INPUT.eof));
function pickReady(skip) {
  const now = nowMs(), n = procs.length;
  for (let k = 1; k <= n; k++) { const i = (rr + k) % n, q = procs[i]; if (q && q !== skip && ready(q, now)) { rr = i; return q; } }
  return null;
}
const live = () => { let n = 0; for (const p of procs) if (p) n++; return n; };
const findProc = obj => obj === NIL ? null : procs.find(p => p && p.obj === obj) || null;

// ---- bindings and values -----------------------------------------------------------------------------------------------------------
export function dynbind(sym, v) {
  const k = M.spsp;
  if (k >= 1000000) lispError("special binding stack exhausted");
  SY[k] = sym; SO[k] = sym.value; M.spsp = k + 1; sym.value = v;
}
export function bindOverflow() { lispError("special binding stack exhausted"); }
export function unbindTo(h) { let k = M.spsp; while (k > h) { k--; SY[k].value = SO[k]; } M.spsp = h; }
export const saveMV = () => M.mvc === 1 ? null : MV.slice(0, M.mvc);
export function restoreMV(r, vals) {
  if (vals === null) { M.mvc = 1; return r; }
  for (let i = 0; i < vals.length; i++) MV[i] = vals[i];
  M.mvc = vals.length;
  return vals.length ? vals[0] : NIL;
}
export function listValues(l) {
  const v = toArray(l);
  if (v.length > 256) lispError("too many values");
  return v;
}

// ---- non-local exits ----------------------------------------------------------------------------------------------------------------
/** thrown through JavaScript frames on the way to the entry ENTRY (or to the run holding frame K, to return from it or restart it) */
export class Unwinding { constructor(entry, value, vals, k = 0, restart = false) { this.entry = entry; this.value = value; this.vals = vals; this.k = k; this.restart = restart; } }
export class Exit { constructor(code) { this.code = code; } }
export function findEntry(kind, tag) { for (let i = ctl.length - 1; i >= 0; i--) { const e = ctl[i]; if (e.kind === kind && e.tag === tag) return e; } return null; }
const topEntry = () => ctl[0];
/** a CATCH, BLOCK, TAGBODY or UNWIND entry of the evaluator, whose JavaScript frame handles the exit itself */
export function enter(kind, tag) { const e = new Entry(kind, tag, true, M.fp, M.sp); ctl.push(e); return e; }
export function land(e) { resetLimits(); unbindTo(e.spsp); M.fp = e.fp; M.sp = e.sp; ctl.length = e.at; }

// what to do with the value when it comes
const K_CATCH = 1, K_UNWIND = 2, K_VALUES = 3, K_THROW = 4, K_PROGV = 5, K_MVCALL = 6, K_ERROR = 7, K_OP = 8, K_RESUME = 9;
class Kont { constructor(k, a, b, c) { this.k = k; this.a = a; this.b = b; this.c = c; } }
const RETURNING = -1;                                    // the pc of a frame that only passes the value on (it called in tail position)

// ---- calling Lisp from JavaScript --------------------------------------------------------------------------------------------------
let overflowDepth = 0;
function run(n) {                                        // the function and its N arguments are on the stack
  const sp0 = M.sp - n - 1, entry = new Entry(RUN, NIL, true, M.fp, sp0), at = ctl.length, spsp = M.spsp;
  ctl.push(entry); depth++;
  try {
    const r = loop(M.fp, CALLING, n, false, NIL);
    ctl.length = at; M.sp = sp0;
    return r;
  } catch (e) { unbindTo(spsp); M.fp = entry.fp; M.sp = sp0; ctl.length = at; throw e; } finally { depth--; }
}
export function call(fn, args) {
  let sp = M.sp;
  S[sp++] = fn;
  for (let i = 0; i < args.length; i++) S[sp++] = args[i];
  M.sp = sp;
  return run(args.length);
}
hooks.call = call;
/** signal an error from JavaScript that has Lisp exits of its own to keep (the evaluator); does not return */
export function signalNow(msg) {
  const fn = Q.signalError.fn;
  if (fn !== NIL && Q.inSignal.value === NIL) { const h = M.spsp; dynbind(Q.inSignal, T); call(fn, [mkStr(msg)]); unbindTo(h); }
  throw new Unwinding(topEntry(), mkStr(msg), null);
}
/** the message of a JavaScript error that is a Lisp error, or null */
export function errorText(e) {
  if (e instanceof LispError) return e.message;
  if (e instanceof RangeError || (e && e.name === "InternalError")) return /call stack|recursion/i.test(e.message) ? "Control stack exhausted" : "Out of memory: " + e.message;
  if (e instanceof Error) { if (HOST.debug) HOST.debug(e); return "Internal error: " + e.message; }
  return null;
}

export function undefinedFn(s) { return s.fn === NIL ? lispError(`The function ${jsOf(s.name)} is undefined`) : lispError(`${jsOf(s.name)} is a macro, not a function`); }
function arityError(code, n) {
  lispError(`Wrong number of arguments to ${nameOf(code.name)}: got ${n} (takes ${code.nreq} to ${code.rest ? "any number" : code.nreq + code.nopt})`);
}
export function primArity(p, n) { lispError(`Wrong number of arguments to ${jsOf(p.name.name)}: got ${n}`); }
function overflow() { fpLimit = me.maxFp - 2; spLimit = me.maxSp - 16; lispError("Control stack exhausted (VM)"); }
export function growFrames(fp) { if (fp * 4 + 8 > FI.length) { const f = new Int32Array(FI.length * 2); f.set(FI); FI = f; } return FI; }

/** the arguments of a function with &optional or &rest; returns the new stack pointer */
function spreadArgs(code, n, sp) {
  const fixed = code.nreq + code.nopt;
  if (n < code.nreq || (!code.rest && n > fixed)) arityError(code, n);
  if (n >= fixed) {
    if (code.rest) { let l = NIL; const first = sp - n + fixed; while (sp > first) l = new Cons(S[--sp], l); S[sp++] = l; }
  } else { for (; n < fixed; n++) S[sp++] = UNSUPPLIED; if (code.rest) S[sp++] = NIL; }
  return sp;
}
const nparams = code => code.nreq + code.nopt + (code.rest ? 1 : 0);

const WRAP = ["%CR-S8", "%CR-U8", "%CR-S16", "%CR-U16", "%CR-S32", "%CR-U32", "%CR-S64", "%CR-U64"].map(cl);
const FN = { aref: cl("AREF"), aset: cl("%ASET"), div: cl("/"), sqrt: cl("SQRT"), round32: cl("%ROUND32"), zerop: cl("ZEROP"), float: cl("FLOAT"),
  caref: cl("%CR-AREF"), carefagg: cl("%CR-AREF-AGG"), caset: cl("%CR-ASET"), cdiv: cl("%CR-DIV"), crem: cl("%CR-REM") };
const TYPES = ["FIXNUM", "INTEGER", "DOUBLE-FLOAT", "REAL", "NUMBER", "CONS", "LIST", "SYMBOL", "NULL", "STRING", "SIMPLE-VECTOR", "CHARACTER",
  "(SIMPLE-ARRAY DOUBLE-FLOAT (*))", "(SIMPLE-ARRAY DOUBLE-FLOAT (* *))"];
const floatType = e => e === AE_SINGLE || e === AE_DOUBLE;
function isType(k, v) {
  switch (k) {
    case 0: return isFix(v);
    case 1: return isInt(v);
    case 2: return v instanceof Flo;
    case 3: return isReal(v);
    case 4: return isNumber(v);
    case 5: return v instanceof Cons;
    case 6: return v instanceof Cons || v === NIL;
    case 7: return v instanceof Sym;
    case 8: return v === NIL;
    case 9: return v instanceof Str;
    case 10: return isVec(v);
    case 11: return v instanceof Char;
    case 12: return v instanceof Advec && v.disp === NIL && v.flags === (AVF_NOFP | AVF_FIXED) && floatType(v.etype) && isVec(v.data);
    case 13: return v instanceof MdArray && v.offset === NIL && isVec(v.data) && floatType(v.etype) && v.dims instanceof Cons && v.dims.d instanceof Cons && v.dims.d.d === NIL;
    default: return false;
  }
}
/** the place of element I J of a simple two-dimensional array, or -1 */
function md2(a, i, j) {
  if (!(a instanceof MdArray) || a.offset !== NIL || !isVec(a.data) || typeof i !== "number" || typeof j !== "number") return -1;
  const d = a.dims;
  if (!(d instanceof Cons) || !(d.d instanceof Cons) || d.d.d !== NIL) return -1;
  return i >= 0 && i < d.a && j >= 0 && j < d.d.a ? i * d.d.a + j : -1;
}
export { md2, isType, TYPES };
const ltNum = (a, b) => cmp(a, b);
function wrapFix(k, x) {                                 // the fixnum X as the C type K, or null for the slow way
  if (!isFix(x)) return null;
  switch (k) {
    case 0: return (lo32(x) << 24) >> 24;
    case 1: return lo32(x) & 255;
    case 2: return (lo32(x) << 16) >> 16;
    case 3: return lo32(x) & 65535;
    case 4: return lo32(x);
    case 5: return lo32(x) >>> 0;
    case 6: return x;
    default: return x >= 0 ? x : null;
  }
}
const lo32 = x => typeof x === "number" ? x | 0 : Number(BigInt.asIntN(32, x));   // (ToInt32 is exact for safe integers)

/** why the loop stopped, for the outermost one */
export const STATUS = { why: "", value: NIL, until: 0 };
let deadline = 0, quantumEnd = 0;

/** a function that is called often: translate it, if it can be */
function heat(code) { if (JIT.on && code.hot < 1e9) { if (translate(code)) return true; code.hot = 1e9; } return false; }
let pauseAt = 0;

// ---- the loop -----------------------------------------------------------------------------------------------------------------------
function loop(stop, act, n, tail, r) {
  let sp = M.sp, fp = M.fp, u = null, inJs = false;
  const bottom = depth > 0 ? ctl.length : 0;              // the entries of primitives that this loop calls come after this
  let closure = null, code = null, ip = null, consts = null, base = 0, pc = 0, ticks = 2000;
  for (;;) {
    if (act === THROWING) {                              // outside the TRY: an exit past this loop leaves by throwing
      const t = ctl[ctl.length - 1];
      if (u.entry !== null ? t === u.entry : t.fp <= u.k) {
        if (u.entry === null) {                          // return from frame K, or run it again
          const k = u.k, f = FC[k];
          resetLimits(); unbindTo(FI[4 * k + 2]);
          if (!u.restart) { sp = FI[4 * k + 1] - 1; fp = k; r = restoreMV(NIL, u.vals); act = DELIVER; } else {
            unboxParams(k);
            fp = k + 1; sp = FI[4 * k + 1] + nparams(f.code); FI[4 * k] = 0;
            closure = f; code = f.code; ip = code.ip; consts = code.consts; base = FI[4 * k + 1]; pc = 0; act = EXEC;
          }
        } else if (t.js) throw u;
        else {
          resetLimits(); unbindTo(t.spsp); sp = t.sp; fp = t.fp;
          if (t.kind === TOP) { M.sp = sp; M.fp = fp; STATUS.value = u.value; if (finished("error")) return NIL; sp = M.sp; fp = M.fp; act = me.act; n = me.n; tail = me.tail; r = me.r; } else {
            ctl.length--;
            r = restoreMV(u.value, u.vals); act = DELIVER;
          }
        }
      } else if (t.js) throw u;
      else {
        ctl.length--;
        if (t.kind === UNWIND) {
          resetLimits(); unbindTo(t.spsp); sp = t.sp; fp = t.fp;
          growFrames(fp); FC[fp] = new Kont(K_THROW, u); FI[4 * fp] = 0; FI[4 * fp + 1] = sp; FI[4 * fp + 2] = M.spsp; fp++;
          S[sp++] = t.tag; n = 0; tail = false; act = CALLING;
        }
      }
      continue;
    }
    if (act === EXEC && closure === null) { const f = fp - 1; closure = FC[f]; code = closure.code; ip = code.ip; consts = code.consts; base = FI[4 * f + 1]; pc = FI[4 * f]; }
    try {
      run: for (;;) {
        if (act === DELIVER) {                           // R is the value of the call whose function was at SP
          if (fp === stop) {
            if (depth > 0) { M.fp = fp; return r; }
            M.fp = 0; M.sp = 0; STATUS.value = r;
            if (finished("done")) return NIL;
            sp = M.sp; fp = M.fp; act = me.act; n = me.n; tail = me.tail; r = me.r; closure = null;
            if (act === EXEC) break run;
            continue;
          }
          const f = FC[fp - 1], at = 4 * (fp - 1);
          if (f instanceof Clo) {
            pc = FI[at]; base = FI[at + 1];
            if (pc === RETURNING) { sp = base - 1; fp--; continue; }
            S[sp++] = r; closure = f; code = f.code; ip = code.ip; consts = code.consts; act = EXEC;
          } else {
            sp = FI[at + 1];
            switch (f.k) {
              case K_CATCH: fp--; ctl.length--; continue;
              case K_UNWIND: ctl.length--; FC[fp - 1] = new Kont(K_VALUES, r, saveMV()); S[sp++] = f.a; n = 0; tail = false; act = CALLING; break;
              case K_VALUES: fp--; r = restoreMV(f.a, f.b); continue;
              case K_THROW: fp--; u = f.a; act = THROWING; break run;
              case K_PROGV: fp--; unbindTo(FI[at + 2]); continue;
              case K_MVCALL: {
                const args = f.b;
                if (M.mvc === 1) args.push(r); else for (let i = 0; i < M.mvc; i++) args.push(MV[i]);
                if (f.c < f.a.length) { S[sp++] = f.a[f.c++]; n = 0; } else { fp--; for (let i = 0; i < args.length; i++) S[sp++] = args[i]; n = args.length - 1; }
                tail = false; act = CALLING;
                break;
              }
              case K_ERROR: fp--; unbindTo(FI[at + 2]); u = new Unwinding(topEntry(), f.a, null); act = THROWING; break run;
              case K_OP:
                if (f.b && !(r instanceof Flo)) typeError("DOUBLE-FLOAT", r);
                fp--; sp -= f.a; M.mvc = 1;
                continue;
              case K_RESUME: {
                fp--; const s = f.a; r = restoreMV(s.r, s.vals); act = s.act; n = s.n; tail = s.tail;
                if (act === EXEC) { closure = null; break run; }
                continue;
              }
            }
          }
        }
        if (act === CALLING) {                           // call S[sp-n-1] with the N values above it
          if (attention || --ticks < 0) {
            ticks = 2000; M.sp = sp; M.fp = fp;
            const w = attend(act, n, tail, r);
            if (w === 1) return NIL;
            if (w === 2) { sp = M.sp; fp = M.fp; act = me.act; n = me.n; tail = me.tail; r = me.r; closure = null; if (act === EXEC) break run; continue; }
          }
          const slot = sp - n - 1, fn = S[slot];
          if (fn instanceof Clo) {
            if (tail && fp > stop) {                     // the frame goes, and with it its variables
              const to = FI[4 * (fp - 1) + 1] - 1;
              if (to !== slot) { for (let i = 0; i <= n; i++) S[to + i] = S[slot + i]; sp = to + n + 1; }
              fp--;
            }
            const c = fn.code;
            tail = false;
            if (c.simple) { if (n !== c.nreq) arityError(c, n); } else { const first = sp - n; sp = spreadArgs(c, n, sp); n = sp - first; }
            if (fp >= fpLimit || sp > spLimit) overflow();
            if (4 * fp + 8 > FI.length) growFrames(fp);
            base = sp - n; FC[fp] = fn; FI[4 * fp] = 0; FI[4 * fp + 1] = base; FI[4 * fp + 2] = M.spsp; fp++;
            closure = fn; code = c; ip = c.ip; consts = c.consts; pc = 0; act = EXEC;
            if (c.js === null && ++c.hot > JIT.threshold) heat(c);
          } else if (fn instanceof Prim) {
            if (n < fn.min || (fn.max >= 0 && n > fn.max)) primArity(fn, n);
            if (fn.ctl === 0) {
              M.sp = sp; M.fp = fp;
              r = invoke(fn, S, sp, n);
              if (!fn.mv) M.mvc = 1;
              sp = slot;
              if (tail) { sp = FI[4 * (fp - 1) + 1] - 1; fp--; tail = false; }
              act = DELIVER; continue;
            }
            if (tail) { FI[4 * (fp - 1)] = RETURNING; tail = false; }
            const a = slot + 1;
            switch (fn.ctl) {
              case 1: for (let i = slot; i < sp - 1; i++) S[i] = S[i + 1]; sp--; n--; continue;             // FUNCALL
              case 2: {                                                                                     // APPLY
                let l = n > 1 ? S[sp - 1] : NIL;
                for (let i = l; i !== NIL; i = i.d) if (!(i instanceof Cons)) typeError("LIST", S[sp - 1]);
                for (let i = slot; i < sp - 1; i++) S[i] = S[i + 1];
                sp--;
                if (n > 1) { sp--; n -= 2; for (; l !== NIL; l = l.d) { S[sp++] = l.a; n++; if (sp > spLimit) overflow(); } } else n = 0;
                continue;
              }
              case 3: {                                                                                     // %MULTIPLE-VALUE-CALL
                const thunks = S.slice(a, sp);
                sp = slot;
                if (thunks.length === 1) { S[sp++] = thunks[0]; n = 0; continue; }
                growFrames(fp); FC[fp] = new Kont(K_MVCALL, thunks, [thunks[0]], 2); FI[4 * fp + 1] = sp; FI[4 * fp + 2] = M.spsp; fp++;
                S[sp++] = thunks[1]; n = 0;
                continue;
              }
              case 4: case 6: {                                                                             // %CATCH, %BLOCK
                const token = fn.ctl === 4 ? S[a] : new Cons(NIL, NIL), body = S[fn.ctl === 4 ? a + 1 : a];
                sp = slot;
                ctl.push(new Entry(fn.ctl === 4 ? CATCH : BLOCK, token, false, fp, sp));
                growFrames(fp); FC[fp] = new Kont(K_CATCH); FI[4 * fp + 1] = sp; FI[4 * fp + 2] = M.spsp; fp++;
                S[sp++] = body; n = 0;
                if (fn.ctl === 6) { S[sp++] = token; n = 1; }
                if (fp >= fpLimit) overflow();
                continue;
              }
              case 5: case 7: case 8: {                                                                     // THROW, %RETURN-FROM, %RETURN-FROM-MV
                const tag = S[a], v = S[a + 1], t = findEntry(fn.ctl === 5 ? CATCH : BLOCK, tag);
                if (!t) lispError(fn.ctl === 5 ? `Attempt to throw to a tag that does not exist: ${nameOf(tag)}` : "RETURN-FROM: the block is no longer active");
                u = fn.ctl === 8 ? new Unwinding(t, NIL, listValues(v)) : new Unwinding(t, v, null);
                act = THROWING; break run;
              }
              case 9: {                                                                                     // %UNWIND-PROTECT
                const body = S[a], cleanup = S[a + 1];
                sp = slot;
                ctl.push(new Entry(UNWIND, cleanup, false, fp, sp));
                growFrames(fp); FC[fp] = new Kont(K_UNWIND, cleanup); FI[4 * fp + 1] = sp; FI[4 * fp + 2] = M.spsp; fp++;
                S[sp++] = body; n = 0;
                if (fp >= fpLimit) overflow();
                continue;
              }
              case 10: {                                                                                    // %PROGV
                let syms = S[a], vals = S[a + 1];
                const body = S[a + 2], h = M.spsp;
                for (; syms instanceof Cons; syms = syms.d) {
                  if (!(syms.a instanceof Sym)) { unbindTo(h); typeError("SYMBOL", syms.a); }
                  if (vals instanceof Cons) { dynbind(syms.a, vals.a); vals = vals.d; } else dynbind(syms.a, UNBOUND);
                }
                sp = slot;
                growFrames(fp); FC[fp] = new Kont(K_PROGV); FI[4 * fp + 1] = sp; FI[4 * fp + 2] = h; fp++;
                S[sp++] = body; n = 0;
                continue;
              }
              case 11: u = new Unwinding(topEntry(), S[a], null); act = THROWING; break run;                // %ERROR-TO-TOP
              case 12: case 13: {                                                                           // %FRAME-RETURN, %FRAME-RESTART
                const k = needIx(S[a]);
                if (k < 0 || k >= fp || !(FC[k] instanceof Clo)) lispError(`There is no frame ${k}`);
                u = new Unwinding(null, NIL, fn.ctl === 12 ? listValues(S[a + 1]) : null, k, fn.ctl === 13);
                act = THROWING; break run;
              }
              default: {                                                                                    // sleeping and switching processes
                M.sp = sp; M.fp = fp;
                const w = processCall(fn.ctl, S[a]);     // 0: go on with the value in me.r; 1: stop; 2: another process
                sp = M.sp = slot; M.mvc = 1; r = me.r; act = DELIVER;
                if (w !== 0) {
                  me.act = DELIVER; saveProc();
                  if (w === 2) { me.gc = true; STATUS.why = "gc"; return NIL; }
                  const next = w instanceof Proc ? w : pickReady(null);
                  if (next === null) { idle(); return NIL; }
                  loadProc(next); quantumEnd = nowMs() + QUANTUM;
                  sp = M.sp; fp = M.fp; act = me.act; n = me.n; tail = me.tail; r = me.r; closure = null;
                  if (act === EXEC) break run;
                }
                continue;
              }
            }
          } else if (fn instanceof Sym && fn !== NIL) { if (fn.fn === NIL || fn.fn instanceof Cons) undefinedFn(fn); S[slot] = fn.fn; continue; }
          else if (fn instanceof Struct) {               // Lisp says what calling an instance means
            const h = Q.funcallInstance.fn;
            if (h === NIL || h instanceof Cons) typeError("FUNCTION", fn);
            for (let i = sp; i > slot; i--) S[i] = S[i - 1];
            S[slot] = h; sp++; n++;
            continue;
          } else if (fn instanceof EvalFn) {
            const given = S.slice(slot + 1, sp), on = fn.plain === null ? null : hooks.passedOn(fn, given);
            if (on) { for (let i = 0; i < on.length; i++) S[slot + i] = on[i]; n = on.length - 1; sp = slot + n + 1; continue; }
            M.sp = sp; M.fp = fp;
            r = hooks.applyEvalFn(fn, given);
            sp = slot;
            if (tail) { sp = FI[4 * (fp - 1) + 1] - 1; fp--; tail = false; }
            act = DELIVER; continue;
          } else typeError("FUNCTION", fn);
        }
        if (act !== EXEC) continue;
        // ---- translated code: M.sp is the top of the stack when it stops
        while (code.js !== null) {
          const l = code.entry[pc];
          if (l < 0 || !JIT.on) break;
          M.sp = base + code.maxd; M.fp = fp;
          inJs = true;
          const k = code.js(S, base, closure.fv, l);
          inJs = false; sp = M.sp;
          if (k === RETURN) {
            r = M.r; sp = base - 1; fp--;
            if (fp > stop) {
              const f = FC[fp - 1], at = 4 * fp - 4;
              if (f instanceof Clo && FI[at] >= 0) { S[sp++] = r; pc = FI[at]; base = FI[at + 1]; closure = f; code = f.code; ip = code.ip; consts = code.consts; continue; }
            }
            act = DELIVER; continue run;
          }
          pc = M.pc;
          if (k === RETREAT) break;
          if (k === PAUSE) { ticks = 0; if (attention || nowMs() >= pauseAt) {
            ticks = 2000; FI[4 * (fp - 1)] = pc; M.fp = fp;
            const w = attend(EXEC, 0, false, NIL);
            if (w === 1) return NIL;
            if (w === 2) { sp = M.sp; fp = M.fp; act = me.act; n = me.n; tail = me.tail; r = me.r; closure = null; if (act === EXEC) break run; continue run; }
          } continue; }
          FI[4 * fp - 4] = pc;
          if (k === TAILCALL) {
            n = M.n;
            const slot = sp - n - 1, fn = S[slot];
            if (fn instanceof Clo && fp > stop && fn.code.simple && n === fn.code.nreq && sp <= spLimit && !attention && --ticks >= 0) {
              for (let i = 0; i <= n; i++) S[base - 1 + i] = S[slot + i];
              const c = fn.code, at = 4 * fp - 4;
              sp = base + n; FC[fp - 1] = fn; FI[at] = 0; FI[at + 2] = M.spsp;
              closure = fn; code = c; ip = c.ip; consts = c.consts; pc = 0;
              if (c.js === null && ++c.hot > JIT.threshold) heat(c);
              continue;
            }
            tail = true; act = CALLING; continue run;
          }
          n = k;
          const slot = sp - n - 1, fn = S[slot];
          if (fn instanceof Clo) {
            const c = fn.code;
            if (c.simple && n === c.nreq && fp < fpLimit && sp <= spLimit && 4 * fp + 8 <= FI.length && !attention && --ticks >= 0) {
              base = slot + 1; const at = 4 * fp; FC[fp++] = fn; FI[at] = 0; FI[at + 1] = base; FI[at + 2] = M.spsp;
              closure = fn; code = c; ip = c.ip; consts = c.consts; pc = 0;
              if (c.js === null && ++c.hot > JIT.threshold) heat(c);
              continue;
            }
          }
          tail = false; act = CALLING; continue run;
        }
        // ---- instructions
        for (;;) {
          switch (ip[pc++]) {
            case 0: S[sp++] = consts[ip[pc++]]; break;                                                      // CONST
            case 1: S[sp++] = S[base + ip[pc++]]; break;                                                    // LREF
            case 2: S[base + ip[pc++]] = S[--sp]; break;                                                    // LSET
            case 3: S[sp++] = closure.fv[ip[pc++]]; break;                                                  // FREF
            case 4: { const s = consts[ip[pc++]], v = s.value; if (v === UNBOUND) lispError(`The variable ${jsOf(s.name)} is unbound`); S[sp++] = v; break; }
            case 5: { const s = consts[ip[pc++]]; if (s.flags & SF_CONSTANT) lispError(`Cannot assign to the constant ${jsOf(s.name)}`); s.value = S[--sp]; break; }
            case 6: { const s = consts[ip[pc++]], f = s.fn; if (f === NIL || f instanceof Cons) undefinedFn(s); S[sp++] = f; break; }
            case 7: sp--; break;                                                                            // POP
            case 8: S[sp] = S[sp - 1]; sp++; break;                                                         // DUP
            case 9: {                                                                                       // JMP
              const to = ip[pc];
              if (to <= pc && (attention || --ticks < 0)) {
                ticks = 2000; pc = to; FI[4 * (fp - 1)] = pc; M.sp = sp; M.fp = fp;
                const w = attend(EXEC, 0, false, NIL);
                if (w === 1) return NIL;
                if (w === 2) { sp = M.sp; fp = M.fp; act = me.act; n = me.n; tail = me.tail; r = me.r; closure = null; if (act === EXEC) break run; continue run; }
              }
              if (to <= pc && (code.js !== null ? JIT.on : (code.hot += 0.2) > JIT.threshold && heat(code))) { pc = to; act = EXEC; continue run; }
              pc = to; break;
            }
            case 10: pc = S[--sp] === NIL ? ip[pc] : pc + 1; break;                                         // JNIL
            case 11: pc = S[--sp] !== NIL ? ip[pc] : pc + 1; break;                                         // JNNIL
            case 12: {                                                                                      // CALL
              n = ip[pc++];
              const slot = sp - n - 1, fn = S[slot];
              FI[4 * fp - 4] = pc;
              if (fn instanceof Clo) {
                const c = fn.code;
                if (c.simple && n === c.nreq && fp < fpLimit && sp <= spLimit && 4 * fp + 8 <= FI.length && --ticks >= 0) {
                  base = slot + 1; const at = 4 * fp; FC[fp++] = fn; FI[at] = 0; FI[at + 1] = base; FI[at + 2] = M.spsp;
                  closure = fn; code = c; ip = c.ip; consts = c.consts; pc = 0;
                  if (c.js !== null || (++c.hot > JIT.threshold && heat(c))) { act = EXEC; continue run; }
                  break;
                }
              } else if (fn instanceof Prim && fn.ctl === 0 && n >= fn.min && (n <= fn.max || fn.max < 0)) {
                M.sp = sp; M.fp = fp; tail = false;
                const v = invoke(fn, S, sp, n);
                if (!fn.mv) M.mvc = 1;
                sp = slot; S[sp++] = v;
                break;
              }
              tail = false; act = CALLING;
              continue run;
            }
            case 13: n = ip[pc++]; FI[4 * fp - 4] = pc; tail = true; act = CALLING; continue run;           // TAILCALL
            case 14: M.mvc = 1;                                                                             // RET
            // falls through
            case 34: {                                                                                      // RETV
              r = S[sp - 1]; sp = base - 1; fp--;
              if (fp > stop) {
                const f = FC[fp - 1], at = 4 * fp - 4;
                if (f instanceof Clo && FI[at] >= 0) { S[sp++] = r; pc = FI[at]; base = FI[at + 1]; closure = f; code = f.code; ip = code.ip; consts = code.consts; if (code.js !== null && code.entry[pc] >= 0) { act = EXEC; continue run; } break; }
              }
              act = DELIVER;
              continue run;
            }
            case 15: { const k = ip[pc++], c = ip[pc++]; sp -= c; S[sp] = new Clo(consts[k], c ? S.slice(sp, sp + c) : []); sp++; break; }
            case 16: S[sp - 1] = new Cons(S[sp - 1], NIL); break;                                           // BOX
            case 17: S[sp - 1] = S[sp - 1].a; break;                                                        // UNBOX
            case 18: { const v = S[--sp]; S[sp - 1].a = v; S[sp - 1] = v; break; }                          // BOXSET
            case 19: { const s = consts[ip[pc++]], k = M.spsp; if (k >= 1000000) lispError("special binding stack exhausted"); SY[k] = s; SO[k] = s.value; M.spsp = k + 1; s.value = S[--sp]; break; }
            case 20: { let k = ip[pc++], h = M.spsp; while (k-- > 0) { h--; SY[h].value = SO[h]; } M.spsp = h; break; }   // UNBIND
            case 21: { const v = S[sp - 1]; sp -= ip[pc++]; S[sp - 1] = v; break; }                         // SLIDE
            case 22: { const v = S[sp - 1]; S[sp - 1] = v instanceof Cons ? v.a : car(v); break; }          // CAR
            case 23: { const v = S[sp - 1]; S[sp - 1] = v instanceof Cons ? v.d : cdr(v); break; }          // CDR
            case 24: { const d = S[--sp]; S[sp - 1] = new Cons(S[sp - 1], d); break; }                      // CONS
            case 25: { const b = S[--sp]; S[sp - 1] = S[sp - 1] === b ? T : NIL; break; }                   // EQ
            case 26: S[sp - 1] = S[sp - 1] === NIL ? T : NIL; break;                                        // NOT
            case 27: {                                                                                      // ADD
              const b = S[--sp], a = S[sp - 1];
              if (typeof a === "number" && typeof b === "number") { const s = a + b; S[sp - 1] = s <= MAXI && s >= -MAXI ? s : add(a, b); } else S[sp - 1] = a instanceof Flo && b instanceof Flo ? new Flo(a.v + b.v) : add(a, b);
              break;
            }
            case 28: {                                                                                      // SUB
              const b = S[--sp], a = S[sp - 1];
              if (typeof a === "number" && typeof b === "number") { const s = a - b; S[sp - 1] = s <= MAXI && s >= -MAXI ? s : sub(a, b); } else S[sp - 1] = a instanceof Flo && b instanceof Flo ? new Flo(a.v - b.v) : sub(a, b);
              break;
            }
            case 29: { const b = S[--sp], a = S[sp - 1]; S[sp - 1] = (typeof a === "number" && typeof b === "number" ? a < b : ltNum(a, b) < 0) ? T : NIL; break; }
            case 30: { const b = S[--sp], a = S[sp - 1]; S[sp - 1] = (typeof a === "number" && typeof b === "number" ? a > b : ltNum(a, b) > 0) ? T : NIL; break; }
            case 31: { const b = S[--sp], a = S[sp - 1]; S[sp - 1] = (typeof a === "number" && typeof b === "number" ? a <= b : ltNum(a, b) <= 0) ? T : NIL; break; }
            case 32: { const b = S[--sp], a = S[sp - 1]; S[sp - 1] = (typeof a === "number" && typeof b === "number" ? a >= b : ltNum(a, b) >= 0) ? T : NIL; break; }
            case 33: { const b = S[--sp], a = S[sp - 1]; S[sp - 1] = (typeof a === "number" && typeof b === "number" ? a === b : numEqual(a, b)) ? T : NIL; break; }
            case 35: {                                                                                      // MUL
              const b = S[--sp], a = S[sp - 1];
              if (typeof a === "number" && typeof b === "number") { const s = a * b; S[sp - 1] = s <= MAXI && s >= -MAXI ? s + 0 : mul(a, b); } else S[sp - 1] = a instanceof Flo && b instanceof Flo ? new Flo(a.v * b.v) : mul(a, b);
              break;
            }
            case 36: { const b = S[--sp]; S[sp - 1] = fxadd(S[sp - 1], b); break; }
            case 37: { const b = S[--sp]; S[sp - 1] = fxsub(S[sp - 1], b); break; }
            case 38: { const b = S[--sp]; S[sp - 1] = fxmul(S[sp - 1], b); break; }
            case 39: S[sp - 1] = fxadd(S[sp - 1], 1); break;
            case 40: S[sp - 1] = fxsub(S[sp - 1], 1); break;
            case 41: { const b = S[--sp]; S[sp - 1] = S[sp - 1] < b ? T : NIL; break; }
            case 42: { const b = S[--sp]; S[sp - 1] = S[sp - 1] > b ? T : NIL; break; }
            case 43: { const b = S[--sp]; S[sp - 1] = S[sp - 1] <= b ? T : NIL; break; }
            case 44: { const b = S[--sp]; S[sp - 1] = S[sp - 1] >= b ? T : NIL; break; }
            case 45: { const b = S[--sp]; S[sp - 1] = S[sp - 1] === b ? T : NIL; break; }
            case 46: { const b = S[--sp]; S[sp - 1] = iand(S[sp - 1], b); break; }
            case 47: { const b = S[--sp]; S[sp - 1] = ior(S[sp - 1], b); break; }
            case 48: { const b = S[--sp]; S[sp - 1] = ixor(S[sp - 1], b); break; }
            case 49: case 50: {                                                                             // REMFX MODFX
              const y = S[--sp], x = S[sp - 1];
              if (y === 0) lispError("Division by zero");
              if (typeof x === "number" && typeof y === "number") { let m = x % y + 0; if (ip[pc - 1] === 50 && m !== 0 && (m < 0) !== (y < 0)) m += y; S[sp - 1] = m; } else { idiv(x, y, ip[pc - 1] === 50 ? 0 : 2); S[sp - 1] = rem(); }
              break;
            }
            case 51: S[sp - 1] = fxash(S[sp - 1], ip[pc++]); break;                                         // ASHFX
            case 52: { const b = S[--sp]; S[sp - 1] = new Flo(S[sp - 1].v + b.v); break; }
            case 53: { const b = S[--sp]; S[sp - 1] = new Flo(S[sp - 1].v - b.v); break; }
            case 54: { const b = S[--sp]; S[sp - 1] = new Flo(S[sp - 1].v * b.v); break; }
            case 55: { const d = S[--sp].v; if (d === 0) lispError("Division by zero"); S[sp - 1] = new Flo(S[sp - 1].v / d); break; }
            case 56: { const b = S[--sp]; S[sp - 1] = S[sp - 1].v < b.v ? T : NIL; break; }
            case 57: { const b = S[--sp]; S[sp - 1] = S[sp - 1].v > b.v ? T : NIL; break; }
            case 58: { const b = S[--sp]; S[sp - 1] = S[sp - 1].v <= b.v ? T : NIL; break; }
            case 59: { const b = S[--sp]; S[sp - 1] = S[sp - 1].v >= b.v ? T : NIL; break; }
            case 60: { const b = S[--sp]; S[sp - 1] = S[sp - 1].v === b.v ? T : NIL; break; }
            case 61: S[sp - 1] = new Flo(Number(S[sp - 1])); break;                                         // FIXTOFL
            case 62: S[sp - 1] = S[sp - 1].a; break;                                                        // CARX
            case 63: S[sp - 1] = S[sp - 1].d; break;                                                        // CDRX
            case 64: { const i = S[--sp], x = S[sp - 1]; S[sp - 1] = isVec(x) && typeof i === "number" && i >= 0 && i < x.length ? x[i] : aref2(x, i); break; }
            case 65: { const i = S[--sp]; S[sp - 1] = S[sp - 1][i]; break; }                                // SVREFX
            case 66: {                                                                                      // SVSET
              let x = S[--sp]; const i = S[--sp], v = S[sp - 1];
              if (isVec(v) && typeof i === "number" && i >= 0 && i < v.length) v[i] = x; else { sp++; x = aset3(v, i, x); sp--; }
              S[sp - 1] = x;
              break;
            }
            case 67: { const x = S[--sp], i = S[--sp]; S[sp - 1][i] = x; S[sp - 1] = x; break; }            // SVSETX
            case 68: { const i = S[--sp], s = S[sp - 1]; S[sp - 1] = s instanceof Str && typeof i === "number" && i >= 0 && i < strLen(s) ? mkChar(strRef(s, i)) : aref2(s, i); break; }
            case 69: if (!isFix(S[sp - 1])) typeError("FIXNUM", S[sp - 1]); break;                          // CHKFIX
            case 70: { const k = ip[pc++]; if (!isType(k, S[sp - 1])) typeError(TYPES[k] || "?", S[sp - 1]); break; }
            case 71: { const c = consts[ip[pc++]], x = S[sp - 1]; if (!isFix(x) || x < c.a || x > c.d) typeError(`(INTEGER ${c.a} ${c.d})`, x); break; }
            case 72: {                                                                                      // WRAP
              const k = ip[pc++], w = wrapFix(k, S[sp - 1]);
              if (w !== null) { S[sp - 1] = w; break; }
              slowOp(fp, sp, pc, 1, false); fp++; S[sp] = WRAP[k].fn; S[sp + 1] = S[sp - 1]; sp += 2; n = 1; tail = false; act = CALLING; continue run;
            }
            case 73: {                                                                                      // CHKUNDEF
              const c = consts[ip[pc++]];
              if (S[sp - 1] !== c.a) break;
              slowOp(fp, sp, pc, 1, false); fp++; S[sp] = c.d.a.fn; S[sp + 1] = c.d.d; sp += 2; n = 1; tail = false; act = CALLING; continue run;
            }
            case 79: {                                                                                      // IXCHK
              const c = consts[ip[pc++]], x = S[sp - 1], lo = c.a, hi = c.d.a;
              if (isFix(x) && x >= lo && (hi === NIL || x <= hi)) { S[sp - 1] = sub(x, lo); break; }
              slowOp(fp, sp, pc, 1, false); fp++; S[sp] = c.d.d.a.fn; S[sp + 1] = x; S[sp + 2] = lo; S[sp + 3] = hi; S[sp + 4] = c.d.d.d; sp += 5; n = 4; tail = false; act = CALLING; continue run;
            }
            case 94: {                                                                                      // BINDFL
              const c = consts[ip[pc++]], k = M.spsp;
              if (k + 2 > 1000000) lispError("special binding stack exhausted");
              SY[k] = c.a; SO[k] = c.a.value; c.a.value = c.d.a;
              SY[k + 1] = c.d.d; SO[k + 1] = c.d.d.value; M.spsp = k + 2;
              break;
            }
            default: {                           // the ones that may call a Lisp function with their operands
              const op = ip[pc - 1];
              let drop = 2, sym, flo = false;
              switch (op) {
                case 74: case 75: {                                                                         // CAREF CAREFAGG
                  const i = S[sp - 1], a = S[sp - 2];
                  if (isVec(a) && typeof i === "number" && i >= 0 && i < a.length - 1 && !(a[i] instanceof Sym)) { sp--; S[sp - 1] = a[i]; continue; }
                  sym = op === 74 ? FN.caref : FN.carefagg; break;
                }
                case 76: {                                                                                  // CASET
                  const v = S[sp - 1], i = S[sp - 2], a = S[sp - 3];
                  if (isVec(a) && typeof i === "number" && i >= 0 && i < a.length - 1 && !(a[i] instanceof Sym)) { a[i] = v; sp -= 2; S[sp - 1] = v; continue; }
                  sym = FN.caset; drop = 3; break;
                }
                case 77: case 78: {                                                                         // CDIV CREM
                  const b = S[sp - 1], a = S[sp - 2];
                  if (typeof a === "number" && typeof b === "number" && b !== 0) { sp--; S[sp - 1] = (op === 78 ? a % b : Math.trunc(a / b) * b === a - a % b ? Math.trunc(a / b) : idiv(a, b, 2)) + 0; continue; }
                  if (isFix(a) && isFix(b) && b !== 0) { const q = idiv(a, b, 2); if (isFix(q)) { sp--; S[sp - 1] = op === 78 ? rem() : q; continue; } }
                  sym = op === 77 ? FN.cdiv : FN.crem; break;
                }
                case 80: case 89: {                                                                         // AREF2 AREF2F
                  const a = S[sp - 3], i = md2(a, S[sp - 2], S[sp - 1]);
                  if (i >= 0 && (op === 80 || a.data[i] instanceof Flo)) { sp -= 2; S[sp - 1] = a.data[i]; continue; }
                  sym = FN.aref; drop = 3; flo = op === 89; break;
                }
                case 81: {                                                                                  // ASET2
                  const v = S[sp - 1], a = S[sp - 4], i = md2(a, S[sp - 3], S[sp - 2]);
                  if (i >= 0 && etypeOk(a.etype, v)) { a.data[i] = v; sp -= 3; S[sp - 1] = v; continue; }
                  sym = FN.aset; drop = 4; break;
                }
                case 82: { const b = S[sp - 1], a = S[sp - 2]; if (a instanceof Flo && b instanceof Flo && b.v !== 0) { sp--; S[sp - 1] = new Flo(a.v / b.v); continue; } sym = FN.div; break; }
                case 83: { const x = S[sp - 1]; if (x instanceof Flo && x.v >= 0) { S[sp - 1] = new Flo(Math.sqrt(x.v)); continue; } sym = FN.sqrt; drop = 1; break; }
                case 84: {                                                                                  // ZEROP
                  const x = S[sp - 1];
                  if (typeof x === "number") { S[sp - 1] = x === 0 ? T : NIL; continue; }
                  if (x instanceof Flo && x.v === x.v) { S[sp - 1] = x.v === 0 ? T : NIL; continue; }
                  sym = FN.zerop; drop = 1; break;
                }
                case 85: case 86: {                                                                         // FLOAT1 FLOAT2
                  const two = op - 85, x = S[sp - 1 - two];
                  if (x instanceof Flo) { sp -= two; continue; }
                  if (isFix(x)) { sp -= two; S[sp - 1] = new Flo(Number(x)); continue; }
                  sym = FN.float; drop = 1 + two; break;
                }
                case 87: {                                                                                  // DVREF
                  const i = S[sp - 1], v = S[sp - 2];
                  if (v instanceof Advec && v.disp === NIL && isVec(v.data) && typeof i === "number" && i >= 0 && i < v.data.length && v.data[i] instanceof Flo) { sp--; S[sp - 1] = v.data[i]; continue; }
                  sym = FN.aref; flo = true; break;
                }
                case 88: {                                                                                  // DVSET
                  const x = S[sp - 1], i = S[sp - 2], v = S[sp - 3];
                  if (v instanceof Advec && v.disp === NIL && isVec(v.data) && typeof i === "number" && x instanceof Flo && floatType(v.etype) && i >= 0 && i < v.data.length) { v.data[i] = x; sp -= 2; S[sp - 1] = x; continue; }
                  sym = FN.aset; drop = 3; break;
                }
                case 90: { const i = S[sp - 1], d = S[sp - 2].data; if (typeof i === "number" && i >= 0 && i < d.length) { sp--; S[sp - 1] = d[i]; continue; } sym = FN.aref; flo = true; break; }
                case 91: {                                                                                  // DVSETX
                  const x = S[sp - 1], i = S[sp - 2], d = S[sp - 3].data;
                  if (typeof i === "number" && x instanceof Flo && i >= 0 && i < d.length) { d[i] = x; sp -= 2; S[sp - 1] = x; continue; }
                  sym = FN.aset; drop = 3; break;
                }
                case 92: {                                                                                  // AREF2FX
                  const j = S[sp - 1], i = S[sp - 2], a = S[sp - 3], d = a.dims;
                  if (typeof i === "number" && typeof j === "number" && i >= 0 && i < d.a && j >= 0 && j < d.d.a) { sp -= 2; S[sp - 1] = a.data[i * d.d.a + j]; continue; }
                  sym = FN.aref; drop = 3; flo = true; break;
                }
                case 93: { const x = S[sp - 1]; if (x instanceof Flo) { S[sp - 1] = new Flo(Math.fround(x.v)); continue; } sym = FN.round32; drop = 1; break; }
                default: lispError(`VM: bad opcode ${op}`);
              }
              slowOp(fp, sp, pc, drop, flo); fp++;       // the operands stay where they are until the value comes
              S[sp] = sym.fn; for (let i = 0; i < drop; i++) S[sp + 1 + i] = S[sp - drop + i];
              sp += drop + 1; n = drop; tail = false; act = CALLING;
              continue run;
            }
          }
        }
      }
    } catch (e) {
      const wasJs = inJs && act === EXEC;
      inJs = false;
      if (wasJs) sp = M.sp;
      while (ctl.length > bottom && ctl[ctl.length - 1].js) ctl.length--;      // whatever the primitive was waiting for, it is over
      if (e instanceof Unwinding) { u = e; act = THROWING; M.sp = sp; M.fp = fp; continue; }
      if (e instanceof Blocked) {
        if (depth > 0) { if (e.kind === "event") { HOST.debug?.(e); e = new LispError("the terminal cannot be read here"); } else if (e.kind !== "file") throw e; else e = new LispError(`${e.until} has not been read from the disk yet: try again`); }
        else {
        M.sp = sp; M.fp = fp;                            // the call is done again when there is something to read
        me.act = CALLING; me.n = n; me.tail = tail; me.r = NIL;
        if (e.kind === "file") me.file = e.until; else if (e.kind === "event") { me.event = true; me.wake = e.until; } else me.input = INPUT.fed + 1;          // (what is there already was not enough: wait for more)
        saveProc();
        const next = pickReady(null);
        if (next === null) { idle(); return NIL; }
        loadProc(next); sp = M.sp; fp = M.fp; act = me.act; n = me.n; tail = me.tail; r = me.r; closure = null;
        continue;
        }
      }
      if (HOST.trace) HOST.trace(e);
      const msg = errorText(e);
      if (msg === null) throw e;
      if (depth > 0 && !(e instanceof LispError) && /exhausted/.test(msg)) {   // give the handler some JavaScript stack to run on
        if (!overflowDepth) overflowDepth = depth;
        if (depth > 1 && depth > overflowDepth * 0.8) throw e;
      }
      overflowDepth = 0;
      if (act === EXEC && fp > stop) FI[4 * fp - 4] = wasJs ? ip.length - 1 : pc;
      const fn = Q.signalError.fn, text = mkStr(msg);
      if (fn === NIL || fn instanceof Cons || Q.inSignal.value !== NIL) { u = new Unwinding(topEntry(), text, null); act = THROWING; continue; }
      growFrames(fp); FC[fp] = new Kont(K_ERROR, text); FI[4 * fp + 1] = sp; FI[4 * fp + 2] = M.spsp; fp++;
      dynbind(Q.inSignal, T);
      S[sp++] = fn; S[sp++] = text; n = 1; tail = false; act = CALLING; closure = null;
    }
  }
}
function slowOp(fp, sp, pc, drop, flo) {
  growFrames(fp);
  FI[4 * fp - 4] = pc; FC[fp] = new Kont(K_OP, drop, flo); FI[4 * fp + 1] = sp; FI[4 * fp + 2] = M.spsp;
}
export function invoke(p, S, sp, n) {
  const f = p.fn;
  if (p.va) return f(S, sp - n, n);
  switch (n) {
    case 0: return f();
    case 1: return f(S[sp - 1]);
    case 2: return f(S[sp - 2], S[sp - 1]);
    case 3: return f(S[sp - 3], S[sp - 2], S[sp - 1]);
    case 4: return f(S[sp - 4], S[sp - 3], S[sp - 2], S[sp - 1]);
    default: return f.apply(null, S.slice(sp - n, sp));
  }
}
/** parameters boxed in place (LREF i BOX LSET i) hold boxes now: take their values out again */
function unboxParams(k) {
  const code = FC[k].code, ip = code.ip, np = nparams(code), stop = FI[4 * k] < 0 ? ip.length : FI[4 * k], base = FI[4 * k + 1];
  for (let pc = 0; pc < ip.length && pc < stop;) {
    if (ip[pc] === 1 && pc + 4 < ip.length && ip[pc + 2] === 16 && ip[pc + 3] === 2 && ip[pc + 4] === ip[pc + 1] && ip[pc + 1] < np && pc + 4 < stop) {
      const at = base + ip[pc + 1];
      if (S[at] instanceof Cons) S[at] = S[at].a;
      pc += 5;
    } else pc += 1 + opArgs(ip[pc]);
  }
}
const ONE = new Set([0, 1, 2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 19, 20, 21, 51, 70, 71, 72, 73, 79, 94]);
export const OPS = 95;
/** the number of operands of an opcode, or -1 for a bad one */
export const opArgs = op => op < 0 || op >= OPS ? -1 : op === 15 ? 2 : ONE.has(op) ? 1 : 0;

// ---- safe points and the scheduler ---------------------------------------------------------------------------------------------------
/** at a call or a loop: 0 to go on, 1 to stop the outermost loop, 2 when the state was replaced (it is in ME) */
function attend(act, n, tail, r) {
  const p = me, now = nowMs();
  attention = false; pauseAt = now + 5;
  if (!noPreempt) {
    const hook = pollFinalizers() ? cl("%RUN-FINALIZERS") : p.interrupt && begun(p) ? cl("%PROCESS-RUN-INTERRUPTS") : null;
    if (hook) {
      if (hook.fn !== NIL && !(hook.fn instanceof Cons)) {
        let fn = hook.fn;
        if (hook === cl("%PROCESS-RUN-INTERRUPTS")) { p.interrupt = false; if (p.brk) { fn = p.brk; p.brk = null; } }
        const fp = M.fp;
        growFrames(fp); FC[fp] = new Kont(K_RESUME, { act, n, tail, r, vals: saveMV() }); FI[4 * fp + 1] = M.sp; FI[4 * fp + 2] = M.spsp; M.fp = fp + 1;
        S[M.sp++] = fn;
        p.act = CALLING; p.n = 0; p.tail = false; p.r = NIL;
        return 2;
      }
      p.interrupt = false;
    }
  }
  if (profEvery > 0) { if (now >= profNext) profileSample(now); pauseAt = Math.min(pauseAt, profNext); }
  if (p.interrupt && !noPreempt) attention = true;
  if (depth > 0) return 0;
  p.act = act; p.n = n; p.tail = tail; p.r = r;
  if (now >= deadline) { saveProc(); STATUS.why = "yield"; return 1; }
  if (!noPreempt && (p.arrested || now >= quantumEnd)) {
    quantumEnd = now + QUANTUM;
    const q = pickReady(p);
    if (q) { saveProc(); loadProc(q); return 2; }
    if (p.arrested) { saveProc(); idle(); return 1; }
  }
  return 0;
}
/** a process that has only just started has not made the CATCH that killing it throws to: its interrupts wait until it has */
const begun = p => p.initial || M.fp > 12 || ctl.some(e => e.kind === CATCH);
function idle() {                                        // nothing can run: say what to wait for
  let until = Infinity, input = false, reading = false;
  for (const p of procs) if (p && !p.parked && !p.arrested) { if (p.event) { input = true; until = Math.min(until, p.wake); } else if (p.file) reading = input = true; else if (p.input) input = true; else until = Math.min(until, p.wake); }
  STATUS.why = until < Infinity ? "sleep" : input ? "input" : "stuck"; STATUS.until = until; STATUS.input = input; STATUS.reading = reading;
}
/** the running process has returned (or failed): true when that was the initial one, else the state is another process's */
function finished(why) {
  const p = me;
  if (p.initial) { STATUS.why = why; return true; }
  procs[procs.indexOf(p)] = null; p.dead = true;
  const next = p.exitTo && !p.exitTo.dead ? p.exitTo : null;
  if (next) next.parked = false;
  const q = next || pickReady(null);
  if (q) loadProc(q); else { idle(); return true; }
  return false;
}
function processCall(code, arg) {
  const p = me;
  p.r = NIL; p.input = 0;
  switch (code) {
    case 14: {                                           // SLEEP
      const ms = toDouble(arg) * 1000;
      if (!(ms > 0)) return 0;
      if (depth > 0) { HOST.sleep ? HOST.sleep(ms) : busyWait(ms); return 0; }
      p.wake = nowMs() + ms;
      return 1;
    }
    case 15: {                                           // %PROCESS-YIELD
      if (depth > 0) return 0;
      const q = pickReady(p);
      if (q) p.r = T;
      return q || 0;
    }
    case 16: {                                           // %PROCESS-WAIT-YIELD
      p.waiting = true;
      if (depth > 0) { HOST.sleep ? HOST.sleep(5) : busyWait(5); return 0; }
      const now = nowMs();
      if (!procs.some(q => q && q !== p && ready(q, now) && !q.waiting)) p.wake = now + 5;
      return 1;
    }
    case 17: {                                           // %SG-SWITCH
      const t = findProc(arg);
      if (!t) lispError("Cannot switch to a finished stack group");
      if (t === p) return 0;
      if (depth > 0) lispError("Cannot switch stack groups here");
      p.parked = true; t.parked = false;
      return t;
    }
    case 18:                                             // GC: the page's own collector, if there is a way to ask for it
      if (!HOST.gc) { gcRecord(0, 0); p.r = heapUsed(); return 0; }
      if (depth > 0) { collect(false); p.r = heapUsed(); return 0; }
      return 2;                                          // (weak references are only cleared between two turns of the page)
    default: return 0;
  }
}
const heapUsed = () => HOST.heap ? HOST.heap() : 33554432;
let gcs = 0, gcMs = 0, gcLongest = 0, gcEvents = [];
function gcRecord(ms, before) { gcs++; gcMs += ms; gcLongest = Math.max(gcLongest, ms); gcEvents.unshift([ms, nowMs(), before, heapUsed()]); gcEvents.length = Math.min(gcEvents.length, 64); }
/** what is above the top of the stacks is garbage too */
function dropStale() { for (const p of procs) if (p) { const here = p === me && depth > 0; p.S.length = here ? M.sp : p.sp; p.FC.length = here ? M.fp : p.fp; } MV.fill(NIL, M.mvc); STATUS.value = NIL; }
/** collect garbage: what the program that runs the kernel does when RESUME answers "gc" */
export function collect(done = true) { const t = nowMs(), before = heapUsed(); dropStale(); HOST.gc(); gcRecord(nowMs() - t, before); if (pollFinalizers()) attention = true; if (done) for (const p of procs) if (p && p.gc) { p.gc = false; p.r = heapUsed(); } }
primCTL("GC", 18, 0);
prim("%GC-COUNT", () => gcs, 0); prim("%HEAP-USED", heapUsed, 0);
prim("%HEAP-INFO", () => listOf([Math.floor(heapUsed() / 2), Math.floor(heapUsed() / 2), heapUsed(), gcs]), 0);
prim("%GC-STATS", () => listOf([0, gcs, new Flo(0), new Flo(gcMs), new Flo(gcLongest)]), 0);
prim("%GC-HISTORY", () => listOf(gcEvents.map(([ms, end, before, after]) => listOf([T, new Flo(ms), new Flo((nowMs() - end) / 1000), before, after]))), 0);

// the statistical profiler: at a safe point every so often, the names of the innermost functions
let profEvery = 0, profNext = 0, profSamples = NIL;
function profileSample(now) {
  const names = [];
  for (let i = M.fp - 1; i >= 0 && names.length < 16; i--) if (FC[i] instanceof Clo) names.push(FC[i].code.name);
  profSamples = cons(listOf(names), profSamples); profNext = now + profEvery;
}
prim("%PROFILE-START", us => { profEvery = isFix(us) ? Number(us) / 1000 : 5; pauseAt = profNext = nowMs() + profEvery; profSamples = NIL; return T; }, 1);
prim("%PROFILE-STOP", () => { const l = profSamples; profEvery = 0; profSamples = NIL; return l; }, 0);
function busyWait(ms) { const t = nowMs() + ms; while (nowMs() < t); }

const smallProc = [131072, 1048576], bigProc = [1048576, 8388608];
prim("%PROCESS-CREATE", (fn, obj, parked) => { const p = newProc(fn, obj, ...smallProc); if (parked !== undefined && parked !== NIL) p.parked = true; return T; }, 2, 3);
primCTL("%SG-SWITCH", 17, 1);
prim("%SG-SET-EXIT-TO", p => { me.exitTo = findProc(p); return NIL; }, 1);
prim("%PROCESS-SYMBOL-VALUE", (obj, sym) => {
  const p = findProc(obj);
  if (!p || p === me) return NIL;
  for (let i = p.spsp - 1; i >= 0; i--) if (p.SY[i] === sym) return cons(T, p.SO[i]);
  return NIL;
}, 2);
prim("%PROCESS-CURRENT", () => me.obj, 0);
prim("%PROCESS-SET-CURRENT", o => me.obj = o, 1);
prim("%PROCESS-LIST", () => { let l = NIL; for (let i = procs.length - 1; i >= 0; i--) if (procs[i] && procs[i].obj !== NIL) l = cons(procs[i].obj, l); return l; }, 0);
prim("%PROCESS-ALIVE-P", p => bool(findProc(p) !== null), 1);
prim("%PROCESS-INFO", obj => {
  const p = findProc(obj);
  if (!p) return NIL;
  const now = nowMs(), us = p.runUs + (p === me ? (now - p.tIn) * 1000 : 0);
  const st = p === me ? "RUN" : p.arrested ? "ARRESTED" : p.waiting ? "WAIT" : !p.parked && ready(p, now) ? "READY" : "BLOCKED";
  return cons(p.id, list3(Math.floor(us), p.switches, kw(st)));
}, 1);
primCTL("%PROCESS-YIELD", 15, 0);
primCTL("%PROCESS-WAIT-YIELD", 16, 0);
prim("%PROCESS-SET-WAITING", f => { me.waiting = f !== NIL; return f; }, 1);
prim("%PROCESS-INTERRUPT", obj => { const p = findProc(obj); if (!p) return NIL; p.interrupt = true; if (p === me) attention = true; else p.wake = Math.min(p.wake, nowMs()); return T; }, 1);
prim("%PROCESS-ARREST", (obj, flag) => {
  const p = findProc(obj);
  if (!p) return NIL;
  if (p.initial && flag !== NIL) lispError("The initial process cannot be arrested");
  p.arrested = flag !== NIL;
  if (p === me && p.arrested) attention = true;
  return T;
}, 2);
prim("%PROCESS-COUNT", live, 0);
prim("%PREEMPT-INHIBIT", d => { noPreempt = Math.max(0, noPreempt + needIx(d)); if (!noPreempt && (me.interrupt || me.arrested)) attention = true; return noPreempt; }, 1);
prim("%STDIN-WAIT", () => NIL, 1);                       // a READ that waits lets the other processes run anyway
primCTL("SLEEP", 14, 1);

// ---- control primitives done in the loop
primCTL("FUNCALL", 1, 1, -1); primCTL("APPLY", 2, 1, -1); primCTL("%MULTIPLE-VALUE-CALL", 3, 1, -1);
primCTL("%CATCH", 4, 2); primCTL("THROW", 5, 2); primCTL("%BLOCK", 6, 1); primCTL("%RETURN-FROM", 7, 2); primCTL("%RETURN-FROM-MV", 8, 2);
primCTL("%UNWIND-PROTECT", 9, 2); primCTL("%PROGV", 10, 3); primCTL("%ERROR-TO-TOP", 11, 1); primCTL("%FRAME-RETURN", 12, 2); primCTL("%FRAME-RESTART", 13, 1);
prim("%FRAME-RESUMABLE-P", k => { k = needIx(k); return bool(k >= 0 && k < M.fp && FC[k] instanceof Clo); }, 1);
primVAMV("VALUES", (S, at, n) => {
  if (n > 256) lispError("too many values");
  for (let i = 0; i < n; i++) MV[i] = S[at + i];
  M.mvc = n;
  return n ? S[at] : NIL;
}, 0);
primMV("VALUES-LIST", l => restoreMV(NIL, listValues(l)), 1);
prim("%BACKTRACE", max => {
  max = typeof max === "number" ? max : 100;
  const out = [];
  for (let i = M.fp - 1; i >= 0 && out.length < max; i--) {
    const f = FC[i];
    if (!(f instanceof Clo)) continue;
    let args = NIL;
    for (let k = nparams(f.code) - 1, b = FI[4 * i + 1]; k >= 0; k--) args = cons(S[b + k], args);
    out.push(cons(f, list3(f.code.name, args, i)));
  }
  let l = NIL;
  for (let i = out.length - 1; i >= 0; i--) l = cons(out[i], l);
  return l;
}, 0, 1);
const exit = code => { flushAll(); throw new Exit(typeof code === "number" ? code : 0); };
prim("EXIT", exit, 0, 1); prim("QUIT", exit, 0, 1);

// ---- running a program ----------------------------------------------------------------------------------------------------------------
/** start the initial process with the function FN and no arguments */
export function start(fn, args = []) {
  if (me && !me.saved) unbindTo(0);
  procs = []; rr = 0;
  const p = newProc(fn, NIL, ...bigProc);
  p.initial = true; p.S = [fn, ...args]; p.sp = args.length + 1; p.n = args.length;
  depth = 0; loadProc(p); p.fresh = true;
}
/** run for about BUDGET milliseconds.  The answer (also STATUS.why): "yield" (more to do), "sleep" (until STATUS.until, by performance.now),
    "input" (nothing to do until something is typed), "done", or "error" (STATUS.value is the message) */
export function resume(budget) {
  const now = nowMs();
  deadline = now + budget; quantumEnd = now + QUANTUM;
  if (me && me.fresh) me.fresh = false;
  else { const p = pickReady(null); if (!p) { idle(); return STATUS.why; } p.input = 0; loadProc(p); }
  loop(0, me.act, me.n, me.tail, me.r);
  return STATUS.why;
}
/** make the initial process call FN, a function of no arguments, wherever it is, and then go on (without FN: %PROCESS-RUN-INTERRUPTS) */
export function interruptMain(fn = null) { const p = procs.find(q => q && q.initial); if (p) { p.brk = fn; p.interrupt = true; p.wake = 0; attention = true; } }
/** the terminal's events, oldest first: each a function that makes the Lisp object */
export const EVENTS = [];
EVENTS.asked = 0;                                       // when the Lisp last looked at them
prim("%TERM-READ-EVENT", ms => {
  EVENTS.asked = nowMs();
  if (EVENTS.length) { me.until = -1; return EVENTS.shift()(); }
  if (!HOST.screen) return cons(kw("EOF"), NIL);
  const now = nowMs();
  if (me.until < 0) me.until = typeof ms === "number" && ms >= 0 ? now + ms : Infinity;
  if (now >= me.until) { me.until = -1; return NIL; }
  HOST.flush();
  throw new Blocked("event", me.until);
}, 1);
/** the file that a process waits for (HOST.readFile threw Blocked("file", path)) can be read now, or is known not to be there */
export function fileArrived(path) { for (const p of procs) if (p && p.file === path) p.file = null; }
/** call a Lisp function now, from outside any process (while the image is set up) */
export function callOutside(fn, args) { start(NIL); me.fresh = false; M.sp = 0; return call(fn, args); }
export { Code, Ratio, icmp };
/** the names of the running functions, innermost first (for finding faults in the kernel) */
export function backtraceText(max) {
  const names = [];
  for (let i = M.fp - 1; i >= 0 && names.length < max; i--) if (FC[i] instanceof Clo) names.push(nameOf(FC[i].code.name));
  return names.join(" < ");
}
