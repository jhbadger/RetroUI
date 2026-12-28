#!/usr/bin/env node
// Checks what Radio Theatre asks the Internet Archive, how it reads the names of the files
// there, and its shelf, without a browser or a network.
//
//     node pwa/tools/check_radio.mjs [--live]
//
// With --live it also asks the Archive itself what each kind holds (behind a proxy, set
// NODE_USE_ENV_PROXY=1).
import { CATEGORIES, COUNTRIES, PAGE, clock, dateIn, dateText, describe, onShelf, pick, question, search, seconds, soundOf, spans } from "../js/apps/radio-core.js";
import { SHELF } from "../js/apps/radio-shelf.js";

let passed = 0, failed = 0;
const ok = (v, what) => (v ? passed++ : (failed++, console.log("FAIL:", what)));
const eq = (got, want, what) => ok(JSON.stringify(got) === JSON.stringify(want), `${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`);

// ---- dates in names
for (const [name, date] of [["Dragnet_49-06-10_ep002_Homicide", "1949-06-10"], ["XMinusOne55-04-24001NoContact", "1955-04-24"], ["Jb1932-05-12Jacks1stPayingMcJob", "1932-05-12"], ["Suspense 420617 001 The Burning Court", "1942-06-17"], ["391106", "1939-11-06"],
  ["lurgi strikes britain 09.11.1954", "1954-09-11"], ["06/10/49, episode 2", "1949-06-10"], ["LightsOut-1936-08-5MoneyMoneyMoney", "1936-08-05"], ["AHTER_1945-04-xx_First_service", "1945-04"], ["Frank_Race_49-xx-xx_ep01", "1949"], ["MagicIsland_36xxxx__001_Jerry", "1936"],
  ["StandByforCrime53-xx-xx01TheCommunist", "1953"], ["Weird_Circle_4x-xx-xx_ep01", ""], ["The Clissold Saga 1", undefined], ["49-13-45 nothing", undefined], ["Christmas 1941", "1941"], ["Episode 12345678", undefined]]) eq(dateIn(name)?.date, date, name);
eq(["1949-06-10", "1945-04", "1936", ""].map(dateText), ["10 Jun 1949", "Apr 1945", "1936", ""], "dates in words");
eq([seconds("1783.69"), seconds("29:42"), seconds("1:02:05"), seconds(undefined), clock(3725), clock(59.9), clock(-3)], [1783.69, 1782, 3725, 0, "1:02:05", "0:59", "0:00"], "times");

// ---- broadcasts in an item
const item = (title, files, series) => describe({ metadata: { identifier: "an-item", title }, files: files.map((f) => (typeof f === "string" ? { name: f, source: "original" } : f)) }, series);
const titles = (...a) => item(...a).episodes.map((e) => e.title);
eq(titles("Dragnet - Single Episodes", ["Dragnet_49-06-17_003_Production_3_aka_The_Werewolf.mp3", "Dragnet_49-06-10_ep002_Homicide.mp3"]), ["Homicide", "Production 3 aka The Werewolf"], "names, by date");
eq(titles("X", ["XMinusOne55-04-24001NoContact.mp3", "XMinusOne73-01-27xxxTheIronChancellor.mp3"], "X Minus One"), ["No Contact", "The Iron Chancellor"], "names run together");
eq(titles("The Navy Lark : Collection #1", ["Navy Lark - s01e02 - Operation Fag End.mp3"]), ["s01e02 - Operation Fag End"], "a series and an episode");
eq(titles("Easy Aces", ["EasyAces_002_JaneBuysJohnnyTwoSuits.mp3"]), ["Jane Buys Johnny Two Suits"], "words made of one");
eq(titles("Fibber McGee and Molly", ["FMM 1931-06-01 (xx) McGee's Closet.mp3"]), ["McGee's Closet"], "McGee stays whole");
eq(titles("The Falcon", ["Falcon 510422 330 TCOT Missing Miss - 7ef373a05e9e18a6.mp3"]), ["TCOT Missing Miss"], "Radio Index's sums");
eq(titles("Jungle Jim", ["junj-1936-10-17_Ep_051.mp3"]), ["Ep 051"], "nothing but a number");
const many = item("A", [{ name: "a.wav", source: "original" }, { name: "a.mp3", source: "derivative", length: "60" }, { name: "a_64kb.mp3", source: "derivative" }, { name: "a.ogg", source: "derivative" }, "history/files/b.mp3", "a.png", "disk 1/c d#.mp3"]);
eq(many.episodes.map((e) => e.file), ["a.mp3", "disk 1/c d#.mp3"], "each once, in a form every browser plays");
eq(soundOf(many.episodes[1]), "https://archive.org/download/an-item/disk%201/c%20d%23.mp3", "an address");
eq(item("A", ["A 1941-01-05 x.mp3", "A 1942-01-05 y.mp3", "A 2009-04-26 z.mp3"]).episodes.map((e) => e.date), ["1941-01-05", "1942-01-05", ""], "the day it was copied is not a date");
eq([describe({}).dark, describe({}).episodes], [true, []], "one that is gone");
const some = item("A", ["39", "41", "42", "43", "44", "45", "46", "50"].map((y) => `A ${y}-03-02 Tale of ${y}.mp3`)).episodes;
eq(spans(some).slice(0, 5), [["Any Year", null, null], ["1930s", 1930, 1939], ["1940s", 1940, 1949], ["1950s", 1950, 1959], ["1939", 1939, 1939]], "years to choose from");
eq([pick(some, { from: 1940, to: 1949 }).length, pick(some, { words: "tale 1950" }).length, pick(some, { from: 1941, to: 1941 }).length, pick(some).length], [6, 1, 1, 8], "a choice of them");

