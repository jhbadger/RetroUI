// Tracker's music: a song in patterns, the .mod files it is kept in, and what plays it.
// Nothing here knows of the browser, so tools/check_tracker.mjs can run it all.

export const ROWS = 64, SAMPLES = 31, MOST_BYTES = 131070, NOTES = 60;
const CLOCK = 3546895; // the Amiga's sound chip, in Europe: this over a note's period is samples a second
const BASE = [1712, 1616, 1525, 1440, 1357, 1281, 1209, 1141, 1077, 1017, 961, 907, 856, 808, 762, 720, 678, 640, 604, 570, 538, 508, 480, 453,
  428, 404, 381, 360, 339, 320, 302, 285, 269, 254, 240, 226, 214, 202, 190, 180, 170, 160, 151, 143, 135, 127, 120, 113, 107, 101, 95, 90, 85, 80, 76, 71, 67, 64, 60, 57];
const NAMES = ["C-", "C#", "D-", "D#", "E-", "F-", "F#", "G-", "G#", "A-", "A#", "B-"];
/** notes are 1 to 60, C-0 to B-4; 0 is none.  The Amiga had only 13 to 48, C-1 to B-3. */
export const LOW = 13, HIGH = 48;
export const noteName = (n) => (n ? NAMES[(n - 1) % 12] + Math.floor((n - 1) / 12) : "---");
export const period = (note, fine = 0) => (fine ? Math.round(BASE[note - 1] * 2 ** (-fine / 96)) : BASE[note - 1]);
export const hertz = (per) => CLOCK / per;
function noteOf(per) {
  if (!per) return 0;
  let best = 0;
  for (let i = 1; i < NOTES; i++) if (Math.abs(BASE[i] - per) < Math.abs(BASE[best] - per)) best = i;
  return best + 1;
}

// --------------------------------------------------------------------------
// Songs
// --------------------------------------------------------------------------
export const emptySample = () => ({ name: "", data: new Int8Array(0), volume: 64, fine: 0, loop: 0, loopLen: 0 });
const magics = { "M.K.": 4, "M!K!": 4, "M&K!": 4, "N.T.": 4, FLT4: 4, "4CHN": 4, "6CHN": 6, "8CHN": 8, CD81: 8, OKTA: 8, OCTA: 8 };
const channelsOf = (magic) => magics[magic] || (/^\dCHN$/.test(magic) && +magic[0]) || (/^\d\dC[HN]$/.test(magic) && +magic.slice(0, 2)) || 0;
const latin = (b, at, n) => {
  let s = "";
  for (let i = at; i < at + n && b[i]; i++) s += b[i] < 32 || (b[i] > 126 && b[i] < 160) ? " " : String.fromCharCode(b[i]);
  return s.trimEnd();
};
const word = (b, at) => (b[at] << 8) | b[at + 1];

/** how a file is laid out, or null if it isn't a module: {samples, channels, at} */
function layout(b) {
  if (b.length >= 1084) {
    const channels = channelsOf(latin(b, 1080, 4));
    if (channels && channels <= 32 && b[950] >= 1 && b[950] <= 128) return { samples: 31, channels, at: 950 };
  }
  // The first ones had fifteen samples and nothing to say what they were: they are known by making sense.
  if (b.length < 600 + 1024 || b[470] < 1 || b[470] > 128) return null;
  let bytes = 0, zeros = 0;
  for (let i = 0; i < 15; i++) {
    const at = 20 + i * 30;
    if (b[at + 25] > 64 || b[at + 24] > 15) return null;
    for (let k = 0; k < 22; k++) zeros += !b[at + k];
    bytes += word(b, at + 22) * 2;
  }
  const last = Math.max(...b.subarray(472, 600));
  if (!bytes || !zeros || last > 63) return null;
  const want = 600 + (last + 1) * 1024 + bytes;
  return b.length >= want - 2048 && b.length <= want + 2048 ? { samples: 15, channels: 4, at: 470 } : null;
}
export const looksLikeModule = (bytes) => !!layout(bytes);

