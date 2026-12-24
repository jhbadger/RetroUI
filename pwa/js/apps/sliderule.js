// Slide Rule: a Mannheim-style rule to slide with the mouse or a finger.
import { make_font } from "../tkcanvas.js";
import { Button, Field, Label, List, Stage, Var, h, row, soon, spring } from "../ui.js";
import { dialog } from "../dialogs.js";
import { helpWindow } from "./common.js";

// --------------------------------------------------------------------------
// The scales.  Tick steps are whole numbers of thousandths, so 0.1 + 0.2 never matters.
// --------------------------------------------------------------------------
const { log10 } = Math, RAD = Math.PI / 180;
const g6 = (x, n = 6) => {
  const s = +x.toPrecision(n);
  return String(s);
};
// rows: from, to, step, tiny-number step (or 0), half-way step
const decadeTicks = (plan, decades) => {
  const out = [];
  for (let k = 0; k < decades; k++) for (const [lo, hi, minor, tiny, half] of plan) for (let m = lo; m < hi; m += minor) {
    const [level, label] = m % 1000 === 0 ? [0, m / 1000] : tiny && m % tiny === 0 ? [3, Math.floor((m % 1000) / 100)] : m % half === 0 ? [1, ""] : [2, ""];
    out.push([(m / 1000) * 10 ** k, level, label]);
  }
  out.push([10 ** decades, 0, "1"]);
  return out;
};
// rows: from, to, step, half-way step, numbered step
const angleTicks = (plan, labelled) => plan.flatMap(([lo, hi, minor, half, major], i) => {
  const out = [];
  for (let t = Math.ceil(lo / minor) * minor; t < hi || (i === plan.length - 1 && t === hi); t += minor) {
    const v = t / 1000, num = t % major === 0 && labelled.includes(v);
    out.push([v, num ? 0 : t % major === 0 || t % half === 0 ? 1 : 2, num ? g6(v) : ""]);
  }
  return out;
});
const linearTicks = () => Array.from({ length: 101 }, (_, m) => [m / 100, m % 10 === 0 ? 0 : m % 5 === 0 ? 1 : 2, m % 10 ? "" : m === 0 ? "0" : m === 100 ? "1" : "." + m / 10]);

const FINE = [[1000, 2000, 20, 100, 500], [2000, 4000, 50, 0, 500], [4000, 10000, 100, 0, 500]];
const MEDIUM = [[1000, 2000, 50, 0, 500], [2000, 5000, 100, 0, 500], [5000, 10000, 200, 0, 1000]];
const COARSE = [[1000, 3000, 100, 0, 500], [3000, 6000, 200, 0, 1000], [6000, 10000, 500, 0, 1000]];
const S_PLAN = [[5740, 10000, 100, 500, 1000], [10000, 20000, 200, 1000, 5000], [20000, 30000, 500, 1000, 5000], [30000, 60000, 1000, 5000, 10000], [60000, 80000, 5000, 5000, 10000], [80000, 90000, 10000, 10000, 10000]];
const T_PLAN = [[5710, 10000, 100, 500, 1000], [10000, 20000, 200, 1000, 5000], [20000, 45000, 500, 1000, 5000]];
const ST_PLAN = [[573, 1000, 10, 50, 100], [1000, 2000, 20, 100, 500], [2000, 5730, 100, 500, 1000]];

const decade = (n, plan, band, r, color = "#1b1b1b", inverted = false) => ({ band, row: r, color, digits: 3,
  pos: inverted ? (v) => 1 - log10(v) / n : (v) => log10(v) / n, value: inverted ? (p) => 10 ** ((1 - p) * n) : (p) => 10 ** (p * n), make: () => decadeTicks(plan, n) });
