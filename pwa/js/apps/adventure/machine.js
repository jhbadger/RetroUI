// The Z-machine: the computer, never built, that Infocom's stories and Inform's are compiled
// for.  Versions 3, 4, 5 and 8, after "The Z-Machine Standards Document" 1.0.
//
// It knows nothing of windows or of the browser.  run() goes on until the story wants
// something, and says what:
//
//   {type: "line", max, preload, ends, time}   a line of typing: answer with line(text, end)
//   {type: "char", time}                       one key: answer with key(code)
//   {type: "save", data}, {type: "restore"}    answer with saved(ok), restored(data or null)
//   {type: "busy"}                             it has been at it for a while: run() again
//   {type: "quit"}
//
// What it prints goes to a Screen (screen.js).
import { packSave, unpackSave } from "./quetzal.js";

export const VERSIONS = [3, 4, 5, 8];
const A2 = " \n0123456789.,!?_#'\"/\\-:()", A2_ROWS = ["abcdefghijklmnopqrstuvwxyz", "ABCDEFGHIJKLMNOPQRSTUVWXYZ", A2];
// ZSCII 155 to 223
const EXTRA = "äöüÄÖÜß»«ëïÿËÏáéíóúýÁÉÍÓÚÝàèìòùÀÈÌÒÙâêîôûÂÊÎÔÛåÅøØãñõÃÑÕæÆçÇþðÞÐ£œŒ¡¿";
const FLAGS2 = 0x10, BUDGET = 3e6, DEPTH = 20000;
const hex = (n) => "$" + n.toString(16);
const signed = (v) => (v << 16) >> 16;

/** why these bytes are no story that can be played, or "" */
export function whyNot(b) {
  const v = b[0], word = (a) => (b[a] << 8) | b[a + 1];
  if (b.length < 64 || v < 1 || v > 8) return "This is not a story for the Z-machine.";
  if (word(0x0e) < 64 || word(0x0e) > b.length || word(0x08) >= b.length || word(0x0a) >= b.length || word(0x0c) >= b.length || (v !== 6 && word(6) >= b.length)) return "This is not a story for the Z-machine, or part of it is missing.";
  if (!VERSIONS.includes(v)) return `This story is for version ${v} of the Z-machine.  Only versions 3, 4, 5 and 8 can be played here.`;
  return "";
}
/** the story inside a Blorb file, or the bytes as they are */
export function unwrap(b) {
  const id = (a) => String.fromCharCode(...b.subarray(a, a + 4)), len = (a) => ((b[a] << 24) | (b[a + 1] << 16) | (b[a + 2] << 8) | b[a + 3]) >>> 0;
  if (id(0) !== "FORM" || id(8) !== "IFRS") return b;
  for (let a = 12; a + 8 <= b.length; a += 8 + len(a + 4) + (len(a + 4) & 1)) if (id(a) === "ZCOD") return b.slice(a + 8, a + 8 + len(a + 4));
  throw new Error("There is no story for the Z-machine in this file.");
}

export class StoryError extends Error {}
export class Machine {
  constructor(bytes, screen, { seed = null } = {}) {
    const why = whyNot(bytes);
    if (why) throw new StoryError(why);
    this.original = bytes;
    this.screen = screen;
    this.version = bytes[0];
    this.seed = seed;
    this.packed = this.version === 3 ? 2 : this.version === 8 ? 8 : 4;
    this.turns = 0;
    this.restart();
  }