export class Song {
  constructor(channels = 4) {
    this.title = "";
    this.channels = channels;
    this.samples = Array.from({ length: SAMPLES + 1 }, emptySample); // (the first is not used: samples count from 1)
    this.orders = [0]; // which pattern comes when
    this.patterns = [this.blank()]; // ROWS x channels x [note, sample, effect, its value]
    this.restart = 0;
  }
  blank() {
    return new Uint8Array(ROWS * this.channels * 4);
  }
  at(pattern, row, ch) {
    const p = this.patterns[pattern], i = (row * this.channels + ch) * 4;
    return p ? [p[i], p[i + 1], p[i + 2], p[i + 3]] : [0, 0, 0, 0];
  }
  // Patterns and sample data are never changed where they are, only replaced, so a copy of the lists is a copy of the song.
  put(pattern, row, ch, cell) {
    const p = (this.patterns[pattern] = this.patterns[pattern].slice()), i = (row * this.channels + ch) * 4;
    cell.forEach((v, k) => v !== null && v !== undefined && (p[i + k] = v));
  }
  snapshot() {
    return { title: this.title, channels: this.channels, samples: this.samples.map((s) => ({ ...s })), orders: [...this.orders], patterns: [...this.patterns], restart: this.restart };
  }
  restore(s) {
    Object.assign(this, { ...s, samples: s.samples.map((x) => ({ ...x })), orders: [...s.orders], patterns: [...s.patterns] });
  }
  setChannels(n) {
    const was = this.channels, old = this.patterns;
    this.channels = n;
    this.patterns = old.map((p) => {
      const q = this.blank();
      for (let r = 0; r < ROWS; r++) q.set(p.subarray(r * was * 4, (r * was + Math.min(was, n)) * 4), r * n * 4);
      return q;
    });
  }

  static read(b) {
    const lay = layout(b);
    if (!lay) throw new Error("It is not a module this program knows (.mod).");
    const song = new Song(lay.channels), { at } = lay, sizes = [];
    song.title = latin(b, 0, 20);
    for (let i = 1; i <= lay.samples; i++) {
      const p = 20 + (i - 1) * 30, loop = word(b, p + 26) * 2, len = word(b, p + 28) * 2;
      sizes[i] = word(b, p + 22) * 2;
      Object.assign(song.samples[i], { name: latin(b, p, 22), volume: Math.min(64, b[p + 25]), fine: ((b[p + 24] & 15) ^ 8) - 8, loop, loopLen: len > 2 ? len : 0 });
    }
    song.orders = [...b.subarray(at + 2, at + 2 + b[at])];
    song.restart = b[at + 1] < b[at] && b[at + 1] !== 127 ? b[at + 1] : 0;
    let p = at + 130 + (lay.samples === 31 ? 4 : 0);
    const count = Math.max(...b.subarray(at + 2, at + 130)) + 1, size = ROWS * lay.channels * 4;
    song.patterns = [];
    for (let k = 0; k < count; k++, p += size) {
      const out = song.blank();
      for (let i = 0; i < size && p + i + 3 < b.length; i += 4) {
        const [x, y, z, w] = b.subarray(p + i, p + i + 4);
        out[i] = noteOf(((x & 15) << 8) | y);
        out[i + 1] = Math.min(SAMPLES, (x & 0xf0) | (z >> 4));
        out[i + 2] = z & 15;
        out[i + 3] = w;
      }
      song.patterns.push(out);
    }
    for (let i = 1; i <= lay.samples; i++) {
      const s = song.samples[i], from = Math.min(p, b.length);
      s.data = new Int8Array(b.slice(from, Math.min(p + sizes[i], b.length)).buffer);
      p += sizes[i];
      if (s.loop + s.loopLen > s.data.length) { // (some old files count the loop's start in bytes, not in pairs)
        if (s.loop / 2 + s.loopLen <= s.data.length) s.loop /= 2;
        else s.loopLen = Math.max(0, s.data.length - s.loop);
        if (s.loopLen <= 2) s.loop = s.loopLen = 0;
      }
    }
    return song;
  }

