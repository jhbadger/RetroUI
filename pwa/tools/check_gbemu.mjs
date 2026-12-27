#!/usr/bin/env node
// Runs the Game Boy emulator on test cartridges, without a browser, and says which pass.
//
//     node tools/check_gbemu.mjs [folder] [words...]    only tests whose path has one of the words
//     node tools/check_gbemu.mjs --speed game.gb        how fast it goes
//
// The folder is game-boy-test-roms, unpacked, from github.com/c-sp/game-boy-test-roms/releases;
// it is ~/lib/src/game-boy-test-roms if not given.  All of the tests it runs should pass.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { fileURLToPath } from "node:url";
import { GameBoy, GREYS } from "../js/apps/gbemu/core.js";

// ---- pictures to compare with
function png(file) {
  const b = fs.readFileSync(file), parts = [];
  let w, h, depth, type, pal, at = 8;
  while (at < b.length) {
    const n = b.readUInt32BE(at), kind = b.toString("latin1", at + 4, at + 8), d = b.subarray(at + 8, at + 8 + n);
    if (kind === "IHDR") [w, h, depth, type] = [d.readUInt32BE(0), d.readUInt32BE(4), d[8], d[9]];
    else if (kind === "PLTE") pal = d;
    else if (kind === "IDAT") parts.push(d);
    at += n + 12;
  }
  const raw = zlib.inflateSync(Buffer.concat(parts)), bits = depth * { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type], bpp = Math.max(1, bits >> 3), row = Math.ceil((w * bits) / 8), out = [];
  let up = new Uint8Array(row);
  for (let y = 0, p = 0; y < h; y++, p += row) {
    const f = raw[p++], line = new Uint8Array(raw.subarray(p, p + row));
    for (let i = 0; i < row; i++) {
      const l = i < bpp ? 0 : line[i - bpp], u = up[i], c = i < bpp ? 0 : up[i - bpp], q = l + u - c, [dl, du, dc] = [Math.abs(q - l), Math.abs(q - u), Math.abs(q - c)];
      line[i] += [0, l, u, (l + u) >> 1, dl <= du && dl <= dc ? l : du <= dc ? u : c][f];
    }
    up = line;
    for (let x = 0; x < w; x++) {
      if (type === 3 || type === 0) {
        const v = (line[(x * depth) >> 3] >> (8 - depth - ((x * depth) & 7))) & ((1 << depth) - 1), g = (v * 255) / ((1 << depth) - 1);
        out.push(type ? (pal[v * 3] << 16) | (pal[v * 3 + 1] << 8) | pal[v * 3 + 2] : g * 0x10101);
      } else out.push(type === 4 ? line[x * 2] * 0x10101 : (line[x * bpp] << 16) | (line[x * bpp + 1] << 8) | line[x * bpp + 2]);
    }
  }
  return out;
}
const seen = (gb) => Array.from(gb.front, (v) => ((v & 255) << 16) | (v & 0xff00) | ((v >> 16) & 255));

// ---- one test
function run({ file, how, color, seconds, picture, press = [] }) {
  const gb = new GameBoy(new Uint8Array(fs.readFileSync(file)), { color });
  gb.paint(GREYS, gb.lut);
  let said = "", done = null;
  gb.sent = (b) => (said += String.fromCharCode(b));
  if (how === "mooneye" || how === "picture") gb.mark = () => (done ??= [gb.b, gb.c, gb.d, gb.e, gb.h, gb.l].join());
  for (let i = 0; i < seconds * 60; i++) {
    if (press[Math.floor(i / 20) - 3]) gb.press(press[Math.floor(i / 20) - 3], i % 20 < 10);
    gb.frame();
    if (how === "mooneye") {
      if (done) return { ok: done === "3,5,8,13,21,34", why: done };
    } else if (how === "blargg") {
      const r = gb.cart.ram, text = r[1] === 0xde && r[2] === 0xb0 && r[3] === 0x61;
      if (text && r[0] !== 0x80 && i > 30) said = Buffer.from(r.subarray(4, r.indexOf(0, 4))).toString("latin1");
      if (/Passed/.test(said)) return { ok: true };
      if (/Failed|Error/i.test(said) && (!text || r[0] !== 0x80)) return { ok: false, why: said.trim().replace(/\s+/g, " ") };
    }
  }
  if (how === "picture") {
    const want = png(picture), got = seen(gb), wrong = want.filter((v, i) => v !== got[i]).length;
    return { ok: !wrong, why: `${wrong} pixels differ` };
  }
  return { ok: false, why: "it did not finish " + said.trim().replace(/\s+/g, " ") };
}

