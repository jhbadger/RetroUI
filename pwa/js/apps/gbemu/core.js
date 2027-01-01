// The Game Boy and the Game Boy Color: processor, picture, timer and the rest.
//
// Everything moves in step with the processor: each of its reads and writes is one tick(),
// four clock cycles, in which the timer, the picture, the sound and the copying go on too.
// Most ticks only move counters on, so those are saved up: #plan() says how many can pass
// before one does something, and #settle() catches up with them before anybody looks.
// Nothing here knows about the browser; ../gbemu.js shows it and plays it.
import { Cart } from "./cart.js";
import { Sound } from "./apu.js";

export const FRAME = 70224; // cycles in a picture, 59.73 of them a second
export const W = 160, H = 144;
export const KEYS = { right: 1, left: 2, up: 4, down: 8, a: 16, b: 32, select: 64, start: 128 };
const VBLANK = 1, STAT = 2, TIMER = 4, SERIAL = 8, JOYPAD = 16;
const NEVER = 1e9;
export const GREYS = Array(3).fill([0xffffffff, 0xffaaaaaa, 0xff555555, 0xff000000]); // background, objects, other objects; as 0xAABBGGRR
const MIRROR = Uint8Array.from({ length: 256 }, (_, i) => [0, 1, 2, 3, 4, 5, 6, 7].reduce((n, b) => n | (((i >> b) & 1) << (7 - b)), 0));
const rgb5 = (r, g, b) => (0xff000000 | (((b << 3) | (b >> 2)) << 16) | (((g << 3) | (g >> 2)) << 8) | (r << 3) | (r >> 2)) >>> 0;
/** the colours a Color can show: as numbers say, or washed out as its screen was */
export function colors(washed) {
  const out = new Uint32Array(32768), c = (n) => Math.min(255, Math.round(n));
  for (let i = 0; i < 32768; i++) {
    const r = i & 31, g = (i >> 5) & 31, b = i >> 10;
    out[i] = washed ? (0xff000000 | (c((r * 6 + g * 4 + b * 22) * 7.97 / 32 + 0) << 16) | (c((g * 24 + b * 8) * 7.97 / 32 + 4) << 8) | c((r * 26 + g * 4 + b * 2) * 7.97 / 32 + 4)) >>> 0 : rgb5(r, g, b);
  }
  return out;
}

export class GameBoy {
  constructor(bytes, { color = true, rate = 48000 } = {}) {
    this.cart = new Cart(bytes);
    this.color = color && this.cart.info.color;
    const cgb = this.color;
    this.sound = new Sound(cgb, rate);
    this.vram = new Uint8Array(cgb ? 16384 : 8192);
    this.wram = new Uint8Array(cgb ? 32768 : 8192);
    this.oam = new Uint8Array(160);
    this.high = new Uint8Array(128);
    this.vbank = 0;
    this.wbank = 4096;
    // the processor, as the start-up ROM leaves it
    [this.a, this.f, this.b, this.c, this.d, this.e, this.h, this.l] = cgb ? [0x11, 0x80, 0, 0, 0xff, 0x56, 0, 0x0d] : [1, 0xb0, 0, 0x13, 0, 0xd8, 1, 0x4d];
    this.sp = 0xfffe;
    this.pc = 0x100;
    this.ime = false;
    this.soon = 0; // until interrupts are on
    this.halted = false;
    this.stuck = false; // after an instruction there is none of
    this.again = false; // the next byte is read twice
    this.if = 1;
    this.ie = 0;
    // time
    this.clock = 0;
    this.wound = 0; // when the cartridge's clock was last told of it
    this.calm = 0; // ticks to come in which nothing happens
    this.span = 0; // what calm was when the counters were last right: the difference is not counted in them yet
    this.dots = 4; // cycles of the picture in a tick; 2 at double speed
    this.speed = 0;
    this.div = cgb ? 0x1ea0 : 0xabc8;
    this.tima = this.tma = this.tac = 0;
    this.timerBit = 0;
    this.over = false; // TIMA has passed 255 and waits a tick to begin again
    this.loading = false;
    this.beat = 4096; // the bit of div that beats for the sound
    this.sb = 0;
    this.sc = cgb ? 0x7f : 0x7e;
    this.shift = 0; // bits of a byte still to be sent
    this.bitTime = 256; // the bit of div that beats for them
    this.keys = 0;
    this.p1 = 0;
    // copying
    this.dma = 0xff;
    this.dmaWait = 0;
    this.dmaAt = -1;
    this.dmaFrom = 0;
    this.hFrom = this.hTo = 0;
    this.hLeft = 0; // blocks to come
    this.hOn = false;
    this.hNow = false;
    // the picture
    this.lcdc = 0x91;
    this.stat = 0;
    this.scy = this.scx = this.lyc = this.wy = this.wx = 0;
    this.bgp = 0xfc;
    this.obp0 = this.obp1 = 0xff;
    this.ly = 0;
    this.line = 153;
    this.dot = cgb ? 160 : 396; // in the line
    this.phase = 3;
    this.next = 456;
    this.mode = 1;
    this.modeIrq = 1;
    this.same = 0; // the line that is compared with LYC; -1 between two
    this.sameIrq = this.sameBit = true;
    this.irq = false;
    this.drawn = 0; // of the line, in pixels
    this.wantsX = 0;
    this.start = 0;
    this.winLine = 0;
    this.winHit = false;
    this.winUsed = false;
    this.hush = false; // the picture after the screen is turned on is not shown
    this.pals = new Uint8Array(128).fill(255);
    this.bcps = this.ocps = 0;
    this.opri = 0;
    this.misc = new Uint8Array(4); // 0xff72 to 0xff75
    this.back = new Uint32Array(W * H).fill(0xffffffff);
    this.front = new Uint32Array(W * H).fill(0xffffffff);
    this.under = new Uint8Array(W); // the background's colour number, and 128 when it goes first
    this.over8 = new Uint8Array(W); // the objects' pixels: number, palette << 2, 64 there is one, 128 behind
    this.things = true; // whether over8 has anything in it
    this.cols = new Uint32Array(64);
    this.ink = GREYS;
    this.lut = colors(false);
    this.spare = 0; // cycles that the last frame ran over
    this.pictures = 0;
    this.last = 0; // when nobody looks any more: see frames()
    this.unseen = false; // this picture is not worth drawing, as another comes before anybody looks
    this.sent = null; // called with each byte that is sent down the cable
    if (cgb) this.sound.write(0xff26, 0x80);
    else this.sound.write(0xff26, 0x80);
    for (const [a, v] of [[0x10, 0x80], [0x11, 0xbf], [0x12, 0xf3], [0x14, 0x3f], [0x16, 0x3f], [0x19, 0x3f], [0x1a, 0x7f], [0x1c, 0x9f], [0x1e, 0x3f], [0x20, 0xff], [0x23, 0x3f], [0x24, 0x77], [0x25, 0xf3]]) this.sound.write(0xff00 | a, v);
    this.sound.v[0].on = true; // (the last of the start-up chime)
    this.dye();
  }

