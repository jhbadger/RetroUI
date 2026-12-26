// NeoGenera on the browser desktop's JavaScript kernel, run by node: for trying and testing the kernel without a browser.
//     node --stack-size=4000 --expose-gc pwa/tools/neogenera.mjs -i IMAGE [--load FILE | --eval FORM]... [--no-toplevel | --toplevel NAME]
// The arguments are those of NeoGenera's own program, build/neogenera; the image is the one it saves, build/neogenera.img.
import fs from "node:fs";
import os from "node:os";
import v8 from "node:v8";
import { spawnSync } from "node:child_process";
import * as K from "../js/apps/neogenera/kernel.js";

const args = process.argv.slice(2), jobs = [];
let imagePath = null, toplevel = "NG-TOPLEVEL";
for (let i = 0; i < args.length; i++) {
  if (args[i] === "-i") imagePath = args[++i];
  else if (args[i] === "--load" || args[i] === "--eval") jobs.push([args[i], args[++i]]);
  else if (args[i] === "--no-toplevel") toplevel = null;
  else if (args[i] === "--toplevel") toplevel = args[++i].toUpperCase();
}
const heapLimit = v8.getHeapStatistics().heap_size_limit;
const attempt = (f, bad) => { try { return f(); } catch { return bad; } };
const secs = d => Math.floor(d.getTime() / 1000), out = ["", "", ""];
const flush = () => { for (const fd of [1, 2]) if (out[fd]) { fs.writeSync(fd, out[fd]); out[fd] = ""; } };
Object.assign(K.HOST, {
  write(fd, text) { out[fd] += text; if (out[fd].length > 8192) flush(); }, flush,
  readFile: p => attempt(() => fs.readFileSync(p), null),
  writeFile: (p, bytes) => attempt(() => { fs.writeFileSync(p, bytes); return true; }, false),
  stat: p => attempt(() => { const s = fs.statSync(p); return { dir: s.isDirectory(), file: s.isFile(), size: s.size, mtime: secs(s.mtime) }; }, null),
  readdir: p => attempt(() => fs.readdirSync(p), null),
  unlink: p => attempt(() => { fs.unlinkSync(p); return true; }, false),
  rename: (a, b) => attempt(() => { fs.renameSync(a, b); return true; }, false),
  mkdir: p => attempt(() => { fs.mkdirSync(p); return true; }, false),
  realpath: p => attempt(() => fs.realpathSync(p), null),
  cwd: () => process.cwd(), getenv: n => process.env[n], args: ["neogenera", ...args],
  uname: [os.type(), os.hostname(), os.release(), os.version(), os.machine()], tty: false,
  run(prog, a, input) { flush(); const r = spawnSync(prog, a, { input, encoding: "utf8", maxBuffer: 1 << 30 }); return r.status === null && r.signal === null ? ["", 127] : [r.stdout + r.stderr, r.status === null ? 128 + os.constants.signals[r.signal] : r.status]; },
  heap: () => { const m = process.memoryUsage().heapUsed; return m > heapLimit * 0.7 ? m : Math.floor(m / 4); }, gc: globalThis.gc || null, cpuTime: () => { const c = process.cpuUsage(); return c.user + c.system; },
  debug: e => console.error(e),
  trace: process.env.NG_TRACE ? e => { flush(); console.error((e.stack || String(e)).split("\n").slice(0, 9).join("\n") + "\n   in " + K.backtraceText(14)); } : null,
});
const read = p => { const b = fs.readFileSync(p); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); };
if (process.env.NG_JIT === "0") K.JIT.on = false;
if (process.env.NG_JIT_N) K.JIT.threshold = +process.env.NG_JIT_N;
if (process.env.NG_TRACE) { K.JIT.debug = (e, body) => console.error(e, body.slice(0, 3000)); }
const { missing } = K.loadImage(read(imagePath));
if (missing.length) console.error("primitives this kernel lacks: " + missing.join(" "));

const fn = name => K.findSymbol(name, K.P.cl).fn;
const sleep = ms => new Promise(r => setTimeout(r, ms));
let typed = null;
const stdin = () => { if (typed === null) { typed = []; process.stdin.on("data", d => { K.feedInput(d.toString()); wake(); }); process.stdin.on("end", () => { K.INPUT.eof = true; wake(); }); } return new Promise(r => { wake = r; }); };
let wake = () => {};
/** call F as the main process, until it returns: its value, or null when an error stopped it */
async function run(f, a) {
  K.start(f, a);
  for (;;) {
    const why = K.resume(1000);
    if (why === "done") return K.STATUS.value;
    if (why === "error" || why === "stuck") { flush(); console.error("Error: " + (why === "stuck" ? "every process is waiting" : K.jsOf(K.STATUS.value))); return null; }
    if (why === "sleep") await sleep(Math.max(0, K.STATUS.until - performance.now()));
    else if (why === "input") await stdin();
    else if (why === "gc") { await new Promise(r => setImmediate(r)); K.collect(); await new Promise(r => setImmediate(r)); }
  }
}
try {
  for (const [kind, text] of jobs) {
    let v;
    if (kind === "--load") v = await run(fn("LOAD"), [K.mkStr(text)]);
    else {
      v = await run(fn("EVAL"), [K.readForm(K.strIn(K.mkStr(text)))]);
      if (v !== null) K.HOST.write(1, K.printToString(v, true, false) + "\n");
    }
    if (v === null) { K.flushAll(); process.exit(1); }
  }
  while (toplevel && await run(fn(toplevel), []) === null);
  K.flushAll(); process.exit(0);
} catch (e) {
  K.flushAll(); flush();
  if (!(e instanceof K.Exit)) { console.error(e); process.exit(70); }
  process.exit(e.code);
}
