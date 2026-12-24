// MagicDeck's other windows: tools, card sorter, scripts, messages, find, debugger, sounds.
import * as d from "../draw.js";
import * as fs from "../fs.js";
import { CodeEdit, replaceAll } from "../codeedit.js";
import { alert, askColor, askString, confirm, openFile } from "../dialogs.js";
import { Combo, popup } from "../menus.js";
import { checkSyntax, explain, functionsIn, show } from "../script.js";
import { audio, playSamples } from "../sound.js";
import { getTheme } from "../theme.js";
import { Button, Check, Field, Label, List, Stage, TextArea, Var, clamp, col, dpr, h, row, soon, spring } from "../ui.js";
import { area } from "../windows.js";
import * as M from "./deck-model.js";
import { cardFont } from "./deck-view.js";

const plural = (n, word, more = word + "s") => `${n} ${n === 1 ? word : more}`;

// ==========================================================================
// The Tools palette
// ==========================================================================
// A 24 x 20 picture of a tool.
function toolIcon(c, tool, x, y, ink, paper) {
  const shape = (pts, fill = paper) => c.create_polygon(...pts.map((v, i) => v + (i % 2 ? y : x)), { fill, outline: ink });
  const box = (a, b, p, q, fill = paper) => c.create_rectangle(x + a, y + b, x + p, y + q, { fill, outline: ink });
  const line = (pts, width = 1) => c.create_line(...pts.map((v, i) => v + (i % 2 ? y : x)), { fill: ink, width });
  const pencil = [4, 17, 5, 12, 16, 2, 20, 6, 9, 16];
  switch (tool) {
    case "browse": return shape([9, 1, 12, 1, 12, 8, 14, 8, 14, 9, 17, 9, 17, 10, 20, 10, 20, 16, 17, 19, 9, 19, 5, 12, 7, 12, 9, 14]);
    case "select": return shape([6, 1, 6, 17, 10, 13, 13, 19, 15, 18, 12, 12, 17, 12]);
    case "button": return d.round_box(c, x + 2, y + 4, x + 22, y + 16, 5, paper, ink), line([8, 10, 16, 10]);
    case "field": return box(2, 3, 22, 17), line([5, 8, 19, 8]), line([5, 12, 15, 12]);
    case "round": return d.round_box(c, x + 3, y + 4, x + 21, y + 16, 6, paper, ink);
    case "poly": return shape([12, 2, 21, 8, 17, 18, 7, 18, 3, 8]);
    case "text": return c.create_text(x + 12, y + 10, { text: "A", fill: ink, font: cardFont({ size: 17, bold: true }) });
    case "image": return box(2, 3, 22, 17), shape([3, 16, 9, 8, 13, 13, 16, 10, 21, 16], ink), c.create_oval(x + 15, y + 5, x + 19, y + 9, { fill: paper, outline: ink });
    case "p_pencil": return shape(pencil);
    case "p_brush": return shape([15, 2, 20, 7, 12, 14, 8, 10]), shape([8, 10, 12, 14, 8, 18, 3, 18, 4, 13], ink);
    case "p_eraser": return shape([3, 13, 11, 4, 21, 9, 13, 18]), shape([3, 13, 7, 15, 13, 18, 11, 12], ink);
    case "p_spray":
      box(4, 8, 12, 18);
      box(6, 4, 10, 8, ink);
      return [[15, 5], [18, 8], [16, 11], [20, 4], [19, 12], [14, 8]].forEach(([a, b]) => d.fill(c, x + a, y + b, x + a + 1, y + b + 1, ink));
    case "p_fill": return shape([4, 9, 11, 2, 18, 9, 11, 16]), shape([19, 11, 21, 15, 17, 15], ink), line([4, 9, 18, 9]);
    case "p_select": {
      const g = c.ctx;
      g.save();
      g.setLineDash([3, 2]);
      box(3, 3, 21, 17, "");
      return g.restore();
    }
    default: { // rect, oval, line; the paint ones have a pixel to say "bitmap"
      const kind = tool.replace("p_", "");
      if (kind === "line") line([4, 17, 20, 3], 2);
      else if (kind === "rect") box(3, 4, 21, 16);
      else c.create_oval(x + 3, y + 3, x + 21, y + 17, { fill: paper, outline: ink });
      return tool !== kind && d.fill(c, x + 19, y + 14, x + 22, y + 17, ink);
    }
  }
}

