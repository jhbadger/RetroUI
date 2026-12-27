// The Oberon compiler: a program, and the modules it imports, to one piece of JavaScript.
//
//   parse.js     source to trees
//   here         what every name and expression is (Checker), then the JavaScript (Writer)
//   runtime.js   what the JavaScript calls: Out, In, Strings, Files, Terminal…
//
// How things are kept:
//   INTEGER and the smaller ones, REAL     numbers.  Sums of INTEGERs are cut to 32 bits when they are stored.
//   LONGINT                                a number while that is exact, else a BigInt ($ladd and the others see to it)
//   CHAR                                   its code, -128 to 127 as in C on most computers
//   SET                                    a number, 32 bits
//   ARRAY                                  a typed array, or an Array of BOOLEANs, LONGINTs, records, arrays…
//   RECORD                                 an object of a class; a pointer to it is the object itself
//   VAR parameter                          arrays and records as they are; anything else as {v: …} ($box, $ref)
//
// JavaScript cannot stop and wait for a key.  So a procedure that may have to is a generator, called with
// yield*, and which ones those are is worked out from who calls whom.
import { parse, parseHeadings, Trouble } from "./parse.js";
import { LIBRARY, LIBRARY_TYPES, MATH, NOT_HERE } from "./library.js";
export { Trouble };

const INT = { k: "int", name: "INTEGER" }, LONG = { k: "long", name: "LONGINT" }, SHORT = { k: "short", name: "SHORTINT" }, BYTE = { k: "byte", name: "BYTE" }, CHAR = { k: "char", name: "CHAR" }, BOOL = { k: "bool", name: "BOOLEAN" }, REAL = { k: "real", name: "REAL" }, SET = { k: "set", name: "SET" }, NIL = { k: "nil", name: "NIL" }, STR = { k: "str", name: "a string" }, ANY = { k: "any", name: "BYTE" }, VOID = { k: "void", name: "nothing" };
const BUILT_IN = { INTEGER: INT, LONGINT: LONG, SHORTINT: SHORT, BYTE, CHAR, BOOLEAN: BOOL, REAL, LONGREAL: REAL, SET, STRING: { k: "array", len: 256, elem: CHAR, name: "STRING" }, ANY };
const PROCS = new Set("INC DEC NEW FREE HALT ASSERT ABS ODD ORD CHR CAP FLOOR INCL EXCL LEN WRITE READ WRITELN COPY FLT ASR LSL ROR PACK UNPK".split(" "));
const MAX32 = 2147483648, EXACT = 9007199254740992, SIZE = { int: MAX32, long: Infinity, short: 32768, byte: 255, char: 128, bool: 1 };
const TYPED = { int: "Int32Array", short: "Int16Array", byte: "Uint8Array", char: "Int8Array", real: "Float64Array", set: "Int32Array" };
const whole = (t) => t.k in SIZE, number = (t) => whole(t) || t.k === "real", isText = (t) => t.k === "str" || (t.k === "array" && t.elem.k === "char");
const inPlace = (t) => t.k === "array" || t.k === "record"; // handed over as they are
const bytes = (s) => new TextEncoder().encode(s), one = (e) => (typeof e.cv === "string" && bytes(e.cv).length === 1 ? (bytes(e.cv)[0] << 24) >> 24 : null);
const pointed = (t) => (t.k === "pointer" ? t.to : t);
function shown(t) {
  if (t.name) return t.name;
  if (t.k === "array") return `ARRAY ${t.len ?? ""}${t.len == null ? "" : " "}OF ${shown(t.elem)}`;
  return t.k === "pointer" ? `POINTER TO ${shown(t.to)}` : t.k === "proc" ? "PROCEDURE" : "RECORD";
}

const RESERVED = new Set("abstract arguments async await boolean break byte case catch char class const constructor continue debugger default delete do double else enum eval export extends false final finally float for function goto if implements import in instanceof int interface let long native new null oberon of package private protected public return short static super switch synchronized this throw throws transient true try typeof undefined var void volatile while with yield Array Error Infinity Int16Array Int32Array Int8Array Math NaN Number Float64Array Uint8Array __proto__".split(" "));
const safe = (n) => (RESERVED.has(n) ? n + "_" : n);

class Scope {
  constructor(up, fn) {
    this.up = up;
    this.fn = fn;
    this.names = new Map();
  }
  get(n) {
    for (let s = this; s; s = s.up) if (s.names.has(n)) return s.names.get(n);
    return null;
  }
}

// --------------------------------------------------------------------------
// What everything is
// --------------------------------------------------------------------------
class Checker {
  constructor(mods, main) {
    this.mods = mods; // name -> tree, those imported first
    this.main = main;
    this.scopes = new Map();
    this.classes = [];
    this.taken = new Set(); // procedures used as values
    this.library = {};
    for (const m of mods.values()) this.module(m);
    this.colour();
  }
  fail(what, at) {
    throw new Trouble(what, this.file, at.line, at.col);
  }
  libraryModule(name) {
    if (this.library[name]) return this.library[name];
    const scope = new Scope(null), need = {};
    const text = LIBRARY[name].replace(/^!?(\w+)(.*?)(?: \?(\d))?$/gm, (line, n, rest, least) => {
      need[n] = { waits: line[0] === "!", least };
      return n + rest;
    });
    for (const [n, fields] of Object.entries(LIBRARY_TYPES[name] || {})) {
      const full = `${name}.${n}`, type = fields ? { k: "record", name: full, js: full, library: true, base: null, fields: new Map() } : { k: "pointer", name: full, to: VOID, library: true };
      scope.names.set(n, { k: "type", type, exported: true });
      for (const [f, t] of Object.entries(fields || {})) type.fields.set(f, BUILT_IN[t] || scope.names.get(t).type);
    }
    scope.names.set("BODY", { k: "type", type: { k: "proc", params: [{ name: "i", type: INT }], ret: null } });
    for (const d of parseHeadings(text)) {
      const type = this.signature(d, scope);
      scope.names.set(d.name, { k: "proc", name: d.name, exported: true, type, library: name, waits: need[d.name].waits, least: +(need[d.name].least ?? type.params.length) });
    }
    if (name === "Math") for (const [n, v] of [["pi", "PI"], ["e", "E"]]) scope.names.set(n, { k: "const", exported: true, type: REAL, value: Math[v], js: `Math.${v}` });
    return (this.library[name] = scope);
  }

  module(m) {
    this.file = m.file;
    this.mod = m;
    this.top = true;
    const fn = (m.fn = { name: m.name, uses: new Set(), calls: new Set(), kinds: new Set(), waits: false, module: m }), scope = (this.scope = m.scope = new Scope(null, fn));
    this.fn = fn;
    for (const i of m.imports) {
      const lib = LIBRARY[i.real];
      if (!lib && !this.mods.has(i.real)) this.fail(`there is no module ${i.real}`, i);
      scope.names.set(i.name, { k: "module", name: i.real, scope: lib ? this.libraryModule(i.real) : this.mods.get(i.real).scope, library: !!lib });
    }
    this.declare(m.decls, m === this.main ? "" : m.name + "_");
    this.bodies(m.decls);
    this.block(m.body);
  }
  declare(decls, prefix) {
    const { names } = this.scope, made = [];
    for (const d of decls) {
      const was = names.get(d.name);
      if (was && was.k !== "module") this.fail(`${d.name} is declared twice`, d);
      const sym = { k: d.k, name: d.name, exported: d.exported, node: d, top: this.top, scope: this.scope, js: prefix ? prefix + d.name : safe(d.name), file: this.file };
      d.sym = sym;
      names.set(d.name, sym);
      made.push(sym);
    }
    for (const s of made) this.settle(s);
  }
  /** work out a declaration, whenever it is first wanted */
  settle(s) {
    if (s.type !== undefined || !s.node) return s;
    const was = [this.scope, this.fn];
    this.scope = s.scope;
    if (s.k === "const") {
      s.type = null;
      const e = s.node.value;
      this.expr(e);
      if (e.cv === undefined) this.fail(`the value of ${s.name} cannot be worked out here`, e);
      [s.type, s.value] = [e.t, e.cv];
    } else if (s.k === "type") {
      if (s.busy) this.fail(`${s.name} is made of itself`, s.node);
      s.busy = true;
      const t = this.type(s.node.type, s.name);
      s.type = t.name || t.library ? t : Object.assign(t, { name: s.name });
    } else if (s.k === "proc") s.type = this.signature(s.node, s.scope);
    else s.type = this.type(s.node.type, s.name);
    [this.scope, this.fn] = was;
    return s;
  }
  signature(d, scope) {
    const was = this.scope;
    this.scope = scope;
    const params = d.params.map((p) => ({ name: p.name, byRef: p.byRef, type: this.type(p.type, p.name) })), ret = d.ret && this.type(d.ret, d.name);
    this.scope = was;
    return { k: "proc", params, ret };
  }
  type(n, hint = "it") {
    if (n.t) return n.t;
    if (n.k === "typename") {
      let s;
      if (n.mod) {
        const m = this.scope.get(n.mod);
        if (m?.k !== "module") this.fail(`${n.mod} is not a module that was imported`, n);
        s = m.scope.names.get(n.name);
        if (!s) this.fail(`${n.mod} has no type ${n.name}`, n);
      } else s = this.scope.get(n.name);
      if (!s && !n.mod && BUILT_IN[n.name]) return (n.t = BUILT_IN[n.name]);
      if (!s) this.fail(`${n.name} is not declared`, n);
      if (s.k !== "type") this.fail(`${n.name} is not a type`, n);
      return (n.t = this.settle(s).type);
    }
    const self = this, scope = this.scope, file = this.file;
    const later = (f) => { // (a pointer may name a type that comes after it, or that it is part of)
      const was = [self.scope, self.file];
      [self.scope, self.file] = [scope, file];
      const v = f();
      [self.scope, self.file] = was;
      return v;
    };
    if (n.k === "array") {
      let len = null;
      if (n.len) {
        this.expr(n.len);
        len = one(n.len) ?? n.len.cv;
        if (!Number.isInteger(len) || len < 0) this.fail("the length of an array has to be a constant whole number", n.len);
      }
      return (n.t = { k: "array", len, elem: this.type(n.elem, hint) });
    }
    if (n.k === "pointer") {
      let to;
      return (n.t = { k: "pointer", get to() {
        return (to ??= later(() => self.type(n.to, hint + "Desc")));
      } });
    }
    if (n.k === "proctype") {
      let sig;
      const get = () => (sig ??= later(() => self.signature(n, scope)));
      return (n.t = { k: "proc", get params() {
        return get().params;
      }, get ret() {
        return get().ret;
      } });
    }
    const t = (n.t = { k: "record", js: (this.mod === this.main ? "" : this.mod.name + "_") + safe(hint), base: null, fields: new Map(), used: false });
    if (n.base) {
      t.base = this.type(n.base);
      if (t.base.k !== "record") this.fail(`${shown(t.base)} is not a RECORD`, n.base);
    }
    for (const f of n.fields) t.fields.set(f.name, this.type(f.type, `${hint}_${f.name}`));
    this.classes.push(t);
    return t;
  }

