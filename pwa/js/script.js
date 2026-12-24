// Runs the JavaScript that people write inside Builder and MagicDeck.
//
// Scripts are written as if questions simply waited for their answer:
//     if (msgbox("Delete it?", {buttons: "yesno"}) === "Yes") ...
// so before running, the code is read with acorn and adjusted: functions that
// wait (or call one that waits) become async and are awaited, loops give the
// screen a turn so that they can always be stopped, and when debugging every
// statement checks for a breakpoint.  Line numbers stay as they were written.
import { parse } from "../vendor/acorn/acorn.js";

export const STANDARD = new Set(`undefined NaN Infinity eval Math JSON Date Array Object String Number Boolean RegExp Map Set
WeakMap WeakSet Promise Symbol BigInt Error TypeError RangeError SyntaxError ReferenceError parseInt parseFloat isNaN
isFinite Intl URL URLSearchParams encodeURIComponent decodeURIComponent encodeURI decodeURI structuredClone Uint8Array
Uint8ClampedArray Uint16Array Uint32Array Int8Array Int16Array Int32Array Float32Array Float64Array ArrayBuffer DataView
TextEncoder TextDecoder btoa atob crypto performance Reflect Proxy Function Blob Image Path2D fetch document window
globalThis arguments`.split(/\s+/));
const VISITS = new Set(["forEach", "map", "filter", "find", "findIndex", "some", "every", "flatMap"]);

export class Stopped extends Error {
  constructor() {
    super("The program was stopped.");
    this.name = "Stopped";
  }
}

export const options = { ecmaVersion: 2022, sourceType: "script", allowAwaitOutsideFunction: true, locations: true };

// The mistake in `code`, as {line, message}, or null.
export function checkSyntax(code) {
  try {
    parse(code, options);
    return null;
  } catch (e) {
    return { line: e.loc?.line || 1, message: e.message.replace(/\s*\(\d+:\d+\)$/, "") };
  }
}

const isFn = (n) => /^(Arrow)?Function/.test(n.type);
function kids(n) {
  const out = [];
  for (const k in n) {
    if (k === "loc") continue;
    const v = n[k];
    if (Array.isArray(v)) out.push(...v.filter((x) => x && x.type));
    else if (v && typeof v.type === "string") out.push(v);
  }
  return out;
}
function patternNames(p, out = []) {
  if (!p) return out;
  if (p.type === "Identifier") out.push(p.name);
  else if (p.type === "ObjectPattern") p.properties.forEach((x) => patternNames(x.value || x.argument, out));
  else if (p.type === "ArrayPattern") p.elements.forEach((x) => patternNames(x, out));
  else if (p.type === "AssignmentPattern") patternNames(p.left, out);
  else if (p.type === "RestElement") patternNames(p.argument, out);
  return out;
}

// The top-level functions of a script: [{name, line, args}]
export function functionsIn(code) {
  let tree;
  try {
    tree = parse(code, options);
  } catch {
    // unfinished code: look for the beginnings of functions instead
    return code.split("\n").flatMap((s, i) => {
      const m = s.match(/^(?:async\s+)?function\s+([\w$]+)\s*\(([^)]*)/);
      return m ? [{ name: m[1], line: i + 1, args: m[2] }] : [];
    });
  }
  return tree.body.filter((n) => n.type === "FunctionDeclaration").map((n) => ({
    name: n.id.name, line: n.loc.start.line, args: code.slice(n.params[0]?.start ?? 0, n.params.at(-1)?.end ?? 0), end: n.loc.end.line,
  }));
}

