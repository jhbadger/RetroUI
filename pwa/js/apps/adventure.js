// Text Adventures: plays the stories of Infocom, and those written since with Inform, and
// draws a map of them in a window of its own as they are explored.
//
// The machine they run on is in adventure/machine.js; the map is in map.js and mapview.js.
import * as fs from "../fs.js";
import { fromBase64, toBase64 } from "../zip.js";
import { Button, Label, List, Scroller, Var, clamp, h, row, spring } from "../ui.js";
import { alert, askString, confirm, openFile, saveFile } from "../dialogs.js";
import { area } from "../windows.js";
import { menuOpen } from "../menus.js";
import { getTheme } from "../theme.js";
import { beep } from "../sound.js";
import { helpWindow, toBlob } from "./common.js";
import { Machine, StoryError } from "./adventure/machine.js";
import { Screen, plain } from "./adventure/screen.js";
import { Finder, StoryMap, sayWay, split, wayOf } from "./adventure/map.js";
import { MapView } from "./adventure/mapview.js";
import { EXTS, bring, giveStories, readStory, stories } from "./adventure/disk.js";

const HELP = `Playing

Type what you want to do, and press Return:

  look, or l               what is here
  examine lamp, or x lamp  a closer look
  take lamp, drop lamp     and take all
  inventory, or i          what you carry
  north, or n              go there; also s, e, w, ne, nw, se, sw, up, down, in, out
  open, read, light, attack, put lamp in case, ask troll about axe…
  wait, or z; again, or g
  save, restore            into a file, and back

Up and Down bring back what you typed before.  Undo Turn (Ctrl+Z, or Cmd+Z), in the
Story menu, takes back one turn after another, in every story.

When there is more to read than fits, Return or Space, or a tap on More, goes on.
The story is kept when you close it, and goes on from there the next time.

The map

A room is added when you come to it, and a line for the way you went.  A line with an
arrow has been followed one way only.  A broken line is up, down, in, out or some
other way that has no place on a compass.

  drag a room              moves it; its lines come along
  drag beside the rooms    moves the sheet
  wheel, or two fingers    move the sheet, or closer and farther
  double-click a room      walk there, by the ways you know
  right-click, or hold     a menu, for a room or for a line
  Shift-click, Shift-drag  several rooms, to move them together
  Delete                   takes away the line that is chosen, or the rooms
  Ctrl+Z, or Cmd+Z         takes back what you did to the map

Rooms that would be on top of each other are put side by side, so the map of a maze, or
of a house that is bigger inside, needs a hand now and then.  The map is kept with the
story, not with a saved game: it remembers where you have been in all of them.`;
const ABOUT = "Plays stories for the Z-machine, versions 3, 4, 5 and 8: Infocom's, and those made with Inform or ZIL.\n\nZork I, II and III come with it.  They are Copyright © 2025 Microsoft, who gave them to everybody under the MIT licence.  Many more, free to play, are at the Interactive Fiction Archive, ifarchive.org.";
const COLOURS = { 2: "#000000", 3: "#d02020", 4: "#208020", 5: "#c0a000", 6: "#2040c0", 7: "#a020a0", 8: "#108888", 9: "#ffffff", 10: "#b0b0b0", 11: "#808080", 12: "#505050" };
const KEYS = { Enter: 13, Escape: 27, Backspace: 8, Delete: 8, ArrowUp: 129, ArrowDown: 130, ArrowLeft: 131, ArrowRight: 132, F1: 133, F2: 134, F3: 135, F4: 136, F5: 137, F6: 138, F7: 139, F8: 140, F9: 141, F10: 142, F11: 143, F12: 144 };
const FONTS = [["theme", "The Theme's", "var(--if-theme)"], ["book", "Like a Book", 'Georgia, "Times New Roman", serif'], ["plain", "Plain", "Helvetica, Arial, sans-serif"], ["fixed", "Like a Terminal", 'Menlo, Consolas, "DejaVu Sans Mono", "Courier New", monospace']];
const MONO = FONTS[3][2], SIZES = [12, 14, 16, 18, 21, 25], LOG = 60000, TURNS = 200;
const DEAD = /\*{3,}\s+.*\*{3,}|you have died|you are dead/i;
const playing = new Map(); // path -> window

