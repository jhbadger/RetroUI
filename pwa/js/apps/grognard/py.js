// The pieces of Python that the games written by tools/port_grognard.py lean on.
//
// Lists and tuples are both arrays, None is null, bytes are Uint8Arrays.
// Dictionaries and sets are $D and $S below, as JavaScript's own would take two
// tuples with the same things in them for different keys.  Sets keep the order
// things were put in.

// ---------------------------------------------------------------- keys
let serial = Math.floor(Math.random() * 2 ** 40); // (as Python's ids: no telling what they will be)
const ids = new WeakMap();
const idOf = (o) => {
  if (!ids.has(o)) ids.set(o, ++serial);
  return ids.get(o);
};
// What a key is filed under.  A hex (two small whole numbers) becomes one number,
// and so does the pair of hexes either side of a road or a river.
const small = (a) => typeof a === "number" && a >= -400 && a < 1500 && Number.isInteger(a);
const hexed = (k) => (Array.isArray(k) && k.length === 2 && small(k[0]) && small(k[1]) ? (k[0] + 500) * 2000 + k[1] + 500 : -1);
function filed(k) {
  if (typeof k === "number" || typeof k === "string") return k;
  if (typeof k === "object" && k !== null) {
    if (!Array.isArray(k)) return k;
    if (k.length === 2) {
      const a = k[0];
      if (typeof a === "number") {
        const n = hexed(k);
        if (n >= 0) return -(100000000 + n);
      } else if (typeof a === "object") {
        const n = hexed(a), m = hexed(k[1]);
        if (n >= 0 && m >= 0) return -(1000000000 + n * 4000000 + m);
      }
    }
    return "\0" + spelled(k);
  }
  return typeof k === "boolean" ? +k : k;
}
function spelled(k) {
  if (typeof k === "number" || typeof k === "boolean") return "n" + +k;
  if (typeof k === "string") return "s" + k.length + ":" + k;
  if (k === null || k === undefined) return "N";
  if (Array.isArray(k)) return "(" + k.map(spelled).join(",") + ")";
  return "o" + idOf(k);
}

export class $D {
  constructor(pairs) {
    this.$k = new Map(); // filed key -> the key itself
    this.$v = new Map();
    if (pairs) for (const [k, v] of pairs) this.set(k, v);
  }
  get size() {
    return this.$v.size;
  }
  has(k) {
    return this.$v.has(filed(k));
  }
  get(k, other = null) {
    const v = this.$v.get(filed(k));
    return v === undefined ? other : v;
  }
  set(k, v) {
    const f = filed(k);
    if (!this.$v.has(f)) this.$k.set(f, k);
    this.$v.set(f, v);
  }
  delete(k) {
    const f = filed(k);
    this.$k.delete(f);
    return this.$v.delete(f);
  }
  setdefault(k, v = null) {
    const f = filed(k), had = this.$v.get(f);
    if (had !== undefined) return had;
    this.$k.set(f, k);
    this.$v.set(f, v);
    return v;
  }
  update(...others) {
    for (const o of others) {
      if (o instanceof $D) o.$v.forEach((v, f) => {
        if (!this.$v.has(f)) this.$k.set(f, o.$k.get(f));
        this.$v.set(f, v);
      });
      else for (const [k, v] of o) this.set(k, v);
    }
    return null;
  }
  keys() {
    return [...this.$k.values()];
  }
  values() {
    return [...this.$v.values()];
  }
  items() {
    const out = [];
    this.$v.forEach((v, f) => out.push([this.$k.get(f), v]));
    return out;
  }
  [Symbol.iterator]() {
    return this.$k.values();
  }
  clear() {
    this.$k.clear();
    this.$v.clear();
    return null;
  }
}

export class $S {
  constructor(it) {
    this.$k = new Map();
    if (it) for (const k of it) this.$k.set(filed(k), k);
  }
  get size() {
    return this.$k.size;
  }
  has(k) {
    return this.$k.has(filed(k));
  }
  add(k) {
    const f = filed(k);
    if (!this.$k.has(f)) this.$k.set(f, k);
    return null;
  }
  discard(k) {
    this.$k.delete(filed(k));
    return null;
  }
  update(...its) {
    for (const it of its) for (const k of it) this.add(k);
    return null;
  }
  clear() {
    this.$k.clear();
    return null;
  }
  [Symbol.iterator]() {
    return this.$k.values();
  }
  union(...its) {
    const out = new $S(this);
    out.update(...its);
    return out;
  }
  difference(it) {
    return $sub(this, new $S(it));
  }
  intersection(it) {
    return $bits("&", this, new $S(it));
  }
}

// {k: v} from a flat list; dict(...) of dictionaries and pairs.
export function $d(flat) {
  const d = new $D();
  for (let i = 0; i < flat.length; i += 2) d.set(flat[i], flat[i + 1]);
  return d;
}
export function $dict(...from) {
  const d = new $D();
  d.update(...from);
  return d;
}

// ------------------------------------------------------------- objects
class Base {
  __init__() {}
}
const own = Object.prototype.hasOwnProperty;

// A class that is called to make an instance, as Python's are.
export function $class(name, base, members) {
  const Parent = base ? base.$made || base : Base;
  const Made = { [name]: class extends Parent {} }[name];
  const C = (...args) => {
    const o = new Made();
    o.__init__(...args);
    return o;
  };
  C.$made = Made;
  C.$base = base;
  if (Parent === $D) Object.defineProperty(Made.prototype, "__init__", { value: $D.prototype.update, configurable: true, writable: true });
  Object.defineProperties(Made.prototype, Object.getOwnPropertyDescriptors(members));
  // the class's own attributes: Widget.flex, Dialog.draw(self, g, s)
  const seen = new Set();
  for (let p = Made.prototype; p && p !== Object.prototype && p !== $D.prototype; p = Object.getPrototypeOf(p)) {
    for (const k of [...Object.getOwnPropertyNames(p), "name"]) {
      if (k === "constructor" || seen.has(k)) continue;
      seen.add(k);
      Object.defineProperty(C, k, {
        configurable: true,
        get() {
          const v = Made.prototype[k];
          return typeof v === "function" && !v.$free ? (self, ...a) => v.apply(self, a) : v;
        },
        set(v) {
          Object.defineProperty(Made.prototype, k, { value: v, configurable: true, writable: true });
        },
      });
    }
  }
  return C;
}
export const $super = (C, method) => {
  const fn = Object.getPrototypeOf(C.$made.prototype)[method];
  return { call: (self, ...a) => fn.apply(self, a) };
};
// A method that isn't given the object it is called on.
export const $static = (fn) => {
  fn.$free = true;
  return fn;
};
export const $isa = (x, C) => !!C.$made && x instanceof C.$made;
export const $isint = (x) => typeof x === "boolean" || Number.isInteger(x);

