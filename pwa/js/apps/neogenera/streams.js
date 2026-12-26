// Streams and files: src/stream.c, src/prims_io.c and the file part of src/prims_sys.c.
//
// Everything outside the kernel goes through HOST, which the program that starts the kernel fills in: the desktop's disk in
// the browser, the real file system under node.  A file is held in memory while it is open and written back when it is
// flushed or closed.
import { NIL, Cons, Str, Sym, Char, UNSUPPLIED, EOF_OBJ, T_STREAM, cons, list3, listOf, lispError, typeError, hooks, mkChar, mkStr, strLen, strRef, substring, jsOf, chr, bytesStr } from "./types.js";
import { T, Q, M, bool, kw, prim, primMV, needStr, needIx, values2 } from "./state.js";
import { mkRatio } from "./numbers.js";

export const HOST = {
  write(fd, text) { }, flush() { },
  readFile: path => null, writeFile: (path, bytes) => false, stat: path => null, readdir: path => null,
  unlink: path => false, rename: (a, b) => false, mkdir: path => false, realpath: path => null, cwd: () => "/",
  getenv: name => null, args: ["neogenera"], uname: ["Browser", "browser", "1", "1", "javascript"], tty: true,
};

export const SK_STDIN = 0, SK_STDOUT = 1, SK_STDERR = 2, SK_FILE_IN = 3, SK_FILE_OUT = 4, SK_STR_IN = 5, SK_STR_OUT = 6, SK_CLOSED = 7, SK_FILE_IO = 8;
export class Stream {
  constructor(kind, file) { this.kind = kind; this.file = file; this.buf = null; this.text = ""; this.len = 0; this.pos = 0; this.col = 0; this.peek = -1; this.lastop = 0; }
}
Stream.prototype.t = T_STREAM;
/** the three standard streams (the image's own, once it is loaded) and the stream of the last read error */
export const STD = { in: new Stream(SK_STDIN, null), out: new Stream(SK_STDOUT, null), err: new Stream(SK_STDERR, null), errorStream: NIL };

/** what the user has typed and the kernel has not read yet */
export const INPUT = { text: "", pos: 0, eof: false, fed: 0 };
/** thrown by a primitive that has to wait; the interpreter does the primitive again when there is something new (see vm.js) */
export class Blocked { constructor(kind, until) { this.kind = kind; this.until = until; } }
export function feedInput(text) { INPUT.text = INPUT.text.slice(INPUT.pos) + text; INPUT.pos = 0; INPUT.fed++; }
/** run a primitive that reads: if it has to wait for input, it has read nothing */
export function rereadable(fn) {
  const p = INPUT.pos, s = STD.in, pk = s.peek, sp = s.pos;
  try { return fn(); } catch (e) { if (e instanceof Blocked) { INPUT.pos = p; s.peek = pk; s.pos = sp; } throw e; }
}

// ---- files ------------------------------------------------------------------------------------------------------------------
const enc = new TextEncoder();
export const openFiles = new Set();
class File {
  constructor(path, data, writable) { this.path = path; this.data = data; this.len = data.length; this.pos = 0; this.writable = writable; this.append = false; this.dirty = false; openFiles.add(this); }
  get() { return this.pos < this.len ? this.data[this.pos++] : -1; }
  put(bytes) {
    if (this.append) this.pos = this.len;
    const end = this.pos + bytes.length;
    if (end > this.data.length) { const d = new Uint8Array(Math.max(256, end * 2)); d.set(this.data.subarray(0, this.len)); this.data = d; }
    if (this.pos > this.len) this.data.fill(0, this.len, this.pos);
    this.data.set(bytes, this.pos); this.pos = end; if (end > this.len) this.len = end;
    this.dirty = true;
  }
  flush() { if (this.dirty) { this.dirty = false; HOST.writeFile(this.path, this.data.slice(0, this.len)); } }
}
export function flushAll() { for (const f of openFiles) f.flush(); HOST.flush(); }
export function expandTilde(path) {
  if (path[0] !== "~") return path;
  const home = HOST.getenv("HOME");
  return home && (path === "~" || path[1] === "/") ? home + path.slice(1) : path;
}
/** a stream on the file, or NIL when it cannot be opened; MODE as for fopen */
export function openFile(name, mode) {
  const path = expandTilde(name), m = mode[0], plus = mode.includes("+");
  let f;
  if (m === "r") { const d = HOST.readFile(path); if (!d) return NIL; f = new File(path, d, plus); }
  else {
    const old = m === "a" ? HOST.readFile(path) : null;
    if (!old && !HOST.writeFile(path, new Uint8Array(0))) return NIL;
    f = new File(path, old || new Uint8Array(0), true);
    f.append = m === "a"; f.pos = f.len;
  }
  return new Stream(plus ? SK_FILE_IO : m === "r" ? SK_FILE_IN : SK_FILE_OUT, f);
}
function decodeFrom(f) {
  const c = f.get();
  if (c < 0x80) return c;
  const len = (c >> 5) === 6 ? 2 : (c >> 4) === 14 ? 3 : (c >> 3) === 30 ? 4 : 1;
  let cp = len === 2 ? c & 31 : len === 3 ? c & 15 : c & 7, k = 1;
  for (; k < len; k++) { const d = f.get(); if (d < 0) break; if ((d & 0xC0) !== 0x80) { f.pos--; break; } cp = (cp << 6) | (d & 63); }
  if (k < len || len === 1) return c;
  return cp > 0x10FFFF || (len === 2 && cp < 0x80) || (len === 3 && cp < 0x800) || (len === 4 && cp < 0x10000) ? c : cp;
}
const utfLen = c => c < 0 ? 0 : c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4;
function ioSwitch(s, op) {                               // a read-write file goes back over an unread character between reading and writing
  if (s.kind !== SK_FILE_IO) return;
  if (s.lastop && s.lastop !== op) { s.file.pos -= utfLen(s.peek); s.peek = -1; }
  s.lastop = op;
}

