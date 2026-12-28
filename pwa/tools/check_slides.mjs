#!/usr/bin/env node
// Checks what Slides knows of its slides: words with styles, outlines, cells, builds,
// layouts, undoing and files.  Without a browser.
//
//     node pwa/tools/check_slides.mjs
import { Deck, DESIGNS, LAYOUTS, cells, chartCells, clone, colorOf, fromOutline, indent, isEmpty, newSlide, paragraphs, relayout, restyle, retype, shownAfter, snapTo, stepsOf, styleAt, textBox, titleOf } from "../js/apps/slides-model.js";
import { example } from "../js/apps/slides-example.js";

let passed = 0, failed = 0;
const ok = (v, what) => (v ? passed++ : (failed++, console.log("FAIL:", what)));
const eq = (got, want, what) => ok(JSON.stringify(got) === JSON.stringify(want), `${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`);

// ---- words
{
  const o = textBox({ text: "one two three" });
  restyle(o, "b", true, 4, 7);
  eq(o.runs, [[4, {}], [3, { b: true }], [6, {}]], "a word in bold");
  retype(o, "one twoo three", 8);
  eq(o.runs, [[4, {}], [4, { b: true }], [6, {}]], "typed after it, it goes on");
  retype(o, "ne twoo three", 0);
  eq(o.runs, [[3, {}], [4, { b: true }], [6, {}]], "one taken away before it");
  eq([styleAt(o, 5, 5).b, styleAt(o, 0, 0).b, styleAt(o, 7, 7).b, styleAt(o, 8, 8).b], [true, false, true, false], "the style at the caret");
  restyle(o, "color", "@2", 0, 5);
  eq(o.runs, [[3, { color: "@2" }], [2, { b: true, color: "@2" }], [2, { b: true }], [6, {}]], "colour over part of it");
  restyle(o, "b", false, 3, 7);
  eq(o.runs, [[5, { color: "@2" }], [8, {}]], "bold taken off again");
  restyle(o, "color", "#ff0000");
  eq([o.runs, o.color], [undefined, "#ff0000"], "the whole box: no runs are left");
  const same = textBox({ text: "aaa" });
  restyle(same, "b", true, 1, 2);
  retype(same, "aaaa", 1); // typed at the start, among letters that are all alike
  eq(same.runs, [[2, {}], [1, { b: true }], [1, {}]], "the caret says which letter is new");
  retype(same, "");
  eq(same.runs, undefined, "all taken away");
}
{
  const o = textBox({ text: "one\ntwo\nthree" });
  restyle(o, "i", true, 4, 7);
  eq(indent(o, 5, 9, 1), [6, 11], "where the letters went");
  eq([o.text, o.runs], ["one\n\ttwo\n\tthree", [[5, {}], [3, { i: true }], [7, {}]]], "two lines set in");
  eq(paragraphs(o).map((p) => [p.level, o.text.slice(p.start, p.end)]), [[0, "one"], [1, "two"], [1, "three"]], "lines and how far in");
  eq([indent(o, 5, 5, -1), o.text, o.runs], [[4, 4], "one\ntwo\n\tthree", [[4, {}], [3, { i: true }], [7, {}]]], "one brought back");
  eq([indent(o, 0, 0, -1), o.text], [[0, 0], "one\ntwo\n\tthree"], "no further than the edge");
  for (let i = 0; i < 9; i++) indent(o, 0, 0, 1);
  eq(paragraphs(o)[0], { level: 4, start: 4, end: 7 }, "no more than four in");
}

// ---- cells
eq(cells('a, "b, c" ,"d""e"\n1'), [["a", "b, c", 'd"e'], ["1", "", ""]], "commas and quotes");
eq(cells("a\tb,c\n1\t2\n\n"), [["a", "b,c"], ["1", "2"]], "tabs, from a sheet");
eq(chartCells(",A,B\nx,1,\"$2,000\"\ny,,3%"), { cats: ["x", "y"], series: [{ name: "A", values: [1, null] }, { name: "B", values: [2000, 3] }] }, "a chart with headings");
eq(chartCells("x,1\ny,2"), { cats: ["x", "y"], series: [{ name: "", values: [1, 2] }] }, "one without");
eq(chartCells(",2025,2026\nx,1,2").series.map((s) => s.name), ["2025", "2026"], "years are headings");
eq(chartCells("5\n6").series[0].values, [5, 6], "only numbers");

