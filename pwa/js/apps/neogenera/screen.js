// The screen of NeoGenera's window system: a grid of characters on a canvas, and what is typed
// and pointed at there.  term.js, in the worker, says what the cells hold.
import { clamp, h } from "../../ui.js";

const CLUSTER = 0x20000000, PICTURE = 0x40000000, BOLD = 1, UNDER = 2, REVERSE = 4, DIM = 8;
const FONT = 'Menlo, Consolas, "DejaVu Sans Mono", "Droid Sans Mono", "Courier New", monospace';
const SHIFT = 1, META = 2, CTRL = 4;
const PALETTE = ["#000000", "#cc2020", "#1e9e2e", "#b08000", "#3060e0", "#a030a0", "#0f9090", "#c8c8c8", "#707070", "#ff5050", "#40d050", "#e8c020", "#6090ff", "#e060e0", "#40d0d0", "#ffffff"];
for (let i = 0; i < 216; i++) PALETTE.push("#" + [Math.floor(i / 36), Math.floor(i / 6) % 6, i % 6].map((v) => (v ? 55 + 40 * v : 0).toString(16).padStart(2, "0")).join(""));
for (let i = 0; i < 24; i++) PALETTE.push("#" + (8 + 10 * i).toString(16).padStart(2, "0").repeat(3));

// Lines and corners are drawn here, not taken from the font, so that they meet: what goes left, right, up and down
// from the middle (1 a line, 2 a double one, 3 a thick one).
const LINES = {};
for (const [chars, arms] of [["─1100", 0], ["━3300", 0], ["│0011", 0], ["┃0033", 0], ["┌0101", 0], ["┐1001", 0], ["└0110", 0], ["┘1010", 0], ["├0111", 0], ["┤1011", 0], ["┬1101", 0], ["┴1110", 0], ["┼1111", 0],
  ["═2200", 0], ["║0022", 0], ["╔0202", 0], ["╗2002", 0], ["╚0220", 0], ["╝2020", 0], ["╠0222", 0], ["╣2022", 0], ["╦2202", 0], ["╩2220", 0], ["╬2222", 0],
  ["╭0101", 1], ["╮1001", 1], ["╰0110", 1], ["╯1010", 1], ["╞0211", 0], ["╡2011", 0], ["╪2211", 0]]) LINES[chars.codePointAt(0)] = [...[...chars].slice(1).map(Number), arms];

const NAMES = { ArrowUp: "UP", ArrowDown: "DOWN", ArrowLeft: "LEFT", ArrowRight: "RIGHT", Home: "HOME", End: "END", PageUp: "PGUP", PageDown: "PGDN", Insert: "INSERT", Delete: "DELETE", Enter: 13, Tab: 9, Escape: 27, Backspace: 127 };
for (let i = 1; i <= 12; i++) NAMES["F" + i] = "F" + i;
// which character a key is without what Alt makes of it (on a Mac, Alt-x is ≈)
const PLACES = { Minus: "-_", Equal: "=+", BracketLeft: "[{", BracketRight: "]}", Backslash: "\\|", Semicolon: ";:", Quote: "'\"", Comma: ",<", Period: ".>", Slash: "/?", Backquote: "`~", Space: "  " };
"1!2@3#4$5%6^7&8*9(0)".match(/../g).forEach((s) => (PLACES["Digit" + s[0]] = s));

/** what NeoGenera calls the key of a keydown event, [code, mods], or null when it is only a character being typed, or nobody's */
export function keyOf(e) {
  const mods = (e.shiftKey ? SHIFT : 0) | (e.altKey ? META : 0) | (e.ctrlKey ? CTRL : 0), name = NAMES[e.key];
  if (name) return [name, mods];
  if (e.getModifierState?.("AltGraph") || !(e.ctrlKey || e.altKey)) return null;
  let c = [...e.key].length === 1 ? e.key : "";
  if (e.altKey && !(c && c <= "~")) c = PLACES[e.code]?.[+e.shiftKey] || (/^Key[A-Z]$/.test(e.code) ? (e.shiftKey ? e.code[3] : e.code[3].toLowerCase()) : "");
  if (!c) return null;
  if (e.ctrlKey) c = c.toLowerCase();
  if (e.ctrlKey && c === "/") c = "_"; // as terminals do: undo
  return [c.codePointAt(0), mods & ~SHIFT];
}

