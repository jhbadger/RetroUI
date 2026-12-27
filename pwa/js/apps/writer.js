// Writer: a word processor.  After demo_writer.py, with the manners of MacWrite.
import * as fs from "../fs.js";
import * as B from "../bits.js";
import { Radio, Scroller, Stage, Var, h, soon, Button, Label, Field } from "../ui.js";
import { alert, askFont, askString, openFile, confirm } from "../dialogs.js";
import { beep } from "../sound.js";
import { round } from "../pyish.js";
import { accessoryItems, copyItem, itemPicture, pasteItem, pictureItem, printPages } from "../accessories.js";
import { Doc, loadImage } from "./common.js";
import { PLAIN, RULER, addRun, css, fromHtml, fromText, length, plainText, points, same, slice, style, textOf, toHtml } from "./writer-doc.js";

const INCH = 72, PAGE = 9 * INCH, RW = 7 * INCH, RH = 46, clone = (v) => JSON.parse(JSON.stringify(v));
// The ruler's boxes: where they are, what they set, and to what.
const CELLS = [[40, "tab", "left"], [65, "tab", "decimal"], [120, "spacing", 1], [145, "spacing", 1.5], [170, "spacing", 2],
  [225, "align", "left"], [250, "align", "center"], [275, "align", "right"], [300, "align", "full"]];
let rich = null; // [plain text, blocks]: what was last copied from a Writer

// A ruler across the page: drag margins (triangles), the indent (T) and tabs.
function Ruler(data, { before, changed }) {
  let held = null;
  const draw = (c) => {
    const b = new B.Bits(RW, RH), r = data, dot = (x, y, w = 1, ht = 1) => b.box(Math.trunc(x), y, Math.trunc(x) + w, y + ht), poly = (...p) => b.fill(B.poly_spans(p));
    dot(0, 0, RW);
    dot(0, 15, RW);
    dot(0, RH - 1, RW);
    for (let i = 0; i <= RW / 9; i++) {
      const tall = i % 8 === 0 ? 15 : i % 4 === 0 ? 7 : i % 2 === 0 ? 5 : 3;
      dot(i * 9, 15 - tall, 1, tall);
      if (i % 8 === 0) new B.TextLayout(String(i / 8), "Geneva", 9).draw(b, i * 9 + 3, 0);
    }
    for (const [t, kind] of r.tabs) {
      const x = Math.trunc(t * INCH);
      poly([x - 4, 17], [x + 5, 17], [x + 0.5, 23]);
      if (kind === "decimal") dot(x + 4, 22, 2, 2);
    }
    let x = Math.trunc(r.left * INCH);
    poly([x, 17], [x + 7, 21.5], [x, 26]);
    x = Math.trunc(r.right * INCH);
    poly([x + 1, 17], [x - 6, 21.5], [x + 1, 26]);
    dot(r.indent * INCH, 16, 1, 11);
    dot(r.indent * INCH, 16, 6);
    for (const [cx, kind, v] of CELLS) {
      const icon = new B.Bits(20, 15);
      if (kind === "tab") {
        icon.fill(B.poly_spans([[5, 5], [14, 5], [9.5, 11]]));
        if (v === "decimal") icon.box(14, 10, 16, 12);
      } else if (kind === "spacing") for (let j = 0; j < 3; j++) icon.box(4, 2 + j * { 1: 3, 1.5: 4, 2: 5 }[v], 16, 3 + j * { 1: 3, 1.5: 4, 2: 5 }[v]);
      else [12, 7, 12, 9].forEach((n, j) => {
        if (v === "full") n = 12;
        const a = { left: 4, full: 4, center: 10 - (n >> 1), right: 16 - n }[v];
        icon.box(a, 3 + j * 3, a + n, 4 + j * 3);
      });
      b.box(cx, 28, cx + 22, 45).blit(r[kind] === v ? icon.inverted() : icon, cx + 1, 29);
    }
    B.show(c, b);
  };
  const stage = Stage(draw, { width: RW, height: RH, down(x, y, e) {
    e.preventDefault();
    if (y >= 28) {
      const got = CELLS.find(([cx]) => cx <= x && x < cx + 22);
      if (!got) return false;
      before();
      if (got[1] === "tab") {
        held = [x / INCH, got[2]];
        data.tabs.push(held);
        return;
      }
      data[got[1]] = got[2];
      soon(stage);
      changed();
      return false;
    }
    let near = [...data.tabs.map((t) => [Math.abs(t[0] * INCH - x), 0, t]), ...[["indent", 2], ["right", -3], ["left", 3]].map(([k, o], i) => [Math.abs(data[k] * INCH + o - x), 1 + i, k])];
    if (y > 21) near = near.map(([a, o, k]) => [a, -o, k]); // low down, the triangles are wider
    near.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    if (near[0][0] > 7) return false;
    before();
    held = near[0][2];
  }, move(px) {
    const x = Math.max(0, Math.min(6.9, round((px / INCH) * 16) / 16));
    if (Array.isArray(held)) held[0] = x;
    else data[held] = held === "right" ? Math.max(x, data.left + 0.5, data.indent + 0.5) : Math.min(x, data.right - 0.5);
    soon(stage);
  }, up(x, y) {
    if (Array.isArray(held) && (y > RH + 6 || (y >= 28 && x >= 40 && x < 87))) data.tabs = data.tabs.filter((t) => t !== held);
    held = null;
    data.tabs.sort((a, b) => a[0] - b[0]);
    soon(stage);
    changed();
  } });
  return stage;
}