  bodies(decls) {
    for (const d of decls) if (d.k === "proc") {
      const was = [this.scope, this.fn, this.top], s = d.sym;
      s.fn = this.fn = d.fn = { name: d.name, sym: s, uses: new Set(), calls: new Set(), kinds: new Set(), waits: false };
      this.scope = d.scope = new Scope(this.scope, this.fn);
      this.top = false;
      s.type.params.forEach((p, i) => {
        if (this.scope.names.has(p.name)) this.fail(`${p.name} is there twice`, d.params[i]);
        const v = { k: "var", param: true, name: p.name, js: safe(p.name), type: p.type, byRef: p.byRef && !inPlace(p.type), file: this.file };
        this.scope.names.set(p.name, v);
        d.params[i].sym = v;
      });
      this.declare(d.decls, "");
      this.bodies(d.decls);
      this.ret = s.type.ret;
      this.block(d.body);
      [this.scope, this.fn, this.top] = was;
      this.ret = null;
    }
  }

  // ---- statements
  block(list) {
    for (const s of list) this.statement(s);
  }
  statement(s) {
    switch (s.k) {
      case "assign":
        this.place(s.to);
        this.expr(s.value);
        this.fits(s.to.t, s.value);
        break;
      case "do":
        this.expr(s.call, true);
        break;
      case "if": case "while":
        for (const [test, body] of s.parts) {
          this.test(test);
          this.block(body);
        }
        if (s.other) this.block(s.other);
        break;
      case "repeat":
        this.block(s.body);
        this.test(s.test);
        break;
      case "for": {
        const v = this.scope.get(s.v.name) || { k: "var", name: s.v.name, type: INT };
        if (v.k !== "var" || !whole(v.type)) this.fail(`${s.v.name} cannot count: it is not a whole number`, s.v);
        this.whole(s.from);
        // As the C obc has it, the loop counts in a variable of its own: the one outside is not changed.
        const was = this.scope;
        this.scope = new Scope(was, this.fn);
        s.sym = { k: "var", name: v.name, js: safe(v.name), type: v.type, file: this.file };
        this.scope.names.set(v.name, s.sym);
        this.whole(s.to);
        if (s.by) this.whole(s.by);
        this.block(s.body);
        this.scope = was;
        break;
      }
      case "loop": {
        const was = this.loop;
        this.loop = s;
        this.block(s.body);
        this.loop = was;
        break;
      }
      case "exit":
        s.loop = this.loop;
        if (s.loop) s.loop.left = true;
        break;
      case "case":
        this.expr(s.of);
        if (!whole(s.of.t) && one(s.of) === null) this.fail(`CASE chooses by a whole number or a CHAR, not ${shown(s.of.t)}`, s.of);
        for (const [labels, body] of s.parts) {
          for (const e of labels.flat()) if (e) {
            this.expr(e);
            e.label = one(e) ?? e.cv;
            if (!Number.isInteger(e.label)) this.fail("a label of CASE has to be a constant", e);
          }
          this.block(body);
        }
        if (s.other) this.block(s.other);
        break;
      case "with":
        for (const [v, type, body] of s.parts) {
          this.expr(v);
          const t = this.type(type), was = this.scope;
          this.record(t, type);
          this.record(v.t, v);
          if (v.k === "name") {
            this.scope = new Scope(was, this.fn);
            this.scope.names.set(v.name, { ...v.sym, type: v.t.k === "pointer" && t.k === "record" ? { k: "pointer", to: t } : t, same: v.sym.same || v.sym });
          }
          this.block(body);
          this.scope = was;
        }
        if (s.other) this.block(s.other);
        break;
      case "return":
        if (!s.value) break;
        this.expr(s.value);
        if (this.ret) this.fits(this.ret, s.value);
        else if (!this.top) this.fail("this procedure gives no value back: its heading has no type at the end", s);
        s.ret = this.ret;
    }
  }
  record(t, at) {
    const r = pointed(t);
    if (r.k !== "record") this.fail(`${shown(t)} is not a RECORD, nor a pointer to one`, at);
    return r;
  }
  test(e) {
    this.expr(e);
    if (e.t.k !== "bool" && !whole(e.t)) this.fail(`a BOOLEAN was expected, not ${shown(e.t)}`, e);
  }
  whole(e) {
    this.expr(e);
    if (!whole(e.t) && one(e) === null) this.fail(`a whole number was expected, not ${shown(e.t)}`, e);
  }
  number(e) {
    this.expr(e);
    if (!number(e.t) && one(e) === null) this.fail(`a number was expected, not ${shown(e.t)}`, e);
  }
  /** may E be put into a variable (or a parameter) of type T? */
  fits(t, e, param = false) {
    const from = e.t, no = () => this.fail(`${shown(from)} does not fit ${param ? "a parameter that is" : "into"} ${shown(t)}`, e);
    if (t.k === "void" || t.k === "any" || from.k === "any") return;
    if (number(t)) return void (number(from) || one(e) !== null || (from.k === "set" && whole(t)) || no());
    if (t.k === "set") return void (from.k === "set" || whole(from) || no());
    if (t.k === "array") {
      if (from.k === "str" || (from.k === "char" && e.cv !== undefined)) return void (t.elem.k === "char" || no());
      const a = from.k === "pointer" && from.to.k === "array" ? from.to : from;
      if (a.k !== "array") no();
      const same = (x, y) => (x.k === "array" ? y.k === "array" && same(x.elem, y.elem) : x.k === y.k || (["byte", "char"].includes(x.k) && ["byte", "char"].includes(y.k)));
      return void (same(t.elem, a.elem) || no());
    }
    if (t.k === "record") {
      let r = param === "VAR" || !param ? pointed(from) : from;
      while (r && r !== t) r = r.base;
      return void (r || no());
    }
    if (t.k === "pointer") {
      if (from.k === "nil") return;
      if (t.library || from.library) return void (t === from || no());
      if (from.k !== "pointer" && !(param && from.k === t.to.k)) no();
      const a = pointed(from), b = t.to;
      if (b.k === "record") {
        let r = a;
        while (r && r !== b) r = r.base;
        let q = b; // (as in C, the other way is taken on trust)
        while (q && q !== a) q = q.base;
        if (!r && !q) no();
      } else if (a.k !== b.k) no();
      return;
    }
    if (t.k === "proc") {
      if (from.k === "nil") return;
      if (from.k !== "proc" || from.params.length !== t.params.length || !from.ret !== !t.ret) no();
      from.params.forEach((p, i) => !!p.byRef !== !!t.params[i].byRef && this.fail(`parameter ${i + 1} is VAR in one and not in the other`, e));
    }
  }

