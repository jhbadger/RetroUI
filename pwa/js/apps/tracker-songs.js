// Songs that come with Tracker, to listen to and take apart.  Two are new; the third is Bach's.
import { ROWS, Song } from "./tracker-engine.js";
import { starterKit } from "./tracker-sounds.js";

const STEPS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** "A-1", "C#2" to a note; and plain numbers stay */
const note = (s) => 1 + STEPS[s[0]] + (s[1] === "#") + 12 * +s[2];
class Writer {
  constructor(title, kit, channels = 4) {
    this.song = starterKit(new Song(channels), kit);
    this.kit = kit;
    this.song.title = title;
    this.song.patterns = [];
  }
  pattern() {
    this.song.patterns.push(this.song.blank());
    return (this.now = this.song.patterns.length - 1);
  }
  put(row, ch, n, sample, eff = null, val = null) {
    this.song.put(this.now, row, ch, [n && (typeof n === "string" ? note(n) : n), sample ? this.kit.indexOf(sample) + 1 : null, eff, val]);
  }
  effect(row, ch, eff, val) {
    this.song.put(this.now, row, ch, [null, null, eff, val]);
  }
  /** "0 E-3, 6 D-3 ~4": a row and a note, with ~ for a wobble that many rows after it */
  tune(from, ch, sample, words) {
    for (const w of words.split(",")) {
      const [row, n, wob] = w.trim().split(/\s+/), at = from + +row;
      this.put(at, ch, n, sample);
      if (wob) for (let r = +wob.slice(1); r < +wob.slice(1) + 4; r++) this.effect(at + r, ch, 4, 0x53);
    }
  }
  beat(ch, line, drums) { // sixteen steps, all the way down
    for (let r = 0; r < ROWS; r++) {
      const d = drums[line.replaceAll(" ", "")[r % 16]];
      if (d) this.put(r, ch, "C-3", d[0], 12, d[1]);
    }
  }
}

function firstLight() {
  const w = new Writer("first light", ["Kick", "Snare", "Closed Hat", "Open Hat", "Acid Bass", "Pulse", "Two Saws", "Strings", "Crash", "Riser"]);
  const roots = ["A-1", "F-1", "C-1", "G-1"], arps = [["A-2", 0x37], ["F-2", 0x47], ["C-2", 0x47], ["G-2", 0x47]];
  const D = { K: ["Kick", 64], S: ["Snare", 56], h: ["Closed Hat", 30], H: ["Closed Hat", 44], o: ["Open Hat", 32] };
  const bass = () => roots.forEach((r, b) => [0, 2, 3, 6, 8, 10, 11, 14].forEach((s, i) => w.put(b * 16 + s, 1, note(r) + (i % 4 === 2 || i === 7 ? 12 : 0), "Acid Bass", 12, i % 2 ? 44 : 58)));
  const arp = (loud) => arps.forEach(([n, by], b) => {
    for (let s = 0; s < 16; s += 4) for (let k = 0; k < 4; k++) {
      if (k === 0) w.put(b * 16 + s + k, 2, n, "Pulse", 0, by);
      else w.effect(b * 16 + s + k, 2, ...(k === 3 ? [12, Math.round(loud * 0.35)] : [0, by]));
    }
  });
  const leadA = () => {
    w.tune(0, 3, "Two Saws", "0 E-3 ~2, 6 D-3, 8 C-3, 12 A-2");
    w.tune(16, 3, "Two Saws", "0 C-3 ~2, 6 D-3, 8 C-3, 12 A-2");
    w.tune(32, 3, "Two Saws", "0 G-2 ~2, 6 C-3, 8 E-3 ~4");
    w.tune(48, 3, "Two Saws", "0 D-3 ~2, 6 B-2, 8 G-2, 12 B-2");
  };
  const leadB = () => {
    w.tune(0, 3, "Two Saws", "0 E-3, 4 G-3, 6 A-3 ~2, 12 G-3, 14 E-3");
    w.tune(16, 3, "Two Saws", "0 F-3 ~2, 6 E-3, 8 C-3 ~3, 15 D-3");
    w.tune(32, 3, "Two Saws", "0 E-3 ~2, 6 G-3, 8 C-3 ~4");
    w.tune(48, 3, "Two Saws", "0 D-3, 4 E-3, 6 D-3, 8 B-2 ~4");
  };
  const strings = () => ["C-3", "A-2", "G-2", "B-2"].forEach((n, b) => {
    w.put(b * 16, 3, n, "Strings", 12, 6);
    for (let k = 1; k < 8; k++) w.effect(b * 16 + k, 3, 10, 0x10);
  });
  // 0: the arpeggio, and strings coming up
  w.pattern();
  arp(38);
  strings();
  w.effect(0, 0, 15, 125);
  w.put(36, 0, "C-2", "Riser");
  // 1: everybody
  w.pattern();
  w.beat(0, "K.h. S.hK h.K. S.ho", D);
  w.put(0, 0, "C-3", "Crash");
  bass();
  arp(38);
  leadA();
  // 2: the tune answers
  w.pattern();
  w.beat(0, "K.h. S.hK h.K. S.ho", D);
  bass();
  arp(38);
  leadB();
  for (let r = 60; r < 64; r++) w.put(r, 0, "C-3", "Snare", 12, 24 + (r - 60) * 12);
  // 3: a rest, bass and strings
  w.pattern();
  w.beat(0, "h.H. h.H. h.H. h.Ho", D);
  bass();
  arp(28);
  strings();
  w.put(36, 0, "C-2", "Riser");
  for (let r = 37; r < ROWS; r++) w.song.put(3, r, 0, [0, 0, 0, 0]); // (nothing may cut it short)
  // 4: the end
  w.pattern();
  w.put(0, 0, "C-3", "Crash");
  w.put(0, 1, "A-1", "Acid Bass");
  w.put(0, 2, "A-2", "Pulse", 0, 0x37);
  w.put(0, 3, "E-3", "Two Saws");
  for (let r = 1; r < 24; r++) {
    w.effect(r, 2, 10, r % 2);
    w.effect(r, 3, 6, 1);
  }
  w.effect(31, 0, 13, 0);
  w.song.orders = [0, 1, 2, 1, 2, 3, 1, 2, 4];
  return w.song;
}

