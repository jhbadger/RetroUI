// The translator: what src/jit_*.c is to the C kernel.  A function that has been called often, or has a loop that has gone round often,
// is translated from bytecode to JavaScript.
//
// The JavaScript works on the same stacks as the interpreter in vm.js, so that the two can change places at any call: a translated
// function keeps its variables in JavaScript variables (s0, s1 ... for the places of its frame) and writes them to the stack S before it
// calls Lisp, which it does by returning to the loop.  What is rare or hard is left to the interpreter: the function puts everything back
// on the stack and returns with the place of the instruction (a "retreat").
// It is called as js(S, base, F, l): F the closure's own values, l the label to start at.  The answer is the number of arguments of a call
// whose function and arguments are on the stack, or one of the codes below; M.pc, M.sp, M.r and M.n carry the rest.
import { NIL, UNBOUND, Cons, Sym, Flo, Str, Char, Clo, Prim, Struct, MAXI, SF_CONSTANT, lispError, jsOf, isFix, mkChar, strLen, strRef, car, cdr } from "./types.js";
import { M, T, prim } from "./state.js";
import { add, sub, mul, cmp, numEqual, fxadd, fxsub, fxmul, fxash, iand, ior, ixor, idiv, rem } from "./numbers.js";
import { aref2, etypeOk } from "./arrays.js";
import { opArgs, md2, isType, undefinedFn, bindOverflow } from "./vm.js";

export const RETURN = -1, TAILCALL = -2, RETREAT = -3, PAUSE = -4;
export const JIT = { on: true, threshold: 200, count: 0 };

/** the functions that may have to wait for typing: only the loop can call them, since only it can stop */
const WAITS = /^(%C-)?(READ|PEEK|LISTEN|CLEAR)|^%READ|^%LOAD|LISTEN|OPEN|FASL-READ|READ-EVENT/;
const H = {
  NIL, T, UNBOUND, Cons, Flo, Clo, Str, Struct, M, add, sub, mul, cmp, numEqual, fxadd, fxsub, fxmul, fxash, iand, ior, ixor, aref2, md2, isType, isFix, mkChar, strLen, strRef, car, cdr, bindOverflow, etypeOk,
  G(s) { const f = s.fn; return f === NIL || f instanceof Cons ? undefinedFn(s) : f; },
  unbound(s) { return lispError(`The variable ${jsOf(s.name)} is unbound`); },
  setg(s, v) { if (s.flags & SF_CONSTANT) lispError(`Cannot assign to the constant ${jsOf(s.name)}`); s.value = v; },
  remfx(x, y, mode) {
    if (y === 0) lispError("Division by zero");
    if (typeof x === "number" && typeof y === "number") { let m = x % y + 0; if (mode === 0 && m !== 0 && (m < 0) !== (y < 0)) m += y; return m; }
    idiv(x, y, mode); return rem();
  },
  dzero() { lispError("Division by zero"); },
};
const HEAD = `"use strict";const {${Object.keys(H).join(",")}}=H,N=NIL,isVec=Array.isArray;`;

const DELTA = new Int8Array(95);                         // how many values an instruction leaves less what it takes, for the ones without a rule
for (const [d, ops] of [[1, [0, 1, 3, 4, 6, 8]], [-1, [2, 5, 7, 10, 11, 14, 18, 19, 24, 25, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 52, 53, 54, 55, 56, 57, 58, 59, 60, 64, 65, 68, 74, 75, 77, 78, 82, 86, 87, 90]],
  [-2, [66, 67, 76, 80, 88, 89, 91, 92]], [-3, [81]]]) for (const op of ops) DELTA[op] = d;
const delta = (ip, pc) => { const op = ip[pc]; return op === 12 || op === 13 || op === 21 ? -ip[pc + 1] : op === 15 ? 1 - ip[pc + 2] : DELTA[op]; };
const REL = { 29: "<", 30: ">", 31: "<=", 32: ">=", 33: "===", 41: "<", 42: ">", 43: "<=", 44: ">=", 45: "===", 56: "<", 57: ">", 58: "<=", 59: ">=", 60: "===" };

