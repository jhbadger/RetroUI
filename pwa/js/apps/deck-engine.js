// Runs the scripts of a MagicDeck stack: delivers messages up the chain
// (object -> card -> background -> stack) and gives scripts their commands.
//
// Scripts may wait (answer, ask, wait...), so everything that can run one is
// asynchronous, and messages from the user stand in a queue: a script finishes
// before the next one starts.
import { Runtime, STANDARD, Stopped, checkSyntax, explain, functionsIn, show } from "../script.js";
import { SAMPLES, melody, sound } from "../sound.js";
import * as M from "./deck-model.js";

const MAX_DEPTH = 40;
// Commands that answer at once; anything else a script calls by name may wait.
const QUICK = new Set(["effect", "addButton", "addField", "beep", "print", "after", "every", "cancel", "play", "stopSound", "sounds", "passMessage", "random", "alert"]);
const GEOMETRY = { left: "x", top: "y", width: "w", height: "h" };
const PROPS = { showName: "show_name", iconPos: "icon_pos", lineWidth: "width", checked: "hilite" };
const QUIET = new Set(["then", "toJSON", "constructor", "asymmetricMatch", "nodeType", "$$typeof", "valueOf", "toString"]);

const target = Symbol("target");
const plain = (v) => (v && typeof v === "object" && v[target]) || null;

export class Engine {
  constructor(stack, host, enabled = true) {
    Object.assign(this, { stack, host, enabled, card: stack.cards[0], history: [], g: {}, timers: new Map(), depth: 0, waiting: 0, dirty: false, pendingEffect: null, breaks: new Map(), trace: false });
    this.tail = Promise.resolve();
    this.kept = JSON.stringify(stack.store);
    this.targets = [];
    this.passing = [];
    this.removing = new Set();
    this.serial = 0;
    this.found = new WeakMap(); // script text -> its functions, by owner
    this.cardRef = this.#card(null);
    this.bgRef = this.#background();
    this.stackRef = this.#stack();
    this.cardsRef = this.#cards();
    this.api = this.#commands();
    this.reset();
  }

  // Start afresh: every script will be read again.
  reset() {
    this.rt?.stop();
    this.scopes = new Map();
    this.refs = new WeakMap();
    this.targets = [];
    this.passing = [];
    this.depth = 0;
    this.rt = new Runtime({
      waits: { has: (name) => !QUICK.has(name) && !STANDARD.has(name) },
      methods: ["click", "go"],
      debug: true,
      trace: this.trace,
      breakpoints: { has: (line, id) => !!this.breaks.get(id)?.has(line) },
      onstop: (info) => this.host.debugStop(this.#describe(info)),
      ongo: () => this.host.debugGo(),
    });
  }
  // Give up whatever is running (the user asked to).
  halt() {
    for (const t of this.timers.values()) clearTimeout(t.handle);
    this.timers.clear();
    this.reset();
    this.tail = Promise.resolve();
    this.waiting = 0;
    this.touch();
    this.#flush();
  }
  // Use another stack (after Undo, say).
  rebind(stack, index = 0) {
    this.stack = stack;
    this.card = stack.cards[Math.max(0, Math.min(index, stack.cards.length - 1))];
    this.history = [];
    this.kept = undefined;
    this.reset();
  }
  touch() {
    this.dirty = true;
    this.host.refresh();
  }
  get store() {
    return this.stack.store;
  }
  get paused() {
    return this.rt.paused;
  }
  get busy() {
    return this.waiting > 0;
  }

  // Do something when the scripts already waiting have had their turn.
  post(fn) {
    const rt = this.rt;
    this.waiting++;
    const done = this.tail.then(() => (rt === this.rt ? fn() : undefined)).catch((e) => {
      if (!(e instanceof Stopped) && rt === this.rt) this.host.oops(e);
    }).finally(() => {
      if (rt !== this.rt) return;
      this.waiting--;
      this.#flush();
    });
    this.tail = done;
    return done;
  }
  // A message from the user.  Those that come in floods are left out while busy.
  tell(owner, message, ...args) {
    if (!this.enabled || !this.wants(owner, message)) return Promise.resolve(undefined);
    if (this.busy && ["mouseMove", "mouseWithin", "mouseDrag", "idle"].includes(message)) return Promise.resolve(undefined);
    return this.post(() => this.send(owner, message, ...args));
  }
  #flush() {
    const kept = JSON.stringify(this.stack.store);
    if (kept !== this.kept) {
      this.dirty = this.kept !== undefined || this.dirty;
      this.kept = kept;
    }
    if (!this.dirty) return;
    this.dirty = false;
    this.host.changed();
  }

