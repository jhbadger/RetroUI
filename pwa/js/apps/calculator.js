// Calculator: basic, scientific, and RPN with a four-level stack.
import * as d from "../draw.js";
import { getTheme } from "../theme.js";
import { make_font } from "../tkcanvas.js";
import { Button, Check, Radio, Var, h, painted, soon, row } from "../ui.js";
import { alert, dialog } from "../dialogs.js";
import { Group } from "../ui.js";
import { copyText, pasteText } from "./common.js";

const MODES = [["basic", "Basic"], ["scientific", "Scientific"], ["rpn", "Scientific RPN"]];
const ANGLES = [["deg", "Degrees"], ["rad", "Radians"], ["grad", "Grads"]];
const SYMBOLS = { "+": "+", "-": "-", "*": "×", "/": "÷", mod: "mod", pow: "^", root: "root" };
const PRECEDENCE = { "+": 1, "-": 1, "*": 2, "/": 2, mod: 2, pow: 3, root: 3 };
const INVERSE = { ln: "exp", log: "exp10", pow: "root", sq: "cube", sqrt: "cbrt", int: "frac" };
const TRIG = ["sin", "cos", "tan"];

export class CalcError extends Error {}
const fail = (why) => {
  throw new CalcError(why);
};
// Round off binary noise (0.1 + 0.2 is 0.3); complain about anything not finite.
const clean = (v) => {
  if (Number.isNaN(v)) fail("domain");
  if (!Number.isFinite(v)) fail("overflow");
  return +v.toPrecision(15) + 0;
};
export function fmt(x) {
  if (x === 0) return "0";
  if (Number.isInteger(x) && Math.abs(x) < 1e12) return String(x);
  const e = Math.floor(Math.log10(Math.abs(+x.toPrecision(12))));
  if (e < -5 || e >= 12) return x.toExponential(11).replace(/\.?0+e/, "e").replace("e+", "e");
  return String(+x.toPrecision(12)).includes("e") ? x.toFixed(Math.min(20, 11 - e)).replace(/0+$/, "") : String(+x.toPrecision(12));
}
const parseEntry = (t) => parseFloat(t.replace(/e[+-]?$/, "")) || 0;

const OPS = {
  "+": (a, b) => a + b, "-": (a, b) => a - b, "*": (a, b) => a * b,
  "/": (a, b) => (b === 0 ? fail("divide by zero") : a / b),
  mod: (a, b) => (b === 0 ? fail("divide by zero") : a % b),
  pow: (a, b) => (a === 0 && b < 0 ? fail("divide by zero") : a ** b),
  root: (a, b) => (b === 0 ? fail("zero root") : a < 0 && Number.isInteger(b) && b % 2 ? -((-a) ** (1 / b)) : a ** (1 / b)),
};
const FNS = {
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, asinh: Math.asinh, acosh: Math.acosh,
  atanh: (x) => (Math.abs(x) < 1 ? Math.atanh(x) : fail("domain")),
  ln: (x) => (x <= 0 ? fail("domain") : Math.log(x)), log: (x) => (x <= 0 ? fail("domain") : Math.log10(x)),
  exp: Math.exp, exp10: (x) => 10 ** x, sq: (x) => x * x, cube: (x) => x * x * x, sqrt: Math.sqrt, cbrt: Math.cbrt,
  recip: (x) => (x === 0 ? fail("divide by zero") : 1 / x), abs: Math.abs, int: Math.trunc, frac: (x) => x - Math.trunc(x),
  fact(x) {
    if (x < 0 || !Number.isInteger(x) || x > 170) fail("domain");
    let r = 1;
    for (let i = 2; i <= x; i++) r *= i;
    return r;
  },
};