  write() {
    const last = Math.max(...this.orders), patterns = this.patterns.slice(0, Math.min(128, Math.max(last + 1, this.used()))), even = (n) => n & ~1;
    const sizes = this.samples.map((s) => even(Math.min(MOST_BYTES, s.data.length + 1))), size = ROWS * this.channels * 4;
    const b = new Uint8Array(1084 + patterns.length * size + sizes.slice(1).reduce((a, n) => a + n, 0)), put = (at, s, n) => [...s].slice(0, n).forEach((c, i) => (b[at + i] = c.charCodeAt(0) < 256 ? c.charCodeAt(0) : 63));
    const pair = (at, n) => ([b[at], b[at + 1]] = [n >> 8, n & 255]);
    put(0, this.title, 20);
    this.samples.slice(1).forEach((s, i) => {
      const p = 20 + i * 30;
      put(p, s.name, 22);
      pair(p + 22, sizes[i + 1] / 2);
      b[p + 24] = s.fine & 15;
      b[p + 25] = s.volume;
      pair(p + 26, s.loopLen ? s.loop >> 1 : 0);
      pair(p + 28, s.loopLen ? s.loopLen >> 1 : 1);
    });
    b[950] = this.orders.length;
    b[951] = this.restart || 127;
    // Readers find how many patterns there are from this list, so one that is not in the song is named after its end.
    this.orders.forEach((o, i) => (b[952 + i] = o));
    if (patterns.length - 1 > last && this.orders.length < 128) b[1079] = patterns.length - 1;
    put(1080, this.channels === 4 ? (patterns.length > 64 ? "M!K!" : "M.K.") : this.channels < 10 ? this.channels + "CHN" : this.channels + "CH", 4);
    let at = 1084;
    for (const p of patterns) {
      for (let i = 0; i < size; i += 4) {
        const per = p[i] ? BASE[p[i] - 1] : 0;
        b[at++] = (p[i + 1] & 0xf0) | (per >> 8);
        b[at++] = per & 255;
        b[at++] = ((p[i + 1] & 15) << 4) | p[i + 2];
        b[at++] = p[i + 3];
      }
    }
    this.samples.slice(1).forEach((s, i) => {
      b.set(new Uint8Array(s.data.buffer, s.data.byteOffset, Math.min(s.data.length, sizes[i + 1])), at);
      at += sizes[i + 1];
    });
    return b;
  }
  /** how many patterns there are, without the empty ones at the end that the song doesn't play */
  used() {
    let n = this.patterns.length;
    while (n > 1 && !this.orders.includes(n - 1) && !this.patterns[n - 1].some(Boolean)) n--;
    return n;
  }
}

// --------------------------------------------------------------------------
// Effects, in words
// --------------------------------------------------------------------------
export const EFFECTS = [
  ["0", "Arpeggio", "a chord from one channel: x and y semitones above the note, very fast"], ["1", "Slide up", "raise the pitch, xy each tick"], ["2", "Slide down", "lower the pitch, xy each tick"],
  ["3", "Glide to note", "slide from the last note to this one, at speed xy"], ["4", "Vibrato", "wobble the pitch: x is how fast, y how deep"], ["5", "Glide + volume", "go on gliding, and raise (x) or lower (y) the volume"],
  ["6", "Vibrato + volume", "go on wobbling, and raise (x) or lower (y) the volume"], ["7", "Tremolo", "wobble the volume: x is how fast, y how deep"], ["8", "Place", "left 00 to right FF; only with more than four channels"],
  ["9", "Start inside", "begin the sample xy × 256 bytes in"], ["A", "Volume slide", "raise (x) or lower (y) the volume, each tick"], ["B", "Jump", "go on at position xy of the song"],
  ["C", "Volume", "from 00 to 40"], ["D", "Next pattern", "leave this pattern, and begin the next at row xy"], ["E", "Special", "x says which: 9 repeats the note, C cuts it, D delays it, 6 loops"], ["F", "Speed", "01 to 1F: ticks in a row.  20 to FF: beats a minute"]];
