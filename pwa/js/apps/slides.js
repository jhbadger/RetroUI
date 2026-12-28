// Slides: makes presentations, and shows them on the whole screen.
import * as fs from "../fs.js";
import { pdfFile } from "../bits.js";
import { copyItem, holdMenu, itemPicture, mods, pasteItem, printPages } from "../accessories.js";
import { isText, popup } from "../menus.js";
import { getTheme } from "../theme.js";
import { Button, Check, Label, Scroller, Stage, Var, clamp, col, drag, h, row, soon } from "../ui.js";
import { alert, askColor, askForm, askString, confirm, dialog, openFile, saveFile } from "../dialogs.js";
import { beep } from "../sound.js";
import { Choice, Doc, IMAGES_EXT, copyText, helpWindow, loadImage, pasteText, toBlob, toCanvas } from "./common.js";
import { BUILDS, DESIGNS, Deck, FONTS, H, LAYOUTS, SIZES, TRANSITIONS, built, clone, colorOf, designOf, fromOutline, indent, isEmpty, newId, newSlide, relayout, restyle, retype, snapTo, styleAt, stepsOf, textBox, titleOf } from "./slides-model.js";
import { CHARTS, SHAPES, boundsOf, canvasOf, caretAt, chosenBoxes, drawSlide, heightOf, inkOf, letterAt, letterBeside, picturesReady, slideCanvas } from "./slides-draw.js";
import { presentDeck } from "./slides-show.js";
import { example } from "./slides-example.js";

const TEXT_SIZES = [12, 14, 18, 20, 24, 28, 32, 40, 48, 56, 72, 96], BIGGEST = 1920;
const HELP = `Making slides
    Tap New for a slide.  Tap “Click to add…” and type.
    Tap something to choose it, and drag it to move it.  Tap words a second time to change them.
    Drag a small square to change a size.  Shift keeps the shape; Command (or Ctrl) lets go of the guide lines.
    Dragging over an empty part chooses everything there; Shift and a click adds one more.
    Right-click (or hold a finger) for a menu, on the slide and in the list of slides.
    With a mouse, drag slides in the list to put them in order.  Show > Slide Sorter shows them all.

While typing
    Tab, Shift+Tab      set a line in, or bring it back
    Escape              stop typing
    Bold, colours and so on are for the letters chosen, or else for the whole box.

Without typing
    arrows              move what is chosen (Shift: a lot)
    Tab                 choose the next thing
    Enter               change its words
    Delete              delete it
    Page Up, Page Down  the slide before, the next

The show
    F5                  from the beginning
    Shift+F5            from this slide
    Space, →, a tap     go on
    ←, a tap at the left, a swipe    back
    D  E                draw with a pen, erase
    T                   your notes, and what is next
    B  W                a black screen, a white one
    12 Enter            go to slide 12
    ?                   all of the keys
    Escape              stop

Builds bring things on to a slide at a click, in the order you gave them their builds.  The number beside each is its turn.  A transition is how a slide comes on.

Charts and tables are typed in lines, with commas between the cells, or pasted from Sheet.

A design's colours and letters change with the design.  Ones you choose yourself stay.`;

let clip = null; // {item, objs or slide, pictures}: what was last copied from Slides

export default async function slides(app, file) {
  app.aboutText = "Makes presentations, and shows them on the whole screen.";
  await open(app, file);
}
let made = 0;