  // ------------------------------------------------------------ owners
  chain(owner) {
    if (owner instanceof M.Part) return [owner, this.card, this.card.bg, this.stack];
    if (owner instanceof M.Card) return [owner, owner.bg, this.stack];
    return owner === this.stack ? [owner] : [owner, this.stack];
  }
  kindOf(owner) {
    return owner instanceof M.Part ? owner.kind : owner instanceof M.Card ? "card" : owner instanceof M.Background ? "background" : "stack";
  }
  label(owner) {
    return this.kindOf(owner) + (owner.name ? ` “${owner.name}”` : owner instanceof M.Card ? ` ${this.stack.number(owner)}` : "");
  }
  // The names of the functions in an owner's script, without running it.
  handlers(owner) {
    const held = this.found.get(owner);
    if (held?.code === owner.script) return held.names;
    const names = new Set(owner.script.trim() ? functionsIn(owner.script).map((f) => f.name) : []);
    this.found.set(owner, { code: owner.script, names });
    return names;
  }
  wants(owner, message) {
    return this.enabled && this.chain(owner).some((o) => this.handlers(o).has(message));
  }

  // ------------------------------------------------------------ names
  // What an owner's script finds under a name: {value}, or null.
  #look(owner, name) {
    if (name === "me") return { value: this.ref(owner) };
    if (name === "target") return { value: this.ref(this.targets.at(-1) || owner) };
    if (name in this.api) return { value: this.api[name] };
    if (name === "store") return { value: this.stack.store };
    for (const o of this.chain(owner).slice(1)) {
      if (this.handlers(o).has(name)) return { value: async (...args) => (await this.scope(o)).functions[name]?.(...args) };
    }
    const where = owner instanceof M.Card ? owner : this.card, part = where.find(name);
    return part ? { value: this.part(part, where === this.card ? null : where) } : null;
  }
  #vars(owner) {
    const own = {};
    return new Proxy(own, {
      has: (t, k) => typeof k === "string" && (k in t || !!this.#look(owner, k)),
      get: (t, k) => (k in t ? t[k] : typeof k === "string" ? this.#look(owner, k)?.value : undefined),
      set: (t, k, v) => {
        const found = !(k in t) && this.#look(owner, k);
        if (found && plain(found.value)) throw new Error(`“${k}” is an object: set one of its properties, such as ${k}.text.`);
        if (found && k in this.api) throw new Error(`“${k}” is a command, so it can't be a variable.`);
        t[k] = v;
        return true;
      },
    });
  }
  // An owner's script, read and ready: {functions, eval, globals, own}
  scope(owner) {
    const held = this.scopes.get(owner.id);
    if (held && held.code === owner.script) return held.ready;
    const entry = { code: owner.script };
    entry.ready = this.#load(owner);
    this.scopes.set(owner.id, entry);
    return entry.ready;
  }
  async #load(owner) {
    const own = this.#vars(owner), rt = this.rt;
    const none = { functions: {}, globals: {}, own, eval: () => Promise.reject(new Error("The script has a mistake in it.")) };
    const wrong = checkSyntax(owner.script);
    if (wrong) {
      await this.host.scriptError(owner, wrong.message, wrong.line);
      return none;
    }
    try {
      return { ...(await rt.load(owner.script, { vars: own, id: owner.id })), own };
    } catch (e) {
      if (e instanceof Stopped) throw e;
      await this.#report(owner, e);
      return none;
    }
  }

  // ------------------------------------------------------------ messages
  // Deliver a message to `owner` and up its chain.  Gives what the last
  // handler returned, or undefined.
  async send(owner, message, ...args) {
    if (!this.enabled || this.depth >= MAX_DEPTH) return undefined;
    let result;
    this.targets.push(owner);
    this.depth++;
    try {
      for (const o of this.chain(owner)) {
        if (!this.handlers(o).has(message)) continue;
        const fn = (await this.scope(o)).functions[message];
        if (!fn) continue;
        const pass = { on: false };
        this.passing.push(pass);
        try {
          result = await fn(...args);
        } catch (e) {
          if (e instanceof Stopped) throw e;
          await this.#report(o, e);
        } finally {
          this.passing.pop();
        }
        if (!pass.on) break;
      }
    } finally {
      this.depth--;
      this.targets.pop();
    }
    return result;
  }
  async #report(owner, e) {
    this.rt.locate(e);
    // a helper in another script may be the one that failed
    for (const [id, s] of this.scopes) {
      const got = e?.scriptTag && (await Promise.race([s.ready, null]));
      if (got?.tag === e?.scriptTag && got) owner = this.stack.findOwner(id) || owner;
    }
    const shown = this.rt.failed === e && e;
    await this.host.scriptError(owner, explain(e), e?.scriptLine ?? null, !!shown);
  }

  // Run a line typed in the Message box as if from the card's script.
  async snippet(text) {
    const s = await this.scope(this.card);
    this.depth++;
    try {
      return await s.eval(text);
    } finally {
      this.depth--;
    }
  }
  // For the debugger: which owner, and the variables of its script.
  #describe(info) {
    const owner = this.stack.findOwner(info.id) || this.stack;
    return { ...info, owner, stack: info.stack.map(([name, line, id]) => ({ name, line, owner: this.stack.findOwner(id) || this.stack })) };
  }
  async scriptVariables(owner) {
    const s = await this.scopes.get(owner.id)?.ready;
    if (!s) return [];
    const out = [];
    for (const [k, get] of Object.entries(s.globals || {})) {
      try {
        out.push([k, get()]);
      } catch {
        // not given a value yet
      }
    }
    return [...out, ...Object.entries(s.own)];
  }

  // ------------------------------------------------------------ going places
  setEffect(name, speed = "normal") {
    if (!M.EFFECTS.includes(name)) throw new Error(`The effect must be one of: ${M.EFFECTS.join(", ")}.`);
    if (!M.EFFECT_SPEEDS.includes(speed)) throw new Error(`The speed must be one of: ${M.EFFECT_SPEEDS.join(", ")}.`);
    this.pendingEffect = [name, speed]; // "none" is kept: it overrides a card's own
  }
  async go(where, { remember = true, effect = null, speed = "normal" } = {}) {
    if (effect) this.setEffect(effect, speed);
    const card = this.stack.findCard(where, this.card), old = this.card;
    let eff = this.pendingEffect;
    this.pendingEffect = null;
    if (!card) throw new Error(`There is no card ${typeof where === "string" ? `“${where}”` : show(where)}.`);
    if (card === old) return;
    if (!eff && card.effect !== "none") eff = [card.effect, card.effect_speed];
    if (eff?.[0] === "none") eff = null;
    await this.host.leaving();
    await this.send(old, "closeCard");
    if (old.bg !== card.bg) await this.send(old.bg, "closeBackground");
    if (remember) this.history = [...this.history, old].slice(-50);
    this.card = card;
    this.host.cardChanged(old, eff);
    if (old.bg !== card.bg) await this.send(card.bg, "openBackground");
    await this.send(card, "openCard");
  }
  async back({ effect = null, speed = "normal" } = {}) {
    if (effect) this.setEffect(effect, speed);
    while (this.history.length) {
      const c = this.history.pop();
      if (this.stack.cards.includes(c)) return this.go(c, { remember: false });
    }
    this.pendingEffect = null;
    return undefined;
  }
  async openStack() {
    await this.send(this.stack, "openStack");
    await this.send(this.card.bg, "openBackground");
    await this.send(this.card, "openCard");
  }
  async closeStack() {
    for (const t of this.timers.values()) clearTimeout(t.handle);
    this.timers.clear();
    await this.send(this.stack, "closeStack");
  }

  // ------------------------------------------------------------ changing the stack
  // Delete a card, after telling it.  Deleting the card being shown moves on first.
  async removeCard(card) {
    const last = () => {
      if (this.stack.cards.length <= 1) throw new Error("A stack needs at least one card.");
    };
    last();
    if (!this.removing.has(card)) { // a handler may delete its own card
      this.removing.add(card);
      try {
        await this.send(card, "onDeleteCard");
      } finally {
        this.removing.delete(card);
      }
    }
    if (!this.stack.cards.includes(card)) return;
    last();
    if (card === this.card) await this.go(card === this.stack.cards.at(-1) ? "prev" : "next");
    this.stack.deleteCard(card);
    this.history = this.history.filter((h) => h !== card);
    this.touch();
  }
  restack(part, front) {
    for (const o of [this.card, this.card.bg]) {
      if (!o.parts.includes(part)) continue;
      o.parts.splice(o.parts.indexOf(part), 1);
      front ? o.parts.push(part) : o.parts.unshift(part);
    }
    this.touch();
  }
  setHilite(card, part, on) {
    card.set(part, "hilite", on);
    if (!on || part.kind !== "button" || part.p.style !== "radio") return;
    const back = card.bg.parts.includes(part);
    for (const o of card.allParts()) {
      if (o !== part && o.kind === "button" && o.p.style === "radio" && (o.p.group || "") === (part.p.group || "") && card.bg.parts.includes(o) === back) card.set(o, "hilite", false);
    }
  }
  // What a click does: toggle a check box or radio button, then send mouseUp.
  async clickPart(card, part, x = 0, y = 0) {
    if (part.kind === "button") {
      if (!part.p.enabled) return;
      if (part.p.style === "checkbox") this.setHilite(card, part, !card.get(part, "hilite"));
      if (part.p.style === "radio") this.setHilite(card, part, true);
      this.touch();
    }
    await this.send(part, "mouseUp", x, y);
  }

  // ------------------------------------------------------------ what scripts hold
  ref(owner) {
    return owner instanceof M.Part ? this.part(owner) : owner instanceof M.Card ? this.#card(owner) : owner instanceof M.Background ? this.bgRef : this.stackRef;
  }
  #remember(owner, slot, make) {
    let held = this.refs.get(owner);
    if (!held) this.refs.set(owner, (held = new Map()));
    if (!held.has(slot)) held.set(slot, make());
    return held.get(slot);
  }
  // A button, field or graphic; `card` when it is not on the card showing.
  part(p, card = null) {
    return this.#remember(p, card, () => this.#part(p, card));
  }
  #part(p, on) {
    const e = this, card = () => on || e.card, what = `${M.KIND_TITLES[p.kind]} ${p.name}`;
    const methods = {
      show: () => void ((p.visible = true), e.touch()),
      hide: () => void ((p.visible = false), e.touch()),
      click: () => e.clickPart(card(), p),
      move: (dx, dy) => methods.moveTo(p.x + dx, p.y + dy),
      moveTo(x, y) {
        [p.x, p.y] = [Math.trunc(x), Math.trunc(y)];
        e.touch();
      },
      append: (s) => ref.text += String(s),
      styleRange(start, end, change) {
        if (p.kind !== "field") throw new Error("Only fields can have styled text.");
        const bad = Object.keys(change || {}).find((k) => !M.STYLE_KEYS.includes(k));
        if (bad) throw new Error(`The styles are ${M.STYLE_KEYS.join(", ")}, not ${bad}.`);
        card().set(p, "runs", M.applyStyle(card().get(p, "runs"), Math.trunc(start), Math.trunc(end), change, card().get(p, "text").length));
        e.touch();
      },
      plain: () => void (card().set(p, "runs", []), e.touch()),
      clear: () => void (ref.text = ""),
      focus: () => e.host.focus(p),
      toFront: () => e.restack(p, true),
      toBack: () => e.restack(p, false),
      delete: () => void (e.stack.removePart(p), e.touch()),
    };
    const ref = new Proxy({}, {
      get(_t, k) {
        if (k === target) return p;
        if (k === "describe") return `<${p.kind} ${p.name}>`;
        if (k === Symbol.toPrimitive) return () => `<${p.kind} ${p.name}>`;
        if (typeof k === "symbol" || QUIET.has(k)) return undefined;
        if (methods[k]) return methods[k];
        if (GEOMETRY[k]) return p[GEOMETRY[k]];
        if (k === "right") return p.x + p.w;
        if (k === "bottom") return p.y + p.h;
        if (["name", "id", "kind", "visible", "script"].includes(k)) return p[k];
        if (k === "text") return card().get(p, "text");
        if (k === "value") return M.toNumber(card().get(p, "text"));
        if (k === "hilite" || k === "checked") return !!card().get(p, "hilite");
        if (k === "lines") return card().get(p, "text").split("\n");
        if (k === "runs") return structuredClone(card().get(p, "runs"));
        if (k === "icon") return !!p.p.icon;
        const key = PROPS[k] || k;
        if (key in p.p && k !== "data") return p.p[key];
        throw new Error(`${what} has no property “${k}”.`);
      },
      set(_t, k, v) {
        const key = PROPS[k] || k;
        if (GEOMETRY[k]) p[GEOMETRY[k]] = Math.trunc(k === "width" || k === "height" ? Math.max(1, v) : v);
        else if (k === "name") {
          if (!M.isName(String(v))) throw new Error(`“${v}” won't do as a name.`);
          p.name = String(v);
        } else if (k === "script") p.script = String(v);
        else if (k === "visible") p.visible = !!v;
        else if (k === "text") card().set(p, "text", String(v));
        else if (k === "value") card().set(p, "text", M.fmtNumber(v));
        else if (k === "hilite" || k === "checked") e.setHilite(card(), p, !!v);
        else if (k === "lines") card().set(p, "text", [...v].join("\n"));
        else if (k === "icon" && "icon" in p.p) e.host.setIcon(p, v);
        else if (key in p.p && !["pts", "data", "runs"].includes(k)) {
          const old = p.p[key];
          p.p[key] = typeof old === "boolean" ? !!v : typeof old === "number" ? Math.trunc(+v) || 0 : v === null ? "" : String(v);
        } else throw new Error(`${what} has no property “${k}”.`);
        e.touch();
        return true;
      },
      has: (_t, k) => typeof k === "string" && (k in methods || k in GEOMETRY || k in p.p || k in PROPS || ["value", "lines", "name", "visible"].includes(k)),
    });
    return ref;
  }
  // A card or background: its own properties, then the objects on it by name.
  #place(what, props, find) {
    return new Proxy({}, {
      get(_t, k) {
        if (k === target) return props.owner;
        if (k === "describe") return props.describe;
        if (k === Symbol.toPrimitive) return () => props.describe;
        if (typeof k === "symbol" || QUIET.has(k)) return undefined;
        if (k in props && k !== "owner") return props[k];
        const found = find(k);
        if (!found) throw new Error(`There is no object called “${k}” on ${what()}.`);
        return found;
      },
      set(_t, k, v) {
        if (!Object.getOwnPropertyDescriptor(props, k)?.set) throw new Error(`“${k}” can't be set on ${what()}.`);
        props[k] = v;
        return true;
      },
      has: (_t, k) => typeof k === "string" && (k in props || !!find(k)),
    });
  }
  #card(on) {
    const e = this, card = () => on || e.card, make = () => e.#place(() => e.label(card()), {
      get owner() { return card(); },
      get describe() { return `<card ${e.stack.number(card())}${card().name ? ` “${card().name}”` : ""}>`; },
      get name() { return card().name; },
      set name(v) {
        card().name = String(v);
        e.touch();
      },
      get number() { return e.stack.number(card()); },
      get parts() { return card().allParts().map((p) => e.part(p, on)); },
      get script() { return card().script; },
      set script(v) { card().script = String(v); },
      go: (opts) => e.go(card(), opts),
      clearPaint() {
        card().paint = null;
        e.touch();
      },
    }, (name) => {
      const p = card().find(name);
      return p && e.part(p, on && on !== e.card ? on : null);
    });
    return on ? this.#remember(on, "card", make) : make();
  }
  #background() {
    const e = this, bg = () => e.card.bg;
    return this.#place(() => e.label(bg()), {
      get owner() { return bg(); },
      get describe() { return `<background “${bg().name}”>`; },
      get name() { return bg().name; },
      set name(v) { bg().name = String(v); },
      get color() { return bg().color; },
      set color(v) {
        bg().color = String(v);
        e.touch();
      },
      clearPaint() {
        bg().paint = null;
        e.touch();
      },
    }, (name) => {
      const p = bg().parts.findLast((x) => x.name === name || M.alias(x.name) === name);
      return p && e.part(p);
    });
  }
  #stack() {
    const e = this;
    return { get [target]() { return e.stack; }, get describe() { return `<stack “${e.stack.name}”>`; }, get name() { return e.stack.name; }, get width() { return e.stack.w; }, get height() { return e.stack.h; },
      get count() { return e.stack.cards.length; }, get store() { return e.stack.store; } };
  }
  // cards["Home"], cards[3] (numbers count from 1), cards.length, for (const c of cards)
  #cards() {
    const e = this;
    return new Proxy({}, {
      get(_t, k) {
        if (k === "length") return e.stack.cards.length;
        if (k === "describe") return `<${e.stack.cards.length} cards>`;
        if (k === Symbol.iterator) return function* () {
          for (const c of [...e.stack.cards]) yield e.ref(c);
        };
        if (typeof k === "symbol" || QUIET.has(k)) return undefined;
        const c = e.stack.findCard(k, e.card);
        if (!c) throw new Error(`There is no card “${k}”.`);
        return e.ref(c);
      },
      has: (_t, k) => typeof k === "string" && !!e.stack.findCard(k, e.card),
    });
  }

  // ------------------------------------------------------------ commands
  #commands() {
    const e = this, opts = (o) => (typeof o === "string" ? { effect: o } : o || {});
    const cardOf = (c) => (plain(c) instanceof M.Card ? plain(c) : c);
    const add = (kind, styles, { name = "", left = 20, top = 20, width = 0, height = 0, style = styles[0], script = "", ...props } = {}) => {
      if (name && !M.isName(name)) throw new Error(`“${name}” won't do as a name.`);
      if (!styles.includes(style)) throw new Error(`The style must be one of: ${styles.join(", ")}.`);
      const part = e.stack.makePart(kind, e.card, left, top, width, height, { name, style, script, ...(kind === "button" && { show_name: style !== "transparent" }) }), ref = e.part(part);
      for (const [k, v] of Object.entries(props)) ref[k] = v;
      e.touch();
      return ref;
    };
    const timer = (secs, fn, repeat) => {
      if (typeof fn !== "function") throw new Error("Give the name of a function, without brackets: after(2, blink).");
      const key = ++e.serial, ms = Math.max(20, secs * 1000);
      const fire = () => {
        const t = e.timers.get(key);
        if (!t || t.queued) return;
        t.queued = true;
        e.post(async () => {
          if (!e.timers.has(key) || !e.enabled) return;
          if (!repeat) e.timers.delete(key);
          e.depth++;
          try {
            await fn();
          } catch (err) {
            e.timers.delete(key);
            clearInterval(t.handle);
            if (!(err instanceof Stopped)) await e.#report(e.card, err);
          } finally {
            e.depth--;
            t.queued = false;
          }
        });
      };
      e.timers.set(key, { handle: repeat ? setInterval(fire, ms) : setTimeout(fire, ms) });
      return key;
    };
    return {
      card: this.cardRef, bg: this.bgRef, stack: this.stackRef, cards: this.cardsRef, g: this.g,
      go: (where, o) => e.go(cardOf(where), opts(o)),
      nextCard: (o) => e.go("next", opts(o)),
      prevCard: (o) => e.go("prev", opts(o)),
      firstCard: (o) => e.go("first", opts(o)),
      lastCard: (o) => e.go("last", opts(o)),
      back: (o) => e.back(opts(o)),
      effect: (name, speed) => e.setEffect(name, speed),
      async newCard(name = "") {
        const c = e.stack.newCard(e.card, null, String(name));
        e.touch();
        await e.send(c, "onNewCard");
        return e.ref(c);
      },
      async deleteCard(c) {
        const it = c === undefined ? e.card : e.stack.findCard(cardOf(c), e.card);
        if (!it) throw new Error("There is no such card.");
        await e.removeCard(it);
      },
      addButton: (o) => add("button", ["round", ...M.BUTTON_STYLES], o),
      addField: (o) => add("field", M.FIELD_STYLES, o),
      answer: (message, ...buttons) => e.host.answer(show(message), buttons.length ? buttons.map(String) : ["OK"]),
      ask: (prompt, first = "") => e.host.ask(show(prompt), String(first)),
      alert: (message) => e.host.answer(show(message), ["OK"]),
      wait: (secs) => new Promise((done, fail) => {
        const rt = e.rt;
        e.host.refresh();
        setTimeout(() => (rt.stopped ? fail(new Stopped()) : done()), secs * 1000);
      }),
      beep: () => void sound("beep"),
      print: (...args) => e.host.log(args.map((a) => show(a)).join(" ")),
      after: (secs, fn) => timer(secs, fn, false),
      every: (secs, fn) => timer(secs, fn, true),
      cancel(key) {
        clearTimeout(e.timers.get(key)?.handle);
        e.timers.delete(key);
      },
      // one of the stack's sounds, a sound that is always there, or a tune
      play(name, tune) {
        if (tune) melody(String(tune), { instrument: name });
        else if (name in e.stack.sounds) e.host.playSound(name);
        else if (SAMPLES[name]) sound(name);
        else {
          const have = Object.keys(e.stack.sounds).sort();
          throw new Error(`There is no sound called “${name}”: ${have.length ? "the stack has " + have.join(", ") : "add some with File > Sounds…"}.`);
        }
      },
      stopSound: () => e.host.stopSound(),
      sounds: () => Object.keys(e.stack.sounds).sort(),
      passMessage: () => void (e.passing.length && (e.passing.at(-1).on = true)),
      send: (message, to, ...args) => e.send(plain(to) || e.card, String(message), ...args),
      random: (a = null, b = null) => (a === null ? Math.random() : b === null ? 1 + Math.floor(Math.random() * a) : a + Math.floor(Math.random() * (b - a + 1))),
    };
  }
}