export function toolPalette(deck, pos) {
  const cols = area().h < 620 ? 4 : 2, CW = cols === 4 ? 34 : 42, CH = cols === 4 ? 28 : 31, slots = [];
  let y = 1;
  for (const group of [M.OBJECT_TOOLS, M.PAINT_TOOLS]) {
    group.forEach((tool, i) => slots.push([tool, 1 + (i % cols) * CW, y + Math.floor(i / cols) * CH]));
    y += Math.ceil(group.length / cols) * CH + 6;
  }
  const at = (x, yy) => slots.find(([, a, b]) => x >= a && x < a + CW && yy >= b && yy < b + CH)?.[0] || null;
  const droppable = (t) => t && t !== "browse" && t !== "select" && !M.isPaint(t);
  let held = null, ghost = null, start = null;
  const stage = Stage((c, w, ht) => {
    const t = getTheme().colors;
    d.fill(c, 0, 0, w, ht, t.window);
    for (const [tool, x, yy] of slots) {
      const on = tool === deck.tool;
      d.fill(c, x, yy, x + CW - 2, yy + CH - 2, on ? t.select : t.face);
      d.frame(c, x, yy, x + CW - 2, yy + CH - 2, t.border);
      toolIcon(c, tool, x + ((CW - 24) >> 1), yy + ((CH - 20) >> 1), on ? t.select_fg || t.window : t.fg, on ? t.select : t.field);
    }
  }, { width: cols * CW + 1, height: y - 4, down: (x, yy, e) => {
    held = at(x, yy);
    start = [e.clientX, e.clientY];
    if (held) deck.setTool(held);
  }, move: (_x, _y, e) => { // drag a tool off the palette and onto the card
    if (!droppable(held) || (!ghost && Math.hypot(e.clientX - start[0], e.clientY - start[1]) < 8)) return;
    if (!ghost) {
      const [w, ht] = M.DEFAULT_SIZE[held];
      ghost = h("div.deck-ghost", { style: { width: w + "px", height: ht + "px" } }, M.TOOL_TITLES[held]);
      document.body.append(ghost);
    }
    ghost.style.left = e.clientX + 6 + "px";
    ghost.style.top = e.clientY + 6 + "px";
  }, up: (_x, _y, e) => {
    if (ghost) deck.dropTool(held, e.clientX, e.clientY);
    ghost?.remove();
    ghost = held = null;
  }, dbl: (x, yy) => droppable(at(x, yy)) && deck.createDefault(at(x, yy)) });
  stage.title = "";
  stage.addEventListener("pointermove", (e) => (stage.title = M.TOOL_TITLES[at(...stage.at(e))] || ""));
  const well = h("button.swatch.well", { title: "Colour for painting", onclick: pick });
  async function pick() {
    const c = await askColor(deck.paintColor);
    if (c) deck.paintColor = c;
    sync();
  }
  const sizes = Combo(M.BRUSH_SIZES.map((n) => `${n} px`), M.BRUSH_SIZES.indexOf(deck.paintSize), (i) => (deck.paintSize = M.BRUSH_SIZES[i]));
  const fill = Check("Fill", deck.paintFill, (v) => (deck.paintFill = v));
  const win = deck.child({ title: "Tools", ...pos, resizable: false }, col(stage, (cols === 4 ? row : col)(row(well, sizes), fill)));
  win.body.firstChild.classList.add("deck-tools");
  const sync = () => {
    well.style.background = deck.paintColor;
    soon(stage);
  };
  sync();
  return { win, sync };
}

