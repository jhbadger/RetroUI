// The Terminal's obc, run by node: for trying and testing the Oberon compiler without a browser.
//     node pwa/tools/oberon.mjs [-c] [-o OUT.js] [-s SEED] [-I FOLDER]... FILE.mod [ARGUMENTS]
// It runs the program, unless -o says where the JavaScript goes.  -s starts Random with that number.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { compile } from "../js/apps/oberon/compile.js";
import { makeOberon } from "../js/apps/oberon/runtime.js";

const args = process.argv.slice(2), dirs = [], options = {};
let out = null, seed;
while (args[0]?.startsWith("-")) {
  const a = args.shift();
  if (a === "-c") options.check = true;
  else if (a === "-o") out = args.shift();
  else if (a === "-s") seed = +args.shift();
  else if (a === "-I") dirs.push(args.shift());
}
const file = args.shift(), attempt = (f, bad = false) => {
  try {
    return f() ?? true;
  } catch {
    return bad;
  }
};
function find(name) {
  for (const d of [path.dirname(file), ".", ...dirs, "Modules"]) {
    const p = path.join(d, name + ".mod");
    if (fs.existsSync(p)) return { file: name + ".mod", source: fs.readFileSync(p, "utf8") };
  }
  return null;
}
let program;
try {
  program = await compile(path.basename(file), fs.readFileSync(file, "utf8"), find, options);
} catch (e) {
  if (!e.line) throw e;
  console.error(`${e.file}:${e.line}:${e.col}: ${e.message}`);
  process.exit(1);
}
if (out) {
  fs.writeFileSync(out, program.js);
  process.exit(0);
}
let input = null;
const host = {
  seed, args, env: process.env, screen: null,
  print: (s) => fs.writeSync(1, s),
  error: (s) => fs.writeSync(2, s),
  async line() {
    input ??= fs.readFileSync(0, "utf8");
    const at = input.indexOf("\n"), s = at < 0 ? input : input.slice(0, at + 1);
    input = input.slice(s.length);
    return s || null;
  },
  tick: () => new Promise((ok) => setImmediate(ok)),
  get cwd() {
    return process.cwd();
  },
  chdir: (p) => attempt(() => process.chdir(p)),
  read: async (p) => attempt(() => new Uint8Array(fs.readFileSync(p)), null),
  write: async (p, d) => attempt(() => fs.writeFileSync(p, d)),
  remove: async (p) => attempt(() => fs.unlinkSync(p)),
  rename: async (a, b) => attempt(() => fs.renameSync(a, b)),
  list: async (p) => attempt(() => [{ name: "..", dir: true }, ...fs.readdirSync(p).map((name) => {
    const s = fs.statSync(path.join(p, name), { throwIfNoEntry: false });
    return { name, dir: !!s?.isDirectory(), size: s?.size ?? 0, time: s?.mtimeMs ?? 0 };
  })], null),
  exec: async (line) => spawnSync(line, { shell: true, stdio: "inherit" }).status ?? 127,
  copy: async () => {}, paste: async () => "",
};
const AsyncFunction = (async () => {}).constructor;
await new AsyncFunction("oberon", program.js)(makeOberon(host));
process.exit(host.status);
