// Oberon for the Terminal's editor: its colours, and where its lines begin.
const WORDS = new Set("ARRAY BEGIN BY CASE CONST DIV DO ELSE ELSIF END EXIT FOR IF IMPORT IN IS LOOP MOD MODULE OF OR POINTER PROCEDURE RECORD REPEAT RETURN THEN TO TYPE UNTIL VAR WHILE WITH".split(" "));
const TYPES = new Set("BOOLEAN BYTE CHAR INTEGER LONGINT LONGREAL REAL SET SHORTINT STRING".split(" ")), VALUES = new Set("TRUE FALSE NIL".split(" "));
const TOKEN = /\(\*|"[^"\n]*"?|'[^'\n]*'?|\d[\dA-F]*[HX](?!\w)|\d+(?:\.(?!\.)\d*(?:[ED][+-]?\d+)?)?|[\p{L}_][\p{L}\p{N}_]*|:=|<=|>=|\.\.|[^\s]/gu;

/** fn(from, to, text) for each word, number, string and sign; text is null for a comment, which may hold others */
function scan(s, fn) {
  TOKEN.lastIndex = 0;
  for (let m; (m = TOKEN.exec(s)); ) {
    if (m[0] !== "(*") {
      fn(m.index, TOKEN.lastIndex, m[0]);
      continue;
    }
    const ends = /\(\*|\*\)/g;
    ends.lastIndex = TOKEN.lastIndex;
    let depth = 1, e;
    while (depth && (e = ends.exec(s))) depth += e[0] === "(*" ? 1 : -1;
    TOKEN.lastIndex = depth ? s.length : ends.lastIndex;
    fn(m.index, TOKEN.lastIndex, null);
  }
}

