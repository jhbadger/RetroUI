// A Game Boy cartridge: its header, and the chips that swap its memory about.
const RAM = [0, 2048, 8192, 32768, 131072, 65536];
const KINDS = { // the byte at 0x147: which chip, and whether a battery, a clock or a motor is with it
  0x00: ["none"], 0x01: ["mbc1"], 0x02: ["mbc1"], 0x03: ["mbc1", "b"], 0x05: ["mbc2"], 0x06: ["mbc2", "b"], 0x08: ["none"], 0x09: ["none", "b"],
  0x0f: ["mbc3", "bc"], 0x10: ["mbc3", "bc"], 0x11: ["mbc3"], 0x12: ["mbc3"], 0x13: ["mbc3", "b"], 0x19: ["mbc5"], 0x1a: ["mbc5"], 0x1b: ["mbc5", "b"],
  0x1c: ["mbc5", "r"], 0x1d: ["mbc5", "r"], 0x1e: ["mbc5", "br"], 0xff: ["huc1", "b"],
};
const OTHERS = { 0x0b: "MMM01", 0x0c: "MMM01", 0x0d: "MMM01", 0x20: "MBC6", 0x22: "MBC7 (with a tilt sensor)", 0xfc: "Game Boy Camera", 0xfd: "TAMA5", 0xfe: "HuC3" };
const CLOCK = 4194304;

/** Whether these bytes are a cartridge.  GenBank files are called .gb too, but text has no zeros in it. */
export const isRom = (b) => b.length >= 0x150 && b.subarray(0x100, 0x150).includes(0);

export function header(rom) {
  const color = rom[0x143], name = rom.subarray(0x134, color & 0x80 ? 0x143 : 0x144);
  let sum = 0;
  for (let i = 0x134; i < 0x14d; i++) sum = (sum - rom[i] - 1) & 255;
  const title = [...name].map((c) => (c >= 32 && c < 127 ? String.fromCharCode(c) : "\0")).join("").split("\0")[0].trim();
  return { title, color: !!(color & 0x80), colorOnly: (color & 0xc0) === 0xc0, kind: rom[0x147], good: sum === rom[0x14d], check: ((rom[0x14e] << 8) | rom[0x14f]) >>> 0 };
}

