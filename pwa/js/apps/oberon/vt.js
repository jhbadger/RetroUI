// A terminal's screen, for programs that draw one: what they write, with its control codes,
// becomes a grid of cells.  ../neogenera/screen.js draws them; five numbers for each:
//     place     row * 4096 + column
//     what      a character's code; or CLUSTER + a string's number; 0 for the second half of a wide one
//     ink, paper    -1, or a number up to 255 of the terminal's palette, or 0x1000000 + red << 16 | green << 8 | blue
//     style     1 bold, 2 underlined, 4 reversed, 8 dim
const CLUSTER = 0x20000000, BOLD = 1, UNDER = 2, REVERSE = 4, DIM = 8;
const WIDE = /^[\u1100-\u115f\u2e80-\u303e\u3041-\u33ff\u3400-\u4dbf\u4e00-\u9fff\ua000-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6\u{1f000}-\u{1f02f}\u{1f0cf}\u{1f18e}\u{1f191}-\u{1f19a}\u{1f200}-\u{1f320}\u{1f32d}-\u{1f335}\u{1f337}-\u{1f37c}\u{1f37e}-\u{1f393}\u{1f3a0}-\u{1f3ca}\u{1f3cf}-\u{1f3d3}\u{1f3e0}-\u{1f3f0}\u{1f3f4}\u{1f3f8}-\u{1f43e}\u{1f440}\u{1f442}-\u{1f4fc}\u{1f4ff}-\u{1f53d}\u{1f54b}-\u{1f567}\u{1f57a}\u{1f595}\u{1f596}\u{1f5a4}\u{1f5fb}-\u{1f64f}\u{1f680}-\u{1f6c5}\u{1f6d0}-\u{1f6d7}\u{1f6eb}-\u{1f6fc}\u{1f7e0}-\u{1f7eb}\u{1f90c}-\u{1f9ff}\u{1fa70}-\u{1faff}\u{20000}-\u{3fffd}\u231a\u231b\u23e9-\u23ec\u23f0\u23f3\u25fd\u25fe\u2614\u2615\u2648-\u2653\u267f\u2693\u26a1\u26aa\u26ab\u26bd\u26be\u26c4\u26c5\u26ce\u26d4\u26ea\u26f2\u26f3\u26f5\u26fa\u26fd\u2705\u270a\u270b\u2728\u274c\u274e\u2753-\u2755\u2757\u2795-\u2797\u27b0\u27bf\u2b1b\u2b1c\u2b50\u2b55]$/u;
const NONE = /^[\p{Mn}\p{Me}\u200b-\u200f\ufe00-\ufe0f]$/u;