  // ---- expressions: each gets t, its type, and cv, its value if that is a constant
  place(e) {
    this.expr(e);
    let x = e;
    while (!x.sym && ["field", "index", "deref"].includes(x.k)) x = x.of;
    if (x.sym ? x.sym.k !== "var" : x === e && !e.guard) this.fail("only a variable can be changed", e);
  }
  /** E goes to a VAR parameter: a variable that is a plain value has to be kept in a box for that */
  lend(e) {
    if (this.expr(e).k === "str") return; // (as in C: nothing comes back)
    this.place(e);
    if (e.sym?.k === "var" && !inPlace(e.t) && !e.sym.byRef) (e.sym.same || e.sym).boxed = true;
  }
  value(e) { // a procedure that is not being called
    if (e.sym?.k === "proc" && !e.sym.library) {
      this.taken.add(e.sym);
      this.fn.uses.add(e.sym);
    }
  }
  expr(e, statement = false) {
    this.look(e, statement);
    if (e.sym?.k === "proc" && e.k !== "call") this.value(e);
    return e.t;
  }
  symbol(e, s) {
    this.settle(s);
    if (s.type === null) this.fail(`${s.name} is made of itself`, e);
    if (s.k === "type") this.fail(`${s.name} is a type, not a value`, e);
    if (s.k === "module") this.fail(`${s.name} is a module`, e);
    [e.sym, e.t] = [s, s.type];
    (s.same || s).used = true;
    if (s.k === "const") e.cv = s.value;
  }
  imported(e) { // is it Module.name?
    const m = e.k === "field" && e.of.k === "name" && this.scope.get(e.of.name);
    if (m?.k !== "module") return null;
    const s = m.scope.names.get(e.name);
    if (!s) this.fail(`${m.name} has no ${e.name}`, e);
    if (!s.exported) this.fail(`${m.name} does not export ${e.name} (no * after it)`, e);
    return s;
  }
  look(e, statement) {
    switch (e.k) {
      case "int":
        e.cv = e.v;
        e.t = typeof e.v === "number" && e.v <= 2147483647 ? INT : LONG;
        break;
      case "real":
        [e.t, e.cv] = [REAL, e.v];
        break;
      case "char":
        [e.t, e.cv] = [CHAR, (e.v << 24) >> 24];
        break;
      case "str":
        [e.t, e.cv] = [STR, e.v];
        break;
      case "bool":
        [e.t, e.cv] = [BOOL, e.v];
        break;
      case "nil":
        e.t = NIL;
        break;
      case "name": {
        const s = this.scope.get(e.name);
        if (!s) this.fail(`${e.name} is not declared`, e);
        this.symbol(e, s);
        break;
      }
      case "field": {
        const s = this.imported(e);
        if (s) {
          this.symbol(e, s);
          e.outside = true;
          break;
        }
        this.expr(e.of);
        const r = pointed(e.of.t);
        if (r.k !== "record") this.fail(`${shown(e.of.t)} has no parts: .${e.name} means nothing`, e);
        for (let q = r; q && !e.t; q = q.base) e.t = q.fields.get(e.name);
        if (!e.t) this.fail(`${shown(r)} has no field ${e.name}`, e);
        break;
      }
      case "index": {
        this.expr(e.of);
        const a = e.of.t.k === "str" ? { k: "array", elem: CHAR } : pointed(e.of.t);
        if (a.k !== "array") this.fail(`${shown(e.of.t)} is not an ARRAY`, e);
        this.whole(e.at);
        e.t = a.elem;
        break;
      }
      case "deref":
        this.expr(e.of);
        e.t = pointed(e.of.t);
        break;
      case "not":
        this.test(e.a);
        e.t = BOOL;
        if (e.a.cv !== undefined) e.cv = !e.a.cv;
        break;
      case "neg":
        this.expr(e.a);
        if (e.a.t.k === "set") {
          e.t = SET;
          if (e.a.cv !== undefined) e.cv = ~e.a.cv;
          break;
        }
        this.number(e.a);
        e.t = e.a.t.k === "real" || e.a.t.k === "long" ? e.a.t : INT;
        if (e.a.cv !== undefined) e.cv = -(one(e.a) ?? e.a.cv);
        break;
      case "set":
        e.t = SET;
        e.cv = 0;
        for (const [a, b] of e.parts) {
          this.whole(a);
          if (b) this.whole(b);
          const [x, y] = [one(a) ?? a.cv, b ? one(b) ?? b.cv : one(a) ?? a.cv];
          if (x === undefined || y === undefined) e.cv = undefined;
          if (e.cv !== undefined) for (let i = x; i <= y; i++) e.cv |= 1 << i;
        }
        break;
      case "op":
        this.operator(e);
        break;
      case "call":
        this.call(e, statement);
    }
  }
  operator(e) {
    const { op, a, b } = e;
    if (op === "IS") {
      this.expr(a);
      e.is = this.guardType(b);
      if (!e.is) this.fail("a type was expected after IS", b);
      this.record(a.t, a);
      this.record(e.is, b);
      e.t = BOOL;
      return;
    }
    if (op === "&" || op === "OR") {
      this.test(a);
      this.test(b);
      e.t = BOOL;
      if (a.cv !== undefined && b.cv !== undefined) e.cv = op === "&" ? !!(a.cv && b.cv) : !!(a.cv || b.cv);
      return;
    }
    this.expr(a);
    this.expr(b);
    const known = a.cv !== undefined && b.cv !== undefined;
    if (op === "IN") {
      this.whole(a);
      if (b.t.k !== "set" && !whole(b.t)) this.fail(`a SET was expected, not ${shown(b.t)}`, b);
      e.t = BOOL;
      return;
    }
    if ("= # < <= > >=".split(" ").includes(op)) {
      e.t = BOOL;
      // characters are compared as characters, unless one side can only be a string
      const text = (x) => isText(x.t) && !(x.t.k === "str" && one(x) !== null) || (x.t.k === "pointer" && isText(x.t.to));
      const letters = (x) => isText(x.t) || (x.t.k === "char" && x.cv !== undefined) || (x.t.k === "pointer" && isText(x.t.to));
      if (text(a) || text(b)) {
        if ((a.t.k === "pointer" || b.t.k === "pointer") && (a.t.k === "nil" || b.t.k === "nil" || a.t.k === b.t.k)) return;
        if (!letters(a) || !letters(b)) this.fail(`${shown(a.t)} cannot be compared with ${shown(b.t)}`, e);
        e.text = true;
        return;
      }
      const kind = (x) => (number(x.t) || one(x) !== null ? "number" : x.t.k === "nil" || x.t.k === "proc" ? "pointer" : x.t.k);
      const [x, y] = [kind(a), kind(b)];
      if (x !== y && !([x, y].includes("set") && [x, y].includes("number"))) this.fail(`${shown(a.t)} cannot be compared with ${shown(b.t)}`, e);
      if (inPlace(a.t)) this.fail(`${shown(a.t)}s can only be compared part by part`, e);
      if (known && x === "number") {
        const [p, q] = [one(a) ?? a.cv, one(b) ?? b.cv];
        e.cv = { "=": p == q, "#": p != q, "<": p < q, "<=": p <= q, ">": p > q, ">=": p >= q }[op];
      }
      return;
    }
    if (a.t.k === "set" || b.t.k === "set") {
      if (!"+-*/".includes(op)) this.fail(`${op} is not for SETs`, e);
      if ([a, b].some((x) => x.t.k !== "set" && !whole(x.t))) this.fail(`${shown(a.t)} ${op} ${shown(b.t)} means nothing`, e);
      e.t = SET;
      if (known) e.cv = { "+": a.cv | b.cv, "-": a.cv & ~b.cv, "*": a.cv & b.cv, "/": a.cv ^ b.cv }[op];
      return;
    }
    for (const x of [a, b]) if (!number(x.t) && one(x) === null) this.fail(`${shown(x.t)} cannot be used with ${op}`, x);
    if (op === "DIV" || op === "MOD") {
      for (const x of [a, b]) if (x.t.k === "real") this.fail(`${op} is for whole numbers; use / or FLOOR`, x);
      e.t = LONG; // (as in the C obc, whose answer has 64 bits)
    } else e.t = a.t.k === "real" || b.t.k === "real" ? REAL : a.t.k === "long" || b.t.k === "long" ? LONG : INT;
    if (known) {
      const [p, q] = [one(a) ?? +(a.cv === true) + (a.cv === true ? 0 : a.cv), one(b) ?? (b.cv === true ? 1 : b.cv)];
      if (e.t === REAL) e.cv = { "+": Number(p) + Number(q), "-": Number(p) - Number(q), "*": Number(p) * Number(q), "/": Number(p) / Number(q) }[op];
      else {
        const [x, y] = [BigInt(p), BigInt(q)];
        if (op !== "+" && op !== "-" && op !== "*" && !y) this.fail("this divides by zero", e);
        const r = { "+": () => x + y, "-": () => x - y, "*": () => x * y, "/": () => x / y, DIV: () => x / y - (x % y && x < 0n !== y < 0n ? 1n : 0n), MOD: () => ((x % y) + y) % y }[op](), v = e.t === INT ? BigInt.asIntN(32, r) : BigInt.asIntN(64, r);
        e.cv = v >= -BigInt(EXACT) && v <= BigInt(EXACT) ? Number(v) : v;
      }
    }
  }
  guardType(e) { // is E the name of a type?
    if (e.k === "name") {
      const s = this.scope.get(e.name);
      return s?.k === "type" ? this.settle(s).type : null;
    }
    const m = e.k === "field" && e.of.k === "name" && this.scope.get(e.of.name), s = m?.k === "module" && m.scope.names.get(e.name);
    return s?.k === "type" ? this.settle(s).type : null;
  }
  call(e, statement) {
    const { proc, args } = e, name = proc.k === "name" && proc.name, known = name && this.scope.get(name);
    if (name && !known && PROCS.has(name.toUpperCase())) return this.builtIn(e, name.toUpperCase());
    if (name && !known) this.fail(`${name} is not declared`, proc);
    if (args.length === 1 && known?.k !== "proc") { // a type guard, v(T)?
      const t = this.guardType(args[0]);
      if (t) {
        this.expr(proc);
        this.record(proc.t, proc);
        e.guard = this.record(t, args[0]);
        e.t = proc.t.k === "pointer" && t.k === "record" ? { k: "pointer", to: t } : t;
        return;
      }
    }
    this.look(proc);
    const sig = proc.t, s = proc.sym?.k === "proc" ? proc.sym : null;
    if (sig.k !== "proc") this.fail(`${name || proc.name || "this"} is not a procedure`, proc);
    if (args.length > sig.params.length || args.length < (s?.least ?? sig.params.length)) this.fail(`${name || proc.name || "this"} takes ${sig.params.length} argument${sig.params.length === 1 ? "" : "s"}, not ${args.length}`, e);
    args.forEach((a, i) => this.argument(a, sig.params[i], !!s?.library));
    if (!sig.ret && !statement) this.fail(`${name || proc.name} gives no value back`, e);
    e.t = sig.ret || VOID;
    if (s?.library) {
      if (s.waits) this.fn.waits = true;
      if (sig.params.some((p) => p.type.k === "proc")) this.fn.kinds.add((e.kind = kindOf(null, 1)));
    } else if (s) {
      this.fn.calls.add(s);
      this.fn.uses.add(s);
    } else this.fn.kinds.add((e.kind = kindOf(sig.ret, sig.params.length)));
  }
  argument(a, p, library) {
    if (p.byRef) {
      this.lend(a);
      if (!library && !inPlace(p.type) && p.type.k !== a.t.k && !(whole(p.type) && whole(a.t))) this.fail(`a VAR parameter of ${shown(p.type)} cannot be given ${shown(a.t)}`, a);
      this.fits(p.type, a, "VAR");
    } else {
      this.expr(a);
      this.fits(p.type, a, true);
    }
  }
  builtIn(e, name) {
    const { args } = e, [a, b] = args, count = (lo, hi = lo) => (args.length < lo || args.length > hi) && this.fail(`${name} takes ${lo === hi ? lo : `${lo} or ${hi}`} argument${hi === 1 ? "" : "s"}, not ${args.length}`, e);
    e.name = name;
    e.t = VOID;
    switch (name) {
      case "INC": case "DEC":
        count(1, 2);
        this.place(a);
        this.number(a);
        if (b) this.number(b);
        break;
      case "NEW":
        count(1, 2);
        this.place(a);
        if (a.t.k !== "pointer" || a.t.library) this.fail(`NEW is for a POINTER, not ${shown(a.t)}`, a);
        if (b) this.whole(b);
        if (b && a.t.to.k !== "array") this.fail("only a pointer to an ARRAY is given a length", b);
        if (!b && a.t.to.k === "array" && a.t.to.len === null) this.fail("NEW has to be told how long this array is: NEW(p, length)", e);
        break;
      case "FREE":
        count(1);
        this.place(a);
        break;
      case "HALT":
        count(0, 1);
        if (a) this.whole(a);
        break;
      case "ASSERT":
        count(1, 2);
        this.test(a);
        if (b) this.expr(b);
        break;
      case "ABS":
        count(1);
        this.number(a);
        e.t = a.t.k === "real" || a.t.k === "long" ? a.t : INT;
        if (a.cv !== undefined && typeof a.cv === "number") e.cv = Math.abs(a.cv);
        break;
      case "ODD":
        count(1);
        this.whole(a);
        e.t = BOOL;
        break;
      case "ORD":
        count(1);
        this.expr(a);
        if (!whole(a.t) && one(a) === null && a.t.k !== "set") this.fail(`ORD is for a CHAR, not ${shown(a.t)}`, a);
        e.t = INT;
        if (a.cv !== undefined) e.cv = Number(one(a) ?? a.cv) & 255;
        break;
      case "CHR": case "CAP":
        count(1);
        this.whole(a);
        e.t = CHAR;
        if (a.cv !== undefined && name === "CHR") e.cv = (Number(one(a) ?? a.cv) << 24) >> 24;
        break;
      case "FLOOR":
        count(1);
        this.number(a);
        e.t = INT;
        if (a.cv !== undefined) e.cv = Math.floor(Number(a.cv)) | 0;
        break;
      case "FLT":
        count(1);
        this.number(a);
        e.t = REAL;
        if (a.cv !== undefined) e.cv = Number(one(a) ?? a.cv);
        break;
      case "INCL": case "EXCL":
        count(2);
        this.place(a);
        if (a.t.k !== "set") this.fail(`${name} is for a SET, not ${shown(a.t)}`, a);
        this.whole(b);
        break;
      case "LEN": {
        count(1, 2);
        this.expr(a);
        e.t = INT;
        e.dim = 0;
        if (b) {
          this.whole(b);
          if (!(b.cv >= 0)) this.fail("the dimension has to be a constant", b);
          e.dim = b.cv;
        }
        if (a.t.k === "str") {
          e.cv = bytes(a.cv).length + 1;
          break;
        }
        let t = pointed(a.t);
        for (let i = 0; i < e.dim && t.k === "array"; i++) t = t.elem;
        if (t.k !== "array") this.fail(`LEN is for an ARRAY, not ${shown(a.t)}`, a);
        e.len = t.len;
        if (t.len !== null) e.cv = t.len;
        break;
      }
      case "WRITE": case "WRITELN":
        count(0, 1);
        if (a) this.expr(a);
        break;
      case "READ":
        count(1);
        this.lend(a);
        this.fn.waits = true;
        break;
      case "COPY":
        count(2);
        this.expr(a);
        this.place(b);
        if (!isText(pointed(b.t))) this.fail(`COPY is for ARRAYs OF CHAR, not ${shown(b.t)}`, b);
        this.fits(pointed(b.t), a, true);
        break;
      case "ASR": case "LSL": case "ROR":
        count(2);
        this.whole(a);
        this.whole(b);
        e.t = INT;
        break;
      case "PACK": case "UNPK":
        count(2);
        this.place(a);
        if (a.t.k !== "real") this.fail(`${name} is for a REAL, not ${shown(a.t)}`, a);
        this.whole(b);
        if (name === "UNPK") this.place(b);
    }
  }

