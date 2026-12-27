// The Terminal's obc command: Oberon programs to JavaScript ones, and Oberon's own modules and samples.
import * as fs from "../../fs.js";
import { unzip } from "../../zip.js";
import { compile } from "./compile.js";

export const USAGE = `obc [-c] [-o out.js] [-I folder] file.mod [file.mod...]
    makes file.js, a JavaScript program, from an Oberon one.  Run it with
        file.js words...     or  ./file words...
    -c   the program checks that what it reads and writes in an ARRAY is there (slower)
    -o   what to call the JavaScript
    -I   where else to look for modules it imports
run file.mod words...
    does both at once, and keeps no JavaScript
obc -x [folder]
    puts the samples, and the source of the modules, in Oberon in Documents
`;

// ../../../tools/port_oberon.py makes oberon.zip, from the original obc's own files
let zip = null;
const bundle = () => (zip ??= fetch(new URL("./oberon.zip", import.meta.url)).then(async (r) => {
  if (!r.ok) throw new Error("the modules that come with obc could not be fetched");
  return unzip(new Uint8Array(await r.arrayBuffer()));
}).catch((e) => {
  zip = null;
  throw e;
}));

/** the JavaScript of an Oberon program: PATH in full, DIRS where modules may be, in the order to look */
export async function toJs(path, dirs, options) {
  const find = async (name) => {
    for (const d of dirs) if (fs.exists(fs.join(d, name + ".mod"))) return { file: name + ".mod", source: await fs.text(fs.join(d, name + ".mod")) };
    const kept = (await bundle()).get(`Modules/${name}.mod`);
    return kept ? { file: name + ".mod", source: new TextDecoder().decode(kept()) } : null;
  };
  try {
    return (await compile(fs.base(path), await fs.text(path), find, options)).js;
  } catch (e) {
    if (e.line) throw new Error(`${e.file}:${e.line}:${e.col}: ${e.message}`);
    throw e;
  }
}

/** put the samples in the folder TO; files that are there already stay as they are.  The answer is how many are new. */
export async function samples(to) {
  const files = [...(await bundle())].filter(([name]) => !name.endsWith("/")).map(([name, get]) => [fs.join(to, name), get]).filter(([path]) => !fs.exists(path)).map(([path, get]) => [path, get().slice()]);
  if (files.length) await fs.writeAll(files);
  return files.length;
}
