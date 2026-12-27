// Right-Hand Piano's music: reading the letter notation, arranging a tune for one hand in five
// ways, and judging what was played.  Nothing here draws or sounds.
//
//   C D E F     notes of a beat each, from middle C up     C'  C,   an octave higher, lower
//   –           hold for another beat                      R        a beat of silence
//   (C D)       notes sharing a beat                       E· D/    a beat and a half, half a beat
//   [C E G]     together                                   {C,}C'   just before the beat
export const MIDDLE = 60;
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const SHARPS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"], FLATS = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const marks = (oct) => (oct > 0 ? "'".repeat(oct) : ",".repeat(-oct));
export function nameOf(midi, flat = false) {
  return (flat ? FLATS : SHARPS)[((midi % 12) + 12) % 12] + marks(Math.floor(midi / 12) - 5);
}

export class Mistake extends Error {}
/** the pieces of a text: [{kind, notes: [{name, midi}], …, at: [from, to]}] */
export function read(text) {
  let i = 0;
  const wrong = (what) => new Mistake(`${what} (line ${text.slice(0, i).split("\n").length}, near “${text.slice(Math.max(0, i - 6), i + 6).replace(/\s+/g, " ").trim()}”)`);
  const blanks = () => {
    while (text[i] === " " || text[i] === "\t" || text[i] === "\r") i++;
  };
  function note() {
    const m = /^([A-G])([#♯b♭]?)([,’']*)/.exec(text.slice(i, i + 8));
    if (!m) throw wrong(`“${text[i] ?? "the end"}” is not a note`);
    if (/,/.test(m[3]) && /[’']/.test(m[3])) throw wrong("A note can't be both higher and lower");
    i += m[0].length;
    const acc = /[#♯]/.test(m[2]) ? 1 : m[2] ? -1 : 0, oct = m[3].length * (m[3][0] === "," ? -1 : 1);
    return { name: m[1] + (acc > 0 ? "#" : acc ? "b" : "") + marks(oct), midi: MIDDLE + STEP[m[1]] + acc + 12 * oct };
  }
  function several(end) {
    const out = [];
    for (blanks(); text[i] !== end; blanks()) {
      if (i >= text.length) throw wrong(`There is no ${end}`);
      out.push(note());
    }
    i++;
    if (!out.length) throw wrong("There is nothing in the brackets");
    return out;
  }
  /** one thing that can stand in a group as well */
  function thing() {
    const from = i;
    let grace = [];
    if (text[i] === "{") {
      i++;
      grace = several("}");
      blanks();
    }
    let it;
    if (/[–—-]/.test(text[i])) {
      i++;
      it = { kind: "hold", notes: [] };
    } else if (text[i] === "R") {
      i++;
      it = { kind: "rest", notes: [] };
    } else if (text[i] === "[") {
      i++;
      it = { kind: "note", notes: several("]") };
    } else if (text[i] === "(" && grace.length) return Object.assign(group(), { grace, at: [from, i] });
    else it = { kind: "note", notes: [note()] };
    if (/[·.]/.test(text[i] || "")) {
      i++;
      it.beats = 1.5;
    } else if (text[i] === "/") {
      i++;
      it.beats = 0.5;
    } else it.beats = 1;
    if (grace.length && it.kind !== "note") throw wrong("Quick notes in { } need a note after them");
    return { ...it, grace, at: [from, i] };
  }
  function group() {
    const from = i++, items = [];
    for (blanks(); text[i] !== ")"; blanks()) {
      if (i >= text.length) throw wrong("There is no )");
      items.push(thing());
    }
    i++;
    if (!items.length) throw wrong("There is nothing in the brackets");
    return { kind: "group", items, beats: 1, grace: [], at: [from, i] };
  }
  const out = [];
  for (blanks(); i < text.length; blanks()) {
    const from = i;
    if (text[i] === "\n") {
      i++;
      out.push({ kind: "line" });
    } else if (text[i] === "|") {
      while (text[i] === "|") i++;
      out.push({ kind: "bar", at: [from, i] });
    } else out.push(text[i] === "(" ? group() : thing());
  }
  return out;
}

/** when everything is played: {events: [{t, d, notes, grace, fingers, at, line, bar}], beats, bars: [{t, beats}], items} */
export function perform(text, fingers = "") {
  const items = read(text), events = [], bars = [{ t: 0, beats: 0, line: 0 }], hands = fingers.replace(/\|/g, " ").split(/\s+/).filter(Boolean);
  let t = 0, line = 0, last = null;
  const play = (it, beats) => {
    if (it.kind === "hold") {
      if (last) last.d += beats;
    } else if (it.kind === "rest") last = null;
    else {
      const notes = it.notes.map((n) => n.midi), hand = hands[events.length] || "";
      events.push((last = { t, d: beats, notes, names: it.notes.map((n) => n.name), grace: it.grace.map((n) => n.midi), graceNames: it.grace.map((n) => n.name), fingers: /^\d+$/.test(hand) ? [...hand].map(Number) : [], at: it.at, line, bar: bars.length - 1 }));
    }
    t += beats;
    bars.at(-1).beats += beats;
  };
  for (const it of items) {
    if (it.kind === "line" || it.kind === "bar") {
      if (it.kind === "line") line++; // (a new line is a new bar as well)
      if (bars.at(-1).beats > 0) bars.push({ t, beats: 0, line });
      else bars.at(-1).line = line;
    } else if (it.kind === "group") {
      it.items.forEach((k, n) => play(n ? k : { ...k, grace: [...it.grace, ...k.grace] }, (it.beats * k.beats) / it.items.reduce((s, q) => s + q.beats, 0)));
    } else play(it, it.beats);
  }
  if (!bars.at(-1).beats && bars.length > 1) bars.pop();
  return { items, events, bars, beats: t };
}
/** the bars that are not as long as they should be (the first and the last may be short together) */
export function unevenBars(music, meter) {
  const near = (a, b) => Math.abs(a - b) < 1e-6, { bars } = music, first = bars[0].beats, end = bars.at(-1).beats;
  return bars.flatMap((b, i) => (near(b.beats, meter) || (bars.length > 1 && ((i === 0 && first < meter) || (i === bars.length - 1 && end < meter))) ? [] : [i + 1]));
}

// --------------------------------------------------------------------------
// Chords
// --------------------------------------------------------------------------
const KINDS = { "": [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 10, 7], m7: [0, 3, 10, 7], dim: [0, 3, 6] };
export function chord(symbol) {
  const m = /^([A-G])([#b]?)(m7|m|7|dim)?$/.exec(symbol);
  if (!m) throw new Mistake(`“${symbol}” is not a chord`);
  const root = (STEP[m[1]] + (m[2] === "#" ? 1 : m[2] ? -1 : 0) + 12) % 12, minor = /^m/.test(m[3] || "");
  return { symbol, root, tones: KINDS[m[3] || ""].map((k) => (root + k) % 12), flat: m[2] === "b" || ["F", "C7", "Gm", "Dm", "Cm", "F7"].includes(symbol) || (minor && m[1] === "G") };
}
/** chords written "C | F C | G7", each bar shared out among its chords: what sounds at a beat */
export function chordsAt(text, music) {
  const rows = text.split("|").map((b) => b.trim().split(/\s+/).filter(Boolean).map(chord));
  return (t) => {
    let b = music.bars.findLastIndex((x) => x.t <= t + 1e-6);
    b = Math.max(0, b);
    const row = rows[b];
    if (!row?.length) return null; // (a pickup, before the harmony begins)
    return row[Math.min(row.length - 1, Math.floor(((t - music.bars[b].t) / music.bars[b].beats) * row.length + 1e-6))];
  };
}
/** the tones of a chord between two notes, low to high */
const within = (c, low, high) => {
  const out = [];
  for (let n = low; n <= high; n++) if (c.tones.includes(((n % 12) + 12) % 12)) out.push(n);
  return out;
};

// --------------------------------------------------------------------------
// The five ways to put a tune and its harmony into one hand
// --------------------------------------------------------------------------
export const WAYS = [["melody", "Melody alone"], ["harmony", "1: A note beneath"], ["block", "2: Chords beneath"], ["bass", "3: Bass and melody"], ["thumb", "4: Thumb melody"], ["flow", "5: Flowing"]];
export function arrange(text, chords, way, { meter = 4, every = meter === 3 || meter === 6 ? 3 : 2 } = {}) {
  if (way === "melody") return text;
  const music = perform(text), at = chordsAt(chords, music), { items } = music, all = music.events.flatMap((e) => e.notes);
  const up = way === "thumb" || Math.max(...all) + 12 > 84 ? 0 : 12, pickup = music.bars[0].beats < meter - 1e-6 && music.bars.length > 1 ? meter - music.bars[0].beats : 0;
  let t = 0, lastBass = null, sounding = null;
  const one = (n, c, flat) => nameOf(n, flat ?? c?.flat), write = (list, c) => (list.length > 1 ? `[${list.map((n) => one(n, c)).join(" ")}]` : one(list[0], c));
  const own = (it, shift = up) => it.notes.map((n) => nameOf(n.midi + shift, /b/.test(n.name))).join(" ");
  const tail = (it) => (it.beats === 1.5 ? "·" : it.beats === 0.5 ? "/" : "");
  const plain = (it) => (it.kind === "hold" ? "–" : it.kind === "rest" ? "R" : it.kind === "group" ? `(${it.items.map(plain).join(" ")})` : (it.notes.length > 1 ? `[${own(it)}]` : own(it)) + tail(it));
  /** what goes with a melody note: [quick notes before, notes beneath] */
  function under(top, strong) {
    const c = at(t);
    if (!c) return ["", []];
    const beneath = within(c, top - 9, top - 3).reverse();
    if (way === "harmony") {
      const best = [9, 8, 4, 3, 7, 5, 6].map((k) => top - k).find((n) => beneath.includes(n));
      return ["", strong && best !== undefined ? [best] : []];
    }
    if (way === "block") return ["", strong && beneath.length > 1 ? beneath.slice(0, 2).reverse() : []];
    const change = strong || c.symbol !== lastBass;
    if (!change) return ["", []];
    lastBass = c.symbol;
    const root = 48 + c.root; // in the octave below middle C
    if (way === "bass") return [`{${one(root, c)}}`, []];
    const fifth = within(c, root + 6, root + 8)[0] ?? root + 7, inside = within(c, fifth + 3, top - 3), inner = inside.findLast((n) => n % 12 === c.tones[1]) ?? inside.at(-1);
    return [`{${[root, fifth, ...(inner ? [inner] : [])].filter((n) => n < top - 2).map((n) => one(n, c)).join(" ")}}`, []];
  }
  const out = [];
  for (const it of items) {
    if (it.kind === "line") out.push("\n");
    else if (it.kind === "bar") out.push("|");
    else {
      const strong = Math.abs(((t + pickup) % every) - 0) < 1e-6 || every - ((t + pickup) % every) < 1e-6, c = at(t);
      const lead = it.kind === "group" ? it.items[0] : it;
      if (way === "thumb") {
        // the thumb has the tune; two light notes follow it on the half beat
        if (it.kind === "note") sounding = it.notes.at(-1).midi;
        else if (it.kind !== "hold") sounding = null;
        const room = meter !== 6 || (it.kind === "hold" && Math.round(t + pickup) % 3 === 1); // (six quick counts: only where the thumb is waiting)
        const above = sounding !== null && c && room && it.beats === 1 ? within(c, sounding + 3, sounding + 12).slice(0, 2) : [];
        out.push(above.length > 1 ? `(${it.kind === "hold" ? "–" : own(it)} ${write(above, c)})` : plain(it));
        if (it.kind === "group") sounding = it.items.at(-1).notes?.at(-1)?.midi ?? null;
      } else if (lead.kind === "note") {
        const top = lead.notes.at(-1).midi + up, [quick, low] = under(top, strong);
        const first = low.length ? `[${low.map((n) => one(n, c)).join(" ")} ${own(lead)}]${tail(lead)}` : plain(lead);
        out.push(quick + (it.kind === "group" ? `(${[first, ...it.items.slice(1).map(plain)].join(" ")})` : first));
      } else out.push(plain(it));
      t += it.beats;
    }
  }
  return out.join(" ").replace(/ ?\n ?/g, "\n").trim();
}

// --------------------------------------------------------------------------
// Judging
// --------------------------------------------------------------------------
/** Playing with nobody hurrying: it waits at each place until its notes have been played. */
export class Waiter {
  constructor(events) {
    Object.assign(this, { events, i: 0, slips: 0, done: new Set(), slipped: new Set() });
  }
  get now() {
    return this.events[this.i] || null;
  }
  /** the keys still to be played here */
  get wanted() {
    return this.now ? [...this.now.grace, ...this.now.notes].filter((n) => !this.done.has(n)) : [];
  }
  /** "right", "next" (that was the last one of this place), "finished", "again" (already played) or "wrong" */
  press(midi) {
    if (!this.now) return "finished";
    if (this.done.has(midi)) return "again";
    if (!this.wanted.includes(midi)) {
      this.slips++;
      this.slipped.add(this.i);
      return "wrong";
    }
    this.done.add(midi);
    if (this.wanted.length) return "right";
    this.done = new Set();
    this.i++;
    return this.now ? "next" : "finished";
  }
  get score() {
    return 1 - this.slipped.size / (this.events.length || 1);
  }
}
/** Playing in time.  played: [{midi, t}] with t in beats.  When everything comes late by the same
 *  amount, as it does with a wireless loudspeaker, the rest is judged as if it had not (`lag`, in seconds). */
export function judge(events, played, bpm = 60) {
  const at = (lag) => ({ ...judged(events, played.map((p) => ({ ...p, t: p.t - (lag * bpm) / 60 })), bpm), lag });
  let best = at(0);
  if (played.length > 5) for (const lag of [0.1, 0.18, 0.26, 0.34]) {
    const r = at(lag);
    if (r.score > best.score + 0.2) best = r;
  }
  return best;
}
function judged(events, played, bpm) {
  const reach = Math.min(0.42, (0.24 * bpm) / 60), left = played.map((p) => ({ ...p })), out = events.map(() => ({ hit: 0, of: 0 })), off = [];
  const need = events.flatMap((e, i) => [...e.grace.map((midi) => ({ midi, t: e.t - 0.15, i, grace: true })), ...e.notes.map((midi) => ({ midi, t: e.t, i }))]);
  for (const n of need) {
    const wide = n.grace ? reach + 0.3 : reach;
    let best = -1;
    left.forEach((p, k) => {
      if (!p.used && p.midi === n.midi && Math.abs(p.t - n.t) <= wide && (best < 0 || Math.abs(p.t - n.t) < Math.abs(left[best].t - n.t))) best = k;
    });
    out[n.i].of++;
    if (best < 0) continue;
    left[best].used = true;
    out[n.i].hit++;
    if (!n.grace) off.push(left[best].t - n.t);
  }
  const hits = out.reduce((s, o) => s + o.hit, 0), extra = left.filter((p) => !p.used).length, score = Math.max(0, (hits - extra * 0.5) / (need.length || 1));
  const mean = off.length ? off.reduce((a, b) => a + b, 0) / off.length : 0, uneven = off.length ? Math.sqrt(off.reduce((a, b) => a + (b - mean) ** 2, 0) / off.length) : 0;
  return { score, stars: starsFor(score), extra, missed: need.length - hits, late: (mean * 60) / bpm, uneven: (uneven * 60) / bpm, each: out.map((o) => (o.hit === o.of ? "good" : o.hit ? "part" : "missed")) };
}
export const starsFor = (score) => (score >= 0.93 ? 3 : score >= 0.8 ? 2 : score >= 0.6 ? 1 : 0);
/** what to say about it */
export function advice(r, slow) {
  const say = [["Not steady yet.", "A good start.", "Well played!", "Lovely playing!"][r.stars]];
  if (r.missed > r.extra + 2 && r.stars < 2) say.push(slow ? "Try a phrase at a time with Learn first." : "Slow it down: a slower tempo that never stops is better than a quick one that does.");
  else if (r.lag) say.push("Everything came a little late, by the same amount, so I allowed for it.  A wireless loudspeaker does that; otherwise, try to play with the click, not after it.");
  else if (r.late > 0.07) say.push("You are a little behind the beat.  Look ahead to the next note while you hold this one.");
  else if (r.late < -0.07) say.push("You are a little ahead of the beat.  Let each note have its full length.");
  else if (r.uneven > 0.085) say.push("The beat wavers a bit: count aloud as you play.");
  else if (r.extra > 2) say.push("There were some notes that are not in the music.");
  else if (r.stars === 3) say.push("Ready for a slightly faster tempo, or the next one.");
  return say.join("  ");
}
