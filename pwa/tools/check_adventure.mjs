#!/usr/bin/env node
// Checks Text Adventures without a browser: the Z-machine, its saved games, how it finds out
// where the player is, and the map.
//
//     node pwa/tools/check_adventure.mjs [praxix.z5 …]
//
// Other stories named are run with the command "all", which is how the test stories that people
// have written for interpreters are asked for everything, and must say that all tests passed.
import fs from "node:fs";
import { Machine, unwrap, whyNot } from "../js/apps/adventure/machine.js";
import { Screen } from "../js/apps/adventure/screen.js";
import { Finder, StoryMap, split, wayOf } from "../js/apps/adventure/map.js";

let passed = 0, failed = 0;
const ok = (v, what) => (v ? passed++ : (failed++, console.log("FAIL:", what)));
const eq = (got, want, what) => ok(JSON.stringify(got) === JSON.stringify(want), `${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`);
const file = (p) => new Uint8Array(fs.readFileSync(new URL(p, import.meta.url)));

/** a story being played: say(command) gives what it answers */
function play(bytes) {
  const s = new Screen(80, 25), m = new Machine(bytes, s, { seed: 3 }), f = new Finder(m), map = new StoryMap();
  const p = { s, m, f, map, saved: null, wants: null };
  const text = () => s.flow.splice(0).map((x) => x.text ?? "").join("");
  p.on = () => {
    let out = "";
    for (;;) {
      p.wants = m.run();
      out += text();
      if (p.wants.type === "busy") continue;
      if (p.wants.type === "save") m.saved(!!(p.saved = p.wants.data));
      else if (p.wants.type === "restore") m.restored(p.saved);
      else return out;
    }
  };
  p.say = (c) => {
    s.seen();
    m.line(c);
    const out = p.on(), at = p.wants.type === "line" && f.look();
    if (at) map.visit(at, wayOf(c));
    return out;
  };
  p.first = p.on();
  const at = f.look();
  if (at) map.visit(at);
  p.here = () => map.rooms.get(map.here)?.name;
  return p;
}

// ---- Zork, version 3
{
  const p = play(file("../vendor/zork/zork1.z3"));
  ok(p.first.includes("West of House"), "Zork begins");
  p.m.screen.line = null;
  ok(p.say("open mailbox").includes("reveals a leaflet"), "the mailbox");
  eq(p.s.line, ["West of House", "Score: 0  Moves: 1"], "the status line");
  for (const c of ["n", "n", "u", "d", "s", "e", "open window", "in", "w"]) p.say(c);
  eq(p.here(), "Living Room", "in the house");
  eq([...p.map.rooms.values()].map((r) => r.name), ["West of House", "North of House", "Forest Path", "Up a Tree", "Behind House", "Kitchen", "Living Room"], "the rooms");
  const spots = new Set([...p.map.rooms.values()].map((r) => r.x + "," + r.y));
  eq(spots.size, 7, "no two in one place");
  p.say("take lamp");
  ok(p.say("save").includes("Ok"), "saved");
  p.say("drop lamp");
  p.say("e");
  p.say("restore");
  ok(p.say("inventory").includes("brass lantern"), "the lamp is there again");
  eq(p.here(), "Living Room", "and so is the player");
  const s = p.m.asked((pc) => p.m.snapshot(pc)), kept = p.m.asked((pc) => p.m.freeze(pc));
  p.say("e");
  p.m.goBack(s);
  p.on();
  ok(p.say("look").includes("trophy case"), "a turn taken back");
  const q = play(file("../vendor/zork/zork1.z3"));
  q.m.thaw(kept);
  eq(q.on(), "", "gone on from another day: it only asks again");
  ok(q.say("inventory").includes("brass lantern"), "and everything is as it was");
  let why = "";
  try {
    play(file("../vendor/zork/zork2.z3")).m.thaw(kept);
  } catch (e) {
    why = e.message;
  }
  ok(why.includes("another story"), "another story's saved game is refused");
  ok(!p.m.knows("undo") && p.m.knows("lantern"), "words it knows");
}
for (const n of [2, 3]) {
  const p = play(file(`../vendor/zork/zork${n}.z3`));
  ok(p.say("look").length > 60 && p.map.rooms.size === 1, `Zork ${n} begins`);
  ok(p.say("$verify").includes("correct"), `Zork ${n} is whole`);
}

// ---- versions 4 and 5, where the room has to be looked for
for (const v of [4, 5]) {
  const p = play(file(`stories/cottage.z${v}`)), name = `version ${v}`;
  eq([p.here(), p.s.heading().split("  ")[0]], ["Kitchen", "Kitchen"], `${name}: the first room`);
  for (const c of ["north", "east", "north", "south", "west", "south", "east"]) p.say(c);
  eq([...p.map.rooms.values()].map((r) => [r.name, r.x, r.y]), [["Kitchen", 0, 0], ["Garden", 0, -1], ["Orchard", 1, -1], ["Orchard", 1, -2], ["Pantry", 1, 0]], `${name}: two rooms of one name are two`);
  eq(p.f.best, 4, `${name}: the variable with the room`);
  eq(p.map.links().map((l) => [l.way, l.back]), [["n", "s"], ["e", null], ["e", "w"], ["n", "s"]], `${name}: each way once`);
  eq(p.say("sums").split("\n")[0], `-35 -2 -1 1 8`, `${name}: sums`);
  ok(p.say("save").startsWith("save 1"), `${name}: saves`);
  ok(p.say("restore").startsWith("save 2"), `${name}: restores`);
  ok(p.say("take cup").startsWith("The cup is in the Garden"), `${name}: things move`);
  p.say("wait");
  eq([p.wants.type, p.wants.time], ["char", 10], `${name}: waits for a key, with a clock`);
  eq([p.m.interrupt(), p.m.interrupt(), p.m.interrupt(), p.m.interrupt()], [false, false, false, true], `${name}: until time is up`);
  p.m.key(0);
  ok(p.on().startsWith("0"), `${name}: and goes on`);
  p.m.line("quit");
  p.on();
  eq(p.wants.type, "quit", `${name}: ends`);
}

