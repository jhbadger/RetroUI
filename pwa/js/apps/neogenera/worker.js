// Runs NeoGenera for the Listener's window (../neogenera.js), beside the page so that a long
// computation does not hold the desktop up.  It is told: start, input, interrupt, disk, file,
// complete, key, pointer, paste, size; and tells: out, state, read, disk operations (op), names, clipboard, picture, ended,
// and for the window system: screen, cells, mouse.
import * as K from "./kernel.js";
import { makeScreen } from "./term.js";

const { HOST, STATUS, NIL } = K;
const HOME = "/Documents", SOURCE = HOME + "/NeoGenera", tell = (m, move) => postMessage(m, move);
let shown = "", awake = null, breakFn = null;

// ---- the desktop's disk.  What there is in it is known here; what is in a file is asked for when it is opened, and the
// Lisp process that opens it waits.  /tmp is only in memory.
let there = new Map(), sent = 0;
const arrived = new Map(), tmp = new Map([["/tmp", { path: "/tmp", dir: true, size: 0, time: Date.now() }]]);
const inTmp = p => p === "/tmp" || p.startsWith("/tmp/"), parent = p => p.slice(0, p.lastIndexOf("/")) || "/";
function plain(path) {
  const out = [];
  for (const s of (path[0] === "/" ? path : HOME + "/" + path).split("/")) if (s === "..") out.pop(); else if (s && s !== ".") out.push(s);
  return "/" + out.join("/");
}
const at = p => (inTmp(p) ? tmp : there).get(p) || null;
function op(what, ...args) { sent++; tell({ op: what, args }); }
function put(p, m) { (inTmp(p) ? tmp : there).set(p, { path: p, time: Date.now(), size: 0, dir: false, ...m }); }
const inside = p => [...(inTmp(p) ? tmp : there).values()].filter(m => m.path !== p && parent(m.path) === p);

Object.assign(HOST, {
  write(fd, text) { shown += text; if (shown.length > 8192) HOST.flush(); },
  flush() { if (shown) { tell({ out: shown }); shown = ""; } HOST.screen.flush(); },
  readFile(path) {
    const p = plain(path), m = at(p);
    if (!m || m.dir) return null;
    if (m.data) return m.data;
    if (arrived.has(p)) { const d = arrived.get(p); arrived.delete(p); return d; }
    tell({ read: p });
    throw new K.Blocked("file", p);
  },
  writeFile(path, bytes) {
    const p = plain(path);
    if (!at(parent(p))?.dir || at(p)?.dir) return false;
    put(p, { size: bytes.length, data: inTmp(p) ? bytes : undefined });
    if (!inTmp(p)) op("write", p, bytes);
    return true;
  },
  stat(path) { const m = at(plain(path)); return m && { dir: !!m.dir, file: !m.dir, size: m.size || 0, mtime: Math.floor((m.time || 0) / 1000) }; },
  readdir(path) { const p = plain(path); return at(p)?.dir ? inside(p).map(m => m.path.slice(m.path.lastIndexOf("/") + 1)) : null; },
  unlink(path) {
    const p = plain(path), m = at(p);
    if (!m || m.dir) return false;
    if (inTmp(p)) return tmp.delete(p);
    there.delete(p); op("trash", p);                       // (it can be got back)
    return true;
  },
  rename(from, to) {
    const a = plain(from), b = plain(to), m = at(a);
    if (!m || m.dir || !at(parent(b))?.dir || at(b)?.dir || inTmp(a) !== inTmp(b)) return false;
    if (a === b) return true;
    (inTmp(a) ? tmp : there).delete(a); put(b, { ...m, path: b });
    if (!inTmp(a)) op("rename", a, b);
    return true;
  },
  mkdir(path) {
    const p = plain(path);
    if (at(p) || !at(parent(p))?.dir) return false;
    put(p, { dir: true });
    if (!inTmp(p)) op("mkdir", p);
    return true;
  },
  realpath(path) { const p = plain(path); return at(p) ? p : null; },
  cwd: () => HOME, getenv: n => ({ HOME, NG_SOURCE_ROOT: there.has(SOURCE + "/lisp") ? SOURCE : null, USER: "you", TERM: "xterm-256color", COLORTERM: "truecolor", NG_GRAPHICS: "on" })[n] ?? null, args: ["neogenera"], tty: false,
  screen: makeScreen(tell),
  clipboard: text => tell({ clipboard: text }),
  image: (rgb, w, h) => { HOST.flush(); tell({ picture: { rgb, w, h } }, [rgb.buffer]); },
  debug: e => console.error(e),
});

