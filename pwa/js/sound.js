// Sounds made on the fly, with nothing to download.
let ctx = null;
export function audio() {
  ctx ||= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}
const RATE = 22050;

const tone = (freq, secs, amp = 0.5, decay = 0, partials = [[1, 1]]) => {
  const total = partials.reduce((n, p) => n + p[1], 0), out = new Float32Array(Math.floor(secs * RATE));
  for (let i = 0; i < out.length; i++) {
    const t = i / RATE, tail = Math.min(1, (secs - t) / 0.005);
    let v = 0;
    for (const [k, a] of partials) v += (a / total) * Math.sin(2 * Math.PI * freq * k * t);
    out[i] = amp * (decay ? Math.exp(-decay * t) : 1) * Math.min(1, t / 0.004) * tail * v;
  }
  return out;
};
const rest = (secs) => new Float32Array(Math.floor(secs * RATE));
const join = (...parts) => {
  const out = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
};
const fill = (secs, f) => rest(secs).map((_, i) => f(i / RATE));
const clatter = () => fill(1.2, (t) => {
  const f = 2 * Math.PI * 1760 * t, k = t * 24, ring = Math.exp(-(k % 0.5) * 9);
  return 0.55 * (k % 1 < 0.5 ? 1 : 0.15) * (0.35 + 0.65 * ring) * ((Math.sin(f) + 0.55 * Math.sin(f * 2.76) + 0.3 * Math.sin(f * 5.4)) / 1.85);
});
const sweep = (secs, from, to, amp = 0.4) => {
  let ph = 0;
  return fill(secs, (t) => {
    ph += (2 * Math.PI * (from + ((to - from) * t) / secs)) / RATE;
    return amp * Math.sin(ph) * Math.min(1, t / 0.004, (secs - t) / 0.01);
  });
};
const noise = (secs, amp, decay) => fill(secs, (t) => amp * (Math.random() * 2 - 1) * Math.exp(-decay * t));

export const SAMPLES = {
  bell: () => join(clatter(), rest(0.5), clatter(), rest(0.5)),
  beeper() {
    const b = join(tone(1000, 0.09, 0.45), rest(0.07)), four = join(b, b, b, b, rest(0.5));
    return join(four, four);
  },
  chime: () => join(...[659.3, 523.3, 587.3, 392].map((f) => tone(f, 0.7, 0.5, 3.2, [[1, 1], [2, 0.35], [3, 0.12]])), rest(0.6)),
  buzzer() {
    const b = fill(0.6, (t) => (Math.sin(2 * Math.PI * 180 * t) >= 0 ? 0.35 : -0.35));
    return join(b, rest(0.35), b, rest(0.35));
  },
  cuckoo() {
    const c = join(tone(784, 0.28, 0.5, 1.5), rest(0.04), tone(622, 0.42, 0.5, 1.5), rest(0.35));
    return join(c, c, c, rest(0.4));
  },
  strike(n = 1) {
    n = Math.max(1, Math.min(12, n));
    const one = tone(220, 1.5, 0.6, 2.4, [[1, 1], [2, 0.55], [2.76, 0.4], [4.1, 0.2]]), out = rest((n - 1) * 1.1 + 1.5);
    for (let k = 0; k < n; k++) one.forEach((v, i) => (out[Math.floor(k * 1.1 * RATE) + i] += v));
    return out;
  },
  beep: () => tone(800, 0.14, 0.35),
  boing: () => sweep(0.4, 320, 90, 0.5),
  harpsichord: () => tone(440, 0.6, 0.4, 5, [[1, 1], [2, 0.7], [3, 0.5], [4, 0.4], [5, 0.25]]),
  click: () => noise(0.02, 0.5, 200),
  pop: () => sweep(0.07, 300, 900, 0.5),
  whoosh: () => noise(0.35, 0.25, 7),
  dialing: () => join(...[[697, 1209], [770, 1336], [852, 1477], [941, 1336], [697, 1477]].map(([a, b]) => join(fill(0.12, (t) => 0.2 * (Math.sin(2 * Math.PI * a * t) + Math.sin(2 * Math.PI * b * t))), rest(0.06)))),
  laser: () => sweep(0.3, 1800, 150, 0.35),
  coin: () => join(tone(988, 0.08, 0.35), tone(1319, 0.3, 0.35, 6)),
  drum: () => join(sweep(0.18, 160, 45, 0.8), rest(0.02)),
  meow: () => join(sweep(0.18, 500, 780, 0.35), sweep(0.35, 780, 420, 0.35)),
  woof: () => join(sweep(0.09, 260, 130, 0.7), noise(0.05, 0.15, 40)),
};

const cache = new Map();
let playing = new Set();
// Start playing samples; the handle has stop() and `ended`, a promise.
export function playSamples(data, { gain = 1 } = {}) {
  const c = audio(), src = c.createBufferSource(), vol = c.createGain();
  const buf = data instanceof AudioBuffer ? data : c.createBuffer(1, Math.max(1, data.length), RATE);
  if (buf !== data) buf.copyToChannel(data, 0);
  src.buffer = buf;
  vol.gain.value = gain;
  src.connect(vol).connect(c.destination);
  const handle = { secs: buf.duration, stop: () => src.stop(), playing: true };
  handle.ended = new Promise((done) => (src.onended = () => {
    handle.playing = false;
    playing.delete(handle);
    done();
  }));
  src.start();
  playing.add(handle);
  return handle;
}
export function sound(name, n) {
  if (!SAMPLES[name]) return null;
  const key = name + (n || "");
  if (!cache.has(key)) cache.set(key, SAMPLES[name](n));
  return playSamples(cache.get(key));
}
export const silence = () => {
  for (const h of [...playing]) h.stop();
};
export const beep = () => sound("beep");

// A tune, in the words HyperTalk used: "c4q d e fe g4h" is note, accidental
// (# or b), octave, length (w h q e s t x, with . for dotted and 3 for triplet).
// Octave and length carry on to the next note; r is a rest.
export function melody(notes, { instrument = "harpsichord", tempo = 120 } = {}) {
  const voice = { harpsichord: [5, [[1, 1], [2, 0.7], [3, 0.5], [4, 0.4], [5, 0.25]]], flute: [0.4, [[1, 1], [2, 0.12]]], bell: [2.4, [[1, 1], [2, 0.55], [2.76, 0.4], [4.1, 0.2]]], organ: [0, [[1, 1], [2, 0.5], [4, 0.3]]], boing: [6, [[1, 1], [1.5, 0.6]]], square: [1, [[1, 1], [3, 0.33], [5, 0.2], [7, 0.14]]] }[instrument] || [4, [[1, 1], [2, 0.4]]];
  const parts = [];
  let octave = 4, len = 1;
  for (const w of notes.trim().split(/[\s,]+/)) {
    const m = /^([a-gr])([#b]?)(\d?)([whqestx]?)(\.?)(3?)$/i.exec(w);
    if (!m) continue;
    if (m[3]) octave = +m[3];
    if (m[4]) len = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25, t: 0.125, x: 0.0625 }[m[4].toLowerCase()] * (m[5] ? 1.5 : 1) * (m[6] ? 2 / 3 : 1);
    const secs = (len * 60) / tempo, step = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }[m[1].toLowerCase()];
    parts.push(step === undefined ? rest(secs) : tone(261.63 * 2 ** (octave - 4 + (step + (m[2] === "#" ? 1 : m[2] ? -1 : 0)) / 12), secs, 0.45, voice[0], voice[1]));
  }
  return playSamples(join(...parts));
}
