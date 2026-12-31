// Pages of a PDF as pictures.  PDF.js (vendor/pdfjs) draws them; it is large,
// so it is only loaded when a PDF is needed.
let lib = null;
export const pdfjs = () => (lib ??= import("../vendor/pdfjs/pdf.min.mjs").then((m) => {
  m.GlobalWorkerOptions.workerSrc = new URL("../vendor/pdfjs/pdf.worker.min.mjs", import.meta.url).href;
  return m;
}).catch((e) => {
  lib = null;
  throw e;
}));

// A canvas showing page `n` (from 1), its longer side `size` pixels.
async function draw(doc, n, size) {
  const page = await doc.getPage(n), one = page.getViewport({ scale: 1 }), viewport = page.getViewport({ scale: size / Math.max(one.width, one.height) }), canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(viewport.width));
  canvas.height = Math.max(1, Math.round(viewport.height));
  await page.render({ canvas, viewport }).promise;
  return canvas;
}
// Nothing, or next to nothing, on it?
function empty(canvas) {
  const c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true });
  c.width = c.height = 64;
  g.drawImage(canvas, 0, 0, 64, 64);
  const d = g.getImageData(0, 0, 64, 64).data;
  let marks = 0;
  for (let i = 0; i < d.length; i += 4) if (Math.max(...[0, 1, 2].map((k) => Math.abs(d[i + k] - d[k]))) > 24) marks++;
  return marks < 12;
}

// A whole PDF as pages like those of rack-reader.js: { pages: [{ w, h, draw(width, soon) }], close }.
// draw gives the address of a picture, at least `width` pixels wide if that isn't too much to ask;
// what is not wanted soon waits until the rest is done.  They are drawn one at a time.
const WIDTHS = [160, 320, 640, 960, 1280, 1800, 2600, 3600], MOST = 14e6; // (dots in a canvas: tablets have a limit)
export async function pdfBook(bytes) {
  const task = (await pdfjs()).getDocument({ data: bytes, isEvalSupported: false }), kept = new Map(), queue = [];
  let doc, busy = false, closed = false;
  const pages = [];
  try {
    doc = await task.promise;
    for (let n = 1; n <= doc.numPages; n += 20) pages.push(...await Promise.all(Array.from({ length: Math.min(20, doc.numPages - n + 1) }, async (_, i) => {
      const v = (await doc.getPage(n + i)).getViewport({ scale: 1 });
      return { w: v.width, h: v.height, draw: (width, soon = true) => picture(n + i, v.width, v.height, width, soon) };
    })));
  } catch (e) {
    task.destroy();
    throw e.name === "PasswordException" ? new Error("It is locked with a password.") : new Error("This PDF can't be read.");
  }
  function picture(n, w, h, width, soon) {
    const wide = Math.min(WIDTHS.find((x) => x >= width * 0.9) || WIDTHS.at(-1), Math.floor(Math.sqrt((MOST * w) / h))), key = `${n}@${wide}`;
    let it = kept.get(key);
    if (it) {
      kept.delete(key); // (to be the newest again)
      if (soon && !it.soon && queue.includes(it)) queue.push(...queue.splice(queue.indexOf(it), 1));
    } else {
      it = { n, size: wide * Math.max(1, h / w), soon };
      it.promise = new Promise((yes, no) => Object.assign(it, { yes, no }));
      it.promise.catch(() => kept.delete(key));
      soon ? queue.push(it) : queue.unshift(it);
    }
    kept.set(key, it);
    for (const [k, old] of kept) {
      if (kept.size <= 30) break;
      if (!old.url) continue;
      URL.revokeObjectURL(old.url);
      kept.delete(k);
    }
    work();
    return it.promise;
  }
  async function work() {
    if (busy) return;
    busy = true;
    for (let it; !closed && (it = queue.pop()); ) try {
      const canvas = await draw(doc, it.n, it.size), blob = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.9));
      canvas.width = canvas.height = 0; // (gives its memory back at once)
      if (!blob) throw new Error("There is too little memory for this page.");
      it.yes(it.url = URL.createObjectURL(blob));
    } catch (e) {
      it.no(e);
    }
    busy = false;
  }
  return { pages, close() {
    closed = true;
    for (const it of kept.values()) it.url && URL.revokeObjectURL(it.url);
    task.destroy();
  } };
}

// One page as a picture: page `n`, or with no `n` one picked at random, passing
// over blank pages and the page `not`.  Gives {canvas, page, pages}.
export async function pdfPage(bytes, { n = null, not = null, size = 2000 } = {}) {
  const task = (await pdfjs()).getDocument({ data: bytes.slice(), isEvalSupported: false });
  try {
    const doc = await task.promise, pages = doc.numPages;
    if (n !== null) {
      if (!(n >= 1 && n <= pages)) throw new Error(`It has no page ${n}.`);
      return { canvas: await draw(doc, n, size), page: n, pages };
    }
    const left = Array.from({ length: pages }, (_, i) => i + 1).filter((p) => p !== not || pages === 1);
    let first = null;
    for (let tries = 0; left.length && tries < 12; tries++) {
      const page = left.splice(Math.floor(Math.random() * left.length), 1)[0];
      first ??= page;
      if (!empty(await draw(doc, page, 400))) return { canvas: await draw(doc, page, size), page, pages };
    }
    return { canvas: await draw(doc, first, size), page: first, pages };
  } catch (e) {
    throw e.name === "PasswordException" ? new Error("It is locked with a password.") : e;
  } finally {
    task.destroy();
  }
}