// ==========================================================================
// The card sorter
// ==========================================================================
export function cardSorter(deck) {
  const PAD = 14, TEXT = 18;
  let picked = [], drag = null, lay = null, pictures = new Map(), due = 0;
  const layout = (n, w) => {
    const k = Math.max(1, Math.round(deck.stack.w / 128)), tw = Math.ceil(deck.stack.w / k), th = Math.ceil(deck.stack.h / k), cw = tw + PAD, ch = th + PAD + TEXT, cols = Math.max(1, Math.floor((w - PAD) / cw));
    return { k, tw, th, cw, ch, cols, slots: Array.from({ length: n }, (_, i) => [PAD + (i % cols) * cw, PAD + Math.floor(i / cols) * ch]), height: PAD + Math.ceil(n / cols) * ch };
  };
  const at = (x, y) => deck.stack.cards[lay?.slots.findIndex(([a, b]) => x >= a && x < a + lay.tw && y >= b && y < b + lay.th + TEXT)] || null;
  const insertion = (x, y) => {
    const n = deck.stack.cards.length, line = clamp(Math.floor((y - PAD / 2) / lay.ch), 0, Math.ceil(n / lay.cols) - 1), from = line * lay.cols, count = Math.min(lay.cols, n - from);
    for (let i = 0; i < count; i++) if (x <= PAD + i * lay.cw + lay.tw / 2) return from + i;
    return from + count;
  };
  const stage = Stage((c, w, ht) => {
    const t = getTheme().colors, { cards } = deck.stack, font = getTheme().font("small");
    d.fill(c, 0, 0, w, ht, t.window);
    lay = layout(cards.length, w);
    cards.forEach((card, i) => {
      const [x, y] = lay.slots[i], on = picked.includes(card);
      if (on) d.fill(c, x - 4, y - 4, x + lay.tw + 4, y + lay.th + TEXT, t.select);
      if (!pictures.has(card)) pictures.set(card, deck.view.artist.picture(card, deck.stack.w, deck.stack.h, dpr() / lay.k));
      c.ctx.drawImage(pictures.get(card), x, y, lay.tw, lay.th);
      const thick = card === deck.card ? 3 : 1;
      d.frame(c, x - thick + 1, y - thick + 1, x + lay.tw + thick - 2, y + lay.th + thick - 2, t.fg, thick);
      d.text(c, x + lay.tw / 2, y + lay.th + 3, d.ellipsize(`${i + 1}${card.name ? "  " + card.name : ""}`, font, lay.tw), font, on ? t.select_fg || t.window : t.fg, "n");
    });
    if (drag?.moved) {
      const last = drag.index >= cards.length, [x, y] = lay.slots[last ? cards.length - 1 : drag.index], bx = last ? x + lay.tw + 5 : x - 7;
      d.fill(c, bx - 1, y - 2, bx + 1, y + lay.th + 2, t.accent || t.fg);
    }
  }, { down: (x, y, e) => {
    const card = at(x, y), more = e.shiftKey || e.metaKey || e.ctrlKey;
    if (!card) {
      if (!more) picked = [];
      soon(stage);
      return false;
    }
    if (more) picked = picked.includes(card) ? picked.filter((p) => p !== card) : [...picked, card];
    else if (!picked.includes(card)) picked = [card];
    drag = { card, more, x, y, moved: false };
    soon(stage);
    return true;
  }, move: (x, y) => {
    if (!drag || (!drag.moved && Math.hypot(x - drag.x, y - drag.y) < 6)) return;
    drag.moved = true;
    drag.index = insertion(x, y);
    soon(stage);
  }, up: () => {
    const dr = drag;
    drag = null;
    if (dr?.moved) deck.moveCards(picked, dr.index);
    else if (dr && !dr.more) {
      picked = [dr.card];
      deck.goTo(dr.card);
    }
    soon(stage);
  }, dbl: (x, y) => at(x, y) && win.hide(), menu: (x, y, e) => {
    const card = at(x, y);
    if (card && !picked.includes(card)) picked = [card];
    soon(stage);
    const cards = [...picked], it = (label, command, disabled = false) => ({ label, command, disabled });
    popup([...(card ? [it("Go to Card", () => deck.goTo(card)), it("Card Info…", async () => {
      await deck.goTo(card);
      deck.cardInfo();
    }), "-", it("Cut Card", () => deck.cutCard(cards)), it("Copy Card", () => deck.copyCard(cards))] : []),
    it("Paste Card", () => deck.pasteCard(card), !deck.clipOf("cards")),
    ...(card ? [it("Duplicate Card", () => deck.duplicateCards(cards)), "-", it("Delete Card", () => deck.deleteCards(cards), deck.stack.cards.length < 2)] : [])], e);
  } });
  stage.classList.remove("fill");
  const room = h("div.deck-sorter", stage), win = deck.child({ title: "Cards", width: 560, height: 380, x: 180, y: 60 }, room);
  const redraw = () => {
    due = 0;
    if (win.hidden || win.closed) return;
    pictures = new Map();
    const { cards } = deck.stack;
    picked = picked.filter((p) => cards.includes(p));
    win.title = `Cards - ${deck.stack.name} (${cards.length})`;
    stage.style.height = Math.max(room.clientHeight, layout(cards.length, room.clientWidth).height) + "px";
    soon(stage);
  };
  new ResizeObserver(redraw).observe(room);
  win.keys = (e, typing) => {
    if (typing || (e.key !== "Delete" && e.key !== "Backspace") || !picked.length) return;
    e.preventDefault();
    deck.deleteCards(picked);
  };
  win.hide();
  // redraw soon, but not at every little change
  return { win, redraw: () => (win.hidden ? 0 : (due ||= setTimeout(redraw, 60))), show: () => {
    win.activate();
    redraw();
  }, clear: () => (picked = []) };
}

