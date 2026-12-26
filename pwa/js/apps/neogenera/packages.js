// Symbols and packages: src/symbols.c.  A package's tables are Maps from a name to its symbol.
import { NIL, Cons, Sym, Str, Char, Pkg, SF_CONSTANT, SF_SPECIAL, cons, lispError, typeError, hooks, jsOf, mkStr, mkSym, substring, strLen, nreverseList, toArray, listOf } from "./types.js";
import { T, Q, bool, isTrue, prim, primMV, needSym, needStr, values2, kw, boot, KNOWN } from "./state.js";
import { simpleStr, strDesignator } from "./arrays.js";
import { codesStr } from "./types.js";

export const P = { cl: null, keyword: null, user: null, all: NIL, exportAll: true };
const nameOf = p => p.name === NIL ? "NIL" : jsOf(p.name);
const show = o => hooks.printToString(o, true, false);
const has = (l, x) => { for (; l instanceof Cons; l = l.d) if (l.a === x) return true; return false; };
const without = (l, x) => { let r = NIL; for (; l instanceof Cons; l = l.d) if (l.a !== x) r = cons(l.a, r); return nreverseList(r); };

const locked = pkg => pkg.lock !== NIL && !isTrue(Q.locksOff);
function pkgLockCheck(pkg, op) { if (locked(pkg)) lispError(`Package lock violation: cannot ${op} the locked package ${nameOf(pkg)}`); }
export function symLockCheck(s, op) {
  if (s instanceof Sym && s.pkg instanceof Pkg && locked(s.pkg)) lispError(`Package lock violation: cannot ${op} ${jsOf(s.name)}, a symbol of the locked package ${nameOf(s.pkg)}`);
}
const conflict = (a, b, pkg, what) => lispError(`Package error: ${what} would cause a name conflict in package ${nameOf(pkg)} between ${show(a)} and ${show(b)}`);