// The brains: feed it keys with press(), read display.
export class Calculator {
  constructor(mode = "basic", angle = "deg") {
    Object.assign(this, { mode, angle, memory: 0, inv: false, hyp: false });
    this.reset();
  }
  reset() {
    Object.assign(this, { entry: null, value: 0, error: null, vals: [], ops: [], afterOp: false, repeat: null, last: null, rs: [0, 0, 0, 0], lift: false, lastx: 0 });
  }
  setMode(mode) {
    if (mode === this.mode) return;
    const x = this.error ? 0 : this.x;
    this.mode = mode;
    this.reset();
    this.inv = this.hyp = false;
    if (this.rpn) {
      this.rs[0] = x;
      this.lift = true;
    } else this.value = x;
  }
  get rpn() {
    return this.mode === "rpn";
  }
  get x() {
    return this.entry !== null ? parseEntry(this.entry) : this.rpn ? this.rs[0] : this.value;
  }
  get display() {
    return this.error ? "Error" : this.entry ?? fmt(this.x);
  }
  get depth() {
    return this.ops.filter((o) => o === "(").length;
  }
  get pending() {
    let i = 0;
    return this.ops.map((o) => (o === "(" ? "(" : `${fmt(this.vals[i++])} ${SYMBOLS[o]}`)).join(" ");
  }
  begin() {
    if (this.rpn && this.lift) this.rs = [this.rs[0], ...this.rs.slice(0, 3)];
    this.entry = "0";
    this.lift = false;
  }
  commit() {
    if (this.entry !== null) {
      const v = clean(parseEntry(this.entry));
      this.entry = null;
      if (this.rpn) {
        this.rs[0] = v;
        this.lift = true;
      } else this.value = v;
    }
    return this.rpn ? this.rs[0] : this.value;
  }
  digit(ch) {
    if (this.entry === null) this.begin();
    const e = this.entry;
    if (e.includes("e")) {
      const [mant, exp] = e.split("e"), sign = exp.startsWith("-") ? "-" : "", ds = exp.replace(/^[+-]/, "");
      if (ds.length < 3) this.entry = `${mant}e${sign}${ds.replace(/^0+/, "")}${ch}`;
    } else if (e === "0") this.entry = ch;
    else if (e === "-0") this.entry = "-" + ch;
    else if (e.replace(/[-.]/g, "").length < 15) this.entry = e + ch;
  }
  result(v) {
    if (this.rpn) {
      this.rs[0] = v;
      this.lift = true;
    } else {
      this.value = v;
      this.afterOp = false;
    }
  }
  fn(name, x) {
    const full = { deg: 360, grad: 400, rad: 2 * Math.PI }[this.angle];
    const rad = this.angle === "rad" ? x : ((x % full) / full) * 2 * Math.PI, back = (r) => (r / (2 * Math.PI)) * full;
    if (name === "sin" || name === "cos") {
      const r = Math[name](rad);
      return Math.abs(r) < 1e-15 ? 0 : clean(r);
    }
    if (name === "tan") return Math.abs(Math.cos(rad)) < 1e-15 ? fail("tan undefined") : clean(Math.sin(rad) / Math.cos(rad));
    if (["asin", "acos", "atan"].includes(name)) return clean(back(Math[name](x)));
    return clean(FNS[name](x));
  }
  constant(v) {
    this.commit();
    if (this.rpn && this.lift) this.rs = [this.rs[0], ...this.rs.slice(0, 3)];
    this.result(v);
  }
  percent() {
    let x = this.commit();
    if (this.rpn) {
      this.lastx = x;
      return this.result(clean((this.rs[1] * x) / 100)); // keeps Y, like the HP-12C
    }
    const op = this.ops.at(-1);
    x = op && op !== "(" && (op === "+" || op === "-") ? (this.vals.at(-1) * x) / 100 : x / 100;
    this.result(clean(x));
  }
  prec(op) {
    return this.mode === "basic" ? 1 : PRECEDENCE[op];
  }
  reduce() {
    const op = this.ops.pop(), b = this.vals.pop(), a = this.vals.pop();
    this.vals.push(clean(OPS[op](a, b)));
    this.last = [op, b];
  }
  binary(op) {
    if (this.rpn) {
      const x = this.commit(), r = clean(OPS[op](this.rs[1], x));
      this.lastx = x;
      this.rs = [r, this.rs[2], this.rs[3], this.rs[3]];
      this.lift = true;
      return;
    }
    if (this.afterOp && this.entry === null && this.ops.length && this.ops.at(-1) !== "(") {
      this.ops.pop(); // a second operator replaces the first
      this.value = this.vals.pop();
    }
    this.commit();
    this.vals.push(this.value);
    const right = op === "pow" || op === "root";
    while (this.ops.length && this.ops.at(-1) !== "(") {
      const top = this.prec(this.ops.at(-1));
      if (top > this.prec(op) || (top === this.prec(op) && !(right && this.mode !== "basic"))) this.reduce();
      else break;
    }
    this.ops.push(op);
    this.value = this.vals.at(-1);
    this.afterOp = true;
    this.repeat = null;
  }
  equals() {
    if (this.entry === null && !this.ops.length && this.repeat) {
      this.value = clean(OPS[this.repeat[0]](this.value, this.repeat[1])); // "2 + 3 = =" keeps adding 3
      return;
    }
    this.commit();
    if (!this.ops.length) return;
    this.vals.push(this.value);
    this.last = null;
    while (this.ops.length) this.ops.at(-1) === "(" ? this.ops.pop() : this.reduce();
    this.value = this.vals.pop();
    this.vals = [];
    this.repeat = this.last;
    this.afterOp = false;
  }
  paste(text) {
    const s = text.trim().replaceAll(",", "");
    if (!s || !Number.isFinite(+s) || this.error) return false;
    if (this.entry === null) this.begin();
    this.entry = fmt(+s);
    return true;
  }
  press(key) {
    if (this.error) {
      if (key === "c" || key === "ce") this.reset();
      return;
    }
    try {
      this.key(key);
    } catch (e) {
      if (!(e instanceof CalcError)) throw e;
      Object.assign(this, { error: e.message, entry: null, vals: [], ops: [], afterOp: false });
    }
  }
  key(key) {
    const e = this.entry;
    if (key === "inv" || key === "hyp") this[key] = !this[key];
    else if (/^\d$/.test(key)) this.digit(key);
    else if (key === ".") {
      if (e === null) this.begin();
      if (!/[.e]/.test(this.entry)) this.entry += ".";
    } else if (key === "eex") {
      if (e === null) {
        this.begin();
        this.entry = "1";
      }
      if (!this.entry.includes("e")) this.entry += "e";
    } else if (key === "chs") {
      if (e === null && this.x === 0) { // sign first, then the digits
        this.begin();
        this.entry = "-0";
      } else if (e === null) this.rpn ? (this.rs[0] = -this.rs[0]) : (this.value = -this.value);
      else if (e.includes("e")) this.entry = e.includes("e-") ? e.replace("e-", "e") : e.replace("e", "e-");
      else this.entry = e.startsWith("-") ? e.slice(1) : "-" + e;
    } else if (key === "bs") {
      if (e !== null) this.entry = ["", "-"].includes(e.slice(0, -1)) ? "0" : e.slice(0, -1);
    } else if (key === "ce") {
      this.entry = null;
      this.rpn ? (this.rs[0] = 0) : (this.value = 0);
      this.lift = false;
    } else if (key === "c") this.reset();
    else if (key === "mc") this.memory = 0;
    else if (key === "mr") this.constant(this.memory);
    else if (key === "ms") this.memory = this.commit();
    else if (key === "mplus") this.memory = clean(this.memory + this.commit());
    else if (key === "mminus") this.memory = clean(this.memory - this.commit());
    else if (key === "pi") this.constant(Math.PI);
    else if (key === "e") this.constant(Math.E);
    else if (key === "pct") this.percent();
    else if (key === "(" || key === ")") {
      if (this.mode !== "scientific") return;
      if (key === "(") {
        this.ops.push("(");
        this.value = 0;
        this.entry = null;
        this.afterOp = false;
      } else if (this.depth) {
        this.commit();
        this.vals.push(this.value);
        while (this.ops.at(-1) !== "(") this.reduce();
        this.ops.pop();
        this.value = this.vals.pop();
        this.afterOp = false;
      }
    } else if ((key === "enter" || key === "=") && this.rpn) {
      this.commit();
      this.rs = [this.rs[0], ...this.rs.slice(0, 3)];
      this.lift = false;
    } else if (key === "=") this.equals();
    else if (["swap", "rolldn", "rollup", "lastx"].includes(key)) {
      if (!this.rpn) return;
      this.commit();
      const [x, y, z, t] = this.rs;
      if (key === "lastx") return this.constant(this.lastx);
      this.rs = key === "swap" ? [y, x, z, t] : key === "rolldn" ? [y, z, t, x] : [t, x, y, z];
      this.lift = true;
    } else {
      let name = key;
      if (TRIG.includes(key)) name = (this.inv ? "a" : "") + key + (this.hyp ? "h" : "");
      else if (this.inv && INVERSE[key]) name = INVERSE[key];
      if (OPS[name]) this.binary(name);
      else {
        const x = this.commit(), r = this.fn(name, x);
        this.lastx = x;
        this.result(r);
      }
      if (name !== key) this.inv = this.hyp = false; // Inv and Hyp are for one key only
    }
  }
}