// ==========================================================================
// Scripts
// ==========================================================================
export class ScriptEditor {
  constructor(deck, owner, x, y) {
    const { engine } = deck, kind = engine.kindOf(owner), names = M.HANDLERS[kind] || M.HANDLERS.button;
    this.deck = deck;
    this.id = owner.id;
    this.edit = CodeEdit(owner.script, { onbreak: () => this.keepBreaks(), onchange: () => (this.say(""), this.marks()) });
    this.edit.breaks = engine.breaks.get(owner.id) || [];
    this.menu = Combo(names, 0, (i) => {
      this.menu.index = i;
      this.addHandler(names[i]);
    });
    this.names = names;
    this.status = h("div.small.status-text");
    this.what = Field("", { size: 16, ariaLabel: "Find" });
    this.by = Field("", { size: 16, ariaLabel: "Replace with" });
    this.finder = h("div.row.wrap", { hidden: true }, Label("Find:"), this.what, Button("Next", () => this.findNext()), Label("Replace:"), this.by, Button("Replace", () => this.edit.replace(this.what.value, this.by.value)), Button("All", () => {
      const [code, n] = replaceAll(this.edit.value, this.what.value, this.by.value);
      if (n) {
        this.edit.text.select();
        this.edit.type(code);
      }
      this.say(`${n} replaced.`);
    }));
    for (const f of [this.what, this.by]) f.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      if (e.key === "Enter") this.findNext(f);
      else {
        this.finder.hidden = true;
        this.edit.text.focus();
      }
    });
    this.win = deck.child({ title: `Script of ${engine.label(owner)}`, width: Math.min(600, area().w - 12), height: Math.min(400, area().h - 60), x, y, onclose: () => this.cancel() },
      h("div.col.fill.pad", { style: "gap: 6px" }, row(Label("Add handler:"), this.menu, Button("Check", () => this.check(true)), Button("Find…", () => this.find())), this.finder, this.edit,
        row(this.status, spring(), Button("Cancel", () => this.win.close()), Button("Apply", () => this.apply()), Button("OK", () => this.apply() && this.close(), { isDefault: true }))));
    this.win.focusEl = this.edit.text;
    this.win.onactivate = () => (deck.lastEditor = this);
    this.win.keys = (e) => {
      const cmd = e.metaKey || e.ctrlKey;
      if (e.key === "Escape") this.win.close();
      else if (cmd && e.key === "Enter") this.apply();
      else return;
      e.preventDefault();
    };
    // its own Find, not the stack's
    this.win.first = (e) => {
      if (!(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey || !/^[fg]$/i.test(e.key)) return false;
      e.preventDefault();
      e.key.toLowerCase() === "f" ? this.find() : this.findNext();
      return true;
    };
    deck.lastEditor = this;
    this.marks();
    this.win.activate();
    this.edit.text.focus({ preventScroll: true });
  }
  get owner() {
    return this.deck.stack.findOwner(this.id);
  }
  say(s) {
    this.status.textContent = s;
  }
  marks() {
    const has = new Set(functionsIn(this.edit.value).map((f) => f.name)), i = this.menu.index;
    this.menu.items = this.names.map((n) => (has.has(n) ? "• " : "") + n);
    this.menu.index = i;
  }
  addHandler(name) {
    const { edit } = this, found = functionsIn(edit.value).find((f) => f.name === name);
    if (!found) {
      const v = edit.value.trimEnd();
      edit.text.focus({ preventScroll: true });
      edit.text.setSelectionRange(v.length, edit.value.length);
      edit.type(`${v ? "\n\n" : ""}function ${name}(${M.HANDLER_ARGS[name] || ""}) {\n  \n}\n`);
    }
    const line = found ? found.line : functionsIn(edit.value).find((f) => f.name === name).line + 1;
    edit.goto(line, edit.value.split("\n")[line - 1].length);
    this.marks();
  }
  check(tell = false) {
    const wrong = checkSyntax(this.edit.value);
    this.edit.wrong = wrong?.line || null;
    if (wrong) this.say(`Line ${wrong.line}: ${wrong.message}`);
    else if (tell) this.say("No syntax errors.");
    return !wrong;
  }
  apply() {
    const { owner, deck, edit } = this;
    if (!owner || !this.check()) return false;
    if (edit.value !== owner.script) {
      deck.checkpoint();
      owner.script = edit.value;
      deck.scriptChanged();
    }
    this.keepBreaks();
    this.say("Script saved.");
    return true;
  }
  async cancel() {
    if (this.owner && this.edit.value !== this.owner.script) {
      const a = await alert("Keep the changes to this script?", { icon: "caution", buttons: ["Don't Keep", "Cancel", "Keep"], ok: 2, cancel: 1 });
      if (a === "Cancel" || (a === "Keep" && !this.apply())) return false;
    }
    this.deck.editors.delete(this.id);
    return true;
  }
  close() {
    this.deck.editors.delete(this.id);
    this.win.destroy();
  }
  keepBreaks() {
    this.deck.engine.breaks.set(this.id, this.edit.breaks);
  }
  find() {
    this.finder.hidden = false;
    this.what.focus();
    this.what.select();
  }
  findNext(back = null) {
    if (!this.what.value) return this.find();
    if (!this.edit.find(this.what.value)) this.say(`“${this.what.value}” was not found.`);
    return back?.focus();
  }
}

