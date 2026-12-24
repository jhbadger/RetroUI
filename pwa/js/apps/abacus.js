// Abacus: a soroban and a suanpan to use and to learn on.
import { make_font } from "../tkcanvas.js";
import { getTheme } from "../theme.js";
import { Button, Field, Label, Radio, Stage, Var, h, row, soon, spring } from "../ui.js";
import { alert, dialog } from "../dialogs.js";
import { helpWindow } from "./common.js";

const STYLES = { soroban: [1, 4, "Soroban (Japan: 1 + 4 beads)"], suanpan: [2, 5, "Suanpan (China: 2 + 5 beads)"] };
const BIG = (n) => BigInt(n);

// --------------------------------------------------------------------------
// The abacus.  units() is the number in the smallest unit it shows, a BigInt.
// --------------------------------------------------------------------------
export class Abacus {
  constructor(style = "soroban", rods = 13, decimals = 0) {
    Object.assign(this, { style: STYLES[style] ? style : "soroban", rods, decimals: Math.max(0, Math.min(4, decimals, rods - 1)) });
    this.clear();
  }
  clear() {
    this.h = Array(this.rods).fill(0);
    this.e = Array(this.rods).fill(0);
  }
  get heaven() {
    return STYLES[this.style][0];
  }
  get earth() {
    return STYLES[this.style][1];
  }
  get max() {
    return 5 * this.heaven + this.earth;
  }
  get unitRod() {
    return this.rods - 1 - this.decimals;
  }
  place(rod) {
    return this.unitRod - rod;
  }
  digit(rod) {
    return 5 * this.h[rod] + this.e[rod];
  }
  get digits() {
    return this.h.map((_, i) => this.digit(i));
  }
  units() {
    return this.digits.reduce((n, v) => n * 10n + BIG(v), 0n);
  }
  setDigit(rod, v) {
    this.h[rod] = Math.min(this.heaven, Math.floor(v / 5));
    this.e[rod] = v - 5 * this.h[rod];
  }
  setUnits(n) {
    n = BIG(n);
    if (n < 0n || n >= 10n ** BIG(this.rods)) return false;
    [...String(n).padStart(this.rods, "0")].forEach((c, i) => this.setDigit(i, +c));
    return true;
  }
  // A bead away from the beam goes to it, taking the ones between along.
  clickHeaven(rod, bead) {
    this.h[rod] = bead < this.h[rod] ? bead : bead + 1;
  }
  clickEarth(rod, bead) {
    this.e[rod] = bead < this.e[rod] ? bead : bead + 1;
  }
  reshape(style, rods, decimals) {
    const n = this.units(), was = this.decimals;
    Object.assign(this, { style, rods, decimals: Math.max(0, Math.min(4, decimals, rods - 1)) });
    this.clear();
    this.setUnits((n * 10n ** BIG(this.decimals)) / 10n ** BIG(was));
  }
}

const PLACES = { 0: "ones", 1: "tens", 2: "hundreds", 3: "thousands", 4: "ten thousands", 5: "hundred thousands", 6: "millions", 7: "ten millions", 8: "hundred millions", 9: "billions", 10: "ten billions", 11: "hundred billions", 12: "trillions", 13: "ten trillions", 14: "hundred trillions", 15: "quadrillions", 16: "ten quadrillions", "-1": "tenths", "-2": "hundredths", "-3": "thousandths", "-4": "ten-thousandths" };
const split = (n, dec) => {
  const t = String(n).padStart(dec + 1, "0");
  return dec ? [t.slice(0, -dec), t.slice(-dec)] : [t, ""];
};
const commas = (s) => String(s).replace(/\B(?=(\d{3})+$)/g, ",");
export const formatUnits = (n, dec) => {
  const [w, f] = split(n, dec);
  return commas(w) + (dec ? "." + f : "");
};
const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS = "  twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const GROUPS = ["", " thousand", " million", " billion", " trillion", " quadrillion"];
export function words(n, dec = 0) {
  const [w, f] = split(n, dec), out = [];
  const gs = commas(w).split(",");
  gs.forEach((g, i) => {
    let v = +g;
    if (!v) return;
    const ws = [];
    if (v >= 100) ws.push(ONES[Math.floor(v / 100)] + " hundred");
    v %= 100;
    if (v >= 20) ws.push(TENS[Math.floor(v / 10)] + (v % 10 ? "-" + ONES[v % 10] : ""));
    else if (v) ws.push(ONES[v]);
    out.push(ws.join(" ") + GROUPS[gs.length - 1 - i]);
  });
  return (out.join(" ") || "zero") + (dec ? " point " + [...f].map((c) => ONES[c]).join(" ") : "");
}
const worth = (v, p) => (p >= 0 ? commas(BIG(v) * 10n ** BIG(p)) : (v * 10 ** p).toFixed(-p));

