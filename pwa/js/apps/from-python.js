// Python scripts from the original Builder and MagicDeck, translated to
// JavaScript.  It covers what such scripts are usually made of: functions,
// loops, strings, lists and dictionaries.  Lines it can't do are left as
// comments, and reported in the notes.
import * as Deck from "./deck-model.js";

const camel = (s) => s.replace(/([a-z\d])_([a-z])/g, (_, a, b) => a + b.toUpperCase());
const KEYWORDS = new Set("and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
const JS_WORDS = new Set("case catch const debugger default delete do enum export extends function instanceof let new null super switch this throw typeof undefined var void arguments eval".split(" "));
const EVENT = /^(.*_)?(mouse_up|mouse_down|mouse_move|double_click|key_press|key_down|key_up|got_focus|lost_focus)$/;
const KEYS = { Return: "Enter", KP_Enter: "Enter", BackSpace: "Backspace", Left: "ArrowLeft", Right: "ArrowRight", Up: "ArrowUp", Down: "ArrowDown", Prior: "PageUp", Next: "PageDown", space: " ", Shift_L: "Shift", Shift_R: "Shift", Control_L: "Control", Control_R: "Control" };
class Cannot extends Error {}
const cannot = (why) => {
  throw new Cannot(why);
};

// ==========================================================================
// Tokens
// ==========================================================================
function tokens(src) {
  const out = [], indents = [0], OPS = ["**=", "//=", ">>=", "<<=", "...", "==", "!=", "<=", ">=", "->", ":=", "+=", "-=", "*=", "/=", "%=", "**", "//", "<<", ">>", "&=", "|=", "^="];
  let i = 0, line = 1, depth = 0, start = true;
  const add = (type, text, more) => out.push({ type, text, line, at: i, ...more });
  while (i < src.length) {
    if (start && !depth) {
      const m = /^[ \t]*/.exec(src.slice(i))[0], width = m.replace(/\t/g, "        ").length, next = src[i + m.length];
      if (next === "\n") {
        i += m.length + 1;
        add("blank");
        line++;
        continue;
      }
      if (next === "#") {
        i += m.length;
        const text = /^#[^\n]*/.exec(src.slice(i))[0];
        add("comment", text, { width });
        i += text.length + 1;
        line++;
        continue;
      }
      i += m.length;
      if (i >= src.length) break;
      if (width > indents.at(-1)) {
        indents.push(width);
        add("indent");
      }
      while (width < indents.at(-1)) {
        indents.pop();
        add("dedent");
      }
      start = false;
    }
    const c = src[i], rest = src.slice(i, i + 400);
    let m;
    if (c === "\n") {
      if (!depth) {
        add("newline");
        start = true;
      }
      i++;
      line++;
    } else if (/[ \t\r\f]/.test(c)) i++;
    else if (c === "\\" && src[i + 1] === "\n") {
      i += 2;
      line++;
    } else if (c === "#") {
      const text = /^#[^\n]*/.exec(src.slice(i))[0];
      if (!depth) add("trailing", text);
      i += text.length;
    } else if ((m = /^([rRbBfFuU]{0,2})("""|'''|"|')/.exec(rest))) {
      const [, kind, quote] = m, long = quote.length === 3;
      let j = i + m[0].length, end = j;
      for (; !src.startsWith(quote, end); end++) {
        if (end >= src.length || (!long && src[end] === "\n")) cannot("a string is not closed");
        if (src[end] === "\\") end++;
      }
      add("str", src.slice(j, end), { raw: /r/i.test(kind), f: /f/i.test(kind), bytes: /b/i.test(kind) });
      line += src.slice(i, end).split("\n").length - 1;
      i = end + quote.length;
    } else if ((m = /^(0[xXoObB][\da-fA-F_]+|(\d[\d_]*)?\.?\d[\d_]*\.?([eE][+-]?\d+)?)/.exec(rest))) {
      add("num", m[0].replaceAll("_", ""));
      i += m[0].length;
    } else if ((m = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(rest))) {
      add(KEYWORDS.has(m[0]) ? "word" : "name", m[0]);
      i += m[0].length;
    } else {
      const op = OPS.find((o) => rest.startsWith(o)) || c;
      if ("([{".includes(op)) depth++;
      if (")]}".includes(op)) depth--;
      add("op", op);
      i += op.length;
    }
  }
  if (!start) add("newline");
  while (indents.pop()) add("dedent");
  add("end");
  return out;
}

const unescape = (t) => (t.raw ? t.text : t.text.replace(/\\(\n|x[\da-fA-F]{2}|u[\da-fA-F]{4}|.)/gs, (_, e) => ({ "\n": "", n: "\n", t: "\t", r: "\r", 0: "\0" })[e] ?? (/^[xu]./.test(e) ? String.fromCharCode(parseInt(e.slice(1), 16)) : /["'\\]/.test(e) ? e : "\\" + e)));
const quote = (s) => JSON.stringify(s).replace(/\u2028|\u2029/g, (c) => "\\u" + c.charCodeAt(0).toString(16));
const inTemplate = (s) => s.replace(/[\\`]|\$(?=\{)/g, "\\$&").replace(/\r/g, "\\r");

// ==========================================================================
// Expressions: {s: the JavaScript, p: how tightly it binds, t: what it is}
// ==========================================================================
const P = { seq: 0, assign: 1, cond: 2, or: 3, and: 4, eq: 8, rel: 9, shift: 10, add: 11, mul: 12, pow: 13, unary: 14, call: 17, atom: 18 };
const js = (s, p = P.atom, t = null, more) => ({ s, p, t, ...more });
const par = (e, p) => (e.p < p ? `(${e.s})` : e.s);

// How a value is written by "%5.2f" and the like.
function formatted(e, spec) {
  const m = /^(?:(.)?([<>^]))?([+-])?(0)?(\d+)?(,)?(?:\.(\d+))?([sdifgrxXob%])?$/.exec(spec);
  if (!m) cannot(`the format “${spec}”`);
  const [, fill, align, sign, zero, width, comma, digits, kind = ""] = m, v = par(e, P.call);
  let s = kind === "f" || kind === "%" || (digits && kind !== "s") ? `${kind === "%" ? `(${e.s} * 100)` : e.p < P.call || e.t === "num" ? `(${e.s})` : v}.toFixed(${digits ?? 6})` : kind === "d" || kind === "i" ? (e.t === "int" ? e.s : `Math.trunc(${e.s})`) : /[xob]/i.test(kind) ? `${v}.toString(${{ x: 16, o: 8, b: 2 }[kind.toLowerCase()]})${kind === "X" ? ".toUpperCase()" : ""}` : digits ? `String(${e.s}).slice(0, ${digits})` : e.s;
  if (comma) s = `Number(${s}).toLocaleString("en")`;
  if (sign === "+") s = `(${e.s} < 0 ? "" : "+") + ${s}`;
  if (width) {
    const left = align ? align === "<" : sign === "-" || (!kind && e.t === "str"), ch = zero ? '"0"' : fill ? quote(fill) : "";
    s = `String(${s}).pad${left ? "End" : "Start"}(${width}${ch ? ", " + ch : ""})`;
  }
  return s + (kind === "%" ? "}%{" : ""); // a closing percent sign is put outside
}
const hole = (s) => (s.endsWith("}%{") ? `\${${s.slice(0, -3)}}%` : `\${${s}}`);

class Translator {
  // host: {deck: bool, names: {python: js}, attrs, positional: {fn: [params]}, options: {fn: [params after the first]}}
  constructor(src, host) {
    this.lines = src.split("\n");
    this.host = host;
    this.notes = [];
    this.types = new Map();
    this.params = new Map(); // functions of this script -> their parameters
    this.scopes = [{ declared: new Set(), hoist: new Set(), globals: new Set(), top: true }];
    for (const m of src.matchAll(/^\s*def\s+(\w+)\s*\(([^)]*)\)/gm)) this.params.set(m[1], m[2].split(",").map((x) => x.trim().split(/[=:]/)[0].trim()).filter(Boolean));
    this.own = new Set([...src.matchAll(/^(\w+)\s*(?:,\s*\w+\s*)*=(?!=)/gm), ...src.matchAll(/^\s*def\s+(\w+)/gm)].map((m) => m[1]));
    this.k = tokens(src);
    this.i = 0;
  }
  note(why, line = this.t.line) {
    this.notes.push([line, why]);
  }
  get t() {
    return this.k[this.i];
  }
  is(text, type = null) {
    const { t } = this;
    return t.text === text && (type ? t.type === type : t.type === "op" || t.type === "word");
  }
  take(text) {
    if (!this.is(text)) return false;
    this.i++;
    return true;
  }
  need(text) {
    if (!this.take(text)) cannot(`“${this.t.text ?? "the end of the line"}” was not expected`);
  }
  name(python) {
    if (this.host.names[python] && !this.own.has(python) && !this.local(python)) return this.host.names[python];
    const event = this.host.event && EVENT.exec(python);
    if (event) return (event[1] || "") + camel(event[2]);
    return this.plain(python);
  }
  plain(s) {
    return JS_WORDS.has(s) ? s + "_" : s;
  }
  local(name) {
    return this.scopes.some((s) => s.declared.has(name) || s.hoist.has(name));
  }

  // ---- precedence, loosest first
  expr() {
    if (this.is("lambda")) return this.lambda();
    const a = this.or();
    if (!this.is("if")) return a;
    this.i++;
    const c = this.truth(this.or());
    this.need("else");
    const b = this.expr();
    return js(`${par(c, P.or)} ? ${par(a, P.assign)} : ${par(b, P.assign)}`, P.cond, a.t === b.t ? a.t : null);
  }
  lambda() {
    this.i++;
    const names = [];
    while (!this.take(":")) {
      names.push(this.plain(this.t.text));
      this.i++;
      if (this.take("=")) names.push(names.pop() + " = " + this.expr().s);
      this.take(",");
    }
    this.scopes.push({ declared: new Set(names.map((n) => n.split(" ")[0])), hoist: new Set(), globals: new Set() });
    const body = this.expr();
    this.scopes.pop();
    return js(`(${names.join(", ")}) => ${body.s.startsWith("{") ? `(${body.s})` : body.s}`, P.assign);
  }
  // An empty list is false in Python but true in JavaScript.
  truth(e) {
    return e.t === "list" && e.p >= P.call ? js(`${e.s}.length > 0`, P.rel) : e.t === "dict" && e.p >= P.call ? js(`Object.keys(${e.s}).length > 0`, P.rel) : e;
  }
  or() {
    let a = this.and();
    while (this.take("or")) {
      const b = this.and();
      a = js(`${par(a, P.or)} || ${par(b, P.or)}`, P.or, a.t === b.t ? a.t : null);
    }
    return a;
  }
  and() {
    let a = this.not();
    while (this.take("and")) {
      const b = this.not();
      a = js(`${par(this.truth(a), P.and)} && ${par(b, P.and)}`, P.and);
    }
    return a;
  }
  not() {
    if (!this.take("not")) return this.compare();
    const e = this.truth(this.not());
    return js(e.bang || `!${par(e, P.unary)}`, e.bang ? P.eq : P.unary, "bool");
  }
  compare() {
    let a = this.bits();
    const parts = [];
    for (;;) {
      const op = this.is("not") ? (this.i++, this.need("in"), "not in") : this.is("is") ? (this.i++, this.take("not") ? "is not" : "is") : ["<", ">", "<=", ">=", "==", "!=", "in"].find((o) => this.take(o));
      if (!op) break;
      const b = this.bits();
      if (op === "in" || op === "not in") {
        const has = b.t === "dict" || b.s === "store" ? js(`${par(a, P.shift)} in ${par(b, P.shift)}`, P.rel) : js(`${par(b, P.call)}.${b.t === "set" ? "has" : "includes"}(${a.s})`, P.call);
        parts.push(op === "in" ? has : js(`!${par(has, P.unary)}`, P.unary));
      } else {
        const none = a.s === "null" || b.s === "null", same = op === "==" || op.startsWith("is") || op === "!=";
        if (same && (a.t === "list" || b.t === "list")) this.note("lists are compared by identity in JavaScript, not by what is in them");
        const o = !same ? op : (op === "!=" || op === "is not" ? "!=" : "==") + (none ? "" : "=");
        parts.push(js(`${par(a, same ? P.eq : P.rel)} ${o} ${par(b, same ? P.rel : P.shift)}`, same ? P.eq : P.rel, "bool", same && { bang: `${par(a, P.eq)} ${o[0] === "!" ? "=" + o.slice(1) : "!" + o.slice(1)} ${par(b, P.rel)}` }));
      }
      a = b;
    }
    if (!parts.length) return a;
    return parts.length === 1 ? parts[0] : js(parts.map((x) => par(x, P.and)).join(" && "), P.and, "bool");
  }
  #left(next, ops) {
    let a = next();
    for (;;) {
      const op = Object.keys(ops).find((o) => this.is(o));
      if (!op) return a;
      this.i++;
      a = ops[op](a, next());
    }
  }
  bits() {
    const bin = (o) => (a, b) => js(`(${par(a, P.add)} ${o} ${par(b, P.add)})`, P.atom, "int");
    return this.#left(() => this.sum(), { "|": bin("|"), "^": bin("^"), "&": bin("&"), "<<": bin("<<"), ">>": bin(">>") });
  }
  sum() {
    return this.#left(() => this.product(), {
      "+": (a, b) => (a.t === "list" || b.t === "list" ? js(`[...${a.s}, ...${b.s}]`, P.atom, "list") : js(`${par(a, P.add)} + ${par(b, P.mul)}`, P.add, a.t === "str" || b.t === "str" ? "str" : a.t === "int" && b.t === "int" ? "int" : null)),
      "-": (a, b) => js(`${par(a, P.add)} - ${par(b, P.mul)}`, P.add, a.t === "int" && b.t === "int" ? "int" : "num", { minus: true }),
    });
  }
  product() {
    return this.#left(() => this.unary(), {
      "*": (a, b) => {
        if (b.t === "str" || b.t === "list") [a, b] = [b, a];
        if (a.t === "str") return js(`${par(a, P.call)}.repeat(${b.s})`, P.call, "str");
        if (a.t === "list") return a.one ? js(`new Array(${b.s}).fill(${a.one})`, P.call, "list") : cannot("repeating a list");
        return js(`${par(a, P.mul)} * ${par(b, P.pow)}`, P.mul, a.t === "int" && b.t === "int" ? "int" : "num");
      },
      "/": (a, b) => js(`${par(a, P.mul)} / ${par(b, P.pow)}`, P.mul, "num"),
      "//": (a, b) => js(`Math.floor(${par(a, P.mul)} / ${par(b, P.pow)})`, P.call, "int"),
      "%": (a, b) => {
        if (a.text !== undefined) return this.percent(a.text, b);
        if (a.t === "str") cannot("a % format that isn't written out");
        // the answer has the sign of b in Python, of a in JavaScript
        return a.minus ? js(`(${a.s} + ${par(b, P.mul)}) % ${par(b, P.pow)}`, P.mul, "int") : js(`${par(a, P.mul)} % ${par(b, P.pow)}`, P.mul, "int");
      },
    });
  }
  percent(text, b) {
    const args = b.items ? [...b.items] : [b];
    let k = 0;
    const s = text.split(/(%[-+0 #]*\d*(?:\.\d+)?[sdifgrxXc%])/).map((x, i) => {
      if (!(i % 2)) return inTemplate(x);
      if (x === "%%") return "%";
      const e = args[k++] || cannot("too few values for a % format");
      return hole(formatted(e, x.slice(1).replace(" ", "").replace(/c$/, "s").replace(/^0-|^-0/, "-")));
    }).join("");
    return js("`" + s + "`", P.atom, "str");
  }
  unary() {
    if (this.take("-")) {
      const e = this.unary();
      return js(`-${par(e, P.unary)}`, P.unary, e.t, { minus: true });
    }
    if (this.take("+")) return this.unary();
    if (this.is("~")) cannot("the ~ operator");
    const a = this.postfix();
    if (!this.take("**")) return a;
    return js(`${par(a, P.call)} ** ${par(this.unary(), P.pow)}`, P.pow, "num");
  }

  // ---- names, calls, attributes, subscripts
  postfix() {
    let e = this.atom();
    for (;;) {
      if (this.take(".")) {
        const attr = this.t.text;
        this.i++;
        e = this.is("(") ? this.method(e, attr) : this.attribute(e, attr);
      } else if (this.is("(")) e = this.call(e);
      else if (this.take("[")) e = this.subscript(e);
      else return e;
    }
  }
  attribute(e, attr) {
    if (e.module) return this.module(e.module, attr);
    if (attr === "widget") this.note(`${e.s}.widget is an element of the page here, not a Tk widget`);
    return js(`${par(e, P.call)}.${this.host.attrs[attr] || attr}`, P.call, attr === "text" || attr === "name" ? "str" : attr === "items" || attr === "lines" ? "list" : null);
  }
  subscript(e) {
    const o = par(e, P.call), part = () => (this.is(":") || this.is("]") ? null : this.expr());
    const a = part();
    if (!this.is(":")) {
      this.need("]");
      const last = /^-(\d+)$/.exec(a.s);
      return js(last ? `${o}.at(${a.s})` : /^"[\p{L}_$][\p{L}\p{N}_$]*"$/u.test(a.s) && e.t !== "list" && o !== "cards" ? `${o}[${a.s}]` : `${o}[${a.s}]`, P.call, e.t === "str" ? "str" : null, { place: last ? `${o}[${o}.length - ${last[1]}]` : null });
    }
    this.i++;
    const b = part();
    if (this.take(":")) {
      const step = part();
      this.need("]");
      if (step?.s === "-1" && !a && !b) return js(e.t === "str" ? `[...${o}].reverse().join("")` : `[...${o}].reverse()`, P.call, e.t);
      if (step) cannot("a slice with a step");
    } else this.need("]");
    return js(`${o}.slice(${a ? a.s : b ? "0" : ""}${b ? `, ${b.s}` : ""})`, P.call, e.t);
  }
  // Arguments: {list, named}
  args() {
    const list = [], named = {};
    this.need("(");
    while (!this.take(")")) {
      if (this.take("*")) list.push(js(`...${par(this.expr(), P.assign)}`, P.assign));
      else if (this.is("**")) cannot("** in a call");
      else if (this.t.type === "name" && this.k[this.i + 1].text === "=" && this.k[this.i + 1].type === "op") {
        const key = this.t.text;
        this.i += 2;
        named[key] = this.expr();
      } else {
        const e = this.expr();
        list.push(this.is("for") || this.is("async") ? js(this.comprehension(e), P.call, "list") : e);
      }
      if (!this.is(")")) this.need(",");
    }
    return { list, named };
  }
  join(list) {
    return list.map((e) => par(e, P.assign)).join(", ");
  }
  options(named) {
    return `{${Object.entries(named).map(([k, v]) => `${this.host.attrs[k] || k}: ${par(v, P.assign)}`).join(", ")}}`;
  }
  // Put named arguments where they belong: by position, or in an object.
  place(fn, { list, named }, params) {
    list = [...list];
    if (params) {
      for (const [k, v] of Object.entries(named)) {
        const at = params.indexOf(k);
        if (at < 0) continue;
        while (list.length < at) list.push(js("undefined"));
        list[at] = v;
        delete named[k];
      }
    }
    if (Object.keys(named).length) list.push(js(this.options(named)));
    return this.join(list);
  }
  call(e) {
    const got = this.args(), { list, named } = got, fn = e.python, own = fn && (this.own.has(fn) || this.params.has(fn));
    if (fn && !own && !this.local(fn)) {
      const made = this.builtin(fn, list, named);
      if (made) return made;
    }
    const opts = !own && this.host.options[fn];
    if (opts) { // msgbox(message, title, buttons) -> msgbox(message, {title, buttons})
      list.splice(1).forEach((v, i) => (named[opts[i]] = v));
      return js(`${e.s}(${this.place(fn, got, null)})`, P.call);
    }
    return js(`${par(e, P.call)}(${this.place(fn, got, own ? this.params.get(fn) : this.host.positional[fn])})`, P.call);
  }
  compareBy({ key, reverse }) {
    const k = key?.s, m = k && /^\((\w+)\) => (.*)$/s.exec(k), of = (v) => (!k ? v : m ? m[2].replace(new RegExp(`(?<![\\w.])${m[1]}\\b`, "g"), v) : `${par(key, P.call)}(${v})`), down = reverse?.s === "true" ? -1 : 1;
    if (reverse && !/^(true|false)$/.test(reverse.s)) cannot("sorting with a reverse that is worked out");
    const [a, b] = down < 0 ? [of("b"), of("a")] : [of("a"), of("b")];
    return `(a, b) => (${a} > ${b}) - (${a} < ${b})`;
  }
  builtin(fn, list, named) {
    const [a, b, c] = list, all = this.join(list), A = a && par(a, P.call), call = (s, t) => js(s, P.call, t);
    if (a?.t === "dict" && ["sum", "sorted", "reversed", "list", "tuple", "set", "any", "all", "enumerate"].includes(fn)) return this.builtin(fn, [js(`Object.keys(${a.s})`, P.call, "list", { fresh: true }), ...list.slice(1)], named);
    const each = (e) => (/^\[/.test(e.s) || (e.t === "list" && e.p >= P.call) ? e.s : `[...${par(e, P.assign)}]`);
    switch (fn) {
      case "len": return a.t === "dict" ? call(`Object.keys(${a.s}).length`, "int") : call(a.t === "set" ? `${A}.size` : `${A}.length`, "int");
      case "str": return a ? call(`String(${a.s})`, "str") : js('""', P.atom, "str");
      case "repr": return call(`JSON.stringify(${a.s})`, "str");
      case "int":
        if (this.trying) this.note("int() raises an error for text that is no number; in JavaScript the answer is NaN");
        return b ? call(`parseInt(${all})`, "int") : a ? call(`Math.trunc(${a.t === "str" || a.t === null ? `Number(${a.s})` : a.s})`, "int") : js("0", P.atom, "int");
      case "float":
        if (this.trying) this.note("float() raises an error for text that is no number; in JavaScript the answer is NaN");
        return call(`Number(${a.s})`, "num");
      case "bool": return js(`!!${par(this.truth(a), P.unary)}`, P.unary, "bool");
      case "abs": return call(`Math.abs(${a.s})`, a.t);
      case "round": return b ? call(`Number(${a.p < P.call || a.t === "num" ? `(${a.s})` : A}.toFixed(${b.s}))`, "num") : call(`Math.round(${a.s})`, "int");
      case "min": case "max": {
        if (named.key) cannot(`${fn}() with a key`);
        return call(`Math.${fn}(${list.length === 1 ? "..." + par(a, P.assign) : all})`, "num");
      }
      case "pow": return js(`${par(a, P.call)} ** ${par(b, P.pow)}`, P.pow, "num");
      case "sum": return call(`${each(a)}.reduce((a, b) => a + b, ${b ? b.s : "0"})`, "num");
      case "sorted": return call(`[...${par(a, P.assign)}].sort(${this.compareBy(named)})`, "list");
      case "reversed": return call(`[...${par(a, P.assign)}].reverse()`, "list");
      case "list": case "tuple": return a ? (a.t === "list" && a.fresh ? a : call(`[...${par(a, P.assign)}]`, "list")) : js("[]", P.atom, "list");
      case "set": case "frozenset": return call(`new Set(${all})`, "set");
      case "dict": return a ? call(`{...${par(a, P.assign)}}`, "dict") : js(this.options(named), P.atom, "dict");
      case "any": case "all": {
        const m = a.maps;
        return m ? call(`${m.from}.${fn === "any" ? "some" : "every"}((${m.names}) => ${m.what})`, "bool") : call(`${each(a)}.${fn === "any" ? "some" : "every"}(Boolean)`, "bool");
      }
      case "range": return this.range(list);
      case "enumerate": return call(`${each(a)}.map((x, i) => [${b || named.start ? `i + ${par(b || named.start, P.mul)}` : "i"}, x])`, "list");
      case "zip": return list.length === 2 ? call(`${each(a)}.map((x, i) => [x, ${par(b, P.call)}[i]])`, "list") : cannot("zip() of more than two lists");
      case "map": return call(`${each(b)}.map((x) => ${par(a, P.call)}(x))`, "list");
      case "filter": return call(`${each(b)}.filter((x) => ${par(a, P.call)}(x))`, "list");
      case "chr": return call(`String.fromCodePoint(${a.s})`, "str");
      case "ord": return call(`${A}.codePointAt(0)`, "int");
      case "hex": return js(`"0x" + ${A}.toString(16)`, P.add, "str");
      case "divmod": return js(`[Math.floor(${par(a, P.mul)} / ${par(b, P.pow)}), ${par(a, P.mul)} % ${par(b, P.pow)}]`, P.atom, "list");
      case "print": return named.sep || named.end || named.file ? cannot("print() with sep, end or file") : call(`print(${all})`);
      case "input": return cannot("input(): there is no console to type in");
      case "open": case "isinstance": case "type": case "getattr": case "setattr": case "hasattr": case "eval": case "exec": case "globals": case "iter": case "next": case "super": return cannot(`${fn}()`);
      default: return c ? null : null;
    }
  }
  range(list) {
    const [from, to, step] = list.length === 1 ? [js("0"), list[0]] : list;
    if (step) cannot("range() with a step, except in a for loop");
    const zero = from.s === "0";
    return js(`Array.from({length: ${zero ? to.s : `${par(to, P.add)} - ${par(from, P.mul)}`}}, (_, i) => ${zero ? "i" : `i + ${par(from, P.mul)}`})`, P.call, "list", { fresh: true });
  }
  module(mod, attr) {
    if (!this.is("(")) {
      if (mod === "math") return js({ pi: "Math.PI", e: "Math.E", tau: "(2 * Math.PI)", inf: "Infinity", nan: "NaN" }[attr] || cannot(`math.${attr}`), P.call, "num");
      return cannot(`${mod}.${attr}`);
    }
    const { list } = this.args(), [a, b] = list, all = this.join(list), call = (s, t = "num") => js(s, P.call, t);
    const span = (lo, hi) => `Math.floor(Math.random() * (${par(hi, P.add)} - ${par(lo, P.mul)}${/^-?\d+$/.test(lo.s) && +lo.s === 1 ? "" : " + 1"})) + ${par(lo, P.mul)}`;
    switch (`${mod}.${attr}`) {
      case "math.radians": return js(`${par(a, P.mul)} * Math.PI / 180`, P.mul, "num");
      case "math.degrees": return js(`${par(a, P.mul)} * 180 / Math.PI`, P.mul, "num");
      case "math.fabs": return call(`Math.abs(${all})`);
      case "math.log": return b ? js(`Math.log(${a.s}) / Math.log(${b.s})`, P.mul, "num") : call(`Math.log(${a.s})`);
      case "random.random": return call("Math.random()");
      case "random.randint": return a.s === "1" ? js(`1 + Math.floor(Math.random() * ${par(b, P.pow)})`, P.add, "int") : js(span(a, b), P.add, "int");
      case "random.randrange": return b ? js(`${par(a, P.add)} + Math.floor(Math.random() * (${par(b, P.add)} - ${par(a, P.mul)}))`, P.add, "int") : call(`Math.floor(Math.random() * ${par(a, P.pow)})`, "int");
      case "random.uniform": return js(`${par(a, P.add)} + Math.random() * (${par(b, P.add)} - ${par(a, P.mul)})`, P.add, "num");
      case "random.choice": return call(`${par(a, P.call)}[Math.floor(Math.random() * ${par(a, P.call)}.length)]`, null);
      case "random.shuffle": return call(`${par(a, P.call)}.sort(() => Math.random() - 0.5)`, "list");
      case "time.time": return js("Date.now() / 1000", P.mul, "num");
      case "time.sleep": return call(`wait(${a.s})`);
      case "time.strftime": {
        if (a?.text === "%H:%M:%S") return call('new Date().toLocaleTimeString("en-GB")', "str");
        if (a?.text === "%H:%M") return call('new Date().toLocaleTimeString("en-GB", {timeStyle: "short"})', "str");
        return cannot("time.strftime() with this format");
      }
      case "json.dumps": return call(`JSON.stringify(${a.s})`, "str");
      case "json.loads": return call(`JSON.parse(${a.s})`, null);
      default:
        if (mod === "math" && ["floor", "ceil", "sqrt", "sin", "cos", "tan", "asin", "acos", "atan", "atan2", "hypot", "exp", "log10", "log2", "trunc"].includes(attr)) return call(`Math.${attr}(${all})`, /floor|ceil|trunc/.test(attr) ? "int" : "num");
        return cannot(`${mod}.${attr}()`);
    }
  }
  method(e, attr) {
    if (e.module) return this.module(e.module, attr);
    const got = this.args(), { list, named } = got, [a, b] = list, o = par(e, P.call), all = this.join(list), call = (s, t = null) => js(s, P.call, t);
    const mine = e.python ? this.own.has(e.python) || this.local(e.python) : e.t !== null; // a value, not an object on the card or form
    const chars = (side) => {
      if (a?.text === undefined) cannot("strip() of characters that are worked out");
      const set = `[${a.text.replace(/[\\\]^/-]/g, "\\$&")}]+`;
      return `${o}.replace(/${side.map((x) => (x ? "^" + set : set + "$")).join("|")}/g, "")`;
    };
    switch (attr) {
      case "upper": return call(`${o}.toUpperCase()`, "str");
      case "lower": return call(`${o}.toLowerCase()`, "str");
      case "strip": return call(a ? chars([1, 0]) : `${o}.trim()`, "str");
      case "lstrip": return call(a ? chars([1]) : `${o}.trimStart()`, "str");
      case "rstrip": return call(a ? chars([0]) : `${o}.trimEnd()`, "str");
      case "capitalize": return e.p >= P.atom ? js(`${o}.charAt(0).toUpperCase() + ${o}.slice(1).toLowerCase()`, P.add, "str") : cannot("capitalize() here");
      case "title": return a ? null : call(`${o}.toLowerCase().replace(/\\b\\w/g, (c) => c.toUpperCase())`, "str");
      case "split": return b || named.maxsplit ? cannot("split() with a limit") : call(a ? `${o}.split(${a.s})` : `${o}.trim().split(/\\s+/)`, "list");
      case "splitlines": return call(`${o}.split("\\n")`, "list");
      case "join": return call(`${a.t === "list" && a.p >= P.call ? a.s : `[...${par(a, P.assign)}]`}.join(${e.s})`, "str");
      case "replace": return b ? call(`${o}.replaceAll(${all})`, "str") : call(`${o}.replace(${all})`);
      case "startswith": return a.items ? js(`[${this.join(a.items)}].some((x) => ${o}.startsWith(x))`, P.call, "bool") : call(`${o}.startsWith(${all})`, "bool");
      case "endswith": return call(`${o}.endsWith(${all})`, "bool");
      case "find": case "index": return call(`${o}.indexOf(${all})`, "int");
      case "rfind": return call(`${o}.lastIndexOf(${all})`, "int");
      case "count": return e.t === "list" ? call(`${o}.filter((x) => x === ${a.s}).length`, "int") : js(`${o}.split(${a.s}).length - 1`, P.add, "int");
      case "isdigit": case "isnumeric": case "isdecimal": return call(`/^\\d+$/.test(${e.s})`, "bool");
      case "isalpha": return call(`/^\\p{L}+$/u.test(${e.s})`, "bool");
      case "isalnum": return call(`/^[\\p{L}\\d]+$/u.test(${e.s})`, "bool");
      case "isspace": return call(`/^\\s+$/.test(${e.s})`, "bool");
      case "isupper": return js(`${o} === ${o}.toUpperCase()`, P.eq, "bool");
      case "islower": return js(`${o} === ${o}.toLowerCase()`, P.eq, "bool");
      case "zfill": return call(`${o}.padStart(${a.s}, "0")`, "str");
      case "rjust": return call(`${o}.padStart(${all})`, "str");
      case "ljust": return call(`${o}.padEnd(${all})`, "str");
      case "format": return this.braces(e, list, named);
      case "append": return this.host.deck && !mine ? call(`${o}.append(${all})`) : call(`${o}.push(${all})`);
      case "extend": return call(`${o}.push(...${par(a, P.assign)})`);
      case "insert": return call(`${o}.splice(${a.s}, 0, ${par(b, P.assign)})`);
      case "remove": return call(`${o}.splice(${o}.indexOf(${a.s}), 1)`);
      case "pop": return call(!a ? `${o}.pop()` : a.s === "0" ? `${o}.shift()` : e.t === "dict" ? cannot("pop() from a dictionary") : `${o}.splice(${a.s}, 1)[0]`);
      case "sort": return call(`${o}.sort(${this.compareBy(named)})`);
      case "copy": return e.t === "dict" ? js(`{...${o}}`, P.atom, "dict") : js(`[...${o}]`, P.atom, "list");
      case "clear": {
        if (o.endsWith(".items") || (mine && e.t !== "dict" && e.t !== "set" && e.t)) return js(o.endsWith(".items") ? `${o} = []` : `${o}.length = 0`, P.assign);
        if (e.t === "dict") return cannot("clear() of a dictionary");
        return call(`${o}.clear()`);
      }
      case "keys": return call(`Object.keys(${e.s})`, "list");
      case "values": return call(`Object.values(${e.s})`, "list");
      case "items": return call(`Object.entries(${e.s})`, "list");
      case "get": return b ? js(`(${o}[${a.s}] ?? ${par(b, P.add)})`) : js(`(${o}[${a.s}] ?? null)`);
      case "setdefault": return js(`(${o}[${a.s}] ??= ${par(b, P.assign)})`);
      case "update": return call(`Object.assign(${e.s}, ${all || this.options(named)})`);
      case "add": case "discard": return call(`${o}.${attr === "add" ? "add" : "delete"}(${all})`);
      default: {
        const fn = this.host.attrs[attr] || attr;
        return call(`${o}.${fn}(${this.place(attr, got, this.host.positional["." + attr])})`);
      }
    }
  }
  braces(e, list, named) {
    if (e.text === undefined) cannot("format() of text that is worked out");
    let k = 0;
    const s = e.text.split(/(\{\{|\}\}|\{[^{}]*\})/).map((x, i) => {
      if (!(i % 2)) return inTemplate(x);
      if (x === "{{" || x === "}}") return x[0];
      const [, which, spec] = /^\{(\w*)(?::(.*))?\}$/.exec(x) || cannot("this format()");
      const v = (which === "" ? list[k++] : /^\d+$/.test(which) ? list[+which] : named[which]) || cannot("this format()");
      return hole(spec ? formatted(v, spec) : v.s);
    }).join("");
    return js("`" + s + "`", P.atom, "str");
  }

  // ---- literals, brackets
  atom() {
    const { t } = this;
    if (t.type === "num") {
      this.i++;
      return js(t.text.replace(/^\./, "0.").replace(/\.$/, ""), P.unary, /^\d+$/.test(t.text) ? "int" : "num");
    }
    if (t.type === "str") return this.string();
    if (t.type === "name") {
      this.i++;
      const word = { True: "true", False: "false", None: "null" }[t.text];
      if (word) return js(word, P.atom, word === "null" ? null : "bool");
      if (["math", "random", "time", "json"].includes(t.text) && !this.local(t.text) && this.is(".")) return js(t.text, P.atom, null, { module: t.text });
      return js(this.name(t.text), P.atom, this.types.get(t.text) || (t.text === "store" ? "dict" : null), { python: t.text });
    }
    if (this.take("(")) {
      if (this.take(")")) return js("[]", P.atom, "list", { items: [] });
      const e = this.expr();
      if (this.is("for")) {
        const s = this.comprehension(e);
        this.need(")");
        return js(s, P.call, "list");
      }
      if (this.take(")")) return js(`(${e.s})`, P.atom, e.t, { items: e.items, text: e.text, minus: e.minus });
      const items = [e];
      while (this.take(",") && !this.is(")")) items.push(this.expr());
      this.need(")");
      return js(`[${this.join(items)}]`, P.atom, "list", { items, fresh: true });
    }
    if (this.take("[")) {
      const items = [];
      while (!this.take("]")) {
        items.push(this.take("*") ? js(`...${par(this.expr(), P.assign)}`, P.assign) : this.expr());
        if (this.is("for")) {
          const s = this.comprehension(items[0]), maps = this.maps;
          this.need("]");
          return js(s, P.call, "list", { fresh: true, maps });
        }
        if (!this.is("]")) this.need(",");
      }
      return js(`[${this.join(items)}]`, P.atom, "list", { fresh: true, one: items.length === 1 ? items[0].s : null });
    }
    if (this.take("{")) {
      const out = [];
      let dict = true;
      while (!this.take("}")) {
        if (this.take("**")) out.push(`...${this.or().s}`);
        else {
          const k = this.expr();
          if (this.take(":")) {
            const v = this.expr();
            if (this.is("for")) {
              const s = this.comprehension(js(`[${k.s}, ${par(v, P.assign)}]`));
              this.need("}");
              return js(`Object.fromEntries(${s})`, P.call, "dict");
            }
            out.push(`${/^"(\\.|[^"])*"$|^\d+$/.test(k.s) ? k.s : `[${k.s}]`}: ${par(v, P.assign)}`);
          } else {
            dict = false;
            if (this.is("for")) {
              const s = this.comprehension(k);
              this.need("}");
              return js(`new Set(${s})`, P.call, "set");
            }
            out.push(par(k, P.assign));
          }
        }
        if (!this.is("}")) this.need(",");
      }
      return dict ? js(`{${out.join(", ")}}`, P.atom, "dict") : js(`new Set([${out.join(", ")}])`, P.call, "set");
    }
    return cannot(t.text ? `“${t.text}” was not expected here` : "the line stops too soon");
  }
  string() {
    let plain = "", s = "", f = false;
    while (this.t.type === "str") {
      const { t } = this;
      if (t.bytes) cannot("a string of bytes");
      this.i++;
      if (!t.f) {
        const u = unescape(t);
        plain += u;
        s += inTemplate(u);
        continue;
      }
      f = true;
      for (const x of t.text.split(/(\{\{|\}\}|\{(?:[^{}'"]|"[^"]*"|'[^']*'|\{[^{}]*\})*\})/)) {
        if (x === "{{" || x === "}}") s += x[0];
        else if (x[0] !== "{") s += inTemplate(unescape({ ...t, text: x }));
        else {
          const m = /^\{([\s\S]*?)(![rsa])?(?::([^:'"]*))?\}$/.exec(x) || cannot("this f-string"), { k, i } = this;
          this.k = tokens(m[1].trim());
          this.i = 0;
          const e = this.expr(), whole = this.t.type === "newline";
          Object.assign(this, { k, i });
          if (!whole) cannot("this f-string");
          s += hole(m[3] ? formatted(e, m[3]) : m[2] === "!r" ? `JSON.stringify(${e.s})` : e.s);
        }
      }
    }
    if (f) return js("`" + s + "`", P.atom, "str");
    if (this.keys && KEYS[plain]) plain = KEYS[plain];
    return js(quote(plain), P.atom, "str", { text: plain });
  }
  // "... for x in xs if c": gives a list.  `what` was already read, before its
  // names were known; that only matters for their types.
  comprehension(what) {
    this.need("for");
    const names = this.targets();
    this.need("in");
    let from = this.or();
    if (from.t === "dict") from = js(`Object.keys(${from.s})`, P.call, "list", { fresh: true });
    let s = from.fresh || /^(Object|Array)\./.test(from.s) || (from.t === "list" && from.p >= P.call) ? from.s : `[...${par(from, P.assign)}]`;
    const head = names.length === 1 ? names[0] : `[${names.join(", ")}]`;
    while (this.take("if")) s += `.filter((${head}) => ${this.or().s})`;
    if (this.is("for")) return `${s}.flatMap((${head}) => ${this.comprehension(what)})`;
    this.maps = { from: s, names: head, what: what.s };
    return what.s === head ? s : `${s}.map((${head}) => ${what.s.startsWith("{") ? `(${what.s})` : what.s})`;
  }
  targets() {
    const out = [], paren = this.take("(");
    do {
      if (this.t.type !== "name") cannot("a nested pattern");
      out.push(this.plain(this.t.text));
      this.i++;
    } while (this.take(",") && !this.is("in"));
    if (paren) this.need(")");
    return out;
  }

  // ==========================================================================
  // Statements
  // ==========================================================================
  get scope() {
    return this.scopes.at(-1);
  }
  // How to write the first (or a later) assignment to a name.
  declare(name, direct) {
    const s = this.scope;
    if (s.globals.has(name)) {
      if (!this.scopes[0].declared.has(name)) this.scopes[0].hoist.add(name);
      return "";
    }
    if (s.declared.has(name)) return "";
    if (!direct || s.hoist.has(name)) {
      s.hoist.add(name);
      return "";
    }
    s.declared.add(name);
    return "let ";
  }
  // Skip a whole statement (with its block) that can't be translated.
  skip(from) {
    let depth = 0;
    const first = this.k[from].line;
    this.i = from;
    for (; this.t.type !== "end"; this.i++) {
      if (this.t.type === "indent") depth++;
      if (this.t.type === "dedent" && !--depth) {
        this.i++;
        break;
      }
      if (this.t.type === "newline" && !depth && this.#next() !== "indent") {
        this.i++;
        break;
      }
      if (depth < 0) break;
    }
    const last = Math.max(first, this.k[this.i - 1].type === "newline" ? this.k[this.i - 1].line : this.t.line - 1);
    return this.lines.slice(first - 1, last).map((l) => `// ${l.trimEnd()}`);
  }
  #next() {
    let j = this.i + 1;
    while (["comment", "blank"].includes(this.k[j]?.type)) j++;
    return this.k[j]?.type;
  }
  program() {
    const out = this.statements(() => this.t.type === "end"), hoist = [...this.scopes[0].hoist].filter((n) => !this.scopes[0].declared.has(n));
    if (hoist.length) out.unshift(`let ${hoist.join(", ")}`, "");
    return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
  }
  statements(done, direct = true) {
    const out = [];
    while (!done()) {
      const { t } = this, from = this.i;
      if (t.type === "blank") {
        this.i++;
        out.push("");
      } else if (t.type === "comment") {
        this.i++;
        out.push("//" + t.text.slice(1));
      } else {
        try {
          out.push(...this.statement(direct));
        } catch (e) {
          if (!(e instanceof Cannot)) throw e;
          this.note(`not translated: ${e.message}`, t.line);
          out.push(...this.skip(from));
        }
      }
    }
    return out;
  }
  block(direct = false) {
    this.need(":");
    let tail = "";
    if (this.t.type === "trailing") tail = " //" + this.t.text.slice(1), this.i++;
    if (this.t.type !== "newline") return Object.assign(this.simple(direct).map((l) => "  " + l), { tail });
    this.i++;
    const before = [];
    while (["comment", "blank"].includes(this.t.type)) {
      if (this.t.type === "comment") before.push("//" + this.t.text.slice(1));
      this.i++;
    }
    if (this.t.type !== "indent") cannot("a block is missing");
    this.i++;
    const body = this.statements(() => this.t.type === "dedent", direct);
    this.i++;
    // blank lines and comments after the block belong to what follows it
    const after = [];
    while (body.length && body.at(-1) === "") after.push(body.pop());
    this.after = after;
    return Object.assign([...before, ...body].map((l) => (l ? "  " + l : l)), { tail });
  }
  braced(head, body) {
    const after = this.after || [];
    this.after = [];
    return [`${head} {${body.tail || ""}`, ...body, "}", ...after];
  }
  statement(direct) {
    this.after = [];
    const { t } = this;
    if (t.type === "word") {
      switch (t.text) {
        case "def": return this.def(direct);
        case "if": return this.if();
        case "while": {
          this.i++;
          const c = this.truth(this.expr()), out = this.braced(`while (${c.s})`, this.block());
          if (this.is("else")) cannot("else after a loop");
          return out;
        }
        case "for": return this.for();
        case "try": return this.try();
        case "class": case "with": case "async": return cannot(`“${t.text}”`);
        default:
      }
    }
    if (this.is("@")) cannot("a decorator");
    return this.simple(direct);
  }
  // One line of statements, separated by semicolons.
  simple(direct) {
    const out = [];
    do {
      if (this.t.type === "newline") break;
      out.push(...this.small(direct));
    } while (this.take(";"));
    if (this.t.type === "trailing") {
      const c = " //" + this.t.text.slice(1);
      out.length ? (out[out.length - 1] += c) : out.push(c.trim());
      this.i++;
    }
    if (this.t.type !== "newline") cannot(`“${this.t.text}” was not expected`);
    this.i++;
    return out;
  }
  small(direct) {
    const { t } = this, word = t.type === "word" && t.text;
    if (word) this.i++;
    switch (word) {
      case "pass": return [];
      case "break": case "continue": return [word];
      case "return": return [this.t.type === "newline" || this.t.type === "trailing" || this.is(";") ? "return" : `return ${this.list().s}`];
      case "global": case "nonlocal":
        do {
          if (word === "global") this.scope.globals.add(this.t.text);
          else this.scope.declared.add(this.t.text);
          this.i++;
        } while (this.take(","));
        return [];
      case "import": case "from": {
        const from = this.t.text;
        while (this.t.type !== "newline" && this.t.type !== "trailing") this.i++;
        if (word === "import" && ["math", "random", "time", "json"].includes(from)) return [];
        return cannot(`the module ${from}`);
      }
      case "raise": {
        if (this.t.type === "newline") return ["throw error"];
        this.i++;
        const got = this.is("(") ? this.args().list[0] : null;
        return [`throw new Error(${got ? got.s : quote(this.k[this.i - 1].text)})`];
      }
      case "del": {
        const e = this.postfix();
        const m = /^(.*)\[(.*)\]$/s.exec(e.s);
        if (!m) cannot("del of a variable");
        return [/^\d+$|^[ij]$|index/.test(m[2]) || m[1].endsWith(".items") ? `${m[1]}.splice(${m[2]}, 1)` : `delete ${e.s}`];
      }
      case "assert": {
        const c = this.expr(), why = this.take(",") ? this.expr().s : '"It should not be so."';
        return [`if (!${par(c, P.unary)}) throw new Error(${why})`];
      }
      case false: break;
      default:
        if (word === "lambda" || word === "not") this.i--;
        else cannot(`“${word}”`);
    }
    if (t.type === "str" && ["newline", "trailing"].includes(this.k[this.i + 1].type)) { // a docstring
      this.i++;
      return t.text.trim().split("\n").map((l) => `// ${l.trim()}`);
    }
    return this.assignment(direct);
  }
  list() { // a, b, c
    const e = this.expr();
    if (!this.is(",")) return e;
    const items = [e];
    while (this.take(",") && this.t.type !== "newline" && !this.is("=")) items.push(this.expr());
    return js(`[${this.join(items)}]`, P.atom, "list", { items, fresh: true });
  }
  assignment(direct) {
    const chain = [this.list()], aug = ["+=", "-=", "*=", "/=", "//=", "%=", "**=", "|=", "&=", "^="].find((o) => this.take(o));
    if (aug) {
      const to = chain[0], place = to.place || to.s, by = this.list();
      if (to.python) this.declare(to.s, false), this.scope.hoist.delete(this.scope.globals.has(to.python) || !this.scope.declared.has(to.s) ? to.s : "");
      if (aug === "//=") return [`${place} = Math.floor(${place} / ${par(by, P.pow)})`];
      if (aug === "+=" && (to.t === "list" || by.t === "list")) return [`${place}.push(...${by.s})`];
      return by.s === "1" && (aug === "+=" || aug === "-=") && to.python ? [`${place}${aug[0].repeat(2)}`] : [`${place} ${aug} ${by.s}`];
    }
    if (this.take(":")) { // x: int = 5
      this.expr();
      if (!this.is("=")) return [];
    }
    while (this.take("=")) chain.push(this.list());
    const value = chain.pop();
    if (!chain.length) return [value.s];
    const one = chain[0];
    if (chain.length === 1 && one.items) {
      const names = one.items.map((x) => x.python && x.s), fresh = names.every((n) => n && direct && !this.scope.declared.has(n) && !this.scope.hoist.has(n) && !this.scope.globals.has(n));
      if (fresh) names.forEach((n) => this.scope.declared.add(n));
      else names.forEach((n) => n && this.declare(n, false));
      return [`${fresh ? "let " : ";"}[${one.items.map((x) => x.place || x.s).join(", ")}] = ${value.s}`];
    }
    let head = "";
    for (const x of chain) {
      if (!x.python) continue;
      this.types.set(x.python, value.t);
      head = this.declare(x.s, direct && chain.length === 1) || head;
    }
    return [`${head}${chain.map((x) => x.place || x.s).join(" = ")} = ${value.s}`];
  }
  def(direct) {
    this.i++;
    const python = this.t.text, name = this.scope.top ? this.host.handlers[python] || this.name(python) : this.plain(python);
    this.i++;
    this.need("(");
    const params = [], declared = new Set();
    while (!this.take(")")) {
      const rest = this.take("*") ? "..." : "";
      if (this.is("**")) cannot("** in a function");
      const p = this.plain(this.t.text);
      this.i++;
      if (this.take(":")) this.expr();
      params.push(rest + p + (this.take("=") ? ` = ${this.expr().s}` : ""));
      declared.add(p);
      this.types.delete(p);
      this.take(",");
    }
    if (this.take("->")) this.expr();
    if (!this.scope.top) this.scope.declared.add(name);
    this.scopes.push({ declared, hoist: new Set(), globals: new Set() });
    const keys = this.keys;
    this.keys = /key_(down|up)$/.test(python);
    const body = this.block(true), scope = this.scopes.pop();
    this.keys = keys;
    const hoist = [...scope.hoist].filter((n) => !scope.declared.has(n));
    if (hoist.length) body.unshift(`  let ${hoist.join(", ")}`);
    return this.braced(`function ${name}(${params.join(", ")})`, body);
  }
  if() {
    let out = [], word = "if";
    for (;;) {
      this.i++;
      const head = word === "else" ? "" : `(${this.truth(this.expr()).s})`, body = this.block(), last = out.length;
      const lines = this.braced(`${word === "elif" ? "else if" : word}${head && " " + head}`, body);
      if (last) {
        while (out.at(-1) === "") out.pop();
        out.pop();
        lines[0] = "} " + lines[0];
      }
      out = [...out, ...lines];
      const next = ["elif", "else"].find((w) => this.is(w));
      if (word === "else" || !next) break;
      word = next;
    }
    // if (x) { one short line } -> if (x) one short line
    if (out.length === 3 && out[2] === "}" && out[0].endsWith(" {") && !/^\s*(\/\/|let |if|for|while|;)/.test(out[1]) && out[0].length + out[1].length < 84) return [out[0].slice(0, -1) + out[1].trim()];
    return out;
  }
  for() {
    const start = this.i++;
    const names = this.targets();
    this.need("in");
    // used again after the loop?  Then it can't be the loop's own.
    let end = this.i, depth = 0;
    for (; this.k[end].type !== "end"; end++) {
      if (this.k[end].type === "indent") depth++;
      if (this.k[end].type === "dedent" && --depth <= 0) break;
      if (this.k[end].type === "newline" && !depth && this.k.slice(end + 1).find((x) => !["comment", "blank"].includes(x.type))?.type !== "indent") break;
    }
    const s = this.scope, outer = names.some((n) => s.globals.has(n) || s.declared.has(n) || (!s.top && this.#later(n, end)));
    if (outer) names.forEach((n) => this.declare(n, false));
    const saved = new Set(s.declared), own = (kind) => {
      if (outer) return "";
      names.forEach((n) => s.declared.add(n));
      return kind;
    };
    let head;
    const isRange = this.is("range", "name") && this.k[this.i + 1].text === "(" && !this.own.has("range");
    if (isRange && names.length === 1) {
      this.i++;
      const { list } = this.args(), [from, to, step] = list.length === 1 ? [js("0"), list[0]] : list, n = names[0], by = step ? step.s : "1", down = by.startsWith("-");
      if (step && !/^-?[\d.]+$/.test(by)) cannot("range() with a step that is worked out");
      if (this.is(",")) cannot("this loop");
      if (outer && !s.top && this.#later(n, end)) this.note(`after this loop ${n} is one step further on than it was in Python`);
      head = `for (${own("let ")}${n} = ${from.s}; ${n} ${down ? ">" : "<"} ${par(to, P.shift)}; ${by === "1" ? `${n}++` : by === "-1" ? `${n}--` : down ? `${n} -= ${by.slice(1)}` : `${n} += ${by}`})`;
    } else {
      const e = this.list(), target = names.length === 1 ? names[0] : `[${names.join(", ")}]`;
      head = `for (${own("const ")}${target} of ${e.t === "dict" ? `Object.keys(${e.s})` : e.s})`;
      if (names.some((n) => this.#assigned(n, start, end))) head = head.replace("(const ", "(let ");
    }
    const body = this.block();
    s.declared = new Set([...saved, ...[...s.declared].filter((n) => !names.includes(n))]);
    if (this.is("else")) cannot("else after a loop");
    return this.braced(head, body);
  }
  #later(name, end) {
    for (let j = end + 1, depth = 0; j < this.k.length; j++) {
      const t = this.k[j];
      if (t.type === "indent") depth++;
      if (t.type === "dedent" && --depth < 0 && this.k[j + 1].text === "def") return false;
      if (t.type === "word" && t.text === "def") return false;
      if (t.type === "name" && t.text === name) return !(this.k[j - 1].text === "for" || this.k[j - 1].text === ",");
    }
    return false;
  }
  #assigned(name, from, to) {
    for (let j = from + 2; j < to; j++) if (this.k[j].type === "name" && this.k[j].text === name && this.k[j - 1].type !== "op" && this.k[j + 1].type === "op" && /^([-+*/%]|\/\/|\*\*)?=$/.test(this.k[j + 1].text)) return true;
    return false;
  }
  try() {
    this.i++;
    const was = this.trying;
    this.trying = true;
    const body = this.block();
    this.trying = was;
    let out = this.braced("try", body), caught = false;
    const more = (head) => {
      const lines = this.braced(head, this.block());
      while (out.at(-1) === "") out.pop();
      out.pop();
      lines[0] = "} " + lines[0];
      out = [...out, ...lines];
    };
    while (this.is("except")) {
      if (caught) cannot("more than one “except”");
      caught = true;
      this.i++;
      let name = "error";
      if (!this.is(":")) {
        this.expr();
        if (this.take("as")) {
          name = this.plain(this.t.text);
          this.i++;
        }
      }
      more(`catch (${name})`);
    }
    if (this.is("else")) cannot("else after “try”");
    if (this.take("finally")) more("finally");
    else if (!caught) cannot("try without except");
    return out;
  }
}

// Translate one script; gives [code, [[line, note], ...]].
function translate(src, host) {
  try {
    const t = new Translator(src, host), code = t.program();
    return [src.trim() ? code : src, [...new Map(t.notes.map((n) => [n.join(), n])).values()].sort((a, b) => a[0] - b[0])];
  } catch (e) {
    if (!(e instanceof Cannot)) throw e;
    return [src.split("\n").map((l) => `// ${l}`).join("\n"), [[1, `${e.message}, so none of it was translated`]]];
  }
}
const said = ([line, why], where) => `${where}, line ${line} of the Python: ${why}`;

// ==========================================================================
// Builder
// ==========================================================================
const COLOURED = { line: ["x1", "y1", "x2", "y2", "color", "width"], rect: ["x1", "y1", "x2", "y2", "color", "fill", "width"], oval: ["x1", "y1", "x2", "y2", "color", "fill", "width"], circle: ["x", "y", "r", "color", "fill", "width"],
  polygon: ["points", "color", "fill", "width"], write: ["x", "y", "text", "color", "size", "bold", "anchor"], pset: ["x", "y", "color"], move: ["left", "top", "width", "height"] };
const BUILDER = {
  event: true, names: {}, attrs: {}, handlers: {}, options: { msgbox: ["title", "buttons", "icon", "default"], inputbox: ["title", "default"] },
  positional: Object.fromEntries(Object.entries(COLOURED).map(([k, v]) => ["." + k, v])),
};
const TAG = "# retroui-builder: ", LINES = "RetroUI Builder keeps what is between these lines ----";

// A program saved by the Python Builder -> {data for a Project, notes}
export function importBuilder(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n"), tagged = lines.findLast((l) => l.startsWith(TAG));
  if (!tagged) throw new Error("This script wasn't made with RetroUI Builder.");
  let st;
  try {
    st = JSON.parse(tagged.slice(TAG.length));
  } catch {
    throw new Error("The Builder data at the end of the script is damaged.");
  }
  const notes = [], forms = st.forms || [st];
  const data = { desktop: false, current: 0, forms: forms.map((ent, i) => {
    const name = ent.form?.name || "Form1", from = lines.indexOf(i ? `# ---- your code for ${name}: ${LINES}` : `# ---- your code: ${LINES}`), to = lines.indexOf(i ? `# ---- end of your code for ${name} ----` : "# ---- end of your code ----");
    const [code, some] = from >= 0 && to > from ? translate(lines.slice(from + 1, to).join("\n").replace(/^\n+|\n+$/g, "") + "\n", BUILDER) : ["", [[1, "the code between the marked lines was not found"]]];
    notes.push(...some.map((n) => said(n, i ? name : "Form")));
    const form = { ...ent.form, icon: "" };
    const controls = (ent.controls || []).map((c) => ({ ...c, picture: c.picture ? Deck.pictureUrl(c.picture) : "" }));
    return { form, controls, code };
  }) };
  if (forms.some((f) => f.form?.icon)) notes.push("The program's icon is a file on the other computer: choose it again in the form's properties.");
  return { data, notes: [`Translated from Python.${notes.length ? "  These places need looking at:" : ""}`, ...notes].join("\n") };
}

// ==========================================================================
// MagicDeck
// ==========================================================================
const snake = (s) => s.replace(/[A-Z]/g, (c) => "_" + c.toLowerCase());
const table = (list) => Object.fromEntries(list.filter((s) => snake(s) !== s).map((s) => [snake(s), s]));
const DECK = {
  deck: true,
  names: table(Deck.API),
  attrs: table(["moveTo", "clearPaint", "styleRange", "toFront", "toBack", "showName", "iconPos", "lineWidth"]),
  handlers: { ...table(Object.values(Deck.HANDLERS).flat()), new_card: "onNewCard", delete_card: "onDeleteCard" },
  options: {},
  positional: { ask: ["prompt", "default"], new_card: ["name"], effect: ["name", "speed"], ".move": ["dx", "dy"], ".move_to": ["x", "y"], ".append": ["text"] },
};
// Give a stack JavaScript scripts for its Python ones; gives the notes.
export function translateStack(stack) {
  const notes = [];
  for (const o of stack.owners()) {
    if (!o.script.trim()) continue;
    const [code, some] = translate(o.script, DECK), kind = o === stack ? "stack" : o instanceof Deck.Part ? o.kind : o instanceof Deck.Card ? "card" : "background";
    o.script = code;
    notes.push(...some.map((n) => said(n, `The script of ${kind}${o.name ? ` “${o.name}”` : ""}`)));
  }
  stack.python = false;
  return notes;
}
export const translateFor = (src, deck) => translate(src, deck ? DECK : BUILDER);
