// A story's screen: a scroll of text below, and a window of letters in rows above it, for the
// status line, quotations and menus.  This only remembers what is there; the program shows it.
//
// What is printed below waits in `flow`, as {text, style} and {clear: true, style}.
const BOLD = 2, ITALIC = 4, FIXED = 8, REVERSE = 1;
export const plain = { reverse: false, bold: false, italic: false, fixed: false, fg: 0, bg: 0 };
const same = (a, b) => a === b || Object.keys(plain).every((k) => a[k] === b[k]);
// the pictures of Beyond Zork's third font, as near as Unicode has them, from 32 on
const FONT3 = " ←→╱╲ ──││┴┬├┤└┌┐┘└┌┐┘█▀▄▌▐▄▀▌▐▝▗▖▘▝▗▖▘••••─│─│▏▕ ▏▎▍▌▋▊▉█▕▏╳┼↑↓↕□?ᚪᛒᚳᛞᛖᚠᚷᚻᛁᛄᛦᛚᛗᚾᚩᛈᛇᚱᛋᛏᚢᚹᛝᛉᚣᛟ↑↓↕?";

export class Screen {
  constructor(cols = 80, rows = 25) {
    Object.assign(this, { cols, rows, version: 3, line: null });
    this.reset(3);
  }
  reset(version) {
    this.version = version;
    this.now = plain;
    this.window = 0;
    this.fontNow = 1;
    this.row = this.col = 0;
    this.upper = []; // rows of [letter, style]
    this.height = 0; // how many of them the story has now
    this.line = null; // the status line of version 3
    this.flow = [{ clear: true, style: plain }];
  }
  blank() {
    return Array.from({ length: this.cols }, () => [" ", plain]);
  }
  /** a new width: rows are cut, or made longer */
  resize(cols, rows) {
    this.cols = cols;
    this.rows = rows;
    for (const r of this.upper) {
      const last = r.at(-1) ?? [" ", plain];
      while (r.length < cols) r.push([" ", last[1]]);
      r.length = cols;
    }
  }
  print(s) {
    if (this.window) {
      for (const ch of s) this.put(ch);
      return;
    }
    if (this.fontNow === 3) s = this.pictures(s);
    const last = this.flow.at(-1);
    if (last?.text !== undefined && same(last.style, this.now)) last.text += s;
    else this.flow.push({ text: s, style: this.now });
  }
  pictures(s) {
    return [...s].map((c) => FONT3[c.charCodeAt(0) - 32] ?? c).join("");
  }
  put(ch) {
    if (ch === "\n") {
      this.row++;
      this.col = 0;
      return;
    }
    if (this.col >= this.cols || this.row >= this.rows) return;
    while (this.upper.length <= this.row) this.upper.push(this.blank());
    this.upper[this.row][this.col++] = [this.fontNow === 3 ? this.pictures(ch) : ch, this.now];
  }
  split(n) {
    this.height = n;
    if (this.version === 3) this.upper = [];
    while (this.upper.length < n) this.upper.push(this.blank());
    if (this.row >= n) this.row = this.col = 0;
  }
  /** the player has seen it: what is left of a window that was made smaller goes */
  seen() {
    this.upper.length = Math.min(this.upper.length, this.height);
  }
  choose(w) {
    this.window = w;
    if (w) this.row = this.col = 0;
  }
  erase(w) {
    if (w === -1) {
      this.split(0);
      this.window = 0;
    }
    if (w === 1 || w < 0) {
      this.upper = Array.from({ length: this.height }, () => this.blank().map(() => [" ", { ...plain, bg: this.now.bg, fg: this.now.fg }]));
      this.row = this.col = 0;
    }
    if (w === 0 || w < 0) this.flow = [{ clear: true, style: this.now }];
  }
  eraseLine() {
    if (this.window && this.upper[this.row]) for (let c = this.col; c < this.cols; c++) this.upper[this.row][c] = [" ", this.now];
  }
  cursor(r, c) {
    if (!this.window || r < 1) return;
    this.row = r - 1;
    this.col = Math.max(0, c - 1);
  }
  where() {
    return this.window ? [this.row + 1, this.col + 1] : [this.rows, 1];
  }
  style(n) {
    const s = this.now;
    this.now = n ? { ...s, reverse: s.reverse || !!(n & REVERSE), bold: s.bold || !!(n & BOLD), italic: s.italic || !!(n & ITALIC), fixed: s.fixed || !!(n & FIXED) } : { ...plain, fg: s.fg, bg: s.bg, fixed: this.fontNow > 1 };
  }
  colour(fg, bg) { // 0 as it is, 1 the usual, 2 to 9 black, red, green, yellow, blue, magenta, cyan, white
    const pick = (v, old) => (v === 1 ? 0 : v >= 2 && v <= 12 ? v : old);
    this.now = { ...this.now, fg: pick(fg, this.now.fg), bg: pick(bg, this.now.bg) };
  }
  font(n) {
    const old = this.fontNow;
    if (n && ![1, 3, 4].includes(n)) return 0;
    if (n) {
      this.fontNow = n;
      this.now = { ...this.now, fixed: n > 1 };
    }
    return old;
  }
  status(left, right) {
    this.line = [left, right];
  }
  /** what is above, to keep, and to put back */
  pack() {
    return { rows: this.upper.map((r) => r.map(([c, s]) => [c, s])), height: this.height, line: this.line, now: this.now, window: this.window, font: this.fontNow, row: this.row, col: this.col };
  }
  unpack(p) {
    Object.assign(this, { upper: p.rows.map((r) => r.map(([c, s]) => [c, s])), height: p.height, line: p.line, now: p.now, window: p.window, fontNow: p.font, row: p.row, col: p.col });
    this.resize(this.cols, this.rows);
  }
  beep() {}
  /** the first row above that has something on it */
  heading() {
    if (this.line) return this.line[0];
    for (const r of this.upper.slice(0, Math.max(1, this.height))) {
      const s = r.map(([c]) => c).join("").trim();
      if (s) return s;
    }
    return "";
  }
}
