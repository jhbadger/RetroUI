// A small code editor: line numbers, breakpoints, coloured JavaScript.
import { h, Scroller, clamp } from "./ui.js";
import { luminance, isMono } from "./appearance.js";
import { getTheme, onTheme } from "./theme.js";

const WORDS = "async await break case catch class const continue default delete do else extends false finally for function if in instanceof let new null of return static super switch this throw true try typeof undefined var void while yield";
const TOKENS = new RegExp([
  "(?<c>//[^\\n]*|/\\*[\\s\\S]*?(?:\\*/|$))",
  "(?<s>\"(?:\\\\.|[^\"\\\\\\n])*\"?|'(?:\\\\.|[^'\\\\\\n])*'?|`(?:\\\\[\\s\\S]|[^`\\\\])*`?)",
  "(?<=\\bfunction\\s)(?<f>[\\w$]+)",
  `(?<![\\w$.])(?<k>${WORDS.split(" ").join("|")})(?![\\w$])`,
  "(?<![\\w$])(?<n>0x[\\da-f]+|\\d+(?:\\.\\d+)?(?:e[+-]?\\d+)?)",
].join("|"), "gi");
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

export function highlight(code) {
  let out = "", at = 0;
  for (const m of code.matchAll(TOKENS)) {
    const kind = Object.keys(m.groups).find((k) => m.groups[k] !== undefined);
    out += esc(code.slice(at, m.index)) + `<b class="tk-${kind}">${esc(m[0])}</b>`;
    at = m.index + m[0].length;
  }
  return out + esc(code.slice(at));
}

