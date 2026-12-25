// The JavaScript side of check_penultimate.py: plays what it is told to and
// writes down everything that happens.
//   node check_penultimate.mjs trace.mjs out-folder what seed
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { crc32 } from "node:zlib";
import { $D, engine, fromText, toText } from "../js/apps/grognard/py.js";
import { hooks } from "../js/apps/penultimate/shell.js";
import { avg } from "../js/apps/penultimate/tiles.js";

const [trace, out, what, seed] = process.argv.slice(2), { modules } = await import(pathToFileURL(trace));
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
const lines = [], tell = (s) => (lines.push(s), null), digest = (s) => crc32(s), start = performance.now();
const $req = engine({ ...modules, shell: ($req, $M) => Object.assign($M, hooks({
  touch: false, Sound: () => new Quiet(), pads: () => [], load: () => (saved ? fromText(saved) : new $D()), store: (data) => (saved = toText(data)),
})) });
try {
  const game = $req("penultimate"), t = $req("trace");
  if (what === "worlds") t.worlds(game, +seed, tell, digest);
  else if (what === "play") t.play(game, +seed, 360, tell, digest, new $D(Object.entries(avg)));
  else {
    const maker = game.SoundMaker(), made = [];
    maker.write = (name, buf) => made.push([name, buf]);
    maker.synthesize_music = () => null;
    $req("random").seed(+seed);
    maker.synthesize();
    for (const [name, tune] of game.MUSIC.items()) made.push([name, game.render_tune(tune)]);
    for (const [name, buf] of made) lines.push(`${name} ${buf.length} ${buf.filter((_, i) => i % 97 === 0).map((v) => (Math.abs(v) + 1e-9).toFixed(5)).join(" ")}`);
  }
} catch (e) {
  lines.push("STOPPED " + e.stack);
}
lines.push(`ms ${Math.round(performance.now() - start)}`);
writeFileSync(`${out}/js.txt`, lines.join("\n") + "\n");