  // ------------------------------------------------------------- memory
  word(a) {
    return (this.mem[a] << 8) | this.mem[a + 1];
  }
  byte(a) {
    return this.mem[a] ?? 0;
  }
  setByte(a, v) {
    if (a >= this.static) this.fail(`it wrote to ${hex(a)}, which cannot be changed`);
    this.mem[a] = v;
  }
  setWord(a, v) {
    this.setByte(a, (v >> 8) & 255);
    this.setByte(a + 1, v & 255);
  }
  fail(what) {
    throw new StoryError(`The story has a fault, at ${hex(this.at ?? 0)}: ${what}.`);
  }
  restart() {
    const keep = this.mem ? this.mem[FLAGS2 + 1] & 3 : 0;
    this.mem = this.original.slice();
    this.static = this.word(0x0e);
    this.mem[FLAGS2 + 1] = (this.mem[FLAGS2 + 1] & ~3) | keep;
    this.globals = this.word(0x0c);
    this.objects = this.word(0x0a);
    this.abbrevs = this.word(0x18);
    this.dictionary = this.word(0x08);
    this.frames = [{ ret: 0, store: -1, loc: [], st: [], argc: 0 }];
    this.pc = this.word(6);
    this.waiting = null;
    this.tables = []; // where output stream 3 goes
    this.toScreen = true;
    this.words = new Map();
    this.random(this.seed ?? 0, true);
    if (this.version >= 5) {
      const own = this.word(0x34), more = this.word(0x36);
      this.alphabet = own ? [0, 1, 2].map((r) => Array.from({ length: 26 }, (_, i) => this.unicodeOf(this.mem[own + r * 26 + i])).join("")) : null;
      if (this.alphabet) this.alphabet[2] = " \n" + this.alphabet[2].slice(2);
      const t = more && this.word(more) >= 3 ? this.word(more + 6) : 0;
      this.extra = t ? Array.from({ length: this.mem[t] }, (_, i) => String.fromCharCode(this.word(t + 1 + i * 2))).join("") : null;
    }
    this.introduce();
    this.screen.reset(this.version);
  }
  /** tells the story what sort of machine it is on */
  introduce() {
    const m = this.mem, { cols, rows } = this.screen;
    if (this.version === 3) m[1] = (m[1] & 0x8f) | 0x20; // a status line, and a window above
    else {
      m[1] = (this.version >= 5 ? 1 : 0) | 4 | 8 | 16 | 0x80; // colours, bold, italic, fixed, and time
      m[0x1e] = 4; // an Amiga
      m[0x1f] = 65;
      m[0x20] = Math.min(rows, 255);
      m[0x21] = Math.min(cols, 255);
    }
    m[FLAGS2 + 1] &= ~0xa8; // no pictures, mouse or recorded sounds
    if (this.version >= 5) {
      m[FLAGS2] &= ~1;
      [m[0x22], m[0x23], m[0x24], m[0x25], m[0x26], m[0x27]] = [cols >> 8, cols & 255, rows >> 8, rows & 255, 1, 1];
      [m[0x2c], m[0x2d]] = [9, 2];
    }
    [m[0x32], m[0x33]] = [1, 0];
  }
  random(n, reset = false) {
    if (reset) {
      this.rng = n ? n >>> 0 : (Math.random() * 2 ** 32) >>> 0;
      return 0;
    }
    this.rng = (this.rng + 0x6d2b79f5) >>> 0; // (mulberry32)
    let t = this.rng;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return (((t ^ (t >>> 14)) >>> 0) % n) + 1;
  }

  // ------------------------------------------------------------- variables
  get frame() {
    return this.frames[this.frames.length - 1];
  }
  get(v) {
    if (v >= 16) return this.word(this.globals + (v - 16) * 2);
    const f = this.frames[this.frames.length - 1];
    if (v) return f.loc[v - 1] ?? this.fail(`there is no local variable ${v}`);
    if (!f.st.length) this.fail("it took something from an empty stack");
    return f.st.pop();
  }
  set(v, x) {
    x &= 0xffff;
    if (v >= 16) this.setWord(this.globals + (v - 16) * 2, x);
    else if (v) this.frame.loc[v - 1] = x;
    else this.frame.st.push(x);
  }
  /** as the opcodes that name a variable do it: the stack's top is changed where it is */
  peek(v) {
    return v ? this.get(v) : (this.frame.st.at(-1) ?? this.fail("it looked at an empty stack"));
  }
  poke(v, x) {
    if (!v) this.frame.st.pop();
    this.set(v, x);
  }
  global(n) {
    return this.word(this.globals + n * 2);
  }