// ---- which there are
function tests(top) {
  const out = [], all = fs.readdirSync(top, { recursive: true }).map(String).filter((f) => /\.gbc?$/.test(f)).sort();
  for (const f of all) {
    const add = (more) => out.push({ name: f, file: path.join(top, f), seconds: 60, color: false, ...more });
    if (f.startsWith("blargg/")) {
      if (/oam_bug/.test(f)) continue; // (a fault of the first Game Boy that games keep away from)
      if (/^blargg\/(cgb_sound|dmg_sound|cpu_instrs|mem_timing|mem_timing-2)\/[^/]*\.gb$/.test(f)) continue; // the same as their parts
      const color = /cgb|interrupt_time/.test(f), shot = /halt_bug|interrupt_time/.test(f);
      if (shot) add({ how: "picture", color, seconds: 3, picture: path.join(top, f.replace(/\.gb$/, color ? "-cgb.png" : "-dmg-cgb.png")) });
      else add({ how: "blargg", color });
    } else if (/^mooneye-test-suite\/(acceptance|emulator-only|misc)/.test(f)) {
      const m = /-([A-Za-z0-9]+)\.gb$/.exec(f)?.[1] ?? "";
      if (!m || m.startsWith("dmgABC") || m.startsWith("G")) add({ how: "mooneye", seconds: 40 }); // (others are for other Game Boys, or a Color playing an old game)
    } else if (f === "dmg-acid2/dmg-acid2.gb") add({ how: "picture", seconds: 1, picture: path.join(top, "dmg-acid2/dmg-acid2-dmg.png") });
    else if (f === "cgb-acid2/cgb-acid2.gbc") add({ how: "picture", color: true, seconds: 1, picture: path.join(top, "cgb-acid2/cgb-acid2.png") });
    else if (f === "mooneye-test-suite/manual-only/sprite_priority.gb") add({ how: "picture", seconds: 1, picture: path.join(top, "mooneye-test-suite/manual-only/sprite_priority-dmg.png") });
    else if (f === "mbc3-tester/mbc3-tester.gb") add({ how: "picture", seconds: 2, picture: path.join(top, "mbc3-tester/mbc3-tester-dmg.png") });
    else if (f === "rtc3test/rtc3test.gb") for (const [what, seconds, press] of [["basic-tests", 17, ["a"]], ["range-tests", 12, ["down", "a"]], ["sub-second-writes", 30, ["down", "down", "a"]]]) for (const color of [false, true]) add({ name: `${f} (${what}${color ? ", Color" : ""})`, how: "picture", color, seconds, press, picture: path.join(top, `rtc3test/rtc3test-${what}-${color ? "cgb" : "dmg"}.png`) });
    else if (/^same-suite\/(dma|interrupt|ppu)/.test(f)) add({ how: "mooneye", color: true, seconds: 20 });
  }
  return out;
}

if (!isMainThread) parentPort.on("message", (t) => {
  let r;
  try {
    r = run(t);
  } catch (e) {
    r = { ok: false, why: e.stack.split("\n").slice(0, 3).join(" ") };
  }
  parentPort.postMessage({ ...t, ...r });
});
else if (process.argv[2] === "--speed") {
  const gb = new GameBoy(new Uint8Array(fs.readFileSync(process.argv[3])));
  for (let i = 0; i < 300; i++) gb.frame(), gb.sound.take();
  const t = performance.now();
  for (let i = 0; i < 1500; i++) gb.frame(), gb.sound.take();
  const ms = (performance.now() - t) / 1500;
  console.log(`${ms.toFixed(2)} ms for a picture: ${(1000 / 59.73 / ms).toFixed(0)} times as fast as a Game Boy`);
} else {
  let [top = path.join(os.homedir(), "lib/src/game-boy-test-roms"), ...words] = process.argv.slice(2);
  if (!fs.existsSync(top)) {
    console.log(`There are no test cartridges in ${top}.  The first lines of this file say where to get them.`);
    process.exit(2);
  }
  const todo = tests(top).filter((t) => !words.length || words.some((w) => t.name.includes(w))), total = todo.length, bad = [];
  await Promise.all(Array.from({ length: Math.min(6, os.availableParallelism()) }, () => new Promise((ok) => {
    const w = new Worker(fileURLToPath(import.meta.url)), next = () => (todo.length ? w.postMessage(todo.shift()) : (w.terminate(), ok()));
    w.on("message", (r) => {
      if (!r.ok) bad.push(r);
      next();
    });
    next();
  })));
  for (const r of bad.sort((a, b) => a.name.localeCompare(b.name))) console.log(`FAIL: ${r.name}: ${r.why}`);
  console.log(`${total - bad.length} of ${total} pass.`);
  process.exit(bad.length ? 1 : 0);
}
