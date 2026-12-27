// Right-Hand Piano: playing the piano with the right hand alone, from finding middle C to a tune
// with its harmony and bass.  The lessons and songs are in righthand-book.js, how music is read,
// arranged and judged in righthand-music.js, the page and the keys in righthand-page.js, and the
// sound in righthand-sound.js.
import * as fs from "../fs.js";
import { alert, confirm } from "../dialogs.js";
import { Button, Field, Label, Scroller, Separator, Slider, Stage, TextArea, h, row, soon, spring } from "../ui.js";
import { Choice, helpWindow } from "./common.js";
import { LESSONS, PARTS, SESSIONS, SONGS, songOf } from "./righthand-book.js";
import { Mistake, WAYS, Waiter, advice, arrange, chord, judge, nameOf, perform, starsFor, unevenBars } from "./righthand-music.js";
import { INK, MAP, PALE, WHITES_SHOWN, drawKeys, drawNote, drawPage, keep, keyAt, layout, pretty, say, viewFor } from "./righthand-page.js";
import { Piano } from "./righthand-sound.js";

const PIECES = "/Documents/.righthand.json", ASKED = 10;
const stars = (n) => "★".repeat(n) + "☆".repeat(3 - n), today = () => new Date().toLocaleDateString("sv"); // (year-month-day)
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const midiOf = (name) => perform(name).events[0].notes[0];
/** the keys of the computer, as a piano: the middle row is white, the one above it black */
const TYPED = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12, o: 13, l: 14, p: 15, ";": 16, "'": 17 };

const HELP = `HOW A LESSON GOES

Read what it says, then go through its exercises, with the arrows beside their names.

Listen plays the music for you.
Learn waits for you.  The keys to play are marked, with the number of the finger: 1 is the thumb, 5 the little finger.  Blue is for the beat, orange for quick notes just before it.
In Time counts a bar and goes on whether you are ready or not.  Afterwards the notes are green, orange or red, and there are up to three stars.  Learn gives one at most.

Slower is always allowed: a slow tempo that never stops is worth more than a quick one that does.

Touch a line of the music to practise only that line, and touch it again for all of it.

HOW THE MUSIC IS WRITTEN

C D E		a beat each, from middle C up
C'  C,		an octave higher, an octave lower
–		hold for another beat
R		a beat of silence
(C D)		notes that share one beat
E·  D/		a beat and a half; half a beat
[C E G]		together
{C,}C'		quickly, just before the beat

Small numbers under the notes are fingers.  They are suggestions: hands differ.  Staff shows the same music on lines.

WAYS TO PLAY

The keys on the screen: nearer the front edge is louder.  The strip above them shows the whole keyboard; drag it to see other parts.
The keys of the computer: A S D F G H J K L are white, and W E T Y U O P black.  Z and X move them down and up an octave.  The space bar is the pedal.
A real keyboard: connect it by USB or Bluetooth, and choose Connect a MIDI Keyboard in the Sound menu.  Not every browser can do this.
A piano beside the screen: use Listen and In Time to play along with.  It can't be heard, so judge for yourself.

FOR YOUR HAND

A chord too wide?  Roll it, from the lowest note up, or leave out the middle one.  Learn takes its notes in any order.
Automatic Pedal, in the Sound menu, holds low notes for you in music that needs it.
Rest every ten or fifteen minutes; there is a reminder.  Stop if anything hurts.  If you are recovering from an injury or a stroke, ask your doctor or therapist how much is good for you.

YOUR OWN PIECES

New Piece, in the File menu, takes a tune in letters, and the names of its chords, bar by bar.  It then makes the five arrangements of the lesson “Tune and Harmony Together” out of it.

The lessons follow the book “Right-Handed Piano: A Complete Tutorial”, which explains everything at more length.
`;

