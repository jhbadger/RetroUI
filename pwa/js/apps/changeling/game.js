// Changeling's rules: a dungeon, its creatures, and what happens in a turn.  Nothing here knows of the browser.
//
// The window calls act({ type, … }) for each thing the player does, then shows what is in the game, and
// plays `events`, which tell what happened on the way.  If `pending` is set, the game waits for a choice.
import { CALLINGS, CHANCES, DEPTHS, ITEMS, LOOKS, MON, PETNAMES, POWERS, SHAPES, SYLLABLES, TRAPS } from "./data.js";
import { H, N8, W, WALK, at, dig, inside, line, sight, spread } from "./dungeon.js";

const LEVELS = [0, 12, 30, 60, 110, 190, 320, 520, 820, 1250, 1900, 2800, 4000, 5600, 7600, 10000];
export const LETTERS = "abcdefghijklmnopqrstuvwxyz";
const STACKS = new Set(["potion", "scroll", "food"]);
const cap = (s) => s[0].toUpperCase() + s.slice(1);
export const an = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s;
const plural = (s) => (s.startsWith("piece of ") ? s.replace("piece", "pieces") : s.startsWith("potion of ") || s.startsWith("scroll of ") || s.startsWith("scroll called ") ? s.replace(/^\w+/, "$&s") : s + "s");
const apart = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));

export class Game {
  constructor({ seed = (Math.random() * 2 ** 32) >>> 0, calling = "shaper", pet = "kitten", petName = "" } = {}) {
    this.seed = seed >>> 0;
    this.turn = 0;
    this.depth = 1;
    this.deepest = 1;
    this.levels = {};
    this.next = 1; // the number of the next creature or thing
    this.log = [];
    this.known = {};
    this.met = { human: 1 };
    this.over = null;
    this.pending = null;
    this.kills = 0;
    this.changes = 0;
    this.stay = false; // the pets' orders
    this.looks = {};
    for (const cls of ["potion", "wand", "ring"]) {
      const looks = this.shuffled(LOOKS[cls]);
      for (const it of Object.values(ITEMS)) if (it.cls === cls) this.looks[it.id] = looks.pop();
    }
    const titles = new Set();
    for (const it of Object.values(ITEMS)) if (it.cls === "scroll") {
      let title;
      do title = Array.from({ length: 2 + this.rnd(2) }, () => this.pick(SYLLABLES) + (this.rnd(3) ? "" : this.pick(SYLLABLES))).join(" ");
      while (titles.has(title));
      titles.add(title);
      this.looks[it.id] = [title];
    }
    const call = CALLINGS[calling];
    this.p = { id: 0, x: 0, y: 0, calling, hp: call.hp, max: call.hp, lv: 1, xp: 0, str: call.str, food: 1000, gold: 0, energy: 12, fx: {}, pack: [], form: null, cool: 0, weapon: 0, armour: 0, shield: 0, rings: [] };
    this.fresh();
    for (const [kind, n = 1] of call.kit) {
      const it = this.make(kind, { n, ench: 0, cursed: false, sure: true });
      if (it.charges) it.charges = Math.max(it.charges, 5);
      this.known[kind] = 1;
      this.stow(it);
      const cls = ITEMS[kind].cls;
      if (cls === "weapon" && !this.p.weapon) this.p.weapon = it.id;
      if (cls === "armour" || cls === "shield") this.p[cls] = it.id;
    }
    this.go(1, "<");
    const friend = this.put(pet, this.p.x, this.p.y);
    if (friend) Object.assign(friend, { tame: true, asleep: false, name: petName || this.petName() });
    this.look();
    this.say(`Somewhere below, on the ${DEPTHS}th level, is the Glass Heart.  ${friend.name} would like to come too.`, "good");
  }

  // ---- keeping it
  toJSON() {
    const out = {};
    for (const [k, v] of Object.entries(this)) if (!["vis", "events", "flows", "level"].includes(k)) out[k] = v;
    out.levels = Object.fromEntries(Object.entries(this.levels).map(([d, l]) => [d, { ...l, tiles: l.tiles.join(""), seen: l.seen.map(Number).join("") }]));
    return out;
  }
  static from(data) {
    const g = Object.assign(Object.create(Game.prototype), data);
    g.levels = Object.fromEntries(Object.entries(data.levels).map(([d, l]) => [d, { ...l, tiles: [...l.tiles], seen: [...l.seen].map(Number) }]));
    g.fresh();
    g.level = g.levels[g.depth];
    g.look();
    return g;
  }
  fresh() {
    this.vis = new Uint8Array(W * H);
    this.events = [];
    this.flows = new Map();
  }

