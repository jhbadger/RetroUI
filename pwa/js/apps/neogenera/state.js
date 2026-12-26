// The interpreter's registers, the table of primitives, and the symbols the kernel itself knows by name.
import { NIL, Sym, Str, Prim, UNBOUND, SF_SPECIAL, SF_CONSTANT, typeError, needIx, hooks } from "./types.js";

/** the registers: S value stack, sp its next free slot; mvc the number of values the last call returned (MV holds them
    unless it is 1); SY and SO the special-binding stack (symbol, saved value) and spsp its depth */
export const MV = new Array(256).fill(NIL);
export const M = { mvc: 1, S: null, sp: 0, SY: null, SO: null, spsp: 0 };
export function values2(a, b) { MV[0] = a; MV[1] = b; M.mvc = 2; return a; }

// ---- symbols known by name --------------------------------------------------------------------------------------------
// The heap image is loaded after these modules, so a symbol the kernel refers to is made here and the image loader uses it
// for the image's symbol of that name (KNOWN holds them until then).
export const KNOWN = { cl: new Map(), kw: new Map() };
export const boot = { intern: null };                  // (name, table) once an image is loaded
function known(table, name) {
  if (boot.intern) return boot.intern(name, table);
  let s = KNOWN[table].get(name);
  if (!s) { s = new Sym(new Str(name, null)); s.fn = NIL; s.plist = NIL; s.pkg = NIL; KNOWN[table].set(name, s); }
  return s;
}
export const cl = name => known("cl", name);
export const kw = name => known("kw", name);
export const T = cl("T");
export const bool = b => b ? T : NIL;

export const Q = {
  quote: cl("QUOTE"), function: cl("FUNCTION"), lambda: cl("LAMBDA"), progn: cl("PROGN"), block: cl("BLOCK"), go: cl("GO"),
  declare: cl("DECLARE"), special: cl("SPECIAL"), optional: cl("&OPTIONAL"), rest: cl("&REST"), body: cl("&BODY"), key: cl("&KEY"),
  aux: cl("&AUX"), allow: cl("&ALLOW-OTHER-KEYS"), whole: cl("&WHOLE"), environment: cl("&ENVIRONMENT"), list: cl("LIST"),
  cons: cl("CONS"), append: cl("APPEND"), listToVector: cl("%LIST-TO-VECTOR"), quasiquote: cl("QUASIQUOTE"), unquote: cl("UNQUOTE"),
  unquoteSplicing: cl("UNQUOTE-SPLICING"), macroMarker: cl("%MACRO"), setf: cl("SETF"), execute: kw("EXECUTE"), eval: cl("EVAL"),
  package: cl("*PACKAGE*"), stdout: cl("*STANDARD-OUTPUT*"), stdin: cl("*STANDARD-INPUT*"), stderr: cl("*ERROR-OUTPUT*"),
  features: cl("*FEATURES*"), signalError: cl("%SIGNAL-ERROR"), printPackages: cl("*PRINT-PACKAGES*"), readEval: cl("*READ-EVAL*"),
  inSignal: cl("*IN-ERROR-SIGNAL*"), printHook: cl("%PRINT-HOOK"), structParent: cl("%STRUCT-PARENT"), readtable: cl("*READTABLE*"),
  printBase: cl("*PRINT-BASE*"), printRadix: cl("*PRINT-RADIX*"), printPretty: cl("*PRINT-PRETTY*"), ppHook: cl("%PP-HOOK"),
  locksOff: cl("*PACKAGE-LOCKS-DISABLED*"), printLevel: cl("*PRINT-LEVEL*"), printLength: cl("*PRINT-LENGTH*"),
  printCircle: cl("*PRINT-CIRCLE*"), printCase: cl("*PRINT-CASE*"), readSuppress: cl("*READ-SUPPRESS*"), readBase: cl("*READ-BASE*"),
  printArray: cl("*PRINT-ARRAY*"), printReadably: cl("*PRINT-READABLY*"), ppDispatchOn: cl("%PPRINT-DISPATCH-ON"),
  funcallInstance: cl("%FUNCALL-INSTANCE"), funcallableP: cl("%FUNCALLABLE-INSTANCE-P"),
};
export const isTrue = sym => sym.value !== NIL && sym.value !== UNBOUND;

// ---- primitives ---------------------------------------------------------------------------------------------------------
export const PRIMS = new Map();
function def(name, fn, min, max, mv, va, ctl) {
  const p = new Prim(cl(name), fn, min, max, mv, va, ctl);
  PRIMS.set(name, p);
}
/** FN gets its arguments as such, undefined for the ones not given; MAX is at most 8 */
export const prim = (name, fn, min, max = min) => def(name, fn, min, max, false, false, 0);
export const primMV = (name, fn, min, max = min) => def(name, fn, min, max, true, false, 0);
/** FN gets the value stack, the index of its first argument, and the number of arguments */
export const primVA = (name, fn, min, max = -1) => def(name, fn, min, max, false, true, 0);
export const primVAMV = (name, fn, min, max = -1) => def(name, fn, min, max, true, true, 0);
export const primCTL = (name, code, min, max = min) => def(name, null, min, max, true, true, code);

export const needSym = x => x instanceof Sym ? x : typeError("SYMBOL", x);
export const needStr = x => { x = hooks.simpleStr(x); return x instanceof Str ? x : typeError("STRING", x); };
export { needIx, SF_SPECIAL, SF_CONSTANT };
