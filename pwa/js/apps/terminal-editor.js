// The Terminal's editor: a small Emacs.  Everything is drawn on a grid of
// lines; a hidden text box takes the typing, so that phones, dead keys and
// input methods work.
import { clamp, h } from "../ui.js";
import * as oberon from "./terminal-oberon.js";

// --------------------------------------------------------------------------
// Coloured JavaScript
// --------------------------------------------------------------------------
const WORDS = new Set("async await break case catch class const continue debugger default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof var void while with yield".split(" "));
const VALUES = new Set("true false null undefined NaN Infinity".split(" "));
const BEFORE_REGEX = new Set("return typeof case in of do else void delete instanceof new throw await yield".split(" "));

// [from, to, kind] for each comment, string, regex, number, keyword, value
// and function name.  Unlike one big pattern it knows a regular expression
// from a division, and code inside a template from the text around it.
export function colours(s) {
  const out = [], holes = []; // holes: how many { are open in each ${
  let i = 0, last = "", lastWord = "";
  const add = (a, b, k) => b > a && out.push([a, b, k]);
  const template = (from) => {
    while (i < s.length) {
      if (s[i] === "\\") i += 2;
      else if (s[i] === "`") {
        add(from, ++i, "s");
        last = "`";
        return;
      } else if (s[i] === "$" && s[i + 1] === "{") {
        add(from, i, "s");
        i += 2;
        holes.push(0);
        last = "{";
        return;
      } else i++;
    }
    add(from, s.length, "s");
  };
  while (i < s.length) {
    const c = s[i], from = i;
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (c === "/" && s[i + 1] === "/") {
      i = s.indexOf("\n", i);
      if (i < 0) i = s.length;
      add(from, i, "c");
      continue;
    }
    if (c === "/" && s[i + 1] === "*") {
      i = s.indexOf("*/", i + 2);
      i = i < 0 ? s.length : i + 2;
      add(from, i, "c");
      continue;
    }
    const word = lastWord;
    lastWord = "";
    if (c === '"' || c === "'") {
      for (i++; i < s.length && s[i] !== c && s[i] !== "\n"; i++) if (s[i] === "\\") i++;
      if (s[i] === c) i++;
      i = Math.min(i, s.length);
      add(from, i, "s");
    } else if (c === "`") {
      i++;
      template(from);
      continue;
    } else if (c === "/" && (!last || "(,=:[!&|?{};+-*%<>~^".includes(last) || BEFORE_REGEX.has(word))) {
      const m = /^\/(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\[\n])+\/[a-z]*/.exec(s.slice(i, i + 2000));
      i += m ? m[0].length : 1;
      if (m) add(from, i, "r");
    } else if (/[\p{L}_$]/u.test(c)) {
      while (i < s.length && /[\p{L}\p{N}_$]/u.test(s[i])) i++;
      const w = s.slice(from, i), member = last === ".";
      if (!member && WORDS.has(w)) add(from, i, "k");
      else if (!member && VALUES.has(w)) add(from, i, "n");
      else if (word === "function" || word === "class" || /^\s*\(/.test(s.slice(i, i + 20))) add(from, i, "f");
      lastWord = member ? "" : w;
    } else if (/\d/.test(c)) {
      i += /^(0[xob][\da-f_]+|\d[\d_]*(\.\d+)?(e[+-]?\d+)?)n?/i.exec(s.slice(i, i + 200))[0].length;
      add(from, i, "n");
    } else {
      i++;
      if (holes.length && c === "{") holes[holes.length - 1]++;
      if (holes.length && c === "}" && holes[holes.length - 1]-- === 0) {
        holes.pop();
        template(i);
        continue;
      }
    }
    last = s[i - 1];
  }
  return out;
}

// --------------------------------------------------------------------------
// The editor
// --------------------------------------------------------------------------
const HELP = `Keys.  C-x is Control and x; M-x is Option (or Alt) and x, or Escape and then x.

File     C-x C-s save           C-x C-w save as        C-x C-f open another file
         C-x C-c leave          C-x i put a file in here
Move     C-f C-b  a character   C-n C-p  a line        C-a C-e  ends of the line
         M-f M-b  a word        C-v M-v  a page        M-< M->  ends of the file
         M-g g  go to a line    C-l  centre            (arrows and mouse too)
Erase    C-d DEL  a character   M-d M-DEL  a word      C-k  the rest of the line
Mark     C-Space, or hold Shift with the arrows        C-x h  everything
         C-x C-x  swap the ends C-w cut  M-w copy      C-y paste, then M-y: older
Find     C-s forward  C-r back  (again: the next)      M-% replace
Change   C-/ or C-x u  undo     M-/  redo              C-t swap two characters
         TAB indent             C-o open a line        M-;  comment
         M-u M-l M-c  upper case, lower case, capital
Also     C-g stop anything      C-u 8 C-n  eight times  C-h this page

Some browsers keep C-n, C-t and C-w for themselves, except on a Mac or when the
desktop is installed: use the arrow keys and Edit > Copy there.

Press q to go back to your file.`;
const TAB = 8, kindOf = (name) => (/\.(js|mjs|cjs|json|ts|jsx)$/i.test(name) ? "JavaScript" : /\.(mod|ob2|obn)$/i.test(name) ? "Oberon" : "Text"), OPEN = "([{", CLOSE = ")]}";
const isWord = (c) => c !== undefined && /[\p{L}\p{N}_]/u.test(c);
const SHIFTED = { Comma: ",<", Period: ".>", Slash: "/?", Semicolon: ";:", Digit5: "5%", Minus: "-_" };

// What a key press is called: "C-x", "M-f", "RET"...
function keyName(e) {
  const NAMES = { Enter: "RET", Tab: "TAB", Escape: "ESC", Backspace: "DEL", " ": "SPC" };
  let k = e.key;
  if (e.altKey && !e.ctrlKey && k.length !== 1 && k !== "Dead") return "M-" + (NAMES[k] || k);
  if (e.altKey && (k === "Dead" || /[^\x20-\x7e]/.test(k))) { // Option on a Mac types something else
    const s = SHIFTED[e.code];
    k = s ? s[+e.shiftKey] : (/^(?:Key|Digit)(.)$/.exec(e.code) || [, k])[1];
  }
  k = NAMES[k] || (k.length === 1 && (e.ctrlKey || e.altKey) ? k.toLowerCase() : k);
  return (e.ctrlKey ? "C-" : "") + (e.altKey ? "M-" : "") + k;
}

// host: {read(name) -> {path, name, text (null: a new file), time}, write(path, text) -> time,
//        time(path), complete(typed) -> [names], copy(text), title(name), font() -> px}
// Gives {el, input, done (a promise), and what the Terminal's menus call}.
export function editor(host, file, line = 0) {
  let buf = "", pt = 0, mark = null, active = false, path = null, name = "untitled", time = 0, crlf = false, saved = "", kind = "Text";
  let undos = [], redos = [], kills = [], turn = 0, yanked = null, goal = null, lastCmd = "", arg = null, prefix = "", mini = null, note = "", helpOn = null, sticky = "", quitting = false;
  let starts = [0], tints = [], top = 0, left = 0, rows = 20, cols = 80, cw = 8, lh = 16, found = null, finish;
  const done = new Promise((ok) => (finish = ok));
  const screen = h("div.ed-screen"), status = h("div.ed-status"), echo = h("div.ed-echo", { ariaLive: "polite" }), probe = h("span.ed-probe", "0".repeat(50));
  const input = h("textarea.ed-input", { spellcheck: false, autocomplete: "off", ariaLabel: "Editor" });
  input.setAttribute("autocapitalize", "off");
  input.setAttribute("autocorrect", "off");
  const el = h("div.ed", { ariaLabel: "Editor" }, h("div.ed-room", screen, input, probe), status, echo);

  // ---- the text
  const dirty = () => buf !== saved;
  const rowOf = (p) => {
    let a = 0, b = starts.length - 1;
    while (a < b) {
      const m = (a + b + 1) >> 1;
      if (starts[m] <= p) a = m;
      else b = m - 1;
    }
    return a;
  };
  const endOf = (r) => (r + 1 < starts.length ? starts[r + 1] - 1 : buf.length), lineText = (r) => buf.slice(starts[r], endOf(r));
  const column = (p) => { // as seen, with tabs
    let c = 0;
    for (let i = starts[rowOf(p)]; i < p; i++) c += buf[i] === "\t" ? TAB - (c % TAB) : 1;
    return c;
  };
  const at = (r, want) => {
    let c = 0, i = starts[r];
    for (const e = endOf(r); i < e && c < want; i++) c += buf[i] === "\t" ? TAB - (c % TAB) : 1;
    return /[\udc00-\udfff]/.test(buf[i] || "") ? i + 1 : i;
  };
  const measure = () => {
    starts = [0];
    for (let i = buf.indexOf("\n"); i >= 0; i = buf.indexOf("\n", i + 1)) starts.push(i + 1);
    tints = buf.length > 400000 ? [] : kind === "JavaScript" ? colours(buf) : kind === "Oberon" ? oberon.colours(buf) : [];
  };
  // Every change goes through here, so that it can be undone.
  function replace(a, b, text, join = false) {
    if (helpOn) throw new Error("This page is only for reading (q goes back)");
    if (a === b && !text) return;
    const u = undos.at(-1), old = buf.slice(a, b);
    if (join && u?.join && a === b && u.at + u.ins.length === a && !u.old && u.ins.length < 20) u.ins += text;
    else undos.push({ at: a, old, ins: text, pt, join });
    if (undos.length > 5000) undos.shift();
    redos = [];
    apply(a, b, text);
  }
  function apply(a, b, text) {
    buf = buf.slice(0, a) + text + buf.slice(b);
    if (mark !== null) mark = mark >= b ? mark + text.length - (b - a) : Math.min(mark, a);
    pt = a + text.length;
    measure();
  }
  // Several changes undone as one.
  function together(fn) {
    const n = undos.length;
    fn();
    if (undos.length > n + 1) undos.push({ all: undos.splice(n), pt: undos[n]?.pt });
  }
  function back(u) {
    if (u.all) [...u.all].reverse().forEach(back);
    else apply(u.at, u.at + u.ins.length, u.old);
    pt = clamp(u.pt ?? pt, 0, buf.length);
  }
  function forth(u) {
    if (u.all) u.all.forEach(forth);
    else apply(u.at, u.at + u.old.length, u.ins);
  }
  const undo = () => {
    if (!undos.length) return say("Nothing more to undo");
    const u = undos.pop();
    back(u);
    redos.push(u);
    say("Undo");
  }, redo = () => {
    if (!redos.length) return say("Nothing to redo");
    const u = redos.pop();
    forth(u);
    undos.push(u);
    say("Redo");
  };

  // ---- on the screen
  const say = (s) => (note = s);
  function match() { // the bracket that goes with the one at the cursor
    const go = (i, a, b, d) => {
      for (let n = 0, k = 0; i >= 0 && i < buf.length && k < 20000; i += d, k++) {
        if (tint(i)) continue;
        if (buf[i] === a) n++;
        else if (buf[i] === b && !--n) return i;
      }
      return null;
    };
    if (kind !== "JavaScript" && kind !== "Oberon") return null;
    const o = OPEN.indexOf(buf[pt] || " "), c = CLOSE.indexOf(buf[pt - 1] || " ");
    if (o >= 0 && !tint(pt)) return go(pt, OPEN[o], CLOSE[o], 1);
    return c >= 0 && !tint(pt - 1) ? go(pt - 1, CLOSE[c], OPEN[c], -1) : null;
  }
  function tint(p) {
    let a = 0, b = tints.length - 1;
    while (a <= b) {
      const m = (a + b) >> 1, t = tints[m];
      if (p < t[0]) b = m - 1;
      else if (p >= t[1]) a = m + 1;
      else return t[2];
    }
    return "";
  }
  let waiting = false;
  const draw = () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      if (el.isConnected) paint();
    });
  };
  function paint() {
    const box = screen.getBoundingClientRect();
    cw = probe.getBoundingClientRect().width / 50 || 8;
    lh = parseFloat(getComputedStyle(screen).lineHeight) || 16;
    rows = Math.max(1, Math.floor((box.height + 1) / lh));
    cols = Math.max(4, Math.floor(box.width / cw));
    const r = rowOf(pt), c = column(pt);
    if (r < top || r >= top + rows) top = Math.max(0, r === top - 1 ? r : r === top + rows ? top + 1 : r - (rows >> 1));
    if (c < left || c > left + cols - 2) left = c < cols - 1 ? 0 : Math.max(0, c - (cols >> 1));
    const [ra, rb] = region() || [-1, -1], pair = match(), what = mini?.find ? mini.text : "", cased = /\p{Lu}/u.test(what);
    const out = [];
    for (let k = top; k < Math.min(starts.length, top + rows); k++) {
      const a = starts[k], e = endOf(k), hits = [];
      if (what) {
        const s = cased ? buf.slice(a, e) : buf.slice(a, e).toLowerCase(), w = cased ? what : what.toLowerCase();
        for (let j = s.indexOf(w); j >= 0 && hits.length < 200; j = s.indexOf(w, j + w.length)) hits.push([a + j, a + j + w.length]);
      }
      const div = h("div");
      let run = "", cls = null, col = 0;
      const flush = () => {
        if (run) div.append(cls ? h("span", { className: cls }, run) : run);
        run = "";
      };
      for (let i = a; i <= e && col < left + cols; i++) {
        let ch = i < e ? buf[i] : " ", w = 1;
        if (/[\ud800-\udbff]/.test(ch) && i + 1 < e) ch += buf[++i];
        if (ch === "\t") {
          w = TAB - (col % TAB);
          ch = " ".repeat(w);
        } else if (/[\x00-\x1f\x7f]/.test(ch)) ch = "\u00b7";
        const p = i - (ch.length === 2 && w === 1 ? 1 : 0), t = i < e ? tint(p) : "";
        const now = [t && "tk-" + t, p >= ra && p < rb && "ed-region", hits.some(([x, y]) => p >= x && p < y) && "ed-hit", p === pair && "ed-pair"].filter(Boolean).join(" ");
        const mine = p === pt && !(mini && !mini.find);
        if (i === e && !mine && !now) break;
        if (col + w > left) {
          if (now !== cls || mine) flush();
          cls = now;
          if (mine) {
            div.append(h("span", { className: (now + " ed-cursor").trim() }, ch[0] === " " ? " " : ch));
            run = ch[0] === " " ? ch.slice(1) : "";
          } else run += col < left ? ch.slice(left - col) : ch;
        }
        col += w;
      }
      flush();
      if (!div.childNodes.length) div.append("\u200b");
      if (column(e) > left + cols) div.append(h("span.ed-more", "$"));
      out.push(div);
    }
    screen.replaceChildren(...out);
    Object.assign(input.style, { left: clamp((c - left) * cw, 0, box.width - 10) + "px", top: (r - top) * lh + "px" });
    const all = starts.length, where = all <= rows ? "All" : top === 0 ? "Top" : top + rows >= all ? "Bot" : Math.round((100 * top) / (all - rows)) + "%";
    status.textContent = ` ${helpOn ? "%%" : dirty() ? "**" : "--"}  ${helpOn ? "Help" : name}   ${where}  L${r + 1} C${c}   (${helpOn ? "Help" : kind})`;
    if (mini) echo.replaceChildren(mini.prompt + (mini.ask ? "" : mini.text), h("span.ed-cursor", " "));
    else echo.textContent = note || (prefix || (arg !== null ? `C-u ${arg}` : "")) || "\u00a0";
    host.title(helpOn ? "Help" : (dirty() ? "\u2022 " : "") + name);
  }

  // ---- marking and moving
  const region = () => (active && mark !== null && mark !== pt ? [Math.min(mark, pt), Math.max(mark, pt)] : null);
  const must = () => region() || (() => {
    throw new Error("Nothing is marked (C-Space starts a mark)");
  })();
  const setMark = (p = pt, on = true) => ([mark, active] = [p, on]);
  const right = (p) => Math.min(buf.length, p + (/[\ud800-\udbff]/.test(buf[p] || "") ? 2 : 1)), leftOf = (p) => Math.max(0, p - (/[\udc00-\udfff]/.test(buf[p - 1] || "") ? 2 : 1));
  const wordOn = (p) => {
    while (p < buf.length && !isWord(buf[p])) p++;
    while (isWord(buf[p])) p++;
    return p;
  }, wordBack = (p) => {
    while (p > 0 && !isWord(buf[p - 1])) p--;
    while (p > 0 && isWord(buf[p - 1])) p--;
    return p;
  };
  const vertical = (n) => {
    goal ??= column(pt);
    const r = rowOf(pt) + n;
    if (r < 0) return (pt = 0);
    if (r >= starts.length) return (pt = buf.length);
    pt = at(r, goal);
  };
  const page = (d) => {
    const step = Math.max(1, rows - 2) * d;
    top = clamp(top + step, 0, Math.max(0, starts.length - 1));
    vertical(step);
  };
  const scroll = (n) => { // the wheel: the cursor stays on the screen
    top = clamp(top + n, 0, Math.max(0, starts.length - Math.min(rows, 3)));
    const r = rowOf(pt), to = clamp(r, top, top + rows - 1);
    if (r !== to) pt = at(Math.min(to, starts.length - 1), (goal ??= column(pt)));
    draw();
  };

  // ---- cutting and pasting
  function kill(a, b, front = false) {
    if (a === b) return;
    const s = buf.slice(a, b);
    if (lastCmd === "kill" && kills.length) kills[0] = front ? s + kills[0] : kills[0] + s;
    else kills = [s, ...kills].slice(0, 30);
    replace(a, b, "");
    thisCmd = "kill";
  }
  let thisCmd = "";
  const keep = (s) => {
    kills = [s, ...kills].slice(0, 30);
    host.copy(s);
  };
  const typeIn = (s, join = false) => {
    s = s.replace(/\r\n?/g, "\n");
    const g = region();
    if (g) replace(...g, s);
    else replace(pt, pt, s, join);
    active = false;
  };

  // ---- the shape of a program
  const strip = (r) => { // a line without its comments and strings
    let s = "";
    for (let i = starts[r]; i < endOf(r); i++) s += "csr".includes(tint(i) || "-") ? " " : buf[i];
    return s;
  };
  function indentFor(r) {
    if (kind === "Oberon") return oberon.indents(buf, r, r, TAB)[0];
    if (kind !== "JavaScript" || (r > 0 && ["s", "c"].includes(tint(starts[r] - 1)) && tint(starts[r]) === tint(starts[r] - 1) && !/^\s*\/\//.test(lineText(r - 1)) && !/^\s*["']/.test(lineText(r)))) return null;
    let p = r - 1;
    while (p >= 0 && !lineText(p).trim()) p--;
    if (p < 0) return 0;
    let n = /^[ \t]*/.exec(lineText(p))[0].replace(/\t/g, " ".repeat(TAB)).length, depth = 0;
    for (const c of strip(p).trim().replace(/^[)\]}]+/, "")) {
      if (OPEN.includes(c)) depth++;
      else if (CLOSE.includes(c)) depth--;
    }
    n += 2 * Math.sign(depth);
    if (/^\s*[)\]}]/.test(strip(r))) n -= 2;
    return Math.max(0, n);
  }
  function indent(r, n = indentFor(r)) {
    if (n === null) return false;
    const a = starts[r], old = /^[ \t]*/.exec(lineText(r))[0], keepAt = pt - a - old.length;
    if (old !== " ".repeat(n)) {
      const was = pt;
      replace(a, a + old.length, " ".repeat(n));
      pt = was < a ? was : a + n + Math.max(0, keepAt);
    } else if (keepAt < 0 && pt >= a) pt = a + n;
    return true;
  }
  // Oberon's END, ELSE and so on go back to where they belong once they are there: when ONLY that was typed, or the line is left
  const settle = (only) => kind === "Oberon" && !helpOn && (only ? oberon.MOVERS : oberon.MOVED).test(only ? buf.slice(starts[rowOf(pt)], pt) : lineText(rowOf(pt))) && indent(rowOf(pt));
  const eachLine = (fn) => {
    const [a, b] = region() || [pt, pt], r0 = rowOf(a), r1 = rowOf(Math.max(a, b - (b > a && buf[b - 1] === "\n" ? 1 : 0)));
    together(() => {
      for (let r = r0; r <= r1; r++) fn(r, r0, r1);
    });
  };
  function comment() {
    if (kind === "Oberon") return enclose();
    const lead = kind === "JavaScript" ? "// " : "# ", bare = lead.trim(), [a, b] = region() || [pt, pt], r0 = rowOf(a), r1 = rowOf(Math.max(a, b - 1)), some = [];
    for (let r = r0; r <= r1; r++) if (lineText(r).trim()) some.push(r);
    const off = some.length && some.every((r) => lineText(r).trimStart().startsWith(bare)), col = Math.min(...some.map((r) => /^\s*/.exec(lineText(r))[0].length));
    if (!some.length) return typeIn(lead);
    const here = pt;
    let moved = 0;
    together(() => {
      for (const r of some) {
        const p = starts[r] + (off ? /^\s*/.exec(lineText(r))[0].length : col), n = off ? (buf.startsWith(lead, p) ? lead.length : bare.length) : 0;
        replace(p, p + n, off ? "" : lead);
        if (p <= here + moved) moved += off ? -n : lead.length;
      }
    });
    pt = clamp(here + moved, 0, buf.length);
    active = false;
  }
  function enclose() { // each line in (* and *), or out of them
    const [a, b] = region() || [pt, pt], r0 = rowOf(a), r1 = rowOf(Math.max(a, b - 1)), some = [];
    for (let r = r0; r <= r1; r++) if (lineText(r).trim()) some.push(r);
    if (!some.length) {
      typeIn("(*  *)");
      pt -= 3;
      return;
    }
    const inside = /^(\s*)\(\* ?(.*?) ?\*\)(\s*)$/, off = some.every((r) => inside.test(lineText(r))), row = rowOf(pt);
    together(() => {
      for (const r of some) {
        const s = lineText(r), m = inside.exec(s);
        replace(starts[r], endOf(r), off ? m[1] + m[2] + m[3] : s.replace(/^(\s*)(.*?)(\s*)$/, "$1(* $2 *)"));
      }
    });
    pt = endOf(row);
    active = false;
  }
  const recase = (fn) => {
    const g = region(), a = g ? g[0] : pt, b = g ? g[1] : wordOn(pt);
    replace(a, b, fn(buf.slice(a, b)));
    active = false;
  };

  // ---- questions on the bottom line
  function ask(prompt, then, { text = "", files = false } = {}) {
    mini = { prompt, text, then, files };
  }
  const choose = (prompt, keys) => { // one key answers
    mini = { prompt, text: "", ask: true, key(k) {
      const fn = keys[k];
      if (!fn) return say(prompt);
      mini = null;
      return fn();
    } };
  };
  function find(dir) {
    const from = pt, was = [mark, active];
    mini = { prompt: "", text: "", find: true, dir, from, key(k, ch) {
      const seek = (start) => {
        const t = this.text, cased = /\p{Lu}/u.test(t), s = cased ? buf : buf.toLowerCase(), w = cased ? t : t.toLowerCase();
        const j = !t ? -1 : this.dir > 0 ? s.indexOf(w, start) : start < 0 ? -1 : s.lastIndexOf(w, start);
        this.bad = !!t && j < 0;
        if (j >= 0) {
          pt = this.dir > 0 ? j + t.length : j;
          this.hit = j;
        }
        this.prompt = `${this.bad ? "Failing " : this.round ? "Wrapped " : ""}I-search${this.dir < 0 ? " backward" : ""}: `;
      };
      if (!k && !ch) return seek(pt); // just begun
      if (k === "C-s" || k === "C-r") {
        const d = k === "C-s" ? 1 : -1, turned = d !== this.dir;
        this.dir = d;
        if (!this.text) {
          this.text = found || "";
          return seek(pt);
        }
        if (this.bad && !turned) {
          this.round = true;
          return seek(d > 0 ? 0 : buf.length);
        }
        return seek(d > 0 ? this.hit + 1 : this.hit - 1);
      }
      if (ch) {
        this.text += ch;
        return seek(this.hit ?? (this.dir > 0 ? from : from - 1));
      }
      if (k === "DEL") {
        this.text = this.text.slice(0, -1);
        this.hit = undefined;
        pt = from;
        return seek(this.dir > 0 ? from : from - 1);
      }
      if (this.text) found = this.text;
      mini = null;
      if (k === "C-g") {
        pt = from;
        [mark, active] = was;
        return say("Quit");
      }
      setMark(from, false);
      if (k !== "RET" && k !== "ESC") return press(k); // any other command ends the search
    } };
    mini.key("");
  }
  const swap = () => ask("Replace: ", (what) => what && ask(`Replace “${what}” with: `, (by) => {
    const cased = /\p{Lu}/u.test(what), w = cased ? what : what.toLowerCase(), undoAt = undos.length;
    let n = 0;
    const next = () => {
      const j = (cased ? buf : buf.toLowerCase()).indexOf(w, pt);
      if (j < 0) return -1;
      pt = j + w.length;
      setMark(j);
      return j;
    }, end = () => {
      active = false;
      mini = null;
      if (undos.length > undoAt + 1) undos.push({ all: undos.splice(undoAt), pt: undos[undoAt]?.pt });
      say(`Replaced ${n}`);
    }, one = () => {
      replace(mark, pt, by);
      n++;
    }, step = () => {
      if (next() < 0) return end();
      mini = { prompt: `Replace “${what}” with “${by}”?  (y, n, ! all, q stop) `, text: "", ask: true, key(k) {
        if (k === "y" || k === "SPC") return one(), step();
        if (k === "n" || k === "DEL") return step();
        if (k === ".") return one(), end();
        if (k === "!") {
          do one();
          while (next() >= 0);
          return end();
        }
        if (["q", "RET", "ESC", "C-g"].includes(k)) end();
      } };
    };
    step();
  }));

  // ---- files
  function show(f) {
    ({ path, name } = f);
    time = f.time;
    crlf = /\r\n/.test(f.text || "");
    buf = saved = (f.text ?? "").replace(/\r\n/g, "\n");
    kind = kindOf(name);
    pt = top = left = 0;
    [mark, active, undos, redos] = [null, false, [], []];
    measure();
    say(f.text === null ? "(New file)" : `${starts.length} line${starts.length === 1 ? "" : "s"}.  C-x C-s saves, C-x C-c leaves, C-h shows the keys.`);
  }
  async function write(to = path) {
    if (!to) return saveAs();
    const text = buf;
    time = await host.write(to, crlf ? text.replace(/\n/g, "\r\n") : text);
    saved = text;
    path = to;
    say(`Wrote ${name}`);
    return true;
  }
  async function save() {
    if (helpOn) return say("This is only the help page");
    if (path && !dirty() && time) return say("(No changes need to be saved)"), true;
    if (path && host.time(path) !== time) {
      return new Promise((ok) => choose(`${name} was changed by something else.  Save anyway? (y or n) `, { y: async () => ok(await write()), n: () => ok(false), "C-g": () => ok(false) }));
    }
    return write();
  }
  const saveAs = () => new Promise((ok) => {
    ask("Write file: ", async (s) => {
      if (!s) return ok(false);
      const f = host.locate(s), go = async () => {
        const was = [name, kind];
        name = f.name;
        kind = kindOf(name);
        measure();
        try {
          ok(await write(f.path));
        } catch (e) {
          [name, kind] = was;
          measure();
          ok(false);
          throw e;
        }
      };
      if (f.path !== path && host.time(f.path)) choose(`${f.name} is there already.  Replace it? (y or n) `, { y: go, n: () => ok(false), "C-g": () => ok(false) });
      else await go();
    }, { files: true });
    mini.stop = () => ok(false);
  });
  const settled = (then) => { // leave this text: ask first when it was changed
    if (!dirty()) return then();
    choose(`Save ${name}? (y, n, or C-g to stay) `, { y: async () => (await save()) && then(), n: then, "C-g": () => say("Quit") });
  };
  const openFile = () => settled(() => ask("Find file: ", async (s) => s && show(await host.read(s)), { files: true }));
  const leave = () => settled(() => {
    quitting = true;
    finish();
  });
  const quitHelp = () => {
    const w = helpOn;
    helpOn = null;
    ({ buf, pt, top, left, kind, mark, active } = w);
    measure();
  };
  const showHelp = () => {
    if (helpOn) return quitHelp();
    helpOn = { buf, pt, top, left, kind, mark, active };
    [buf, pt, top, left, kind, mark, active] = [HELP, 0, 0, 0, "Help", null, false];
    measure();
  };

  // ---- the keys
  const times = (fn) => {
    for (let i = 0; i < Math.min(arg ?? 1, 5000); i++) fn();
  };
  const MOVES = {
    "C-f": () => times(() => (pt = right(pt))), "C-b": () => times(() => (pt = leftOf(pt))), "C-n": () => vertical(arg ?? 1), "C-p": () => vertical(-(arg ?? 1)),
    "C-a": () => (pt = starts[rowOf(pt)]), "C-e": () => (pt = endOf(rowOf(pt))), "C-v": () => page(1), "M-v": () => page(-1),
    "M-f": () => times(() => (pt = wordOn(pt))), "M-b": () => times(() => (pt = wordBack(pt))),
    "M-<": () => ((mark = pt), (pt = 0)), "M->": () => ((mark = pt), (pt = buf.length)),
    "M-m": () => (pt = starts[rowOf(pt)] + /^\s*/.exec(lineText(rowOf(pt)))[0].length),
  };
  Object.assign(MOVES, { ArrowRight: MOVES["C-f"], ArrowLeft: MOVES["C-b"], ArrowDown: MOVES["C-n"], ArrowUp: MOVES["C-p"], Home: MOVES["C-a"], End: MOVES["C-e"], PageDown: MOVES["C-v"], PageUp: MOVES["M-v"],
    "M-ArrowRight": MOVES["M-f"], "M-ArrowLeft": MOVES["M-b"], "C-ArrowRight": MOVES["M-f"], "C-ArrowLeft": MOVES["M-b"], "C-Home": MOVES["M-<"], "C-End": MOVES["M->"] });
  const swapEnds = () => {
    if (mark === null) throw new Error("No mark is set");
    [mark, pt, active] = [pt, mark, true];
  };
  const gotoLine = () => ask("Go to line: ", (s) => {
    if (/^\d+$/.test(s)) pt = starts[clamp(+s, 1, starts.length) - 1];
  });
  const cut = () => {
    const [a, b] = must();
    keep(buf.slice(a, b));
    replace(a, b, "");
    active = false;
  }, copy = () => {
    const [a, b] = must();
    keep(buf.slice(a, b));
    active = false;
    say("Copied");
  };
  const KEYS = {
    "C-g": () => {
      active = false;
      say("Quit");
    },
    "C-SPC": () => {
      setMark();
      say("Mark set");
    },
    "C-l": () => (top = Math.max(0, rowOf(pt) - (rows >> 1))),
    RET: () => together(() => times(() => {
      const r = rowOf(pt);
      if (!region()) settle();
      // no spaces are left behind on an empty line
      if (!region() && pt === endOf(r) && lineText(r) && !lineText(r).trim() && !helpOn) replace(starts[r], pt, "");
      typeIn("\n");
      indent(rowOf(pt));
    })),
    "C-o": () => {
      const p = pt;
      typeIn("\n");
      pt = p;
    },
    TAB: () => {
      if (kind !== "JavaScript" && kind !== "Oberon") return typeIn(" ".repeat(2 - (column(pt) % 2)));
      const g = region();
      let all = null; // (Oberon's lines are looked at once, all together)
      eachLine((r, r0, r1) => {
        if (g && !lineText(r).trim()) replace(starts[r], endOf(r), "");
        else if (kind === "Oberon") indent(r, (all ??= oberon.indents(buf, r0, r1, TAB))[r - r0]);
        else indent(r);
      });
      if (g) active = false;
    },
    DEL: () => (region() ? (replace(...region(), ""), (active = false)) : times(() => replace(leftOf(pt), pt, ""))),
    "C-d": () => (region() ? (replace(...region(), ""), (active = false)) : times(() => replace(pt, right(pt), ""))),
    "M-d": () => kill(pt, wordOn(pt)), "M-DEL": () => kill(wordBack(pt), pt, true),
    "C-k": () => times(() => {
      const e = endOf(rowOf(pt)), rest = buf.slice(pt, e);
      kill(pt, arg !== null || !rest.trim() ? Math.min(buf.length, e + 1) : e);
      lastCmd = "kill";
    }),
    "C-w": cut, "M-w": copy,
    "C-y": () => {
      if (!kills.length) return say("Nothing has been cut yet (Edit > Paste brings in the clipboard)");
      turn = 0;
      const a = region()?.[0] ?? pt;
      typeIn(kills[0]);
      yanked = [a, pt];
      setMark(a, false);
      thisCmd = "yank";
    },
    "M-y": () => {
      if (lastCmd !== "yank") return say("M-y follows C-y");
      turn = (turn + 1) % kills.length;
      replace(...yanked, kills[turn]);
      yanked = [yanked[0], pt];
      thisCmd = "yank";
    },
    "C-t": () => {
      let p = pt === endOf(rowOf(pt)) ? pt - 1 : pt;
      if (p < 1) return;
      const a = leftOf(p), b = right(p);
      replace(a, b, buf.slice(p, b) + buf.slice(a, p));
    },
    "C-/": undo, "C-_": undo, "M-/": redo, "C-s": () => find(1), "C-r": () => find(-1), "M-%": swap, "M-;": comment, "C-h": showHelp, F1: showHelp,
    "M-u": () => recase((s) => s.toUpperCase()), "M-l": () => recase((s) => s.toLowerCase()), "M-c": () => recase((s) => s.toLowerCase().replace(/[\p{L}\p{N}]+/gu, (w) => w[0].toUpperCase() + w.slice(1))),
    "M-g g": gotoLine, "M-g M-g": gotoLine, "C-x C-s": save, "C-x s": save, "C-x C-w": saveAs, "C-x C-f": openFile, "C-x C-c": leave, "C-x u": undo, "C-x h": () => {
      setMark(buf.length);
      pt = 0;
    },
    "C-x C-x": swapEnds, "C-x i": () => ask("Insert file: ", async (s) => s && typeIn((await host.read(s)).text ?? ""), { files: true }),
    "C-x =": () => say(pt < buf.length ? `${JSON.stringify(buf[pt])}, character ${pt + 1} of ${buf.length}` : `End of the file, ${buf.length} characters`),
  };
  Object.assign(KEYS, { Delete: KEYS["C-d"], "C-@": KEYS["C-SPC"], "C-DEL": KEYS["M-DEL"], "C-j": KEYS.RET, "C-m": KEYS.RET, "C-i": KEYS.TAB, "S-TAB": KEYS.TAB, "C-x C-u": KEYS["M-u"], "C-x C-l": KEYS["M-l"], "M-Delete": KEYS["M-d"], "C-x k": leave });
  const PREFIX = new Set(["C-x", "M-g", "C-c"]);

  // k: the key's name; ch: what it types, if anything
  async function press(k, ch = "", shift = false) {
    try {
      note = "";
      if (mini) return await question(k, ch);
      if (helpOn && (ch === "q" || k === "C-g" || (k === "ESC" && !prefix))) return quitHelp();
      if (k === "ESC" && prefix !== "ESC") return void (prefix = "ESC");
      if (prefix === "ESC") {
        prefix = "";
        if (k === "ESC") return;
        return await press("M-" + k.replace(/^C-/, ""), "", shift);
      }
      if (k === "C-g" && (prefix || arg !== null)) {
        prefix = "";
        arg = null;
        return say("Quit");
      }
      if (k === "C-u" && !prefix) return void (arg = arg === null ? 4 : arg * 4), void (digits = false);
      if (arg !== null && !prefix && /^\d$/.test(ch)) {
        arg = Math.min(9999, digits ? arg * 10 + +ch : +ch);
        digits = true;
        return;
      }
      if (prefix) k = `${prefix} ${k}`;
      else if (PREFIX.has(k)) return void (prefix = k);
      prefix = "";
      thisCmd = "";
      const move = MOVES[k], fn = KEYS[k];
      if (move) {
        if (shift && !active) setMark();
        else if (!shift && byShift) active = false;
        byShift = shift && active;
        if (!/^(C-n|C-p|C-v|M-v|Arrow(Up|Down)|Page)/.test(k)) goal = null;
        move();
      } else {
        goal = null;
        byShift = false;
        if (fn) await fn();
        else if (ch && !k.includes(" ")) {
          times(() => typeIn(ch, true));
          settle(true);
          if (CLOSE.includes(ch) && kind === "JavaScript" && lineText(rowOf(pt)).trim() === ch) indent(rowOf(pt));
        } else say(`${k} does nothing here (C-h shows the keys)`);
      }
      lastCmd = thisCmd;
      arg = null;
    } catch (e) {
      arg = null;
      say(e.message);
    } finally {
      draw();
    }
  }
  let digits = false, byShift = false;
  async function question(k, ch) {
    const m = mini;
    if (m.key) return m.key(k, ch);
    if (k === "C-g" || k === "ESC") {
      mini = null;
      m.stop?.();
      return say("Quit");
    }
    if (k === "RET") {
      mini = null;
      return m.then(m.text.trim());
    }
    if (ch) m.text += ch;
    else if (k === "DEL") m.text = [...m.text].slice(0, -1).join("");
    else if (k === "C-u" || k === "C-k") m.text = "";
    else if (k === "C-y") m.text += (kills[0] || "").split("\n")[0];
    else if (k === "TAB" && m.files) {
      const all = host.complete(m.text);
      let same = all[0] || m.text;
      for (const n of all) while (!n.startsWith(same)) same = same.slice(0, -1);
      if (all.length > 1 && same === m.text) m.prompt = m.prompt.replace(/ \[.*\]/, "").replace(/: $/, ` [${all.slice(0, 12).map((n) => n.replace(/^.*\/(?=.)/, "")).join("  ")}${all.length > 12 ? " …" : ""}]: `);
      else m.text = same;
    }
  }

  // ---- typing, the mouse, and a row of keys for a phone
  input.addEventListener("keydown", (e) => {
    if (e.isComposing || e.metaKey || ["Shift", "Control", "Alt", "Meta", "CapsLock", "Dead", "Unidentified", "Process"].includes(e.key)) {
      if (e.metaKey && "sz".includes(e.key.toLowerCase())) {
        e.preventDefault();
        e.stopPropagation();
        press(e.key.toLowerCase() === "s" ? "C-x" : e.shiftKey ? "M-/" : "C-/");
        if (e.key.toLowerCase() === "s") press("C-s");
      }
      return;
    }
    if (e.getModifierState("AltGraph")) return e.stopPropagation(); // types a character
    let k = keyName(e);
    const plain = !e.ctrlKey && !e.altKey && e.key.length === 1;
    if (plain && !sticky && !prefix && !mini?.ask) return e.stopPropagation(); // comes back as input
    if (e.altKey && !e.ctrlKey && e.key.length === 1 && !KEYS[k] && !MOVES[k] && !PREFIX.has(k)) return e.stopPropagation(); // Option types a symbol
    if (/^F\d/.test(k) && !KEYS[k]) return;
    e.preventDefault();
    e.stopPropagation();
    k = stick(k);
    press(k, plain && !/^[CM]-/.test(k) ? e.key : "", e.shiftKey && !plain);
  });
  const stick = (k) => {
    if (!sticky) return k;
    k = sticky + (k.length === 1 ? k.toLowerCase() : k);
    hold("");
    return k;
  };
  const typed = () => {
    const s = input.value;
    input.value = "";
    if (!s) return;
    if ([...s].length === 1) {
      const k = stick(s === "\n" ? "RET" : s === " " ? "SPC" : s);
      press(k, /^[CM]-|^RET$/.test(k) ? "" : s);
    } else if (mini && !mini.ask) press("", s.replace(/\n/g, " "));
    else if (!mini) paste(s);
  };
  input.addEventListener("beforeinput", (e) => { // phones without key events
    if (!/^delete/.test(e.inputType) || input.value) return;
    e.preventDefault();
    press("DEL");
  });
  input.addEventListener("input", (e) => !e.isComposing && typed());
  input.addEventListener("compositionend", typed);
  input.addEventListener("paste", (e) => {
    e.preventDefault();
    paste(e.clipboardData.getData("text/plain"));
  });
  const paste = (s) => {
    if (!s) return;
    try {
      if (mini && !mini.ask) press("", s.split(/\r?\n/)[0]);
      else if (!mini) {
        typeIn(s);
        settle(true); // (keyboards on a screen send whole words)
      }
    } catch (e) {
      say(e.message);
    }
    draw();
  };
  const spot = (e) => {
    const b = screen.getBoundingClientRect(), r = clamp(top + Math.floor((e.clientY - b.top) / lh), 0, starts.length - 1);
    return at(r, Math.max(0, left + Math.round((e.clientX - b.left) / cw - 0.2)));
  };
  let from = null, slid = 0;
  screen.addEventListener("pointerdown", (e) => {
    if (e.button || mini) return;
    e.preventDefault();
    input.focus({ preventScroll: true });
    screen.setPointerCapture(e.pointerId);
    from = { y: e.clientY, touch: e.pointerType === "touch", p: spot(e) };
    slid = 0;
    if (from.touch) return;
    if (e.shiftKey) {
      if (!active) setMark();
    } else setMark(from.p, false);
    pt = from.p;
    goal = null;
    note = "";
    draw();
  });
  screen.addEventListener("pointermove", (e) => {
    if (!from) return;
    if (from.touch) { // a finger scrolls
      const n = Math.trunc((from.y - e.clientY) / lh);
      if (n) {
        from.y -= n * lh;
        slid += Math.abs(n);
        scroll(n);
      }
      return;
    }
    const p = spot(e);
    if (p === pt) return;
    pt = p;
    active = byShift = true;
    draw();
  });
  screen.addEventListener("pointerup", () => {
    if (from?.touch && !slid) {
      pt = from.p;
      goal = null;
      active = false;
      draw();
    }
    from = null;
  });
  screen.addEventListener("pointercancel", () => (from = null));
  screen.addEventListener("dblclick", (e) => {
    const p = spot(e);
    let a = p, b = p;
    while (isWord(buf[a - 1])) a--;
    while (isWord(buf[b])) b++;
    if (a === b) return;
    pt = b;
    setMark(a);
    byShift = true;
    draw();
  });
  let rolled = 0;
  screen.addEventListener("wheel", (e) => {
    e.preventDefault();
    rolled += e.deltaMode ? e.deltaY * lh : e.deltaY;
    const n = Math.trunc(rolled / lh);
    rolled -= n * lh;
    if (n) scroll(n);
  }, { passive: false });
  const keys = [["Ctrl", "C-"], ["Meta", "M-"]].map(([label, s]) => h("button", { onclick: () => hold(sticky === s ? "" : s) }, label));
  function hold(s) {
    sticky = s;
    keys[0].classList.toggle("on", s === "C-");
    keys[1].classList.toggle("on", s === "M-");
  }
  const tap = (label, ...ks) => h("button", { onclick: async () => {
    for (const k of ks) await press(stick(k));
  } }, label);
  const row = h("div.ed-keys", ...keys, tap("Tab", "TAB"), tap("◀", "ArrowLeft"), tap("▶", "ArrowRight"), tap("▲", "ArrowUp"), tap("▼", "ArrowDown"), tap("Stop", "C-g"), tap("Save", "C-x", "C-s"), tap("Exit", "C-x", "C-c"), tap("Keys", "C-h"));
  row.addEventListener("pointerdown", (e) => e.preventDefault()); // the keyboard stays up
  row.addEventListener("click", () => input.focus({ preventScroll: true }));
  el.append(row);
  new ResizeObserver(draw).observe(screen);

  show(file);
  if (line) pt = starts[clamp(line, 1, starts.length) - 1];
  draw();
  return {
    el, input, done, draw, dirty, save, press, paste, name: () => name,
    copy: () => region() && press("M-w"), all: () => press("C-x").then(() => press("h")), quit: () => (quitting = true, finish()), left: () => quitting,
  };
}
