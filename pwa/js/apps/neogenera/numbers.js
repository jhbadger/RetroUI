// The numeric tower: src/bignum.c and the arithmetic of src/prims_num.c.  Integers are numbers or BigInts (see types.js).
import { NIL, Flo, Ratio, Cpx, MAXI, isInt, lispError, typeError } from "./types.js";

export const norm = b => b <= 9007199254740991n && b >= -9007199254740991n ? Number(b) : b;     // a BigInt as an integer
const ok = r => r <= MAXI && r >= -MAXI;
export const intOf = d => ok(d) ? d + 0 : BigInt(d);   // a JavaScript number with an integer value, exactly
export const isRational = x => isInt(x) || x instanceof Ratio;
export const isReal = x => isInt(x) || x instanceof Flo || x instanceof Ratio;
export const isNumber = x => isReal(x) || x instanceof Cpx;
export const needNum = x => isNumber(x) ? x : typeError("NUMBER", x);
export const needInt = x => isInt(x) ? x : typeError("INTEGER", x);
const needReal = x => isReal(x) ? x : typeError(x instanceof Cpx ? "REAL" : "NUMBER", x);

// ---- integers -------------------------------------------------------------------------------------------------------
export const isign = a => a > 0 ? 1 : a < 0 ? -1 : 0;
export function iadd(a, b) { if (typeof a === "number" && typeof b === "number") { const r = a + b; if (ok(r)) return r; } return norm(BigInt(a) + BigInt(b)); }
export function isub(a, b) { if (typeof a === "number" && typeof b === "number") { const r = a - b; if (ok(r)) return r; } return norm(BigInt(a) - BigInt(b)); }
export function imul(a, b) { if (typeof a === "number" && typeof b === "number") { const r = a * b; if (ok(r)) return r + 0; } return norm(BigInt(a) * BigInt(b)); }
export const ineg = a => typeof a === "number" ? 0 - a : norm(-a);
export const iabs = a => a < 0 ? ineg(a) : a;
export const icmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
export const ieven = a => typeof a === "number" ? a % 2 === 0 : (a & 1n) === 0n;
/** mode: 0 floor, 1 ceiling, 2 truncate, 3 round to even; the quotient is the result and the remainder is left in rem() */
let remv = 0;
export const rem = () => remv;
export function idiv(a, b, mode) {
  if (b === 0) lispError("Division by zero");
  if (typeof a === "number" && typeof b === "number") {
    let r = a % b, q = (a - r) / b;                    // exact: a - r is a multiple of b no larger than a
    if (r !== 0) {
      if (mode === 0) { if ((r < 0) !== (b < 0)) { q--; r += b; } }
      else if (mode === 1) { if ((r < 0) === (b < 0)) { q++; r -= b; } }
      else if (mode === 3) {
        const x = Math.abs(r), y = Math.abs(b), h = y - x;     // compare r with b/2 without leaving the safe range
        if (x > h || (x === h && q % 2 !== 0)) { if ((a < 0) === (b < 0)) { q++; r -= b; } else { q--; r += b; } }
      }
    }
    remv = r + 0;
    return q + 0;
  }
  const x = BigInt(a), y = BigInt(b);
  let q = x / y, r = x % y;
  if (r !== 0n) {
    if (mode === 0) { if ((r < 0n) !== (y < 0n)) { q--; r += y; } }
    else if (mode === 1) { if ((r < 0n) === (y < 0n)) { q++; r -= y; } }
    else if (mode === 3) {
      const m = 2n * (r < 0n ? -r : r), n = y < 0n ? -y : y;
      if (m > n || (m === n && (q & 1n))) { if ((x < 0n) === (y < 0n)) { q++; r -= y; } else { q--; r += y; } }
    }
  }
  remv = norm(r);
  return norm(q);
}
export function igcd(a, b) {
  a = iabs(a); b = iabs(b);
  while (typeof a === "bigint" || typeof b === "bigint") { if (b === 0) return a; const r = norm(BigInt(a) % BigInt(b)); a = b; b = r; }
  while (b !== 0) { const r = a % b; a = b; b = r; }
  return a;
}
export function ipow(b, e) {
  if (typeof b === "number") { const r = b ** e; if (ok(r)) return r + 0; }
  return norm(BigInt(b) ** BigInt(e));
}
/** the nearest float: as the C kernel does it, a word at a time from the top */
export function idouble(a) {
  if (typeof a === "number") return a;
  if (a < 1152921504606846976n && a >= -1152921504606846976n) return Number(a);     // a fixnum there: converted in one step
  let m = a < 0n ? -a : a, d = 0;
  const hex = m.toString(16), first = hex.length % 8 || 8;
  d = parseInt(hex.slice(0, first), 16);
  for (let i = first; i < hex.length; i += 8) d = d * 4294967296 + parseInt(hex.slice(i, i + 8), 16);
  return a < 0n ? -d : d;
}
export function iash(a, s) {
  if (a === 0) return 0;
  if (typeof a === "number") {
    if (s <= 0) return s <= -1074 ? (a < 0 ? -1 : 0) : Math.floor(a / 2 ** -s) + 0;
    if (s < 53) { const r = a * 2 ** s; if (ok(r)) return r; }
  }
  if (s > 2147483000) lispError("ASH: result too large");
  return norm(s < 0 ? BigInt(a) >> BigInt(-s) : BigInt(a) << BigInt(s));
}
export function ifromDouble(d) {
  if (d !== d || d === Infinity || d === -Infinity) lispError("Cannot convert " + (d !== d ? "NaN" : "infinity") + " to an integer");
  d = Math.trunc(d);
  return ok(d) ? d + 0 : BigInt(d);
}
export function ilength(a) {
  if (typeof a === "number") {
    if (a < 0) a = -a - 1;
    if (a < 4294967296) return 32 - Math.clz32(a);
    return 64 - Math.clz32(Math.floor(a / 4294967296));
  }
  if (a < 0n) a = -a - 1n;
  const h = a.toString(16);
  return h.length * 4 - (Math.clz32(parseInt(h[0], 16)) - 28);
}
export function isqrt(n) {
  if (n < 0) lispError("ISQRT of a negative number");
  if (typeof n === "number") { let r = Math.floor(Math.sqrt(n)); while (r * r > n) r--; while ((r + 1) * (r + 1) <= n) r++; return r; }
  let x = 1n << BigInt((ilength(n) + 1) >> 1);
  for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return norm(x); x = y; }
}
// Bitwise operations on two's complement numbers: 32-bit ones directly, the others up to 53 bits as a high and a low half
const HI = 4294967296;
const join = (h, l) => { const r = h * HI + (l >>> 0); return r >= -MAXI ? r : BigInt(r); };
export function iand(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    if ((a | 0) === a && (b | 0) === b) return a & b;
    return join(Math.floor(a / HI) & Math.floor(b / HI), a & b);
  }
  return norm(BigInt(a) & BigInt(b));
}
export function ior(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    if ((a | 0) === a && (b | 0) === b) return a | b;
    return join(Math.floor(a / HI) | Math.floor(b / HI), a | b);
  }
  return norm(BigInt(a) | BigInt(b));
}
export function ixor(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    if ((a | 0) === a && (b | 0) === b) return a ^ b;
    return join(Math.floor(a / HI) ^ Math.floor(b / HI), a ^ b);
  }
  return norm(BigInt(a) ^ BigInt(b));
}
/** fixnum arithmetic that wraps at 61 bits, as the unchecked instructions do */
export const wrap61 = b => norm(BigInt.asIntN(61, b));
export function fxadd(a, b) { if (typeof a === "number" && typeof b === "number") { const r = a + b; if (ok(r)) return r; } return wrap61(BigInt(a) + BigInt(b)); }
export function fxsub(a, b) { if (typeof a === "number" && typeof b === "number") { const r = a - b; if (ok(r)) return r; } return wrap61(BigInt(a) - BigInt(b)); }
export function fxmul(a, b) { if (typeof a === "number" && typeof b === "number") { const r = a * b; if (ok(r)) return r + 0; } return wrap61(BigInt(a) * BigInt(b)); }
export function fxash(a, k) {
  if (k <= 0) return typeof a === "number" ? Math.floor(a / 2 ** (k < -63 ? 63 : -k)) + 0 : norm(a >> BigInt(k < -63 ? 63 : -k));
  if (k >= 61) return 0;
  if (typeof a === "number") { const r = a * 2 ** k; if (ok(r)) return r; }
  return wrap61(BigInt(a) << BigInt(k));
}

