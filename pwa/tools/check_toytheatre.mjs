#!/usr/bin/env node
// Checks Toy Theatre without a browser: that its plays can be read and performed to the end, that every
// word the book may use does something, and that what is done on the stage comes back from the book the same.
//
//     node pwa/tools/check_toytheatre.mjs
import { KINDS, POSES, POSE_NAMES, THINGS, figure, readLook, writeLook } from "../js/apps/toytheatre/figures.js";
import { FOILS, PAINTS, PAPER, mix } from "../js/apps/toytheatre/ink.js";
import { EFFECTS, LIGHTS, SOUNDS, TUNES, apply, empty, insertAfter, perform, read, say, stageAt, where, withPaint, withTitle } from "../js/apps/toytheatre/play.js";
import { BLANK, PLAYS } from "../js/apps/toytheatre/plays.js";
import { SCORES } from "../js/apps/toytheatre/scores.js";
import { SCENES, scene, tableauCurtain, theatreFront } from "../js/apps/toytheatre/scenery.js";
import { Orchestra, parse, parts } from "../js/apps/toytheatre/sounds.js";

let passed = 0, failed = 0;
const ok = (v, what) => (v ? passed++ : (failed++, console.log("FAIL:", what)));
const good = (d) => d.items.length > 3 && d.items.every((it) => /^M/.test(it.d) && !/NaN|undefined|Infinity/.test(it.d) && !/e-?\d/.test(it.d) && (!it.id || !/\s/.test(it.id)) && (!it.color || PAINTS[it.color] || FOILS[it.color.replace("foil:", "")]));

// ---- the drawings
for (const [part, kinds] of Object.entries(KINDS)) for (const k of kinds) for (const pose of POSE_NAMES) ok(good(figure(readLook(`${part} ${k}`), pose)), `${part} ${k}, ${pose}`);
for (const t of Object.keys(THINGS)) ok(good(figure(readLook("thing " + t))), t);
for (const s of Object.keys(SCENES)) ok(["back", "wing", "border"].every((k) => good(scene(s)[k]) || (k === "border" && scene(s)[k].items.length)), s);
ok(good(theatreFront()) && good(tableauCurtain()), "the front");
for (const text of ["hat plume black, plume crimson, beard full, coat jacket #123456, legs boots straw, prop pistol, stout, scowling", "ears cat black, ear2 crimson, lock streaked, tail cat, tip plain, glasses double, soft, prop ring", "small, coat bodice rose, legs skirt gold, cape wings sky", "thing dragon crimson"]) {
  const oops = [], a = readLook(text, oops);
  ok(!oops.length && JSON.stringify(readLook(writeLook(a))) === JSON.stringify(a), `“${text}” is written as it is read`);
}
{
  const oops = [];
  readLook("hat fez, nose red", oops);
  ok(oops.length === 2, "unknown clothes are pointed out");
}
ok(mix(["water"]) === PAPER && mix(["crimson"]) === PAINTS.crimson[1] && mix(["crimson", "blue"]) !== mix(["crimson", "water"]), "the saucer mixes");

// ---- the plays
for (const p of [...PLAYS, { text: BLANK, id: "blank" }]) {
  const play = read(p.text), st = empty();
  let now = 0;
  ok(!play.problems.length, `${p.id}: ${JSON.stringify(play.problems)}`);
  play.cues.forEach((c, i) => {
    if (c.kind === "speech" && !/off stage|shoulder/.test(c.how)) ok(st.actors[c.who] && !st.actors[c.who].gone, `${p.id}, line ${c.line}: ${c.who} speaks from the stage`);
    if (c.kind === "acts") for (const [n, a] of c.acts.entries()) for (const who of [a.who || []].flat()) if (!(a.do === "face" && c.acts.slice(0, n).some((b) => b.do === "enter" && [b.who].flat().includes(who))) && !["enter", "place", "pose", "dress"].includes(a.do) && who !== "*") ok(st.actors[who] && !st.actors[who].gone, `${p.id}, line ${c.line}: ${who} is there to ${a.do}`);
    now += perform(play, st, c, now) + 0.1;
    // performing it, and turning to the page, come to the same
    const jump = stageAt(play, i + 1), sum = (s) => JSON.stringify([s.scene, s.light, s.music, s.weather, s.curtain, Object.entries(s.actors).filter(([, a]) => !a.gone).map(([k, a]) => [k, a.x, a.y, a.pose, a.dress, !!a.fallen]).sort()]);
    ok(sum(jump) === sum(st), `${p.id}, cue ${i + 1}: the same by turning to the page`);
  });
  ok(st.curtain && now < 1500, `${p.id}: the curtain falls, after ${Math.round(now)} s`);
  for (const a of Object.values(st.actors)) ok(!where(a, now + 9).moving, `${p.id}: all is still`);
  if (p.group) for (const [who, pose, , , dress = ""] of p.group) ok(play.cast.get(who)?.looks[dress] && POSES[pose], `${p.id}: ${who} is on the bill`);
  const again = read(withPaint(withTitle(p.text, "Another"), { Table: { cloth: "foil:gold", top: null }, "scene:mill": { sky: "#aabbcc" } }, false));
  ok(!again.problems.length && !again.coloured && again.title === "Another" && again.paint.Table.cloth === "foil:gold" && again.paint.Table.top === null && again.paint["scene:mill"].sky === "#aabbcc" && again.cues.length === play.cues.length, `${p.id}: painted`);
}

