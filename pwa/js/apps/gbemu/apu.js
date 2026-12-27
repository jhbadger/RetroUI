// The Game Boy's sound: two square waves, one that is drawn, and noise.
//
// It is worked out only when somebody looks: run(cycles) catches up, from one change of a
// wave to the next, and adds up what each sample of the output heard meanwhile.
const DUTY = [[0, 0, 0, 0, 0, 0, 0, 1], [1, 0, 0, 0, 0, 0, 0, 1], [1, 0, 0, 0, 0, 1, 1, 1], [0, 1, 1, 1, 1, 1, 1, 0]];
const UNREAD = [0x80, 0x3f, 0, 255, 0xbf, 255, 0x3f, 0, 255, 0xbf, 0x7f, 255, 0x9f, 255, 0xbf, 255, 255, 0, 0, 0xbf, 0, 0, 0x70]; // bits that read as 1
const CLOCK = 4194304, ROOM = 8192;

const voice = () => ({ on: false, dac: false, len: 0, timed: false, vol: 0, count: 0, fades: false, freq: 0, timer: 0, at: 0, out: 0 });

export class Sound {
  constructor(color, rate = 48000) {
    this.color = color;
    this.regs = new Uint8Array(0x17); // 0xff10 and on
    this.wave = new Uint8Array(16);
    this.power = false;
    this.v = [voice(), voice(), voice(), voice()];
    this.step = 0;
    this.shadow = 0;
    this.sweepCount = 0;
    this.sweeps = false;
    this.negated = false;
    this.bits = 0x7fff;
    this.fresh = 99; // cycles since the third voice took a byte of its wave
    this.held = 0; // that byte
    this.wait = 0; // cycles not worked out yet
    this.left = this.right = 0; // what is heard now
    this.sumL = this.sumR = this.heard = this.part = 0;
    this.capL = this.capR = 0;
    this.out = new Float32Array(ROOM * 2);
    this.n = 0;
    this.rate = rate;
    this.per = CLOCK / rate; // cycles in a sample; the player bends it a little to keep in time
    this.leak = (color ? 0.998943 : 0.999958) ** (CLOCK / rate);
  }
  /** the samples made since last time, left and right in turn */
  take() {
    this.sync();
    const s = this.out.slice(0, this.n * 2);
    this.n = 0;
    return s;
  }