const EXTRA = ["filter: nothing here", "fine slide up", "fine slide down", "glide by semitones", "shape of the vibrato", "fine tuning", "loop: 0 marks the start, 1 to F how often", "shape of the tremolo", "place, left to right", "play the note again every so many ticks", "volume up a little", "volume down a little", "cut the note after so many ticks", "begin the note so many ticks late", "wait so many rows", "nothing here"];
export function describe(eff, value) {
  if (!eff && !value) return "";
  const x = value >> 4, y = value & 15, code = eff.toString(16).toUpperCase() + value.toString(16).toUpperCase().padStart(2, "0");
  if (eff === 0) return `${code}: arpeggio, the note with ${x} and ${y} semitones above it`;
  if (eff === 12) return `${code}: volume ${Math.min(64, value)} of 64`;
  if (eff === 13) return `${code}: on to the next pattern, at row ${x * 10 + y > 63 ? 0 : x * 10 + y}`;
  if (eff === 11) return `${code}: jump to position ${value} of the song`;
  if (eff === 15) return `${code}: ${!value ? "the song stops" : value < 32 ? `${value} ticks in a row` : `${value} beats a minute`}`;
  if (eff === 14) return `${code}: ${EXTRA[x]}`;
  return `${code}: ${EFFECTS[eff][1].toLowerCase()}, ${EFFECTS[eff][2]}`;
}

// --------------------------------------------------------------------------
// Playing
// --------------------------------------------------------------------------
const wobble = (shape, pos) => { // -255 to 255
  const p = pos & 63;
  if ((shape & 3) === 0) return Math.round(255 * Math.sin((p * Math.PI) / 32));
  if ((shape & 3) === 1) return p < 32 ? p * 8 : p * 8 - 512;
  return p < 32 ? 255 : -255;
};

