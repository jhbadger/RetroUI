// The Drawing School: lessons that end in drawing anime girls.  The page shows what to draw a step
// at a time, and looks at what was drawn.  The lessons are in drawschool-lessons.js.
import * as fs from "../fs.js";
import { askColor, confirm, saveFile } from "../dialogs.js";
import { printPages } from "../accessories.js";
import { Button, Label, Scroller, Separator, Slider, Stage, h, row, soon, spring } from "../ui.js";
import { Choice, helpWindow, toBlob } from "./common.js";
import { PAGE, drawLine, drawPicture } from "./drawschool-art.js";
import { BASES, CHAPTERS, LESSONS, idea, wanted } from "./drawschool-lessons.js";
import { compare, lineUp } from "./drawschool-score.js";

const DIR = "/Documents/.drawing", GUIDE = "#e8743b", PENCIL = "#8fb4e6", BLUE = "#1f6fd6";
const TOOLS = [["pencil", "Pencil", "For the construction: light lines to build on (1)"], ["pen", "Pen", "For the finished lines (2)"], ["brush", "Brush", "Colour, which goes under the lines (3)"], ["eraser", "Eraser", "Rubs out what the last tool drew (4)"]];
const SIZE = { pencil: 2, pen: 3.4, brush: 26, eraser: 20 }, MOST = { pencil: 8, pen: 16, brush: 90, eraser: 90 };
const HELPS = [["trace", "Trace"], ["copy", "Copy"], ["memory", "From Memory"]];
const PLAIN = ["#2b2230", "#ffffff", "#ffe6d6", "#f7c9b4", "#ffc4bc", "#e2525f", "#f2994a", "#f2c14e", "#7da35a", "#5cb7a6", "#5b9bd5", "#4a5a9a", "#b9a4dc", "#f29ab2", "#a5684c", "#4b3a52"];
const FREE = { id: "blank", title: "A Blank Page", free: true, steps: [], chapter: "On Your Own" };
const stars = (n) => "★".repeat(n) + "☆".repeat(3 - n);

const HELP = `HOW A LESSON GOES

Every lesson is a drawing in steps.  First come light pencil lines to build on, then the pen, and colour at the end.  The right tool is chosen for each step; you can always take another.

Show Me draws the step for you to watch, and then takes it away again.
Check looks at what you drew in this step.  It gives up to three stars, says what is missing or out of place, and marks it on the page.  Stars are only for you: you can go on without any.

HOW MUCH HELP

Trace: the lines are on the page, dotted, and you draw over them.  A dot is where each begins.
Copy: the page is blank, and you look at the picture beside it.  Draw where and as big as you like; Check allows for that.
From Memory: only the words.  Press and hold the picture to peek.

Do a lesson all three ways.  Tracing teaches your hand, copying your eye, and drawing from memory shows what has stayed.

USEFUL THINGS

Mirror, in the View menu, flips the page.  Mistakes you have stopped seeing jump out.
Hide the Pencil Lines, in the same menu, shows the drawing without them.
Steady evens out a shaky hand.  With a pen that feels pressure, lines get thicker as you press; once you have used one, touches of your hand on the page are ignored.
The Eraser works on what the last tool drew: rub out pencil without hurting the ink.

Your drawings are kept as you go.  Save Picture, in the File menu, puts one in Pictures.

KEYS

1 to 4: the tools.  [ and ]: smaller and larger.  M: mirror.  Left and right: the steps.
`;