// ==========================================================================
// The Message box: a line of JavaScript, and what print() writes
// ==========================================================================
export function messageBox(deck) {
  const said = TextArea("", { readOnly: true }), line = Field("", { ariaLabel: "Message", placeholder: "Type a line of JavaScript, such as  go(\"next\")" }), past = [];
  const win = deck.child({ title: "Message Box", width: Math.min(440, area().w - 12), height: 200, x: 200, y: Math.max(40, area().h - 260) }, h("div.col.fill.pad", { style: "gap: 5px" }, said, line));
  let at = 0;
  const write = (s) => {
    said.text.value = (said.text.value + s + "\n").slice(-60000);
    said.content.scrollTop = 1e9;
  };
  line.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      at = clamp(at + (e.key === "ArrowUp" ? -1 : 1), 0, past.length);
      line.value = past[at] || "";
      return e.preventDefault();
    }
    const s = line.value.trim();
    if (e.key !== "Enter" || !s) return undefined;
    e.preventDefault();
    at = past.push(s);
    line.value = "";
    write("> " + s);
    if (!deck.scriptsOn) return write("Scripts are off for this stack.");
    return deck.engine.post(async () => {
      try {
        const v = await deck.engine.snippet(s);
        if (v !== undefined) write(show(v, 1));
      } catch (err) {
        write(explain(err));
      }
    });
  });
  win.focusEl = line;
  win.hide();
  return { win, write, show: () => {
    win.activate();
    line.focus();
  } };
}