// --------------------------------------------------------------------------
// Lessons.  A step is {pos, before, after, text}; pos 0 is the smallest unit.
// --------------------------------------------------------------------------
function moves(before, after) {
  const dh = Math.floor(after / 5) - Math.floor(before / 5), de = (after % 5) - (before % 5), s = (n) => (n === 1 ? "" : "s"), parts = [];
  if (dh > 0) parts.push("push the heaven bead down to the beam (+5)");
  if (dh < 0) parts.push("lift the heaven bead away from the beam (−5)");
  if (de > 0) parts.push(`push up ${de} earth bead${s(de)} (+${de})`);
  if (de < 0) parts.push(`push away ${-de} earth bead${s(-de)} (−${-de})`);
  return parts.join(" and ") || "leave the beads";
}
const five = (a, b) => (Math.floor(b / 5) - Math.floor(a / 5)) * ((b % 5) - (a % 5)) < 0;
export function lesson(abacus, op, n) {
  const ds = abacus.digits.reverse(), steps = [];
  const put = (pos, after, text) => {
    steps.push({ pos, before: ds[pos], after, text });
    ds[pos] = after;
  };
  const add = (pos, v, carry = false) => {
    if (pos >= ds.length) throw new Error("the answer does not fit on the abacus");
    const cur = ds[pos], total = cur + v, what = carry ? "Carry 1" : `Add ${v}`;
    if (total <= 9) return put(pos, total, `${what}${five(cur, total) ? `, using the 5-complement (${v} is +5 −${5 - v})` : ""}: ${moves(cur, total)}.`);
    add(pos + 1, 1, true);
    put(pos, total - 10, `${what}, using the 10-complement (${v} is +10 −${10 - v}; the +10 is the carry of 1 to the next rod): ${moves(cur, total - 10)}.`);
  };
  const sub = (pos, v, borrow = false) => {
    if (pos >= ds.length) throw new Error("the abacus can't show a negative number");
    const cur = ds[pos];
    if (cur >= v) return put(pos, cur - v, `${borrow ? "Take back the 1 borrowed" : `Take away ${v}`}${five(cur, cur - v) ? `, using the 5-complement (${v} is −5 +${5 - v})` : ""}: ${moves(cur, cur - v)}.`);
    const after = cur + 10 - v;
    sub(pos + 1, 1, true);
    put(pos, after, borrow ? `This rod has nothing to lend, so it borrows 1 from the next rod and shows ${after} (−1 is −10 +${10 - v}): ${moves(cur, after)}.`
      : `Take away ${v}, using the 10-complement (${v} is −10 +${10 - v}; the −10 is the 1 borrowed from the next rod): ${moves(cur, after)}.`);
  };
  if (op !== "add" && n > abacus.units()) throw new Error("the abacus can't show a negative number");
  const s = String(n);
  [...s].forEach((c, i) => +c && (op === "add" ? add : sub)(s.length - 1 - i, +c));
  return steps;
}
export function parseAmount(text, dec) {
  text = text.trim().replaceAll(",", "");
  if (!/^(\d+\.?\d*|\.\d+)$/.test(text)) throw new Error("Enter a number like 345 or 12.5");
  const [w, f = ""] = text.split(".");
  if (f.replace(/0+$/, "").length > dec) throw new Error(`This abacus shows ${dec} decimal place${dec === 1 ? "" : "s"}.`);
  return BIG((w || "0") + f.padEnd(dec, "0").slice(0, dec));
}
const randomUnits = (a) => {
  const n = 2 + Math.floor(Math.random() * Math.min(4, a.rods - 1)), lo = 10 ** (n - 1);
  return BIG(lo + Math.floor(Math.random() * 9 * lo));
};