export default function drawschool(app) {
  let lesson = null, picture = null, step = 0, tool = "pen", colour = "#2b2230", last = "pen", strokes = [], undone = [], live = null, mirror = false, noPencil = false, zoomed = false;
  let help = app.get("help", "trace"), steady = app.get("steady", 1), base = "none", missed = [], show = null, peek = false, sawPen = false, theIdea = "", saving = 0, stopShow = 0, sizes = { ...SIZE, ...app.get("sizes", {}) };
  const got = { ...app.get("stars", {}) }, places = { ...app.get("places", {}) };
  app.aboutText = "Learn to draw, from straight lines to anime girls.  Each lesson goes a step at a time, looks at what you drew, and tells you what to try.";
  const isFree = () => !!lesson?.free, now = () => lesson?.steps[step], targets = () => (!lesson ? [] : isFree() ? BASES.find((b) => b[0] === base)[2]() : wanted(lesson, step, picture));
  let aims = [];

  // ---- the drawing: three sheets, colour under pencil under ink, all kept as strokes
  const sheets = Object.fromEntries(["brush", "pencil", "pen"].map((k) => [k, document.createElement("canvas")]));
  let scale = 0; // dots of a sheet for each unit of the page
  const layerOf = (s) => (s.tool === "eraser" ? s.on : s.tool);
  function strokeOn(g, s) {
    const { p } = s, n = p.length / 3;
    g.save();
    g.lineCap = g.lineJoin = "round";
    g.strokeStyle = g.fillStyle = s.tool === "eraser" ? "#000" : s.colour;
    if (s.tool === "eraser") g.globalCompositeOperation = "destination-out";
    if (n === 1) {
      g.beginPath();
      g.arc(p[0], p[1], s.size / 2, 0, 7);
      g.fill();
    } else if (s.tool !== "pen") {
      g.lineWidth = s.size;
      g.beginPath();
      g.moveTo(p[0], p[1]);
      for (let i = 1; i < n - 1; i++) g.quadraticCurveTo(p[i * 3], p[i * 3 + 1], (p[i * 3] + p[i * 3 + 3]) / 2, (p[i * 3 + 1] + p[i * 3 + 4]) / 2);
      g.lineTo(p[n * 3 - 3], p[n * 3 - 2]);
      g.stroke();
    } else { // the pen: thin at both ends, thicker where it was pressed
      let along = 0;
      const len = [0];
      for (let i = 1; i < n; i++) len.push((along += Math.hypot(p[i * 3] - p[i * 3 - 3], p[i * 3 + 1] - p[i * 3 - 2])));
      const taper = Math.min(26, along * 0.3) || 1;
      for (let i = 1; i < n; i++) {
        const at = (len[i] + len[i - 1]) / 2, thin = Math.min(1, 0.3 + (0.7 * at) / taper, s.open ? 1 : 0.3 + (0.7 * (along - at)) / taper);
        g.lineWidth = Math.max(0.5, s.size * thin * (p[i * 3 + 2] + p[i * 3 - 1]) / 2);
        g.beginPath();
        const mid = (a) => [(p[a * 3] + p[a * 3 - 3]) / 2, (p[a * 3 + 1] + p[a * 3 - 2]) / 2];
        i === 1 ? g.moveTo(p[0], p[1]) : g.moveTo(...mid(i - 1));
        i === 1 ? g.lineTo(...mid(1)) : g.quadraticCurveTo(p[i * 3 - 3], p[i * 3 - 2], ...mid(i));
        if (i === n - 1) g.lineTo(p[i * 3], p[i * 3 + 1]);
        g.stroke();
      }
    }
    g.restore();
  }
  const onSheet = (s) => strokeOn(sheets[layerOf(s)].getContext("2d"), s);
  function redraw(k = scale) {
    scale = k;
    for (const c of Object.values(sheets)) {
      c.width = Math.max(1, Math.round(PAGE.w * k)); // (this clears it too)
      c.height = Math.max(1, Math.round(PAGE.h * k));
      c.getContext("2d").setTransform(k, 0, 0, k, 0, 0);
    }
    strokes.forEach(onSheet);
  }

  // ---- the page
  const place = (w, ht) => {
    const k = Math.min((w - 12) / PAGE.w, (ht - 12) / PAGE.h) * (zoomed ? 2 : 1);
    return { k: Math.max(0.05, k), x: (w - PAGE.w * k) / 2, y: zoomed ? 6 : (ht - PAGE.h * k) / 2 };
  };
  const dotted = (g, t, colour, k) => {
    g.strokeStyle = g.fillStyle = colour;
    g.lineWidth = 1.7 / k;
    g.setLineDash([6 / k, 4 / k]);
    g.beginPath();
    t.pts.forEach((p) => g.lineTo(...p));
    g.stroke();
    g.setLineDash([]);
    g.beginPath();
    g.arc(...t.pts[0], 3 / k, 0, 7);
    g.fill();
  };
  const page = Stage((c, w, ht) => {
    const g = c.ctx, at = place(w, ht), dots = window.devicePixelRatio || 1;
    c.create_rectangle(0, 0, w, ht, { fill: "#8b8794" });
    if (Math.abs(scale - at.k * dots) > 0.001) redraw(at.k * dots);
    g.save();
    g.translate(at.x, at.y);
    g.scale(at.k, at.k);
    g.fillStyle = "#fff";
    g.fillRect(0, 0, PAGE.w, PAGE.h);
    g.beginPath();
    g.rect(0, 0, PAGE.w, PAGE.h);
    g.clip();
    if (mirror) {
      g.translate(PAGE.w, 0);
      g.scale(-1, 1);
    }
    const sheet = (k) => {
      g.drawImage(sheets[k], 0, 0, PAGE.w, PAGE.h);
      if (live && live.tool === k) strokeOn(g, live);
    };
    sheet("brush");
    for (const n of lesson?.given || []) for (const l of picture.lines(n)) drawLine(g, l);
    if (!noPencil) sheet("pencil");
    if (isFree() || (help === "trace" && !show)) for (const t of aims) dotted(g, t, isFree() ? "#c9b3dd" : GUIDE, at.k);
    sheet("pen");
    for (const run of missed) {
      g.strokeStyle = "#ff3b5c66";
      g.lineWidth = 11;
      g.lineCap = "round";
      g.beginPath();
      run.forEach((p) => g.lineTo(...p));
      g.stroke();
    }
    if (show) {
      let left = show.done;
      for (const t of show.aims) {
        if (left <= 0) break;
        const upto = Math.min(1, left / t.pts.length);
        drawLine(g, t, { colour: BLUE, upto });
        if (upto < 1) {
          g.fillStyle = GUIDE;
          g.beginPath();
          g.arc(...t.pts[Math.round((t.pts.length - 1) * upto)], 6, 0, 7);
          g.fill();
        }
        left -= t.pts.length;
      }
    }
    g.restore();
  }, { down, move, up });
  page.style.cursor = "crosshair";
  const where = (x, y) => {
    const at = place(page.clientWidth, page.clientHeight), px = (x - at.x) / at.k;
    return [mirror ? PAGE.w - px : px, (y - at.y) / at.k];
  };
  const press = (e) => (e.pointerType === "pen" && e.pressure ? 0.35 + 1.15 * e.pressure : 1);
  const tidy = (v) => Math.round(v * 10) / 10;
  function down(x, y, e) {
    if (!lesson || live) return false;
    if (e.pointerType === "pen") sawPen = true;
    else if (sawPen && e.pointerType === "touch") return false; // the side of the hand
    e.preventDefault();
    finishShow();
    const [px, py] = where(x, y);
    live = { tool, on: last, size: sizes[tool], step, colour: tool === "pencil" ? PENCIL : colour, p: [tidy(px), tidy(py), tidy(press(e))], open: true, id: e.pointerId };
    if (missed.length) missed = [];
    soon(page);
  }
  function move(x, y, e) {
    if (!live) return;
    const r = page.getBoundingClientRect(), all = e.getCoalescedEvents?.() || [], hold = [1, 0.5, 0.28, 0.16][steady];
    for (const ev of all.length ? all : [e]) {
      const [tx, ty] = where(ev.clientX - r.left, ev.clientY - r.top), n = live.p.length, x0 = live.p[n - 3], y0 = live.p[n - 2];
      live.aim = [tx, ty, press(ev)];
      const nx = x0 + (tx - x0) * hold, ny = y0 + (ty - y0) * hold;
      if (Math.hypot(nx - x0, ny - y0) * scale > 1.2) live.p.push(tidy(nx), tidy(ny), tidy(press(ev)));
    }
    if (live.tool === "eraser") onSheet(live);
    soon(page);
  }
  function up() {
    if (!live) return;
    const s = live;
    live = null;
    if (s.aim && steady) { // the steady line lags behind: let it arrive
      const [x, y, w] = s.aim, n = s.p.length;
      s.p.push(tidy((s.p[n - 3] + x) / 2), tidy((s.p[n - 2] + y) / 2), tidy(w), tidy(x), tidy(y), tidy(w));
    }
    for (const k of ["open", "aim", "id"]) delete s[k];
    strokes.push(s);
    undone = [];
    onSheet(s);
    changed();
  }
  function changed() {
    buttons();
    soon(page);
    clearTimeout(saving);
    saving = setTimeout(keep, 900);
  }
  function undo(from = strokes, to = undone) {
    if (live || !from.length) return;
    to.push(from.pop());
    missed = [];
    redraw();
    changed();
  }

  // ---- keeping
  const file = (id) => `${DIR}/${id}.json`;
  let writing = Promise.resolve();
  function keep() {
    clearTimeout(saving);
    if (!saving || !lesson) return;
    saving = 0;
    const id = lesson.id, data = JSON.stringify({ base, idea: theIdea, strokes });
    writing = writing.then(() => fs.write(file(id), data)).catch((e) => console.warn("The drawing could not be kept.", e));
    return writing;
  }
  app.onEnd(() => {
    keep();
    cancelAnimationFrame(stopShow);
  });
  /** the drawing without its pencil lines and guides */
  function finished(width = 1200) {
    const c = document.createElement("canvas"), k = width / PAGE.w;
    c.width = width;
    c.height = PAGE.h * k;
    const g = c.getContext("2d"), was = scale;
    redraw(k);
    g.fillStyle = "#fff";
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(sheets.brush, 0, 0);
    g.save();
    g.scale(k, k);
    for (const n of lesson.given || []) for (const l of picture.lines(n)) drawLine(g, l);
    g.restore();
    if (!strokes.some((s) => s.tool === "pen")) g.drawImage(sheets.pencil, 0, 0); // (all there is)
    g.drawImage(sheets.pen, 0, 0);
    redraw(was);
    return c;
  }
  async function savePicture() {
    if (!lesson) return;
    const p = await saveFile({ title: "Save Picture", initial: `${lesson.title}.png`, dir: "/Pictures", exts: [".png"], owner: win });
    if (p) await fs.write(p, await toBlob(finished()));
  }

  // ---- the side: the picture to look at, the words, and what to press
  const model = Stage((c, w, ht) => {
    const g = c.ctx;
    c.create_rectangle(0, 0, w, ht, { fill: "#ffffff" });
    if (!lesson || isFree()) return;
    const k = Math.min(w / PAGE.w, ht / PAGE.h);
    if (help === "memory" && !peek && !now()?.colour) return c.create_text(w / 2, ht / 2, { text: "Hold to peek", fill: "#777777" });
    g.save();
    g.translate((w - PAGE.w * k) / 2, (ht - PAGE.h * k) / 2);
    g.scale(k, k);
    if (peek || now()?.colour) drawPicture(g, picture);
    else {
      for (const n of lesson.given || []) for (const l of picture.lines(n)) drawLine(g, l, { colour: "#99939f" });
      for (let i = 0; i < step; i++) for (const l of wanted(lesson, i, picture)) drawLine(g, l, { colour: lesson.steps[i].guides ? "#c5d6ef" : "#99939f" });
      for (const l of aims) drawLine(g, { ...l, width: Math.max(l.width, 4) }, { colour: BLUE });
    }
    g.restore();
  }, { width: 10, height: 10, down() {
    peek = true;
    soon(model);
  }, up() {
    peek = false;
    soon(model);
  } });
  const title = h("div.label.school-title"), words = h("div.label.school-say"), why = h("div.label.small.school-why"), verdict = h("div.label.school-verdict", { role: "status" });
  const text = h("div.school-text", title, words, why, verdict), textBox = Scroller(text);
  const back = Button("◀", () => go(step - 1), { tip: "The step before" }), next = Button("Next", () => go(step + 1), { isDefault: true }), check = Button("Check", look), showMe = Button("Show Me", demo);
  const newIdea = Button("New Idea", () => {
    theIdea = idea();
    tell();
    saving ||= 1;
    keep();
  }), pickBase = Choice(BASES.map((b) => [b[0], b[1]]), "none", (v) => {
    base = v;
    aims = targets();
    saving ||= 1;
    keep();
    soon(page);
  });
  const lessonRow = row(showMe, check), stepRow = row(back, next), freeRow = h("div.col", newIdea, pickBase), acts = h("div.col.school-acts", lessonRow, stepRow, freeRow);
  const side = h("div.school-side", model, textBox, acts);

  function tell() {
    const free = isFree(), s = now(), done = !free && step >= lesson.steps.length;
    title.textContent = free ? lesson.title : done ? `${lesson.title}: finished!` : `${lesson.title}: step ${step + 1} of ${lesson.steps.length}`;
    words.textContent = free ? theIdea || "Draw whatever you like.  If nothing comes to mind, press New Idea; and choose some guides below if you want them." : done ? ending() : s.say;
    why.textContent = (!free && !done && s.why) || "";
    why.hidden = !why.textContent;
    lessonRow.style.display = free || done || s?.colour ? "none" : "";
    stepRow.style.display = free ? "none" : "";
    freeRow.style.display = free ? "" : "none";
    model.style.display = free ? "none" : "";
    next.text = done ? (after() ? "Next Lesson" : "All Lessons") : step === lesson.steps.length - 1 ? "Finish" : "Next";
    back.disabled = step === 0;
    text.scrollTop = 0;
    textBox.content.scrollTop = 0;
  }
  const after = () => LESSONS[LESSONS.indexOf(lesson) + 1];
  function ending() {
    const n = overall(lesson), more = after();
    return [n ? `${stars(n)}  ` : "", "Look at it from a distance, or in the mirror (View menu), and find one thing you would do differently: that is what to practise.", help === "trace" ? "\n\nNext time, set Help to Copy and draw it without the dotted lines." : help === "copy" ? "\n\nNext time, try it From Memory." : "", more ? `\n\nThe next lesson is ${more.title}.` : "\n\nThat was the last lesson.  Now make up a girl of your own, on A Blank Page."].join("");
  }
  const scored = (l) => l.steps.filter((s) => !s.colour).length;
  const overall = (l) => {
    const mine = got[l.id] || [], n = scored(l);
    const sum = mine.reduce((t, v) => t + (v || 0), 0);
    return n && sum ? Math.max(1, Math.floor(sum / n + 0.25)) : 0;
  };

  function go(to) {
    if (!lesson || isFree()) return;
    finishShow();
    if (to > lesson.steps.length) return after() ? open(after()) : home();
    step = Math.max(0, to);
    places[lesson.id] = step >= lesson.steps.length ? 0 : step;
    app.set({ places: { ...places } });
    settle();
  }
  /** make everything fit the step */
  function settle() {
    aims = targets();
    missed = [];
    verdict.textContent = "";
    const s = now();
    if (s) choose(s.guides ? "pencil" : s.colour ? "brush" : "pen", s.colour ? s.palette[0] : "#2b2230");
    tell();
    palette();
    buttons();
    soon(page);
    soon(model);
  }

  // ---- looking at what was drawn
  /** the lines drawn in this step that have not been rubbed out again */
  function remaining(only) {
    const out = [];
    strokes.forEach((s, i) => {
      if (s.tool === "eraser" || s.tool === "brush" || !only(s)) return;
      const rubs = strokes.slice(i + 1).filter((e) => e.tool === "eraser" && e.on === s.tool);
      let run = null;
      for (let a = 0; a < s.p.length; a += 3) {
        const x = s.p[a], y = s.p[a + 1];
        const gone = rubs.some((e) => {
          for (let b = 0; b < e.p.length; b += 3) {
            const x0 = e.p[Math.max(0, b - 3)], y0 = e.p[Math.max(1, b - 2)], dx = e.p[b] - x0, dy = e.p[b + 1] - y0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy || 1)));
            if (Math.hypot(x0 + dx * t - x, y0 + dy * t - y) < e.size / 2) return true;
          }
          return false;
        });
        if (gone) run = null;
        else run ? run.push([x, y]) : out.push((run = [[x, y]]));
      }
    });
    return out;
  }
  /** how a copy, up to a step, lies on the lesson's picture: it may be anywhere on the page */
  const fitted = (upto) => lineUp(remaining((s) => s.step <= upto), lesson.steps.flatMap((_, i) => (i <= upto && strokes.some((s) => s.step === i) ? wanted(lesson, i, picture).map((l) => l.pts) : [])));
  function look() {
    if (!now() || now().colour) return;
    finishShow();
    const mine = remaining((s) => s.step === step), others = lesson.steps.flatMap((_, i) => (i === step ? [] : wanted(lesson, i, picture).map((l) => l.pts)));
    const fit = help !== "trace" && mine.length ? fitted(step) : null;
    const r = compare(mine, aims, { others, fit, reach: help === "trace" ? 13 : 17 });
    verdict.textContent = (r.stars ? stars(r.stars) + "  " : "") + r.say;
    missed = fit ? r.missed.map((l) => l.map(([x, y]) => [(x - fit.dx) / fit.k, (y - fit.dy) / fit.k])) : r.missed;
    if (r.stars) {
      const mineSoFar = [...(got[lesson.id] || [])];
      mineSoFar[step] = Math.max(mineSoFar[step] || 0, r.stars);
      got[lesson.id] = Array.from(mineSoFar, (v) => v || 0);
      app.set({ stars: { ...got } });
    }
    verdict.scrollIntoView?.({ block: "nearest" });
    soon(page);
  }
  function demo() {
    if (show) return finishShow();
    const total = aims.reduce((n, t) => n + t.pts.length, 0);
    if (!total) return;
    missed = [];
    // a copy may be anywhere on the page: show the step where the drawing is
    const fit = help === "trace" ? null : fitted(step - 1);
    show = { done: 0, aims: fit ? aims.map((t) => ({ ...t, pts: t.pts.map(([x, y]) => [(x - fit.dx) / fit.k, (y - fit.dy) / fit.k]) })) : aims };
    showMe.text = "Stop";
    const speed = Math.max(170, total / 9); // points a second: no step takes much over nine
    let before = performance.now(), rest = 1.4;
    const tick = (t) => {
      if (!show || app.ended) return;
      const dt = Math.max(0, Math.min(0.1, (t - before) / 1000));
      before = t;
      if (show.done < total) show.done += dt * speed;
      else rest -= dt;
      if (rest <= 0) return finishShow();
      soon(page);
      stopShow = requestAnimationFrame(tick);
    };
    stopShow = requestAnimationFrame(tick);
  }
  function finishShow() {
    if (!show) return;
    show = null;
    cancelAnimationFrame(stopShow);
    showMe.text = "Show Me";
    soon(page);
  }

  // ---- tools
  const toolButtons = TOOLS.map(([id, name, tip]) => Object.assign(Button(name, () => choose(id), { tip }), { tool: id }));
  const undoButton = Button("Undo", () => undo(), { tip: "Take back the last line" }), swatches = h("div.school-swatches");
  const size = Slider({ min: 1, max: 16, value: 3, page: 4, onchange(v) {
    sizes = { ...sizes, [tool]: v };
    app.set({ sizes });
    soon(dot);
  } }), dot = Stage((c, w, ht) => {
    c.create_rectangle(0, 0, w, ht, { fill: "#ffffff" });
    const r = Math.min(w / 2 - 1, Math.max(0.7, sizes[tool] / 2));
    c.create_oval(w / 2 - r, ht / 2 - r, w / 2 + r, ht / 2 + r, { fill: tool === "pencil" ? PENCIL : tool === "eraser" ? "#c8c4ce" : colour, outline: "#999999" });
  }, { width: 24, height: 24 });
  function choose(id, with_ = null) {
    if (id !== "eraser") last = id;
    tool = id;
    if (with_) colour = with_;
    size.max = MOST[tool];
    size.value = sizes[tool];
    toolButtons.forEach((b) => (b.selected = b.tool === tool));
    mark();
    soon(dot);
  }
  const mark = () => [...swatches.children].forEach((b) => b.classList.toggle("on", b.dataset.colour === colour));
  function palette() {
    const own = lesson?.steps.at(-1)?.palette || [], all = [...new Set([...(now()?.colour ? own : []), ...PLAIN])];
    if (!all.includes(colour)) all.unshift(colour);
    swatches.replaceChildren(...all.map((c) => h("div.school-swatch", { role: "button", ariaLabel: `Colour ${c}`, style: { background: c }, "data-colour": c, onclick() {
      colour = c;
      if (tool === "pencil" || tool === "eraser") choose("pen");
      mark();
      soon(dot);
    } })), h("div.school-swatch.more", { role: "button", ariaLabel: "Another colour", title: "Another colour", async onclick() {
      const c = await askColor(colour, { title: "Colour" });
      if (!c) return;
      colour = c;
      if (tool === "pencil" || tool === "eraser") choose("pen");
      palette();
      soon(dot);
    } }, "…"));
    mark();
  }
  const buttons = () => (undoButton.disabled = !strokes.length);
  const helpWay = Choice(HELPS, help, setHelp);
  function setHelp(v) {
    help = v;
    app.set({ help });
    helpWay.pick(v);
    missed = [];
    verdict.textContent = "";
    if (lesson) tell();
    soon(page);
    soon(model);
  }
  const setMirror = () => {
    mirror = !mirror;
    soon(page);
  };

  // ---- the lessons to choose from
  const shelf = h("div.school-shelf"), thumbs = new Map();
  function thumb(l) {
    if (!thumbs.has(l.id)) {
      const c = document.createElement("canvas"), k = 0.4;
      c.width = PAGE.w * k;
      c.height = PAGE.h * k;
      const g = c.getContext("2d");
      g.fillStyle = "#fff";
      g.fillRect(0, 0, c.width, c.height);
      g.scale(k, k);
      if (l.make) drawPicture(g, l.make());
      else {
        g.fillStyle = "#c9b3dd";
        g.font = "260px sans-serif";
        g.textAlign = "center";
        g.fillText("?", 300, 450);
      }
      thumbs.set(l.id, c);
    }
    return thumbs.get(l.id);
  }
  function fill() {
    const card = (l) => {
      const n = l.free ? 0 : overall(l);
      return h("div.school-card", { role: "button", tabIndex: 0, ariaLabel: l.title, onclick: () => open(l), onkeydown(e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(l);
        }
      } }, thumb(l), h("div.label.small", l.title), h("div.label.small", { ariaLabel: `${n} of 3 stars` }, l.free ? "\u00a0" : stars(n)));
    };
    shelf.replaceChildren(...[...CHAPTERS, ["On Your Own", [FREE]]].flatMap(([name, all]) => [Label(name, { className: "label school-chapter" }), h("div.school-cards", all.map(card))]));
  }
  async function home() {
    keep();
    finishShow();
    lesson = null;
    aims = [];
    fill();
    room.style.display = "none";
    lobby.style.display = "";
    win.title = "Drawing School";
  }
  let asked = 0;
  async function open(l) {
    const mine = ++asked;
    keep();
    await writing;
    let was = null;
    try {
      if (fs.exists(file(l.id))) was = JSON.parse(await fs.text(file(l.id)));
    } catch (e) {
      console.warn("The drawing kept for this lesson could not be read.", e);
    }
    if (mine !== asked || app.ended) return;
    finishShow();
    live = null;
    lesson = l;
    picture = l.make?.() || null;
    strokes = Array.isArray(was?.strokes) ? was.strokes : [];
    undone = [];
    base = BASES.some((b) => b[0] === was?.base) ? was.base : "none";
    theIdea = was?.idea || "";
    pickBase.pick(base);
    step = Math.min(places[l.id] || 0, Math.max(0, l.steps.length - 1));
    if (!strokes.length) step = 0;
    lobby.style.display = "none";
    room.style.display = "";
    win.title = `Drawing School: ${l.title}`;
    if (l.free) choose("pencil");
    redraw();
    settle();
  }
  async function afresh() {
    if (!lesson) return;
    if (strokes.length && !(await confirm(isFree() ? "Take a clean sheet?  This drawing is thrown away." : "Start this lesson again?  Your drawing for it is thrown away; your stars stay.", { yes: "Start Again", owner: win }))) return;
    strokes = [];
    undone = [];
    redraw();
    changed();
    if (isFree()) settle();
    else go(0);
  }

  const lobby = h("div.fill.col.school-lobby", Label("Choose a lesson.  They build on each other, so if you are new to drawing, begin at the top."), Scroller(shelf));
  const bar = h("div.school-bar", Button("Lessons", home), ...toolButtons, undoButton, h("div.school-size", dot, size), swatches, spring(), h("div.row.school-help", Label("Help:"), helpWay));
  const room = h("div.fill.col.school-room", { style: { display: "none" } }, bar, Separator(), h("div.school", page, side));
  const inLesson = () => !!lesson;
  const win = app.window({ title: "Drawing School", width: 900, height: 660, minWidth: 320, minHeight: 360, menus: [
    ["File", () => [{ label: "All Lessons", accel: "Cmd+L", command: home, disabled: !inLesson() }, { label: isFree() ? "Clean Sheet…" : "Start This Lesson Again…", command: afresh, disabled: !inLesson() }, "-",
      { label: "Close", accel: "Cmd+W", command: () => win.close() }, { label: "Save Picture…", accel: "Cmd+S", command: savePicture, disabled: !strokes.length || !inLesson() }, { label: "Print…", accel: "Cmd+P", command: () => printPages([finished()], { margin: "0.5in" }), disabled: !inLesson() }]],
    ["Edit", () => [{ label: "Undo", accel: "Cmd+Z", command: () => undo(), disabled: !inLesson() || !strokes.length }, { label: "Redo", accel: "Cmd+Shift+Z", command: () => undo(undone, strokes), disabled: !inLesson() || !undone.length }]],
    ["Lesson", () => [{ label: "Show Me", command: demo, disabled: !aims.length || isFree() }, { label: "Check", accel: "Cmd+K", command: look, disabled: !aims.length || isFree() }, "-",
      ...HELPS.map(([v, name]) => ({ label: name, check: help === v, command: () => setHelp(v) })), "-", { label: "Forget My Stars…", async command() {
        if (!(await confirm("Forget all your stars?  Your drawings stay.", { yes: "Forget", owner: win }))) return;
        for (const k of Object.keys(got)) delete got[k];
        app.set({ stars: {} });
        lesson ? tell() : fill();
      } }]],
    ["View", () => [{ label: "Mirror", accel: "Cmd+M", check: mirror, command: setMirror }, { label: "Hide the Pencil Lines", check: noPencil, command() {
      noPencil = !noPencil;
      soon(page);
    } }, { label: "Twice as Large", check: zoomed, command() {
      zoomed = !zoomed;
      soon(page);
    } }, "-", ...["Not Steadied", "Steady", "Steadier", "Steadiest"].map((label, i) => ({ label, check: steady === i, command() {
      steady = i;
      app.set({ steady });
    } }))]],
    ["Help", [{ label: "How to Use the Drawing School", command: () => helpWindow(app, "Drawing School Help", HELP, win) }]],
  ] }, lobby, room);
  win.el.addEventListener("keydown", (e) => {
    if (!lesson || e.metaKey || e.ctrlKey || e.altKey || e.target.matches("input, textarea, [role=slider]")) return;
    const n = "1234".indexOf(e.key), by = { "[": -1, "]": 1 }[e.key];
    if (n >= 0 && e.key) choose(TOOLS[n][0]);
    else if (by) size.value = (sizes = { ...sizes, [tool]: Math.max(1, Math.min(MOST[tool], Math.round(sizes[tool]) + by * (tool === "pen" || tool === "pencil" ? 1 : 4))) })[tool];
    else if (e.key === "m") setMirror();
    else if (e.key === "ArrowRight" && !isFree()) go(Math.min(step + 1, lesson.steps.length));
    else if (e.key === "ArrowLeft" && !isFree()) go(step - 1);
    else return;
    e.preventDefault();
    soon(dot);
  });
  fill();
}