function lateTrain() {
  const w = new Writer("the late train", ["Kick", "Rim", "Shaker", "Round Bass", "Electric Piano", "Flute", "Closed Hat"], 6);
  const D = { K: ["Kick", 50], r: ["Rim", 30], s: ["Shaker", 34], c: ["Closed Hat", 18] };
  // two bars of each chord's upper notes, and the bass that goes under them: Dm9, G13, Cmaj9, A7
  const chords = [["F-2", "A-2", "E-3"], ["F-2", "B-2", "E-3"], ["E-2", "B-2", "D-3"], ["G-2", "C#3", "F-3"]];
  const under = [["D-2", "A-1", "D-2", "F-2"], ["G-1", "D-2", "G-1", "B-1"], ["C-2", "G-1", "C-2", "E-2"], ["A-1", "E-2", "A-1", "C#2"]];
  const band = (drums) => {
    if (drums) {
      w.beat(0, "K... ..K. K... ....", D);
      w.beat(5, "s.cs r.cs s.cs r.cc", D);
    }
    chords.forEach((c, b) => {
      [0, 6, 11].forEach((s, i) => c.forEach((n, k) => k < 2 && w.put(b * 16 + s, 2 + k, n, "Electric Piano", 12, [42, 26, 32][i])));
      [0, 6, 8, 14].forEach((s, i) => w.put(b * 16 + s, 1, under[b][i], "Round Bass", 12, i % 2 ? 40 : 56));
    });
  };
  const top = () => chords.forEach((c, b) => w.put(b * 16 + 3, 4, c[2], "Electric Piano", 12, 28));
  w.pattern();
  band(false);
  top();
  w.effect(0, 0, 15, 92);
  w.pattern();
  band(true);
  w.tune(0, 4, "Flute", "0 A-2, 3 C-3, 4 D-3 ~2, 10 E-3, 12 F-3");
  w.tune(16, 4, "Flute", "0 E-3 ~3, 8 D-3, 11 B-2");
  w.tune(32, 4, "Flute", "0 G-2, 3 B-2, 4 D-3 ~2, 10 E-3, 12 G-3");
  w.tune(48, 4, "Flute", "0 F-3 ~2, 7 E-3, 8 C#3 ~3");
  w.pattern();
  band(true);
  w.tune(0, 4, "Flute", "0 F-3, 2 E-3, 4 D-3, 6 C-3, 8 A-2 ~3");
  w.tune(16, 4, "Flute", "2 B-2, 4 D-3, 6 F-3, 8 A-3 ~3, 14 G-3");
  w.tune(32, 4, "Flute", "0 E-3 ~4, 10 D-3, 12 B-2");
  w.tune(48, 4, "Flute", "0 C#3, 4 E-3, 8 G-2 ~3");
  for (const p of [1, 2]) { // the flute is quieter than it was made
    w.now = p;
    for (let r = 0; r < ROWS; r++) if (w.song.at(p, r, 4)[0]) w.effect(r, 4, 12, 40);
  }
  w.pattern();
  ["C-2", "E-2", "B-2", "G-3"].forEach((n, k) => w.put(k * 2, k + 1, n, k ? "Electric Piano" : "Round Bass"));
  w.effect(31, 0, 13, 0);
  w.song.orders = [0, 1, 2, 1, 2, 0, 3];
  return w.song;
}