  // ------------------------------------------------------------- objects
  obj(n) {
    if (!n) this.fail("it asked about object 0");
    return this.version === 3 ? this.objects + 62 + (n - 1) * 9 : this.objects + 126 + (n - 1) * 14;
  }
  relative(n, which) { // 0 its parent, 1 its sibling, 2 its child
    if (!n) return 0;
    const a = this.obj(n);
    return this.version === 3 ? this.mem[a + 4 + which] : this.word(a + 6 + which * 2);
  }
  relate(n, which, v) {
    const a = this.obj(n);
    if (this.version === 3) this.setByte(a + 4 + which, v);
    else this.setWord(a + 6 + which * 2, v);
  }
  detach(n) {
    const p = this.relative(n, 0), next = this.relative(n, 1);
    if (!p) return;
    if (this.relative(p, 2) === n) this.relate(p, 2, next);
    else for (let c = this.relative(p, 2); c; c = this.relative(c, 1)) if (this.relative(c, 1) === n) {
      this.relate(c, 1, next);
      break;
    }
    this.relate(n, 0, 0);
    this.relate(n, 1, 0);
  }
  attribute(n, k) {
    if (k > (this.version === 3 ? 31 : 47)) return [this.obj(n), 0]; // (some of Infocom's ask)
    return [this.obj(n) + (k >> 3), 0x80 >> (k & 7)];
  }
  props(n) {
    return this.word(this.obj(n) + (this.version === 3 ? 7 : 12));
  }
  /** how many objects there are: their properties begin where they end */
  get objectCount() {
    if (this.counted) return this.counted;
    const size = this.version === 3 ? 9 : 14, first = this.objects + (this.version === 3 ? 62 : 126);
    let end = this.original.length, n = 0;
    while (first + (n + 1) * size <= end && n < 65535) {
      const a = first + n * size + size - 2, p = (this.original[a] << 8) | this.original[a + 1];
      if (p > first) end = Math.min(end, p);
      if (first + (n + 1) * size > end) break;
      n++;
    }
    return (this.counted = n);
  }
  objectName(n) {
    if (!n || n > this.objectCount) return "";
    const p = this.props(n);
    return this.mem[p] ? this.text(p + 1)[0].trim() : "";
  }
  /** the property at an address: [its number, its size, where its data begin] */
  prop(a) {
    const b = this.byte(a);
    if (this.version === 3) return [b & 31, (b >> 5) + 1, a + 1];
    if (!(b & 0x80)) return [b & 63, b & 0x40 ? 2 : 1, a + 1];
    return [b & 63, this.byte(a + 1) & 63 || 64, a + 2];
  }
  findProp(n, k) {
    let a = this.props(n);
    a += 1 + this.mem[a] * 2;
    for (;;) {
      const [num, size, data] = this.prop(a);
      if (num === k) return [data, size];
      if (num < k) return null;
      a = data + size;
    }
  }
  nextProp(n, k) {
    let a = this.props(n);
    a += 1 + this.mem[a] * 2;
    if (k) {
      const p = this.findProp(n, k) || this.fail(`object ${n} has no property ${k}`);
      a = p[0] + p[1];
    }
    return this.prop(a)[0];
  }
  propSize(a) {
    if (!a) return 0;
    const b = this.byte(a - 1);
    return this.version === 3 ? (b >> 5) + 1 : b & 0x80 ? b & 63 || 64 : b & 0x40 ? 2 : 1;
  }