  /** which procedures are wanted at all, and which of them may have to wait */
  colour() {
    const wanted = new Set(), see = (fn) => {
      if (wanted.has(fn)) return;
      wanted.add(fn);
      for (const s of fn.uses) see(s.fn);
    };
    for (const m of this.mods.values()) see(m.fn);
    for (const fn of wanted) fn.wanted = true;
    this.kinds = new Set(); // kinds of procedure value that may wait
    const taken = [...this.taken].filter((s) => s.fn.wanted).map((s) => [s.fn, kindOf(s.type.ret, s.type.params.length)]);
    for (let more = true; more; ) {
      more = false;
      for (const fn of wanted) if (!fn.waits && ([...fn.calls].some((s) => s.fn.waits) || [...fn.kinds].some((k) => this.kinds.has(k)))) more = fn.waits = true;
      for (const [fn, k] of taken) if (fn.waits !== this.kinds.has(k)) {
        this.kinds.add(k);
        more = fn.waits = true;
      }
    }
  }
}
const kindOf = (ret, n) => `${n}${ret ? "f" : "p"}`;

// --------------------------------------------------------------------------
// The JavaScript
// --------------------------------------------------------------------------
// An expression becomes {s: its text, p: how tightly it holds together, m: the greatest it can be, if whole, up: never below zero}
const LOOSE = 0, ASSIGN = 2, CHOICE = 3, OR = 4, AND = 5, BITOR = 6, BITXOR = 7, BITAND = 8, SAME = 9, LESS = 10, SHIFT = 11, SUM = 12, TIMES = 13, UNARY = 15, CALL = 18, ATOM = 20;
const J = (s, p = ATOM, m = 0, up = false) => ({ s, p, m, up });
const wrap = (x, p) => (x.p < p ? `(${x.s})` : x.s);
const letter = (c) => (c >= 32 && c < 127 && c !== 42 && c !== 47 ? `/*${String.fromCharCode(c)}*/` : "");

class Writer {
  constructor(checker, options) {
    this.c = checker;
    this.options = options;
    this.out = [];
    this.lines = []; // which source line each line comes from
    this.depth = 1;
    this.at = null;
    this.helpers = new Set();
    this.libs = new Set();
    this.texts = new Map(); // strings that are needed as arrays
    this.textNames = new Set();
    this.outer = new Set(); // names of classes: a local variable must not hide one
    this.temp = 0;
  }
  put(s) {
    this.out.push(s ? "  ".repeat(this.depth) + s : "");
    this.lines.push(this.at);
  }
  $(name) {
    this.helpers.add(name);
    return "$" + name;
  }
  lib(name) {
    this.libs.add(name);
    return name;
  }

