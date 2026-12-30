// The desktop's own disk: files kept in the browser (IndexedDB).
//
// Names and dates are held in memory so listing is instant; contents are read
// when asked for.  Paths look like "/Documents/letter.html".
const DB = "retroui", TRASH = "/Trash";
const meta = new Map(); // path -> {path, dir, size, time, from}
const listeners = new Set();
let db = null;
const fallback = new Map(); // contents, when the browser gives us no database

const ask = (req) => new Promise((ok, no) => {
  req.onsuccess = () => ok(req.result);
  req.onerror = () => no(req.error);
});
const store = (name, mode = "readonly") => db.transaction(name, mode).objectStore(name);

export async function start() {
  try {
    const open = indexedDB.open(DB, 1);
    open.onupgradeneeded = () => {
      open.result.createObjectStore("meta", { keyPath: "path" });
      open.result.createObjectStore("data");
    };
    db = await ask(open);
    for (const m of await ask(store("meta").getAll())) meta.set(m.path, m);
  } catch (err) {
    console.warn("No storage here: files last until the page closes.", err);
  }
  for (const d of ["/", "/bin", "/Documents", "/Gameboy", "/Pictures", "/Programs", "/Stacks", TRASH]) if (!meta.has(d)) await mkdir(d);
}

export const onFiles = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const changed = () => listeners.forEach((fn) => fn());

export const base = (p) => p.slice(p.lastIndexOf("/") + 1);
export const dirname = (p) => p.slice(0, p.lastIndexOf("/")) || "/";
export const join = (d, n) => (d === "/" ? "/" + n : d + "/" + n);
export const ext = (p) => (/\.[^./]+$/.exec(base(p)) || [""])[0].toLowerCase();
export const stem = (p) => base(p).replace(/\.[^.]+$/, "");
export const stat = (p) => meta.get(p) || null;
export const exists = (p) => meta.has(p);

export function list(dir, hidden = false) { // (hidden: also those whose names begin with a dot)
  return [...meta.values()]
    .filter((m) => m.path !== "/" && dirname(m.path) === dir && m.path !== TRASH && (hidden || !base(m.path).startsWith(".")))
    .sort((a, b) => !!b.dir - !!a.dir || base(a.path).localeCompare(base(b.path), undefined, { numeric: true }));
}

async function save(m, data) {
  meta.set(m.path, m);
  if (!db) {
    if (data !== undefined) fallback.set(m.path, data);
    return;
  }
  const tx = db.transaction(["meta", "data"], "readwrite");
  tx.objectStore("meta").put(m);
  if (data !== undefined) tx.objectStore("data").put(data, m.path);
  await new Promise((ok, no) => {
    tx.oncomplete = ok;
    tx.onerror = tx.onabort = () => no(tx.error || new Error("The disk is full."));
  });
}

async function drop(path) {
  meta.delete(path);
  fallback.delete(path);
  if (db) {
    store("meta", "readwrite").delete(path);
    await ask(store("data", "readwrite").delete(path));
  }
}

export async function mkdir(path) {
  await save({ path, dir: true, size: 0, time: Date.now() });
  changed();
}

let asked = false;
export async function write(path, data) {
  if (!exists(dirname(path))) await mkdir(dirname(path));
  if (data instanceof Blob) data = new Uint8Array(await data.arrayBuffer());
  const size = typeof data === "string" ? new Blob([data]).size : data.byteLength;
  await save({ path, dir: false, size, time: Date.now() }, data);
  if (!asked) {
    asked = true;
    navigator.storage?.persist?.(); // ask the browser not to clear us out
  }
  changed();
  return path;
}

