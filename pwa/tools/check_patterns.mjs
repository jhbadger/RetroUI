#!/usr/bin/env node
// Checks the Fitting Room's own patterns, without a browser: how they are kept,
// how they go on cloth, and how pictures are made into them.
//
//     node pwa/tools/check_patterns.mjs
import { MOST_INKS, STARTERS, background, cloth, designs, drawnPart, mainInks, newId, pack, soundDesign, toDots, unpack } from "../js/apps/doll-patterns.js";

let passed = 0, failed = 0;
const ok = (v, what) => (v ? passed++ : (failed++, console.log("FAIL:", what)));
const eq = (got, want, what) => ok(JSON.stringify(got) === JSON.stringify(want), `${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`);
const R = 0xff0000, B = 0x0000ff, W = 0xffffff;
const design = (rows, more = {}) => {
  const px = rows.flatMap((r) => [...r].map((c) => ({ ".": -1, R, B })[c]));
  return { id: "my:x", name: "x", w: rows[0].length, h: rows.length, ...pack(px), how: "rows", size: 4, ...more };
};

// ---- kept and read back
const four = design(["R...", "....", "..B.", "...."]);
eq([four.inks, four.dots], [["#ff0000", "#0000ff"], "A.........B....."], "packed");
eq([...unpack(four)].filter((c) => c >= 0), [R, B], "unpacked");
eq(soundDesign(four), four, "a sound pattern is left alone");
for (const [what, bad] of [["nothing", null], ["no id", { ...four, id: "Hearts" }], ["too few dots", { ...four, dots: "A" }], ["an ink it hasn't", { ...four, dots: "C..............." }], ["no colour", { ...four, inks: ["red", "#0000ff"] }], ["too big", { ...four, w: 400, h: 1, dots: ".".repeat(400) }]]) eq(soundDesign(bad), null, what);
eq([soundDesign({ ...four, how: "constructor", size: 1e9 }).how, soundDesign({ ...four, size: 1e9 }).size], ["rows", 40], "odd settings are put right");
const many = pack(Array.from({ length: 4096 }, (_, i) => i * 4000));
ok(many.inks.length <= MOST_INKS && many.dots.length === 4096, "a great many colours become fewer");
for (const [name, s] of Object.entries(STARTERS)) ok(soundDesign({ id: "my:s", name, w: s.w, h: s.h, ...pack(s.px), how: s.how, size: s.size })?.inks.length, `${name} is sound`);
designs.set("my:x", four);
ok(!designs.has(newId()), "a new id is new");

// ---- on cloth: a dot is one unit across here, and the middle of a pattern is in front
const row = (f, y, from = -2, n = 8) => Array.from({ length: n }, (_, i) => { const s = from + i + 0.5; return { [W]: ".", [R]: "R", [B]: "B" }[f(s, y + 0.5, 1, s)]; }).join("");
let f = cloth(four, W);
eq([0, 1, 2, 4, -4].map((y) => row(f, y)), ["R...R...", "........", "..B...B.", "R...R...", "R...R..."], "in rows");
f = cloth({ ...four, how: "brick" }, W);
eq([0, 2, 4, 6].map((y) => row(f, y)), ["R...R...", "..B...B.", "..R...R.", "B...B..."], "like bricks");
f = cloth({ ...four, how: "mirror" }, W);
eq([row(f, 0), f.size], ["R......R", 8], "mirrored, twice as wide a repeat");
f = cloth({ ...four, how: "once" }, W, null, { x: 0, y: 2, most: 20 });
eq([0, 2, 4].map((y) => row(f, y, -4, 12)), ["..R.........", "....B.......", "............"], "just once");
ok(f(-1.5, 0.5, -1, 9) === W && f(-1.5, 0.5, 1, 9, 0, 1) === W, "and not behind her, or on a sleeve");
f = cloth({ ...four, how: "once" }, W, null, { x: 0, y: 2, most: 20, back: true });
eq([f(1.5, 0.5, -1, 9), f(-1.5, 0.5, -1, 9), f(1.5, 0.5, 1, 9)], [R, W, W], "on her back it reads the right way round");
const one = design(["R.", ".R"]);
eq([cloth(one, W, "#0000ff")(-0.5, 0.5, 1, -0.5), mainInks(one, "#0000ff"), mainInks(one, ""), mainInks(four)], [B, ["#0000ff"], ["#ff0000"], []], "one colour can be another");
const fine = design(Array.from({ length: 64 }, (_, y) => Array.from({ length: 64 }, (_, x) => ((x + y) % 2 ? "R" : "B")).join("")), { size: 4 });
eq(cloth(fine, W)(0.1, 0.1, 1, 0.1), 0x800080, "finer than the cloth, it blends");

// ---- pictures: a red ring with a white middle and a blue dot in it, on white
const paint = (rows) => ({ width: rows[0].length, height: rows.length, data: Uint8ClampedArray.from(rows.flatMap((r) => [...r].flatMap((c) => ({ ".": [255, 255, 255, 255], R: [255, 0, 0, 255], B: [0, 0, 255, 255], " ": [0, 0, 0, 0] })[c]))) });
const ring = paint(["........", ".RRRRR..", ".R...R..", ".R.B.R..", ".R...R..", ".RRRRR..", "........"]), text = (p) => Array.from({ length: p.h }, (_, y) => Array.from(p.px.slice(y * p.w, (y + 1) * p.w), (c) => ({ [-1]: " ", [W]: ".", [R]: "R", [B]: "B" })[c] ?? "?").join(""));
let bare = background(ring, "edge");
eq(drawnPart(8, 7, bare), [1, 1, 5, 5], "what is drawn");
eq(text(toDots(ring, bare, [1, 1, 5, 5], 48)), ["RRRRR", "R...R", "R.B.R", "R...R", "RRRRR"], "cleared round the edge, it keeps its middle");
eq(text(toDots(ring, background(ring, "all"), [1, 1, 5, 5], 48))[1], "R   R", "cleared everywhere");
eq(text(toDots(ring, background(ring, "none"), [0, 0, 8, 7], 48))[1], ".RRRRR..", "kept");
eq([...background(paint([" R", "R "]), "none")], [1, 0, 0, 1], "what is see-through is clear");
const big = paint(Array.from({ length: 90 }, (_, y) => (y < 45 ? "R" : "B").repeat(90))), small = toDots(big, new Uint8Array(8100), [0, 0, 90, 90], 16);
eq([small.w, small.h, new Set(small.px).size], [16, 16, 2], "a flat drawing keeps its own colours when it is made smaller");

console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