// An attribute that may be a method: Python hands it over tied to its object.
export function $attr(o, name) {
  const v = o[name];
  if (v === undefined && $n[name] && (Array.isArray(o) || typeof o === "string")) return (...a) => $n[name](o, ...a);
  if (typeof v === "function" && !own.call(o, name) && (o instanceof Base || o instanceof $D || o instanceof $S || Array.isArray(o))) return Array.isArray(o) ? (...a) => $n[name](o, ...a) : v.bind(o);
  if (v === undefined) throw $err("AttributeError", name);
  return v;
}
export function $getattr(o, name, other) {
  const v = o[name];
  if (v === undefined) {
    if (other === undefined) throw $err("AttributeError", name);
    return other;
  }
  return typeof v === "function" ? $attr(o, name) : v;
}
export const $setattr = (o, name, v) => {
  o[name] = v;
};

// A function that says what its arguments are called, to be called by name.
export function $f(fn, names, rest = false) {
  fn.$names = names;
  fn.$rest = rest;
  return fn;
}
export const $rest = (args) => (args.at(-1) instanceof $D ? args.pop() : new $D());
export function $K(fn, self, args, named, ...more) {
  const told = fn.$made ? fn.$made.prototype.__init__ : fn;
  const names = told.$names;
  if (fn === $dict) {
    const d = $dict(...args, ...more);
    for (const k in named) d.set(k, named[k]);
    return d;
  }
  if (!names) throw new Error("called by name, but its names aren't known: " + fn);
  const out = args.slice(), at = names.length;
  let rest = null;
  const give = (k, v) => {
    const i = names.indexOf(k);
    if (i >= 0) out[i] = v;
    else if (told.$rest) (rest ??= new $D()).set(k, v);
    else throw $err("TypeError", "no argument called " + k);
  };
  for (const k in named) give(k, named[k]);
  for (const d of more) d.$v.forEach((v, k) => give(k, v));
  if (rest) out[told.$rest === "last" ? out.length : at] = rest;
  for (let i = 0; i < out.length; i++) if (!(i in out)) out[i] = undefined; // (its default)
  return fn.apply(self, out);
}

// -------------------------------------------------------------- errors
class PyError extends Error {
  constructor(kind, message = "") {
    super(typeof message === "string" ? message : $str(message));
    this.kind = this.name = kind;
  }
}
export const $err = (kind, message) => new PyError(kind, message);
export function $caught(e, kinds) {
  const kind = e instanceof PyError ? e.kind : e instanceof TypeError ? "TypeError" : e instanceof SyntaxError ? "ValueError" : "";
  return kinds.includes(kind) || (kinds.includes("Exception") && kind !== "");
}
export const $stop = () => {
  throw $err("StopIteration");
};

// ----------------------------------------------- what is true, the same, less
export function $T(x) {
  if (typeof x === "object") {
    if (x === null) return false;
    if (Array.isArray(x) || x instanceof Uint8Array) return x.length > 0;
    return x instanceof $D || x instanceof $S ? x.size > 0 : true;
  }
  return !!x;
}
export const $and = (a, b) => ($T(a) ? b() : a);
export const $or = (a, b) => ($T(a) ? a : b());

export function $eq(a, b) {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object") return typeof a === "boolean" || typeof b === "boolean" ? Number(a) === Number(b) && a != null && b != null && typeof a !== "string" && typeof b !== "string" : a == null && b == null;
  if (a === null || b === null) return a == b;
  if (Array.isArray(a) || a instanceof Uint8Array) {
    if (!(Array.isArray(b) || b instanceof Uint8Array) || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (!$eq(a[i], b[i])) return false;
    return true;
  }
  if (a instanceof $D) return b instanceof $D && a.size === b.size && a.items().every(([k, v]) => b.has(k) && $eq(v, b.get(k)));
  if (a instanceof $S) return b instanceof $S && a.size === b.size && [...a].every((k) => b.has(k));
  if (a instanceof Time) return a.constructor === b.constructor && a.t === b.t;
  return false;
}
// Less than nothing, nothing, or more: for numbers, strings, and lists of them.
export function $cmp(a, b) {
  if (typeof a === "number" && typeof b === "number") return a - b;
  if (Array.isArray(a) && Array.isArray(b)) {
    const n = Math.min(a.length, b.length);
    for (let i = 0; i < n; i++) if (!$eq(a[i], b[i])) return $cmp(a[i], b[i]);
    return a.length - b.length;
  }
  if (a instanceof Time && b instanceof Time) return a.t - b.t;
  if (a === null || b === null || typeof a === "object" || typeof b === "object" || (typeof a === "string") !== (typeof b === "string"))
    throw $err("TypeError", `can't compare ${$repr(a)} with ${$repr(b)}`);
  return a < b ? -1 : a > b ? 1 : 0;
}
const plain = (a, b) => typeof a === "number" && typeof b === "number";
const part = (a, b) => a instanceof $S && [...a].every((k) => b.has(k));
export const $lt = (a, b) => (plain(a, b) ? a < b : a instanceof $S ? part(a, b) && a.size < b.size : $cmp(a, b) < 0);
export const $le = (a, b) => (plain(a, b) ? a <= b : a instanceof $S ? part(a, b) : $cmp(a, b) <= 0);
export const $gt = (a, b) => $lt(b, a);
export const $ge = (a, b) => $le(b, a);
export const $max2 = (a, b) => ($gt(b, a) ? b : a);
export const $min2 = (a, b) => ($lt(b, a) ? b : a);
export function $in(x, c) {
  if (typeof c === "string") return c.includes(x);
  if (Array.isArray(c)) {
    for (let i = 0; i < c.length; i++) if (c[i] === x || $eq(c[i], x)) return true;
    return false;
  }
  return c.has(x);
}

// ---------------------------------------------------------- arithmetic
const isBytes = (a) => a instanceof Uint8Array;
export function $add(a, b) {
  if (typeof a === "number" || typeof a === "string") {
    if (typeof b !== typeof a && typeof b !== "boolean") throw $err("TypeError", `can't add ${$repr(a)} and ${$repr(b)}`);
    return a + b;
  }
  if (Array.isArray(a) && Array.isArray(b)) return a.concat(b);
  if (isBytes(a) && isBytes(b)) return joinBytes([a, b]);
  if (typeof a === "boolean") return +a + b;
  if (a instanceof Time) return a.plus(b, 1);
  throw $err("TypeError", `can't add ${$repr(a)} and ${$repr(b)}`);
}
export function $iadd(a, b) {
  if (!Array.isArray(a)) return $add(a, b);
  for (const v of Array.isArray(b) ? b.slice() : b) a.push(v);
  return a;
}
export function $sub(a, b) {
  if (!(a instanceof $S)) return a instanceof Time ? a.plus(b, -1) : a - b;
  const out = new $S();
  for (const k of a) if (!b.has(k)) out.add(k);
  return out;
}
export function $mul(a, b) {
  if (plain(a, b)) return a * b;
  if (typeof a === "number" && typeof b !== "boolean") [a, b] = [b, a];
  if (typeof a === "string") return a.repeat(Math.max(0, b));
  if (Array.isArray(a)) {
    if (a.length === 1) return new Array(Math.max(0, b)).fill(a[0]);
    const out = [];
    for (let i = 0; i < b; i++) for (let j = 0; j < a.length; j++) out.push(a[j]);
    return out;
  }
  if (isBytes(a)) {
    const out = new Uint8Array(a.length * Math.max(0, b));
    if (a.length === 3) for (let i = 0; i < out.length; i += 3) {
      out[i] = a[0];
      out[i + 1] = a[1];
      out[i + 2] = a[2];
    } else for (let i = 0; i < b; i++) out.set(a, i * a.length);
    return out;
  }
  return a * b;
}
// The remainder has the sign of what is divided by.
export function $modn(a, b) {
  const r = a % b;
  return r !== 0 && r < 0 !== b < 0 ? r + b : r + 0;
}
export const $mod = (a, b) => (typeof a === "string" ? $fmt1(a, b) : $modn(a, b));
export function $bits(op, a, b) {
  if (a instanceof $D && op[0] === "|") {
    if (op.length === 1) return $dict(a, b);
    a.update(b);
    return a;
  }
  if (!(a instanceof $S)) return op[0] === "&" ? a & b : op[0] === "|" ? a | b : a ^ b;
  let out;
  if (op[0] === "&") {
    out = new $S();
    for (const k of a) if (b.has(k)) out.add(k);
  } else if (op[0] === "|") out = a.union(b);
  else {
    out = $sub(a, b);
    for (const k of b) if (!a.has(k)) out.add(k);
  }
  if (op.length === 1) return out;
  a.$k = out.$k; // (&= and the like change the set itself)
  return a;
}
// terrain.hsh: a repeatable random number in [0, 1), in 32-bit arithmetic.
export const $hsh = (x, y, seed = 0) => {
  let n = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041)) >>> 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) & 0xffff) / 65536;
};