async function open(app, file, ready = null) {
  let deck = ready || new Deck(), at = 0, sel = [], typing = null, held = null, guides = [], sorter = false, caretOn = true, view = [0, 0, 1], tapped = null;
  const slide = () => deck.slides[at], find = (id) => slide().objs.find((o) => o.id === id), chosen = () => sel.map(find).filter(Boolean), look = () => designOf(deck.design);
  const typed = () => typing && find(typing);

  // -------------------------------------------------------------------------
  // The slide being made
  // -------------------------------------------------------------------------
  const where = (px, py) => [(px - view[0]) / view[2], (py - view[1]) / view[2]];
  const handles = (o) => {
    if (o.k === "line") return [["a", o.x, o.y], ["b", o.x2, o.y2]];
    const out = [];
    for (const i of [0, 1, 2]) for (const j of [0, 1, 2]) if (i !== 1 || j !== 1) out.push([[i, j], o.x + (o.w * i) / 2, o.y + (o.h * j) / 2]);
    return out;
  };
  const stage = Stage((c, w, ht) => {
    const g = c.ctx, k = Math.max(0.05, Math.min((w - 24) / deck.W, (ht - 24) / H)), ox = Math.round((w - deck.W * k) / 2), oy = Math.round((ht - H * k) / 2), t = getTheme().colors;
    view = [ox, oy, k];
    g.fillStyle = t.shade;
    g.fillRect(0, 0, w, ht);
    g.fillStyle = "#0006";
    g.fillRect(ox + 4, oy + 4, deck.W * k, H * k);
    g.save();
    g.translate(ox, oy);
    g.scale(k, k);
    g.beginPath();
    g.rect(0, 0, deck.W, H);
    g.save();
    g.clip();
    drawSlide(g, deck, slide(), { editing: typing || true, ready: refresh });
    g.restore();
    const px = 1 / k, blue = "#1a73e8", o = typed();
    g.lineWidth = px * 1.5;
    if (o) {
      const [a, b] = [typist.selectionStart, typist.selectionEnd];
      g.setLineDash([4 * px, 3 * px]);
      g.strokeStyle = blue;
      g.strokeRect(o.x, o.y, o.w, o.h);
      g.setLineDash([]);
      g.fillStyle = blue;
      if (a !== b) {
        g.globalAlpha = 0.35;
        for (const r of chosenBoxes(o, look(), a, b)) g.fillRect(...r);
        g.globalAlpha = 1;
      } else if (caretOn) {
        const [x, y, high] = caretAt(o, look(), a);
        g.fillStyle = inkOf(styleAt(o, a, a).color, o, look());
        g.fillRect(x - px, y + high * 0.08, 2 * px, high * 0.84);
      }
    } else for (const q of chosen()) {
      g.strokeStyle = blue;
      if (q.k !== "line") g.strokeRect(...boundsOf(q));
      if (sel.length === 1 || q.k === "line") for (const [, x, y] of handles(q)) {
        g.fillStyle = "#ffffff";
        g.fillRect(x - 4 * px, y - 4 * px, 8 * px, 8 * px);
        g.strokeRect(x - 4 * px, y - 4 * px, 8 * px, 8 * px);
      }
    }
    // whose turn it is
    if (!typing) built(slide()).forEach((q, i) => {
      const [x, y] = boundsOf(q);
      g.fillStyle = blue;
      g.fillRect(x - 9 * px, y - 9 * px, 18 * px, 16 * px);
      g.fillStyle = "#ffffff";
      g.font = `bold ${11 * px}px Helvetica, Arial, sans-serif`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(String(i + 1), x, y - px);
    });
    g.fillStyle = "#ff3b8d";
    for (const [axis, v] of guides) axis === "x" ? g.fillRect(v - px / 2, 0, px, H) : g.fillRect(0, v - px / 2, deck.W, px);
    if (held?.box) {
      g.strokeStyle = blue;
      g.setLineDash([4 * px, 3 * px]);
      g.strokeRect(...held.box);
    }
    g.restore();
  }, { down: press, move, up: release, menu: (x, y, e) => {
    if (held?.touch) held.menu = true; // when the finger lifts, or it would press the menu
    else objectMenu(e);
  } });
  // After a tap browsers play a click of the mouse, which would take the keyboard away again.
  stage.addEventListener("touchend", (e) => e.cancelable && e.preventDefault());

  let late = 0;
  function refresh() {
    soon(stage);
    clearTimeout(late);
    late = setTimeout(showStrip, 90);
  }
  app.onEnd(() => clearTimeout(late));
  app.every(530, () => {
    caretOn = !caretOn;
    if (typing) soon(stage);
  });
  // A change to what is chosen (or anything): fn does it, and it can be undone.
  function change(fn, tag = null) {
    deck.checkpoint(tag);
    fn();
    refresh();
    tell();
  }
  function select(ids) {
    sel = ids;
    soon(stage);
    tell();
  }
  function tell() {
    const o = sel.length === 1 && find(sel[0]), name = sorter ? "Slide Sorter" : "", n = stepsOf(slide()).length;
    status.textContent = [`Slide ${at + 1} of ${deck.slides.length}`, name, slide().skip && "left out of the show", slide().trans && Object.fromEntries(TRANSITIONS)[slide().trans], n && `${n} build${n > 1 ? "s" : ""}`,
      sel.length > 1 ? `${sel.length} chosen` : o && o.k !== "line" ? `${Math.round(o.w)} × ${Math.round(o.h)}` : ""].filter(Boolean).join("    ");
    const words = typed() || chosen().find((q) => q.k === "text"), st = words && (typing ? styleAt(words, typist.selectionStart, typist.selectionEnd) : styleAt(words));
    for (const k of ["b", "i", "u"]) marks[k].selected = !!st?.[k];
    marks.bullets.selected = !!words?.bullets;
  }
  // A text box is as tall as its words.
  const settle = (o) => {
    if (o.k === "text" && !o.shape && !o.fit) o.h = heightOf(o, look());
  };

  // ---- the pointer
  const inside = ([x, y, w, ht], px, py, by = 0) => px >= x - by && px <= x + w + by && py >= y - by && py <= y + ht + by;
  function hit(x, y, near) {
    return slide().objs.findLast((o) => {
      if (o.k !== "line") return inside(boundsOf(o), x, y);
      const dx = o.x2 - o.x, dy = o.y2 - o.y, t = clamp(((x - o.x) * dx + (y - o.y) * dy) / (dx * dx + dy * dy || 1), 0, 1);
      return Math.hypot(o.x + t * dx - x, o.y + t * dy - y) <= near + o.lw / 2;
    });
  }
  function press(px, py, e) {
    e.preventDefault();
    const touch = e.pointerType === "touch", near = (touch ? 18 : 7) / view[2], [x, y] = where(px, py), { shift } = mods(e), quick = tapped && e.timeStamp - tapped.when < 400 && Math.hypot(px - tapped.px, py - tapped.py) < 14;
    held = { kind: "none", px, py, x, y, touch, near, quick };
    let o = typed();
    if (o) {
      if (inside(boundsOf(o), x, y, 2)) {
        const i = letterAt(o, look(), x, y);
        if (quick) chooseWord(o, i);
        else setCaret(shift ? typist.selectionStart : i, i);
        Object.assign(held, { kind: "words", from: i });
        typist.focus({ preventScroll: true });
        return;
      }
      endTyping();
    }
    if (document.activeElement !== win.el) win.el.focus({ preventScroll: true });
    if (sel.length === 1) {
      const one = find(sel[0]), got = one && handles(one).map((q) => [Math.max(Math.abs(q[1] - x), Math.abs(q[2] - y)), q]).filter((q) => q[0] <= near).sort((a, b) => a[0] - b[0])[0];
      if (got) return void Object.assign(held, { kind: "size", id: one.id, name: got[1][0], was: clone(one) });
    }
    o = hit(x, y, near);
    if (!o) {
      if (!shift) select([]);
      return void Object.assign(held, { kind: "around", keep: [...sel] });
    }
    const before = sel.includes(o.id);
    if (shift) select(before ? sel.filter((i) => i !== o.id) : [...sel, o.id]);
    else if (!before) select([o.id]);
    Object.assign(held, { kind: "move", id: o.id, before: before && !shift, shift, was: clone(chosen()) });
  }
  const begin = () => { // the first real movement of a drag
    if (!held.moved) deck.checkpoint();
    held.moved = true;
  };
  function move(px, py, e) {
    if (!held) return;
    const g = held, [x, y] = where(px, py), { shift, command } = mods(e);
    if (!g.moved && Math.hypot(px - g.px, py - g.py) < (g.touch ? 8 : 3)) return;
    guides = [];
    if (g.kind === "words") setCaret(g.from, letterAt(typed(), look(), x, y));
    else if (g.kind === "around") {
      g.box = [Math.min(x, g.x), Math.min(y, g.y), Math.abs(x - g.x), Math.abs(y - g.y)];
      const [bx, by, bw, bh] = g.box;
      select([...new Set([...g.keep, ...slide().objs.filter((o) => {
        const [ox, oy, ow, oh] = boundsOf(o);
        return ox >= bx && oy >= by && ox + ow <= bx + bw && oy + oh <= by + bh;
      }).map((o) => o.id)])]);
    } else if (g.kind === "move" && g.was.length) {
      begin();
      let dx = x - g.x, dy = y - g.y;
      if (shift) Math.abs(dx) > Math.abs(dy) ? (dy = 0) : (dx = 0);
      const all = around(g.was);
      if (!command) {
        const s = snapTo([all[0] + dx, all[1] + dy, all[2], all[3]], others(), deck.W, 5 / view[2]);
        if (!shift || dx) dx += s.dx;
        if (!shift || dy) dy += s.dy;
        guides = s.guides;
      }
      g.was.forEach((w) => shiftTo(find(w.id), w, dx, dy));
    } else if (g.kind === "size") {
      begin();
      stretch(find(g.id), g.was, g.name, x - g.x, y - g.y, shift, command);
    }
    refresh();
  }
  function release(px, py, e) {
    const g = held;
    held = null;
    guides = [];
    if (!g) return;
    refresh();
    tell();
    if (g.menu && !g.moved) return objectMenu(null, e.clientX, e.clientY);
    if (e.type === "pointercancel" || g.moved) return;
    tapped = { when: e.timeStamp, px, py };
    if (g.kind !== "move" || g.shift) return;
    const o = find(g.id);
    if (o.k === "text" && (g.before || g.quick || (isEmpty(o) && o.role))) {
      const i = letterAt(o, look(), g.x, g.y);
      typeIn(o, i, i);
      if (g.quick && !g.before) chooseWord(o, i);
    } else if (isEmpty(o)) insertPicture(o);
    else if (g.quick) edit(o);
  }
  const around = (objs) => {
    const b = objs.map(boundsOf), x = Math.min(...b.map((v) => v[0])), y = Math.min(...b.map((v) => v[1]));
    return [x, y, Math.max(...b.map((v) => v[0] + v[2])) - x, Math.max(...b.map((v) => v[1] + v[3])) - y];
  };
  const others = () => slide().objs.filter((o) => !sel.includes(o.id) && o.k !== "line").map(boundsOf);
  function shiftTo(o, was, dx, dy) {
    o.x = was.x + dx;
    o.y = was.y + dy;
    if (o.k === "line") [o.x2, o.y2] = [was.x2 + dx, was.y2 + dy];
  }
  function stretch(o, was, name, dx, dy, shift, free) {
    const near = 5 / view[2];
    if (o.k === "line") {
      const [kx, ky, fx, fy] = name === "a" ? ["x", "y", was.x2, was.y2] : ["x2", "y2", was.x, was.y];
      let nx = was[kx] + dx, ny = was[ky] + dy;
      if (shift) { // level, upright or 45 degrees
        const a = Math.round(Math.atan2(ny - fy, nx - fx) / (Math.PI / 4)) * (Math.PI / 4), len = Math.hypot(nx - fx, ny - fy);
        [nx, ny] = [fx + len * Math.cos(a), fy + len * Math.sin(a)];
      } else if (!free) {
        if (Math.abs(nx - fx) < near) nx = fx;
        if (Math.abs(ny - fy) < near) ny = fy;
      }
      [o[kx], o[ky]] = [nx, ny];
      return;
    }
    const [i, j] = name, keep = (shift || o.k === "image") && i !== 1 && j !== 1;
    let x0 = was.x + (i === 0 ? dx : 0), y0 = was.y + (j === 0 ? dy : 0), x1 = was.x + was.w + (i === 2 ? dx : 0), y1 = was.y + was.h + (j === 2 ? dy : 0);
    if (!free && !keep) {
      const s = snapTo([i === 0 ? x0 : x1, j === 0 ? y0 : y1, 0, 0], others(), deck.W, near);
      if (i === 0) x0 += s.dx;
      if (i === 2) x1 += s.dx;
      if (j === 0) y0 += s.dy;
      if (j === 2) y1 += s.dy;
      guides = s.guides.filter(([axis]) => (axis === "x" ? i !== 1 : j !== 1));
    }
    let w = Math.max(20, x1 - x0), ht = Math.max(16, y1 - y0);
    if (keep) {
      const k = Math.max(w / was.w, ht / was.h);
      [w, ht] = [was.w * k, was.h * k];
    }
    Object.assign(o, { x: i === 0 ? was.x + was.w - w : was.x, y: j === 0 ? was.y + was.h - ht : was.y, w, h: ht });
    settle(o);
  }

  // -------------------------------------------------------------------------
  // Typing.  A text field nobody sees has the words, so that keyboards of every kind
  // (and the browser's own ways of choosing and correcting) work; the slide shows them.
  // -------------------------------------------------------------------------
  const typist = h("textarea.ghost-field.slides-typist", { ariaLabel: "Words on the slide", tabIndex: -1, oninput(e) {
    const o = typed();
    if (!o) return;
    if (e.inputType === "insertLineBreak") { // a new line is set in as far as the one before
      const i = typist.selectionStart, tabs = /(?:^|\n)(\t*)[^\n]*\n$/.exec(typist.value.slice(0, i))?.[1];
      if (tabs) typist.setRangeText(tabs, i, i, "end");
    }
    deck.checkpoint("type " + o.id);
    retype(o, typist.value, typist.selectionStart);
    settle(o);
    caretOn = true;
    refresh();
  }, onkeydown(e) {
    const o = typed();
    if (!o || e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
    const way = { ArrowUp: "up", ArrowDown: "down", Home: "home", End: "end" }[e.key];
    if (e.key === "Tab") inOut(e.shiftKey ? -1 : 1);
    else if (e.key === "Escape") endTyping();
    else if (way) {
      const back = typist.selectionDirection === "backward", [a, b] = [typist.selectionStart, typist.selectionEnd], i = letterBeside(o, look(), back ? a : b, way);
      setCaret(e.shiftKey ? (back ? b : a) : i, i);
    } else return;
    e.preventDefault();
    e.stopPropagation();
  } });
  function setCaret(from, to) {
    typist.setSelectionRange(Math.min(from, to), Math.max(from, to), to < from ? "backward" : "forward");
    caretOn = true;
    soon(stage);
    tell();
  }
  function chooseWord(o, i) {
    const a = i - /[^\s]*$/.exec(o.text.slice(0, i))[0].length, b = i + /^[^\s]*/.exec(o.text.slice(i))[0].length;
    setCaret(a, b);
  }
  function typeIn(o, a = o.text.length, b = a) {
    if (sorter) setSorter(false);
    typing = o.id;
    sel = [o.id];
    typist.value = o.text;
    // near the words, so that a screen keyboard doesn't cover them
    Object.assign(typist.style, { left: clamp(view[0] + o.x * view[2], 0, stage.clientWidth - 4) + "px", top: clamp(view[1] + (o.y + o.h / 2) * view[2], 0, stage.clientHeight - 24) + "px" });
    typist.focus({ preventScroll: true });
    setCaret(a, b);
    refresh();
  }
  function endTyping() {
    const o = typed();
    typing = null;
    if (document.activeElement === typist) win.el.focus({ preventScroll: true });
    if (o && isEmpty(o) && !o.role) {
      slide().objs = slide().objs.filter((q) => q !== o);
      sel = [];
    }
    refresh();
    tell();
  }
  const caretMoved = () => document.activeElement === typist && typing && (soon(stage), tell());
  document.addEventListener("selectionchange", caretMoved);
  app.onEnd(() => document.removeEventListener("selectionchange", caretMoved));
  function inOut(by) {
    const o = typed();
    if (!o) return change(() => chosen().filter((q) => q.k === "text" && q.text).forEach((q) => indent(q, 0, q.text.length, by)));
    const a = typist.selectionStart, b = typist.selectionEnd;
    change(() => {
      const [na, nb] = indent(o, a, b, by);
      typist.value = o.text;
      settle(o);
      setCaret(na, nb);
    });
  }

  // ---- how things look
  const wordy = () => (typed() ? [typed()] : chosen()).filter((o) => o.k === "text");
  // For boxes of words, and with `also` other things that have the same setting.
  function setWords(key, value, also = () => false) {
    const list = typing ? wordy() : chosen().filter((o) => o.k === "text" || also(o));
    if (!list.length) return beep();
    change(() => list.forEach((o) => {
      if (o.k === "text" && ["b", "i", "u", "color"].includes(key)) typing ? restyle(o, key, value, typist.selectionStart, typist.selectionEnd) : restyle(o, key, value);
      else o[key] = value;
      settle(o);
    }));
  }
  const flip = (key) => {
    const [o] = wordy();
    if (!o) return beep();
    setWords(key, key === "bullets" ? !o.bullets : !(typing ? styleAt(o, typist.selectionStart, typist.selectionEnd) : styleAt(o))[key]);
  };
  const hasSize = (o) => o.k === "table";
  const sizeBy = (d) => {
    const o = chosen().find((q) => q.size), i = o && TEXT_SIZES.findIndex((n) => n >= o.size);
    if (!o) return beep();
    setWords("size", d > 0 ? TEXT_SIZES.find((n) => n > o.size) || o.size : TEXT_SIZES[Math.max(0, i - 1)], hasSize);
  };
  // One of the design's colours, or any other.  Gives null when nothing was chosen, and "" for none.
  async function pickColor(title, now, none = false) {
    const d = look(), names = { bg: "Background", tx: "Words", ti: "Titles" };
    let c = now;
    const all = ["bg", "tx", "ti", "1", "2", "3", "4", "5", "6"].map((k) => h("button.swatch.big", { title: names[k] || `Colour ${k}`, style: { background: d.colors[k] }, onclick: () => mark("@" + k) }));
    const mark = (v) => {
      c = v;
      all.forEach((b, i) => (b.style.outline = "@" + ["bg", "tx", "ti", 1, 2, 3, 4, 5, 6][i] === v ? "3px solid var(--select)" : ""));
    };
    mark(now);
    const got = await dialog(col(Label(`The colours of “${d.name}”:`), h("div.slides-colors", all)), { title, buttons: [...(none ? ["None"] : []), "Other…", "Cancel", "OK"], cancel: none ? 2 : 1 });
    if (got === "Other…") return askColor(colorOf(now, d) || "#ffffff", { title });
    return got === "OK" ? c ?? null : got === "None" ? "" : null;
  }
  async function textColor() {
    const list = typing ? wordy() : chosen().filter((o) => o.color);
    if (!list.length) return beep();
    const a = typist.selectionStart, b = typist.selectionEnd, o = list[0], c = await pickColor("Text Colour", o.k === "text" ? styleAt(o, typing ? a : 0, typing ? b : undefined).color : o.color);
    if (c) setWords("color", c, (q) => q.color);
    if (typing) typist.focus();
  }
  async function fillColor(key = "fill") {
    const list = chosen().filter((o) => (key === "fill" ? o.k === "text" : o.k === "line" || o.shape));
    if (!list.length) return beep();
    const c = await pickColor(key === "fill" ? "Fill Colour" : "Line Colour", list[0][key], list[0].k !== "line");
    if (c === null) return;
    change(() => list.forEach((o) => {
      if (key === "fill" && !o.shape && c) { // a box of words with a fill is a rectangle
        o.shape = "rect";
        o.lw = 0;
      }
      if (o.k !== "line" || c) o[key] = c || null;
    }));
  }

  // -------------------------------------------------------------------------
  // Putting things in, and changing them
  // -------------------------------------------------------------------------
  function put(o, tag = null) {
    endTyping();
    o.id = newId();
    change(() => slide().objs.push(o), tag);
    select([o.id]);
    return o;
  }
  // The middle of the slide, or a little further on when something is there already.
  const spot = (w, ht) => {
    let x = (deck.W - w) / 2, y = (H - ht) / 2 + 20;
    while (slide().objs.some((o) => Math.abs(o.x - x) < 4 && Math.abs(o.y - y) < 4) && x < deck.W - w) [x, y] = [x + 24, y + 24];
    return { x, y, w, h: ht };
  };
  function insertText() {
    const o = textBox({ ...spot(360, 50), size: 28 });
    settle(o);
    put(o);
    typeIn(o);
  }
  const insertShape = (shape) => put(textBox({ shape, ...spot(...({ arrow: [240, 130], bubble: [260, 170], star: [200, 200], burst: [220, 200], oval: [220, 160], cloud: [260, 180] }[shape] || [220, 140])), fill: "@1", line: "@tx", lw: 2, color: "@on", size: 24, align: "center", valign: "middle", fit: true }));
  const insertLine = (arrow) => {
    const { x, y } = spot(300, 0);
    put({ k: "line", x, y, x2: x + 300, y2: y, line: "@1", lw: 4, arrow });
  };
  // Keep a picture in the presentation: as it is when small enough, or else made smaller.
  async function keepPicture(blob) {
    const im = await loadImage(blob), w = im.naturalWidth || 800, ht = im.naturalHeight || 600, k = Math.min(1, BIGGEST / Math.max(w, ht));
    let own = blob;
    if (k < 1 || blob.size > 1.5e6 || !/^image\/(png|jpeg|gif|webp)$/.test(blob.type)) {
      const c = toCanvas(im, w * k, ht * k), d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
      let clear = false;
      for (let i = 3; i < d.length && !clear; i += 4) clear = d[i] < 250;
      own = await toBlob(c, clear || /gif|svg/.test(blob.type) ? "image/png" : "image/jpeg");
    }
    const url = await new Promise((ok, no) => {
      const r = new FileReader();
      Object.assign(r, { onload: () => ok(r.result), onerror: () => no(r.error) });
      r.readAsDataURL(own);
    }), id = newId();
    deck.pictures[id] = url;
    return { id, w, h: ht };
  }
  async function addPicture(blob, into = null) {
    try {
      const { id, w, h: ht } = await keepPicture(blob), room = into || { x: deck.W * 0.15, y: H * 0.15, w: deck.W * 0.7, h: H * 0.7 }, k = Math.min(room.w / w, room.h / ht, into ? Infinity : 1);
      const box = { w: w * k, h: ht * k, x: room.x + (room.w - w * k) / 2, y: room.y + (room.h - ht * k) / 2 }, there = into && find(into.id);
      if (there) change(() => Object.assign(there, box, { pic: id }));
      else put({ k: "image", pic: id, ...box });
    } catch (e) {
      alert(`The picture could not be used.\n\n${e.message}`, { icon: "stop" });
    }
  }
  async function insertPicture(into = null) {
    into ||= chosen().find((o) => o.k === "image" && !o.pic) || slide().objs.find((o) => o.k === "image" && !o.pic);
    const p = await openFile({ title: "Insert Picture", exts: IMAGES_EXT, dir: "/Pictures" });
    if (p) await addPicture(await fs.blob(p), into);
  }
  async function askCells(title, { data, type = null, head = null }) {
    const area = h("textarea.field.slides-cells", { value: data, rows: 9, cols: 36, wrap: "off", spellcheck: false }), kind = type && Choice(CHARTS.map((t) => [t, t]), type, (v) => (type = v)), top = head !== null && Check("The first line is a heading", head);
    const got = await dialog(col(kind ? row(Label("Kind of chart:"), kind) : null, Label(kind ? "A line for each group, with its numbers after commas.\nThe first line names what the numbers are." : "A line for each row, with commas between the cells.", { className: "message" }), Label("Cells copied in Sheet can be pasted here."), area, top), { title, buttons: ["Cancel", "OK"], focus: area,
      check: (b) => b !== "OK" || !!area.value.trim() || (beep(), false) });
    return got === "OK" ? { data: area.value, ...(kind && { type }), ...(top && { head: top.checked }) } : null;
  }
  async function insertCells(kind) {
    const chart = kind === "chart", got = await askCells(chart ? "New Chart" : "New Table", chart ? { type: "Column", data: ",2025,2026\nSpring,12,18\nSummer,20,24\nAutumn,15,21" } : { head: true, data: "Name,Number\nFirst,1\nSecond,2" });
    if (!got) return;
    const body = slide().objs.findIndex((o) => o.role === "body" && isEmpty(o)), room = slide().objs[body], n = got.data.trim().split("\n").length;
    endTyping();
    change(() => { // it takes the place of the empty text, if there is one
      const box = room ? { x: room.x, y: room.y, w: room.w, h: room.h } : spot(deck.W * 0.6, H * 0.55), o = { id: newId(), k: kind, ...box, color: "@tx", ...got };
      if (!chart) Object.assign(o, { size: 24, h: Math.min(o.h, n * 48) });
      room ? slide().objs.splice(body, 1, o) : slide().objs.push(o);
      sel = [o.id];
    });
  }
  async function edit(o = chosen()[0]) {
    if (!o) return;
    if (o.k === "text") return typeIn(o, 0, o.text.length);
    if (o.k === "image") return insertPicture(o);
    if (o.k === "line") return;
    const { id } = o, got = await askCells(o.k === "chart" ? "Chart" : "Table", o);
    if (got && find(id)) change(() => Object.assign(find(id), got));
  }

  // ---- the clipboard
  const wordsOf = (objs) => objs.map((o) => o.text || o.data || "").filter(Boolean).join("\n") || " ";
  async function copy() {
    if (typing) return copyText(typist.value.slice(typist.selectionStart, typist.selectionEnd));
    const objs = clone(slide().objs.filter((o) => sel.includes(o.id))), whole = objs.length ? null : clone(slide());
    const item = { kind: "text", text: wordsOf(whole?.objs || objs) };
    clip = { item, objs, slide: whole, pictures: deck.pictures };
    await copyItem(item);
    status.textContent = whole ? "The whole slide is copied" : "Copied";
    return true;
  }
  async function cut() {
    if (typing) {
      const a = typist.selectionStart, b = typist.selectionEnd;
      await copyText(typist.value.slice(a, b));
      return typeOver("", a, b);
    }
    if (!sel.length) return beep();
    await copy();
    remove();
  }
  function typeOver(text, a = typist.selectionStart, b = typist.selectionEnd) {
    typist.setRangeText(text, a, b, "end");
    typist.dispatchEvent(new InputEvent("input", { inputType: "insertText" }));
  }
  async function paste() {
    if (typing) {
      const t = await pasteText();
      return t && typeOver(t.replaceAll("\r", ""));
    }
    // a picture from another program on this device
    const mine = await pasteItem();
    if (!mine || mine !== clip?.item) try {
      for (const it of await navigator.clipboard.read()) {
        const type = it.types.find((t) => t.startsWith("image/"));
        if (type) return addPicture(await it.getType(type));
      }
    } catch {
      // not allowed, or not there: go by the words
    }
    if (!mine) return beep();
    if (mine === clip?.item) {
      Object.assign(deck.pictures, clip.pictures);
      if (clip.slide) return addSlide({ ...clone(clip.slide), id: newId() });
      const objs = clone(clip.objs), on = objs.some((o) => slide().objs.some((q) => q.x === o.x && q.y === o.y));
      endTyping();
      change(() => objs.forEach((o) => {
        o.id = newId();
        delete o.role;
        if (on) shiftTo(o, { ...o }, 20, 20);
        slide().objs.push(o);
      }));
      return select(objs.map((o) => o.id));
    }
    if (mine.kind === "text") {
      const o = textBox({ ...spot(500, 50), text: mine.text.trim().replaceAll("\r", "") });
      settle(o);
      return put(o);
    }
    const [bits] = itemPicture(mine);
    addPicture(await toBlob(bits.canvas()));
  }
  function remove() {
    if (typing) return typeOver("");
    if (!sel.length) return;
    change(() => (slide().objs = slide().objs.filter((o) => !sel.includes(o.id))));
    select([]);
  }
  function duplicate() {
    endTyping();
    const objs = clone(slide().objs.filter((o) => sel.includes(o.id)));
    if (!objs.length) return duplicateSlide();
    change(() => objs.forEach((o) => {
      o.id = newId();
      delete o.role;
      delete o.build;
      shiftTo(o, { ...o }, 20, 20);
      slide().objs.push(o);
    }));
    select(objs.map((o) => o.id));
  }
  function undo(back = true) {
    if (!deck.undo(back)) return beep();
    at = Math.min(at, deck.slides.length - 1);
    sel = sel.filter(find);
    const o = typed();
    if (o) {
      const i = Math.min(typist.selectionStart, o.text.length);
      typist.value = o.text;
      setCaret(i, i);
    } else if (typing) {
      typing = null;
      win.el.focus({ preventScroll: true });
    }
    notes.value = slide().notes;
    refresh();
    tell();
  }

  // ---- in front, behind, in line
  const restack = (how) => sel.length && change(() => {
    const { objs } = slide(), mine = objs.filter((o) => sel.includes(o.id)), rest = objs.filter((o) => !sel.includes(o.id));
    if (how === "front") slide().objs = [...rest, ...mine];
    else if (how === "back") slide().objs = [...mine, ...rest];
    else {
      const d = how === "up" ? 1 : -1, i = objs.indexOf(d > 0 ? mine.at(-1) : mine[0]), n = clamp(objs.slice(0, i).filter((o) => !sel.includes(o.id)).length + d, 0, rest.length);
      slide().objs = [...rest.slice(0, n), ...mine, ...rest.slice(n)];
    }
  });
  function align(how) {
    const objs = chosen();
    if (!objs.length) return beep();
    const [x, y, w, ht] = objs.length > 1 ? around(objs) : [0, 0, deck.W, H];
    change(() => objs.forEach((o) => {
      const [ox, oy, ow, oh] = boundsOf(o);
      shiftTo(o, { ...o }, { left: x - ox, center: x + w / 2 - ox - ow / 2, right: x + w - ox - ow }[how] || 0, { top: y - oy, middle: y + ht / 2 - oy - oh / 2, bottom: y + ht - oy - oh }[how] || 0);
    }));
  }
  function spread(axis) { // the same room between each
    const i = axis === "x" ? 0 : 1, objs = chosen().sort((a, b) => boundsOf(a)[i] - boundsOf(b)[i]);
    if (objs.length < 3) return alert("Choose three or more things first.");
    const all = around(objs), gap = (all[i + 2] - objs.reduce((n, o) => n + boundsOf(o)[i + 2], 0)) / (objs.length - 1);
    let to = all[i];
    change(() => objs.forEach((o) => {
      const b = boundsOf(o), d = to - b[i];
      shiftTo(o, { ...o }, i ? 0 : d, i ? d : 0);
      to += b[i + 2] + gap;
    }));
  }

  // -------------------------------------------------------------------------
  // The slides
  // -------------------------------------------------------------------------
  const placeOf = (id) => deck.slides.findIndex((s) => s.id === id);
  const strip = h("div.slides-strip", { tabIndex: -1, role: "listbox", ariaLabel: "Slides" }), thumbs = new Map();
  function thumb(id) { // (undo makes new slides, but they keep their ids)
    const canvas = h("canvas"), number = h("span"), el = h("div.slides-thumb", { role: "option" }, number, canvas);
    el.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      const from = placeOf(id);
      go(from);
      if (e.pointerType === "touch") return; // (a finger scrolls the list)
      let to = null;
      drag(e, (ev) => {
        if (to === null && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 6) return;
        to = placeAt(ev.clientX, ev.clientY);
        mark(to);
      }, (ev) => {
        mark(null);
        if (to !== null && ev.type === "pointerup") moveSlide(from, to > from ? to - 1 : to);
      });
    });
    el.addEventListener("dblclick", () => sorter && setSorter(false));
    el.addEventListener("contextmenu", (e) => {
      go(placeOf(id));
      popup(slideMenu(), e);
    });
    return { el, canvas, number, key: "" };
  }
  // Before which slide would one be put that is let go here?
  function placeAt(x, y) {
    const els = [...strip.children], across = getComputedStyle(strip).flexDirection === "row";
    const i = els.findIndex((el) => {
      const r = el.getBoundingClientRect();
      return across ? y < r.top || (y < r.bottom && x < r.left + r.width / 2) : y < r.top + r.height / 2;
    });
    return i < 0 ? els.length : i;
  }
  const mark = (n) => [...strip.children].forEach((el, i) => {
    el.classList.toggle("before", i === n);
    el.classList.toggle("after", n === deck.slides.length && i === n - 1);
  });
  function showStrip() {
    const all = `${deck.design} ${deck.size} ${JSON.stringify(deck.footer)}`, high = Math.round(110 * Math.min(2, devicePixelRatio || 1));
    for (const [id, t] of thumbs) if (!deck.slides.some((s) => s.id === id)) {
      t.el.remove();
      thumbs.delete(id);
    }
    deck.slides.forEach((s, i) => {
      if (!thumbs.has(s.id)) thumbs.set(s.id, thumb(s.id));
      const t = thumbs.get(s.id), key = JSON.stringify(s) + all + i;
      if (t.key !== key) {
        t.key = key;
        const c = slideCanvas(deck, s, high, { ready: () => ((t.key = ""), refresh()) });
        Object.assign(t.canvas, { width: c.width, height: c.height });
        t.canvas.getContext("2d").drawImage(c, 0, 0);
        t.canvas.style.aspectRatio = `${deck.W} / ${H}`;
        t.number.textContent = i + 1;
        t.el.classList.toggle("skip", s.skip);
        t.el.setAttribute("aria-label", `Slide ${i + 1}: ${titleOf(s)}`);
      }
      if (strip.children[i] !== t.el) strip.insertBefore(t.el, strip.children[i] || null);
      t.el.classList.toggle("on", i === at);
      t.el.setAttribute("aria-selected", i === at);
    });
  }
  function go(i, quiet = false) {
    i = clamp(i, 0, deck.slides.length - 1);
    if (typing) endTyping();
    if (i !== at) sel = [];
    at = i;
    notes.value = slide().notes;
    soon(stage);
    showStrip();
    tell();
    if (!quiet) strip.children[at]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  const forget = () => {
    thumbs.clear();
    strip.replaceChildren();
  };
  function addSlide(s) {
    endTyping();
    change(() => deck.slides.splice(at + 1, 0, s));
    go(at + 1);
  }
  const duplicateSlide = () => addSlide({ ...clone(slide()), id: newId() });
  function removeSlide() {
    endTyping();
    change(() => {
      deck.slides.splice(at, 1);
      if (!deck.slides.length) deck.slides.push(newSlide("title", deck.W));
      at = Math.min(at, deck.slides.length - 1);
      sel = [];
    });
    go(at);
  }
  function moveSlide(from, to) {
    to = clamp(to, 0, deck.slides.length - 1);
    if (to === from) return;
    endTyping();
    change(() => deck.slides.splice(to, 0, ...deck.slides.splice(from, 1)));
    go(to);
  }
  function setSorter(on) {
    endTyping();
    sorter = on;
    shown.value = on ? "sorter" : "one";
    main.classList.toggle("sorter", on);
    go(at);
  }
  // After a title slide, bullets; or else another like this one.
  const nextLayout = () => (["title", "section", "quote"].includes(slide().layout) ? "bullets" : slide().layout);
  async function background() {
    const got = await askForm("Background", [["Behind this slide:", "kind", slide().bg?.pic ? "pic" : slide().bg?.color ? "color" : "", [["", "The design's"], ["color", "A colour"], ["pic", "A picture"]]], ["On every slide", "all", false, "check"]]);
    if (!got) return;
    let bg = null;
    if (got.kind === "color") {
      const c = await pickColor("Background Colour", slide().bg?.color || "@bg");
      if (!c) return;
      bg = { color: c };
    } else if (got.kind === "pic") {
      const p = await openFile({ title: "Background Picture", exts: IMAGES_EXT, dir: "/Pictures" });
      if (!p) return;
      try {
        bg = { pic: (await keepPicture(await fs.blob(p))).id };
      } catch (e) {
        return alert(`The picture could not be used.\n\n${e.message}`, { icon: "stop" });
      }
    }
    change(() => (got.all ? deck.slides : [slide()]).forEach((s) => (s.bg = bg && { ...bg })));
  }
  async function chooseDesign() {
    let pick = deck.design;
    await picturesReady(deck);
    const cards = DESIGNS.map((d) => {
      const c = slideCanvas(Object.assign(Object.create(deck), { design: d.id }), slide(), 160);
      return h("button.slides-design", { ariaLabel: d.name, onclick: () => show(d.id) }, c, h("span", d.name));
    });
    const show = (id) => {
      pick = id;
      cards.forEach((c, i) => c.classList.toggle("on", DESIGNS[i].id === id));
    };
    show(pick);
    if ((await dialog(h("div.slides-designs", cards), { title: "Design", buttons: ["Cancel", "OK"] })) !== "OK" || pick === deck.design) return;
    change(() => {
      deck.design = pick;
      deck.slides.forEach((s) => s.objs.forEach(settle));
    });
  }
  async function footer() {
    const got = await askForm("Footer and Numbers", [["At the bottom:", "text", deck.footer.text], ["Number the slides", "numbers", deck.footer.numbers, "check"]]);
    if (got) change(() => (deck.footer = got));
  }

  // ---- the show
  async function present(from) {
    endTyping();
    setSorter(false);
    try {
      const i = await presentDeck(deck, from, doc.path ? fs.stem(doc.path) : doc.name);
      if (i >= 0) go(i);
    } catch (e) {
      alert(`The show could not go on.\n\n${e.message}`, { icon: "stop" });
    }
  }
  function build(fx) {
    const objs = chosen();
    if (!objs.length) return alert("Choose something on the slide first.");
    endTyping();
    change(() => {
      let n = Math.max(0, ...built(slide()).map((o) => o.build.n));
      for (const o of objs) {
        if (!fx) delete o.build;
        else if (o.build) o.build.fx = fx;
        else o.build = { fx, n: ++n, by: o.bullets && o.text.includes("\n") ? "line" : "all" };
      }
    });
  }
  function buildTurn(d) { // sooner or later
    const all = built(slide()), i = all.findIndex((o) => o.id === sel[0]), other = all[i + d];
    if (i < 0 || !other) return beep();
    change(() => ([all[i].build.n, other.build.n] = [other.build.n, all[i].build.n]));
  }
  async function timing() {
    const got = await askForm("Timing", [["Go on by itself after (seconds, 0 for never):", "secs", slide().secs, "number"], ["For every slide", "all", true, "check"], ["Begin again at the end, until Escape", "loop", deck.loop, "check"]]);
    if (!got) return;
    change(() => {
      (got.all ? deck.slides : [slide()]).forEach((s) => (s.secs = clamp(got.secs, 0, 3600)));
      deck.loop = got.loop;
    });
  }

  // -------------------------------------------------------------------------
  // Files
  // -------------------------------------------------------------------------
  function use(d, path = null) {
    typing = null;
    deck = d;
    deck.changed = () => doc.touch();
    at = 0;
    sel = [];
    forget();
    doc.clean(path);
    go(0);
  }
  async function load(path) {
    try {
      use(Deck.fromJson(JSON.parse(await fs.text(path))), path);
    } catch (e) {
      alert(`Could not open “${fs.base(path)}”.\n\n${e instanceof SyntaxError ? "It is not a presentation." : e.message}`, { icon: "stop" });
    }
  }
  const untouched = () => !doc.path && !doc.dirty;
  const start = (d) => (untouched() ? use(d) : open(app, null, d));
  async function outline() {
    const area = h("textarea.field.slides-cells", { rows: 12, cols: 40, spellcheck: false, placeholder: "My Summer\n  What I did\n    Swimming\n    Sleeping\n  What it cost\n\nThe Beach\n  ..." });
    const got = await dialog(col(Label("Type or paste an outline.  A line at the left begins a slide, and lines set in under it are its text.  Markdown, with # and -, will do too.", { className: "message" }), area), { title: "New from an Outline", focus: area, buttons: ["From a File…", "Cancel", "OK"], cancel: 1 });
    let text = got === "OK" ? area.value : "";
    if (got === "From a File…") {
      const p = await openFile({ exts: [".txt", ".md"] });
      if (p) text = await fs.text(p);
    }
    const d = new Deck(), made = fromOutline(text, d.W);
    if (!made.length) return;
    d.slides = made;
    d.design = deck.design;
    await start(d);
  }
  const shownSlides = () => {
    const s = deck.slides.filter((q) => !q.skip);
    return s.length ? s : deck.slides;
  };
  const exportName = (ext) => (doc.path ? fs.stem(doc.path) : doc.name) + ext;
  async function busy(work) {
    status.textContent = "Drawing the slides…";
    await new Promise((ok) => setTimeout(ok, 30));
    try {
      await picturesReady(deck);
      return await work();
    } catch (e) {
      alert(`That did not work.\n\n${e.message}`, { icon: "stop" });
    } finally {
      tell();
    }
  }
  async function exportPdf() {
    endTyping();
    const p = await saveFile({ title: "Export as PDF", initial: exportName(".pdf"), exts: [".pdf"] });
    if (p) await busy(async () => {
      const objs = [["<< /Type /Catalog /Pages 2 0 R >>"], []], kids = [], [w, ht] = [deck.W * 0.75, H * 0.75];
      for (const s of shownSlides()) {
        const c = slideCanvas(deck, s, 1080), data = new Uint8Array(await (await toBlob(c, "image/jpeg")).arrayBuffer()), body = `q ${w} 0 0 ${ht} 0 0 cm /P Do Q`;
        objs.push([`<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${data.length} >>\nstream\n`, data, "\nendstream"]);
        objs.push([`<< /Length ${body.length} >>\nstream\n${body}\nendstream`]);
        objs.push([`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${ht}] /Contents ${objs.length} 0 R /Resources << /XObject << /P ${objs.length - 1} 0 R >> >> >>`]);
        kids.push(`${objs.length} 0 R`);
      }
      objs[1] = [`<< /Type /Pages /Count ${kids.length} /Kids [${kids.join(" ")}] >>`];
      await fs.write(p, pdfFile(objs));
    });
  }
  async function exportPicture() {
    endTyping();
    const p = await saveFile({ title: "Export This Slide", initial: `${exportName("")} ${at + 1}.png`, dir: "/Pictures", exts: [".png"] });
    if (p) await busy(async () => fs.write(p, await toBlob(slideCanvas(deck, slide(), 1080))));
  }
  const print = (withNotes) => busy(async () => {
    endTyping();
    const pages = shownSlides().map((s) => {
      const im = h("img", { src: slideCanvas(deck, s, 1080).toDataURL("image/jpeg", 0.92) });
      return h("div" + (withNotes ? ".slides-notes-page" : ".slides-page"), im, withNotes && h("p", s.notes));
    });
    await printPages(pages, { wide: !withNotes, margin: withNotes ? "0.7in" : "0.4in" });
  });

  // -------------------------------------------------------------------------
  // Menus, buttons and the window
  // -------------------------------------------------------------------------
  const it = (label, command, accel, more = {}) => ({ label, command, accel, ...more });
  const picks = (pairs, now, set) => pairs.map(([value, label]) => ({ label, radio: new Var(now), value, command: () => set(value) }));
  const layoutMenu = (set, now = null) => picks(LAYOUTS.map(([id, name]) => [id, name]), now, set);
  const shapeMenu = () => [...SHAPES.map(([id, name]) => it(name, () => insertShape(id))), "-", it("Line", () => insertLine(0)), it("Line with an Arrow", () => insertLine(1))];
  const buildMenu = () => {
    const o = chosen()[0];
    return [...picks([[null, "None"], ...BUILDS], o ? o.build?.fx ?? null : undefined, build), "-",
      { label: "Line by Line", check: o?.build?.by === "line", disabled: !o?.build || o.k !== "text", command: () => change(() => (o.build.by = o.build.by === "line" ? "all" : "line")) },
      it("Sooner", () => buildTurn(-1), null, { disabled: !o?.build }), it("Later", () => buildTurn(1), null, { disabled: !o?.build })];
  };
  const slideMenu = () => [it("New Slide", () => addSlide(newSlide(nextLayout(), deck.W)), "Cmd+Shift+N"), { label: "New Slide With", menu: layoutMenu((id) => addSlide(newSlide(id, deck.W))) }, it("Duplicate Slide", duplicateSlide), it("Delete Slide", removeSlide), "-",
    it("Move Up", () => moveSlide(at, at - 1), null, { disabled: at === 0 }), it("Move Down", () => moveSlide(at, at + 1), null, { disabled: at === deck.slides.length - 1 }), "-",
    { label: "Layout", menu: layoutMenu((id) => {
      endTyping();
      change(() => relayout(slide(), id, deck.W));
      select([]);
    }, slide().layout) }, it("Design…", chooseDesign), it("Background…", background), { label: "Leave Out of the Show", check: slide().skip, command: () => change(() => (slide().skip = !slide().skip)) }];
  const arrangeMenu = () => [it("Bring to Front", () => restack("front")), it("Bring Forward", () => restack("up")), it("Send Backward", () => restack("down")), it("Send to Back", () => restack("back")), "-",
    ...Object.entries({ left: "Align Left Sides", center: "Align Centers", right: "Align Right Sides", top: "Align Tops", middle: "Align Middles", bottom: "Align Bottoms" }).map(([k, s]) => it(s, () => align(k))), "-",
    it("Space Out Across", () => spread("x")), it("Space Out Down", () => spread("y"))];
  function objectMenu(e, x, y) {
    const [px, py] = e ? stage.at(e) : [0, 0], under = e && hit(...where(px, py), 7 / view[2]);
    if (e && !typing) under ? sel.includes(under.id) || select([under.id]) : select([]);
    const o = chosen()[0], list = o ? [it("Cut", cut), it("Copy", copy), it("Paste", paste), it("Duplicate", duplicate), it("Delete", remove), "-", o.k !== "line" && it({ text: "Change the Words", image: "Change the Picture…", chart: "Change the Chart…", table: "Change the Table…" }[o.k], () => edit(o)),
      o.color && it("Text Colour…", textColor), o.k === "text" && it("Fill Colour…", () => fillColor()), (o.shape || o.k === "line") && it("Line Colour…", () => fillColor("line")), "-", { label: "Build", menu: buildMenu }, { label: "Arrange", menu: arrangeMenu }].filter(Boolean)
      : [it("Paste", paste), "-", ...slideMenu()];
    e ? popup(list, e) : popup(list, x, y, { sticky: true });
  }
  const shown = new Var("one"), withNotes = new Var(app.get("notes", true));
  const typingIn = (o) => ({ native: true, ...o });
  const menus = [
    ["File", () => [it("New", () => open(app), "Cmd+N"), it("New from an Outline…", outline), it("Example Presentation", () => start(example())), it("Open…", async () => {
      const p = await openFile({ exts: [".slides"] });
      if (p) untouched() ? load(p) : open(app, p);
    }, "Cmd+O"), "-", it("Close", () => win.close(), "Cmd+W"), it("Save", () => doc.save(), "Cmd+S"), it("Save As…", () => doc.saveAs(), "Cmd+Shift+S"),
      { label: "Revert", disabled: !doc.path, command: async () => (await confirm(`Go back to the saved version of “${fs.base(doc.path)}”?`, { yes: "Revert" })) && load(doc.path) }, "-",
      { label: "Shape of the Slides", menu: picks([["wide", "Wide (16:9)"], ["classic", "Classic (4:3)"]], deck.size, (v) => v !== deck.size && change(() => deck.resize(v))) },
      it("Export as PDF…", exportPdf), it("Export This Slide as a Picture…", exportPicture), it("Print Slides…", () => print(false), "Cmd+P"), it("Print Notes…", () => print(true))]],
    ["Edit", () => [it("Undo", () => undo(), "Cmd+Z", { disabled: !deck.past.length }), it("Redo", () => undo(false), "Cmd+Shift+Z", { disabled: !deck.future.length }), "-",
      it("Cut", cut, "Cmd+X", typingIn()), it("Copy", copy, "Cmd+C", typingIn()), it("Paste", paste, "Cmd+V", typingIn()), it("Delete", remove), "-", it("Duplicate", duplicate, "Cmd+D"),
      it("Select All", () => (typing ? setCaret(0, typist.value.length) : select(slide().objs.map((o) => o.id))), "Cmd+A", typingIn()), "-", it("Change…", () => edit(), null, { disabled: sel.length !== 1 }), holdMenu()]],
    ["Slide", slideMenu],
    ["Insert", () => [it("Text Box", insertText, "Cmd+T"), { label: "Shape", menu: shapeMenu }, it("Picture…", () => insertPicture()), it("Chart…", () => insertCells("chart")), it("Table…", () => insertCells("table")), "-", it("Footer and Numbers…", footer)]],
    ["Format", () => {
      const [o] = wordy(), l = chosen().find((q) => q.shape || q.k === "line"), st = o ? styleAt(o, ...(typing ? [typist.selectionStart, typist.selectionEnd] : [])) : {};
      return [it("Bold", () => flip("b"), "Cmd+B", { check: !!st.b }), it("Italic", () => flip("i"), "Cmd+I", { check: !!st.i }), it("Underline", () => flip("u"), "Cmd+U", { check: !!st.u }), it("Text Colour…", textColor), "-",
        { label: "Font", menu: picks([["@ti", `Titles' (${look().fonts.ti})`], ["@tx", `Text's (${look().fonts.tx})`], ...Object.keys(FONTS).map((f) => [f, f])], o?.font, (v) => setWords("font", v)) },
        { label: "Size", menu: picks(TEXT_SIZES.map((n) => [n, `${n}`]), chosen().find((q) => q.size)?.size, (v) => setWords("size", v, hasSize)) },
        { label: "Alignment", menu: [...picks([["left", "Left"], ["center", "Center"], ["right", "Right"]], o?.align, (v) => setWords("align", v)), "-", ...picks([["top", "At the Top"], ["middle", "In the Middle"], ["bottom", "At the Bottom"]], o?.valign, (v) => setWords("valign", v))] },
        { label: "Line Spacing", menu: picks([[0.85, "Tight"], [1, "Single"], [1.25, "1¼"], [1.5, "1½"], [2, "Double"]], o?.gap, (v) => setWords("gap", v)) },
        it("Bullets", () => flip("bullets"), null, { check: !!o?.bullets }), it("Set In", () => inOut(1)), it("Bring Back", () => inOut(-1)), it("Shrink Text to Fit", () => setWords("fit", !o?.fit), null, { check: !!o?.fit }), "-",
        it("Fill Colour…", () => fillColor()), it("Line Colour…", () => fillColor("line")),
        { label: "Line Width", menu: picks([0, 1, 2, 4, 6, 10, 16].map((n) => [n, n ? `${n}` : "None"]), l?.lw, (v) => l && change(() => chosen().filter((q) => q.shape || (q.k === "line" && v)).forEach((q) => (q.lw = v)))) },
        { label: "Arrowheads", disabled: l?.k !== "line", menu: picks([[0, "None"], [1, "At the End"], [2, "At the Start"], [3, "At Both"]], l?.arrow, (v) => change(() => chosen().filter((q) => q.k === "line").forEach((q) => (q.arrow = v)))) },
        { label: "Shadow", check: !!l?.shadow, disabled: !l?.shape, command: () => change(() => chosen().filter((q) => q.shape).forEach((q) => (q.shadow = !l.shadow))) }, "-", { label: "Arrange", menu: arrangeMenu }];
    }],
    ["Show", () => [it("From the Beginning", () => present(0), "F5"), it("From This Slide", () => present(at), "Shift+F5"), "-",
      { label: "Transition", menu: [...picks(TRANSITIONS, slide().trans, (v) => change(() => (slide().trans = v))), "-", it("The Same for Every Slide", () => change(() => deck.slides.forEach((s) => (s.trans = slide().trans))))] },
      { label: "Build", menu: buildMenu }, it("Timing…", timing), "-",
      { label: "One Slide", radio: shown, value: "one", command: () => setSorter(false) }, { label: "Slide Sorter", radio: shown, value: "sorter", command: () => setSorter(true) },
      { label: "Speaker Notes", check: withNotes, command: () => {
        app.set({ notes: withNotes.value });
        notes.hidden = !withNotes.value;
      } }]],
    ["Help", [it("Slides Help", () => helpWindow(app, "Slides Help", HELP, win))]],
  ];
  const drop = (label, entries) => {
    const b = Button(label, () => {
      const r = b.getBoundingClientRect();
      popup(entries, r.left, r.bottom, { sticky: true });
    });
    return b;
  };
  const marks = { b: Button("B", () => flip("b"), { tip: "Bold", width: 28 }), i: Button("I", () => flip("i"), { tip: "Italic", width: 28 }), u: Button("U", () => flip("u"), { tip: "Underline", width: 28 }), bullets: Button("•", () => flip("bullets"), { tip: "Bullets", width: 28 }) };
  const small = (label, tip, fn) => Button(label, fn, { tip, width: 32 });
  const bar = h("div.slides-bar", Button("New", () => addSlide(newSlide(nextLayout(), deck.W)), { tip: "New slide" }), drop("Layout ▾", () => layoutMenu((id) => {
    endTyping();
    change(() => relayout(slide(), id, deck.W));
    select([]);
  }, slide().layout)), Button("Design…", chooseDesign), Button("Text", insertText, { tip: "A box of text" }), drop("Shape ▾", shapeMenu), Button("Picture…", () => insertPicture()),
  h("div.row.tight", marks.b, marks.i, marks.u, small("A−", "Smaller", () => sizeBy(-1)), small("A+", "Bigger", () => sizeBy(1))), h("div.row.tight", marks.bullets, small("⇤", "Bring the line back", () => inOut(-1)), small("⇥", "Set the line in", () => inOut(1))),
  Button("Colour…", textColor, { tip: "Colour of the words" }), Button("Fill…", () => fillColor()), Button("▶ Show", () => present(at), { tip: "Show it from this slide, on the whole screen" }));
  bar.addEventListener("mousedown", (e) => e.preventDefault()); // the words being typed keep the keyboard

  const status = h("div.status"), notes = h("textarea.field.slides-notes-field", { placeholder: "Notes for the speaker", rows: 3, hidden: !withNotes.value, onfocus: () => typing && endTyping(), oninput() {
    deck.checkpoint("notes " + slide().id);
    slide().notes = notes.value;
  } });
  const list = Scroller(strip), main = h("div.slides-main", list, h("div.slides-room", h("div.slides-stage", stage, typist), notes));
  list.classList.add("slides-list");
  const win = app.window({ title: "Slides", width: 1020, height: 660, minWidth: 300, minHeight: 280, menus }, bar, main, status);
  const doc = new Doc({ win, name: `Untitled ${++made}`, ext: ".slides", async save(p) {
    endTyping();
    await fs.write(p, JSON.stringify(deck.toJson()));
  } });
  win.onresize = () => soon(stage);
  app.onTheme(() => soon(stage));
  win.onkey = (e, field) => {
    if (field || e.metaKey || e.ctrlKey || isText(e.target)) return;
    const k = e.key, way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k], { shift } = mods(e);
    if (way && sel.length && !sorter) {
      const by = shift ? 20 : 2;
      change(() => chosen().forEach((o) => shiftTo(o, { ...o }, way[0] * by, way[1] * by)), "nudge " + sel);
    } else if (way) go(at + (way[0] || way[1]));
    else if (k === "PageDown" || k === "PageUp") go(at + (k === "PageDown" ? 1 : -1));
    else if (k === "Home" || k === "End") go(k === "Home" ? 0 : deck.slides.length - 1);
    else if (k === "Delete" || k === "Backspace") sel.length ? remove() : sorter ? removeSlide() : null;
    else if (k === "Escape") select([]);
    else if (k === "Tab" && slide().objs.length) {
      const { objs } = slide(), i = objs.findIndex((o) => o.id === sel[0]);
      select([objs[(i + (shift ? (i < 0 ? 0 : -1) : 1) + objs.length) % objs.length].id]);
    } else if (k === "Enter") sorter ? setSorter(false) : sel.length === 1 ? edit() : null;
    else if ([...k].length === 1 && !e.altKey && sel.length === 1 && find(sel[0])?.k === "text" && !sorter) {
      typeIn(find(sel[0]));
      typeOver(k);
    } else return;
    e.preventDefault();
  };
  use(deck);
  if (file) await load(file);
}