// ---- builds
{
  const s = newSlide("bullets");
  [s.objs[0].text, s.objs[1].text] = ["T", "a\n\ta1\nb\n\nc"];
  eq(stepsOf(s), [], "nothing is built");
  s.objs[1].build = { fx: "fade", n: 2, by: "line" };
  s.objs[0].build = { fx: "left", n: 1, by: "all" };
  eq(stepsOf(s).map((x) => [x.fx, x.from, x.to === Infinity ? "end" : x.to]), [["left", 0, "end"], ["fade", 0, 2], ["fade", 2, 4], ["fade", 4, "end"]], "lines come with the ones under them");
  const [t, b] = s.objs.map((o) => o.id);
  eq([0, 1, 2, 4].map((n) => [shownAfter(s, n).get(t), shownAfter(s, n).get(b)].map((v) => (v === Infinity ? "all" : v))), [[0, 0], ["all", 0], ["all", 2], ["all", "all"]], "what shows after each step");
  s.objs[1].text = "";
  eq(stepsOf(s).length, 1, "an empty place is no step");
}

// ---- layouts
for (const [id] of LAYOUTS) for (const [to] of LAYOUTS) {
  const s = newSlide(id);
  s.objs.filter((o) => o.k === "text").forEach((o, i) => (o.text = `words ${i}`));
  const before = s.objs.map((o) => o.text).filter(Boolean).sort();
  relayout(s, to, 960);
  eq(s.objs.map((o) => o.text).filter(Boolean).sort(), before, `${id} to ${to}: no words are lost`);
  relayout(s, "blank", 960);
  ok(!s.objs.some(isEmpty), `${id} to ${to} to blank: no empty places`);
}

// ---- outlines
{
  const plain = fromOutline("My Talk\n  by me\n\nFirst\n  one\n    under\n  two\nSecond\n", 960);
  eq(plain.map((s) => [s.layout, ...s.objs.map((o) => o.text)]), [["title", "My Talk", "by me"], ["bullets", "First", "one\n\tunder\ntwo"], ["bullets", "Second", ""]], "by how far in");
  const md = fromOutline("# Talk\n## One\n- a\n  - **b**\n1. c\nplain\n", 720);
  eq(md.map((s) => s.objs.map((o) => o.text)), [["Talk", ""], ["One", "a\n\tb\nc\nplain"]], "Markdown");
  eq(fromOutline("\n \n", 960), [], "nothing");
  eq(titleOf(plain[1]), "First", "its title");
}

// ---- undoing, and files
{
  const d = new Deck();
  d.checkpoint("type", 1000);
  d.slides[0].objs[0].text = "a";
  d.checkpoint("type", 1500);
  d.slides[0].objs[0].text = "ab";
  d.checkpoint(null, 1600);
  d.slides.push(newSlide());
  d.undo();
  eq([d.slides.length, d.slides[0].objs[0].text], [1, "ab"], "one change undone");
  d.undo();
  eq([d.slides[0].objs[0].text, d.undo()], ["", false], "typing undone as one");
  d.undo(false);
  d.undo(false);
  eq([d.slides.length, d.slides[0].objs[0].text], [2, "ab"], "all done again");
  d.pictures = { p1: "data:image/png;base64,AA==", p2: "data:image/png;base64,AA==", p3: "https://example.com/x.png" };
  d.slides[1].objs.push({ id: "x", k: "image", pic: "p1", x: 1, y: 2, w: 3, h: 4 }, { id: "y", k: "image", pic: "p3", x: 1, y: 2, w: 3, h: 4 });
  const file = JSON.parse(JSON.stringify(d.toJson())), back = Deck.fromJson(clone(file));
  eq(back.state(), d.state(), "written and read back");
  eq(Object.keys(back.pictures), ["p1"], "only pictures that are used, and in the file");
  for (const bad of [null, {}, { retroui: "draft" }, { retroui: "slides", slides: [] }, { retroui: "slides", slides: [{}] }]) {
    let said = "";
    try {
      Deck.fromJson(bad);
    } catch (e) {
      said = e.message;
    }
    ok(/presentation/.test(said), `not a presentation: ${JSON.stringify(bad)}`);
  }
  const [o] = d.slides[0].objs, mid = o.x + o.w / 2;
  d.resize("classic");
  ok(Math.abs(o.x + o.w / 2 - mid * 0.75) < 1e-9 && d.W === 720, "the other shape of slide");
}
eq(Deck.fromJson(JSON.parse(JSON.stringify(example().toJson()))).slides.length, 6, "the example");

// ---- the rest
eq(snapTo([428, 100, 100, 50], [], 960, 5), { dx: 2, dy: 0, guides: [["x", 480]] }, "drawn to the middle");
eq(snapTo([300, 203, 100, 50], [[10, 200, 60, 90]], 960, 5), { dx: 0, dy: -3, guides: [["y", 200]] }, "in line with another");
for (const d of DESIGNS) ok(["bg", "tx", "ti", 1, 2, 3, 4, 5, 6].every((k) => /^#[0-9a-f]{6}$/.test(colorOf("@" + k, d))), `${d.name} has all its colours`);

console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