// Rewrite `code`.  waits: names of functions that wait; methods: names of
// methods that wait; debug: add the statement checks; trace: also note the
// variables at each statement, to show them when something goes wrong.
export function transform(code, { waits = new Set(), methods = new Set(), debug = false, trace = false, extra = [] } = {}) {
  const tree = parse(code, options);
  const fns = [], assigned = new Set(), byName = new Map(), methodFns = new Map();
  const calls = [], loops = [], values = new Set();
  const root = { node: tree, name: "", async: true, root: true, parent: null, names: [] };

  (function walk(n, fn, parent, key) {
    let me = fn;
    if (isFn(n)) {
      let name = n.id?.name || "", method = null;
      if (parent?.type === "VariableDeclarator" && parent.id.type === "Identifier") name = parent.id.name;
      if (parent?.type === "MethodDefinition" || (parent?.type === "Property" && parent.method)) method = parent;
      if ((parent?.type === "Property" || method) && !parent.computed) name = parent.key.name || String(parent.key.value);
      me = { node: n, name, method, parent: fn, async: n.async, names: n.params.flatMap((p) => patternNames(p)), plain: parent?.kind === "constructor" || parent?.kind === "get" || parent?.kind === "set" };
      fns.push(me);
      if (method || parent?.type === "Property" || parent?.type === "PropertyDefinition") {
        if (name) methodFns.set(name, [...(methodFns.get(name) || []), me]);
      } else if (name) byName.set(name, me);
      if (n.type === "FunctionDeclaration" && fn.root) me.top = true;
      if (parent?.type === "VariableDeclarator" && fn.root) me.top = true;
    }
    if (n.type === "CallExpression") calls.push({ node: n, fn, statement: parent?.type === "ExpressionStatement", parent });
    if (/^(For|While|DoWhile)/.test(n.type)) loops.push({ node: n, fn });
    if (n.type === "AssignmentExpression") patternNames(n.left).forEach((x) => assigned.add(x));
    if (n.type === "UpdateExpression" && n.argument.type === "Identifier") assigned.add(n.argument.name);
    if (n.type === "VariableDeclaration") n.declarations.forEach((d) => fn.names.push(...patternNames(d.id)));
    if (n.type === "FunctionDeclaration") fn.names.push(n.id.name);
    if (n.type === "ForInStatement" || n.type === "ForOfStatement") if (n.left.type !== "VariableDeclaration") patternNames(n.left).forEach((x) => assigned.add(x));
    if (n.type === "Identifier" && !(parent?.type === "CallExpression" && parent.callee === n) && !(parent?.type === "MemberExpression" && parent.property === n && !parent.computed) &&
      !(parent?.type === "Property" && parent.key === n && !parent.shorthand) && !(isFn(parent || {}) && parent.id === n) && !(parent?.type === "VariableDeclarator" && parent.id === n)) values.add(n.name);
    for (const c of kids(n)) walk(c, me, n);
  })(tree, root, null);

  // which functions wait
  const canWait = (f) => !f.plain && !f.node.generator;
  for (const f of fns) if (f.name && byName.get(f.name) === f && !values.has(f.name) && canWait(f) && (debug || loops.some((l) => l.fn === f))) f.async = true;
  const waiting = (c) => {
    const t = c.node.callee;
    if (t.type === "Identifier") {
      const own = byName.get(t.name);
      return own ? own.async : waits.has(t.name);
    }
    if (isFn(t)) return fns.find((f) => f.node === t).async;
    if (t.type === "MemberExpression" && !t.computed) {
      const name = t.property.name;
      if (methods.has(name) || methodFns.get(name)?.some((f) => f.async)) return true;
      if (VISITS.has(name)) return visits(c);
    }
    return false;
  };
  const visits = (c) => c.node.arguments.some((a) => (isFn(a) && fns.find((f) => f.node === a).async) || (a.type === "Identifier" && byName.get(a.name)?.async));
  for (let more = true; more;) {
    more = false;
    for (const c of calls) {
      c.waits = waiting(c);
      if (c.waits && !c.fn.async) {
        if (!canWait(c.fn)) continue;
        c.fn.async = more = true;
      }
    }
  }

  // The changes, as text to put in at a position.  At one place, closing text
  // goes first (innermost first), then opening text (outermost first).
  const edits = [];
  let n = 0;
  const open = (pos, text) => edits.push({ pos, text, kind: 1, n: n++ });
  const close = (pos, text, size) => edits.push({ pos, text, kind: 0, n: size });
  for (const f of fns) if (f.async && !f.node.async) {
    const k = f.method;
    open(k ? (k.computed ? code.lastIndexOf("[", k.key.start) : k.key.start) : f.node.start, "async ");
  }
  const size = (x) => x.end - x.start;
  for (const c of calls) {
    if (!c.waits || !c.fn.async) continue;
    const t = c.node, m = t.callee;
    const visit = m.type === "MemberExpression" && !m.computed && VISITS.has(m.property.name) && !methods.has(m.property.name) && visits(c);
    c.edit = () => {
      open(t.start, c.statement ? "await " : "(await ");
      if (visit) {
        open(t.start, "__each(");
        const at = m.object.end;
        edits.push({ pos: at, text: `,${JSON.stringify(m.property.name)},`, kind: 0, n: size(m.object) + 0.5, until: t.arguments[0].start });
      }
      if (!c.statement) close(t.end, ")", size(t) + 0.5);
    };
  }
  const blocky = new Set(["Program", "BlockStatement", "StaticBlock", "SwitchCase"]);
  // everything that opens, outermost first
  (function walk(node, fn, parent) {
    const f = isFn(node) ? fns.find((x) => x.node === node) : null, me = f || fn;
    if (node.type === "ExpressionStatement" && !node.directive) {
      const first = calls.find((c) => c.node.start === node.start && c.waits && c.fn.async && !c.statement);
      node.lead = first ? "void 0, " : "";
    }
    const isStatement = /Statement$|^VariableDeclaration$/.test(node.type) && !["BlockStatement", "EmptyStatement"].includes(node.type) && !node.directive &&
      !(parent && /^For/.test(parent.type) && parent.body !== node) && !isFn(parent || {});
    if (debug && isStatement && me.async) {
      const names = new Set();
      for (let g = me; g && !g.root; g = g.parent) g.names.forEach((x) => names.add(x));
      const line = node.loc.start.line;
      const labelled = parent?.type === "LabeledStatement";
      if (!labelled) {
        const bare = parent && !blocky.has(parent.type);
        const seen = `()=>({${[...names].map((x) => `${x}:()=>${x}`).join(",")}}),__s=>eval(__s)`;
        open(node.start, `${bare ? "{" : ""}if(__hit(${line}${trace ? "," + seen : ""}))await __stop(${line},${seen});`);
        if (bare) close(node.end, "}", size(node) + 0.7);
      }
    }
    if (node.lead) open(node.start, node.lead);
    const c = node.type === "CallExpression" && calls.find((x) => x.node === node);
    c?.edit?.();
    if (/^(For|While|DoWhile)/.test(node.type)) {
      const check = me.async ? "if(__busy())await __rest();" : "__check();", b = node.body;
      if (b.type === "BlockStatement") open(b.start + 1, check);
      else {
        open(b.start, "{" + check);
        close(b.end, "}", size(b) + 0.8);
      }
    }
    if (debug && f?.async && node.body.type === "BlockStatement") {
      open(node.body.start + 1, `const __f=__in(${JSON.stringify(f.name || "a function")});try{`);
      close(node.body.end - 1, `}${trace ? "catch(__e){throw await __oops(__e)}" : ""}finally{__out(__f)}`, 1e12);
    }
    for (const k of kids(node)) walk(k, me, node);
  })(tree, root, null);

  edits.sort((a, b) => a.pos - b.pos || a.kind - b.kind || a.n - b.n);
  let out = "", at = 0;
  for (const e of edits) {
    out += code.slice(at, Math.max(at, e.pos)) + e.text;
    at = Math.max(at, e.pos);
    if (e.until) {
      out += "\n".repeat(code.slice(at, e.until).split("\n").length - 1);
      at = e.until;
    }
  }
  out += code.slice(at);
  const tops = [...fns.filter((f) => f.top && f.name).map((f) => f.name)];
  return { code: out, functions: [...new Set(tops)], globals: root.names.filter((x) => !tops.includes(x)), assigned: new Set([...assigned, ...extra]) };
}