export class Cart {
  constructor(bytes) {
    if (!isRom(bytes)) throw new Error("This is not a Game Boy cartridge.");
    let size = 32768;
    while (size < bytes.length) size *= 2;
    this.rom = new Uint8Array(size).fill(255);
    this.rom.set(bytes);
    this.info = header(this.rom);
    const kind = KINDS[this.info.kind];
    if (!kind) throw new Error(`This cartridge has a chip that is not known here: ${OTHERS[this.info.kind] || "number " + this.info.kind}.`);
    this.chip = kind[0];
    this.battery = !!kind[1]?.includes("b");
    this.clocked = !!kind[1]?.includes("c");
    this.rumble = !!kind[1]?.includes("r");
    this.romMask = size / 16384 - 1;
    this.ram = new Uint8Array(this.chip === "mbc2" ? 512 : RAM[this.rom[0x149]] || 0);
    this.ramMask = Math.max(0, this.ram.length / 8192 - 1);
    // several games on one MBC1: another logo where the second would begin
    this.multi = this.chip === "mbc1" && size === 1048576 && [0, 1, 2, 3].filter((n) => this.rom[n * 0x40000 + 0x104] === 0xce && this.rom[n * 0x40000 + 0x105] === 0xed && this.rom[n * 0x40000 + 0x133] === 0x3e).length > 1;
    this.changed = false; // the RAM, since it was last kept
    this.on = this.chip === "none";
    this.lo = 1;
    this.hi = 0;
    this.mode = 0;
    this.latch = 255;
    this.rtc = new Uint8Array(5); // seconds, minutes, hours, days, more days
    this.shown = new Uint8Array(5); // those, as the game last asked for them
    this.part = 0; // of a second, in cycles
    this.low = 0;
    this.high = 16384;
    this.bank = 0;
  }
  #map() {
    const { lo, hi, chip } = this;
    let low = 0, high = lo;
    if (chip === "mbc1") {
      const shift = this.multi ? 4 : 5;
      high = (hi << shift) | (this.multi ? lo & 15 : lo);
      if (this.mode) low = hi << shift;
      this.bank = this.mode ? hi & this.ramMask : 0;
    } else if (chip === "mbc5") {
      high = (hi << 8) | lo;
    }
    this.low = (low & this.romMask) << 14;
    this.high = (high & this.romMask) << 14;
  }
  write(a, v) { // to the chip: addresses below 0x8000
    switch (this.chip) {
      case "mbc1":
        if (a < 0x2000) this.on = (v & 15) === 10;
        else if (a < 0x4000) this.lo = v & 31 || 1;
        else if (a < 0x6000) this.hi = v & 3;
        else this.mode = v & 1;
        break;
      case "mbc2":
        if (a >= 0x4000) return;
        if (a & 0x100) this.lo = v & 15 || 1;
        else this.on = (v & 15) === 10;
        break;
      case "mbc3":
        if (a < 0x2000) this.on = (v & 15) === 10;
        else if (a < 0x4000) this.lo = (this.romMask > 127 ? v : v & 127) || 1;
        else if (a < 0x6000) this.bank = v & 15;
        else {
          if (!this.latch && v === 1) this.shown.set(this.rtc);
          this.latch = v;
        }
        break;
      case "mbc5":
        if (a < 0x2000) this.on = v === 10;
        else if (a < 0x3000) this.lo = v;
        else if (a < 0x4000) this.hi = v & 1;
        else if (a < 0x6000) this.bank = v & (this.rumble ? 7 : 15) & this.ramMask;
        break;
      case "huc1":
        if (a < 0x2000) this.on = (v & 15) !== 14; // (14 is its infrared light)
        else if (a < 0x4000) this.lo = v & 63 || 1;
        else if (a < 0x6000) this.bank = v & 3 & this.ramMask;
        break;
      default:
        return;
    }
    this.#map();
  }
  read(a) { // from its RAM or its clock: 0xa000 to 0xbfff
    if (!this.on) return this.chip === "huc1" ? 0xc0 : 255;
    if (this.chip === "mbc2") return this.ram[a & 511] | 0xf0;
    if (this.chip === "mbc3" && this.bank > 7) return this.clocked && this.bank < 13 ? this.shown[this.bank - 8] : 255;
    return this.ram.length ? this.ram[(((this.bank & this.ramMask) << 13) | (a & 0x1fff)) % this.ram.length] : 255;
  }
  put(a, v) {
    if (!this.on) return;
    if (this.chip === "mbc3" && this.bank > 7) {
      if (!this.clocked || this.bank > 12) return;
      const r = this.bank - 8;
      this.rtc[r] = this.shown[r] = v & [63, 63, 31, 255, 0xc1][r];
      if (!r) this.part = 0;
      this.changed = true;
      return;
    }
    if (!this.ram.length) return;
    const at = this.chip === "mbc2" ? a & 511 : (((this.bank & this.ramMask) << 13) | (a & 0x1fff)) % this.ram.length;
    if (this.chip === "mbc2") v &= 15;
    if (this.ram[at] === v) return;
    this.ram[at] = v;
    this.changed = true;
  }

  // ---- the clock
  run(cycles) {
    if (!this.clocked || this.rtc[4] & 64) return;
    this.part += cycles;
    while (this.part >= CLOCK) {
      this.part -= CLOCK;
      this.#second();
    }
  }
  #second() {
    const t = this.rtc;
    // (each counts up to what its bits hold: 60 is only where it is set back)
    if ((t[0] = (t[0] + 1) & 63) !== 60) return;
    t[0] = 0;
    if ((t[1] = (t[1] + 1) & 63) !== 60) return;
    t[1] = 0;
    if ((t[2] = (t[2] + 1) & 31) !== 24) return;
    t[2] = 0;
    this.#days(1);
  }
  #days(n) {
    const t = this.rtc, d = (((t[4] & 1) << 8) | t[3]) + n;
    t[3] = d & 255;
    t[4] = (t[4] & 0xc0) | ((d >> 8) & 1) | (d > 511 ? 128 : 0);
  }
  /** time that went by while nobody played */
  pass(seconds) {
    if (!this.clocked || this.rtc[4] & 64 || !(seconds > 0)) return;
    seconds = Math.floor(seconds);
    const days = Math.floor(seconds / 86400);
    if (days) this.#days(days);
    for (let i = seconds % 86400; i > 0; i--) this.#second();
  }

  // ---- what the battery keeps: the RAM, and after it the clock as other emulators write it
  battered(now = Date.now()) {
    if (!this.clocked) return this.ram.slice();
    const out = new Uint8Array(this.ram.length + 48), v = new DataView(out.buffer, this.ram.length);
    out.set(this.ram);
    for (let i = 0; i < 5; i++) {
      v.setUint32(i * 4, this.rtc[i], true);
      v.setUint32(20 + i * 4, this.shown[i], true);
    }
    v.setBigUint64(40, BigInt(Math.floor(now / 1000)), true);
    return out;
  }
  charge(bytes, now = Date.now()) {
    this.ram.set(bytes.subarray(0, this.ram.length));
    const more = bytes.length - this.ram.length;
    if (!this.clocked || more < 44) return;
    const v = new DataView(bytes.buffer, bytes.byteOffset + this.ram.length);
    for (let i = 0; i < 5; i++) {
      this.rtc[i] = v.getUint32(i * 4, true);
      this.shown[i] = v.getUint32(20 + i * 4, true);
    }
    const then = more >= 48 ? Number(v.getBigUint64(40, true)) : v.getUint32(40, true);
    this.pass(now / 1000 - then);
  }
}
