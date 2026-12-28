#!/usr/bin/env node
// Checks the browser's Smalltalk without a browser: mini-smalltalk's own tests, given to it the way
// the desktop's windows give it things, and then what is only here (stopping, asking, files, colours).
//
//     node pwa/tools/check_smalltalk.mjs [folder] [name...]     (folder: mini-smalltalk's; names: some packages only)
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";
import { HOME, makeSystem } from "../js/apps/smalltalk/system.js";
import { cellAt, cells, highlight, notebookHTML, withResult } from "../js/apps/smalltalk/highlight.js";

const here = (p) => fileURLToPath(new URL(p, import.meta.url)), args = process.argv.slice(2);
const source = args[0] && existsSync(`${args[0]}/test_lib.txt`) ? args.shift() : `${homedir()}/lib/src/mini-smalltalk`;
const zip = new Uint8Array(readFileSync(here("../js/apps/smalltalk/system.zip"))), wasm = readFileSync(here("../js/apps/smalltalk/st.wasm"));
let passed = 0, failed = 0;
const ok = (v, what) => (v ? passed++ : (failed++, console.log("FAIL:", what)));
const eq = (got, want, what) => ok(JSON.stringify(got) === JSON.stringify(want), `${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`);
const start = async (more = {}) => {
  const told = [], s = await makeSystem({ zip, wasm, post: (m) => told.push(m), ...more });
  s.told = told;
  s.print = async (src, extra) => {
    const r = await s.ask({ request: "eval", src, want: "print", ...extra });
    return r.error ? `ERROR: ${r.error}` : r.text;
  };
  return s;
};
const quote = (s) => `'${s.replaceAll("'", "''")}'`;

// ---- its own tests: a line each, "expression ==> what it prints"
async function own(s, text, name) {
  let n = 0, bad = 0;
  const from = performance.now();
  for (let line of text.split("\n")) {
    line = line.replace(/\r$/, "");
    if (!line || line.startsWith("# ")) continue;
    let src, want;
    if (line.startsWith("@consult ")) [src, want] = [`Prolog consultFile: '${line.slice(9).replace(/^packages/, "/st/packages")}'`, "true"];
    else {
      const i = line.lastIndexOf(" ==> ");
      [src, want] = [line.slice(0, i), line.slice(i + 5)];
      if (src.startsWith("?- ")) [src, want] = [`Prolog answerLine: ${quote(src.slice(3))}`, quote(want)];
    }
    if (src.startsWith("(Notebook open:")) want = "true"; // (there, it has no windows)
    const got = await s.print(src);
    n++;
    if (got !== want) {
      bad++;
      ok(false, `${name}: ${src} => ${got}, not ${want}`);
    } else passed++;
  }
  console.log(`${name}: ${n - bad} of ${n}, ${((performance.now() - from) / 1000).toFixed(1)} s`);
}
const s = await start(), t0 = performance.now();
eq([s.notice, s.wrong, s.from], ["", "", ""], "starting");
if (existsSync(`${source}/test_lib.txt`) && !args.length) await own(s, readFileSync(`${source}/test_lib.txt`, "utf8"), "library");
else if (!args.length) console.log(`(no test_lib.txt in ${source}: the library's own tests are left out)`);
const packages = (await s.ask({ request: "send", to: "Smalltalk", selector: "availablePackages", list: true })).list;
ok(packages.length >= 14, "packages");
for (const p of packages) if (!args.length || args.includes(p)) {
  // Bio and Prolog know of each other, and their tests are written for a system with both
  for (const q of p === "Bio" ? ["Prolog", p] : [p]) eq(await s.print(`Smalltalk loadPackage: '${q}'`), "true", `loading ${q}`);
  s.FS.chdir("/st");
  await own(s, s.FS.readFile(`/st/packages/${p}/tests/tests.txt`, { encoding: "utf8" }), p);
  s.FS.chdir(HOME);
}
if (existsSync(`${source}/test_tutorials.txt`) && !args.length) await own(s, readFileSync(`${source}/test_tutorials.txt`, "utf8"), "tutorials");
console.log(`(its own tests: ${Math.round((performance.now() - t0) / 1000)} s)`);