export function iprint(a, radix) { return a.toString(radix >= 2 && radix <= 36 ? radix : 10).toUpperCase(); }
/** the integer that TEXT spells in RADIX, or null */
export function iparse(text, radix) {
  const m = /^([+-]?)([0-9A-Za-z]+)$/.exec(text);
  if (!m) return null;
  const s = m[2];
  let v = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i), d = c <= 57 ? c - 48 : (c & 95) - 55;
    if (d >= radix) return null;
    if (i < 10) v = v * radix + d;
  }
  if (s.length > 10) {
    if (radix === 10) v = norm(BigInt(s));
    else if (radix === 16) v = norm(BigInt("0x" + s));
    else if (radix === 2) v = norm(BigInt("0b" + s));
    else if (radix === 8) v = norm(BigInt("0o" + s));
    else { let b = 0n; const R = BigInt(radix); for (let i = 0; i < s.length; i++) b = b * R + BigInt(parseInt(s[i], 36)); v = norm(b); }
  }
  return m[1] === "-" ? ineg(v) : v;
}

// ---- ratios ---------------------------------------------------------------------------------------------------------
export const num = o => o instanceof Ratio ? o.n : o;
export const den = o => o instanceof Ratio ? o.d : 1;
export function mkRatio(n, d) {
  if (d === 0) lispError("Division by zero");
  if (d === 1) return n;
  if (d < 0) { n = ineg(n); d = ineg(d); }
  const g = igcd(n, d);
  if (g !== 1) { n = idiv(n, g, 2); d = idiv(d, g, 2); }
  return d === 1 ? n : new Ratio(n, d);
}