export class Player {
  constructor(song, rate = 44100) {
    Object.assign(this, { song, rate, muted: new Set(), spread: 0.5, onrow: null });
    this.start();
  }
  /** from a place in the song, or, with `pattern`, round and round that one */
  start({ order = 0, row = 0, pattern = null } = {}) {
    Object.assign(this, { order, row, only: pattern, tick: 0, speed: 6, bpm: 125, left: 0, frame: 0, wait: 0, again: false, halted: false, rounds: 0, seen: new Set() });
    this.ch = Array.from({ length: this.song.channels }, () => ({ data: null, sample: 0, volume: 0, fine: 0, period: 0, target: 0, glide: 0, on: false, pos: 0, end: 0, back: 0, loopLen: 0,
      vib: 0, vibBy: 0, vibShape: 0, trem: 0, tremBy: 0, tremShape: 0, offset: 0, steps: false, loopRow: 0, loops: 0, pan: null, out: 0, tail: 0, outPeriod: 0, outVolume: 0, cell: [0, 0, 0, 0], late: 0, next: 0 }));
    const cells = this.song.patterns;
    this.wide = cells.some((p) => p.some((v, i) => i % 4 === 0 && v && (v < LOW || v > HIGH)));
    return this;
  }
  get pattern() {
    return this.only ?? this.song.orders[this.order] ?? 0;
  }
  /** the song's speed and tempo by the time it gets to a place, so that playing from the middle sounds right */
  arrive(order, row = 0) {
    const p = new Player(this.song, 8000);
    for (let i = 0; i < 200000 && !p.halted && !p.rounds; i++) {
      if (p.tick === 0 && !p.again && p.order === order && p.row >= row) break;
      p.step();
    }
    if (p.order === order) Object.assign(this, { speed: p.speed, bpm: p.bpm });
    return this;
  }
  limit(per) {
    return this.wide ? Math.max(28, Math.min(3424, per)) : Math.max(113, Math.min(856, per));
  }
  load(c, n) { // (a channel keeps what it was playing until its next note)
    const s = this.song.samples[n];
    c.data = s.data;
    c.loopLen = s.loopLen > 2 && s.loop < s.data.length ? Math.min(s.loopLen, s.data.length - s.loop) : 0;
    c.back = s.loop;
    c.end = c.loopLen ? s.loop + c.loopLen : s.data.length;
  }
  strike(c, note) {
    if (note) c.period = period(note, c.fine);
    if (!c.sample) return;
    c.tail += c.out; // what was sounding dies away in a moment
    c.out = 0;
    this.load(c, c.sample);
    c.next = 0;
    c.pos = c.cell[2] === 9 ? c.offset * 256 : 0;
    if (c.pos >= c.end) c.pos = c.loopLen ? c.back : c.end;
    c.on = c.pos < c.end;
    c.struck = true;
    c.gain = null;
    c.fresh = true;
    if (!(c.vibShape & 4)) c.vib = 0;
    if (!(c.tremShape & 4)) c.trem = 0;
  }
  readRow() {
    const { song } = this, pat = this.pattern;
    this.jump = null;
    if (this.only === null) {
      const key = this.order * ROWS + this.row;
      if (this.seen.has(key)) {
        this.rounds++;
        this.seen.clear();
      }
      this.seen.add(key);
    }
    this.ch.forEach((c, i) => {
      const cell = (c.cell = song.at(pat, this.row, i)), [note, smp, eff, val] = cell, x = val >> 4, y = val & 15;
      c.struck = false;
      c.late = 0;
      if (smp && song.samples[smp]) {
        const s = song.samples[smp];
        if (!note && c.on && c.sample !== smp) c.next = smp; // it takes over where the one sounding goes round
        c.sample = smp;
        c.volume = s.volume;
        c.fine = s.fine;
      }
      if (eff === 14 && x === 5) c.fine = (y ^ 8) - 8;
      if (eff === 9 && val) c.offset = val;
      if (note) {
        if ((eff === 3 || eff === 5) && c.period && c.on) c.target = period(note, c.fine);
        else if (eff === 14 && x === 13 && y) c.late = y;
        else this.strike(c, note);
      }
      if (eff === 3 && val) c.glide = val;
      else if (eff === 4 || eff === 7) {
        const k = eff === 4 ? "vibBy" : "tremBy";
        c[k] = ((x || c[k] >> 4) << 4) | (y || c[k] & 15);
      } else if (eff === 8 && song.channels > 4) c.pan = val / 127.5 - 1;
      else if (eff === 11) this.jump = { order: val, row: 0 };
      else if (eff === 12) c.volume = Math.min(64, val);
      else if (eff === 13) this.jump = { order: this.jump?.order ?? this.order + 1, row: x * 10 + y > 63 ? 0 : x * 10 + y };
      else if (eff === 14) {
        if (x === 1) c.period = this.limit(c.period - y);
        else if (x === 2) c.period = this.limit(c.period + y);
        else if (x === 3) c.steps = !!y;
        else if (x === 4) c.vibShape = y;
        else if (x === 7) c.tremShape = y;
        else if (x === 8 && song.channels > 4) c.pan = y / 7.5 - 1;
        else if (x === 10) c.volume = Math.min(64, c.volume + y);
        else if (x === 11) c.volume = Math.max(0, c.volume - y);
        else if (x === 12 && !y) c.volume = 0;
        else if (x === 14) this.wait = Math.max(this.wait, y);
        else if (x === 6) {
          if (!y) c.loopRow = this.row;
          else {
            c.loops = c.loops ? c.loops - 1 : y;
            if (c.loops) this.jump = { again: c.loopRow };
          }
        }
      } else if (eff === 15) {
        if (!val) this.halted = this.only === null;
        else if (val < 32) this.speed = val;
        else this.bpm = val;
      }
    });
    this.onrow?.({ frame: this.frame, order: this.order, row: this.row, pattern: pat, speed: this.speed, bpm: this.bpm, struck: this.ch.map((c) => (c.struck ? c.volume : 0)) });
  }
  /** what goes on inside a row */
  effects(c) {
    const [note, , eff, val] = c.cell, x = val >> 4, y = val & 15, t = this.tick;
    const slide = () => (c.volume = x ? Math.min(64, c.volume + x) : Math.max(0, c.volume - y));
    const glide = () => {
      if (!c.target || !c.period) return;
      c.period = c.period < c.target ? Math.min(c.target, c.period + c.glide) : Math.max(c.target, c.period - c.glide);
      if (c.period === c.target) c.target = 0;
    };
    if (eff === 1) c.period = c.period && this.limit(c.period - val);
    else if (eff === 2) c.period = c.period && this.limit(c.period + val);
    else if (eff === 3) glide();
    else if (eff === 4 || eff === 6) c.vib += c.vibBy >> 4;
    else if (eff === 7) c.trem += c.tremBy >> 4;
    if (eff === 5) glide();
    if (eff === 5 || eff === 6 || eff === 10) slide();
    if (eff === 14) {
      if (x === 9 && y && t % y === 0) this.strike(c, 0);
      else if (x === 12 && t === y) c.volume = 0;
      else if (x === 13 && t === y && note && c.late) this.strike(c, note);
    }
  }
  settle(c) { // what the listener gets, after the wobbles
    const [, , eff, val] = c.cell;
    let per = c.period, v = c.volume;
    if (eff === 0 && val && this.tick % 3) per /= 2 ** ((this.tick % 3 === 1 ? val >> 4 : val & 15) / 12);
    else if ((eff === 4 || eff === 6) && per) per += (wobble(c.vibShape, c.vib) * (c.vibBy & 15)) / 128;
    else if (eff === 7) v = Math.max(0, Math.min(64, v + (wobble(c.tremShape, c.trem) * (c.tremBy & 15)) / 64));
    else if ((eff === 3 || eff === 5) && c.steps && per) per = period(noteOf(per), c.fine);
    c.outPeriod = per && Math.max(20, per);
    c.outVolume = v;
  }
  /** one tick: a row has `speed` of them */
  step() {
    if (this.halted) return;
    if (this.tick === 0 && !this.again) this.readRow();
    else for (const c of this.ch) this.effects(c);
    for (const c of this.ch) this.settle(c);
    if (++this.tick < this.speed) return;
    this.tick = 0;
    this.again = this.wait > 0; // (the same row once more, without striking its notes)
    if (this.again) this.wait--;
    else this.advance();
  }
  advance() {
    const j = this.jump, { song } = this;
    if (j?.again !== undefined) {
      for (let r = j.again; r <= this.row; r++) this.seen.delete(this.order * ROWS + r);
      this.row = j.again;
    } else if (this.only !== null) this.row = j ? 0 : (this.row + 1) % ROWS;
    else if (j) {
      this.order = j.order;
      this.row = j.row;
    } else if (++this.row >= ROWS) {
      this.row = 0;
      this.order++;
    }
    if (this.only === null && this.order >= song.orders.length) this.order = Math.min(song.restart, song.orders.length - 1);
    if (this.row === 0) for (const c of this.ch) if (j?.again === undefined) c.loopRow = 0;
  }
  get tickFrames() {
    return (this.rate * 2.5) / this.bpm;
  }
  /** fill left and right with sound */
  render(left, right) {
    left.fill(0);
    right.fill(0);
    for (let at = 0; at < left.length;) {
      if (this.left < 1) {
        if (this.halted) return;
        this.step();
        this.left += this.tickFrames;
      }
      const n = Math.min(left.length - at, Math.floor(this.left));
      this.ch.forEach((c, i) => this.mix(c, i, left, right, at, n));
      at += n;
      this.left -= n;
      this.frame += n;
    }
    for (const side of [left, right]) for (let i = 0; i < side.length; i++) if (Math.abs(side[i]) > 0.7) side[i] = Math.sign(side[i]) * (0.7 + 0.29 * Math.tanh((Math.abs(side[i]) - 0.7) / 0.29)); // (too loud is rounded off)
  }
  mix(c, i, left, right, at, n) {
    if (!c.on && Math.abs(c.tail) < 1e-4 && Math.abs(c.out) < 1e-4) return;
    const level = 0.85 / Math.sqrt(this.song.channels) / 128 / 64, side = c.pan ?? ((i & 3) === 0 || (i & 3) === 3 ? -1 : 1) * this.spread;
    const l = (1 - side) * level, r = (1 + side) * level, step = c.outPeriod ? hertz(c.outPeriod) / this.rate : 0, quiet = this.muted.has(i);
    let { pos, data, out, tail } = c;
    const want = quiet ? 0 : c.outVolume;
    let vol = c.gain ?? want; // (changes of volume are smoothed, but a note begins at once)
    for (let k = at; k < at + n; k++) {
      if (c.on) {
        const p = Math.floor(pos), a = data[p] || 0, b = p + 1 < c.end ? data[p + 1] : c.loopLen ? data[c.back] : 0;
        vol += (want - vol) * 0.02;
        out = (a + (b - a) * (pos - p)) * vol;
        if (c.fresh) { // it takes over from there, instead of with a click
          tail -= out;
          c.fresh = false;
        }
        pos += step;
        if (pos >= c.end) {
          if (c.next && c.loopLen) {
            this.load(c, c.next);
            data = c.data;
            c.next = 0;
            pos = c.back;
            if (!c.loopLen) c.on = pos < c.end;
          } else if (c.loopLen) pos = c.back + ((pos - c.back) % c.loopLen);
          else {
            c.on = false;
            tail += out;
            out = 0;
          }
        }
      }
      tail *= 0.98;
      left[k] += (out + tail) * l;
      right[k] += (out + tail) * r;
    }
    Object.assign(c, { pos, out, tail, gain: vol });
  }
}

