// The JavaScript side of check_tilerpg.py: plays what it is told to and writes
// down everything that happens.
//   node check_tilerpg.mjs work-folder out-folder game what seed steps visits
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { crc32 } from "node:zlib";
import { $D, engine, fromText, toText } from "../js/apps/grognard/py.js";
import { modules } from "../js/apps/tilerpg/engine.js";
import { hooks, textwrap, tilerpg } from "../js/apps/tilerpg/shell.js";

const [work, out, id, what, seed, steps, visits] = process.argv.slice(2);
const start = await import(what === "tested" ? pathToFileURL(`${work}/${id}.mjs`) : `../js/apps/tilerpg/games/${id}.js`);
const trace = await import(pathToFileURL(`${work}/trace.mjs`));
let saved = null;
class Quiet {
  muted = false;
  music_off = false;
  tune = null;
  begin = () => null;
  tick = () => null;
  play = () => null;
  stop_music = () => null;
}
class Voice {
  cmd = "voice";
  off = false;
  ready = () => !this.off;
  stop = () => null;
  speak = () => null;
}
const lines = [], tell = (s) => (lines.push(s), null), digest = (s) => crc32(s), began = performance.now();
const stop = (what, e) => (process.env.WHY && console.error("js", what, e.stack), null);
const $req = engine({ ...modules, textwrap, tilerpg, trace: trace.default, [id]: start.default, shell: hooks({
  Sound: () => new Quiet(), Voice: () => new Voice(), pads: () => [], load: () => (saved ? fromText(saved) : new $D()), store: (data) => ((saved = toText(data)), null), forget: () => ((saved = null), null),
}) });
// numbers nobody could foresee, foreseen
const random = $req("random"), { Random } = random;
let asked = 0;
random.Random = (n) => Random(n ?? 5000 + ++asked);
let shell = { now: 0 };
if (what === "play") $req("time").time = $req("time").monotonic = () => 1000 + shell.now / 1000;
try {
  const game = $req(id), t = $req("trace");
  if (what === "tested") {
    const all = game.Game.$made.prototype, { say } = all;
    all.say = function (text, tag = null) {
      lines.push(`${tag ?? "None"}: ${text}`);
      return say.call(this, text, tag);
    };
    random.seed(1);
    game.selftest();
  } else if (what === "play") t.play(game, +seed, +steps, +visits, tell, digest, stop, (s) => ((shell = s), null));
  else {
    t.tiles(game, tell, digest);
    const { Sound, render_tune } = $req("sound"), maker = Sound(), made = [];
    maker.write = (name, buf) => made.push([name, buf]);
    maker.synthesize_music = () => null;
    random.seed(+seed);
    maker.synthesize();
    for (const [name, tune] of game.MUSIC.items()) made.push([name, render_tune(tune)]);
    for (const [name, buf] of made) lines.push(`${name} ${buf.length} ${buf.filter((_, i) => i % 997 === 0).map((v) => (Math.abs(v) + 1e-9).toFixed(5)).join(" ")}`);
  }
} catch (e) {
  lines.push("STOPPED " + e.stack);
}
lines.push(`ms ${Math.round(performance.now() - began)}`);
writeFileSync(`${out}/js.txt`, lines.join("\n") + "\n");
