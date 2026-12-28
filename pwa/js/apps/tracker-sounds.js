// Tracker's box of sounds, all worked out here.  A pitched one sounds middle C when C-2
// is played, and the drums are meant for C-3, so they have the most room at the top.
import { emptySample } from "./tracker-engine.js";

const C2 = 8287, C3 = 16574, CYCLE = 32; // samples a second at those notes; the length of one wave
let seed = 1;
const rnd = () => { // always the same noise
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 2147483648 - 1;
};
const TURN = 2 * Math.PI, sin = (x) => Math.sin(TURN * x);
function make(secs, rate, f) { // f(seconds, waves of middle C gone by, sample number)
  const n = Math.floor(secs * rate) & ~1;
  return Float32Array.from({ length: n }, (_, i) => f(i / rate, i / CYCLE, i));
}
function filter(data, cut) { // cut(i): how much gets through, 0 to 1
  let a = 0, b = 0;
  return data.map((v, i) => {
    const k = cut(i);
    a += (v - a) * k;
    b += (a - b) * k;
    return b;
  });
}
const high = (data, k) => {
  let low = 0;
  return data.map((v) => v - (low += (v - low) * k));
};
const looped = (data) => [data, 0, data.length];
const soft = (t, secs, end = 0.02) => Math.min(1, (secs - t) / end);
// partials that go round a whole number of times in the loop, so that nothing clicks
const pad = (n, parts) => looped(Float32Array.from({ length: n }, (_, i) => parts.reduce((s, [turns, amp, at = 0]) => s + amp * sin((turns * i) / n + at), 0)));
const saws = (n, base, tunes, bright) => {
  const parts = [];
  for (const [d, amp] of tunes) for (let k = 1; k * (base + d) < n * 0.42; k++) parts.push([k * (base + d), (amp / k) * bright(k), (k * d * 0.37) % 1]);
  return pad(n, parts);
};
const one = (f) => looped(Float32Array.from({ length: CYCLE }, (_, i) => f(i / CYCLE)));
const chord = (notes) => {
  seed = 5;
  const d = make(0.75, C2, (t, w) => notes.reduce((s, n) => {
    const p = w * 2 ** (n / 12);
    return s + (p % 1) * 2 - 1 + ((p * 1.004) % 1) * 2 - 1;
  }, 0) * Math.exp(-3.2 * t) * soft(t, 0.75));
  return filter(d, (i) => 0.25 + 0.6 * Math.exp(-i / 1800));
};
function string(secs, wave, damp, bright) { // plucked: noise going round and round, a little duller each time
  seed = 11;
  const size = wave + 1;
  let buf = filter(Float32Array.from({ length: size }, rnd), () => bright), at = 0;
  const mean = buf.reduce((a, b) => a + b) / size;
  buf = buf.map((v) => v - mean);
  return make(secs, C2, (t) => {
    const v = damp * (0.25 * buf[at] + 0.5 * buf[(at + 1) % size] + 0.25 * buf[(at + 2) % size]);
    buf[at] = v;
    at = (at + 1) % size;
    return v * soft(t, secs);
  });
}
const struck = (secs, parts, hammer = 0) => make(secs, C2, (t, w) => (parts.reduce((s, [k, a, fade]) => s + a * sin(k * w) * Math.exp(-fade * t), 0) + hammer * rnd() * Math.exp(-t * 180)) * Math.min(1, t / 0.002) * soft(t, secs));

