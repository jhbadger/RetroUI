#!/usr/bin/env node
// Checks what Rulebook Shelf asks the Internet Archive, without a browser or a network.
//
//     node pwa/tools/check_rulebooks.mjs [--live]
//
// With --live it also asks the Archive itself how much each category holds.
import { LANGUAGES, magazinesOf, question, search } from "../js/apps/magazines-core.js";
import { CATEGORIES, LONGEST, RULEBOOKS, languages, tidy } from "../js/apps/rulebooks-shelf.js";

let passed = 0, failed = 0;
const ok = (v, what) => (v ? passed++ : (failed++, console.log("FAIL:", what)));
const eq = (got, want, what) => ok(JSON.stringify(got) === JSON.stringify(want), `${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`);

const tongues = languages(LANGUAGES), longest = tongues.map((t) => t[1]).sort((a, b) => b.length - a.length)[0];
ok(new Set(CATEGORIES.map((c) => c.id)).size === CATEGORIES.length, "each category has a name of its own");
for (const c of CATEGORIES) {
  const q = question({ category: c.id, words: "advanced dungeon masters guide", from: 1980, to: 1989, language: longest }, RULEBOOKS);
  ok(q.length <= LONGEST, `${c.name} asks too much at once: ${q.length} letters`);
  let depth = 0, least = 0;
  for (const x of q.replace(/"[^"]*"/g, "")) least = Math.min(least, (depth += x === "(" ? 1 : x === ")" ? -1 : 0));
  ok(depth === 0 && least === 0 && q.split('"').length % 2 === 1, `${c.name}: brackets and quotation marks match`);
  ok(!/\|| OR OR |\( *OR|OR *\)|""/.test(q), `${c.name}: nothing is empty`);
}
ok(question({}, RULEBOOKS).includes("lewd") && !question({ adult: true }, RULEBOOKS).includes("lewd"), "for adults");
ok(question({}, RULEBOOKS).includes("magazine_rack"), "magazines are left out");
ok(tongues.length === 13 && tongues.every((t, i) => !i || t[1]), "languages");
eq(magazinesOf(["rpg_swedish", "folkscanomy_games", "opensource"], RULEBOOKS), ["rpg_swedish"], "collections");
eq(["Tsr 09022b S 1 Tomb Of Horrors (green Cover)", "Ad& D 2nd Dungeon Masters Guide ( Tsr 2100)", "Tsr 09115 B 7 D& D Adventure ( 02 03) Rahasia ( OCR)", "Mutant - Regler HQJonasRC", "Cyberpunk Red", "TSR 9577 Greyhawk: The Adventure Begins", "Tsr 1001"].map(tidy),
  ["S 1 Tomb Of Horrors (green Cover)", "AD&D 2nd Dungeon Masters Guide", "B 7 D&D Adventure (02 03) Rahasia", "Mutant - Regler", "Cyberpunk Red", "Greyhawk: The Adventure Begins", "Tsr 1001"], "titles made tidy");

if (process.argv.includes("--live")) {
  await Promise.all(CATEGORIES.map(async (c) => {
    try {
      const got = await search({ category: c.id }, 1, undefined, RULEBOOKS);
      ok(got.items.length >= 15, `${c.name} is thin`);
      console.log(`${c.name}: ${got.found} books (${got.items.slice(0, 4).map((t) => t.title).join(", ")})`);
    } catch (e) {
      ok(false, `${c.name}: ${e.message}`);
    }
  }));
}
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