  program() {
    const { c } = this, mods = [...c.mods.values()];
    const names = new Set(c.classes.map((t) => t.js));
    for (const m of mods) for (const s of m.scope.names.values()) if (s.node && s.k !== "type") {
      while (names.has(s.js)) s.js += "_";
      names.add(s.js);
    }
    const seen = new Set();
    for (const t of c.classes) {
      while (seen.has(t.js)) t.js += "_";
      seen.add(t.js);
      this.outer.add(t.js);
    }
    const body = this.out;
    for (const m of mods) this.module(m);
    const parts = [body, this.lines];
    [this.out, this.lines, this.at, this.depth] = [[], [], null, 1];
    // what is used of the runtime, the strings and the classes go before it
    const classes = c.classes.filter((t) => t.used), records = [];
    for (const t of classes) records.push(...this.record(t));
    const strings = [...this.texts].map(([s, n]) => `const ${n} = ${this.$("str")}(${JSON.stringify(s)});`);
    this.put('"use strict";');
    const used = [...[...this.libs].sort(), ...[...this.helpers].sort().map((h) => "$" + h)];
    if (used.length) this.put(`const { ${used.join(", ")} } = $;`);
    for (const s of strings) this.put(s);
    if (records.length) this.put("");
    for (const s of records) this.put(s);
    const main = c.main.name, head = `// ${main}, made from ${c.main.file} by obc.  It needs the Terminal it was made for.`;
    const lines = [...this.lines, ...parts[1]], text = [...this.out, ...parts[0]];
    return `${head}\nawait oberon(${JSON.stringify(main)}, ${mods.some((m) => m.imports.some((i) => i.real === "Terminal"))}, new Error(), function* ($) {\n${text.join("\n")}\n}, ${JSON.stringify(mods.map((m) => m.file))}, ${JSON.stringify(this.map(lines, mods))});\n`;
  }
  /** for each line, how far it is from the source line of the one before, in base 36; "file:" in front when that changes */
  map(lines, mods) {
    const files = mods.map((m) => m.file);
    let was = 0, file = 0;
    return lines.map((at) => {
      if (!at) return "";
      const f = files.indexOf(at.file), d = at.line - was;
      was = at.line;
      const s = (f !== file ? f + ":" : "") + (d ? d.toString(36) : "");
      file = f;
      return s;
    }).join(",");
  }
  module(m) {
    this.file = m.file;
    const main = m === this.c.main;
    if (this.c.mods.size > 1) {
      this.put("");
      this.put(`// ---- ${m.name}`);
    }
    this.declarations(m.decls);
    if (!m.body.length) return;
    this.put("");
    this.fn = m.fn;
    if (main) return this.block(m.body);
    // (a block of its own, so that RETURN in it does not end the program)
    this.put(m.fn.waits ? "yield* (function* () {" : "(() => {");
    this.inside(m.body);
    this.put(m.fn.waits ? "})();" : "})();");
  }
  declarations(decls) {
    const consts = decls.filter((d) => d.k === "const" && d.sym.used && !(typeof d.sym.value === "string" && one({ cv: d.sym.value }) === null));
    for (const d of consts) {
      this.at = { file: this.file, line: d.line };
      this.put(`const ${this.name(d.sym)} = ${this.literal(d.sym.value, d.sym.type)};`);
    }
    for (const d of decls) if (d.k === "var" && (d.sym.used || d.sym.top)) {
      if (d.sym.top && !d.sym.used && !d.exported) continue;
      this.at = { file: this.file, line: d.line };
      const { sym } = d, v = this.zero(sym.type), fixed = sym.boxed || inPlace(sym.type);
      this.put(`${fixed ? "const" : "let"} ${this.name(sym)} = ${sym.boxed ? `${this.$("box")}(${v})` : v};`);
    }
    for (const d of decls) if (d.k === "proc" && d.fn.wanted) this.procedure(d);
  }
  name(s) {
    s = s.same || s;
    if (!s.named) {
      s.named = true;
      if (!s.top && s.k !== "proc") while (this.outer.has(s.js)) s.js += "_";
    }
    return s.js;
  }
  literal(v, t) {
    if (typeof v === "string") return String(one({ cv: v })) + letter(one({ cv: v }));
    return typeof v === "bigint" ? v + "n" : t.k === "char" ? v + letter(v) : String(v);
  }
  procedure(d) {
    const was = this.fn, { sym } = d;
    this.fn = d.fn;
    if (sym.top) this.put("");
    this.at = { file: this.file, line: d.line };
    this.put(`function${d.fn.waits ? "*" : ""} ${this.name(sym)}(${d.params.map((p) => this.name(p.sym)).join(", ")}) {`);
    this.depth++;
    for (const p of d.params) if (p.sym.boxed) this.put(`${this.name(p.sym)} = ${this.$("box")}(${this.name(p.sym)});`);
    this.declarations(d.decls);
    this.block(d.body);
    this.depth--;
    this.put("}");
    this.fn = was;
  }

  // ---- values of a type
  use(t) {
    for (let r = t; r && !r.used && !r.library; r = r.base) {
      r.used = true;
      for (const f of r.fields.values()) for (let x = f; x; x = x.elem) if (x.k === "record") this.use(x);
    }
    if (t.library) this.lib(t.js.split(".")[0]);
    return t.js;
  }
  zero(t) {
    if (t.k === "array") return t.len === null ? "null" : this.array(t.elem, String(t.len));
    if (t.k === "record") return `new ${this.use(t)}()`;
    return t.k === "bool" ? "false" : number(t) || t.k === "set" ? "0" : "null";
  }
  array(elem, n) {
    if (TYPED[elem.k]) return `new ${TYPED[elem.k]}(${n})`;
    return inPlace(elem) ? `Array.from({ length: ${n} }, () => ${this.zero(elem)})` : `new Array(${n}).fill(${this.zero(elem)})`;
  }
  /** what $put must know of an array T: how many levels of it hold arrays and records, which are copied, not shared */
  deep(t) {
    let n = 0;
    for (; t.k === "array" && inPlace(t.elem); t = t.elem) n++;
    return n ? `, ${n}` : "";
  }
  record(t) {
    const fields = [...t.fields], out = [`class ${t.js}${t.base ? ` extends ${this.use(t.base)}` : ""} {`], prop = (n) => `.${n}`;
    if (fields.length) {
      out.push("  constructor() {");
      if (t.base) out.push("    super();");
      for (const [n, f] of fields) out.push(`    this${prop(n)} = ${this.zero(f)};`);
      out.push("  }");
    }
    out.push("  static copy(to, from) {");
    if (t.base) out.push(`    ${t.base.js}.copy(to, from);`);
    for (const [n, f] of fields) out.push(`    ${f.k === "record" ? `${this.use(f)}.copy(to${prop(n)}, from${prop(n)})` : f.k === "array" ? `${this.$("put")}(to${prop(n)}, from${prop(n)}${this.deep(f)})` : `to${prop(n)} = from${prop(n)}`};`);
    out.push("    return to;", "  }", "}");
    return out;
  }

