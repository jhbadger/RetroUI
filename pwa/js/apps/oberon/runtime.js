// What a compiled Oberon program runs on: the library modules, and the few things the
// compiler's JavaScript needs besides ($ladd, $copy…; compile.js says how things are kept).
//
// makeOberon(host) gives the function that a program calls.  The host is the Terminal's worker
// (../terminal-worker.js), or tools/oberon.mjs under node:
//     print(text)            show it
//     line()                 a promise of a line that is typed, with its \n, or null at the end
//     tick()                 a promise that lets messages in
//     cwd, env, args         strings, except args, a list of them
//     read(path) write(path, bytes) remove(path) rename(from, to) list(path)
//                            promises: bytes or null; done or not; done or not; done or not; [{name, dir, size, time}] or null
//     exec(line)             a promise of a command's status
//     copy(text) paste()     the clipboard
//     screen                 {size() -> [rows, columns], open(), show(changes), close(lines)}, or null to print control codes as they are
//     hear                   set by the program: hear(event) with a key, the mouse or null for the end
import { inflateRaw } from "../../zip.js";
import { makeVt } from "./vt.js";

const encoder = new TextEncoder(), latin = new TextDecoder("latin1");
class Halt extends Error {
  constructor(code) {
    super(`HALT ${code}`);
    this.code = code;
  }
}
class Fault extends Error {}

// --------------------------------------------------------------------------
// Strings: Int8Arrays that end at a 0
// --------------------------------------------------------------------------
const known = new Map();
/** a JavaScript string as an ARRAY OF CHAR; one that is that already comes back as it is */
function B(s) {
  if (typeof s !== "string") return s;
  let a = known.get(s);
  if (!a) {
    if (known.size > 5000) known.clear();
    a = new Int8Array(encoder.encode(s + "\0").buffer);
    known.set(s, a);
  }
  return a;
}
function size(s) {
  const n = s.length;
  let i = 0;
  while (i < n && s[i] !== 0) i++;
  return i;
}
/** the text of an ARRAY OF CHAR: as it reads (UTF-8), or a character for each byte */
const S = (s) => (typeof s === "string" ? s : new TextDecoder().decode(s.subarray(0, size(s))));
const raw = (s) => latin.decode(B(s).subarray(0, size(B(s))));
function put(s, from, n = size(from), cap = s.length) { // N characters, as far as there is room, and a 0
  n = Math.max(0, Math.min(n, cap - 1, s.length - 1));
  s.set(from.subarray(0, n));
  if (s.length) s[n] = 0;
}
function copy(to, from) { // (the rest is filled with 0, as strncpy does)
  if (to === from) return;
  const n = Math.min(to.length - 1, from.length);
  let i = 0;
  for (; i < n && from[i] !== 0; i++) to[i] = from[i];
  to.fill(0, i);
}
function same(a, b) {
  for (let i = 0; ; i++) {
    const x = a[i] || 0;
    if (x !== (b[i] || 0)) return false;
    if (x === 0) return true;
  }
}
function compare(a, b) {
  for (let i = 0; ; i++) {
    const x = a[i] & 255, y = b[i] & 255;
    if (x !== y) return x - y;
    if (x === 0) return 0;
  }
}

