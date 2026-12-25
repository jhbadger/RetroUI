// The JavaScript side of check_blobber.py: plays what it is told to and writes
// down everything that happens.
//   node check_blobber.mjs work-folder out-folder game what seed steps now
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { engine } from "../js/apps/grognard/py.js";
import { modules } from "../js/apps/blobber/engine.js";
import { games } from "../js/apps/blobber/index.js";
import { crc32, shell } from "../js/apps/blobber/shell.js";

const [work, out, id, what, seed, steps, now] = process.argv.slice(2);
const files = new Map(), lines = [], clock = performance.now.bind(performance), began = clock();
let looks = 0;
performance.now = () => 2 * looks++; // (as check_blobber.py's)
let writes = 0, folders = 0;
const disk = {
  get: (path) => files.get(path)?.[0] ?? null,
  put: (path, text) => files.set(path, [text, ++writes]),
  rename: (a, b) => (files.set(b, files.get(a)), files.delete(a)),
  stamp: (path) => files.get(path)[1],
};
const parts = {};
for (const m of games.find((g) => g.id === id).parts) parts[m] = (await import(`../js/apps/blobber/games/${m}.js`)).default;
for (const m of ["util", "scenarios"]) parts[m] = (await import(pathToFileURL(`${work}/${m}.mjs`))).default;
const tell = (s) => (lines.push(s), null), stop = (what, e) => (process.env.WHY && console.error("js", what, e.stack), null);
const $req = engine({ ...modules, ...parts, shell: shell(disk, () => +now) });
const random = $req("random"), numbers = random.Random(1).constructor.prototype;
numbers.seed = function (n) { // (only the tests ask for this)
  const { mt, at } = random.Random(n);
  Object.assign(this, { mt, at });
  return null;
};
try {
  const trace = $req("util"), gd = $req(id);
  trace.NOTE.set("fresh", () => `test${++folders}/`);
  trace.NOTE.set("clear", () => (files.clear(), null));
  if (what === "things") trace.things(gd, tell, crc32);
  else if (what === "places") trace.places(gd, tell, crc32, stop);
  else if (what === "play") trace.play(gd, +seed, +steps, tell, crc32, stop);
  else trace.stories(gd, $req("scenarios").for_game(id), tell, crc32, stop);
} catch (e) {
  lines.push("STOPPED " + e.stack);
}
lines.push(`ms ${Math.round(clock() - began)}`);
writeFileSync(`${out}/js.txt`, lines.join("\n") + "\n");
