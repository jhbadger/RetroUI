// Tracker: music written in columns, one for each channel, in the manner of the Amiga's trackers.
import * as fs from "../fs.js";
import * as d from "../draw.js";
import { isMono } from "../appearance.js";
import { make_font } from "../tkcanvas.js";
import { getTheme } from "../theme.js";
import { Button, Check, Label, List, Progress, Stage, Var, clamp, col, h, soon, spring } from "../ui.js";
import { popup } from "../menus.js";
import { alert, askForm, askString, dialog, openFile, saveFile } from "../dialogs.js";
import { Choice, Doc, helpWindow } from "./common.js";
import { EFFECTS, HIGH, LOW, MOST_BYTES, Player, ROWS, SAMPLES, Song, describe, emptySample, noteName, toWav } from "./tracker-engine.js";
import { KIT, fromKit, starterKit } from "./tracker-sounds.js";
import { SONGS } from "./tracker-songs.js";
import { Speaker, decode } from "./tracker-audio.js";
import { fill, soundWindow } from "./tracker-wave.js";

const frame = (c, x, y, x1, y1, color) => d.frame(c, x, y, x1 - 1, y1 - 1, color);
const SOUND_FILES = [".wav", ".mp3", ".ogg", ".m4a", ".aac", ".flac", ".opus"];
const AT = [0, 3.5, 4.5, 6, 7, 8], WIDE = [3, 1, 1, 1, 1, 1], CELL = 10, GUTTER = 2.8; // where a channel's six fields are, in letters
const LOWER = "ZSXDCVGBHNJM,L.;/", UPPER = "Q2W3ER5T6Y7UI9O0P"; // two rows of piano on the computer's keys
const CODES = { Comma: ",", Period: ".", Semicolon: ";", Slash: "/" };
const SHORT = ["Chord", "Up", "Down", "Glide", "Vib", "Gl+V", "Vib+V", "Trem", "Place", "Start", "Fade", "Jump", "Vol", "Next", "More", "Speed"]; // the effects, on small keys
const HEXES = "0123456789ABCDEF", hex = (n, w = 2) => n.toString(16).toUpperCase().padStart(w, "0"), two = (n) => String(n).padStart(2, "0");
const KEYS = `Notes
    Z S X D C V G B H N J M     an octave, from C
    Q 2 W 3 E R 5 T 6 Y 7 U     the next one up
    F1, F2                      low octaves, high octaves

The numbers and letters after a note are typed: 0 to 9 and A to F.

Moving
    arrows, Page Up, Page Down, Home, End
    Tab, Shift+Tab              the next channel, the one before
    Shift and arrows            choose a block (or drag with the mouse)

Changing
    Delete                      clears what the cursor is on
    Backspace                   goes up a row, and clears it
    Insert                      pushes the rest of the channel down
    Shift+Delete                pulls it up

Playing
    Space                       plays this pattern, or stops
    Enter                       plays the song from here
    F5  F6  F7  F8              the song, the pattern, from here, stop

With a finger: drag the pattern up and down, tap to put the cursor somewhere, and play notes on the piano.  On a number, the piano gives way to sixteen keys for typing it.  Tap a channel's name to silence it.`;
const ABOUT = `A song is a list of patterns.  A pattern has 64 rows, played from the top down, and a column for each channel.  A channel plays one note at a time.

In a column, C-2 05 C30 means: play C-2 with sound 05, and do C30, which is effect C (the volume) with the value 30.  Values are counted in sixteens, as computers do: 40 is 64, as loud as can be.

There are usually four rows to a beat.\n\nThe effects, with their value xy:\n`;

