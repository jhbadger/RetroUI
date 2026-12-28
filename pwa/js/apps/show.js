// The whole screen, for showing something page by page: the keys, taps and swipes that turn
// the pages, the bar at the bottom, the clock, the pointer.  Used for PDFs (present.js) and
// for Slides (slides-show.js), which draw the pages.
import { h } from "../ui.js";

const clock = (ms) => {
  const s = Math.floor(ms / 1000), two = (n) => String(n).padStart(2, "0");
  return (s >= 3600 ? `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}` : Math.floor(s / 60)) + ":" + two(s % 60);
};

// name        what is being shown
// content     elements to put on the screen; a click on one of them turns the page
// help        [[keys, what they do], ...], besides those that every show has
// buttons     [[text, what it does, function], ...] for the bar
// turn(d)     go on (1) or back (-1);  goTo(n) go to page n;  last() the last page's number
// key(k, e)   a key was pressed; true when it meant something, and that is all it does then
// grab(e)     a press on the screen; true to have its moves (see `drawing`) instead of a page turn
// resized()   the screen's size is new;  closing() it is over
// Call it straight from a click or a key: the browser only allows a full screen then.
export function openShow({ name, content, help: more = [], buttons = [], turn, goTo, last, key: own = () => false, grab = () => false, resized, closing }) {
  const button = (text, label, fn) => h("button", { ariaLabel: label, title: label, onclick: (e) => {
    e.stopPropagation();
    fn();
  } }, text);
  const message = h("div.show-message", "Opening\u2026"), count = h("span"), time = h("span"), dot = h("div.show-dot", { hidden: true }), note = h("div.show-note", { hidden: true });
  const lines = [["Space, \u2192, click", "next page"], ["\u2190, Backspace", "the page before"], ["Home, End", "first, last page"], ["12 Enter", "go to page 12"], ...more, ["B, W", "black, white screen"], ["L", "red pointer"], ["Esc", "stop"]];
  const help = h("div.show-help", { hidden: true }, lines.flatMap(([k, what]) => [h("b", k), h("span", what)]));
  const bar = h("div.show-bar", button("\u25c0", "Previous page", () => step(-1)), count, button("\u25b6", "Next page", () => step(1)), time, buttons.map((b) => button(...b)), button("?", "Keys", () => (help.hidden = !help.hidden)), button("\u2715", "Stop", () => stop()));
  const el = h("div.show", { tabIndex: -1, role: "dialog", ariaLabel: `Presentation: ${name}` }, content, message, dot, note, help, bar);
  const began = Date.now(), before = document.activeElement;
  let typed = "", idle = 0, ended = false, full = false, lock = null, told = 0, finish, fail;
  const done = new Promise((ok, no) => ([finish, fail] = [ok, no]));

  const blank = () => el.dataset.cover || "";
  const cover = (c) => {
    el.dataset.cover = blank() === c ? "" : c;
    el.classList.remove("awake");
  };
  // With the screen black or white, any way of turning the page only brings it back.
  const step = (d) => (blank() ? cover("") : turn(d));
  const jump = (n) => (blank() ? cover("") : goTo(n));
  const stir = () => { // the bar and the pointer go away when nothing moves
    el.classList.add("awake");
    clearTimeout(idle);
    idle = setTimeout(() => el.classList.remove("awake"), 2200);
  };
  const tick = setInterval(() => (time.textContent = clock(Date.now() - began)), 500);
  time.textContent = "0:00";
  function say(text) {
    note.textContent = text;
    note.hidden = false;
    clearTimeout(told);
    told = setTimeout(() => (note.hidden = true), 1600);
  }
  function stop(error) {
    if (ended) return;
    ended = true;
    clearInterval(tick);
    clearTimeout(idle);
    clearTimeout(told);
    removeEventListener("keydown", key, true);
    removeEventListener("keyup", swallow, true);
    document.removeEventListener("fullscreenchange", changed);
    document.removeEventListener("visibilitychange", awake);
    sizes.disconnect();
    lock?.release().catch(() => {});
    if (document.fullscreenElement === el) document.exitFullscreen().catch(() => {});
    el.remove();
    const result = closing?.();
    before?.focus?.({ preventScroll: true });
    if (error) fail(error);
    else finish(result);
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
    if (own(k, e)) return e.preventDefault();
    if (/^\d$/.test(k)) typed = (was + k).slice(-5);
    else if (k === "Enter" && was) jump(Math.max(1, Math.min(+was, last())));
    else if ([" ", "Enter"].includes(k)) step(e.shiftKey ? -1 : 1);
    else if (["ArrowRight", "ArrowDown", "PageDown", "n"].includes(k)) step(1);
    else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace", "p"].includes(k)) step(-1);
    else if (k === "Home") jump(1);
    else if (k === "End") jump(last());
    else if (k === "b" || k === ".") cover("black");
    else if (k === "w" || k === ",") cover("white");
    else if (k === "l") el.classList.toggle("pointing", (dot.hidden = !dot.hidden) === false);
    else if (k === "?" || k === "h") help.hidden = !help.hidden;
    else if (k === "Escape" && !help.hidden) help.hidden = true;
    else if (k === "Escape" || k === "q") stop();
    else return;
    e.preventDefault();
  }
  let down = null, held = false;
  el.addEventListener("pointerdown", (e) => {
    down = { x: e.clientX, y: e.clientY };
    held = !bar.contains(e.target) && help.hidden && grab(e);
    if (held) stir(); // or fingers would never get the bar back
  });
  el.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "touch") stir();
    dot.style.translate = `${e.clientX}px ${e.clientY}px`;
  });
  el.addEventListener("click", (e) => {
    if (bar.contains(e.target) || !down) return; // (with no press before it, it is the end of the tap that began the show)
    if (!help.hidden) return void (help.hidden = true);
    if (held) return;
    const dx = e.clientX - down.x, touch = e.pointerType === "touch";
    if (touch) stir();
    if (Math.abs(dx) > 40) return; // pointerup dealt with it
    step(touch && e.clientX < el.clientWidth / 3 ? -1 : 1);
  });
  el.addEventListener("pointerup", (e) => {
    const dx = down ? e.clientX - down.x : 0;
    if (!held && e.pointerType === "touch" && Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  });
  el.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.pointerType !== "touch") step(-1);
  });
  let rolled = 0;
  el.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (e.timeStamp - rolled < 350 || Math.abs(e.deltaY) < 4) return;
    rolled = e.timeStamp;
    step(Math.sign(e.deltaY));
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
  const sizes = new ResizeObserver(() => resized());
  sizes.observe(el);
  return { el, count, message, done, say, stop, stir, get ended() {
    return ended;
  } };
}
export const THE_END = "The end.  Go on once more to finish.";
