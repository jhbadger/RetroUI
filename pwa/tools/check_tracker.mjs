#!/usr/bin/env node
// Checks Tracker's player, its .mod files, its sounds and its songs, without a browser.
//
//     node pwa/tools/check_tracker.mjs                 a few seconds
//     node pwa/tools/check_tracker.mjs --wav FOLDER    also writes the songs there, to listen to
import fs from "node:fs";
import path from "node:path";
import { HIGH, LOW, Player, ROWS, Song, describe, duration, hertz, looksLikeModule, noteName, period, toWav } from "../js/apps/tracker-engine.js";
import { KIT, fromKit, starterKit } from "../js/apps/tracker-sounds.js";
import { SONGS } from "../js/apps/tracker-songs.js";

let passed = 0, failed = 0;
const ok = (v, what) => (v ? passed++ : (failed++, console.log("FAIL:", what)));
const eq = (got, want, what) => ok(JSON.stringify(got) === JSON.stringify(want), `${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`);
const near = (got, want, by, what) => ok(Math.abs(got - want) <= by, `${what}: ${got}, not about ${want}`);
const text = (s) => new TextEncoder().encode(s);

// ---- notes
eq([noteName(LOW), noteName(25), noteName(HIGH), noteName(0)], ["C-1", "C-2", "B-3", "---"], "names");
eq([period(LOW), period(25), period(HIGH), period(25, 7), period(25, -8)], [856, 428, 113, 407, 453], "periods, as the Amiga had them");

// ---- a song with one cell after another in the first channel
const TICK = 0.02;
function song(cells, channels = 4, more = []) {
  const s = new Song(channels);
  s.samples[1] = { name: "wave", data: Int8Array.from({ length: 64 }, (_, i) => Math.round(100 * Math.sin((i * Math.PI) / 16))), volume: 64, fine: 0, loop: 0, loopLen: 64 };
  s.samples[2] = { ...s.samples[1], volume: 20 };
  s.samples[3] = { ...s.samples[1], data: new Int8Array(2000).fill(50), loop: 0, loopLen: 0 };
  cells.forEach((c, r) => c && s.put(0, r, 0, c));
  for (const [r, ch, c] of more) s.put(0, r, ch, c);
  return s;
}
// what each tick is like: [period, volume] of the first channel
function ticks(s, n, how) {
  const p = new Player(s, 1000).start(how);
  return Array.from({ length: n }, () => {
    p.step();
    return [Math.round(p.ch[0].outPeriod), Math.round(p.ch[0].outVolume), p];
  });
}
const pers = (s, n) => ticks(s, n).map((t) => t[0]), vols = (s, n) => ticks(s, n).map((t) => t[1]);
eq(pers(song([[25, 1, 0, 0x47]]), 6), [428, 340, 286, 428, 340, 286], "arpeggio");
eq(pers(song([[25, 1, 1, 2]]), 7), [428, 426, 424, 422, 420, 418, 418], "slide up");
eq(pers(song([[25, 1, 2, 2], [0, 0, 2, 1]]), 9), [428, 430, 432, 434, 436, 438, 438, 439, 440], "slide down");
eq(pers(song([[25, 1, 0, 0], [30, 1, 3, 40], [0, 0, 3, 0]]), 19).slice(6), [428, 388, 348, 320, 320, 320, 320, 320, 320, 320, 320, 320, 320], "glide, and stop there");
eq(pers(song([[13, 1, 2, 255], [48, 1, 1, 255]]), 12).filter((v) => v < 113 || v > 856), [], "slides stay within the Amiga's notes");
eq(vols(song([[25, 1, 10, 0x04]]), 6), [64, 60, 56, 52, 48, 44], "volume down");
eq(vols(song([[25, 2, 10, 0x30]]), 6), [20, 23, 26, 29, 32, 35], "volume up, from the sample's own");
eq(vols(song([[25, 1, 12, 0x20], [0, 1, 0, 0]]), 7), [32, 32, 32, 32, 32, 32, 64], "set the volume; a sample alone brings it back");
eq(vols(song([[25, 1, 14, 0xc3]]), 6), [64, 64, 64, 0, 0, 0], "cut");
eq(vols(song([[25, 1, 14, 0xa5], [0, 0, 14, 0xb9]]), 7), [64, 64, 64, 64, 64, 64, 55], "fine volume");
eq(pers(song([[25, 1, 14, 0x13], [0, 0, 14, 0x25]]), 7), [425, 425, 425, 425, 425, 425, 430], "fine slides");
{
  const p = new Player(song([[25, 1, 14, 0xd2]]), 1000), on = [];
  for (let i = 0; i < 6; i++) on.push((p.step(), p.ch[0].on));
  eq(on, [false, false, true, true, true, true], "delay");
  const v = pers(song([[25, 1, 4, 0x88]]), 6);
  eq(v, [428, 439, 444, 439, 428, 417], "vibrato");
}
const rows = (s, n) => {
  const p = new Player(s, 1000), out = [];
  p.onrow = (e) => out.push(e.order * 100 + e.row);
  while (out.length < n && !p.halted) p.step();
  return out;
};
eq(rows(song([[0, 0, 15, 1], null, [0, 0, 13, 0x10]]), 5), [0, 1, 2, 10, 11], "next pattern at row 10, round to the only one");
eq(rows(song([null, [0, 0, 14, 0x60], null, [0, 0, 14, 0x62], null]), 12), [0, 1, 2, 3, 1, 2, 3, 1, 2, 3, 4, 5], "a loop of three times in all");
{
  const s = song([null, null, [0, 0, 11, 2]]);
  s.orders = [0, 1, 1];
  s.patterns.push(s.blank());
  eq(rows(s, 5), [0, 1, 2, 200, 201], "jump");
  near(duration(s), (3 + 64) * 6 * TICK, 1e-9, "how long it is");
  const p = new Player(s, 1000).start({ pattern: 0 }), seen = [];
  p.onrow = (e) => seen.push(e.row);
  while (seen.length < 5) p.step();
  eq(seen, [0, 1, 2, 0, 1], "a jump in a pattern on its own goes back to its top");
}
near(duration(song([[0, 0, 14, 0xe2]])), (64 + 2) * 6 * TICK, 1e-9, "wait two rows");
near(duration(song([[0, 0, 15, 3], [0, 0, 15, 250]])), 3 * TICK + (63 * 3 * 2.5) / 250, 1e-9, "speed and tempo");
near(duration(song([null, null, [0, 0, 15, 0]])), 2 * 6 * TICK, 0.13, "speed 0 stops the song");
{
  const s = song([[0, 0, 15, 3], [0, 0, 15, 200]]);
  s.orders = [0, 0];
  const p = new Player(s, 1000).start({ order: 1, row: 0 }).arrive(1, 0);
  eq([p.speed, p.bpm, p.order, p.row], [3, 200, 1, 0], "from the middle, at the speed it would have");
}