  // ---- statements
  inside(list) {
    this.depth++;
    this.block(list);
    this.depth--;
  }
  block(list) {
    for (const s of list) {
      this.at = { file: this.file, line: s.line };
      this.statement(s);
    }
  }
  statement(s) {
    const text = (e, p = LOOSE) => wrap(this.expr(e), p);
    switch (s.k) {
      case "assign":
        return this.put(this.assign(s.to, s.value) + ";");
      case "do":
        return this.put((s.call.name && s.call.t.k === "void" && !s.call.proc.t ? this.doBuiltIn(s.call) : text(s.call)).replace(/^\((yield\* .*)\)$/, "$1") + ";");
      case "if":
        s.parts.forEach(([test, body], i) => {
          this.put(`${i ? "} else " : ""}if (${this.test(test)}) {`);
          this.inside(body);
        });
        if (s.other?.length) {
          this.put("} else {");
          this.inside(s.other);
        }
        return this.put("}");
      case "while":
        if (s.parts.length === 1) {
          this.put(`while (${this.test(s.parts[0][0])}) {`);
          this.inside(s.parts[0][1]);
          return this.put("}");
        }
        this.put("for (;;) {");
        this.depth++;
        s.parts.forEach(([test, body], i) => {
          this.put(`${i ? "} else " : ""}if (${this.test(test)}) {`);
          this.inside(body);
        });
        this.put("} else break;");
        this.depth--;
        return this.put("}");
      case "repeat":
        this.put("do {");
        this.inside(s.body);
        this.at = { file: this.file, line: s.test.line };
        return this.put(`} while (${this.test({ k: "not", a: s.test, t: BOOL })});`);
      case "for":
        return this.count(s);
      case "loop":
        if (s.left) s.label = `loop${++this.temp}`;
        this.put(`${s.left ? s.label + ": " : ""}for (;;) {`);
        this.inside(s.body);
        return this.put("}");
      case "exit":
        return this.put(s.loop ? `break ${s.loop.label};` : "break;");
      case "case":
        return this.choose(s);
      case "with":
        s.parts.forEach(([v, type, body], i) => {
          this.put(`${i ? "} else " : ""}if (${text(v, LESS)} instanceof ${this.use(pointed(type.t))}) {`);
          this.inside(body);
        });
        if (s.other?.length) {
          this.put("} else {");
          this.inside(s.other);
        }
        return this.put("}");
      case "return":
        if (!s.value) return this.put("return;");
        return this.put(s.ret ? `return ${this.give(s.value, s.ret)};` : `$.halt(${this.to(INT, s.value).s});`);
    }
  }
  count(s) {
    const { sym } = s, t = sym.type, by = s.by ? (s.by.cv ?? null) : 1;
    let from = this.to(t, s.from).s, own = false;
    const within = (e) => !!e && typeof e === "object" && (e.k === "name" ? e.name === s.v.name : ["of", "at", "a", "b", "proc"].some((k) => within(e[k])) || (e.args || []).some(within) || (e.parts || []).flat().some(within));
    if (within(s.from)) { // FOR i := i TO …: the i outside
      own = true;
      this.put("{");
      this.depth++;
      this.put(`const from${++this.temp} = ${from};`);
      from = `from${this.temp}`;
    }
    const js = this.name(sym), v = sym.boxed ? js + ".v" : js, to = wrap(this.whole(s.to), SHIFT), step = s.by && this.to(INT, s.by);
    const test = by === null ? `${wrap(step, SHIFT)} > 0 ? ${v} <= ${to} : ${v} >= ${to}` : `${v} ${by > 0 ? "<=" : ">="} ${to}`;
    const next = by === 1 ? `${v}++` : by === -1 ? `${v}--` : by < 0 ? `${v} -= ${-by}` : `${v} += ${step.s}`;
    this.put(`for (${sym.boxed ? `const ${js} = ${this.$("box")}(${from})` : `let ${js} = ${from}`}; ${test}; ${next}) {`);
    this.inside(s.body);
    this.put("}");
    if (own) {
      this.depth--;
      this.put("}");
    }
  }
  choose(s) {
    const spread = s.parts.every(([labels]) => labels.reduce((n, [a, b]) => n + (b ? b.label - a.label + 1 : 1), 0) <= 40), what = this.expr(s.of), chars = s.of.t.k === "char";
    const body = (list) => {
      this.inside(list);
      this.depth++;
      if (spread && !["return", "exit"].includes(list.at(-1)?.k)) this.put("break;");
      this.depth--;
    };
    if (!s.parts.length) {
      this.put(`${what.s};`);
      return s.other && this.block(s.other);
    }
    if (spread) {
      this.put(`switch (${s.of.t.k === "bool" ? "+" + wrap(what, UNARY) : this.whole(s.of).s}) {`);
      this.depth++;
      for (const [labels, list] of s.parts) {
        const all = labels.flatMap(([a, b]) => Array.from({ length: b ? b.label - a.label + 1 : 1 }, (_, i) => a.label + i));
        if (all.length) this.put(all.map((n) => `case ${n}${chars ? letter(n) : ""}:`).join(" "));
        body(list);
      }
      if (s.other?.length) {
        this.put("default:");
        this.inside(s.other);
      }
      this.depth--;
      return this.put("}");
    }
    const v = `case${++this.temp}`;
    this.put("{");
    this.depth++;
    this.put(`const ${v} = ${this.whole(s.of).s};`);
    s.parts.forEach(([labels, list], i) => {
      const parts = labels.map(([a, b]) => (b ? `${v} >= ${a.label} && ${v} <= ${b.label}` : `${v} === ${a.label}`));
      this.put(`${i ? "} else " : ""}if (${parts.join(" || ")}) {`);
      body(list);
    });
    if (s.other?.length) {
      this.put("} else {");
      this.inside(s.other);
    }
    this.put("}");
    this.depth--;
    this.put("}");
  }
  test(e) {
    const x = this.expr(e);
    return e.t.k === "long" ? `${wrap(x, SAME)} != 0` : x.s;
  }
  /** E as a value of type T, to be kept: a record is copied */
  give(e, t) {
    if (t.k !== "record") return this.to(t, e).s;
    const C = this.use(t);
    return e.k === "call" && !e.guard ? this.expr(e).s : `${C}.copy(new ${C}(), ${this.expr(e).s})`;
  }
  calls(e) {
    return !!e && typeof e === "object" && ((e.k === "call" && !e.guard) || ["of", "at", "proc"].some((k) => this.calls(e[k])));
  }
  assign(to, value) {
    const t = to.t;
    if (t.k === "array") {
      const d = this.expr(to).s, s = this.text(value);
      if (isText(t) && value.cv === "") return `${d}.fill(0)`;
      return isText(t) ? `${this.$("copy")}(${d}, ${s})` : `${this.$("put")}(${d}, ${s}${this.deep(t)})`;
    }
    if (t.k === "record") return `${this.use(t)}.copy(${this.expr(to).s}, ${this.expr(value).s})`;
    return `${this.expr(to).s} = ${this.to(t, value, to.k === "index").s}`;
  }
  /** change the variable E: how(its old value) is an expression, {t, …}, for the new one */
  change(e, how) {
    if (!this.calls(e)) return `${this.expr(e).s} = ${this.into(e.t, how(this.expr(e)))}`;
    const v = `it${++this.temp}`;
    return `{ const ${v} = ${this.lent(e)}; ${v}.v = ${this.into(e.t, how(J(`${v}.v`, CALL, SIZE[e.t.k])))}; }`;
  }
  into(t, x) { // (as to(), for something already written)
    return this.cut(t, x.t, x).s;
  }
  doBuiltIn(e) {
    const { name, args: [a, b] } = e, w = (x) => this.expr(x);
    switch (name) {
      case "INC": case "DEC": {
        const op = name === "INC" ? "+" : "-";
        if (a.k === "index" && TYPED[a.t.k] && a.t.k !== "real" && !this.calls(a) && (!b || whole(b.t) && b.t.k !== "long")) return b ? `${w(a).s} ${op}= ${wrap(this.whole(b), ASSIGN)}` : `${w(a).s}${op}${op}`;
        const by = b || { k: "int", v: 1, cv: 1, t: INT };
        return this.change(a, (x) => {
          const t = a.t.k === "real" || by.t.k === "real" ? REAL : a.t.k === "long" || by.t.k === "long" ? LONG : INT;
          return { ...this.arithmetic(op, t, x, a.t, by.k === "int" ? J(String(by.v), ATOM, by.v, true) : w(by), by.t), t };
        });
      }
      case "NEW": {
        const to = a.t.to;
        if (to.k === "array") return `${w(a).s} = ${b ? this.array(to.elem, `${this.$("size")}(${this.to(INT, b).s})`) : this.zero(to)}`;
        return `${w(a).s} = ${inPlace(to) ? this.zero(to) : `${this.$("box")}(${this.zero(to)})`}`;
      }
      case "FREE": return `${w(a).s} = null`;
      case "HALT": return `$.halt(${a ? this.to(INT, a).s : 0})`;
      case "ASSERT": return `${this.$("assert")}(${this.test(a)})`;
      case "INCL": return this.change(a, (x) => ({ s: `${wrap(x, BITOR)} | 1 << ${wrap(this.whole(b), SUM)}`, p: BITOR, t: SET }));
      case "EXCL": return this.change(a, (x) => ({ s: `${wrap(x, BITAND)} & ~(1 << ${wrap(this.whole(b), SUM)})`, p: BITAND, t: SET }));
      case "COPY": return `${this.$("copy")}(${w(b).s}, ${this.text(a)})`;
      case "PACK": return this.change(a, (x) => ({ s: `${wrap(x, TIMES)} * 2 ** ${wrap(this.to(INT, b), CALL)}`, p: TIMES, t: REAL }));
      case "UNPK": return `[${w(a).s}, ${w(b).s}] = ${this.$("unpack")}(${w(a).s})`;
      case "READ": {
        const In = this.lib("In"), t = pointed(a.t);
        return `yield* ${In}.${t.k === "array" ? "Word" : t.k === "real" ? "Real" : t.k === "char" ? "Char" : "Int"}(${this.lent(a)})`;
      }
      case "WRITE": case "WRITELN": {
        const Out = this.lib("Out"), ln = `${Out}.Ln()`;
        if (!a) return name === "WRITE" ? "" : ln;
        const t = pointed(a.t);
        if (a.k === "str") return `${Out}.String(${JSON.stringify(a.v)})`;
        return `${isText(t) && !(t.k === "str" && one(a) !== null) ? `${Out}.String(${this.text(a, true)})` : t.k === "real" ? `${Out}.Real(${w(a).s})` : t.k === "char" || t.k === "str" ? `${Out}.Char(${this.whole(a).s})` : `${Out}.Int(${this.to(INT, a).s})`}, ${ln}`;
      }
    }
    return "";
  }

