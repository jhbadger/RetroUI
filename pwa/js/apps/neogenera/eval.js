// The small evaluator of the kernel: the rest of src/eval.c.  The system runs on compiled code; this is behind %EVAL, #. and
// functions that were never compiled.
import { NIL, UNBOUND, EOF_OBJ, Cons, Sym, Str, EvalFn, SF_SPECIAL, SF_CONSTANT, cons, list1, listOf, toArray, jsOf, hooks, lispError, listLength } from "./types.js";
import { T, Q, M, bool, cl, kw, prim, primMV, needStr } from "./state.js";
import { openFile, closeStream } from "./streams.js";
import { readForm } from "./reader.js";
import { fnSymbol, symLockCheck, P, internName } from "./packages.js";
import { call, dynbind, unbindTo, enter, land, findEntry, Unwinding, signalNow, errorText, saveMV, restoreMV, listValues, nameOf, undefinedFn, E_BLOCK, E_CATCH, E_UNWIND, TAGBODY } from "./vm.js";

// the numbers that the image's symbols carry in their flags
const F = {};
["NONE", "QUOTE", "FUNCTION", "LAMBDA", "IF", "PROGN", "LET", "LETSTAR", "SETQ", "FLET", "LABELS", "MACROLET", "BLOCK", "RETURN_FROM", "TAGBODY", "GO", "CATCH",
  "UNWIND_PROTECT", "MV_CALL", "MV_PROG1", "DEFUN", "DEFMACRO", "DEFVAR", "DEFPARAMETER", "DEFCONSTANT", "DECLARE", "EVAL_WHEN", "THE", "LOCALLY", "AND", "OR",
  "COND", "WHEN", "UNLESS", "PROGV", "LTV"].forEach((n, i) => { F[n] = i; });

