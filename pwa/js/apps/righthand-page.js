// Right-Hand Piano's page of music, as letters or on the staff, and its keyboard.  They are drawn
// from a layout that says where everything went, so that a touch can be told what it touched.
import { nameOf } from "./righthand-music.js";

export const INK = "#2a2530", PALE = "#8d8796", TUNE = "#1f6fd6", QUICK = "#d9742b", GOOD = "#2f9a55", BAD = "#d6354b";
const SANS = "Helvetica, Arial, sans-serif";
export const pretty = (s) => s.replace(/([A-G])#/g, "$1♯").replace(/([A-G])b/g, "$1♭").replace(/'/g, "’");
const BLACK = [1, 3, 6, 8, 10], isBlack = (n) => BLACK.includes(n % 12);

// --------------------------------------------------------------------------
// The layout: rows of bars, bars of marks
// --------------------------------------------------------------------------
/** {rows: [{y, h, line, bars: [{x, w, bar, marks}]}], height, k}.  A mark: {x, w, t, ev, text…}. */
export function layout(g, piece, width, { staff = false, fingers = true, chords = true } = {}) {
  const { music, text } = piece, bars = music.bars.map((b, i) => ({ bar: i, line: b.line, marks: [] }));
  let t = 0, b = 0, ev = -1;
  // what there is in each bar, in order
  const put = (m) => bars[b].marks.push({ t, ...m });
  const thing = (it, beats, grace = it.grace) => {
    while (b < bars.length - 1 && t >= music.bars[b + 1].t - 1e-6) b++;
    if (it.kind === "note") ev++;
    const quick = grace.length ? `{${grace.map((n) => n.name).join(" ")}}` : "", own = it.at ? text.slice(...it.at).replace(/^\s*\{[^}]*\}\s*/, "") : "";
    put({ kind: it.kind, ev: it.kind === "rest" ? -1 : ev, starts: it.kind === "note", quick: pretty(quick), text: pretty(it.kind === "hold" ? "–" : own), beats });
    t += beats;
  };
  for (const it of music.items) {
    if (it.kind === "group") {
      const all = it.items.reduce((s, q) => s + q.beats, 0);
      while (b < bars.length - 1 && t >= music.bars[b + 1].t - 1e-6) b++;
      const first = bars[b].marks.length;
      it.items.forEach((q, n) => thing(q, (it.beats * q.beats) / all, n ? q.grace : [...it.grace, ...q.grace]));
      bars[b].marks[first].open = true;
      bars[b].marks.at(-1).shut = true;
    } else if (it.beats) thing(it, it.beats);
  }
  const size = 18, letter = `${size}px ${SANS}`, small = `${size - 5}px ${SANS}`, gap = 11, grand = staff && music.events.some((e) => [...e.notes, ...e.grace].some((n) => n < 57));
  for (const bar of bars) {
    if (staff) bar.marks = bar.marks.filter((m, i) => m.kind !== "hold" || i === 0); // (a hold shows only where it crosses into a bar)
    let x = staff ? 12 : 8;
    for (const m of bar.marks) {
      const e = music.events[m.ev];
      if (staff) {
        m.quickW = m.starts ? e.grace.length * 13 + (e.grace.length ? 5 : 0) : 0;
        const sharp = m.ev >= 0 && e.names.some((n) => /[#b]/.test(n)) ? 9 : 0;
        x += m.quickW + sharp;
        m.x = x;
        m.w = 15;
        x += 15 + Math.max(10, Math.min(44, Math.sqrt(m.kind === "note" ? e.d : m.beats) * 19));
      } else {
        g.font = small;
        m.quickW = m.quick ? g.measureText(m.quick).width + 1 : 0;
        g.font = letter;
        m.x = x + (m.open ? 6 : 0);
        m.w = g.measureText(m.text).width + m.quickW;
        x = m.x + m.w + (m.shut ? 6 : 0) + (bar.marks[bar.marks.indexOf(m) + 1] && !m.shut && inGroup(bar.marks, m) ? 6 : 15);
      }
    }
    bar.w = Math.max(x + (staff ? 2 : -1), 44);
  }
  const lead = staff ? 58 : 6, widest = Math.max(...bars.map((q) => q.w)), k = Math.min(1, (width - lead - 8) / widest), room = (width - 8) / k - lead;
  const rows = [], withChords = chords && !!piece.chords, ledger = staff ? spread(music, grand, gap / 2) : 0;
  const rowH = staff ? ledger.above + 4 * gap + (grand ? 5.6 * gap + 4 * gap : 0) + ledger.below + (fingers ? 16 : 4) + (withChords ? 16 : 4) : (withChords ? 17 : 4) + size + 8 + (fingers ? 15 : 0) + 8;
  let used = Infinity;
  for (const bar of bars) {
    if (used + bar.w > room || bar.line !== rows.at(-1).line) {
      rows.push({ y: 6 + rows.length * rowH, h: rowH, line: bar.line, bars: [] });
      used = 0;
    }
    bar.x = lead + used;
    used += bar.w;
    rows.at(-1).bars.push(bar);
  }
  return { rows, height: 12 + rows.length * rowH, k, size, small, letter, gap, grand, staff, fingers, withChords, lead, ledger, width: width / k };
}
function inGroup(marks, m) {
  const i = marks.indexOf(m);
  for (let j = i; j >= 0; j--) {
    if (marks[j].open) return true;
    if (j < i && marks[j].shut) return false;
  }
  return false;
}
/** steps of the staff above the lowest C there is a name for */
const LETTERS = "CDEFGAB";
export const stepOf = (name) => LETTERS.indexOf(name[0]) + 7 * ((name.match(/'/g) || []).length - (name.match(/,/g) || []).length); // 0 is middle C
/** the room notes need above the treble staff and below the lowest */
function spread(music, grand, half) {
  let top = 10, low = grand ? -10 : 2;
  for (const e of music.events) for (const n of [...e.names, ...e.graceNames]) {
    top = Math.max(top, stepOf(n));
    low = Math.min(low, stepOf(n));
  }
  return { above: 12 + (top - 10) * half, below: 14 + ((grand ? -10 : 2) - low) * half };
}

// --------------------------------------------------------------------------
// Drawing it
// --------------------------------------------------------------------------
/** state: {now: index of the event to play, results: [good|part|missed], from, upto: the beats being practised} */
export function drawPage(g, L, piece, state, scroll) {
  const { music } = piece;
  g.save();
  g.scale(L.k, L.k);
  g.translate(0, -scroll / L.k);
  g.textBaseline = "alphabetic";
  for (const row of L.rows) {
    const dim = state.upto !== undefined && !row.bars.some((q) => music.bars[q.bar].t >= state.from - 1e-6 && music.bars[q.bar].t < state.upto - 1e-6);
    g.globalAlpha = dim ? 0.32 : 1;
    const base = L.staff ? row.y + (L.withChords ? 16 : 4) + L.ledger.above + 4 * L.gap : row.y + (L.withChords ? 17 : 4) + L.size;
    if (L.staff) staffLines(g, L, row, base, row === L.rows[0] ? piece : null);
    for (const bar of row.bars) {
      if (L.withChords) chordNames(g, L, row, bar, piece);
      const bent = {};
      for (const m of bar.marks) {
        const e = music.events[m.ev], x = bar.x + m.x, on = m.ev >= 0 && m.ev === state.now, res = m.starts && state.results?.[m.ev];
        if (on) {
          g.fillStyle = "#ffe08a";
          const y = L.staff ? base - 4 * L.gap - L.ledger.above + 2 : base - L.size - 1;
          g.fillRect(x - (m.quickW && L.staff ? m.quickW : 0) - 4, y, m.w + 8 + (L.staff ? m.quickW : 0), row.y + row.h - y - 4);
        }
        const ink = res ? { good: GOOD, part: QUICK, missed: BAD }[res] : INK;
        if (L.staff) staffMark(g, L, m, e, x, base, ink, piece, bar, bent);
        else {
          g.fillStyle = PALE;
          g.font = L.letter;
          if (m.open) g.fillText("(", x - 7, base);
          if (m.shut) g.fillText(")", x + m.w + 1, base);
          if (m.quick) {
            g.font = L.small;
            g.fillStyle = QUICK;
            g.fillText(m.quick, x, base);
          }
          g.font = L.letter;
          g.fillStyle = m.kind === "note" ? ink : PALE;
          g.fillText(m.text, x + m.quickW, base);
        }
        if (L.fingers && m.starts && e.fingers.length) {
          g.fillStyle = PALE;
          g.font = `11px ${SANS}`;
          g.textAlign = "center";
          g.fillText(e.fingers.join(" "), x + (L.staff ? 6 : m.quickW + (m.w - m.quickW) / 2), L.staff ? row.y + row.h - 6 : base + 16);
          g.textAlign = "left";
        }
      }
      if (!L.staff) {
        g.fillStyle = "#c9c3d0";
        g.fillRect(bar.x + bar.w - 4, base - L.size + 2, 1.2, L.size + 4);
      }
    }
  }
  g.restore();
}
function chordNames(g, L, row, bar, piece) {
  const names = (piece.chords.split("|")[bar.bar] || "").trim().split(/\s+/).filter(Boolean), at = piece.music.bars[bar.bar];
  g.font = `italic 12px ${SANS}`;
  g.fillStyle = "#7a5aa6";
  names.forEach((n, i) => {
    const t = at.t + (i * at.beats) / names.length, m = bar.marks.find((q) => q.t >= t - 1e-6) || bar.marks.at(-1);
    if (m) g.fillText(n.replace("#", "♯").replace(/^([A-G])b/, "$1♭"), bar.x + m.x + (L.staff ? 0 : m.quickW), row.y + 12);
  });
}

// ---- the staff
const yOf = (L, base, step) => (step >= 0 || !L.grand ? base - ((step - 2) * L.gap) / 2 : base + 5.6 * L.gap - ((step + 2) * L.gap) / 2); // (base is the lowest treble line, E)
function staffLines(g, L, row, base, first) {
  const right = row.bars.at(-1).x + row.bars.at(-1).w, tall = L.grand ? 9.6 * L.gap : 0;
  g.fillStyle = "#a9a3b0";
  for (let i = 0; i < 5; i++) {
    g.fillRect(4, base - i * L.gap - 0.5, right - 4, 1);
    if (L.grand) g.fillRect(4, base + tall - i * L.gap - 0.5, right - 4, 1);
  }
  g.fillRect(4, base - 4 * L.gap, 1.4, 4 * L.gap + tall);
  for (const q of row.bars) g.fillRect(q.x + q.w - 1, base - 4 * L.gap, 1.2, 4 * L.gap + tall);
  g.fillStyle = g.strokeStyle = INK;
  trebleClef(g, 19, base - L.gap, L.gap);
  if (L.grand) bassClef(g, 8, base + tall - 3 * L.gap, L.gap);
  if (!first?.m) return;
  const [n, d] = first.unit === 0.25 ? [first.m / 2, 8] : [first.m, first.unit === 0.5 ? 8 : 4];
  g.font = `bold ${L.gap * 2}px Georgia, serif`;
  g.textAlign = "center";
  for (const y of L.grand ? [base, base + tall] : [base]) {
    g.fillText(n, 46, y - 2.25 * L.gap);
    g.fillText(d, 46, y - 0.25 * L.gap);
  }
  g.textAlign = "left";
}
/** the curl goes round the line of G, at y */
export function trebleClef(g, x, y, s) {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.lineWidth = 0.19;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(0.1, 0.42);
  g.bezierCurveTo(-0.62, 0.3, -0.5, -0.62, 0.18, -0.62);
  g.bezierCurveTo(1.08, -0.62, 1.15, 0.98, 0.05, 1);
  g.bezierCurveTo(-1.45, 1, -1.5, -0.75, -0.55, -1.75);
  g.bezierCurveTo(0.2, -2.55, 0.75, -3.05, 0.55, -4);
  g.bezierCurveTo(0.35, -4.7, -0.25, -4, -0.2, -3);
  g.lineTo(0.42, 1.85);
  g.bezierCurveTo(0.45, 2.65, -0.55, 2.75, -0.62, 2.1);
  g.stroke();
  g.beginPath();
  g.arc(-0.42, 2.05, 0.24, 0, 7);
  g.fill();
  g.restore();
}
/** the dots stand on either side of the line of F, at y */
export function bassClef(g, x, y, s) {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.lineWidth = 0.24;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(0.05, 0.05);
  g.bezierCurveTo(-0.1, -1.2, 1.75, -1.35, 1.75, 0.2);
  g.bezierCurveTo(1.75, 1.4, 0.8, 2.1, -0.15, 2.5);
  g.stroke();
  for (const [a, b, r] of [[0.2, 0, 0.29], [2.25, -0.5, 0.16], [2.25, 0.5, 0.16]]) {
    g.beginPath();
    g.arc(a, b, r, 0, 7);
    g.fill();
  }
  g.restore();
}
const LENGTHS = [[4, 0, 0], [3, 1, 1], [2, 1, 0], [1.5, 2, 1], [1, 2, 0], [0.75, 3, 1], [0.5, 3, 0], [0.375, 4, 1], [0.25, 4, 0]]; // crotchets; kind (0 no stem, 1 open, 2 filled, 3 a flag, 4 two); dot
function staffMark(g, L, m, e, x, base, ink, piece, bar, bent) {
  const unit = piece.unit || 1, end = piece.music.bars[bar.bar].t + piece.music.bars[bar.bar].beats;
  g.fillStyle = g.strokeStyle = m.kind === "rest" ? PALE : ink;
  if (m.kind === "rest" || !e) return restMark(g, x + 4, base - 2 * L.gap, L.gap, m.beats * unit);
  if (m.kind === "hold" && e.t + e.d <= m.t + 1e-6) return;
  const lasts = (Math.min(end, e.t + e.d) - m.t) * unit, [, kind, dot] = LENGTHS.find((q) => q[0] <= lasts + 1e-6) || LENGTHS.at(-1), at = e.names.map((n) => [stepOf(n), n]);
  if (m.starts) e.graceNames.forEach((n, i) => {
    g.fillStyle = g.strokeStyle = QUICK;
    head(g, L, x - m.quickW + i * 13, base, stepOf(n), n, 2, 0.72, bent);
    const y = yOf(L, base, stepOf(n));
    g.fillRect(x - m.quickW + i * 13 + 7.4, y - 20, 1, 20);
    g.fillStyle = g.strokeStyle = ink;
  });
  let shifted = -99;
  for (const [step, n] of at) {
    const beside = step - shifted === 1; // (two notes a step apart don't fit above each other)
    head(g, L, x + (beside ? 11 : 0), base, step, m.starts ? n : n.replace(/[#b]/, ""), kind, 1, bent);
    shifted = beside ? -99 : step;
    if (dot) {
      g.beginPath();
      g.arc(x + 17 + (beside ? 11 : 0), yOf(L, base, step) - (step % 2 ? 0 : L.gap / 3), 1.7, 0, 7);
      g.fill();
    }
    if (!m.starts) { // tied from the bar before
      g.lineWidth = 1.2;
      g.beginPath();
      g.moveTo(x - 14, yOf(L, base, step) + 7);
      g.quadraticCurveTo(x - 6, yOf(L, base, step) + 12, x + 2, yOf(L, base, step) + 7);
      g.stroke();
    }
  }
  if (!kind) return;
  // stems, for the notes of each staff
  for (const part of L.grand ? [at.filter((q) => q[0] >= 0), at.filter((q) => q[0] < 0)] : [at]) {
    if (!part.length) continue;
    const mid = part[0][0] >= 0 || !L.grand ? 6 : -6, down = (part[0][0] + part.at(-1)[0]) / 2 >= mid, a = yOf(L, base, part[0][0]), b = yOf(L, base, part.at(-1)[0]);
    const sx = down ? x + 0.6 : x + 11, tip = down ? a + 3.1 * L.gap : b - 3.1 * L.gap;
    g.fillRect(sx, Math.min(tip, down ? b : tip), 1.3, down ? tip - b : a - tip);
    for (let f = 0; f < kind - 2; f++) {
      const y = tip + (down ? -f * 6 : f * 6), s = down ? -1 : 1;
      g.lineWidth = 1.8;
      g.beginPath();
      g.moveTo(sx + 0.6, y);
      g.quadraticCurveTo(sx + 1, y + 7 * s, sx + 8, y + 15 * s);
      g.stroke();
    }
  }
}
function head(g, L, x, base, step, name, kind, size, bent) {
  const y = yOf(L, base, step), r = (L.gap / 2) * size, treble = step >= 0 || !L.grand;
  // short lines for notes off the staff
  const [low, high] = treble ? [0, 12] : [-12, 0];
  const line = (s) => g.fillRect(x - 3, yOf(L, base, s) - 0.5, 18 * size, 1);
  for (let s = low; s >= step; s -= 2) line(s);
  for (let s = high; s <= step; s += 2) if (treble) line(s);
  g.save();
  g.translate(x + 6 * size, y);
  g.rotate(-0.32);
  g.beginPath();
  g.ellipse(0, 0, r * 1.28, r * 0.88, 0, 0, 7);
  kind >= 2 ? g.fill() : ((g.lineWidth = 1.7), g.stroke());
  g.restore();
  const sign = /#/.test(name) ? "♯" : /b/.test(name) ? "♭" : bent[step] ? "♮" : "";
  bent[step] = /[#b]/.test(name);
  if (sign) {
    g.font = `${16 * size}px ${SANS}`;
    g.fillText(sign, x - 10 * size, y + 5 * size);
  }
}
function restMark(g, x, y, s, lasts) {
  if (lasts >= 2) return g.fillRect(x, lasts >= 4 ? y - s : y - s / 2, 12, s / 2);
  g.lineWidth = 2;
  g.beginPath();
  if (lasts >= 1) {
    g.moveTo(x + 1, y - 1.4 * s);
    g.lineTo(x + 7, y - 0.6 * s);
    g.lineTo(x + 2, y);
    g.lineTo(x + 8, y + 0.8 * s);
    g.quadraticCurveTo(x - 1, y + 0.5 * s, x + 5, y + 1.5 * s);
  } else {
    g.arc(x + 2, y - 0.5 * s, 1.4, 0, 7);
    g.moveTo(x + 2, y - 0.3 * s);
    g.quadraticCurveTo(x + 6, y - 0.1 * s, x + 8, y - 0.7 * s);
    g.lineTo(x + 4, y + s);
  }
  g.stroke();
}
/** one note to read, large, in the middle */
export function drawNote(g, name, w, ht) {
  const gap = Math.min(16, ht / 14), step = stepOf(name), low = step < 0, L = { gap, grand: false }, base = ht / 2 + 2 * gap, left = w / 2 - 8 * gap;
  const shown = low ? step + 12 : step; // (on the bass staff, the lowest line is G, ten below E)
  g.fillStyle = "#a9a3b0";
  for (let i = 0; i < 5; i++) g.fillRect(left, base - i * gap - 0.5, 16 * gap, 1.2);
  g.fillStyle = g.strokeStyle = INK;
  if (low) bassClef(g, left + gap, base - 3 * gap, gap);
  else trebleClef(g, left + 1.7 * gap, base - gap, gap);
  const y = base - ((shown - 2) * gap) / 2, x = w / 2 + gap;
  for (let s = 0; s >= shown; s -= 2) g.fillRect(x - 1.4 * gap, base - ((s - 2) * gap) / 2 - 0.5, 2.8 * gap, 1.2);
  for (let s = 12; s <= shown; s += 2) g.fillRect(x - 1.4 * gap, base - ((s - 2) * gap) / 2 - 0.5, 2.8 * gap, 1.2);
  g.beginPath();
  g.ellipse(x, y, gap * 0.66, gap * 0.46, -0.32, 0, 7);
  g.fill();
  shown >= 6 ? g.fillRect(x - 0.64 * gap, y, 1.6, 3.2 * gap) : g.fillRect(x + 0.56 * gap, y - 3.2 * gap, 1.6, 3.2 * gap);
  return L;
}

// --------------------------------------------------------------------------
// The keyboard
// --------------------------------------------------------------------------
export const LOWEST = 36, HIGHEST = 96, MAP = 13; // five octaves, from C,, up; MAP is the height of the strip above
const WHITES = [];
for (let n = LOWEST; n <= HIGHEST; n++) if (!isBlack(n)) WHITES.push(n);
export const WHITES_SHOWN = WHITES.length;
/** view: {from: the first white key shown (may be a fraction), size: the width of one} */
export function viewFor(notes, w, least = 27) {
  const low = Math.min(60, ...notes), high = Math.max(72, ...notes), a = WHITES.findLastIndex((n) => n <= low), b = WHITES.findIndex((n) => n >= high);
  const span = b - a + 1, want = Math.max(15, span + 2), size = Math.max(least, w / Math.min(WHITES.length, want));
  return { size, from: keep((a + b + 1 - w / size) / 2, w, size) };
}
export const keep = (from, w, size) => Math.max(0, Math.min(WHITES.length - w / size, from));
const leftOf = (n, v) => {
  const i = WHITES.indexOf(n);
  return i >= 0 ? (i - v.from) * v.size : (WHITES.indexOf(n - 1) + 1 - v.from) * v.size - v.size * 0.3 + { 1: -0.06, 3: 0.06, 6: -0.08, 8: 0, 10: 0.08 }[n % 12] * v.size;
};
/** the key at a place, or null */
export function keyAt(x, y, v, ht) {
  if (y < MAP) return null;
  const tall = MAP + (ht - MAP) * 0.62, i = Math.floor(x / v.size + v.from), white = WHITES[i];
  if (white === undefined) return null;
  if (y < tall) for (const n of [white - 1, white + 1]) if (n > LOWEST && n < HIGHEST && isBlack(n)) {
    const l = leftOf(n, v);
    if (x >= l && x <= l + v.size * 0.6) return n;
  }
  return white;
}
/** state: {down: Set, wanted: Map(midi → {finger, quick}), wrong: Map, names: "all"|"c"|"none", flat} */
export function drawKeys(g, w, ht, v, state) {
  const h = ht - MAP, tall = h * 0.62, tint = (n, plain) => (state.wrong.has(n) ? "#f0929e" : state.down.has(n) ? "#a8d0a0" : state.wanted.has(n) ? (state.wanted.get(n).quick ? "#ffd9b8" : "#c3ddfb") : plain);
  g.fillStyle = "#3a3540";
  g.fillRect(0, 0, w, ht);
  // the strip: all the keys, and which of them are below
  const k = w / WHITES.length;
  g.fillStyle = "#6d6675";
  g.fillRect(0, 2, w, MAP - 5);
  g.fillStyle = "#e9e4ee";
  g.fillRect(v.from * k, 2, (w / v.size) * k, MAP - 5);
  for (const n of state.wanted.keys()) {
    g.fillStyle = TUNE;
    g.fillRect(((leftOf(n, { from: 0, size: 1 }) + 0.2) * k), 2, Math.max(3, k * 0.6), MAP - 5);
  }
  const mark = (n, x, wide, y) => {
    const m = state.wanted.get(n);
    if (!m) return;
    const r = Math.min(11, wide * 0.42);
    g.fillStyle = m.quick ? QUICK : TUNE;
    g.beginPath();
    g.arc(x + wide / 2, y, r, 0, 7);
    g.fill();
    if (m.finger) {
      g.fillStyle = "#fff";
      g.font = `bold ${Math.round(r * 1.35)}px ${SANS}`;
      g.fillText(m.finger, x + wide / 2, y + r * 0.48);
    }
  };
  g.save();
  g.translate(0, MAP);
  g.textAlign = "center";
  g.textBaseline = "alphabetic";
  for (const n of WHITES) {
    const x = leftOf(n, v);
    if (x > w || x + v.size < 0) continue;
    g.fillStyle = tint(n, "#fdfcfa");
    g.fillRect(x + 0.5, 0, v.size - 1, h - 1);
    const c = n % 12 === 0;
    if (state.names === "all" || (state.names === "c" && c)) {
      g.fillStyle = c ? "#6a4b98" : "#8d8796";
      g.font = `${c ? "bold " : ""}${Math.min(13, v.size * 0.45)}px ${SANS}`;
      g.fillText(v.size > 24 ? pretty(nameOf(n)) : nameOf(n)[0], x + v.size / 2, h - 7);
    }
    if (n === 60) {
      g.fillStyle = "#6a4b98";
      g.fillRect(x + v.size / 2 - 5, h - 4, 10, 2);
    }
    mark(n, x, v.size, h * 0.76 - 2);
  }
  for (let n = LOWEST; n < HIGHEST; n++) if (isBlack(n)) {
    const x = leftOf(n, v), wide = v.size * 0.6;
    if (x > w || x + wide < 0) continue;
    g.fillStyle = "#1c1820";
    g.fillRect(x, 0, wide, tall);
    g.fillStyle = tint(n, "#4a4452");
    g.fillRect(x + 1.5, 0, wide - 3, tall - 5);
    mark(n, x, wide, tall - 16);
  }
  g.restore();
}
export const say = (n, flat) => pretty(nameOf(n, flat));