/** tell(message) goes to the worker; copy(text) to the clipboard */
export function makeScreen(tell, copy) {
  const canvas = h("canvas", { style: "position:absolute;left:0;top:0;touch-action:none;cursor:default" }), g = canvas.getContext("2d", { alpha: false });
  const entry = h("textarea", { spellcheck: false, autocomplete: "off", ariaLabel: "NeoGenera", style: "position:absolute;left:0;top:0;width:2px;height:1em;opacity:0;border:0;padding:0;resize:none;outline:none;overflow:hidden;white-space:pre;pointer-events:none" });
  entry.setAttribute("autocapitalize", "off");
  entry.setAttribute("autocorrect", "off");
  const el = h("div.ng-screen", { style: "position:relative;flex:1;min-height:0;min-width:0;overflow:hidden;user-select:none;-webkit-user-select:none" }, canvas, entry);
  let rows = 0, cols = 0, px = 13, cw = 8, ch = 16, ratio = 1, base = 12, grid = new Int32Array(0), next = null, cursor = { row: 0, col: 0, on: false, blink: true }, lit = true, mouse = true, picked = null, frame = 0, plain = ["#000000", "#ffffff"], edge = "var(--field)";
  const strings = [], pictures = new Map(), dirty = new Set();

  // ---- drawing
  const color = (c, none) => (c < 0 ? none : c >= 0x1000000 ? "#" + (c - 0x1000000).toString(16).padStart(6, "0") : PALETTE[c] || none);
  const soon = () => (frame ||= requestAnimationFrame(draw));
  function line(x, y, [left, right, up, down, round]) {
    const t = Math.max(1, Math.round(ch / 16)), mx = x + Math.floor((cw - t) / 2), my = y + Math.floor((ch - t) / 2), gap = Math.max(2, Math.round(2 * t));
    if (round) {
      const r = Math.floor(Math.min(cw, ch) / 2), sx = right ? 1 : -1, sy = down ? 1 : -1, ax = mx + t / 2, ay = my + t / 2;
      g.lineWidth = t;
      g.strokeStyle = g.fillStyle;
      g.beginPath();
      g.moveTo(right ? x + cw : x, ay);
      g.lineTo(ax + sx * r * 0.8, ay);
      g.quadraticCurveTo(ax, ay, ax, ay + sy * r * 0.8);
      g.lineTo(ax, down ? y + ch : y);
      g.stroke();
      return;
    }
    // a double line is two, one on each side of the middle.  Where another double line leaves on that side, it stops short
    // of the middle, to go round the corner with it; where none does, it goes past.
    const o = [left, right, up, down].includes(2) ? gap : 0, w = (n) => (n === 3 ? 3 * t : t), side = (n) => (n === 3 ? t : 0);
    if (left === 2 || right === 2) for (const s of [-1, 1]) {
      const turn = s < 0 ? up : down, by = up === 2 || down === 2 ? (turn ? o : -o) : 0, yy = my + s * o;
      if (left && (turn || !right)) g.fillRect(x, yy, mx + t - by - x, t);
      if (right && (turn || !left)) g.fillRect(mx + by, yy, x + cw - mx - by, t);
      if (left && right && !turn) g.fillRect(x, yy, cw, t);
    } else if (left || right) {
      const n = left || right, x0 = left ? x : mx;
      g.fillRect(x0, my - side(n), (right ? x + cw : mx + t) - x0, w(n));
    }
    if (up === 2 || down === 2) for (const s of [-1, 1]) {
      const turn = s < 0 ? left : right, by = left === 2 || right === 2 ? (turn ? o : -o) : 0, xx = mx + s * o;
      if (up && (turn || !down)) g.fillRect(xx, y, t, my + t - by - y);
      if (down && (turn || !up)) g.fillRect(xx, my + by, t, y + ch - my - by);
      if (up && down && !turn) g.fillRect(xx, y, t, ch);
    } else if (up || down) {
      const n = up || down, y0 = up ? y : my;
      g.fillRect(mx - side(n), y0, w(n), (down ? y + ch : my + t) - y0);
    }
  }
  function block(c, x, y) { // the parts of a cell that U+2580 to U+259F fill
    const part = (l, t, r, b) => {
      const x0 = Math.round(x + cw * l), y0 = Math.round(y + ch * t);
      g.fillRect(x0, y0, Math.round(x + cw * r) - x0, Math.round(y + ch * b) - y0);
    };
    if (c === 0x2580) part(0, 0, 1, 0.5);
    else if (c <= 0x2588) part(0, 1 - (c - 0x2580) / 8, 1, 1);
    else if (c <= 0x258f) part(0, 0, (0x2590 - c) / 8, 1);
    else if (c === 0x2590) part(0.5, 0, 1, 1);
    else if (c <= 0x2593) {
      g.globalAlpha *= [0.25, 0.5, 0.75][c - 0x2591];
      part(0, 0, 1, 1);
    } else if (c === 0x2594) part(0, 0, 1, 0.125);
    else if (c === 0x2595) part(0.875, 0, 1, 1);
    else {
      const q = [4, 8, 1, 13, 9, 7, 11, 2, 6, 14][c - 0x2596]; // 1 upper left, 2 upper right, 4 lower left, 8 lower right
      if (q & 1) part(0, 0, 0.5, 0.5);
      if (q & 2) part(0.5, 0, 1, 0.5);
      if (q & 4) part(0, 0.5, 0.5, 1);
      if (q & 8) part(0.5, 0.5, 1, 1);
    }
  }
  const chosen = (i) => picked && i >= Math.min(...picked) && i <= Math.max(...picked);
  function cell(i) {
    const r = Math.floor(i / cols), c = i % cols, x = c * cw, y = r * ch, at = i * 4, what = grid[at], style = grid[at + 3];
    let ink = color(grid[at + 1], plain[0]), paper = color(grid[at + 2], plain[1]);
    if (!!(style & REVERSE) !== !!chosen(i)) [ink, paper] = [paper, ink];
    if (cursor.on && lit && r === cursor.row && c === cursor.col) [ink, paper] = [paper, ink];
    if (what === 0) return; // the second half of a wide character: drawn with the first
    const wide = c + 1 < cols && grid[at + 4] === 0 ? 2 : 1;
    g.fillStyle = paper;
    g.fillRect(x, y, cw * wide, ch);
    if (what >= PICTURE) {
      const v = what - PICTURE, p = pictures.get(v >> 20);
      if (!p) return;
      const pr = (v >> 10) & 1023, pc = v & 1023, sw = p.canvas.width / p.cols, sh = p.canvas.height / p.rows;
      g.drawImage(p.canvas, pc * sw, pr * sh, sw, sh, x, y, cw, ch);
      return;
    }
    if (what === 32 && !(style & UNDER)) return;
    g.fillStyle = ink;
    if (style & DIM) g.globalAlpha = 0.6;
    if (LINES[what]) line(x, y, LINES[what]);
    else if (what >= 0x2580 && what <= 0x259f) block(what, x, y);
    else if (what !== 32) {
      g.font = `${style & BOLD ? "bold " : ""}${px * ratio}px ${FONT}`;
      const s = what >= CLUSTER ? strings[what - CLUSTER] || "" : String.fromCodePoint(what);
      if (what > 126) {
        const w = g.measureText(s).width, room = cw * wide;
        if (w > room * 1.05) { // (a symbol from some other font)
          g.save();
          g.translate(x, 0);
          g.scale(room / w, 1);
          g.fillText(s, 0, y + base);
          g.restore();
        } else g.fillText(s, x + (room - w) / 2, y + base);
      } else g.fillText(s, x, y + base);
    }
    if (style & UNDER) g.fillRect(x, y + Math.min(ch - 1, base + Math.round(2 * ratio)), cw * wide, Math.max(1, Math.round(ratio)));
    g.globalAlpha = 1;
  }
  function draw() {
    frame = 0;
    if (next) apply();
    const css = getComputedStyle(el);
    plain = [css.color, plain[1]];
    g.textBaseline = "alphabetic";
    for (const i of dirty) if (i < rows * cols) cell(i);
    dirty.clear();
    if (cols) el.style.background = color(grid[(Math.min(1, rows - 1) * cols) * 4 + 2], edge); // what is left over at the edges
  }
  const everything = () => {
    for (let i = 0; i < rows * cols; i++) dirty.add(i);
    soon();
  };
  function apply() {
    for (const m of next) {
      if (m.strings) strings.push(...m.strings);
      const fresh = new Set();
      for (const p of m.pictures) {
        if (p.gone) {
          if (p.id) pictures.delete(p.id);
          else pictures.clear();
          continue;
        }
        const old = pictures.get(p.id), c = old?.canvas.width === p.w && old.canvas.height === p.h ? old.canvas : Object.assign(document.createElement("canvas"), { width: p.w, height: p.h }), im = new ImageData(p.w, p.h);
        const to = new Uint32Array(im.data.buffer);
        for (let i = 0, j = 0; i < to.length; i++, j += 3) to[i] = 0xff000000 | (p.rgb[j + 2] << 16) | (p.rgb[j + 1] << 8) | p.rgb[j];
        c.getContext("2d").putImageData(im, 0, 0);
        pictures.set(p.id, { canvas: c, cols: p.cols, rows: p.rows });
        fresh.add(p.id);
      }
      const d = m.cells;
      for (let k = 0; k < d.length; k += 5) {
        const r = d[k] >> 12, c = d[k] & 4095, i = r * cols + c;
        if (r >= rows || c >= cols) continue;
        grid.set(d.subarray(k + 1, k + 5), i * 4);
        dirty.add(i);
      }
      if (fresh.size) for (let i = 0; i < rows * cols; i++) if (grid[i * 4] >= PICTURE && fresh.has((grid[i * 4] - PICTURE) >> 20)) dirty.add(i);
      dirty.add(cursor.row * cols + cursor.col);
      cursor = m.cursor;
      lit = true;
      dirty.add(cursor.row * cols + cursor.col);
      Object.assign(entry.style, { left: `${(cursor.col * cw) / ratio}px`, top: `${(cursor.row * ch) / ratio}px` }); // (where a keyboard shows what is being composed)
    }
    next = null;
  }
  const blink = setInterval(() => {
    if (!cursor.on || (!cursor.blink && lit) || el.hidden) return;
    lit = !lit || document.activeElement !== entry;
    dirty.add(cursor.row * cols + cursor.col);
    soon();
  }, 530);

  // ---- its size
  function measure() {
    ratio = window.devicePixelRatio || 1;
    g.font = `${px * ratio}px ${FONT}`;
    const m = g.measureText("M");
    cw = Math.max(4, Math.round(m.width));
    ch = Math.round(px * ratio * 1.25);
    base = Math.round((ch + (m.fontBoundingBoxAscent || px * ratio * 0.93) - (m.fontBoundingBoxDescent || px * ratio * 0.24)) / 2);
  }
  /** how many rows and columns there is room for, and the size of one in the page's pixels */
  const size = () => [clamp(Math.floor((el.clientHeight * ratio) / ch), 8, 300), clamp(Math.floor((el.clientWidth * ratio) / cw), 30, 500), Math.round(cw / ratio), Math.round(ch / ratio)];
  function fit() {
    if (el.hidden || !el.clientWidth) return;
    measure();
    const [r, c, w, ht] = size(), old = grid, [or, oc] = [rows, cols];
    if (r !== rows || c !== cols) {
      [rows, cols] = [r, c];
      grid = new Int32Array(r * c * 4);
      for (let i = 0; i < r * c; i++) grid.set([32, -1, -1, 0], i * 4);
      for (let y = 0; y < Math.min(or, r); y++) grid.set(old.subarray(y * oc * 4, (y * oc + Math.min(oc, c)) * 4), y * c * 4);
      picked = null;
      tell({ size: [r, c, w, ht] });
    }
    const [W, H] = [cols * cw, rows * ch];
    if (canvas.width !== W || canvas.height !== H) {
      Object.assign(canvas, { width: W, height: H });
      Object.assign(canvas.style, { width: `${W / ratio}px`, height: `${H / ratio}px` });
    }
    everything();
  }

  // ---- typing.  Keys with a name or with Ctrl or Alt come from keydown; characters from what lands in the entry, as
  // keyboards on a screen do not say which key it was.
  const key = (code, mods = 0) => tell({ key: [code, mods] });
  const HOLD = "\u200b\u200b"; // something for Backspace to take away
  const empty = () => {
    entry.value = HOLD;
    entry.setSelectionRange(HOLD.length, HOLD.length);
  };
  empty();
  const type = (s) => {
    for (const c of s) if (c !== "\u200b") key(c === "\n" ? 13 : c.codePointAt(0));
  };
  entry.addEventListener("keydown", (e) => {
    if (e.isComposing || e.metaKey) return; // (Cmd is for the menus)
    const k = keyOf(e);
    if (!k) return e.stopPropagation();
    e.preventDefault();
    e.stopPropagation();
    unpick();
    key(...k);
  });
  entry.addEventListener("beforeinput", (e) => {
    const code = /^insert(LineBreak|Paragraph)$/.test(e.inputType) ? 13 : e.inputType === "deleteContentBackward" && !e.isComposing ? 127 : 0;
    if (!code) return;
    e.preventDefault();
    key(code);
  });
  entry.addEventListener("input", (e) => {
    if (e.isComposing) return;
    type(entry.value);
    empty();
  });
  entry.addEventListener("compositionend", () => {
    type(entry.value);
    empty();
  });
  const paste = (text) => text && tell({ paste: text });
  entry.addEventListener("paste", (e) => {
    e.preventDefault();
    paste(e.clipboardData.getData("text/plain"));
  });

  // ---- pointing.  A mouse is a mouse.  With a finger: a tap is a click; moving it scrolls, but moves or sizes what is under it
  // when it starts on a frame or a scroll bar, or after it has been held still for a moment; held and lifted, it is the right button.
  const at = (e) => {
    const b = canvas.getBoundingClientRect(), k = canvas.width / (b.width || 1);
    return [clamp(Math.floor(((e.clientX - b.left) * k) / cw), 0, cols - 1), clamp(Math.floor(((e.clientY - b.top) * k) / ch), 0, rows - 1)];
  };
  const mods = (e) => (e.shiftKey ? SHIFT : 0) | (e.altKey ? META : 0) | (e.ctrlKey ? CTRL : 0);
  const point = (kind, [c, r], button = 0, m = 0) => tell({ pointer: [kind, c, r, button, m] });
  const framed = ([c, r]) => {
    const is = (x, ...chars) => chars.includes(String.fromCodePoint(Math.min(grid[(r * cols + x) * 4], 0x10ffff)));
    if (grid[(r * cols + c) * 4] >= 0x2500 && grid[(r * cols + c) * 4] <= 0x25ff) return true;
    for (let x = c; x >= 0; x--) {
      if (is(x, "┌", "╔", "╭")) return true;
      if (is(x, "│", "║", "┐", "╗")) return false;
    }
    return false;
  };
  let down = null, over = "";
  const unpick = () => {
    if (!picked) return;
    picked = null;
    everything();
  };
  const place = ([c, r]) => r * cols + c;
  canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    entry.focus({ preventScroll: true });
    if (down) return; // (a second finger)
    canvas.setPointerCapture(e.pointerId);
    const p = at(e);
    if (!mouse) {
      down = { id: e.pointerId, picking: true };
      picked = [place(p), place(p)];
      return everything();
    }
    down = { id: e.pointerId, p, last: p, x: e.clientX, y: e.clientY, button: e.button, finger: e.pointerType !== "mouse", mode: "" };
    if (down.finger) {
      down.timer = setTimeout(() => {
        if (down && !down.mode) {
          down.mode = "held";
          navigator.vibrate?.(15);
        }
      }, 450);
    } else {
      down.mode = "drag";
      point("PRESS", p, e.button, mods(e));
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    const p = at(e);
    if (!down) {
      if (mouse && e.pointerType === "mouse" && String(p) !== over) {
        over = String(p);
        point("MOVE", p, 3, mods(e));
      }
      return;
    }
    if (e.pointerId !== down.id) return;
    if (down.picking) {
      picked[1] = place(p);
      return everything();
    }
    if (down.mode === "" || down.mode === "held") {
      if (Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8) return;
      if (down.mode === "held" || framed(down.p)) {
        point("PRESS", down.p, 0, 0);
        down.mode = "drag";
      } else down.mode = "scroll";
      clearTimeout(down.timer);
    }
    if (down.mode === "scroll") {
      for (; p[1] !== down.last[1]; down.last = [p[0], down.last[1] + Math.sign(p[1] - down.last[1])]) point(p[1] > down.last[1] ? "WHEEL-UP" : "WHEEL-DOWN", down.p, 0, 0);
    } else if (String(p) !== String(down.last)) {
      down.last = p;
      point("DRAG", p, down.button, mods(e));
    }
  });
  const lift = (e) => {
    if (!down || e.pointerId !== down.id) return;
    const d = down, p = at(e);
    clearTimeout(d.timer);
    down = null;
    over = "";
    if (d.picking) {
      if (picked && picked[0] !== picked[1]) copy(pickedText());
      else unpick();
    } else if (d.mode === "drag") point("RELEASE", p, d.button, mods(e));
    else if (e.type === "pointerup" && d.mode !== "scroll") {
      const button = d.mode === "held" ? 2 : 0;
      point("MOVE", d.p, 3, 0); // (so that the line at the bottom says what is there)
      point("PRESS", d.p, button, 0);
      point("RELEASE", d.p, button, 0);
    }
  };
  canvas.addEventListener("pointerup", lift);
  canvas.addEventListener("pointercancel", lift);
  canvas.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
  let turned = 0;
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (!mouse) return;
    const unit = e.deltaMode === 1 ? 1 : e.deltaMode === 2 ? rows : ratio / ch;
    turned = Math.sign(turned) === -Math.sign(e.deltaY) ? 0 : turned;
    turned += (e.deltaY * unit) / 3; // (a turn moves some lines)
    for (let n = 0; Math.abs(turned) >= 1 && n < 10; n++, turned -= Math.sign(turned)) point(turned > 0 ? "WHEEL-DOWN" : "WHEEL-UP", at(e), 0, mods(e));
  }, { passive: false });

  /** the text that has been chosen (when the window system leaves that to the terminal: F11) */
  function pickedText() {
    if (!picked) return "";
    const out = [], [a, b] = [Math.min(...picked), Math.max(...picked)];
    for (let r = Math.floor(a / cols); r <= Math.floor(b / cols); r++) {
      let s = "";
      for (let i = Math.max(a, r * cols); i <= Math.min(b, r * cols + cols - 1); i++) {
        const what = grid[i * 4];
        s += what >= PICTURE ? " " : what >= CLUSTER ? strings[what - CLUSTER] : what ? String.fromCodePoint(what) : "";
      }
      out.push(s.trimEnd());
    }
    return out.join("\n");
  }
  new ResizeObserver(fit).observe(el);
  measure();
  return {
    el, entry, key, paste, fit, size, pickedText,
    /** forget what was shown (for a new worker) */
    clear() {
      strings.length = 0;
      pictures.clear();
      next = null;
      [rows, cols] = [0, 0];
      grid = new Int32Array(0);
      mouse = true;
      picked = null;
    },
    cells(m) {
      (next ||= []).push(m);
      soon();
    },
    mouse(on) {
      mouse = on;
      canvas.style.cursor = on ? "default" : "text";
      unpick();
    },
    /** the paper where a program asks for none (NeoGenera always does) */
    ground(c) {
      edge = plain[1] = c;
      everything();
    },
    font(n) {
      px = n;
      fit();
    },
    end: () => clearInterval(blink),
    /** (for trying it) the text of a row */
    row: (r) => Array.from({ length: cols }, (_, c) => ((w) => (w >= PICTURE ? "▒" : w >= CLUSTER ? strings[w - CLUSTER] : String.fromCodePoint(w)))(grid[(r * cols + c) * 4] || 0)).join(""),
  };
}