// Many files at once, [path, bytes] each, with the folders they need: all of them, or none.
export async function writeAll(files) {
  const time = Date.now(), dirs = new Set();
  for (const [p] of files) for (let d = dirname(p); d !== "/" && !exists(d); d = dirname(d)) dirs.add(d);
  const put = [...[...dirs].map((path) => [{ path, dir: true, size: 0, time }]), ...files.map(([path, data]) => [{ path, dir: false, size: data.byteLength, time }, data])];
  if (db) {
    const tx = db.transaction(["meta", "data"], "readwrite");
    for (const [m, data] of put) {
      tx.objectStore("meta").put(m);
      if (data) tx.objectStore("data").put(data, m.path);
    }
    await new Promise((ok, no) => {
      tx.oncomplete = ok;
      tx.onerror = tx.onabort = () => no(tx.error || new Error("The disk is full."));
    });
  } else for (const [m, data] of put) if (data) fallback.set(m.path, data);
  for (const [m] of put) meta.set(m.path, m);
  navigator.storage?.persist?.();
  changed();
}

async function raw(path) {
  if (!exists(path)) throw new Error(`There is no file called “${base(path)}”.`);
  return db ? ask(store("data").get(path)) : fallback.get(path);
}
export async function text(path) {
  const d = await raw(path);
  return typeof d === "string" ? d : new TextDecoder().decode(d);
}
export async function bytes(path) {
  const d = await raw(path);
  return typeof d === "string" ? new TextEncoder().encode(d) : new Uint8Array(d);
}
export const MIME = { ".png": "image/png", ".gif": "image/gif", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".bmp": "image/bmp", ".svg": "image/svg+xml", ".pdf": "application/pdf", ".html": "text/html", ".htm": "text/html", ".txt": "text/plain", ".play": "text/plain",
  ".csv": "text/csv", ".sheet": "application/json", ".slides": "application/json", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".ogg": "audio/ogg", ".wav": "audio/wav", ".flac": "audio/flac",
  ".js": "text/javascript", ".json": "application/json" };
export const blob = async (path) => new Blob([await bytes(path)], { type: MIME[ext(path)] || "application/octet-stream" });

// A name nobody is using yet: "letter", "letter 2", ...
export function unused(path) {
  if (!exists(path)) return path;
  const e = ext(path), front = path.slice(0, path.length - e.length);
  for (let n = 2; ; n++) if (!exists(`${front} ${n}${e}`)) return `${front} ${n}${e}`;
}

export async function rename(from, to, extra = {}) {
  if (from === to) return;
  const inside = [...meta.values()].filter((m) => m.path === from || m.path.startsWith(from + "/"));
  for (const m of inside) {
    const path = to + m.path.slice(from.length);
    const { from: _, ...rest } = m;
    await save({ ...rest, path, ...(m.path === from ? extra : {}) }, m.dir ? undefined : await raw(m.path));
  }
  for (const m of inside) await drop(m.path);
  changed();
}

export const trashed = () => list(TRASH);
export const trash = (path) => rename(path, unused(join(TRASH, base(path))), { from: path });
export async function restore(path) {
  const home = stat(path)?.from || join("/Documents", base(path));
  if (!exists(dirname(home))) await mkdir(dirname(home));
  const to = unused(home);
  await rename(path, to);
  return to;
}
export async function emptyTrash() {
  for (const p of [...meta.keys()].filter((k) => k.startsWith(TRASH + "/"))) await drop(p);
  changed();
}

// --------------------------------------------------------------------------
// To and from the real computer
// --------------------------------------------------------------------------
export function pickFromDevice({ accept = "", multiple = false } = {}) {
  return new Promise((ok) => {
    const input = document.createElement("input");
    Object.assign(input, { type: "file", accept, multiple });
    input.onchange = () => ok([...input.files]);
    input.oncancel = () => ok([]);
    input.click();
  });
}
export async function bringIn(files, dir = "/Documents") {
  const out = [];
  for (const f of files) out.push(await write(unused(join(dir, f.name.replaceAll("/", "-"))), f));
  return out;
}
export function download(name, data, type) {
  const url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type: type || MIME[ext(name)] || "application/octet-stream" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export const sizeText = (n) => (n < 1024 ? `${n} bytes` : n < 1048576 ? `${Math.round(n / 1024)} KB` : `${(n / 1048576).toFixed(1)} MB`);