// ---- everything that can be done on the stage can be written, and read again
const head = "Title: T\nCharacter: Ann | legs skirt\nDress: Ann, ball dress | legs gown\nCharacter: Ann Boleyn | legs gown\nCharacter: Bob | coat coat\nCharacter: Table | thing table\n\nScene: forest\n[Ann at 40; Bob at 60; Ann Boleyn at 80]\n";
const acts = [{ do: "enter", who: "Table", side: "left", to: 33 }, { do: "enter", who: "Table", side: "trap", to: 50 }, { do: "enter", who: "Table", side: "above", to: 72 }, { do: "place", who: "Table", to: 7 }, { do: "exit", who: "Bob", side: "left" }, { do: "exit", who: "Bob", side: "trap" }, { do: "exit", who: "Bob", side: "above" }, { do: "go", who: "Ann Boleyn", to: 12 }, { do: "face", who: "Ann", to: 0 }, { do: "face", who: "Ann", to: -1 }, { do: "fall", who: "Bob", down: true }, { do: "fall", who: "Bob", down: false },
  { do: "row", who: "Bob", row: 0 }, { do: "row", who: "Bob", row: 2 }, { do: "dress", who: "Ann", label: "ball dress" }, { do: "dress", who: "Ann", label: "" }, { do: "fight", who: ["Ann", "Bob"] }, { do: "curtain", down: true }, { do: "curtain", down: false }, { do: "weather", name: "rain" },{ do: "weather", name: "petals" }, { do: "weather", name: null }, { do: "music", name: null }, { do: "wait", secs: 2 },
  ...POSE_NAMES.map((pose) => ({ do: "pose", who: "Ann", pose })), ...Object.keys(EFFECTS).map((name) => ({ do: "effect", name })), ...Object.keys(SOUNDS).map((name) => ({ do: "sound", name })), ...Object.keys(TUNES).map((name) => ({ do: "music", name })), ...Object.keys(LIGHTS).map((name) => ({ do: "light", name }))];
for (const a of acts) {
  const play = read(insertAfter(head, 9, `[${say(a)}]`)), got = play.cues.at(-1).acts?.[0];
  ok(!play.problems.length && JSON.stringify(Object.entries(got).sort()) === JSON.stringify(Object.entries(a).sort()), `“${say(a)}” ${JSON.stringify(play.problems)} ${JSON.stringify(got)}`);
  const st = stageAt(play, 2);
  ok(apply(play, st, a, 5) >= 0, say(a));
}
const lines = (s) => read(head + s);
ok(lines("ANN: One\ntwo\n[Bob turns]").cues[2].text === "One two" && lines("ANN: One\ntwo").cues[2].end === 11, "a speech may take several lines");
ok(lines("ANN BOLEYN (aside): Oh").cues[2].who === "Ann Boleyn", "the longer name wins");
ok(lines("[Ann, Bob and Ann Boleyn exit left]").cues[2].acts.length === 3, "several at once");
for (const [s, n] of [["[Zed enters left]", 1], ["[Ann dances]", 1], ["[Ann goes to Bournemouth]", 1], ["[Music: jazz]", 1], ["ZED: Hello", 1], ["Scene: moon", 1], ["[Ann fights]", 1], ["[Ann in armour]", 1], ["Hm.", 1], ["[Ann turns", 1]]) ok(lines(s).problems.length === n && lines(s).problems[0].line === 10, `${s} is pointed out`);
ok(read("").problems.length > 0 && read("hello\n[x]\n").problems.length > 1, "an empty book is no play");

// ---- the band
for (const name of Object.keys(SCORES)) {
  const beats = parts(name)?.parts.map(([p]) => p.beats) || [];
  ok(beats.length > 1 && beats.every((b) => Math.abs(b - beats[0]) < 0.01), `${name}: the band ends together, ${beats}`);
}
const tune = parse("c5q. e d4 r a4e");
ok(tune.notes.length === 5 && Math.abs(tune.notes.at(-1).f - 440) < 0.01 && tune.beats === 6.5, "notes: " + JSON.stringify(tune));
// what the band's loudness is told to do, with an audio context that only takes notes
{
  const out = [], param = () => ({ value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, setTargetAtTime(v, at, k) { this.last = [v, k]; } }), starts = [];
  const node = () => ({ gain: param(), frequency: param(), connect(to) { if (to === "house") out.push(this); return to; }, disconnect() { this.gone = true; }, start: (at) => starts.push(at), stop() {} });
  globalThis.window = { AudioContext: class { currentTime = 10; state = "running"; destination = "house"; createGain = node; createOscillator = node; createBiquadFilter = node; } };
  const later = globalThis.setTimeout;
  globalThis.setTimeout = () => 0;
  const band = new Orchestra();
  band.play("sun");
  band.play("sun");
  ok(out.length === 1, "the same tune goes on");
  band.quiet(0.65);
  const soft = out[0].gain.last[0], first = starts.length;
  band.play("waltz");
  ok(out.length === 2 && Math.abs(out[1].gain.value - soft) < 1e-9, "a new tune is as soft as the last one was");
  ok(out[0].gain.last[0] === 0 && out[0].gain.last[1] > 0.2 && Math.min(...starts.slice(first)) >= 10.6, "it comes in as the last one dies away");
  band.play(null);
  ok(out[1].gain.last[0] === 0 && out[1].gain.last[1] > 0.6, "silence comes slowly");
  band.stop();
  ok(out.every((g) => g.gain.last[0] === 0 && g.gain.last[1] < 0.1), "Stop is quick, for a tune that was fading too");
  globalThis.setTimeout = later;
  delete globalThis.window;
}
console.log(`${passed} checks passed${failed ? `, ${failed} FAILED` : ""}.`);
process.exit(failed ? 1 : 0);