const lookup = (name, alist) => { for (; alist instanceof Cons; alist = alist.d) if (alist.a.a === name) return alist.a; return null; };
function lookupTagged(marker, name, funs) {
  for (; funs instanceof Cons; funs = funs.d) { const k = funs.a.a; if (k instanceof Cons && k.a === marker && k.d === name) return funs.a; }
  return null;
}
const LL = new Set([Q.optional, Q.rest, Q.body, Q.key, Q.aux, Q.allow, Q.whole, Q.environment]);
function mkFn(name, ll, body, vars, funs) {
  const f = new EvalFn(name, ll, body, vars, funs);
  let n = 0, l = ll;
  while (l instanceof Cons && l.a instanceof Sym && !LL.has(l.a)) { n++; l = l.d; }
  f.simple = l === NIL ? n : -1;
  return f;
}
function declaredSpecial(sym, body) {
  for (; body instanceof Cons; body = body.d) {
    const f = body.a;
    if (!(f instanceof Cons && f.a === Q.declare)) { if (f instanceof Str) continue; break; }
    for (let d = f.d; d instanceof Cons; d = d.d)
      if (d.a instanceof Cons && d.a.a === Q.special) for (let s = d.a.d; s instanceof Cons; s = s.d) if (s.a === sym) return true;
  }
  return false;
}
function evBody(body, vars, funs) { let r = NIL; M.mvc = 1; for (; body instanceof Cons; body = body.d) r = ev(body.a, vars, funs); return r; }
function bindVar(sym, val, vars, body) {
  if (!(sym instanceof Sym) || sym === NIL || sym === T) lispError("Bad variable name in binding");
  if ((sym.flags & SF_SPECIAL) || declaredSpecial(sym, body)) { dynbind(sym, val); return vars; }
  return cons(cons(sym, val), vars);
}
const second = x => x.d instanceof Cons ? x.d.a : NIL, third = x => x.d instanceof Cons && x.d.d instanceof Cons ? x.d.d.a : NIL;
/** bind a lambda list; DESTRUCTURE for a macro's */
function bindLL(ll, args, vars, funs, destructure, whole, body) {
  let p = ll, mode = Q.whole, kargs = NIL, allow = false, sawKey = false, sawRest = false;
  const known = [];
  const place = (v, val) => { vars = v instanceof Cons && destructure ? bindLL(v, val, vars, funs, true, NIL, body) : bindVar(v, val, vars, body); };
  const init = def => def === NIL ? NIL : ev(def, vars, funs);
  while (p instanceof Cons) {
    const item = p.a;
    p = p.d;
    if (LL.has(item)) {
      if (item === Q.rest || item === Q.body) {
        if (!(p instanceof Cons)) lispError("Malformed lambda list: nothing after &rest");
        vars = bindVar(p.a, args, vars, body); p = p.d; mode = Q.rest; sawRest = true;
      } else if (item === Q.key) { mode = Q.key; sawKey = true; kargs = args; const n = listLength(kargs); if (n < 0 || n & 1) lispError("Odd number of keyword arguments"); }
      else if (item === Q.allow) allow = true;
      else if (item === Q.whole) { if (p instanceof Cons) { vars = bindVar(p.a, whole === NIL ? args : whole, vars, body); p = p.d; } }
      else if (item === Q.environment) { if (p instanceof Cons) { vars = bindVar(p.a, NIL, vars, body); p = p.d; } }
      else mode = item;
      continue;
    }
    if (mode === Q.whole) {                               // a required parameter
      if (!(args instanceof Cons)) lispError(`Too few arguments in call (lambda list ${nameOf(ll)})`);
      const val = args.a;
      args = args.d; place(item, val);
    } else if (mode === Q.optional) {
      const given = args instanceof Cons, v = item instanceof Cons ? item.a : item;
      let val;
      if (given) { val = args.a; args = args.d; } else val = init(item instanceof Cons ? second(item) : NIL);
      place(v, val);
      if (item instanceof Cons && third(item) !== NIL) vars = bindVar(third(item), bool(given), vars, body);
    } else if (mode === Q.rest) lispError("Malformed lambda list: unexpected item after &rest");
    else if (mode === Q.key) {
      let v = item instanceof Cons ? item.a : item, key = null;
      if (v instanceof Cons) { key = v.a; v = second(v); }
      if (key === null) key = internName(jsOf(v.name), P.keyword);
      known.push(key);
      let q = kargs;
      while (q instanceof Cons && q.a !== key) q = q.d.d;
      const given = q instanceof Cons, val = given ? q.d.a : init(item instanceof Cons ? second(item) : NIL);
      vars = bindVar(v, val, vars, body);
      if (item instanceof Cons && third(item) !== NIL) vars = bindVar(third(item), bool(given), vars, body);
    } else vars = bindVar(item instanceof Cons ? item.a : item, init(item instanceof Cons ? second(item) : NIL), vars, body);
  }
  if (p !== NIL && p instanceof Sym && destructure) { vars = bindVar(p, args, vars, body); args = NIL; sawRest = true; }
  if (sawKey && !allow) {
    const aok = kw("ALLOW-OTHER-KEYS");
    let ok = false;
    for (let q = kargs; q instanceof Cons; q = q.d.d) if (q.a === aok && q.d.a !== NIL) ok = true;
    if (!ok) for (let q = kargs; q instanceof Cons; q = q.d.d) if (!known.includes(q.a) && q.a !== aok) lispError(`Unknown &KEY argument: ${nameOf(q.a)}`);
  }
  if (!sawRest && !sawKey && args !== NIL) lispError(`Too many arguments in call (lambda list ${nameOf(ll)})`);
  return vars;
}
function applyEvalFn(fn, args) {
  const h = M.spsp;
  let vars = fn.vars;
  try {
    if (fn.simple === -2) {                               // a macro function: (form env)
      if (args.length !== 2) lispError("macro function called with wrong arguments");
      vars = bindLL(fn.lambda, args[0] instanceof Cons ? args[0].d : NIL, vars, fn.funs, true, args[0], fn.body);
    } else if (fn.simple >= 0) {
      if (args.length !== fn.simple) lispError(`Wrong number of arguments to ${fn.name === NIL ? "#<anonymous function>" : nameOf(fn.name)}: expected ${fn.simple}, got ${args.length}`);
      let ll = fn.lambda;
      for (const a of args) { vars = bindVar(ll.a, a, vars, fn.body); ll = ll.d; }
    } else vars = bindLL(fn.lambda, listOf(args), vars, fn.funs, false, NIL, fn.body);
    const r = evBody(fn.body, vars, fn.funs);
    unbindTo(h);
    return r;
  } catch (e) { signalled(e); }
}
hooks.applyEvalFn = applyEvalFn;
/** A function that only passes its parameters on to a global function, (lambda (&rest args) (f x args)), as every generic function's
    is, needs no evaluator: the answer is [f, ...its arguments], for the machine to call without going deeper into JavaScript; or null */
