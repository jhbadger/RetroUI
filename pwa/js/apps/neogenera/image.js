// The heap image that NeoGenera saves: load_image in src/memory.c, making JavaScript objects instead of mapping memory.
//
// The file is a header, the kernel's own roots, the value of NIL, the object space and the cons space; a word is a tagged
// 64-bit value whose pointers are addresses in the two spaces.  Symbols and primitives are found by name, so nothing here
// depends on the order in which the C kernel lists its roots.
import {
  T_SYMBOL, T_STRING, T_VECTOR, T_FLONUM, T_EVALFN, T_CLOSURE, T_CODE, T_PRIM, T_STREAM, T_PACKAGE, T_STRUCT, T_ADVEC, T_BIGNUM, T_RATIO, T_COMPLEX, T_MDARRAY,
  T_WSTRING, T_STRBOX, T_WEAK, NIL, UNBOUND, EOF_OBJ, UNSUPPLIED, NOVALUE, Cons, Sym, Flo, Ratio, Cpx, Str, Struct, Clo, Code, EvalFn, Prim, Pkg, Advec, MdArray, Weak,
  mkChar, jsOf,
} from "./types.js";
import { KNOWN, PRIMS, Q } from "./state.js";
import { norm } from "./numbers.js";
import { P, adoptKnown } from "./packages.js";
import { Stream, STD } from "./streams.js";
import { lispError } from "./types.js";