// ------------------------------------------------------- parts of things
export const $u = (x) => (Array.isArray(x) || typeof x === "string" ? x : [...x]);

export function $get(o, k) {
  if (Array.isArray(o) || typeof o === "string" || isBytes(o)) {
    const v = o[k < 0 ? k + o.length : k];
    if (v === undefined) {
      if (typeof k === "boolean") return $get(o, +k);
      throw $err("IndexError", `no item ${$repr(k)}`);
    }
    return v;
  }
  const v = o.$v.get(filed(k));
  if (v === undefined) throw $err("KeyError", $repr(k));
  return v;
}
export function $set(o, k, v) {
  if (o instanceof $D) o.set(k, v);
  else {
    if (k < 0) k += o.length;
    if (!(k >= 0 && k < o.length)) throw $err("IndexError", `no item ${k}`);
    o[k] = v;
  }
}
export function $del(o, k) {
  if (o instanceof $D) {
    if (!o.delete(k)) throw $err("KeyError", $repr(k));
  } else o.splice(k < 0 ? k + o.length : k, 1);
}
const clampEnd = (i, n, other) => (i === null || i === undefined ? other : i < 0 ? Math.max(0, i + n) : Math.min(i, n));
export function $slice(o, a = null, b = null, step = null) {
  const n = o.length;
  if (step === null || step === 1) {
    const from = clampEnd(a, n, 0), to = clampEnd(b, n, n);
    return o.slice(from, Math.max(from, to));
  }
  const out = [];
  if (step > 0) for (let i = clampEnd(a, n, 0), e = clampEnd(b, n, n); i < e; i += step) out.push(o[i]);
  else {
    if (a !== null || b !== null) throw $err("ValueError", "a slice backwards with ends");
    for (let i = n - 1; i >= 0; i += step) out.push(o[i]);
  }
  return typeof o === "string" ? out.join("") : isBytes(o) ? Uint8Array.from(out) : out;
}
// The same, but bytes are looked at where they are, not copied.
export function $view(o, a = null, b = null) {
  if (!isBytes(o)) return $slice(o, a, b);
  const from = clampEnd(a, o.length, 0);
  return o.subarray(from, Math.max(from, clampEnd(b, o.length, o.length)));
}
export function $put(o, a, b, step, v) {
  const n = o.length, from = clampEnd(a, n, 0);
  if (isBytes(o)) {
    if (step !== null) for (let i = from, j = 0; i < clampEnd(b, n, n); i += step) o[i] = v[j++];
    else {
      const to = Math.max(from, clampEnd(b, n, n));
      if (v.length !== to - from) throw $err("ValueError", "bytes that don't fit");
      o.set(v, from);
    }
    return;
  }
  const new_ = [...v], tail = o.slice(Math.max(from, clampEnd(b, n, n)));
  o.length = from;
  for (const x of new_) o.push(x);
  for (const x of tail) o.push(x);
}
export function $dels(o, a = null, b = null) {
  const from = clampEnd(a, o.length, 0);
  o.splice(from, Math.max(0, clampEnd(b, o.length, o.length) - from));
}
export const $bytes = (list) => Uint8Array.from(list);
function joinBytes(parts) {
  let n = 0;
  for (const p of parts) n += p.length;
  const out = new Uint8Array(n);
  n = 0;
  for (const p of parts) {
    out.set(p, n);
    n += p.length;
  }
  return out;
}