export function CodeEdit(value = "", { onchange, onbreak, onmove, breakpoints: canBreak = true } = {}) {
  const pre = h("pre.code-pre", { ariaHidden: true });
  const ta = h("textarea.code-text", { spellcheck: false, wrap: "off", ariaLabel: "Code" });
  for (const [k, v] of [["autocapitalize", "off"], ["autocorrect", "off"], ["autocomplete", "off"]]) ta.setAttribute(k, v);
  const gutter = h("div.code-gutter" + (canBreak ? "" : ".still"));
  const bar = h("div.code-bar", { hidden: true });
  const pane = h("div.code-pane", bar, pre, ta);
  const el = Scroller(h("div.code-room", gutter, pane), { x: true });
  el.classList.add("code-edit", "list-box");
  const LINE = 17;
  let count = 0, current = null, wrong = null, breaks = new Set(), before = 0;

  const marks = () => {
    [...gutter.children].forEach((g, i) => {
      g.className = [breaks.has(i + 1) && "brk", current === i + 1 && "cur", wrong === i + 1 && "bad"].filter(Boolean).join(" ");
    });
    const at = current || wrong;
    bar.hidden = !at;
    if (at) {
      bar.style.top = 4 + (at - 1) * LINE + "px";
      bar.classList.toggle("bad", !current);
    }
  };
  const paint = () => {
    pre.innerHTML = highlight(ta.value) + "\n";
    const n = ta.value.split("\n").length;
    if (n !== count) {
      count = n;
      gutter.replaceChildren(...Array.from({ length: n }, (_, i) => h("i", {}, String(i + 1))));
      pane.style.height = n * LINE + 8 + "px";
    }
    marks();
  };
  const lineOf = (pos) => ta.value.slice(0, pos).split("\n").length;
  const startOf = (line) => ta.value.split("\n").slice(0, line - 1).reduce((a, s) => a + s.length + 1, 0);
  // Put text in place of the selection, as typing would (so Undo works).
  const type = (text) => {
    if (!text && ta.selectionStart === ta.selectionEnd) return;
    if (document.activeElement !== ta) ta.focus({ preventScroll: true });
    if (!document.execCommand(text ? "insertText" : "delete", false, text)) {
      ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, "end");
      ta.dispatchEvent(new Event("input"));
    }
  };

  ta.addEventListener("beforeinput", () => (before = ta.value.split("\n").length));
  ta.addEventListener("input", () => {
    // breakpoints stay with their lines
    const now = ta.value.split("\n").length, diff = now - before, at = lineOf(ta.selectionEnd);
    if (diff && breaks.size && before) {
      const from = diff > 0 ? at - diff : at;
      breaks = new Set([...breaks].map((b) => (b > from ? Math.max(from, b + diff) : b)));
      onbreak?.(breaks);
    }
    wrong = null;
    paint();
    onchange?.(ta.value);
  });
  ta.addEventListener("keydown", (e) => {
    const { selectionStart: a, selectionEnd: b, value: v } = ta;
    const from = v.lastIndexOf("\n", a - 1) + 1;
    if (e.key === "Tab" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      e.stopPropagation();
      if (a === b && !e.shiftKey) return type("  ".slice(0, 2 - ((a - from) % 2)));
      const end = v.indexOf("\n", Math.max(a, b - (b > a ? 1 : 0))), to = end < 0 ? v.length : end;
      const block = v.slice(from, to), next = block.split("\n").map((s) => (e.shiftKey ? s.replace(/^ {1,2}/, "") : s ? "  " + s : s)).join("\n");
      if (next === block) return;
      ta.setSelectionRange(from, to);
      type(next);
      if (block.includes("\n")) ta.setSelectionRange(from, from + next.length);
      else {
        const p = Math.max(from, a + next.length - block.length);
        ta.setSelectionRange(p, p);
      }
    } else if (e.key === "Enter" && !e.metaKey && !e.ctrlKey && !e.isComposing) {
      e.preventDefault();
      e.stopPropagation();
      const ind = v.slice(from, a).match(/^ */)[0], deeper = /[{([]\s*$/.test(v.slice(from, a));
      type("\n" + ind + (deeper ? "  " : ""));
      if (deeper && /^[})\]]/.test(v.slice(b))) {
        const p = ta.selectionStart;
        type("\n" + ind);
        ta.setSelectionRange(p, p);
      }
    } else if (e.key === "}" && a === b && /^ +$/.test(v.slice(from, a))) {
      e.preventDefault();
      ta.setSelectionRange(Math.max(from, a - 2), a);
      type("}");
    } else if (e.key === "Backspace" && a === b && a > from && /^ +$/.test(v.slice(from, a)) && (a - from) % 2 === 0 && !e.metaKey && !e.altKey && !e.ctrlKey) {
      e.preventDefault();
      ta.setSelectionRange(a - 2, a);
      type("");
    }
  });
  for (const k of ["keyup", "pointerup"]) ta.addEventListener(k, () => onmove?.());
  gutter.addEventListener("click", (e) => {
    const i = [...gutter.children].indexOf(e.target);
    if (canBreak && i >= 0) el.toggleBreak(i + 1);
  });
  // a click under the last line goes to the end
  el.content.addEventListener("pointerdown", (e) => {
    if (e.target !== el.content) return;
    e.preventDefault();
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(ta.value.length, ta.value.length);
  });

  const look = () => {
    const c = getTheme().colors;
    el.classList.toggle("dark", luminance(c.field) < 0.5);
    el.classList.toggle("mono", isMono(getTheme()));
  };
  look();
  const off = onTheme(() => (el.isConnected || !el.shown ? look() : off()));

  const show = (line) => {
    const box = el.content, y = 4 + (line - 1) * LINE;
    el.shown = true;
    if (y < box.scrollTop + LINE || y > box.scrollTop + box.clientHeight - 2 * LINE) box.scrollTop = y - box.clientHeight / 3;
  };
  Object.defineProperties(el, {
    value: { get: () => ta.value, set(v) {
      ta.value = v;
      current = wrong = null;
      before = 0;
      paint();
      el.content.scrollTop = el.content.scrollLeft = 0;
    } },
    line: { get: () => lineOf(ta.selectionStart) },
    lines: { get: () => count },
    breaks: { get: () => new Set([...breaks].filter((b) => b <= count)), set(v) {
      breaks = new Set(v);
      marks();
    } },
    current: { get: () => current, set(v) {
      current = v;
      marks();
      if (v) show(v);
    } },
    wrong: { get: () => wrong, set(v) {
      wrong = v;
      marks();
      if (v) show(v);
    } },
  });
  el.text = ta;
  el.type = type;
  el.goto = (line, col = 0, select = 0) => {
    line = clamp(line, 1, count);
    const p = Math.min(ta.value.length, startOf(line) + col);
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(p, p + select);
    show(line);
    onmove?.();
  };
  el.toggleBreak = (line = el.line) => {
    breaks.has(line) ? breaks.delete(line) : breaks.add(line);
    marks();
    onbreak?.(breaks);
  };
  // Look for text after the selection, going round to the top; true if found.
  el.find = (what, { exact = false } = {}) => {
    if (!what) return false;
    const v = exact ? ta.value : ta.value.toLowerCase(), w = exact ? what : what.toLowerCase();
    let i = v.indexOf(w, ta.selectionEnd);
    if (i < 0) i = v.indexOf(w);
    if (i < 0) return false;
    const line = lineOf(i);
    el.goto(line, i - startOf(line), w.length);
    return true;
  };
  el.replace = (what, by, opts) => {
    const s = ta.value.slice(ta.selectionStart, ta.selectionEnd);
    if (opts?.exact ? s === what : s.toLowerCase() === what.toLowerCase()) type(by);
    return el.find(what, opts);
  };
  el.value = value;
  return el;
}

// Every `what` in the code changed to `by`: [new code, how many]
export function replaceAll(code, what, by, exact = false) {
  if (!what) return [code, 0];
  let n = 0;
  return [code.replace(new RegExp(what.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), exact ? "g" : "gi"), () => (n++, by)), n];
}