// How many lines the browser counts before the first line of a new function.
const AsyncFunction = (async () => {}).constructor;
let base = null;
const place = (err, tag) => {
  const m = String(err?.stack || "").match(new RegExp(tag.replace(/[.]/g, "\\.") + ":(\\d+)"));
  return m ? +m[1] : null;
};
function offset() {
  if (base === null) {
    try {
      new Function("a", "b", "throw new Error('x')\n//# sourceURL=retro-zero.js")();
    } catch (e) {
      base = (place(e, "retro-zero.js") ?? 3) - 1;
    }
  }
  return base;
}

let serial = 0;

// Runs scripts.  vars: the names a script can use (an object; its getters work
// too), look(name): more of them, found as they are asked for ({value} or null).
export class Runtime {
  constructor({ vars = {}, look = null, waits = [], methods = [], breakpoints = new Set(), debug = false, trace = false, step = false, onstop, ongo, onerror } = {}) {
    Object.assign(this, { vars, look, breakpoints, debug, trace, onstop, ongo, onerror });
    this.waits = waits.has ? waits : new Set(waits);
    this.methods = new Set(methods);
    this.mode = step ? "into" : "run";
    this.limit = 0;
    this.frames = [];
    this.stopped = false;
    this.paused = null;
    this.assigned = new Set();
    this.timers = new Set();
    this.rested = performance.now();
    this.scope = this.#scope(vars);
  }

