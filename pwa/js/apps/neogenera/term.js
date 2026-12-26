// The terminal that NeoGenera's window system draws on (HOST.screen, see devices.js).
//
// The window system writes only what has changed, as a terminal's control codes.  This turns
// them into cells for the page to draw (../neogenera.js, screen.js), five numbers each:
//     place     row * 4096 + column
//     what      a character's code; or CLUSTER + a string's number; or PICTURE + picture << 20 | row << 10 | column, a cell of a picture
//     ink, paper    -1, or a number up to 255 of the terminal's palette, or 0x1000000 + red << 16 | green << 8 | blue
//     style     1 bold, 2 underlined, 4 reversed, 8 dim
import * as K from "./kernel.js";

export const CLUSTER = 0x20000000, PICTURE = 0x40000000;
const { HOST, EVENTS, EVENT } = K, PLACEHOLDER = 0x10EEEE, BOLD = 1, UNDER = 2, REVERSE = 4, DIM = 8;

export function makeScreen(tell) {
  let rows = 24, cols = 80, row = 0, col = 0, ink = -1, paper = -1, style = 0;
  let cells = [], pictures = [], sent = 0, changed = false, cursor = { row: 0, col: 0, on: false, blink: true };
  const strings = [], numbers = new Map(), marks = new Map();
  const table = name => K.findSymbol(name, K.P.cl)?.value;
  let zero = [], wide = [];
  // what the Lisp has worked out already: how wide characters are, and the marks that number a picture's rows and columns
  const learn = () => {
    zero = table("*ZERO-WIDTH-RANGES*") || []; wide = table("*WIDE-RANGES*") || [];
    (table("*IMAGE-DIACRITICS*") || []).forEach((c, i) => marks.set(c, i));
  };
  const within = (c, v) => {
    let lo = 0, hi = (v.length >> 1) - 1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (c < v[2 * m]) hi = m - 1; else if (c > v[2 * m + 1]) lo = m + 1; else return true; }
    return false;
  };
  const width = c => c < 0x300 ? 1 : within(c, zero) ? 0 : c >= 0x1100 && within(c, wide) ? 2 : 1;
  const cluster = s => { let n = numbers.get(s); if (n === undefined) { n = strings.length; strings.push(s); numbers.set(s, n); } return CLUSTER + n; };
  const put = what => { cells.push(row * 4096 + col, what, ink, paper, style); };
  const textOf = what => what >= CLUSTER ? strings[what - CLUSTER] : String.fromCodePoint(what);

  function sgr(p) {
    for (let i = 0; i < p.length; i++) {
      const n = p[i];
      if (n === 0) { ink = paper = -1; style = 0; }
      else if (n === 1) style |= BOLD; else if (n === 2) style |= DIM; else if (n === 4) style |= UNDER; else if (n === 7) style |= REVERSE;
      else if (n === 38 || n === 48) {
        const c = p[i + 1] === 2 ? 0x1000000 + p[i + 2] * 65536 + p[i + 3] * 256 + p[i + 4] : p[i + 2];
        i += p[i + 1] === 2 ? 4 : 2;
        if (n === 38) ink = c; else paper = c;
      } else if (n === 39) ink = -1; else if (n === 49) paper = -1;
      else if (n >= 30 && n < 38) ink = n - 30; else if (n >= 40 && n < 48) paper = n - 40;
    }
  }
  /** a control sequence that starts at I; the answer is the place after it */
  function control(d, i) {
    const n = d.length;
    if (d[i + 1] === 93) {                               // ESC ] ... BEL: only the clipboard's is known
      let k = i + 2, s = "";
      while (k < n && d[k] !== 7 && d[k] !== 27) s += String.fromCharCode(d[k++]);
      const m = /^52;c;(.*)$/.exec(s);
      if (m) try { HOST.clipboard(new TextDecoder().decode(Uint8Array.from(atob(m[1]), c => c.charCodeAt(0)))); } catch { /* not base64: nothing to copy */ }
      return d[k] === 27 ? k + 2 : k + 1;
    }
    if (d[i + 1] !== 91) return i + 2;
    let k = i + 2, s = "";
    while (k < n && !(d[k] >= 0x40 && d[k] <= 0x7e)) s += String.fromCharCode(d[k++]);
    const p = s.replace(/^\?/, "").split(";").map(x => parseInt(x, 10) || 0), hidden = s[0] === "?";
    switch (d[k]) {
      case 72: row = Math.max(0, (p[0] || 1) - 1); col = Math.max(0, (p[1] || 1) - 1); break;
      case 109: sgr(p); break;
      case 104: case 108: if (hidden && p[0] === 25) cursor.on = d[k] === 104; break;
      case 113: cursor.blink = p[0] !== 2; break;
      case 74: tell({ clear: true }); break;
    }
    return k + 1;
  }
  const screen = {
    name: "RetroUI", cell: [8, 16], active: false,
    start() { learn(); screen.active = true; [cells, pictures] = [[], []]; EVENTS.length = 0; tell({ screen: true, rows, cols }); },
    stop() { screen.flush(); screen.active = false; tell({ screen: false }); },
    mouse(on) { tell({ mouse: on }); },
    size: () => [rows, cols],
    write(d) {
      const n = d.length;
      changed = true;
      for (let i = 0; i < n;) {
        const c = d[i];
        if (c === 27) { i = control(d, i); continue; }
        if (typeof c !== "number" || c < 32) { i++; continue; }
        if (c === PLACEHOLDER) { put(PICTURE + ink * 1048576 + (marks.get(d[i + 1]) || 0) * 1024 + (marks.get(d[i + 2]) || 0)); col++; i += 3; continue; }
        const w = width(c), last = cells.length - 5;
        if (w === 0 && last >= 0 && cells[last + 1] < PICTURE) { cells[last + 1] = cluster(textOf(cells[last + 1]) + String.fromCodePoint(c)); i++; continue; }
        put(c); col++; i++;
        if (w === 2) { put(0); col++; }                    // (the second half: nothing)
      }
      cursor.row = row; cursor.col = col;
      return n;
    },
    image(id, rgb, w, h, across, down) { changed = true; pictures = pictures.filter(p => p.id !== id); pictures.push({ id, rgb, w, h, cols: across, rows: down }); },
    forget(id) { changed = true; pictures = id ? pictures.filter(p => p.id !== id) : []; pictures.push({ id, gone: true }); },
    /** send the page what has been drawn */
    flush() {
      if (!changed || !screen.active) return;
      const c = Int32Array.from(cells);
      tell({ cells: c, strings: strings.slice(sent), pictures, cursor: { ...cursor } }, [c.buffer, ...pictures.filter(p => p.rgb).map(p => p.rgb.buffer)]);
      sent = strings.length; cells = []; pictures = []; changed = false;
    },
    // ---- from the page
    resize(r, c, cw, ch) {
      const same = r === rows && c === cols;
      [rows, cols, screen.cell] = [r, c, [cw, ch]];
      if (same || !screen.active) return;
      if (!EVENTS.includes(resized)) EVENTS.push(resized);
    },
    /** is the Lisp at work on something, and not looking at what is typed? */
    busy: () => screen.active && performance.now() - EVENTS.asked > 700,
    key(code, mods) { EVENTS.push(() => EVENT.key(code, mods)); },
    paste(text) { EVENTS.push(() => EVENT.paste(text)); },
    pointer(kind, c, r, button, mods) {                  // (of moves that nobody has looked at yet, only the last counts)
      const last = EVENTS.at(-1), e = () => EVENT.mouse(kind, c, r, button, mods);
      if (kind === "MOVE" || kind === "DRAG") { e.kind = kind; if (last?.kind === kind) EVENTS.pop(); }
      EVENTS.push(e);
    },
  };
  const resized = () => EVENT.resize(rows, cols);
  return screen;
}