if (!args.length) {
  // ---- errors, stopping, asking
  const a = await start(), wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let r = await a.ask({ request: "eval", src: "3 / 0", want: "print" });
  eq([r.error, r.shown, r.walkback.includes("DoIt"), r.walkback.includes("BrowserJob")], ["division by zero", false, true, false], "an error");
  ok((await a.ask({ request: "eval", src: "3 + + 4 )" })).error, "a syntax error");
  const forever = a.ask({ request: "eval", src: "Count := 0. [true] whileTrue: [Count := Count + 1]" }), next = a.ask({ request: "eval", src: "7", want: "print" });
  await wait(80);
  ok(a.busy, "it is busy");
  a.stop();
  eq([(await forever).error, (await forever).stopped, (await next).stopped], ["Interrupted", true, true], "stopping");
  eq(await a.print("Count > 100"), "true", "after stopping");
  const slept = a.ask({ request: "eval", src: "(Delay forSeconds: 100) wait" });
  await wait(30);
  a.stop();
  ok((await slept).stopped, "stopping one that sleeps");
  await a.print("Ticks := 0. [[true] whileTrue: [Ticks := Ticks + 1. (Delay forMilliseconds: 5) wait]] fork. 1");
  await wait(120);
  const ticks = +(await a.print("Ticks"));
  ok(ticks > 5, `a process beside it: ${ticks}`);
  a.stop();
  await wait(20);
  const then = await a.print("Ticks");
  await wait(40);
  eq(await a.print("Ticks"), then, "stopping that process");
  const asked = a.ask({ request: "eval", src: "Smalltalk promptFor: 'Name' default: 'Ada'", want: "print" });
  await wait(20);
  const q = a.told.findLast((m) => m.event === "ask");
  eq([q?.a, q?.b], ["Name", "Ada"], "asking");
  a.answer(q.n, "Grace");
  eq((await asked).text, "'Grace'", "the answer");
  const again = a.ask({ request: "eval", src: "Smalltalk promptFor: 'Name'", want: "print" });
  await wait(20);
  a.answer(a.told.findLast((m) => m.event === "ask").n, null);
  eq((await again).text, "nil", "no answer");
  eq(await a.print("Semaphore new wait"), "ERROR: deadlock: every process is waiting", "a deadlock");
  // ---- what it says to the page
  await a.print("Transcript show: 'γεια'; cr. 3 inspect. Smalltalk openTool: 'Object' title: 'T' contents: 'c'");
  eq(a.told.filter((m) => m.transcript).map((m) => m.transcript).join(""), "γεια\n", "the Transcript");
  const insp = a.told.findLast((m) => m.event === "inspect");
  eq([a.call("web_class_name", insp.n), a.call("web_fields", insp.n)], ["SmallInteger", ["self"]], "inspecting a number");
  const h = (await a.ask({ request: "eval", src: "3 @ 'x'", want: "inspect" })).handle;
  eq([a.call("web_fields", h), (await a.ask({ request: "print", handle: a.call("web_field", h, 2) })).text], [["self", "x", "y"], "'x'"], "inspecting a Point");
  eq(await a.print("x + 1", { receiver: h }), "4", "evaluating in an object");
  // ---- the browser's questions
  ok(a.call("web_categories").includes("System-Browser Desktop") && a.call("web_classes", "Collections-Text").includes("String") && a.call("web_classes", "").length > 80, "categories and classes");
  ok(a.call("web_definition", "Point").includes("#Point") && a.call("web_find", "printOn:", 0).includes("Point>>printOn:") && a.call("web_find", "printOn:", 1).length > 5, "definition, implementors, senders");
  await a.print("Object subclass: #Checked instanceVariableNames: 'n' classVariableNames: '' category: 'Checks'");
  eq(a.call("web_accept", "Checked", 0, "p", "twice: x\n\t^x * 2"), "=twice:", "accepting a method");
  ok(a.call("web_accept", "Checked", 0, "p", "twice: x ^^(").startsWith("!"), "a method that is wrong");
  eq([await a.print("Checked new twice: 21"), a.call("web_protocols", "Checked", 0), a.call("web_selectors", "Checked", 0, "p"), a.call("web_protocol_of", "Checked", 0, "twice:")], ["42", ["p"], ["twice:"], "p"], "the method");
  ok(a.call("web_file_out", "Checked").includes("!Checked methodsFor: 'p'!"), "filing out");
  await a.ask({ request: "call", name: "web_collect" });
  const changes = a.told.findLast((m) => m.op === "write" && m.args[0] === `${HOME}/changes.st`);
  ok(changes && new TextDecoder().decode(changes.args[1]).includes("twice: x"), "the changes file reaches the disk");
  // ---- files
  a.bring([{ path: "/Documents/there.txt", size: 5, time: 1e12, data: new TextEncoder().encode("hello") }, { path: "/Documents/big.bin", size: 9e6, time: 1e12 }]);
  eq(await a.print("(FileStream contentsOf: '/Documents/there.txt'), ' ', (Directory on: '/Documents') fileNames size printString"), "'hello 2'", "reading a file");
  eq(await a.print("(Directory on: '/Documents') sizeOf: 'big.bin'"), "9000000", "the size of a file that is not here yet");
  await a.print("FileStream contentsOf: '/Documents/big.bin'");
  eq(a.told.findLast((m) => m.need)?.need, "/Documents/big.bin", "asking for it");
  await a.print("| f | f := FileStream newFileNamed: 'out.txt'. f nextPutAll: 'one'. f close");
  const wrote = a.told.findLast((m) => m.op === "write");
  eq([wrote.args[0], new TextDecoder().decode(wrote.args[1])], [`${HOME}/out.txt`, "one"], "writing a file");
  // ---- begun again: the changes, then an image
  const disk = [`${HOME}/changes.st`].map((path) => ({ path, size: 1, time: Date.now(), data: a.FS.readFile(path) }));
  const b = await start({ disk });
  eq([b.wrong, await b.print("Checked new twice: 4")], ["", "8"], "the changes, read again");
  eq(await b.print("Kept := 'kept'. Smalltalk snapshot"), "true", "saving an image");
  const image = { path: `${HOME}/st.image`, size: 1, time: Date.now(), data: b.told.findLast((m) => m.op === "write" && m.args[0].endsWith("st.image")).args[1] };
  ok(b.told.some((m) => m.op === "trash" && m.args[0].endsWith("changes.st")) && !b.told.some((m) => m.args?.[0].endsWith(".tmp")), "the changes file is set aside");
  const c = await start({ disk: [image] });
  eq([c.notice, c.from, await c.print("Kept, (Checked new twice: 4) printString")], ["", image.path, "'kept8'"], "starting from the image");
  const d = await start({ disk: [{ ...image, time: 1e12 }] }), e = await start({ disk: [{ ...image, time: 1e12 }], oldImage: true });
  eq([d.old, d.from, e.old, e.from], [true, "", false, image.path], "an image older than the Smalltalk");
  ok((await start({ disk: [{ ...image, data: image.data.slice(0, 3000) }] })).failed, "a damaged image");
  // ---- colours and notebooks
  const plain = (html) => html.replace(/<[^>]*>/g, "").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
  let n = 0;
  for (const name of a.call("web_classes", "")) for (const sel of a.call("web_selectors", name, 0, "")) {
    const src = a.call("web_source", name, 0, sel);
    n++;
    if (plain(highlight(src, true)) !== src || plain(highlight(src)) !== src) ok(false, `colouring ${name}>>${sel}`);
  }
  ok(n > 1500, `${n} methods coloured`);
  const note = "# T\n\n```smalltalk\n3 + 4\n```\n\ntext\n```python\nx\n```\n```\n5";
  eq([plain(notebookHTML(note)) === note, cells(note).map((x) => [x.kind, x.closed]), cellAt(cells(note), 20, note.length), cellAt(cells(note), note.length, note.length)], [true, [["code", true], ["other", true], ["code", false]], 0, 2], "cells");
  const put = (t, i, v) => { const [f, to, x] = withResult(t, cells(t), i, v); return t.slice(0, f) + x + t.slice(to); };
  eq([put(put("```\n1\n```\nend", 0, "a"), 0, "b"), put("```\n1", 0, "a")], ["```\n1\n```\n```result\nb\n```\nend", "```\n1\n```\n```result\na\n```"], "results");
}
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