  // ---- chance
  random() {
    this.seed = (this.seed + 0x6d2b79f5) >>> 0;
    let t = Math.imul(this.seed ^ (this.seed >>> 15), 1 | this.seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  rnd(n) { return Math.floor(this.random() * n); }
  roll([n, d]) {
    let sum = 0;
    for (let k = 0; k < n; k++) sum += 1 + this.rnd(d);
    return sum;
  }
  pick(list) { return list[this.rnd(list.length)]; }
  shuffled(list) {
    const out = list.slice();
    for (let k = out.length - 1; k > 0; k--) {
      const j = this.rnd(k + 1);
      [out[k], out[j]] = [out[j], out[k]];
    }
    return out;
  }
  weighed(pairs) { // [[what, weight], …]
    let r = this.random() * pairs.reduce((n, p) => n + p[1], 0);
    for (const [what, w] of pairs) if ((r -= w) < 0) return what;
    return pairs[0]?.[0];
  }

  // ---- words
  say(text, kind = "") {
    const last = this.log.at(-1);
    if (last?.text === text && last.turn >= this.turn - 1) last.n = (last.n || 1) + 1;
    else this.log.push({ text, kind, turn: this.turn });
    if (this.log.length > 200) this.log.splice(0, 50);
  }
  ev(type, more) { this.events.push({ type, ...more }); }
  the(a) { return a === this.p ? "you" : !this.sensed(a) ? "something" : a.name || (MON[a.kind].boss ? "the " : a.tame ? "your " : "the ") + MON[a.kind].name; }
  The(a) { return cap(this.the(a)); }
  does(a, verb, s = verb + "s") { return `${this.The(a)} ${a === this.p ? verb : s}`; }
  /** what a thing is called, as far as you know it */
  itemName(it, n = it.n) {
    const d = ITEMS[it.kind], known = this.known[it.kind];
    let s;
    if (d.cls === "gold") return `${it.n} gold`;
    if (d.cls === "heart") return "the Glass Heart";
    if (d.cls === "potion") s = known ? `potion of ${d.name}` : `${this.looks[it.kind][0]} potion`;
    else if (d.cls === "scroll") s = known ? `scroll of ${d.name}` : `scroll called “${this.looks[it.kind][0]}”`;
    else if (d.cls === "wand") s = (known ? `wand of ${d.name}` : `${this.looks[it.kind][0]} wand`) + (it.sure && known ? ` (${it.charges})` : it.empty ? " (empty)" : "");
    else if (d.cls === "ring") s = (known ? `ring of ${d.name}` : `${this.looks[it.kind][0]} ring`) + (it.sure && it.ench ? ` ${it.ench > 0 ? "+" : ""}${it.ench}` : "");
    else s = (it.sure && it.ench ? `${it.ench > 0 ? "+" : ""}${it.ench} ` : "") + d.name;
    if (it.sure && it.cursed) s = "cursed " + s;
    return n > 1 ? `${n} ${plural(s)}` : s;
  }
  aItem(it) {
    const s = this.itemName(it);
    return it.n > 1 || ["gold", "heart"].includes(ITEMS[it.kind].cls) || ITEMS[it.kind].cls === "armour" ? s : an(s);
  }
  petName() {
    const taken = new Set(Object.values(this.levels).flatMap((l) => l.mons.map((m) => m.name)));
    return this.pick(PETNAMES.filter((n) => !taken.has(n))) ?? "Another";
  }

  // ---- who is what
  kindOf(a) { return a === this.p ? MON[a.form?.kind ?? "human"] : MON[a.kind]; }
  ring(kind) { return this.p.rings.map((id) => this.item(id)).filter((it) => it?.kind === kind).reduce((n, it) => n + (it.ench || 1), 0); }
  item(id) { return this.p.pack.find((it) => it.id === id); }
  get worn() { return new Set([this.p.weapon, this.p.armour, this.p.shield, ...this.p.rings].filter(Boolean)); }
  get hands() { return !!this.kindOf(this.p).hands; }
  str() { return this.p.str + 2 * this.ring("brawn"); }
  defence(a) {
    const k = this.kindOf(a);
    if (a !== this.p) return k.def - (a.fx.sleep || a.fx.stuck ? 4 : 0);
    let def = k.def + this.ring("protection");
    if (k.hands) for (const key of ["armour", "shield"]) {
      const it = this.item(this.p[key]);
      if (it) def += ITEMS[it.kind].def + it.ench;
    }
    return def - (a.fx.sleep || a.fx.stuck ? 4 : 0);
  }
  speed(a) {
    const sp = this.kindOf(a).sp;
    return Math.max(2, Math.round(sp * (a.fx.fast ? 1.6 : 1) * (a.fx.slow ? 0.5 : 1)));
  }
  flies(a) { return !!(this.kindOf(a).fly || a.fx.floating); }
  /** may it stand there, whoever is there now? */
  fits(a, i) {
    const t = this.level.tiles[i], k = this.kindOf(a), x = i % W, y = (i / W) | 0;
    if (x < 1 || y < 1 || x > W - 2 || y > H - 2) return false;
    if (WALK.has(t)) return true;
    if (t === "~") return !!k.swim || !!k.cold || this.flies(a);
    if (t === "=") return !!k.fire || this.flies(a);
    return !!k.phase && t !== "&";
  }
  who(x, y) { return this.p.x === x && this.p.y === y ? this.p : this.level.mons.find((m) => m.x === x && m.y === y && m.hp > 0); }
  side(a) { return a === this.p || a.tame ? 1 : a.calm ? 2 : 0; }
  kin(m) { // does it take you for one of its own?
    const f = this.p.form && MON[this.p.form.kind], k = MON[m.kind];
    return !!f && !m.angry && !k.boss && (f === k || (f.fam && f.fam === k.fam));
  }
  foes(a, b) {
    if (a === b || a.hp <= 0 || b.hp <= 0) return false;
    if (a === this.p ? b.kind && this.kin(b) : b === this.p && this.kin(a)) return false;
    return this.side(a) + this.side(b) === 1;
  }
  sees(m) { return !!this.vis[at(m.x, m.y)] && (!m.fx.unseen || !!this.p.fx.sight) && !this.p.fx.blind; }
  sensed(m) {
    if (m === this.p) return true;
    return this.sees(m) || (!!this.p.fx.sight && !MON[m.kind].still) || (this.ring("warning") > 0 && this.foes(m, this.p) && apart(m, this.p) < 12);
  }
  get foesInSight() { return this.level.mons.filter((m) => this.sees(m) && this.foes(m, this.p) && !(m.asleep && MON[m.kind].still)); }
  get pets() { return this.level.mons.filter((m) => m.tame); }

  // ---- levels
  go(depth, arrive, company = []) {
    const old = this.level;
    if (old) old.mons = old.mons.filter((m) => !company.includes(m) && m.hp > 0);
    this.depth = depth;
    let l = this.levels[depth];
    if (!l) {
      l = this.levels[depth] = { ...dig((n) => this.rnd(n), depth), mons: [], items: [], left: 0 };
      l.seen = new Array(W * H).fill(0);
      this.level = l;
      this.fill(depth);
    }
    this.level = l;
    this.flows.clear();
    const away = this.turn - l.left;
    for (const m of l.mons) if (l.left) m.hp = Math.min(m.max, m.hp + (away >> 3));
    const spot = arrive === "<" ? l.up : arrive === ">" ? l.down : this.freeSpot(8);
    [this.p.x, this.p.y] = [spot % W, (spot / W) | 0];
    const there = l.mons.find((m) => at(m.x, m.y) === spot);
    if (there) this.shift(there, spot);
    for (const m of company) this.place(m, this.p.x, this.p.y) && l.mons.push(m);
    if (depth > this.deepest) this.deepest = depth;
    this.ev("level");
  }
  /** a free square, at least so far from the player */
  freeSpot(far = 0, a = null) {
    for (let n = 0; n < 4000; n++) {
      const i = this.rnd(W * H), x = i % W, y = (i / W) | 0;
      if ((n > 3000 || (this.level.tiles[i] === "." && Math.hypot(x - this.p.x, y - this.p.y) >= far && !this.trap(x, y))) && WALK.has(this.level.tiles[i]) && !this.who(x, y) && (!a || this.fits(a, i))) return i;
    }
    return this.level.up;
  }
  /** the free square nearest to one, for a creature */
  nearFree(x, y, a, most = 12) {
    let best = -1, d = 1e9;
    for (let j = y - most; j <= y + most; j++) for (let i = x - most; i <= x + most; i++) {
      if (!inside(i, j) || !this.fits(a, at(i, j)) || (this.who(i, j) && this.who(i, j) !== a) || (MON[a.kind]?.phase && this.level.tiles[at(i, j)] === "#")) continue;
      const e = (i - x) ** 2 + (j - y) ** 2 + this.random() / 2;
      if (e < d) [best, d] = [at(i, j), e];
    }
    return best;
  }
  place(m, x, y) {
    const i = this.nearFree(x, y, m);
    if (i < 0) return false;
    [m.x, m.y] = [i % W, (i / W) | 0];
    return true;
  }
  shift(m, from) {
    m.x = m.y = -9;
    this.place(m, from % W, (from / W) | 0);
  }
  creature(kind) {
    const k = MON[kind], hp = Math.max(1, Math.round(k.hp * (0.8 + this.random() * 0.4)));
    return { id: this.next++, kind, x: -9, y: -9, hp, max: hp, lv: k.lv, energy: this.rnd(12), fx: {}, cool: 0, ...(k.shifts && { shifter: true }) };
  }
  put(kind, x, y, more = {}) {
    const m = Object.assign(this.creature(kind), more);
    if (!this.place(m, x, y)) return null;
    this.level.mons.push(m);
    return m;
  }
  wild(depth) {
    return this.weighed(Object.values(MON).filter((k) => k.d && k.d <= depth && k.d >= depth - 5).map((k) => [k.id, (k.pack ? 2 : 3) + (depth - k.d < 2 ? 2 : 0)]));
  }
  fill(depth) {
    const l = this.level, spot = (far) => {
      const i = this.freeSpot(far);
      return [i % W, (i / W) | 0];
    };
    [this.p.x, this.p.y] = [l.up % W, (l.up / W) | 0];
    for (let n = 5 + this.rnd(3) + (depth >> 1); n > 0; n--) {
      const kind = this.wild(depth), [x, y] = spot(9), crowd = depth > MON[kind].d ? (MON[kind].pack ?? 1) : Math.min(2, MON[kind].pack ?? 1);
      for (let k = 1 + this.rnd(crowd); k > 0; k--) this.put(kind, x, y, { asleep: this.rnd(3) > 0 });
    }
    for (let n = 7 + this.rnd(4); n > 0; n--) this.drop(this.anything(depth), ...spot(2));
    for (let n = 2 + this.rnd(3); n > 0; n--) this.drop(this.make("gold", { n: 5 + this.rnd(12 * depth + 8) }), ...spot(2));
    this.drop(this.make(this.rnd(4) ? "ration" : "meat"), ...spot(2)); // enough to live on
    if (depth % 2) this.drop(this.make("healing"), ...spot(2));
    if (depth === DEPTHS) {
      const x = l.down % W, y = (l.down / W) | 0;
      this.drop(this.make("heart"), x, y);
      this.put("wyrm", x, y, { asleep: true });
    }
  }

  // ---- things
  make(kind, more = {}) {
    const d = ITEMS[kind], it = { id: this.next++, kind, n: 1 };
    if (d.many) it.n = 3 + this.rnd(d.many);
    if (d.zap) it.charges = this.roll([1, d.zap[1]]) + d.zap[0] - 1;
    if (["weapon", "armour", "shield", "ring"].includes(d.cls)) {
      const r = this.rnd(10), simple = d.cls === "ring" && !["protection", "brawn"].includes(kind);
      it.ench = simple ? 0 : r < 2 ? -1 - this.rnd(2) : r > 6 ? 1 + this.rnd(2 + (this.depth >> 2)) : d.cls === "ring" ? 1 : 0;
      it.cursed = it.ench < 0 && this.rnd(3) > 0;
    }
    return Object.assign(it, more);
  }
  anything(depth) {
    const cls = this.weighed(Object.entries(CHANCES));
    return this.make(this.weighed(Object.values(ITEMS).filter((it) => it.cls === cls && it.d <= depth).map((it) => [it.id, it.f])));
  }
  alike(a, b) { return a.kind === b.kind && (STACKS.has(ITEMS[a.kind].cls) || ITEMS[a.kind].many) && !!a.sure === !!b.sure && (a.ench || 0) === (b.ench || 0) && !!a.cursed === !!b.cursed; }
  drop(it, x, y, more = {}) {
    if (this.level.tiles[at(x, y)] === "=" && it.kind !== "heart") return; // (into the lava)
    const same = this.level.items.find((o) => o.x === x && o.y === y && (o.kind === "gold" ? it.kind === "gold" : this.alike(o, it)));
    if (same) same.n += it.n;
    else this.level.items.push({ ...it, x, y, ...more });
  }
  here(x = this.p.x, y = this.p.y) { return this.level.items.filter((it) => it.x === x && it.y === y); }
  /** into the pack; false if there is no room */
  stow(it) {
    const { x, y, left, ...own } = it, same = this.p.pack.find((o) => this.alike(o, own));
    if (same) {
      same.n += own.n;
      return same;
    }
    const letter = LETTERS.split("").find((c) => !this.p.pack.some((o) => o.letter === c));
    if (!letter) return null;
    const mine = { ...own, letter };
    this.p.pack.push(mine);
    this.p.pack.sort((a, b) => (a.letter < b.letter ? -1 : 1));
    return mine;
  }
  /** takes one (or all) out of the pack */
  take(it, n = 1) {
    if (it.n > n) {
      it.n -= n;
      return { ...it, id: this.next++, n, letter: undefined };
    }
    this.p.pack = this.p.pack.filter((o) => o !== it);
    for (const key of ["weapon", "armour", "shield"]) if (this.p[key] === it.id) this.p[key] = 0;
    this.p.rings = this.p.rings.filter((id) => id !== it.id);
    return { ...it, letter: undefined };
  }
  learn(kind) {
    if (this.known[kind]) return;
    this.known[kind] = 1;
    const d = ITEMS[kind];
    if (["potion", "scroll", "wand", "ring"].includes(d.cls)) this.say(`That was a ${d.cls} of ${d.name}.`);
  }
  pickUp(all = false) {
    let got = false;
    for (const it of this.here()) {
      if (it.left && !all) continue;
      if (it.kind === "gold") {
        this.p.gold += it.n;
        this.say(`You find ${it.n} gold.`, "good");
        this.ev("sound", { name: "coin" });
      } else if (it.kind === "heart") return this.win();
      else {
        const mine = this.stow(it);
        if (!mine) {
          this.say(`There is no room in your bag for ${this.aItem(it)}.`);
          it.left = 1;
          continue;
        }
        this.say(`${mine.letter}: ${this.itemName(mine)}`);
        this.ev("sound", { name: "take" });
      }
      this.level.items.splice(this.level.items.indexOf(it), 1);
      got = true;
    }
    return got;
  }

  // ---- harm
  hits(a, b, bonus = 0) { return this.random() < Math.min(0.95, Math.max(0.08, 0.5 + 0.05 * (a.lv + 4 + bonus - this.defence(b)))) || b.fx.sleep > 0; }
  /** harm to b, done by a (or by nobody) */
  hurt(b, dmg, a = null, how = "") {
    dmg = Math.max(1, Math.round(dmg));
    this.ev("hurt", { id: b.id, x: b.x, y: b.y, dmg, mine: b === this.p });
    if (b.fx.sleep && this.rnd(2)) delete b.fx.sleep;
    if (b === this.p) {
      if (b.form) {
        b.form.hp -= dmg;
        if (b.form.hp <= 0) this.revert(`Your ${MON[b.form.kind].name}'s body gives out.`);
        else if (MON[b.form.kind].split && b.form.hp > 5 && !this.rnd(3)) {
          const half = b.form.hp >> 1, m = this.put("slime", b.x, b.y, { tame: true, name: this.petName(), hp: half, max: half });
          if (m) {
            b.form.hp -= half;
            this.say(`You come apart!  The other half, ${m.name}, is on your side.`, "good");
          }
        }
      } else if ((b.hp -= dmg) <= 0) this.die(how || (a ? an(MON[a.kind].name) : "bad luck"));
      return;
    }
    b.asleep = false;
    b.hp -= dmg;
    if (a === this.p || a?.tame) {
      if (a === this.p && b.tame && b.hp > 0 && !this.rnd(3)) {
        b.tame = false;
        b.calm = false;
        b.angry = true;
        this.say(`${b.name || "It"} has had enough of you, and is wild again!`, "bad");
      } else if (!b.tame) {
        if (a === this.p) b.angry = true;
        b.calm = false;
      }
    }
    if (b.hp <= 0) this.kill(b, a);
    else if (MON[b.kind].split && b.hp > 3 && !this.rnd(2) && this.level.mons.length < 60) {
      const half = b.hp >> 1, m = this.put("slime", b.x, b.y, { hp: half, max: half, tame: b.tame, name: b.tame ? this.petName() : undefined });
      if (m) {
        b.hp -= half;
        b.max = Math.max(b.hp, b.max >> 1);
        if (this.sees(b)) this.say(`${this.The(b)} comes apart into two!`);
      }
    }
  }
  kill(m, a) {
    const shown = this.sensed(m), name = this.the(m);
    m.hp = 0;
    this.ev("die", { id: m.id, x: m.x, y: m.y, kind: m.kind });
    if (m.loot) for (const it of m.loot) this.drop(it, m.x, m.y);
    if (m.tame) this.say(`${cap(name)} is dead.`, "bad");
    else if (a === this.p) this.say(`You kill ${name}.`, "good");
    else if (shown) this.say(a ? `${this.The(a)} kills ${name}.` : `${cap(name)} dies.`);
    if (m.shifter && shown) this.say("What is left has no face at all.");
    if (!m.tame && !m.loot && !m.spawn && this.rnd(100) < 14) this.drop(this.rnd(3) || !MON[m.kind].eats ? this.anything(this.depth) : this.make("meat"), m.x, m.y);
    this.level.mons = this.level.mons.filter((o) => o !== m);
    const xp = MON[m.kind].lv ** 2 + 2 * MON[m.kind].lv + 1;
    if (a === this.p) {
      this.kills++;
      this.gain(xp);
    } else if (a?.tame && !m.tame) {
      this.gain(xp / 2);
      a.xp = (a.xp || 0) + xp;
      while (a.xp >= 6 * (a.lv + 1) ** 2 && a.lv < 15) this.grow(a);
    }
  }
  grow(m) {
    m.xp -= 6 * (m.lv + 1) ** 2;
    m.lv++;
    const more = 2 + this.rnd(6), next = MON[m.kind].grow;
    m.max += more;
    m.hp += more;
    if (next && m.lv >= MON[next].lv) {
      const was = this.the(m);
      this.become(m, next, Math.max(m.max, MON[next].hp));
      if (this.sees(m)) this.say(`${cap(was)} has grown into ${an(MON[next].name)}!`, "good");
    } else if (this.sees(m)) this.say(`${this.The(m)} looks stronger.`, "good");
  }
  gain(xp) {
    const p = this.p;
    p.xp += Math.round(xp);
    while (p.lv < LEVELS.length && p.xp >= LEVELS[p.lv]) {
      p.lv++;
      const more = 3 + this.rnd(6) + (p.str > 11 ? 1 : 0);
      p.max += more;
      p.hp += more;
      this.say(`Welcome to experience level ${p.lv}.`, "good");
      this.ev("sound", { name: "level" });
    }
  }
  die(how) {
    this.p.hp = 0;
    this.over = { won: false, how, depth: this.depth, turn: this.turn, lv: this.p.lv, gold: this.p.gold, score: this.score() };
    this.say(`You die, killed by ${how}.`, "bad");
    this.ev("sound", { name: "death" });
  }
  win() {
    this.over = { won: true, depth: this.depth, turn: this.turn, lv: this.p.lv, gold: this.p.gold, score: this.score() + 5000 };
    this.say("You lift the Glass Heart, and see in it every shape you have ever had.  The way home opens.", "good");
    this.ev("sound", { name: "win" });
    return true;
  }
  score() { return this.p.gold + this.p.xp + 100 * (this.deepest - 1); }
  heal(a, n) {
    const b = a === this.p && a.form ? a.form : a;
    b.hp = Math.min(b.max, b.hp + n);
  }

  // ---- changing shape
  /** a shape for somebody, not too far above what they are now */
  shape(a) {
    const now = this.kindOf(a).id, top = a === this.p || a.tame ? Math.max(6, a.lv + 6) : Math.max(a.lv, this.p.lv) + 2;
    return this.pick(SHAPES.filter((k) => k !== now && MON[k].lv <= top));
  }
  become(m, kind, hp) {
    this.ev("change", { id: m.id, x: m.x, y: m.y, from: m.kind, to: kind });
    m.max = Math.max(1, Math.round(hp ?? MON[kind].hp));
    m.hp = Math.max(1, Math.round(m.max * Math.min(1, hp ? 1 : 0.4 + (0.6 * m.hp) / (m.max || 1))));
    m.kind = kind;
    m.lv = Math.max(MON[kind].lv, hp ? m.lv : 0);
    m.xp = 0;
    delete m.fx.stuck;
    if (!this.fits(m, at(m.x, m.y))) this.place(m, m.x, m.y);
    this.meet(m);
  }
  polymorph(a, kind = null) {
    this.changes++;
    if (a === this.p) {
      if (!kind && this.ring("selfhood") && !this.over) {
        this.pending = { type: "form", top: Math.max(6, a.lv + 6) };
        return true;
      }
      return this.assume(kind ?? this.shape(a));
    }
    if (MON[a.kind].boss) {
      if (this.sees(a)) this.say("The magic slides off the glass.");
      return false;
    }
    const was = this.the(a), seen = this.sensed(a), asleep = a.asleep;
    const old = a.kind;
    a.kind = kind ?? this.shape(a);
    const to = a.kind;
    a.kind = old;
    this.become(a, to);
    a.shifter = false;
    a.asleep = asleep && !this.rnd(2);
    if (seen || this.sensed(a)) this.say(seen ? `${cap(was)} turns into ${an(MON[to].name)}!` : `${cap(an(MON[to].name))} appears!`, a.tame ? "good" : "");
    return true;
  }
  /** you, in another shape */
  assume(kind) {
    const p = this.p, k = MON[kind], from = this.kindOf(p).id;
    this.ev("change", { id: 0, x: p.x, y: p.y, from, to: kind });
    if (kind === "human") {
      if (p.form) this.revert();
      else this.say("You feel like yourself.");
      return true;
    }
    const hp = Math.max(4, Math.round(k.hp * (0.8 + this.random() * 0.4)) + p.lv);
    p.form = { kind, hp, max: hp, left: 90 + this.rnd(110) + 6 * p.lv };
    p.cool = 0;
    delete p.fx.stuck;
    this.met[kind] = 1;
    this.say(`You turn into ${an(k.name)}!`, "good");
    if (!k.hands && (p.weapon || p.armour)) this.say("What you wear and wield melts into your new shape.");
    this.settle();
    return true;
  }
  revert(why = "") {
    const p = this.p;
    if (!p.form) return;
    this.ev("change", { id: 0, x: p.x, y: p.y, from: p.form.kind, to: "human" });
    p.form = null;
    p.cool = 0;
    this.say((why ? why + "  " : "") + "You are yourself again.", "good");
    this.settle();
  }
  /** out of the wall or the water, if you can't be there any more */
  settle() {
    const p = this.p;
    if (this.fits(p, at(p.x, p.y))) return;
    const wet = this.level.tiles[at(p.x, p.y)], i = this.nearFree(p.x, p.y, p, 20);
    if (i < 0) return;
    [p.x, p.y] = [i % W, (i / W) | 0];
    this.say(wet === "~" ? "You scramble ashore." : wet === "=" ? "You leap clear of the lava!" : "The wall squeezes you out.");
    if (wet === "=") this.hurt(p, this.roll([2, 6]), null, "lava");
  }
  meet(m) { if (this.sees(m)) this.met[m.kind] = 1; }

  // ---- making friends
  /** how: for the words; sure: nothing resists */
  tame(m, how = "", sure = false) {
    const k = MON[m.kind], name = this.the(m);
    if (m.tame) {
      this.heal(m, 6);
      return true;
    }
    if (k.boss) {
      this.say(`${cap(name)} is not to be won over.`);
      return false;
    }
    const chance = 0.95 - 0.09 * Math.max(0, m.lv - this.p.lv - 1);
    if (!sure && !this.ring("kinship") && this.random() > Math.max(0.12, chance)) {
      this.say(`${cap(name)} wavers, but is not won over.`);
      m.asleep = false;
      return false;
    }
    Object.assign(m, { tame: true, calm: false, angry: false, asleep: false, name: m.name || this.petName() });
    delete m.fx.scared;
    this.ev("love", { id: m.id, x: m.x, y: m.y });
    this.say(`${cap(name)} ${how || "is your friend now"}.  You call it ${m.name}.`, "good");
    return true;
  }

  // ---- states that pass
  afflict(a, what, turns) {
    if (a !== this.p && MON[a.kind].boss && ["sleep", "stuck", "confused", "scared", "slow"].includes(what)) return false;
    const undead = this.kindOf(a).fam === "undead";
    if (undead && (what === "sleep" || what === "poison")) return false;
    a.fx[what] = Math.max(a.fx[what] || 0, turns);
    if (what === "sleep" && a !== this.p) a.asleep = false;
    return true;
  }
  wear(a) { // one turn of them
    const p = this.p, ENDS = { confused: "Your head clears.", blind: "You can see again.", slow: "You are up to speed again.", fast: "The world catches up with you.", unseen: "You can be seen again.", floating: "You come down.", sight: "Your second sight fades.", poison: "The poison has run its course.", stuck: "You are free." };
    if (a.fx.poison && this.turn % 3 === 0) this.hurt(a, 1, null, "poison");
    for (const key of Object.keys(a.fx)) {
      if (a.fx[key] > 0 && key !== "sleep") a.fx[key]--;
      else if (key === "sleep") a.fx.sleep--;
      if (a.fx[key] > 0) continue;
      delete a.fx[key];
      if (a !== p && key === "floating" && !this.fits(a, at(a.x, a.y))) this.place(a, a.x, a.y);
      if (a === p && ENDS[key]) {
        this.say(ENDS[key]);
        if (key === "floating") {
          this.settle();
          this.step(p);
        }
      }
    }
  }

  // ---- fights
  attack(a, b) {
    const k = this.kindOf(a), mine = a === this.p, weapon = mine && k.hands ? this.item(a.weapon) : null, w = weapon && ITEMS[weapon.kind];
    const bonus = mine ? (weapon ? weapon.ench + (w.hit || 0) : 0) + ((this.str() - 10) >> 1) : a.tame && this.ring("kinship") ? 2 : 0;
    this.ev("lunge", { id: a.id, x: b.x, y: b.y });
    if (mine) b.asleep = false;
    if (!this.hits(a, b, bonus)) {
      if (mine) this.say(`You miss ${this.the(b)}.`);
      else if (b === this.p) this.say(`${this.The(a)} misses you.`);
      this.ev("sound", { name: "miss" });
      return;
    }
    let dmg = this.roll(k.dmg);
    if (weapon) dmg = Math.max(this.roll(w.dmg) + weapon.ench, a.form ? dmg : 0);
    if (mine) dmg += Math.max(-1, (this.str() - 10) >> 1) + (a.form ? a.lv >> 2 : 0);
    else dmg += Math.max(0, a.lv - k.lv) >> 1;
    if (mine) this.say(`You ${k.hands || !a.form ? "hit" : "bite"} ${this.the(b)}.`);
    else if (b === this.p) this.say(`${this.The(a)} ${k.hands ? "hits" : "bites"} you.`, "bad");
    this.ev("sound", { name: "hit" });
    this.hurt(b, dmg, a);
    if (b.hp <= 0 || this.over) return;
    if (this.kindOf(b).on === "confuse" && this.rnd(2)) {
      this.afflict(a, "confused", 4 + this.rnd(4));
      if (mine) this.say("Spores!  Your head swims.", "bad");
    }
    const on = k.on;
    if (on === "poison" && this.rnd(2) && this.afflict(b, "poison", 9 + this.rnd(10)) && b === this.p) this.say("You feel poison in your blood.", "bad");
    else if (on === "burn") this.hurt(b, this.roll([1, 6]), a, "burns");
    else if (on === "drain") this.heal(a, dmg >> 1);
    else if (on === "steal" && !this.rnd(2) && b === this.p) this.rob(a);
  }
  rob(m) {
    const p = this.p, loose = p.pack.filter((it) => !this.worn.has(it.id));
    let it;
    if (p.gold && (this.rnd(2) || !loose.length)) {
      it = this.make("gold", { n: Math.max(1, Math.min(p.gold, 5 + this.rnd(p.gold))) });
      p.gold -= it.n;
    } else if (loose.length) it = this.take(this.pick(loose));
    else return;
    (m.loot ||= []).push(it);
    this.say(`${this.The(m)} steals ${this.aItem(it)}, and is off!`, "bad");
    this.afflict(m, "scared", 60);
    this.send(m, 10);
  }
  send(a, far = 8) { // somewhere else
    this.ev("puff", { x: a.x, y: a.y });
    const i = this.freeSpot(far, a);
    [a.x, a.y] = [i % W, (i / W) | 0];
    this.ev("jump", { id: a.id, x: a.x, y: a.y });
  }

  // ---- magic that flies
  /** goes along a line until fn says true; stops at walls */
  ray(a, x, y, length, color, fn, wall = null) {
    const path = [];
    for (const [i, j] of line(a.x, a.y, x, y, length)) {
      const t = this.level.tiles[at(i, j)];
      if ("#S&+".includes(t)) {
        if (!wall?.(i, j, t)) break;
        path.push([i, j]);
        continue;
      }
      path.push([i, j]);
      const b = this.who(i, j);
      if (fn(i, j, b)) break;
    }
    this.events.push({ type: "bolt", from: [a.x, a.y], path, color });
    return path;
  }
  blast(a, x, y, dice, el, length = 9) {
    const color = { fire: "#ff9030", frost: "#a0e8ff", shock: "#ffff80" }[el], hit = [];
    this.ray(a, x, y, length, color, (i, j, b) => {
      this.touch(i, j, el);
      if (b && b !== a) hit.push(b);
    });
    this.ev("sound", { name: el });
    for (const b of hit) this.scorch(b, this.roll(dice), el, a);
  }
  touch(i, j, el) {
    const n = at(i, j), t = this.level.tiles;
    if (el === "fire" && t[n] === '"') t[n] = ".";
    if (el === "frost" && t[n] === "~") t[n] = ".";
    this.flows.clear();
  }
  scorch(b, dmg, el, a) {
    const k = this.kindOf(b);
    if ((el === "fire" && k.fire) || (el === "frost" && k.cold)) return void (this.sees(b) && this.say(`${this.does(b, "don't", "doesn't")} mind the ${el === "fire" ? "fire" : "cold"}.`));
    const what = { fire: ["are burnt", "is burnt", "fire"], frost: ["are frozen", "is frozen", "frost"], shock: ["are struck by lightning", "is struck by lightning", "lightning"] }[el];
    if (b === this.p || this.sensed(b)) this.say(`${this.does(b, what[0], what[1])}!`, b === this.p ? "bad" : "");
    this.hurt(b, dmg, a, a && a !== this.p ? `the ${what[2]} of ${an(MON[a.kind].name)}` : what[2]);
    if (el === "frost" && b.hp > 0) this.afflict(b, "slow", 6);
  }

  /** a wand's magic, on somebody; true if it could be seen to do something */
  bewitch(kind, b, a) {
    const you = b === this.p, seen = you || this.sensed(b);
    const anger = () => {
      if (!you && !b.tame) {
        b.angry = true;
        b.asleep = false;
      }
    };
    switch (kind) {
      case "wsleep":
        if (this.afflict(b, "sleep", you ? 6 + this.rnd(6) : 15 + this.rnd(15))) this.say(`${this.does(b, "fall", "falls")} asleep.`, you ? "bad" : "");
        else this.say(`${this.does(b, "stay", "stays")} awake.`);
        return seen;
      case "wslow":
        delete b.fx.fast;
        this.afflict(b, "slow", 30);
        this.say(`${this.does(b, "slow", "slows")} down.`);
        anger();
        return seen;
      case "whaste":
        delete b.fx.slow;
        this.afflict(b, "fast", 50);
        this.say(`${this.does(b, "speed", "speeds")} up.`);
        return seen;
      case "wpoly":
        this.polymorph(b);
        anger();
        return true;
      case "wteleport":
        if (!you && MON[b.kind].boss) return void this.say("The magic slides off the glass.");
        if (seen && !you) this.say(`${this.The(b)} is gone.`);
        this.send(b, 14);
        return seen;
      case "charming":
        if (you) return this.say("You like yourself a little better."), true;
        this.tame(b);
        return seen;
      case "mending":
        this.heal(b, 12 + this.rnd(12) + 2 * this.p.lv);
        delete b.fx.poison;
        this.say(`${this.does(b, "look", "looks")} better.`, you || b.tame ? "good" : "");
        return seen;
    }
    return false;
  }
  zap(it, x, y) {
    const p = this.p, kind = it.kind, self = x === p.x && y === p.y;
    if (it.charges <= 0) {
      it.empty = true;
      this.say("Nothing happens.  It is empty.");
      return;
    }
    it.charges--;
    const blast = { wfire: "fire", wfrost: "frost", lightning: "shock" }[kind], dice = [3 + (p.lv >> 2), 6];
    if (self) {
      if (blast) this.scorch(p, this.roll([2, 6]), blast, null), this.learn(kind);
      else if (kind === "striking") this.hurt(p, this.roll([2, 4]), null, "your own wand"), this.learn(kind);
      else if (kind === "digging") {
        this.learn(kind);
        this.fall("You dig a hole in the floor, and drop through it.");
      } else {
        if (kind !== "wpoly") this.ev("puff", { x, y });
        if (this.bewitch(kind, p, p)) this.learn(kind);
      }
      return;
    }
    this.ev("sound", { name: blast ?? "zap" });
    if (blast) {
      this.blast(p, x, y, dice, blast);
      return this.learn(kind);
    }
    if (kind === "digging") {
      let dug = 0;
      this.ray(p, x, y, 9, "#d8b070", () => false, (i, j) => {
        if (i < 1 || j < 1 || i > W - 2 || j > H - 2 || dug > 7) return false;
        this.level.tiles[at(i, j)] = ".";
        return ++dug;
      });
      this.flows.clear();
      if (dug) {
        this.learn(kind);
        this.say("The rock melts away.");
      } else this.say("Dust falls from the ceiling.");
      return;
    }
    let told = false, hit = null;
    const color = { striking: "#f0f0ff", wpoly: "#e070f0", charming: "#ff90b0", wsleep: "#9090e0", mending: "#90f090" }[kind] ?? "#c0d0f0";
    this.ray(p, x, y, 9, color, (i, j, b) => {
      if (kind === "wpoly") told = this.transmute(i, j) || told;
      if (b) hit = b;
      return !!b;
    });
    if (hit) {
      if (kind === "striking") {
        this.say(`The missile strikes ${this.the(hit)}.`);
        this.hurt(hit, this.roll([2 + (p.lv >> 2), 5]) + 1, p);
        told = true;
      } else told = this.bewitch(kind, hit, p) || told;
    } else if (kind === "striking") told = true;
    if (told) this.learn(kind);
    else this.say("Nothing seems to happen.");
  }
  /** things on the floor change too */
  transmute(x, y) {
    let any = false;
    for (const it of this.here(x, y)) {
      const d = ITEMS[it.kind];
      if (["gold", "heart"].includes(d.cls) || it.turned) continue;
      const was = this.aItem(it), now = this.make(this.weighed(Object.values(ITEMS).filter((o) => o.cls === d.cls && o.id !== it.kind).map((o) => [o.id, o.f])));
      const n = ITEMS[now.kind].many ? now.n : STACKS.has(d.cls) ? it.n : 1;
      for (const key of Object.keys(it)) if (!["x", "y", "left"].includes(key)) delete it[key];
      Object.assign(it, now, { n, turned: 1 });
      this.ev("puff", { x, y });
      if (this.vis[at(x, y)]) {
        this.say(`${cap(was)} turns into ${this.aItem(it)}.`);
        any = true;
      }
    }
    return any;
  }

  // ---- potions
  /** in the mouth of a, or over it; true if one could see what it was */
  dose(kind, a, thrown = false) {
    const you = a === this.p, seen = you || this.sensed(a), good = you ? "good" : "", say = (you1, it, k = "") => seen && this.say(you ? you1 : `${this.The(a)} ${it}.`, you ? k : "");
    switch (kind) {
      case "healing":
      case "vigour": {
        const big = kind === "vigour";
        this.heal(a, big ? 40 + this.roll([4, 8]) : 10 + this.roll([3, 6]));
        for (const f of ["poison", "blind", "confused"]) delete a.fx[f];
        if (you && !a.form && big) a.max += 2;
        say("You feel much better.", "looks better", good);
        return seen;
      }
      case "might":
        if (you) a.str++;
        else a.lv++, (a.max += 6), (a.hp += 6);
        say("You feel stronger.", "looks stronger", good);
        return seen;
      case "insight":
        if (you) this.gain(Math.max(1, (LEVELS[a.lv] ?? a.xp + 1000) - a.xp));
        else a.lv++, (a.max += 6), (a.hp += 6), say("", "looks wiser");
        return seen;
      case "speed":
        delete a.fx.slow;
        this.afflict(a, "fast", 40 + this.rnd(30));
        say("The world slows down around you.", "speeds up", good);
        return seen;
      case "polymorph":
        this.polymorph(a);
        return true;
      case "unseen":
        this.afflict(a, "unseen", 60 + this.rnd(40));
        say("You can't see your own hands.", "fades from sight", good);
        return seen;
      case "floating":
        this.afflict(a, "floating", 40 + this.rnd(30));
        say("Your feet leave the floor.", "floats up", good);
        return seen;
      case "sight":
        if (!you) return false;
        delete a.fx.blind;
        this.afflict(a, "sight", 200);
        say("You know where every living thing is, and what can't be seen.", "", good);
        return true;
      case "confusion":
        this.afflict(a, "confused", 10 + this.rnd(8));
        say("Which way was up?", "looks confused", "bad");
        return seen;
      case "slumber":
        if (this.afflict(a, "sleep", you ? 6 + this.rnd(8) : 20 + this.rnd(15))) say("You fall asleep.", "falls asleep", "bad");
        else say("You yawn.", "yawns");
        return seen;
      case "blindness":
        if (you) this.afflict(a, "blind", 25 + this.rnd(20));
        else this.afflict(a, "confused", 20);
        say("It goes dark!", "can't see", "bad");
        return seen;
      case "venom":
        if (this.afflict(a, "poison", 20 + this.rnd(12))) say("That was poison!", "looks ill", "bad");
        else say("It tastes of almonds.", "takes no notice");
        if (thrown || !you) this.hurt(a, this.roll([2, 5]), this.p);
        return seen;
    }
    return false;
  }

  // ---- scrolls
  read(kind) {
    const p = this.p, near = this.level.mons.filter((m) => this.sees(m)), close = near.filter((m) => apart(m, p) <= 2);
    this.ev("sound", { name: "read" });
    switch (kind) {
      case "identify":
        this.learn(kind);
        if (p.pack.some((it) => this.unsure(it))) this.pending = { type: "identify" };
        else this.say("You know all there is to know about what you carry.");
        return;
      case "sharpen": {
        const it = this.item(p.weapon);
        this.learn(kind);
        if (!it) return this.say("Your hands tingle.");
        it.ench += 1 + (this.rnd(4) ? 0 : 1);
        it.cursed = false;
        return this.say(`Your ${this.itemName(it, 1)} gleams.`, "good");
      }
      case "harden": {
        const it = this.item(this.pick([p.armour, p.armour, p.shield].filter(Boolean)));
        this.learn(kind);
        if (!it) return this.say("Your skin tingles.");
        it.ench += 1 + (this.rnd(4) ? 0 : 1);
        it.cursed = false;
        return this.say(`Your ${this.itemName(it, 1)} feels harder.`, "good");
      }
      case "uncurse":
        this.learn(kind);
        for (const it of p.pack) it.cursed = false;
        return this.say("You feel as though someone were helping you.", "good");
      case "blink":
        this.send(p, 14);
        this.settle();
        return this.learn(kind);
      case "map": {
        const l = this.level;
        l.tiles.forEach((t, i) => {
          if (t === "S") l.tiles[i] = "+";
          if (l.tiles[i] !== "#" || N8.some(([dx, dy]) => inside((i % W) + dx, ((i / W) | 0) + dy) && !"#".includes(l.tiles[i + dx + dy * W]))) l.seen[i] = 1;
        });
        this.learn(kind);
        return this.say("A map of this level takes shape in your mind.", "good");
      }
      case "taming":
        this.learn(kind);
        if (!close.some((m) => !m.tame)) return this.say("You feel friendly.  Nobody is near enough to notice.");
        for (const m of close) if (!m.tame) this.tame(m);
        return;
      case "scare":
        this.learn(kind);
        for (const m of near) if (!m.tame && this.afflict(m, "scared", 25 + this.rnd(15))) m.asleep = false;
        return this.say(near.some((m) => !m.tame) ? "They turn and run!" : "You hear wild laughter, a long way off.");
      case "flames":
        this.learn(kind);
        this.say("The scroll goes up in a ring of fire!");
        this.ev("ring", { x: p.x, y: p.y, color: "#ff9030" });
        for (const m of close) if (!m.tame) this.scorch(m, this.roll([3 + (p.lv >> 2), 6]), "fire", p);
        for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (inside(p.x + i, p.y + j)) this.touch(p.x + i, p.y + j, "fire");
        return;
      case "summon":
        this.learn(kind);
        for (let n = 2 + this.rnd(2); n--;) this.put(this.wild(this.depth), p.x, p.y, { spawn: 1 });
        return this.say("You are not alone.", "bad");
      case "masquerade":
        this.learn(kind);
        this.say("Everyone, change places!  Everyone, change faces!");
        for (const m of near) this.polymorph(m);
        this.polymorph(p);
    }
  }
  unsure(it) { return !this.known[it.kind] && ["potion", "scroll", "wand", "ring"].includes(ITEMS[it.kind].cls) || (!it.sure && ["weapon", "armour", "shield", "ring", "wand"].includes(ITEMS[it.kind].cls)); }

  // ---- traps, and what is underfoot
  trap(x, y) { return this.level.traps.find((t) => t.x === x && t.y === y); }
  fall(why) {
    if (this.depth === DEPTHS) return this.say("The floor here is as hard as glass.");
    this.say(why);
    this.go(this.depth + 1, "fall");
  }
  step(a) {
    const t = this.trap(a.x, a.y), you = a === this.p;
    if (!t || this.flies(a) || (this.kindOf(a).phase && this.kindOf(a).fly)) return;
    const seen = you || this.sees(a);
    if (seen) t.seen = true;
    else if (t.kind !== "mirror" && this.rnd(2)) return;
    switch (t.kind) {
      case "dart":
        if (seen) this.say(`A dart hits ${this.the(a)}.`, you ? "bad" : "");
        this.hurt(a, this.roll([1, 6]), null, "a dart trap");
        return;
      case "gas":
        if (this.afflict(a, "sleep", 6 + this.rnd(6)) && seen) this.say(`Gas!  ${this.does(a, "fall", "falls")} asleep.`, you ? "bad" : "");
        return;
      case "portal":
        if (seen) this.say(`${this.does(a, "are", "is")} suddenly elsewhere.`);
        return this.send(a);
      case "snare":
        this.afflict(a, "stuck", 4 + this.rnd(4));
        if (seen) this.say(`${this.does(a, "are", "is")} caught in a snare.`, you ? "bad" : "");
        return;
      case "bell":
        if (you) {
          this.say("A bell clangs!  Everything on this level heard it.", "bad");
          for (const m of this.level.mons) m.asleep = false;
        }
        return;
      case "mirror":
        if (seen) this.say(`${this.does(a, "step", "steps")} into the mirror pool.`);
        this.level.traps = this.level.traps.filter((o) => o !== t); // (it breaks)
        return void this.polymorph(a);
      case "hole":
        if (you) return this.fall("The floor opens under you!");
        if (seen) this.say(`${this.The(a)} falls through a trapdoor.`);
        a.hp = 0;
        this.level.mons = this.level.mons.filter((m) => m !== a);
        if (this.levels[this.depth + 1]) this.levels[this.depth + 1].mons.push(a), this.landed(a);
    }
  }
  landed(a) { // on a level nobody is on
    const l = this.levels[this.depth + 1], free = l.tiles.flatMap((t, i) => (t === "." && !l.mons.some((m) => at(m.x, m.y) === i) ? [i] : [])), i = this.pick(free);
    Object.assign(a, { x: i % W, y: (i / W) | 0, hp: Math.max(1, a.max >> 1) });
  }

  // ---- a creature's turn
  flow(x, y, a) {
    const k = this.kindOf(a), key = [x, y, this.flies(a) ? 1 : 0, k.swim || k.cold ? 1 : 0, k.fire ? 1 : 0, k.phase ? 1 : 0].join();
    if (!this.flows.has(key)) this.flows.set(key, spread([at(x, y)], (i) => this.fits(a, i)));
    return this.flows.get(key);
  }
  toward(m, x, y, sign = 1) {
    const far = this.flow(x, y, m), now = far[at(m.x, m.y)];
    let best = null, d = sign > 0 ? now + 0.9 : -now - 0.5;
    if (now < 0) return this.wander(m);
    for (const [dx, dy] of N8) {
      const i = at(m.x + dx, m.y + dy), f = far[i];
      if (f < 0 || !this.fits(m, i) || this.who(m.x + dx, m.y + dy) || this.dread(m, m.x + dx, m.y + dy)) continue;
      const e = sign * f + this.random() * 0.3 + (dx && dy ? 0.1 : 0);
      if (e < d) [best, d] = [[dx, dy], e];
    }
    return best ? this.walk(m, ...best) : false;
  }
  dread(m, x, y) { // tame ones step round the traps you can see
    const t = m.tame && this.trap(x, y);
    return !!t?.seen && !this.flies(m);
  }
  wander(m) {
    const go = N8.filter(([dx, dy]) => this.fits(m, at(m.x + dx, m.y + dy)) && !this.who(m.x + dx, m.y + dy) && !this.dread(m, m.x + dx, m.y + dy));
    return go.length ? this.walk(m, ...this.pick(go)) : false;
  }
  walk(a, dx, dy) {
    const i = at(a.x + dx, a.y + dy);
    if (this.level.tiles[i] === "+" && !this.kindOf(a).phase) {
      this.level.tiles[i] = "'";
      if (a === this.p) this.ev("sound", { name: "door" });
      this.flows.clear();
    }
    this.ev("move", { id: a.id, x: a.x, y: a.y, tx: a.x + dx, ty: a.y + dy });
    a.x += dx;
    a.y += dy;
    this.step(a);
    return true;
  }
  clear(a, b) {
    const n = apart(a, b);
    return line(a.x, a.y, b.x, b.y, n - 1).every(([x, y]) => !"#S+&".includes(this.level.tiles[at(x, y)]));
  }
  think(m) {
    const p = this.p, k = MON[m.kind], l = this.level, inSight = this.vis[at(m.x, m.y)] && apart(m, p) < 10;
    if (m.asleep) {
      if (inSight && this.rnd(p.fx.unseen ? 30 : 9) === 0 && apart(m, p) < 8) m.asleep = false;
      return;
    }
    if (m.fx.sleep) return;
    if (k.regen && m.hp < m.max && !this.rnd(3)) m.hp = Math.min(m.max, m.hp + k.regen);
    else if (m.hp < m.max && !this.rnd(m.tame ? 7 : 16)) m.hp++;
    if (m.cool) m.cool--;
    if (m.shifter && inSight && !m.tame && !this.rnd(12)) {
      const was = this.the(m), to = this.shape(m), hp = m.hp, max = m.max;
      this.become(m, to);
      Object.assign(m, { hp, max, lv: 6 });
      if (this.sees(m)) this.say(`${cap(was)} ripples, and is now ${an(MON[to].name)}.`);
      return;
    }
    if (m.fx.confused && this.rnd(2)) return m.fx.stuck || k.still ? undefined : this.wander(m);
    // whom to fight: the nearest it can see
    let foe = null, near = 99;
    const seesYou = inSight && (!p.fx.unseen || apart(m, p) < 2);
    for (const o of [p, ...l.mons]) {
      if (!this.foes(m, o)) continue;
      const d = apart(m, o);
      if (d >= near || d > 9 || (o === p ? !seesYou : o.fx.unseen || (m.tame && (o.lv > m.lv + 4 || (o.asleep && MON[o.kind].still))) || !this.clear(m, o))) continue;
      [foe, near] = [o, d];
    }
    if (m.fx.scared) {
      if (m.fx.stuck || k.still) return;
      if (near < 9 || inSight) return this.toward(m, (foe ?? p).x, (foe ?? p).y, -1);
      return this.wander(m);
    }
    if (m.tame && foe && m.hp < m.max / 4 && near > 0 && this.rnd(3)) { // it knows when it is beaten
      if (!m.fx.stuck && this.toward(m, foe.x, foe.y, -1)) return;
    }
    if (foe) {
      m.goal = [foe.x, foe.y];
      if (k.power && !m.cool && near < 8 && this.rnd(3) === 0 && this.wield(m, foe, near)) return;
      if (near === 1) return this.attack(m, foe);
      if (m.fx.stuck || k.still) return;
      if (k.flit && this.rnd(2)) return this.wander(m);
      if (m.tame && (this.stay ? m.post && Math.max(Math.abs(m.x - m.post[0]), Math.abs(m.y - m.post[1])) > 4 : apart(m, p) > 9)) return this.home(m);
      return this.toward(m, foe.x, foe.y);
    }
    if (m.fx.stuck || k.still) return;
    if (m.tame) return this.home(m);
    if (m.goal && !this.kin(m) && !m.calm) { // where it last saw somebody
      if (m.x === m.goal[0] && m.y === m.goal[1]) m.goal = null;
      else if (this.rnd(20)) return this.toward(m, ...m.goal);
      else m.goal = null;
    }
    if (this.rnd(3)) this.wander(m);
  }
  home(m) {
    const [x, y] = this.stay && m.post ? m.post : [this.p.x, this.p.y], d = Math.max(Math.abs(m.x - x), Math.abs(m.y - y));
    // a treat on the way
    const treat = this.level.items.find((it) => MON[m.kind].eats && ITEMS[it.kind].treat === MON[m.kind].eats && it.left && apart(it, m) < 5 && m.hp < m.max && !this.who(it.x, it.y));
    if (treat) {
      this.toward(m, treat.x, treat.y);
      if (m.x === treat.x && m.y === treat.y) this.nibble(m, treat);
      return;
    }
    if (d > (this.stay ? 1 : 2)) return this.toward(m, x, y);
    if (!this.rnd(3)) this.wander(m);
  }
  nibble(m, it) {
    if (--it.n <= 0) this.level.items.splice(this.level.items.indexOf(it), 1);
    this.heal(m, 10);
    if (this.sees(m)) this.say(`${this.The(m)} eats ${an(ITEMS[it.kind].name)}.`);
  }
  /** its power, on somebody; false if it has no use for it now */
  wield(m, foe, near) {
    const power = MON[m.kind].power;
    if (["echo", "bleat"].includes(power) || (power === "hop" && near < 2) || (power === "spores" && near > 1) || (power === "howl" && this.rnd(4))) return false;
    if (power === "hex" && foe.tame && foe.lv < 4) return false;
    if (!["hop", "spores", "howl"].includes(power) && line(m.x, m.y, foe.x, foe.y, near).slice(0, -1).some(([x, y]) => {
      const o = this.who(x, y);
      return o && !this.foes(m, o);
    })) return false;
    this.force(m, power, foe.x, foe.y);
    m.cool = POWERS[power].cool;
    return true;
  }
  /** a creature's power, or yours in its shape */
  force(a, power, x, y) {
    const P = POWERS[power], you = a === this.p, seen = you || this.sensed(a), lv = you ? Math.max(a.lv, MON[a.form.kind].lv) : a.lv;
    const target = this.who(x, y), hitBy = (color, length, fn) => {
      let hit = null;
      this.ray(a, x, y, length, color, (i, j, b) => !!(hit = b && b !== a ? b : null));
      if (hit) {
        hit.asleep = false;
        if (you && !hit.tame) hit.angry = true;
        fn(hit);
      }
    };
    const verb = (y1, it) => seen && this.say(you ? `You ${y1}.` : `${this.The(a)} ${it}.`);
    switch (power) {
      case "fire":
      case "frost":
        verb(`breathe ${power}`, `breathes ${power}`);
        return this.blast(a, x, y, [Math.min(6, 1 + (lv >> 1) - (lv > 8 ? (lv - 8) >> 1 : 0)), P.dmg[1]], P.el, 7);
      case "spit":
        verb("spit venom", "spits venom");
        return hitBy("#90d040", 6, (b) => {
          this.hurt(b, this.roll(P.dmg), a);
          if (b.hp > 0) this.afflict(b, "poison", 10 + this.rnd(10));
        });
      case "arrow":
        verb("shoot", "shoots");
        this.ev("sound", { name: "miss" });
        return hitBy("#d8c090", 9, (b) => (this.hits(a, b, 2) ? this.hurt(b, this.roll(P.dmg) + (lv >> 2), a) : (b === this.p || you) && this.say("The arrow goes wide.")));
      case "web":
        verb("spin a web", "spins a web");
        return hitBy("#e8e8f0", 6, (b) => this.afflict(b, "stuck", 4 + this.rnd(4)) && this.sensed(b) && this.say(`${this.does(b, "are", "is")} caught in it.`, b === this.p ? "bad" : ""));
      case "gaze":
        verb("stare", "stares");
        return hitBy("#b0ff60", 6, (b) => this.afflict(b, "sleep", b === this.p ? 2 + this.rnd(2) : 5 + this.rnd(4)) && this.sensed(b) && this.say(`${this.does(b, "can't", "can't")} move!`, b === this.p ? "bad" : ""));
      case "hex":
        verb("point, and say a word", "points, and says a word");
        return hitBy("#e070f0", 7, (b) => {
          if (b === this.p && b.form) return this.hurt(b, this.roll([2, 5]), a); // (once is enough)
          this.polymorph(b);
        });
      case "howl":
        verb("howl", "howls");
        this.ev("sound", { name: "howl" });
        if (you) {
          let came = 0;
          for (const m of this.level.mons) if (!m.tame && MON[m.kind].fam === "canine" && apart(m, a) < 14) came += this.tame(m, "answers, and comes to you", true) ? 1 : 0;
          for (const m of this.level.mons) if (this.sees(m) && !m.tame && m.lv <= a.lv + 2) this.afflict(m, "scared", 12);
          if (!came) this.say("Nothing answers, but whatever is small thinks again.");
        } else for (const m of this.level.mons) if (MON[m.kind].fam === "canine" && !m.tame) Object.assign(m, { asleep: false, goal: [x, y] });
        return;
      case "spores":
        verb("puff out a cloud of spores", "puffs out a cloud of spores");
        this.ev("ring", { x: a.x, y: a.y, color: "#c8b080" });
        for (const b of [this.p, ...this.level.mons]) if (b !== a && apart(a, b) <= 2 && (you ? !b.tame : this.foes(a, b))) this.afflict(b, "confused", 8 + this.rnd(6)) && b === this.p && this.say("Your head swims.", "bad");
        return;
      case "hop": {
        const i = you ? (this.fits(a, at(x, y)) && !target && apart(a, { x, y }) <= 5 ? at(x, y) : -1) : this.nearFree(x, y, a, 3);
        if (i < 0) return this.say("You can't land there."), false;
        verb("leap", "leaps");
        this.ev("move", { id: a.id, x: a.x, y: a.y, tx: i % W, ty: (i / W) | 0 });
        [a.x, a.y] = [i % W, (i / W) | 0];
        return this.step(a);
      }
      case "echo": {
        const l = this.level, far = spread([at(a.x, a.y)], (i) => l.tiles[i] !== "#" && l.tiles[i] !== "S");
        for (let i = 0; i < W * H; i++) if (far[i] >= 0 && far[i] < 22) {
          l.seen[i] = 1;
          for (const [dx, dy] of N8) l.seen[i + dx + dy * W] = 1;
        }
        return this.say("You squeak, and hear the shape of what is round about.", "good");
      }
      case "bleat":
        this.ev("sound", { name: "bleat" });
        return this.say("Baa.");
    }
  }

  // ---- time
  pass() {
    const p = this.p;
    p.energy -= 12;
    let guard = 0;
    do this.tick();
    while (!this.over && !this.pending && (p.energy < 12 || p.fx.sleep) && guard++ < 200);
  }
  tick() {
    const p = this.p, level = this.level;
    this.turn++;
    this.flows.clear();
    if (p.fx.sleep) p.energy = Math.min(p.energy, 0);
    p.energy = Math.min(24, p.energy + this.speed(p));
    this.wear(p);
    if (this.over) return;
    // food, and getting better
    if (this.ring("fullness") ? this.turn % 3 === 0 : true) p.food -= this.ring("renewal") && this.turn % 2 ? 2 : 1;
    if (p.food === 150) this.say("You are getting hungry.", "bad");
    if (p.food === 50) this.say("You are weak with hunger.", "bad");
    if (p.food <= 0 && this.turn % 6 === 0) this.hurt(p, 1, null, "hunger");
    if (this.over) return;
    if (p.food > 0 && !p.fx.poison) {
      const slow = Math.max(2, Math.round(11 - p.lv) >> (this.ring("renewal") ? 2 : 0));
      if (this.turn % slow === 0) this.heal(p, 1);
      if (p.form && this.turn % 20 === 0) p.hp = Math.min(p.max, p.hp + 1);
      if (p.form && MON[p.form.kind].regen) this.heal(p, MON[p.form.kind].regen);
    }
    if (p.cool) p.cool--;
    if (p.form && --p.form.left <= 0) this.revert("The change wears off.");
    else if (p.form?.left === 15) this.say("You feel your own shape tugging at you.");
    for (const m of level.mons.slice()) {
      if (m.hp <= 0) continue;
      this.wear(m);
      if (m.hp <= 0) continue;
      m.energy += this.speed(m);
      while (m.energy >= 12 && m.hp > 0) {
        m.energy -= 12;
        this.think(m);
        if (this.over || this.level !== level) return;
      }
      if (this.pending) return;
    }
    if (!this.rnd(140) && level.mons.filter((m) => !m.tame).length < 16) {
      const i = this.freeSpot(16);
      if (!this.vis[i]) this.put(this.wild(this.depth), i % W, (i / W) | 0, { goal: this.rnd(2) ? [p.x, p.y] : null });
    }
  }
  /** what you can see now */
  look() {
    const p = this.p, l = this.level;
    this.vis.fill(0);
    const dark = (i) => "#S+&".includes(l.tiles[i]);
    sight(p.x, p.y, p.fx.blind ? 1 : 11, dark, (i) => {
      this.vis[i] = 1;
      l.seen[i] = 1;
    });
    for (const m of l.mons) if (this.sees(m)) this.meet(m);
  }

  // ------------------------------------------------------------- what the player does
  /** true if it took a turn */
  act(a) {
    this.events = [];
    if (this.over || (this.pending && a.type !== "choose")) return false;
    const done = this["do_" + a.type](a);
    if (done && !this.pending && !this.over) this.pass();
    if (done) this.look();
    return !!done;
  }
  do_wait() {
    this.search();
    return true;
  }
  search() {
    const p = this.p, l = this.level;
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) {
      const x = p.x + i, y = p.y + j, near = Math.abs(i) < 2 && Math.abs(j) < 2;
      if (!inside(x, y) || this.rnd(near ? 3 : 6)) continue;
      if (l.tiles[at(x, y)] === "S") {
        l.tiles[at(x, y)] = "+";
        l.seen[at(x, y)] = 1;
        this.say("You find a hidden door.", "good");
      }
      const t = this.trap(x, y);
      if (t && !t.seen && this.vis[at(x, y)]) {
        t.seen = true;
        this.say(`You find ${an(TRAPS[t.kind])}.`, "good");
      }
    }
  }
  do_move({ dx, dy }) {
    const p = this.p;
    if (p.fx.confused && this.rnd(2)) [dx, dy] = this.pick(N8);
    const x = p.x + dx, y = p.y + dy, i = at(x, y), b = inside(x, y) && this.who(x, y);
    if (b && this.foes(p, b)) {
      this.attack(p, b);
      return true;
    }
    if (p.fx.stuck) {
      this.say("You pull at what holds you.");
      if (!this.rnd(3)) p.fx.stuck = 1;
      return true;
    }
    if (!inside(x, y) || !this.fits(p, i)) {
      const t = this.level.tiles[i];
      if (t === "~" || t === "=") this.say(t === "~" ? "The water is too deep to wade." : "That is lava.  No.");
      else if (p.fx.confused) return true;
      return false;
    }
    if (b) { // change places
      if (!this.fits(b, at(p.x, p.y)) || (MON[b.kind].still && !b.tame)) return this.say(`${this.The(b)} is in the way.`), false;
      this.ev("move", { id: b.id, x: b.x, y: b.y, tx: p.x, ty: p.y });
      [b.x, b.y] = [p.x, p.y];
      if (!b.tame) this.say(`${this.The(b)} takes you for one of its own.`);
    }
    const depth = this.depth;
    this.walk(p, dx, dy);
    if (this.over || this.depth !== depth) return true;
    this.pickUp();
    if (!this.over) for (const it of this.here()) this.say(`${cap(this.aItem(it))} ${it.n > 1 ? "lie" : "lies"} here.`);
    return true;
  }
  do_get() { return this.pickUp(true) || void this.say("There is nothing here to pick up."); }
  do_stairs({ down }) {
    const p = this.p, t = this.level.tiles[at(p.x, p.y)];
    if (t !== (down ? ">" : "<")) return this.say(`There are no stairs ${down ? "down" : "up"} here.`), false;
    if (!down && this.depth === 1) return this.say("Not without the Glass Heart."), false;
    const with_ = this.level.mons.filter((m) => m.tame && apart(m, p) <= (this.stay ? 1 : 3) && !m.fx.sleep && !m.fx.stuck && !MON[m.kind].still);
    this.level.left = this.turn;
    this.go(this.depth + (down ? 1 : -1), down ? "<" : ">", with_);
    this.say(`Level ${this.depth}.` + (with_.length ? `  ${with_.map((m) => this.the(m)).join(", ").replace(/, ([^,]*)$/, " and $1")} ${with_.length > 1 ? "come" : "comes"} with you.` : ""));
    this.ev("sound", { name: "stairs" });
    return true;
  }
  needHands(what) {
    if (this.hands) return true;
    this.say(`You can't ${what} without hands.`);
    return false;
  }
  /** what using a thing means: eat, drink, read, zap, wield, wear, remove */
  verb(it) {
    const cls = ITEMS[it.kind].cls;
    return this.worn.has(it.id) ? (cls === "weapon" ? "put away" : "take off") : { food: "eat", potion: "drink", scroll: "read", wand: "zap", weapon: "wield" }[cls] ?? "wear";
  }
  do_use({ id, x, y }) {
    const p = this.p, it = this.item(id);
    if (!it) return false;
    const d = ITEMS[it.kind], verb = this.verb(it);
    switch (verb) {
      case "eat":
        this.take(it);
        p.food = Math.min(1800, p.food + d.eat);
        this.say(d.treat ? "That was good." : "That was a proper meal.");
        this.ev("sound", { name: "eat" });
        return true;
      case "drink":
        this.take(it);
        this.ev("sound", { name: "drink" });
        this.say(`You drink the ${this.itemName(it, 1)}.`);
        if (this.dose(it.kind, p)) this.learn(it.kind);
        return true;
      case "read":
        if (p.fx.blind) return this.say("You can't read in the dark."), false;
        this.take(it);
        this.say(`You read the ${this.itemName(it, 1)}.`);
        this.read(it.kind);
        return true;
      case "zap":
        if (!this.needHands("zap a wand")) return false;
        if (x === undefined) return false;
        if (p.fx.confused) [x, y] = this.pick(N8).map((v, n) => v + [p.x, p.y][n]);
        this.zap(it, x, y);
        return true;
      case "wield":
        if (!this.needHands("wield anything")) return false;
        if (this.stuckTo(p.weapon)) return false;
        p.weapon = it.id;
        this.say(`You wield the ${this.itemName(it, 1)}.`);
        this.curse(it);
        return true;
      case "wear":
        if (d.cls === "ring") {
          if (p.rings.length > 1) return this.say("You are wearing two rings already."), false;
          p.rings.push(it.id);
          if (["protection", "brawn", "selfhood"].includes(it.kind)) this.known[it.kind] = 1;
          if (this.known[it.kind]) it.sure = true;
          this.say(`You put on the ${this.itemName(it)}.`);
          if (it.kind === "selfhood") this.say("Your shape is your own to choose now.", "good");
          this.curse(it);
          return true;
        }
        if (!this.needHands("put that on") || this.stuckTo(p[d.cls])) return false;
        p[d.cls] = it.id;
        it.sure = true;
        this.say(`You put on the ${this.itemName(it)}.`);
        this.curse(it);
        return true;
      default:
        if (!this.hands && d.cls !== "ring") return this.needHands("do that");
        if (this.stuckTo(it.id)) return false;
        for (const key of ["weapon", "armour", "shield"]) if (p[key] === it.id) p[key] = 0;
        p.rings = p.rings.filter((r) => r !== it.id);
        this.say(`You ${verb} the ${this.itemName(it, 1)}.`);
        return true;
    }
  }
  curse(it) { if (it.cursed) (it.sure = true), this.say("It is cursed: it won't come off again.", "bad"); }
  stuckTo(id) {
    const it = id && this.item(id);
    if (!it?.cursed) return false;
    it.sure = true;
    this.say(`The ${this.itemName(it, 1)} won't come off.  It is cursed.`, "bad");
    return true;
  }
  do_drop({ id, all = true }) {
    const it = this.item(id);
    if (!it || (this.worn.has(id) && this.stuckTo(id))) return false;
    const out = this.take(it, all ? it.n : 1);
    this.say(`You drop ${this.aItem(out)}.`);
    this.drop(out, this.p.x, this.p.y, { left: 1 });
    return true;
  }
  do_throw({ id, x, y }) {
    const p = this.p, it = this.item(id);
    if (!it || (x === p.x && y === p.y) || (this.worn.has(id) && it.n === 1 && this.stuckTo(id))) return false;
    const out = this.take(it), d = ITEMS[it.kind], reach = Math.min(8, Math.max(Math.abs(x - p.x), Math.abs(y - p.y)));
    let hit = null;
    const path = [];
    for (const [i, j] of line(p.x, p.y, x, y, reach)) {
      if ("#S&+".includes(this.level.tiles[at(i, j)])) break;
      path.push([i, j]);
      hit = this.who(i, j);
      if (hit && (!hit.tame || (i === x && j === y))) break;
      hit = null;
    }
    const [i, j] = path.at(-1) ?? [p.x, p.y];
    this.ev("bolt", { from: [p.x, p.y], path, item: out.kind });
    this.ev("sound", { name: "miss" });
    if (d.cls === "potion") {
      this.say(`The ${this.itemName(out, 1)} shatters.`);
      this.ev("ring", { x: i, y: j, color: this.looks[out.kind][1] });
      this.ev("sound", { name: "glass" });
      if (hit) {
        if (this.dose(out.kind, hit, true)) this.learn(out.kind);
        if (hit.hp > 0 && !hit.tame && !["healing", "vigour"].includes(out.kind)) hit.angry = true, (hit.asleep = false);
      } else if (out.kind === "polymorph" && this.transmute(i, j)) this.learn(out.kind);
      return true;
    }
    if (hit && d.treat) {
      const k = MON[hit.kind];
      if (k.eats === d.treat) {
        this.say(`${this.The(hit)} eats ${an(d.name)}.`);
        if (hit.tame) this.heal(hit, 10);
        else this.tame(hit, "licks your hand", hit.lv <= p.lv + 2);
        return true;
      }
      if (hit.tame) this.say(`${this.The(hit)} is not interested.`);
    } else if (hit) {
      const bonus = (d.throw ? 1 : -4) + (out.ench || 0);
      if (this.hits(p, hit, bonus)) {
        this.say(`The ${this.itemName(out, 1)} hits ${this.the(hit)}.`);
        this.ev("sound", { name: "hit" });
        this.hurt(hit, this.roll(d.throw ?? [1, 2]) + (out.ench || 0) + Math.max(0, (this.str() - 10) >> 1), p);
        if (out.kind === "dart" && !this.rnd(3)) return true; // (it broke)
      } else this.say(`The ${this.itemName(out, 1)} misses ${this.the(hit)}.`);
      hit.asleep = false;
    }
    if (this.level.tiles[at(i, j)] === "~") return this.say("It sinks."), true;
    this.drop(out, i, j, d.throw ? {} : { left: 1 });
    return true;
  }
  do_power({ x, y }) {
    const p = this.p, power = p.form && MON[p.form.kind].power;
    if (!power) return this.say(p.form ? "This shape has no trick to it." : "You have no such powers in your own shape."), false;
    if (p.cool) return this.say("You need to get your breath back first."), false;
    if (POWERS[power].aim && (x === undefined || (x === p.x && y === p.y))) return false;
    if (this.force(p, power, x, y) === false) return false;
    p.cool = POWERS[power].cool;
    return true;
  }
  /** back to your own shape, with an effort */
  do_self() {
    if (!this.p.form) return this.say("You are yourself already."), false;
    if (this.ring("selfhood") || !this.rnd(4)) this.revert();
    else this.say("You strain to be yourself, but the shape holds.");
    return true;
  }
  do_order({ stay }) {
    if (!this.pets.length) return this.say("There is nobody here to hear you."), false;
    this.stay = stay;
    for (const m of this.pets) m.post = stay ? [m.x, m.y] : null;
    this.say(stay ? "“Stay here!”" : "“Come along!”");
    return true;
  }
  do_choose({ value }) {
    const ask = this.pending;
    this.pending = null;
    if (ask?.type === "identify") {
      const it = this.item(value) ?? this.p.pack.find((o) => this.unsure(o));
      if (it) {
        this.known[it.kind] = 1;
        for (const o of this.p.pack) if (o === it || (o.kind === it.kind && STACKS.has(ITEMS[o.kind].cls))) o.sure = true;
        this.say(`${it.letter}: ${this.itemName(it)}`, "good");
      }
    } else if (ask?.type === "form") this.assume(this.shapes(ask.top).includes(value) ? value : this.shape(this.p));
    else return false;
    return true;
  }
  /** those you may choose from: what you have met, and aren't too small for */
  shapes(top) { return Object.keys(this.met).filter((k) => k === "human" || (SHAPES.includes(k) && MON[k].lv <= top)); }

  // ---- finding the way, for the player
  /** the first step to somewhere you have seen, or null */
  wayTo(x, y) { return this.first([at(x, y)]); }
  first(goals) {
    const p = this.p, l = this.level, here = at(p.x, p.y), goal = new Set(goals.filter((i) => i !== here));
    if (!goal.size) return null;
    const bad = new Set(l.traps.filter((t) => t.seen && !goal.has(at(t.x, t.y)) && !this.flies(p)).map((t) => at(t.x, t.y)));
    for (const m of l.mons) if (this.sees(m) && (MON[m.kind].still || (!m.tame && !this.foes(m, p) && m.asleep))) bad.add(at(m.x, m.y));
    // (not over water or lava when it might not last)
    const ok = (i) => l.seen[i] && !bad.has(i) && (WALK.has(l.tiles[i]) || (this.fits(p, i) && l.tiles[i] === "~" && !p.fx.floating && (p.form?.left ?? 0) > 30));
    const from = spread([here], ok), best = [...goal].filter((i) => from[i] >= 0).sort((a, b) => from[a] - from[b])[0];
    if (best === undefined) return null;
    const back = spread([best], ok);
    let step = null, d = 1e9;
    for (const [dx, dy] of N8) {
      const i = here + dx + dy * W, e = back[i] + (dx && dy ? 0.1 : 0);
      if (back[i] >= 0 && e < d) [step, d] = [[dx, dy], e];
    }
    return step;
  }
  /** the first step to somewhere new, or null when all is explored */
  explore() {
    const l = this.level, things = l.items.filter((it) => l.seen[at(it.x, it.y)] && !it.left && it.kind !== "heart").map((it) => at(it.x, it.y));
    const edge = [];
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const i = at(x, y);
      if (l.seen[i] && WALK.has(l.tiles[i]) && N8.some(([dx, dy]) => !l.seen[i + dx + dy * W])) edge.push(i);
    }
    return this.first([...things, ...edge]);
  }
  /** the first step to the stairs, if you know where they are */
  toStairs(down) {
    const i = this.level.tiles.indexOf(down ? ">" : "<");
    return i >= 0 && this.level.seen[i] ? this.wayTo(i % W, (i / W) | 0) : null;
  }
  /** things to say about a square */
  describe(x, y) {
    const i = at(x, y), out = [], b = this.who(x, y);
    if (!inside(x, y) || !this.level.seen[i]) return ["You have not seen that part yet."];
    if (b === this.p) out.push(b.form ? `You, as ${an(MON[b.form.kind].name)}, for another ${b.form.left} turns.` : "You.");
    else if (b && this.sensed(b)) {
      const k = MON[b.kind], how = b.hp >= b.max ? "unhurt" : b.hp > b.max * 0.6 ? "scratched" : b.hp > b.max * 0.25 ? "wounded" : "almost dead";
      const state = [how, b.asleep || b.fx.sleep ? "asleep" : "", b.fx.confused && "confused", b.fx.scared && "frightened", b.fx.slow && "slowed", b.fx.fast && "hasted", b.fx.poison && "poisoned", b.fx.stuck && "caught"].filter(Boolean).join(", ");
      out.push(`${b.name ? `${b.name}, your ${k.name}` : cap(k.boss ? "the " + k.name : an(k.name))}${this.kin(b) && !b.tame ? ", who takes you for its own" : ""}: ${state}.  ${k.text}`);
      if (!b.tame && k.eats) out.push(`It might come round for ${k.eats === "meat" ? "a piece of meat" : "an apple"}.`);
    }
    for (const it of this.here(x, y)) out.push(cap(this.aItem(it)) + ".");
    const t = this.trap(x, y);
    if (t?.seen) out.push(cap(an(TRAPS[t.kind])) + (t.kind === "mirror" ? ".  Whoever steps in comes out as something else." : "."));
    out.push({ "#": "Rock.", S: "Rock.", "+": "A door.", "'": "An open door.", ".": "The floor.", '"': "Grass.", "~": "Deep water.", "=": "Lava.", "<": "Stairs up.", ">": "Stairs down.", "&": "A statue of somebody else's hero." }[this.level.tiles[i]]);
    return out;
  }
}