// --------------------------------------------------------------------------
// On screen
// --------------------------------------------------------------------------
const GAP = 56, MARGIN = 40, BW = 38, BH = 24, TRAVEL = 30, FRAME = 8, BEAM = 16;
const WOOD = "#8a5a2b", DARK = "#5c3a17", BEAD = "#4a2c14", ON = "#e8a33b", ROD = "#c9b27a", BED = "#efe2bf", INK = "#2a1b0c";
const HELP = `How the abacus works

Each vertical rod is one digit.  Beads count only when they are pushed up
against the beam in the middle:

  a bead ABOVE the beam (a "heaven" bead) is worth 5
  a bead BELOW the beam (an "earth" bead) is worth 1

so a rod with the heaven bead down and three earth beads up shows 5 + 3 = 8.
A soroban (Japan) has one heaven bead and four earth beads on each rod, so a
rod holds 0 to 9.  A suanpan (China) has two and five, so a rod can hold up
to 15; the extra beads were for the old 16-liang pound and for hexadecimal.

Place values

The rod marked with a yellow dot is the ones rod; moving left, the rods are
tens, hundreds, thousands, and so on (small dots mark the thousands, millions...).
Rods to the right of the ones rod, if you turn on decimal places, are tenths,
hundredths...  The number appears above the abacus in figures, in words, and as
expanded form (each rod's digit times its place value).

Moving beads

Click a bead to move it.  Beads between it and the beam move with it, just as
they do when you flick them with a thumb and finger.  Keys: Left / Right choose
a rod, 0-9 set its digit, Backspace clears it, C clears everything.

Adding and subtracting: the three techniques

  Direct       enough beads are free: just move them.
  5-complement the earth beads are full but the heaven bead is free:
               adding 4 to 3 is +5 −1: push the heaven bead down, lift 1 earth bead.
  10-complement the rod would go past 9: adding 7 to 6 is +10 −3: carry 1 to
               the rod on the left, take 3 off this one.
  Subtracting runs these backwards (taking 6 from 4: borrow 1 from the left,
  and add 4 here, since −6 is −10 +4).

Work from the highest digit down (the left), one digit of the second number at a time.
Abacus > Show Me How does it for you, one move at a time.

Practice

Practice > Set the Beads gives you a number to show on the abacus; Practice >
Read the Beads sets the abacus and asks you what number it shows.
`;

