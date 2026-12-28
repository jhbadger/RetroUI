// A PDF as slides: one page at a time on the whole screen.  The pages are
// drawn by PDF.js (see pdf.js), and turned by show.js.
import { h, clamp } from "../ui.js";
import { pdfjs } from "../pdf.js";
import { THE_END, openShow } from "./show.js";

// Which pages are seen together: one; two with the cover alone (1, 2-3, 4-5);
// or two from the start (1-2, 3-4).
const LAYOUTS = ["single", "cover", "pairs"];
const LAYOUT_NAMES = { single: "One page at a time", cover: "Two pages, the first on its own", pairs: "Two pages, from the first" };
export function together(n, layout, count) {
  const a = layout === "single" || (layout === "cover" && n === 1) ? n : n - ((n + (layout === "cover" ? 0 : 1)) % 2);
  return layout === "single" || (layout === "cover" && a === 1) || a >= count ? [a] : [a, a + 1];
}

// Shows the PDF in `bytes` from page `first` on, until the person stops.
// Gives the page and the layout they were at; with no layout to begin with, it
// is the one the PDF asks for.  Call it straight from a click or a key: the
// browser only allows a full screen then.
export function present(bytes, first = 1, name = "", layout = null) {
  const canvas = h("canvas"), drawn = new Map();
  let doc = null, task = null, at = first, backwards = false;
  const show = openShow({ name, content: canvas, help: [["S", "one page, or two side by side"]], buttons: [["\u25eb", "One page or two", () => spread()]],
    turn: (d) => turn(d), goTo: (n) => go(n), last: () => doc?.numPages || 1, resized: () => draw(), key: (k) => k === "s" && (spread(), true),
    closing() {
      task?.destroy();
      return { page: doc ? clamp(at, 1, doc.numPages) : first, layout };
    } }), { el, count, message } = show;

  // ---- pages.  The next one is drawn ahead of time, so it is there at once.
  const box = () => [el.clientWidth, el.clientHeight, Math.min(3, devicePixelRatio || 1)];
  const group = (n = at) => together(n, layout || "single", doc.numPages);
  function sheet(n) {
    const key = `${layout} ${n} ${box()}`;
    if (!drawn.has(key)) drawn.set(key, (async () => {
      const [w, ht, dpr] = box(), pages = await Promise.all(group(n).map((m) => doc.getPage(m))), ones = pages.map((p) => p.getViewport({ scale: 1 }));
      // pages side by side are made equally tall
      const tall = Math.min(ht, w / ones.reduce((a, o) => a + o.width / o.height, 0)) * dpr;
      const parts = await Promise.all(pages.map(async (p, i) => {
        const viewport = p.getViewport({ scale: tall / ones[i].height }), c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(viewport.width));
        c.height = Math.max(1, Math.round(viewport.height));
        await p.render({ canvas: c, viewport }).promise;
        return c;
      }));
      if (parts.length === 1) return parts[0];
      if (backwards) parts.reverse();
      const c = document.createElement("canvas");
      c.width = parts[0].width + parts[1].width;
      c.height = Math.max(parts[0].height, parts[1].height);
      c.getContext("2d").drawImage(parts[0], 0, 0);
      c.getContext("2d").drawImage(parts[1], parts[0].width, 0);
      return c;
    })().catch((e) => {
      drawn.delete(key);
      throw e;
    }));
    return drawn.get(key);
  }
  async function draw() {
    count.textContent = doc ? `${group(Math.min(at, doc.numPages)).join("\u2013")} / ${doc.numPages}` : "";
    if (!doc) return;
    if (at > doc.numPages) {
      canvas.hidden = true;
      message.textContent = THE_END;
      return;
    }
    const n = at, size = layout + box(), ends = group();
    try {
      const c = await sheet(n);
      if (show.ended || at !== n || size !== layout + box()) return;
      canvas.width = c.width;
      canvas.height = c.height;
      const dpr = box()[2];
      Object.assign(canvas.style, { width: c.width / dpr + "px", height: c.height / dpr + "px" });
      canvas.getContext("2d").drawImage(c, 0, 0);
      canvas.hidden = false;
      message.textContent = "";
      const near = [ends.at(-1) + 1, n - 1].filter((m) => m >= 1 && m <= doc.numPages).map((m) => group(m)[0]);
      for (const m of near) if (at === n && size === layout + box()) await sheet(m).catch(() => {});
      const keep = [n, ...near].map((m) => `${layout} ${m} ${box()}`);
      if (at === n && size === layout + box()) for (const k of drawn.keys()) if (!keep.includes(k)) drawn.delete(k);
    } catch (e) {
      if (show.ended || at !== n) return;
      canvas.hidden = true;
      message.textContent = `Page ${n} could not be drawn.  ${e.message}`;
    }
  }
  function go(n) {
    if (!doc) return;
    if (n > doc.numPages + 1) return show.stop();
    at = n > doc.numPages ? doc.numPages + 1 : group(Math.max(1, n))[0];
    draw();
  }
  const turn = (d) => doc && go(at > doc.numPages ? at + d : d > 0 ? group().at(-1) + 1 : at - 1);
  function spread() {
    if (!doc) return;
    layout = LAYOUTS[(LAYOUTS.indexOf(layout) + 1) % LAYOUTS.length];
    if (at <= doc.numPages) at = group()[0];
    show.say(LAYOUT_NAMES[layout]);
    draw();
  }

  (async () => {
    const m = await pdfjs();
    if (show.ended) return;
    task = m.getDocument({ data: (await bytes).slice(), isEvalSupported: false });
    task.onPassword = () => show.stop(new Error("It is locked with a password, and can only be read in the Viewer's window."));
    const d = await task.promise;
    const [asked, prefs] = await Promise.all([d.getPageLayout(), d.getViewerPreferences()].map((x) => x.catch(() => null)));
    if (show.ended) return;
    doc = d;
    layout ||= /^Two\w+Right$/.test(asked) ? "cover" : /^Two\w+Left$/.test(asked) ? "pairs" : "single";
    backwards = (prefs?.get?.("Direction") ?? prefs?.Direction) === "R2L"; // read from right to left
    at = group(clamp(first, 1, doc.numPages))[0];
    draw();
  })().catch((e) => show.stop(e));
  return show.done;
}