  // ------------------------------------------------------------- text
  unicodeOf(z) {
    if (z === 13) return "\n";
    if (z >= 32 && z < 127) return String.fromCharCode(z);
    if (z >= 155) return (this.extra ?? EXTRA)[z - 155] ?? "?";
    return z === 9 ? " " : z === 11 ? "  " : "";
  }
  zsciiOf(ch) {
    if (ch === "\n" || ch === "\r") return 13;
    const c = ch.charCodeAt(0);
    if (c >= 32 && c < 127) return c;
    const i = (this.extra ?? EXTRA).indexOf(ch);
    return i >= 0 ? 155 + i : ({ "‘": 39, "’": 39, "“": 34, "”": 34, "–": 45, "—": 45 }[ch] ?? 0);
  }
  /** the text at an address, and where it ends */
  text(a, deep = false) {
    const rows = this.alphabet ?? A2_ROWS;
    let out = "", shift = 0, abbrev = 0, wide = 0, half = 0;
    for (let last = false; !last;) {
      if (a + 1 >= this.mem.length) this.fail("some text has no end");
      const w = this.word(a);
      a += 2;
      last = w >= 0x8000;
      for (const z of [(w >> 10) & 31, (w >> 5) & 31, w & 31]) {
        if (wide === 2) [half, wide] = [z, 1];
        else if (wide === 1) {
          out += this.unicodeOf((half << 5) | z);
          wide = 0;
        } else if (abbrev) {
          if (deep) this.fail("an abbreviation is inside another");
          out += this.text(this.word(this.abbrevs + ((abbrev - 1) * 32 + z) * 2) * 2, true)[0];
          abbrev = 0;
        } else if (z >= 6) {
          if (shift === 2 && z === 6) wide = 2;
          else out += rows[shift][z - 6];
          shift = 0;
        } else if (z === 0) {
          out += " ";
          shift = 0;
        } else if (z < 4) {
          abbrev = z;
          shift = 0;
        } else shift = z - 3;
      }
    }
    return [out, a];
  }
  /** a word as it is in the dictionary: two or three words of three letters each */
  encode(zscii) {
    const rows = this.alphabet ?? A2_ROWS, size = this.version === 3 ? 6 : 9, z = [];
    for (const c of zscii) {
      const ch = this.unicodeOf(c), r = c === 32 ? -1 : rows.findIndex((s, i) => s.indexOf(ch, i === 2 ? 2 : 0) >= 0);
      if (c === 32) z.push(0);
      else if (r >= 0) z.push(...(r ? [r + 3] : []), rows[r].indexOf(ch, r === 2 ? 2 : 0) + 6);
      else z.push(5, 6, c >> 5, c & 31);
      if (z.length >= size) break;
    }
    while (z.length < size) z.push(5);
    const out = [];
    for (let i = 0; i < size; i += 3) out.push((z[i] << 10) | (z[i + 1] << 5) | z[i + 2] | (i + 3 >= size ? 0x8000 : 0));
    return out;
  }
  /** where a word is in a dictionary, or 0 */
  lookUp(zscii, dict = this.dictionary) {
    const key = this.encode(zscii), entries = dict + 1 + this.byte(dict), len = this.byte(entries), n = Math.abs(signed(this.word(entries + 1)));
    const read = (a) => key.map((_, i) => this.word(a + i * 2)).join();
    if (dict < this.static) { // (one that the story may change)
      for (let i = 0; i < n; i++) if (read(entries + 3 + i * len) === key.join()) return entries + 3 + i * len;
      return 0;
    }
    if (!this.words.has(dict)) {
      const all = new Map();
      for (let i = n - 1; i >= 0; i--) all.set(read(entries + 3 + i * len), entries + 3 + i * len);
      this.words.set(dict, all);
    }
    return this.words.get(dict).get(key.join()) ?? 0;
  }
  knows(word) {
    return !!this.lookUp([...word].map((c) => this.zsciiOf(c)));
  }
  tokenise(text, parse, dict = this.dictionary, keep = false) {
    const from = this.version >= 5 ? 2 : 1, seps = new Set(this.mem.subarray(dict + 1, dict + 1 + this.byte(dict))), found = [];
    let end = text + from;
    if (this.version >= 5) end += this.byte(text + 1);
    else while (this.byte(end)) end++;
    for (let a = text + from; a < end;) {
      const c = this.byte(a), start = a++;
      if (c === 32) continue;
      if (!seps.has(c)) while (a < end && this.byte(a) !== 32 && !seps.has(this.byte(a))) a++;
      found.push([start - text, this.mem.subarray(start, a)]);
    }
    const n = Math.min(found.length, this.byte(parse));
    this.setByte(parse + 1, n);
    for (let i = 0; i < n; i++) {
      const [at, w] = found[i], where = this.lookUp(w, dict), a = parse + 2 + i * 4;
      if (where || !keep) this.setWord(a, where);
      if (where || !keep) {
        this.setByte(a + 2, w.length);
        this.setByte(a + 3, at);
      }
    }
  }

  // ------------------------------------------------------------- printing
  print(s) {
    if (!s) return;
    const t = this.tables.at(-1);
    if (t) for (const ch of s) this.setByte(t.at++, this.zsciiOf(ch) || 63);
    else if (this.toScreen) this.screen.print(s);
  }
  get transcript() {
    return !!(this.mem[FLAGS2 + 1] & 1);
  }
  set transcript(on) {
    this.mem[FLAGS2 + 1] = (this.mem[FLAGS2 + 1] & ~1) | (on ? 1 : 0);
  }
  stream(n, table) {
    if (n === 1 || n === -1) this.toScreen = n > 0;
    else if (n === 2 || n === -2) this.transcript = n > 0;
    else if (n === 3) {
      if (this.tables.length >= 16) this.fail("too many tables are open for printing");
      this.tables.push({ table, at: table + 2 });
    } else if (n === -3) {
      const t = this.tables.pop();
      if (t) this.setWord(t.table, t.at - t.table - 2);
    }
  }
  /** what a version 3 story has on its status line */
  status() {
    const a = signed(this.global(1)), b = this.global(2), timed = this.mem[1] & 2;
    return [this.objectName(this.global(0)), timed ? `${(a % 12) || 12}:${String(b).padStart(2, "0")} ${a >= 12 ? "PM" : "AM"}` : `Score: ${a}  Moves: ${b}`];
  }

