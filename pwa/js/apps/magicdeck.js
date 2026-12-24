// MagicDeck: stacks of cards with buttons, fields, graphics and paint, scripted
// in JavaScript.  This file is the program around them: windows, menus, files, undo.
import * as config from "../config.js";
import * as fs from "../fs.js";
import { alert, askColor, askFont, askForm, askString, confirm, openFile, saveFile, saveFirst } from "../dialogs.js";
import { popup } from "../menus.js";
import { sound } from "../sound.js";
import { getTheme } from "../theme.js";
import { Var } from "../ui.js";
import { area } from "../windows.js";
import { IMAGES_EXT, copyText, helpWindow, loadImage, pasteText, toCanvas } from "./common.js";
import { Engine } from "./deck-engine.js";
import * as M from "./deck-model.js";
import { CardView } from "./deck-view.js";
import { ScriptEditor, cardSorter, debugWindow, findWindow, messageBox, playWav, soundManager, toolPalette } from "./deck-windows.js";

// Cards and backgrounds that were copied: shared by every MagicDeck window.
let cardClip = null;

const HELP = `MagicDeck stacks are cards you leaf through.  With the Browse tool (the hand) you use them; with the other tools you make them.

Drag a tool from the palette onto the card, or pick it and drag out a box.  With the Select tool, double-click an object for its Info, and press Script… there to say what it does.

SCRIPTS
Scripts are JavaScript.  Each function named after an event is run when that happens:

  function mouseUp() {
    Count.value += 1
    if (Count.value > 9) go("Home", {effect: "iris open"})
  }

Objects are known by their names.  A message goes to the object, then its card, the background and the stack; the first that has the function gets it, unless it calls passMessage().

Events: mouseUp mouseDown mouseDoubleClick mouseEnter mouseLeave mouseWithin mouseMove mouseDrag (x, y), openField closeField textChange, keyDown(key) (return false to refuse the key), openCard closeCard onNewCard onDeleteCard, openBackground closeBackground, openStack closeStack, idle.

COMMANDS
go("name"), go(3), nextCard() prevCard() firstCard() lastCard() back()
     each also takes {effect: "wipe left", speed: "slow"}
answer("Sure?", "No", "Yes")     the button pressed
ask("Your name?", "")            what was typed, or null
wait(1.5)                        seconds
after(2, fn)  every(1, fn)       run a function later; cancel(…) stops it
play("chime")  play("harpsichord", "c d e")  beep()  stopSound()
print(…)                         writes in the Message Box
newCard("name")  deleteCard()  addButton({name, left, top, …})  addField({…})
random(6)  random(1, 10)
send("message", object)  passMessage()
card, bg, stack, cards["Home"], me, target
g.anything                       kept while the stack is open
store.anything                   saved with the stack

There is no need to write "await": MagicDeck waits by itself.

OBJECTS
text value visible enabled hilite (or checked) left top right bottom width height back fore font size bold italic underline align fill outline lineWidth lines, and show() hide() click() move(dx, dy) moveTo(x, y) append(text) styleRange(start, end, {bold: true}) clear() focus() toFront() toBack() delete()

EFFECTS
${M.EFFECTS.slice(1).join(", ")}

DEBUGGING
Click a line number in a script (or press F9) to stop there.  Cmd+. stops every script.`;