// ---- running it: in slices, so that messages get in between
const wake = () => { const f = awake; awake = null; f?.(); };
const wait = ms => new Promise(ok => { awake = ok; if (ms < Infinity) setTimeout(() => { if (awake === ok) wake(); }, ms); });
const turn = new MessageChannel();
let turned = null;
turn.port1.onmessage = () => turned();
const nextTurn = () => new Promise(ok => { turned = ok; turn.port2.postMessage(0); });
let state = "";
const say = s => { if (s !== state) tell({ state: (state = s) }); };
const lisp = name => K.findSymbol(name, K.P.cl);
const form = text => K.readForm(K.strIn(K.mkStr(text)));

async function run(fn, args) {
  K.start(fn, args);
  for (;;) {
    const why = K.resume(30);
    HOST.flush();
    if (why === "done") return true;
    if (why === "error" || why === "stuck") { tell({ out: "\nError: " + (why === "stuck" ? "every process is waiting" : K.jsOf(STATUS.value)) + "\n" }); return false; }
    if (why === "sleep") { say(STATUS.input ? "input" : "busy"); await wait(Math.max(0, STATUS.until - performance.now())); }
    else if (why === "input") { say(STATUS.reading ? "busy" : "input"); await wait(Infinity); }
    else { say("busy"); await nextTurn(); }
  }
}
async function start({ image, disk, windows, size }) {
  HOST.screen.resize(...size);
  know(disk);
  const t = performance.now(), { missing } = K.loadImage(await new Response(new Blob([image]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
  if (missing.length) tell({ out: "This kernel lacks what these need: " + missing.join(" ") + "\n" });
  await run(lisp("EVAL").fn, [form("(lambda () (cerror \"Go on with it.\" \"Interrupted from the keyboard.\"))")]);
  breakFn = STATUS.value;
  console.log(`NeoGenera started in ${Math.round(performance.now() - t)} ms`);
  if (!HOST.heap) lisp("*WHOLINE-GAUGES*").value = K.findSymbol("OFF", K.P.keyword);   // (a browser does not say how full its memory is)
  if (windows) await run(lisp("NG-UI").fn, []);          // (when it is left, the plain Listener goes on with the same Lisp)
  while (!(await run(lisp("NG-TOPLEVEL").fn, [])));       // (an error nobody handled: a new Listener)
  K.flushAll();
}

// ---- finishing a name that has been begun
function complete(word) {
  const m = /^(?:([^:]*)(::?))?([^:]*)$/.exec(word), now = lisp("*PACKAGE*").value;
  if (!m) return [];
  const pkg = m[1] ? K.findPackageNamed(m[1].toUpperCase()) : m[2] ? K.P.keyword : now, want = m[3].toUpperCase(), got = new Set();
  if (!pkg || pkg === NIL) return [];
  const from = table => { for (const s of table.values()) { const n = K.jsOf(s.name); if (n.startsWith(want) && (want || n[0] !== "%") && (pkg === K.P.keyword || (s.fn && s.fn !== NIL) || s.value !== K.UNBOUND)) got.add(n.toLowerCase()); } };
  from(pkg.external);
  if (m[2] !== ":" || !m[1]) from(pkg.internal);
  if (!m[2]) for (let l = pkg.uses; l !== NIL; l = l.d) from(l.a.external);
  return [...got].sort().map(n => (m[2] ? (m[1] || "") + m[2] : "") + n);
}

const know = list => { there = new Map([["/", { path: "/", dir: true, size: 0, time: 0 }], ...list.map(m => [m.path, m])]); };
onmessage = async ({ data: m }) => {
  if (m.start) {
    try { await start(m.start); } catch (e) { K.flushAll(); HOST.flush(); if (!(e instanceof K.Exit)) { console.error(e); tell({ failed: e.message || String(e) }); return; } }
    tell({ ended: true });
  } else if (m.input !== undefined) { K.STD.out.col = 0; K.feedInput(m.input); wake(); }
  else if (m.disk) { if (m.after === sent) know(m.disk); }   // (else it does not know what this has just done: another will come)
  else if (m.file) { if (m.data) arrived.set(m.file, m.data); else there.delete(m.file); K.fileArrived(m.file); wake(); }
  else if (m.key && breakFn && m.key[1] === 4 && (m.key[0] === 99 || m.key[0] === 103) && HOST.screen.busy()) { K.interruptMain(breakFn); wake(); }  // ^C or ^G
  else if (m.key) { HOST.screen.key(...m.key); wake(); }
  else if (m.pointer) { HOST.screen.pointer(...m.pointer); wake(); }
  else if (m.paste !== undefined) { HOST.screen.paste(m.paste); wake(); }
  else if (m.size) { HOST.screen.resize(...m.size); wake(); }
  else if (m.complete !== undefined) tell({ names: complete(m.complete), id: m.id });
};