// ---- complex numbers ------------------------------------------------------------------------------------------------
const re = o => o instanceof Cpx ? o.re : o, im = o => o instanceof Cpx ? o.im : 0;
export function mkCpx(r, i) {
  needReal(r); needReal(i);
  if (r instanceof Flo || i instanceof Flo) {
    if (!(r instanceof Flo)) r = new Flo(toDouble(r));
    if (!(i instanceof Flo)) i = new Flo(toDouble(i));
  } else if (i === 0) return r;
  return new Cpx(r, i);
}

// ---- the generic operations -----------------------------------------------------------------------------------------
export function toDouble(o) {
  if (typeof o === "number") return o;
  if (o instanceof Flo) return o.v;
  needReal(o);
  if (typeof o === "bigint") return idouble(o);
  const n = idouble(o.n), d = idouble(o.d);
  if (Math.abs(n) === Infinity || d === Infinity) return idouble(idiv(o.n, o.d, 2));
  return n / d;
}
export function add(a, b) {
  if (isInt(a) && isInt(b)) return iadd(a, b);
  if (a instanceof Flo && b instanceof Flo) return new Flo(a.v + b.v);
  needNum(a); needNum(b);
  if (a instanceof Cpx || b instanceof Cpx) return mkCpx(add(re(a), re(b)), add(im(a), im(b)));
  if (a instanceof Flo || b instanceof Flo) return new Flo(toDouble(a) + toDouble(b));
  return mkRatio(iadd(imul(num(a), den(b)), imul(num(b), den(a))), imul(den(a), den(b)));
}
export function sub(a, b) {
  if (isInt(a) && isInt(b)) return isub(a, b);
  if (a instanceof Flo && b instanceof Flo) return new Flo(a.v - b.v);
  needNum(a); needNum(b);
  if (a instanceof Cpx || b instanceof Cpx) return mkCpx(sub(re(a), re(b)), sub(im(a), im(b)));
  if (a instanceof Flo || b instanceof Flo) return new Flo(toDouble(a) - toDouble(b));
  return mkRatio(isub(imul(num(a), den(b)), imul(num(b), den(a))), imul(den(a), den(b)));
}
export function mul(a, b) {
  if (isInt(a) && isInt(b)) return imul(a, b);
  if (a instanceof Flo && b instanceof Flo) return new Flo(a.v * b.v);
  needNum(a); needNum(b);
  if (a instanceof Cpx || b instanceof Cpx) {
    const ar = re(a), ai = im(a), br = re(b), bi = im(b);
    return mkCpx(sub(mul(ar, br), mul(ai, bi)), add(mul(ar, bi), mul(ai, br)));
  }
  if (a instanceof Flo || b instanceof Flo) return new Flo(toDouble(a) * toDouble(b));
  return mkRatio(imul(num(a), num(b)), imul(den(a), den(b)));
}
export function div(a, b) {
  needNum(a); needNum(b);
  if (a instanceof Cpx || b instanceof Cpx) {
    if (!(b instanceof Cpx) && sign(b) === 0) lispError("Division by zero");
    const ar = re(a), ai = im(a), br = re(b), bi = im(b), d = add(mul(br, br), mul(bi, bi));
    return mkCpx(div(add(mul(ar, br), mul(ai, bi)), d), div(sub(mul(ai, br), mul(ar, bi)), d));
  }
  if (a instanceof Flo || b instanceof Flo) {
    const d = toDouble(b);
    if (d === 0) lispError("Division by zero");
    return new Flo(toDouble(a) / d);
  }
  if (num(b) === 0) lispError("Division by zero");
  return mkRatio(imul(num(a), den(b)), imul(den(a), num(b)));
}
export function cmp(a, b) {
  if (isInt(a) && isInt(b)) return a < b ? -1 : a > b ? 1 : 0;
  needReal(a); needReal(b);
  if (a instanceof Flo || b instanceof Flo) { const x = toDouble(a), y = toDouble(b); return x < y ? -1 : x > y ? 1 : 0; }
  return icmp(imul(num(a), den(b)), imul(num(b), den(a)));
}
export function numEqual(a, b) {
  needNum(a); needNum(b);
  if (a instanceof Cpx || b instanceof Cpx) return cmp(re(a), re(b)) === 0 && cmp(im(a), im(b)) === 0;
  return cmp(a, b) === 0;
}
export function sign(a) { needReal(a); return isInt(a) ? isign(a) : a instanceof Ratio ? isign(a.n) : a.v > 0 ? 1 : a.v < 0 ? -1 : 0; }