export function makeVt(rows, cols) {
  let grid = blank(rows, cols), row = 0, col = 0, kept = [0, 0], late = false, ink = -1, paper = -1, style = 0, held = "", top = 0, end = rows - 1;
  const strings = [], numbers = new Map(), cursor = { on: false, blink: true };
  let sent = 0, dirty = new Set();
  function blank(r, c) {
    const g = new Int32Array(r * c * 4);
    for (let i = 0; i < r * c; i++) g.set([32, -1, -1, 0], i * 4);
    return g;
  }
  const set = (i, what) => {
    const at = i * 4;
    if (grid[at] === what && grid[at + 1] === ink && grid[at + 2] === paper && grid[at + 3] === style) return;
    grid[at] = what;
    grid[at + 1] = ink;
    grid[at + 2] = paper;
    grid[at + 3] = style;
    dirty.add(i);
  };
  const wipe = (from, to) => { // (with the paper that is in use)
    const was = [ink, style];
    [ink, style] = [-1, 0];
    for (let i = Math.max(0, from); i < to; i++) set(i, 32);
    [ink, style] = was;
  };
  const all = () => {
    for (let i = 0; i < rows * cols; i++) dirty.add(i);
  };
  function scroll(n, from = top) { // up, or down if N is below zero
    const lines = end - from + 1, k = Math.min(Math.abs(n), lines), w = cols * 4;
    if (n > 0) grid.copyWithin(from * w, (from + k) * w, (end + 1) * w);
    else grid.copyWithin((from + k) * w, from * w, (end + 1 - k) * w);
    if (n > 0) wipe((end + 1 - k) * cols, (end + 1) * cols);
    else wipe(from * cols, (from + k) * cols);
    for (let i = from * cols; i < (end + 1) * cols; i++) dirty.add(i);
  }
  const down = () => (row === end ? scroll(1) : row < rows - 1 && row++);
  const cluster = (s) => {
    let n = numbers.get(s);
    if (n === undefined) {
      numbers.set(s, (n = strings.length));
      strings.push(s);
    }
    return CLUSTER + n;
  };
  function type(ch) {
    const c = ch.codePointAt(0);
    if (c > 0x2ff && NONE.test(ch)) { // goes on top of the one before
      const i = row * cols + col - (late ? 0 : 1), was = i >= 0 ? grid[i * 4] : 0;
      if (was) {
        grid[i * 4] = cluster((was >= CLUSTER ? strings[was - CLUSTER] : String.fromCodePoint(was)) + ch);
        dirty.add(i);
      }
      return;
    }
    const wide = c > 0x10ff && WIDE.test(ch);
    if (late || (wide && col === cols - 1)) {
      late = false;
      col = 0;
      down();
    }
    set(row * cols + col, c);
    if (wide && col + 1 < cols) set(row * cols + ++col, 0);
    if (col === cols - 1) late = true; // (it goes to the next line when there is something to put there)
    else col++;
  }
  function look(p) {
    for (let i = 0; i < p.length; i++) {
      const n = p[i];
      if (!n) [ink, paper, style] = [-1, -1, 0];
      else if (n === 1) style |= BOLD;
      else if (n === 2) style |= DIM;
      else if (n === 4) style |= UNDER;
      else if (n === 7) style |= REVERSE;
      else if (n === 22) style &= ~(BOLD | DIM);
      else if (n === 24) style &= ~UNDER;
      else if (n === 27) style &= ~REVERSE;
      else if (n === 38 || n === 48) {
        const c = p[i + 1] === 2 ? 0x1000000 + (p[i + 2] << 16) + (p[i + 3] << 8) + p[i + 4] : p[i + 2] ?? 0;
        i += p[i + 1] === 2 ? 4 : 2;
        if (n === 38) ink = c;
        else paper = c;
      } else if (n === 39) ink = -1;
      else if (n === 49) paper = -1;
      else if (n >= 30 && n < 38) ink = n - 30;
      else if (n >= 40 && n < 48) paper = n - 40;
      else if (n >= 90 && n < 98) ink = n - 82;
      else if (n >= 100 && n < 108) paper = n - 92;
    }
  }
  const go = (r, c) => {
    row = Math.max(0, Math.min(rows - 1, r));
    col = Math.max(0, Math.min(cols - 1, c));
    late = false;
  };
  function control(args, final) {
    if (/^[?>=<]/.test(args)) {
      if (args === "?25") cursor.on = final === "h";
      return;
    }
    const p = args.split(";").map((x) => parseInt(x, 10) || 0), n = p[0] || 1, here = row * cols + col;
    switch (final) {
      case "H": case "f": return go((p[0] || 1) - 1, (p[1] || 1) - 1);
      case "A": return go(row - n, col);
      case "B": return go(row + n, col);
      case "C": return go(row, col + n);
      case "D": return go(row, col - n);
      case "E": return go(row + n, 0);
      case "F": return go(row - n, 0);
      case "G": return go(row, n - 1);
      case "d": return go(n - 1, col);
      case "J": return p[0] === 1 ? wipe(0, here + 1) : p[0] ? wipe(0, rows * cols) : wipe(here, rows * cols);
      case "K": return p[0] === 1 ? wipe(row * cols, here + 1) : p[0] ? wipe(row * cols, (row + 1) * cols) : wipe(here, (row + 1) * cols);
      case "X": return wipe(here, Math.min(here + n, (row + 1) * cols));
      case "L": return scroll(-n, row);
      case "M": return scroll(n, row);
      case "S": return scroll(n);
      case "T": return scroll(-n);
      case "P": case "@": {
        const line = row * cols * 4, a = here * 4, z = line + cols * 4, k = Math.min(n, cols - col) * 4;
        if (final === "P") grid.copyWithin(a, a + k, z);
        else grid.copyWithin(a + k, a, z - k);
        wipe(final === "P" ? (z - k) / 4 : here, final === "P" ? z / 4 : here + k / 4);
        for (let i = here; i < z / 4; i++) dirty.add(i);
        return;
      }
      case "m": return look(p);
      case "r":
        [top, end] = [(p[0] || 1) - 1, Math.min(rows, p[1] || rows) - 1];
        return go(0, 0);
      case "s": return (kept = [row, col]);
      case "u": return go(...kept);
      case "q": cursor.blink = p[0] !== 2;
    }
  }
  const CODE = /\x1b(?:\[([?>=<]?[\d;:]*)[ !"$']?([@-~])|\][^\x07\x1b]*(?:\x07|\x1b\\)|[PX^_][^\x1b]*\x1b\\|([^[\]PX^_]))/y;
  return {
    cursor,
    write(s) {
      if (held) [s, held] = [held + s, ""];
      for (let i = 0; i < s.length; ) {
        const c = s.charCodeAt(i);
        if (c === 27) {
          CODE.lastIndex = i;
          const m = CODE.exec(s);
          if (!m) {
            if (s.length - i > 1e6) return; // (never closed)
            held = s.slice(i); // the rest of it is still to come
            return;
          }
          if (m[2]) control(m[1], m[2]);
          else if (m[3] === "7") kept = [row, col];
          else if (m[3] === "8") go(...kept);
          i += m[0].length;
        } else if (c < 32 || c === 127) {
          if (c === 10) {
            [col, late] = [0, false];
            down();
          } else if (c === 13) [col, late] = [0, false];
          else if (c === 8) go(row, col - 1);
          else if (c === 9) go(row, (col | 7) + 1);
          i++;
        } else if (c < 0x300) {
          type(s[i]);
          i++;
        } else {
          const ch = String.fromCodePoint(s.codePointAt(i));
          type(ch);
          i += ch.length;
        }
      }
    },
    /** what has changed since this was last asked, for the page; or null */
    changes() {
      const at = [row, col, cursor.on].join();
      if (!dirty.size && at === this.was) return null;
      this.was = at;
      const cells = new Int32Array(dirty.size * 5);
      let k = 0;
      for (const i of dirty) {
        cells[k] = Math.floor(i / cols) * 4096 + (i % cols);
        cells.set(grid.subarray(i * 4, i * 4 + 4), k + 1);
        k += 5;
      }
      dirty = new Set();
      const m = { cells, strings: strings.slice(sent), pictures: [], cursor: { ...cursor, row, col } };
      sent = strings.length;
      return m;
    },
    resize(r, c) {
      if (r === rows && c === cols) return;
      const old = grid, shift = Math.max(0, row - r + 1), w = Math.min(cols, c);
      grid = blank(r, c);
      for (let y = 0; y < Math.min(rows - shift, r); y++) grid.set(old.subarray((y + shift) * cols * 4, ((y + shift) * cols + w) * 4), y * c * 4);
      [row, rows, cols, top, end] = [row - shift, r, c, 0, r - 1];
      go(row, col);
      all();
    },
    /** the screen as lines of text; with the codes for its colors, if COLOR */
    text(color = false) {
      const out = [];
      for (let r = 0; r < rows; r++) {
        let s = "", pen = "-1,-1,0", keep = 0;
        for (let c = 0; c < cols; c++) {
          const at = (r * cols + c) * 4, what = grid[at], [i, p, st] = grid.subarray(at + 1, at + 4), now = `${i},${p},${st}`;
          if (!what) continue;
          if (color && now !== pen) {
            const side = (v, base) => (v < 0 ? "" : v >= 0x1000000 ? `;${base + 8};2;${(v >> 16) & 255};${(v >> 8) & 255};${v & 255}` : `;${base + 8};5;${v}`);
            s += `\x1b[0${st & BOLD ? ";1" : ""}${st & UNDER ? ";4" : ""}${st & REVERSE ? ";7" : ""}${side(i, 30)}${side(p, 40)}m`;
            pen = now;
          }
          s += what >= CLUSTER ? strings[what - CLUSTER] : String.fromCodePoint(what);
          if (what !== 32 || p >= 0 || st & (REVERSE | UNDER)) keep = s.length;
        }
        out.push(s.slice(0, keep) + (color && pen !== "-1,-1,0" && keep ? "\x1b[0m" : ""));
      }
      while (out.length && !out.at(-1)) out.pop();
      return out;
    },
  };
}
