// Tracker's way to the speakers: the song a little ahead of time, and notes played by hand at once.
import { audio } from "../sound.js";
import { hertz, period } from "./tracker-engine.js";

const AHEAD = 0.16, HIDDEN = 1.8, PIECE = 1024, RATE = 22050; // seconds; a page nobody looks at is only woken once a second

export class Speaker {
  constructor() {
    Object.assign(this, { player: null, buffers: new WeakMap(), voices: new Set() });
    this.seen = () => this.pump();
    document.addEventListener("visibilitychange", this.seen);
  }
  get ctx() {
    const c = audio();
    if (!this.out) {
      this.out = c.createGain();
      this.out.connect(c.destination);
    }
    return c;
  }
  play(player) {
    this.stop();
    const c = this.ctx;
    player.rate = c.sampleRate;
    this.gain = c.createGain();
    this.gain.connect(this.out);
    this.player = player;
    this.at = Math.ceil((c.currentTime + 0.05) * c.sampleRate); // counted in samples, so that the pieces join
    this.rows = [];
    let from = this.at;
    this.late = (by) => (from += by);
    player.onrow = (e) => this.rows.push({ ...e, time: (from + e.frame) / player.rate });
    this.timer = setInterval(() => this.pump(), 30);
    this.pump();
  }
  pump() {
    const p = this.player;
    if (!p) return;
    const c = this.ctx, ahead = document.hidden ? HIDDEN : AHEAD;
    if (this.at < c.currentTime * p.rate) { // it ran dry
      const soon = Math.ceil((c.currentTime + 0.03) * p.rate);
      this.late(soon - this.at);
      this.at = soon;
    }
    while (this.at < (c.currentTime + ahead) * p.rate) {
      const b = c.createBuffer(2, PIECE, p.rate), src = c.createBufferSource();
      p.render(b.getChannelData(0), b.getChannelData(1));
      src.buffer = b;
      src.connect(this.gain);
      src.start(this.at / p.rate);
      this.at += PIECE;
    }
  }
  /** the newest row that has been heard since the last time, with all that were struck on the way */
  heard() {
    if (!this.player) return null;
    const c = this.ctx, now = c.currentTime - Math.min(0.4, c.outputLatency || c.baseLatency || 0);
    let got = null;
    while (this.rows.length && this.rows[0].time <= now) {
      const r = this.rows.shift();
      got = got ? { ...r, struck: r.struck.map((v, i) => Math.max(v, got.struck[i] || 0)) } : r;
    }
    return got;
  }
  /** a song that stops itself, and has been heard to the end */
  get finished() {
    return !!this.player?.halted && !this.rows.length;
  }
  stop() {
    clearInterval(this.timer);
    if (this.gain) {
      const g = this.gain;
      g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.01);
      setTimeout(() => g.disconnect(), 120);
    }
    this.player = this.gain = null;
  }

  // ---- by hand
  /** begin a note; the answer lets go of it */
  note(sample, note) {
    if (!sample.data.length) return () => {};
    const c = this.ctx, src = c.createBufferSource(), gain = c.createGain();
    let b = this.buffers.get(sample.data);
    if (!b) {
      b = c.createBuffer(1, sample.data.length, RATE);
      b.copyToChannel(Float32Array.from(sample.data, (v) => v / 128), 0);
      this.buffers.set(sample.data, b);
    }
    src.buffer = b;
    src.playbackRate.value = hertz(period(note, sample.fine)) / RATE;
    if (sample.loopLen > 2) Object.assign(src, { loop: true, loopStart: sample.loop / RATE, loopEnd: (sample.loop + sample.loopLen) / RATE });
    gain.gain.value = (sample.volume / 64) * 0.5;
    src.connect(gain).connect(this.out);
    src.start();
    const end = (soft) => {
      gain.gain.setTargetAtTime(0, c.currentTime, soft);
      src.stop(c.currentTime + soft * 7);
    };
    this.voices.add(end);
    src.onended = () => this.voices.delete(end);
    return () => src.loop && end(0.04); // (what ends by itself rings on)
  }
  hush() {
    for (const end of this.voices) end(0.01);
  }
  end() {
    this.stop();
    this.hush();
    document.removeEventListener("visibilitychange", this.seen);
    if (this.out) setTimeout((o) => o.disconnect(), 200, this.out);
  }
}

const PITCH = 16574; // samples a second at C-3
/** a sound file as a sample that sounds as it did when C-3 is played: [data, whether it had to be cut] */
export async function decode(bytes, most) {
  const c = audio(), got = await c.decodeAudioData(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
  const n = Math.max(2, Math.ceil(got.duration * PITCH)), len = Math.min(n, most) & ~1, off = new OfflineAudioContext(1, len, PITCH), src = off.createBufferSource();
  src.buffer = got;
  src.connect(off.destination);
  src.start();
  const wave = (await off.startRendering()).getChannelData(0), top = wave.reduce((a, v) => Math.max(a, Math.abs(v)), 0.001);
  return [Int8Array.from(wave, (v) => Math.round((v / top) * 126)), n > most];
}
