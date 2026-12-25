// The module "shell" of the ported dungeon crawlers: the pieces of Python that they use
// and the wargames (see grognard/py.js) don't, and a disk of each window's own.
import { $D, $err, $f, $fmt, fromText, toText } from "../grognard/py.js";
import { worded } from "../tilerpg/shell.js";

const two = (n) => String(n).padStart(2, "0");

const TABLE = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? (n >>> 1) ^ 0xedb88320 : n >>> 1;
  return n;
});
export function crc32(what) {
  let c = 0xffffffff;
  for (const b of typeof what === "string" ? new TextEncoder().encode(what) : what) c = TABLE[(c ^ b) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// An object's own things as a dictionary: updating it changes the object.
class Vars extends $D {
  constructor(o) {
    super(Object.entries(o));
    this.$of = o;
  }
  update(d) {
    for (const [k, v] of d.items()) {
      this.set(k, v);
      this.$of[k] = v;
    }
    return null;
  }
}

const ordered = (x) => {
  if (Array.isArray(x)) return x.map(ordered);
  return x instanceof $D ? new $D(x.items().sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([k, v]) => [k, ordered(v)])) : x;
};
const json = {
  dumps: $f((x, sort_keys = false) => toText(sort_keys ? ordered(worded(x)) : worded(x)), ["obj", "sort_keys"]),
  loads: fromText,
  dump: (x, file) => file.write(json.dumps(x)),
  load: (file) => fromText(file.read()),
};

// disk: {get(path), put(path, text), rename(from, to), stamp(path)}; now() in seconds.
export const shell = (disk, now = () => Date.now() / 1000) => ($req, $M) => {
  const has = (path) => disk.get(path) !== null, absent = (path) => $err("OSError", "no file " + path);
  Object.assign($M, {
    json, home_dir: () => "",
    crc32, zlib: { crc32 },
    os: {
      path: { join: (...p) => p.filter(Boolean).join("/"), exists: has },
      replace: (a, b) => (disk.rename(a, b), null),
      stat(path) {
        if (!has(path)) throw absent(path);
        return { st_mtime_ns: disk.stamp(path) };
      },
    },
    open(path, mode = "r") {
      let text = mode === "r" ? disk.get(path) : "";
      if (text === null) throw absent(path);
      return { read: () => text, write: (s) => ((text += s), null), close: () => mode === "w" && disk.put(path, text) };
    },
    time: {
      time: now, perf_counter: () => performance.now() / 1000, localtime: (t) => new Date(t * 1000),
      strftime: (how, t) => how.replace("%d", two(t.getDate())).replace("%b", t.toLocaleString("en", { month: "short" })).replace("%H", two(t.getHours())).replace("%M", two(t.getMinutes())),
    },
    operator: { itemgetter: (...at) => {
      const from = Uint32Array.from(at), n = from.length;
      return (bytes) => {
        const out = new Uint8Array(n);
        for (let i = 0; i < n; i++) out[i] = bytes[from[i]];
        return out;
      };
    } },
    next(it, ...other) {
      const { value, done } = it[Symbol.iterator]().next();
      if (!done) return value;
      if (other.length) return other[0];
      throw $err("StopIteration");
    },
    fill(s, args) {
      if (s.replaceAll("%%", "").split("%").length - 1 !== args.length) throw $err("TypeError", "the wrong number of things for " + s);
      return $fmt(s, args);
    },
    type: (x) => x.constructor.$class,
    called: (fn, name) => Object.assign(fn, { $called: name }), // (its __name__)
    tied(C, method) { // a class's own method keeps its class when it is handed about
      const fn = C[method];
      C[method] = Object.assign((...a) => fn.apply(C, a), { $names: fn.$names, $rest: fn.$rest });
    },
    vars: (o) => new Vars(o),
    over: (C, method) => Object.getPrototypeOf(C.$made.prototype)[method], // (super()'s)
    printable: (s) => !/[\p{C}\p{Zl}\p{Zp}]/u.test(s) && !/[^\S ]/u.test(s),
  });
};