export default function righthand(app) {
  const piano = new Piano(), got = { ...app.get("stars", {}) }, tempos = { ...app.get("tempos", {}) }, log = { ...app.get("log", {}) };
  const opts = { staff: false, fingers: true, chords: true, names: "all", autoPedal: true, click: true, midiSound: true, ...app.get("opts", {}) };
  let mine = []; // the user's own pieces
  let place = null, items = [], at = 0, item = null, piece = null, way = "melody", bpm = 80; // the lesson or song, its exercises, and what is on the page
  let mode = null, run = null, results = null, line = null, loop = false, staff = opts.staff, drill = null, view = null, scroll = 0, L = null, octave = 0, again = 0;
  const down = new Map(), wrong = new Map(); // keys held: midi → what holds it
  app.aboutText = "The piano for the right hand alone, from middle C to a tune with harmony and bass.  It plays each piece for you, waits while you learn it, and listens to how you keep time.";
  const save = () => app.set({ opts: { ...opts } });

  // ---- what there is to play
  function pieceOf(it, w) {
    const text = arrange(it.music, it.chords || "", w, { meter: it.m, every: it.every }), music = perform(text, w === "melody" ? it.f : "");
    const graces = music.events.some((e) => e.grace.length), low = Math.min(...music.events.flatMap((e) => [...e.grace, ...e.notes]));
    const p = { ...it, text, music, way: w, pedal: it.pedal || w === "bass" || w === "flow", key: it.id ? `${it.id}/${w}` : it.key };
    p.changes = !p.pedal ? [] : graces ? music.events.filter((e) => e.grace.length).map((e) => e.t) : music.events.filter((e, i) => music.bars.some((b) => Math.abs(b.t - e.t) < 1e-6) || (low < 57 && e.notes[0] < 57 && !(music.events[i - 1]?.notes[0] < 57))).map((e) => e.t);
    return p;
  }
  /** an exercise as it stands in a lesson: a song in it is looked up */
  const real = (it, l, i) => (it.song ? { ...songOf(it.song), way: it.way || "melody", inLesson: true } : { ...it, key: `${l.id}/${i}` });
  const starsOf = (l) => {
    const n = l.items.map((it, i) => got[it.song ? `${it.song}/${it.way || "melody"}` : `${l.id}/${i}`] || 0), sum = n.reduce((a, b) => a + b, 0);
    return sum ? Math.max(1, Math.floor(sum / n.length + 0.25)) : 0;
  };
  const songStars = (s) => Math.max(0, ...WAYS.map(([w]) => got[`${s.id}/${w}`] || 0));
  const waysOf = (it) => (it.chords ? WAYS.filter(([w]) => !it.ways || it.ways.includes(w)) : []);

  // ---- the page
  const span = () => {
    const bars = piece.music.bars.filter((b) => line === null || b.line === line);
    return [bars[0].t, bars.at(-1).t + bars.at(-1).beats];
  };
  const inside = () => {
    const [a, b] = span();
    return piece.music.events.map((e, i) => ({ ...e, i })).filter((e) => e.t >= a - 1e-6 && e.t < b - 1e-6);
  };
  const page = Stage((c, w, ht) => {
    const g = c.ctx;
    c.create_rectangle(0, 0, w, ht, { fill: "#fffdf8" });
    if (drill) return question(g, w, ht);
    if (!piece) return;
    g.save();
    g.beginPath();
    g.rect(0, 0, w, ht);
    g.clip();
    for (const z of [1.7, 1.45, 1.2, 1]) { // (as large as there is room for)
      L = layout(g, piece, w / z, { ...opts, staff });
      L.k *= z;
      if (L.height * L.k <= ht && L.k >= z) break;
    }
    const now = run?.now ?? null, r = now !== null && L.rows.find((q) => q.bars.some((b) => b.bar === piece.music.events[now]?.bar));
    if (r && follow) {
      if (r.y * L.k < scroll + 2 || (r.y + r.h) * L.k > scroll + ht) scroll = r.y * L.k - 6;
      const more = L.rows[L.rows.indexOf(r) + 1];
      if (more && (more.y + more.h) * L.k > scroll + ht && (more.y + more.h - r.y) * L.k <= ht) scroll = r.y * L.k - 6; // (so that the next line can be seen)
    }
    scroll = Math.max(0, Math.min(scroll, L.height * L.k - ht));
    const [from, upto] = line === null ? [] : span();
    drawPage(g, L, piece, { now, results, from, upto }, scroll);
    g.restore();
    if (L.height * L.k > ht + 1) { // where in the music this is
      const part = ht / (L.height * L.k);
      c.create_rectangle(w - 5, (scroll / (L.height * L.k)) * ht, w - 2, (scroll / (L.height * L.k)) * ht + ht * part, { fill: "#cfc9d6", width: 0 });
    }
  }, { down(x, y) {
    grip = [x, y, scroll, 0];
  }, move(x, y) {
    if (!grip) return;
    grip[3] = Math.max(grip[3], Math.abs(y - grip[1]));
    if (grip[3] < 6) return;
    follow = false;
    scroll = grip[2] - (y - grip[1]);
    soon(page);
  }, up(x, y) {
    if (grip && grip[3] < 6) touched(x, y);
    grip = null;
  }, wheel(x, y, e) {
    follow = false;
    scroll += e.deltaY;
    soon(page);
  } });
  let grip = null, follow = true;
  function touched(x, y) {
    if (drill || !piece || !L || mode === "listen" || mode === "time") return;
    const r = L.rows.find((q) => (y + scroll) / L.k >= q.y && (y + scroll) / L.k < q.y + q.h);
    const several = piece.music.bars.at(-1).line > 0;
    if (!r || !several) return;
    setLine(line === r.line ? null : r.line);
  }
  function setLine(n) {
    const was = mode;
    halt();
    line = n;
    results = null;
    tell(n === null ? "All of it." : "Only this line.  Touch it again for all of it.");
    if (was === "learn") start("learn");
    soon(page);
  }

  // ---- the keys
  const keyStage = Stage((c, w, ht) => {
    view ||= viewFor(range(), w);
    if (Math.abs(view.w - w) > 1 && view.w) view = viewFor(range(), w);
    view.w = w;
    drawKeys(c.ctx, w, ht, view, { down: new Set(down.keys()), wanted: wanted(), wrong, names: opts.names });
  }, { tab: true, down(x, y, e) {
    e.preventDefault();
    keyStage.focus();
    if (y < MAP) {
      strips.set(e.pointerId, [x, view.from]);
      return;
    }
    const n = keyAt(x, y, view, keyStage.clientHeight);
    if (n === null) return false;
    fingers.set(e.pointerId, n);
    press(n, 0.42 + 0.5 * Math.max(0, Math.min(1, (y - MAP) / (keyStage.clientHeight - MAP))), "touch");
  }, move(x, y, e) {
    if (strips.has(e.pointerId)) {
      const w = keyStage.clientWidth;
      view.from = keep((x / w) * WHITES_SHOWN - w / view.size / 2, w, view.size);
      return soon(keyStage);
    }
    const was = fingers.get(e.pointerId), n = keyAt(x, Math.max(MAP, y), view, keyStage.clientHeight);
    if (was === undefined || n === null || n === was || y > keyStage.clientHeight) return;
    release(was);
    fingers.set(e.pointerId, n);
    press(n, 0.6, "touch");
  }, up(x, y, e) {
    strips.delete(e.pointerId);
    if (fingers.has(e.pointerId)) release(fingers.get(e.pointerId));
    fingers.delete(e.pointerId);
  } });
  const fingers = new Map(), strips = new Map();
  keyStage.setAttribute("role", "application");
  keyStage.setAttribute("aria-label", "Piano keys");
  const range = () => {
    if (piece && !drill) return inside().flatMap((e) => [...e.grace, ...e.notes]);
    if (drill?.keys) return drill.game === "find" ? [60, 72] : drill.keys;
    return [57, 79];
  };
  /** the keys to mark: what to play now, or what is sounding */
  function wanted() {
    const out = new Map();
    if (drill) {
      if (drill.shown) for (const n of drill.shown) out.set(n, {});
      return out;
    }
    const e = run && run.now !== null && run.now !== undefined ? piece.music.events[run.now] : null;
    if (!e || (mode === "time" && !opts.fingers)) return out;
    const left = mode === "learn" ? new Set(run.waiter.wanted) : null;
    for (const n of e.grace) if (!left || left.has(n)) out.set(n, { quick: true });
    e.notes.forEach((n, i) => {
      if (!left || left.has(n)) out.set(n, { finger: opts.fingers ? e.fingers[i] : 0 });
    });
    return out;
  }
  /** move the keys along if what is to be played can't be seen */
  function reach() {
    if (!view || fingers.size) return;
    const w = keyStage.clientWidth, all = [...wanted().keys()];
    if (!all.length) return;
    const fit = viewFor(all, w), one = (n) => (n - 36) * (7 / 12), low = one(Math.min(...all)), high = one(Math.max(...all)) + 1, shown = w / view.size;
    if (low < view.from - 0.3 || high > view.from + shown + 0.3) view.from = keep(high - low > shown ? high - shown : (low + high - shown) / 2, w, fit ? view.size : 1);
  }
  let played = 0; // when a key was last pressed
  function press(n, loud, by) {
    if (down.has(n)) piano.up(n);
    down.set(n, by);
    played = performance.now();
    if (by !== "midi" || opts.midiSound) {
      if (mode !== "learn" && mode !== "time") piano.down(n, loud);
      else {
        autoPedal();
        piano.down(n, loud);
      }
    }
    heard(n, loud, by);
    soon(keyStage);
  }
  function release(n) {
    down.delete(n);
    piano.up(n);
    soon(keyStage);
  }
  function wrongKey(n) {
    wrong.set(n, 1);
    clearTimeout(wrongKey.t);
    wrongKey.t = setTimeout(() => {
      wrong.clear();
      soon(keyStage);
    }, 450);
  }
  function setPedal(on) {
    pedalOn = on;
    piano.setPedal(on || holding());
    pedalButton.selected = on;
  }
  let pedalOn = false;
  const holding = () => opts.autoPedal && (mode === "learn" || mode === "time") && !!piece?.pedal;
  /** the pedal by itself: what it holds is let go when the harmony changes */
  function autoPedal() {
    if (!holding() || pedalOn) return;
    const t = mode === "learn" ? (piece.music.events[run.now]?.t ?? 0) : beatNow() + 0.4, i = piece.changes.findLastIndex((c) => c <= t + 1e-6);
    if (i !== run.change) piano.clear();
    run.change = i;
  }

  // ---- playing
  const beatNow = () => ((piano.now - piano.delay - run.t0) * run.bpm) / 60 + run.a;
  function halt() {
    clearTimeout(again);
    clearInterval(run?.timer);
    cancelAnimationFrame(run?.frame);
    piano.silence();
    piano.setPedal(pedalOn);
    mode = null;
    run = null;
    buttons();
    soon(page);
    soon(keyStage);
  }
  function start(what) {
    if (!piece) return;
    halt();
    follow = true;
    results = null;
    mode = what;
    keyStage.focus({ preventScroll: true });
    const events = inside(), [a, b] = span();
    if (what === "learn") {
      run = { waiter: new Waiter(events), events, now: events[0].i, change: -2 };
      piano.setPedal(pedalOn || holding());
      tell(piece.music.events[0].grace.length ? "Take the orange key first, then the blue." : "Play the keys that are marked.  I'll wait.");
      reach();
    } else begin(events, a, b);
    buttons();
    soon(page);
    soon(keyStage);
  }
  function begin(events, a, b) {
    const { m, unit = 1 } = piece, spb = 60 / bpm, strongs = m === 6 && unit === 0.5 ? 3 : m, time = mode === "time";
    // the count goes up to the beat the music begins on
    const bars = piece.music.bars, pickup = a === 0 && bars.length > 1 && bars[0].beats < m - 1e-6 ? m - bars[0].beats : 0, count = time ? m + pickup : 0;
    run = { a, b, bpm, events, now: null, change: -2, played: [], t0: piano.now + 0.12 + count * spb, count, next: 0, sums: [] };
    piano.setPedal(pedalOn || holding());
    const todo = [], quick = Math.min(0.11, 0.3 * spb), loudness = (n, e) => (e.notes.length < 2 ? 0.68 : (piece.way === "thumb" ? n === e.notes[0] : n === e.notes.at(-1)) ? 0.72 : 0.42);
    if (time) for (let t = -count; t < b - a - 1e-6; t += unit === 0.25 ? 2 : 1) {
      const beat = (((t + pickup) % m) + m) % m;
      if (t < 0 || opts.click) if (m !== 6 || unit !== 0.5 || beat % 3 === 0 || t < 0) todo.push([t, () => piano.click(run.t0 + t * spb, beat % strongs === 0)]);
    }
    else for (const e of events) {
      const t = e.t - a, next = piece.changes.find((c) => c > e.t + 1e-6) ?? b, until = piece.pedal ? Math.max(e.d, next - e.t) : e.d;
      e.grace.forEach((n, i) => todo.push([t - (quick * (e.grace.length - i)) / spb, () => piano.plan(n, 0.5, run.t0 + t * spb - quick * (e.grace.length - i), until * spb + quick)]));
      // (in the thumb's way of playing, the light chords are quieter than the thumb)
      const soft = piece.way === "thumb" && e.t % 1 > 0.1 ? 0.55 : 1;
      e.notes.forEach((n) => todo.push([t, () => piano.plan(n, loudness(n, e) * soft, run.t0 + t * spb, until * spb * 0.97)]));
    }
    if (!time) run.t0 += 0.45; // (room for quick notes before the first beat)
    todo.sort((p, q) => p[0] - q[0]);
    const mineRun = run, feed = () => {
      while (mineRun.next < todo.length && mineRun.t0 + todo[mineRun.next][0] * spb < piano.now + 0.25) todo[mineRun.next++][1]();
    };
    feed();
    run.timer = setInterval(feed, 40);
    if (time) tell("Listen to the count…");
    const tick = () => {
      if (run !== mineRun || app.ended) return;
      const t = beatNow(), was = run.now;
      if (t >= b + (time ? 0.45 : 0)) return time ? finishTime() : finishListen();
      if (time && t < a) {
        const n = Math.floor(t - a + count) + 1, shown = n > 0 ? String(((n - 1) % m) + 1) : "";
        if (run.shown !== shown) tell((run.shown = shown) ? `${shown}…` : "Listen to the count…");
      } else if (run.shown !== "") {
        run.shown = "";
        tell(time ? "Play!" : "");
      }
      // in time, the next key is marked while there is still time to get to it
      const ahead = time ? Math.min(0.5, (0.22 * bpm) / 60) : 0, i = events.findLastIndex((e) => e.t <= t + ahead + 1e-6);
      run.now = i >= 0 ? events[i].i : time ? events[0].i : null;
      if (was !== run.now) {
        reach();
        soon(page);
        soon(keyStage);
      }
      run.frame = requestAnimationFrame(tick);
    };
    run.frame = requestAnimationFrame(tick);
  }
  /** a key was played: what it means for what is going on */
  function heard(n, loud, by) {
    if (drill) return drill.press?.(n);
    if (mode === "time") run.played.push({ midi: n, t: beatNow(), loud, by });
    if (mode !== "learn") return;
    const { waiter } = run, r = waiter.press(n);
    if (r === "wrong") {
      wrongKey(n);
      const e = waiter.now, flat = e.names.some((q) => /b/.test(q));
      tell(`That is ${say(n, flat)}.  You want ${waiter.wanted.map((q) => pretty([...e.graceNames, ...e.names][[...e.grace, ...e.notes].indexOf(q)])).join(" and ")}.`);
    } else if (r === "finished") finishLearn();
    else if (r === "next") {
      if (words.dataset.v !== "") tell("");
      run.now = run.events[waiter.i].i;
      reach();
      soon(page);
    }
  }
  function finishListen() {
    const over = loop;
    halt();
    tell("");
    if (over) again = setTimeout(() => start("listen"), 700);
  }
  function finishLearn() {
    const { slips, score } = run.waiter, whole = line === null, over = loop;
    halt();
    if (whole && score >= 0.8) win_(1);
    tell(slips === 0 ? `Not one wrong key.  ${whole ? "Now try it In Time, slowly." : "Touch the line again for the whole piece, or go on to the next."}` : `You got through it, with ${slips} slip${slips === 1 ? "" : "s"}.  Go round again until it feels easy.`);
    if (over) again = setTimeout(() => start("learn"), 900);
  }
  function finishTime() {
    const { played: all, events } = run, tempo = run.bpm, whole = line === null, over = loop;
    halt();
    if (!all.length) return tell("I heard nothing from the keys here.  If you played beside the screen, ask yourself: could I hear the tune?  Was the beat steady?  Was it comfortable?");
    const r = judge(events, all, tempo);
    results = {};
    events.forEach((e, i) => (results[e.i] = r.each[i]));
    if (whole) win_(r.stars);
    tell(`${stars(r.stars)}  ${advice(r)}${voicing(events, all)}`);
    nextButton.isDefault = r.stars > 1;
    soon(page);
    if (over) again = setTimeout(() => start("time"), 2600);
  }
  /** on a real keyboard: was the tune louder than what is under it? */
  function voicing(events, all) {
    const top = [], under = [], near = (e, n) => all.find((p) => p.by === "midi" && p.midi === n && Math.abs(p.t - e.t) < 0.45);
    for (const e of events) if (e.notes.length > 1) e.notes.forEach((n, i) => {
      const p = near(e, n);
      if (p) (i === (piece.way === "thumb" ? 0 : e.notes.length - 1) ? top : under).push(p.loud);
    });
    const mean = (q) => q.reduce((a, b) => a + b, 0) / q.length;
    if (top.length < 3 || piece.way === "thumb") return "";
    const more = mean(top) - mean(under);
    return more > 0.08 ? "  And the tune sang out above the rest." : more < 0.02 ? "  Try to let the top note of each chord be the loudest." : "";
  }
  /** the stars for what is on the page, if they are more than there were */
  function win_(n) {
    const key = drill ? drill.key : piece.key;
    if (!n || !key || (got[key] || 0) >= n) return;
    got[key] = n;
    app.set({ stars: { ...got } });
    title();
  }

  // ---- drills: asking, and looking at the answer
  function ask() {
    const d = drill, { game } = d;
    d.shown = null;
    d.slipped = false;
    if (d.n === ASKED) {
      const n = starsFor(d.right / ASKED);
      win_(n);
      d.over = true;
      d.press = null;
      tell(`${stars(n)}  ${d.right} of ${ASKED} at the first try.  ${n === 3 ? "You know them." : "Once more, without hurrying?"}`);
      buttons();
      return soon(page);
    }
    d.n++;
    let next;
    if (game === "chord" || game === "top") {
      do next = chord(pick(d.chords)); while (d.chords.length > 1 && next.symbol === d.q?.symbol && game === "chord");
      d.q = next;
      d.top = game === "top" ? pick(next.tones) : null;
      d.have = [];
    } else if (game === "ear") {
      d.q = { root: 57 + Math.floor(Math.random() * 8), minor: Math.random() < 0.5 };
      sing();
    } else {
      do next = pick(d.names); while (d.names.length > 1 && next === d.q);
      d.q = next;
    }
    d.press = answers[game];
    tell(`${d.n} of ${ASKED}`);
    soon(page);
    soon(keyStage);
  }
  const sing = () => [0, drill.q.minor ? 3 : 4, 7].forEach((k) => piano.plan(drill.q.root + k, 0.55, piano.now + 0.05, 1.8));
  function right(note = "Yes.") {
    const d = drill;
    if (!d.slipped) d.right++;
    d.press = null;
    d.good = true;
    tell(note);
    soon(page);
    clearTimeout(again);
    again = setTimeout(() => {
      if (drill !== d) return;
      d.good = false;
      ask();
    }, note.length > 8 ? 1500 : 650);
  }
  const slip = (n, words_, shown) => {
    drill.slipped = true;
    if (n !== null) wrongKey(n);
    drill.shown = shown;
    tell(words_);
    soon(keyStage);
  };
  const answers = {
    find(n) {
      const want = midiOf(drill.q);
      if (n % 12 === want % 12) return right();
      slip(n, `That is ${say(n, /b/.test(drill.q))}.  ${pretty(drill.q)} is marked.`, [want, want + 12, want - 12]);
    },
    read(n) {
      const want = midiOf(drill.q);
      if (n === want) return right();
      slip(n, n % 12 === want % 12 ? "The right name, in the wrong octave." : `That is ${say(n)}.  The note is ${n < want ? "higher" : "lower"}.`, drill.slipped ? [want] : null);
    },
    chord(n) {
      const { q, have } = drill, names = q.tones.map((t) => pretty(nameOf(60 + t, q.flat)));
      if (!q.tones.includes(n % 12)) return slip(n, `${say(n, q.flat)} is not in it.  ${q.symbol} is ${names.join(" ")}.`, q.tones.map((t) => 60 + t));
      if (!have.includes(n % 12)) have.push(n % 12);
      if (have.length === 3) right();
    },
    top(n) {
      const { q, have, top } = drill;
      if (!q.tones.includes(n % 12)) return slip(n, `${say(n)} is not in the chord of ${q.symbol}, which is ${q.tones.map((t) => nameOf(60 + t)).join(" ")}.`, null);
      if (!have.includes(n)) have.push(n);
      if (new Set(have.map((k) => k % 12)).size < 3) return;
      const high = Math.max(...have), wide = high - Math.min(...have);
      if (high % 12 === top && wide < 13) return right();
      drill.have = [];
      const a = 60 + top + (top < 5 ? 12 : 0), under = [];
      for (let k = a - 1; under.length < 2; k--) if (q.tones.includes(((k % 12) + 12) % 12)) under.unshift(k);
      slip(null, high % 12 === top ? "Closer together: all three under one hand." : `${say(high)} was on top.  ${nameOf(60 + top)} should be, as marked.`, [...under, a]);
    },
  };
  function hear(minor) {
    if (!drill?.q || drill.over || drill.good) return;
    if (drill.q.minor === minor) right();
    else slip(null, `No: this one is ${drill.q.minor ? "minor.  Its middle note is lower, and it sounds darker" : "major.  Its middle note is higher, and it sounds brighter"}.`, null), sing();
  }
  function question(g, w, ht) {
    const d = drill;
    if (d.q && d.game === "read" && !d.over) return drawNote(g, d.q, w, ht);
    const big = !d.q || d.over ? (d.over ? stars(starsFor(d.right / ASKED)) : "?") : d.game === "find" ? both(d.q) : d.game === "ear" ? "♪" : d.q.symbol;
    g.textAlign = "center";
    g.fillStyle = d.good ? "#2f9a55" : INK;
    g.font = `${Math.min(64, ht * 0.4, w * 0.16)}px Georgia, serif`;
    g.fillText(big.replace("#", "♯").replace(/^([A-G])b/, "$1♭"), w / 2, ht * 0.56);
    g.fillStyle = PALE;
    g.font = "14px Helvetica, Arial, sans-serif";
    const under = d.over ? "" : !d.q ? "Press Start" : { find: "Find it, anywhere", chord: d.q.symbol?.endsWith("m") ? "minor" : "major", top: `with ${pretty(nameOf(60 + (d.top ?? 0)))} on top`, ear: "Major or minor?" }[d.game];
    g.fillText(under, w / 2, ht * 0.56 + 28);
    g.textAlign = "left";
  }
  const both = (n) => { // (a black key has two names)
    const m = midiOf(n);
    return /[#b]/.test(n) ? `${pretty(nameOf(m))} / ${pretty(nameOf(m, true))}` : n;
  };

  // ---- the window's parts
  const heading = h("div.label.rh-title"), sayBox = h("div.label.rh-say"), lessonSay = h("div.label.rh-lesson"), text = h("div.rh-text", heading, sayBox, lessonSay), textBox = Scroller(text);
  const words = h("div.label.rh-words", { role: "status" });
  const tell = (t) => {
    words.textContent = t || "\u00a0";
    words.dataset.v = t;
  };
  const toggleRun = (what) => () => (mode === what ? (halt(), tell("")) : start(what));
  const listen = Button("Listen", toggleRun("listen"), { tip: "Hear it" }), learn = Button("Learn", toggleRun("learn"), { tip: "It waits for each note" }), inTime = Button("In Time", toggleRun("time"), { tip: "Play it with the beat, and be told how it went" });
  const startDrill = Button("Start", () => {
    keyStage.focus({ preventScroll: true });
    clearTimeout(again);
    Object.assign(drill, { n: 0, right: 0, over: false, good: false, q: null });
    ask();
    buttons();
  }, { isDefault: true }), majorB = Button("Major", () => hear(false)), minorB = Button("Minor", () => hear(true)), againB = Button("Hear It Again", () => drill?.q && !drill.over && sing());
  const tempo = Slider({ min: 30, max: 220, value: 80, step: 2, page: 10, onchange(v) {
    bpm = v;
    tempos[piece?.key] = v;
    app.set({ tempos: { ...tempos } });
    if (mode === "time" || mode === "listen") {
      halt();
      tell("");
    }
    tempoLabel.textContent = tempoText();
  } }), tempoLabel = h("div.label.rh-tempo"), tempoText = () => `${bpm} a minute`;
  const pedalButton = Button("Pedal", () => setPedal(!pedalOn), { tip: "The sustain pedal, on and off (or hold the space bar)" });
  const prev = Button("◀", () => show(at - 1), { tip: "The one before" }), nextButton = Button("▶", () => (at < items.length - 1 ? show(at + 1) : after()), { tip: "The next one" });
  const chooser = h("div.rh-chooser"), wayBox = h("div.rh-chooser"), look = Choice([["letters", "Letters"], ["staff", "Staff"]], opts.staff ? "staff" : "letters", (v) => {
    opts.staff = staff = v === "staff";
    save();
    scroll = 0;
    soon(page);
  });
  const pieceTools = h("div.row.rh-tools", listen, learn, inTime, h("div.rh-speed", tempo, tempoLabel), pedalButton), drillTools = h("div.row.rh-tools", startDrill, majorB, minorB, againB);
  function buttons() {
    listen.text = mode === "listen" ? "Stop" : "Listen";
    learn.text = mode === "learn" ? "Stop" : "Learn";
    inTime.text = mode === "time" ? "Stop" : "In Time";
    listen.selected = mode === "listen";
    learn.selected = mode === "learn";
    inTime.selected = mode === "time";
    prev.disabled = at === 0;
    nextButton.disabled = at >= items.length - 1 && !following();
    pieceTools.style.display = drill ? "none" : "";
    drillTools.style.display = drill ? "" : "none";
    startDrill.text = drill?.n && !drill.over ? "Start Again" : "Start";
    for (const b of [majorB, minorB, againB]) b.style.display = drill?.game === "ear" ? "" : "none";
  }
  const following = () => (place?.items ? LESSONS[LESSONS.findIndex((l) => l.id === place.id) + 1] : null);
  const after = () => following() && openLesson(following());
  function title() {
    const key = drill ? drill.key : piece?.key, n = got[key] || 0;
    heading.textContent = `${item.title}   ${stars(n)}`;
  }
  /** put an exercise of the lesson, or a song, on the page */
  function show(i, w) {
    halt();
    at = Math.max(0, Math.min(items.length - 1, i));
    item = items[at];
    if (place.items) app.set({ places: { ...app.get("places", {}), [place.id]: at } });
    line = null;
    results = null;
    drill = null;
    piece = null;
    scroll = 0;
    follow = true;
    view = null;
    nextButton.isDefault = false;
    if (item.game) {
      const names = item.keys?.split(" ");
      drill = { ...item, names, keys: names?.map(midiOf), chords: item.chords?.split(" "), n: 0, right: 0, q: null };
    } else {
      way = w || item.way || "melody";
      piece = pieceOf(item, way);
      bpm = tempos[piece.key] || Math.max(30, Math.round((item.bpm * (way === "flow" ? 0.65 : way === "bass" ? 0.8 : 1)) / 2) * 2);
      tempo.value = bpm;
      tempoLabel.textContent = tempoText();
      piano.prepare([...new Set(piece.music.events.flatMap((e) => [...e.grace, ...e.notes]))]);
      staff = opts.staff || !!item.staff;
      look.pick(staff ? "staff" : "letters");
    }
    const ways = piece && !item.inLesson ? waysOf(item) : [];
    wayBox.replaceChildren(...(ways.length ? [Choice(ways, way, (v) => show(at, v))] : []));
    look.style.display = piece ? "" : "none";
    chooser.replaceChildren(items.length > 1 ? Choice(items.map((q, n) => [n, `${n + 1}. ${q.way && q.way !== "melody" ? WAYS.find((z) => z[0] === q.way)[1].slice(3) : q.title}`]), at, (v) => show(v)) : Label(item.title));
    title();
    const from = [item.from, way !== "melody" && piece && item.chords ? WAY_SAY[way] : ""].filter(Boolean).join(".  ");
    sayBox.textContent = [item.say, from && from + (/[.!?]$/.test(from) ? "" : ".")].filter(Boolean).join("\n\n");
    lessonSay.textContent = (place.say || []).join("\n\n");
    text.scrollTop = 0;
    tell(drill ? "Ten questions.  Take your time." : "");
    buttons();
    soon(page);
    soon(keyStage);
  }
  const WAY_SAY = {
    harmony: "The tune is on top.  Under the strong beats there is one more note, for the thumb: keep it light.",
    block: "The tune is on top of each chord.  Lean towards the little finger, and let the lower notes be soft.",
    bass: "The bass comes just before the beat.  The pedal keeps it, while the hand goes up to the tune.",
    thumb: "The thumb has the tune, and holds it.  The chords above are only an answer: play them as lightly as you can.",
    flow: "Sweep up from the bass, softly, and arrive on the tune.  Take it slowly: there is a lot to fit in before each beat.",
  };
  function enter(what, list, i, w) {
    place = what;
    items = list;
    lobby.style.display = "none";
    room.style.display = "";
    win.title = `Right-Hand Piano: ${what.title}`;
    show(i, w);
  }
  const openLesson = (l, i = app.get("places", {})[l.id] || 0) => enter(l, l.items.map((it, n) => real(it, l, n)), i);
  const openSong = (s) => enter({ id: s.id, title: s.title }, [s], 0);
  function home() {
    halt();
    place = piece = drill = item = null;
    fill();
    room.style.display = "none";
    lobby.style.display = "";
    win.title = "Right-Hand Piano";
  }

  // ---- the lessons and songs to choose from
  const shelf = h("div.rh-shelf");
  const card = (name, sub, n, open) => h("div.rh-card", { role: "button", tabIndex: 0, ariaLabel: name, onclick: open, onkeydown(e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    open();
  } }, h("div.label.rh-name", name), h("div.label.small", sub), h("div.label.small", { ariaLabel: `${n} of 3 stars` }, stars(n)));
  const LEVEL = ["", "Easy", "Not hard", "Harder"];
  function fill() {
    const days = Object.keys(log).filter((d) => (Date.parse(today()) - Date.parse(d)) / 864e5 < 7), mins = Math.round(days.reduce((s, d) => s + log[d], 0) / 60);
    week.textContent = mins ? `This week you have played for ${mins} minute${mins === 1 ? "" : "s"}, on ${days.length} day${days.length === 1 ? "" : "s"}.` : "Choose a lesson.  They build on each other, so if the piano is new to you, begin at the top.";
    const group = (name, cards) => [Label(name, { className: "label rh-part" }), h("div.rh-cards", cards)];
    let n = 0;
    shelf.replaceChildren(...PARTS.flatMap(([part, all]) => group(part, all.map((l) => card(`${++n}. ${l.title}`, `${l.items.length} exercise${l.items.length === 1 ? "" : "s"}`, starsOf(l), () => openLesson(l))))),
      ...group("Songs", SONGS.map((s) => card(s.title, `${LEVEL[s.level]}; ${waysOf(s).length} ways`, songStars(s), () => openSong(s)))),
      ...group("My Pieces", [...mine.map((s) => card(s.title, s.chords ? "6 ways" : "Tune", songStars(s), () => openSong(s))), h("div.rh-card", { role: "button", tabIndex: 0, ariaLabel: "New Piece", onclick: () => edit(), onkeydown: (e) => e.key === "Enter" && edit() }, h("div.label.rh-name", "New Piece…"), h("div.label.small", "Write down a tune"))]));
  }

  // ---- the user's own pieces
  const keepMine = () => fs.write(PIECES, JSON.stringify(mine)).catch((e) => alert(`The pieces could not be kept.\n\n${e.message}`, { icon: "stop", owner: win }));
  function edit(old = null) {
    const name = Field(old?.title || ""), music = TextArea(old?.music || "C C G G | A A G –\nF F E E | D D C –"), chords = TextArea(old?.chords ?? (old ? "" : "C | F C | F C | G C"));
    const state = { m: old?.m || 4, unit: old?.unit || 1 }, note = h("div.label.rh-check"), speed = Slider({ min: 30, max: 220, value: old?.bpm || 80, step: 2, onchange: (v) => (fast.textContent = `${v} a minute`) }), fast = h("div.label", `${old?.bpm || 80} a minute`);
    const metre = Choice([["2 1", "2 beats"], ["3 1", "3 beats"], ["4 1", "4 beats"], ["6 0.5", "6 quick counts"]], `${state.m} ${state.unit}`, (v) => {
      [state.m, state.unit] = v.split(" ").map(Number);
      look_();
    });
    /** the piece as it would be kept, or what is wrong with it */
    function read() {
      const it = { id: old?.id || `my-${Date.now().toString(36)}`, title: name.value.trim() || "My Piece", level: 0, music: music.text.value.replace(/ - /g, " – ").trim(), chords: chords.text.value.replace(/\s*\n\s*/g, " | ").replace(/\|\s*\|/g, "|").trim(), f: "", bpm: speed.value, ...state };
      const p = perform(it.music);
      if (!p.events.length) throw new Mistake("There are no notes yet");
      if (p.events.some((e) => [...e.notes, ...e.grace].some((n) => n < 36 || n > 96))) throw new Mistake("Some notes are off the keyboard");
      const odd = unevenBars(p, it.m), bars = it.chords ? it.chords.split("|").length : 0;
      if (it.chords) it.chords.split("|").forEach((b) => b.trim().split(/\s+/).filter(Boolean).forEach(chord));
      for (const [w] of it.chords ? WAYS : []) pieceOf(it, w);
      return [it, [odd.length ? `Not ${it.m} beats long: bar ${odd.slice(0, 6).join(", ")}.` : "", bars && bars !== p.bars.length ? `There are ${p.bars.length} bars of music and ${bars} of chords.` : ""].filter(Boolean).join("  ") || `${p.bars.length} bars, all as they should be.`];
    }
    function look_() {
      try {
        note.textContent = read()[1];
      } catch (e) {
        note.textContent = e.message + (/[.!?”)]$/.test(e.message) ? "" : ".");
      }
    }
    async function done() {
      let it;
      try {
        [it] = read();
      } catch (e) {
        return alert(`This can't be played yet.\n\n${e.message}`, { icon: "caution", owner: box });
      }
      const i = mine.findIndex((q) => q.id === it.id);
      i < 0 ? mine.push(it) : (mine[i] = it);
      await keepMine();
      box.close();
      openSong(it);
    }
    for (const el of [music, chords]) el.addEventListener("input", look_);
    const box = app.window({ title: old ? `Edit “${old.title}”` : "New Piece", width: 520, height: 430, minWidth: 300, minHeight: 330, owner: win }, h("div.fill.col.pad.rh-edit", row(Label("Title:"), name), row(Label("In a bar:"), metre, speed, fast), Label("The tune, in letters.  A new line begins a new bar:"), music, Label("Its chords, bar by bar, if you know them (C, Am, G7, F#m, Bb):"), chords, note, row(spring(), Button("Cancel", () => box.close()), Button("Save", done, { isDefault: true }))));
    look_();
  }
  async function remove() {
    const s = mine.find((q) => q.id === place?.id);
    if (!s || !(await confirm(`Throw “${s.title}” away?`, { yes: "Throw Away", owner: win }))) return;
    mine = mine.filter((q) => q !== s);
    await keepMine();
    home();
  }

  // ---- practice by the clock, and rest
  const coachText = h("div.label"), coachGo = Button("Go There", () => {
    const id = plan[1][plan[2]][2], l = LESSONS.find((q) => q.id === id);
    l ? openLesson(l) : home();
  }), coachNext = Button("Next", () => step(1)), coachEnd = Button("End", () => endPlan()), coach = h("div.rh-coach", { style: { display: "none" } }, coachText, spring(), coachGo, coachNext, coachEnd);
  let plan = null, left = 0, since = 0, resting = false; // plan: [title, steps, which]; since: seconds of playing without a rest
  function begin_(session) {
    plan = [session[0], session[1], -1];
    coach.style.display = "";
    step(1);
  }
  function step(n) {
    if (resting) {
      resting = false;
      since = 0;
      if (!plan) return endPlan();
      coachNext.text = "Next";
      return clock();
    }
    plan[2] += n;
    if (plan[2] >= plan[1].length) {
      endPlan();
      return tell("That is your practice for today.  Little and often is what does it.");
    }
    left = plan[1][plan[2]][0] * 60;
    clock();
  }
  function endPlan() {
    plan = null;
    resting = false;
    coach.style.display = "none";
  }
  function clock() {
    if (resting) return;
    const [mins, what, id] = plan[1][plan[2]], t = Math.abs(left);
    coachText.textContent = `${plan[2] + 1} of ${plan[1].length}: ${what}.  ${left > 0 ? `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")} left` : `${mins} minute${mins === 1 ? " is" : "s are"} up: go on when you are ready`}`;
    coachGo.style.display = id ? "" : "none";
  }
  app.every(1000, () => {
    const playing = performance.now() - played < 8000 && played;
    if (playing) {
      log[today()] = (log[today()] || 0) + 1;
      since++;
      if (log[today()] % 15 === 0) app.set({ log: { ...log } });
    } else if (performance.now() - played > 120000) since = 0; // (that was a rest)
    if (since >= 12 * 60 && !resting && mode !== "time") {
      resting = true;
      coach.style.display = "";
      coachText.textContent = "Twelve minutes without a break.  Let your arm hang, and give your hand a minute.";
      coachGo.style.display = "none";
      coachNext.text = "Rested";
    } else if (plan && !resting) {
      left--;
      clock();
    }
  });

  // ---- a real keyboard
  let midi = null, midiNames = [];
  function onMidi({ data: [status, a, b] }) {
    const kind = status & 0xf0;
    if (kind === 0x90 && b > 0) press(a, Math.max(0.1, b / 127), "midi");
    else if (kind === 0x80 || kind === 0x90) release(a);
    else if (kind === 0xb0 && a === 64) setPedal(b >= 64);
  }
  function wire() {
    if (app.ended || !midi) return;
    midiNames = [...midi.inputs.values()].filter((i) => i.state !== "disconnected").map((i) => i.name || "a keyboard");
    for (const i of midi.inputs.values()) i.onmidimessage = onMidi;
  }
  async function connect(quiet = false) {
    if (!navigator.requestMIDIAccess) return quiet || alert("This browser can't talk to MIDI keyboards.  Chrome and Edge can.", { owner: win });
    try {
      midi = await navigator.requestMIDIAccess();
    } catch {
      return quiet || alert("The browser was not allowed to use MIDI keyboards.", { icon: "caution", owner: win });
    }
    if (app.ended) return unwire();
    wire();
    midi.onstatechange = wire;
    app.set({ midi: true });
    if (!quiet) alert(midiNames.length ? `Connected: ${midiNames.join(", ")}.` : "No keyboard was found.  Plug it in, or pair it, and it will be taken up as soon as it appears.", { owner: win });
  }
  function unwire() {
    if (!midi) return;
    midi.onstatechange = null;
    for (const i of midi.inputs.values()) i.onmidimessage = null;
    midi = null;
    midiNames = [];
  }
  if (app.get("midi", false)) connect(true);

  // ---- the window
  const week = Label(""), lobby = h("div.fill.col.rh-lobby", week, Scroller(shelf));
  const bar = h("div.rh-bar", Button("Lessons", home), prev, chooser, nextButton, wayBox, spring(), look);
  const room = h("div.fill.col.rh-room", { style: { display: "none" } }, bar, Separator(), h("div.rh-middle", textBox, page), words, h("div.rh-under", pieceTools, drillTools), h("div.rh-keys", keyStage));
  const flip = (key, fn) => () => {
    opts[key] = !opts[key];
    save();
    fn?.();
    soon(page);
    soon(keyStage);
  };
  const own = () => mine.find((q) => q.id === place?.id);
  const win = app.window({ title: "Right-Hand Piano", width: 900, height: 660, minWidth: 320, minHeight: 380, menus: [
    ["File", () => [{ label: "Lessons and Songs", accel: "Cmd+L", command: home, disabled: !place }, "-", { label: "New Piece…", accel: "Cmd+N", command: () => edit() }, { label: "Edit This Piece…", accel: "Cmd+E", command: () => edit(own()), disabled: !own() }, { label: "Throw This Piece Away…", command: remove, disabled: !own() }, "-", { label: "Close", accel: "Cmd+W", command: () => win.close() }]],
    ["Play", () => [["listen", "Listen", "Cmd+1"], ["learn", "Learn", "Cmd+2"], ["time", "In Time", "Cmd+3"]].map(([id, label, accel]) => ({ label: mode === id ? `Stop (${label})` : label, accel, command: toggleRun(id), disabled: !piece })).concat("-", { label: "Over and Over", check: loop, command: () => (loop = !loop) }, { label: "All of the Music", command: () => setLine(null), disabled: line === null })],
    ["Practice", () => [...SESSIONS.map((s) => ({ label: s[0], command: () => begin_(s) })), "-", { label: "End the Session", command: endPlan, disabled: !plan }, { label: "Forget My Stars…", async command() {
      if (!(await confirm("Forget all your stars?  Your pieces stay.", { yes: "Forget", owner: win }))) return;
      for (const k of Object.keys(got)) delete got[k];
      app.set({ stars: {} });
      place ? title() : fill();
    } }]],
    ["View", () => [{ label: "Fingers", check: opts.fingers, command: flip("fingers") }, { label: "Names of the Chords", check: opts.chords, command: flip("chords") }, "-", ...[["all", "Names on the White Keys"], ["c", "Names on Every C"], ["none", "No Names on the Keys"]].map(([v, label]) => ({ label, check: opts.names === v, command() {
      opts.names = v;
      save();
      soon(keyStage);
    } }))]],
    ["Sound", () => [{ label: "Metronome", check: opts.click, command: flip("click") }, { label: "Automatic Pedal", check: opts.autoPedal, command: flip("autoPedal", () => piano.setPedal(pedalOn || holding())) }, "-", { label: midi ? "Look for a MIDI Keyboard Again…" : "Connect a MIDI Keyboard…", command: () => connect() }, { label: "Sound for the MIDI Keyboard", check: opts.midiSound, command: flip("midiSound"), disabled: !midi }]],
    ["Help", [{ label: "How to Use Right-Hand Piano", command: () => helpWindow(app, "Right-Hand Piano Help", HELP, win) }]],
  ] }, h("div.fill.col.rh", coach, lobby, room));
  const typedDown = new Map();
  win.onkey = (e, typing) => {
    if (typing || !place || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (e.key === " ") {
      if (e.target?.closest?.("[role=button]")) return;
      if (!e.repeat) setPedal(true);
    } else if (k in TYPED) {
      if (e.repeat || typedDown.has(k)) return;
      const n = 60 + octave * 12 + TYPED[k];
      typedDown.set(k, n);
      press(n, 0.65, "typed");
    } else if (k === "z" || k === "x") {
      octave = Math.max(-2, Math.min(2, octave + (k === "z" ? -1 : 1)));
      tell(`The A key is now ${pretty(nameOf(60 + octave * 12))}.`);
    } else return;
    e.preventDefault();
  };
  win.onkeyup = (e) => {
    const k = e.key.toLowerCase();
    if (e.key === " " && pedalOn && !e.target?.closest?.("[role=button]")) setPedal(false);
    if (!typedDown.has(k)) return;
    release(typedDown.get(k));
    typedDown.delete(k);
  };
  /** nothing may be left sounding when the program can't be seen, or loses the keys */
  const letGo = () => {
    typedDown.clear();
    for (const n of [...down.keys()]) if (down.get(n) === "typed") release(n);
  };
  const hidden = () => {
    if (!document.hidden) return;
    letGo();
    if (mode === "listen" || mode === "time") {
      halt();
      tell("");
    }
  };
  document.addEventListener("visibilitychange", hidden);
  window.addEventListener("blur", letGo);
  app.onEnd(() => {
    document.removeEventListener("visibilitychange", hidden);
    window.removeEventListener("blur", letGo);
    clearTimeout(wrongKey.t);
    clearTimeout(piano.preparing);
    if (piano.out) halt();
    unwire();
    app.set({ log: { ...log } });
  });
  tell("");
  fill();
  if (fs.exists(PIECES)) (async () => {
    try {
      mine = JSON.parse(await fs.text(PIECES)).filter((q) => q && q.id && q.music);
    } catch (e) {
      console.warn("Your own pieces could not be read.", e);
    }
    if (!app.ended && !place) fill();
  })();
}