// ==========================================================================
// Find, in the whole stack
// ==========================================================================
export function findWindow(deck) {
  const what = Field("", { ariaLabel: "Find" }), by = Field("", { ariaLabel: "Replace with" }), said = h("div.status");
  const opt = Object.fromEntries(["exact", "whole", "regex", "text", "scripts", "names"].map((k) => [k, new Var(k === "text" || k === "scripts")]));
  let hits = [], at = -1;
  const list = List([], { onselect: (_h, i) => (at = i), onopen: (_h, i) => reveal(i), render: (x) => h("span.deck-hit", h("i", x.card ? `card ${deck.stack.number(x.card)}` : "stack"), h("i", x.where), x.snippet) });
  const matcher = () => {
    try {
      return M.makeMatcher(what.value, { exact: opt.exact.value, whole: opt.whole.value, regex: opt.regex.value });
    } catch (e) {
      said.textContent = e.message;
      return null;
    }
  };
  const findAll = () => {
    const m = matcher();
    hits = [];
    at = -1;
    if (m) {
      hits = M.searchStack(deck.stack, m, { text: opt.text.value, scripts: opt.scripts.value, names: opt.names.value });
      const cards = new Set(hits.map((x) => x.card).filter(Boolean)).size;
      said.textContent = `${plural(hits.length, "match", "matches")}${cards ? ` on ${plural(cards, "card")}` : ""}.`;
    }
    list.setItems(hits);
    return m;
  };
  const next = (step = 1) => {
    if (!hits.length) findAll();
    if (hits.length) reveal(at < 0 && step < 0 ? hits.length - 1 : (at + step + hits.length) % hits.length);
  };
  // Go to a match: its card (the object is ringed) or its script (at the line).
  async function reveal(i) {
    const x = hits[i];
    list.select((at = i), false);
    if (x.key === "script") return deck.openScript(x.owner, x.line);
    if (x.card !== deck.card) await deck.goTo(x.card, { remember: false });
    if (x.owner instanceof M.Part) deck.view.flash(x.owner);
    return undefined;
  }
  const replace = (some) => {
    const m = matcher();
    if (!m || !some.length) return;
    deck.checkpoint();
    const n = M.replaceHits(some, m, by.value, opt.regex.value), broken = new Set(some.filter((x) => x.key === "script" && checkSyntax(x.owner.script)).map((x) => x.owner)).size, keep = at;
    deck.scriptChanged();
    deck.reloadEditors();
    deck.cardsChanged();
    deck.view.paint();
    findAll();
    at = Math.min(keep, hits.length - 1);
    said.textContent = `Replaced ${n}.${broken ? `  ${plural(broken, "script")} can no longer be read.` : ""}`;
  };
  const one = () => {
    if (!hits[at]) said.textContent = "Pick a result to replace first (Find All).";
    else if (hits[at].key === "name") said.textContent = "Names aren't replaced here: rename the object (Info) instead.";
    else replace([hits[at]]);
  };
  const all = async () => {
    if (!findAll()) return;
    const some = hits.filter((x) => x.key !== "name");
    if (!some.length) said.textContent = "Nothing to replace.";
    else if (await confirm(`Replace ${plural(some.length, "match", "matches")}?  You can undo it with Edit > Undo.`, { title: "Find", yes: "Replace All" })) replace(some);
  };
  const win = deck.child({ title: "Find", width: Math.min(580, area().w - 12), height: Math.min(420, area().h - 60), x: Math.min(220, Math.max(4, area().w - 600)), y: 70 }, h("div.col.fill.pad", { style: "gap: 6px" },
    h("div.form.wide", Label("Find:"), what, Label("Replace with:"), by),
    h("div.row.wrap", Check("Match capitals", opt.exact), Check("Whole words", opt.whole), Check("Regular expression", opt.regex)),
    h("div.row.wrap", Label("Look in:"), Check("Text", opt.text), Check("Scripts", opt.scripts), Check("Names", opt.names)),
    h("div.row.wrap", Button("Find All", findAll, { isDefault: true }), Button("Next", () => next(1)), Button("Previous", () => next(-1)), spring(), Button("Replace", one), Button("Replace All", all)), list, said));
  what.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    findAll();
  });
  win.focusEl = what;
  win.hide();
  return { win, again: () => (what.value ? next(1) : show()), forget: () => {
    hits = [];
    list.setItems([]);
    said.textContent = "";
  }, show };
  function show() {
    win.activate();
    what.focus();
    what.select();
  }
}

