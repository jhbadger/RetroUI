// Oberon source to a tree.  The language is that of the C obc (jhbadger/oberon-transpiler):
// Oberon-07, with LOOP, WITH, open arrays anywhere, and RETURN wherever it is wanted.

export class Trouble extends Error {
  constructor(message, file, line, col) {
    super(message);
    Object.assign(this, { file, line, col });
  }
}

const WORDS = new Set("ARRAY BEGIN BY CASE CONST DIV DO ELSE ELSIF END FALSE FOR IF IMPORT EXIT IN IS LOOP MOD MODULE NIL OF OR POINTER PROCEDURE RECORD REPEAT RETURN THEN TO TRUE TYPE UNTIL VAR WHILE WITH".split(" "));

// Tokens: {k: "id", "int", "real", "str", "char", "end", or the word or sign itself; v: its value; line, col}
export function scan(src, file) {
  const out = [];
  let i = 0, line = 1, start = 0;
  const bad = (what, at = i) => {
    throw new Trouble(what, file, line, at - start + 1);
  };
  while (i < src.length) {
    const c = src[i];
    if (c === "\n") {
      line++;
      start = ++i;
      continue;
    }
    if (/\s|\ufeff/.test(c)) {
      i++;
      continue;
    }
    if (c === "(" && src[i + 1] === "*") {
      const [l, at] = [line, i];
      let depth = 1;
      for (i += 2; depth; ) {
        if (i >= src.length) throw new Trouble("this comment is never closed", file, l, at - src.lastIndexOf("\n", at));
        if (src[i] === "(" && src[i + 1] === "*") [depth, i] = [depth + 1, i + 2];
        else if (src[i] === "*" && src[i + 1] === ")") [depth, i] = [depth - 1, i + 2];
        else {
          if (src[i] === "\n") {
            line++;
            start = i + 1;
          }
          i++;
        }
      }
      continue;
    }
    const t = { k: c, v: null, line, col: i - start + 1 };
    out.push(t);
    let m;
    const rest = (rx) => {
      rx.lastIndex = i;
      m = rx.exec(src);
      if (m) i += m[0].length;
      return m;
    };
    if (rest(/[A-Za-z_]\w*/y)) [t.k, t.v] = [WORDS.has(m[0]) ? m[0] : "id", m[0]];
    else if (rest(/([0-9][0-9A-F]*)([HX])/y)) [t.k, t.v] = [m[2] === "H" ? "int" : "char", whole(BigInt("0x" + m[1]))];
    else if (rest(/\d+\.(?!\.)\d*([ED][+-]?\d+)?/y)) [t.k, t.v] = ["real", Number(m[0].replace("D", "E"))];
    else if (rest(/\d+/y)) {
      if (/[A-F]/.test(src[i] || "")) bad("a hexadecimal number ends in H, a character's code in X");
      [t.k, t.v] = ["int", whole(BigInt(m[0]))];
    } else if (c === '"' || c === "'") {
      const j = src.indexOf(c, i + 1);
      if (j < 0) bad("this string is never closed");
      [t.k, t.v] = ["str", src.slice(i + 1, j)];
      for (let n = src.indexOf("\n", i); n >= 0 && n < j; n = src.indexOf("\n", n + 1)) {
        line++;
        start = n + 1;
      }
      i = j + 1;
    } else if (rest(/:=|<=|>=|\.\./y)) t.k = m[0];
    else if ("+-*/&~=#<>()[]{}.,;:|^".includes(c)) i++;
    else bad(`“${c}” means nothing here`);
  }
  out.push({ k: "end", v: null, line, col: i - start + 1 });
  return out;
}
/** a whole number: a Number when that is exact, else a BigInt of 64 bits */
export function whole(big) {
  const n = BigInt.asIntN(64, big);
  return n >= -9007199254740991n && n <= 9007199254740991n ? Number(n) : n;
}