hooks.passedOn = (fn, args) => {
  if (fn.plain === undefined) {
    fn.plain = null;
    const form = fn.body.a, own = [];
    let ll = fn.lambda, rest = null;
    if (fn.body.d !== NIL || !(form instanceof Cons) || !(form.a instanceof Sym) || form.a.flags >> 8 || lookup(form.a, fn.funs) || fn.simple === -2) return null;
    for (; ll instanceof Cons && ll.a instanceof Sym && !LL.has(ll.a); ll = ll.d) own.push(ll.a);
    if (ll instanceof Cons && ll.a === Q.rest && ll.d instanceof Cons && ll.d.a instanceof Sym && ll.d.d === NIL) { rest = ll.d.a; ll = NIL; }
    const parts = toArray(form.d);
    if (ll !== NIL || parts.some(x => x instanceof Cons) || [...own, rest].some(x => x && (x.flags & SF_SPECIAL))) return null;
    fn.plain = { f: form.a, own, rest, parts };
  }
  const { f, own, rest, parts } = fn.plain;
  if (f.fn === NIL || f.fn instanceof Cons || (rest ? args.length < own.length : args.length !== own.length)) return null;
  const out = [f.fn];
  for (const x of parts) {
    let v = x, i;
    if (x instanceof Sym && x !== NIL && x !== T) {
      if (x === rest) v = listOf(args.slice(own.length));
      else if ((i = own.indexOf(x)) >= 0) v = args[i];
      else { const c = lookup(x, fn.vars); v = c ? c.d : x.value; if (v === UNBOUND) return null; }
    }
    out.push(v);
  }
  return out;
};
/** an error is signalled in the innermost evaluator frame it passes, before any exit of the evaluator's is undone */
function signalled(e) { if (e instanceof Unwinding) throw e; const msg = errorText(e); if (msg === null || /exhausted/.test(msg)) throw e; signalNow(msg); }

