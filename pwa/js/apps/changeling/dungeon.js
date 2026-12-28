// Changeling's levels.  Nothing here knows of the browser.
//
// The squares: # wall, S a hidden door, + a door, ' an open one, . floor, " grass, ~ water, = lava,
// < and > stairs, & a statue.
import { DEPTHS, placeOf } from "./data.js";

export const W = 50, H = 34;
export const N8 = [[0, -1], [0, 1], [-1, 0], [1, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]];
export const at = (x, y) => y * W + x;
export const inside = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
export const WALK = new Set([".", '"', "+", "'", "<", ">"]);

/** how far each square is from a start, over those that `ok` allows; -1 for never */
export function spread(starts, ok) {
  const far = new Int16Array(W * H).fill(-1), queue = [];
  for (const s of starts) {
    far[s] = 0;
    queue.push(s);
  }
  for (let q = 0; q < queue.length; q++) {
    const i = queue[q], x = i % W, y = (i / W) | 0;
    for (const [dx, dy] of N8) {
      const nx = x + dx, ny = y + dy, n = at(nx, ny);
      if (!inside(nx, ny) || far[n] >= 0 || !ok(n)) continue;
      far[n] = far[i] + 1;
      queue.push(n);
    }
  }
  return far;
}

function rooms(rnd, t) {
  const made = [], between = (a, b) => a + rnd(b - a + 1);
  for (let n = 0; n < 160 && made.length < 11; n++) {
    const w = between(4, 10), h = between(3, 7), x = between(1, W - w - 2), y = between(2, H - h - 2);
    if (made.some((r) => x < r.x + r.w + 3 && r.x < x + w + 3 && y < r.y + r.h + 3 && r.y < y + h + 3)) continue;
    made.push({ x, y, w, h, cx: x + (w >> 1), cy: y + (h >> 1) });
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) t[at(i, j)] = ".";
  }
  const inRoom = (x, y) => made.some((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
  const ring = (x, y) => !inRoom(x, y) && made.some((r) => x >= r.x - 1 && x <= r.x + r.w && y >= r.y - 1 && y <= r.y + r.h);
  function join(a, b) {
    let x = a.cx, y = a.cy, flat = rnd(2) === 0;
    const go = () => {
      if (t[at(x, y)] === "#") t[at(x, y)] = ",";
    };
    for (let leg = 0; leg < 2; leg++, flat = !flat) {
      if (flat) while (x !== b.cx) (x += Math.sign(b.cx - x)), go();
      else while (y !== b.cy) (y += Math.sign(b.cy - y)), go();
    }
  }
  const near = (a, b) => Math.abs(a.cx - b.cx) + Math.abs(a.cy - b.cy);
  const done = [made[0]], left = made.slice(1);
  while (left.length) { // each room to the nearest that is joined
    let best = null;
    for (const a of done) for (const b of left) if (!best || near(a, b) < near(...best)) best = [a, b];
    join(...best);
    done.push(best[1]);
    left.splice(left.indexOf(best[1]), 1);
  }
  for (let n = 0; n < 3; n++) join(made[rnd(made.length)], made[rnd(made.length)]);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = at(x, y);
    if (t[i] !== ",") continue;
    const wall = (dx, dy) => t[at(x + dx, y + dy)] === "#", across = wall(-1, 0) && wall(1, 0), down = wall(0, -1) && wall(0, 1);
    t[i] = ring(x, y) && across !== down && rnd(4) ? "+" : ".";
  }
  // no two doors side by side
  for (let i = W; i < W * H - W; i++) if (t[i] === "+" && (t[i - 1] === "+" || t[i - W] === "+")) t[i] = ".";
  return made;
}

function caves(rnd, t) {
  for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) if (rnd(100) < 56) t[at(x, y)] = ".";
  for (let n = 0; n < 5; n++) {
    const was = t.slice();
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const walls = N8.filter(([dx, dy]) => was[at(x + dx, y + dy)] === "#").length;
      t[at(x, y)] = walls > 4 || (walls < 1 && n < 2) || x < 2 || y < 2 || x > W - 3 || y > H - 3 ? "#" : walls < 4 ? "." : was[at(x, y)];
    }
  }
  // only the largest cave is kept
  const seen = new Set();
  let best = [];
  for (let i = 0; i < t.length; i++) if (t[i] === "." && !seen.has(i)) {
    const far = spread([i], (n) => t[n] === "."), part = [];
    far.forEach((d, n) => d >= 0 && (part.push(n), seen.add(n)));
    if (part.length > best.length) best = part;
  }
  const keep = new Set(best);
  for (let i = 0; i < t.length; i++) if (!keep.has(i)) t[i] = "#";
  return best.length;
}