export const SCALES = {
  K: decade(3, COARSE, "top", 0), A: decade(2, MEDIUM, "top", 1), B: decade(2, MEDIUM, "slide", 0),
  CI: decade(1, FINE, "slide", 1, "#b3261e", true), C: decade(1, FINE, "slide", 2), D: decade(1, FINE, "bottom", 0),
  L: { band: "bottom", row: 1, color: "#1b1b1b", pos: (v) => v, value: (p) => p, make: linearTicks },
  ST: { band: "back", row: 0, color: "#1b1b1b", unit: "°", lo: Math.asin(0.01) / RAD, pos: (v) => log10(100 * Math.sin(v * RAD)), value: (p) => Math.asin(10 ** p / 100) / RAD, make: () => angleTicks(ST_PLAN, [0.6, 0.7, 0.8, 0.9, 1, 1.5, 2, 3, 4, 5]) },
  S: { band: "back", row: 1, color: "#1b1b1b", unit: "°", lo: Math.asin(0.1) / RAD, pos: (v) => log10(10 * Math.sin(v * RAD)), value: (p) => Math.asin(Math.min(1, 10 ** p / 10)) / RAD, make: () => angleTicks(S_PLAN, [6, 7, 8, 9, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 90]) },
  T: { band: "back", row: 2, color: "#1b1b1b", unit: "°", lo: Math.atan(0.1) / RAD, pos: (v) => log10(10 * Math.tan(v * RAD)), value: (p) => Math.atan(10 ** p / 10) / RAD, make: () => angleTicks(T_PLAN, [6, 7, 8, 9, 10, 15, 20, 25, 30, 35, 40, 45]) },
};
const reading = (name, v) => {
  const s = SCALES[name];
  if (s.unit) return g6(v, 3) + "°";
  if (name === "L") return v.toFixed(3);
  return v >= 1 && v < 2 && /^(C|D|CI)$/.test(name) ? g6(v, 4) : g6(v, 3);
};

// Where the slide and the hairline are, as fractions of a scale's length.
export class Rule {
  slide = 0;
  cursor = 0;
  reversed = false;
  get visible() {
    return ["K", "A", ...(this.reversed ? ["ST", "S", "T"] : ["B", "CI", "C"]), "D", "L"];
  }
  place(name) {
    return ["slide", "back"].includes(SCALES[name].band) ? this.slide : 0;
  }
  moveSlide(by) {
    this.slide = Math.max(-1, Math.min(1, this.slide + by));
  }
  setCursor(x) {
    this.cursor = Math.max(0, Math.min(1, x));
  }
  putOn(name, v) {
    this.setCursor(SCALES[name].pos(v) + this.place(name));
  }
  read(name) {
    const p = this.cursor - this.place(name);
    return p < -1e-9 || p > 1 + 1e-9 ? null : SCALES[name].value(Math.min(1, Math.max(0, p)));
  }
}

// --------------------------------------------------------------------------
// Setting up a calculation
// --------------------------------------------------------------------------
const mantissa = (x) => {
  let e = Math.floor(log10(x)), m = x / 10 ** e;
  if (m >= 10) [m, e] = [m / 10, e + 1];
  else if (m < 1) [m, e] = [m * 10, e - 1];
  return [m, e];
};
const rough = (x) => {
  const [m, e] = mantissa(x);
  return Math.round(m) * 10 ** e;
};
const OPS = [["mul", "Multiply   a × b", 2], ["div", "Divide   a ÷ b", 2], ["sq", "Square   a²", 1], ["sqrt", "Square root   √a", 1],
  ["cube", "Cube   a³", 1], ["cbrt", "Cube root   ∛a", 1], ["sin", "Sine   sin a°", 1], ["tan", "Tangent   tan a°", 1], ["log", "Logarithm   log₁₀ a", 1]];