const blockName = name => name instanceof Sym ? name : name.d.a;
function evLet(form, vars, funs, star) {
  const h = M.spsp, body = form.d instanceof Cons ? form.d.d : NIL;
  let inner = vars;
  const vals = [];
  const valueOf = (b, env) => b instanceof Cons && b.d instanceof Cons ? ev(b.d.a, env, funs) : NIL;
  for (let b = second(form); b instanceof Cons; b = b.d) {
    const v = valueOf(b.a, star ? inner : vars);
    if (star) inner = bindVar(b.a instanceof Cons ? b.a.a : b.a, v, inner, body); else vals.push(b.a instanceof Cons ? b.a.a : b.a, v);
  }
  for (let i = 0; i < vals.length; i += 2) inner = bindVar(vals[i], vals[i + 1], inner, body);
  const r = evBody(body, inner, funs);
  unbindTo(h);
  return r;
}
function evFlet(form, vars, funs, labels) {
  let env = funs;
  const cells = [];
  for (let b = form.d.a; b instanceof Cons; b = b.d) { const c = cons(fnSymbol(b.a.a), NIL); cells.push([c, b.a]); env = cons(c, env); }
  for (const [c, spec] of cells) c.d = mkFn(c.a, spec.d.a, list1(cons(Q.block, cons(blockName(spec.a), spec.d.d))), vars, labels ? env : funs);
  return evBody(form.d.d, vars, env);
}
/** run BODY with an exit of kind KIND in place; ON gets the exit when it comes here */
function withExit(kind, tag, body, on) {
  const e = enter(kind, tag);
  let r;
  try { r = body(e); } catch (x) {
    if (!(x instanceof Unwinding) || x.entry !== e) throw x;
    land(e);
    return on(x);
  }
  land1(e);
  return r;
}
function land1(e) { land(e); }
function evTagbody(form, vars, funs) {
  const token = cons(NIL, NIL);
  let env = funs, cur = form.d;
  for (let l = form.d; l instanceof Cons; l = l.d) if (!(l.a instanceof Cons)) env = cons(cons(cons(Q.go, l.a), cons(token, l.d)), env);
  while (cur !== null) cur = withExit(TAGBODY, token, () => { for (let l = cur; l instanceof Cons; l = l.d) if (l.a instanceof Cons) ev(l.a, vars, env); return null; }, x => x.value);
  M.mvc = 1;
  return NIL;
}
function evUnwind(form, vars, funs) {
  const e = enter(E_UNWIND, NIL);
  let r;
  try { r = ev(form.d.a, vars, funs); } catch (x) {
    if (x instanceof Unwinding) { land(e); evBody(form.d.d, vars, funs); }
    throw x;
  }
  const vals = saveMV();
  land(e);
  evBody(form.d.d, vars, funs);
  return restoreMV(r, vals);
}
function special(sf, form, vars, funs) {
  let r = NIL;
  switch (sf) {
    case F.QUOTE: M.mvc = 1; return form.d.a;
    case F.IF: {
      const t = ev(form.d.a, vars, funs), rest = form.d.d;
      if (t !== NIL) return ev(rest.a, vars, funs);
      if (rest.d instanceof Cons) return ev(rest.d.a, vars, funs);
      M.mvc = 1; return NIL;
    }
    case F.PROGN: case F.LOCALLY: return evBody(form.d, vars, funs);
    case F.LET: return evLet(form, vars, funs, false);
    case F.LETSTAR: return evLet(form, vars, funs, true);
    case F.SETQ:
      for (let l = form.d; l instanceof Cons; l = l.d.d) {
        const s = l.a;
        if (!(s instanceof Sym)) lispError("SETQ: not a symbol");
        if (!(l.d instanceof Cons)) lispError("SETQ: odd number of arguments");
        r = ev(l.d.a, vars, funs);
        const c = lookup(s, vars);
        if (c) c.d = r; else { if (s.flags & SF_CONSTANT) lispError(`Cannot assign to the constant ${jsOf(s.name)}`); s.value = r; }
      }
      M.mvc = 1; return r;
    case F.FUNCTION: {
      const arg = form.d.a;
      M.mvc = 1;
      if (arg instanceof Cons && arg.a === Q.lambda) return mkFn(NIL, arg.d.a, arg.d.d, vars, funs);
      const s = fnSymbol(arg), c = lookup(s, funs), f = c ? c.d : s.fn;
      if (f === NIL || f instanceof Cons) { if (f === NIL) lispError(`The function ${jsOf(s.name)} is undefined`); lispError(`${jsOf(s.name)} is a macro, not a function`); }
      return f;
    }
    case F.LAMBDA: M.mvc = 1; return mkFn(NIL, form.d.a, form.d.d, vars, funs);
    case F.FLET: return evFlet(form, vars, funs, false);
    case F.LABELS: return evFlet(form, vars, funs, true);
    case F.MACROLET: {
      let env = funs;
      for (let b = form.d.a; b instanceof Cons; b = b.d) { const f = mkFn(b.a.a, b.a.d.a, b.a.d.d, vars, funs); f.simple = -2; env = cons(cons(b.a.a, cons(Q.macroMarker, f)), env); }
      return evBody(form.d.d, vars, env);
    }
    case F.BLOCK: {
      const token = cons(NIL, NIL), env = cons(cons(cons(Q.block, form.d.a), token), funs);
      return withExit(E_BLOCK, token, () => evBody(form.d.d, vars, env), x => restoreMV(x.value, x.vals));
    }
    case F.RETURN_FROM: {
      const name = form.d.a, entry = lookupTagged(Q.block, name, funs);
      if (!entry) lispError(`RETURN-FROM: no block named ${nameOf(name)}`);
      M.mvc = 1;
      if (form.d.d instanceof Cons) r = ev(form.d.d.a, vars, funs);
      const e = findEntry(E_BLOCK, entry.d);
      if (!e) lispError(`RETURN-FROM: the block ${nameOf(name)} is no longer active`);
      throw new Unwinding(e, r, saveMV());
    }
    case F.TAGBODY: return evTagbody(form, vars, funs);
    case F.GO: {
      const tag = form.d.a, entry = lookupTagged(Q.go, tag, funs);
      if (!entry) lispError(`GO: no tag named ${nameOf(tag)}`);
      const e = findEntry(TAGBODY, entry.d.a);
      if (!e) lispError(`GO: the tagbody for ${nameOf(tag)} is no longer active`);
      throw new Unwinding(e, entry.d.d, null);
    }
    case F.CATCH: { const tag = ev(form.d.a, vars, funs); return withExit(E_CATCH, tag, () => evBody(form.d.d, vars, funs), x => restoreMV(x.value, x.vals)); }
    case F.UNWIND_PROTECT: return evUnwind(form, vars, funs);
    case F.MV_CALL: {
      const fn = ev(form.d.a, vars, funs), args = [];
      for (let a = form.d.d; a instanceof Cons; a = a.d) { const v = ev(a.a, vars, funs), vals = saveMV(); if (vals) args.push(...vals); else args.push(v); }
      return call(fn, args);
    }
    case F.MV_PROG1: { r = ev(form.d.a, vars, funs); const vals = saveMV(); evBody(form.d.d, vars, funs); return restoreMV(r, vals); }
    case F.PROGV: {
      const h = M.spsp;
      let syms = ev(form.d.a, vars, funs), vals = ev(form.d.d.a, vars, funs);
      for (; syms instanceof Cons; syms = syms.d) { dynbind(syms.a, vals instanceof Cons ? vals.a : UNBOUND); if (vals instanceof Cons) vals = vals.d; }
      r = evBody(form.d.d.d, vars, funs);
      unbindTo(h);
      return r;
    }
    case F.THE: return ev(form.d.d.a, vars, funs);
    case F.LTV: return ev(form.d.a, vars, funs);
    case F.DECLARE: M.mvc = 1; return NIL;
    case F.AND: case F.OR:
      r = bool(sf === F.AND); M.mvc = 1;
      for (let l = form.d; l instanceof Cons; l = l.d) {
        r = ev(l.a, vars, funs);
        if (l.d === NIL) break;
        if ((r === NIL) === (sf === F.AND)) { M.mvc = 1; break; }
      }
      return r;
    case F.WHEN: case F.UNLESS:
      if ((ev(form.d.a, vars, funs) !== NIL) === (sf === F.WHEN)) return evBody(form.d.d, vars, funs);
      M.mvc = 1; return NIL;
    case F.COND:
      M.mvc = 1;
      for (let l = form.d; l instanceof Cons; l = l.d) { const t = ev(l.a.a, vars, funs); if (t !== NIL) return l.a.d === NIL ? t : evBody(l.a.d, vars, funs); }
      return NIL;
    case F.EVAL_WHEN:
      for (let s = form.d.a; s instanceof Cons; s = s.d) if (s.a === Q.execute || (s.a instanceof Sym && jsOf(s.a.name) === "EVAL")) return evBody(form.d.d, vars, funs);
      M.mvc = 1; return NIL;
    case F.DEFUN: case F.DEFMACRO: {
      const name = form.d.a, macro = sf === F.DEFMACRO, s = macro ? name : fnSymbol(name);
      symLockCheck(s, macro ? "define a macro on" : "define a function on");
      let body = form.d.d.d;
      if (body instanceof Cons && body.a instanceof Str && body.d instanceof Cons) body = body.d;
      if (macro) { const f = mkFn(s, form.d.d.a, body, vars, funs); f.simple = -2; s.fn = cons(Q.macroMarker, f); }
      else s.fn = mkFn(s, form.d.d.a, list1(cons(Q.block, cons(name instanceof Sym ? name : s, body))), vars, funs);
      M.mvc = 1; return s;
    }
    case F.DEFVAR: case F.DEFPARAMETER: case F.DEFCONSTANT: {
      const s = form.d.a, rest = form.d.d, constant = sf === F.DEFCONSTANT;
      if (!(s.flags & (constant ? SF_CONSTANT : SF_SPECIAL))) symLockCheck(s, constant ? "define as a constant" : "define as a special variable");
      const flags = s.flags | SF_SPECIAL | (constant ? SF_CONSTANT : 0);
      if (constant || (rest instanceof Cons && (sf === F.DEFPARAMETER || s.value === UNBOUND))) s.value = ev(rest.a, vars, funs);
      s.flags = flags; M.mvc = 1;
      return s;
    }
    default: return lispError(`internal: unhandled special form ${sf}`);
  }
}
function ev(form, vars, funs) {
  if (!(form instanceof Cons)) {
    M.mvc = 1;
    if (!(form instanceof Sym)) return form;
    const c = lookup(form, vars);
    if (c) return c.d;
    if (form.value === UNBOUND) { try { lispError(`The variable ${jsOf(form.name)} is unbound`); } catch (e) { signalled(e); } }
    return form.value;
  }
  try {
    const head = form.a;
    let f;
    if (head instanceof Sym) {
      const sf = head.flags >> 8;
      if (sf) return special(sf, form, vars, funs);
      const c = lookup(head, funs);
      f = c ? c.d : head.fn;
      if (f === NIL) undefinedFn(head);
      if (f instanceof Cons && f.a === Q.macroMarker) {
        const exp = call(f.d, [form, NIL]);
        form.a = Q.progn; form.d = cons(exp, NIL);
        return ev(form, vars, funs);
      }
    } else if (head instanceof Cons && head.a === Q.lambda) f = mkFn(NIL, head.d.a, head.d.d, vars, funs);
    else lispError(`Illegal function call: ${nameOf(head)}`);
    const args = [];
    for (let a = form.d; a instanceof Cons; a = a.d) args.push(ev(a.a, vars, funs));
    return call(f, args);
  } catch (e) { return signalled(e); }
}
export const evalForm = form => ev(form, NIL, NIL);
hooks.eval = evalForm;
primMV("%EVAL", evalForm, 1);
export { toArray, listValues, cl };
/** the C kernel's own loader, which only a system being built from nothing needs */
prim("%LOAD-FILE", name => {
  const s = openFile(jsOf(needStr(name)), "r");
  if (s === NIL) return NIL;
  try { for (;;) { const form = readForm(s); if (form === EOF_OBJ) return T; evalForm(form); } } finally { closeStream(s); }
}, 1);