/** how long a song is, in seconds, played once */
export function duration(song, most = 1200) {
  const p = new Player(song, 1000);
  let secs = 0;
  while (secs < most) {
    p.step();
    if (p.rounds || p.halted) break;
    secs += 2.5 / p.bpm;
  }
  return secs;
}

/** the whole song as a .wav file; `tell(part)` is waited for now and then, and stops it by saying false */
export async function toWav(song, { rate = 44100, spread = 0.5, muted = [], tell = null } = {}) {
  const n = Math.floor(duration(song) * rate), p = new Player(song, rate), out = new DataView(new ArrayBuffer(44 + n * 4)), put = (at, s) => [...s].forEach((c, i) => out.setUint8(at + i, c.charCodeAt(0)));
  p.spread = spread;
  for (const m of muted) p.muted.add(m);
  put(0, "RIFF");
  out.setUint32(4, 36 + n * 4, true);
  put(8, "WAVEfmt ");
  [[16, 16, 4], [20, 1, 2], [22, 2, 2], [24, rate, 4], [28, rate * 4, 4], [32, 4, 2], [34, 16, 2]].forEach(([at, v, size]) => (size === 4 ? out.setUint32(at, v, true) : out.setUint16(at, v, true)));
  put(36, "data");
  out.setUint32(40, n * 4, true);
  for (let at = 0; at < n; at += rate) {
    const len = Math.min(rate, n - at), l = new Float32Array(len), r = new Float32Array(len);
    p.render(l, r);
    for (let i = 0; i < len; i++) {
      out.setInt16(44 + (at + i) * 4, l[i] * 32767, true);
      out.setInt16(46 + (at + i) * 4, r[i] * 32767, true);
    }
    if (tell && (await tell(at / n)) === false) return null;
  }
  return new Uint8Array(out.buffer);
}