const two = (op) => op === "mul" || op === "div";
export function validate(op, a, b) {
  if (![a, ...(two(op) ? [b] : [])].every(Number.isFinite)) return "Enter numbers.";
  if (op === "sin" || op === "tan") {
    const lo = (op === "sin" ? Math.asin(0.01) : Math.atan(0.01)) / RAD, hi = op === "sin" ? 90 : 45;
    return a < lo || a > hi ? `The ${op === "sin" ? "sine" : "tangent"} scales cover ${lo.toFixed(2)}° to ${hi}°.` : null;
  }
  return a <= 0 || (two(op) && b <= 0) ? "The slide rule works with positive numbers." : null;
}
// Moves the rule into place.  Gives {steps, scale to read, exact, note}.
export function setup(rule, op, a, b) {
  rule.reversed = op === "sin" || op === "tan";
  rule.slide = 0;
  const f = g6, [m, e] = mantissa(a);
  if (two(op)) {
    const [mb] = mantissa(b), la = log10(m), lb = log10(mb);
    if (op === "mul") {
      const left = la + lb < 1;
      rule.slide = left ? la : la - 1;
      rule.putOn("C", mb);
      return { steps: [`Slide the ${left ? "left (1)" : "right (10)"} index of C over ${f(m)} on D.`, `Move the hairline to ${f(mb)} on C.`, "Read the answer on D under the hairline."],
        scale: "D", exact: a * b, note: `Digits only: put the decimal point by estimating, ${f(a)} × ${f(b)} is about ${f(rough(a) * rough(b))}.` };
    }
    rule.slide = la - lb;
    rule.setCursor(rule.slide >= 0 ? rule.slide : rule.slide + 1);
    return { steps: [`Move the hairline to ${f(m)} on D.`, `Slide ${f(mb)} on C under the hairline.`, `Read the answer on D at the ${rule.slide >= 0 ? "left (1)" : "right (10)"} index of C (the hairline is there now).`],
      scale: "D", exact: a / b, note: `Digits only: ${f(a)} ÷ ${f(b)} is about ${f(rough(a) / rough(b))}.` };
  }
  if (op === "sq" || op === "cube") {
    const [word, on, n, s] = op === "sq" ? ["square", "A", 2, "²"] : ["cube", "K", 3, "³"];
    rule.putOn("D", m);
    return { steps: [`Move the hairline to ${f(m)} on D.`, `Read the ${word} on ${on} under the hairline.`], scale: on, exact: a ** n, note: `Digits only: ${f(a)}${s} is about ${f(rough(a) ** n)}.` };
  }
  if (op === "sqrt") {
    const v = e % 2 === 0 ? m : m * 10; // A has two decades: pick the right one
    rule.putOn("A", v);
    return { steps: [`Move the hairline to ${f(v)} on A (the left half for an odd number of digits before the point, the right half for an even number).`, "Read the root on D under the hairline."],
      scale: "D", exact: Math.sqrt(a), note: `Digits only: put the decimal point by estimating √${f(a)}.` };
  }
  if (op === "cbrt") {
    const v = m * 10 ** (((e % 3) + 3) % 3);
    rule.putOn("K", v);
    return { steps: [`Move the hairline to ${f(v)} on K (the third of K that matches the digits before the point).`, "Read the root on D under the hairline."],
      scale: "D", exact: Math.cbrt(a), note: `Digits only: put the decimal point by estimating ∛${f(a)}.` };
  }
  if (op === "log") {
    rule.putOn("D", m);
    return { steps: [`Move the hairline to ${f(m)} on D.`, "Read the logarithm's decimals on L under the hairline."], scale: "L", exact: log10(m), note: `log₁₀ ${f(a)} = ${e} + the L reading (the digits before the point, less one).` };
  }
  const main = op === "sin" ? "S" : "T", small = a < SCALES[main].lo, name = small ? "ST" : main, div = small ? 100 : 10, word = op === "sin" ? "sine" : "tangent";
  rule.putOn(name, a);
  return { steps: ["Turn the slide over; the slide's index stays at the left end of D.", `Move the hairline to ${f(a)}° on the ${name} scale.`, `Read D under the hairline, then divide by ${div} (move the point) for the ${word}.`],
    scale: "D", exact: (op === "tan" && !small ? Math.tan : Math.sin)(a * RAD) * div, note: `The ${word} is the D reading ÷ ${div}.` };
}

