// The JavaScript side of check_grognard.py: plays what it is told to and
// writes down everything that happens.
//   node check_grognard.mjs trace.mjs out-folder what seed game...
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { crc32 } from "node:zlib";
import { engine, module } from "../js/apps/grognard/py.js";
import { modules } from "../js/apps/grognard/engine.js";

const [trace, out, what, seed, ...games] = process.argv.slice(2);
modules.trace = (await import(pathToFileURL(trace))).default;
const digest = (buf) => crc32(buf);
for (const id of games) {
  const files = new Map();
  const disk = { get: (p) => files.get(p) ?? null, put: (p, t) => files.set(p, t), rename: (a, b) => (files.set(b, files.get(a)), files.delete(a)) };
  const $req = engine(modules, disk), M = module(id), lines = [], tell = (s) => (lines.push(s), null);
  const start = performance.now();
  try {
    (await import(`../js/apps/grognard/games/${id}.js`)).default($req, M);
    const t = $req("trace");
    if (what === "play") t.play(M, +seed, 1, tell);
    else if (what === "screens") t.screens(M, +seed, 160, "save.json", tell, digest);
    else if (what === "paint") t.paint(M, tell, digest);
    else t.sounds(M, tell);
  } catch (e) {
    lines.push("STOPPED " + e.stack);
  }
  lines.push(`ms ${Math.round(performance.now() - start)}`);
  writeFileSync(`${out}/${id}.js.txt`, lines.join("\n") + "\n");
}
