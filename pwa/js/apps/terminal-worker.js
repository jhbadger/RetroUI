// Runs JavaScript for the Terminal, away from the page so it can be stopped.
import * as acorn from "../../vendor/acorn/acorn.js";

let calls = 0;
const waiting = new Map(), ask = (what, ...args) => new Promise((ok, no) => {
  waiting.set(++calls, [ok, no]);
  postMessage({ call: calls, what, args });
});
const seen = new WeakSet();
export function show(v, depth = 0) {
  if (typeof v === "string") return depth ? JSON.stringify(v) : v;
  if (typeof v === "function") return `[${v.name ? "function " + v.name : "function"}]`;
  if (typeof v === "bigint") return v + "n";
  if (v === null || typeof v !== "object") return String(v);
  if (v instanceof Error) return `${v.name}: ${v.message}`;
  if (v instanceof Date || v instanceof RegExp) return String(v);
  if (seen.has(v)) return "[…]";
  if (depth > 3) return Array.isArray(v) ? "[…]" : "{…}";
  seen.add(v);
  try {
    const key = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)), join = (a, b, parts) => {
      const s = parts.join(", ");
      return !s ? a + b : s.length < 72 && !s.includes("\n") ? `${a} ${s} ${b}` : `${a}\n${parts.map((p) => "  " + p.replaceAll("\n", "\n  ")).join(",\n")}\n${b}`;
    }, some = (l) => (l.length > 100 ? [...l.slice(0, 100), `… ${l.length - 100} more`] : l);
    if (v instanceof Map) return "Map " + join("{", "}", some([...v].map(([a, b]) => `${show(a, depth + 1)} => ${show(b, depth + 1)}`)));
    if (v instanceof Set) return "Set " + join("{", "}", some([...v].map((x) => show(x, depth + 1))));
    if (Array.isArray(v) || ArrayBuffer.isView(v)) return join("[", "]", some(Array.from(v, (x) => show(x, depth + 1))));
    const name = v.constructor && v.constructor !== Object ? v.constructor.name + " " : "";
    return name + join("{", "}", some(Object.keys(v).map((k) => `${key(k)}: ${show(v[k], depth + 1)}`)));
  } finally {
    seen.delete(v);
  }
}
// Names made at the top of what is typed stay for the next line, and the value
// of the last expression is the answer.
export function prepare(code) {
  const tree = acorn.parse(code, { ecmaVersion: "latest", sourceType: "script", allowAwaitOutsideFunction: true, allowReturnOutsideFunction: true }), out = [];
  let pos = 0;
  const put = (a, b, s) => {
    out.push(code.slice(pos, a), s);
    pos = b;
  }, body = tree.body, last = body.at(-1);
  const funcs = body.filter((n) => n.type === "FunctionDeclaration").map((n) => `globalThis.${n.id.name} = ${n.id.name};`).join("");
  for (const n of body) {
    if (n.type === "VariableDeclaration") {
      put(n.start, n.declarations[0].start, ";(");
      n.declarations.forEach((d) => d.init || put(d.end, d.end, " = undefined"));
      put(n.declarations.at(-1).end, n.end, ");");
    } else if (n.type === "ClassDeclaration") put(n.start, n.start, `${n.id.name} = `);
    if (n === last && n.type === "ExpressionStatement") {
      put(n.start, n.start, "return (");
      put(n.expression.end, n.end, ");");
    }
  }
  return funcs + out.join("") + code.slice(pos);
}
const Async = (async () => {}).constructor;
Object.assign(globalThis, {
  print: (...a) => postMessage({ print: a.map((v) => show(v)).join(" ") + "\n" }),
  input: (prompt = "") => ask("input", String(prompt)), read: (p) => ask("read", p), write: (p, t) => ask("write", p, typeof t === "string" ? t : show(t)), list: (d = "") => ask("list", d), sh: (line) => ask("sh", line), sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
});
for (const k of ["log", "info", "warn", "error", "debug", "table"]) console[k] = globalThis.print;
onmessage = async ({ data: m }) => {
  if (m.reply) {
    const [ok, no] = waiting.get(m.reply) || [];
    waiting.delete(m.reply);
    return m.error ? no?.(new Error(m.error)) : ok?.(m.value);
  }
  try {
    globalThis.args = m.args || [];
    const v = await new Async(prepare(m.code)).call(globalThis);
    if (v !== undefined && m.echo) {
      globalThis._ = v;
      postMessage({ print: (typeof v === "string" ? JSON.stringify(v) : show(v)) + "\n" });
    }
    postMessage({ done: true });
  } catch (e) {
    postMessage({ print: `\x1b[31m${e instanceof Error ? `${e.name}: ${e.message}` : show(e)}\x1b[0m\n`, done: true, failed: true });
  }
};