// ---- the stream operations ----------------------------------------------------------------------------------------------------
export const strOut = () => new Stream(SK_STR_OUT, null);
export function strIn(str) { const s = new Stream(SK_STR_IN, null); s.buf = str; s.len = strLen(str); return s; }
export const outputString = s => mkStr(s.text);
const isStream = x => x instanceof Stream;
export function outStream(s) {
  if (s === undefined || s === NIL || s === T) { const v = Q.stdout.value; return isStream(v) ? v : STD.out; }
  return isStream(s) ? s : typeError("OUTPUT-STREAM", s);
}
export function inStream(s) {
  if (s === undefined || s === NIL || s === T) { const v = Q.stdin.value; return isStream(v) ? v : STD.in; }
  return isStream(s) ? s : typeError("INPUT-STREAM", s);
}
const PAIRS = /[\ud800-\udbff][\udc00-\udfff]/g;
/** write JavaScript text */
export function writeText(s, text) {
  if (text === "") return;
  const nl = text.lastIndexOf("\n");
  let n = text.length, tail = n - nl - 1;
  for (let i = 0; i < text.length; i++) if (text.charCodeAt(i) >= 0xd800) {      // characters above FFFF take two units
    n -= (text.match(PAIRS) || []).length; tail -= (text.slice(nl + 1).match(PAIRS) || []).length; break;
  }
  switch (s.kind) {
    case SK_STR_OUT: s.text += text; s.len += n; break;
    case SK_STDOUT: HOST.write(1, text); break;
    case SK_STDERR: HOST.write(2, text); break;
    case SK_FILE_OUT: case SK_FILE_IO: ioSwitch(s, 2); s.file.put(enc.encode(text)); break;
    default: lispError("stream is not an output stream");
  }
  s.col = nl >= 0 ? tail : s.col + n;
}
export function putc(s, c) {
  if (s.kind === SK_STR_OUT) { s.text += chr(c); s.len++; s.col = c === 10 ? 0 : s.col + 1; } else writeText(s, chr(c));
}
export function getc(s) {
  switch (s.kind) {
    case SK_STR_IN: return s.pos >= s.len ? -1 : strRef(s.buf, s.pos++);
    case SK_STDIN: case SK_FILE_IN: case SK_FILE_IO: {
      ioSwitch(s, 1);
      if (s.peek >= 0) { const c = s.peek; s.peek = -1; s.pos++; return c; }
      let c;
      if (s.kind === SK_STDIN) {
        if (INPUT.pos >= INPUT.text.length) { HOST.flush(); if (INPUT.eof) return -1; throw new Blocked("input"); }
        c = INPUT.text.codePointAt(INPUT.pos); INPUT.pos += c > 0xffff ? 2 : 1;
      } else c = decodeFrom(s.file);
      if (c >= 0) s.pos++;
      return c;
    }
    default: return lispError("stream is not an input stream");
  }
}
export function ungetc(s, c) { if (c < 0) return; s.pos--; if (s.kind !== SK_STR_IN) s.peek = c; }
export function peekc(s) { const c = getc(s); ungetc(s, c); return c; }
function flush(s) { if (s.file) s.file.flush(); else if (s.kind === SK_STDOUT || s.kind === SK_STDERR) HOST.flush(); }
export function closeStream(s) { if (s.file) { s.file.flush(); openFiles.delete(s.file); s.file = null; s.kind = SK_CLOSED; } }

