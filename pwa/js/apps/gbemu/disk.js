// Cartridges on the desktop's disk: which files are, and what is in them.
import * as fs from "../../fs.js";
import { unzip } from "../../zip.js";
import { isRom } from "./cart.js";

export const EXTS = [".gb", ".gbc", ".zip"];
const known = new Map(); // path -> [time, size, whether it is one]

/** whether a .gb or .gbc file is a cartridge: GenBank files are called .gb too */
export async function isCartridge(path) {
  const m = fs.stat(path), was = known.get(path);
  if (!m || m.dir) return false;
  if (was?.[0] === m.time && was[1] === m.size) return was[2];
  const is = isRom(await fs.bytes(path));
  known.set(path, [m.time, m.size, is]);
  return is;
}
/** every one there is, but not what was thrown away */
export async function cartridges(dir = "/") {
  const out = [];
  for (const m of fs.list(dir)) {
    if (m.dir) out.push(...(await cartridges(m.path)));
    else if ([".gb", ".gbc"].includes(fs.ext(m.path)) && (await isCartridge(m.path).catch(() => false))) out.push(m.path);
  }
  return out;
}
/** the bytes of one, out of its ZIP archive if it is in one */
export async function readRom(path) {
  const data = await fs.bytes(path);
  if (fs.ext(path) !== ".zip") return data;
  const found = [...unzip(data)].find(([name]) => /\.gbc?$/i.test(name) && !name.startsWith("__MACOSX"));
  if (!found) throw new Error("There is no .gb or .gbc file in this archive.");
  return new Uint8Array(found[1]());
}
/** a file from the computer, onto the disk; one that is there already is not brought in again, so its saved game is found */
export async function bring(file, dir = "/Documents") {
  const data = new Uint8Array(await file.arrayBuffer()), path = fs.join(dir, file.name.replaceAll("/", "-"));
  if (fs.stat(path)?.size === data.length && (await fs.bytes(path)).every((v, i) => v === data[i])) return path;
  return fs.write(fs.unused(path), data);
}