/** [name, kind, volume, how it is made] */
export const KIT = [
  ["Kick", "Drums", 64, () => make(0.32, C3, (t) => sin(46 * t + 5.2 * (1 - Math.exp(-t * 32))) * Math.exp(-9 * t) + 0.35 * rnd() * Math.exp(-t * 400))],
  ["Snare", "Drums", 60, () => { const n = high(make(0.26, C3, () => rnd()), 0.25); return make(0.26, C3, (t, _, i) => 0.75 * n[i] * Math.exp(-15 * t) + 0.7 * sin(185 * t + 0.7 * (1 - Math.exp(-t * 60))) * Math.exp(-22 * t)); }],
  ["Closed Hat", "Drums", 40, () => high(high(make(0.07, C3, (t) => rnd() * Math.exp(-65 * t)), 0.7), 0.6)],
  ["Open Hat", "Drums", 36, () => high(high(make(0.36, C3, (t) => rnd() * Math.exp(-9 * t) * soft(t, 0.36)), 0.7), 0.6)],
  ["Clap", "Drums", 54, () => filter(high(make(0.26, C3, (t) => rnd() * (t < 0.034 ? Math.exp(-(t % 0.0113) * 260) : Math.exp(-(t - 0.034) * 20))), 0.3), () => 0.75)],
  ["Tom", "Drums", 60, () => make(0.42, C3, (t) => (sin(95 * t + 1.7 * (1 - Math.exp(-t * 18))) + 0.12 * rnd() * Math.exp(-40 * t)) * Math.exp(-7.5 * t))],
  ["Rim", "Drums", 50, () => make(0.06, C3, (t) => (sin(1680 * t) + 0.7 * sin(520 * t) + 0.4 * rnd()) * Math.exp(-90 * t))],
  ["Cowbell", "Drums", 40, () => filter(make(0.32, C3, (t) => (Math.sign(sin(562 * t)) + Math.sign(sin(845 * t))) * (0.7 * Math.exp(-50 * t) + 0.3 * Math.exp(-11 * t))), () => 0.6)],
  ["Shaker", "Drums", 34, () => high(make(0.11, C3, (t) => rnd() * Math.min(1, t / 0.03) * Math.exp(-Math.max(0, t - 0.03) * 45)), 0.75)],
  ["Crash", "Drums", 44, () => high(make(1.5, C3, (t) => (rnd() + 0.25 * (sin(3170 * t) + sin(4410 * t) + sin(5230 * t))) * Math.exp(-3 * t) * soft(t, 1.5, 0.2)), 0.55)],
  ["Round Bass", "Bass", 60, () => struck(1, [[0.25, 1, 2.6], [0.5, 0.45, 4], [0.75, 0.16, 7], [1, 0.08, 9]])],
  ["Pick Bass", "Bass", 60, () => string(1.1, CYCLE * 4, 0.997, 0.55)],
  ["Acid Bass", "Bass", 54, () => filter(make(0.8, C2, (t, w) => (((w / 4) % 1) * 2 - 1) * Math.exp(-1.5 * t) * soft(t, 0.8)), (i) => 0.08 + 0.75 * Math.exp(-i / 900))],
  ["Square Bass", "Bass", 48, () => looped(Float32Array.from({ length: CYCLE * 4 }, (_, i) => (i < CYCLE * 2 ? 0.9 : -0.9) + 0.1 * sin(i / CYCLE / 4)))],
  ["Piano", "Keys", 60, () => struck(1.5, [[1, 1, 2.2], [2.001, 0.55, 3], [3.004, 0.3, 4], [4.01, 0.2, 5], [5.02, 0.12, 6.5], [6.03, 0.08, 8], [8.06, 0.04, 10]], 0.12)],
  ["Low Piano", "Keys", 60, () => struck(1.9, [[0.5, 1, 1.6], [1, 0.7, 2], [1.502, 0.45, 2.6], [2.004, 0.32, 3.2], [2.51, 0.22, 4], [3.02, 0.16, 5], [4.04, 0.1, 6], [5.07, 0.06, 8]], 0.12)],
  ["Electric Piano", "Keys", 58, () => make(1.4, C2, (t, w) => sin(w + (0.32 * Math.exp(-3.5 * t)) * sin(w) + 0.06 * Math.exp(-14 * t) * sin(7 * w)) * Math.exp(-2.3 * t) * Math.min(1, t / 0.002) * soft(t, 1.4))],
  ["Organ", "Keys", 44, () => pad(1024, [[16, 0.7], [32, 1], [48, 0.55, 0.2], [64, 0.45], [96, 0.22, 0.3], [128, 0.25], [193, 0.06]])],
  ["Bell", "Keys", 48, () => struck(1.9, [[1, 0.9, 1.8], [2, 0.5, 2.4], [2.76, 0.55, 3], [4.07, 0.3, 4.4], [5.4, 0.22, 6], [0.5, 0.25, 1.6]])],
  ["Marimba", "Keys", 60, () => struck(0.55, [[1, 1, 8], [3.93, 0.4, 22], [9.2, 0.14, 45]], 0.1)],
  ["Guitar", "Strings", 60, () => string(1.5, CYCLE, 0.999, 0.7)],
  ["Strings", "Strings", 40, () => saws(8192, 256, [[0, 1], [-2, 0.8], [3, 0.7]], (k) => 1 / (1 + k * 0.12))],
  ["Choir", "Strings", 46, () => saws(8192, 256, [[0, 1], [-1, 0.8], [2, 0.7]], (k) => 0.15 + 1.5 * Math.exp(-((k - 2.6) ** 2) / 1.2) + 0.7 * Math.exp(-((k - 10) ** 2) / 4))],
  ["Brass", "Wind", 48, () => { const d = saws(CYCLE * 128, 128, [[0, 1], [1, 0.5]], (k) => 1 / (1 + k * 0.05))[0], n = d.length, all = new Float32Array(n * 2).map((_, i) => d[i % n]); return [filter(all, (i) => Math.min(0.75, 0.08 + i / 1100)).map((v, i) => v * Math.min(1, i / 160)), n, n]; }],
  ["Flute", "Wind", 52, () => pad(2048, [[64, 1], [128, 0.22, 0.1], [192, 0.1, 0.3], [63, 0.05], [65, 0.05, 0.5]])],
  ["Square", "Chips", 36, () => one((p) => (p < 0.5 ? 1 : -1))],
  ["Pulse", "Chips", 38, () => one((p) => (p < 0.25 ? 1 : -1))],
  ["Thin Pulse", "Chips", 40, () => one((p) => (p < 0.125 ? 1 : -1))],
  ["Saw", "Chips", 40, () => one((p) => 1 - 2 * p)],
  ["Triangle", "Chips", 60, () => one((p) => 1 - 4 * Math.abs(p - 0.5))],
  ["Two Saws", "Chips", 40, () => saws(4096, 128, [[0, 1], [1, 1]], () => 1)],
  ["Minor Chord", "Chords", 46, () => chord([0, 3, 7, 12])],
  ["Major Chord", "Chords", 46, () => chord([0, 4, 7, 12])],
  ["Zap", "Effects", 44, () => make(0.35, C3, (t) => Math.sign(sin(1500 * (1 - Math.exp(-t * 9)) / 9)) * Math.exp(-7 * t))],
  ["Riser", "Effects", 40, () => { const n = make(1.9, C3, (t) => rnd() * (t / 1.9) ** 2 * soft(t, 1.9)); return high(filter(n, (i) => 0.04 + 0.7 * (i / n.length) ** 2), 0.1); }],
];

/** a sound from the box, as a sample for a song */
export function fromKit(name) {
  const [, , volume, how] = KIT.find((k) => k[0] === name);
  seed = 1;
  const got = how(), [wave, loop, loopLen] = Array.isArray(got) ? got : [got, 0, 0], top = wave.reduce((a, v) => Math.max(a, Math.abs(v)), 1e-9);
  return { ...emptySample(), name, volume, loop, loopLen, data: Int8Array.from(wave, (v) => Math.round((v / top) * 126)) };
}
/** what a new song has to begin with */
export const STARTER = ["Kick", "Snare", "Closed Hat", "Open Hat", "Clap", "Round Bass", "Acid Bass", "Piano", "Electric Piano", "Bell", "Strings", "Pulse", "Two Saws", "Flute", "Minor Chord", "Major Chord"];
export function starterKit(song, names = STARTER) {
  names.forEach((n, i) => (song.samples[i + 1] = fromKit(n)));
  return song;
}