/** [from, to, kind] for each comment, string, number, keyword, type and procedure's name */
export function colours(s) {
  const out = [];
  let last = "";
  scan(s, (a, b, t) => {
    if (t === null) return void out.push([a, b, "c"]);
    const kind = /^["']/.test(t) ? "s" : /^\d/.test(t) || VALUES.has(t) ? "n" : WORDS.has(t) ? "k" : TYPES.has(t) ? "t" : /^[\p{L}_]/u.test(t) && (last === "PROCEDURE" || /^\*?[ \t]*\((?!\*)/.test(s.slice(b, b + 20))) ? "f" : "";
    if (kind) out.push([a, b, kind]);
    last = t;
  });
  return out;
}

/** words that move their line when they are typed */
export const MOVERS = /^\s*(?:END|ELSE|ELSIF|UNTIL|BEGIN|VAR|CONST|TYPE|IMPORT|PROCEDURE|\|)$/;
export const MOVED = /^\s*(?:(?:END|ELSE|ELSIF|UNTIL|BEGIN|VAR|CONST|TYPE|IMPORT|PROCEDURE)(?!\w)|\|)/;

const BLOCKS = new Set("IF WHILE FOR LOOP REPEAT CASE WITH".split(" ")), SECTIONS = new Set("VAR CONST TYPE IMPORT".split(" "));
const GOES_ON = new Set(":= = # < > <= >= + - * / & ~ , ( [ { . .. ^ : OR DIV MOD IN IS OF TO BY".split(" ")); // a line that ends in one of these is not over
const LEADS = new Set("= # < > <= >= + - * / & , OR DIV MOD IN IS := THEN DO OF TO BY".split(" ")); // nor is the one before one of these
const ALIGNS = new Set("IF ELSIF WHILE UNTIL RETURN CASE := =".split(" "));

/** How many spaces each line from FIRST to LAST (counted from 0) should begin with, given those before; null: leave it, as a comment goes on there. */
export function indents(s, first, last, tab = 8) {
  const starts = [0], out = [];
  for (let i = s.indexOf("\n"); i >= 0 && starts.length <= last; i = s.indexOf("\n", i + 1)) starts.push(i + 1);
  const until = s.indexOf("\n", starts[last]), text = until < 0 ? s : s.slice(0, until);
  const width = (a, b) => {
    let c = 0;
    for (let i = a; i < b; i++) c += text[i] === "\t" ? tab - (c % tab) : 1;
    return c;
  };
  const steps = new Map(); // how far the file goes in, each time
  const step = () => [...steps].reduce((a, b) => (b[1] > a[1] ? b : a), [2, 0])[0];
  // blocks: {k, at: where its END goes, in: where what it holds begins, once known}.  A MODULE or PROC also has
  // body (BEGIN was seen), head (its first line is not over) and sec, the VAR or so that it is in: {at, in}.
  const stack = [{ k: "FILE", at: 0, in: 0, body: true }], top = () => stack.at(-1);
  let now = null, prev = null, row = -1, begin = 0, comment = false; // now: the statement or declaration: {at, align}
  const inside = (b) => b.in ?? b.at + step();

  function place(t) { // where the line goes that begins with T ("" for an empty one, null for a comment)
    const b = top(), unit = b.k === "MODULE" || b.k === "PROC";
    if (b.k === "FILE") return 0;
    if (b.k === "(") return t && ")]}".includes(t) && b.in === null ? b.at : inside(b);
    if (t === "END" || t === "UNTIL" || ((t === "ELSE" || t === "ELSIF") && BLOCKS.has(b.k))) return b.at;
    if (unit && !b.body && !b.head) {
      if (t === "BEGIN") return b.at;
      if (SECTIONS.has(t)) return b.sec?.at ?? b.lastSec ?? b.at;
      if (t === "PROCEDURE" && !now) return b.procs ?? (b.k === "MODULE" ? b.lastSec ?? b.at : b.at + step());
    }
    if (t === "MODULE") return 0;
    if (t === "|" && b.k === "CASE") return b.bar ?? b.at;
    if (now && prev === "," && !now.cond && (b.sec || b.k === "RECORD" || (b.k === "CASE" && !b.arm))) return now.at;
    if (now && (now.cond || GOES_ON.has(prev) || LEADS.has(t))) return now.align ?? now.at + step();
    if (b.head) return b.at + step();
    if (unit && !b.body) return b.sec ? inside(b.sec) : t === null ? b.procs ?? b.at : b.at;
    if (b.k === "CASE") return b.arm ? b.arm.in ?? b.arm.at + step() : b.labels ?? b.at + step();
    return inside(b);
  }
  function take(t, col, leads) { // leads: it is the first of its line
    const b = top(), unit = b.k === "MODULE" || b.k === "PROC", over = () => (now = null);
    if (leads === false && now?.wait && now.align === null) now.align = col;
    if (now) now.wait = false;
    if ("([{".includes(t)) {
      if (!now) now = { at: col, align: null };
      stack.push({ k: "(", at: begin, in: null, fresh: true });
      return;
    }
    if (b.k === "(") {
      if (b.fresh && !leads && t !== ")") b.in = col;
      b.fresh = false;
      if (")]}".includes(t)) stack.pop();
      return;
    }
    if (t === "MODULE" && b.k === "FILE") return void stack.push({ k: "MODULE", at: col, in: null, body: false, head: true });
    if (b.head) {
      if (t === ";") b.head = false;
      return void over();
    }
    if (unit && !b.body) {
      if (SECTIONS.has(t) && !now) {
        b.sec = { k: t, at: col, in: null, fresh: true };
        b.lastSec = col;
        return;
      }
      if (t === "BEGIN") {
        b.body = true;
        b.sec = null;
        return void over();
      }
      if (t === "PROCEDURE" && !now) {
        b.sec = null;
        b.procs = col;
        return void stack.push({ k: "PROC", at: col, in: null, body: false, head: true });
      }
    }
    if (t === "END") {
      over();
      if (stack.length > 1) stack.pop();
      now = { at: top().k === "FILE" ? 0 : b.at, align: null }; // (the ; is to come, or a name)
      if (top().sec) now.at = top().sec.in ?? now.at;
      return;
    }
    if (t === ";") {
      over();
      if (b.sec?.k === "IMPORT") b.sec = null;
      return;
    }
    if (t === "|" && b.k === "CASE") {
      over();
      b.bar = leads ? col : b.bar;
      b.arm = null;
      return;
    }
    if (t === "ELSE") {
      over();
      if (b.k === "CASE") b.arm = { at: b.at, in: null };
      return;
    }
    if (t === "ELSIF" || t === "UNTIL") {
      now = { at: col, align: null, cond: true, wait: true };
      if (t === "UNTIL") {
        now.cond = false;
        stack.pop();
      }
      return;
    }
    if (now?.cond && (t === "THEN" || t === "DO" || t === "OF")) return void over();
    if (t === ":" && b.k === "CASE" && !b.arm) {
      b.arm = { at: now?.at ?? col, in: null };
      return void over();
    }
    if (!now) { // something begins
      now = { at: col, align: null };
      const home = b.k === "CASE" ? b.arm : unit && !b.body ? b.sec : b;
      if (b.k === "CASE" && !b.arm) {
        if (leads) b.labels = col;
      } else if (home && home.k !== "FILE" && (leads || home.fresh)) {
        const by = col - home.at;
        if (leads && by > 0 && by < 9 && (home.in === null || home.in === undefined) && home === b) steps.set(by, (steps.get(by) || 0) + 1);
        home.in = col;
      }
      if (home) home.fresh = false;
    }
    if (t === "RECORD") {
      stack.push({ k: "RECORD", at: begin, in: null });
      now = null;
    } else if (BLOCKS.has(t)) {
      const at = now.at;
      stack.push({ k: t, at, in: null, arm: null });
      now = t === "LOOP" || t === "REPEAT" ? null : { at, align: null, cond: true, wait: ALIGNS.has(t) };
    } else if (ALIGNS.has(t) && now.align === null) now.wait = true;
  }
  // a line begins: say where, and act as if it were there
  function line(r, t) {
    row = r;
    let a = starts[r];
    while (text[a] === " " || text[a] === "\t") a++;
    begin = width(starts[r], a);
    if (r < first) return;
    if (comment) return void (out[r - first] = null);
    begin = out[r - first] = Math.max(0, place(t));
  }
  const after = (b) => { // the word after a comment, which goes where that does, but not to where an END goes
    const m = /^(?:\s|\(\*(?:[^*]|\*(?!\)))*\*\))*([\p{L}_|][\p{L}\p{N}_]*)/u.exec(s.slice(b, b + 5000));
    return !m || /^(END|ELSE|ELSIF|UNTIL|\|)$/.test(m[1]) ? null : m[1];
  };
  scan(text, (a, b, t) => {
    let r = row, leads = false;
    while (r + 1 < starts.length && starts[r + 1] <= a) {
      r++;
      line(r, starts[r + 1] <= a ? "" : t === null ? after(b) : t);
      leads = true;
    }
    let from = starts[row];
    while (text[from] === " " || text[from] === "\t") from++;
    if (t === null) {
      comment = true;
      while (row + 1 < starts.length && starts[row + 1] < b) line(row + 1, null);
      comment = false;
      return;
    }
    take(t, begin + width(from, a), leads);
    prev = t;
  });
  for (let r = row + 1; r <= last; r++) line(r, "");
  return out;
}