// ---- sound
function hear(s, secs, set = () => {}) {
  const p = new Player(s, 44100), n = Math.floor(secs * 44100), l = new Float32Array(n), r = new Float32Array(n);
  set(p);
  p.render(l, r);
  return [l, r];
}
const crossings = (d) => d.reduce((n, v, i) => n + (i && d[i - 1] < 0 && v >= 0 ? 1 : 0), 0), loud = (d) => Math.sqrt(d.reduce((a, v) => a + v * v, 0) / d.length);
{
  const s = song([[25, 1, 0, 0]]), [l, r] = hear(s, 1);
  near(crossings(l), hertz(428) / 32, 2, "C-2 is middle C");
  near(loud(l) / loud(r), 3, 0.05, "the first channel is to the left");
  near(loud(hear(s, 1, (p) => p.muted.add(0))[0]), 0, 1e-9, "muted");
  const whole = hear(s, 0.5)[0], p = new Player(s, 44100), parts = [];
  for (let at = 0; at < whole.length; at += 777) {
    const a = new Float32Array(Math.min(777, whole.length - at)), b = new Float32Array(a.length);
    p.render(a, b);
    parts.push(...a);
  }
  ok(parts.every((v, i) => Math.abs(v - whole[i]) < 1e-6), "in pieces it is the same");
  const [once] = hear(song([[25, 3, 0, 0]]), 1);
  ok(loud(once.subarray(0, 8000)) > 0.05 && loud(once.subarray(20000)) < 1e-4, "a sample without a loop ends");
  const jumps = Math.max(...hear(song([[25, 3, 0, 0], [25, 3, 0, 0], [25, 3, 0, 0]]), 0.4)[0].map((v, i, a) => (i > 5 ? Math.abs(v - a[i - 1]) : 0)));
  ok(jumps < 0.05, "and begins again without a click: " + jumps);
  const [far] = hear(song([[25, 3, 9, 7]]), 0.3);
  ok(loud(far) < loud(once.subarray(0, 13230)) * 0.8, "started inside, it is shorter");
}

