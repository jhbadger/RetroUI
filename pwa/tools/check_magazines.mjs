#!/usr/bin/env node
// Checks what Magazine Rack asks the Internet Archive, and what it makes of the answers,
// without a browser or a network.
//
//     node pwa/tools/check_magazines.mjs [--live]
//
// With --live it also asks the Archive itself how much each category holds.
import { CATEGORIES, PAGE, dateText, describe, megabytes, magazinesOf, pagesFrom, picture, plain, question, remember, search, searchAddress, spreads } from "../js/apps/magazines-core.js";

let passed = 0, failed = 0;
const ok = (v, what) => (v ? passed++ : (failed++, console.log("FAIL:", what)));
const eq = (got, want, what) => ok(JSON.stringify(got) === JSON.stringify(want), `${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`);

// ---- questions
eq([`byte 1985`, `"popular mechanics" boats`, `c:\\x (y) [z]* AND`, `rock-n-roll`, `  `, `""`, `l’Uomo Ελλάδα`].map(plain), ["byte 1985", `"popular mechanics" boats`, `"c x" y z and`, `"rock n roll"`, "", "", "l’Uomo Ελλάδα"], "words made plain");
ok(CATEGORIES.every((c) => { const q = question({ category: c.id }); return q.split("(").length === q.split(")").length && q.split('"').length % 2 === 1; }), "brackets and quotation marks match");
eq(question({ category: "art", titles: true, adult: true }), "mediatype:collection AND collection:(artmagazines OR photographymagazines)", "a category");
eq(question({ category: "nowhere", adult: true }), "mediatype:texts AND collection:(magazine_rack) AND NOT access-restricted-item:true AND (format:(processed OR pdf))", "no such category");
ok(question({ from: 1980, to: 1989 }).includes("date:[1980-01-01 TO 1989-12-31]"), "a decade");
ok(!question({ titles: true, from: 1980, language: "eng" }).includes("date:["), "whole magazines have no date");
ok(question({ sort: "date asc" }).includes("NOT date:[* TO 1649-12-31]"), "impossible years are left out");
ok(question({}).includes("barely legal") && !question({ adult: true }).includes("barely legal"), "for adults");
ok(question({ magazine: "byte-magazine", category: "music" }).includes("collection:byte-magazine") && !question({ magazine: "byte-magazine", category: "music" }).includes("musicmagazines"), "one magazine");
const sortOf = (w) => new URL(searchAddress(w)).searchParams.get("sort[]");
eq([sortOf({}), sortOf({ words: "byte" }), sortOf({ magazine: "x" }), sortOf({ words: "byte", sort: "date asc" })], ["downloads desc", null, "date asc", "date asc"], "orders");

// ---- answers
eq(["1984-06-01T00:00:00Z", "1984-01-01T00:00:00Z", "1984", "1913-12-20", "1985-11", "", undefined, ["1990-02-01"], "1990-00-00"].map(dateText), ["June 1984", "1984", "1984", "20 December 1913", "November 1985", "", "", "February 1990", "1990"], "dates");
eq(magazinesOf(["byte-magazine", "computermagazines", "magazine_rack", "fav-somebody", "magazine_packs", "pulpmagazine_inbox"]), ["byte-magazine"], "which magazine it is");
const file = (name, size) => ({ name, size });
const run = describe({ server: "ia1", workable_servers: ["ia2", "ia1"], dir: "/1/items/run", metadata: { identifier: "run", title: "A Run", subject: "a; b;", language: ["eng", "fre"] }, files: [file("No_10_jp2.zip"), file("No_2_jp2.zip"), file("No_2.pdf", "10"), file("No_2_text.pdf", "12"), file("No_2_daisy.zip"), file("more/No_3_jp2.tar")] });
eq(run.parts.map((p) => [p.name, p.title, p.pdf]), [["more/No_3", "more / No 3", null], ["No_2", "No 2", "No_2.pdf"], ["No_10", "No 10", null]], "issues in one item");
eq([run.servers, run.subjects, run.language, run.dark, describe({}).dark, describe({}).parts], [["ia1", "ia2"], ["a", "b"], "eng, fre", false, true, []], "an item");
const only = describe({ metadata: { identifier: "x" }, files: [{ name: "WoD/Mage scan.pdf", source: "original", size: "19000000" }, { name: "WoD/Wraith.pdf", source: "original" }, { name: "WoD/Wraith_jp2.zip" }, { name: "Lent.pdf", source: "original", private: "true" }, { name: "Wraith_text.pdf", source: "derivative" }] });
eq(only.parts.map((p) => [p.name, p.pdf, !!p.drawn]), [["WoD/Mage scan", "WoD/Mage scan.pdf", true], ["WoD/Wraith", "WoD/Wraith.pdf", false]], "PDFs without pictures of their pages");
eq([megabytes(19721253), megabytes(1234567890), megabytes(1000)], ["20 MB", "1,235 MB", ""], "sizes");
const pg = (width, height, uri = "https://ia1/x?f=1") => ({ width, height, uri });
const got = pagesFrom({ data: { brOptions: { pageProgression: "rl", data: [[pg(800, 1000)], [pg("810", "1000"), pg(800, 1000)]] } } });
eq([got.rtl, got.pages.length, got.pages[1].w, pagesFrom({}).pages], [true, 3, 810, []], "pages");
eq([picture({ w: 2400, h: 3000, uri: "u?a=1" }, 600), picture({ w: 2400, h: 3000, uri: "u" }, 2000), picture({ w: 1000, h: 1400, uri: "u?" }, 90)], ["u?a=1&scale=4&rotate=0", "u?scale=1&rotate=0", "u?&scale=8&rotate=0"], "how sharp a picture");
const P = { w: 10, h: 14 }, W = { w: 20, h: 14 };
eq([spreads([P, P, P, P], true), spreads([P, P, P], false), spreads([P, W, P, P, P], true), spreads([], true)], [[[0], [1, 2], [3]], [[0], [1], [2]], [[0], [1], [2, 3], [4]], []], "pages that lie open together");
eq(remember([{ id: "a" }, { id: "b", part: "1" }, { id: "b", part: "2" }], { id: "b", part: "2", page: 4 }, 2), [{ id: "b", part: "2", page: 4 }, { id: "a" }], "what is remembered");

if (process.argv.includes("--live")) {
  await Promise.all(CATEGORIES.map(async (c) => {
    try {
      const [issues, titles] = await Promise.all([search({ category: c.id }), search({ category: c.id, titles: true })]);
      ok(issues.items.length === PAGE, `${c.name} is thin`);
      console.log(`${c.name}: ${issues.found} issues, ${titles.found} magazines (${titles.items.slice(0, 4).map((t) => t.title).join(", ")})`);
    } catch (e) {
      ok(false, `${c.name}: ${e.message}`);
    }
  }));
}
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