const cairo = new Map(); // letters of the picture font, as pictures
function cairoLetter(ch, st) {
  const n = points(st), key = ch + n + st.outline + st.shadow + st.b;
  if (!cairo.has(key)) {
    const t = new B.TextLayout(ch, "Cairo", n, B.STYLES.filter((k) => ({ bold: st.b, italic: st.i, outline: st.outline, shadow: st.shadow })[k])), b = new B.Bits(Math.max(1, t.width), t.height);
    t.draw(b, 0, 0);
    cairo.set(key, [b.canvas({ mask: b }).toDataURL(), b.w, b.h]);
  }
  return cairo.get(key);
}
function span(text, st) {
  const s = h("span", text);
  s.st = st;
  for (const [k, v] of Object.entries(css(st))) s.style.setProperty(k, v);
  if (text === "\t") s.className = "tab";
  else if (st.font === "Cairo" && text !== " ") {
    const [url, w, ht] = cairoLetter(text, st);
    s.className = "cairo";
    Object.assign(s.style, { backgroundImage: `url(${url})`, width: w + "px", height: ht + "px", lineHeight: ht + "px" });
  }
  return s;
}

let made = 0;
export default async function writer(app, file) {
  app.aboutText = "Fonts, styles, rulers, tabs and pictures.\n\nDocuments are kept as HTML, so any web browser can open them.";
  await open(app, file);
}
async function open(app, file) {
  const undo = [], redo = [], rulers = new Var(true), font = new Var(PLAIN.font), size = new Var(PLAIN.size), wholeWord = new Var(false);
  let pending = null, picked = null, kind = null, wanted = "", finder = null, pages = [{ y: 0, block: 0 }];
  const page = h("div.writer-page", { contentEditable: "true", spellcheck: false, role: "textbox", ariaMultiLine: "true", ariaLabel: "Document" });
  const edges = h("div.writer-edges", { ariaHidden: "true" }), scroller = Scroller(h("div.writer-paper", page, edges));
  const number = h("div.writer-number", { ariaHidden: "true" }); // of the page, in the scroll box

  // ---- between the document and the page
  function fillP(p, runs) {
    p.replaceChildren(...runs.flatMap(([t, st]) => (st.font === "Cairo" ? [...t] : t.split(/(\t)/)).filter(Boolean).map((s) => span(s, st))));
    if (!runs.length) p.append(h("br"));
    return p;
  }
  function element(b) {
    if (b.k === "p") return fillP(h("p"), b.runs);
    const el = b.k === "ruler" ? h("div.ruler", { contentEditable: "false" }, Ruler(b.data, { before, changed: rule })) : b.k === "break" ? h("div.page-break", { contentEditable: "false" }) : pictureBox(b.data);
    el.block = b;
    return el;
  }
  const blocks = () => [...page.childNodes].flatMap((el) => {
    if (el.block) return [el.block];
    const runs = [], walk = (n, st) => {
      if (n.nodeType === 3) addRun(runs, n.data.replaceAll("\u00a0", " ").replaceAll("\n", " "), st);
      else for (const k of n.childNodes) walk(k, k.st || st);
    };
    walk(el, el.st || PLAIN);
    return [{ k: "p", runs }];
  });
  function render(bl, a = null, b = a) {
    picked = null;
    if (!bl.length || bl.at(-1).k !== "p") bl.push({ k: "p", runs: [] }); // somewhere to type
    page.replaceChildren(...bl.map(element));
    rule();
    if (a) select(a, b);
  }
  // Places are [block, characters into it].
  function place(node, off) {
    if (node === page) return off >= page.childNodes.length ? [page.childNodes.length - 1, Infinity] : [off, 0];
    let top = node;
    while (top && top.parentNode !== page) top = top.parentNode;
    if (!top) return null;
    const r = document.createRange();
    r.setStart(top, 0);
    r.setEnd(node, off);
    return [[...page.childNodes].indexOf(top), top.block ? 0 : r.toString().length];
  }
  let kept = [[0, 0], [0, 0]]; // the last selection, for when a menu or box has the focus
  function selection() {
    const s = getSelection();
    if (s.rangeCount && page.contains(s.anchorNode)) {
      const r = s.getRangeAt(0), a = place(r.startContainer, r.startOffset), b = place(r.endContainer, r.endOffset);
      if (a && b) {
        if (b[1] === Infinity) b[1] = length(blocks()[b[0]]);
        if (a[1] === Infinity) a[1] = length(blocks()[a[0]]);
        kept = [a, b];
      }
    }
    return kept.map(typable);
  }
  // The ruler that every document starts with stays where it is.
  const typable = ([i, n]) => (i === 0 && page.firstChild?.block?.k === "ruler" ? [1, 0] : [i, n]);
  const ruled = (bl) => (bl[0]?.k === "ruler" ? bl : [{ k: "ruler", data: clone(RULER) }, ...bl]);
  function spot([i, n]) {
    const el = page.childNodes[Math.min(i, page.childNodes.length - 1)];
    if (el.block) return [page, Math.min(i, page.childNodes.length - 1)];
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let last = null;
    for (let t = w.nextNode(); t; t = w.nextNode()) {
      if (n <= t.length) return [t, n];
      n -= t.length;
      last = t;
    }
    return last ? [last, last.length] : [el, 0];
  }
  function select(a, b = a) {
    kept = clone([a, b]);
    page.focus({ preventScroll: true });
    const s = getSelection();
    s.setBaseAndExtent(...spot(a), ...spot(b));
    const el = page.childNodes[b[0]], box = s.rangeCount && s.getRangeAt(0).getBoundingClientRect(), r = box && box.height ? box : el?.getBoundingClientRect(), v = scroller.content.getBoundingClientRect();
    if (r && r.bottom > v.bottom - 8) scroller.content.scrollTop += r.bottom - v.bottom + 24;
    else if (r && r.top < v.top) scroller.content.scrollTop -= v.top - r.top + 24;
    refresh();
  }
  // Format each paragraph as the ruler above it says.
  function rule() {
    let r = { ...RULER, right: null };
    page.classList.toggle("no-rulers", !rulers.value);
    for (const el of page.childNodes) {
      if (el.block?.k === "ruler") r = el.block.data;
      if (el.block || el.nodeType !== 1) continue;
      Object.assign(el.style, { marginLeft: r.left + "in", width: r.right === null ? "" : Math.max(0.5, r.right - r.left) + "in", textIndent: r.indent - r.left + "in", textAlign: r.align === "full" ? "justify" : r.align, lineHeight: r.spacing === 1 ? "" : String(1.25 * r.spacing) });
      el.style.setProperty("margin-left", r.left * INCH + "px");
      if (r.right !== null) el.style.width = Math.max(0.5, r.right - r.left) * INCH + "px";
      el.style.textIndent = (r.indent - r.left) * INCH + "px";
      const tabs = el.querySelectorAll(".tab");
      if (tabs.length) setTabs(el, tabs, r);
    }
    paginate();
  }
  // Where the lines of a paragraph are: [top, bottom], down the screen.
  function linesOf(el) {
    const range = document.createRange(), out = [];
    range.selectNodeContents(el);
    for (const r of [...range.getClientRects()].sort((a, b) => a.top - b.top)) {
      const last = out.at(-1);
      if (last && r.top + r.height / 2 < last[1]) last[1] = Math.max(last[1], r.bottom);
      else out.push([r.top, r.bottom]);
    }
    return out;
  }
  // Find where each page starts.  Rulers are not printed, so they take no room.
  function paginate() {
    const y0 = page.getBoundingClientRect().top;
    let used = 0;
    pages = [{ y: 0, block: 0 }];
    const turn = (top, block, forced = false) => {
      pages.push({ y: top - y0, block, forced });
      used = 0;
    };
    [...page.childNodes].forEach((el, i) => {
      if (el.nodeType !== 1 || el.block?.k === "ruler") return;
      const r = el.getBoundingClientRect();
      if (el.block?.k === "break") return turn(r.bottom, i + 1, true);
      if (used + r.height <= PAGE) return void (used += r.height);
      if (el.block) {
        if (used) turn(r.top, i);
        return void (used = r.height);
      }
      let from = r.top;
      for (const [top, bottom] of linesOf(el)) if (used + bottom - from > PAGE && (used || top - from > 1)) turn((from = top), i);
      used += r.bottom - from;
    });
    edges.replaceChildren(...pages.filter((p) => p.y && !p.forced).map((p) => h("i", { style: { top: p.y + "px" } })));
    showNumber();
  }
  const pageInView = () => pages.findLastIndex((p) => p.y <= scroller.content.scrollTop + 24) + 1;
  const showNumber = () => {
    const n = String(pageInView());
    if (number.textContent !== n) number.textContent = n;
  };
  async function goToPage() {
    const at = selection(), got = await askString("Go to page number:", { initial: String(pageInView()) });
    if (got === null) return;
    const n = Math.round(+got);
    if (!got.trim() || !(n >= 1)) return beep();
    const p = pages[Math.min(n, pages.length) - 1], y0 = page.getBoundingClientRect().top, i = Math.min(p.block, page.childNodes.length - 1), end = length(blocks()[i]);
    // the first character that is on the page
    let lo = 0, hi = page.childNodes[i].block ? 0 : end;
    while (lo < hi) {
      const mid = (lo + hi) >> 1, r = document.createRange();
      r.setStart(...spot([i, mid]));
      r.setEnd(...spot([i, mid + 1]));
      const rects = r.getClientRects(), b = rects[rects.length - 1];
      if (b && (b.top + b.bottom) / 2 - y0 < p.y) lo = mid + 1;
      else hi = mid;
    }
    select(typable([i, lo]));
    scroller.content.scrollTop = p.y;
  }
  function setTabs(el, tabs, r) {
    const x0 = el.getBoundingClientRect().left - r.left * INCH;
    for (const t of tabs) t.style.width = "1px";
    for (const t of tabs) {
      const x = t.getBoundingClientRect().left - x0, stop = r.tabs.find(([p]) => p * INCH > x + 0.5);
      let to = stop ? stop[0] * INCH : (Math.floor(x / 36) + 1) * 36;
      if (stop?.[1] === "decimal") { // the point of what follows goes on the stop
        const range = document.createRange(), walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        walk.currentNode = t.firstChild || t;
        range.setStartAfter(t);
        range.setEndAfter(t);
        for (let n = walk.nextNode(); n; n = walk.nextNode()) {
          const at = n.data.search(/[.\t]/);
          range.setEnd(n, at < 0 ? n.length : at);
          if (at >= 0) break;
        }
        to = Math.max(x, to - range.getBoundingClientRect().width);
      }
      t.style.width = Math.max(1, to - x) + "px";
    }
  }
  function pictureBox(data) {
    const [bits, mask] = itemPicture(data), c = bits.canvas({ mask });
    let hold = null;
    const lay = () => Object.assign(frame.style, { marginLeft: data.x + "px", width: data.w + "px", height: data.h + "px" });
    const frame = h("div.picture-frame", c, h("i"), h("i"), h("i")), el = h("div.picture", { contentEditable: "false" }, frame);
    frame.addEventListener("pointerdown", (e) => {
      const was = picked === el, r = frame.getBoundingClientRect(), x = e.clientX - r.left;
      e.preventDefault();
      pick(el);
      const [far, side] = [[0, "left"], [data.w / 2, "middle"], [data.w, "right"]].map(([a, n]) => [Math.abs(x - a), n]).sort((p, q) => p[0] - q[0])[0];
      hold = [was && e.clientY > r.bottom - 10 && far <= 10 ? side : "move", e.clientX, e.clientY, { ...data }, false];
      frame.setPointerCapture(e.pointerId);
    });
    frame.addEventListener("pointermove", (e) => {
      if (!hold) return;
      const [where, x0, y0, was, moved] = hold, dx = e.clientX - x0, dy = e.clientY - y0;
      if (!moved && Math.max(Math.abs(dx), Math.abs(dy)) < 2) return;
      if (!moved) before();
      hold[4] = true;
      if (where === "move") data.x = Math.max(0, was.x + dx);
      else {
        data.h = Math.max(8, was.h + dy);
        if (where === "right") data.w = Math.max(8, was.w + dx);
        if (where === "left") {
          data.x = Math.max(0, Math.min(was.x + was.w - 8, was.x + dx));
          data.w = was.w + was.x - data.x;
        }
      }
      lay();
    });
    frame.addEventListener("pointerup", () => (hold = null));
    lay();
    return el;
  }
  function pick(el) {
    picked?.classList.remove("picked");
    picked = el;
    el?.classList.add("picked");
    if (el) getSelection().removeAllRanges();
  }

  // ---- changes
  const snap = () => JSON.stringify([blocks(), selection()]);
  // Remember how things are, once for each run of the same sort of typing.
  function before(what = null) {
    if (what && what === kind) return;
    kind = what;
    undo.push(snap());
    if (undo.length > 100) undo.shift();
    redo.length = 0;
    doc.touch();
  }
  const back = (from, to) => {
    if (!from.length) return beep();
    to.push(snap());
    const [bl, [a, b]] = JSON.parse(from.pop());
    kind = null;
    render(bl, a, b);
    doc.touch();
  };
  const isRange = ([a, b]) => a[0] !== b[0] || a[1] !== b[1];
  // Take out what is between two places; the place left is a.
  function cutOut(bl, a, b) {
    if (a[0] === b[0]) {
      if (bl[a[0]].k === "p") bl[a[0]].runs = [...slice(bl[a[0]], 0, a[1]), ...slice(bl[a[0]], b[1])];
      return;
    }
    const first = bl[a[0]], last = bl[b[0]], runs = [...(first.k === "p" ? slice(first, 0, a[1]) : []), ...(last.k === "p" ? slice(last, b[1]) : [])];
    bl.splice(a[0], b[0] - a[0] + 1, { k: "p", runs });
  }
  // Put `more` in place of the selection, and leave the cursor after it.
  function insert(more, [a, b] = selection()) {
    const bl = blocks();
    more = clone(more);
    cutOut(bl, a, b);
    const at = bl[a[0]] ?? { k: "p", runs: [] };
    if (at.k !== "p") {
      bl.splice(a[0], 0, ...more);
      return render(bl, [a[0] + more.length - 1, length(more.at(-1))]);
    }
    const head = slice(at, 0, a[1]), tail = slice(at, a[1]), out = [];
    let first = more[0], end;
    if (first.k === "p") {
      out.push({ k: "p", runs: [...head, ...first.runs] });
      more.shift();
    } else if (head.length) out.push({ k: "p", runs: head });
    out.push(...more);
    if (out.at(-1).k !== "p") out.push({ k: "p", runs: [] });
    end = [a[0] + out.length - 1, length(out.at(-1))];
    out.at(-1).runs.push(...tail);
    bl.splice(a[0], 1, ...out);
    render(bl, end);
  }
  function styleAt([i, n]) {
    const bl = blocks(), b = bl[i];
    let st = null;
    if (b?.k === "p") for (let at = 0, j = 0; j < b.runs.length; at += b.runs[j++][0].length) if (n > at || !j) st = b.runs[j][1];
    return st || bl.slice(0, i).findLast((q) => q.k === "p" && q.runs.length)?.runs.at(-1)[1] || PLAIN;
  }
  const currentStyle = () => {
    const s = selection();
    return pending || styleAt(isRange(s) ? [s[0][0], s[0][1] + 1] : s[0]);
  };
  function restyle(change) {
    const s = selection(), [a, b] = s;
    if (!isRange(s)) {
      pending = style(change(currentStyle()));
      page.focus();
      return refresh();
    }
    before();
    const bl = blocks();
    for (let i = a[0]; i <= b[0]; i++) if (bl[i].k === "p") {
      const p = bl[i], from = i === a[0] ? a[1] : 0, to = i === b[0] ? b[1] : Infinity, runs = [];
      for (const [t, st] of slice(p, 0, from)) addRun(runs, t, st);
      for (const [t, st] of slice(p, from, to)) addRun(runs, t, style(change(st)));
      for (const [t, st] of slice(p, to)) addRun(runs, t, st);
      p.runs = runs;
    }
    render(bl, a, b);
  }
  const setStyle = (key, value) => restyle((st) => ({ ...st, [key]: value }));
  const toggle = (key, value = true) => setStyle(key, same(currentStyle()[key], value) ? (key === "rise" ? 0 : false) : value);

  page.addEventListener("beforeinput", (e) => {
    const t = e.inputType;
    if (t === "historyUndo" || t === "historyRedo") {
      e.preventDefault();
      return back(...(t === "historyUndo" ? [undo, redo] : [redo, undo]));
    }
    if (t.startsWith("format")) return e.preventDefault();
    if (t === "insertFromPaste" || t === "insertFromDrop") {
      e.preventDefault();
      const text = e.dataTransfer?.getData("text/plain");
      if (text) {
        before();
        insert(fromText(text, currentStyle()));
      }
      return;
    }
    const range = isRange(selection()), what = range ? null : t.startsWith("insert") ? "type" : "delete";
    before(t === "insertParagraph" ? null : what);
    const st = currentStyle();
    if (t === "insertParagraph" || t === "insertLineBreak") {
      e.preventDefault();
      pending = null;
      insert([{ k: "p", runs: [] }, { k: "p", runs: [] }]);
      if (!same(st, PLAIN)) pending = st;
    } else if (t === "insertText" && !e.isComposing && e.data && (pending || range || st.font === "Cairo" || getSelection().anchorNode === page || !page.childNodes[selection()[0][0]].textContent)) {
      e.preventDefault();
      pending = null;
      insert([{ k: "p", runs: [[e.data, st]] }]);
    } else if (t.startsWith("delete") && range) {
      e.preventDefault();
      const [a, b] = selection(), bl = blocks();
      cutOut(bl, a, b);
      render(bl, a);
    } else if (t === "deleteContentBackward" && selection()[0][1] === 0) { // join two paragraphs, or eat what is above
      e.preventDefault();
      const [i] = selection()[0], bl = blocks();
      if (!i) return;
      if (bl[i - 1].k !== "p") {
        if (bl[i - 1].k === "ruler") return beep();
        bl.splice(i - 1, 1);
        return render(bl, [i - 1, 0]);
      }
      const n = length(bl[i - 1]);
      cutOut(bl, [i - 1, n], [i, 0]);
      render(bl, [i - 1, n]);
    }
  });
  page.addEventListener("input", () => {
    if ([...page.childNodes].some((n) => n.nodeName !== "P" && !n.block) || !page.childNodes.length) render(blocks(), ...selection()); // the browser made something of its own
    else rule();
    refresh();
  });
  page.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".picture-frame")) pick(null);
    pending = kind = null;
  });
  const watch = () => {
    if (!page.contains(getSelection().anchorNode)) return;
    selection();
    refresh();
  };
  document.addEventListener("selectionchange", watch);
  app.onEnd(() => document.removeEventListener("selectionchange", watch));
  function refresh() {
    const st = currentStyle();
    font.value = st.font;
    size.value = st.size;
  }

  // ---- the clipboard
  function copy() {
    if (picked) {
      const { bits, mask } = picked.block.data, item = { block: picked.block.data, ...itemPicture({ bits, mask }) };
      return copyItem(pictureItem(item[0], item[1], "lasso"));
    }
    const s = selection(), [a, b] = s;
    if (!isRange(s)) return false;
    const part = blocks().slice(a[0], b[0] + 1).map((q, i, all) => (q.k === "p" ? { k: "p", runs: slice(q, i ? 0 : a[1], i === all.length - 1 ? b[1] : Infinity) } : q));
    rich = [plainText(part), clone(part)];
    return copyItem({ kind: "text", text: rich[0] });
  }
  function clear() {
    const s = selection();
    if (!picked && !isRange(s)) return;
    before();
    const bl = blocks();
    if (picked) {
      const i = bl.indexOf(picked.block);
      bl.splice(i, 1);
      return render(bl, [Math.min(i, bl.length - 1), 0]);
    }
    cutOut(bl, ...s);
    render(bl, s[0]);
  }
  const addPicture = (bits, mask) => {
    const k = Math.min(1, (6.5 * INCH) / bits.w);
    before();
    insert([{ k: "picture", data: { bits: bits.to_json(), mask: mask?.to_json() ?? null, x: 0, w: Math.max(1, Math.trunc(bits.w * k)), h: Math.max(1, Math.trunc(bits.h * k)) } }]);
  };
  async function paste() {
    const at = selection(), item = await pasteItem();
    if (!item) return;
    kept = at;
    if (item.kind !== "text") return addPicture(...itemPicture(item));
    before();
    insert(rich?.[0] === item.text ? rich[1] : fromText(item.text, currentStyle()), at);
  }

  // ---- Search
  // Where `what` is: [block, from, to], in order.
  const letter = /[\p{L}\p{N}_]/u;
  const places = (what) => blocks().flatMap((b, i) => {
    const out = [], t = textOf(b).toLowerCase(), w = what.toLowerCase();
    if (b.k === "p" && w) for (let n = t.indexOf(w); n >= 0; n = t.indexOf(w, n + w.length)) if (!wholeWord.value || !(letter.test(t[n - 1] ?? "") || letter.test(t[n + w.length] ?? ""))) out.push([i, n, n + w.length]);
    return out;
  });
  function find(what) {
    wanted = what;
    const [, [i, n]] = selection(), all = places(what), got = all.find(([j, a]) => j > i || (j === i && a >= n)) || all[0];
    if (!got) return beep(), false;
    select([got[0], got[1]], [got[0], got[2]]);
    return true;
  }
  function changeOne(what, to) {
    const [a, b] = selection();
    if (!what || a[0] !== b[0] || textOf(blocks()[a[0]]).slice(a[1], b[1]).toLowerCase() !== what.toLowerCase()) return false;
    before();
    const st = styleAt([a[0], a[1] + 1]);
    insert([{ k: "p", runs: to ? [[to, st]] : [] }]);
    return true;
  }
  function changeAll(what, to) {
    const all = places(what), bl = blocks();
    if (all.length) before();
    for (const [i, a, b] of all.reverse()) bl[i].runs = [...slice(bl[i], 0, a), ...(to ? [[to, slice(bl[i], a, a + 1)[0][1]]] : []), ...slice(bl[i], b)];
    if (all.length) render(bl, typable([0, 0]));
    return all.length;
  }
  function openFinder(changing = false) {
    if (finder && !finder.closed) {
      if (finder.changing === changing) return finder.activate();
      finder.destroy();
    }
    const what = Field(wanted, { size: 24 }), to = Field("", { size: 24 }), said = Label("");
    const say = (s) => (said.textContent = s);
    const next = () => say(find(what.value) ? "" : "Not found.");
    const b = Button("Find Next", next, { isDefault: true });
    finder = app.window({ title: changing ? "Change" : "Find", resizable: false, owner: win }, h("div.form.pad", Label("Find what:"), what, ...(changing ? [Label("Change to:"), to] : [])), h("div.row.pad", Radio("Whole Word", wholeWord, true), Radio("Partial Word", wholeWord, false)), said,
      h("div.row.wrap.pad", b, ...(!changing ? [] : [Button("Change, Then Find", () => {
        changeOne(what.value, to.value);
        next();
      }), Button("Change", () => changeOne(what.value, to.value)), Button("Change All", () => {
        const n = changeAll(what.value, to.value);
        say(`${n} changed.`);
      })])));
    finder.changing = changing;
    said.classList.add("pad");
    finder.onkey = (e) => e.key === "Enter" && next();
    what.focus();
  }

  // ---- files and printing
  async function load(path) {
    const text = await fs.text(path);
    undo.length = redo.length = 0;
    render(ruled(/\.html?$/i.test(path) || /^\s*(<!doctype html|<html)/i.test(text) ? fromHtml(text) : fromText(text)), [1, 0]);
    doc.clean(path);
  }
  const print = () => {
    const copyOf = page.cloneNode(true);
    copyOf.contentEditable = "false";
    copyOf.classList.add("no-rulers", "on-paper");
    copyOf.querySelectorAll(".ruler").forEach((r) => r.remove());
    const from = page.querySelectorAll("canvas"), src = [...from].filter((c) => c.closest(".picture"));
    copyOf.querySelectorAll(".picture canvas").forEach((c, i) => c.replaceWith(h("img", { src: src[i].toDataURL(), alt: "" })));
    printPages([copyOf], { margin: "1in" });
  };
  const quit = async () => {
    for (const w of [...app.windows]) {
      await w.close();
      if (!w.closed) return; // it was not to be lost after all
    }
  };
  const above = () => page.childNodes && blocks().slice(0, selection()[0][0] + 1).findLastIndex((b) => b.k === "ruler");
  const it = (label, command, accel, more) => ({ label, command, accel, ...more });
  const win = app.window({ title: "Writer", width: RW + 46, height: 460, menus: [
    ["File", () => [it("New", () => open(app), "Cmd+N"), it("Open…", async () => {
      const p = await openFile({ exts: [".html", ".htm", ".txt", ".md"] });
      if (p) doc.path || doc.dirty ? open(app, p) : load(p);
    }, "Cmd+O"), "-", it("Close", () => win.close(), "Cmd+W"), it("Save", () => doc.save(), "Cmd+S"), it("Save As…", () => doc.saveAs(), "Cmd+Shift+S"),
    it("Revert", async () => (await confirm(`Go back to the saved version of “${fs.base(doc.path)}”?`, { yes: "Revert" })) && load(doc.path), null, { disabled: !doc.path || !doc.dirty }), "-", it("Print…", print, "Cmd+P"), "-", it("Quit", quit, "Cmd+Q")]],
    ["Edit", () => [it("Undo", () => back(undo, redo), "Cmd+Z", { disabled: !undo.length }), it("Redo", () => back(redo, undo), "Cmd+Shift+Z", { disabled: !redo.length }), "-",
      it("Cut", () => copy() && clear(), "Cmd+X"), it("Copy", copy, "Cmd+C"), it("Paste", paste, "Cmd+V"), it("Clear", clear), "-",
      it("Select All", () => {
        const bl = blocks();
        select(typable([0, 0]), [bl.length - 1, length(bl.at(-1))]);
      }, "Cmd+A"), it("Word Count…", () => {
        const n = (plainText(blocks()).match(/\S+/g) || []).length;
        alert(`${n} word${n === 1 ? "" : "s"}, ${pages.length} page${pages.length === 1 ? "" : "s"}.`);
      }), "-", ...accessoryItems(app, () => win)]],
    ["Search", [it("Find…", () => openFinder(), "Cmd+F"), it("Find Again", () => (wanted ? find(wanted) : openFinder()), "Cmd+G"), it("Change…", () => openFinder(true), "Cmd+Shift+F"), "-", it("Go to Page #…", goToPage)]],
    ["Format", () => [it("Insert Ruler", () => {
      const bl = blocks(), i = selection()[0][0], k = above();
      before();
      rulers.value = true;
      bl.splice(i, 0, { k: "ruler", data: clone(k >= 0 ? bl[k].data : RULER) });
      render(bl, [i + 1, 0]);
    }, "Cmd+R"), it("Remove Ruler", () => {
      const bl = blocks(), k = above(), [i, n] = selection()[0];
      if (k <= 0) return beep(); // the first one stays
      before();
      bl.splice(k, 1);
      render(bl, [i - 1, n]);
    }), it(rulers.value ? "Hide Rulers" : "Show Rulers", () => {
      rulers.value = !rulers.value;
      rule();
    }), "-", it("Insert Page Break", () => {
      const at = selection();
      before();
      insert([{ k: "break" }, { k: "p", runs: [] }], at);
    }), it("Insert Picture…", async () => {
      const at = selection(), p = await openFile({ exts: [".png", ".gif", ".jpg", ".jpeg", ".webp", ".bmp"], dir: "/Pictures" });
      if (!p) return;
      const got = B.GreyPicture.of(await loadImage(p), 468);
      kept = at;
      addPicture(got.to_bits("atkinson"), null);
    })]],
    ["Font", [...Object.keys(B.FONTS).map((f) => ({ label: f, radio: font, value: f, command: () => setStyle("font", f) })), "-", it("Other…", async () => {
      const st = currentStyle(), at = selection(), got = await askFont({ family: st.font, size: st.size, bold: st.b, italic: st.i, underline: st.u });
      if (!got) return;
      kept = at;
      select(...at);
      restyle((s) => ({ ...s, font: got.family, size: got.size, b: got.bold, i: got.italic, u: got.underline ?? s.u }));
    }, "Cmd+Shift+T")]],
    ["Style", () => {
      const st = currentStyle();
      return [it("Plain Text", () => restyle((s) => ({ ...PLAIN, font: s.font, size: s.size })), "Cmd+T"), "-",
        ...[["b", "Bold", "Cmd+B"], ["i", "Italic", "Cmd+I"], ["u", "Underline", "Cmd+U"], ["outline", "Outline"], ["shadow", "Shadow"]].map(([k, l, a]) => ({ label: l, accel: a, check: () => st[k], command: () => toggle(k) })),
        { label: "Superscript", check: () => st.rise > 0, command: () => toggle("rise", 1) }, { label: "Subscript", check: () => st.rise < 0, command: () => toggle("rise", -1) }, "-",
        ...B.FONT_SIZES.map((n) => ({ label: `${n} Point`, radio: size, value: n, command: () => setStyle("size", n) }))];
    }],
  ] }, scroller);
  scroller.vbar.append(number);
  scroller.vbar.onthumb = (thumb) => {
    number.hidden = !thumb;
    if (thumb) number.style.top = (thumb[1] + thumb[3] + 1) / 2 + "px";
  };
  scroller.content.addEventListener("scroll", showNumber, { passive: true });
  scroller.style.flex = "1";
  win.focusEl = page;
  win.onresize = rule;
  win.onkey = (e, typing) => {
    if (picked && !typing && (e.key === "Backspace" || e.key === "Delete")) {
      e.preventDefault();
      clear();
    } else if (picked && (e.key === "Backspace" || e.key === "Delete")) {
      e.preventDefault();
      clear();
    } else if (e.key === "Tab" && typing && e.target === page && !e.shiftKey) {
      e.preventDefault();
      before("type");
      insert([{ k: "p", runs: [["\t", currentStyle()]] }]);
    } else if (/^(Arrow|Home|End|Page)/.test(e.key)) pending = kind = null;
  };
  const doc = new Doc({ win, name: `Untitled ${++made}`, ext: ".html", async save(p) {
    await fs.write(p, /\.(txt|md)$/i.test(p) ? plainText(blocks()) : toHtml(blocks(), fs.stem(p)));
  } });
  if (file) await load(file);
  else render(ruled([]), [1, 0]);
  doc.clean(doc.path);
  requestAnimationFrame(rule);
}