  // ------------------------------------------------------------- calls
  call(packed, args, store) {
    if (!packed) return store >= 0 && this.set(store, 0);
    let a = packed * this.packed;
    const n = this.byte(a++), loc = new Array(n).fill(0);
    if (n > 15) this.fail(`there is no routine at ${hex(a - 1)}`);
    if (this.version < 5) for (let i = 0; i < n; i++, a += 2) loc[i] = this.word(a);
    for (let i = 0; i < Math.min(n, args.length); i++) loc[i] = args[i];
    if (this.frames.length > DEPTH) this.fail("its routines call each other without end");
    this.frames.push({ ret: this.pc, store, loc, st: [], argc: args.length });
    this.pc = a;
  }
  leave(v) {
    if (this.frames.length === 1) this.fail("it returned from nowhere");
    const f = this.frames.pop();
    this.pc = f.ret;
    if (f.store === -2) this.answer = v; // (an interruption: see interrupt)
    else if (f.store >= 0) this.set(f.store, v);
  }
  branch(yes) {
    const b = this.mem[this.pc++], off = b & 0x40 ? b & 63 : ((((b & 63) << 8) | this.mem[this.pc++]) << 18) >> 18;
    if (!!yes !== b >= 0x80) return;
    if (off === 0 || off === 1) this.leave(off);
    else this.pc += off - 2;
  }
  store(v) {
    this.set(this.mem[this.pc++], v);
  }

  // ------------------------------------------------------------- saving
  /** the whole story as it is now, in the form other interpreters read too */
  freeze(pc = this.pc) {
    return packSave(this, pc);
  }
  /** throws if thaw() could not use it */
  checkSave(data) {
    unpackSave(this, data);
  }
  thaw(data) {
    const s = unpackSave(this, data), keep = this.mem[FLAGS2 + 1] & 3;
    this.mem.set(s.mem);
    this.mem[FLAGS2 + 1] = (this.mem[FLAGS2 + 1] & ~3) | keep;
    this.frames = s.frames;
    this.pc = s.pc;
    this.tables = [];
    this.waiting = null;
    this.introduce();
  }
  /** fn(where), with everything as it was just before the story asked for a line or a key: gone
      back to, it asks again */
  asked(fn) {
    const f = this.frame, now = f.st;
    f.st = this.before;
    try {
      return fn(this.waiting.from);
    } finally {
      f.st = now;
    }
  }
  /** a quick copy, to go back to */
  snapshot(pc = this.pc) {
    return { mem: this.mem.slice(0, this.static), pc, frames: this.frames.map((f) => ({ ...f, loc: [...f.loc], st: [...f.st] })) };
  }
  goBack(s) {
    const keep = this.mem[FLAGS2 + 1] & 3;
    this.mem.set(s.mem);
    this.mem[FLAGS2 + 1] = (this.mem[FLAGS2 + 1] & ~3) | keep;
    this.frames = s.frames.map((f) => ({ ...f, loc: [...f.loc], st: [...f.st] }));
    this.pc = s.pc;
    this.tables = [];
    this.waiting = null;
    this.introduce();
  }

