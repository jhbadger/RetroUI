// Stories on the desktop's disk: which files are, and the three that come with the program.
import * as fs from "../../fs.js";
import { unzip } from "../../zip.js";
import { unwrap, whyNot } from "./machine.js";

const PLAIN = /\.(z[1-8]|dat|zblorb|zlb|blorb|blb)$/i, SHELF = "/Documents/Stories";
export const EXTS = [".z3", ".z4", ".z5", ".z8", ".dat", ".zblorb", ".zlb", ".blorb", ".blb", ".zip"];
const SHOWN = [".z3", ".z4", ".z5", ".z8", ".zblorb", ".zlb"];
const GIVEN = { "zork1.z3": "Zork I.z3", "zork2.z3": "Zork II.z3", "zork3.z3": "Zork III.z3" };

/** Zork, which Microsoft gave to everybody in 2025, once: one that is thrown away stays away */
export async function giveStories(app) {
  for (const [file, name] of Object.entries(GIVEN)) {
    const had = app.get("given", []);
    if (had.includes(file)) continue;
    try {
      const path = fs.join(SHELF, name);
      if (!fs.exists(path)) {
        const r = await fetch(new URL("../../../vendor/zork/" + file, import.meta.url));
        if (!r.ok) throw new Error(`the server answered ${r.status}`);
        await fs.write(path, new Uint8Array(await r.arrayBuffer()));
      }
      app.set({ given: [...had, file] });
    } catch (e) {
      console.warn(`${name} could not be put on the disk; it is tried again next time.`, e);
    }
  }
}
export function stories(dir = "/") {
  return fs.list(dir).flatMap((m) => (m.dir ? stories(m.path) : SHOWN.includes(fs.ext(m.path)) ? [m.path] : []));
}
/** the bytes of a story, out of its archive or its Blorb file if it is in one */
export async function readStory(path) {
  let data = await fs.bytes(path);
  if (fs.ext(path) === ".zip") {
    const all = [...unzip(data)].filter(([name]) => PLAIN.test(name) && !name.startsWith("__MACOSX"));
    if (!all.length) throw new Error("There is no story in this archive.");
    data = new Uint8Array((all.find(([name]) => /\.z[3458]$/i.test(name)) ?? all[0])[1]());
  }
  data = unwrap(data);
  const why = whyNot(data);
  if (why) throw new Error(why);
  return data;
}
/** a file from the computer, onto the disk; one that is there already is not brought in again */
export async function bring(file) {
  const data = new Uint8Array(await file.arrayBuffer()), path = fs.join(SHELF, file.name.replaceAll("/", "-"));
  if (fs.stat(path)?.size === data.length && (await fs.bytes(path)).every((v, i) => v === data[i])) return path;
  return fs.write(fs.unused(path), data);
}