// ---- files
const same = (a, b) => a.title === b.title && a.channels === b.channels && String(a.orders) === String(b.orders) && a.patterns.length === b.patterns.length && a.patterns.every((p, i) => Buffer.from(p).equals(Buffer.from(b.patterns[i]))) && a.samples.every((s, i) => !i || (s.name === b.samples[i].name && s.volume === b.samples[i].volume && s.fine === b.samples[i].fine && s.loopLen === b.samples[i].loopLen && Buffer.from(s.data).equals(Buffer.from(b.samples[i].data))));
for (const channels of [4, 6, 8, 12]) {
  const s = starterKit(new Song(channels));
  s.title = "a test";
  s.samples[31] = { ...fromKit("Zap"), fine: -3, volume: 17 };
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < channels; c++) s.put(0, r, c, [(r * 7 + c * 5) % 61, (r + c) % 32, (r + c) % 16, (r * c * 3) % 256]);
  s.patterns.push(s.blank(), s.patterns[0].slice());
  s.orders = [0, 0, 1];
  const b = s.write(), back = Song.read(b);
  ok(looksLikeModule(b) && same(s, back), `${channels} channels: written and read back`);
  ok(Buffer.from(back.write()).equals(Buffer.from(b)), `${channels} channels: written again, the same`);
}
{
  const s = song([[25, 1, 0, 0]]), b = s.write();
  eq([b.length, b[950], String.fromCharCode(...b.subarray(1080, 1084)), [...b.subarray(1084, 1088)], [...b.subarray(42, 50)]], [1084 + 1024 + 64 + 64 + 2000, 1, "M.K.", [1, 0xac, 0x10, 0], [0, 32, 0, 64, 0, 0, 0, 32]], "the bytes ProTracker expects");
  const old = new Uint8Array(600 + 1024 + 64); // fifteen samples, and no name for the kind
  old.set(b.subarray(0, 50));
  for (let i = 1; i < 15; i++) old[20 + i * 30 + 29] = 1;
  old[470] = 1;
  old.set(b.subarray(1084, 1084 + 1024 + 64), 600);
  ok(looksLikeModule(old) && Song.read(old).at(0, 0, 0)[0] === 25 && Song.read(old).samples[1].data.length === 64, "the first kind of module");
  const cut = Song.read(b.slice(0, 1200));
  eq([cut.at(0, 0, 0)[0], cut.samples[3].data.length], [25, 0], "one that was cut short still opens");
}
const oberon = "MODULE Snake;\nIMPORT Out, Random;\n" + "  (* a comment to make it long *) x := x + 1;\n".repeat(80) + "END Snake.\n";
eq([looksLikeModule(text(oberon)), looksLikeModule(text("")), looksLikeModule(new Uint8Array(5000)), looksLikeModule(text(" ".repeat(9000)))], [false, false, false, false], "Oberon's .mod files are not music");

// ---- the box of sounds
for (const [name, kind] of KIT) {
  const s = fromKit(name), top = s.data.reduce((a, v) => Math.max(a, Math.abs(v)), 0);
  ok(top === 126 && s.data.length % 2 === 0 && s.data.length < 32000 && s.loop + s.loopLen <= s.data.length && s.loop % 2 === 0 && s.loopLen % 2 === 0, `${name}: ${s.data.length} bytes`);
  ok(Buffer.from(fromKit(name).data).equals(Buffer.from(s.data)), `${name} is the same each time`);
  if (kind === "Drums" || kind === "Effects") continue;
  // how much of middle C, or the octaves under it, there is in it, next to the notes beside
  const n = Math.min(s.data.length, 4096), part = (f) => { let a = 0, b = 0; for (let i = 0; i < n; i++) { a += s.data[i] * Math.cos((2 * Math.PI * f * i) / 32); b += s.data[i] * Math.sin((2 * Math.PI * f * i) / 32); } return Math.hypot(a, b); };
  if (n >= 1024) ok([1, 0.5, 0.25].some((o) => part(o) > 3 * part(o * 2 ** (1 / 12)) && part(o) > 3 * part(o * 2 ** (-1 / 12))), `${name} is in tune`);
}

// ---- the songs that come with it
for (const [name, make] of SONGS) {
  const s = make(), b = s.write(), secs = duration(s);
  ok(same(s, Song.read(b)), `${name}: written and read back`);
  ok(s.patterns.every((p) => p.every((v, i) => i % 4 || !v || (v >= LOW && v <= HIGH))), `${name}: only the Amiga's notes`);
  ok(s.patterns.every((p) => p.every((v, i) => i % 4 !== 1 || !v || s.samples[v].data.length)), `${name}: every sample is there`);
  ok(secs > 40 && secs < 240, `${name}: ${secs} seconds`);
  const wav = await toWav(s, { rate: 22050 }), d = new Int16Array(wav.buffer, 44), peak = d.reduce((a, v) => Math.max(a, Math.abs(v)), 0), clipped = d.filter((v) => Math.abs(v) >= 32766).length;
  ok(peak > 9000 && clipped < d.length / 5000, `${name}: peak ${peak}, ${clipped} too loud`);
  console.log(`${name}: ${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, "0")}, ${b.length} bytes, peak ${peak}`);
  if (process.argv[2] === "--wav") fs.writeFileSync(path.join(process.argv[3], name + ".wav"), await toWav(s));
}
for (let e = 0; e < 16; e++) for (const v of [0, 0x37, 255]) ok(typeof describe(e, v) === "string" && !/undefined/.test(describe(e, v)), `effect ${e} is explained`);

console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