// ==========================================================================
// The debugger: where a script stopped
// ==========================================================================
export function debugWindow(deck) {
  const where = h("div.small", { style: "white-space: pre-wrap" }), stack = List([], { onselect: (f) => deck.showLine(f.owner, f.line), render: (f) => `${f.name}  (${deck.engine.label(f.owner)}, line ${f.line})` });
  const vars = List([]), said = TextArea("", { readOnly: true }), line = Field("", { ariaLabel: "Immediate", placeholder: "An expression or a statement" });
  const act = (how) => {
    const { rt } = deck.engine;
    if (!rt.paused || (stopped?.error && !["run", "stop"].includes(how))) return;
    how === "stop" ? rt.abandon() : rt.resume(how);
  };
  const keys = [["Continue", "run"], ["Step Into", "into"], ["Step Over", "over"], ["Step Out", "out"], ["Stop", "stop"]].map(([label, how]) => Button(label, () => act(how)));
  const win = deck.child({ title: "Debugger", width: Math.min(470, area().w - 12), height: Math.min(470, area().h - 50), x: Math.max(4, area().w - 490), y: 40 }, h("div.col.fill.pad", { style: "gap: 4px" },
    where, h("div.row.wrap", keys), Label("Call stack"), stack, Label("Variables"), vars, Label("Immediate"), said, line));
  stack.style.flex = "1";
  vars.style.flex = "2";
  said.style.flex = "1";
  let stopped = null;
  const write = (s) => {
    said.text.value += s + "\n";
    said.content.scrollTop = 1e9;
  };
  const variables = async () => {
    const own = await deck.engine.scriptVariables(stopped.owner), say = ([k, v]) => `   ${k} = ${show(v, 1)}`;
    vars.setItems(["In this function:", ...(stopped.locals.length ? stopped.locals.map(say) : ["   (none)"]), "This script's variables:", ...(own.length ? own.map(say) : ["   (none)"])]);
  };
  line.addEventListener("keydown", async (e) => {
    const s = line.value.trim(), run = deck.engine.rt.paused?.run;
    if (e.key !== "Enter" || !s) return;
    e.preventDefault();
    line.value = "";
    write("> " + s);
    if (!run) return write("No script is stopped.");
    try {
      const v = await deck.engine.rt.evaluate(s, run);
      if (v !== undefined) write(show(v, 1));
    } catch (err) {
      write(explain(err));
    }
    return variables();
  });
  win.onclose = () => {
    act("run");
    win.hide();
    return false;
  };
  win.hide();
  return { win, act, stop(info) {
    stopped = info;
    const at = `${info.name} in the script of ${deck.engine.label(info.owner)}, line ${info.line}`;
    where.textContent = info.error ? `It went wrong: ${explain(info.error)}\n${at}.  The variables are as they were then.` : `Stopped: ${at}`;
    keys.forEach((b, i) => (b.disabled = !!info.error && i > 0 && i < 4));
    keys[0].text = info.error ? "Close" : "Continue";
    stack.setItems(info.stack);
    stack.select(0, false);
    variables();
    win.activate();
    deck.showLine(info.owner, info.line);
    win.activate();
  }, go() {
    stopped = null;
    where.textContent = "Running…";
    stack.setItems([]);
    vars.setItems([]);
  } };
}

