// The map of a story, drawn as it is explored: which rooms there are, where they are on the
// sheet, and what leads where.  It knows nothing of the browser.
//
// A room's place is counted in steps: a room to the north is one step up, till somebody moves
// it.  What leads out of it is kept by the room it leads to, so moving either changes nothing.

export const WAYS = { n: [0, -1], ne: [1, -1], e: [1, 0], se: [1, 1], s: [0, 1], sw: [-1, 1], w: [-1, 0], nw: [-1, -1] };
export const BACK = { n: "s", ne: "sw", e: "w", se: "nw", s: "n", sw: "ne", w: "e", nw: "se", up: "down", down: "up", in: "out", out: "in" };
const WORDS = { north: "n", northeast: "ne", east: "e", southeast: "se", south: "s", southwest: "sw", west: "w", northwest: "nw", u: "up", upstairs: "up", upward: "up", upwards: "up",
  d: "down", downstairs: "down", downward: "down", downwards: "down", dn: "down", inside: "in", outside: "out", enter: "in", exit: "out", leave: "out" };
const SAID = { n: "north", ne: "northeast", e: "east", se: "southeast", s: "south", sw: "southwest", w: "west", nw: "northwest" };
const GO = /^(go|walk|run|head|travel|proceed|climb|crawl|swim|step|get)( to)?( the)? /, MOVES = /^(go|walk|run|enter|exit|climb|crawl|swim|jump|leap|cross|board|ride|follow|slide|descend|ascend|dive|fly|squeeze|leave|ring|push|press|say|touch|open)\b/;
export const sayWay = (w) => SAID[w] ?? w;

/** the way a command goes: a compass point, up, down, in, out, or its own words; null if it goes nowhere */
export function wayOf(command, before = "") {
  let c = command.toLowerCase().trim().replace(/[.\s]+$/, "").replace(/\s+/g, " ");
  if (c === "g" || c === "again") c = before.toLowerCase().trim();
  const w = c.replace(GO, "").replace(/^the /, ""), way = WORDS[w] ?? w;
  if (WAYS[way] || BACK[way]) return way;
  const first = /^(?:climb|go|walk|run) (up|down)\b/.exec(c);
  if (first) return first[1];
  if (c === "descend") return "down";
  if (c === "ascend") return "up";
  return MOVES.test(c) ? c.slice(0, 28) : null;
}
/** the commands of a line that has nothing in it but ways to go, such as "n. n. e" */
export function split(line) {
  const parts = line.split(/\s*(?:[.,]|\bthen\b)\s*/i).filter(Boolean);
  return parts.length > 1 && parts.every((p) => WAYS[wayOf(p)] || BACK[wayOf(p)]) ? parts : [line];
}

// --------------------------------------------------------------------------
// Where the player is
// --------------------------------------------------------------------------
// In version 3 the first global variable is always the room.  Later stories keep it wherever they
// like, so look for the variable whose object has the name that is on the status line.
const DARK = /^(darkness|in the dark|\(?dark\)?)\b/i;
export class Finder {
  constructor(machine) {
    this.m = machine;
    this.score = new Int32Array(240);
    this.best = -1; // the variable
    this.lit = null; // the last room that was not dark
  }
  /** {id, name}, or null if it can't be told */
  look() {
    const m = this.m, title = m.version === 3 ? m.objectName(m.global(0)) : m.screen.heading();
    let id = 0;
    if (m.version === 3) id = this.best < 1 ? m.global(0) : m.global(this.best);
    if (DARK.test(title) && /^6\./.test(this.madeBy)) return this.inDark();
    if (m.version > 3 && title) {
      const line = title.toLowerCase(), all = [];
      let top = -Infinity;
      for (let g = 0; g < 240; g++) {
        const v = m.global(g), fits = this.fit(v, line);
        this.score[g] = Math.max(-50, Math.min(50, this.score[g] + (fits ? 1 : -3)));
        if (fits) all.push([g, v]);
      }
      for (const [g, v] of all) if (this.score[g] > top) [top, this.best, id] = [this.score[g], g, v];
      // names that are not in the objects themselves: go by what is on the line
      if (!id && line.length > 1) return (this.lit = { id: "=" + this.lineName(title), name: this.lineName(title) });
    }
    if (m.version === 3) {
      const name = m.objectName(m.global(0)).toLowerCase();
      for (let g = 1; g < 240 && name; g++) this.score[g] = Math.max(-50, Math.min(50, this.score[g] + (m.global(g) === m.global(0) ? 1 : -3)));
      id = m.global(0);
    }
    const name = m.objectName(id);
    return name ? (this.lit = { id, name }) : null;
  }
  get madeBy() { // (Inform puts its version there)
    return String.fromCharCode(...this.m.original.subarray(0x3c, 0x40));
  }
  fit(v, line) {
    if (!v || v > this.m.objectCount) return false;
    const n = this.name(v);
    return n.length > 0 && line.startsWith(n) && !/[a-z0-9]/.test(line[n.length] ?? " ");
  }
  name(v) {
    this.names ??= new Map();
    if (!this.names.has(v)) this.names.set(v, this.m.objectName(v).toLowerCase());
    return this.names.get(v);
  }
  lineName(title) {
    return title.split(/\s{3,}|\s+(?:Score|Moves|Turns|Time)\b/)[0].slice(0, 60);
  }
  /** Inform calls every dark place "Darkness", but remembers the real one in another variable */
  inDark() {
    const m = this.m, at = m.version === 3 ? 0 : this.best;
    let found = null;
    if (!this.lit || typeof this.lit.id !== "number") return null;
    for (let g = 0; g < 240; g++) {
      const v = m.global(g);
      if (g === at || this.score[g] < 1 || !v || v > m.objectCount || DARK.test(m.objectName(v)) || !m.objectName(v) || m.relative(v, 0)) continue;
      if (!found || v !== this.lit.id) found = { id: v, name: m.objectName(v), dark: true };
      if (v !== this.lit.id) break;
    }
    return found;
  }
}