/** translate CODE; false when it cannot be done */
export function translate(code) {
  const ip = code.ip, C = code.consts, np = code.nreq + code.nopt + (code.rest ? 1 : 0), len = ip.length;
  if (len > 12000) return false;
  // the depth of the stack at every instruction, the instructions that are jumped to, and the ones where the loop comes back
  const depth = new Int32Array(len).fill(-1), target = new Uint8Array(len), entry = new Int32Array(len).fill(-1), work = [0];
  depth[0] = np;
  let max = np;
  const back = new Uint8Array(len);
  back[0] = 1;
  while (work.length) {
    for (let pc = work.pop(), d = depth[pc]; ;) {
      const op = ip[pc], next = pc + 1 + opArgs(op);
      d += delta(ip, pc);
      if (d > max) max = d;
      if (op >= 9 && op <= 11) { const to = ip[pc + 1]; target[to] = 1; if (to <= pc) back[to] = 1; if (depth[to] < 0) { depth[to] = d; work.push(to); } }
      if (op === 9 || op === 13 || op === 14 || op === 34 || depth[next] >= 0) break;
      depth[next] = d; pc = next;
    }
  }
  max += 2;
  const label = new Int32Array(len).fill(-1);
  let labels = 0;
  for (let pc = 0; pc < len; pc++) if (depth[pc] >= 0) { if (back[pc]) entry[pc] = labels++; if (target[pc]) label[pc] = labels++; }
  const setArg = new Uint8Array(np);                     // arguments that are assigned to
  for (let pc = 0; pc < len; pc += 1 + opArgs(ip[pc])) if (ip[pc] === 2 && ip[pc + 1] < np) setArg[ip[pc + 1]] = 1;

  const out = [], used = new Set(), prims = new Map();
  let st = [], temps = 0, otemps = 0;                 // ST: what is known of each place of the frame: {v: expression, k: kind, inS: the stack has it}
  // kinds: "" any object in v; "n" a JavaScript number; "f" a Flo; "d" v is the bare double of a float; "b" v is a condition; "g" the function of
  // the symbol in v; "l" not fetched from the stack yet
  const emit = s => out.push(s);
  const cst = k => { used.add(k); return "c" + k; };
  const lit = x => x < 0 ? `(${x})` : String(x);
  const constant = k => {
    const x = C[k];
    if (x === NIL) return { v: "N", k: "", inS: false };
    if (x === T) return { v: "T", k: "", inS: false };
    if (typeof x === "number") return { v: lit(x), k: "n", inS: false };
    if (x instanceof Flo) return { v: cst(k), k: "f", inS: false, d: Object.is(x.v, -0) ? "(-0)" : Number.isFinite(x.v) ? lit(x.v) : null };
    return { v: cst(k), k: "", inS: false };
  };
  const isLit = e => e.k === "n" && /^\(?-?\d/.test(e.v);
  const isVar = (v, i) => v === "s" + i;
  function fetch(i) { const e = st[i]; if (e.k === "l") { emit(`s${i}=S[b+${i}];`); e.k = ""; e.v = "s" + i; } return e; }
  const boxed = e => e.k === "d" ? `new Flo(${e.v})` : e.k === "b" ? `(${e.v}?T:N)` : e.k === "g" ? `G(${e.v})` : e.v;
  /** the value of entry E as an object, evaluated now if that takes any doing */
  const val = e => boxed(e);
  const dbl = e => e.k === "d" || isLit(e) ? e.v : e.d ? e.d : `${e.v}.v`;
  const num = e => e.k === "n" ? "" : `typeof ${e.v}==="number"&&`;
  const push = (v, k = "") => { const i = st.length; emit(`s${i}=${v};`); st.push({ v: "s" + i, k, inS: false }); };
  const pop = () => { const e = fetch(st.length - 1); st.pop(); return e; };
  /** a value used more than once: make sure it is a variable or a constant */
  const simple = e => { if (e.k === "b" || e.k === "g" || e.k === "d") { const v = "o" + otemps++; emit(`${v}=${boxed(e)};`); return { v, k: e.k === "d" ? "f" : "" }; } return e; };
  function settle(i) { const e = fetch(i); if (!isVar(e.v, i)) { emit(`s${i}=${boxed(e)};`); e.k = e.k === "d" ? "f" : e.k === "b" || e.k === "g" ? "" : e.k; e.v = "s" + i; e.d = undefined; } }
  function flush() { for (let i = 0; i < st.length; i++) settle(i); }
  /** write what the stack lacks */
  function spill(list = st, note = true) {
    let s = "";
    for (let i = 0; i < list.length; i++) { const e = list[i]; if (!e.inS) { s += `S[b+${i}]=${boxed(e)};`; if (note) e.inS = true; } }
    return s;
  }
  const retreat = (list, pc, how = RETREAT) => `{${spill(list, false)}M.sp=b+${list.length};M.pc=${pc};return ${how};}`;
  const jump = to => { const d = depth[to]; if (d !== st.length) throw new Error("jit: depth"); return `{l=${label[to]};continue;}`; };
  const fresh = (d, lazy) => { st = []; for (let i = 0; i < d; i++) st.push(lazy ? { v: "s" + i, k: "l", inS: true } : { v: "s" + i, k: "", inS: i < np && !setArg[i] }); };
  const temp = () => "d" + temps++;

  let live = false;                                      // does control reach this instruction from the one before
  for (let pc = 0, next; pc < len; pc = next) {
    const op = ip[pc], x = ip[pc + 1];
    next = pc + 1 + opArgs(op);
    if (depth[pc] < 0) { live = false; continue; }
    if (entry[pc] >= 0) {
      if (live) { flush(); emit(`l=${label[pc]};continue;`); }
      emit(`case ${entry[pc]}:`); fresh(depth[pc], true);
      if (label[pc] >= 0) { for (let i = 0; i < st.length; i++) fetch(i); emit(`case ${label[pc]}:`); fresh(depth[pc], false); }
      live = true;
    } else if (label[pc] >= 0) { if (live) flush(); emit(`case ${label[pc]}:`); fresh(depth[pc], false); live = true; }
    if (!live) continue;
    const d = st.length, before = st.slice();
    const follow = ip[next], condNext = next < len && (follow === 10 || follow === 11 || follow === 26) && entry[next] < 0 && label[next] < 0;
    /** leave a condition as the result */
    const test = c => { if (condNext) st.push({ v: c, k: "b", inS: false }); else push(`(${c}?T:N)`); };
    switch (op) {
      case 0: st.push(constant(x)); break;
      case 1: { const e = fetch(x); if (e.k === "b" || e.k === "g") settle(x); st.push({ v: e.v, k: e.k, inS: false, d: e.d }); break; }
      case 2: {
        const e = pop();
        for (let j = 0; j < st.length; j++) if (j !== x && st[j].k !== "l" && isVar(st[j].v, x)) settle(j);
        if (st[x] === undefined) throw new Error("jit: lset");
        if (isLit(e) || e.k === "d" || e.v === "N" || e.v === "T") st[x] = { v: e.v, k: e.k, inS: false };
        else { emit(`s${x}=${boxed(e)};`); st[x] = { v: "s" + x, k: e.k === "b" || e.k === "g" ? "" : e.k, inS: false }; }
        if (x < np) { settle(x); emit(`S[b+${x}]=s${x};`); st[x].inS = true; }
        break;
      }
      case 3: push(`F[${x}]`); break;
      case 4: { const c = cst(x); push(`${c}.value`); emit(`if(s${d}===UNBOUND)unbound(${c});`); break; }
      case 5: emit(`setg(${cst(x)},${val(pop())});`); break;
      case 6: { const f = C[x].fn; if (f === NIL || f instanceof Cons) push(`G(${cst(x)})`); else st.push({ v: cst(x), k: "g", inS: false, f }); break; }
      case 7: st.pop(); break;
      case 8: { settle(d - 1); const e = st[d - 1]; st.push({ v: e.v, k: e.k, inS: false }); break; }
      case 9:
        flush();
        if (x <= pc) emit(`if(--q<0)${retreat(st, x, PAUSE)}`);
        emit(jump(x)); live = false;
        break;
      case 10: case 11: {
        const e = pop();
        let c = e.k === "b" ? e.v : e.k === "n" || e.k === "f" || e.k === "d" ? "true" : `${val(e)}!==N`;
        flush();
        emit(`if(${op === 10 ? "!" : ""}(${c}))${x <= pc ? `{if(--q<0)${retreat(st, x, PAUSE)}l=${label[x]};continue;}` : jump(x)}`);
        break;
      }
      case 12: {
        const n = x, at = d - n - 1, g = st[at], p = g.k === "g" && g.f instanceof Prim ? g.f : null;
        if (p && p.ctl === 0 && n >= p.min && (n <= p.max || p.max < 0) && !WAITS.test(jsOf(p.name.name))) {
          for (let i = at + 1; i < d; i++) fetch(i);
          const c = g.v; prims.set(c, p);
          emit(`if(${c}.fn!==p${c})${retreat(before, pc)}`);
          const args = st.slice(at + 1), name = jsOf(p.name.name);
          st.length = at;
          const one = args.length === 1 && args[0];
          if (one && name === "CONSP") test(`${val(one)} instanceof Cons`);
          else if (one && name === "ATOM") test(`!(${val(one)} instanceof Cons)`);
          else if (one && (name === "NULL" || name === "NOT")) test(`${val(one)}===N`);
          else if (args.length === 2 && name === "EQ" ) test(`${val(args[0])}===${val(args[1])}`);
          else if (p.va) {
            emit(args.map((e, i) => `S[b+${max + i}]=${val(e)};`).join("") + `M.sp=b+${max + n};`);
            push(`f${c}(S,b+${max},${n})`); emit(`M.sp=b+${max};${p.mv ? "" : "M.mvc=1;"}`);
            break;
          } else push(`f${c}(${args.map(val).join(",")})`);
          if (!p.mv) emit("M.mvc=1;");
          break;
        }
        for (let i = at; i < d; i++) if (st[i].k !== "l" || !st[i].inS) fetch(i);
        if (entry[next] < 0) entry[next] = labels++;
        emit(`${spill()}M.sp=b+${d};M.pc=${next};return ${n};`);
        live = false;
        break;
      }
      case 13:
        emit(`${spill()}M.sp=b+${d};M.pc=${next};M.n=${x};return ${TAILCALL};`); live = false;
        break;
      case 14: emit(`M.r=${val(pop())};M.mvc=1;return ${RETURN};`); live = false; break;
      case 34: emit(`M.r=${val(pop())};return ${RETURN};`); live = false; break;
      case 15: { const c = ip[pc + 2], vs = []; for (let i = d - c; i < d; i++) vs.push(val(fetch(i))); st.length = d - c; push(`new Clo(${cst(x)},[${vs.join(",")}])`); break; }
      case 16: { const e = pop(); push(`new Cons(${val(e)},N)`); break; }
      case 17: { const e = pop(); push(`${val(e)}.a`); break; }
      case 18: { const v = simple(pop()), bx = pop(); emit(`${bx.v}.a=${v.v};`); push(v.v, v.k); break; }
      case 19: { const e = pop(), c = cst(x); emit(`t=M.spsp;if(t>=1000000)bindOverflow();M.SY[t]=${c};M.SO[t]=${c}.value;M.spsp=t+1;${c}.value=${val(e)};`); break; }
      case 20: emit(`for(t=M.spsp-${x};M.spsp>t;){const h=--M.spsp;M.SY[h].value=M.SO[h];}`); break;
      case 21: { const e = pop(); if (x === 0) { st.push(e); break; } st.length = d - 1 - x; push(val(e), e.k === "d" ? "f" : e.k === "b" || e.k === "g" ? "" : e.k); break; }
      case 22: { const e = simple(pop()); push(`${e.v} instanceof Cons?${e.v}.a:car(${e.v})`); break; }
      case 23: { const e = simple(pop()); push(`${e.v} instanceof Cons?${e.v}.d:cdr(${e.v})`); break; }
      case 24: { const b = pop(), a = pop(); push(`new Cons(${val(a)},${val(b)})`); break; }
      case 25: { const b = pop(), a = pop(); test(a.k === "d" || b.k === "d" ? "false" : `${val(a)}===${val(b)}`); break; }
      case 26: { const e = pop(); test(e.k === "b" ? `!(${e.v})` : `${val(e)}===N`); break; }
      case 27: case 28: case 35: case 36: case 37: case 38: {
        let b = pop(), a = pop();
        const o = op === 27 || op === 36 ? "+" : op === 28 || op === 37 ? "-" : "*", f = ["add", "sub", "mul"]["+-*".indexOf(o)];
        const fa = a.k === "d" || a.k === "f", fb = b.k === "d" || b.k === "f";
        if ((fa && fb) || (fa && isLit(b)) || (fb && isLit(a))) { const v = temp(); emit(`${v}=${dbl(a)}${o}${dbl(b)};`); st.push({ v, k: "d", inS: false }); break; }
        b = simple(b); a = simple(a);
        // one end of the range is enough when one operand is a constant
        const c = o !== "*" && isLit(b) ? parseFloat(b.v.replace(/[()]/g, "")) : null, up = c === null ? null : (o === "+") === (c >= 0);
        const range = up === null ? `(t=${a.v}${o}${b.v})<=${MAXI}&&t>=${-MAXI}` : up ? `(t=${a.v}${o}${b.v})<=${MAXI}` : `(t=${a.v}${o}${b.v})>=${-MAXI}`;
        push(`${num(a)}${num(b)}${range}?t${o === "*" ? "+0" : ""}:${op >= 36 ? "fx" : ""}${f}(${a.v},${b.v})`);
        break;
      }
      case 29: case 30: case 31: case 32: case 33: {
        let b = pop(), a = pop();
        const fa = a.k === "d" || a.k === "f", fb = b.k === "d" || b.k === "f";
        if (((fa && fb) || (fa && isLit(b)) || (fb && isLit(a))) && op !== 33) { test(`${dbl(a)}${REL[op]}${dbl(b)}`); break; }
        b = simple(b); a = simple(a);
        test(`(${num(a)}${num(b)}true?${a.v}${REL[op]}${b.v}:${op === 33 ? `numEqual(${a.v},${b.v})` : `cmp(${a.v},${b.v})${REL[op]}0`})`);
        break;
      }
      case 39: case 40: { const e = simple(pop()); push(`${num(e)}(t=${e.v}${op === 39 ? "+1" : "-1"})${op === 39 ? "<=" + MAXI : ">=" + -MAXI}?t:${op === 39 ? "fxadd" : "fxsub"}(${e.v},1)`); break; }
      case 41: case 42: case 43: case 44: case 45: { const b = pop(), a = pop(); test(`${val(a)}${REL[op]}${val(b)}`); break; }
      case 46: case 47: case 48: {
        const b = simple(pop()), a = simple(pop()), o = "&|^"[op - 46], small = e => isLit(e) && Math.abs(parseFloat(e.v.replace(/[()]/g, ""))) < 2 ** 31;
        push(`${num(a)}${num(b)}${small(a) ? "" : `(${a.v}|0)===${a.v}&&`}${small(b) ? "" : `(${b.v}|0)===${b.v}&&`}true?${a.v}${o}${b.v}:${["iand", "ior", "ixor"][op - 46]}(${a.v},${b.v})`);
        break;
      }
      case 49: case 50: {
        const b = simple(pop()), a = simple(pop());
        push(`${num(a)}${num(b)}${a.v}>=0&&${b.v}>0?${a.v}%${b.v}:remfx(${a.v},${b.v},${op === 50 ? 0 : 2})`);
        break;
      }
      case 51: { const e = simple(pop()); push(x < 0 && x > -32 ? `${num(e)}(${e.v}|0)===${e.v}?${e.v}>>${-x}:fxash(${e.v},${x})` : `fxash(${e.v},${x})`); break; }
      case 52: case 53: case 54: { const b = pop(), a = pop(), v = temp(); emit(`${v}=${dbl(a)}${"+-*"[op - 52]}${dbl(b)};`); st.push({ v, k: "d", inS: false }); break; }
      case 55: { const b = pop(), a = pop(), v = temp(); emit(`${v}=${dbl(b)};if(${v}===0)dzero();${v}=${dbl(a)}/${v};`); st.push({ v, k: "d", inS: false }); break; }
      case 56: case 57: case 58: case 59: case 60: { const b = pop(), a = pop(); test(`${dbl(a)}${REL[op]}${dbl(b)}`); break; }
      case 61: { const e = pop(), v = temp(); emit(`${v}=Number(${val(e)});`); st.push({ v, k: "d", inS: false }); break; }
      case 62: { const e = pop(); push(`${val(e)}.a`); break; }
      case 63: { const e = pop(); push(`${val(e)}.d`); break; }
      case 64: { const i = simple(pop()), v = simple(pop()); push(`isVec(${v.v})&&${num(i)}${i.v}>=0&&${i.v}<${v.v}.length?${v.v}[${i.v}]:aref2(${v.v},${i.v})`); break; }
      case 65: { const i = pop(), v = pop(); push(`${val(v)}[${val(i)}]`); break; }
      case 66: {
        const a = simple(pop()), i = simple(pop()), v = simple(pop());
        emit(`if(isVec(${v.v})&&${num(i)}${i.v}>=0&&${i.v}<${v.v}.length)${v.v}[${i.v}]=${a.v};else ${retreat(before, pc)}`);
        push(a.v, a.k); break;
      }
      case 67: { const a = simple(pop()), i = pop(), v = pop(); emit(`${val(v)}[${val(i)}]=${a.v};`); push(a.v, a.k); break; }
      case 68: { const i = simple(pop()), s = simple(pop()); push(`${s.v} instanceof Str&&${num(i)}${i.v}>=0&&${i.v}<strLen(${s.v})?mkChar(strRef(${s.v},${i.v})):aref2(${s.v},${i.v})`); break; }
      case 69: { const e = fetch(d - 1); if (e.k !== "n") { settle(d - 1); emit(`if(typeof s${d - 1}!=="number"&&!isFix(s${d - 1}))${retreat(st, pc)}`); } break; }
      case 70: {
        const e = fetch(d - 1);
        if ((x === 2 && (e.k === "d" || e.k === "f")) || (e.k === "n" && x < 2)) break;
        const s = e.k === "" || e.k === "f" || e.k === "n" ? e : (settle(d - 1), st[d - 1]);
        const c = x === 0 ? `typeof ${s.v}!=="number"&&!isFix(${s.v})` : x === 1 ? `typeof ${s.v}!=="number"&&typeof ${s.v}!=="bigint"` : x === 2 ? `!(${s.v} instanceof Flo)` : x === 5 ? `!(${s.v} instanceof Cons)`
          : x === 6 ? `!(${s.v} instanceof Cons)&&${s.v}!==N` : x === 9 ? `!(${s.v} instanceof Str)` : x === 10 ? `!isVec(${s.v})` : `!isType(${x},${s.v})`;
        emit(`if(${c})${retreat(st, pc)}`);
        if (x === 2) st[d - 1] = { ...s, k: "f" };
        break;
      }
      case 71: {
        const r = C[x]; settle(d - 1);
        if (typeof r.a !== "number" || typeof r.d !== "number") { emit(`if(!(isFix(s${d - 1})&&s${d - 1}>=${r.a}${typeof r.a === "bigint" ? "n" : ""}&&s${d - 1}<=${r.d}${typeof r.d === "bigint" ? "n" : ""}))${retreat(st, pc)}`); break; }
        emit(`if(!(typeof s${d - 1}==="number"&&s${d - 1}>=${r.a}&&s${d - 1}<=${r.d}))${retreat(st, pc)}`);
        break;
      }
      case 72: {
        settle(d - 1); const v = `s${d - 1}`;
        if (x >= 6) { emit(`if(!(typeof ${v}==="number"${x === 7 ? `&&${v}>=0` : ""}))${retreat(st, pc)}`); break; }
        emit(`if(typeof ${v}!=="number")${retreat(st, pc)}`);
        emit(`${v}=${[`(${v}<<24)>>24`, `${v}&255`, `(${v}<<16)>>16`, `${v}&65535`, `${v}|0`, `${v}>>>0`][x]};`); st[d - 1] = { v, k: "n", inS: false };
        break;
      }
      case 73: { settle(d - 1); emit(`if(s${d - 1}===${cst(x)}.a)${retreat(st, pc)}`); break; }
      case 74: case 75: {
        const i = simple(pop()), a = simple(pop());
        emit(`if(!(isVec(${a.v})&&${num(i)}${i.v}>=0&&${i.v}<${a.v}.length-1&&${a.v}[${i.v}].t!==1))${retreat(before, pc)}`);
        push(`${a.v}[${i.v}]`); break;
      }
      case 76: {
        const v = simple(pop()), i = simple(pop()), a = simple(pop());
        emit(`if(!(isVec(${a.v})&&${num(i)}${i.v}>=0&&${i.v}<${a.v}.length-1&&${a.v}[${i.v}].t!==1))${retreat(before, pc)}`);
        emit(`${a.v}[${i.v}]=${v.v};`); push(v.v, v.k); break;
      }
      case 78: { const b = simple(pop()), a = simple(pop()); emit(`if(!(${num(a)}${num(b)}${b.v}!==0))${retreat(before, pc)}`); push(`${a.v}%${b.v}+0`, "n"); break; }
      case 77: { const b = simple(pop()), a = simple(pop()); emit(`if(!(${num(a)}${num(b)}${b.v}!==0&&${a.v}<=4503599627370495&&${a.v}>=-4503599627370495))${retreat(before, pc)}`); push(`Math.trunc(${a.v}/${b.v})+0`, "n"); break; }
      case 79: {
        const c = C[x], lo = c.a, hi = c.d.a; settle(d - 1); const v = `s${d - 1}`;
        if (typeof lo !== "number" || (hi !== NIL && typeof hi !== "number")) { emit(retreat(st, pc)); live = false; break; }
        emit(`if(!(typeof ${v}==="number"&&${v}>=${lo}${hi === NIL ? "" : `&&${v}<=${hi}`}&&${v}<=${MAXI - Math.abs(lo)}))${retreat(st, pc)}`);
        if (lo !== 0) emit(`${v}=${v}-${lit(lo)};`); st[d - 1] = { v, k: "n", inS: false };
        break;
      }
      case 80: case 89: {
        const j = simple(pop()), i = simple(pop()), a = simple(pop());
        emit(`t=md2(${a.v},${i.v},${j.v});if(t<0${op === 89 ? `||!(${a.v}.data[t] instanceof Flo)` : ""})${retreat(before, pc)}`);
        push(`${a.v}.data[t]`, op === 89 ? "f" : ""); break;
      }
      case 81: {
        const v = simple(pop()), j = simple(pop()), i = simple(pop()), a = simple(pop());
        emit(`t=md2(${a.v},${i.v},${j.v});if(t<0||!etypeOk(${a.v}.etype,${v.v}))${retreat(before, pc)}${a.v}.data[t]=${v.v};`);
        push(v.v, v.k); break;
      }
      case 82: {
        const b0 = pop(), a0 = pop();
        const flo = e => e.k === "d" || e.k === "f", fa = flo(a0) || (isLit(a0) && !isLit(b0)), fb = flo(b0) || (isLit(b0) && !isLit(a0));
        const b = fb ? b0 : simple(b0), a = fa ? a0 : simple(a0), v = temp();
        const c = [fa ? "" : `${a.v} instanceof Flo`, fb ? "" : `${b.v} instanceof Flo`].filter(Boolean).join("&&") || "true";
        emit(`if(!(${c}&&${dbl(b)}!==0))${retreat(before, pc)}${v}=${dbl(a)}/${dbl(b)};`); st.push({ v, k: "d", inS: false }); break;
      }
      case 83: { const e0 = pop(), e = e0.k === "d" ? e0 : simple(e0), v = temp(); emit(`if(!(${e.k === "d" || e.k === "f" ? "" : `${e.v} instanceof Flo&&`}${dbl(e)}>=0))${retreat(before, pc)}${v}=Math.sqrt(${dbl(e)});`); st.push({ v, k: "d", inS: false }); break; }
      case 84: {
        const e = pop();
        if (e.k === "d" || e.k === "f") { emit(`if(${dbl(e)}!==${dbl(e)})${retreat(before, pc)}`); test(`${dbl(e)}===0`); break; }
        const s = simple(e); emit(`if(typeof ${s.v}!=="number")${retreat(before, pc)}`); test(`${s.v}===0`); break;
      }
      case 85: case 86: {
        if (op === 86) pop();
        const e = pop(), v = temp();
        if (e.k === "d" || e.k === "f") { st.push(e); break; }
        if (isLit(e)) { st.push({ v: e.v, k: "d", inS: false }); break; }
        const s = simple(e);
        emit(`if(typeof ${s.v}==="number")${v}=${s.v};else if(${s.v} instanceof Flo)${v}=${s.v}.v;else ${retreat(before, pc)}`); st.push({ v, k: "d", inS: false }); break;
      }
      case 87: {
        const i = simple(pop()), v = simple(pop());
        emit(`if(!(${v.v}.t===12&&${v.v}.disp===N&&isVec(${v.v}.data)&&${num(i)}${i.v}>=0&&${i.v}<${v.v}.data.length&&${v.v}.data[${i.v}] instanceof Flo))${retreat(before, pc)}`);
        push(`${v.v}.data[${i.v}]`, "f"); break;
      }
      case 88: {
        const a = simple(pop()), i = simple(pop()), v = simple(pop());
        emit(`if(!(${v.v}.t===12&&${v.v}.disp===N&&isVec(${v.v}.data)&&(${v.v}.etype===${FT[0]}||${v.v}.etype===${FT[1]})&&${num(i)}${a.v} instanceof Flo&&${i.v}>=0&&${i.v}<${v.v}.data.length))${retreat(before, pc)}`);
        emit(`${v.v}.data[${i.v}]=${a.v};`); push(a.v, "f"); break;
      }
      case 90: { const i = simple(pop()), v = simple(pop()); emit(`if(!(${num(i)}${i.v}>=0&&${i.v}<${v.v}.data.length))${retreat(before, pc)}`); push(`${v.v}.data[${i.v}]`, "f"); break; }
      case 91: { const a = simple(pop()), i = simple(pop()), v = simple(pop()); emit(`if(!(${num(i)}${a.v} instanceof Flo&&${i.v}>=0&&${i.v}<${v.v}.data.length))${retreat(before, pc)}${v.v}.data[${i.v}]=${a.v};`); push(a.v, "f"); break; }
      case 92: {
        const j = simple(pop()), i = simple(pop()), a = simple(pop());
        emit(`if(!(${num(i)}${num(j)}${i.v}>=0&&${i.v}<${a.v}.dims.a&&${j.v}>=0&&${j.v}<${a.v}.dims.d.a))${retreat(before, pc)}`);
        push(`${a.v}.data[${i.v}*${a.v}.dims.d.a+${j.v}]`, "f"); break;
      }
      case 93: {
        const e0 = pop(), v = temp(), e = e0.k === "d" ? e0 : simple(e0);
        if (e.k !== "d" && e.k !== "f") emit(`if(!(${e.v} instanceof Flo))${retreat(before, pc)}`);
        emit(`${v}=Math.fround(${dbl(e)});`); st.push({ v, k: "d", inS: false }); break;
      }
      default: for (let i = 0; i < d; i++) fetch(i); emit(retreat(before, pc)); live = false;      // (BINDFL: rare)
    }
    if (op === 94) { live = false; }
  }
  let decl = "";
  for (const k of used) decl += `const c${k}=C[${k}];`;
  for (const [c, p] of prims) decl += `const p${c}=P[${JSON.stringify(c)}],f${c}=p${c}.fn;`;
  let vars = "let t=0,q=400";
  for (let i = 0; i < max; i++) vars += `,s${i}=N`;
  for (let i = 0; i < otemps; i++) vars += `,o${i}=N`;
  for (let i = 0; i < temps; i++) vars += `,d${i}=0`;
  const body = `${HEAD}${decl}return function(S,b,F,l){${vars};for(;;)switch(l){${out.join("\n")}\ndefault:throw new Error("jit: label");}}`;
  try { code.js = new Function("H", "C", "P", body)(H, C, Object.fromEntries(prims)); } catch (e) { if (JIT.debug) JIT.debug(e, body); return false; }
  code.entry = entry; code.maxd = max; code.src = JIT.keep ? body : null;
  JIT.count++;
  return true;
}
import { AE_SINGLE, AE_DOUBLE } from "./types.js";
const FT = [AE_SINGLE, AE_DOUBLE];
prim("%JIT-CONFIGURE", (on, n) => { const was = JIT.on; JIT.on = on !== NIL; JIT.threshold = typeof n === "number" ? n : 200; return was ? T : 0; }, 2);
prim("%JIT-INFO", () => JIT.count, 0); prim("%JIT-STATE", () => JIT.on ? T : 0, 0);
prim("%JIT-FLOAT-VARIABLES", () => NIL, 0); prim("%JIT-SHADOW-SLOTS", () => NIL, 0);
void Sym; void Char;