  // The object that a script's free names are looked up in.
  #scope(vars) {
    return new Proxy(vars, {
      has: (t, k) => {
        if (typeof k === "symbol" || k.startsWith("__")) return false;
        if (k in t || this.assigned.has(k) || this.look?.(k)) return true;
        return !STANDARD.has(k) && k in globalThis;
      },
      get: (t, k) => {
        if (k === Symbol.unscopables) return undefined;
        if (k in t) return t[k];
        const found = this.look?.(k);
        if (found) return found.value;
        if (this.assigned.has(k)) return undefined;
        throw new ReferenceError(`${String(k)} is not defined`);
      },
      set: (t, k, v) => {
        t[k] = v;
        return true;
      },
    });
  }

  // Prepare and run a script; resolves to {functions: {name: fn}, eval}.
  // `id` says which script it is, when there are several: breakpoints may then
  // be an object with has(line, id), and onstop is told the id.
  async load(code, { vars = null, debug = this.debug, id = null } = {}) {
    const t = transform(code, { waits: this.waits, methods: this.methods, debug, trace: this.trace });
    for (const x of t.assigned) this.assigned.add(x);
    const tag = `retro-${++serial}.js`;
    const scope = vars ? this.#scope(vars) : this.scope;
    const names = (list) => `{${list.map((x) => `${x}:()=>${x}`).join(",")}}`;
    const body = `with(__scope){return await (async function(){const {hit:__hit,stop:__stop,busy:__busy,rest:__rest,check:__check,each:__each,enter:__in,leave:__out,oops:__oops}=__rt;${t.code}
;return {functions:${names(t.functions)},globals:${names(t.globals)},eval:__s=>eval(__s)}})()}\n//# sourceURL=${tag}`;
    const fn = new AsyncFunction("__scope", "__rt", body);
    let got;
    try {
      got = await fn(scope, this.kit(id));
    } catch (e) {
      this.#where(e, tag);
      throw e;
    }
    const functions = {};
    for (const [k, get] of Object.entries(got.functions)) {
      const f = get();
      if (typeof f === "function") functions[k] = this.#wrap(f, tag);
    }
    return { functions, tag, globals: got.globals, eval: (s) => this.evaluate(s, got.eval) };
  }

  // Find out which line of which script a mistake came from.
  locate(e) {
    const m = e?.scriptLine === undefined && String(e?.stack || "").match(/(retro-\d+\.js):\d+/);
    if (m) this.#where(e, m[1]);
  }
  #where(e, tag) {
    if (e instanceof Object && e.scriptLine === undefined && !(e instanceof Stopped)) {
      const at = place(e, tag);
      if (at) Object.defineProperty(e, "scriptLine", { value: at - offset(), configurable: true });
      Object.defineProperty(e, "scriptTag", { value: tag, configurable: true });
    }
  }
  #wrap(f, tag) {
    return (...args) => {
      try {
        const r = f(...args);
        return r instanceof Promise ? r.catch((e) => {
          this.#where(e, tag);
          throw e;
        }) : r;
      } catch (e) {
        this.#where(e, tag);
        throw e;
      }
    };
  }

  // Call a script's function from an event: mistakes go to onerror.
  call(fn, ...args) {
    if (this.stopped) return undefined;
    const oops = (e) => {
      this.locate(e);
      if (!(e instanceof Stopped) && !this.stopped) this.onerror?.(e, e?.scriptLine ?? null);
    };
    try {
      const r = fn(...args);
      return r instanceof Promise ? r.catch(oops) : r;
    } catch (e) {
      oops(e);
      return undefined;
    }
  }

  // Run a line typed by hand among the script's own names.
  async evaluate(text, run) {
    let tree = null;
    const parsed = (s) => {
      try {
        return (tree = parse(s, options));
      } catch {
        return null;
      }
    };
    let s = parsed(`(${text}\n)`) ? `(${text}\n)` : text;
    if (!tree) parsed(s);
    if (tree) {
      const t = transform(s, { waits: this.waits, methods: this.methods });
      for (const x of t.assigned) this.assigned.add(x);
      if (/\bawait\b/.test(t.code)) s = s === text ? `(async()=>{${t.code}\n})()` : `(async()=>${t.code})()`;
    }
    return run(s);
  }

  kit(id) {
    const rt = this;
    return {
      hit: (line, names, run) => rt.hit(line, id, names, run),
      stop: (line, names, run) => rt.pause(line, names, run),
      busy: () => {
        if (rt.stopped) throw new Stopped();
        return performance.now() - rt.rested > 24;
      },
      rest: async () => {
        await new Promise((done) => {
          const c = new MessageChannel();
          c.port1.onmessage = () => done();
          requestAnimationFrame ? setTimeout(() => c.port2.postMessage(0), 0) : c.port2.postMessage(0);
        });
        if (rt.stopped) throw new Stopped();
        rt.rested = performance.now();
      },
      check: () => {
        if (rt.stopped) throw new Stopped();
        const now = performance.now();
        if (now - (rt.checked || 0) > 1000) rt.began = now;
        rt.checked = now;
        if (now - rt.began > 8000) {
          rt.began = now;
          throw new Error("This loop never seems to end.");
        }
      },
      each: async (list, how, fn) => {
        const all = [...list], got = [];
        for (let i = 0; i < all.length; i++) {
          const r = await fn(all[i], i, list);
          if (how === "find" && r) return all[i];
          if (how === "findIndex" && r) return i;
          if (how === "some" && r) return true;
          if (how === "every" && !r) return false;
          if (how === "map") got.push(r);
          if (how === "flatMap") got.push(...[r].flat());
          if (how === "filter" && r) got.push(all[i]);
        }
        return { find: undefined, findIndex: -1, some: false, every: true, forEach: undefined }[how] ?? (["map", "filter", "flatMap"].includes(how) ? got : how === "findIndex" ? -1 : undefined);
      },
      enter: (name) => {
        if (rt.frames.length > 5000) throw new RangeError("Too many procedures are calling each other.");
        const f = { name, line: 0, id };
        rt.frames.push(f);
        return f;
      },
      leave: (f) => {
        const i = rt.frames.lastIndexOf(f);
        if (i >= 0) rt.frames.splice(i, 1);
      },
      // stop where a mistake happened, while its variables are still there
      oops: async (e) => {
        const f = rt.frames.at(-1);
        if (!rt.trace || e instanceof Stopped || rt.stopped || rt.failed === e || !f?.names) return e;
        rt.failed = e;
        await rt.pause(f.line, f.names, f.run, e);
        return e;
      },
    };
  }

  // ---- the debugger
  hit(line, id, names, run) {
    if (this.stopped) throw new Stopped();
    const f = this.frames.at(-1);
    if (f) f.line = line;
    if (f && names) Object.assign(f, { names, run });
    if (this.paused) return false;
    const n = this.frames.length;
    return this.breakpoints.has(line, id) || this.mode === "into" || (this.mode === "over" && n <= this.limit) || (this.mode === "out" && n < this.limit);
  }
  pause(line, names, run, error = null) {
    return new Promise((go, fail) => {
      const locals = [];
      for (const [k, get] of Object.entries(names())) {
        try {
          locals.push([k, get()]);
        } catch {
          // not there yet at this point of the code
        }
      }
      this.paused = { go, fail, run, line };
      const stack = this.frames.toReversed().map((f) => [f.name, f.line, f.id]);
      this.onstop?.({ line, id: this.frames.at(-1)?.id ?? null, name: this.frames.at(-1)?.name || "the start of the code", locals, stack, error });
    });
  }
  resume(mode = "run") {
    this.mode = mode;
    this.limit = this.frames.length;
    const p = this.paused;
    this.paused = null;
    this.rested = performance.now();
    if (p) {
      this.ongo?.();
      p.go();
    }
  }
  // Give up what is running now, but not the runtime.
  abandon() {
    const p = this.paused;
    this.paused = null;
    this.mode = "run";
    if (p) {
      this.ongo?.();
      p.fail(new Stopped());
    }
  }
  breakIn() {
    this.mode = "into";
  }

  stop() {
    if (this.stopped) return;
    this.stopped = true;
    for (const id of this.timers) clearTimeout(id);
    this.paused?.fail(new Stopped());
    this.paused = null;
  }

  // Timers for scripts, which end with the program.
  after(ms, fn, every = false) {
    const go = () => {
      if (!every) this.timers.delete(id);
      if (!this.stopped && !this.paused) this.call(fn);
    };
    const id = every ? setInterval(go, Math.max(4, ms)) : setTimeout(go, ms);
    this.timers.add(id);
    return id;
  }
  cancel(id) {
    clearTimeout(id);
    this.timers.delete(id);
  }
}