// The keys: rows of [key, label]
const pad = (rpn) => [[["bs", "Back"], ["ce", "CE"], ["c", "C"], ["/", "÷"]], [["7", "7"], ["8", "8"], ["9", "9"], ["*", "×"]],
  [["4", "4"], ["5", "5"], ["6", "6"], ["-", "-"]], [["1", "1"], ["2", "2"], ["3", "3"], ["+", "+"]],
  [["chs", "±"], ["0", "0"], [".", "."], rpn ? ["enter", "Enter"] : ["=", "="]]];
const BASIC = [[["mc", "MC"], ["mr", "MR"], ["mplus", "M+"], ["mminus", "M-"]], [["sqrt", "√"], ["sq", "x²"], ["pct", "%"], ["recip", "1/x"]]];
const sci = (rpn) => [
  [["sin", "sin"], ["cos", "cos"], ["tan", "tan"], ...(rpn ? [["swap", "x<>y"], ["rolldn", "R↓"]] : [["(", "("], [")", ")"]])],
  [["ln", "ln"], ["log", "log"], ["pow", "x^y"], ["sq", "x²"], ["sqrt", "√"]],
  [["fact", "n!"], ["recip", "1/x"], ["pi", "π"], ["e", "e"], ["pct", "%"]],
  rpn ? [["lastx", "LastX"], ["abs", "abs"], ["int", "Int"], ["mod", "mod"], ["eex", "EXP"]] : [["abs", "abs"], ["int", "Int"], ["frac", "Frac"], ["mod", "mod"], ["eex", "EXP"]],
  [["mc", "MC"], ["mr", "MR"], ["ms", "MS"], ["mplus", "M+"], ["mminus", "M-"]]];