  // ------------------------------------------------------------- answers
  line(typed, end = 13) {
    const w = this.waiting, { text, parse } = w;
    if (w.type !== "line") throw new Error("It is not waiting for a line.");
    this.waiting = null;
    this.turns++;
    const z = [...typed.toLowerCase()].map((c) => this.zsciiOf(c)).filter(Boolean).slice(0, w.max);
    if (this.version >= 5) {
      this.setByte(text + 1, z.length);
      z.forEach((c, i) => this.setByte(text + 2 + i, c));
    } else {
      z.forEach((c, i) => this.setByte(text + 1 + i, c));
      this.setByte(text + 1 + z.length, 0);
    }
    if (parse) this.tokenise(text, parse);
    if (this.version >= 5) this.store(end);
  }
  key(code) {
    if (this.waiting?.type !== "char") throw new Error("It is not waiting for a key.");
    this.waiting = null;
    this.store(code);
  }
  saved(ok) {
    this.waiting = null;
    this.version === 3 ? this.branch(ok) : this.store(ok ? 1 : 0);
  }
  restored(data) {
    this.waiting = null;
    if (data) {
      this.thaw(data);
      if (this.version === 3) this.screen.split(0);
    }
    this.version === 3 ? this.branch(!!data) : this.store(data ? 2 : 0);
  }
  /** time is up: runs the story's routine for that.  True if it wants no more typing */
  interrupt() {
    const w = this.waiting, [pc, depth, tables] = [this.pc, this.frames.length, this.tables];
    if (!w?.routine) return false;
    [this.waiting, this.answer, this.tables] = [null, 0, []];
    this.call(w.routine, [], -2);
    for (let n = 0; this.frames.length > depth; n++) {
      this.step();
      if (this.waiting) this.fail("it asked for something while it was asking for something");
      if (n > BUDGET * 10) this.fail("an interruption had no end");
    }
    [this.pc, this.waiting, this.tables] = [pc, w, tables];
    return !!this.answer;
  }

  // ------------------------------------------------------------- the processor
  run() {
    for (let n = 0; !this.waiting; n++) {
      if (n > BUDGET) return { type: "busy" };
      this.step();
    }
    return this.waiting;
  }
  operand(type) {
    if (type === 1) return this.mem[this.pc++];
    if (type === 2) return this.get(this.mem[this.pc++]);
    this.pc += 2;
    return this.word(this.pc - 2);
  }
  step() {
    const m = this.mem;
    this.at = this.pc;
    const op = m[this.pc++], a = [];
    if (op === 0xe4 || op === 0xf6) this.before = [...this.frame.st]; // (asking may take something from the stack: see asked)
    if (op < 0x80) {
      a.push(this.operand(op & 0x40 ? 2 : 1), this.operand(op & 0x20 ? 2 : 1));
      return this.two(op & 31, a);
    }
    if (op < 0xb0) return this.one(op & 15, this.operand((op >> 4) & 3));
    if (op === 0xbe && this.version >= 5) {
      const ext = m[this.pc++];
      this.many(a, m[this.pc++]);
      return this.extended(ext, a);
    }
    if (op < 0xc0) return this.none(op & 15);
    if (op === 0xec || op === 0xfa) {
      const t = m[this.pc++], u = m[this.pc++];
      this.many(a, t);
      this.many(a, u);
    } else this.many(a, m[this.pc++]);
    return op < 0xe0 ? this.two(op & 31, a) : this.various(op & 31, a);
  }
  many(a, types) {
    for (let s = 6; s >= 0; s -= 2) {
      const t = (types >> s) & 3;
      if (t === 3) break;
      a.push(this.operand(t));
    }
  }
  unknown(kind, n) {
    this.fail(`there is no instruction ${kind}:${n}`);
  }