  // ---- expressions
  /** a string or an array, as an array (or, for the library, a string as it is) */
  text(e, library = false) {
    let s = e.cv;
    if (typeof s === "number" && e.t.k === "char") s = s ? new TextDecoder("latin1").decode(Uint8Array.of(s)) : "";
    if (typeof s !== "string") return this.expr(e).s;
    if (library && !e.sym) return JSON.stringify(s);
    if (!this.texts.has(s)) {
      const word = e.sym ? e.sym.js : "$_" + s.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 24);
      let n = word;
      for (let i = 2; this.textNames.has(n) || n === "$_"; i++) n = `${word === "$_" ? "$s" : word + "_"}${i}`;
      this.textNames.add(n);
      this.texts.set(s, n);
    }
    return this.texts.get(s);
  }
  /** a whole number or a CHAR, cut to its size if a sum may have outgrown it */
  whole(e) {
    if (one(e) !== null && !whole(e.t)) return this.char(one(e));
    const x = this.expr(e);
    return e.t.k === "bool" ? J(`+${wrap(x, UNARY)}`, UNARY, 1, true) : e.t.k === "long" ? x : this.fit(x);
  }
  char(c) {
    return J(c + letter(c), c < 0 ? UNARY : ATOM, Math.abs(c), c >= 0);
  }
  fit(x) {
    return x.m > MAX32 ? J(`${wrap(x, BITOR)} | 0`, BITOR, MAX32) : x;
  }
  /** E, for a variable of type T (into: an element of an array, which cuts by itself) */
  to(t, e, element = false) {
    if (one(e) !== null && e.t.k === "str" && t.k !== "array") return number(t) ? this.char(one(e)) : J("null");
    if (t.k === "array") {
      const a = pointed(e.t), s = this.text(e);
      if (a.k === "array" && a.elem.k !== t.elem.k && TYPED[t.elem.k] && TYPED[a.elem.k]) return J(`${this.$("view")}(${TYPED[t.elem.k]}, ${s})`, CALL);
      return J(s, CALL);
    }
    const x = this.expr(e);
    return element && TYPED[t.k] && whole(t) && whole(e.t) && !(x.m > EXACT) && e.t.k !== "bool" ? x : this.cut(t, e.t, x);
  }
  cut(t, from, x) {
    if (!number(t) && t.k !== "set") return x;
    if (from.k === "bool" && t.k !== "bool") x = J(`+${wrap(x, UNARY)}`, UNARY, 1, true);
    if (t.k === "bool") return from.k === "bool" || from.k === "any" ? x : J(`${wrap(x, SAME)} != 0`, SAME);
    if (t.k === "real") return from.k === "long" && !(x.m <= EXACT) ? J(`Number(${x.s})`, CALL) : from.k === "real" ? x : this.fit(x);
    if (from.k === "real") x = J(`Math.trunc(${x.s})`, CALL, EXACT + 1);
    else if (from.k === "set") x.m = MAX32;
    if (t.k === "long") return from.k === "long" ? x : this.fit(x);
    if (x.m > EXACT && from.k === "long") x = J(`${this.$("int")}(${x.s})`, CALL, MAX32);
    if (t.k === "int" || t.k === "set") return this.fit(x);
    if (t.k === "byte") return x.m <= 255 && x.up ? x : J(`${wrap(x, BITAND)} & 255`, BITAND, 255, true);
    const [top, n] = t.k === "char" ? [127, 24] : [32767, 16];
    return from.k === t.k || x.m <= top ? x : J(`${wrap(x, SHIFT)} << ${n} >> ${n}`, SHIFT, top + 1);
  }
  /** E, for a VAR parameter */
  lent(e) {
    if (e.t.k === "str") return this.text(e);
    if (inPlace(e.t) || (e.k === "deref" && inPlace(e.of.t))) return this.expr(e).s;
    if (e.sym?.k === "var") return this.name(e.sym);
    if (e.k === "index") return `${this.$("ref")}(${this.expr(e.of).s}, ${this.whole(e.at).s})`;
    if (e.k === "field") return `${this.$("ref")}(${this.expr(e.of).s}, "${e.name}")`;
    return this.expr(e.k === "deref" ? e.of : e).s;
  }
  expr(e) {
    switch (e.k) {
      case "int": return typeof e.v === "bigint" ? J(e.v + "n", ATOM, Infinity) : J(String(e.v), ATOM, e.v, true);
      case "real": return J(String(e.v));
      case "char": return this.char(e.cv);
      case "str": return one(e) !== null ? this.char(one(e)) : J(this.text(e));
      case "bool": return J(String(e.v));
      case "nil": return J("null");
      case "name": case "field":
        if (e.sym) return this.symbol(e);
        return J(`${wrap(this.expr(e.of), CALL)}.${e.name}`, CALL, SIZE[e.t.k], e.t.k === "byte");
      case "index": {
        const at = this.expr(e.at), i = one(e.at) !== null ? this.char(one(e.at)).s : at.m > EXACT ? `Number(${at.s})` : at.s, a = e.of.t.k === "str" ? this.text(e.of) : wrap(this.expr(e.of), CALL);
        return J(this.options.check ? `${a}[${this.$("at")}(${i}, ${a})]` : `${a}[${i}]`, CALL, SIZE[e.t.k], e.t.k === "byte");
      }
      case "deref": {
        const x = this.expr(e.of);
        return inPlace(e.t) || e.of.t.k !== "pointer" ? x : J(`${wrap(x, CALL)}.v`, CALL, SIZE[e.t.k]);
      }
      case "not": {
        const a = e.a, flip = { "=": "#", "#": "=" }[a.op];
        if (flip) return this.expr({ ...a, op: flip });
        return a.k === "not" ? this.expr(a.a) : J(`!${wrap(this.expr(a), UNARY)}`, UNARY);
      }
      case "neg": {
        if (e.t.k === "set") return J(`~${wrap(this.expr(e.a), UNARY)}`, UNARY);
        const x = one(e.a) !== null ? this.char(one(e.a)) : this.expr(e.a);
        if (e.t.k === "long" && !(x.m <= EXACT)) return J(`${this.$("lsub")}(0, ${x.s})`, CALL, Infinity);
        const s = `-${x.p < UNARY || x.s[0] === "-" ? `(${x.s})` : x.s}`;
        return J(s, UNARY, e.a.cv !== undefined && e.a.cv != 0 ? x.m : Math.max(MAX32, x.m) + 1); // (more than fits, as it may be -0)
      }
      case "set": {
        if (e.cv !== undefined) return J(String(e.cv), e.cv < 0 ? UNARY : ATOM);
        const parts = e.parts.map(([a, b]) => (b ? `${this.$("range")}(${this.whole(a).s}, ${this.whole(b).s})` : `1 << ${wrap(this.whole(a), SUM)}`));
        return J(parts.join(" | "), parts.length > 1 ? BITOR : SHIFT);
      }
      case "op": return this.operator(e);
      case "call": return e.name && !e.proc.t ? this.builtIn(e) : this.call(e);
    }
    return J("null");
  }
  symbol(e) {
    const s = e.sym;
    if (s.k === "const") {
      if (typeof s.value === "string" && one(e) === null) return J(this.text(e));
      const m = typeof s.value === "number" ? Math.abs(s.value) : Infinity;
      return J(s.node ? this.name(s) : s.js, ATOM, one(e) !== null ? 128 : m, s.value >= 0);
    }
    const v = this.name(s.library ? { js: `${this.lib(s.library)}.${s.name}`, named: true } : s);
    return J(s.byRef || (s.same || s).boxed ? v + ".v" : v, ATOM, SIZE[e.t.k], e.t.k === "byte");
  }
  operator(e) {
    const { op, a, b } = e;
    if (op === "IS") return J(`${wrap(this.expr(a), LESS)} instanceof ${this.use(pointed(e.is))}`, LESS);
    if (op === "&" || op === "OR") {
      const p = op === "&" ? AND : OR, side = (x) => wrap(x.t.k === "bool" ? this.expr(x) : J(this.test(x) + (x.t.k === "long" ? "" : " != 0"), SAME), p);
      return J(`${side(a)} ${op === "&" ? "&&" : "||"} ${side(b)}`, p);
    }
    if (op === "IN") return J(`(${wrap(this.expr(b), SHIFT)} >> ${wrap(this.whole(a), SUM)} & 1) === 1`, SAME);
    const sign = { "=": "===", "#": "!==" }[op] || op;
    if (e.text) {
      const [x, y] = [this.text(a), this.text(b)];
      if (op === "=" || op === "#") {
        const [v, c] = a.cv !== undefined ? [y, a.cv] : [x, b.cv];
        if (c === "" || c === 0) return J(`${v}[0] ${sign} 0`, SAME);
        return op === "=" ? J(`${this.$("same")}(${x}, ${y})`, CALL) : J(`!${this.$("same")}(${x}, ${y})`, UNARY);
      }
      return J(`${this.$("compare")}(${x}, ${y}) ${op} 0`, LESS);
    }
    if (e.t.k === "bool") {
      const p = op === "=" || op === "#" ? SAME : LESS, plain = (x) => x.t.k === "bool" || !(number(x.t) || one(x) !== null) ? this.expr(x) : x.t.k === "real" ? this.expr(x) : this.whole(x);
      const loose = (a.t.k === "bool") !== (b.t.k === "bool"), side = (x) => {
        if (one(x) === null && whole(x.t) && x.t.k !== "bool") { // (a sum that has outgrown 32 bits by one or two still compares well)
          const y = this.expr(x);
          if (y.m < 4 * MAX32 && !JSON.stringify(x, (k, v) => (k === "op" || k === "b" || k === "a" || k === "" || k === "k" ? v : undefined)).includes('"*"')) return y;
        }
        return plain(x);
      };
      return J(`${wrap(side(a), p)} ${loose && p === SAME ? sign.slice(0, 2) : sign} ${wrap(side(b), p + 1)}`, p);
    }
    if (e.t.k === "set") {
      const x = this.expr(a), y = this.expr(b);
      if (op === "-") return J(`${wrap(x, BITAND)} & ~${wrap(y, UNARY)}`, BITAND);
      const [s, p] = { "+": ["|", BITOR], "*": ["&", BITAND], "/": ["^", BITXOR] }[op];
      return J(`${wrap(x, p)} ${s} ${wrap(y, p)}`, p);
    }
    const side = (x) => (one(x) !== null && x.t.k === "str" ? this.char(one(x)) : x.t.k === "bool" ? this.whole(x) : this.expr(x));
    return this.arithmetic(op, e.t, side(a), a.t, side(b), b.t, b);
  }
  arithmetic(op, t, x, xt, y, yt, b = null) {
    if (t.k === "real") {
      const real = (v, vt) => this.cut(REAL, vt.k === "str" || vt.k === "bool" ? INT : vt, v), p = op === "+" || op === "-" ? SUM : TIMES;
      return J(`${wrap(real(x, xt), p)} ${op} ${wrap(real(y, yt), op === "+" && 0 ? p : p + 1)}`, p);
    }
    if (op === "+" || op === "-") {
      if (t.k === "long") {
        if (xt.k !== "long") x = this.fit(x);
        if (yt.k !== "long") y = this.fit(y);
        if (!(x.m + y.m <= EXACT)) return J(`${this.$(op === "+" ? "ladd" : "lsub")}(${x.s}, ${y.s})`, CALL, Infinity);
      } else if (x.m + y.m > EXACT) [x, y] = [this.fit(x), this.fit(y)];
      return J(`${wrap(x, SUM)} ${op} ${wrap(y, TIMES)}`, SUM, x.m + y.m, op === "+" && x.up && y.up);
    }
    if (op === "*") {
      if (t.k === "long") {
        if (xt.k !== "long") x = this.fit(x);
        if (yt.k !== "long") y = this.fit(y);
        if (!(x.m * y.m <= EXACT)) return J(`${this.$("lmul")}(${x.s}, ${y.s})`, CALL, Infinity);
      } else if (x.m * y.m > EXACT) return J(`Math.imul(${x.s}, ${y.s})`, CALL, MAX32);
      return J(`${wrap(x, TIMES)} * ${wrap(y, UNARY)}`, TIMES, x.up && y.up ? x.m * y.m : Math.max(MAX32 + 1, x.m * y.m), x.up && y.up);
    }
    // / DIV MOD
    if (xt.k !== "long") x = this.fit(x);
    if (yt.k !== "long") y = this.fit(y);
    const by = b && typeof (one(b) ?? b.cv) === "number" ? one(b) ?? b.cv : 0, small = x.m <= MAX32 && y.m <= MAX32;
    if (!(x.m <= EXACT && y.m <= EXACT)) return J(`${this.$({ "/": "lquo", DIV: "ldiv", MOD: "lmod" }[op])}(${x.s}, ${y.s})`, CALL, op === "MOD" && y.m <= EXACT ? y.m : Infinity, op === "MOD" && by > 0);
    if (op === "MOD") {
      if (by > 0 && small && (by & (by - 1)) === 0) return J(`${wrap(x, BITAND)} & ${by - 1}`, BITAND, by - 1, true);
      if (by > 0 && x.up) return J(`${wrap(x, TIMES)} % ${wrap(y, UNARY)}`, TIMES, by - 1, true);
      return J(`${this.$("mod")}(${x.s}, ${y.s})`, CALL, y.m, by > 0);
    }
    if (op === "DIV") {
      if (by > 0 && small && (by & (by - 1)) === 0) return J(`${wrap(x, SHIFT)} >> ${Math.log2(by)}`, SHIFT, x.m / by, x.up);
      if (by > 0 && small) return J(`Math.floor(${wrap(x, TIMES)} / ${wrap(y, UNARY)})`, CALL, Math.ceil(x.m / by), x.up);
      return J(`${this.$("div")}(${x.s}, ${y.s})`, CALL, x.m + 1, x.up && by > 0);
    }
    return J(`${this.$("quo")}(${x.s}, ${y.s})`, CALL, x.m, x.up && y.up);
  }
  builtIn(e) {
    const { name, args: [a, b] } = e, w = (x) => this.whole(x), low = (x) => (x.m > EXACT ? J(`${this.$("int")}(${x.s})`, CALL, MAX32) : x);
    switch (name) {
      case "ABS": {
        const x = one(a) !== null ? this.char(one(a)) : this.expr(a);
        return e.t.k === "long" && !(x.m <= EXACT) ? J(`${this.$("labs")}(${x.s})`, CALL, Infinity) : J(`Math.abs(${e.t.k === "int" ? this.whole(a).s : x.s})`, CALL, x.m, true);
      }
      case "ODD": return J(`(${wrap(low(w(a)), BITAND)} & 1) === 1`, SAME);
      case "ORD": {
        if (a.t.k === "bool") return w(a);
        const x = low(one(a) !== null ? this.char(one(a)) : this.expr(a));
        return x.up && x.m <= 255 ? x : J(`${wrap(x, BITAND)} & 255`, BITAND, 255, true);
      }
      case "CHR": return this.cut(CHAR, INT, low(w(a)));
      case "CAP": return J(`${this.$("cap")}(${w(a).s})`, CALL, 128);
      case "FLOOR": return J(`Math.floor(${this.to(REAL, a).s})`, CALL, EXACT);
      case "FLT": return this.to(REAL, a);
      case "LEN": return J(`${wrap(this.expr(a), CALL)}${"[0]".repeat(e.dim)}.length`, CALL, e.len ?? MAX32, true);
      case "ASR": return J(`${wrap(low(w(a)), SHIFT)} >> ${wrap(low(w(b)), SUM)}`, SHIFT, MAX32);
      case "LSL": return J(`${wrap(low(w(a)), SHIFT)} << ${wrap(low(w(b)), SUM)}`, SHIFT, MAX32);
      case "ROR": return J(`${this.$("ror")}(${low(w(a)).s}, ${low(w(b)).s})`, CALL, MAX32);
    }
    return J(this.doBuiltIn(e), LOOSE);
  }
  call(e) {
    const { proc, args } = e;
    if (e.guard) return J(`${this.$("as")}(${this.expr(proc).s}, ${this.use(e.guard)})`, CALL);
    const s = proc.sym?.k === "proc" ? proc.sym : null, sig = proc.t, size = SIZE[e.t.k], m = e.t.k === "real" ? 0 : size;
    if (s?.library === "Math") {
      const xs = args.map((a) => this.to(REAL, a).s);
      if (s.name === "clamp") return J(`Math.min(Math.max(${xs[0]}, ${xs[1]}), ${xs[2]})`, CALL);
      return J(`${s.name === "round" ? this.$("round") : "Math." + MATH[s.name]}(${xs.join(", ")})`, CALL, e.t.k === "int" ? EXACT : 0);
    }
    const given = args.map((a, i) => {
      const p = sig.params[i];
      if (p.byRef) return p.type.k === "array" ? this.to(p.type, a).s : this.lent(a);
      if (s?.library && isText(p.type)) return this.text(a, true);
      if (p.type.k === "any") return this.whole(a).s;
      return this.give(a, p.type);
    }).join(", ");
    let f, waits;
    if (s?.library) {
      waits = s.waits || (e.kind && this.c.kinds.has(e.kind));
      f = `${this.lib(s.library)}.${s.name}${s.name === "Read" && s.library === "Files" && args[1].t.k === "char" ? "Char" : ""}${e.kind && waits ? "Waiting" : ""}`;
    } else {
      waits = s ? s.fn.waits : this.c.kinds.has(e.kind);
      f = wrap(this.expr(proc), CALL);
    }
    return waits ? J(`(yield* ${f}(${given}))`, ATOM, m) : J(`${f}(${given})`, CALL, m, e.t.k === "byte");
  }
}

/** Compile SOURCE, the text of FILE.  find(name) gives {file, source} of a module, or null.  The answer is {js, name}. */
export async function compile(file, source, find, options = {}) {
  const mods = new Map(), busy = new Set();
  async function load(tree) {
    busy.add(tree.name);
    for (const i of tree.imports) {
      if (LIBRARY[i.real] || mods.has(i.real)) continue;
      const no = (what) => {
        throw new Trouble(what, tree.file, i.line, i.col);
      };
      if (NOT_HERE[i.real]) no(`${i.real} ${NOT_HERE[i.real]}, and cannot be used in the browser`);
      if (busy.has(i.real)) no(`${i.real} and ${tree.name} import each other`);
      const got = await find(i.real);
      if (!got) no(`there is no module ${i.real}: ${i.real}.mod was not found`);
      const m = parse(got.source, got.file);
      if (m.name !== i.real) throw new Trouble(`this should be MODULE ${i.real}`, got.file, m.line, m.col);
      await load(m);
    }
    mods.set(tree.name, tree);
    return tree;
  }
  const main = await load(parse(source, file));
  return { js: new Writer(new Checker(mods, main), options).program(), name: main.name };
}
