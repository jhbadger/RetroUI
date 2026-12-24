// A PDF as slides: one page at a time on the whole screen.  The pages are
// drawn by PDF.js (vendor/pdfjs), which is only loaded when it is needed.
import { h, clamp } from "../ui.js";

let lib = null;
const pdfjs = () => (lib ??= import("../../vendor/pdfjs/pdf.min.mjs").then((m) => {
  m.GlobalWorkerOptions.workerSrc = new URL("../../vendor/pdfjs/pdf.worker.min.mjs", import.meta.url).href;
  return m;
}).catch((e) => {
  lib = null;
  throw e;
}));

const HELP = [["Space, \u2192, click", "next page"], ["\u2190, Backspace", "the page before"], ["Home, End", "first, last page"], ["12 Enter", "go to page 12"], ["B, W", "black, white screen"], ["L", "red pointer"], ["Esc", "stop"]];
const clock = (ms) => {
  const s = Math.floor(ms / 1000), two = (n) => String(n).padStart(2, "0");
  return (s >= 3600 ? `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}` : Math.floor(s / 60)) + ":" + two(s % 60);
};

// Shows the PDF in `bytes` from page `first` on, until the person stops.
// Gives the page they were at.  Call it straight from a click or a key: the
// browser only allows a full screen then.
export function present(bytes, first = 1, name = "") {
  const canvas = h("canvas"), message = h("div.show-message", "Opening\u2026"), count = h("span"), time = h("span"), dot = h("div.show-dot", { hidden: true });
  const button = (text, label, fn) => h("button", { ariaLabel: label, title: label, onclick: (e) => {
    e.stopPropagation();
    fn();
  } }, text);
  const bar = h("div.show-bar", button("\u25c0", "Previous page", () => go(at - 1)), count, button("\u25b6", "Next page", () => go(at + 1)), time, button("?", "Keys", () => (help.hidden = !help.hidden)), button("\u2715", "Stop", () => stop()));
  const help = h("div.show-help", { hidden: true }, HELP.flatMap(([k, what]) => [h("b", k), h("span", what)]));
  const el = h("div.show", { tabIndex: -1, role: "dialog", ariaLabel: `Presentation: ${name}` }, canvas, message, dot, help, bar);
  const began = Date.now(), before = document.activeElement, drawn = new Map();
  let doc = null, task = null, at = first, typed = "", idle = 0, ended = false, full = false, lock = null, finish, fail;
  const done = new Promise((ok, no) => ([finish, fail] = [ok, no]));

  // ---- pages.  The next one is drawn ahead of time, so it is there at once.
  const box = () => [el.clientWidth, el.clientHeight, Math.min(3, devicePixelRatio || 1)];
  function page(n) {
    const key = `${n} ${box()}`;
    if (!drawn.has(key)) drawn.set(key, (async () => {
      const p = await doc.getPage(n), one = p.getViewport({ scale: 1 }), [w, ht, dpr] = box(), k = Math.min(w / one.width, ht / one.height);
      const viewport = p.getViewport({ scale: k * dpr }), c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(viewport.width));
      c.height = Math.max(1, Math.round(viewport.height));
      await p.render({ canvas: c, viewport }).promise;
      return c;
    })().catch((e) => {
      drawn.delete(key);
      throw e;
    }));
    return drawn.get(key);
  }
  async function show() {
    count.textContent = doc ? `${Math.min(at, doc.numPages)} / ${doc.numPages}` : "";
    if (!doc) return;
    if (at > doc.numPages) {
      canvas.hidden = true;
      message.textContent = "The end.  Go on once more to finish.";
      return;
    }
    const n = at, size = String(box());
    try {
      const c = await page(n);
      if (ended || at !== n || size !== String(box())) return;
      canvas.width = c.width;
      canvas.height = c.height;
      const dpr = box()[2];
      Object.assign(canvas.style, { width: c.width / dpr + "px", height: c.height / dpr + "px" });
      canvas.getContext("2d").drawImage(c, 0, 0);
      canvas.hidden = false;
      message.textContent = "";
      for (const m of [n + 1, n - 1]) if (m >= 1 && m <= doc.numPages) await page(m).catch(() => {});
      const keep = [n - 1, n, n + 1].map((m) => `${m} ${box()}`);
      if (at === n) for (const k of drawn.keys()) if (!keep.includes(k)) drawn.delete(k);
    } catch (e) {
      if (ended || at !== n) return;
      canvas.hidden = true;
      message.textContent = `Page ${n} could not be drawn.  ${e.message}`;
    }
  }
  function go(n) {
    if (!doc) return;
    if (blank()) return cover("");
    if (n > doc.numPages + 1) return stop();
    at = clamp(n, 1, doc.numPages + 1);
    show();
  }

  // ---- the rest of the screen
  const blank = () => el.dataset.cover || "";
  const cover = (c) => {
    el.dataset.cover = blank() === c ? "" : c;
    el.classList.remove("awake");
  };
  const stir = () => { // the bar and the pointer go away when nothing moves
    el.classList.add("awake");
    clearTimeout(idle);
    idle = setTimeout(() => el.classList.remove("awake"), 2200);
  };
  const tick = setInterval(() => (time.textContent = clock(Date.now() - began)), 500);
  time.textContent = "0:00";
  function stop(error) {
    if (ended) return;
    ended = true;
    clearInterval(tick);
    clearTimeout(idle);
    removeEventListener("keydown", key, true);
    removeEventListener("keyup", swallow, true);
    document.removeEventListener("fullscreenchange", changed);
    document.removeEventListener("visibilitychange", awake);
    sizes.disconnect();
    lock?.release().catch(() => {});
    if (document.fullscreenElement === el) document.exitFullscreen().catch(() => {});
    el.remove();
    task?.destroy();
    before?.focus?.({ preventScroll: true });
    if (error) fail(error);
    else finish(doc ? clamp(at, 1, doc.numPages) : first);
  }
  const changed = () => {
    if (document.fullscreenElement === el) full = true;
    else if (full) stop(); // Escape leaves the full screen without telling us of the key
  };
  const awake = async () => {
    if (document.visibilityState !== "visible" || !navigator.wakeLock) return;
    const l = await navigator.wakeLock.request("screen").catch(() => null);
    if (ended) l?.release().catch(() => {});
    else lock = l;
  };

  const swallow = (e) => e.stopPropagation();
  function key(e) {
    e.stopPropagation();
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key, was = typed;
    typed = "";
    if (/^\d$/.test(k)) typed = (was + k).slice(-5);
    else if (k === "Enter" && was) go(clamp(+was, 1, doc?.numPages || 1));
    else if ([" ", "Enter"].includes(k)) go(at + (e.shiftKey ? -1 : 1));
    else if (["ArrowRight", "ArrowDown", "PageDown", "n"].includes(k)) go(at + 1);
    else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace", "p"].includes(k)) go(at - 1);
    else if (k === "Home") go(1);
    else if (k === "End") go(doc?.numPages || 1);
    else if (k === "b" || k === ".") cover("black");
    else if (k === "w" || k === ",") cover("white");
    else if (k === "l") el.classList.toggle("pointing", (dot.hidden = !dot.hidden) === false);
    else if (k === "?" || k === "h") help.hidden = !help.hidden;
    else if (k === "Escape" && !help.hidden) help.hidden = true;
    else if (k === "Escape" || k === "q") stop();
    else return;
    e.preventDefault();
  }
  let down = null;
  el.addEventListener("pointerdown", (e) => (down = { x: e.clientX, y: e.clientY }));
  el.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "touch") stir();
    dot.style.translate = `${e.clientX}px ${e.clientY}px`;
  });
  el.addEventListener("click", (e) => {
    if (bar.contains(e.target)) return;
    if (!help.hidden) return void (help.hidden = true);
    const dx = down ? e.clientX - down.x : 0, touch = e.pointerType === "touch";
    if (touch) stir();
    if (Math.abs(dx) > 40) return; // pointerup dealt with it
    go(at + (touch && e.clientX < el.clientWidth / 3 ? -1 : 1));
  });
  el.addEventListener("pointerup", (e) => {
    const dx = down ? e.clientX - down.x : 0;
    if (e.pointerType === "touch" && Math.abs(dx) > 40) go(at + (dx < 0 ? 1 : -1));
  });
  el.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.pointerType !== "touch") go(at - 1);
  });
  let rolled = 0;
  el.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (e.timeStamp - rolled < 350 || Math.abs(e.deltaY) < 4) return;
    rolled = e.timeStamp;
    go(at + Math.sign(e.deltaY));
  }, { passive: false });

  addEventListener("keydown", key, true);
  addEventListener("keyup", swallow, true);
  document.addEventListener("fullscreenchange", changed);
  document.addEventListener("visibilitychange", awake);
  document.body.append(el);
  el.focus();
  stir();
  // An iPhone has no full screen for pages: there it fills the page instead.
  el.requestFullscreen?.({ navigationUI: "hide" }).catch(() => {});
  awake();
  const sizes = new ResizeObserver(show);
  sizes.observe(el);
  (async () => {
    const m = await pdfjs();
    if (ended) return;
    task = m.getDocument({ data: (await bytes).slice(), isEvalSupported: false });
    task.onPassword = () => stop(new Error("It is locked with a password, and can only be read in the Viewer's window."));
    const d = await task.promise;
    if (ended) return;
    doc = d;
    at = clamp(first, 1, doc.numPages);
    show();
  })().catch((e) => stop(e));
  return done;
}