// ---- the shelf
const kinds = CATEGORIES.slice(1).map((c) => c.id);
ok(SHELF.length > 200 && new Set(SHELF.map((s) => s.id)).size === SHELF.length, "the shelf is whole");
for (const s of SHELF) ok(s.name && s.count > 0 && s.kinds.every((k) => kinds.includes(k)) && COUNTRIES.some((c) => c[1] === s.country) && s.from <= s.to && (!s.from || (s.from > 1925 && s.to < 2000)), `${s.name}: ${JSON.stringify(s)}`);
for (const k of kinds) ok(onShelf(SHELF, { category: k }).length >= 10, `few of the kind ${k}`);
const names = (w) => onShelf(SHELF, w).map((s) => s.name);
ok(names({ words: "les miserables" }).includes("Les Misérables") && names({ words: "watson" }).length >= 3, "words on the shelf");
ok(names({ category: "sf", from: 1955, to: 1955 }).includes("X Minus One") && !names({ from: 1962, to: 1980 }).includes("X Minus One"), "years on the shelf");
ok(!names({ from: 1930, to: 1950 }).includes("Lightning Jim"), "no year, so not in any");
eq(names({ words: "journey into space", order: "old" })[0], "Journey into Space: The Red Planet", "the oldest first");
ok(names({ country: "uk" }).every((x) => SHELF.find((s) => s.name === x).country === "uk"), "a country");

// ---- questions
for (const c of CATEGORIES) {
  const q = question({ category: c.id, words: 'an "odd) one', from: 1940, to: 1949 }, SHELF), bare = q.replace(/"[^"]*"/g, "");
  ok(q.split('"').length % 2 === 1 && bare.split("(").length === bare.split(")").length && !/"\w/.test(bare.replace(/ "/g, "")), `brackets and quotation marks match: ${c.id}`);
  ok(!/""/.test(q) && !/"[^" ]*"[^") ]/.test(q), `no marks within marks: ${c.id}`);
}
ok(question({ from: 1940, to: 1949 }).includes("1940s") && !question({ from: 1945, to: 1945 }).includes("1940s"), "a decade by its name");
ok(!question({ from: 2000, to: 2009 }).includes("date:["), "the date of the upload does not count");

if (process.argv.includes("--live")) await Promise.all(CATEGORIES.map(async (c) => {
  try {
    const got = await search({ category: c.id }, 1, undefined, SHELF);
    ok(got.items.length === PAGE, `${c.name} is thin`);
    console.log(`${c.name}: ${got.found} (${got.items.slice(0, 3).map((t) => t.title).join(", ")})`);
  } catch (e) {
    ok(false, `${c.name}: ${e.message}`);
  }
}));
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