// ---- ways to go
eq(["n", "go north", "walk to the southeast", "U", "climb up", "enter", "leave", "d.", "enter house", "look", "take all", "g"].map((c) => wayOf(c, "west")), ["n", "n", "se", "up", "up", "in", "out", "down", "enter house", null, null, "w"], "what goes where");
eq([split("n. n then e"), split("take lamp. n"), split("n")], [["n", "n", "e"], ["take lamp. n"], ["n"]], "lines of ways only");

// ---- the map
{
  const m = new StoryMap(), go = (id, way) => m.visit({ id, name: "Room " + id }, way);
  go(1);
  go(2, "n");
  go(1, "s");
  go(3, "n"); // (the story changed its mind)
  eq([m.rooms.get(1).exits, m.rooms.get(2).exits], [{ n: 3 }, { s: 1 }], "a way that leads elsewhere now");
  eq([m.rooms.get(3).x, m.rooms.get(3).y], [-1, -1], "a place that is taken: the one beside it");
  go(4, "n");
  go(5, "n");
  const before = JSON.stringify(m.links());
  m.keep();
  m.move([4, 5], 3, 1.5);
  eq(JSON.stringify(m.links()), before, "moving rooms changes no way");
  eq([m.rooms.get(4).x, m.rooms.get(5).y - m.rooms.get(4).y], [2, -1], "two moved together");
  go(6, "e");
  ok(m.undo() && m.rooms.get(4).x === -1 && m.here === 6 && m.rooms.has(6), "undone, and the player is where they were");
  eq(m.path(1, 5), [["n", 3], ["n", 4], ["n", 5]], "how to walk there");
  eq([m.path(5, 1), m.path(5, 1, true)?.length], [null, 3], "and back, if one may guess");
  const n = new StoryMap(JSON.parse(JSON.stringify(m.data())));
  eq(n.data(), m.data(), "kept and read again");
  n.remove(4);
  ok([...n.rooms.values()].every((r) => !Object.values(r.exits).includes(4)), "a room taken away takes its ways along");
  m.straighten();
  const at = [...m.rooms.values()].map((r) => r.x + "," + r.y);
  eq(new Set(at).size, m.rooms.size, "straightened: no two in one place");
  go(7); // somewhere else altogether
  ok(!Object.values(m.rooms.get(6).exits).includes(7), "no way there");
  for (let i = 10; i < 60; i++) {
    go(6);
    go(i, "e");
  }
  const all = [...m.rooms.values()];
  ok(all.every((a) => all.every((b) => a === b || Math.abs(a.x - b.x) >= 0.95 || Math.abs(a.y - b.y) >= 0.95)), "a crowd, and none on another");
  const deep = Math.max(...all.map((r) => r.y));
  go(6);
  go(70, "s");
  go(71, "sw");
  go(6);
  go(72, "se");
  go(6);
  go(73, "down");
  ok(m.rooms.get(73).y > deep + 1, "no room below it: another floor is away from the rest");
  go(80, "in");
  m.visit({ id: 81, name: "Cellar", dark: true }, "down");
  eq(m.rooms.get(81).name, "A dark place", "a dark room has no name yet");
  m.visit({ id: 81, name: "Cellar" });
  eq(m.rooms.get(81).name, "Cellar", "till there is light");
}

// ---- files that are no stories
ok(whyNot(new Uint8Array(100)) && whyNot(new Uint8Array(3)), "nothing is no story");
{
  const z = file("stories/cottage.z5"), six = z.slice();
  six[0] = 6;
  ok(whyNot(six).includes("version 6"), "nor is version 6");
  const long = (n) => [n >>> 24, (n >> 16) & 255, (n >> 8) & 255, n & 255], id = (s) => [...s].map((c) => c.charCodeAt(0));
  const blorb = Uint8Array.from([...id("FORM"), ...long(z.length + 30), ...id("IFRS"), ...id("AUTH"), ...long(1), 65, 0, ...id("ZCOD"), ...long(z.length), ...z]);
  eq(Buffer.compare(Buffer.from(unwrap(blorb)), Buffer.from(z)), 0, "out of a Blorb file");
}

for (const name of process.argv.slice(2)) {
  const p = play(unwrap(new Uint8Array(fs.readFileSync(name))));
  ok(p.say("all").includes("All tests passed"), name);
}
console.log(`${passed} passed, ${failed} failed.`);
process.exit(failed ? 1 : 0);