/** a new level: { tiles, up, down, traps, vault } */
export function dig(rnd, depth) {
  const place = placeOf(depth), last = depth === DEPTHS;
  for (;;) {
    const t = new Array(W * H).fill("#");
    let made = null;
    if (rnd(10) < [0, 8, 2, 5][place]) {
      if (caves(rnd, t) < 420) continue;
    } else if ((made = rooms(rnd, t)).length < 6) continue;
    const spots = () => t.flatMap((v, i) => (v === "." ? [i] : []));
    const doorway = (i) => ["+", "'", "S"].some((d) => [i - 1, i + 1, i - W, i + W].some((n) => t[n] === d));
    const roomy = (i) => t[i] === "." && !doorway(i) && N8.filter(([dx, dy]) => t[i + dx + dy * W] === ".").length > 5;
    const open = spots().filter(roomy);
    if (open.length < 60) continue;
    const up = open[rnd(open.length)], far = spread([up], (n) => WALK.has(t[n]));
    const away = open.filter((i) => far[i] >= 0).sort((a, b) => far[b] - far[a]);
    const down = away[rnd(Math.max(1, away.length >> 3))];
    if (far[down] < 18) continue;
    t[up] = "<";
    if (!last) t[down] = ">";

    // grass, water and lava, where they don't cut anything off
    const wet = [["~", '"'], ['"', "~", '"'], ["~"], ["=", "="]][place], reach = () => spread([up], (n) => WALK.has(t[n])).filter((d) => d >= 0).length;
    for (let n = 2 + rnd(4); n--;) {
      const what = wet[rnd(wet.length)], was = t.slice(), before = reach(), from = away[rnd(away.length)], blob = [from];
      const size = 6 + rnd(22);
      for (let k = 0; k < size; k++) {
        const b = blob[rnd(blob.length)], [dx, dy] = N8[rnd(4)], i = b + dx + dy * W;
        if (t[i] === "." && !blob.includes(i) && !doorway(i)) blob.push(i);
      }
      for (const i of blob) if (t[i] === "." && i !== down) t[i] = what;
      if (what !== '"' && reach() < before - blob.length) t.splice(0, t.length, ...was);
    }
    // statues
    for (let n = rnd(4); n--;) {
      const i = away[rnd(away.length)];
      if (t[i] === "." && N8.every(([dx, dy]) => t[i + dx + dy * W] === ".")) t[i] = "&";
    }
    // some doors are hidden, but never one that has to be found
    for (let i = 0; i < t.length; i++) if (t[i] === "+" && rnd(100) < 5 + depth) {
      t[i] = "S";
      if (spread([up], (n) => WALK.has(t[n]))[down] < 0) t[i] = "+";
    }
    const reached = spread([up], (n) => WALK.has(t[n]) || t[n] === "S");
    if (reached[down] < 0 || spots().some((i) => reached[i] < 0 && far[i] >= 0 && !N8.some(([dx, dy]) => "~=".includes(t[i + dx + dy * W])))) continue;

    const traps = [], KINDS = ["dart", "gas", "portal", "snare", "bell", "mirror", "mirror", ...(last ? [] : ["hole"])];
    const free = spots().filter((i) => reached[i] > 3 && !doorway(i) && i !== down && N8.filter(([dx, dy]) => ".\"".includes(t[i + dx + dy * W])).length > 5); // (one can walk round them)
    for (let n = 1 + rnd(3) + (depth >> 2); n--;) {
      const i = free.splice(rnd(free.length), 1)[0], kind = KINDS[rnd(KINDS.length)];
      if (i !== undefined) traps.push({ x: i % W, y: (i / W) | 0, kind, seen: kind === "mirror" });
    }
    return { tiles: t, up, down, traps };
  }
}

const OCTANTS = [[1, 0, 0, 1], [0, 1, 1, 0], [0, -1, 1, 0], [-1, 0, 0, 1], [-1, 0, 0, -1], [0, -1, -1, 0], [0, 1, -1, 0], [1, 0, 0, -1]];
/** calls see(index) for every square in sight from there: recursive shadowcasting */
export function sight(x0, y0, radius, dark, see) {
  see(at(x0, y0));
  for (const [xx, xy, yx, yy] of OCTANTS) (function cast(row, from, to) {
    if (from < to) return;
    for (let j = row; j <= radius; j++) {
      let blocked = false, next = from;
      for (let dx = -j; dx <= 0; dx++) {
        const l = (dx - 0.5) / (-j + 0.5), r = (dx + 0.5) / (-j - 0.5);
        if (from < r) continue;
        if (to > l) break;
        const x = x0 + dx * xx - j * xy, y = y0 + dx * yx - j * yy;
        if (!inside(x, y)) continue;
        if (dx * dx + j * j <= radius * radius + 1) see(at(x, y));
        if (blocked) {
          if (dark(at(x, y))) next = r;
          else {
            blocked = false;
            from = next;
          }
        } else if (dark(at(x, y)) && j < radius) {
          blocked = true;
          cast(j + 1, from, l);
          next = r;
        }
      }
      if (blocked) break;
    }
  })(1, 1, 0);
}

/** the squares from one to another and on past it, without the first */
export function line(x0, y0, x1, y1, length) {
  const dx = x1 - x0, dy = y1 - y0, n = Math.max(Math.abs(dx), Math.abs(dy)), out = [];
  if (n) for (let k = 1; k <= length; k++) {
    const x = Math.round(x0 + (dx * k) / n), y = Math.round(y0 + (dy * k) / n);
    if (!inside(x, y)) break;
    out.push([x, y]);
  }
  return out;
}