/** the symbol called NAME (JavaScript text) that is accessible in PKG, or null; how, in status(): 1 internal, 2 external, 3 inherited */
let st = 0;
export const status = () => st;
export function findSymbol(name, pkg) {
  const s = pkg.internal.get(name);
  if (s !== undefined) { st = pkg.external.has(name) ? 2 : 1; return s; }
  for (let u = pkg.uses; u !== NIL; u = u.d) { const x = u.a.external.get(name); if (x !== undefined) { st = 3; return x; } }
  st = 0;
  return null;
}
export function internName(name, pkg, str) {
  const s = findSymbol(name, pkg);
  if (s !== null) return s;
  if (pkg !== P.keyword && !name.startsWith("(SETF ") && locked(pkg)) lispError(`Package lock violation: cannot intern ${name} in the locked package ${nameOf(pkg)}`);
  const n = mkSym(str ? substring(str, 0, strLen(str)) : mkStr(name));
  n.pkg = pkg;
  pkg.internal.set(name, n);
  if (pkg === P.keyword) { pkg.external.set(name, n); n.value = n; n.flags = SF_CONSTANT | SF_SPECIAL; }
  else if (pkg === P.cl && P.exportAll && name.length > 0 && name[0] !== "%") pkg.external.set(name, n);
  st = 0;
  return n;
}
export const internStr = (str, pkg) => internName(jsOf(str), pkg, str);
export function usePackage(pkg, used) {
  if (has(pkg.uses, used) || pkg === used) return;
  pkgLockCheck(pkg, "use a package in");
  for (const [name, s] of used.external) {
    const other = findSymbol(name, pkg);
    if (other !== null && other !== s && !has(pkg.shadow, other)) conflict(s, other, pkg, "using a package");
  }
  pkg.uses = cons(used, pkg.uses); used.usedby = cons(pkg, used.usedby);
}
function unusePackage(pkg, used) {
  if (!has(pkg.uses, used)) return;
  pkgLockCheck(pkg, "stop using a package in");
  pkg.uses = without(pkg.uses, used); used.usedby = without(used.usedby, pkg);
}
const namedBy = (p, name) => { if (p.name !== NIL && jsOf(p.name) === name) return true; for (let l = p.nick; l instanceof Cons; l = l.d) if (jsOf(l.a) === name) return true; return false; };
export function findPackageNamed(name) { for (let l = P.all; l instanceof Cons; l = l.d) if (namedBy(l.a, name)) return l.a; return NIL; }
export function findPackage(d) {
  if (d instanceof Pkg) return d;
  const s = d instanceof Sym ? d.name : d instanceof Char ? codesStr([d.c]) : simpleStr(d);
  return s instanceof Str ? findPackageNamed(jsOf(s)) : NIL;
}
export const currentPackage = () => Q.package.value instanceof Pkg ? Q.package.value : P.user;
export function makePackage(name, nicks, uses) {
  const p = new Pkg(name, nicks);
  P.all = cons(p, P.all);
  for (; uses instanceof Cons; uses = uses.d) usePackage(p, uses.a);
  return p;
}
function exportSymbol(sym, pkg) {
  const n = jsOf(sym.name);
  if (pkg.external.get(n) === sym) return;
  pkgLockCheck(pkg, "export a symbol from");
  const here = pkg.internal.get(n);
  if (here !== undefined && here !== sym) conflict(sym, here, pkg, "exporting");
  if (here === undefined) { const acc = findSymbol(n, pkg); if (st === 3 && acc !== sym) conflict(sym, acc, pkg, "exporting"); }
  for (let u = pkg.usedby; u instanceof Cons; u = u.d) {
    const other = findSymbol(n, u.a);
    if (other !== null && other !== sym && !has(u.a.shadow, other)) conflict(sym, other, u.a, "exporting");
  }
  if (here === undefined) pkg.internal.set(n, sym);
  pkg.external.set(n, sym);
}
function uninternSymbol(sym, pkg) {
  const n = jsOf(sym.name);
  if (pkg.internal.get(n) !== sym) return false;
  pkgLockCheck(pkg, "unintern a symbol from");
  if (has(pkg.shadow, sym)) {
    let found;
    for (let u = pkg.uses; u instanceof Cons; u = u.d) {
      const s = u.a.external.get(n);
      if (s === undefined) continue;
      if (found !== undefined && found !== s) conflict(found, s, pkg, "uninterning a shadowing symbol");
      found = s;
    }
    pkg.shadow = without(pkg.shadow, sym);
  }
  if (pkg.external.get(n) === sym) pkg.external.delete(n);
  pkg.internal.delete(n);
  if (sym.pkg === pkg) sym.pkg = NIL;
  return true;
}
const addShadow = (pkg, sym) => { if (!has(pkg.shadow, sym)) pkg.shadow = cons(sym, pkg.shadow); };
export function fnSymbol(name) {
  if (name instanceof Sym) return name;
  if (name instanceof Cons && name.a === Q.setf && name.d instanceof Cons && name.d.a instanceof Sym) {
    const base = name.d.a;
    return internName(`(SETF ${jsOf(base.name)})`, base.pkg === NIL ? currentPackage() : base.pkg);
  }
  return typeError("FUNCTION-NAME", name);
}

/** after an image is loaded: put every symbol the kernel made for itself into its package */
export function adoptKnown() {
  for (const [table, pkg] of [["cl", P.cl], ["kw", P.keyword]]) for (const [name, s] of KNOWN[table]) {
    if (s.pkg !== NIL) continue;
    s.pkg = pkg;
    pkg.internal.set(name, s);
    if (table === "kw") { s.value = s; s.flags = SF_CONSTANT | SF_SPECIAL; pkg.external.set(name, s); }
    else if (name[0] !== "%") pkg.external.set(name, s);
  }
  boot.intern = (name, table) => internName(name, table === "kw" ? P.keyword : P.cl);
}