// --------------------------------------------------------------------------
// The rule on screen
// --------------------------------------------------------------------------
const X0 = 70, W = 720, ROW = 34, GAP = 5, PAD = 14, CW = 2 * X0 + W;
const TOP = PAD, SLIDE = TOP + 2 * ROW + GAP, BOTTOM = SLIDE + 3 * ROW + GAP, CH = BOTTOM + 2 * ROW + PAD;
const TOPS = { top: TOP, slide: SLIDE, back: SLIDE, bottom: BOTTOM };
const TICK = [14, 10, 6, 10], GLASS = 21, EDGE = "#6b5320";
const HELP = `Reading and moving the rule

  Drag the slide (the middle part, with scales B, CI and C) to slide it.
  Drag the glass cursor, or click anywhere on the body, to move the red hairline.
  Left / Right move the slide a little (Shift: a lot).
  "," and "." move the hairline a little (Shift: a lot).
  The mouse wheel moves the slide; with Shift held it moves the hairline.
  "Turn Slide Over" shows the trig scales ST, S and T on the other side of the slide.

The readings under the hairline are listed below the rule for every scale.

Scales

  C and D    1 to 10.  The basic pair: multiply, divide, proportions.
  CI         C backwards (red): 1/x.
  A and B    1 to 100 (two repeats of C/D).  A over D gives squares.
  K          1 to 1000 (three repeats).  K over D gives cubes.
  L          0 to 1, evenly spaced: the logarithm (the decimals of log10).
  S, T, ST   sines and tangents of angles (turn the slide over), read against D.
             S: 5.74 to 90 degrees; T: 5.71 to 45; ST: 0.57 to 5.74.

A slide rule gives digits only; you work out where the decimal point goes by
estimating (2.3 x 4.1 is about 2 x 4 = 8, so the digits 943 mean 9.43).

Multiplying  a x b
  Put the 1 at the left end of C over a on D.  Move the hairline to b on C.
  Read the answer on D.  If b falls off the end, use the 10 at the right end of C.

Dividing  a / b
  Hairline on a on D.  Slide b on C under it.  Read D at the 1 (or 10) of C.

Squares and roots
  Hairline on x on D: read x squared on A and x cubed on K.
  For roots go the other way: x on A (or K), read the root on D.

Rule > Set Up Calculation does the positioning for you and tells you what to read.
`;