// ---- primitives -----------------------------------------------------------------------------------------------------------------
/** define a primitive under its own name and as %C-name, the name that stays when Lisp redefines the first */
function twice(name, fn, min, max, def = prim) { def(name, fn, min, max); def("%C-" + name, fn, min, max); }
export const eofOr = (s, errorp, value, msg) => { if (errorp === NIL) return value === undefined ? NIL : value; STD.errorStream = s; return lispError(msg); };
twice("WRITE-STRING", (str, st, start, end) => {
  const s = hooks.simpleStr(str);
  if (!(s instanceof Str)) typeError("STRING", str);
  const out = outStream(st), n = strLen(s), a = start !== undefined && start !== NIL ? needIx(start) : 0, b = end !== undefined && end !== NIL ? needIx(end) : n;
  if (a < 0 || a > b || b > n) lispError("WRITE-STRING: bad bounds");
  writeText(out, a === 0 && b === n ? jsOf(s) : jsOf(substring(s, a, b)));
  return str;
}, 1, 4);
twice("WRITE-CHAR", (c, st) => { if (!(c instanceof Char)) typeError("CHARACTER", c); putc(outStream(st), c.c); return c; }, 1, 2);
twice("TERPRI", st => { putc(outStream(st), 10); return NIL; }, 0, 1);
twice("FRESH-LINE", st => { const s = outStream(st); if (s.col === 0) return NIL; putc(s, 10); return T; }, 0, 1);
twice("WRITE-LINE", (str, st) => { const out = outStream(st); writeText(out, jsOf(needStr(str)) + "\n"); return str; }, 1, 2);
const finish = st => { flush(outStream(st)); return NIL; };
twice("FINISH-OUTPUT", finish, 0, 1); prim("FORCE-OUTPUT", finish, 0, 1);
const column = st => outStream(st).col;
prim("%C-STREAM-COLUMN", column, 1); prim("%STREAM-COLUMN", column, 1);
twice("READ-CHAR", (st, errorp, value) => rereadable(() => { const s = inStream(st), c = getc(s); return c < 0 ? eofOr(s, errorp, value, "End of file") : mkChar(c); }), 0, 4);
twice("PEEK-CHAR", (type, st, errorp, value) => rereadable(() => {
  const s = inStream(st);
  let c;
  if (type === T) { while ((c = getc(s)) >= 0 && hooks.whitespace(c)); ungetc(s, c); }
  c = peekc(s);
  return c < 0 ? eofOr(s, errorp, value, "End of file") : mkChar(c);
}), 0, 5);
twice("UNREAD-CHAR", (c, st) => { ungetc(inStream(st), c instanceof Char ? c.c : typeError("CHARACTER", c)); return NIL; }, 1, 2);
twice("READ-LINE", (st, errorp, value) => rereadable(() => {
  const s = inStream(st);
  let text = "", c, got = false, nl = false;
  while ((c = getc(s)) >= 0) { got = true; if (c === 10) { nl = true; break; } text += chr(c); }
  if (!got) { const v = eofOr(s, errorp, value, "End of file"); return values2(v, T); }
  return values2(mkStr(text), bool(!nl));
}), 0, 4, primMV);
prim("MAKE-STRING-OUTPUT-STREAM", strOut, 0); prim("%MAKE-STRING-OUTPUT-STREAM", strOut, 0);
prim("GET-OUTPUT-STREAM-STRING", s => { if (!isStream(s)) typeError("STRING-OUTPUT-STREAM", s); const r = outputString(s); s.text = ""; s.len = 0; return r; }, 1);
prim("MAKE-STRING-INPUT-STREAM", (str, start) => { const s = strIn(needStr(str)); if (typeof start === "number") s.pos = start; return s; }, 1, 3);
prim("%OPEN", (path, dir) => {
  path = jsOf(needStr(path));
  if (dir instanceof Str) return openFile(path, jsOf(dir));
  const d = dir instanceof Sym ? jsOf(dir.name) : typeError("SYMBOL", dir);
  return openFile(path, d === "INPUT" ? "r" : d === "APPEND" ? "a" : "w");
}, 2, 3);
twice("CLOSE", s => { if (isStream(s)) closeStream(s); return T; }, 1, 2);
prim("%ERROR-STREAM", () => { const s = STD.errorStream; STD.errorStream = NIL; return s; }, 0);
const KINDS = [];
KINDS[SK_FILE_IN] = kw("INPUT-FILE"); KINDS[SK_FILE_OUT] = kw("OUTPUT-FILE"); KINDS[SK_FILE_IO] = kw("IO-FILE"); KINDS[SK_STR_IN] = kw("STRING-INPUT");
KINDS[SK_STR_OUT] = kw("STRING-OUTPUT"); KINDS[SK_CLOSED] = kw("CLOSED"); KINDS[SK_STDIN] = kw("TERMINAL-INPUT"); KINDS[SK_STDOUT] = KINDS[SK_STDERR] = kw("TERMINAL-OUTPUT");
prim("%STREAM-KIND", s => isStream(s) ? KINDS[s.kind] : NIL, 1);
prim("%FILE-POSITION", (s, pos) => {
  if (!isStream(s)) return NIL;
  if (pos !== undefined) {
    pos = needIx(pos);
    if (s.kind === SK_STR_IN) { if (pos < 0 || pos > s.len) return NIL; s.pos = pos; return T; }
    if (!s.file || pos < 0 || (s.kind === SK_FILE_IN && pos > s.file.len)) return NIL;
    s.file.pos = pos; s.peek = -1; s.lastop = 0;
    return T;
  }
  return s.kind === SK_STR_IN ? s.pos : s.kind === SK_STR_OUT ? s.len : s.file ? s.file.pos - utfLen(s.peek) : NIL;
}, 1, 2);
prim("%FILE-LENGTH", s => isStream(s) && s.file ? s.file.len : NIL, 1);
prim("%READ-BYTE", s => {
  if (!isStream(s) || !s.file || s.kind === SK_FILE_OUT) lispError("READ-BYTE: not an input file stream");
  ioSwitch(s, 1);
  if (s.peek >= 0) { const c = s.peek; s.peek = -1; if (c < 0x80) return c; }
  const b = s.file.get();
  return b < 0 ? NIL : b;
}, 1);
prim("%WRITE-BYTE", (s, b) => {
  if (!isStream(s) || !s.file || s.kind === SK_FILE_IN) lispError("WRITE-BYTE: not an output file stream");
  ioSwitch(s, 2); s.file.put([needIx(b) & 255]);
  return b;
}, 2);
prim("STREAMP", x => bool(isStream(x)), 1); prim("%NATIVE-STREAM-P", x => bool(isStream(x)), 1);
prim("%STREAM-POSITION", s => isStream(s) ? s.pos : typeError("STREAM", s), 1);