// The first prelude of The Well-Tempered Clavier: a chord to a bar, five notes from the bottom up.
const PRELUDE = `C4 E4 G4 C5 E5/C4 D4 A4 D5 F5/B3 D4 G4 D5 F5/C4 E4 G4 C5 E5/C4 E4 A4 E5 A5/C4 D4 F#4 A4 D5/B3 D4 G4 D5 G5/B3 C4 E4 G4 C5/A3 C4 E4 G4 C5/D3 A3 D4 F#4 C5/G3 B3 D4 G4 B4/G3 A#3 E4 G4 C#5
F3 A3 D4 A4 D5/F3 G#3 D4 F4 B4/E3 G3 C4 G4 C5/E3 F3 A3 C4 F4/D3 F3 A3 C4 F4/G2 D3 G3 B3 F4/C3 E3 G3 C4 E4/C3 G3 A#3 C4 E4/F2 F3 A3 C4 E4/F#2 C3 A3 C4 D#4/G#2 F3 B3 C4 D4/G2 F3 G3 B3 D4
G2 E3 G3 C4 E4/G2 D3 G3 C4 F4/G2 D3 G3 B3 F4/G2 D#3 A3 C4 F#4/G2 E3 G3 C4 G4/G2 D3 G3 C4 F4/G2 D3 G3 B3 F4/C2 C3 G3 A#3 E4`.split(/[/\n]/).map((b) => b.split(" "));
const ENDING = ["C2 C3 F3 A3 C4 F4 C4 A3 C4 A3 F3 A3 F3 D3 F3 D3", "C2 B2 G4 B4 D5 F5 D5 B4 D5 B4 G4 B4 D4 F4 E4 D4"].map((b) => b.split(" "));
function prelude() {
  const w = new Writer("prelude in c - bach", ["Piano", "Low Piano"]);
  const play = (row, ch, s, loud) => {
    const n = 1 + STEPS[s[0]] + (s[1] === "#") + 12 * (+s.at(-1) - 2), low = n < 25; // (C4 is C-2; the low piano sounds an octave lower than it is written)
    w.put(row, ch, low ? n + 12 : n, low ? "Low Piano" : "Piano", 12, loud);
  };
  const bars = [...PRELUDE.map(([a, b, c, d, e]) => [a, b, c, d, e, c, d, e, a, b, c, d, e, c, d, e]), ...ENDING];
  bars.forEach((bar, k) => {
    if (k % 4 === 0) w.pattern();
    bar.forEach((n, i) => {
      const held = k < 32 ? i % 8 : i;
      play((k % 4) * 16 + i, held === 0 ? 0 : held === 1 ? 1 : 2 + (i % 2), n, held === 0 ? 46 : held === 1 ? 38 : 30 + 4 * (held % 3 === 1));
    });
  });
  const at = (k) => (k % 4) * 16;
  ["C2", "E4", "G4", "C5"].forEach((n, c) => play(at(34) + c, c, n, 44));
  play(at(34) + 4, 1, "C3", 34);
  w.effect(at(34) + 15, 0, 13, 0);
  w.effect(at(33) + 8, 0, 15, 60); // slower at the end
  w.effect(at(33) + 13, 0, 15, 48);
  w.now = 0;
  w.effect(1, 0, 15, 70);
  w.song.orders = w.song.patterns.map((_, i) => i);
  return w.song;
}

export const SONGS = [["First Light", firstLight], ["The Late Train", lateTrain], ["Prelude in C (Bach)", prelude]];
