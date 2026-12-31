// The orchestra and the noises off, worked out in code.
import { audio, playSamples } from "../../sound.js";
import { SCORES } from "./scores.js";

// ---- tunes: a melody and a bass, in letters (see parse), at so many beats a minute ----------------------
const TUNE = {
  overture: [132, "brass", "c5e e g c6 g5q e g c6e g5 e g d q g4e a b c5e e g c6 g5q c6 b5e a g f# g h", "c3q g c g c g c g g3 d3 g d c g c g d a g h"],
  hurry: [168, "string", "a4e a5 a4 g#5 a4 e5 a4 d#5 a4 e5 a4 c5 b4 e5 g#4 b4 a4e a5 a4 g#5 a4 e5 a4 f5 e5 d c b4 a4 g# a q", "a2q a a a a a e2 e a2 a a a d3 e a2 a"],
  mystery: [84, "string", "a3e r c4 r e4 r d#4 r e4 r c4 r a3 r r r g#3e r b3 r d4 r c#4 r d4 r b3 r g#3 r r r", "a2q r a r a r a r e2 r e r e r e r"],
  sad: [66, "flute", "e5q. d5e c5q b4 a4h r q a4e b4 c5q. b4e a4q g# a4h r h", "a2h e3 f2 c3 d3 e a2 a"],
  march: [116, "brass", "g4q. g4e c5q c5 e5q. d5e c5h e5q. f5e g5q e5 d5h r q g4 c5q. c5e d5q d5 e5q. f5e g5h a5q g5e f5 e5q d5 c5h r h", "c3q g c g c g c g c g c g g2 d3 g d c g g2 d3 c g c g f3 c g g2 c g c r"],
  waltz: [168, "string", "e5h g5q c6h g5q a5h f5q d5h. b4h d5q g5h f5q e5h d5q c5h. e5h g5q c6h g5q a5h b5q c6h. b5q a5 g5 f5 e5 d5 c5h. c5q r r", "c3q g g c g g f3 c4 c4 f3 c4 c4 g2 g3 g g2 g3 g c3 g g c g g c g g c g g f3 c4 c4 f3 c4 c4 g2 g3 g g2 g3 g c3 g g c r r"],
  hornpipe: [126, "flute", "g4e c5 c5 b4s c5 d5e c5 c5 e5 g5 e5 f5 a5 g5 e5 d5 b4 g4 g4 c5 c5 b4s c5 d5e c5 c5 e5 f5 a5 g5 e5 d5 b4 c5q c5", "c3e g3 c3 g3 c3 g3 c3 g3 f3 c4 c3 g3 g2 d3 g3 r c3 g3 c3 g3 c3 g3 c3 g3 f3 c4 g3 b3 c3 g3 c3 r"],
  triumph: [120, "brass", "c5q c5e c5 c5q e5 g5h e5h f5q f5e f5 f5q a5 g5h. g5q a5q g5e f5 e5q c5 d5q e5e d5 c5q b4 c5h g4h c5h r h", "c3q c c c c g c g f3 c f c c g c g f3 g c3 e g2 b2 a2 g2 c3 g2 c3 g2 c h r h"],
};
const STEP = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, LENGTH = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25, t: 1 / 3, u: 2 / 3 };
// "c5q. e g#4e r": note, sharp or flat, octave, length; octave and length carry on, and a lone length changes it,
// or "+e" makes it longer by so much.  t and u are the third and two thirds of a beat.
export function parse(notes) {
  const out = [];
  let octave = 4, len = 1, at = 0;
  for (const w of notes.replace(/\+/g, " +").split(/\s+/)) {
    const l = /^([whqs])(\.?)$/.exec(w), tie = /^\+([whqestu])(\.?)$/.exec(w), m = /^([a-gr])([#b]?)(\d?)([whqestu]?)(\.?)$/.exec(w);
    if (tie && out.length) {
      const more = LENGTH[tie[1]] * (tie[2] ? 1.5 : 1);
      out.at(-1).len += more;
      at += more;
      continue;
    }
    if (l && out.length) { // the note before it is this long
      const q = out.at(-1);
      len = LENGTH[l[1]] * (l[2] ? 1.5 : 1);
      at = q.at + len;
      q.len = len;
      continue;
    }
    if (!m) continue;
    if (m[3]) octave = +m[3];
    if (m[4]) len = LENGTH[m[4]] * (m[5] ? 1.5 : 1);
    out.push({ at, len, f: m[1] === "r" ? 0 : 440 * 2 ** ((octave - 4) + (STEP[m[1]] - 9 + (m[2] === "#" ? 1 : m[2] ? -1 : 0)) / 12) });
    at += len;
  }
  return { notes: out, beats: at };
}
const VOICE = { brass: ["sawtooth", 1500, 0.16, 0.7], string: ["sawtooth", 2300, 0.13, 0.9], flute: ["triangle", 4000, 0.3, 0.85], bass: ["triangle", 900, 0.3, 0.55], reed: ["sawtooth", 1100, 0.24, 0.8], soft: ["sawtooth", 1200, 0.045, 0.98], harp: ["triangle", 3200, 0.13, 2.2] };
const TOYS = 0.55;
// "Gm7:2 -:1 Bb:4" -> the notes under a melody, played in one of these ways
const SORTS = { "": [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], m7b5: [0, 3, 6, 10], 5: [0, 7, 12] };
export function under(chords, how) {
  const low = [], mid = [];
  let at = 0;
  for (const w of chords.split(" ")) {
    const [, name, beats] = /^(.+):([\d.]+)$/.exec(w), long = +beats;
    if (name !== "-") {
      const [, letter, sign, sort] = /^([A-G])([#b]?)(.*)$/.exec(name), root = (STEP[letter.toLowerCase()] + (sign === "#" ? 1 : sign ? -1 : 0) + 12) % 12, tones = SORTS[sort];
      const bass = root > 6 ? root - 24 : root - 12, up = tones.map((t) => { let n = root + t; while (n > 10) n -= 12; while (n < -2) n += 12; return n; }).sort((a, b) => a - b); // (semitones from middle C)
      const put = (list, n, t, len) => list.push({ at: at + t, len, f: 440 * 2 ** ((n - 9) / 12) }), strum = (t, len) => up.forEach((n) => put(mid, n, t, len));
      if (how === "hold") (put(low, bass, 0, long), strum(0, long));
      else if (how === "shiver") for (let t = 0; t < long; t += 0.25) put(mid, root + (t % 0.5 ? 7 : 0) - 12, t, 0.25);
      else if (how === "harp") {
        put(low, bass, 0, long);
        const run = [bass, ...up, up[0] + 12, ...up.slice(1).reverse()];
        for (let i = 0; i * 0.5 < long - 0.01; i++) put(mid, run[i % run.length], i * 0.5, 0.5);
      } else {
        const step = how === "waltz" ? 3 : how === "lilt" ? 1.5 : 1, off = how === "waltz" ? [1, 2] : how === "lilt" ? [1] : [0.5];
        for (let t = 0; t < long; t += step) {
          put(low, bass + (how !== "waltz" && t % (2 * step) ? (tones.includes(7) ? 7 : 6) : 0), t, Math.min(0.9, long - t));
          for (const o of off) if (t + o < long) strum(t + o, 0.4);
        }
      }
    }
    at += long;
  }
  return { low: { notes: low, beats: at }, mid: { notes: mid, beats: at } };
}
// the parts of a tune: [[{notes, beats}, voice], ...]
export function parts(name) {
  if (TUNE[name]) return { bpm: TUNE[name][0], parts: [[parse(TUNE[name][2]), TUNE[name][1]], [parse(TUNE[name][3]), "bass"]] };
  if (!SCORES[name]) return null;
  const [, bpm, voice, melody, chords, how, up = 0, more = {}] = SCORES[name], tune = parse(melody), { low, mid } = under(chords, how), k = 2 ** (up / 12);
  const moved = (p, by) => ({ beats: p.beats, notes: p.notes.map((n) => ({ ...n, f: n.f * by })) });
  const out = [[moved(tune, k), voice], [moved(low, k), "bass"], [moved(mid, k), how === "harp" ? "harp" : "soft"]];
  if (more.eight) out.push([moved(tune, k / 2), "reed"]);
  if (more.fifth) out.push([moved(tune, k / 1.4983), voice]);
  return { bpm, parts: out };
}

export class Orchestra {
  constructor() {
    this.volume = 0.7;
    this.tune = null;
    this.level = 1;
    this.fading = new Set();
  }
  // Another tune comes in as the last one dies away, and silence (no name) comes slowly.
  play(name) {
    if (name === this.tune) return;
    const after = !!this.out;
    this.stop(name ? 0.9 : 2.6);
    const score = name && parts(name);
    if (!score || !this.volume) return;
    this.tune = name;
    const c = audio(), beat = 60 / score.bpm, long = Math.max(...score.parts.map((p) => p[0].beats)) * beat;
    const out = (this.out = c.createGain());
    out.gain.value = this.volume * TOYS * this.level;
    out.connect(c.destination);
    let from = c.currentTime + (after ? 0.7 : 0.08);
    const round = () => {
      from = Math.max(from, c.currentTime + 0.05);
      for (const [part, v] of score.parts) for (const n of part.notes) if (n.f) this.note(c, out, v, n.f, from + n.at * beat, n.len * beat);
      from += long;
      this.timer = setTimeout(round, Math.max(50, (from - c.currentTime - 1.5) * 1000));
    };
    round();
  }
  note(c, out, voice, f, at, secs) {
    const [wave, cut, loud, held] = VOICE[voice], o = c.createOscillator(), g = c.createGain(), l = c.createBiquadFilter(), end = at + secs * held;
    o.type = wave;
    o.frequency.value = f;
    l.type = "lowpass";
    l.frequency.value = cut;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(loud, at + 0.02);
    g.gain.exponentialRampToValueAtTime(loud * 0.4, end);
    g.gain.linearRampToValueAtTime(0, end + 0.05);
    o.connect(l).connect(g).connect(out);
    o.start(at);
    o.stop(end + 0.07);
  }
  quiet(level) { // softer while somebody speaks
    this.level = level;
    if (this.out) this.out.gain.setTargetAtTime(this.volume * TOYS * level, audio().currentTime, 0.3);
  }
  // Fade away in so many seconds.  A quick stop takes along whatever was still fading.
  stop(secs = 0.3) {
    clearTimeout(this.timer);
    this.tune = null;
    if (this.out) this.fading.add(this.out);
    if (!this.fading.size) return;
    const now = audio().currentTime;
    for (const g of secs < 0.5 ? this.fading : [this.out]) {
      if (!g) continue;
      g.gain.setTargetAtTime(0, now, secs / 4);
      setTimeout(() => (g.disconnect(), this.fading.delete(g)), secs * 1500);
    }
    this.out = null;
  }
}

// ---- noises off --------------------------------------------------------------------------------------
const RATE = 22050, make = (secs, f) => {
  const out = new Float32Array(Math.floor(secs * RATE));
  for (let i = 0; i < out.length; i++) out[i] = Math.max(-1, Math.min(1, f(i / RATE)));
  return out;
};
const rumble = (k) => { // noise with the top taken off
  let v = 0;
  return () => (v += (Math.random() * 2 - 1 - v) * k);
};
const ring = (t, f, d) => (Math.sin(6.283 * f * t) + 0.6 * Math.sin(6.283 * f * 2.76 * t) + 0.4 * Math.sin(6.283 * f * 5.4 * t)) * Math.exp(-d * t) * 0.5;
const hits = (times, each) => (t) => times.reduce((s, at) => (t >= at ? s + each(t - at) : s), 0);
const NOISES = {
  thunder: () => { const n = rumble(0.05), sheet = rumble(0.3); return make(3, (t) => (n() * 5 + sheet() * 0.25) * Math.exp(-1.3 * t) * (0.7 + 0.3 * Math.sin(t * 23 + Math.sin(t * 9) * 3)) * Math.min(1, t * 20)); }, // (a sheet of tin)
  shot: () => { const n = rumble(0.4); return make(0.7, (t) => n() * 1.7 * Math.exp(-9 * t)); },
  explosion: () => { const n = rumble(0.07), m = rumble(0.4); return make(3.2, (t) => n() * 7 * Math.exp(-1.5 * t) + m() * 0.8 * Math.exp(-6 * t)); },
  clash: () => make(0.5, hits([0, 0.03], (t) => ring(t, 1450, 11) * 0.5)),
  bell: () => make(2.4, (t) => ring(t, 520, 1.8)),
  clock: () => make(8.4, hits([...Array(12)].map((_, i) => i * 0.62), (t) => ring(t, 392, 3.4) * 0.8)),
  knock: () => { const n = rumble(0.2); return make(0.9, (t) => hits([0, 0.24, 0.48], (u) => Math.sin(6.283 * 130 * u) * Math.exp(-30 * u) + n() * Math.exp(-50 * u))(t)); },
  splash: () => { const n = rumble(0.5); return make(1.1, (t) => n() * 0.9 * Math.min(1, t * 30) * Math.exp(-3.6 * t)); },
  horn: () => make(1.6, (t) => { const f = t < 0.5 ? 294 : 392; return [1, 2, 3, 4, 5].reduce((s, k) => s + Math.sin(6.283 * f * k * t) / k, 0) * 0.28 * Math.min(1, t * 14, (1.6 - t) * 6); }),
  roar: () => { const n = rumble(0.25); return make(1.5, (t) => (Math.sin(6.283 * (85 - 22 * t) * t + 5 * n()) * 0.6 + n() * 0.7) * Math.min(1, t * 7, (1.5 - t) * 3)); },
  applause: () => { const claps = [...Array(340)].map(() => Math.random() ** 1.3 * 4); claps.sort((a, b) => a - b); const out = make(4.3, () => 0); for (const at of claps) { const s = Math.floor(at * RATE), k = 0.12 + Math.random() * 0.22; for (let i = 0; i < 420 && s + i < out.length; i++) out[s + i] += (Math.random() * 2 - 1) * k * Math.exp(-i / 95); } return out; },
  scream: () => make(0.9, (t) => { const f = 900 + 500 * Math.min(1, t * 4) - 350 * t; return (Math.sin(6.283 * f * t + Math.sin(t * 44) * 0.9) * 0.35 + Math.sin(6.283 * 2 * f * t) * 0.1) * Math.min(1, t * 18, (0.9 - t) * 5); }),
  purr: () => { const n = rumble(0.12); return make(3.6, (t) => { const b = 0.5 + 0.5 * Math.sin(6.283 * 25 * t), slow = 0.7 + 0.3 * Math.sin(6.283 * 0.55 * t); return (n() * 2.6 * b * b + Math.sin(6.283 * 50 * t) * 0.3 * b + Math.sin(6.283 * 100 * t) * 0.14 * b) * slow * Math.min(1, t * 2.5, (3.6 - t) * 1.6); }); }, // (twenty-five to the second)
  train: () => { const n = rumble(0.1), m = rumble(0.45); return make(4, (t) => { const near = Math.exp(-(((t - 2) / 1.1) ** 2)), clack = [0, 0.13].reduce((s, d) => s + Math.exp(-34 * ((t + d) % 0.62)), 0); return (n() * 3 + m() * 0.9 * clack + Math.sin(6.283 * 62 * t) * 0.12) * near; }); },
  brush: () => { const n = rumble(0.6); return make(0.16, (t) => n() * 0.4 * Math.min(1, t * 40, (0.16 - t) * 14)); },
};
const kept = new Map();
export function noise(name, volume = 0.7) {
  if (!NOISES[name] || !volume) return null;
  if (!kept.has(name)) kept.set(name, NOISES[name]());
  return playSamples(kept.get(name), { gain: volume });
}

// ---- voices: the browser's own, if it has any ----------------------------------------------------------
export const canSpeak = () => typeof speechSynthesis !== "undefined";
export function speak(text, { lady = false, scowl = false, small = false, n = 0 } = {}, volume = 1) {
  if (!canSpeak()) return null;
  const all = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang)), hers = /female|samantha|victoria|karen|moira|tessa|fiona|kate|serena|susan|zira|hazel|martha/i, his = /\bmale|daniel|alex|fred|oliver|george|david|mark|arthur|gordon|rishi|thomas/i;
  const fit = all.filter((v) => (lady ? hers : his).test(v.name)), from = fit.length ? fit : all, u = new SpeechSynthesisUtterance(text);
  if (from.length) u.voice = from[n % from.length];
  u.lang = u.voice?.lang || "en-GB";
  u.volume = volume;
  u.pitch = lady ? 1.15 + (n % 3) * 0.12 : scowl ? 0.45 : small ? 1.5 : 0.75 + (n % 3) * 0.15;
  u.rate = scowl ? 0.88 : 0.98;
  const ended = new Promise((done) => (u.onend = u.onerror = done));
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  return { ended, stop: () => speechSynthesis.cancel() };
}
