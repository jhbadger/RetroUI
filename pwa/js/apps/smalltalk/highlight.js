// Smalltalk's colours, and where the cells of a notebook are.
const TOKENS = /(?<c>"[^"]*(?:"|$))|(?<s>'(?:[^']|'')*(?:'|$)|\$[^])|(?<t>#(?:[A-Za-z_][\w:]*|[-+*\/\\<>=~@%|&?,]+|(?=')))|(?<n>(?<![\w])-?\d+(?:r[0-9A-Z]+)?(?:\.\d+)?(?:e-?\d+)?)|(?<![\w:#])(?<k>self|super|nil|true|false|thisContext)(?![\w:])|(?<f>\b[A-Z]\w*\b(?!:))|(?<w>\w+:?)/g;
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

/** the HTML of some code; for a method, its first line (what it is called) is marked too */
export function highlight(code, method = false) {
  let out = "", at = 0, head = 0;
  if (method) {
    const m = /^\s*(?:(?:[A-Za-z_]\w*:\s*\w+\s*)+|[A-Za-z_]\w*(?![\w:])|[-+*\/\\<>=~@%|&?,]+\s*\w+)/.exec(code);
    if (m) {
      const s = m[0].trimEnd();
      out = s.replace(/[A-Za-z_]\w*:|^\s*[A-Za-z_]\w*$|^\s*[^\w\s]+/g, (w) => `\0${w}\x01`);
      out = esc(out).replaceAll("\0", '<b class="tk-f">').replaceAll("\x01", "</b>");
      at = head = s.length;
    }
  }
  TOKENS.lastIndex = head;
  for (let m; (m = TOKENS.exec(code)); ) {
    if (!m[0]) {
      TOKENS.lastIndex++;
      continue;
    }
    const kind = Object.keys(m.groups).find((k) => m.groups[k] !== undefined);
    if (kind === "w") continue;
    out += esc(code.slice(at, m.index)) + `<b class="tk-${kind}">${esc(m[0])}</b>`;
    at = m.index + m[0].length;
  }
  return out + esc(code.slice(at));
}

const FENCE = /^ {0,3}```+[ \t]*([^\s]*)/;
const kindOf = (word) => (/^(smalltalk|st|)$/i.test(word) ? "code" : /^result$/i.test(word) ? "result" : "other");
/** the fenced blocks of a notebook: {kind, open, body, bodyEnd, end, closed}, places in the text */
export function cells(text) {
  const out = [];
  let now = null;
  for (let pos = 0; pos < text.length; ) {
    const nl = text.indexOf("\n", pos), eol = nl < 0 ? text.length : nl, next = nl < 0 ? eol : nl + 1, line = text.slice(pos, eol);
    if (!now) {
      const m = FENCE.exec(line);
      if (m) out.push((now = { kind: kindOf(m[1]), open: pos, body: next, bodyEnd: text.length, end: text.length, closed: false }));
    } else if (/^ {0,3}```+\s*$/.test(line)) {
      Object.assign(now, { bodyEnd: pos, end: next, closed: true });
      now = null;
    }
    pos = next;
  }
  return out;
}
/** the cell that a place in the text is in: its fences count */
export const cellAt = (list, pos, length) => list.findIndex((c) => pos >= c.open && (pos < c.end || (pos === length && c.end === length && !c.closed)));

/** the text after VALUE has been put in the result block under cell I, in place of the one that was there */
export function withResult(text, list, i, value) {
  const c = list[i], under = list[i + 1], to = c.closed && under?.kind === "result" && under.open === c.end ? under.end : c.end;
  let s = c.end > 0 && text[c.end - 1] !== "\n" ? "\n" : "";
  if (!c.closed) s += "```\n";
  s += "```result\n" + value + (value.endsWith("\n") ? "" : "\n") + "```";
  if (to < text.length || text[to - 1] === "\n") s += "\n";
  return [c.end, to, s];
}

export function notebookHTML(text) {
  let out = "", at = 0;
  const heads = (s) => esc(s).replace(/^#{1,6} .*$/gm, '<b class="st-head">$&</b>');
  for (const c of cells(text)) {
    out += heads(text.slice(at, c.open));
    const body = text.slice(c.body, c.bodyEnd), fence = (s) => `<i class="st-fence">${esc(s)}</i>`;
    out += `<span class="st-cell st-${c.kind}">${fence(text.slice(c.open, c.body))}${c.kind === "code" ? highlight(body) : esc(body)}${fence(text.slice(c.bodyEnd, c.end))}</span>`;
    at = c.end;
  }
  return out + heads(text.slice(at));
}