// --------------------------------------------------------------------------
// Numbers, as C writes and reads them
// --------------------------------------------------------------------------
// |x| * 10^d as a whole number, exactly halfway cases going to the even one
function scaled(x, d) {
  const view = new DataView(new ArrayBuffer(8));
  view.setFloat64(0, Math.abs(x));
  const bits = view.getBigUint64(0), e = Number(bits >> 52n), m = (bits & 0xfffffffffffffn) | (e ? 0x10000000000000n : 0n), two = (e || 1) - 1075;
  let n = m, by = 1n;
  if (two > 0) n <<= BigInt(two);
  else by <<= BigInt(-two);
  if (d > 0) n *= 10n ** BigInt(d);
  else by *= 10n ** BigInt(-d);
  const q = n / by, r = (n % by) * 2n;
  return r > by || (r === by && q & 1n) ? q + 1n : q;
}
const odd = (x) => (Number.isNaN(x) ? "nan" : x === Infinity ? "inf" : x === -Infinity ? "-inf" : null), minus = (x) => (x < 0 || Object.is(x, -0) ? "-" : "");
/** %.*f */
export function fixed(x, d) {
  if (odd(x)) return odd(x);
  d = Math.max(0, d | 0);
  const s = scaled(x, d).toString().padStart(d + 1, "0");
  return minus(x) + (d ? s.slice(0, -d) + "." + s.slice(-d) : s);
}
/** %g */
export function general(x) {
  if (odd(x)) return odd(x);
  if (x === 0) return minus(x) + "0";
  let e = Math.floor(Math.log10(Math.abs(x)));
  while (scaled(x, 5 - e) >= 1000000n) e++;
  while (scaled(x, 5 - e) < 100000n) e--;
  const s = scaled(x, 5 - e).toString().replace(/0+$/, "");
  if (e < -4 || e >= 6) return `${minus(x)}${s[0]}${s.length > 1 ? "." + s.slice(1) : ""}e${e < 0 ? "-" : "+"}${String(Math.abs(e)).padStart(2, "0")}`;
  return minus(x) + (e < 0 ? "0." + "0".repeat(-e - 1) + s : s.length <= e + 1 ? s.padEnd(e + 1, "0") : s.slice(0, e + 1) + "." + s.slice(e + 1));
}
const INTEGER = /^[ \t\n\v\f\r]*([+-]?\d+)/, REAL = /^[ \t\n\v\f\r]*([+-]?(?:(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|inf(?:inity)?|nan))/i;
const readReal = (s) => (/inf/i.test(s) ? (s[0] === "-" ? -Infinity : Infinity) : /nan/i.test(s) ? NaN : Number(s));
const readInt = (s) => Number(BigInt.asIntN(32, BigInt(s.replace("+", ""))));

// LONGINTs: Numbers while they are exact, else BigInts
const exact = (n) => n >= -9007199254740991 && n <= 9007199254740991;
const long = (b) => {
  const n = BigInt.asIntN(64, b);
  return n >= -9007199254740991n && n <= 9007199254740991n ? Number(n) : n;
};
const big = (x) => BigInt(typeof x === "number" ? Math.trunc(x) || 0 : x);
const none = () => {
  throw new Fault("this divides by zero");
};
const div = (a, b) => {
  const r = a % b;
  if (r !== r) return b === 0 ? none() : 0;
  return (a - r) / b - (r !== 0 && r < 0 !== b < 0 ? 1 : 0) + 0;
};
const mod = (a, b) => {
  const r = a % b;
  if (r !== r) return b === 0 ? none() : 0;
  return r !== 0 && r < 0 !== b < 0 ? r + b : r + 0;
};

class Box {
  constructor(v) {
    this.v = v;
  }
}
class Ref {
  constructor(of, key) {
    this.of = of;
    this.key = key;
  }
  get v() {
    return this.of[this.key];
  }
  set v(x) {
    this.of[this.key] = x;
  }
}
const CORE = {
  $box: (v) => new Box(v),
  $ref: (of, key) => new Ref(of, key),
  $str: B,
  $copy: copy,
  $same: same,
  $compare: compare,
  $put(to, from, deep = 0) { // (what the elements hold is copied too, DEEP levels down)
    const n = Math.min(to.length, from.length);
    if (deep) {
      for (let i = 0; i < n; i++) if (to[i].constructor.copy) to[i].constructor.copy(to[i], from[i]);
      else CORE.$put(to[i], from[i], deep - 1);
    } else if (ArrayBuffer.isView(to)) to.set(from.length > n ? from.subarray(0, n) : from);
    else for (let i = 0; i < n; i++) to[i] = from[i];
  },
  $view: (type, a) => (a instanceof type ? a : new type(a.buffer, a.byteOffset, a.length)),
  $size(n) {
    if (n > 1e9) throw new Fault("there is not that much memory");
    return Math.max(0, n);
  },
  $at(i, a) {
    if (i >= 0 && i < a.length) return i;
    throw new Fault(`there is no [${i}] in an ARRAY of ${a.length}`);
  },
  $as(p, type) {
    if (p instanceof type) return p;
    throw new Fault(p ? `this is ${p.constructor.name}, not ${type.name}` : `this is NIL, not ${type.name}`);
  },
  $assert(ok) {
    if (!ok) throw new Fault("ASSERT failed");
  },
  $range(a, b) {
    let s = 0;
    for (let i = a; i <= b; i++) s |= 1 << i;
    return s;
  },
  $int: (x) => (typeof x === "number" ? x | 0 : Number(BigInt.asIntN(32, x))),
  $div: div,
  $mod: mod,
  $quo: (a, b) => (b === 0 ? none() : Math.trunc(a / b) + 0),
  $ladd(a, b) {
    if (typeof a === "number" && typeof b === "number") {
      const n = a + b;
      if (exact(n)) return n;
    }
    return long(big(a) + big(b));
  },
  $lsub(a, b) {
    if (typeof a === "number" && typeof b === "number") {
      const n = a - b;
      if (exact(n)) return n;
    }
    return long(big(a) - big(b));
  },
  $lmul(a, b) {
    if (typeof a === "number" && typeof b === "number") {
      const n = a * b;
      if (exact(n)) return n + 0;
    }
    return long(big(a) * big(b));
  },
  $ldiv(a, b) {
    if (typeof a === "number" && typeof b === "number") return div(a, b);
    const [x, y] = [big(a), big(b)];
    if (!y) none();
    return long(x / y - (x % y && x < 0n !== y < 0n ? 1n : 0n));
  },
  $lmod(a, b) {
    if (typeof a === "number" && typeof b === "number") return mod(a, b);
    const [x, y] = [big(a), big(b)];
    if (!y) none();
    return long(((x % y) + y) % y);
  },
  $lquo(a, b) {
    if (!big(b)) none();
    return typeof a === "number" && typeof b === "number" ? (a - (a % b)) / b + 0 : long(big(a) / big(b));
  },
  $labs: (a) => (a < 0 ? CORE.$lsub(0, a) : a),
  $cap: (c) => (c >= 97 && c <= 122 ? c - 32 : c),
  $ror: (x, n) => ((n &= 31) ? (x >>> n) | (x << (32 - n)) : x),
  $round: (x) => (x < 0 ? -Math.floor(-x + 0.5) : Math.floor(x + 0.5)),
  $unpack(x) {
    if (!x || !Number.isFinite(x)) return [x, -1];
    let e = Math.floor(Math.log2(Math.abs(x)));
    let m = x / 2 ** e;
    if (Math.abs(m) >= 2) [m, e] = [m / 2, e + 1];
    if (Math.abs(m) < 1) [m, e] = [m * 2, e - 1];
    return [m, e];
  },
};

// --------------------------------------------------------------------------
// The modules that need nothing from outside
// --------------------------------------------------------------------------
const space = (c) => c === 32 || c === 9 || c === 10 || c === 13;
const Strings = {
  Length: (s) => size(B(s)),
  Append(extra, s) {
    const at = size(s), from = B(extra);
    if (s.length && at < s.length) put(s.subarray(at), from === s ? from.slice() : from);
  },
  Copy: (from, to) => copy(to, B(from)),
  Compare: (a, b) => Math.sign(compare(B(a), B(b))),
  Pos(pattern, s, from = 0) {
    const p = B(pattern), n = size(p), t = B(s), len = size(t);
    from = Math.max(0, from);
    if (from > len) return -1;
    if (!n) return from;
    search: for (let i = from; i <= len - n; i++) {
      for (let j = 0; j < n; j++) if (t[i + j] !== p[j]) continue search;
      return i;
    }
    return -1;
  },
  Extract(s, pos, len, to) {
    const from = B(s), n = size(from);
    pos = Math.max(0, pos);
    if (pos > n) return void (to[0] = 0);
    put(to, from.slice(pos, pos + Math.max(0, Math.min(len, n - pos))), Math.min(len, n - pos));
  },
  NextWord(s, pos, word) {
    const t = B(s), n = size(t);
    let i = pos.v;
    while (i < n && space(t[i])) i++;
    const from = i;
    while (i < n && !space(t[i]) && i - from < 255) i++;
    put(word, t.slice(from, i), i - from);
    pos.v = i;
  },
  Insert(extra, pos, s) {
    const n = size(s), at = Math.max(0, Math.min(pos, n)), from = B(extra), all = new Int8Array(n + size(from));
    all.set(s.subarray(0, at));
    all.set(from.subarray(0, size(from)), at);
    all.set(s.subarray(at, n), at + size(from));
    put(s, all, all.length);
  },
  Delete(s, pos, len) {
    const n = size(s);
    pos = Math.max(0, pos);
    if (pos >= n) return;
    s.copyWithin(pos, Math.min(n, pos + len), n + 1);
  },
  Replace(extra, pos, s) {
    const n = size(s), at = Math.max(0, Math.min(pos, n)), from = B(extra), end = Math.min(at + size(from), s.length - 1);
    if (end > at) s.set(from.subarray(0, end - at), at);
    if (end > n) s[end] = 0;
  },
  ToUpper(s) {
    for (let i = 0, n = size(s); i < n; i++) if (s[i] >= 97 && s[i] <= 122) s[i] -= 32;
  },
  ToLower(s) {
    for (let i = 0, n = size(s); i < n; i++) if (s[i] >= 65 && s[i] <= 90) s[i] += 32;
  },
  Trim(s) {
    let a = 0, z = size(s);
    while (a < z && space(s[a])) a++;
    while (z > a && space(s[z - 1])) z--;
    s.copyWithin(0, a, z);
    if (z - a < s.length) s[z - a] = 0;
  },
  IntToStr: (n, s) => put(s, B(String(n | 0))),
  RealToStr: (x, s) => put(s, B(general(x))),
  StrToInt(s, n) {
    const m = INTEGER.exec(raw(s));
    if (m) n.v = readInt(m[1]);
    return !!m;
  },
  StrToReal(s, x) {
    const m = REAL.exec(raw(s));
    if (m) x.v = readReal(m[1]);
    return !!m;
  },
  StartsWith(s, prefix) {
    const p = B(prefix), t = B(s);
    for (let i = 0; i < p.length && p[i]; i++) if (t[i] !== p[i]) return false;
    return true;
  },
  EndsWith(s, suffix) {
    const t = B(s), p = B(suffix), n = size(t), k = size(p);
    return k <= n && same(t.subarray(n - k), p);
  },
  Split(s, sep, n, part) {
    const t = B(s), len = size(t);
    let i = 0;
    for (; n > 0; n--) {
      while (i < len && t[i] !== sep) i++;
      if (i++ >= len) {
        part[0] = 0;
        return false;
      }
    }
    let end = i;
    while (end < len && t[end] !== sep && end - i < 255) end++;
    put(part, t.slice(i, end), end - i);
    return true;
  },
};

class Table {
  constructor() {
    this.names = new Map();
    this.lists = Array.from({ length: 256 }, () => []); // in the order that the C one gives them
    this.at = this.left = null;
  }
  static copy(to, from) {
    return Object.assign(to, from);
  }
}
const Dict = {
  Table,
  Init: (d) => void Object.assign(d, new Table()),
  Put(d, key, value) {
    const k = raw(key).slice(0, 255), v = raw(value).slice(0, 255), old = d.names.get(k);
    if (old) return void (old.v = v);
    let h = 5381;
    for (let i = 0; i < k.length; i++) h = Math.imul(h, 33) ^ k.charCodeAt(i);
    const e = { k, v, h: h & 255 };
    d.names.set(k, e);
    d.lists[e.h].unshift(e);
  },
  Get(d, key, value) {
    const e = d.names.get(raw(key));
    putRaw(value, e ? e.v : "");
    return !!e;
  },
  Has: (d, key) => d.names.has(raw(key)),
  Remove(d, key) {
    const e = d.names.get(raw(key));
    if (!e) return;
    d.names.delete(e.k);
    d.lists[e.h].splice(d.lists[e.h].indexOf(e), 1);
  },
  Clear: (d) => Dict.Init(d),
  First(d, key, value) {
    d.left = d.lists.flat();
    d.at = 0;
    return Dict.Next(d, key, value);
  },
  Next(d, key, value) {
    const e = d.left?.[d.at++];
    if (!e) return false;
    putRaw(key, e.k);
    putRaw(value, e.v);
    return true;
  },
};
const putRaw = (s, text) => put(s, Int8Array.from(text, (c) => c.charCodeAt(0)), text.length);

/** the numbers of glibc's rand(), so that Random.Seed gives the same game there and here */
function makeRandom() {
  let r = [], at = 0;
  const next = () => {
    const v = (r[at - 31] + r[at - 3]) >>> 0;
    r[at++] = v;
    if (at > 100000) [r, at] = [r.slice(at - 31), 31];
    return v >>> 1;
  };
  const Random = {
    Seed(n) {
      r = [(n >>> 0) || 1];
      let x = r[0] | 0;
      for (let i = 1; i < 31; i++) {
        x = Number((16807n * BigInt(x)) % 2147483647n);
        if (x < 0) x += 2147483647;
        r[i] = x >>> 0;
      }
      for (let i = 31; i < 34; i++) r[i] = r[i - 31];
      at = 34;
      for (let i = 0; i < 310; i++) next();
    },
    Int: (n) => (n > 0 ? next() % n : 0),
    Real: () => next() / 2147483648,
    Randomize: () => Random.Seed((Date.now() ^ (Math.random() * 4294967296)) >>> 0),
  };
  Random.Randomize();
  return Random;
}

function makeRegex() {
  const ready = new Map();
  let found = null, base = 0;
  function pattern(p) { // POSIX's extended kind, with \d \w \s, as JavaScript's
    let r = ready.get(p);
    if (r !== undefined) return r;
    let s = "";
    for (let i = 0; i < p.length; i++) {
      if (p[i] === "\\" && i + 1 < p.length) s += p[i] + p[++i];
      else if (p[i] === "[") {
        s += "[";
        if (p[i + 1] === "^") s += p[++i];
        if (p[i + 1] === "]") {
          s += "\\]";
          i++;
        }
        for (i++; i < p.length && p[i] !== "]"; i++) {
          const m = /^\[:(\w+):\]/.exec(p.slice(i));
          if (m) {
            s += { alpha: "a-zA-Z", digit: "0-9", alnum: "a-zA-Z0-9", upper: "A-Z", lower: "a-z", space: "\\s", punct: "!-\\/:-@\\[-`{-~", xdigit: "0-9A-Fa-f", blank: " \\t", print: " -~", graph: "!-~", cntrl: "\\0-\\x1f\\x7f" }[m[1]] ?? "";
            i += m[0].length - 1;
          } else if (p[i] === "\\" && /[dDwWsSntr]/.test(p[i + 1] || "")) s += p[i] + p[++i];
          else s += "\\[".includes(p[i]) ? "\\" + p[i] : p[i];
        }
        s += "]";
      } else s += p[i];
    }
    try {
      r = new RegExp(s, "ds");
    } catch {
      r = null;
    }
    ready.set(p, r);
    return r;
  }
  return {
    FindAt(p, s, from) {
      const r = from >= 0 && pattern(raw(p));
      found = r ? r.exec(raw(s).slice(from)) : null;
      base = from;
      return found ? from + found.index : -1;
    },
    MatchLen: () => (found ? found[0].length : 0),
    NumGroups(p) {
      const r = pattern(raw(p));
      return r ? new RegExp(r.source + "|", "s").exec("").length - 1 : 0;
    },
    GroupStart: (n) => (found?.indices[n] ? base + found.indices[n][0] : -1),
    GroupLen: (n) => found?.[n]?.length ?? 0,
    GetGroup: (n, s) => putRaw(s, (found?.[n] ?? "").slice(0, 255)),
  };
}

const DAYS = "Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "), MONTHS = "January February March April May June July August September October November December".split(" ");
function strftime(d, f) {
  const two = (n, fill = "0") => String(n).padStart(2, fill), hour = d.getHours() % 12 || 12, day = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(d.getFullYear(), 0, 1)) / 864e5);
  return f.replace(/%([-A-Za-z%])([A-Za-z])?/g, (all, c, after) => {
    const bare = c === "-", k = bare ? after : c, v = {
      Y: () => d.getFullYear(), y: () => two(d.getFullYear() % 100), C: () => two(Math.floor(d.getFullYear() / 100)), m: () => two(d.getMonth() + 1), d: () => two(d.getDate()), e: () => two(d.getDate(), " "), H: () => two(d.getHours()), I: () => two(hour), M: () => two(d.getMinutes()), S: () => two(d.getSeconds()),
      p: () => (d.getHours() < 12 ? "AM" : "PM"), a: () => DAYS[d.getDay()].slice(0, 3), A: () => DAYS[d.getDay()], b: () => MONTHS[d.getMonth()].slice(0, 3), h: () => MONTHS[d.getMonth()].slice(0, 3), B: () => MONTHS[d.getMonth()], j: () => String(day + 1).padStart(3, "0"), u: () => d.getDay() || 7, w: () => d.getDay(),
      s: () => Math.floor(d / 1000), n: () => "\n", t: () => "\t", "%": () => "%", F: () => strftime(d, "%Y-%m-%d"), T: () => strftime(d, "%H:%M:%S"), R: () => strftime(d, "%H:%M"), D: () => strftime(d, "%m/%d/%y"), c: () => strftime(d, "%a %b %e %H:%M:%S %Y"), x: () => strftime(d, "%m/%d/%y"), X: () => strftime(d, "%H:%M:%S"),
      z: () => {
        const o = -d.getTimezoneOffset();
        return (o < 0 ? "-" : "+") + two(Math.floor(Math.abs(o) / 60)) + two(Math.abs(o) % 60);
      },
      Z: () => /\(?([A-Z]{2,5})\)?$/.exec(d.toLocaleTimeString("en-US", { timeZoneName: "short" }))?.[1] ?? "",
    }[k];
    if (!v) return all;
    return bare ? String(v()).replace(/^[0 ]+(?=.)/, "") : v() + (after ?? "");
  });
}