// A value as the Output, Debug and message windows show it.
export function show(v, depth = 0) {
  if (typeof v === "string") return depth ? JSON.stringify(v) : v;
  if (typeof v === "function") return `function ${v.name || ""}()`;
  if (v === null || typeof v !== "object") return typeof v === "bigint" ? v + "n" : String(v);
  if (v instanceof Error) return `${v.name}: ${v.message}`;
  if (v.describe) return v.describe;
  if (depth > 3) return Array.isArray(v) ? "[…]" : "{…}";
  if (Array.isArray(v)) return `[${v.slice(0, 100).map((x) => show(x, depth + 1)).join(", ")}${v.length > 100 ? ", …" : ""}]`;
  if (v instanceof Date) return v.toString();
  if (v instanceof Map) return `Map {${[...v].slice(0, 50).map(([a, b]) => `${show(a, depth + 1)}: ${show(b, depth + 1)}`).join(", ")}}`;
  if (v instanceof Set) return `Set {${[...v].slice(0, 50).map((a) => show(a, depth + 1)).join(", ")}}`;
  const name = v.constructor?.name;
  return `${name && name !== "Object" ? name + " " : ""}{${Object.entries(v).slice(0, 50).map(([k, x]) => `${k}: ${show(x, depth + 1)}`).join(", ")}}`;
}

// Plain words for a mistake.
export function explain(e) {
  if (!(e instanceof Error)) return show(e);
  const m = e.message.match(/^(\S+) is not defined$/) || e.message.match(/^Can't find variable: (\S+)$/);
  if (m) return `There is nothing called “${m[1]}”.`;
  return e.name === "Error" ? e.message : `${e.name}: ${e.message}`;
}

// Rename a word in code, leaving longer words and “.word” alone.
export const renameWord = (code, from, to) => code.replace(new RegExp(`(?<![\\w$.])${from.replace(/\$/g, "\\$")}(?![\\w$])`, "g"), () => to);
