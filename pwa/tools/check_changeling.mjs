#!/usr/bin/env node
// Checks Changeling's rules, without a browser: what each thing does, then whole games, some played with
// sense and some quite at random, with every kind of thing to use and every shape to be.
//
//     node pwa/tools/check_changeling.mjs [games]
import { CALLINGS, DEPTHS, ITEMS, LOOKS, MON, POWERS, SHAPES } from "../js/apps/changeling/data.js";
import { H, N8, W, WALK, at, dig, spread } from "../js/apps/changeling/dungeon.js";
import { Game } from "../js/apps/changeling/game.js";
import { LOOK, SHAPE, THING } from "../js/apps/changeling/sprites.js";

let passed = 0, failed = 0;
const ok = (v, what) => (v ? passed++ : (failed++, console.log("FAIL:", what)));
const GAMES = +process.argv[2] || 12;

// ---- the pictures and the lists
for (const k of Object.keys(MON)) ok(LOOK[k] && SHAPE[LOOK[k][0]], `${k} has a picture`);
for (const [k, rows] of [...Object.entries(SHAPE), ...Object.entries(THING)]) ok(rows.length <= 16 && rows.every((r) => r.length === rows[0].length && [8, 16].includes(r.length)), `${k}'s rows are even`);
for (const m of Object.values(MON)) ok((!m.power || POWERS[m.power]) && (!m.grow || MON[m.grow]), `${m.id}'s power and future exist`);
for (const cls of ["potion", "wand", "ring"]) ok(LOOKS[cls].length >= Object.values(ITEMS).filter((i) => i.cls === cls).length, `enough looks for each ${cls}`);

// ---- levels: the stairs can be reached, and so can everything else
{
  const r = new Game({ seed: 5 });
  for (let n = 0; n < 200; n++) {
    const depth = 1 + (n % DEPTHS), l = dig((k) => r.rnd(k), depth), far = spread([l.up], (i) => WALK.has(l.tiles[i]));
    ok(l.tiles.length === W * H && far[l.down] > 0, `level ${depth}: the way down can be reached`);
    ok(l.tiles[l.up] === "<" && (depth === DEPTHS || l.tiles[l.down] === ">"), `level ${depth}: stairs`);
    ok(l.traps.every((t) => N8.filter(([dx, dy]) => WALK.has(l.tiles[at(t.x + dx, t.y + dy)])).length > 4), `level ${depth}: one can walk round the traps`);
  }
}