const buf = new DataView(new ArrayBuffer(8));
/** the significand (a 53-bit integer) and exponent of a finite float: d = m * 2^e */
export function split(d) {
  buf.setFloat64(0, d);
  const h = buf.getUint32(0), ex = (h >>> 20) & 2047, m = (h & 0xfffff) * 4294967296 + buf.getUint32(4);
  return ex === 0 ? [d < 0 ? -m : m, -1074] : [d < 0 ? -(m + 4503599627370496) : m + 4503599627370496, ex - 1075];
}
export function floatToRational(d) {
  if (d !== d || d === Infinity || d === -Infinity) lispError("Cannot convert a non-finite float to a rational");
  if (d === 0) return 0;
  const [m, e] = split(d);
  return e >= 0 ? iash(m, e) : mkRatio(m, iash(1, -e));
}
export function floatBits(d) { buf.setFloat64(0, d); return buf.getBigUint64(0); }
export const sameFloat = (a, b) => a === b ? a !== 0 || 1 / a === 1 / b : a !== a && b !== b && floatBits(a) === floatBits(b);

/** floor, ceiling, truncate or round of any two reals: the quotient; the remainder in rem() */
export function divide(x, y, mode) {
  if (isInt(x) && isInt(y)) return idiv(x, y, mode);
  needNum(x); needNum(y);
  if (isRational(x) && isRational(y)) {
    if (num(y) === 0) lispError("Division by zero");
    const t = div(x, y), q = idiv(num(t), den(t), mode);
    remv = sub(x, mul(q, y));
    return q;
  }
  const a = toDouble(x), b = toDouble(y);
  if (b === 0) lispError("Division by zero");
  const d = a / b;
  let q;
  if (mode === 0) q = Math.floor(d); else if (mode === 1) q = Math.ceil(d); else if (mode === 2) q = Math.trunc(d);
  else { q = Math.floor(d); const f = d - q; if (f > 0.5 || (f === 0.5 && q % 2 !== 0)) q++; }
  const qi = ifromDouble(q);
  remv = new Flo(a - q * b);
  return qi;
}