  // ------------------------------------------------------------- from outside
  /** run for some pictures' worth of time, and draw only what is seen at the end of it */
  frames(n) {
    this.last = this.clock + n * FRAME - this.spare;
    while (n-- > 0) this.frame();
    this.last = 0;
    return this.front;
  }
  /** run for a picture's worth of time */
  frame() {
    const from = this.clock;
    this.pictures = 0;
    const until = from + FRAME - this.spare;
    for (;;) {
      const left = until - this.clock - (this.span - this.calm) * this.dots;
      if (left <= 0) break;
      if (this.halted && this.calm && !(this.if & this.ie & 31)) this.calm -= Math.min(this.calm, Math.ceil(left / this.dots)); // (it sleeps till something happens)
      else this.step();
    }
    this.#settle();
    this.spare = this.clock - until; // (what was too much comes off the next)
    if (this.cart.clocked) this.#wind();
    if (!(this.lcdc & 128)) this.front.fill(this.color ? this.lut[32767] : this.ink[0][0]);
    return this.front;
  }
  #wind() {
    this.#settle();
    this.cart.run(this.clock - this.wound);
    this.wound = this.clock;
  }
  press(key, down) {
    const was = this.#pad();
    this.keys = down ? this.keys | KEYS[key] : this.keys & ~KEYS[key];
    if (was & ~this.#pad() & 15) this.if |= JOYPAD;
  }
  paint(ink, lut) {
    this.ink = ink;
    this.lut = lut;
    this.dye();
  }
  #pad() {
    let n = 15;
    if (!(this.p1 & 16)) n &= ~this.keys;
    if (!(this.p1 & 32)) n &= ~(this.keys >> 4);
    return n & 15;
  }

  // ------------------------------------------------------------- time
  tick() {
    if (this.calm) this.calm--;
    else this.#pulse();
  }
  /** brings the counters up to now */
  #settle() {
    const n = this.span - this.calm;
    if (!n) return;
    this.span = this.calm;
    const was = this.div, now = was + n * 4, c = n * this.dots;
    if (this.timerBit) this.tima += Math.floor(now / (this.timerBit * 2)) - Math.floor(was / (this.timerBit * 2));
    this.div = now & 0xffff;
    this.clock += c;
    this.sound.wait += c;
    this.dot += c;
  }
  /** how long nothing will happen; to be called, settled, after anything that changes it */
  #plan() {
    let n = 0;
    if (!this.loading && !this.over && this.dmaAt < 0 && !this.dmaWait) {
      const { div } = this, falls = (bit) => (bit * 2 - (div & (bit * 2 - 1))) >> 2; // ticks till that bit of div does
      n = Math.min(falls(this.beat), Math.ceil((this.next - this.dot) / this.dots));
      if (this.timerBit) n = Math.min(n, falls(this.timerBit) + (255 - this.tima) * (this.timerBit >> 1));
      if (this.shift) n = Math.min(n, falls(this.bitTime));
      n = Math.max(0, n - 1);
    }
    this.calm = this.span = n;
  }
  /** a tick in which something does happen */
  #pulse() {
    this.#settle();
    this.#turnOver();
    this.#plan();
  }
  #turnOver() {
    const was = this.div, now = (was + 4) & 0xffff;
    this.div = now;
    this.clock += this.dots;
    this.sound.wait += this.dots;
    if (this.loading) this.loading = false;
    if (this.over) {
      this.over = false;
      this.loading = true;
      this.tima = this.tma;
      this.if |= TIMER;
    }
    const fell = was & ~now;
    if (fell & this.timerBit) this.#count();
    if (fell & this.beat) this.sound.tick();
    if (this.shift && fell & this.bitTime && !--this.shift) {
      this.sent?.(this.sb);
      this.sb = 255; // (nobody is at the other end)
      this.sc &= 127;
      this.if |= SERIAL;
    }
    if (this.dmaAt >= 0 || this.dmaWait) this.#copy();
    if ((this.dot += this.dots) >= this.next) this.#screen();
  }
  #count() {
    if (++this.tima > 255) {
      this.tima = 0;
      this.over = true;
    }
  }
  #setDiv(v) {
    const fell = this.div & ~v;
    this.div = v;
    if (fell & this.timerBit) this.#count();
    if (fell & this.beat) this.sound.tick();
  }
  #copy() { // 160 bytes to OAM, one a tick
    if (this.dmaWait && !--this.dmaWait) {
      this.dmaFrom = (this.dma >= 0xe0 ? this.dma - 0x20 : this.dma) << 8;
      this.dmaAt = 0;
    }
    if (this.dmaAt < 0) return;
    if (this.dmaAt === 160) this.dmaAt = -1;
    else {
      this.oam[this.dmaAt] = this.#raw(this.dmaFrom + this.dmaAt);
      this.dmaAt++;
    }
  }
  #raw(a) { // what the copiers see
    if (a < 0x4000) return this.cart.rom[this.cart.low + a];
    if (a < 0x8000) return this.cart.rom[this.cart.high + a - 0x4000];
    if (a < 0xa000) return this.vram[this.vbank + a - 0x8000];
    if (a < 0xc000) return this.cart.read(a);
    a &= 0x1fff;
    return this.wram[a < 0x1000 ? a : this.wbank + a - 0x1000];
  }
  #block() { // 16 bytes to VRAM, while the processor waits
    this.hNow = false;
    for (let i = 0; i < 16; i++) {
      const a = (this.hFrom + i) & 0xffff;
      this.vram[this.vbank + ((this.hTo + i) & 0x1fff)] = a >= 0x8000 && a < 0xa000 ? 255 : this.#raw(a);
    }
    this.hFrom = (this.hFrom + 16) & 0xffff;
    this.hTo = (this.hTo + 16) & 0x1fff;
    if (--this.hLeft <= 0) this.hOn = false;
    for (let i = this.speed ? 16 : 8; i > 0; i--) this.tick();
  }

  // ------------------------------------------------------------- the picture
  // A line is 456 cycles.  phase says what comes when dot gets to next:
  // 0 the line begins, 1 its objects are looked for, 2 it is drawn, 3 it is done; 4 and on: line 153
  #screen() {
    if (!(this.lcdc & 128)) {
      this.next = NEVER;
      return;
    }
    while (this.dot >= this.next) {
      const line = this.line;
      switch (this.phase) {
        case 0:
          this.ly = line;
          this.phase = 1;
          this.next = 4;
          if (line < 144) {
            this.mode = 0;
            this.same = line ? -1 : 0;
            if (!line) this.unseen = this.clock + 298 * 456 < this.last; // (the end of the next one is 298 lines away)
            if (!line) this.modeIrq = -1; // (after another, the reason of its end lasts till there is a new one)
          } else {
            this.same = -1;
            if (line === 144 && this.color) this.modeIrq = 2;
          }
          break;
        case 1:
          this.same = line;
          if (line < 144) {
            this.mode = 2;
            this.modeIrq = 2;
            this.#stat();
            this.modeIrq = -1;
            if (this.ly === this.wy) this.winHit = true;
            this.phase = 2;
            this.next = 84;
          } else if (line === 153) {
            this.ly = 0;
            this.phase = 4;
            this.next = 8;
          } else {
            if (line === 144) {
              this.modeIrq = 2; // (it counts as the start of a line, too)
              this.#stat();
              this.mode = this.modeIrq = 1;
              this.if |= VBLANK;
              this.#show();
            }
            this.phase = 3;
            this.next = 456;
          }
          break;
        case 2:
          if (this.mode !== 3) {
            this.mode = 3;
            this.modeIrq = -1;
            if (this.ly === this.wy) this.winHit = true;
            this.start = this.dot;
            this.drawn = 0;
            this.winUsed = false;
            this.next += 172 + this.#objects();
          } else {
            this.#draw(W);
            if (this.winUsed) this.winLine++;
            this.mode = this.modeIrq = 0;
            if (this.hOn) this.hNow = true;
            this.phase = 3;
            this.next = 456;
          }
          break;
        case 3:
          this.dot -= 456;
          this.phase = 0;
          this.next = 0;
          if (++this.line > 153) {
            this.line = 0;
            this.winLine = 0;
            this.winHit = false;
          }
          break;
        case 4:
          this.same = -1;
          this.phase = 5;
          this.next = 12;
          break;
        case 5:
          this.same = 0;
          this.phase = 3;
          this.next = 456;
      }
      this.#stat();
    }
  }
  #stat() { // the interrupt comes when the first of its reasons does
    this.sameBit = this.same === this.lyc;
    if (this.same >= 0) this.sameIrq = this.sameBit;
    const s = this.stat, m = this.modeIrq;
    const on = (this.sameIrq && s & 64) || (m === 0 && s & 8) || (m === 1 && s & 16) || (m === 2 && s & 32);
    if (on && !this.irq) this.if |= STAT;
    this.irq = !!on;
  }
  #show() {
    this.pictures++;
    if (this.hush) this.hush = false;
    else if (this.unseen) this.unseen = false; // (the one before stays)
    else [this.front, this.back] = [this.back, this.front];
  }
  #turn(on) {
    this.unseen = false;
    this.dot = 0;
    this.line = this.ly = 0;
    this.winLine = 0;
    this.winHit = false;
    this.mode = 0;
    if (on) { // the first line has no search for objects, and is a little short
      this.dot = 4;
      this.same = 0;
      this.modeIrq = -1;
      this.phase = 2;
      this.next = 84;
      this.over8.fill(0);
      this.things = false;
      this.hush = true;
      this.#stat();
    } else {
      this.next = NEVER;
      this.modeIrq = -1;
      this.irq = !!(this.sameIrq && this.stat & 64);
      if (this.hOn) this.hNow = true;
    }
  }
  /** finds the line's objects and puts their pixels together; how much longer they make the line */
  #objects() {
    const { oam, vram, over8, lcdc } = this, tall = lcdc & 4 ? 16 : 8, found = [];
    if (this.things) over8.fill(0);
    this.things = false;
    let late = this.scx & 7;
    if (this.lcdc & 32 && this.winHit && this.wx < 167) late += 6;
    if (this.dmaAt < 0 || this.dmaAt === 160) for (let i = 0; i < 160 && found.length < 10; i += 4) {
      const y = this.line + 16 - oam[i];
      if (y >= 0 && y < tall) found.push(i);
    }
    if (!found.length || !(lcdc & 2)) return late;
    const across = found.length > 1 ? found.slice().sort((p, q) => oam[p + 1] - oam[q + 1] || p - q) : found;
    this.things = true;
    let tile = -1, more = 0;
    for (const i of across) {
      const x = oam[i + 1];
      if (x >= 168) continue;
      const at = x + this.scx, t = at >> 3;
      more += t !== tile ? 11 - Math.min(5, x ? at & 7 : 0) : 6;
      tile = t;
    }
    late += more & ~3;
    for (const i of this.color && !(this.opri & 1) ? found : across) { // the first to claim a pixel has it
      const x = oam[i + 1] - 8, how = oam[i + 3];
      if (x <= -8 || x >= W) continue;
      let y = this.line + 16 - oam[i], n = oam[i + 2];
      if (how & 64) y = tall - 1 - y;
      if (tall === 16) n &= 254;
      const at = (this.color && how & 8 ? 8192 : 0) + n * 16 + y * 2, lo = how & 32 ? MIRROR[vram[at]] : vram[at], hi = how & 32 ? MIRROR[vram[at + 1]] : vram[at + 1];
      if (!(lo | hi)) continue;
      const mark = 64 | (how & 128) | (this.color ? (how & 7) << 2 : how & 16 ? 4 : 0);
      for (let p = 0; p < 8; p++) {
        const q = x + p;
        if (q < 0 || q >= W || over8[q] & 3) continue;
        const v = ((lo >> (7 - p)) & 1) | (((hi >> (7 - p)) & 1) << 1);
        if (v) over8[q] = mark | v;
      }
    }
    return late;
  }
  /** something about the picture is changing: draw what the beam has passed */
  #catch() {
    if (this.mode === 3 && this.lcdc & 128) this.#draw(this.dot - this.start - 14 - (this.scx & 7));
  }
  #draw(to) {
    const from = this.drawn;
    if (to > W) to = W;
    if (to <= from) return;
    this.drawn = to;
    const { lcdc, color } = this, paper = color || lcdc & 1;
    const win = lcdc & 32 && this.winHit && this.wx < 167 && paper ? this.wx - 7 : 999;
    if (to > win) this.winUsed = true;
    if (this.unseen) return;
    const row = this.line * W, things = this.things && lcdc & 2;
    if (!paper) {
      this.back.fill(this.ink[0][0], row + from, row + to);
      if (things) this.under.fill(4, from, to);
    } else {
      const edge = Math.max(from, Math.min(to, win));
      if (edge > from) this.#tiles(from, edge, from + this.scx, (this.line + this.scy) & 255, lcdc & 8, things);
      if (edge < to) this.#tiles(edge, to, edge - win, this.winLine, lcdc & 64, things);
    }
    if (!things) return;
    const { under, over8, cols, back } = this, first = !color || lcdc & 1;
    for (let x = from; x < to; x++) {
      const o = over8[x];
      if (!o) continue;
      const u = under[x];
      if (!(u & 3) || !first || !((u | o) & 128)) back[row + x] = cols[32 | (o & 31)];
    }
  }
  /** from x to end, out of a map: of the background or of the window.  Notes the colour numbers only if there are objects to put on them */
  #tiles(x, end, px, py, second, things) {
    const { vram, under, cols, back, color } = this, signed = !(this.lcdc & 16), map = (second ? 0x1c00 : 0x1800) + ((py >> 3) << 5);
    let at = this.line * W + x, col = px >> 3, skip = px & 7;
    while (x < end) {
      const cell = map + (col++ & 31), n = vram[cell], how = color ? vram[cell + 8192] : 0, y = how & 64 ? 7 - (py & 7) : py & 7;
      const from = (how & 8 ? 8192 : 0) + (signed && n < 128 ? 4096 + n * 16 : n * 16) + y * 2, paint = (how & 7) << 2, mark = (how & 128) | paint;
      let lo = vram[from], hi = vram[from + 1], left = Math.min(end - x, 8 - skip);
      if (how & 32) {
        lo = MIRROR[lo];
        hi = MIRROR[hi];
      }
      lo <<= skip;
      hi <<= skip;
      skip = 0;
      if (things) for (let i = 0, l = lo, h = hi; i < left; i++, l <<= 1, h <<= 1) under[x + i] = mark | ((l >> 7) & 1) | ((h >> 6) & 2);
      x += left;
      for (; left > 0; left--, lo <<= 1, hi <<= 1) back[at++] = cols[paint | ((lo >> 7) & 1) | ((hi >> 6) & 2)];
    }
  }
  /** the colours in use, as the screen wants them: 32 for the background and 32 for objects */
  dye() {
    if (this.color) for (let i = 0; i < 64; i++) this.cols[i] = this.lut[(this.pals[i * 2] | (this.pals[i * 2 + 1] << 8)) & 0x7fff];
    else for (let i = 0; i < 4; i++) {
      this.cols[i] = this.ink[0][(this.bgp >> (i * 2)) & 3];
      this.cols[32 + i] = this.ink[1][(this.obp0 >> (i * 2)) & 3];
      this.cols[36 + i] = this.ink[2][(this.obp1 >> (i * 2)) & 3];
    }
  }

  // ------------------------------------------------------------- memory
  /** whether the picture has the objects to itself: from the start of a line for who reads them, a tick later for who writes */
  #busyOam(reads) {
    return this.dmaAt >= 0 || this.mode === 3 || (this.mode === 2 && (reads || this.#now() < 80)) || (reads && this.phase === 1 && this.line > 0 && this.line < 144 && !!(this.lcdc & 128));
  }
  #now() {
    return this.dot + (this.span - this.calm) * this.dots;
  }
  look(a) {
    if (a < 0x4000) return this.cart.rom[this.cart.low + a];
    if (a < 0x8000) return this.cart.rom[this.cart.high + a - 0x4000];
    if (a < 0xa000) return this.mode === 3 || (this.mode === 2 && this.#now() >= 80) ? 255 : this.vram[this.vbank + a - 0x8000];
    if (a < 0xc000) return this.cart.read(a);
    if (a < 0xfe00) return this.wram[(a & 0x1fff) < 0x1000 ? a & 0xfff : this.wbank + (a & 0xfff)];
    if (a < 0xff00) return this.#busyOam(true) ? 255 : a < 0xfea0 ? this.oam[a - 0xfe00] : 0;
    if (a >= 0xff80) return a === 0xffff ? this.ie : this.high[a - 0xff80];
    return this.#in(a);
  }
  poke(a, v) {
    if (a < 0x8000) {
      if (this.cart.clocked) this.#wind();
      this.cart.write(a, v);
    } else if (a < 0xa000) {
      if (this.mode !== 3) this.vram[this.vbank + a - 0x8000] = v;
    } else if (a < 0xc000) {
      if (this.cart.clocked) this.#wind();
      this.cart.put(a, v);
    } else if (a < 0xfe00) this.wram[(a & 0x1fff) < 0x1000 ? a & 0xfff : this.wbank + (a & 0xfff)] = v;
    else if (a < 0xff00) {
      if (a < 0xfea0 && !this.#busyOam(false)) this.oam[a - 0xfe00] = v;
    } else if (a >= 0xff80) {
      if (a === 0xffff) this.ie = v;
      else this.high[a - 0xff80] = v;
    } else {
      this.#settle();
      this.#out(a, v);
      this.#settle(); // (the copying has ticks of its own)
      this.#plan();
    }
  }
  #in(a) {
    this.#settle();
    if (a >= 0xff10 && a < 0xff40) return this.sound.read(a);
    switch (a & 127) {
      case 0x00: return 0xc0 | this.p1 | this.#pad();
      case 0x01: return this.sb;
      case 0x02: return this.sc | (this.color ? 0x7c : 0x7e);
      case 0x04: return this.div >> 8;
      case 0x05: return this.tima;
      case 0x06: return this.tma;
      case 0x07: return this.tac | 0xf8;
      case 0x0f: return this.if | 0xe0;
      case 0x40: return this.lcdc;
      case 0x41: return 0x80 | this.stat | (this.sameBit ? 4 : 0) | (this.lcdc & 128 ? this.mode : 0);
      case 0x42: return this.scy;
      case 0x43: return this.scx;
      case 0x44: return this.ly;
      case 0x45: return this.lyc;
      case 0x46: return this.dma;
      case 0x47: return this.bgp;
      case 0x48: return this.obp0;
      case 0x49: return this.obp1;
      case 0x4a: return this.wy;
      case 0x4b: return this.wx;
    }
    if (this.color) switch (a & 127) {
      case 0x4d: return (this.speed << 7) | 0x7e | this.turning;
      case 0x4f: return this.vbank ? 255 : 254;
      case 0x55: return this.hOn ? this.hLeft - 1 : (this.hLeft - 1) & 127 | 128;
      case 0x56: return 0x3e;
      case 0x68: return this.bcps | 64;
      case 0x69: return this.pals[this.bcps & 63];
      case 0x6a: return this.ocps | 64;
      case 0x6b: return this.pals[64 | (this.ocps & 63)];
      case 0x6c: return this.opri | 0xfe;
      case 0x70: return 0xf8 | (this.wbank >> 12);
      case 0x72: case 0x73: return this.misc[(a & 127) - 0x72];
      case 0x74: return this.misc[2];
      case 0x75: return this.misc[3] | 0x8f;
      case 0x76: case 0x77: {
        this.sound.sync();
        const i = a & 1 ? 2 : 0, [p, q] = [this.sound.v[i], this.sound.v[i + 1]];
        return (p.on ? p.out : 0) | ((q.on ? q.out : 0) << 4);
      }
    }
    return 255;
  }
  turning = 0; // whether STOP is to change the speed
  #out(a, v) {
    if (a >= 0xff10 && a < 0xff40) return this.sound.write(a, v);
    switch (a & 127) {
      case 0x00: {
        const was = this.#pad();
        this.p1 = v & 0x30;
        if (was & ~this.#pad() & 15) this.if |= JOYPAD;
        return;
      }
      case 0x01:
        this.sb = v;
        return;
      case 0x02:
        this.sc = v;
        this.shift = (v & 129) === 129 ? 8 : 0;
        this.bitTime = this.color && v & 2 ? 8 : 256;
        return;
      case 0x04: return this.#setDiv(0);
      case 0x05:
        if (this.loading) return;
        this.tima = v;
        this.over = false;
        return;
      case 0x06:
        this.tma = v;
        if (this.loading) this.tima = v;
        return;
      case 0x07: {
        const was = this.div & this.timerBit;
        this.tac = v & 7;
        this.timerBit = v & 4 ? [512, 8, 32, 128][v & 3] : 0;
        if (was && !(this.div & this.timerBit)) this.#count();
        return;
      }
      case 0x0f:
        this.if = v & 31;
        return;
      case 0x40: {
        const was = this.lcdc;
        this.#catch();
        this.lcdc = v;
        if ((was ^ v) & 128) this.#turn(!!(v & 128));
        return;
      }
      case 0x41:
        if (!this.color && this.lcdc & 128) { // the first Game Boy takes all of them to be on for a moment
          this.stat = 0x78;
          if (this.mode < 2) this.#stat();
        }
        this.stat = v & 0x78;
        if (this.lcdc & 128) this.#stat();
        return;
      case 0x42:
        this.#catch();
        this.scy = v;
        return;
      case 0x43:
        this.#catch();
        this.scx = v;
        return;
      case 0x45:
        this.lyc = v;
        if (this.lcdc & 128) this.#stat();
        return;
      case 0x46:
        this.dma = v;
        this.dmaWait = 2;
        return;
      case 0x47: case 0x48: case 0x49:
        this.#catch();
        this[["bgp", "obp0", "obp1"][(a & 127) - 0x47]] = v;
        if (!this.color) this.dye();
        return;
      case 0x4a:
        this.wy = v;
        return;
      case 0x4b:
        this.#catch();
        this.wx = v;
        return;
    }
    if (this.color) switch (a & 127) {
      case 0x4d:
        this.turning = v & 1;
        return;
      case 0x4f:
        this.vbank = v & 1 ? 8192 : 0;
        return;
      case 0x51:
        this.hFrom = (this.hFrom & 0xf0) | (v << 8);
        return;
      case 0x52:
        this.hFrom = (this.hFrom & 0xff00) | (v & 0xf0);
        return;
      case 0x53:
        this.hTo = (this.hTo & 0xf0) | ((v & 31) << 8);
        return;
      case 0x54:
        this.hTo = (this.hTo & 0x1f00) | (v & 0xf0);
        return;
      case 0x55:
        this.hLeft = (v & 127) + 1;
        if (this.hOn && !(v & 128)) {
          this.hOn = this.hNow = false;
          return;
        }
        if (v & 128) {
          this.hOn = true;
          this.hNow = !(this.lcdc & 128) || (this.mode === 0 && this.phase === 3);
        } else while (this.hLeft > 0) this.#block();
        return;
      case 0x68:
        this.bcps = v & 0xbf;
        return;
      case 0x6a:
        this.ocps = v & 0xbf;
        return;
      case 0x69: case 0x6b: {
        const objects = a & 2, spec = objects ? this.ocps : this.bcps, i = (objects ? 64 : 0) | (spec & 63);
        this.#catch();
        this.pals[i] = v;
        this.cols[i >> 1] = this.lut[(this.pals[i & 126] | (this.pals[i | 1] << 8)) & 0x7fff];
        if (spec & 128) this[objects ? "ocps" : "bcps"] = 128 | ((spec + 1) & 63);
        return;
      }
      case 0x6c:
        this.opri = v & 1;
        return;
      case 0x70:
        this.wbank = (v & 7 || 1) << 12;
        return;
      case 0x72: case 0x73: case 0x74:
        this.misc[(a & 127) - 0x72] = v;
        return;
      case 0x75:
        this.misc[3] = v & 0x70;
    }
  }

  // ------------------------------------------------------------- the processor
  rd(a) {
    this.tick();
    return this.look(a);
  }
  wr(a, v) {
    this.tick();
    this.poke(a, v);
  }
  imm() {
    const v = this.rd(this.pc);
    this.pc = (this.pc + 1) & 0xffff;
    return v;
  }
  imm16() {
    const lo = this.imm();
    return lo | (this.imm() << 8);
  }
  push(v) { // (after a tick of its own)
    this.tick();
    this.sp = (this.sp - 1) & 0xffff;
    this.wr(this.sp, v >> 8);
    this.sp = (this.sp - 1) & 0xffff;
    this.wr(this.sp, v & 255);
  }
  pop() {
    const lo = this.rd(this.sp);
    this.sp = (this.sp + 1) & 0xffff;
    const hi = this.rd(this.sp);
    this.sp = (this.sp + 1) & 0xffff;
    return lo | (hi << 8);
  }
  get(r) {
    switch (r) {
      case 0: return this.b;
      case 1: return this.c;
      case 2: return this.d;
      case 3: return this.e;
      case 4: return this.h;
      case 5: return this.l;
      case 6: return this.rd((this.h << 8) | this.l);
      default: return this.a;
    }
  }
  set(r, v) {
    switch (r) {
      case 0: this.b = v; break;
      case 1: this.c = v; break;
      case 2: this.d = v; break;
      case 3: this.e = v; break;
      case 4: this.h = v; break;
      case 5: this.l = v; break;
      case 6: this.wr((this.h << 8) | this.l, v); break;
      default: this.a = v;
    }
  }
  pair(r) {
    switch (r) {
      case 0: return (this.b << 8) | this.c;
      case 1: return (this.d << 8) | this.e;
      case 2: return (this.h << 8) | this.l;
      default: return this.sp;
    }
  }
  setPair(r, v) {
    v &= 0xffff;
    switch (r) {
      case 0: this.b = v >> 8; this.c = v & 255; break;
      case 1: this.d = v >> 8; this.e = v & 255; break;
      case 2: this.h = v >> 8; this.l = v & 255; break;
      default: this.sp = v;
    }
  }
  add(v, carry) { // (the carry as it is in F: 0 or 16)
    const a = this.a, c = carry >> 4, r = a + v + c;
    this.f = (r & 255 ? 0 : 128) | ((a & 15) + (v & 15) + c > 15 ? 32 : 0) | (r > 255 ? 16 : 0);
    this.a = r & 255;
  }
  sub(v, carry) {
    const a = this.a, c = carry >> 4, r = a - v - c;
    this.f = 64 | (r & 255 ? 0 : 128) | ((a & 15) - (v & 15) - c < 0 ? 32 : 0) | (r < 0 ? 16 : 0);
    this.a = r & 255;
  }
  cp(v) {
    const a = this.a;
    this.f = 64 | (a === v ? 128 : 0) | ((a & 15) < (v & 15) ? 32 : 0) | (a < v ? 16 : 0);
  }
  and(v) {
    this.f = (this.a &= v) ? 32 : 160;
  }
  xor(v) {
    this.f = (this.a ^= v) ? 0 : 128;
  }
  or(v) {
    this.f = (this.a |= v) ? 0 : 128;
  }
  more(v) { // INC
    v = (v + 1) & 255;
    this.f = (this.f & 16) | (v ? 0 : 128) | (v & 15 ? 0 : 32);
    return v;
  }
  less(v) { // DEC
    v = (v - 1) & 255;
    this.f = (this.f & 16) | 64 | (v ? 0 : 128) | ((v & 15) === 15 ? 32 : 0);
    return v;
  }
  jr(go) {
    const n = (this.imm() << 24) >> 24;
    if (!go) return;
    this.tick();
    this.pc = (this.pc + n) & 0xffff;
  }
  nextHL(by) { // HL, which then moves on
    const at = (this.h << 8) | this.l, to = at + by;
    this.h = (to >> 8) & 255;
    this.l = to & 255;
    return at;
  }
  roll(op, v) { // RLC RRC RL RR SLA SRA SWAP SRL
    const c = this.f & 16 ? 1 : 0;
    let r, out;
    switch (op) {
      case 0: out = v >> 7; r = (v << 1) | out; break;
      case 1: out = v & 1; r = (v >> 1) | (out << 7); break;
      case 2: out = v >> 7; r = (v << 1) | c; break;
      case 3: out = v & 1; r = (v >> 1) | (c << 7); break;
      case 4: out = v >> 7; r = v << 1; break;
      case 5: out = v & 1; r = (v >> 1) | (v & 128); break;
      case 6: out = 0; r = (v >> 4) | (v << 4); break;
      default: out = v & 1; r = v >> 1;
    }
    r &= 255;
    this.f = (r ? 0 : 128) | (out << 4);
    return r;
  }
  near(v) { // SP and a signed byte
    const n = (v << 24) >> 24;
    this.f = ((this.sp & 15) + (v & 15) > 15 ? 32 : 0) | ((this.sp & 255) + v > 255 ? 16 : 0);
    return (this.sp + n) & 0xffff;
  }
  when(op) { // NZ Z NC C
    return !(this.f & (op & 16 ? 16 : 128)) === !(op & 8);
  }
  #interrupt() {
    this.ime = false;
    this.tick();
    this.sp = (this.sp - 1) & 0xffff;
    this.wr(this.sp, this.pc >> 8);
    const ask = this.if & this.ie & 31; // (the push itself may have changed what is wanted)
    this.sp = (this.sp - 1) & 0xffff;
    this.wr(this.sp, this.pc & 255);
    this.tick();
    const which = ask & -ask;
    this.if &= ~which;
    this.pc = which ? 0x40 + 8 * Math.log2(which) : 0;
  }
  #stop() {
    this.imm();
    if (!this.turning) {
      // it sleeps until a button is pressed
      this.halted = true;
      return;
    }
    this.#settle();
    this.calm = this.span = 0;
    this.turning = 0;
    this.speed ^= 1;
    this.#setDiv(0);
    this.dots = this.speed ? 2 : 4;
    this.beat = this.speed ? 8192 : 4096;
    for (let i = 0; i < 2050; i++) {
      this.#turnOver();
      this.div = 0;
    }
    this.#plan();
  }
  step() {
    if (this.halted || this.stuck) {
      this.tick();
      if (this.stuck || !(this.if & this.ie & 31)) return;
      this.halted = false; // (and that tick was the next instruction's first)
    } else {
      if (this.hNow) this.#block();
      this.tick();
    }
    const op = this.look(this.pc);
    if (this.ime && this.if & this.ie & 31) return this.#interrupt(); // (what was fetched is forgotten)
    this.pc = (this.pc + 1) & 0xffff;
    if (this.again) {
      this.again = false;
      this.pc = (this.pc - 1) & 0xffff;
    }
    switch (op) { // (what games do most is written out, register by register: that is much faster)
      // from one register to another
      case 0x40: this.mark?.(); break; case 0x41: this.b = this.c; break; case 0x42: this.b = this.d; break; case 0x43: this.b = this.e; break;
      case 0x44: this.b = this.h; break; case 0x45: this.b = this.l; break; case 0x46: this.b = this.rd((this.h << 8) | this.l); break; case 0x47: this.b = this.a; break;
      case 0x48: this.c = this.b; break; case 0x49: break; case 0x4a: this.c = this.d; break; case 0x4b: this.c = this.e; break;
      case 0x4c: this.c = this.h; break; case 0x4d: this.c = this.l; break; case 0x4e: this.c = this.rd((this.h << 8) | this.l); break; case 0x4f: this.c = this.a; break;
      case 0x50: this.d = this.b; break; case 0x51: this.d = this.c; break; case 0x52: break; case 0x53: this.d = this.e; break;
      case 0x54: this.d = this.h; break; case 0x55: this.d = this.l; break; case 0x56: this.d = this.rd((this.h << 8) | this.l); break; case 0x57: this.d = this.a; break;
      case 0x58: this.e = this.b; break; case 0x59: this.e = this.c; break; case 0x5a: this.e = this.d; break; case 0x5b: break;
      case 0x5c: this.e = this.h; break; case 0x5d: this.e = this.l; break; case 0x5e: this.e = this.rd((this.h << 8) | this.l); break; case 0x5f: this.e = this.a; break;
      case 0x60: this.h = this.b; break; case 0x61: this.h = this.c; break; case 0x62: this.h = this.d; break; case 0x63: this.h = this.e; break;
      case 0x64: break; case 0x65: this.h = this.l; break; case 0x66: this.h = this.rd((this.h << 8) | this.l); break; case 0x67: this.h = this.a; break;
      case 0x68: this.l = this.b; break; case 0x69: this.l = this.c; break; case 0x6a: this.l = this.d; break; case 0x6b: this.l = this.e; break;
      case 0x6c: this.l = this.h; break; case 0x6d: break; case 0x6e: this.l = this.rd((this.h << 8) | this.l); break; case 0x6f: this.l = this.a; break;
      case 0x70: this.wr((this.h << 8) | this.l, this.b); break; case 0x71: this.wr((this.h << 8) | this.l, this.c); break; case 0x72: this.wr((this.h << 8) | this.l, this.d); break; case 0x73: this.wr((this.h << 8) | this.l, this.e); break;
      case 0x74: this.wr((this.h << 8) | this.l, this.h); break; case 0x75: this.wr((this.h << 8) | this.l, this.l); break; case 0x77: this.wr((this.h << 8) | this.l, this.a); break;
      case 0x78: this.a = this.b; break; case 0x79: this.a = this.c; break; case 0x7a: this.a = this.d; break; case 0x7b: this.a = this.e; break;
      case 0x7c: this.a = this.h; break; case 0x7d: this.a = this.l; break; case 0x7e: this.a = this.rd((this.h << 8) | this.l); break; case 0x7f: break;
      case 0x76:
        if (this.ime || !(this.if & this.ie & 31)) this.halted = true;
        else if (this.soon) this.pc = (this.pc - 1) & 0xffff; // (right after EI, the interrupt comes back to the HALT)
        else this.again = true;
        break;
      // arithmetic with A
      case 0x80: this.add(this.b, 0); break; case 0x81: this.add(this.c, 0); break; case 0x82: this.add(this.d, 0); break; case 0x83: this.add(this.e, 0); break;
      case 0x84: this.add(this.h, 0); break; case 0x85: this.add(this.l, 0); break; case 0x86: this.add(this.rd((this.h << 8) | this.l), 0); break; case 0x87: this.add(this.a, 0); break;
      case 0x88: this.add(this.b, this.f & 16); break; case 0x89: this.add(this.c, this.f & 16); break; case 0x8a: this.add(this.d, this.f & 16); break; case 0x8b: this.add(this.e, this.f & 16); break;
      case 0x8c: this.add(this.h, this.f & 16); break; case 0x8d: this.add(this.l, this.f & 16); break; case 0x8e: this.add(this.rd((this.h << 8) | this.l), this.f & 16); break; case 0x8f: this.add(this.a, this.f & 16); break;
      case 0x90: this.sub(this.b, 0); break; case 0x91: this.sub(this.c, 0); break; case 0x92: this.sub(this.d, 0); break; case 0x93: this.sub(this.e, 0); break;
      case 0x94: this.sub(this.h, 0); break; case 0x95: this.sub(this.l, 0); break; case 0x96: this.sub(this.rd((this.h << 8) | this.l), 0); break; case 0x97: this.sub(this.a, 0); break;
      case 0x98: this.sub(this.b, this.f & 16); break; case 0x99: this.sub(this.c, this.f & 16); break; case 0x9a: this.sub(this.d, this.f & 16); break; case 0x9b: this.sub(this.e, this.f & 16); break;
      case 0x9c: this.sub(this.h, this.f & 16); break; case 0x9d: this.sub(this.l, this.f & 16); break; case 0x9e: this.sub(this.rd((this.h << 8) | this.l), this.f & 16); break; case 0x9f: this.sub(this.a, this.f & 16); break;
      case 0xa0: this.and(this.b); break; case 0xa1: this.and(this.c); break; case 0xa2: this.and(this.d); break; case 0xa3: this.and(this.e); break;
      case 0xa4: this.and(this.h); break; case 0xa5: this.and(this.l); break; case 0xa6: this.and(this.rd((this.h << 8) | this.l)); break; case 0xa7: this.and(this.a); break;
      case 0xa8: this.xor(this.b); break; case 0xa9: this.xor(this.c); break; case 0xaa: this.xor(this.d); break; case 0xab: this.xor(this.e); break;
      case 0xac: this.xor(this.h); break; case 0xad: this.xor(this.l); break; case 0xae: this.xor(this.rd((this.h << 8) | this.l)); break; case 0xaf: this.xor(this.a); break;
      case 0xb0: this.or(this.b); break; case 0xb1: this.or(this.c); break; case 0xb2: this.or(this.d); break; case 0xb3: this.or(this.e); break;
      case 0xb4: this.or(this.h); break; case 0xb5: this.or(this.l); break; case 0xb6: this.or(this.rd((this.h << 8) | this.l)); break; case 0xb7: this.or(this.a); break;
      case 0xb8: this.cp(this.b); break; case 0xb9: this.cp(this.c); break; case 0xba: this.cp(this.d); break; case 0xbb: this.cp(this.e); break;
      case 0xbc: this.cp(this.h); break; case 0xbd: this.cp(this.l); break; case 0xbe: this.cp(this.rd((this.h << 8) | this.l)); break; case 0xbf: this.cp(this.a); break;
      case 0xc6: this.add(this.imm(), 0); break; case 0xce: this.add(this.imm(), this.f & 16); break; case 0xd6: this.sub(this.imm(), 0); break; case 0xde: this.sub(this.imm(), this.f & 16); break;
      case 0xe6: this.and(this.imm()); break; case 0xee: this.xor(this.imm()); break; case 0xf6: this.or(this.imm()); break; case 0xfe: this.cp(this.imm()); break;
      // one register
      case 0x04: this.b = this.more(this.b); break; case 0x0c: this.c = this.more(this.c); break; case 0x14: this.d = this.more(this.d); break; case 0x1c: this.e = this.more(this.e); break;
      case 0x24: this.h = this.more(this.h); break; case 0x2c: this.l = this.more(this.l); break; case 0x3c: this.a = this.more(this.a); break;
      case 0x05: this.b = this.less(this.b); break; case 0x0d: this.c = this.less(this.c); break; case 0x15: this.d = this.less(this.d); break; case 0x1d: this.e = this.less(this.e); break;
      case 0x25: this.h = this.less(this.h); break; case 0x2d: this.l = this.less(this.l); break; case 0x3d: this.a = this.less(this.a); break;
      case 0x06: this.b = this.imm(); break; case 0x0e: this.c = this.imm(); break; case 0x16: this.d = this.imm(); break; case 0x1e: this.e = this.imm(); break;
      case 0x26: this.h = this.imm(); break; case 0x2e: this.l = this.imm(); break; case 0x3e: this.a = this.imm(); break;
      // jumps
      case 0x18: this.jr(true); break;
      case 0x20: this.jr(!(this.f & 128)); break;
      case 0x28: this.jr(this.f & 128); break;
      case 0x30: this.jr(!(this.f & 16)); break;
      case 0x38: this.jr(this.f & 16); break;
      // A and memory
      case 0xe0: this.wr(0xff00 | this.imm(), this.a); break;
      case 0xf0: this.a = this.rd(0xff00 | this.imm()); break;
      case 0xea: this.wr(this.imm16(), this.a); break;
      case 0xfa: this.a = this.rd(this.imm16()); break;
      case 0x0a: this.a = this.rd((this.b << 8) | this.c); break;
      case 0x1a: this.a = this.rd((this.d << 8) | this.e); break;
      case 0x02: this.wr((this.b << 8) | this.c, this.a); break;
      case 0x12: this.wr((this.d << 8) | this.e, this.a); break;
      case 0x22: this.wr(this.nextHL(1), this.a); break;
      case 0x32: this.wr(this.nextHL(-1), this.a); break;
      case 0x2a: this.a = this.rd(this.nextHL(1)); break;
      case 0x3a: this.a = this.rd(this.nextHL(-1)); break;
      case 0x00: break;
      default: this.#other(op);
    }
    if (this.soon && !--this.soon) this.ime = true;
  }
  mark = null; // called at LD B,B, where test programs stop
  /** the rest of them */
  #other(op) {
    const r = (op >> 3) & 7, rr = (op >> 4) & 3;
    if (op < 0x40) switch (op & 7) {
      case 0:
        if (op === 0x08) {
          const a = this.imm16();
          this.wr(a, this.sp & 255);
          this.wr((a + 1) & 0xffff, this.sp >> 8);
        } else this.#stop();
        return;
      case 1:
        if (op & 8) {
          const hl = this.pair(2), v = this.pair(rr), n = hl + v;
          this.f = (this.f & 128) | ((hl & 0xfff) + (v & 0xfff) > 0xfff ? 32 : 0) | (n > 0xffff ? 16 : 0);
          this.setPair(2, n);
          this.tick();
        } else this.setPair(rr, this.imm16());
        return;
      case 3:
        this.setPair(rr, this.pair(rr) + (op & 8 ? -1 : 1));
        this.tick();
        return;
      case 4:
        this.set(r, this.more(this.get(r)));
        return;
      case 5:
        this.set(r, this.less(this.get(r)));
        return;
      case 6:
        this.set(r, this.imm());
        return;
      default:
        if (r < 4) {
          this.a = this.roll(r, this.a);
          this.f &= 16;
        } else if (r === 4) { // DAA
          let c = this.f & 16, v = this.a, by = 0;
          if (this.f & 32 || (!(this.f & 64) && (v & 15) > 9)) by = 6;
          if (c || (!(this.f & 64) && v > 0x99)) {
            by |= 0x60;
            c = 16;
          }
          v = (this.f & 64 ? v - by : v + by) & 255;
          this.f = (this.f & 64) | c | (v ? 0 : 128);
          this.a = v;
        } else if (r === 5) {
          this.a ^= 255;
          this.f |= 96;
        } else if (r === 6) this.f = (this.f & 128) | 16;
        else this.f = (this.f & 128) | (this.f & 16 ? 0 : 16);
        return;
    }
    switch (op) {
      case 0xc0: case 0xc8: case 0xd0: case 0xd8:
        this.tick();
        if (!this.when(op)) return;
        this.pc = this.pop();
        this.tick();
        return;
      case 0xc9: case 0xd9:
        this.pc = this.pop();
        this.tick();
        if (op === 0xd9) this.ime = true;
        return;
      case 0xc1: case 0xd1: case 0xe1:
        this.setPair(rr, this.pop());
        return;
      case 0xf1: {
        const v = this.pop();
        this.a = v >> 8;
        this.f = v & 0xf0;
        return;
      }
      case 0xc5: case 0xd5: case 0xe5:
        this.push(this.pair(rr));
        return;
      case 0xf5:
        this.push((this.a << 8) | this.f);
        return;
      case 0xc2: case 0xca: case 0xd2: case 0xda: case 0xc3: {
        const a = this.imm16();
        if (op !== 0xc3 && !this.when(op)) return;
        this.tick();
        this.pc = a;
        return;
      }
      case 0xc4: case 0xcc: case 0xd4: case 0xdc: case 0xcd: {
        const a = this.imm16();
        if (op !== 0xcd && !this.when(op)) return;
        this.push(this.pc);
        this.pc = a;
        return;
      }
      case 0xc7: case 0xcf: case 0xd7: case 0xdf: case 0xe7: case 0xef: case 0xf7: case 0xff:
        this.push(this.pc);
        this.pc = op & 0x38;
        return;
      case 0xcb: {
        const x = this.imm(), t = x & 7, bit = (x >> 3) & 7, v = this.get(t);
        if (x < 0x40) this.set(t, this.roll(bit, v));
        else if (x < 0x80) this.f = (this.f & 16) | 32 | (v & (1 << bit) ? 0 : 128);
        else this.set(t, x < 0xc0 ? v & ~(1 << bit) : v | (1 << bit));
        return;
      }
      case 0xe2:
        this.wr(0xff00 | this.c, this.a);
        return;
      case 0xf2:
        this.a = this.rd(0xff00 | this.c);
        return;
      case 0xe8: {
        const v = this.imm();
        this.sp = this.near(v);
        this.tick();
        this.tick();
        return;
      }
      case 0xf8:
        this.setPair(2, this.near(this.imm()));
        this.tick();
        return;
      case 0xe9:
        this.pc = this.pair(2);
        return;
      case 0xf9:
        this.sp = this.pair(2);
        this.tick();
        return;
      case 0xf3:
        this.ime = false;
        this.soon = 0;
        return;
      case 0xfb:
        if (!this.ime && !this.soon) this.soon = 2;
        return;
      default:
        this.stuck = true; // there is no such instruction
    }
  }

  // ------------------------------------------------------------- all of it, to be kept and put back
  /** everything that changes, but not the ROM: a line of JSON, a zero, and the memories one after the other */
  freeze() {
    this.#settle();
    const parts = [], pack = (from) => {
      const to = {};
      for (const [k, v] of Object.entries(from)) {
        if (SKIP.has(k)) continue;
        if (ArrayBuffer.isView(v)) {
          to[k] = [v.byteLength];
          parts.push(new Uint8Array(v.buffer, v.byteOffset, v.byteLength).slice());
        } else if (typeof v === "number" || typeof v === "boolean") to[k] = v;
        else if (Array.isArray(v)) to[k] = { ...v.map(pack) };
        else if (v && typeof v === "object") to[k] = pack(v);
      }
      return to;
    };
    const head = new TextEncoder().encode(JSON.stringify({ gbemu: 1, check: this.cart.info.check, state: pack(this) }));
    const out = new Uint8Array(head.length + 1 + parts.reduce((n, p) => n + p.length, 0));
    out.set(head);
    let at = head.length + 1;
    for (const p of parts) {
      out.set(p, at);
      at += p.length;
    }
    return out;
  }
  thaw(bytes) {
    const end = bytes.indexOf(0);
    let all = null;
    try {
      all = JSON.parse(new TextDecoder().decode(bytes.subarray(0, end)));
    } catch {
      // (said below)
    }
    if (all?.gbemu !== 1) throw new Error("This is not a saved state.");
    if (all.check !== this.cart.info.check || all.state.color !== this.color) throw new Error("This state is of another game, or of the other Game Boy.");
    let at = end + 1;
    const todo = [], plan = (to, from) => { // (nothing is changed until all of it is known to fit)
      for (const [k, v] of Object.entries(from)) {
        if (!(k in to)) throw new Error("This state is of another version.");
        if (Array.isArray(v)) {
          const size = v[0], where = at;
          if (to[k].byteLength !== size || where + size > bytes.length) throw new Error("This state is damaged.");
          at += size;
          todo.push(() => new Uint8Array(to[k].buffer, to[k].byteOffset, size).set(bytes.subarray(where, where + size)));
        } else if (typeof v === "object") plan(to[k], v);
        else todo.push(() => (to[k] = v));
      }
    };
    plan(this, all.state);
    this.#settle();
    for (const fn of todo) fn();
    this.sound.mix();
    this.#plan();
    this.things = true;
    this.unseen = false;
    this.dye();
  }
}
const SKIP = new Set(["calm", "span", "things", "loudL", "loudR", "last", "unseen", "rom", "info", "out", "n", "rate", "per", "leak", "ink", "lut", "cols", "back", "sent", "mark", "keys"]);