// ---- an empty room to try things in
function room(more = {}) {
  const g = new Game({ seed: 11, ...more }), l = g.level;
  l.tiles.fill("#");
  for (let y = 5; y < 15; y++) for (let x = 5; x < 25; x++) l.tiles[at(x, y)] = ".";
  Object.assign(l, { mons: [], items: [], traps: [] });
  Object.assign(g.p, { x: 10, y: 10, hp: 200, max: 200 });
  g.look();
  return g;
}
const give = (g, kind, more) => g.stow(g.make(kind, more)), said = (g, s) => g.log.some((m) => m.text.includes(s));
let g = room(), m = g.put("ogre", 13, 10), it;
const wand = give(g, "charming", { charges: 9 });
g.p.lv = 12;
for (let n = 0; n < 9 && !m.tame; n++) Object.assign(m, { x: 13, y: 10 }), g.act({ type: "use", id: g.item(wand.id).id, x: 13, y: 10 });
ok(m.tame && m.name && g.known.charming, "a wand of charming makes a friend");
const name = m.name;
for (let n = 0; n < 30; n++) {
  g.polymorph(m);
  ok(m.tame && m.name === name && m.hp > 0 && m.hp <= m.max && g.fits(m, at(m.x, m.y)), "a friend is a friend in any shape");
}
g.polymorph(m, "dragon");
ok(m.kind === "dragon" && !g.foes(m, g.p), "even a dragon");
g.p.max = g.p.hp = 9999;
for (const kind of SHAPES) {
  g = room();
  g.assume(kind);
  ok(g.p.form.kind === kind && g.defence(g.p) >= 0 && g.speed(g.p) === MON[kind].sp, `you as a ${kind}`);
  const kin = g.put(kind, 14, 10);
  ok(!g.foes(kin, g.p), `a ${kind} takes you for its own`);
  if (MON[kind].power) ok(g.act({ type: "power", x: 12, y: 11 }), `a ${kind}'s power`);
  if (g.p.form) g.hurt(g.p, 9999);
  ok(!g.p.form && g.p.hp > 0 && !g.over, `the end of the ${kind}'s body is not the end of you`);
}
g = room();
g.assume("ghost");
g.p.x = 4;
ok(g.fits(g.p, at(4, 10)), "a ghost can be in a wall");
g.revert();
ok(g.p.x > 4 && g.level.tiles[at(g.p.x, g.p.y)] === ".", "and is put out of it when it is you again");
g = room();
give(g, "selfhood", { id: 900 });
g.p.rings = [900];
g.met.wolf = 1;
it = give(g, "polymorph");
g.act({ type: "use", id: it.id });
ok(g.pending?.type === "form" && !g.act({ type: "wait" }), "with shape control you are asked");
g.act({ type: "choose", value: "wolf" });
ok(g.p.form?.kind === "wolf" && !g.pending, "and get what you chose");
m = g.put("jackal", 16, 10);
g.p.cool = 0;
g.act({ type: "power" });
ok(m.tame, "a wolf's howl brings its kin");
g = room();
for (const [kind, what] of [["pony", "apple"], ["puppy", "meat"], ["sheep", "apple"], ["snake", "meat"]]) {
  m = g.put(kind, 12, 10);
  it = give(g, what);
  g.act({ type: "throw", id: it.id, x: m.x, y: m.y });
  ok(m.tame, `a ${kind} comes for ${what}`);
  g.level.mons = [];
}
m = g.put("rat", 12, 10, { fx: { sleep: 50 } });
it = give(g, "polymorph", { sure: true });
g.act({ type: "throw", id: it.id, x: m.x, y: m.y });
ok(m.kind !== "rat" && g.known.polymorph, "a thrown potion of polymorph changes whom it hits");
m = g.put("wyrm", 20, 12);
ok(!g.polymorph(m) && !g.tame(m, "", true) && m.kind === "wyrm", "but not the Glass Wyrm");
g = room();
g.level.traps.push({ x: 11, y: 10, kind: "mirror", seen: true });
g.act({ type: "move", dx: 1, dy: 0 });
ok(g.p.form && !g.level.traps.length, "a mirror pool changes you, once");
g = room();
g.drop(g.make("dagger", { ench: 0 }), 12, 10);
it = give(g, "wpoly", { charges: 3 });
g.act({ type: "use", id: it.id, x: 13, y: 10 });
ok(g.level.items.length === 1 && g.level.items[0].kind !== "dagger" && ITEMS[g.level.items[0].kind].cls === "weapon", "a wand of polymorph changes things");
g = room();
m = g.put("slime", 11, 10, { hp: 40, max: 40, fx: { sleep: 99 } });
for (let n = 0; n < 12; n++) g.hurt(m, 1, g.p);
ok(g.level.mons.length > 1, "a slime comes apart");
g = room();
m = g.put("kitten", 11, 10, { tame: true, name: "Fig" });
m.xp = 999;
while (m.xp >= 6 * (m.lv + 1) ** 2) g.grow(m);
ok(["cat", "panther"].includes(m.kind) && m.name === "Fig", "a kitten grows up");
g.level.tiles[at(g.p.x, g.p.y)] = ">";
g.act({ type: "stairs", down: true });
ok(g.depth === 2 && g.level.mons.includes(m) && !g.levels[1].mons.includes(m), "and comes down with you");
g = new Game({ seed: 3 });
g.go(DEPTHS, "<");
const heart = g.level.items.find((i) => i.kind === "heart");
Object.assign(g.p, { x: heart.x, y: heart.y });
g.level.mons = [];
g.act({ type: "get" });
ok(g.over?.won, "the Glass Heart wins it");

