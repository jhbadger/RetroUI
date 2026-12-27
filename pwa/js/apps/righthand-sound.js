// Right-Hand Piano's instrument: a piano sound worked out here, its pedal, and the metronome.
import { audio } from "../sound.js";

const RATE = 22050, SPACE = 3, strings = new Map();
/** a struck string: the higher parts of the sound die away first, and high notes sooner than low ones */
export function string(midi) {
  const f0 = 440 * 2 ** ((midi - 69) / 12), secs = Math.max(1.2, Math.min(4.5, 4.5 - (midi - 40) * 0.055)), n = Math.floor(secs * RATE), out = new Float32Array(n);
  const stiff = 0.0003 * 2 ** ((midi - 60) / 14), slow = 0.55 * 2 ** ((midi - 60) / 22);
  let all = 0;
  for (let k = 1; k <= 12; k++) {
    const f = f0 * k * Math.sqrt(1 + stiff * k * k);
    if (f > RATE * 0.45) break;
    const amp = Math.abs(Math.sin((Math.PI * k) / 7.3)) / k ** 1.25, w = (2 * Math.PI * f) / RATE;
    all += amp;
    for (const [part, rate, off] of [[0.7, 2.6, 1], [0.3, 0.8, 1.0007]]) { // (each note has several strings, not quite alike)
      const turn = 2 * Math.cos(w * off), fade = Math.exp(-(slow * rate * (1 + 0.32 * (k - 1))) / RATE);
      let a = 0, b = Math.sin(w * off), g = amp * part;
      for (let i = 0; i < n; i++) {
        out[i] += g * a;
        g *= fade;
        [a, b] = [b, turn * b - a];
      }
    }
  }
  let thud = 0;
  for (let i = 0; i < n; i++) {
    if (i < 900) thud += ((Math.random() * 2 - 1) * Math.exp(-i / 160) - thud) * 0.12; // the hammer
    else thud = 0;
    out[i] = (out[i] / all + thud * 0.25) * Math.min(1, i / 40, (n - i) / 400) * 0.8;
  }
  return out;
}

export class Piano {
  constructor() {
    Object.assign(this, { held: new Map(), ringing: new Set(), planned: new Set(), pedal: false, out: null });
  }
  get ctx() {
    const c = audio();
    if (!this.out) {
      this.out = c.createDynamicsCompressor();
      this.out.threshold.value = -14;
      this.out.connect(c.destination);
    }
    return c;
  }
  get now() {
    return this.ctx.currentTime;
  }
  /** how long after its time a sound is heard */
  get delay() {
    const c = this.ctx;
    return Math.min(0.4, c.outputLatency || c.baseLatency || 0);
  }
  buffer(midi) {
    const root = Math.round(midi / SPACE) * SPACE;
    if (!strings.has(root)) {
      const data = string(root), b = this.ctx.createBuffer(1, data.length, RATE);
      b.copyToChannel(data, 0);
      strings.set(root, b);
    }
    return [strings.get(root), 2 ** ((midi - root) / 12)];
  }
  /** make the sounds of these notes ready, a few at a time, so that the first touch isn't late */
  prepare(notes) {
    const roots = [...new Set(notes.map((n) => Math.round(n / SPACE) * SPACE))].filter((n) => !strings.has(n));
    clearTimeout(this.preparing);
    const next = () => {
      if (!roots.length) return;
      this.buffer(roots.shift());
      this.preparing = setTimeout(next, 15);
    };
    this.preparing = setTimeout(next, 60);
  }
  voice(midi, loud, when) {
    const c = this.ctx, [buffer, rate] = this.buffer(midi), src = c.createBufferSource(), gain = c.createGain(), soft = c.createBiquadFilter(), at = Math.max(when, c.currentTime);
    src.buffer = buffer;
    src.playbackRate.value = rate;
    soft.type = "lowpass";
    soft.frequency.value = Math.min(9000, 500 + 440 * 2 ** ((midi - 69) / 12) * (1 + 7 * loud));
    gain.gain.value = 0.08 + 0.75 * loud ** 1.6;
    src.connect(soft).connect(gain).connect(this.out);
    src.start(at);
    const v = { midi, src, gain, at };
    src.onended = () => {
      this.ringing.delete(v);
      this.planned.delete(v);
    };
    return v;
  }
  stop(v, when = this.now, quick = 0.07) {
    v.gain.gain.setTargetAtTime(0, Math.max(when, v.at), quick);
    v.src.stop(Math.max(when, v.at) + quick * 7);
  }
  // ---- played by hand
  down(midi, loud = 0.65) {
    const was = this.held.get(midi);
    if (was) this.stop(was);
    for (const v of this.ringing) if (v.midi === midi) this.quieten(v);
    this.held.set(midi, this.voice(midi, loud, 0));
  }
  up(midi) {
    const v = this.held.get(midi);
    if (!v) return;
    this.held.delete(midi);
    if (this.pedal) this.ringing.add(v);
    else this.stop(v);
  }
  quieten(v) {
    this.ringing.delete(v);
    this.stop(v);
  }
  /** let go of whatever only the pedal is holding */
  clear() {
    for (const v of [...this.ringing]) this.quieten(v);
  }
  setPedal(on) {
    this.pedal = on;
    if (!on) this.clear();
  }
  // ---- played by itself
  plan(midi, loud, when, secs) {
    const v = this.voice(midi, loud, when);
    this.planned.add(v);
    this.stop(v, when + secs);
  }
  click(when, strong) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(), at = Math.max(when, c.currentTime);
    o.frequency.value = strong ? 1760 : 1175;
    g.gain.setValueAtTime(strong ? 0.3 : 0.17, at);
    g.gain.exponentialRampToValueAtTime(0.001, at + 0.06);
    o.connect(g).connect(this.out);
    o.start(at);
    o.stop(at + 0.08);
    const v = { src: o, gain: g, at };
    this.planned.add(v);
    o.onended = () => this.planned.delete(v);
  }
  silence() {
    if (!this.out) return;
    for (const v of this.planned) {
      v.gain.gain.cancelScheduledValues(0);
      v.gain.gain.setTargetAtTime(0, this.now, 0.03);
      v.src.stop(this.now + 0.2);
    }
    this.planned.clear();
    for (const m of [...this.held.keys()]) this.up(m);
    this.clear();
  }
}