// ---------------------------------------------------------------- text
export function $str(x) {
  return typeof x === "string" ? x : $repr(x);
}
export function $repr(x) {
  if (x === null || x === undefined) return "None";
  if (typeof x === "boolean") return x ? "True" : "False";
  if (typeof x === "string") return x.includes("'") && !x.includes('"') ? `"${x}"` : `'${x.replace(/['\\]/g, "\\$&").replace(/\n/g, "\\n")}'`;
  if (Array.isArray(x)) return `(${x.map($repr).join(", ")})`;
  if (x instanceof $D) return `{${x.items().map(([k, v]) => $repr(k) + ": " + $repr(v)).join(", ")}}`;
  if (x instanceof $S) return `{${[...x].map($repr).join(", ")}}`;
  return x instanceof Error ? x.message : String(x);
}
const FORMAT = /%([-+ 0#]*)(\d+)?(?:\.(\d+))?([a-zA-Z%])/g;
export function $fmt(s, args) {
  let i = 0;
  return s.replace(FORMAT, (m, flags, width, prec, t) => {
    if (t === "%") return "%";
    if (i >= args.length) throw $err("TypeError", "too few things for " + s);
    const v = args[i++];
    let out, sign = "";
    if (t === "s" || t === "r") {
      out = t === "s" ? $str(v) : $repr(v);
      if (prec !== undefined) out = out.slice(0, +prec);
      return flags.includes("-") ? out.padEnd(+width || 0) : out.padStart(+width || 0);
    }
    if (typeof v !== "number" && typeof v !== "boolean") throw $err("TypeError", `${$repr(v)} is not a number, in ${s}`);
    let x = +v;
    if (t === "d" || t === "i") x = Math.trunc(x);
    if (x < 0) [sign, x] = ["-", -x];
    else if (flags.includes("+")) sign = "+";
    else if (flags.includes(" ")) sign = " ";
    if (t === "d" || t === "i") out = String(x);
    else if (t === "x") out = Math.trunc(x).toString(16);
    else if (t === "f") out = fixed(x, prec === undefined ? 6 : +prec);
    else if (t === "g") out = String(+x.toPrecision(prec === undefined ? 6 : +prec || 1));
    else throw $err("ValueError", "format " + m);
    width = +width || 0;
    if (flags.includes("-")) return (sign + out).padEnd(width);
    return flags.includes("0") ? sign + out.padStart(width - sign.length, "0") : (sign + out).padStart(width);
  });
}
// "{0} and {name}".format(a, name=b)
export const $format = (s, args, ...named) => {
  let n = 0;
  return s.replace(/\{\{|\}\}|\{(\w*)\}/g, (m, k) => {
    if (k === undefined) return m[0];
    if (k === "" || /^\d+$/.test(k)) return $str($get(args, k === "" ? n++ : +k));
    const d = named.findLast((o) => o.has(k));
    if (!d) throw $err("KeyError", $repr(k));
    return $str(d.get(k));
  });
};
export function $fmt1(s, x) {
  if (x instanceof $D && s.includes("%(")) {
    const all = [];
    return $fmt(s.replace(/%%|%\((.*?)\)/g, (m, k) => (m === "%%" ? m : (all.push($get(x, k)), "%"))), all);
  }
  const spots = [...s.matchAll(FORMAT)].filter((m) => m[4] !== "%").length;
  return $fmt(s, Array.isArray(x) && (spots !== 1 || x.length === 1) ? x : [x]);
}
// toFixed, with an exact half going to the even side as Python's does.
function fixed(x, n) {
  const s = x.toFixed(n), step = 10 ** n, twice = x * step * 2;
  if (n <= 6 && Number.isInteger(twice) && twice % 2 === 1 && twice / 2 / step === x) return (2 * Math.round((x * step) / 2) / step).toFixed(n);
  return s;
}
function round(x, n = null) {
  if (n !== null && n !== 0) return Number(x < 0 ? "-" + fixed(-x, n) : fixed(x, n));
  const f = Math.floor(x), d = x - f;
  return (d < 0.5 || (d === 0.5 && f % 2 === 0) ? f : f + 1) + 0;
}

// --------------------------------------------------- built-in functions
function best(it, key, other, better) {
  let found = null, value, any = false;
  for (const x of it) {
    const v = key ? key(x) : x;
    if (!any || better(v, value)) [found, value, any] = [x, v, true];
  }
  if (any) return found;
  if (other === undefined) throw $err("ValueError", "the least or most of nothing");
  return other;
}
const sorted = (it, key = null, reverse = null) => {
  const all = [...it], n = all.length;
  if (n < 2) return all;
  if (!key) {
    let i = 1;
    if (!reverse) while (i < n && $cmp(all[i - 1], all[i]) <= 0) i++;
    return i === n ? all : all.sort(reverse ? (a, b) => $cmp(b, a) : $cmp); // (often in order already)
  }
  const by = all.map((x) => [key(x), x]);
  by.sort(reverse ? (a, b) => $cmp(b[0], a[0]) : (a, b) => $cmp(a[0], b[0]));
  for (let i = 0; i < n; i++) all[i] = by[i][1];
  return all;
};

export const $b = {
  len: (x) => (x.length !== undefined ? x.length : x.size),
  int: (x, base = 10) => {
    if (base === 16) return parseInt(x, 16);
    if (typeof x === "number") return Math.trunc(x) + 0;
    if (typeof x === "boolean") return +x;
    if (typeof x !== "string" || !/^\s*[-+]?\d+\s*$/.test(x)) throw $err(typeof x === "string" ? "ValueError" : "TypeError", `not a whole number: ${$repr(x)}`);
    return parseInt(x, 10);
  },
  float: (x) => {
    const v = Number(x);
    if (Number.isNaN(v)) throw $err("ValueError", `not a number: ${$repr(x)}`);
    return v;
  },
  str: (x = "") => $str(x),
  repr: $repr,
  bool: $T,
  list: (it = []) => [...it],
  tuple: (it = []) => [...it],
  dict: $dict,
  set: (it) => new $S(it),
  frozenset: (it) => new $S(it),
  range: (a, b = null, step = 1) => {
    if (b === null) [a, b] = [0, a];
    const out = [];
    if (step > 0) for (let i = a; i < b; i += step) out.push(i);
    else for (let i = a; i > b; i += step) out.push(i);
    return out;
  },
  enumerate: (it, start = 0) => Array.from(it, (x, i) => [i + start, x]),
  zip: (...its) => {
    if (!its.length) return [];
    const all = its.map((i) => [...i]), n = Math.min(...all.map((a) => a.length));
    return Array.from({ length: n }, (_, i) => all.map((a) => a[i]));
  },
  reversed: (it) => [...it].reverse(),
  map: (fn, it) => Array.from(it, (x) => fn(x)),
  sorted,
  max: (it, key = null, other = undefined) => best(it, key, other, $gt),
  min: (it, key = null, other = undefined) => best(it, key, other, $lt),
  // Python adds fractions up with a running correction
  sum: (it, start = 0) => {
    let s = start, c = 0;
    for (const x of it) {
      const v = +x, t = s + v;
      if (Number.isInteger(t) && Number.isInteger(s)) {
        s = t;
        continue;
      }
      c += Math.abs(s) >= Math.abs(v) ? s - t + v : v - t + s;
      s = t;
    }
    return c ? s + c : s;
  },
  any: (it) => {
    for (const x of it) if ($T(x)) return true;
    return false;
  },
  all: (it) => {
    for (const x of it) if (!$T(x)) return false;
    return true;
  },
  abs: Math.abs,
  round,
  divmod: (a, b) => [Math.floor(a / b), $modn(a, b)],
  bytes: (x) => (typeof x === "number" ? new Uint8Array(x) : Uint8Array.from(x)),
  bytearray: (x) => (typeof x === "number" ? new Uint8Array(x) : Uint8Array.from(x)),
  id: idOf,
  ord: (c) => c.codePointAt(0),
  chr: (n) => String.fromCodePoint(n),
  hasattr: (o, n) => o[n] !== undefined,
  str_maketrans: (d) => d,
  dict_fromkeys: (it, v = null) => new $D(Array.from(it, (k) => [k, v])),
};

// ----------------------------------------- methods of strings and lists
// Whatever else has a method of the same name is asked for it itself.
const strip = (s, chars, left, right) => {
  const out = (c) => (chars === null ? /\s/.test(c) : chars.includes(c));
  let a = 0, b = s.length;
  if (left) while (a < b && out(s[a])) a++;
  if (right) while (b > a && out(s[b - 1])) b--;
  return s.slice(a, b);
};
const text = (name, fn) => (s, ...a) => (typeof s === "string" ? fn(s, ...a) : s[name](...a));
const list = (name, fn) => (l, ...a) => (Array.isArray(l) ? fn(l, ...a) : l[name](...a));

export const $n = {
  append: list("append", (l, x) => {
    l.push(x);
    return null;
  }),
  extend: (l, it) => ($iadd(l, it), null),
  insert: list("insert", (l, i, x) => {
    l.splice(i, 0, x);
    return null;
  }),
  remove: (l, x) => {
    if (l instanceof $S) {
      if (!l.has(x)) throw $err("KeyError", $repr(x));
      return l.discard(x);
    }
    if (!Array.isArray(l)) return l.remove(x);
    const i = l.findIndex((y) => $eq(x, y));
    if (i < 0) throw $err("ValueError", `not in the list: ${$repr(x)}`);
    l.splice(i, 1);
    return null;
  },
  pop: (l, k, ...other) => {
    if (Array.isArray(l)) {
      if (!l.length) throw $err("IndexError", "nothing left to take");
      return k === undefined || k === -1 ? l.pop() : l.splice(k, 1)[0];
    }
    if (l instanceof $D) {
      const v = l.get(k, undefined);
      if (l.has(k)) {
        l.delete(k);
        return v;
      }
      if (!other.length) throw $err("KeyError", $repr(k));
      return other[0];
    }
    if (l instanceof $S) {
      const [first] = l;
      l.discard(first);
      return first;
    }
    return k === undefined ? l.pop() : l.pop(k, ...other);
  },
  sort: (l, key = null, reverse = null) => {
    if (!Array.isArray(l)) return l.sort(key, reverse);
    const s = sorted(l, key, reverse);
    for (let i = 0; i < s.length; i++) l[i] = s[i];
    return null;
  },
  index: (l, x) => {
    const i = typeof l === "string" ? l.indexOf(x) : l.findIndex((y) => $eq(x, y));
    if (i < 0) throw $err("ValueError", `not there: ${$repr(x)}`);
    return i;
  },
  count: (l, x) => {
    if (typeof l === "string") return l.split(x).length - 1;
    if (!Array.isArray(l)) return l.count(x);
    return l.filter((y) => $eq(x, y)).length;
  },
  reverse: list("reverse", (l) => (l.reverse(), null)),
  copy: (o) => {
    if (Array.isArray(o)) return o.slice();
    if (o instanceof $D) return $dict(o);
    return o instanceof $S ? new $S(o) : o.copy();
  },
  clear: (o, ...a) => {
    if (Array.isArray(o)) o.length = 0;
    else o.clear(...a);
    return null;
  },
  join: (sep, it) => {
    if (isBytes(sep)) return joinBytes([...it]);
    return typeof sep === "string" ? [...it].join(sep) : sep.join(it);
  },
  split: text("split", (s, sep = null, most = -1) => {
    if (sep === null) return s.trim() ? s.trim().split(/\s+/) : [];
    const all = s.split(sep);
    return most >= 0 && all.length > most + 1 ? [...all.slice(0, most), all.slice(most).join(sep)] : all;
  }),
  rsplit: (s, sep, most = -1) => {
    const all = s.split(sep), cut = all.length - most;
    return most >= 0 && cut > 1 ? [all.slice(0, cut).join(sep), ...all.slice(cut)] : all;
  },
  splitlines: (s) => (s ? s.replace(/\n$/, "").split("\n") : []),
  strip: text("strip", (s, chars = null) => strip(s, chars, true, true)),
  lstrip: (s, chars = null) => strip(s, chars, true, false),
  rstrip: (s, chars = null) => strip(s, chars, false, true),
  upper: text("upper", (s) => s.toUpperCase()),
  lower: text("lower", (s) => s.toLowerCase()),
  title: text("title", (s) => s.toLowerCase().replace(/(^|[^a-z])([a-z])/g, (m, a, b) => a + b.toUpperCase())),
  capitalize: (s) => s.slice(0, 1).toUpperCase() + s.slice(1).toLowerCase(),
  startswith: (s, x) => (Array.isArray(x) ? x.some((y) => s.startsWith(y)) : s.startsWith(x)),
  endswith: (s, x) => (Array.isArray(x) ? x.some((y) => s.endsWith(y)) : s.endsWith(x)),
  replace: text("replace", (s, a, b, most = -1) => {
    if (most < 0) return s.replaceAll(a, () => b);
    for (let i = 0; most > 0 && (i = s.indexOf(a, i)) >= 0; most--, i += b.length) s = s.slice(0, i) + b + s.slice(i + a.length);
    return s;
  }),
  isdigit: (s) => /^\d+$/.test(s),
  isalpha: (s) => /^\p{L}+$/u.test(s),
  isalnum: (s) => /^[\p{L}\p{N}]+$/u.test(s),
  isspace: (s) => /^\s+$/.test(s),
  isupper: (s) => s === s.toUpperCase() && s !== s.toLowerCase(),
  islower: (s) => s === s.toLowerCase() && s !== s.toUpperCase(),
  partition: (s, x) => {
    const i = s.indexOf(x);
    return i < 0 ? [s, "", ""] : [s.slice(0, i), x, s.slice(i + x.length)];
  },
  rpartition: (s, x) => {
    const i = s.lastIndexOf(x);
    return i < 0 ? ["", "", s] : [s.slice(0, i), x, s.slice(i + x.length)];
  },
  ljust: (s, n, c = " ") => s.padEnd(n, c),
  rjust: (s, n, c = " ") => s.padStart(n, c),
  zfill: (s, n) => s.padStart(n, "0"),
  center: text("center", (s, n, c = " ") => s.padStart(s.length + Math.floor((n - s.length) / 2), c).padEnd(n, c)),
  find: text("find", (s, x) => s.indexOf(x)),
  translate: (s, table, ...a) => {
    if (typeof s === "string") {
      let out = "";
      for (const c of s) out += table.get(table.has(c) ? c : c.codePointAt(0), c); // (a table's keys are letters, or their numbers)
      return out;
    }
    if (!isBytes(s)) return s.translate(table, ...a);
    const out = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) out[i] = table[s[i]];
    return out;
  },
};

// ------------------------------------------------------ random numbers
// Python's own generator (the Mersenne Twister) and its ways of using it, so
// that a game played from a number here is the game Python plays from it.
class Random {
  constructor(seed = null) {
    this.mt = new Uint32Array(624);
    if (seed === null || seed === undefined) this.start(crypto.getRandomValues(new Uint32Array(8)));
    else this.start(words(typeof seed === "string" ? spelledOut(seed) : Number.isInteger(seed) ? BigInt(Math.abs(seed)) : hashed(seed)));
  }
  start(key) {
    const mt = this.mt;
    mt[0] = 19650218;
    for (let i = 1; i < 624; i++) mt[i] = Math.imul(1812433253, mt[i - 1] ^ (mt[i - 1] >>> 30)) + i;
    let i = 1, j = 0;
    for (let k = Math.max(624, key.length); k; k--) {
      mt[i] = (mt[i] ^ Math.imul(mt[i - 1] ^ (mt[i - 1] >>> 30), 1664525)) + key[j] + j;
      if (++i >= 624) [mt[0], i] = [mt[623], 1];
      if (++j >= key.length) j = 0;
    }
    for (let k = 623; k; k--) {
      mt[i] = (mt[i] ^ Math.imul(mt[i - 1] ^ (mt[i - 1] >>> 30), 1566083941)) - i;
      if (++i >= 624) [mt[0], i] = [mt[623], 1];
    }
    mt[0] = 0x80000000;
    this.at = 624;
  }
  next() {
    const mt = this.mt;
    if (this.at >= 624) {
      for (let k = 0; k < 624; k++) {
        const y = (mt[k] & 0x80000000) | (mt[(k + 1) % 624] & 0x7fffffff);
        mt[k] = mt[(k + 397) % 624] ^ (y >>> 1) ^ (y & 1 ? 0x9908b0df : 0);
      }
      this.at = 0;
    }
    let y = mt[this.at++];
    y ^= y >>> 11;
    y ^= (y << 7) & 0x9d2c5680;
    y ^= (y << 15) & 0xefc60000;
    return (y ^ (y >>> 18)) >>> 0;
  }
  random() {
    const a = this.next() >>> 5, b = this.next() >>> 6;
    return (a * 67108864 + b) / 9007199254740992;
  }
  below(n) {
    const shift = Math.clz32(n);
    let r;
    do r = this.next() >>> shift;
    while (r >= n);
    return r;
  }
  randrange(a, b = null, step = 1) {
    if (b === null) return this.below(a);
    return a + step * this.below(Math.ceil((b - a) / step));
  }
  randint(a, b) {
    return a + this.below(b - a + 1);
  }
  uniform(a, b) {
    return a + (b - a) * this.random();
  }
  choice(seq) {
    if (!seq.length) throw $err("IndexError", "a choice of nothing");
    return seq[this.below(seq.length)];
  }
  choices(from, weights = null, k = 1) {
    const n = from.length, out = [], sums = [];
    let sum = 0;
    if (weights) for (const w of weights) sums.push((sum += w));
    for (let i = 0; i < k; i++) {
      if (!weights) out.push(from[Math.floor(this.random() * n)]);
      else {
        const x = this.random() * sum, at = sums.findIndex((s) => s > x);
        out.push(from[at < 0 || at >= n ? n - 1 : at]);
      }
    }
    return out;
  }
  shuffle(l) {
    for (let i = l.length - 1; i > 0; i--) {
      const j = this.below(i + 1);
      [l[i], l[j]] = [l[j], l[i]];
    }
    return null;
  }
  sample(from, k) {
    const n = from.length, out = [];
    let few = 21;
    if (k > 5) few += 4 ** Math.ceil(Math.log(k * 3) / Math.log(4));
    if (n <= few) {
      const pool = [...from];
      for (let i = 0; i < k; i++) {
        const j = this.below(n - i);
        out.push(pool[j]);
        pool[j] = pool[n - i - 1];
      }
      return out;
    }
    const taken = new Set();
    for (let i = 0; i < k; i++) {
      let j = this.below(n);
      while (taken.has(j)) j = this.below(n);
      taken.add(j);
      out.push(from[j]);
    }
    return out;
  }
  getstate() {
    return [3, [...this.mt, this.at], null];
  }
  setstate([, state]) {
    this.mt.set(state.slice(0, 624));
    this.at = state[624];
    return null;
  }
}
const words = (n) => {
  const out = [];
  do {
    out.push(Number(n & 0xffffffffn));
    n >>= 32n;
  } while (n);
  return out;
};
// What Python's hash() makes of a fraction, which is what it starts from.
function hashed(x) {
  const P = (1n << 61n) - 1n;
  let e = 0, m = Math.abs(x), h = 0n;
  while (m && !Number.isInteger(m)) {
    m *= 2;
    e++;
  }
  h = BigInt(m) % P;
  for (let i = 0; i < e; i++) h = h & 1n ? (h + P) >> 1n : h >> 1n;
  if (x < 0) h = -h;
  if (h === -1n) h = -2n;
  return h < 0n ? h + (1n << 64n) : h;
}

// Words are a number too: their bytes, and then the SHA-512 of those.  (The browser's
// own SHA-512 makes its callers wait for it, which a game's rules can't.)
const M64 = (1n << 64n) - 1n;
let K512 = null, H512 = null;
function roots() {
  // the first 64 bits after the point of the square and cube roots of the first primes
  const primes = [], root = (n, k) => {
    let lo = 0n, hi = 1n << 70n;
    while (hi - lo > 1n) {
      const mid = (lo + hi) >> 1n;
      if (mid ** k <= n) lo = mid;
      else hi = mid;
    }
    return lo & M64;
  };
  for (let n = 2; primes.length < 80; n++) if (primes.every((p) => n % p)) primes.push(n);
  K512 = primes.map((p) => root(BigInt(p) << 192n, 3n));
  H512 = primes.slice(0, 8).map((p) => root(BigInt(p) << 128n, 2n));
}
function sha512(bytes) {
  if (!K512) roots();
  const full = new Uint8Array(Math.ceil((bytes.length + 17) / 128) * 128), view = new DataView(full.buffer);
  full.set(bytes);
  full[bytes.length] = 0x80;
  view.setUint32(full.length - 4, bytes.length * 8);
  const H = [...H512], W = new Array(80), turn = (x, n) => ((x >> n) | (x << (64n - n))) & M64;
  for (let at = 0; at < full.length; at += 128) {
    for (let i = 0; i < 16; i++) W[i] = view.getBigUint64(at + i * 8);
    for (let i = 16; i < 80; i++) {
      const x = W[i - 15], y = W[i - 2];
      W[i] = (W[i - 16] + (turn(x, 1n) ^ turn(x, 8n) ^ (x >> 7n)) + W[i - 7] + (turn(y, 19n) ^ turn(y, 61n) ^ (y >> 6n))) & M64;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 80; i++) {
      const t = h + (turn(e, 14n) ^ turn(e, 18n) ^ turn(e, 41n)) + ((e & f) ^ (~e & M64 & g)) + K512[i] + W[i];
      const u = (turn(a, 28n) ^ turn(a, 34n) ^ turn(a, 39n)) + ((a & b) ^ (a & c) ^ (b & c));
      [h, g, f, e, d, c, b, a] = [g, f, e, (d + t) & M64, c, b, a, (t + u) & M64];
    }
    [a, b, c, d, e, f, g, h].forEach((v, i) => (H[i] = (H[i] + v) & M64));
  }
  return H.reduce((n, v) => (n << 64n) | v, 0n);
}
function spelledOut(s) {
  const bytes = new TextEncoder().encode(s);
  let n = 0n;
  for (const b of bytes) n = (n << 8n) | BigInt(b);
  return (n << 512n) | sha512(bytes);
}
$f(Random.prototype.choices, ["population", "weights", "k"]);
// The numbers everybody shares: random.random() and the rest.
let shared = new Random();
const RANDOM = { Random: Object.assign((seed) => new Random(seed), { $names: ["seed"] }), seed: (s) => ((shared = new Random(s)), null) };
for (const k of ["random", "randrange", "randint", "uniform", "choice", "choices", "shuffle", "sample"]) RANDOM[k] = (...a) => shared[k](...a);

// ------------------------------------------------------------- modules
class Deque extends Array {
  popleft() {
    if (!this.length) throw $err("IndexError", "nothing left to take");
    return this.shift();
  }
}
// A tuple whose parts have names as well.
const namedtuple = (kind, fields) => {
  const names = fields.split(" ");
  return $f((...values) => {
    const t = [...values];
    names.forEach((n, i) => (t[n] = values[i]));
    return t;
  }, names);
};
const less = (a, b) => $cmp(a, b) < 0;
function down(heap, start, pos) {
  const item = heap[pos];
  while (pos > start) {
    const up = (pos - 1) >> 1;
    if (!less(item, heap[up])) break;
    heap[pos] = heap[up];
    pos = up;
  }
  heap[pos] = item;
}
function up(heap, pos) {
  const end = heap.length, start = pos, item = heap[pos];
  for (let child = 2 * pos + 1; child < end; child = 2 * pos + 1) {
    if (child + 1 < end && !less(heap[child], heap[child + 1])) child++;
    heap[pos] = heap[child];
    pos = child;
  }
  heap[pos] = item;
  down(heap, start, pos);
}
const heapq = {
  heappush(heap, x) {
    heap.push(x);
    down(heap, 0, heap.length - 1);
    return null;
  },
  heappop(heap) {
    const last = heap.pop();
    if (!heap.length) return last;
    const first = heap[0];
    heap[0] = last;
    up(heap, 0);
    return first;
  },
  heapify(heap) {
    for (let i = (heap.length >> 1) - 1; i >= 0; i--) up(heap, i);
    return null;
  },
};

// Dates and times of day, in seconds since 1970, and the time between two of them.
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
class Time {
  constructor(t) {
    this.t = t;
  }
}
class Delta extends Time {
  plus(b, sign) {
    return b instanceof Delta ? new Delta(this.t + sign * b.t) : b.plus(this, 1);
  }
  total_seconds() {
    return this.t;
  }
  get days() {
    return Math.floor(this.t / 86400);
  }
  get seconds() {
    return $modn(this.t, 86400);
  }
}
class Moment extends Time {
  plus(b, sign) {
    return b instanceof Delta ? new Moment(this.t + sign * b.t) : new Delta(this.t - b.t);
  }
  get at() {
    return new Date(this.t * 1000);
  }
  get year() {
    return this.at.getUTCFullYear();
  }
  get month() {
    return this.at.getUTCMonth() + 1;
  }
  get day() {
    return this.at.getUTCDate();
  }
  get hour() {
    return this.at.getUTCHours();
  }
  get minute() {
    return this.at.getUTCMinutes();
  }
  get second() {
    return this.at.getUTCSeconds();
  }
  weekday() {
    return (this.at.getUTCDay() + 6) % 7;
  }
  date() {
    return new Moment(this.t - $modn(this.t, 86400));
  }
  toString() {
    return this.strftime("%Y-%m-%d %H:%M:%S");
  }
  strftime(how) {
    const two = (n) => String(n).padStart(2, "0"), day = DAYS[this.weekday()], month = MONTHS[this.month - 1], h = this.hour;
    const parts = { d: two(this.day), m: two(this.month), Y: this.year, y: two(this.year % 100), b: month.slice(0, 3), B: month, a: day.slice(0, 3), A: day, H: two(h), I: two(h % 12 || 12), M: two(this.minute), S: two(this.second), p: h < 12 ? "AM" : "PM", "%": "%" };
    return how.replace(/%(.)/g, (m, k) => {
      if (!(k in parts)) throw $err("ValueError", "strftime " + m);
      return parts[k];
    });
  }
}
const moment = (year, month, day, hour = 0, minute = 0, second = 0) => {
  const t = new Date(0);
  t.setUTCFullYear(year, month - 1, day);
  t.setUTCHours(hour, minute, second);
  return new Moment(Math.round(t / 1000));
};
const PARTS = ["year", "month", "day", "hour", "minute", "second"];
Moment.prototype.replace = $f(function (...to) {
  return moment(...PARTS.map((p, i) => to[i] ?? this[p]));
}, PARTS);
const DATES = {
  date: (y, m, d) => moment(y, m, d),
  datetime: $f(moment, PARTS),
  timedelta: $f((days = 0, seconds = 0, minutes = 0, hours = 0, weeks = 0) => new Delta((days + weeks * 7) * 86400 + hours * 3600 + minutes * 60 + seconds), ["days", "seconds", "minutes", "hours", "weeks"]),
};

// Python's patterns, as JavaScript's: its letters are everybody's, not only English ones.
const WORD = "\\p{L}\\p{N}_", patterns = new Map();
function pattern(re, flags = 0) {
  if (typeof re !== "string") return re;
  const key = flags + " " + re;
  if (patterns.has(key)) return patterns.get(key);
  let how = "u" + (flags & 2 ? "i" : "") + (flags & 8 ? "m" : "") + (flags & 16 ? "s" : ""), out = "", inside = false;
  const src = re.replace(/^\(\?([ims]+)\)/, (m, f) => ((how += f), ""));
  for (let i = 0; i < src.length; i++) {
    const c = src[i], n = src[i + 1];
    if (c === "\\") {
      i++;
      if (n === "w") out += inside ? WORD : `[${WORD}]`;
      else if (n === "W" && !inside) out += `[^${WORD}]`;
      else if (n === "b" && !inside) out += `(?:(?<=[${WORD}])(?![${WORD}])|(?<![${WORD}])(?=[${WORD}]))`;
      else if (n === "Z") out += "(?![^])";
      else out += /[A-Za-z0-9^$\\.*+?()[\]{}|/]/.test(n) || (n === "-" && inside) ? c + n : n;
    } else if (c === "[" && !inside) {
      inside = true;
      out += c;
      if (n === "^") out += src[++i];
      if (src[i + 1] === "]") out += "\\" + src[++i];
    } else if (c === "[") out += "\\[";
    else if (c === "]" && inside) {
      inside = false;
      out += c;
    } else if (c === "(" && n === "?" && src[i + 2] === "P") {
      out += "(?";
      i += 2;
    } else out += c;
  }
  const exec = (how, src) => (s, from = 0) => {
    const r = new RegExp(src, how);
    r.lastIndex = from;
    return matched(r.exec(s));
  };
  const all = (s) => [...s.matchAll(new RegExp(out, how + "g"))].map(matched);
  const made = {
    search: exec(how + "g", out), match: exec(how + "y", out), fullmatch: exec(how.replace("m", "") + "y", `(?:${out})$`),
    finditer: all,
    findall: (s) => all(s).map((m) => (m.length === 1 ? m[0] : m.length === 2 ? m[1] ?? "" : m.slice(1).map((x) => x ?? ""))),
    sub(to, s, count = 0) {
      let n = 0;
      const fill = typeof to === "string" ? (m) => to.replace(/\\(?:g<(\w+)>|(\d)|(n)|(.))/g, (x, name, d, nl, c) => (nl ? "\n" : c ?? m.group(name === undefined ? +d : /^\d+$/.test(name) ? +name : name) ?? "")) : to;
      return s.replace(new RegExp(out, how + "g"), (...a) => {
        if (count && n >= count) return a[0];
        n++;
        const cut = a.findIndex((x, i) => i && typeof x === "number"), m = a.slice(0, cut);
        m.index = a[cut];
        m.groups = a[cut + 2];
        return fill(matched(m));
      });
    },
    split: (s, most = 0) => {
      const parts = [];
      let from = 0;
      for (const m of all(s)) {
        if (most && parts.length >= most * m.length) break;
        parts.push(s.slice(from, m.index), ...m.slice(1));
        from = m.index + m[0].length;
      }
      return [...parts, s.slice(from)];
    },
  };
  patterns.set(key, made);
  return made;
}
function matched(m) {
  if (!m) return null;
  const named = m.groups;
  for (let i = 0; i < m.length; i++) m[i] ??= null;
  const one = (k) => (typeof k === "number" ? m[k] : named?.[k] ?? null);
  return Object.assign(m, { group: (...k) => (k.length > 1 ? k.map(one) : one(k[0] ?? 0)), groups: () => m.slice(1), start: () => m.index, end: () => m.index + m[0].length, span: () => [m.index, m.index + m[0].length] });
}
const RE = { compile: pattern, escape: (s) => s.replace(/[^\p{L}\p{N}_]/gu, "\\$&"), I: 2, IGNORECASE: 2, M: 8, MULTILINE: 8, S: 16, DOTALL: 16 };
for (const k of ["search", "match", "fullmatch", "findall", "finditer"]) RE[k] = $f((re, s, flags = 0) => pattern(re, flags)[k](s), ["pattern", "string", "flags"]);
RE.sub = $f((re, to, s, count = 0, flags = 0) => pattern(re, flags).sub(to, s, count), ["pattern", "repl", "string", "count", "flags"]);
RE.split = $f((re, s, most = 0, flags = 0) => pattern(re, flags).split(s, most), ["pattern", "string", "maxsplit", "flags"]);

// Saved games are JSON, but with dictionaries as lists: JavaScript would put
// keys that look like numbers ("1207") first.
const packed = (x) => {
  if (x instanceof $D) return { d: x.items().flatMap(([k, v]) => [k, packed(v)]) };
  if (x instanceof $S) throw $err("TypeError", "a set can't be saved");
  return Array.isArray(x) ? x.map(packed) : x === undefined ? null : x;
};
const unpacked = (x) => {
  if (Array.isArray(x)) return x.map(unpacked);
  if (x === null || typeof x !== "object") return x;
  if (!Array.isArray(x.d)) throw $err("ValueError", "not a saved game");
  return $d(x.d.map((v, i) => (i % 2 ? unpacked(v) : v)));
};
export const toText = (x) => JSON.stringify(packed(x));
export const fromText = (s) => unpacked(JSON.parse(s));

// Where files go: {get(path), put(path, text), rename(from, to)}.
let disk = null;
export function $open(path, mode = "r") {
  let text = "";
  if (mode === "r") {
    text = disk.get(path);
    if (text === null) throw $err("OSError", "no file " + path);
  }
  return {
    read: () => text,
    write: (s) => (text += s),
    close: () => mode === "w" && disk.put(path, text),
  };
}

// (Math.hypot may miss a whole number by a hair, and Python's doesn't)
const hypot = (x, y) => (Number.isInteger(x) && Number.isInteger(y) ? Math.sqrt(x * x + y * y) : Math.hypot(x, y));
const MODULES = {
  math: { pi: Math.PI, sin: Math.sin, cos: Math.cos, sqrt: Math.sqrt, hypot, ceil: Math.ceil, floor: Math.floor, exp: Math.exp, log: Math.log, pow: Math.pow, asin: Math.asin, acos: Math.acos, atan: Math.atan, tan: Math.tan, inf: Infinity, tau: 2 * Math.PI, atan2: Math.atan2, radians: (a) => a * (Math.PI / 180), degrees: (a) => a * (180 / Math.PI) },
  random: RANDOM,
  heapq,
  re: RE,
  collections: { deque: (it = []) => Deque.from(it), namedtuple },
  time: { time: () => Date.now() / 1000, monotonic: () => performance.now() / 1000 },
  json: {
    dump: (x, fh) => (fh.write(toText(x)), null),
    load: (fh) => fromText(fh.read()),
  },
  os: {
    path: { join: (...p) => p.filter(Boolean).join("/"), exists: (p) => disk.get(p) !== null, splitext: (p) => [p.replace(/\.[^./]+$/, ""), (/[^/.]*(\.[^./]+)$/.exec(p) || ["", ""])[1]] },
    replace: (a, b) => disk.rename(a, b),
  },
  unicodedata: { normalize: (form, s) => s.normalize(form) },
  datetime: DATES,
};

// ----------------------------------------------------------- one game
// A fresh engine: $req(name) gives a module, made the first time it's wanted.
export function engine(modules, storage = null) {
  if (storage) disk = storage; // (a program without files leaves the others' alone)
  const made = {};
  const $req = (name) => {
    if (MODULES[name]) return MODULES[name];
    if (made[name]) return made[name];
    if (!modules[name]) throw $err("ImportError", "no module " + name);
    const M = (made[name] = { $module: name });
    if (name === "grognard") {
      M.home_dir = () => "";
      for (const k of Object.keys(modules)) if (k !== name) Object.defineProperty(M, k, { get: () => $req(k), configurable: true });
    }
    modules[name]($req, M);
    return M;
  };
  $req.disk = storage;
  return $req;
}
export const module = (name) => ({ $module: name });