class Deck {
  constructor(app) {
    Object.assign(this, { app, path: null, dirty: false, tool: "browse", editBg: false, sel: [], snapOn: true, showButtons: false, paintColor: "#000000", paintSize: 2, paintFill: false, paintSel: null, paintClip: null,
      history: [], future: [], clipboard: [], editors: new Map(), lastEditor: null, engine: null, errors: 0, idleOk: true, inError: false, breakErrors: false });
    const small = area().w < 700, top = small ? 4 : 24;
    this.toolVar = new Var("browse");
    this.win = app.window({ title: "MagicDeck", width: 640, height: 400, x: small ? 0 : 130, y: top, resizable: false, menus: this.menus() });
    this.view = new CardView(this);
    this.win.body.append(this.view.el);
    this.win.focusEl = this.win.el;
    this.win.el.tabIndex = -1;
    this.win.onkey = (e, typing) => typing || this.view.key(e);
    this.win.onclose = () => this.quit();
    this.palette = toolPalette(this, { x: 8, y: top });
    if (small) this.palette.win.hide();
    else this.win.moveTo(this.palette.win.x + this.palette.win.w + 8, top);
    this.messages = messageBox(this);
    this.sorter = cardSorter(this);
    this.finder = findWindow(this);
    this.debugger = debugWindow(this);
    this.soundWin = soundManager(this);
    app.every(200, () => this.#tick());
    app.onTheme(() => this.fit());
    const refit = () => this.engine && this.fit();
    addEventListener("resize", refit);
    app.onEnd(() => {
      removeEventListener("resize", refit);
      this.engine?.halt();
      this.stopSound();
    });
    this.win.activate();
  }
  // Every window of MagicDeck answers to the card window's shortcuts.
  child(opts, ...kids) {
    const w = this.app.window({ resizable: true, onclose: () => {
      w.hide();
      return false;
    }, ...opts, owner: this.win }, ...kids);
    w.onkey = (e, typing) => {
      if (w.first?.(e)) return;
      if ((e.metaKey || e.ctrlKey || e.altKey || /^F\d/.test(e.key) || !typing) && this.win.menubar.key(e)) return;
      w.keys?.(e, typing);
    };
    return w;
  }

  // ------------------------------------------------------------ the stack
  get stack() {
    return this.engine.stack;
  }
  get card() {
    return this.engine.card;
  }
  get scriptsOn() {
    return this.engine.enabled;
  }
  async load(stack, path, scripts) {
    if (this.engine) {
      this.view.endEdit(true);
      await this.#farewell();
      for (const ed of [...this.editors.values()]) ed.close();
    }
    this.stopSound();
    this.engine = new Engine(stack, this, scripts);
    this.engine.trace = this.breakErrors;
    if (this.breakErrors) this.engine.reset();
    Object.assign(this, { path, dirty: false, history: [], future: [], sel: [], editBg: false, errors: 0, idleOk: true });
    this.view.artist.scroll.clear();
    this.fit();
    this.setTool("browse");
    this.finder.forget();
    this.sorter.clear();
    this.cardsChanged();
    this.soundWin.redraw();
    await this.engine.post(() => this.engine.openStack());
    this.dirty = false; // whatever the opening scripts did isn't the person's edit
    this.title();
  }
  // Let the old stack's closeStack run, but not for ever.
  async #farewell() {
    const { engine } = this;
    if (engine.enabled && !engine.paused) await Promise.race([engine.post(() => engine.closeStack()), new Promise((done) => setTimeout(done, engine.wants(engine.stack, "closeStack") ? 3000 : 300))]);
    engine.halt();
  }
  fit() {
    const a = area(), bar = getTheme().menubar_height(), { w, h } = this.stack, { win } = this;
    const k = Math.min(1, (a.w - (win.w - win.cw)) / w, (a.h - (win.h - win.ch) - bar) / h);
    this.view.fit(w, h, Math.max(0.2, k));
    win.resize(Math.round(w * k), Math.round(h * k) + bar);
    this.view.paint();
  }
  title() {
    const { stack, card } = this;
    this.win.title = `${this.dirty ? "• " : ""}MagicDeck - ${this.path ? fs.base(this.path) : stack.name} (card ${stack.number(card)} of ${stack.cards.length})${this.editBg ? " - background" : ""}${this.scriptsOn ? "" : " - scripts off"}`;
  }
  markDirty() {
    if (this.dirty) return;
    this.dirty = true;
    this.title();
  }
  #tick() {
    if (!this.engine || this.tool !== "browse" || !this.idleOk || this.inError || this.engine.busy || this.engine.paused) return;
    const before = this.errors;
    this.engine.tell(this.card, "idle").then(() => this.errors !== before && (this.idleOk = false)); // a failing idle stops until edited
  }

  // ------------------------------------------------------------ what the engine asks for
  refresh() {
    this.view?.refresh();
  }
  changed() {
    if (this.app.ended) return;
    if (this.path) this.markDirty();
    this.title();
    this.cardsChanged();
  }
  async leaving() {
    const part = this.view.endEdit(true);
    if (part) await this.engine.send(part, "closeField");
  }
  cardChanged(old, effect) {
    this.view.hover = this.view.poly = this.paintSel = null;
    this.sel = this.sel.filter((p) => this.card.allParts().includes(p));
    this.idleOk = true;
    this.title();
    this.view.paint();
    this.cardsChanged();
    if (effect) this.view.play(old, effect);
  }
  answer(message, buttons) {
    return alert(message, { buttons, title: this.stack.name, ok: buttons.length - 1, cancel: -1, owner: this.win });
  }
  ask(prompt, initial) {
    return askString(prompt, { initial, title: this.stack.name, owner: this.win });
  }
  log(text) {
    this.messages.write(text);
  }
  focus(part) {
    if (part.kind === "field" && this.card.allParts().includes(part)) this.view.beginEdit(part);
  }
  async setIcon(part, from) {
    part.p.icon = from ? await this.#picture(await loadImage(from)) : "";
    this.view.paint();
  }
  playSound(name) {
    this.stopSound();
    const turn = (this.soundTurn = {});
    playWav(M.fromBase64(this.stack.sounds[name])).then((s) => (this.soundTurn === turn ? (this.playing = s) : s.stop()), () => sound("beep"));
  }
  stopSound() {
    this.soundTurn = null;
    this.playing?.stop();
    this.playing = null;
  }
  async scriptError(owner, message, line, shown = false) {
    this.errors++;
    const where = this.engine.label(owner);
    this.messages.write(`[${where}${line ? `, line ${line}` : ""}] ${message}`);
    if (this.inError || shown || this.app.ended) return;
    this.inError = true;
    const a = await alert(`In the script of ${where}${line ? `, line ${line}` : ""}:\n\n${message}`, { title: "Script Error", icon: "caution", buttons: ["OK", "Edit Script"], ok: 1, cancel: 0, owner: this.win });
    this.inError = false;
    if (a === "Edit Script") this.openScript(owner, line);
  }
  oops(e) {
    console.error(e);
    alert(e.message, { icon: "caution", title: "MagicDeck", owner: this.win });
  }
  debugStop(info) {
    this.debugger.stop(info);
  }
  debugGo() {
    for (const ed of this.editors.values()) ed.edit.current = null;
    this.debugger.go();
  }
  // Show where a stopped program is.
  showLine(owner, line) {
    for (const ed of this.editors.values()) ed.edit.current = null;
    this.openScript(owner, line);
    this.editors.get(owner.id).edit.current = line;
  }

  // ------------------------------------------------------------ tools and selection
  setTool(tool) {
    const { view } = this;
    view.poly = view.drag = view.pressed = null;
    view.endEdit();
    this.tool = this.toolVar.value = tool;
    if (tool === "browse") this.sel = [];
    if (tool !== "p_select") this.paintSel = null;
    view.stage.style.cursor = tool === "browse" || tool === "select" ? "" : "crosshair";
    this.palette.sync();
    view.paint();
  }
  select(parts) {
    this.sel = [...parts];
    this.view.paint();
  }
  selectAll() {
    const { edit } = this.view;
    if (edit) return edit.ed.select(0, edit.ed.text.length);
    if (this.tool === "p_select") {
      this.paintSel = [0, 0, this.stack.w, this.stack.h];
      return this.view.paint();
    }
    if (this.tool !== "select") this.setTool("select");
    return this.select(this.view.editable());
  }
  toggleBackground() {
    this.view.endEdit();
    this.editBg = !this.editBg;
    this.sel = [];
    this.paintSel = null;
    if (this.editBg && this.tool === "browse") this.setTool("select");
    this.title();
    this.view.paint();
  }

  // ------------------------------------------------------------ paint, text, layout
  get paintRgba() {
    return M.parseColour(this.paintColor);
  }
  get paintOwner() {
    return this.editBg ? this.card.bg : this.card;
  }
  paintLayer(create = false) {
    return this.stack.layer(this.paintOwner, create);
  }
  clearPaint() {
    const owner = this.paintOwner;
    if (!owner.paint || owner.paint.empty) return;
    this.checkpoint();
    owner.paint = this.paintSel = null;
    this.view.paint();
    this.cardsChanged();
  }
  // The Text menu: the selected text of a field, or the text of the selected objects.
  async textStyle(how, value) {
    const { edit } = this.view, targets = edit ? [edit.part] : this.sel.filter((p) => ["button", "field", "text"].includes(p.kind));
    if (!targets.length) return;
    const some = edit && edit.ed.sel[0] !== edit.ed.sel[1], cur = M.styleOf(targets[0].p, some ? M.styleAt(edit.ed.runs, edit.ed.sel[0]) : {});
    let change;
    if (["bold", "italic", "underline"].includes(how)) change = { [how]: !cur[how] };
    else if (how === "size") change = { size: value };
    else if (how === "bigger" || how === "smaller") change = { size: Math.max(6, cur.size + (how === "bigger" ? 2 : -2)) };
    else if (how === "color") {
      const c = await askColor(M.isColour(cur.fore) ? cur.fore : "#000000");
      if (!c) return;
      change = { fore: c };
    } else if (how === "font") {
      const f = await askFont({ ...cur, family: cur.font || getTheme().font("ui").families[0] });
      if (!f) return;
      change = { font: f.family, size: f.size, bold: f.bold, italic: f.italic };
    } else change = Object.fromEntries(M.STYLE_KEYS.map((k) => [k, null]));
    this.checkpoint();
    if (some) return edit.ed.style(change);
    for (const p of targets) {
      const plain = { ...M.defaultProps(p.kind), size: 12 };
      for (const [k, v] of Object.entries(change)) p.p[k] = v ?? plain[k];
      if (how === "plain" && p.kind === "field") this.card.set(p, "runs", []);
    }
    if (edit) { // open it again to show the field's new style
      this.view.endEdit(true);
      this.view.beginEdit(edit.part);
    }
    this.view.paint();
  }
  textAlign(how) {
    const { edit } = this.view, targets = edit ? [edit.part] : this.sel.filter((p) => p.kind === "field" || p.kind === "text");
    if (!targets.length) return;
    this.checkpoint();
    for (const p of targets) p.p.align = how;
    if (edit) edit.ed.el.style.textAlign = how;
    this.view.paint();
  }
  layout(how) {
    if (this.sel.length < (how.startsWith("space") ? 3 : how.startsWith("card") ? 1 : 2)) return;
    this.checkpoint();
    M.alignParts(this.sel, how, this.sel.at(-1), [this.stack.w, this.stack.h]);
    this.view.paint();
  }

  // ------------------------------------------------------------ undo
  #state() {
    return [this.stack.toDict(true), this.stack.cards.indexOf(this.card)];
  }
  checkpoint() {
    this.history.push(this.#state());
    if (this.history.length > 40) this.history.shift();
    this.future = [];
    this.markDirty();
  }
  #travel(from, to) {
    if (!from.length || this.engine.paused) return;
    to.push(this.#state());
    const [dict, index] = from.pop();
    this.view.endEdit(true);
    this.engine.rebind(M.Stack.fromDict(dict), index);
    this.sel = [];
    this.paintSel = null;
    this.dirty = true;
    this.fit();
    this.title();
    this.cardsChanged();
    this.soundWin.redraw();
  }
  undo() {
    this.view.edit ? this.view.edit.ed.undo() : this.#travel(this.history, this.future);
  }
  redo() {
    this.view.edit ? this.view.edit.ed.redo() : this.#travel(this.future, this.history);
  }

  // ------------------------------------------------------------ making objects
  addPart(kind, x, y, w, h, props = {}) {
    this.checkpoint();
    const part = this.stack.makePart(kind, this.card, x, y, w, h, { background: this.editBg, ...props });
    this.setTool("select");
    this.select([part]);
    this.cardsChanged();
    return part;
  }
  // A picture as a PNG in base64, no larger than the card.
  #picture(im) {
    const w = im.naturalWidth || 300, h = im.naturalHeight || 300, k = Math.min(1, this.stack.w / w, this.stack.h / h);
    return toCanvas(im, w * k, h * k).toDataURL("image/png").split(",")[1];
  }
  async pickImage(title = "Choose a Picture") {
    const path = await openFile({ title, exts: IMAGES_EXT, dir: "/Pictures" });
    if (!path) return null;
    try {
      return this.#picture(await loadImage(path));
    } catch (e) {
      await alert(`Can't use that picture.\n\n${e.message}`, { icon: "caution" });
      return null;
    }
  }
  // What a new text or picture needs to know first; null to give up.
  async #first(kind) {
    if (kind === "text") {
      const text = await askString("Text:", { title: "Text", initial: "Text" });
      return text ? { text } : null;
    }
    if (kind !== "image") return {};
    const data = await this.pickImage();
    return data ? { data } : null;
  }
  async #size(kind, { data }) {
    if (kind !== "image") return M.DEFAULT_SIZE[kind];
    const im = await loadImage(M.pictureUrl(data));
    return [im.naturalWidth, im.naturalHeight];
  }
  // A box was dragged out with one of the tools.
  async finishCreate({ tool, x0, y0, x1, y1 }) {
    let w = Math.abs(x1 - x0), h = Math.abs(y1 - y0);
    const click = w < 6 && h < 6, props = await this.#first(tool);
    if (!props) return this.view.paint();
    if (click) [w, h] = await this.#size(tool, props);
    else if (tool === "line") props.pts = M.normalise([[x0, y0], [x1, y1]])[4];
    return this.addPart(tool, Math.min(x0, x1), Math.min(y0, y1), Math.max(1, w), Math.max(1, h), props);
  }
  // A ready-made object, centred on a point (the middle of the card).
  async createDefault(tool, cx = this.stack.w / 2, cy = this.stack.h / 2) {
    const props = await this.#first(tool);
    if (!props) return;
    const [w, h] = await this.#size(tool, props), put = (c, size, all) => Math.max(0, Math.min(all - size, this.view.snap(c - size / 2)));
    this.addPart(tool, put(cx, w, this.stack.w), put(cy, h, this.stack.h), w, h, props);
  }
  dropTool(tool, x, y) {
    const r = this.view.stage.getBoundingClientRect(), k = this.view.k;
    if (x >= r.left && x < r.right && y >= r.top && y < r.bottom) this.createDefault(tool, (x - r.left) / k, (y - r.top) / k);
    else this.setTool("select");
  }

  // ------------------------------------------------------------ editing objects
  deleteSelection() {
    const { edit } = this.view;
    if (edit) return edit.ed.type("");
    if (this.tool === "p_select") {
      if (!this.paintSel || !this.paintLayer()) return undefined;
      this.checkpoint();
      this.paintLayer().clearRect(...this.paintSel);
    } else {
      if (!this.sel.length) return undefined;
      this.checkpoint();
      for (const p of this.sel) this.stack.removePart(p);
      this.sel = [];
    }
    this.view.paint();
    return this.cardsChanged();
  }
  nudge(dx, dy) {
    this.checkpoint();
    for (const p of this.sel) [p.x, p.y] = [p.x + dx, p.y + dy];
    this.view.paint();
  }
  copy() {
    const { edit } = this.view;
    if (edit) return copyText(edit.ed.text.slice(...edit.ed.sel));
    if (this.tool === "p_select") {
      if (this.paintSel && this.paintLayer()) this.paintClip = this.paintLayer().crop(...this.paintSel);
    } else if (this.sel.length) this.clipboard = this.sel.map((p) => p.toDict());
    return undefined;
  }
  async cut() {
    await this.copy();
    this.deleteSelection();
  }
  async paste() {
    const { edit } = this.view;
    if (edit) return edit.ed.type((await pasteText()) || "");
    if (this.tool === "p_select") {
      if (!this.paintClip) return undefined;
      this.checkpoint();
      const [x, y] = this.paintSel ? [this.paintSel[0] + 16, this.paintSel[1] + 16] : [0, 0];
      this.paintLayer(true).paste(this.paintClip, x, y);
      this.paintSel = [x, y, this.paintClip.w, this.paintClip.h];
      return this.view.paint();
    }
    if (!this.clipboard.length) return undefined;
    this.checkpoint();
    const made = this.clipboard.map((dd) => {
      const p = M.Part.fromDict(dd);
      p.id = this.stack.newId();
      if (this.card.allParts().some((q) => q.name === p.name)) p.name = this.stack.uniqueName(p.kind, this.card);
      [p.x, p.y] = [p.x + 16, p.y + 16];
      this.view.editable().push(p);
      return p;
    });
    this.clipboard = made.map((p) => p.toDict()); // the next one steps further
    if (this.tool !== "select") this.setTool("select");
    return this.select(made);
  }
  async duplicate() {
    const saved = this.clipboard;
    if (this.view.edit || !this.sel.length) return;
    this.clipboard = this.sel.map((p) => p.toDict());
    await this.paste();
    this.clipboard = saved;
  }
  restack(front) {
    if (!this.sel.length) return;
    this.checkpoint();
    const list = this.view.editable();
    for (const p of front ? this.sel : this.sel.toReversed()) {
      if (!list.includes(p)) continue;
      list.splice(list.indexOf(p), 1);
      front ? list.push(p) : list.unshift(p);
    }
    this.view.paint();
  }

  // ------------------------------------------------------------ cards
  goTo(where, opts) {
    return this.engine.post(() => this.engine.go(where, opts));
  }
  async #arrive(cards) {
    await this.engine.go(cards[0]);
    for (const c of cards) await this.engine.send(c, "onNewCard");
    this.title();
    this.cardsChanged();
  }
  // Change the stack when the scripts have had their turn.
  #change(fn) {
    return this.engine.post(async () => {
      this.view.endEdit(true);
      this.checkpoint();
      await fn();
      this.title();
      this.cardsChanged();
    });
  }
  newCard() {
    return this.#change(() => this.#arrive([this.stack.newCard(this.card)]));
  }
  newBackground() {
    return this.#change(() => this.#arrive([this.stack.newCard(this.card, this.stack.newBackground(`Background ${this.stack.backgrounds.length + 1}`))]));
  }
  duplicateCards(cards = [this.card]) {
    return this.#change(async () => {
      for (const c of this.stack.cards.filter((x) => cards.includes(x))) {
        const [copy] = this.stack.importCards(this.stack.exportCards([c]), c);
        if (c.name) copy.name = c.name + " copy";
        await this.#arrive([copy]);
      }
    });
  }
  cardsChanged() {
    this.sorter?.redraw();
  }
  async deleteCard() {
    if (this.stack.cards.length < 2) return alert("A stack needs at least one card.", { icon: "caution" });
    return (await confirm("Delete this card?  You can undo it with Edit > Undo.", { title: "MagicDeck", yes: "Delete" })) && this.deleteCards([this.card]);
  }
  deleteCards(cards) {
    cards = cards.filter((c) => this.stack.cards.includes(c));
    if (!cards.length) return undefined;
    if (cards.length >= this.stack.cards.length) return alert("A stack needs at least one card.", { icon: "caution" });
    return this.#change(async () => {
      const all = this.stack.cards, i = all.indexOf(this.card);
      if (cards.includes(this.card)) await this.engine.go([...all.slice(i + 1), ...all.slice(0, i).reverse()].find((c) => !cards.includes(c)), { remember: false });
      for (const c of cards) await this.engine.removeCard(c);
      this.sorter.clear();
    });
  }
  moveCards(cards, index) {
    const before = this.stack.cards;
    this.stack.moveCards(cards, index);
    const now = this.stack.cards;
    if (now.every((c, i) => c === before[i])) return;
    this.stack.cards = before; // keep the old order for Undo
    this.checkpoint();
    this.stack.cards = now;
    this.title();
    this.cardsChanged();
  }
  clipOf(kind) {
    return cardClip?.clip === kind ? cardClip : null;
  }
  copyCard(cards = [this.card]) {
    cardClip = this.stack.exportCards(this.stack.cards.filter((c) => cards.includes(c)));
  }
  cutCard(cards = [this.card]) {
    this.copyCard(cards);
    return this.deleteCards(cards);
  }
  pasteCard(after = null) {
    const clip = this.clipOf("cards");
    return clip && this.#change(() => this.#arrive(this.stack.importCards(clip, after || this.card)));
  }
  copyBackground() {
    cardClip = this.stack.exportBackground(this.card.bg);
  }
  pasteBackground() {
    const clip = this.clipOf("background");
    return clip && this.#change(() => this.#arrive([this.stack.newCard(this.card, this.stack.importBackground(clip))]));
  }
  async goToDialog() {
    const where = (await askString("Go to card (a name or a number):", { title: "Go" }))?.trim();
    if (!where) return;
    if (!this.stack.findCard(where, this.card)) alert(`There is no card “${where}”.`, { title: "Go", icon: "caution" });
    else this.goTo(where);
  }

  // ------------------------------------------------------------ Info
  #refuse(message) {
    return alert(message, { title: "MagicDeck", icon: "caution" }).then(() => false);
  }
  async objectInfo(part = this.sel[0]) {
    if (!part) return this.cardInfo();
    const { card } = this, q = part.p, at = (k, label, kind, v = q[k]) => [label, k, v, kind];
    const font = [at("font", "Font", "font"), at("size", "Text size", "number"), at("bold", "Bold", "check"), at("italic", "Italic", "check"), at("underline", "Underline", "check")];
    const align = at("align", "Align", ["left", "center", "right"]), fore = at("fore", "Text colour", "color"), back = at("back", "Fill colour", "color");
    const line = [at("outline", "Line colour", "color"), at("width", "Line width", "number")], fill = at("fill", "Fill colour", "color"), text = (label, kind) => ["text", label, kind, card.get(part, "text")];
    const own = {
      button: () => [at(...text("Title")), at("style", "Style", M.BUTTON_STYLES), at("show_name", "Show title", "check"), at("enabled", "Enabled", "check"), at("hilite", "Highlighted / checked", "check", card.get(part, "hilite")), at("group", "Radio group"), ...font, at("icon_pos", "Icon position", ["left", "above", "only"]), fore, back],
      field: () => [at(...text("Text", "area")), at("style", "Style", M.FIELD_STYLES), at("locked", "Locked (can't be typed in)", "check"), ...font, align, fore, back],
      line: () => [...line, at("arrow", "Arrow head", [["", "none"], "first", "last", "both"], q.arrow || "")],
      poly: () => [fill, ...line, at("closed", "Closed", "check")],
      pencil: () => line,
      text: () => [at(...text("Text", "area")), ...font, align, fore],
      image: () => [at("stretch", "Stretch to fit", "check")],
    }[part.kind] || (() => [fill, ...line]);
    const rows = [["Name", "name", part.name], ...own(), ["Visible", "visible", part.visible, "check"], ...[["Left", "x"], ["Top", "y"], ["Width", "w"], ["Height", "h"]].map(([label, k]) => [label, "at_" + k, part[k], "number"])];
    const got = await askForm(`${M.KIND_TITLES[part.kind]} Info`, rows, {
      more: [...(part.clickable ? ["Script…"] : []), ...(part.kind === "image" ? ["Picture…"] : []), ...(part.kind === "button" ? [q.icon ? "Remove Icon" : "Icon…"] : [])],
      check: (v) => {
        if (!M.isName(v.name)) return this.#refuse(`“${v.name}” won't do as a name: use letters, digits and underscores, not starting with a digit, and nothing a script already uses.`);
        return card.allParts().some((p) => p !== part && p.name === v.name) ? this.#refuse(`Another object on this card is already called “${v.name}”.`) : true;
      },
    });
    if (!got) return undefined;
    this.checkpoint();
    const { pressed, name, visible, ...rest } = got;
    Object.assign(part, { name, visible });
    for (const [k, v] of Object.entries(rest)) {
      if (k.startsWith("at_")) part[k[3]] = k === "at_w" || k === "at_h" ? Math.max(1, Math.trunc(v)) : Math.trunc(v);
      else if (k === "hilite") this.engine.setHilite(card, part, v);
      else card.set(part, k, k === "size" ? Math.max(6, Math.trunc(v)) : v);
    }
    this.select(this.view.editable().includes(part) && this.tool !== "browse" ? [part] : []);
    this.cardsChanged();
    if (pressed === "Script…") this.openScript(part);
    else if (pressed === "Remove Icon") q.icon = "";
    else if (pressed !== "OK") {
      const data = await this.pickImage(pressed === "Icon…" ? "Choose an Icon" : undefined);
      if (data) q[pressed === "Icon…" ? "icon" : "data"] = data;
    }
    return this.view.paint();
  }
  async cardInfo() {
    const { card, stack } = this;
    const got = await askForm("Card Info", [["Name", "name", card.name], ["Background", "bg", card.bg.id, stack.backgrounds.map((b, i) => [b.id, `${i + 1}: ${b.name || "Background"}`])],
      ["Effect on arrival", "effect", card.effect, M.EFFECTS], ["Effect speed", "effect_speed", card.effect_speed, M.EFFECT_SPEEDS]], { more: ["Script…"] });
    if (!got) return;
    this.checkpoint();
    Object.assign(card, { name: got.name.trim(), effect: got.effect, effect_speed: got.effect_speed });
    if (got.bg !== card.bg.id) {
      stack.setBackground(card, stack.backgrounds.find((b) => b.id === got.bg));
      this.sel = [];
      this.paintSel = null;
    }
    this.#after(got, card);
  }
  async backgroundInfo() {
    const { bg } = this.card, used = this.stack.cards.filter((c) => c.bg === bg).length;
    const got = await askForm(`Background Info (used by ${used} card${used === 1 ? "" : "s"})`, [["Name", "name", bg.name], ["Colour", "color", bg.color, "color"]], { more: ["Script…"] });
    if (!got) return;
    this.checkpoint();
    Object.assign(bg, { name: got.name.trim(), color: got.color || "#ffffff" });
    this.#after(got, bg);
  }
  async stackInfo() {
    const { stack } = this;
    const got = await askForm("Stack Info", [["Name", "name", stack.name], ["Card width", "w", stack.w, "number"], ["Card height", "h", stack.h, "number"]], { more: ["Script…"],
      check: (v) => (v.w >= 160 && v.w <= 1600 && v.h >= 120 && v.h <= 1200 ? true : this.#refuse(`Cards can be 160 × 120 up to 1600 × 1200.  Classic sizes: ${M.CARD_SIZES.map(([, w, h]) => `${w} × ${h}`).join(", ")}.`)) });
    if (!got) return;
    this.checkpoint();
    Object.assign(stack, { name: got.name.trim() || "Untitled", w: Math.trunc(got.w), h: Math.trunc(got.h) });
    stack.fitPaint();
    this.fit();
    this.#after(got, stack);
  }
  #after({ pressed }, owner) {
    this.title();
    this.view.paint();
    this.cardsChanged();
    if (pressed === "Script…") this.openScript(owner);
  }

  // ------------------------------------------------------------ scripts
  openScript(owner, line = null) {
    let ed = this.editors.get(owner.id);
    if (!ed) {
      const n = this.editors.size * 20, a = area();
      ed = new ScriptEditor(this, owner, Math.max(4, Math.min(a.w - 620, this.win.x + 30 + n)), Math.min(a.h / 3, this.win.y + 50 + n));
      this.editors.set(owner.id, ed);
    }
    ed.win.activate();
    if (line) ed.edit.goto(line);
    return ed;
  }
  scriptChanged() {
    this.idleOk = true;
    this.markDirty();
  }
  reloadEditors() {
    for (const ed of this.editors.values()) if (ed.owner) ed.edit.value = ed.owner.script;
  }
  toggleBreakpoint() {
    const ed = [...this.editors.values()].includes(this.lastEditor) ? this.lastEditor : [...this.editors.values()][0];
    if (!ed) alert("Open a script (Cmd+E) and click a line number, or press F9 in it, to set a breakpoint.", { title: "MagicDeck" });
    else ed.edit.toggleBreak();
  }
  clearBreakpoints() {
    this.engine.breaks.clear();
    for (const ed of this.editors.values()) ed.edit.breaks = [];
  }
  pauseNext() {
    if (!this.scriptsOn) return alert("Scripts are switched off for this stack (View > Scripts Enabled).", { title: "MagicDeck" });
    this.setTool("browse"); // now click something that has a script
    return this.engine.rt.breakIn();
  }
  breakOnErrors() {
    this.breakErrors = this.engine.trace = !this.breakErrors;
    this.engine.halt();
  }
  async toggleScripts() {
    if (this.scriptsOn) {
      this.engine.halt();
      this.engine.enabled = false;
    } else if (await confirm("Run this stack's scripts?  They can read and change the files on this desktop.", { title: "MagicDeck", yes: "Run Scripts" })) this.engine.enabled = true;
    this.title();
  }
  contextMenu(e, part) {
    const it = (label, command, disabled = false) => ({ label, command, disabled });
    popup(part ? [it("Info…", () => this.objectInfo(part)), ...(part.clickable ? [it("Script…", () => this.openScript(part))] : []), "-", it("Cut", () => this.cut()), it("Copy", () => this.copy()), it("Duplicate", () => this.duplicate()), it("Delete", () => this.deleteSelection()), "-",
      it("Bring to Front", () => this.restack(true)), it("Send to Back", () => this.restack(false))]
      : [it("Paste", () => this.paste(), !this.clipboard.length), it("Card Info…", () => this.cardInfo()), it("Card Script…", () => this.openScript(this.card))], e);
  }

  // ------------------------------------------------------------ files
  get name() {
    return this.path ? fs.base(this.path) : this.stack.name;
  }
  async okToLeave() {
    return !this.dirty || saveFirst(this.name, () => this.save());
  }
  async newStack() {
    if (await this.okToLeave()) await this.load(new M.Stack(), null, true);
  }
  trust(digest) {
    const known = config.get("magicdeck_trusted", []);
    if (digest && !known.includes(digest)) config.set({ magicdeck_trusted: [...known, digest].slice(-200) });
  }
  // Should this stack's scripts run?  null: don't open it at all.
  async askScripts(stack) {
    const digest = await stack.digest();
    if (digest === "" || config.get("magicdeck_trusted", []).includes(digest)) return true;
    const a = await alert(`“${stack.name}” contains scripts.\n\nScripts are programs: they can read and change the files on this desktop, and use the network.  Only run them if you trust where this stack came from.`,
      { title: "MagicDeck", icon: "caution", buttons: ["Cancel", "Browse Without Scripts", "Run Scripts"], ok: 1, cancel: 0 });
    if (a === "Run Scripts") this.trust(digest);
    return a === "Run Scripts" ? true : a === "Browse Without Scripts" ? false : null;
  }
  async open(path = null) {
    if (this.engine && !(await this.okToLeave())) return false;
    path ||= await openFile({ title: "Open Stack", exts: [".deck"] });
    if (!path) return false;
    try {
      const stack = await M.Stack.parse(await fs.text(path)), { python } = stack;
      const notes = python ? (await import("./from-python.js")).translateStack(stack) : [];
      const scripts = await this.askScripts(stack);
      if (scripts === null) return false;
      // a translated stack is a new one, so that saving can't replace the Python one
      await this.load(stack, python ? null : path, scripts);
      if (python) {
        this.markDirty();
        for (const n of notes) this.messages.write(n);
        await alert(`This stack's scripts were in Python.  They have been translated to JavaScript${notes.length ? `, but ${notes.length === 1 ? "one place needs" : `${notes.length} places need`} looking at: the list is in the Message Box` : ""}.\n\nThe original file is not changed; saving makes a new one.`, { title: "MagicDeck" });
        if (notes.length) this.messages.show();
      }
      return true;
    } catch (e) {
      await alert(`Can't open that stack.\n\n${e.message}`, { title: "MagicDeck", icon: "caution" });
      return false;
    }
  }
  save() {
    return this.path ? this.#write(this.path) : this.saveAs();
  }
  async saveAs() {
    const path = await saveFile({ title: "Save Stack", initial: this.path || this.stack.name + ".deck", exts: [".deck"] });
    return path ? this.#write(path) : false;
  }
  async #write(path) {
    this.view.endEdit();
    try {
      await fs.write(path, JSON.stringify(this.stack.toDict(), null, 1));
    } catch (e) {
      await alert(`Can't save the stack.\n\n${e.message}`, { title: "MagicDeck", icon: "caution" });
      return false;
    }
    this.path = path;
    this.dirty = false;
    if (this.scriptsOn) this.trust(await this.stack.digest());
    this.title();
    return true;
  }
  async quit() {
    if (this.engine.paused) this.engine.rt.abandon();
    if (!(await this.okToLeave())) return false;
    await this.#farewell();
    return true;
  }

  // ------------------------------------------------------------ menus
  menus() {
    const it = (label, command, accel, more = {}) => ({ label, command, accel, ...more }), native = { native: true };
    const go = (where) => () => this.goTo(where), style = (label, how, accel) => it(label, () => this.textStyle(how), accel);
    return [
      ["File", () => [it("New Stack", () => this.newStack(), "Cmd+Shift+N"), it("Open Stack…", () => this.open(), "Cmd+O"), "-", it("Save", () => this.save(), "Cmd+S"), it("Save As…", () => this.saveAs(), "Cmd+Shift+S"),
        it("Download a Copy", () => fs.download(`${this.stack.name}.deck`, JSON.stringify(this.stack.toDict(), null, 1))), "-", it("Stack Info…", () => this.stackInfo()), it("Sounds…", () => this.soundWin.show()), "-", it("Quit", () => this.win.close(), "Cmd+Q")]],
      ["Edit", () => [it("Undo", () => this.undo(), "Cmd+Z", { ...native, disabled: !this.view.edit && !this.history.length }), it("Redo", () => this.redo(), "Cmd+Shift+Z", { ...native, disabled: !this.view.edit && !this.future.length }), "-",
        it("Cut", () => this.cut(), "Cmd+X", native), it("Copy", () => this.copy(), "Cmd+C", native), it("Paste", () => this.paste(), "Cmd+V", native), it("Clear", () => this.deleteSelection()), it("Duplicate", () => this.duplicate(), "Cmd+D"), it("Select All", () => this.selectAll(), "Cmd+A", native), "-",
        it("Find…", () => this.finder.show(), "Cmd+F"), it("Find Again", () => this.finder.again(), "Cmd+Shift+G"), "-", it("New Card", () => this.newCard(), "Cmd+N"), it("Duplicate Card", () => this.duplicateCards()), it("Delete Card", () => this.deleteCard()), "-",
        it("Cut Card", () => this.cutCard()), it("Copy Card", () => this.copyCard()), it("Paste Card", () => this.pasteCard(), "", { disabled: !this.clipOf("cards") }), it("Copy Background", () => this.copyBackground()), it("Paste Background", () => this.pasteBackground(), "", { disabled: !this.clipOf("background") })]],
      ["Go", () => [it("Back", () => this.engine.post(() => this.engine.back()), "Cmd+Left", native), "-", it("First", go("first"), "Cmd+1"), it("Previous", go("prev"), "Cmd+2"), it("Next", go("next"), "Cmd+3"), it("Last", go("last"), "Cmd+4"), "-", it("Go to Card…", () => this.goToDialog(), "Cmd+G")]],
      ["Tools", () => [...M.OBJECT_TOOLS, "-", ...M.PAINT_TOOLS].map((t) => (t === "-" ? t : { label: M.TOOL_TITLES[t], radio: this.toolVar, value: t, command: () => this.setTool(t) }))],
      ["Objects", () => [it("Object Info…", () => this.objectInfo(), "Cmd+I"), it("Edit Script…", () => this.openScript(this.sel[0] || this.card), "Cmd+E"), "-", it("Card Info…", () => this.cardInfo()), it("Background Info…", () => this.backgroundInfo()), "-",
        it("New Button", () => this.createDefault("button")), it("New Field", () => this.createDefault("field")), it("New Background", () => this.newBackground()), "-", it("Bring to Front", () => this.restack(true)), it("Send to Back", () => this.restack(false)), "-",
        it("Clear Paint Layer", () => this.clearPaint()), "-", it("Edit Background", () => this.toggleBackground(), "Cmd+B", { check: this.editBg })]],
      ["Debug", () => [it("Stop Scripts", () => this.engine.halt(), "Cmd+."), it("Pause at Next Script", () => this.pauseNext()), it("Break on Errors", () => this.breakOnErrors(), "", { check: this.breakErrors }), "-",
        ...[["Continue", "run", "F5"], ["Step Into", "into", "F11"], ["Step Over", "over", "F10"], ["Step Out", "out", "Shift+F11"]].map(([label, how, accel]) => it(label, () => this.debugger.act(how), accel, { disabled: !this.engine?.paused })), "-",
        it("Toggle Breakpoint", () => this.toggleBreakpoint(), "F9"), it("Clear All Breakpoints", () => this.clearBreakpoints())]],
      ["Text", () => [style("Font…", "font"), { label: "Size", menu: () => [9, 10, 12, 14, 18, 24, 36, 48].map((n) => it(String(n), () => this.textStyle("size", n))) }, style("Bigger", "bigger"), style("Smaller", "smaller"), style("Colour…", "color"), "-",
        style("Bold", "bold", "Cmd+Shift+B"), style("Italic", "italic", "Cmd+Shift+I"), style("Underline", "underline", "Cmd+Shift+U"), "-", ...["left", "center", "right"].map((a) => it(`Align ${{ left: "Left", center: "Centre", right: "Right" }[a]}`, () => this.textAlign(a))), "-", style("Plain Text", "plain")]],
      ["Layout", () => [["Align Left", "left"], ["Align Right", "right"], ["Align Top", "top"], ["Align Bottom", "bottom"], ["Align Horizontal Centres", "mid_x"], ["Align Vertical Centres", "mid_y"], "-", ["Make Same Width", "width"], ["Make Same Height", "height"], ["Make Same Size", "size"], "-",
        ["Centre Horizontally on Card", "card_x"], ["Centre Vertically on Card", "card_y"], "-", ["Space Evenly Across", "space_x"], ["Space Evenly Down", "space_y"]].map((x) => (x === "-" ? x : it(x[0], () => this.layout(x[1]))))],
      ["View", () => [it("Tools", () => this.palette.win.activate()), it("Card Sorter", () => this.sorter.show(), "Cmd+K"), it("Debugger", () => this.debugger.win.activate()), it("Message Box", () => this.messages.show(), "Cmd+M"), "-",
        it("Show Buttons", () => {
          this.showButtons = !this.showButtons;
          this.view.paint();
        }, "", { check: this.showButtons }), it("Snap to Grid", () => (this.snapOn = !this.snapOn), "", { check: this.snapOn }), it("Scripts Enabled", () => this.toggleScripts(), "", { check: !!this.engine?.enabled }), "-",
        it("MagicDeck Help", () => (this.helpWin && !this.helpWin.closed ? this.helpWin.activate() : (this.helpWin = helpWindow(this.app, "MagicDeck Help", HELP, this.win))))]],
    ];
  }
}

export default async function magicdeck(app, file) {
  app.aboutText = "A stack of cards you can script in JavaScript.\n\nDrag buttons, fields and graphics onto the cards, then double-click one to give it a script.";
  const deck = new Deck(app);
  app.deck = deck;
  await deck.load(file ? new M.Stack() : M.demoStack(), null, true);
  if (file) deck.open(file);
}
