// The slide show: a presentation on the whole screen, one step at a time.  show.js has the
// keys, taps and the bar; here are the steps, the ways between slides, the pen and the notes.
import { drag, h } from "../ui.js";
import { THE_END, openShow } from "./show.js";
import { H, shownAfter, stepsOf } from "./slides-model.js";
import { boundsOf, canvasOf, drawBuild, drawObject, drawSlide, drawTransition, picturesReady, slideCanvas } from "./slides-draw.js";

const SLIDE_MS = 650, BUILD_MS = 420, INK = "#ff2a1a";

// Shows `deck` from the slide `first` (an index) on.  Gives the index of the slide it stopped
// at.  Call it straight from a click or a key, or the browser won't allow a full screen.
export function presentDeck(deck, first = 0, name = "") {
  const some = deck.slides.filter((s, i) => !s.skip || i === first), slides = some.length ? some : deck.slides;
  const canvas = h("canvas"), ink = h("canvas"), words = h("div.slides-say"), next = h("div.slides-next"), notes = h("div.slides-notes", { hidden: true }, words, next);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, drawings = new Map();
  let at = Math.max(0, slides.indexOf(deck.slides[first])), step = 0, frame = 0, landing = null, timer = 0, pen = false, now = null;
  let ready = false, box = [0, 0, 1, 1], pixels = 1;

  const show = openShow({ name, content: [canvas, ink, notes], turn, goTo: (n) => settleOn(n - 1, 0), last: () => slides.length, resized: fit,
    help: [["D", "draw on the slide with a pen"], ["E", "erase the drawing"], ["T", "your notes, and what is next"]],
    buttons: [["\u270e", "Draw with a pen", () => usePen()], ["\u2263", "Notes", () => showNotes()]],
    key(k) {
      if (k === "d") usePen();
      else if (k === "e") erase();
      else if (k === "t") showNotes();
      else if (k === "Escape" && pen) usePen();
      else return false;
      return true;
    },
    grab: (e) => pen && !e.button && (draw(e), true),
    closing() {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      return deck.slides.indexOf(slides[Math.min(at, slides.length - 1)]);
    } });
  const { el, message, count } = show;

  // ---- pictures of a slide, as sharp as the screen
  function fit() {
    const W = el.clientWidth, HH = el.clientHeight - (notes.hidden ? 0 : notes.offsetHeight), k = Math.min(W / deck.W, HH / H), dpr = Math.min(3, devicePixelRatio || 1);
    box = [(W - deck.W * k) / 2, (HH - H * k) / 2, deck.W * k, H * k];
    pixels = k * dpr;
    for (const c of [canvas, ink]) {
      Object.assign(c, { width: Math.round(deck.W * pixels), height: Math.round(H * pixels) });
      Object.assign(c.style, { position: "absolute", left: box[0] + "px", top: box[1] + "px", width: box[2] + "px", height: box[3] + "px" });
    }
    if (ready) settle();
  }
  const scaled = () => {
    const c = canvasOf(canvas.width, canvas.height), g = c.getContext("2d");
    g.scale(pixels, pixels);
    return [c, g];
  };
  function picture(i, n) {
    const [c, g] = scaled();
    drawSlide(g, deck, slides[i], { shown: shownAfter(slides[i], n) });
    return c;
  }
  const put = (c) => canvas.getContext("2d").drawImage(c, 0, 0);

  // Show where we are, without any movement.
  function settle() {
    cancelAnimationFrame(frame);
    landing = null;
    const over = at >= slides.length;
    canvas.hidden = ink.hidden = over;
    message.textContent = over ? THE_END : "";
    count.textContent = `${Math.min(at + 1, slides.length)} / ${slides.length}`;
    if (!over) {
      put((now = picture(at, step)));
      drawInk();
    }
    tellNotes();
    clearTimeout(timer);
    if (!over && slides[at].secs > 0) timer = setTimeout(() => turn(1), slides[at].secs * 1000);
  }
  function settleOn(i, n) {
    if (!ready) return;
    at = Math.max(0, Math.min(slides.length, i));
    step = n;
    settle();
  }
  // Run paint(g, 0 to 1), then settle.
  function play(ms, paint) {
    clearTimeout(timer);
    const g = canvas.getContext("2d"), began = performance.now();
    landing = settle;
    const go = (t) => {
      const p = Math.min(1, Math.max(0, (t - began) / ms));
      if (p >= 1) return settle();
      g.globalAlpha = 1;
      g.clearRect(0, 0, canvas.width, canvas.height);
      paint(g, p);
      g.globalAlpha = 1;
      frame = requestAnimationFrame(go);
    };
    frame = requestAnimationFrame(go);
  }
  function turn(d) {
    if (!ready) return;
    landing?.(); // a tap while something moves: be there, and go on
    if (d < 0) {
      if (at < slides.length && step > 0) settleOn(at, step - 1);
      else if (at > 0) settleOn(at - 1, stepsOf(slides[at - 1]).length);
      return;
    }
    if (at >= slides.length) return show.stop();
    const steps = stepsOf(slides[at]), from = now;
    if (step < steps.length) {
      const { id, fx, from: a, to } = steps[step++];
      if (still || fx === "appear") return settle();
      const [part, g] = scaled(), o = slides[at].objs.find((q) => q.id === id), [x, y, w, ht] = boundsOf(o);
      drawObject(g, deck, o, { from: a, to });
      return play(BUILD_MS, (c, p) => drawBuild(c, fx, from, part, [x, y, w, ht].map((v) => v * pixels), p));
    }
    at++;
    step = 0;
    if (at >= slides.length && deck.loop) at = 0;
    const kind = slides[at]?.trans;
    if (!kind || still) return settle();
    ink.hidden = true;
    const to = picture(at, 0);
    play(SLIDE_MS, (c, p) => drawTransition(c, kind, from, to, p));
  }

  // ---- the pen: what is drawn stays on its slide until the show ends
  const strokes = () => {
    const { id } = slides[Math.min(at, slides.length - 1)];
    if (!drawings.has(id)) drawings.set(id, []);
    return drawings.get(id);
  };
  function drawInk() {
    const g = ink.getContext("2d");
    ink.hidden = false;
    g.setTransform(pixels, 0, 0, pixels, 0, 0);
    g.clearRect(0, 0, deck.W, H);
    Object.assign(g, { strokeStyle: INK, lineWidth: 4, lineCap: "round", lineJoin: "round" });
    for (const pts of strokes()) {
      g.beginPath();
      g.moveTo(...pts[0]);
      for (const p of pts.length > 1 ? pts : [pts[0]]) g.lineTo(...p);
      g.stroke();
    }
  }
  function draw(e) {
    if (at >= slides.length) return;
    landing?.();
    const where = (ev) => [((ev.clientX - box[0]) / box[2]) * deck.W, ((ev.clientY - box[1]) / box[3]) * H], pts = [where(e)];
    clearTimeout(timer);
    strokes().push(pts);
    drawInk();
    drag(e, (ev) => {
      for (const q of ev.getCoalescedEvents?.().length ? ev.getCoalescedEvents() : [ev]) pts.push(where(q));
      drawInk();
    });
  }
  function usePen() {
    pen = !pen;
    el.classList.toggle("drawing", pen);
    show.say(pen ? "Pen: draw on the slide.  The arrows still turn it." : "Pen put away");
  }
  function erase() {
    strokes().length = 0;
    if (at < slides.length) drawInk();
  }

  // ---- for the speaker
  function showNotes() {
    notes.hidden = !notes.hidden;
    tellNotes();
    fit();
  }
  function tellNotes() {
    if (notes.hidden) return;
    const s = slides[at], left = s ? stepsOf(s).length - step : 0, after = slides[at + 1] || (deck.loop && s ? slides[0] : null);
    words.textContent = s?.notes || (s ? "(No notes for this slide)" : "");
    next.replaceChildren(h("div", left > 0 ? `${left} more to come on this slide, then:` : after ? "Next:" : "This is the last slide."), after ? slideCanvas(deck, after, 180) : "");
  }

  picturesReady(deck).then(() => {
    if (show.ended) return;
    ready = true;
    fit();
  });
  return show.done;
}