  two(n, a) {
    const [x = 0, y = 0] = a;
    switch (n) {
      case 1: return this.branch(a.indexOf(x, 1) > 0);
      case 2: return this.branch(signed(x) < signed(y));
      case 3: return this.branch(signed(x) > signed(y));
      case 4: case 5: {
        const v = signed(this.peek(x)) + (n === 4 ? -1 : 1);
        this.poke(x, v);
        return this.branch(n === 4 ? signed(v) < signed(y) : signed(v) > signed(y));
      }
      case 6: return this.branch(this.relative(x, 0) === y);
      case 7: return this.branch((x & y) === y);
      case 8: return this.store(x | y);
      case 9: return this.store(x & y);
      case 10: {
        if (!x) return this.branch(false);
        const [at, bit] = this.attribute(x, y);
        return this.branch(this.mem[at] & bit);
      }
      case 11: case 12: {
        if (!x) return;
        const [at, bit] = this.attribute(x, y);
        return this.setByte(at, n === 11 ? this.mem[at] | bit : this.mem[at] & ~bit);
      }
      case 13: return this.poke(x, y);
      case 14:
        if (!x || !y) return;
        this.detach(x);
        this.relate(x, 1, this.relative(y, 2));
        this.relate(x, 0, y);
        return this.relate(y, 2, x);
      case 15: return this.store(this.word((x + y * 2) & 0xffff));
      case 16: return this.store(this.byte((x + y) & 0xffff));
      case 17: {
        if (!x) return this.store(0);
        const p = this.findProp(x, y);
        return this.store(!p ? this.word(this.objects + (y - 1) * 2) : p[1] === 1 ? this.byte(p[0]) : this.word(p[0]));
      }
      case 18: return this.store(x ? this.findProp(x, y)?.[0] ?? 0 : 0);
      case 19: return this.store(x ? this.nextProp(x, y) : 0);
      case 20: return this.store(x + y);
      case 21: return this.store(x - y);
      case 22: return this.store(Math.imul(signed(x), signed(y)));
      case 23: case 24:
        if (!y) this.fail("it divided by nothing");
        return this.store(n === 23 ? Math.trunc(signed(x) / signed(y)) : signed(x) % signed(y));
      case 25: return this.call(x, a.slice(1), this.mem[this.pc++]);
      case 26: return this.call(x, a.slice(1), -1);
      case 27: return this.screen.colour(signed(x), signed(y));
      case 28:
        if (y < 1 || y > this.frames.length) this.fail("it threw to a routine that is over");
        this.frames.length = y;
        return this.leave(x);
      default: return this.unknown("2OP", n);
    }
  }
  one(n, x) {
    switch (n) {
      case 0: return this.branch(!x);
      case 1: case 2: {
        const v = this.relative(x, n);
        this.store(v);
        return this.branch(v);
      }
      case 3: return this.store(this.relative(x, 0));
      case 4: return this.store(this.propSize(x));
      case 5: case 6: return this.poke(x, this.peek(x) + (n === 5 ? 1 : -1));
      case 7: return this.print(this.text(x)[0]);
      case 8: return this.call(x, [], this.mem[this.pc++]);
      case 9: return x && this.detach(x);
      case 10: return this.print(this.textOfName(x));
      case 11: return this.leave(x);
      case 12: return void (this.pc += signed(x) - 2);
      case 13: return this.print(this.text(x * this.packed)[0]);
      case 14: return this.store(this.peek(x));
      case 15: return this.version >= 5 ? this.call(x, [], -1) : this.store(~x);
    }
  }
  textOfName(n) {
    const p = this.props(n);
    return this.mem[p] ? this.text(p + 1)[0] : "";
  }
  none(n) {
    switch (n) {
      case 0: return this.leave(1);
      case 1: return this.leave(0);
      case 2: case 3: {
        const [s, end] = this.text(this.pc);
        this.pc = end;
        this.print(s + (n === 3 ? "\n" : ""));
        return n === 3 && this.leave(1);
      }
      case 4: return;
      case 5: return void (this.waiting = { type: "save", data: this.freeze() });
      case 6: return void (this.waiting = { type: "restore" });
      case 7: return this.restart();
      case 8: return this.leave(this.get(0));
      case 9: return this.version >= 5 ? this.store(this.frames.length) : this.get(0);
      case 10: return void (this.waiting = { type: "quit" });
      case 11: return this.print("\n");
      case 12: return this.version === 3 && this.screen.status(...this.status());
      case 13: {
        const end = Math.min(this.original.length, ((this.original[0x1a] << 8) | this.original[0x1b]) * (this.version === 3 ? 2 : this.version === 8 ? 8 : 4) || this.original.length);
        let sum = 0;
        for (let i = 64; i < end; i++) sum += this.original[i];
        return this.branch((sum & 0xffff) === this.word(0x1c));
      }
      case 15: return this.branch(true);
      default: return this.unknown("0OP", n);
    }
  }
  various(n, a) {
    const [x = 0, y = 0, z = 0, w = 0] = a, s = this.screen;
    switch (n) {
      case 0: return this.call(x, a.slice(1), this.mem[this.pc++]);
      case 1: return this.setWord((x + y * 2) & 0xffff, z);
      case 2: return this.setByte((x + y) & 0xffff, z & 255);
      case 3: {
        const p = this.findProp(x, y) || this.fail(`object ${x} has no property ${y}`);
        return p[1] === 1 ? this.setByte(p[0], z & 255) : this.setWord(p[0], z);
      }
      case 4: {
        if (this.version === 3) s.status(...this.status());
        const five = this.version >= 5, max = five ? this.byte(x) : Math.max(0, this.byte(x) - (this.version === 3 ? 0 : 1)), had = five ? this.byte(x + 1) : 0, ends = [];
        if (five) for (let t = this.word(0x2e); t && this.byte(t); t++) ends.push(this.byte(t));
        return void (this.waiting = { type: "line", from: this.at, text: x, parse: y, max, ends, time: this.version >= 4 && w ? z : 0, routine: w,
          preload: had ? [...this.mem.subarray(x + 2, x + 2 + had)].map((c) => this.unicodeOf(c)).join("") : "" });
      }
      case 5: return this.print(this.unicodeOf(x));
      case 6: return this.print(String(signed(x)));
      case 7: {
        const v = signed(x);
        return this.store(v > 0 ? this.random(v) : this.random(-v, true));
      }
      case 8: return this.set(0, x);
      case 9: {
        const v = this.get(0);
        return this.poke(x, v);
      }
      case 10: return s.split(x);
      case 11: return s.choose(x);
      case 12: return this.call(x, a.slice(1), this.mem[this.pc++]);
      case 13: return s.erase(signed(x));
      case 14: return s.eraseLine();
      case 15: return s.cursor(signed(x), y);
      case 16: {
        const [r, c] = s.where();
        this.setWord(x, r);
        return this.setWord(x + 2, c);
      }
      case 17: return s.style(x);
      case 18: return;
      case 19: return x && this.stream(signed(x), y);
      case 20: return;
      case 21: return (!a.length || x === 1 || x === 2) && s.beep(x);
      case 22: return void (this.waiting = { type: "char", from: this.at, time: this.version >= 4 && z ? y : 0, routine: z });
      case 23: {
        const form = a.length > 3 ? w : 0x82, wide = form & 0x80, len = form & 127;
        for (let i = 0, at = y; i < z && len; i++, at += len) if ((wide ? this.word(at) : this.byte(at)) === x) {
          this.store(at);
          return this.branch(true);
        }
        this.store(0);
        return this.branch(false);
      }
      case 24: return this.store(~x);
      case 25: case 26: return this.call(x, a.slice(1), -1);
      case 27: return this.tokenise(x, y, z || this.dictionary, !!w);
      case 28: return this.encode(this.mem.subarray(x + z, x + z + y)).forEach((v, i) => this.setWord(w + i * 2, v));
      case 29: {
        const len = Math.abs(signed(z));
        if (!y) for (let i = 0; i < len; i++) this.setByte(x + i, 0);
        else if (signed(z) < 0 || x > y) for (let i = 0; i < len; i++) this.setByte(y + i, this.byte(x + i));
        else for (let i = len - 1; i >= 0; i--) this.setByte(y + i, this.byte(x + i));
        return;
      }
      case 30: {
        const [r, c] = s.where(), high = a.length > 2 ? z : 1;
        for (let i = 0; i < high; i++) {
          if (i) s.window ? s.cursor(r + i, c) : this.print("\n");
          let line = "";
          for (let j = 0; j < y; j++) line += this.unicodeOf(this.byte(x + i * (y + w) + j));
          this.print(line);
        }
        return;
      }
      case 31: return this.branch(this.frame.argc >= x);
    }
  }
  extended(n, a) {
    const [x = 0, y = 0] = a;
    switch (n) {
      case 0: return a.length ? this.store(0) : void (this.waiting = { type: "save", data: this.freeze() });
      case 1: return a.length ? this.store(0) : void (this.waiting = { type: "restore" });
      case 2: case 3: {
        const v = signed(y);
        return this.store(v >= 0 ? x << v : (n === 2 ? x : signed(x)) >> -v);
      }
      case 4: return this.store(this.screen.font(x));
      case 9: // (the story's own UNDO)
        (this.undos ??= []).push(this.snapshot());
        if (this.undos.length > 40) this.undos.shift();
        return this.store(1);
      case 10: {
        const s = this.undos?.pop();
        if (s) this.goBack(s);
        return this.store(s ? 2 : 0);
      }
      case 11: return this.print(String.fromCharCode(x));
      case 12: return this.store(x >= 32 && !(x >= 127 && x < 160) ? (this.zsciiOf(String.fromCharCode(x)) ? 3 : 1) : 0);
      case 13: return; // (colours of any kind: a thing of 1.1)
      default: if (n < 128) this.unknown("EXT", n); // (others may be somebody's own)
    }
  }
}