const CHARS = { ",": ".", "%": "pct", "^": "pow", "!": "fact", Enter: "=", Backspace: "bs", Delete: "ce", Escape: "c", c: "c", C: "c",
  " ": "enter", n: "chs", N: "chs", e: "eex", E: "eex", "×": "*", "÷": "/", p: "pi", "+": "+", "-": "-", "*": "*", "/": "/", ".": ".", "=": "=", "(": "(", ")": ")" };

export default function calculator(app) {
  const calc = new Calculator(app.get("mode", "basic"), app.get("angle", "deg"));
  const mode = new Var(calc.mode), angle = new Var(calc.angle), inv = new Var(false), hyp = new Var(false);
  let buttons = {};
  app.aboutText = "A basic four-function calculator, a scientific calculator, and a scientific RPN calculator with a four-level stack.  Choose one from the View menu or Settings.";

  const screen = painted("div.calc-screen", {
    measure: (el) => (el.style.height = (calc.rpn ? 122 : 62) + "px"),
    paint(c, w, ht) {
      const t = getTheme(), col = t.colors, ink = col.field_fg, fam = t.font("text").families, small = make_font(t.font("small").families, 11);
      d.bevel(c, 0, 0, w - 1, ht - 1, col.shade, col.light);
      d.fill(c, 2, 2, w - 3, ht - 3, col.field);
      d.frame(c, 1, 1, w - 2, ht - 2, col.border);
      const bits = [calc.memory && "M", calc.mode !== "basic" && { deg: "DEG", rad: "RAD", grad: "GRAD" }[calc.angle], calc.inv && "INV", calc.hyp && "HYP", calc.depth && "(" + calc.depth];
      d.text(c, 8, 10, bits.filter(Boolean).join("  "), small, ink, "w");
      if (calc.mode === "scientific") d.text(c, w - 10, 10, calc.pending.slice(-26), small, ink, "e");
      let y = 24;
      if (calc.rpn) {
        const med = make_font(fam, 14);
        ["T", "Z", "Y"].forEach((n, i) => {
          d.text(c, 8, y + 9, n + ":", small, ink, "w");
          d.text(c, w - 10, y + 9, fmt(calc.rs[3 - i]), med, ink, "e");
          y += 20;
        });
        d.hline(c, 6, w - 7, y - 1, col.border);
        d.text(c, 8, y + 18, "X:", small, ink, "w");
      }
      let f;
      for (const px of [26, 22, 18, 15, 12]) {
        f = make_font(fam, px, "bold");
        if (f.measure(calc.display) <= w - 34) break;
      }
      d.text(c, w - 10, y + 18, calc.display, f, ink, "e");
    },
  });
  const options = h("div.row", { style: { flexWrap: "wrap" } });
  options.append(Check("Inv", inv, (v) => ((calc.inv = v), update())), Check("Hyp", hyp, (v) => ((calc.hyp = v), update())),
    ...ANGLES.map(([k, l]) => Radio(l, angle, k, () => setAngle(k))));
  const keys = h("div.calc-keys");

  function update() {
    const { inv: i, hyp: y } = calc;
    inv.value = i;
    hyp.value = y;
    const names = { ln: i ? "e^x" : "ln", log: i ? "10^x" : "log", pow: i ? "y√x" : "x^y", sq: i ? "x³" : "x²", sqrt: i ? "∛x" : "√", int: i ? "Frac" : "Int" };
    for (const k of TRIG) names[k] = (i ? "a" : "") + k + (y ? "h" : "");
    for (const [k, v] of Object.entries(names)) if (buttons[k]) buttons[k].text = v;
    soon(screen);
  }
  const press = (k) => {
    calc.press(k);
    update();
  };
  function build() {
    buttons = {};
    const basic = calc.mode === "basic", rows = basic ? [...BASIC, ...pad(false)] : pad(calc.rpn).map((r, i) => [...sci(calc.rpn)[i], null, ...r]);
    const wide = Math.max(...["atanh", basic ? "Back" : "LastX", calc.rpn ? "Enter" : "Back"].map((t) => getTheme().button_size(t, 40)[0]));
    keys.style.gridTemplateColumns = basic ? `repeat(4, minmax(${wide}px, 1fr))` : `repeat(5, minmax(${wide}px, 1fr)) 6px repeat(4, minmax(${wide}px, 1fr))`;
    keys.replaceChildren(...rows.flat().map((k) => (k ? (buttons[k[0]] = Button(k[1], () => press(k[0]), { minWidth: 40, isDefault: k[0] === "=" || k[0] === "enter" })) : h("span"))));
    for (const b of Object.values(buttons)) b.tabIndex = -1;
    options.style.display = basic ? "none" : "";
    screen.update();
    update();
  }
  function setMode(m) {
    calc.setMode(m);
    app.set({ mode: m });
    mode.value = m;
    build();
  }
  function setAngle(a) {
    calc.angle = angle.value = a;
    app.set({ angle: a });
    update();
  }
  async function settings() {
    const m = new Var(calc.mode), a = new Var(calc.angle);
    const got = await dialog(h("div.col", row(Group("Calculator type", MODES.map(([k, l]) => Radio(l, m, k))), Group("Angle units", ANGLES.map(([k, l]) => Radio(l, a, k)))),
      h("div.label.small", "Angle units apply to the scientific calculators.")), { title: "Calculator Settings", buttons: ["Cancel", "OK"] });
    if (got !== "OK") return;
    setMode(m.value);
    setAngle(a.value);
  }
  const win = app.window({ title: "Calculator", resizable: false, pad: 8, menus: [
    ["File", [{ label: "Settings…", accel: "Cmd+,", command: settings }, "-", { label: "Close Window", accel: "Cmd+W", command: () => win.close() }]],
    ["Edit", [{ label: "Copy", accel: "Cmd+C", command: () => copyText(calc.error ? "" : calc.display) },
      { label: "Paste", accel: "Cmd+V", command: async () => {
        const t = await pasteText();
        if (t === null) alert("The browser did not let the calculator read the clipboard.");
        else calc.paste(t);
        update();
      } }]],
    ["View", [...MODES.map(([k, l]) => ({ label: l, radio: mode, value: k, command: () => setMode(k) })), "-",
      ...ANGLES.map(([k, l]) => ({ label: l, radio: angle, value: k, command: () => setAngle(k) }))]],
  ] }, h("div.col", screen, options, keys));
  win.onkey = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    let k = /^\d$/.test(e.key) ? e.key : CHARS[e.key];
    if (!k || (k === "enter" && !calc.rpn)) return;
    if (k === "=" && calc.rpn) k = "enter";
    e.preventDefault();
    press(k);
  };
  app.onTheme(build);
  build();
}