// ==========================================================================
// Sounds
// ==========================================================================
// The file as a WAV that fits in a stack; other kinds of sound are converted.
async function asWav(raw) {
  try {
    if (M.wavInfo(raw).bytes <= M.SOUND_LIMIT) return raw;
  } catch {
    // some other kind of file: let the browser read it
  }
  let buf;
  try {
    buf = await audio().decodeAudioData(raw.slice().buffer);
  } catch {
    throw new Error("That is not a sound this browser can read.");
  }
  const rate = 22050, off = new OfflineAudioContext(1, Math.max(1, Math.ceil(buf.duration * rate)), rate), src = off.createBufferSource();
  src.buffer = buf;
  src.connect(off.destination);
  src.start();
  const wav = M.encodeWav((await off.startRendering()).getChannelData(0), rate);
  if (wav.length > M.SOUND_LIMIT) throw new Error(`That sound is too long: a stack keeps sounds of up to ${Math.floor((M.SOUND_LIMIT - 44) / 2 / rate)} seconds.`);
  return wav;
}
export async function playWav(raw) {
  return playSamples(await audio().decodeAudioData(raw.slice().buffer));
}

export function soundManager(deck) {
  const said = h("div.status"), list = List([], { onopen: () => play(), render: (n) => {
    const i = M.wavInfo(M.fromBase64(deck.stack.sounds[n]));
    return h("span.deck-hit", h("i", { style: "width: 11em" }, n), `${(i.ms / 1000).toFixed(1)} s, ${i.channels === 2 ? "stereo" : "mono"}, ${+(i.rate / 1000).toFixed(1)} kHz, ${Math.max(1, i.bytes >> 10)} KB`);
  } });
  const redraw = () => {
    const names = Object.keys(deck.stack.sounds).sort((a, b) => a.localeCompare(b)), keep = list.item;
    list.setItems(names);
    if (names.includes(keep)) list.select(names.indexOf(keep), false);
    said.textContent = names.length ? `${plural(names.length, "sound")}.  In a script: play("name")` : 'No sounds yet.  Import one, then use play("name") in a script.';
  };
  const need = () => {
    if (!list.item) said.textContent = "Pick a sound in the list first.";
    return list.item;
  };
  const play = () => need() && deck.playSound(list.item);
  const bring = async () => {
    const path = await openFile({ title: "Import Sound", exts: [".wav", ".mp3", ".m4a", ".ogg", ".flac", ".aac"], dir: "/Music" });
    if (!path) return;
    try {
      const wav = await asWav(await fs.bytes(path)), name = (await askString("Name for this sound:", { title: "Sounds", initial: deck.stack.uniqueSoundName(fs.stem(path)) }))?.trim();
      if (!name || (name in deck.stack.sounds && !(await confirm(`Replace the sound “${name}”?`, { title: "Sounds", yes: "Replace" })))) return;
      deck.checkpoint();
      deck.stack.addSound(name, wav);
      redraw();
    } catch (e) {
      alert(`Can't use that sound.\n\n${e.message}`, { icon: "caution" });
    }
  };
  const rename = async () => {
    const old = need(), name = old && (await askString(`New name for “${old}”:`, { title: "Sounds", initial: old }))?.trim();
    if (!name || name === old) return;
    if (name in deck.stack.sounds) return alert(`There is already a sound called “${name}”.`, { icon: "caution" });
    deck.checkpoint();
    deck.stack.sounds = Object.fromEntries(Object.entries(deck.stack.sounds).map(([k, v]) => [k === old ? name : k, v]));
    redraw();
  };
  const remove = async () => {
    const name = need();
    if (!name || !(await confirm(`Delete the sound “${name}”?  Scripts that play it will stop working.`, { title: "Sounds", yes: "Delete" }))) return;
    deck.checkpoint();
    delete deck.stack.sounds[name];
    redraw();
  };
  const win = deck.child({ title: "Sounds", width: Math.min(460, area().w - 12), height: 300, x: Math.min(240, area().w / 4), y: 90 }, h("div.col.fill.pad", { style: "gap: 6px" }, list, h("div.row.wrap", Button("Import…", bring), Button("Play", play), Button("Stop", () => deck.stopSound()), Button("Rename…", rename), Button("Delete", remove)), said));
  win.hide();
  return { win, redraw: () => win.hidden || redraw(), show: () => {
    win.activate();
    redraw();
  } };
}
