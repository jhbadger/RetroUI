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