// ---- whole games
function sound(g, what) {
  const p = g.p, taken = new Set([at(p.x, p.y)]);
  if (!g.over && !g.fits(p, at(p.x, p.y))) throw Error(`${what}: you are in ${g.level.tiles[at(p.x, p.y)]}`);
  for (const m of g.level.mons) {
    const i = at(m.x, m.y);
    if (taken.has(i)) throw Error(`${what}: two in one place (${m.kind})`);
    taken.add(i);
    if (!g.fits(m, i)) throw Error(`${what}: a ${m.kind} in ${g.level.tiles[i]}`);
    if (!(m.hp > 0 && m.hp <= m.max) || !Number.isInteger(m.hp)) throw Error(`${what}: a ${m.kind} with ${m.hp} of ${m.max}`);
  }
  if (![p.hp, p.max, p.xp, p.gold, p.str].every(Number.isInteger)) throw Error(`${what}: ${JSON.stringify(p)}`);
  if (new Set(p.pack.map((i) => i.letter)).size !== p.pack.length || p.pack.some((i) => !(i.n > 0))) throw Error(`${what}: the bag`);
}
/** anything at all, with a bag that never runs out */
function wild(seed) {
  const g = new Game({ seed, calling: Object.keys(CALLINGS)[seed % 4] }), kinds = Object.keys(ITEMS).filter((k) => !["gold", "heart"].includes(k));
  for (let n = 0; n < 1500; n++) {
    if (g.over) {
      if (g.over.won) return g;
      g.over = null;
      g.p.hp = g.p.max;
      g.p.food = 1000;
      g.p.form = null;
      g.settle();
    }
    const p = g.p, near = () => ({ x: p.x + g.rnd(9) - 4, y: p.y + g.rnd(9) - 4 }), any = () => g.pick(p.pack)?.id;
    if (p.pack.length < 12) g.stow(g.make(g.pick(kinds)));
    if (!g.rnd(12)) g.put(g.pick(SHAPES), p.x, p.y, { tame: !g.rnd(4) });
    if (!g.rnd(90)) g.go(1 + g.rnd(DEPTHS), "<");
    const a = g.pending ? { type: "choose", value: g.rnd(2) ? g.pick(SHAPES) : any() }
      : g.pick([{ type: "use", id: any(), ...near() }, { type: "throw", id: any(), ...near() }, { type: "power", ...near() }, { type: "wait" }, { type: "drop", id: any() }, { type: "self" }, { type: "order", stay: !g.rnd(2) }, { type: "get" }, ...Array.from({ length: 6 }, () => ({ type: "move", dx: g.rnd(3) - 1, dy: g.rnd(3) - 1 }))]);
    if (a.type === "move" && !a.dx && !a.dy) continue;
    if (a.x !== undefined && (a.x < 0 || a.y < 0 || a.x >= W || a.y >= H)) continue;
    g.act(a);
    g.describe(p.x + 1, p.y);
    if (!g.over && !g.pending) sound(g, `${seed}, turn ${g.turn}, after ${JSON.stringify(a)}`);
  }
  return g;
}
/** a player with some sense: explores, fights, rests, and tries things out */
function sensible(seed, calling) {
  const g = new Game({ seed, calling, pet: seed % 2 ? "kitten" : "puppy" }), p = g.p, of = (...c) => p.pack.filter((i) => c.includes(ITEMS[i.kind].cls));
  const move = (s) => s && { type: "move", dx: s[0], dy: s[1] };
  for (let n = 0; n < 9000 && !g.over; n++) {
    if (g.pending) {
      g.act({ type: "choose", value: g.pending.type === "form" ? g.shapes(g.pending.top).sort((a, b) => MON[b].lv - MON[a].lv)[0] : undefined });
      continue;
    }
    const foes = g.foesInSight, by = foes.find((m) => Math.max(Math.abs(m.x - p.x), Math.abs(m.y - p.y)) === 1), body = p.form ?? p, low = !p.form && p.hp < p.max * 0.4, use = (it, m) => it && { type: "use", id: it.id, x: m?.x, y: m?.y };
    const worth = (i) => (ITEMS[i.kind].def ?? (ITEMS[i.kind].dmg[0] * (ITEMS[i.kind].dmg[1] + 1)) / 2) + (i.sure ? i.ench : 0);
    const better = (cls) => {
      const now = g.item(p[cls]), best = of(cls).filter((i) => i.kind !== "dart").sort((a, b) => worth(b) - worth(a))[0];
      return best && g.hands && best !== now && !(now && (now.cursed || worth(best) <= worth(now))) ? use(best) : null;
    };
    const a = (p.food < 150 && use(of("food")[0])) || (foes.length && low && use(p.pack.find((i) => ["healing", "vigour"].includes(i.kind)) ?? of("scroll")[0] ?? of("potion")[0]))
      || (foes.some((m) => m.lv >= p.lv) && g.hands && use(of("wand").find((i) => i.charges > 0 && !["mending", "whaste", "digging"].includes(i.kind)), foes[0]))
      || (by ? move([by.x - p.x, by.y - p.y]) : foes.length && move(g.wayTo(foes[0].x, foes[0].y)))
      || better("weapon") || better("armour") || better("shield") || (p.rings.length < 2 && use(of("ring").find((i) => !p.rings.includes(i.id)))) || (!p.fx.blind && use(of("scroll")[0])) || use(of("potion").find((i) => !g.known[i.kind]))
      || (body.hp < body.max * 0.75 && p.food > 300 && { type: "wait" }) || move(g.explore()) || (g.level.tiles[at(p.x, p.y)] === ">" && { type: "stairs", down: true }) || move(g.toStairs(true)) || { type: "wait" };
    if (!g.act(a)) g.act({ type: "wait" });
    if (n % 9 === 0 && !g.pending) sound(g, `${calling} ${seed}, turn ${g.turn}`);
  }
  return g;
}
const tries = (fn, what) => {
  try {
    const g = fn(), text = JSON.stringify(g);
    ok(JSON.stringify(Game.from(JSON.parse(text))) === text, `${what}: kept and read again, it is the same`);
    return g;
  } catch (e) {
    ok(false, `${what}: ${e.stack.split("\n").slice(0, 4).join("\n")}`);
    return null;
  }
};
for (let n = 1; n <= GAMES * 3; n++) tries(() => wild(n * 104729), `at random ${n}`);
for (const calling of Object.keys(CALLINGS)) {
  const depths = [];
  for (let n = 1; n <= GAMES; n++) depths.push(tries(() => sensible(n * 7919, calling), `${calling} ${n}`)?.deepest ?? 0);
  console.log(`${CALLINGS[calling].name}s got down to level ${depths.sort((a, b) => a - b).join(", ")}`);
}
console.log(`${passed} checks passed` + (failed ? `, ${failed} FAILED` : ""));
process.exit(failed ? 1 : 0);