// ---- primitives ------------------------------------------------------------------------------------------------------------
const KW = [NIL, kw("INTERNAL"), kw("EXTERNAL"), kw("INHERITED")];
function pkgArg(p) {
  if (p === undefined || p === NIL) return currentPackage();
  const r = findPackage(p);
  if (r === NIL) lispError(`Package error: no package named ${show(p)}`);
  if (r.name === NIL) lispError("Package error: the package has been deleted");
  return r;
}
const needPkg = x => { const p = findPackage(x); return p === NIL ? typeError("PACKAGE", x) : p; };
const symList = l => l === NIL ? [] : l instanceof Cons ? toArray(l) : [l];
const copy = l => listOf(toArray(l));
primMV("INTERN", (str, p) => { str = needStr(str); const s = internStr(str, pkgArg(p)); return values2(s, KW[st]); }, 1, 2);
primMV("FIND-SYMBOL", (str, p) => { str = needStr(str); const s = findSymbol(jsOf(str), pkgArg(p)); return values2(s === null ? NIL : s, KW[st]); }, 1, 2);
prim("FIND-PACKAGE", d => { const p = findPackage(d); return p !== NIL && p.name === NIL ? NIL : p; }, 1);
prim("%MAKE-PACKAGE", (name, nicknames, uselist) => {
  name = strDesignator(name);
  if (findPackage(name) !== NIL) lispError(`Package error: a package named ${jsOf(name)} already exists`);
  let uses = NIL, nicks = NIL;
  for (let l = uselist; l instanceof Cons; l = l.d) { const p = findPackage(l.a); if (p === NIL) lispError(`Package error: no package named ${show(l.a)} to use`); uses = cons(p, uses); }
  for (let l = nicknames; l instanceof Cons; l = l.d) {
    const nk = strDesignator(l.a);
    if (findPackage(nk) !== NIL) lispError(`Package error: a package named ${jsOf(nk)} already exists`);
    nicks = cons(nk, nicks);
  }
  return makePackage(name, nicks, nreverseList(uses));
}, 3);
prim("PACKAGE-NAME", p => needPkg(p).name, 1);
prim("LIST-ALL-PACKAGES", () => copy(P.all), 0);
const usable = d => { const u = findPackage(d); return u === NIL ? lispError(`Package error: no package named ${show(d)}`) : u; };
prim("USE-PACKAGE", (l, p) => { const pkg = pkgArg(p); for (const d of symList(l)) usePackage(pkg, usable(d)); return T; }, 1, 2);
prim("UNUSE-PACKAGE", (l, p) => { const pkg = pkgArg(p); for (const d of symList(l)) unusePackage(pkg, usable(d)); return T; }, 1, 2);
prim("EXPORT", (l, p) => { const pkg = pkgArg(p); for (const s of symList(l)) exportSymbol(needSym(s), pkg); return T; }, 1, 2);
prim("UNEXPORT", (l, p) => {
  const pkg = pkgArg(p);
  for (const s of symList(l)) {
    const n = jsOf(needSym(s).name);
    if (findSymbol(n, pkg) !== s) lispError(`Package error: the symbol ${n} is not accessible in package ${nameOf(pkg)}`);
    if (st === 3) lispError(`Package error: cannot unexport ${n}: it is inherited, not present, in package ${nameOf(pkg)}`);
    if (pkg.external.get(n) === s) { pkgLockCheck(pkg, "unexport a symbol from"); pkg.external.delete(n); }
  }
  return T;
}, 1, 2);
prim("IMPORT", (l, p) => {
  const pkg = pkgArg(p);
  for (const s of symList(l)) {
    const n = jsOf(needSym(s).name), ex = findSymbol(n, pkg), was = st;
    if (was === 1 || was === 2) { if (ex !== s) conflict(s, ex, pkg, "importing"); continue; }
    pkgLockCheck(pkg, "import a symbol into");
    if (was === 3 && ex !== s) conflict(s, ex, pkg, "importing");
    pkg.internal.set(n, s);
    if (s.pkg === NIL) s.pkg = pkg;
  }
  return T;
}, 1, 2);
prim("SHADOWING-IMPORT", (l, p) => {
  const pkg = pkgArg(p);
  for (const s of symList(l)) {
    const n = jsOf(needSym(s).name);
    pkgLockCheck(pkg, "shadowing-import a symbol into");
    let here = pkg.internal.get(n);
    if (here !== undefined && here !== s) {
      if (pkg.external.get(n) === here) pkg.external.delete(n);
      pkg.internal.delete(n);
      pkg.shadow = without(pkg.shadow, here);
      if (here.pkg === pkg) here.pkg = NIL;
      here = undefined;
    }
    if (here === undefined) { pkg.internal.set(n, s); if (s.pkg === NIL) s.pkg = pkg; }
    addShadow(pkg, s);
  }
  return T;
}, 1, 2);
prim("%SHADOW", (str, p) => {
  str = needStr(str);
  const pkg = pkgArg(p), n = jsOf(str);
  let s = pkg.internal.get(n);
  if (s === undefined) { pkgLockCheck(pkg, "shadow a symbol in"); s = mkSym(substring(str, 0, strLen(str))); s.pkg = pkg; pkg.internal.set(n, s); }
  else if (!has(pkg.shadow, s)) pkgLockCheck(pkg, "shadow a symbol in");
  addShadow(pkg, s);
  return s;
}, 1, 2);
prim("UNINTERN", (s, p) => { const pkg = pkgArg(p); return bool(uninternSymbol(needSym(s), pkg)); }, 1, 2);
prim("%DELETE-PACKAGE", d => {
  const pkg = usable(d);
  if (pkg.name === NIL) return NIL;
  if (pkg === P.cl || pkg === P.keyword) lispError(`Package error: cannot delete the standard package ${nameOf(pkg)}`);
  pkgLockCheck(pkg, "delete");
  for (let l = pkg.uses; l instanceof Cons; l = l.d) l.a.usedby = without(l.a.usedby, pkg);
  for (let l = pkg.usedby; l instanceof Cons; l = l.d) l.a.uses = without(l.a.uses, pkg);
  for (const s of pkg.internal.values()) if (s.pkg === pkg) s.pkg = NIL;
  P.all = without(P.all, pkg);
  pkg.name = pkg.nick = pkg.uses = pkg.usedby = pkg.shadow = NIL;
  pkg.internal = new Map(); pkg.external = new Map();
  return T;
}, 1);
prim("%RENAME-PACKAGE", (p, name, nicknames) => {
  const pkg = pkgArg(p);
  let nicks = NIL;
  for (let l = nicknames; l instanceof Cons; l = l.d) nicks = cons(strDesignator(l.a), nicks);
  nicks = nreverseList(nicks); name = strDesignator(name);
  pkgLockCheck(pkg, "rename");
  for (const n of [name, ...toArray(nicks)]) { const clash = findPackage(n); if (clash !== NIL && clash !== pkg) lispError(`Package error: a package named ${jsOf(n)} already exists`); }
  pkg.name = name; pkg.nick = nicks;
  return pkg;
}, 3);
prim("PACKAGE-NICKNAMES", p => copy(needPkg(p).nick), 1);
prim("PACKAGE-USED-BY-LIST", p => copy(needPkg(p).usedby), 1);
prim("PACKAGE-SHADOWING-SYMBOLS", p => copy(needPkg(p).shadow), 1);
prim("PACKAGE-USE-LIST", p => needPkg(p).uses, 1);
prim("%SYMBOL-LOCK-CHECK", (s, what) => { symLockCheck(s, jsOf(needStr(what))); return NIL; }, 2);
prim("PACKAGE-LOCKED-P", p => bool(needPkg(p).lock !== NIL), 1);
prim("%SET-PACKAGE-LOCK", (p, flag) => { p = needPkg(p); const old = bool(p.lock !== NIL); p.lock = bool(flag !== NIL); return old; }, 2);
prim("%PACKAGE-SYMBOLS", (p, ext) => { let r = NIL; for (const s of (ext !== NIL ? needPkg(p).external : needPkg(p).internal).values()) r = cons(s, r); return r; }, 2);
prim("%SET-EXPORT-ALL-CL", f => { P.exportAll = f !== NIL; return f; }, 1);