const pathArg = p => expandTilde(jsOf(needStr(p)));
/** what is at PATH: a file open for writing is as long as what has been written */
function stat(path) { for (const f of openFiles) if (f.dirty && f.path === path) f.flush(); return HOST.stat(path); }
twice("PROBE-FILE", p => stat(pathArg(p)) ? p : NIL, 1, 1);
twice("DELETE-FILE", p => bool(HOST.unlink(pathArg(p))), 1, 1);
twice("FILE-WRITE-DATE", p => { const s = stat(pathArg(p)); return s ? Math.floor(s.mtime) + 2208988800 : NIL; }, 1, 1);
prim("%TRUENAME", p => {
  const r = HOST.realpath(pathArg(p));
  if (r === null) return NIL;
  const s = HOST.stat(r);
  return mkStr(s && s.dir && !r.endsWith("/") ? r + "/" : r);
}, 1);
const typeKw = s => s.dir ? kw("DIRECTORY") : s.file ? kw("FILE") : kw("OTHER");
prim("%DIRECTORY", p => {
  const path = pathArg(p), names = HOST.readdir(path);
  if (!names) return NIL;
  return listOf(names.map(n => {
    const s = stat(path + "/" + n) || { size: 0, mtime: 0 };
    return cons(mkStr(n), list3(typeKw(s), s.size, Math.floor(s.mtime)));
  }));
}, 1);
prim("%FILE-ATTRS", p => { const s = stat(pathArg(p)); return s ? list3(s.dir ? kw("DIRECTORY") : kw("FILE"), s.size, Math.floor(s.mtime)) : NIL; }, 1);
prim("%RENAME-FILE", (a, b) => bool(HOST.rename(pathArg(a), pathArg(b))), 2);
prim("%MAKE-DIRECTORY", p => bool(HOST.mkdir(pathArg(p))), 1);
prim("%GETCWD", () => mkStr(HOST.cwd()), 0);
primMV("%RUN-PROGRAM", (prog, args, input) => HOST.run
  ? (([out, code]) => values2(mkStr(out), code))(HOST.run(jsOf(needStr(prog)), (() => { const r = []; for (let l = args; l instanceof Cons; l = l.d) r.push(jsOf(needStr(l.a))); return r; })(), input instanceof Str ? jsOf(input) : ""))
  : lispError("RUN-PROGRAM: there are no other programs to run here"), 2, 3);
prim("%UNAME", () => listOf(HOST.uname.map(mkStr)), 0);
prim("GETENV", n => { const v = HOST.getenv(jsOf(needStr(n))); return v === null || v === undefined ? NIL : mkStr(v); }, 1);
prim("%COMMAND-LINE", () => listOf(HOST.args.map(mkStr)), 0);
export { M, mkRatio, UNSUPPLIED, EOF_OBJ, bytesStr };