// --------------------------------------------------------------------------
// The sheet
// --------------------------------------------------------------------------
const NEAR = { up: [[1, -1], [-1, -1], [0, -1]], down: [[-1, 1], [1, 1], [0, 1]], in: [[1, 0], [0, -1], [0, 1], [-1, 0]], out: [[-1, 0], [0, 1], [0, -1], [1, 0]] };
export class StoryMap {
  constructor(data = null) {
    this.rooms = new Map(); // id -> {id, name, x, y, exits: {way: id}, dark, note}
    this.here = null;
    this.past = [];
    if (data) this.read(data);
  }
  read({ rooms, here }) {
    this.rooms = new Map(rooms.map((r) => [r.id, { ...r, exits: { ...r.exits } }]));
    this.here = this.rooms.has(here) ? here : null;
  }
  data() {
    return { rooms: [...this.rooms.values()], here: this.here };
  }
  /** before a change by hand: keeps what there was, for undo */
  keep() {
    this.past.push(JSON.stringify(this.data()));
    if (this.past.length > 60) this.past.shift();
  }
  undo() {
    const was = this.past.pop();
    if (!was) return false;
    const { rooms } = JSON.parse(was), now = this.rooms, here = this.here;
    this.read({ rooms, here });
    for (const r of now.values()) { // what was found since then stays
      const old = this.rooms.get(r.id);
      if (!old && r.id === here) this.rooms.set(r.id, r);
    }
    this.here = this.rooms.has(here) ? here : null;
    return true;
  }
  /** the player is in a room, having gone some way from the one before (null: put there) */
  visit({ id, name, dark = false }, way = null) {
    const from = this.rooms.get(this.here), was = this.rooms.get(id), fresh = !was;
    if (fresh) {
      const [x, y] = this.place(from, way);
      this.rooms.set(id, { id, name: dark ? "A dark place" : name, x, y, exits: {}, dark });
    } else if (was.dark && !dark) Object.assign(was, { name, dark: false });
    let linked = false;
    if (from && way && from.id !== id && from.exits[way] !== id) {
      from.exits[way] = id;
      linked = true;
    }
    const moved = this.here !== id;
    this.here = id;
    return { fresh, linked, moved };
  }
  free(x, y, but = null) {
    for (const r of this.rooms.values()) if (r !== but && Math.abs(r.x - x) < 0.95 && Math.abs(r.y - y) < 0.95) return false;
    return true;
  }
  /** where a new room goes: the way it was come to, or as near that as there is room */
  place(from, way) {
    if (!this.rooms.size) return [0, 0];
    const [x0, y0, , y1] = this.bounds();
    if (!from || !way) return [x0, y1 + 2]; // somewhere else altogether: below everything
    const v = WAYS[way], tries = v ? [v] : NEAR[way] ?? [[1, 0], [0, 1], [-1, 0], [0, -1]];
    for (const [dx, dy] of tries) if (this.free(from.x + dx, from.y + dy)) return [from.x + dx, from.y + dy];
    // no room beside it: another floor gets a part of the sheet to itself
    if (way === "down") return [from.x, y1 + 2];
    if (way === "up") return [from.x, y0 - 2];
    const [cx, cy] = [from.x + tries[0][0], from.y + tries[0][1]], around = [];
    for (let dx = -8; dx <= 8; dx++) for (let dy = -8; dy <= 8; dy++) {
      // near where it should be, rather on that side than another, and not right behind what is there
      const behind = dx * tries[0][1] === dy * tries[0][0], wrong = (Math.sign(tries[0][0]) * (dx + tries[0][0]) < 0) + (Math.sign(tries[0][1]) * (dy + tries[0][1]) < 0);
      around.push([Math.hypot(dx, dy) + wrong * 2 + behind * 0.6, dx, dy]);
    }
    around.sort((a, b) => a[0] - b[0]);
    const [, dx, dy] = around.find(([, dx, dy]) => this.free(cx + dx, cy + dy)) ?? [0, 0, 0];
    return [cx + dx, cy + dy];
  }
  move(ids, dx, dy) {
    for (const id of ids) {
      const r = this.rooms.get(id);
      r.x += dx;
      r.y += dy;
    }
  }
  /** takes the room off the map; it comes back when it is visited again */
  remove(id) {
    this.rooms.delete(id);
    for (const r of this.rooms.values()) for (const [w, to] of Object.entries(r.exits)) if (to === id) delete r.exits[w];
    if (this.here === id) this.here = null;
  }
  unlink(link) {
    delete this.rooms.get(link.a)?.exits[link.way];
    if (link.back) delete this.rooms.get(link.b)?.exits[link.back];
  }
  /** each line to draw, once: {a, way, b, back}, where back is the way from b to a if it is known */
  links() {
    const out = [], used = new Set();
    for (const r of this.rooms.values()) for (const [way, to] of Object.entries(r.exits)) {
      const t = this.rooms.get(to), key = r.id + "\n" + way;
      if (!t || used.has(key)) continue;
      used.add(key);
      // the opposite way is the one that belongs to it, else any that has no other partner
      const backs = Object.entries(t.exits).filter(([w, id]) => id === r.id && !used.has(t.id + "\n" + w)).map(([w]) => w);
      const back = backs.includes(BACK[way]) ? BACK[way] : backs.find((w) => r.exits[BACK[w]] !== t.id) ?? null;
      if (back) used.add(t.id + "\n" + back);
      out.push({ a: r.id, way, b: to, back });
    }
    return out;
  }
  /** the ways to go from one room to another, as [way, id] steps; null if none is known.  With
      guess, a way that has only been gone the other way counts too */
  path(from, to, guess = false) {
    const came = new Map([[from, null]]), queue = [from];
    while (queue.length) {
      const id = queue.shift();
      if (id === to) {
        const steps = [];
        for (let at = to; came.get(at); at = came.get(at)[0]) steps.unshift([came.get(at)[1], at]);
        return steps;
      }
      const ways = Object.entries(this.rooms.get(id)?.exits ?? {});
      if (guess) for (const r of this.rooms.values()) for (const [w, t] of Object.entries(r.exits)) if (t === id && BACK[w]) ways.push([BACK[w], r.id]);
      for (const [way, next] of ways) if (!came.has(next) && this.rooms.has(next)) {
        came.set(next, [id, way]);
        queue.push(next);
      }
    }
    return null;
  }
  /** lays every room out again from the ways between them */
  straighten() {
    const old = [...this.rooms.values()];
    this.rooms = new Map();
    for (const first of old) {
      if (this.rooms.has(first.id)) continue;
      [first.x, first.y] = this.place(null, null);
      this.rooms.set(first.id, first);
      const queue = [first];
      while (queue.length) {
        const r = queue.shift(), ways = [];
        for (const [w, to] of Object.entries(r.exits)) ways.push([w, to]);
        for (const o of old) for (const [w, to] of Object.entries(o.exits)) if (to === r.id && !r.exits[BACK[w]]) ways.push([BACK[w] ?? "in", o.id]); // (known only from the other side)
        ways.sort((a, b) => !!WAYS[b[0]] - !!WAYS[a[0]]);
        for (const [w, to] of ways) {
          const t = old.find((o) => o.id === to);
          if (!t || this.rooms.has(to)) continue;
          [t.x, t.y] = this.place(r, w);
          this.rooms.set(to, t);
          queue.push(t);
        }
      }
    }
  }
  bounds() {
    const all = [...this.rooms.values()];
    if (!all.length) return [0, 0, 0, 0];
    return [Math.min(...all.map((r) => r.x)), Math.min(...all.map((r) => r.y)), Math.max(...all.map((r) => r.x)), Math.max(...all.map((r) => r.y))];
  }
}