  // ---- time
  sync() {
    let n = this.wait;
    this.wait = 0;
    const [a, b, c, d] = this.v;
    while (n > 0) {
      let k = Math.min(n, Math.ceil(this.per - this.part));
      if (a.on && a.timer < k) k = a.timer;
      if (b.on && b.timer < k) k = b.timer;
      if (c.on && c.timer < k) k = c.timer;
      if (d.on && d.timer < k) k = d.timer;
      n -= k;
      this.sumL += this.left * k;
      this.sumR += this.right * k;
      this.heard += k;
      this.part += k;
      let turned = false;
      if (a.on && !(a.timer -= k)) turned = this.#square(a, 1) || turned;
      if (b.on && !(b.timer -= k)) turned = this.#square(b, 6) || turned;
      this.fresh += k;
      if (c.on && !(c.timer -= k)) {
        c.timer = (2048 - c.freq) * 2;
        c.at = (c.at + 1) & 31;
        this.held = this.wave[c.at >> 1];
        this.fresh = 0;
        turned = this.#drawn() || turned;
      }
      if (d.on && !(d.timer -= k)) {
        d.timer = this.#hiss();
        if (this.regs[0x12] >> 4 < 14) {
          const x = (this.bits ^ (this.bits >> 1)) & 1;
          this.bits = (this.bits >> 1) | (x << 14);
          if (this.regs[0x12] & 8) this.bits = (this.bits & ~64) | (x << 6);
        }
        const o = this.bits & 1 ? 0 : d.vol;
        turned ||= o !== d.out;
        d.out = o;
      }
      if (turned) this.#mix();
      if (this.part >= this.per) this.#sample();
    }
  }
  #sample() {
    this.part -= this.per;
    const l = this.sumL / this.heard, r = this.sumR / this.heard;
    this.sumL = this.sumR = this.heard = 0;
    if (this.n < ROOM) {
      this.out[this.n * 2] = l - this.capL;
      this.out[this.n * 2 + 1] = r - this.capR;
      this.n++;
    }
    this.capL = l - (l - this.capL) * this.leak;
    this.capR = r - (r - this.capR) * this.leak;
  }
  #square(v, r) {
    v.timer = (2048 - v.freq) * 4;
    v.at = (v.at + 1) & 7;
    const was = v.out;
    v.out = DUTY[this.regs[r] >> 6][v.at] * v.vol;
    return was !== v.out;
  }
  #drawn() {
    const v = this.v[2], was = v.out, loud = (this.regs[0x0c] >> 5) & 3;
    v.out = loud ? (v.at & 1 ? this.held & 15 : this.held >> 4) >> (loud - 1) : 0;
    return was !== v.out;
  }
  #hiss() {
    const r = this.regs[0x12];
    return (r & 7 ? (r & 7) * 16 : 8) << (r >> 4);
  }
  #mix() {
    let l = 0, r = 0;
    const pan = this.regs[0x15], loud = this.regs[0x14];
    for (let i = 0; i < 4; i++) {
      const v = this.v[i];
      if (!v.dac) continue;
      const s = 1 - (v.on ? v.out : 0) / 7.5;
      if (pan & (16 << i)) l += s;
      if (pan & (1 << i)) r += s;
    }
    this.left = this.power ? (l * (((loud >> 4) & 7) + 1)) / 32 : 0;
    this.right = this.power ? (r * ((loud & 7) + 1)) / 32 : 0;
  }
  /** 512 times a second */
  tick() {
    this.sync();
    if (!this.power) return;
    const s = this.step;
    this.step = (s + 1) & 7;
    if (!(s & 1)) for (const v of this.v) if (v.timed && v.len && !--v.len) v.on = false;
    if (s === 2 || s === 6) this.#sweep();
    if (s === 7) for (const i of [0, 1, 3]) {
      const v = this.v[i], r = this.regs[i * 5 + 2];
      if (!(r & 7) || !v.fades || --v.count > 0) continue;
      v.count = r & 7;
      const to = v.vol + (r & 8 ? 1 : -1);
      if (to < 0 || to > 15) v.fades = false;
      else {
        if (v.out) v.out = to;
        v.vol = to;
      }
    }
    this.#mix();
  }
  #bend() { // where the first voice slides to; past the top it falls silent
    const r = this.regs[0], by = this.shadow >> (r & 7);
    if (r & 8) this.negated = true;
    const to = this.shadow + (r & 8 ? -by : by);
    if (to > 2047) this.v[0].on = false;
    return to;
  }
  #sweep() {
    if (--this.sweepCount > 0) return;
    const r = this.regs[0], pace = (r >> 4) & 7;
    this.sweepCount = pace || 8;
    if (!this.sweeps || !pace) return;
    const to = this.#bend();
    if (to > 2047 || !(r & 7)) return;
    this.shadow = this.v[0].freq = to;
    this.regs[3] = to & 255;
    this.regs[4] = (this.regs[4] & 0xf8) | (to >> 8);
    this.#bend();
  }

  // ---- the registers
  read(a) {
    this.sync();
    if (a >= 0xff30) {
      if (!this.v[2].on) return this.wave[a & 15];
      return this.color || this.fresh < 2 ? this.wave[this.v[2].at >> 1] : 255;
    }
    const r = a - 0xff10;
    if (r > 0x16) return 255;
    if (r === 0x16) return (this.power ? 128 : 0) | 0x70 | this.v.reduce((n, v, i) => n | (v.on ? 1 << i : 0), 0);
    return this.regs[r] | UNREAD[r];
  }
  write(a, x) {
    this.sync();
    if (a >= 0xff30) {
      if (!this.v[2].on) this.wave[a & 15] = x;
      else if (this.color || this.fresh < 2) this.wave[this.v[2].at >> 1] = x;
      return;
    }
    const r = a - 0xff10;
    if (r > 0x16) return;
    if (r === 0x16) return this.#switch(!!(x & 128));
    const i = Math.floor(r / 5), part = r % 5, v = this.v[i];
    if (!this.power) { // only the lengths, and only on the first Game Boy
      if (!this.color && i < 4 && part === 1) v.len = i === 2 ? 256 - x : 64 - (x & 63);
      return;
    }
    const was = this.regs[r];
    this.regs[r] = x;
    if (i < 4) switch (part) {
      case 0:
        if (i === 2 && !(v.dac = !!(x & 128))) v.on = false;
        if (i === 0 && this.negated && !(x & 8)) v.on = false;
        break;
      case 1:
        v.len = i === 2 ? 256 - x : 64 - (x & 63);
        break;
      case 2:
        if (i === 2) {
          this.#drawn();
          break;
        }
        if (v.on) { // what the volume does when it is written while it sounds
          let to = v.vol;
          if (!(was & 7) && v.fades) to++;
          else if (!(was & 8)) to += 2;
          if ((was ^ x) & 8) to = 16 - to;
          v.vol = to & 15;
        }
        if (!(v.dac = !!(x & 0xf8))) v.on = false;
        break;
      case 3:
        v.freq = (v.freq & 0x700) | x;
        break;
      case 4: {
        if (i < 3) v.freq = (v.freq & 255) | ((x & 7) << 8);
        const early = this.step & 1, on = !!(x & 64); // (the next step does not count lengths: this one does)
        if (early && on && !v.timed && v.len && !--v.len && !(x & 128)) v.on = false;
        v.timed = on;
        if (x & 128) this.#start(i, early);
      }
    }
    this.#mix();
  }
  #start(i, early) {
    const v = this.v[i], sounding = v.on;
    v.on = v.dac;
    if (!v.len) v.len = (i === 2 ? 256 : 64) - (early && v.timed ? 1 : 0);
    if (i === 2) {
      if (sounding && !this.color && v.timer === 2) { // the first Game Boy spoils the wave
        const at = ((v.at + 1) & 31) >> 1;
        if (at < 4) this.wave[0] = this.wave[at];
        else this.wave.copyWithin(0, at & 12, (at & 12) + 4);
      }
      v.at = 0;
      v.timer = (2048 - v.freq) * 2 + 6;
      return;
    }
    const r = this.regs[i * 5 + 2];
    v.vol = r >> 4;
    v.count = r & 7;
    v.fades = true;
    if (i === 3) {
      this.bits = 0x7fff;
      v.timer = this.#hiss();
      v.out = 0;
      return;
    }
    v.timer = (2048 - v.freq) * 4;
    v.out = DUTY[this.regs[i * 5 + 1] >> 6][v.at] * v.vol;
    if (i) return;
    const s = this.regs[0];
    this.shadow = v.freq;
    this.negated = false;
    this.sweepCount = (s >> 4) & 7 || 8;
    this.sweeps = !!(s & 0x77);
    if (s & 7) this.#bend();
  }
  #switch(on) {
    if (on === this.power) return;
    this.power = on;
    if (on) {
      this.step = 0;
      for (const v of this.v) v.at = 0;
      if (this.color) for (const v of this.v) v.len = 0;
    } else {
      this.regs.fill(0);
      this.v = this.v.map((v) => ({ ...voice(), len: v.len }));
    }
    this.#mix();
  }
}