// --------------------------------------------------------------------------
// Editor: text with a gap at the cursor
// --------------------------------------------------------------------------
class Handle {
  constructor() {
    this.buf = new Int8Array(4096);
    this.a = 0; // the gap, and the cursor, begin here
    this.z = 4096;
    this.changed = false;
    this.found = -1;
    this.pattern = "";
    this.past = [];
  }
  get length() {
    return this.buf.length - (this.z - this.a);
  }
  at(i) {
    return i < this.a ? this.buf[i] : this.buf[i + this.z - this.a];
  }
  go(pos) {
    pos = Math.max(0, Math.min(pos, this.length));
    if (pos < this.a) {
      const n = this.a - pos;
      this.buf.copyWithin(this.z - n, pos, this.a);
      this.z -= n;
    } else {
      const n = pos - this.a;
      this.buf.copyWithin(this.a, this.z, this.z + n);
      this.z += n;
    }
    this.a = pos;
  }
  insert(pos, text) {
    if (this.z - this.a < text.length) {
      const more = new Int8Array(this.buf.length + text.length + Math.max(4096, this.buf.length >> 1)), after = this.buf.length - this.z;
      more.set(this.buf.subarray(0, this.a));
      more.set(this.buf.subarray(this.z), more.length - after);
      this.buf = more;
      this.z = more.length - after;
    }
    this.go(pos);
    this.buf.set(text, this.a);
    this.a += text.length;
    this.changed = true;
  }
  remove(pos, n) {
    this.go(pos);
    this.z += n;
    this.changed = true;
  }
  note(kind, pos, text) {
    this.past.push({ kind, pos, text: [...text] });
    if (this.past.length > 512) this.past.shift();
  }
  start(line) { // of a line counted from 0
    let pos = 0;
    const n = this.length;
    while (line > 0 && pos < n) if (this.at(pos++) === 10) line--;
    return pos;
  }
  end(pos) {
    const n = this.length;
    while (pos < n && this.at(pos) !== 10) pos++;
    return pos;
  }
  get line() {
    let n = 0;
    for (let i = 0; i < this.a; i++) if (this.buf[i] === 10) n++;
    return n;
  }
  get column() {
    let i = this.a;
    while (i > 0 && this.buf[i - 1] !== 10) i--;
    return this.a - i;
  }
  slice(a, b) {
    return Int8Array.from({ length: b - a }, (_, i) => this.at(a + i));
  }
}
const word = (c) => (c >= 48 && c <= 57) || (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || c === 95;
const lower = (c) => (c >= 65 && c <= 90 ? c + 32 : c);
const makeEditor = (host) => {
  const Editor = {
    New: () => new Handle(),
    Free() {},
    *Load(h, path) {
      const d = yield host.read(S(path));
      if (!d) return 0;
      const fresh = new Handle();
      fresh.insert(0, new Int8Array(d.buffer, d.byteOffset, d.length));
      Object.assign(h, fresh, { changed: false });
      return 1;
    },
    *Save(h, path) {
      if (!(yield host.write(S(path), new Uint8Array(h.slice(0, h.length).buffer)))) return 1;
      h.changed = false;
      return 0;
    },
    Len: (h) => h.length,
    IsModified: (h) => +h.changed,
    CursorPos: (h) => h.a,
    LineCount(h) {
      let n = 1;
      for (let i = 0; i < h.a; i++) if (h.buf[i] === 10) n++;
      for (let i = h.z; i < h.buf.length; i++) if (h.buf[i] === 10) n++;
      return n;
    },
    CursorLine: (h) => h.line + 1,
    CursorCol: (h) => h.column + 1,
    MoveLeft: (h) => h.go(h.a - 1),
    MoveRight: (h) => h.go(h.a + 1),
    MoveUp(h) {
      const line = h.line, col = h.column;
      if (!line) return;
      const from = h.start(line - 1);
      h.go(Math.min(from + col, h.end(from)));
    },
    MoveDown(h) {
      const line = h.line, col = h.column;
      if (line >= Editor.LineCount(h) - 1) return;
      const from = h.start(line + 1);
      h.go(Math.min(from + col, h.end(from)));
    },
    MoveLineStart: (h) => h.go(h.a - h.column),
    MoveLineEnd: (h) => h.go(h.end(h.a)),
    GotoLine: (h, line) => h.go(h.start(line - 1)),
    GotoPos: (h, pos) => h.go(pos),
    InsertChar(h, ch) {
      const was = h.past.at(-1);
      if (was?.kind === "in" && was.pos + was.text.length === h.a) was.text.push(ch);
      else h.note("in", h.a, [ch]);
      h.insert(h.a, [ch]);
    },
    InsertStr(h, s) {
      const t = B(s).slice(0, size(B(s)));
      if (!t.length) return;
      h.note("in", h.a, t);
      h.insert(h.a, t);
    },
    Backspace(h) {
      if (!h.a) return;
      const c = h.buf[h.a - 1], was = h.past.at(-1);
      if (was?.kind === "out" && was.pos === h.a - 1 + 1) {
        was.text.unshift(c);
        was.pos--;
      } else h.note("out", h.a - 1, [c]);
      h.a--;
      h.changed = true;
    },
    DeleteChar(h) {
      if (h.a >= h.length) return;
      h.note("out", h.a, [h.buf[h.z++]]);
      h.changed = true;
    },
    Undo(h) {
      const u = h.past.pop();
      if (!u) return;
      if (u.kind === "in") h.remove(u.pos, u.text.length);
      else h.insert(u.pos, u.text);
      h.go(u.pos);
    },
    GetLine(h, line, cap, buf) {
      const from = h.start(line - 1), n = Math.max(0, Math.min(h.end(from) - from, cap - 1));
      for (let i = 0; i < n; i++) buf[i] = h.at(from + i);
      buf[n] = 0;
      return n;
    },
    Find(h, pattern, exactly, whole) {
      const p = B(pattern);
      Object.assign(h, { pattern: p.slice(0, Math.min(255, size(p))), exactly, whole, found: -1 });
      return Editor.FindAgain(h);
    },
    FindAgain(h) {
      const n = h.pattern.length, len = h.length, start = h.a, p = h.exactly ? h.pattern : Int8Array.from(h.pattern, lower);
      if (!n) return 0;
      const here = (i) => {
        for (let j = 0; j < n; j++) if ((h.exactly ? h.at(i + j) : lower(h.at(i + j))) !== p[j]) return false;
        return !h.whole || !((i > 0 && word(h.at(i - 1))) || (i + n < len && word(h.at(i + n))));
      };
      for (const [from, to] of [[start, len], [0, start]]) for (let i = from; i <= to - n; i++) if (here(i)) {
        h.go(i + n);
        [h.found, h.foundLength] = [i, n];
        return 1;
      }
      return 0;
    },
    Replace(h, s) {
      if (h.found < 0) return 0;
      const pos = h.found, t = B(s).slice(0, size(B(s)));
      h.note("out", pos, h.slice(pos, pos + h.foundLength));
      h.remove(pos, h.foundLength);
      h.note("in", pos, t);
      h.insert(pos, t);
      h.found = -1;
      return Editor.FindAgain(h);
    },
  };
  return Editor;
};

// --------------------------------------------------------------------------
// Files.  One is read whole when it is opened, and written when it is closed or registered.
// --------------------------------------------------------------------------
class File {
  constructor(name, data) {
    Object.assign(this, { name, data, length: data.length, changed: false });
  }
  byte(pos, b) {
    if (pos >= this.data.length) {
      const more = new Uint8Array(Math.max(1024, pos + 1, this.data.length * 2));
      more.set(this.data);
      this.data = more;
    }
    this.data[pos] = b;
    if (pos >= this.length) this.length = pos + 1;
    this.changed = true;
  }
}
class Rider {
  constructor() {
    this.f = null;
    this.pos = 0;
    this.eof = false;
  }
  static copy(to, from) {
    return Object.assign(to, from);
  }
}
function makeFiles(host, open) {
  const view = new DataView(new ArrayBuffer(8));
  const next = (r) => (!r.f || r.eof ? -2 : r.pos < r.f.length ? r.f.data[r.pos++] : -1);
  const many = (r, n) => {
    if (!r.f || r.eof || r.pos + n > r.f.length) return !(r.eof = true);
    for (let i = 0; i < n; i++) view.setUint8(i, r.f.data[r.pos++]);
    return true;
  };
  function* flush(f) {
    if (!f?.changed) return;
    f.changed = false;
    yield host.write(f.name, f.data.slice(0, f.length));
  }
  const Files = {
    Rider, flush,
    *Old(name) {
      const path = S(name), d = path === "" ? null : yield host.read(path);
      if (!d) return null;
      const f = new File(path, d);
      open.add(f);
      return f;
    },
    *New(name) {
      const path = S(name);
      if (path === "" || !(yield host.write(path, new Uint8Array(0)))) return null;
      const f = new File(path, new Uint8Array(0));
      open.add(f);
      return f;
    },
    Register: flush,
    *Close(f) {
      yield* flush(f);
      open.delete(f);
    },
    Length: (f) => (f ? f.length : 0),
    *Delete(name) {
      yield host.remove(S(name));
    },
    *Rename(from, to) {
      for (const f of open) if (f.name === S(from)) yield* flush(f);
      yield host.rename(S(from), S(to));
    },
    *Exists(name) {
      return S(name) !== "" && !!(yield host.read(S(name)));
    },
    Set(r, f, pos) {
      [r.f, r.eof, r.pos] = [f, false, f ? Number(pos) : 0];
    },
    Pos: (r) => r.pos,
    Base: (r) => r.f,
    Read(r, x) {
      const b = next(r);
      if (b >= 0) x.v = b;
      else {
        r.eof = true;
        if (b === -1) x.v = 0;
      }
    },
    ReadChar(r, x) {
      const b = next(r);
      if (b >= 0) x.v = (b << 24) >> 24;
      else {
        r.eof = true;
        if (b === -1) x.v = 0;
      }
    },
    ReadInt(r, x) {
      if (many(r, 4)) x.v = view.getInt32(0, true);
    },
    ReadBool(r, x) {
      const b = next(r);
      if (b < 0) r.eof = true;
      x.v = b > 0;
    },
    ReadReal(r, x) {
      if (many(r, 8)) x.v = view.getFloat64(0, true);
    },
    ReadString(r, s) {
      let b, i = 0;
      while ((b = next(r)) > 0) s[i++] = b;
      if (b < 0) r.eof = true;
      s[Math.min(i, s.length - 1)] = 0;
    },
    ReadLine(r, s) {
      let b, i = 0;
      const cap = s.length - 1;
      while ((b = next(r)) >= 0 && b !== 10) if (i < cap) s[i++] = b;
      if (b < 0 && !i) r.eof = true;
      s[i] = 0;
    },
    ReadNum(r, x) {
      let n = 0, shift = 0, b;
      do {
        b = next(r);
        if (b < 0) {
          r.eof = true;
          b = 0;
        }
        n |= (b & 127) << shift;
        shift += 7;
      } while (b & 128);
      x.v = n;
    },
    Write(r, x) {
      if (r.f && !r.eof) r.f.byte(r.pos++, x & 255);
    },
    WriteInt(r, x) {
      view.setInt32(0, x, true);
      for (let i = 0; i < 4; i++) Files.Write(r, view.getUint8(i));
    },
    WriteBool: (r, x) => Files.Write(r, x ? 1 : 0),
    WriteReal(r, x) {
      view.setFloat64(0, x, true);
      for (let i = 0; i < 8; i++) Files.Write(r, view.getUint8(i));
    },
    WriteString(r, s) {
      const t = B(s);
      for (let i = 0; i < t.length && t[i]; i++) Files.Write(r, t[i]);
      Files.Write(r, 0);
    },
    WriteLine(r, s) {
      const t = B(s);
      for (let i = 0; i < t.length && t[i]; i++) Files.Write(r, t[i]);
      Files.Write(r, 10);
    },
    WriteNum(r, x) {
      let n = x >>> 0;
      do {
        const b = n & 127;
        n >>>= 7;
        Files.Write(r, n ? b | 128 : b);
      } while (n);
    },
  };
  return Files;
}
function makeZip(host) {
  const Zip = {
    *Open(path) {
      const d = yield host.read(S(path));
      if (!d || d.length < 22) return null;
      const v = new DataView(d.buffer, d.byteOffset, d.length);
      let e = d.length - 22;
      while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
      if (e < 0) return null;
      const entries = [];
      for (let i = 0, at = v.getUint32(e + 16, true); i < v.getUint16(e + 8, true) && at + 46 <= d.length && v.getUint32(at, true) === 0x02014b50; i++) {
        const n = v.getUint16(at + 28, true);
        entries.push({ name: latin.decode(d.subarray(at + 46, at + 46 + n)).slice(0, 511), how: v.getUint16(at + 10, true), packed: v.getUint32(at + 20, true), size: v.getUint32(at + 24, true), at: v.getUint32(at + 42, true) });
        at += 46 + n + v.getUint16(at + 30, true) + v.getUint16(at + 32, true);
      }
      return { d, v, entries };
    },
    Count: (z) => z?.entries.length ?? 0,
    EntryName: (z, i, s) => putRaw(s, z?.entries[i]?.name ?? ""),
    EntrySize: (z, i) => z?.entries[i]?.size ?? 0,
    Find: (z, name) => (z ? z.entries.findIndex((e) => e.name === raw(name)) : -1),
    bytes(z, i) {
      const e = z?.entries[i];
      if (!e || z.v.getUint32(e.at, true) !== 0x04034b50) return null;
      const from = e.at + 30 + z.v.getUint16(e.at + 26, true) + z.v.getUint16(e.at + 28, true), d = z.d.subarray(from, from + e.packed);
      try {
        return e.how === 0 ? d : e.how === 8 ? inflateRaw(d) : null;
      } catch {
        return null;
      }
    },
    Extract(z, i, buf) {
      const d = Zip.bytes(z, i);
      if (!d) return -1;
      const n = Math.min(d.length, buf.length);
      buf.set(d.subarray(0, n));
      return n;
    },
    *ExtractFile(z, i, path) {
      const d = Zip.bytes(z, i);
      return !!d && !!(yield host.write(S(path), d.slice()));
    },
    Close() {},
  };
  return Zip;
}

// --------------------------------------------------------------------------
// Terminal
// --------------------------------------------------------------------------
const KEYS = { UP: -96, DOWN: -95, LEFT: -94, RIGHT: -93, PGUP: 128, PGDN: 129, HOME: 130, END: 131, DELETE: 132, INSERT: 169, F1: 137, F2: 138, F3: 139, F4: 140, F5: 141, F6: 142, F7: 143, F8: 144, F9: 145, F10: 146, F11: 147, F12: 148 };
const SHIFTED = { UP: 165, DOWN: 166, LEFT: 167, RIGHT: 168 }, CONTROLLED = { LEFT: 133, RIGHT: 134, HOME: 135, END: 136 };
const signed = (c) => (c << 24) >> 24, tidy = (x) => Math.trunc(x) | 0;
function makeTerminal(io) {
  const W = 240, H = 100, dots = new Int32Array(W * H), { w } = io;
  let mods = 0, alt = 0, x = 0, y = 0, button = 0;
  const to = (x, y) => w(`\x1b[${y};${x}H`), char = (c) => io.byte(c);
  const T = {
    Init: () => io.begin(),
    *Restore() {
      yield* io.end();
    },
    *Shell(command) {
      yield* io.end();
      yield* io.exec(S(command));
      w("\n-- Press Enter to return --");
      yield* io.line();
      io.begin();
    },
    MouseOn: () => io.mouse(true),
    MouseOff: () => io.mouse(false),
    MouseX: () => x,
    MouseY: () => y,
    MouseBtn: () => button,
    Modifiers: () => mods,
    AltChar: () => alt,
    Goto: to,
    ShowCursor: () => w("\x1b[?25h"),
    HideCursor: () => w("\x1b[?25l"),
    Clear: () => w("\x1b[2J\x1b[H"),
    GetTickCount: () => Date.now(),
    Cols: () => io.size()[1],
    Rows: () => io.size()[0],
    *KeyPressed() {
      return yield* io.pressed();
    },
    *ReadKey() {
      const e = yield* io.key();
      [mods, alt] = [0, 0];
      if (!e) return -1;
      if (e.mouse) {
        const [kind, c, r, b] = e.mouse;
        [x, y] = [c + 1, r + 1];
        button = { PRESS: b, RELEASE: 3, "WHEEL-UP": 64, "WHEEL-DOWN": 65 }[kind] ?? 32;
        return signed(0xa4);
      }
      const [code, m] = e.key;
      if (typeof code === "string") {
        mods = m;
        return signed((m === 1 && SHIFTED[code]) || (m === 4 && CONTROLLED[code]) || KEYS[code] || 27);
      }
      if (code === 9 && m & 1) mods = 1;
      const c = m & 4 ? (code === 32 ? 0 : code & 31) : code;
      if (!(m & 2)) return signed(c);
      alt = signed(c);
      return 27;
    },
    Color: (fg, bg) => w(`\x1b[3${fg & 7};4${bg & 7}m`),
    Color256: (fg, bg) => w(`\x1b[38;5;${fg & 255};48;5;${bg & 255}m`),
    Reset: () => w("\x1b[0m"),
    Fill(x, y, wide, high, ch) {
      for (let r = 0; r < high; r++) T.HLine(x, y + r, wide, ch);
    },
    HLine(x, y, len, ch) {
      to(x, y);
      for (let i = 0; i < len; i++) char(ch);
    },
    VLine(x, y, len, ch) {
      for (let i = 0; i < len; i++) {
        to(x, y + i);
        char(ch);
      }
    },
    Box(x, y, wide, high) {
      if (wide < 2 || high < 2) return;
      const line = "─".repeat(wide - 2);
      to(x, y);
      w(`┌${line}┐`);
      for (let r = 1; r < high - 1; r++) {
        to(x, y + r);
        w("│");
        to(x + wide - 1, y + r);
        w("│");
      }
      to(x, y + high - 1);
      w(`└${line}┘\n`);
    },
    Sprite(x, y, s, color) {
      const t = B(s);
      w(`\x1b[3${color & 7}m`);
      for (let i = 0, cx = x; i < t.length && t[i]; i++) {
        if (t[i] === 10) to((cx = x), ++y);
        else {
          to(cx++, y);
          char(t[i]);
        }
      }
      w("\x1b[0m");
    },
    InvalidateBuf() {},
    ClearBuf: () => void dots.fill(0),
    FillBuf: (color) => void dots.fill(color),
    Plot(x, y, color) {
      if (x >= 0 && x < W && y >= 0 && y < H) dots[y * W + x] = color || 7;
    },
    *Flush() {
      for (let r = 0; r < H; r += 2) {
        const a = r * W, b = a + W;
        let first = 0, last = W - 1;
        while (first < W && !dots[a + first] && !dots[b + first]) first++;
        if (first === W) continue;
        while (!dots[a + last] && !dots[b + last]) last--;
        let s = `\x1b[${r / 2 + 1};${first + 1}H`;
        for (let c = first; c <= last; c++) {
          const top = dots[a + c], low = dots[b + c];
          s += !top && !low ? "\x1b[C" : top === low ? `\x1b[38;5;${top}m█` : top ? `\x1b[38;5;${top};48;5;${low}m▀` : `\x1b[38;5;${low};48;5;0m▄`;
        }
        w(s);
      }
      w("\x1b[0m");
      yield* io.breathe();
    },
    Circle(cx, cy, r, color) {
      let x = 0, y = r, d = 1 - r;
      while (x <= y) {
        for (const [a, b] of [[x, y], [y, x]]) for (const [i, j] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) T.Plot(cx + i * a, cy + j * b, color);
        if (d < 0) d += 2 * x + 3;
        else {
          d += 2 * (x - y) + 5;
          y--;
        }
        x++;
      }
    },
    FillCircle(cx, cy, r, color) {
      let x = 0, y = r, d = 1 - r;
      while (x <= y) {
        for (let i = cx - x; i <= cx + x; i++) for (const j of [-y, y]) T.Plot(i, cy + j, color);
        for (let i = cx - y; i <= cx + y; i++) for (const j of [-x, x]) T.Plot(i, cy + j, color);
        if (d < 0) d += 2 * x + 3;
        else {
          d += 2 * (x - y) + 5;
          y--;
        }
        x++;
      }
    },
    Line(x0, y0, x1, y1, color) {
      const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
      let err = dx - dy;
      for (;;) {
        T.Plot(x0, y0, color);
        if (x0 === x1 && y0 === y1) return;
        const e = 2 * err;
        if (e > -dy) {
          err -= dy;
          x0 += sx;
        }
        if (e < dx) {
          err += dx;
          y0 += sy;
        }
      }
    },
    RGBColor(r, g, b) {
      if (r === g && g === b) return r < 8 ? 16 : r > 248 ? 231 : tidy(((r - 8) / 247) * 24 + 232.5);
      const six = (v) => tidy((v / 255) * 5 + 0.5);
      return 16 + 36 * six(r) + 6 * six(g) + six(b);
    },
  };
  return T;
}

// --------------------------------------------------------------------------
// A program
// --------------------------------------------------------------------------
export function makeOberon(host) {
  const now = () => performance.now();
  return async function oberon(name, terminal, here, main, files, map) {
    // ---- what is written.  Bytes, as a character may come in several pieces.
    let bytes = new Uint8Array(65536), n = 0, flushed = now(), breathed = now();
    const decoder = new TextDecoder();
    const TAKES_SCREEN = /\x1b\[[\d;]*[Hf]|\x1b\[[23]?J|\x1b\[\?1049h/;
    let vt = null, active = terminal && !!host.screen, mouse = false, begun = false;
    const events = [];
    let wake = null, ended = false;
    const send = (text) => {
      if (!text) return;
      if (vt) return vt.write(text);
      if (active && TAKES_SCREEN.test(text)) {
        const at = TAKES_SCREEN.exec(text).index;
        send(text.slice(0, at));
        open();
        return vt.write(text.slice(at));
      }
      host.print(text);
    };
    const flush = () => {
      if (n) send(decoder.decode(bytes.subarray(0, n), { stream: true }));
      n = 0;
      flushed = now();
      if (vt) {
        const c = vt.changes();
        if (c) host.screen.show(c);
      }
    };
    const byte = (c) => {
      bytes[n++] = c;
      if (n === bytes.length) flush();
      else if (c === 10 && now() - flushed > 40) flush();
    };
    const w = (s) => {
      for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i);
        if (c < 128) byte(c);
        else {
          for (const b of encoder.encode(s.slice(i))) byte(b);
          return;
        }
      }
    };
    const array = (s) => {
      for (let i = 0; i < s.length && s[i]; i++) byte(s[i]);
    };
    const open = () => {
      if (vt || !active) return;
      vt = makeVt(...host.screen.size());
      host.screen.open();
      host.screen.mouse(mouse);
    };
    function close() {
      if (begun) w("\x1b[0m\x1b[?25h"); // (as the original does into a pipe, once Terminal.Init was called)
      flush();
      if (vt) host.screen.close(vt.text(true));
      vt = null;
      active = false;
    }

    // ---- what is typed
    host.hear = (e) => {
      if (e === null) ended = true;
      else if (e.size) {
        vt?.resize(...e.size);
        const c = vt?.changes();
        if (c) host.screen.show(c);
      } else if (e.mouse) {
        if (!mouse) return;
        const move = (x) => x?.mouse && ["MOVE", "DRAG"].includes(x.mouse[0]);
        if (move(e) && move(events.at(-1))) events.pop(); // (of moves that nobody has looked at yet, only the last counts)
        events.push(e);
      } else if (e.key[0] > 127) for (const b of encoder.encode(String.fromCodePoint(e.key[0]))) events.push({ key: [b, 0] });
      else events.push(e);
      wake?.();
      wake = null;
    };
    function* breathe(least = 8) {
      if (now() - breathed < least) return;
      flush();
      yield host.tick();
      breathed = now();
    }
    let typed = "", over = false;
    function* fill(prompt = "") { // another line of what is typed; false at the end
      if (over) return false;
      flush();
      let s;
      if (vt) s = yield* onScreen(prompt);
      else {
        if (prompt) {
          w(prompt);
          flush();
        }
        s = yield host.line();
      }
      if (s === null) return !(over = true);
      typed += s;
      return true;
    }
    function* onScreen(prompt) { // a line, typed where the cursor is
      w(prompt + "\x1b[?25h");
      let s = "";
      for (;;) {
        const e = yield* key(), c = e?.key?.[0];
        if (!e || (c === 4 && !s)) return null;
        if (c === 13) break;
        if (c === 127) {
          if (s) w("\b \b");
          s = s.slice(0, -1);
        } else if (typeof c === "number" && c >= 32 && !(e.key[1] & 6)) {
          s += String.fromCharCode(c);
          byte(c);
        }
      }
      w("\n");
      return new TextDecoder().decode(Uint8Array.from(s, (c) => c.charCodeAt(0))) + "\n";
    }
    function* key() {
      if (!host.screen) { // (keys from a pipe)
        const c = yield* take();
        if (c !== 27 || typed === "" || typed[0] === "[") return c < 0 ? null : { key: [c & 255, 0] };
        return { key: [(yield* take()) & 255, 2] };
      }
      open();
      flush();
      while (!events.length && !ended) yield new Promise((ok) => (wake = ok));
      breathed = now();
      return events.shift() ?? null;
    }
    const left = [];
    const getc = () => { // (typed holds text; the program wants bytes)
      const ch = String.fromCodePoint(typed.codePointAt(0));
      typed = typed.slice(ch.length);
      left.push(...encoder.encode(ch));
      return left.shift();
    };
    function* take() { // getchar()
      if (left.length) return left.shift();
      return typed || (yield* fill()) ? getc() : -1;
    }
    function* pattern(rx) { // scanf
      left.length = 0;
      while (!/\S/.test(typed)) {
        typed = "";
        if (!(yield* fill())) return null;
      }
      const m = rx.exec(typed);
      typed = m ? typed.slice(m[0].length) : typed.trimStart();
      return m && m[1];
    }
    const io = {
      w, byte, breathe, key,
      size: () => host.screen?.size() ?? host.size?.() ?? [24, 80],
      *pressed() {
        if (!host.screen) return left.length > 0 || typed !== "" || (yield* fill());
        if (events.length) return true;
        open();
        yield* breathe(4);
        return events.length > 0;
      },
      begin() {
        active = !!host.screen;
        begun ||= !active;
        w("\x1b[?25l");
      },
      *end() {
        close();
      },
      mouse(on) {
        mouse = on;
        if (vt) host.screen.mouse(on);
        else if (!host.screen) w(on ? "\x1b[?1000h\x1b[?1003h\x1b[?1006h" : "\x1b[?1000l\x1b[?1003l\x1b[?1006l");
      },
      *line() {
        typed = "";
        yield* fill();
        typed = "";
      },
      *exec(line) {
        flush();
        for (const f of opened) yield* Files.flush(f);
        return yield host.exec(line);
      },
    };

    // ---- the modules that belong to this run
    const opened = new Set(), Files = makeFiles(host, opened);
    const err = (s) => {
      if (vt || !host.error) return w(s);
      flush();
      host.error(s);
    };
    const Out = {
      String: (s) => (typeof s === "string" ? w(s) : array(s)),
      Char: (c) => byte(c),
      Int(x, width = 0) {
        if (x === undefined) throw new Fault("an ARRAY was read outside its bounds");
        w(width < 0 ? String(x).padEnd(-width) : String(x).padStart(width));
      },
      Real: (x) => w(general(x)),
      Fixed: (x, width, d) => w(fixed(x, d).padEnd(Math.abs(width))),
      Ln: () => byte(10),
      Flush: () => flush(),
      ErrString: (s) => err(S(s)),
      ErrChar: (c) => err(String.fromCharCode(c & 255)),
      ErrInt: (x, width = 0) => err(String(x).padStart(width)),
      ErrLn: () => err("\n"),
    };
    const In = {
      *Char(ch) {
        ch.v = signed(yield* take());
      },
      *Int(x) {
        const s = yield* pattern(INTEGER);
        if (s !== null) x.v = readInt(s);
      },
      *Real(x) {
        const s = yield* pattern(REAL);
        if (s !== null) x.v = readReal(s);
      },
      *Word(s) {
        const t = yield* pattern(/^\s*(\S+)/);
        if (t !== null) put(s, B(t));
      },
      *Line(s) {
        let c, i = 0;
        do c = yield* take(); while (c === 10 || c === 13);
        if (c >= 0) s[i++] = c;
        while (c >= 0 && i < s.length - 1 && (c = yield* take()) !== 10 && c !== 13 && c >= 0) s[i++] = c;
        s[i] = 0;
      },
    };
    In.Read = In.Char;
    In.String = In.Line;
    let entries = [], past = [];
    const OS = {
      *Exec(command) {
        return yield* io.exec(S(command));
      },
      Exit: (code) => $.halt(code),
      GetCwd: (s) => put(s, B(host.cwd)),
      *ChDir(path) {
        return yield host.chdir(S(path));
      },
      *DirOpen(path, filter) {
        const all = (yield host.list(S(path) || ".")) || [], end = S(filter);
        entries = all.filter((e) => e.dir || !end || e.name.endsWith(end)).sort((a, b) => !!b.dir - !!a.dir || compare(B(a.name), B(b.name)));
      },
      DirCount: () => entries.length,
      DirName: (i, s) => put(s, B(entries[i]?.name ?? "")),
      DirIsDir: (i) => !!entries[i]?.dir,
      DirSize: (i) => entries[i]?.size ?? 0,
      DirTime: (i) => Math.floor((entries[i]?.time ?? 0) / 1000),
      *FreeSpace() {
        return (yield host.room?.()) ?? 0;
      },
      *ClipWriteFile(path) {
        const d = yield host.read(S(path));
        if (d) yield host.copy(new TextDecoder().decode(d));
      },
      *ClipPasteCmd(path) {
        yield host.write(S(path), encoder.encode((yield host.paste()) ?? ""));
      },
    };
    const env = (s, v) => {
      const x = host.env[S(s)];
      put(v, B(x ?? ""));
      return x !== undefined;
    };
    const Parallel = {
      SetMaxCPU() {},
      NumCPU: () => 1,
      For(from, to, body) {
        for (let i = from; i < to; i++) body(i);
      },
      *ForWaiting(from, to, body) {
        for (let i = from; i < to; i++) yield* body(i);
      },
    };
    const History = {
      *ReadLine(prompt, s) {
        typed = "";
        s[0] = 0;
        if (!(yield* fill(S(prompt)))) return;
        put(s, B(typed.replace(/\n$/, "")), undefined, 256);
        if (typed.trim()) past.push(typed.trimEnd());
        typed = "";
      },
      Add: (s) => void past.push(S(s)),
      *Load(path) {
        const d = yield host.read(S(path));
        if (d) past = new TextDecoder().decode(d).split("\n").filter(Boolean);
        return !!d;
      },
      *Save(path) {
        return !!(yield host.write(S(path), encoder.encode(past.slice(-500).map((x) => x + "\n").join(""))));
      },
      Clear: () => void (past = []),
      Interrupted: () => false,
    };
    const Time = {
      Now: () => Date.now(),
      *Sleep(ms) {
        flush();
        yield new Promise((ok) => setTimeout(ok, Math.max(0, ms)));
        breathed = now();
      },
      Format: (t, f, s) => put(s, B(strftime(new Date(Number(t)), S(f)))),
    };
    const Args = { Count: () => host.args.length, Get: (i, s) => put(s, B(i === 0 ? name : host.args[i - 1] ?? "")), GetEnv: (k, v) => void env(k, v), ExeDir: (s) => put(s, B(host.cwd)) };
    const $ = {
      ...CORE, Out, In, Strings, Files, Dict, OS, Time, Args, History, Parallel, Env: { Get: env }, Terminal: makeTerminal(io), Zip: makeZip(host), Editor: makeEditor(host), Random: makeRandom(), Regex: makeRegex(), ClojCompletion: { Register() {} },
      halt(code) {
        throw new Halt(code | 0);
      },
    };
    if (host.seed !== undefined) $.Random.Seed(host.seed);

    // ---- run it
    let code = 0, trouble = "";
    try {
      const program = main($);
      let r = program.next();
      while (!r.done) {
        let v;
        try {
          v = await r.value;
        } catch (e) {
          r = program.throw(e);
          continue;
        }
        r = program.next(v);
      }
    } catch (e) {
      if (e instanceof Halt) code = e.code & 255;
      else [code, trouble] = [1, `${where(e, here, files, map)}${explain(e)}\n`];
    }
    close();
    for (const f of opened) for (const p of Files.flush(f)) await p;
    host.hear = null;
    if (trouble) (host.error || host.print)(trouble);
    host.status = code;
  };
}

const lineOf = (e) => {
  const at = /(?:<anonymous>|Function(?: code)?|AsyncFunction)[^\n]*?:(\d+)(?::\d+)?\)?$/m.exec(e.stack || "");
  return at ? +at[1] : 0;
};
/** "file.mod:12: ", from the line of JavaScript an error came from */
function where(e, here, files, map) {
  const start = lineOf(here), at = lineOf(e);
  if (!start || !at || at <= start) return "";
  let file = 0, line = 0;
  for (const part of map.split(",").slice(0, at - start)) {
    const [f, d] = part.includes(":") ? part.split(":") : [null, part];
    if (f) file = +f;
    line += d ? parseInt(d, 36) : 0;
  }
  return line ? `${files[file]}:${line}: ` : "";
}
function explain(e) {
  if (e instanceof Fault) return e.message;
  if (e instanceof RangeError) return /stack|recursion/i.test(e.message) ? "procedures call each other without end" : "there is not that much memory";
  if (e instanceof TypeError && /null|undefined/.test(e.message)) return `NIL was followed, or an ARRAY was read outside its bounds (${e.message})`;
  return `${e.name}: ${e.message}`;
}