const MAGIC = "NGIMG006", IMM = { 0: UNBOUND, 1: EOF_OBJ, 2: UNSUPPLIED, 9: NOVALUE };
/** make the image in BUFFER (an ArrayBuffer) the running system */
export function loadImage(buffer) {
  const head = new DataView(buffer, 0, 64), u64 = i => Number(head.getBigUint64(i, true));
  if (String.fromCharCode(...new Uint8Array(buffer, 0, 8)) !== MAGIC) throw new Error("This is not a NeoGenera image of the format this kernel reads (" + MAGIC + ").");
  const objBase = u64(8), consBase = u64(16), objUsed = u64(24), consUsed = u64(32), nroots = u64(40), at0 = 64 + nroots * 8 + 48;
  if (at0 + objUsed + consUsed !== buffer.byteLength) throw new Error("The NeoGenera image is incomplete.");
  const W = new Uint32Array(buffer, 0, buffer.byteLength >> 2), O = at0 >> 2, C = (at0 + objUsed) >> 2, bytes = new Uint8Array(buffer), view = new DataView(buffer);
  const nCons = consUsed / 16, nObj = objUsed / 8;
  const conses = new Array(nCons);
  for (let i = 0; i < nCons; i++) conses[i] = new Cons(NIL, NIL);
  const at = new Array(nObj).fill(null), size = w => W[O + 2 * w + 1] * 65536 + (W[O + 2 * w] >>> 16), type = w => (W[O + 2 * w] >>> 8) & 255;

  // first the strings, since symbols are looked up by name
  const boxes = [];
  for (let w = 0; w < nObj; w += 1 + size(w)) {
    const t = type(w), b = at0 + 8 * w + 8;
    if (t === T_STRING) {
      const n = W[O + 2 * w + 2] + W[O + 2 * w + 3] * 4294967296, d = bytes.subarray(b + 8, b + 8 + n);
      let s = "";
      if (n < 64) for (let i = 0; i < n; i++) s += String.fromCharCode(d[i]);
      at[w] = n < 64 ? new Str(s, null) : new Str(null, d.slice());
    } else if (t === T_WSTRING) { const n = W[O + 2 * w + 2]; at[w] = new Str(null, W.slice(O + 2 * w + 4, O + 2 * w + 4 + n)); }
    else if (t === T_FLONUM) at[w] = new Flo(view.getFloat64(b, true));
    else if (t === T_BIGNUM) {
      const info = W[O + 2 * w + 2];
      let v = 0n;
      for (let i = (info >>> 1) - 1; i >= 0; i--) v = (v << 32n) | BigInt(W[O + 2 * w + 4 + i]);
      at[w] = norm(info & 1 ? -v : v);
    } else if (t === T_STRBOX) boxes.push(w);
  }
  /** the object that a word stands for */
  const val = (l, h) => {
    switch (l & 7) {
      case 0: { const v = (h | 0) * 536870912 + (l >>> 3); return Number.isSafeInteger(v) ? v : (BigInt(h | 0) << 29n) | BigInt(l >>> 3); }
      case 1: return conses[(h * 4294967296 + l - 1 - consBase) / 16];
      case 2: { const i = (h * 4294967296 + l - 2 - objBase) / 8, o = i >= 0 && i < nObj ? at[i] : null; return o === null ? NIL : o; }
      case 3: return ((l >>> 3) & 31) === 0 ? mkChar(l >>> 8) : IMM[l >>> 8] || NIL;
      default: throw new Error("The NeoGenera image is damaged.");
    }
  };
  const slot = (w, k) => val(W[O + 2 * (w + 1 + k)], W[O + 2 * (w + 1 + k) + 1]);
  for (const w of boxes) at[w] = slot(w, 0);

  // then an object for everything else.  The symbols the kernel knows are the kernel's; they are in CL and KEYWORD.
  const kernelSyms = new Map(), pkgAt = [], symAt = [];
  for (let w = 0; w < nObj; w += 1 + size(w)) if (type(w) === T_PACKAGE) { pkgAt.push(w); at[w] = new Pkg(NIL, NIL); }
  for (const w of pkgAt) {
    const name = jsOf(slot(w, 0)), p = at[w];
    if (name === "COMMON-LISP" || name === "CL") P.cl = p; else if (name === "KEYWORD") P.keyword = p; else if (name === "COMMON-LISP-USER" || name === "CL-USER") P.user = p;
  }
  kernelSyms.set(P.cl, KNOWN.cl); kernelSyms.set(P.keyword, KNOWN.kw);
  for (let w = 0; w < nObj; w += 1 + size(w)) {
    const t = type(w), n = size(w);
    if (at[w] !== null) continue;
    switch (t) {
      case T_SYMBOL: {
        const name = slot(w, 0), table = kernelSyms.get(slot(w, 4)), known = table && table.get(jsOf(name));
        at[w] = known || new Sym(name); at[w].name = name; symAt.push(w);
        break;
      }
      case T_VECTOR: at[w] = new Array(n); break;
      case T_EVALFN: at[w] = new EvalFn(NIL, NIL, NIL, NIL, NIL); break;
      case T_CLOSURE: at[w] = new Clo(null, null); break;
      case T_CODE: at[w] = new Code(NIL, 0, 0, false, null, null, NIL); break;
      case T_PRIM: at[w] = new Prim(NIL, null, 0, 0, false, false, 0); break;
      case T_STREAM: at[w] = new Stream(slot(w, 0), null); break;
      case T_STRUCT: at[w] = new Struct(null); break;
      case T_ADVEC: at[w] = new Advec(NIL, 0, 0, NIL, NIL, 0, 0); break;
      case T_RATIO: at[w] = new Ratio(0, 1); break;
      case T_COMPLEX: at[w] = new Cpx(0, 0); break;
      case T_MDARRAY: at[w] = new MdArray(NIL, NIL, NIL, NIL); break;
      case T_WEAK: at[w] = NIL; break;                  // (made below, once what it points to exists)
      default: throw new Error("The NeoGenera image has an object of an unknown type (" + t + ").");
    }
  }
  for (let w = 0; w < nObj; w += 1 + size(w)) if (type(w) === T_WEAK) at[w] = new Weak(slot(w, 0), NIL, NIL);

  // and then what they hold
  for (let i = 0, k = C; i < nCons; i++, k += 4) { const c = conses[i]; c.a = val(W[k], W[k + 1]); c.d = val(W[k + 2], W[k + 3]); }
  const missing = [];
  for (let w = 0; w < nObj; w += 1 + size(w)) {
    const o = at[w], n = size(w), s = k => slot(w, k);
    switch (type(w)) {
      case T_SYMBOL: o.value = s(1); o.fn = s(2); o.plist = s(3); o.pkg = s(4); o.flags = s(5); break;
      case T_VECTOR: for (let i = 0; i < n; i++) o[i] = s(i); break;
      case T_STRUCT: { const v = new Array(n); for (let i = 0; i < n; i++) v[i] = s(i); o.s = v; break; }
      case T_EVALFN: o.name = s(0); o.lambda = s(1); o.body = s(2); o.vars = s(3); o.funs = s(4); o.simple = s(5); break;
      case T_CLOSURE: { const v = []; for (let i = 1; i < n; i++) v.push(s(i)); o.code = s(0); o.fv = v; break; }
      case T_CODE: {
        o.name = s(0); o.nreq = s(1); o.nopt = s(2); o.rest = s(3) !== NIL; o.simple = o.nopt === 0 && !o.rest;
        const l = W[O + 2 * (w + 5)], h = W[O + 2 * (w + 5) + 1], sw = O + (h * 4294967296 + l - 2 - objBase) / 4;       // the instructions, in a string
        o.ip = Int32Array.from(new Int32Array(buffer, 4 * (sw + 4), W[sw + 2] >> 2)); o.consts = s(5); o.arglist = s(6);
        break;
      }
      case T_PRIM: {
        const name = jsOf(s(1).name), p = PRIMS.get(name);
        o.name = s(1);
        if (p) { o.fn = p.fn; o.min = p.min; o.max = p.max; o.mv = p.mv; o.va = p.va; o.ctl = p.ctl; } else { missing.push(name); o.max = -1; o.fn = () => lispError(`The primitive ${name} is not in this kernel`); }
        break;
      }
      case T_STREAM: o.kind = s(0); o.len = 0; o.col = 0; break;
      case T_ADVEC: o.data = s(0); o.fill = s(1); o.flags = s(2); o.etype = s(3); o.disp = s(4); o.off = s(5); o.dim = s(6); break;
      case T_RATIO: o.n = s(0); o.d = s(1); break;
      case T_COMPLEX: o.re = s(0); o.im = s(1); break;
      case T_MDARRAY: o.data = s(0); o.dims = s(1); o.offset = s(2); o.etype = s(3); break;
      case T_WEAK: o.set(s(1), s(2)); break;
    }
  }
  let all = NIL;
  for (const w of pkgAt) {
    const o = at[w], s = k => slot(w, k);
    o.name = s(0); o.nick = s(1); o.uses = s(4); o.usedby = s(5); o.shadow = s(6); o.lock = s(7);
    for (const [k, map] of [[3, o.external], [2, o.internal]]) for (const b of s(k)) for (let l = b; l instanceof Cons; l = l.d) map.set(jsOf(l.a.name), l.a);
  }
  for (const w of pkgAt) if (at[w].name !== NIL) all = new Cons(at[w], all);
  P.all = all;
  const nil = (at0 >> 2) - 12, nilSlot = k => val(W[nil + 2 * k], W[nil + 2 * k + 1]);
  NIL.plist = nilSlot(3); NIL.pkg = P.cl;
  adoptKnown();
  for (const [sym, name] of [[Q.stdin, "in"], [Q.stdout, "out"], [Q.stderr, "err"]]) if (sym.value instanceof Stream) STD[name] = sym.value;
  return { missing };
}