const NAMES = { id: "a name", end: "the end of the file", int: "a number", str: "a string" };
export function parse(src, file) {
  const toks = scan(src, file);
  let p = 0, t = toks[0];
  const next = () => (t = toks[++p]), shown = (x) => (x.k === "end" ? NAMES.end : `“${x.v ?? x.k}”`);
  const fail = (what, at = t) => {
    throw new Trouble(what, file, at.line, at.col);
  };
  const eat = (k) => {
    if (t.k !== k) fail(`${NAMES[k] || `“${k}”`} was expected, not ${shown(t)}`);
    const was = t;
    next();
    return was;
  };
  const has = (k) => t.k === k && (next(), true);
  const node = (k, at, more) => ({ k, line: at.line, col: at.col, ...more });

  const name = () => {
    const x = eat("id");
    return node("name", x, { name: x.v });
  };
  const nameDef = () => {
    const n = name();
    n.exported = has("*");
    return n;
  };
  const names = () => {
    const out = [nameDef()];
    while (has(",")) out.push(nameDef());
    return out;
  };
  const qualified = () => {
    const x = eat("id");
    return node("typename", x, has(".") ? { mod: x.v, name: eat("id").v } : { name: x.v });
  };
  function params() {
    const out = [];
    let ret = null;
    if (has("(")) {
      if (t.k !== ")") do {
        const byRef = has("VAR"), ns = names();
        eat(":");
        const type = typ();
        for (const n of ns) out.push({ ...n, byRef, type });
      } while (has(";"));
      eat(")");
      if (has(":")) ret = typ();
    }
    return { params: out, ret };
  }
  function typ() {
    const at = t;
    if (has("ARRAY")) {
      const dims = [];
      if (t.k !== "OF") do dims.push(expr()); while (has(","));
      eat("OF");
      const elem = typ();
      return (dims.length ? dims : [null]).reduceRight((e, len) => node("array", at, { len, elem: e }), elem);
    }
    if (has("RECORD")) {
      let base = null;
      const fields = [];
      if (has("(")) {
        base = qualified();
        eat(")");
      }
      while (t.k === "id" || t.k === ";") {
        if (has(";")) continue;
        const ns = names();
        eat(":");
        const type = typ();
        for (const n of ns) fields.push({ ...n, type });
        if (t.k !== "END") eat(";");
      }
      eat("END");
      return node("record", at, { base, fields });
    }
    if (has("POINTER")) {
      eat("TO");
      return node("pointer", at, { to: typ() });
    }
    if (has("PROCEDURE")) return node("proctype", at, params());
    return qualified();
  }

  function declarations() {
    const out = [];
    for (;;) {
      const at = t;
      if (has("CONST")) while (t.k === "id") {
        const n = nameDef();
        eat("=");
        out.push({ ...n, k: "const", value: expr() });
        eat(";");
      } else if (has("TYPE")) while (t.k === "id") {
        const n = nameDef();
        eat("=");
        out.push({ ...n, k: "type", type: typ() });
        eat(";");
      } else if (has("VAR")) while (t.k === "id") {
        const ns = names();
        eat(":");
        const type = typ();
        for (const n of ns) out.push({ ...n, k: "var", type });
        eat(";");
      } else if (has("PROCEDURE")) {
        const n = nameDef(), sig = params();
        eat(";");
        const decls = declarations(), body = has("BEGIN") ? statements() : [];
        eat("END");
        if (t.k === "id" && t.v !== n.name) fail(`END ${t.v} does not match PROCEDURE ${n.name}`);
        has("id");
        eat(";");
        out.push({ ...n, k: "proc", line: at.line, col: at.col, ...sig, decls, body });
      } else return out;
    }
  }

  // ---- expressions
  function selectors(n) { // . [ ^ and, after a type guard, more of them
    for (;;) {
      const at = t;
      if (has(".")) n = node("field", at, { of: n, name: eat("id").v });
      else if (has("[")) {
        do n = node("index", at, { of: n, at: expr() }); while (has(","));
        eat("]");
      } else if (has("^")) n = node("deref", at, { of: n });
      else return n;
    }
  }
  function args() {
    const out = [];
    eat("(");
    if (t.k !== ")") do out.push(expr()); while (has(","));
    eat(")");
    return out;
  }
  function designator() { // with any calls in it
    let n = selectors(name());
    while (t.k === "(") {
      n = node("call", n, { proc: n, args: args() });
      if (".[^".includes(t.k)) n = selectors(n);
    }
    return n;
  }
  function factor() {
    const at = t;
    switch (t.k) {
      case "int": case "real": case "str": case "char":
        next();
        return node(at.k, at, { v: at.v });
      case "NIL":
        next();
        return node("nil", at);
      case "TRUE": case "FALSE":
        next();
        return node("bool", at, { v: at.k === "TRUE" });
      case "~":
        next();
        return node("not", at, { a: factor() });
      case "(": {
        next();
        const e = expr();
        eat(")");
        return e;
      }
      case "{": {
        next();
        const parts = [];
        while (t.k !== "}") {
          const lo = expr();
          parts.push([lo, has("..") ? expr() : null]);
          if (!has(",")) break;
        }
        eat("}");
        return node("set", at, { parts });
      }
      case "id": return designator();
    }
    return fail(`${shown(t)} cannot be part of an expression`);
  }
  const chain = (inner, ops) => () => {
    let a = inner();
    while (ops.includes(t.k)) {
      const at = t;
      next();
      a = node("op", at, { op: at.k, a, b: inner() });
    }
    return a;
  };
  const term = chain(factor, ["*", "/", "DIV", "MOD", "&"]);
  function sum() {
    const at = t, minus = has("-");
    if (!minus) has("+");
    let a = term();
    if (minus) a = node("neg", at, { a });
    while (["+", "-", "OR"].includes(t.k)) {
      const o = t;
      next();
      a = node("op", o, { op: o.k, a, b: term() });
    }
    return a;
  }
  function expr() {
    const a = sum(), at = t;
    if (!["=", "#", "<", "<=", ">", ">=", "IN", "IS"].includes(t.k)) return a;
    next();
    return node("op", at, { op: at.k, a, b: sum() });
  }

  // ---- statements
  function statements() {
    const out = [];
    do {
      const s = statement();
      if (s) out.push(s);
    } while (has(";"));
    return out;
  }
  const branches = (word, k, at) => {
    const parts = [];
    do {
      const test = expr();
      eat(word);
      parts.push([test, statements()]);
    } while (has("ELSIF"));
    return node(k, at, { parts });
  };
  function statement() {
    const at = t;
    if (t.k === "id") {
      const d = designator();
      if (has(":=")) return node("assign", at, { to: d, value: expr() });
      if (t.k === "=") fail("“:=” is what sets a variable; “=” only compares");
      return d.k === "call" ? node("do", at, { call: d }) : node("do", at, { call: node("call", d, { proc: d, args: [] }) });
    }
    if (has("IF")) {
      const n = branches("THEN", "if", at);
      n.other = has("ELSE") ? statements() : null;
      eat("END");
      return n;
    }
    if (has("WHILE")) {
      const n = branches("DO", "while", at);
      eat("END");
      return n;
    }
    if (has("REPEAT")) {
      const body = statements();
      eat("UNTIL");
      return node("repeat", at, { body, test: expr() });
    }
    if (has("FOR")) {
      const v = name();
      eat(":=");
      const from = expr();
      eat("TO");
      const to = expr(), by = has("BY") ? expr() : null;
      eat("DO");
      const body = statements();
      eat("END");
      return node("for", at, { v, from, to, by, body });
    }
    if (has("LOOP")) {
      const body = statements();
      eat("END");
      return node("loop", at, { body });
    }
    if (has("EXIT")) return node("exit", at);
    if (has("CASE")) {
      const of = expr(), parts = [];
      eat("OF");
      do {
        if (["ELSE", "END", "|"].includes(t.k)) continue;
        const labels = [];
        do {
          const lo = expr();
          labels.push([lo, has("..") ? expr() : null]);
        } while (has(","));
        eat(":");
        parts.push([labels, statements()]);
      } while (has("|"));
      const other = has("ELSE") ? statements() : null;
      eat("END");
      return node("case", at, { of, parts, other });
    }
    if (has("WITH")) {
      const parts = [];
      do {
        const v = selectors(name());
        eat(":");
        const type = qualified();
        eat("DO");
        parts.push([v, type, statements()]);
      } while (has("|"));
      const other = has("ELSE") ? statements() : null;
      eat("END");
      return node("with", at, { parts, other });
    }
    if (has("RETURN")) return node("return", at, { value: [";", "END", "ELSE", "ELSIF", "UNTIL", "|", "end"].includes(t.k) ? null : expr() });
    return null;
  }

  // ---- the module
  const at = eat("MODULE"), title = eat("id").v, imports = [];
  eat(";");
  if (has("IMPORT")) {
    do {
      const n = name();
      imports.push({ ...n, real: has(":=") ? eat("id").v : n.name });
    } while (has(","));
    eat(";");
  }
  const decls = declarations(), body = has("BEGIN") ? statements() : [];
  eat("END");
  if (t.k === "id" && t.v !== title) fail(`END ${t.v} does not match MODULE ${title}`);
  has("id");
  eat(".");
  return { k: "module", line: at.line, col: at.col, name: title, file, imports, decls, body };
}

/** the headings of a library: a line for each, "Name(…): Type" as after PROCEDURE */
export function parseHeadings(text) {
  return parse(`MODULE x; ${text.replace(/^(\w+)([^\n]*)/gm, "PROCEDURE $1$2; END $1;")} END x.`, "library").decls;
}
