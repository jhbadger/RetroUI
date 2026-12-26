// The system NeoGenera runs here: one file, neogenera/neogenera.world, made from NeoGenera's
// own heap image by tools/build_neogenera.py (which says what is in it).  It is not in git, nor
// in sw.js's list: this keeps it itself, in a cache of its own that a new version of the desktop
// leaves alone, and looks each time whether the server has a newer one.
const FILE = new URL("../../../neogenera/neogenera.world", import.meta.url).href, CACHE = "neogenera-world", MAGIC = "RETROWORLD1\n";

/** what a file says about itself, {commit, made, size}, and its gzipped image */
async function opened(blob) {
  const head = await blob.slice(0, 20).text();
  if (!head.startsWith(MAGIC)) throw new Error("That is not a system for NeoGenera.  It has to be a .world file, made by tools/build_neogenera.py.");
  const start = 20 + parseInt(head.slice(12), 16);
  return { info: JSON.parse(await blob.slice(20, start).text()), image: blob.slice(start) };
}
const cache = () => (window.caches ? caches.open(CACHE) : null); // (none without https)
async function store(blob, from) {
  try {
    await (await cache())?.put(FILE, new Response(blob, { headers: { "x-from": from } }));
    return !!window.caches;
  } catch (e) {
    console.warn("NeoGenera's system could not be kept.", e);
    return false;
  }
}
const stamp = (r) => r.headers.get("etag") || r.headers.get("last-modified") || "";

/** the one kept here, or null */
async function kept() {
  try {
    const r = await (await cache())?.match(FILE);
    return r ? { ...(await opened(await r.blob())), from: r.headers.get("x-from") } : null;
  } catch {
    return null; // (spoilt: get it again)
  }
}
async function fetched() {
  const r = await fetch(FILE, { cache: "no-cache" });
  if (!r.ok) return null;
  const blob = await r.blob(), world = await opened(blob);
  await store(blob, stamp(r));
  return { ...world, from: stamp(r) };
}
/** the system to run: the one kept here, else the server's; null when there is none */
export async function findWorld() {
  const have = await kept();
  if (have) return have;
  try {
    return await fetched();
  } catch {
    return null; // no network, or something else there
  }
}
/** has the server a newer system than HAVE?  Then it is kept, for the next start, and the answer is what it says about itself */
export async function newerWorld(have) {
  if (have.from === "device") return null; // chosen by hand: leave it at that
  try {
    const there = await fetch(FILE, { method: "HEAD", cache: "no-cache" });
    if (!there.ok || stamp(there) === have.from) return null;
    const got = await fetched();
    return got && got.info.lisp !== have.info.lisp ? got.info : null;
  } catch {
    return null;
  }
}
/** use a file from this device.  Says whether it will still be here next time. */
export async function useWorld(file) {
  await opened(file);
  return store(file, "device");
}
/** go back to the server's */
export async function forgetWorld() { await (await cache())?.delete(FILE); }