export default async function tracker(app, file) {
  let song = starterKit(new Song()), pat = 0, order = 0, row = 0, ch = 0, field = 0, sample = 1, sel = null, clip = null, left = 0;
  let playing = null, now = null, lit = [], sounds = null, lastKind = "", undo = [], redo = [];
  const speaker = new Speaker(), write = new Var(true), marking = new Var(false), spread = new Var(app.get("spread", 0.5)), muted = new Set(), held = new Map(), down = new Set();
  let octave = app.get("octave", 1), step = app.get("step", 1);
  app.aboutText = "Writes music in patterns, in the manner of the Amiga's trackers.  It opens and saves their .mod files.";
  app.onEnd(() => speaker.end());

  // ---- changing the song
  const keep = (kind = "") => { // (a slider being dragged is one change, not fifty)
    if (kind && kind === lastKind) return;
    lastKind = kind;
    undo.push(song.snapshot());
    if (undo.length > 200) undo.shift();
    redo = [];
  };
  const alter = (fn, kind) => {
    keep(kind);
    fn();
    doc.touch();
    changed();
  };
  function back(from, to) {
    if (!from.length) return;
    to.push(song.snapshot());
    const was = song.channels;
    song.restore(from.pop());
    if (song.channels !== was) stop();
    lastKind = "";
    doc.touch();
    changed();
  }
  const cell = () => song.at(pat, row, ch);

  // ---- playing
  function play(how) { // "song" from the top, "here", or "pattern"
    speaker.hush();
    const p = new Player(song);
    p.muted = muted;
    p.spread = spread.value;
    if (how === "pattern") p.start({ pattern: pat }).arrive(Math.max(0, song.orders.indexOf(pat)));
    else p.start(how === "song" ? {} : { order, row }).arrive(how === "song" ? 0 : order, how === "song" ? 0 : row);
    playing = how === "pattern" ? "pattern" : "song";
    now = null;
    sel = null;
    speaker.play(p);
    changed();
    cancelAnimationFrame(play.frame);
    play.frame = requestAnimationFrame(follow);
  }
  function stop() {
    speaker.stop();
    speaker.hush();
    playing = null;
    now = null;
    lit = [];
    changed();
  }
  function follow() {
    if (!playing || app.ended) return;
    const r = speaker.heard();
    if (r) {
      now = r;
      row = r.row;
      pat = r.pattern;
      if (playing === "song" && order !== r.order) {
        order = r.order;
        soon(strip);
      }
      r.struck.forEach((v, i) => v && (lit[i] = v / 64));
      tell();
      soon(grid);
    } else if (speaker.finished) return void stop();
    lit = lit.map((v) => (v > 0.02 ? v * 0.93 : 0));
    soon(heads);
    play.frame = requestAnimationFrame(follow);
  }
  function go(o) { // to a position of the song
    order = clamp(o, 0, song.orders.length - 1);
    pat = song.orders[order];
    sel = null;
    if (playing === "song") {
      row = 0;
      play("here");
    } else if (playing) play("pattern");
    else changed();
  }

  // ---- what is drawn
  const paper = () => {
    const mono = isMono(getTheme());
    return mono ? { mono, bg: "#ffffff", beat: "#ffffff", bar: "#ffffff", dim: "#000000", note: "#000000", smp: "#000000", eff: "#000000", row: "#000000", now: "#d0d0d0", line: "#000000", sel: "#b0b0b0", on: "#000000", onfg: "#ffffff", lamp: "#000000" }
      : { mono, bg: "#0b0e18", beat: "#121829", bar: "#1a2340", dim: "#46506e", note: "#f2f4ff", smp: "#6cd0e8", eff: "#f0b050", row: "#8c98bc", now: "#2c3d72", line: "#29324f", sel: "#5a3c7c", on: "#ffffff", onfg: "#0b0e18", lamp: "#58d878" };
  };
  const coarse = matchMedia("(pointer: coarse)").matches;
  let look = null;
  function measure(w) { // letters as big as leaves room for the channels, or for as many as can be read
    const key = w + "/" + song.channels;
    if (look?.key === key) return look;
    const fam = ["Menlo", "Consolas", "DejaVu Sans Mono", "Droid Sans Mono", "monospace"], ratio = make_font(fam, 100).measure("0".repeat(20)) / 2000;
    const px = clamp(Math.floor((w / (GUTTER + CELL * song.channels) / ratio) * 2) / 2, 11.5, coarse ? 18 : 16), cw = px * ratio;
    return (look = { key, cw, font: make_font(fam, px), bold: make_font(fam, px, "bold"), rh: Math.max(Math.round(px * 1.35), coarse ? 21 : 0), most: Math.max(0, (GUTTER + CELL * song.channels) * cw - w) });
  }
  const chX = (k, c) => (GUTTER + CELL * c) * k.cw - left;
  function reveal(k, w) { // the cursor's channel has to be seen
    const x = (GUTTER + CELL * ch) * k.cw;
    left = clamp(left, Math.min(k.most, Math.max(0, x + CELL * k.cw - w)), Math.max(0, x - GUTTER * k.cw));
    left = clamp(left, 0, k.most);
  }
  const heads = Stage((c, w, ht) => {
    const k = measure(w), p = paper(), font = getTheme().font("small");
    fill(c, 0, 0, w, ht, p.bg);
    for (let i = 0; i < song.channels; i++) {
      const x = Math.round(chX(k, i)), x1 = Math.round(chX(k, i + 1)) - 3, off = muted.has(i), label = off ? `${i + 1} silent` : k.cw * CELL > 74 ? `Channel ${i + 1}` : String(i + 1);
      if (x1 < GUTTER * k.cw) continue;
      fill(c, x, 2, x1, ht - 2, off ? (p.mono ? "#ffffff" : "#3a2630") : p.mono ? "#ffffff" : p.bar);
      if (p.mono) frame(c, x, 2, x1, ht - 2, "#000000");
      d.text(c, x + 5, ht / 2 - 2, label, font, off ? p.dim : p.row, "w");
      if (!off && lit[i] > 0.02) fill(c, x + 2, ht - 6, x + 2 + Math.round((x1 - x - 4) * lit[i]), ht - 3, p.lamp);
    }
    fill(c, 0, 0, Math.floor(GUTTER * k.cw) - 2, ht, p.bg);
  }, { height: 25, down(x) {
    const k = measure(heads.clientWidth), i = Math.floor((x + left) / k.cw - GUTTER) / CELL;
    const n = Math.floor(i);
    if (x < GUTTER * k.cw || n < 0 || n >= song.channels) return;
    muted.has(n) ? muted.delete(n) : muted.add(n);
    soon(heads);
    soon(grid);
  } });
  Object.assign(heads.style, { width: "100%", flex: "none" });

  const block = () => sel && { r0: Math.min(sel.r0, sel.r1), r1: Math.max(sel.r0, sel.r1), c0: Math.min(sel.c0, sel.c1), c1: Math.max(sel.c0, sel.c1) };
  const grid = Stage((c, w, ht) => {
    const k = measure(w), p = paper(), g = c.ctx, mid = Math.floor((ht - k.rh) / 2), b = block(), data = song.patterns[pat];
    if (!drag0) reveal(k, w);
    fill(c, 0, 0, w, ht, p.bg);
    const asc = Math.round((k.rh - k.font.metrics("linespace")) / 2 + k.font.metrics("ascent")), end = Math.min(w, chX(k, song.channels));
    const say = (s, x, y, color, font = k.font) => {
      g.font = font.css;
      g.fillStyle = color;
      g.fillText(s, x, y + asc);
    };
    g.textBaseline = "alphabetic";
    for (let r = Math.max(0, row - Math.ceil(mid / k.rh)); r < ROWS; r++) {
      const y = mid + (r - row) * k.rh;
      if (y > ht) break;
      const bg = r === row ? p.now : r % 16 === 0 ? p.bar : r % 4 === 0 ? p.beat : null;
      if (bg) fill(c, 0, y, Math.max(end, 0), y + k.rh, bg);
      for (let i = 0; i < song.channels; i++) {
        const x = chX(k, i);
        if (x > w || x + CELL * k.cw < 0) continue;
        if (b && r >= b.r0 && r <= b.r1 && i >= b.c0 && i <= b.c1) fill(c, x - k.cw * 0.5, y, x + k.cw * 9.5, y + k.rh, p.sel);
        const at = (r * song.channels + i) * 4, note = data?.[at], s = data?.[at + 1], e = data?.[at + 2], v = data?.[at + 3], off = muted.has(i);
        say(note ? noteName(note) : p.mono ? " - " : "···", x, y, off || !note ? p.dim : p.note, note ? k.bold : k.font);
        say(s ? two(s) : p.mono ? "" : "··", x + AT[1] * k.cw, y, off || !s ? p.dim : p.smp);
        say(e || v ? hex(e, 1) + hex(v) : p.mono ? "" : "···", x + AT[3] * k.cw, y, off || !(e || v) ? p.dim : p.eff);
        if (r === row && i === ch) {
          const cx = x + AT[field] * k.cw, val = [note ? noteName(note) : "---", s ? two(s)[0] : "0", s ? two(s)[1] : "0", hex(e || 0, 1), hex(v || 0)[0], hex(v || 0)[1]][field];
          fill(c, cx - 1, y + 1, cx + WIDE[field] * k.cw + 1, y + k.rh - 1, write.value ? p.on : p.dim);
          say(val, cx, y, p.onfg, k.bold);
        }
      }
    }
    // the numbers of the rows stay where they are when the channels are moved sideways
    const gut = Math.floor((GUTTER - 0.5) * k.cw);
    fill(c, 0, 0, gut, ht, p.bg);
    for (let r = Math.max(0, row - Math.ceil(mid / k.rh)); r < ROWS && mid + (r - row) * k.rh <= ht; r++) say(two(r), k.cw * 0.2, mid + (r - row) * k.rh, r % 4 ? p.dim : p.row);
    for (let i = 0; i <= song.channels; i++) if (chX(k, i) - k.cw / 2 >= gut - 1) fill(c, Math.round(chX(k, i) - k.cw / 2), 0, Math.round(chX(k, i) - k.cw / 2) + 1, ht, p.line);
  }, { down: press, move: dragged, up: release, wheel: (x, y, e) => !playing && Math.abs(e.deltaY) > 1 && move(Math.sign(e.deltaY) * (e.deltaMode ? 1 : Math.max(1, Math.round(Math.abs(e.deltaY) / 60))), true) });
  let drag0 = null;
  function spot(x, y) {
    const k = measure(grid.clientWidth), mid = Math.floor((grid.clientHeight - k.rh) / 2), at = (x + left) / k.cw - GUTTER, c = clamp(Math.floor((at + 0.5) / CELL), 0, song.channels - 1), in_ = at - c * CELL;
    let f = 0;
    AT.forEach((a, i) => in_ >= a - 0.25 && (f = i));
    return { row: clamp(row + Math.floor((y - mid) / k.rh), 0, ROWS - 1), ch: c, field: f };
  }
  function press(x, y, e) {
    drag0 = { x, y, row, left, finger: e.pointerType !== "mouse", at: spot(x, y), moved: false };
  }
  function dragged(x, y) {
    const k = measure(grid.clientWidth);
    if (!drag0.moved && Math.hypot(x - drag0.x, y - drag0.y) < 7) return;
    drag0.moved = true;
    if (drag0.finger) {
      left = clamp(drag0.left - (x - drag0.x), 0, k.most);
      if (!playing) row = clamp(drag0.row - Math.round((y - drag0.y) / k.rh), 0, ROWS - 1);
      soon(heads);
    } else if (!playing) {
      const to = spot(x, y);
      sel = { r0: drag0.at.row, c0: drag0.at.ch, r1: to.row, c1: to.ch };
    }
    tell();
    soon(grid);
  }
  function release(x, y, e) {
    const was = drag0;
    drag0 = null;
    if (was.moved || e.type === "pointercancel") {
      if (was.finger && was.left !== left) { // the cursor comes along, or the view would jump back to it
        const k = measure(grid.clientWidth), w = grid.clientWidth;
        while (ch < song.channels - 1 && chX(k, ch) < GUTTER * k.cw - 1) ch++;
        while (ch > 0 && chX(k, ch + 1) > w + 1) ch--;
      }
      return void changed();
    }
    const from = sel && marking.value ? sel : { r0: row, c0: ch };
    if (!playing) row = was.at.row;
    ch = was.at.ch;
    field = was.finger ? [0, 1, 1, 3, 3, 3][was.at.field] : was.at.field; // (a finger is wider than a number)
    sel = marking.value || (e.shiftKey && !playing) ? { r0: from.r0, c0: from.c0, r1: row, c1: ch } : null;
    changed();
  }

  // ---- the song's list of patterns
  const BOX = 34;
  const strip = Stage((c, w, ht) => {
    const p = paper(), f = make_font(["Menlo", "Consolas", "DejaVu Sans Mono", "monospace"], 13, "bold"), x0 = stripX(w);
    fill(c, 0, 0, w, ht, p.bg);
    song.orders.forEach((o, i) => {
      const x = x0 + i * BOX;
      if (x > w || x + BOX < 0) return;
      const on = i === order;
      fill(c, x + 2, 3, x + BOX - 2, ht - 3, on ? p.on : p.mono ? "#ffffff" : p.bar);
      if (p.mono) frame(c, x + 2, 3, x + BOX - 2, ht - 3, "#000000");
      d.text(c, x + BOX / 2, ht / 2, two(o), f, on ? p.onfg : p.note, "center");
    });
  }, { height: 30, down(x) {
    const i = Math.floor((x - stripX(strip.clientWidth)) / BOX);
    if (i < 0 || i >= song.orders.length) return;
    go(i);
  }, wheel: (x, y, e) => go(order + Math.sign(e.deltaY || e.deltaX)) });
  strip.classList.add("tracker-strip");
  const stripX = (w) => (song.orders.length * BOX <= w ? 0 : clamp(w / 2 - (order + 0.5) * BOX, w - song.orders.length * BOX, 0));
  const place = (fn) => () => alter(() => {
    fn();
    order = clamp(order, 0, song.orders.length - 1);
    pat = song.orders[order];
  });
  function add(p) {
    song.orders.splice(++order, 0, p);
    if (!playing) row = 0;
  }
  const fresh = (p) => { // a new pattern: an empty one nobody plays, if there is one
    const i = p ? -1 : song.patterns.findIndex((q, n) => !song.orders.includes(n) && !q.some(Boolean));
    if (i >= 0) return i;
    return song.patterns.push(p || song.blank()) - 1;
  };
  const positions = () => {
    const full = song.orders.length >= 128, most = song.patterns.length >= 128;
    return [{ label: "Add a New Pattern", disabled: full || most, command: place(() => add(fresh())) },
      { label: "Add a Copy of This One", disabled: full || most, command: place(() => add(fresh(song.patterns[pat].slice()))) },
      { label: "Play This One Again", disabled: full, command: place(() => add(pat)) }, "-",
      { label: "Another Pattern Here…", async command() {
        const got = await askForm("Position " + order, [["Pattern:", "n", song.orders[order], song.patterns.map((_, i) => [i, "Pattern " + two(i)])]]);
        if (got) place(() => (song.orders[order] = got.n))();
      } },
      { label: "Move Earlier", disabled: !order, command: place(() => song.orders.splice(--order, 0, ...song.orders.splice(order + 1, 1))) },
      { label: "Move Later", disabled: order >= song.orders.length - 1, command: place(() => song.orders.splice(++order, 0, ...song.orders.splice(order - 1, 1))) },
      { label: "Take Out of the Song", disabled: song.orders.length < 2, command: place(() => song.orders.splice(order, 1)) }];
  };
  const below = (b) => {
    const r = b.getBoundingClientRect();
    return [r.left, r.bottom];
  };
  const patterns = Button("Pattern ▾", () => popup(positions(), ...below(patterns)));

  // ---- writing
  function move(n, wheel = false) {
    if (playing && !wheel) return;
    row = wheel ? clamp(row + n, 0, ROWS - 1) : (row + n + ROWS) % ROWS;
    tell();
    soon(grid);
  }
  const advance = () => !playing && move(step);
  function put(parts) {
    if (!write.value) return;
    alter(() => song.put(pat, row, ch, parts));
  }
  function strike(note, id, writes = true) { // a note played by hand, and written if the cursor is on a note
    if (note < LOW || note > HIGH) return;
    held.get(id)?.();
    const s = song.samples[sample];
    held.set(id, speaker.note(s, note));
    down.add(note);
    soon(pad);
    if (!writes || !write.value) return;
    put([note, sample]);
    advance();
  }
  function lift(id, note) {
    held.get(id)?.();
    held.delete(id);
    down.delete(note);
    soon(pad);
  }
  function digit(v) {
    if (!write.value) return;
    const [, s, , val] = cell();
    if (field === 1 || field === 2) {
      const tens = Math.floor(s / 10), n = field === 1 ? v * 10 + (s % 10) : tens * 10 + v;
      if (v > 9 || n > SAMPLES) return;
      put([null, n]);
    } else if (field === 3) put([null, null, v]);
    else put([null, null, null, field === 4 ? (v << 4) | (val & 15) : (val & 0xf0) | v]);
    if (field === 2 || field === 5) { // the number is done: on to the next row
      field = field === 2 ? 1 : 3;
      if (step) advance();
    } else field++;
    changed();
  }
  const clear = () => {
    if (block()) return void alter(() => each((c) => c.fill(0)));
    if (!write.value) return;
    put(field === 0 ? [0, 0] : field < 3 ? [null, 0] : [null, null, 0, 0]);
    advance();
  };
  function each(fn) { // every cell of the block, or of the channel if there is none
    const b = block() || { r0: 0, r1: ROWS - 1, c0: ch, c1: ch }, p = song.patterns[pat].slice();
    for (let r = b.r0; r <= b.r1; r++) for (let c = b.c0; c <= b.c1; c++) {
      const at = (r * song.channels + c) * 4;
      fn(p.subarray(at, at + 4), r - b.r0, c - b.c0);
    }
    song.patterns[pat] = p;
    return b;
  }
  function copy() {
    const rows = [];
    each((c, r, k) => ((rows[r] ||= [])[k] = [...c]));
    clip = rows;
  }
  const paste = () => clip && alter(() => {
    const p = song.patterns[pat].slice(), b = block(), r0 = b ? b.r0 : clip.length === ROWS ? 0 : row, c0 = b ? b.c0 : ch;
    clip.forEach((cells, r) => cells.forEach((c, k) => r0 + r < ROWS && c0 + k < song.channels && p.set(c, ((r0 + r) * song.channels + c0 + k) * 4)));
    song.patterns[pat] = p;
  });
  const shift = (n) => () => alter(() => each((c) => c[0] && c[0] + n >= LOW && c[0] + n <= HIGH && (c[0] += n)));
  const push = (n) => alter(() => { // the rest of the channel, a row down or up
    const p = song.patterns[pat], q = p.slice(), at = (r) => (r * song.channels + ch) * 4;
    for (let r = row; r < ROWS; r++) for (let i = 0; i < 4; i++) q[at(r) + i] = n > 0 ? (r === row ? 0 : p[at(r - 1) + i]) : r + 1 < ROWS ? p[at(r + 1) + i] : 0;
    song.patterns[pat] = q;
  });
  async function effect() {
    const [, , e, v] = cell(), about = Label(describe(e, v) || EFFECTS[e][2], { className: "small message" });
    let what = e;
    const value = h("input.field", { size: 4, maxLength: 2, value: hex(v) }), read = () => parseInt(value.value, 16) || 0, show = () => (about.textContent = describe(what, read()) || "nothing: no effect");
    value.oninput = show;
    const pick = Choice(EFFECTS.map((x, i) => [i, `${x[0]}  ${x[1]}`]), e, (i) => {
      what = i;
      show();
    });
    show();
    about.style.width = "270px";
    about.style.minHeight = "3.6em";
    const got = await dialog(col(h("div.form", Label("Effect:"), pick, Label("Value xy, 00 to FF:"), value), about), { title: `Effect, row ${two(row)}`, buttons: ["Cancel", "OK"], focus: value });
    if (got === "OK") alter(() => song.put(pat, row, ch, [null, null, what, read() & 255]));
  }
  // The speed is kept as effects, in the first rows, as every tracker does.
  async function tempo() {
    const first = song.orders[0], had = new Player(song).start();
    had.step();
    let { bpm, speed } = had;
    const cells = [0, 1].flatMap((r) => Array.from({ length: song.channels }, (_, c) => [r, c])), at = (r, c) => song.at(first, r, c);
    for (const [r, c] of cells) if (r && at(r, c)[2] === 15 && at(r, c)[3]) at(r, c)[3] < 32 ? (speed = at(r, c)[3]) : (bpm = at(r, c)[3]);
    const got = await askForm("Speed", [["Beats a minute (32 to 255):", "bpm", bpm, "number"], ["Ticks in a row (1 to 31; 6 is usual):", "speed", speed, "number"]]);
    if (!got) return;
    const free = cells.filter(([r, c]) => at(r, c)[2] === 15 || !(at(r, c)[2] || at(r, c)[3]));
    if (free.length < 2) return void alert("There is no room for it: the first two rows of the song are full of effects.");
    alter(() => {
      for (const [r, c] of cells) if (at(r, c)[2] === 15) song.put(first, r, c, [null, null, 0, 0]);
      song.put(first, ...free[0], [null, null, 15, clamp(Math.round(got.bpm), 32, 255)]);
      if (Math.round(got.speed) !== 6) song.put(first, ...free[1], [null, null, 15, clamp(Math.round(got.speed), 1, 31)]);
    });
    if (playing) play(playing);
  }

  // ---- the piano, or keys for a number
  const BLACK = [1, 3, null, 6, 8, 10, null];
  const PLACES = [0, 2, 4, 5, 7, 9, 11], fingers = new Map();
  const typing = () => field > 0;
  function keys(w, ht) {
    if (typing()) {
      const across = w >= 520 ? 16 : 8, kw = w / across, kh = ht / (16 / across);
      return Array.from({ length: 16 }, (_, i) => ({ digit: i, x: (i % across) * kw, y: Math.floor(i / across) * kh, w: kw, h: kh }));
    }
    const whites = clamp(Math.round(w / (coarse ? 38 : 32)), 8, 21), kw = w / whites, base = whites > 14 ? LOW : LOW + (octave - 1) * 12, out = [];
    for (let i = 0; i < whites; i++) out.push({ note: base + Math.floor(i / 7) * 12 + PLACES[i % 7], x: i * kw, y: 0, w: kw, h: ht });
    for (let i = 0; i < whites - 1; i++) if (BLACK[i % 7] !== null) out.push({ note: base + Math.floor(i / 7) * 12 + BLACK[i % 7], x: (i + 0.68) * kw, y: 0, w: kw * 0.64, h: ht * 0.6, black: true });
    return out;
  }
  const pad = Stage((c, w, ht) => {
    const p = paper(), t = getTheme(), small = t.font("small"), big = make_font(["Menlo", "Consolas", "DejaVu Sans Mono", "monospace"], 17, "bold");
    fill(c, 0, 0, w, ht, p.mono ? "#ffffff" : "#000000");
    for (const k of keys(w, ht)) {
      const x = Math.round(k.x), x1 = Math.round(k.x + k.w), y = Math.round(k.y), y1 = Math.round(k.y + k.h);
      if (k.digit !== undefined) {
        const no = field < 3 && k.digit > 9;
        fill(c, x + 1, y + 1, x1 - 1, y1 - 1, p.mono ? "#ffffff" : no ? p.beat : p.bar);
        if (p.mono) frame(c, x + 1, y + 1, x1 - 1, y1 - 1, "#000000");
        d.text(c, (x + x1) / 2, field === 3 ? y + k.h * 0.36 : (y + y1) / 2, HEXES[k.digit], big, no ? p.dim : p.note, "center");
        if (field === 3) d.text(c, (x + x1) / 2, y + k.h * 0.76, SHORT[k.digit], small, p.eff, "center");
        continue;
      }
      const on = down.has(k.note), high = k.note > HIGH;
      fill(c, x, y, x1, y1, "#000000");
      fill(c, x + (k.black ? 1 : 0), y, x1 - 1, y1 - 1, k.black ? (on ? (p.mono ? "#ffffff" : "#5a78c8") : high ? "#808080" : "#202028") : on ? (p.mono ? "#a0a0a0" : "#a8c4ff") : high ? "#b8b8b8" : "#ffffff");
      if (!k.black && (k.note - LOW) % 12 === 0) d.text(c, (x + x1) / 2, y1 - 11, noteName(k.note), small, "#505050", "center");
    }
  }, { height: 92, down(x, y, e) {
    const k = keys(pad.clientWidth, pad.clientHeight).findLast((q) => x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h);
    if (!k) return false;
    if (k.digit !== undefined) return digit(k.digit), false;
    fingers.set(e.pointerId, k.note);
    return strike(k.note, "p" + e.pointerId);
  }, up(x, y, e) {
    lift("p" + e.pointerId, fingers.get(e.pointerId));
    fingers.delete(e.pointerId);
  } });
  Object.assign(pad.style, { width: "100%", flex: "none" });

  // ---- the sounds
  const list = List([], { onselect: (_, i) => choose(i + 1), onopen: () => edit() });
  const names = () => song.samples.slice(1).map((s, i) => `${two(i + 1)} ${s.name || (s.data.length ? "(no name)" : "")}`);
  let listed = "";
  function choose(i) {
    sample = i;
    sounds?.forget();
    changed();
  }
  const box = Button("", () => popup(names().map((n, i) => ({ label: n, check: i + 1 === sample, command: () => choose(i + 1) })), ...below(box)));
  const setSample = (s, kind) => alter(() => Object.assign(song.samples[sample], s), kind);
  const kit = (then) => [...new Set(KIT.map((k) => k[1]))].map((g) => ({ label: g, menu: KIT.filter((k) => k[1] === g).map(([n]) => ({ label: n, command: () => then(fromKit(n)) })) }));
  const take = (s) => {
    setSample(s);
    sounds?.forget();
    changed();
    speaker.note(song.samples[sample], KIT.find((k) => k[0] === s.name)?.[1] === "Drums" ? 37 : 25);
  };
  async function fromFile() {
    const p = await openFile({ title: "A Sound from a File", exts: SOUND_FILES, dir: "/Documents" });
    if (!p) return;
    try {
      const [data, cut] = await decode(await fs.bytes(p), MOST_BYTES);
      take({ ...emptySample(), name: fs.stem(p).slice(0, 22), data });
      if (cut) alert("Only the first eight seconds were taken: a module has no room for longer sounds.");
    } catch {
      alert(`“${fs.base(p)}” could not be read as a sound.`, { icon: "stop" });
    }
  }
  const soundMenu = () => [...kit(take), "-", { label: "From a File…", command: fromFile }, { label: "None", command: () => setSample(emptySample()) }];
  function edit() {
    if (sounds && !sounds.closed) return sounds.activate();
    return (sounds = soundWindow(app, win, { get: () => song.samples[sample], number: () => sample, menu: soundMenu, change: setSample,
      play(part) {
        speaker.hush();
        const s = song.samples[sample];
        speaker.note(part ? { ...s, data: s.data.slice(...part), loopLen: 0 } : s, KIT.find((k) => k[0] === s.name)?.[1] === "Drums" ? 37 : 25);
      } }));
  }

  // ---- the window
  const status = h("div.status"), about = h("div.status.tracker-about");
  function tell() {
    const [n, s, e, v] = cell();
    status.textContent = `Position ${order}   Pattern ${two(pat)}   Row ${two(row)}${now ? `   ${now.bpm} beats a minute, ${now.speed} ticks a row` : ""}`;
    about.textContent = playing ? "" : describe(e, v) || (n || s ? `${n ? noteName(n) : "no note"}${s ? ", " + (song.samples[s].name || "sound " + two(s)) : ""}` : field === 0 ? (write.value ? "Play a note to write it here" : "Write is off: notes are only heard") : field < 3 ? "The number of a sound" : "An effect: a letter or number, and its value");
  }
  function changed() {
    if (pat >= song.patterns.length) pat = 0;
    order = clamp(order, 0, song.orders.length - 1);
    ch = Math.min(ch, song.channels - 1);
    const all = names();
    if (all.join("\n") !== listed) {
      listed = all.join("\n");
      list.setItems(all, true);
    }
    if (list.index !== sample - 1) list.select(sample - 1, false);
    box.text = all[sample - 1] + "  ▾";
    songButton.selected = playing === "song";
    patternButton.selected = playing === "pattern";
    for (const s of [grid, heads, strip, pad]) soon(s);
    tell();
    sounds?.refresh();
  }
  const songButton = Button("Play Song", () => play("song")), patternButton = Button("Loop Pattern", () => play("pattern"));
  const octaves = Choice([[1, "Low octaves"], [2, "High octaves"]], octave, (v) => {
    app.set({ octave: (octave = v) });
    soon(pad);
  });
  const steps = Choice([0, 1, 2, 3, 4, 8, 16].map((n) => [n, "Step " + n]), step, (v) => app.set({ step: (step = v) }));
  function install(s, path = null, name = "Song") {
    stop();
    song = s;
    [pat, order, row, ch, field, sample, sel, left] = [s.orders[0], 0, 0, 0, 0, Math.max(1, s.samples.findIndex((x) => x.data.length)), null, 0];
    [undo, redo, lastKind] = [[], [], ""];
    muted.clear();
    sounds?.forget();
    doc.name = name;
    doc.clean(path);
    changed();
  }
  async function load(path) {
    try {
      install(Song.read(await fs.bytes(path)), path);
    } catch (e) {
      alert(`“${fs.base(path)}” could not be opened.\n\n${e.message}`, { icon: "stop" });
    }
  }
  async function wav() {
    stop();
    const p = await saveFile({ title: "Export as a Sound File", initial: (doc.path ? fs.stem(doc.path) : doc.name) + ".wav", exts: [".wav"] });
    if (!p) return;
    const bar = Progress({ max: 1 }), work = { stop: false };
    const box_ = app.window({ title: "Export", kind: "dialog", modal: true, pad: 14, owner: win, onclose: () => ((work.stop = true), true) }, col(Label("Playing the song into a file…"), bar, h("div.row", spring(), Button("Stop", () => box_.close()))));
    try {
      const got = await toWav(song, { spread: spread.value, muted, tell: async (v) => {
        bar.value = v;
        await new Promise((r) => setTimeout(r));
        return !work.stop;
      } });
      if (got) await fs.write(p, got);
    } catch (e) {
      alert(`The song could not be exported.\n\n${e.message}`, { icon: "stop" });
    }
    box_.destroy();
  }
  const win = app.window({ title: "Tracker", width: 700, height: 660, minWidth: 300, minHeight: 330, menus: [
    ["File", () => [{ label: "New", accel: "Cmd+N", command: async () => (await doc.ask()) && install(starterKit(new Song())) },
      { label: "Open…", accel: "Cmd+O", async command() {
        const p = await openFile({ exts: [".mod"] });
        if (p && (await doc.ask())) load(p);
      } }, { label: "Example Songs", menu: SONGS.map(([n, make]) => ({ label: n, command: async () => (await doc.ask()) && install(make(), null, n) })) }, "-",
      { label: "Close", accel: "Cmd+W", command: () => win.close() }, { label: "Save", accel: "Cmd+S", command: () => doc.save() }, { label: "Save As…", accel: "Cmd+Shift+S", command: () => doc.saveAs() },
      { label: "Export as a Sound File…", command: wav }]],
    ["Edit", () => [{ label: "Undo", accel: "Cmd+Z", disabled: !undo.length, command: () => back(undo, redo) }, { label: "Redo", accel: "Cmd+Shift+Z", disabled: !redo.length, command: () => back(redo, undo) }, "-",
      { label: block() ? "Cut" : "Cut Channel", accel: "Cmd+X", command: () => (copy(), alter(() => each((c) => c.fill(0)))) }, { label: block() ? "Copy" : "Copy Channel", accel: "Cmd+C", command: copy }, { label: "Paste", accel: "Cmd+V", disabled: !clip, command: paste }, "-",
      { label: "Mark a Block by Tapping", check: marking, command: () => {
        sel = marking.value ? { r0: row, c0: ch, r1: row, c1: ch } : null;
        changed();
      } }, { label: "Choose Whole Pattern", accel: "Cmd+A", command: () => ((sel = { r0: 0, c0: 0, r1: ROWS - 1, c1: song.channels - 1 }), changed()) }, "-",
      { label: "Notes", menu: [{ label: "A Semitone Up", command: shift(1) }, { label: "A Semitone Down", command: shift(-1) }, { label: "An Octave Up", command: shift(12) }, { label: "An Octave Down", command: shift(-12) }] },
      { label: "Insert a Row", command: () => push(1) }, { label: "Delete a Row", command: () => push(-1) }, "-", { label: "Effect…", accel: "Cmd+E", command: effect }]],
    ["Song", () => [...positions(), "-", { label: "Name of the Song…", async command() {
      const s = await askString("The song's name, up to 20 letters:", { initial: song.title });
      if (s !== null) alter(() => (song.title = s.slice(0, 20)));
    } }, { label: "Speed…", command: tempo }, { label: "Channels", menu: [4, 6, 8].map((n) => ({ label: `${n} Channels`, check: song.channels === n, command: async () => {
      if (n === song.channels) return;
      if (song.patterns.some((p) => p.some((v, i) => v && Math.floor(i / 4) % song.channels >= n)) && (await alert(`What is in channels above ${n} will be lost.`, { icon: "caution", buttons: ["Cancel", "OK"] })) !== "OK") return;
      stop();
      alter(() => song.setChannels(n));
    } })) }]],
    ["Play", () => [{ label: "Song", accel: "F5", command: () => play("song") }, { label: "Pattern, Round and Round", accel: "F6", command: () => play("pattern") }, { label: "From Here", accel: "F7", command: () => play("here") }, { label: "Stop", accel: "F8", disabled: !playing, command: stop }, "-",
      { label: "Hear All Channels", disabled: !muted.size, command: () => (muted.clear(), changed()) }, { label: "Hear Only This Channel", command: () => {
        for (let i = 0; i < song.channels; i++) i === ch ? muted.delete(i) : muted.add(i);
        changed();
      } }, "-", ...[[1, "As Wide as the Amiga"], [0.5, "Less Wide"], [0, "The Same on Both Sides"]].map(([v, l]) => ({ label: l, radio: spread, value: v, command: () => {
        app.set({ spread: v });
        if (speaker.player) speaker.player.spread = v;
      } }))]],
    ["Sound", () => [{ label: "Look at This Sound…", command: edit }, "-", ...soundMenu()]],
    ["Help", () => [{ label: "How a Song Is Written", command: () => helpWindow(app, "How a Song Is Written", ABOUT + EFFECTS.map(([k, n, s]) => `\n${k}   ${n}: ${s}`).join(""), win) }, { label: "Keys", command: () => helpWindow(app, "Tracker's Keys", KEYS, win) }]],
  ] },
  h("div.row.wrap.toolbar", songButton, patternButton, Button("Stop", stop), Check("Write", write, () => changed()), box, h("span.tracker-sound", Button("Sound…", edit))),
  h("div.row.tracker-order", patterns, strip),
  h("div.tracker-main", h("div.tracker-pattern", heads, grid), h("div.tracker-side", list, Button("Sound…", edit))),
  h("div.row.wrap.toolbar", octaves, steps, Button("Clear", clear), Button("Effect…", effect), h("div.tracker-tell", about)), pad, status);
  box.classList.add("tracker-box");

  const NOTES = new Map();
  [...LOWER].forEach((k, i) => NOTES.set(k, i));
  [...UPPER].forEach((k, i) => NOTES.set(k, i + 12));
  const keyOf = (e) => /^(Key|Digit)(.)$/.exec(e.code)?.[2] || CODES[e.code] || (e.key.length === 1 ? e.key.toUpperCase() : "");
  win.onkey = (e, typed) => {
    if (typed || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key, side = (n) => {
      ch = (ch + n + song.channels) % song.channels;
      field = 0;
      sel = null;
      changed();
    };
    const button = e.target.matches?.("[role=button], [role=checkbox], [role=combobox]");
    const stretch = (dr, dc) => { // Shift and arrows
      sel ||= { r0: row, c0: ch, r1: row, c1: ch };
      sel.r1 = row = clamp(row + dr, 0, ROWS - 1);
      sel.c1 = ch = clamp(ch + dc, 0, song.channels - 1);
      changed();
    };
    const go_ = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[k];
    if (e.target.matches?.("[role=listbox]") && go_ && !go_[1]) return;
    if (go_ && e.shiftKey && !playing) stretch(...go_);
    else if (go_) {
      if (sel) sel = null;
      if (go_[0]) move(go_[0]);
      else {
        const f = ch * 6 + field + go_[1], n = song.channels * 6;
        ch = Math.floor(((f + n) % n) / 6);
        field = (f + n) % 6;
      }
      changed();
    } else if (k === "Tab") side(e.shiftKey ? -1 : 1);
    else if (k === "PageUp" || k === "PageDown") !playing && ((sel = null), move(k === "PageUp" ? -16 : 16, true), changed());
    else if (k === "Home" || k === "End") !playing && ((sel = null), (row = k === "Home" ? 0 : ROWS - 1), changed());
    else if (k === "F1" || k === "F2") {
      app.set({ octave: (octave = k === "F1" ? 1 : 2) });
      octaves.pick(octave);
      soon(pad);
    } else if (k === " " && !button) playing ? stop() : play("pattern");
    else if (k === "Enter" && !button) play("here");
    else if (k === "Escape") playing ? stop() : ((sel = null), (marking.value = false), changed());
    else if (k === "Delete") e.shiftKey ? push(-1) : clear();
    else if (k === "Insert") push(1);
    else if (k === "Backspace") {
      if (block()) clear();
      else if (write.value && !playing) {
        move(-1);
        put(field === 0 ? [0, 0] : field < 3 ? [null, 0] : [null, null, 0, 0]);
      }
    } else if (field > 0 && /^[0-9a-f]$/i.test(k)) digit(parseInt(k, 16));
    else if (field === 0 && NOTES.has(keyOf(e))) !e.repeat && strike(LOW + (octave - 1) * 12 + NOTES.get(keyOf(e)), keyOf(e));
    else return;
    e.preventDefault();
  };
  win.onkeyup = (e) => {
    const key = keyOf(e);
    if (held.has(key)) lift(key, LOW + (octave - 1) * 12 + NOTES.get(key));
  };
  const doc = new Doc({ win, name: "Song", ext: ".mod", save: (p) => fs.write(p, song.write()) });
  app.onTheme(() => {
    look = null;
    changed();
  });
  if (file) await load(file);
  else if (!app.get("met", false)) { // the first time, there is something to hear
    app.set({ met: true });
    install(SONGS[0][1](), null, SONGS[0][0]);
  } else changed();
}