export default function sliderule(app) {
  const rule = new Rule(), exact = new Var(false);
  let info = null, mode = null, last = 0;
  app.aboutText = "A Mannheim-style slide rule: multiply, divide, square, take roots, logarithms and trig, the way engineers did before pocket calculators.";
  const face = ["Helvetica", "Arial"], num = make_font(face, 10, "bold"), tiny = make_font(face, 7), name_ = make_font(face, 12, "bold");

  function scale(c, name, dx) {
    const s = SCALES[name], base = TOPS[s.band] + s.row * ROW + ROW - 4;
    for (const [v, level, label] of (s.ticks ||= s.make())) {
      const x = X0 + dx + W * Math.min(1, Math.max(0, s.pos(v)));
      c.create_rectangle(x, base - TICK[level], x + 1, base, { fill: s.color });
      if (label !== "") c.create_text(x + 0.5, base - TICK[level] - 6, { text: label, fill: s.color, font: level === 3 ? tiny : num, anchor: "center" });
    }
    c.create_rectangle(X0 + dx, base, X0 + dx + W + 1, base + 1, { fill: s.color });
    c.create_text(X0 + dx - 8, base - 8, { text: name, fill: s.color, font: name_, anchor: "e" });
    c.create_text(X0 + dx + W + 8, base - 8, { text: name, fill: s.color, font: name_, anchor: "w" });
  }
  function draw(c) {
    c.create_rectangle(0, 0, CW, CH, { fill: "#b9a77a" });
    for (const y of [TOP, BOTTOM]) c.create_rectangle(X0 - 44, y, X0 + W + 44, y + 2 * ROW, { fill: "#efe3bd", outline: EDGE, width: 2 });
    for (const n of ["K", "A", "D", "L"]) scale(c, n, 0);
    const dx = rule.slide * W;
    c.create_rectangle(X0 - 38 + dx, SLIDE, X0 + W + 38 + dx, SLIDE + 3 * ROW, { fill: "#f8f1d6", outline: EDGE, width: 2 });
    for (const n of rule.reversed ? ["ST", "S", "T"] : ["B", "CI", "C"]) scale(c, n, dx);
    const x = X0 + rule.cursor * W;
    c.create_rectangle(x - GLASS, TOP - 8, x + GLASS, BOTTOM + 2 * ROW + 8, { fill: "rgba(200,225,255,.18)", outline: "#4a4a58", width: 2 });
    c.create_rectangle(x, TOP - 6, x + 1, BOTTOM + 2 * ROW + 6, { fill: "#d01010" });
  }
  const board = Stage(draw, { width: CW, height: CH,
    down(x, y) {
      last = x;
      const cx = X0 + rule.cursor * W;
      mode = Math.abs(x - cx) > GLASS && y >= SLIDE && y <= SLIDE + 3 * ROW ? "slide" : "cursor";
      if (mode === "cursor" && Math.abs(x - cx) > GLASS) rule.setCursor((x - X0) / W);
      changed();
    },
    move(x) {
      mode === "slide" ? rule.moveSlide((x - last) / W) : rule.setCursor(rule.cursor + (x - last) / W);
      last = x;
      changed();
    },
    wheel: (x, y, e) => nudge(Math.sign(e.deltaY || e.deltaX) * 3, e.shiftKey),
  });
  const nudge = (px, cursor) => {
    cursor ? rule.setCursor(rule.cursor + px / W) : rule.moveSlide(px / W);
    changed();
  };
  const reads = h("div.row.wrap", { style: { gap: "2px 26px" } });
  const say = Label("Drag the slide or the hairline.  Rule ▸ Set Up Calculation shows you how to work a sum.", { style: { whiteSpace: "pre-wrap", minHeight: "5.6em", maxWidth: CW + "px" } });
  function changed() {
    soon(board);
    reads.replaceChildren(...rule.visible.map((n) => {
      const v = rule.read(n);
      return h("span", { style: { minWidth: "78px" } }, h("b", n), "  " + (v === null ? "—" : reading(n, v)));
    }));
    if (!info) return;
    const got = rule.read(info.scale), lines = info.steps.map((s, i) => `${i + 1}. ${s}`);
    if (got !== null) lines.push(`The rule reads ${reading(info.scale, got)} on ${info.scale}.  ${info.note}`);
    if (exact.value) lines.push(`Exact answer: ${g6(info.exact)} (the digits to compare with the rule)`);
    say.textContent = lines.join("\n");
  }
  const home = () => {
    info = null;
    rule.slide = 0;
    changed();
  }, left = () => {
    rule.setCursor(0);
    changed();
  }, turn = () => {
    info = null;
    rule.reversed = !rule.reversed;
    say.textContent = rule.reversed ? "Slide turned over: the sine and tangent scales (ST, S, T) read against D." : "Slide turned back: B, CI and C.";
    changed();
  }, help = () => helpWindow(app, "How to Use a Slide Rule", HELP, win);
  async function calculate() {
    const a = Field("2.3", { size: 12 }), b = Field("4.1", { size: 12 }), why = h("div.label.small", "\u00a0");
    const list = List(OPS.map((o) => o[1]), { onselect: (_, i) => (b.disabled = OPS[i][2] === 1) });
    list.style.cssText = "width:230px;height:190px";
    list.select(0);
    const got = await dialog(h("div.col", Label("Calculate:"), list, row(Label("a:"), a), row(Label("b:"), b), why), { title: "Set Up Calculation", buttons: ["Cancel", "Set Up"], focus: a, check(btn) {
      if (btn === "Cancel") return true;
      const bad = validate(OPS[list.index][0], parseFloat(a.value), parseFloat(b.value));
      why.textContent = bad || "";
      return !bad;
    } });
    if (got !== "Set Up") return;
    info = setup(rule, OPS[list.index][0], parseFloat(a.value), parseFloat(b.value));
    changed();
  }
  const win = app.window({ title: "Slide Rule", resizable: false, pad: 10, menus: [
    ["Rule", [{ label: "Set Up Calculation…", accel: "Cmd+K", command: calculate }, "-", { label: "Turn Slide Over", accel: "Cmd+T", command: turn },
      { label: "Slide to Index", command: home }, { label: "Hairline to Left End", command: left }, "-", { label: "Show Exact Answers", check: exact, command: () => changed() }]],
    ["Help", [{ label: "How to Use a Slide Rule…", command: help }]],
  ] }, h("div.col", h("div.sideways", board), reads, say, row(Button("Slide to Index", home), Button("Hairline to Left End", left), Button("Turn Slide Over", turn), spring(),
    Button("Help…", help), Button("Set Up Calculation…", calculate, { isDefault: true }))));
  win.onkey = (e) => {
    const n = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ",": [-3, 1], ".": [3, 1], "<": [-30, 1], ">": [30, 1] }[e.key];
    if (!n || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    nudge(n[0] * (e.shiftKey && !n[1] ? 10 : 1), n[1]);
  };
  changed();
}
