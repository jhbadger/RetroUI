// Cartridges on the desktop's disk: which files are, and what is in them.
import * as fs from "../../fs.js";
import { unzip } from "../../zip.js";
import { isRom } from "./cart.js";

export const EXTS = [".gb", ".gbc", ".zip"], FOLDER = "/Gameboy"; // where cartridges and saved games are kept
const known = new Map(); // path -> [time, size, whether it is one]

/** whether a .gb or .gbc file is a cartridge (GenBank files are called .gb too), or a .zip has one in it */
export async function isCartridge(path) {
  const m = fs.stat(path), was = known.get(path);
  if (!m || m.dir) return false;
  if (was?.[0] === m.time && was[1] === m.size) return was[2];
  const data = await fs.bytes(path), is = fs.ext(path) === ".zip" ? !!inside(data) : isRom(data);
  known.set(path, [m.time, m.size, is]);
  return is;
}
export const inFolder = (path) => path.startsWith(FOLDER + "/");
async function search(dir, exts) {
  const out = [];
  for (const m of fs.list(dir)) {
    if (m.dir) out.push(...(m.path === FOLDER ? [] : await search(m.path, exts)));
    else if (exts.includes(fs.ext(m.path)) && (await isCartridge(m.path).catch(() => false))) out.push(m.path);
  }
  return out;
}
/** every one there is, but not what was thrown away: those in the Gameboy folder, then any that are elsewhere */
export const cartridges = async () => [...(await search(FOLDER, EXTS)), ...(await search("/", [".gb", ".gbc"]))];

const saved = (path) => path.replace(/\.[^./]*$/, "") + ".sav";
/** the other cartridges in a folder that would use the same saved game */
const twins = (dir, path) => fs.list(dir).filter((m) => m.path !== path && EXTS.includes(fs.ext(m.path)) && fs.stem(m.path) === fs.stem(path));
/** where a cartridge's saved game is read from, if there is one, and where it is written */
export function savePlaces(path) {
  const beside = saved(path), there = (dir) => {
    const p = fs.join(dir, fs.base(beside));
    return fs.exists(p) && !twins(dir, path).length ? p : null;
  };
  if (fs.exists(beside)) return { from: beside, to: beside };
  const p = there(FOLDER);
  if (p) return { from: p, to: p };
  return { from: inFolder(path) ? there("/Documents") : null, to: beside }; // (its cartridge was moved here without it)
}
/** moves cartridges into the folder, with their saved games; returns those that had to stay, as their name is taken */
export async function gather(paths) {
  const left = [];
  for (const p of paths) {
    const to = fs.join(FOLDER, fs.base(p)), sav = saved(p);
    if (fs.exists(to) || twins(FOLDER, to).length || twins(fs.dirname(p), p).length || (fs.exists(sav) && fs.exists(saved(to)))) left.push(p);
    else {
      if (fs.exists(sav)) await fs.rename(sav, saved(to));
      await fs.rename(p, to);
    }
  }
  return left;
}
/** the cartridge in a ZIP archive: [name, how to get it] */
const inside = (data) => [...unzip(data)].find(([name]) => /\.gbc?$/i.test(name) && !name.startsWith("__MACOSX"));
/** the bytes of one, out of its ZIP archive if it is in one */
export async function readRom(path) {
  const data = await fs.bytes(path);
  if (fs.ext(path) !== ".zip") return data;
  const found = inside(data);
  if (!found) throw new Error("There is no .gb or .gbc file in this archive.");
  return new Uint8Array(found[1]());
}
/** whether a file from the computer is a cartridge or a saved game */
export const belongs = async (file) => /\.sav$/i.test(file.name) || isRom(new Uint8Array(await file.arrayBuffer()));
/** a file from the computer, onto the disk; one that is there already is not brought in again, so its saved game is found */
export async function bring(file, dir = FOLDER) {
  const data = new Uint8Array(await file.arrayBuffer()), path = fs.join(dir, file.name.replaceAll("/", "-"));
  if (fs.stat(path)?.size === data.length && (await fs.bytes(path)).every((v, i) => v === data[i])) return path;
  return fs.write(fs.unused(path), data);
}