export default function abacusApp(app) {
  const a = new Abacus(app.get("style", "soroban"), app.get("rods", 13), app.get("decimals", 0));
  const opts = { highlight: new Var(app.get("highlight", true)), values: new Var(app.get("values", false)) };
  const vars = { style: new Var(a.style), rods: new Var(a.rods), decimals: new Var(a.decimals) };
  let selected = null, marked = null, coach = null;
  app.aboutText = "A soroban and a suanpan.  See the number each rod stands for, and let the lessons show you how to add and subtract with the complement techniques.";
  const face = ["Helvetica", "Arial"], big = make_font(face, 24, "bold"), tiny = make_font(face, 11), bold = make_font(face, 11, "bold");

  const L = () => {
    const top = 10, ht = top + FRAME, beam = ht + a.heaven * BH + TRAVEL, et = beam + BEAM, bottom = et + a.earth * BH + TRAVEL + FRAME;
    return { top, ht, beam, et, bottom, w: 2 * MARGIN + (a.rods - 1) * GAP + BW, h: bottom + 66, x: (r) => MARGIN + BW / 2 + r * GAP,
      hy: (i, on) => (on ? beam - BH / 2 - i * BH - 1 : ht + BH / 2 + (a.heaven - 1 - i) * BH),
      ey: (i, on) => (on ? et + BH / 2 + i * BH + 1 : bottom - FRAME - BH / 2 - (a.earth - 1 - i) * BH) };
  };
  const short = (p) => (p < 0 ? "." + "0".repeat(-p - 1) + "1" : p < 3 ? 10 ** p : 10 ** (p % 3) + ["K", "M", "B", "T", "Qa"][Math.floor(p / 3) - 1]);
  function draw(c) {
    const l = L(), R = (x1, y1, x2, y2, o) => c.create_rectangle(x1, y1, x2, y2, o);
    R(0, 0, l.w, l.h, { fill: BED });
    R(MARGIN - 20, l.top, l.w - MARGIN + 20, l.bottom, { fill: WOOD, outline: DARK, width: 4 });
    R(MARGIN - 12, l.ht - 2, l.w - MARGIN + 12, l.beam, { fill: BED, outline: DARK });
    R(MARGIN - 12, l.et, l.w - MARGIN + 12, l.bottom - FRAME + 2, { fill: BED, outline: DARK });
    for (let r = 0; r < a.rods; r++) if (r === selected || r === marked)
      for (const [y1, y2] of [[l.ht - 1, l.beam], [l.et, l.bottom - FRAME + 1]]) R(l.x(r) - GAP / 2 + 3, y1, l.x(r) + GAP / 2 - 3, y2, { fill: r === marked ? "#ffe08a" : "#e3cf9c" });
    for (let r = 0; r < a.rods; r++) R(l.x(r) - 1, l.ht - 2, l.x(r) + 2, l.bottom - FRAME + 2, { fill: ROD });
    R(MARGIN - 20, l.beam, l.w - MARGIN + 20, l.et, { fill: DARK, outline: INK });
    const mid = (l.beam + l.et) / 2;
    for (let r = 0; r < a.rods; r++) {
      const x = l.x(r), p = a.place(r);
      if (p === 0) c.create_oval(x - 4, mid - 4, x + 4, mid + 4, { fill: "#e8c24a", outline: INK });
      else if (p > 0 && p % 3 === 0) c.create_oval(x - 2, mid - 2, x + 2, mid + 2, { fill: "#d8c9a0", outline: "" });
      for (let i = 0; i < a.heaven; i++) bead(c, x, l.hy(i, i < a.h[r]), i < a.h[r], 5);
      for (let i = 0; i < a.earth; i++) bead(c, x, l.ey(i, i < a.e[r]), i < a.e[r], 1);
      c.create_text(x, l.bottom + 26, { text: a.digit(r), font: big, fill: r === marked ? "#8a1c12" : INK });
      c.create_text(x, l.bottom + 52, { text: short(p), font: tiny, fill: "#5c4a30" });
    }
  }
  function bead(c, x, y, on, value) {
    const w = BW / 2, t = BH / 2, k = w / 2 + 2, lit = on && opts.highlight.value;
    c.create_polygon(x - w, y, x - k, y - t, x + k, y - t, x + w, y, x + k, y + t, x - k, y + t, { fill: lit ? ON : BEAD, outline: INK, width: 2 });
    c.create_line(x - w / 2, y - t + 4, x + w / 2, y - t + 4, { fill: lit ? "#ffffff" : "#7d5230" });
    if (opts.values.value) c.create_text(x, y, { text: value, font: bold, fill: lit ? INK : "#e8d9b8" });
  }
  const board = Stage(draw, { width: 10, height: 10, down(x, y) {
    const l = L(), rod = Math.round((x - l.x(0)) / GAP);
    if (rod < 0 || rod >= a.rods) return false;
    const near = (n, at) => [...Array(n).keys()].sort((i, j) => Math.min(Math.abs(y - at(i, true)), Math.abs(y - at(i, false))) - Math.min(Math.abs(y - at(j, true)), Math.abs(y - at(j, false))))[0];
    if (y >= l.ht - 4 && y < l.beam) a.clickHeaven(rod, near(a.heaven, l.hy));
    else if (y >= l.et && y <= l.bottom + 4) a.clickEarth(rod, near(a.earth, l.ey));
    selected = rod;
    refresh();
    return false;
  } });

  const number = h("div.label"), inWords = h("div.label"), sum = h("div.label.small"), infoLine = h("div.label.small", "Click a bead to move it.  Heaven bead = 5, earth bead = 1.");
  for (const el of [number, inWords, sum]) el.style.textAlign = "center";
  function refresh() {
    const n = a.units();
    number.style.font = make_font(getTheme().font("ui").families, 30, "bold").css;
    number.textContent = formatUnits(n, a.decimals);
    inWords.textContent = words(n, a.decimals);
    sum.textContent = a.digits.map((v, i) => v && worth(v, a.place(i))).filter(Boolean).join(" + ") || "nothing counted: every rod reads 0";
    soon(board);
    if (selected === null) return;
    const he = a.h[selected], ea = a.e[selected], v = a.digit(selected), p = a.place(selected), s = (k) => (k === 1 ? "" : "s");
    const beads = [he && `${he} heaven bead${s(he)} × 5`, ea && `${ea} earth bead${s(ea)} × 1`].filter(Boolean).join(" + ") || "no beads counted";
    infoLine.textContent = `Rod ${selected + 1}, ${PLACES[p]}: ${beads} = ${v}, and ${v} × ${worth(1, p)} = ${worth(v, p)}.`;
  }
  // the panel for lessons and practice
  const coachText = h("div.label", { style: { whiteSpace: "pre-wrap", minHeight: "3.6em" } }), coachRow = h("div.row"), panel = h("div.col", { style: { display: "none", gap: "4px" } }, coachText, coachRow);
  let answer = null;
  function openCoach(text, buttons, entry = false) {
    answer = entry ? Field("", { size: 14 }) : null;
    coachRow.replaceChildren(...[answer, ...buttons.map(([l, fn], i) => Button(l, fn, { isDefault: i === 0 }))].filter(Boolean));
    coachText.textContent = text;
    panel.style.display = "";
    answer?.focus();
  }
  function stop() {
    coach = null;
    marked = null;
    panel.style.display = "none";
    soon(board);
  }
  const clear = () => {
    stop();
    a.clear();
    refresh();
  };
  const set = (n) => {
    if (a.setUnits(n)) refresh();
    else alert(`That number is too big for ${a.rods} rods.`, { icon: "stop" });
  };
  async function askNumber(title, prompt, initial, operation) {
    const f = Field(initial, { size: 18 }), op = new Var("add"), why = h("div.label.small", "\u00a0");
    let n = null;
    const got = await dialog(h("div.col", operation && row(Radio("Add", op, "add"), Radio("Subtract", op, "subtract")), Label(prompt, { className: "message" }), f, why), { title, buttons: ["Cancel", "OK"], focus: f, check(b) {
      if (b !== "OK") return true;
      try {
        n = parseAmount(f.value, a.decimals);
      } catch (e) {
        why.textContent = e.message;
        return false;
      }
    } });
    return got === "OK" ? [n, op.value] : null;
  }
  const show = async () => {
    const got = await askNumber("Show Number", "Show this number on the abacus:", formatUnits(a.units(), a.decimals).replaceAll(",", ""));
    if (got) set(got[0]);
  };
  async function showMeHow() {
    const got = await askNumber("Show Me How", "The number to add or subtract (the abacus keeps what it shows now):", "", true);
    if (!got) return;
    const [n, op] = got;
    if (!n) return alert("Choose a number above zero.");
    a.setUnits(a.units()); // carry any rod holding more than 9
    let steps;
    try {
      steps = lesson(a, op, n);
    } catch (e) {
      return alert(`Sorry, ${e.message}.`, { icon: "stop" });
    }
    const F = (v) => formatUnits(v, a.decimals), title = `${op === "add" ? "Adding" : "Subtracting"} ${F(n)} ${op === "add" ? "to" : "from"} ${F(a.units())}`;
    let i = 0;
    coach = { kind: "lesson" };
    const done = (text = "") => {
      marked = null;
      openCoach(`${text}${text && "\n"}Done!  ${title} = ${F(a.units())} (${words(a.units(), a.decimals)}).`, [["Close", stop]]);
      refresh();
    };
    const next = () => {
      const s = steps[i++], rod = a.rods - 1 - s.pos;
      a.setDigit(rod, s.after);
      marked = selected = rod;
      refresh();
      const text = `Step ${i} of ${steps.length}: the ${PLACES[a.place(rod)]} rod, ${s.before} → ${s.after}.  ${s.text}`;
      if (i === steps.length) done(text);
      else coachText.textContent = text;
    };
    openCoach(`${title}.  Work from the highest digit of ${F(n)} down.  ${steps.length} step${steps.length === 1 ? "" : "s"}: press Next Step.`,
      [["Next Step", next], ["Show All", () => {
        while (i < steps.length) {
          const s = steps[i++];
          a.setDigit(a.rods - 1 - s.pos, s.after);
        }
        done();
      }], ["Stop", stop]]);
    refresh();
  }
  function practice(kind) {
    stop();
    const target = randomUnits(a), F = formatUnits(target, a.decimals), W = words(target, a.decimals);
    a.clear();
    if (kind === "read") a.setUnits(target);
    coach = { kind };
    const check = () => {
      if (kind === "set") {
        const want = [...String(target).padStart(a.rods, "0")].map(Number), bad = want.findIndex((v, r) => a.digit(r) !== v);
        marked = bad < 0 ? null : bad;
        coachText.textContent = bad < 0 ? `Correct!  That is ${W}.  Press New Number to try another.` : `Not yet: the ${PLACES[a.place(bad)]} rod shows ${a.digit(bad)} but needs ${want[bad]}.  (Heaven bead 5, earth beads 1 each.)`;
        soon(board);
        return;
      }
      try {
        coachText.textContent = parseAmount(answer.value, a.decimals) === target ? `Correct!  ${F} is ${W}.  Press New Number for another.`
          : "Not quite.  Read each rod from the left: heaven bead 5 plus the earth beads, rod by rod.  Try again, or press Show Me.";
      } catch (e) {
        coachText.textContent = e.message;
      }
    };
    openCoach(kind === "set" ? `Set the abacus to ${F}  (${W}).` : "What number is on the abacus?  Type it and press Check.", [["Check", check], ["Show Me", () => {
      a.setUnits(target);
      marked = null;
      refresh();
      coachText.textContent = `The abacus shows ${F}: ${sum.textContent}.`;
    }], ["New Number", () => practice(kind)], ["Stop", stop]], kind === "read");
    refresh();
    // reading practice should not give the answer away
    if (kind === "read") for (const el of [number, inWords, sum]) el.textContent = "?";
  }
  const reshape = (k, v) => {
    stop();
    a.reshape(k === "style" ? v : a.style, k === "rods" ? v : a.rods, k === "decimals" ? v : a.decimals);
    app.set({ style: a.style, rods: a.rods, decimals: a.decimals });
    selected = null;
    board.size(L().w, L().h);
    refresh();
  };
  const help = () => helpWindow(app, "How the Abacus Works", HELP, win);
  const save = () => {
    app.set({ highlight: opts.highlight.value, values: opts.values.value });
    soon(board);
  };
  const win = app.window({ title: "Abacus", resizable: false, pad: 10, menus: [
    ["Abacus", [{ label: "Clear", accel: "Cmd+K", command: clear }, { label: "Show Number…", accel: "Cmd+N", command: show }, { label: "Random Number", command: () => {
      stop();
      set(randomUnits(a));
    } }, { label: "Show Me How…", accel: "Cmd+E", command: showMeHow }, "-",
      ...Object.entries(STYLES).map(([k, v]) => ({ label: v[2], radio: vars.style, value: k, command: () => reshape("style", k) })), "-",
      { label: "Number of Rods", menu: [9, 13, 17].map((n) => ({ label: `${n} rods`, radio: vars.rods, value: n, command: () => reshape("rods", n) })) },
      { label: "Decimal Places", menu: [0, 1, 2, 3, 4].map((n) => ({ label: n ? `${n} decimal place${n === 1 ? "" : "s"}` : "None (whole numbers)", radio: vars.decimals, value: n, command: () => reshape("decimals", n) })) }]],
    ["View", [{ label: "Highlight Counted Beads", check: opts.highlight, command: save }, { label: "Show Bead Values", check: opts.values, command: save }]],
    ["Practice", [{ label: "Set the Beads…", command: () => practice("set") }, { label: "Read the Beads…", command: () => practice("read") }]],
    ["Help", [{ label: "How the Abacus Works…", command: help }]],
  ] }, h("div.col", { style: { gap: "4px" } }, number, inWords, sum, h("div.sideways", board), infoLine, panel,
    row(Button("Clear", clear), Button("Show Number…", show), Button("Show Me How…", showMeHow), spring(), Button("Help…", help))));
  win.onkey = (e, typing) => {
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (k === "ArrowLeft" || k === "ArrowRight") selected = selected === null ? a.unitRod : Math.max(0, Math.min(a.rods - 1, selected + (k === "ArrowLeft" ? -1 : 1)));
    else if (/^\d$/.test(k) || k === "Backspace" || k === "Delete") selected !== null && a.setDigit(selected, +k || 0);
    else if (k === "c" || k === "C") clear();
    else return;
    e.preventDefault();
    refresh();
  };
  board.size(L().w, L().h);
  refresh();
}