export default async function adventure(app, file) {
  app.aboutText = ABOUT;
  if (file && fs.stat(file)?.dir) file = null;
  if (playing.has(file)) return playing.get(file).activate();

  let m = null, screen = null, path = null, key = "", asks = null, run = 0; // the story; run changes when it does
  let map = null, finder = null, view = null, mapWin = null;
  let log = [], said = "", lastLine = "", before = "", turns = [], queue = [], history = [], back = 0, clock = 0, script = null, over = false;
  const size = new Var(app.get("size", 16)), font = new Var(app.get("font", "theme")), coloured = new Var(app.get("coloured", true)), follow = new Var(app.get("follow", true));
  const touch = matchMedia("(pointer: coarse)").matches;

  // ------------------------------------------------------------- choosing a story
  const list = List([], { render: (p) => h("span", fs.stem(p), h("span.gb-where", fs.dirname(p).slice(1).replaceAll("/", " ▸ "))), onselect: () => (playBtn.disabled = false), onopen: (p) => begin(p) });
  const playBtn = Button("Play", () => list.item && begin(list.item), { isDefault: true, minWidth: 80, disabled: true });
  const home = h("div.gb-home", Label("Choose a story:"), list, row(Button("From This Device…", fromDevice), Button("Open…", choose), spring(), playBtn));
  function refresh() {
    if (m || app.ended) return;
    const was = list.item ?? app.get("last"), all = stories();
    list.setItems(all);
    if (all.length) list.select(Math.max(0, all.indexOf(was)), false);
    playBtn.disabled = !list.item;
  }
  async function fromDevice() {
    const [f] = await fs.pickFromDevice();
    if (f && !app.ended) await begin(await bring(f));
  }
  async function choose() {
    const p = await openFile({ title: "Open a Story", exts: EXTS, owner: win });
    if (p) await begin(p);
  }

  // ------------------------------------------------------------- the page
  const top = h("div.if-top"), lines = h("div.if-lines"), prompt = h("span.if-prompt"), field = h("input.if-in", { type: "text", spellcheck: false, autocomplete: "off", ariaLabel: "What to do" }), now = h("div.if-now", prompt, field);
  for (const [k, v] of [["autocapitalize", "off"], ["autocorrect", "off"], ["enterkeyhint", "go"]]) field.setAttribute(k, v);
  const page = h("div.if-page", lines, now), scroller = Scroller(page), more = h("button.if-more", { hidden: true, onclick: () => (turnPage(), field.focus({ preventScroll: true })) }, "More ▾");
  const tap = (label, code) => h("button.if-key", { onclick: () => press(code), onpointerdown: (e) => e.preventDefault() }, label);
  const pad = h("div.if-pad", { hidden: true }, tap("↑", 129), tap("↓", 130), tap("←", 131), tap("→", 132), tap("Return", 13), tap("Space", 32), tap("Esc", 27));
  const play = h("div.if-play", { hidden: true }, top, h("div.if-room", scroller, more), pad);
  const colour = (n, usual) => (coloured.value && COLOURS[n]) || usual;
  function dress(el, s) {
    if (s.bold) el.style.fontWeight = "bold";
    if (s.italic) el.style.fontStyle = "italic";
    if (s.fixed) el.style.fontFamily = MONO;
    const [fg, bg] = s.reverse ? [colour(s.bg, "var(--if-bg)"), colour(s.fg, "var(--if-fg)")] : [colour(s.fg, ""), s.bg === paper.bg ? "" : colour(s.bg, "")];
    if (fg) el.style.color = fg;
    if (bg) el.style.background = bg;
    return el;
  }
  let paper = plain;
  function dye(style) { // the colours the story cleared the page with
    paper = style;
    play.style.setProperty("--if-bg", colour(style.bg, "var(--field)"));
    play.style.setProperty("--if-fg", colour(style.fg, "var(--field-fg)"));
  }
  const line = () => lines.appendChild(h("div.if-line"));
  /** puts text on the page.  What follows the last end of a line is the prompt, where one types */
  function put(items) {
    for (const it of items) {
      if (it.clear) {
        log = [it];
        dye(it.style);
        lines.replaceChildren();
        prompt.replaceChildren();
        said += "\n";
        continue;
      }
      said += it.text;
      if (m?.transcript) (script ??= { text: "", path: fs.unused(fs.join(fs.dirname(path), fs.stem(path) + " transcript.txt")) }).text += it.text;
      const end = log.at(-1);
      if (end?.text !== undefined && end.style === it.style) end.text += it.text;
      else log.push({ ...it });
      it.text.split("\n").forEach((s, i) => {
        if (i) line().append(...prompt.childNodes);
        if (s) prompt.append(dress(h("span", s), it.style));
      });
    }
    let n = log.reduce((sum, l) => sum + (l.text?.length ?? 0), 0);
    while (n > LOG && log.length > 2) n -= log.splice(log[0].clear ? 1 : 0, 1)[0].text?.length ?? 0;
    while (lines.childElementCount > 3000) lines.firstChild.remove();
  }
  function roof() { // the window above
    const s = screen;
    if (m.version === 3 && s.line) {
      const cut = h("div.if-status", h("span", " " + s.line[0]), h("span", s.line[1] + " "));
      return top.replaceChildren(cut, ...rowsOf(s.upper));
    }
    top.replaceChildren(...rowsOf(s.upper));
  }
  const rowsOf = (rows) => rows.map((r) => {
    const el = h("div.if-row");
    for (let i = 0; i < r.length;) {
      let j = i, s = "";
      while (j < r.length && (r[j][1] === r[i][1] || JSON.stringify(r[j][1]) === JSON.stringify(r[i][1]))) s += r[j++][0];
      el.append(dress(h("span", s), { ...r[i][1], fixed: false }));
      i = j;
    }
    return el;
  });
  const ruler = document.createElement("canvas").getContext("2d");
  let fitted = "";
  function fit() {
    play.style.setProperty("--if-font", FONTS.find(([k]) => k === font.value)?.[2] ?? FONTS[0][2]);
    play.style.setProperty("--if-theme", getTheme().font("text").family);
    play.style.setProperty("--if-size", size.value + "px");
    const wide = top.clientWidth;
    if (!wide) return;
    ruler.font = `100px ${MONO}`;
    const one = ruler.measureText("0").width / 100;
    // stories expect a good number of letters in a row: smaller ones, rather than too few
    const px = clamp(Math.min(size.value - 1, (wide - 2) / 62 / one), 8, 25), cols = clamp(Math.floor((wide - 1) / (px * one)), 30, 250), rows = clamp(Math.floor(play.clientHeight / (size.value * 1.35)), 12, 250);
    play.style.setProperty("--if-small", px + "px");
    if (screen && fitted !== cols + "," + rows) {
      screen.resize(cols, rows);
      m.introduce();
      roof();
    }
    fitted = cols + "," + rows;
    return [cols, rows];
  }
  const atEnd = () => page.scrollTop + page.clientHeight >= page.scrollHeight - 6;
  const showMore = () => (more.hidden = play.hidden || atEnd());
  page.addEventListener("scroll", showMore, { passive: true });
  function turnPage() {
    if (atEnd()) return false;
    page.scrollTop += Math.max(40, page.clientHeight - size.value * 2.5);
    return true;
  }
  let mark = null; // the first line that has not been read
  function scroll() {
    page.scrollTop = page.scrollHeight;
    if (mark?.isConnected) page.scrollTop = Math.min(page.scrollTop, mark.offsetTop - page.offsetTop - 2);
    showMore();
  }

  // ------------------------------------------------------------- the story goes on
  function go() {
    clearTimeout(clock);
    const mine = run;
    let w;
    try {
      w = m.run();
    } catch (e) {
      return broken(e);
    }
    if (w.type === "busy") {
      show();
      return void (clock = setTimeout(() => mine === run && go(), 0));
    }
    asks = w;
    show();
    if (w.type === "save") return keepGame(w.data, mine);
    if (w.type === "restore") return bringBack(mine);
    if (w.type === "quit") return end("The story is over.");
    const char = w.type === "char";
    now.classList.toggle("key", char);
    pad.hidden = !(char && touch);
    field.value = char ? "" : queue.length ? "" : field.value || w.preload;
    if (w.preload && !char) trim(w.preload);
    if (!char) {
      where();
      const s = m.asked((pc) => m.snapshot(pc));
      turns.push({ s, screen: screen.pack(), here: map.here, before, ask: prompt.textContent });
      if (turns.length > TURNS) turns.shift();
      stored = 0;
    }
    scroll();
    if (w.time) tick(w.time * 100, mine);
    if (!char && queue.length) next();
  }
  function trim(s) { // (what is there to be changed is on the page already)
    const span = prompt.lastChild;
    if (span?.textContent.endsWith(s)) span.textContent = span.textContent.slice(0, -s.length);
  }
  function show() {
    put(screen.flow.splice(0));
    roof();
  }
  function tick(ms, mine) {
    clock = setTimeout(() => {
      if (mine !== run || !asks) return;
      if (menuOpen()) return tick(ms, mine);
      let stop;
      try {
        stop = m.interrupt();
      } catch (e) {
        return broken(e);
      }
      const end = atEnd(), typed = field.value;
      if (screen.flow.length) show();
      else roof();
      if (end) scroll();
      if (!stop) return tick(ms, mine);
      if (asks.type === "char") return answer(() => m.key(0));
      field.value = "";
      put([{ text: typed, style: { ...plain, bold: true, fg: paper.fg, bg: paper.bg } }]);
      answer(() => m.line(typed, 0));
    }, Math.max(ms, 20));
  }
  function answer(fn) {
    clearTimeout(clock);
    asks = null;
    said = "";
    screen.seen();
    try {
      fn();
    } catch (e) {
      return broken(e);
    }
    go();
  }
  function broken(e) {
    if (!(e instanceof StoryError)) console.error(e);
    show();
    end(e instanceof StoryError ? e.message : `Something went wrong: ${e.message}`);
  }
  function end(why) {
    asks = null;
    over = true;
    queue = [];
    put([{ text: `\n\n[${why}  Press Return.]`, style: plain }]);
    now.classList.add("key");
    pad.hidden = !touch;
    scroll();
    forget();
  }
  /** a line typed by the player, or for them */
  function say(text) {
    if (asks?.type !== "line") return;
    if (/^\s*undo\s*$/i.test(text) && !m.knows("undo")) return takeBack();
    const typed = text.slice(0, asks.max);
    before = lastLine;
    lastLine = typed;
    if (typed.trim() && history.at(-1) !== typed) history.push(typed);
    back = history.length;
    field.value = "";
    put([{ text: typed, style: { ...plain, bold: true, fg: paper.fg, bg: paper.bg } }, { text: "\n", style: plain }]);
    mark = lines.lastElementChild;
    answer(() => m.line(typed));
  }
  function press(code) {
    if (over) return void (code === 13 && eject());
    if (asks?.type !== "char" || !code) return;
    mark = lines.lastElementChild;
    answer(() => m.key(code));
  }

  // ------------------------------------------------------------- where the player is
  let goal = null; // the room that a step should lead to
  function where() {
    const at = finder.look(), was = map.here;
    if (at) {
      const way = lastLine && !DEAD.test(said) ? wayOf(lastLine, before) : null, got = map.visit(at, way);
      if (got.fresh || got.linked || got.moved) keepMap();
      if (follow.value && got.moved) view?.follow();
      else view?.redraw();
    }
    if (queue.length && (map.here === was || (goal && map.here !== goal))) queue = []; // something is in the way
    lastLine = "";
  }
  function next() {
    const [text, to] = queue.shift();
    goal = to;
    const mine = run;
    setTimeout(() => mine === run && asks?.type === "line" && say(text), 60);
  }
  function walk(id) {
    if (asks?.type !== "line" || id === map.here) return;
    const steps = map.path(map.here, id) ?? map.path(map.here, id, true);
    if (!steps) return beep();
    queue = steps.map(([way, to]) => [sayWay(way), to]);
    next();
  }
  const mapPath = () => `/Documents/.adventure/${key}.map`, statePath = () => `/Documents/.adventure/${key}.state`;
  let mapTimer = 0;
  function keepMap(soon = true) {
    clearTimeout(mapTimer);
    if (soon) return void (mapTimer = setTimeout(() => keepMap(false), 600));
    mapTimer = 0;
    return fs.write(mapPath(), JSON.stringify(map.data())).catch(complain);
  }

  // ------------------------------------------------------------- keeping it
  let stored = 1, complained = false;
  function complain(e) {
    if (!complained && !app.ended) alert(`Your place in the story could not be kept.\n\n${e.message}`, { icon: "stop", owner: win });
    complained = true;
  }
  /** the story as it stands, to go on from another day */
  async function keep() {
    if (!m) return;
    if (script?.text && script.kept !== script.text) await fs.write(script.path, (script.kept = script.text)).catch(complain);
    if (mapTimer) await keepMap(false);
    if (stored || !asks?.from || over) return;
    stored = 1;
    const p = screen.pack(), styles = [], code = (s) => {
      const t = JSON.stringify(s), i = styles.indexOf(t);
      return i >= 0 ? i : styles.push(t) - 1;
    };
    const state = { save: toBase64(m.asked((pc) => m.freeze(pc))), above: { ...p, rows: p.rows.map((r) => [r.map(([c]) => c).join(""), r.map(([, s]) => code(s))]), now: code(p.now) },
      log: log.map((l) => (l.clear ? [code(l.style)] : [code(l.style), l.text])), styles, transcript: m.transcript, history: history.slice(-50) };
    await fs.write(statePath(), JSON.stringify(state)).catch(complain);
  }
  app.every(5000, () => m && !stored && keep());
  async function forget() {
    stored = 1;
    if (key && fs.exists(statePath())) await fs.write(statePath(), "").catch(() => {});
  }
  function goOn(state) {
    const s = JSON.parse(state), styles = s.styles.map((t) => ({ ...plain, ...JSON.parse(t) }));
    m.thaw(fromBase64(s.save));
    m.transcript = s.transcript;
    screen.unpack({ ...s.above, now: styles[s.above.now], rows: s.above.rows.map(([t, c]) => [...t].map((ch, i) => [ch, styles[c[i]]])) });
    screen.flow = [];
    const script0 = m.transcript;
    m.transcript = false; // (it is in the transcript already)
    put(s.log.map(([c, text]) => (text === undefined ? { clear: true, style: styles[c] } : { text, style: styles[c] })));
    m.transcript = script0;
    history = s.history;
    back = history.length;
  }

  // ------------------------------------------------------------- beginning, and stopping
  async function begin(p, fresh = false) {
    if (playing.has(p) && playing.get(p) !== win) return playing.get(p).activate();
    let data, next, sheet;
    try {
      await keep();
      data = await readStory(p);
      home.hidden = true;
      play.hidden = false;
      const [cols, rows] = fit() ?? [80, 25];
      sheet = new Screen(cols, rows);
      sheet.beep = () => beep();
      next = new Machine(data, sheet);
    } catch (e) {
      home.hidden = !(play.hidden = !m);
      return alert(`“${fs.base(p)}” could not be played.\n\n${e.message}`, { icon: "stop", owner: win });
    }
    if (app.ended) return;
    run++;
    clearTimeout(clock);
    playing.delete(path);
    playing.set(p, win);
    [m, screen, path, asks, over, script, stored] = [next, sheet, p, null, false, null, 1];
    [log, said, lastLine, before, turns, queue, history, back, mark] = [[], "", "", "", [], [], [], 0, null];
    const serial = String.fromCharCode(...data.subarray(0x12, 0x18)).replace(/[^\w]/g, "_");
    key = `${(data[2] << 8) | data[3]}-${serial}-${((data[0x1c] << 8) | data[0x1d]).toString(16)}`;
    finder = new Finder(m);
    let old = null;
    try {
      if (fs.exists(mapPath())) old = JSON.parse(await fs.text(mapPath()));
    } catch { /* a new one, then */ }
    map = new StoryMap(old);
    field.value = "";
    win.title = fs.stem(p);
    app.set({ last: p });
    if (!fresh && fs.exists(statePath())) {
      const state = await fs.text(statePath());
      try {
        if (state) goOn(state);
      } catch (e) {
        console.warn("It begins again: where it was could not be read.", e);
        m.restart();
      }
    }
    if (mapWin || app.get("map", true)) openMap(); // (behind the story, where there is no room beside it)
    win.focusEl = field;
    if (!touch) field.focus({ preventScroll: true });
    go();
    page.scrollTop = page.scrollHeight;
    showMore();
  }
  async function eject() {
    await keep();
    run++;
    clearTimeout(clock);
    playing.delete(path);
    m = screen = path = asks = map = null;
    over = false;
    mapWin?.destroy();
    win.title = "Text Adventures";
    home.hidden = false;
    play.hidden = true;
    win.focusEl = list.list;
    refresh();
    list.list.focus();
  }
  async function again() {
    if (!(await confirm("Begin the story again?  What has not been saved is lost.  The map stays.", { yes: "Begin Again", owner: win }))) return;
    await forget();
    await begin(path, true);
  }
  function takeBack() {
    if (!m || turns.length < (over ? 1 : 2)) return beep();
    if (!over && asks?.type === "line") turns.pop(); // (the turn that is being asked for)
    const { s, screen: above, here, before: b, ask } = turns.pop();
    run++;
    clearTimeout(clock);
    m.goBack(s);
    screen.unpack(above);
    [asks, over, queue, lastLine, before] = [null, false, [], "", b];
    map.here = map.rooms.has(here) ? here : map.here;
    field.value = "";
    put([{ text: `\n[The last turn is taken back.]\n\n${ask}`, style: plain }]);
    mark = null;
    go();
    if (follow.value) view?.follow();
  }
  async function keepGame(data, mine) {
    const p = await saveFile({ title: "Save the Game", initial: fs.unused(fs.join(fs.dirname(path), fs.stem(path) + ".qzl")), exts: [".qzl", ".sav"], owner: win });
    let ok = false;
    if (p) try {
      await fs.write(p, data);
      ok = true;
    } catch (e) {
      await alert(`The game could not be saved.\n\n${e.message}`, { icon: "stop", owner: win });
    }
    if (mine === run && m) answer(() => m.saved(ok));
  }
  async function bringBack(mine) {
    const p = await openFile({ title: "Go On with a Saved Game", exts: [".qzl", ".sav"], dir: fs.dirname(path), owner: win });
    let data = null;
    if (p) try {
      data = await fs.bytes(p);
      m.checkSave(data);
    } catch (e) {
      data = null;
      await alert(`“${fs.base(p)}” could not be used.\n\n${e.message}`, { icon: "stop", owner: win });
    }
    if (mine === run && m) answer(() => m.restored(data));
  }

  // ------------------------------------------------------------- keys
  field.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing || menuOpen()) return;
    e.stopPropagation(); // (not to a dialog that this key opens)
    const k = e.key, page1 = { PageUp: -1, PageDown: 1 }[k];
    const reading = !field.value && (k === "Enter" || k === " ") && turnPage();
    if (page1) page.scrollTop += page1 * (page.clientHeight - 40);
    if (page1 || reading) return e.preventDefault();
    if (over || asks?.type === "char") {
      if (!KEYS[k]) return;
      e.preventDefault();
      return press(KEYS[k]);
    }
    if (asks?.type !== "line") return k === "Enter" && e.preventDefault();
    const code = KEYS[k];
    if (k === "Enter") {
      e.preventDefault();
      const [first, ...rest] = split(field.value);
      queue = rest.map((s) => [s, null]);
      goal = null;
      say(first);
    } else if (code && k !== "Backspace" && k !== "Delete" && (asks.ends.includes(code) || (asks.ends.includes(255) && code > 128))) {
      e.preventDefault();
      const typed = field.value;
      field.value = "";
      answer(() => m.line(typed, code));
    } else if (k === "ArrowUp" || k === "ArrowDown") {
      e.preventDefault();
      back = clamp(back + (k === "ArrowUp" ? -1 : 1), 0, history.length);
      field.value = history[back] ?? "";
      field.setSelectionRange(field.value.length, field.value.length);
    }
  });
  field.addEventListener("input", () => {
    if (over || asks?.type === "char") {
      const [ch] = field.value;
      field.value = "";
      if (ch && !over) press(m.zsciiOf(ch));
    } else if (!atEnd()) {
      page.scrollTop = page.scrollHeight;
      mark = null;
    }
  });
  let pressed = null;
  play.addEventListener("pointerdown", (e) => (pressed = [e.clientX, e.clientY]));
  play.addEventListener("click", (e) => { // a click anywhere is for typing, unless it was to choose text
    if (e.target.closest("button") || !pressed || Math.hypot(e.clientX - pressed[0], e.clientY - pressed[1]) > 6 || String(getSelection())) return;
    if (over || !(turnPage() && touch)) field.focus({ preventScroll: true });
  });

  // ------------------------------------------------------------- the map's window
  const it = (label, command, accel, rest) => ({ label, command, accel, ...rest });
  const edit = (fn) => {
    map.keep();
    fn();
    keepMap();
    view.redraw();
  };
  const only = () => (view.chosen.length === 1 ? map.rooms.get(view.chosen[0]) : null);
  async function rename() {
    const r = only(), s = r && (await askString("Name of the room, on the map:", { initial: r.name, owner: mapWin }));
    if (s?.trim()) edit(() => (map.rooms.get(r.id).name = s.trim()));
  }
  async function note() {
    const r = only(), s = r && (await askString(`A note about “${r.name}”:`, { initial: r.note ?? "", owner: mapWin }));
    if (r && s !== null && s !== undefined) edit(() => (map.rooms.get(r.id).note = s.trim()));
  }
  function remove() {
    const ids = view.chosen, l = view.link;
    if (l) edit(() => map.unlink(l));
    else if (ids.length) edit(() => ids.forEach((id) => map.remove(id)));
    view.link = null;
  }
  const roomMenu = (room) => [it("Walk Here", () => walk(room.id), null, { disabled: asks?.type !== "line" || room.id === map.here || !map.path(map.here, room.id, true) }), "-",
    it("Rename…", rename, null, { disabled: !only() }), it("Note…", note, null, { disabled: !only() }), "-", it(view.chosen.length > 1 ? "Remove Rooms" : "Remove Room", remove)];
  const sheetMenu = () => [it("Undo", undoMap, null, { disabled: !map.past.length }), "-", it("Show All", () => view.fit()), it("Show Where I Am", () => view.centre()), "-", it("Straighten Up", straighten)];
  const viewMenu = ({ room, link }) => (room ? roomMenu(room) : link ? [it(`Remove the Way ${view.says(link).replace(/^./, (c) => c.toUpperCase())}`, () => ((view.link = link), remove()))] : sheetMenu());
  function undoMap() {
    if (!map.undo()) return;
    view.link = null;
    keepMap();
    view.redraw();
  }
  const straighten = () => edit(() => {
    map.straighten();
    view.fit();
  });
  async function newMap() {
    if (!(await confirm("Throw the map away, and begin a new one from here?", { yes: "New Map", owner: mapWin }))) return;
    edit(() => {
      const at = map.rooms.get(map.here);
      map.rooms.clear();
      if (at) map.rooms.set(at.id, { ...at, x: 0, y: 0, exits: {} });
    });
    view.centre();
  }
  async function picture() {
    const p = await fs.write(fs.unused(`/Pictures/Map of ${fs.stem(path)}.png`), await toBlob(view.picture()));
    await alert(`The map is ${fs.base(p)}, in Pictures.`, { owner: mapWin });
  }
  function places() { // the story and its map beside each other, or one above the other
    const a = area();
    if (a.w >= 860) {
      const w = Math.min(Math.round(a.w * 0.54), 760), x = Math.max(0, Math.round((a.w - w - Math.min(a.w - w, 700)) / 2));
      return { story: { x, y: 6, width: w - 14, height: Math.min(a.h - 60, 760) }, map: { x: x + w, y: 6, width: Math.min(a.w - w, 700) - 14, height: Math.min(a.h - 60, 760) } };
    }
    if (a.h >= 860) return { story: { x: 0, y: 0, width: a.w, height: Math.round(a.h * 0.56) - 60 }, map: { x: 0, y: Math.round(a.h * 0.56), width: a.w, height: Math.round(a.h * 0.44) - 60 } };
    return { story: { x: 0, y: 0, width: a.w, height: a.h - 50 }, map: { x: 0, y: 0, width: a.w, height: a.h - 50 } };
  }
  function openMap(front = false) {
    const had = mapWin && !mapWin.closed;
    view = MapView(map, { changed: () => keepMap(), walk, menu: viewMenu });
    if (had) {
      mapWin.body.replaceChildren(view);
      mapWin.title = `Map of ${fs.stem(path)}`;
      mapWin.focusEl = view.canvas;
      return front && mapWin.activate();
    }
    const none = () => !view?.chosen.length && !view?.link;
    mapWin = app.window({ title: `Map of ${fs.stem(path)}`, minWidth: 160, minHeight: 120, ...places().map, menus: [
      ["Map", [it("Show All", () => view.fit(), "Cmd+0"), it("Show Where I Am", () => view.centre(), "Cmd+J"), it("Closer", () => view.zoom(1.25), "Cmd+="), it("Farther", () => view.zoom(0.8), "Cmd+-"), it("Actual Size", () => view.actual()), "-",
        it("Follow Me", () => app.set({ follow: follow.value }), null, { check: follow }), "-", it("Save Picture", picture), it("New Map…", newMap), "-", it("Close", () => mapWin.close(), "Cmd+W")]],
      ["Edit", [it("Undo", undoMap, "Cmd+Z", { disabled: () => !map?.past.length }), "-", it("Rename Room…", rename, "Cmd+R", { disabled: () => !only() }), it("Note…", note, "Cmd+E", { disabled: () => !only() }), it("Remove", remove, null, { disabled: none }), "-",
        it("Select All", () => (view.chosen = [...map.rooms.keys()]), "Cmd+A"), it("Straighten Up", straighten)]],
      ["Story", [it("Go to the Story", () => win.activate(), "Cmd+M")]],
    ] }, view);
    mapWin.focusEl = view.canvas;
    mapWin.onkey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (["Delete", "Backspace"].includes(e.key) && !none()) return e.preventDefault(), remove();
      if (e.key.length === 1 && asks) { // it is meant for the story
        win.activate();
        field.focus({ preventScroll: true });
      }
    };
    mapWin.onclose = () => {
      app.set({ map: false });
      return true;
    };
    mapWin.ondestroy = () => (mapWin = view = null);
    if (!front) win.activate();
  }
  function showMap() {
    app.set({ map: true });
    if (mapWin) mapWin.activate();
    else openMap(true);
  }

  // ------------------------------------------------------------- the window
  const off = () => !m, typing = () => asks?.type === "line";
  const dressUp = () => {
    app.set({ size: size.value, font: font.value, coloured: coloured.value });
    fit();
    if (!m) return;
    const all = log, old = said;
    prompt.replaceChildren();
    const was = m.transcript;
    m.transcript = false;
    lines.replaceChildren();
    log = [];
    put(all);
    m.transcript = was;
    said = old;
    roof();
    scroll();
  };
  const bigger = (d) => {
    size.value = SIZES[clamp(SIZES.findIndex((s) => s >= size.value) + d, 0, SIZES.length - 1)];
    dressUp();
  };
  const win = app.window({ title: "Text Adventures", minWidth: 240, minHeight: 200, ...places().story, menus: [
    ["File", [it("Open…", choose, "Cmd+O"), it("From This Device…", fromDevice), it("Choose Another", eject, null, { disabled: off }), "-", it("Close", () => win.close(), "Cmd+W")]],
    ["Story", () => [it("Undo Turn", takeBack, "Cmd+Z", { disabled: () => !m || turns.length < (over ? 1 : 2) }), "-", it("Save Game…", () => say("save"), "Cmd+S", { disabled: () => !typing() }), it("Restore Game…", () => say("restore"), null, { disabled: () => !typing() }), it("Begin Again…", again, null, { disabled: off }), "-",
      it("Keep a Transcript", () => (m.transcript = !m.transcript), null, { check: () => !!m?.transcript, disabled: off }), "-", it("How to Play…", () => helpWindow(app, "How to Play", HELP, win))]],
    ["View", () => [it("Show Map", showMap, "Cmd+M", { disabled: off }), "-", it("Bigger Text", () => bigger(1), "Cmd+=", { disabled: () => size.value >= SIZES.at(-1) }), it("Smaller Text", () => bigger(-1), "Cmd+-", { disabled: () => size.value <= SIZES[0] }), "-",
      ...FONTS.map(([value, label]) => it(label, dressUp, null, { radio: font, value })), "-", it("The Story's Colours", dressUp, null, { check: coloured })]],
  ] }, home, play);
  win.focusEl = list.list;
  win.onresize = () => {
    const end = atEnd();
    fit();
    if (end) page.scrollTop = page.scrollHeight;
    showMore();
  };
  win.onkey = (e) => {
    if (!m || document.activeElement === field || e.metaKey || e.ctrlKey || e.altKey) return;
    field.focus({ preventScroll: true }); // (the key then goes there)
    if (KEYS[e.key]) field.dispatchEvent(new KeyboardEvent("keydown", { key: e.key, cancelable: true }));
  };
  win.onclose = async () => {
    await keep();
    return true;
  };
  win.ondestroy = () => mapWin?.destroy();
  const away = () => document.visibilityState === "hidden" && keep(); // (a phone may never come back)
  document.addEventListener("visibilitychange", away);
  app.onTheme(() => {
    if (m) dressUp();
    view?.redraw();
  });
  app.onEnd(fs.onFiles(refresh));
  app.onEnd(() => {
    run++;
    clearTimeout(clock);
    document.removeEventListener("visibilitychange", away);
    playing.delete(path);
  });
  app.adventure = { get m() { return m; }, get map() { return map; }, get view() { return view; }, get asks() { return asks; } }; // (for the tests)
  await giveStories(app);
  if (app.ended) return;
  if (file) await begin(file);
  if (!m) {
    refresh();
    list.list.focus();
  }
}