// ---- printing -------------------------------------------------------------------------------------------------------
export function formatDouble(d) {
  if (d !== d) return "#<NaN>";
  if (d === Infinity) return "#<+Infinity>";
  if (d === -Infinity) return "#<-Infinity>";
  if (d === 0) return Object.is(d, -0) ? "-0.0" : "0.0";
  const a = Math.abs(d);
  let s;
  if (a >= 1e7 || a < 1e-3) {
    for (let p = 14; p <= 16; p++) { s = d.toExponential(p); if (+s === d) break; }
    let [m, e] = s.split("e");
    m = m.replace(/0+$/, "");
    if (m.endsWith(".")) m += "0";
    return m + "e" + parseInt(e, 10);
  }
  for (let p = 15; p <= 17; p++) { s = d.toPrecision(p); if (+s === d) break; }
  if (s.includes(".")) s = s.replace(/\.?0+$/, "");
  return s.includes(".") ? s : s + ".0";
}

// ---- complex functions of JavaScript pairs [re, im] --------------------------------------------------------------------
export const pair = o => o instanceof Cpx ? [toDouble(o.re), toDouble(o.im)] : [toDouble(o), 0];
export const fromPair = z => mkCpx(new Flo(z[0]), new Flo(z[1]));
export const realOrPair = z => z[1] === 0 ? new Flo(z[0]) : fromPair(z);
export const cexp = ([x, y]) => { const e = Math.exp(x); return y === 0 ? [e, y] : [e * Math.cos(y), e * Math.sin(y)]; };
export const clog = ([x, y]) => [Math.log(Math.hypot(x, y)), Math.atan2(y, x)];
export const cmulp = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
export const cdivp = ([a, b], [c, d]) => {
  if (Math.abs(c) >= Math.abs(d)) { const r = d / c, t = c + d * r; return [(a + b * r) / t, (b - a * r) / t]; }
  const r = c / d, t = c * r + d; return [(a * r + b) / t, (b * r - a) / t];
};
export const cpow = (b, e) => cexp(cmulp(e, clog(b)));
export function csqrt([x, y]) {
  if (x === 0 && y === 0) return [0, y];
  const m = Math.hypot(x, y);
  if (x >= 0) { const t = Math.sqrt((x + m) / 2); return [t, y / (2 * t)]; }
  const t = Math.sqrt((m - x) / 2); return [Math.abs(y) / (2 * t), y < 0 || Object.is(y, -0) ? -t : t];
}
export const csin = ([x, y]) => [Math.sin(x) * Math.cosh(y), Math.cos(x) * Math.sinh(y)];
export const ccos = ([x, y]) => [Math.cos(x) * Math.cosh(y), -Math.sin(x) * Math.sinh(y)];
export const ctan = z => cdivp(csin(z), ccos(z));
export function casin([x, y]) {                         // Hull, Fairgrieve and Tang's formulas, without their scaling
  const a = csqrt([1 - x, -y]), b = csqrt([1 + x, y]);  // sqrt(1-z), sqrt(1+z)
  return [Math.atan2(x, a[0] * b[0] - a[1] * b[1]), Math.asinh(b[1] * a[0] - b[0] * a[1])];
}
export function cacos([x, y]) {
  const a = csqrt([1 - x, -y]), b = csqrt([1 + x, y]);
  return [2 * Math.atan2(a[0], b[0]), Math.asinh(b[0] * a[1] - b[1] * a[0])];
}
export function catan([x, y]) {                         // (log(1+iz) - log(1-iz)) / 2i
  const x2 = x * x, re2 = 0.5 * Math.atan2(2 * x, (1 - y) * (1 + y) - x2);
  return [re2, 0.25 * Math.log((x2 + (y + 1) * (y + 1)) / (x2 + (y - 1) * (y - 1)))];
}
export { NIL };
