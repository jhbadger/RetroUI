// The window with the map of a story: rooms as boxes that can be moved about, and what leads
// from one to another as lines that stay with them.
import { getTheme } from "../../theme.js";
import { isMono, blend } from "../../appearance.js";
import { popup } from "../../menus.js";
import { clamp, drag, h } from "../../ui.js";
import { BACK, WAYS, sayWay } from "./map.js";

const W = 112, H = 46, DX = 160, DY = 96, LINE = 13, STUB = 26; // a room, a step, a line of its name
const PORTS = { up: [0.28, -0.5], down: [-0.28, 0.5], in: [0.5, 0.28], out: [-0.5, -0.28] };
const HEADING = { up: [0, -1], down: [0, 1], in: [1, 0], out: [-1, 0] };

/** where a line leaves a room by some way, and in which direction */
function port(r, way, toward) {
  const v = WAYS[way];
  if (v) return [r.x * DX + (v[0] * W) / 2, r.y * DY + (v[1] * H) / 2, ...unit(v[0], v[1])];
  if (PORTS[way]) return [r.x * DX + PORTS[way][0] * W, r.y * DY + PORTS[way][1] * H, ...HEADING[way]];
  // no way that has a side of its own: the side that faces the other room
  const dx = (toward.x - r.x) * DX, dy = (toward.y - r.y) * DY, flat = Math.abs(dx) * H > Math.abs(dy) * W;
  return flat ? [r.x * DX + (Math.sign(dx) * W) / 2, r.y * DY, Math.sign(dx), 0] : [r.x * DX, r.y * DY + ((Math.sign(dy) || 1) * H) / 2, 0, Math.sign(dy) || 1];
}
const unit = (x, y) => [x / Math.hypot(x, y), y / Math.hypot(x, y)];
/** a line's curve: [x0, y0, x1, y1, x2, y2, x3, y3] */
function curve(a, link, b) {
  const p = port(a, link.way, b), q = port(b, link.back ?? BACK[link.way] ?? "", a), far = Math.hypot(q[0] - p[0], q[1] - p[1]), k = clamp(far / 3, 8, STUB * 3);
  return [p[0], p[1], p[0] + p[2] * k, p[1] + p[3] * k, q[0] + q[2] * k, q[1] + q[3] * k, q[0], q[1]];
}
const along = (c, t) => [0, 1].map((i) => (1 - t) ** 3 * c[i] + 3 * (1 - t) ** 2 * t * c[2 + i] + 3 * (1 - t) * t * t * c[4 + i] + t ** 3 * c[6 + i]);

/** changed() is called when the map is to be kept; walk(id) when a room is tapped twice */
export function MapView(map, { changed, walk, menu }) {
  const canvas = h("canvas.if-map", { tabIndex: 0, ariaLabel: "The map" }), g = canvas.getContext("2d");
  let zoom = 1, ox = 0, oy = 0, w = 0, ht = 0, frame = 0, chosen = new Set(), link = null, band = null, lifted = false;
  const el = h("div.if-map-room", canvas);
  const at = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const inside = (x, y) => [(x - ox) / zoom, (y - oy) / zoom];
  const soon = () => (frame ||= requestAnimationFrame(() => ((frame = 0), draw(g, w, ht, ox, oy, zoom))));

  // ------------------------------------------------------------- drawing
  function words(c, name) {
    const out = [""];
    for (const word of name.split(/\s+/)) {
      const longer = out.at(-1) ? out.at(-1) + " " + word : word;
      if (c.measureText(longer).width <= W - 10 || !out.at(-1)) out[out.length - 1] = longer;
      else out.push(word);
    }
    if (out.length > 3) out.splice(2, out.length, out[2] + "…");
    return out.map((s) => {
      while (s.length > 2 && c.measureText(s).width > W - 6) s = s.slice(0, -2) + "…";
      return s;
    });
  }
  function draw(c, wide, high, x, y, k, all = true) {
    const t = getTheme(), { field, field_fg: ink, select, select_fg: lit } = t.colors, mono = isMono(t), dpr = c === g ? devicePixelRatio || 1 : 1, { family } = t.font("small");
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.fillStyle = field;
    c.fillRect(0, 0, wide, high);
    c.translate(x, y);
    c.scale(k, k);
    c.lineJoin = c.lineCap = "round";
    c.textAlign = "center";
    c.textBaseline = "middle";
    const label = (s, px, py) => {
      c.font = `10px ${family}`;
      const n = c.measureText(s).width + 4;
      c.fillStyle = field;
      c.fillRect(px - n / 2, py - 6, n, 12);
      c.fillStyle = ink;
      c.fillText(s, px, py + 0.5);
    };
    const ends = [];
    for (const l of map.links()) {
      const a = map.rooms.get(l.a), b = map.rooms.get(l.b), q = curve(a, l, b), on = all && link && link.a === l.a && link.way === l.way;
      c.strokeStyle = c.fillStyle = on && !mono ? select : ink;
      c.lineWidth = on ? 4 : 1.5;
      c.setLineDash(WAYS[l.way] || WAYS[l.back] ? [] : [5, 4]);
      c.beginPath();
      c.moveTo(q[0], q[1]);
      c.bezierCurveTo(...q.slice(2));
      c.stroke();
      c.setLineDash([]);
      if (!l.back) { // nobody has come back that way yet
        const [vx, vy] = unit(q[6] - q[4] || 0.01, q[7] - q[5]), [ax, ay] = [q[6] - vx * 2, q[7] - vy * 2];
        c.beginPath();
        c.moveTo(ax, ay);
        c.lineTo(ax - vx * 10 - vy * 5, ay - vy * 10 + vx * 5);
        c.lineTo(ax - vx * 10 + vy * 5, ay - vy * 10 - vx * 5);
        c.fill();
      }
      if (!WAYS[l.way]) ends.push([l.way, ...along(q, l.back ? 0.22 : 0.42)]);
      if (l.back && !WAYS[l.back]) ends.push([l.back, ...along(q, 0.78)]);
    }
    for (const [s, px, py] of ends) label(s, px, py);
    for (const r of map.rooms.values()) {
      const px = r.x * DX - W / 2, py = r.y * DY - H / 2, here = r.id === map.here && all, on = all && chosen.has(r.id);
      if (on && lifted) {
        c.fillStyle = mono ? ink : "rgba(0,0,0,0.3)";
        c.fillRect(px + 4, py + 4, W, H);
      }
      c.fillStyle = here ? select : mono ? field : blend(field, ink, 0.07);
      c.fillRect(px, py, W, H);
      c.strokeStyle = ink;
      c.lineWidth = on ? 3 : 1.2;
      c.strokeRect(px, py, W, H);
      c.fillStyle = here ? lit : ink;
      c.font = `${here ? "bold " : ""}11px ${family}`;
      const s = words(c, r.name);
      s.forEach((line, i) => c.fillText(line, r.x * DX, r.y * DY + (i - (s.length - 1) / 2) * LINE + 0.5));
      if (r.note) { // a corner turned down
        c.beginPath();
        c.moveTo(px + W - 10, py);
        c.lineTo(px + W, py + 10);
        c.lineTo(px + W, py);
        c.fill();
      }
    }
    if (band && all) {
      c.lineWidth = 1 / k;
      c.setLineDash([4 / k, 3 / k]);
      c.strokeStyle = ink;
      c.strokeRect(...band);
      c.setLineDash([]);
    }
  }
  function picture(scale = 2) {
    const [x0, y0, x1, y1] = map.bounds(), m = 24, c = document.createElement("canvas"), k = Math.min(scale, 8000 / ((x1 - x0) * DX + W + m * 2), 8000 / ((y1 - y0) * DY + H + m * 2));
    c.width = ((x1 - x0) * DX + W + m * 2) * k;
    c.height = ((y1 - y0) * DY + H + m * 2) * k;
    draw(c.getContext("2d"), c.width, c.height, (m + W / 2 - x0 * DX) * k, (m + H / 2 - y0 * DY) * k, k, false);
    return c;
  }

  // ------------------------------------------------------------- where one looks
  function zoomAt(k, x = w / 2, y = ht / 2) {
    k = clamp(k, 0.2, 3);
    [ox, oy] = [x - ((x - ox) / zoom) * k, y - ((y - oy) / zoom) * k];
    zoom = k;
    soon();
  }
  function centre(id = map.here) {
    const r = map.rooms.get(id);
    if (!r) return;
    [ox, oy] = [w / 2 - r.x * DX * zoom, ht / 2 - r.y * DY * zoom];
    soon();
  }
  function fit() {
    const [x0, y0, x1, y1] = map.bounds(), wide = (x1 - x0) * DX + W + 40, high = (y1 - y0) * DY + H + 40;
    zoom = clamp(Math.min(w / wide, ht / high), 0.2, 1.25);
    [ox, oy] = [w / 2 - ((x0 + x1) / 2) * DX * zoom, ht / 2 - ((y0 + y1) / 2) * DY * zoom];
    soon();
  }
  /** brings the player's room into sight, if it is not */
  function follow() {
    const r = map.rooms.get(map.here);
    if (!r || !w || held) return soon();
    const x = r.x * DX * zoom + ox, y = r.y * DY * zoom + oy, mx = Math.min((W / 2) * zoom + 12, w / 2), my = Math.min((H / 2) * zoom + 12, ht / 2);
    if (x < mx || y < my || x > w - mx || y > ht - my) centre();
    soon();
  }

  // ------------------------------------------------------------- the pointer
  const roomAt = (x, y) => {
    const [px, py] = inside(x, y);
    return [...map.rooms.values()].findLast((r) => Math.abs(px - r.x * DX) <= W / 2 && Math.abs(py - r.y * DY) <= H / 2) ?? null;
  };
  const linkAt = (x, y, near) => {
    const [px, py] = inside(x, y);
    let best = null, least = near / zoom;
    for (const l of map.links()) {
      const q = curve(map.rooms.get(l.a), l, map.rooms.get(l.b));
      for (let t = 0; t <= 1; t += 0.04) {
        const [cx, cy] = along(q, t), d = Math.hypot(cx - px, cy - py);
        if (d < least) [best, least] = [l, d];
      }
    }
    return best;
  };
  let held = null, last = [0, null]; // what the pointer is doing; the tap before
  const fingers = new Map();
  function letGo(back = false) {
    clearTimeout(held?.timer);
    if (back && held?.from) for (const [id, [x, y]] of held.from) Object.assign(map.rooms.get(id) ?? {}, { x, y });
    held = band = null;
    lifted = false;
    soon();
  }
  function openMenu(x, y) {
    const r = canvas.getBoundingClientRect(), room = roomAt(x, y);
    if (room && !chosen.has(room.id)) chosen = new Set([room.id]);
    link = room ? null : linkAt(x, y, 12);
    if (!room) chosen.clear();
    soon();
    popup(menu({ room, link }), r.left + x, r.top + y, { sticky: true });
  }
  canvas.addEventListener("pointerdown", (e) => {
    canvas.focus({ preventScroll: true });
    if (e.button || (e.ctrlKey && e.pointerType === "mouse")) return;
    e.preventDefault();
    const [x, y] = at(e);
    fingers.set(e.pointerId, [x, y]);
    if (fingers.size === 2) { // two fingers: closer and farther
      letGo(true);
      const [a, b] = [...fingers.values()];
      held = { pinch: Math.hypot(a[0] - b[0], a[1] - b[1]), zoom, mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] };
    } else if (fingers.size === 1) {
      const room = roomAt(x, y);
      held = { room, x, y, moved: false, ox, oy, shift: e.shiftKey, touch: e.pointerType !== "mouse" };
      if (room) {
        if (e.shiftKey) chosen.has(room.id) ? chosen.delete(room.id) : chosen.add(room.id);
        else if (!chosen.has(room.id)) chosen = new Set([room.id]);
        link = null;
        for (const id of chosen) { // on top of the others
          const r = map.rooms.get(id);
          map.rooms.delete(id);
          if (r) map.rooms.set(id, r);
        }
        held.from = [...chosen].map((id) => [id, [map.rooms.get(id).x, map.rooms.get(id).y]]);
      }
      if (held.touch) held.timer = setTimeout(() => {
        letGo(true);
        fingers.clear();
        openMenu(x, y);
      }, 550);
      soon();
    }
    drag(e, (ev) => moved(ev), (ev) => up(ev));
  });
  function moved(e) {
    if (!fingers.has(e.pointerId) || !held) return;
    const [x, y] = at(e);
    fingers.set(e.pointerId, [x, y]);
    if (held.pinch) {
      if (fingers.size < 2) return;
      const [a, b] = [...fingers.values()], mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      ox += mid[0] - held.mid[0];
      oy += mid[1] - held.mid[1];
      held.mid = mid;
      return zoomAt((held.zoom * Math.hypot(a[0] - b[0], a[1] - b[1])) / held.pinch, ...mid);
    }
    const dx = x - held.x, dy = y - held.y;
    if (!held.moved) {
      if (Math.hypot(dx, dy) < (held.touch ? 9 : 4)) return;
      held.moved = true;
      clearTimeout(held.timer);
      if (held.room && !held.from.length) held.room = null;
      if (held.room) {
        map.keep();
        lifted = true;
      }
    }
    if (held.room) for (const [id, [rx, ry]] of held.from) Object.assign(map.rooms.get(id) ?? {}, { x: rx + dx / zoom / DX, y: ry + dy / zoom / DY });
    else if (held.shift) {
      const [a, b] = inside(held.x, held.y), [c, d] = inside(x, y);
      band = [Math.min(a, c), Math.min(b, d), Math.abs(c - a), Math.abs(d - b)];
    } else [ox, oy] = [held.ox + dx, held.oy + dy];
    soon();
  }
  function up(e) {
    if (!fingers.delete(e.pointerId) || !held) return;
    const { room, moved, shift, x, y, touch, from } = held, now = band;
    if (held.pinch) return void (fingers.size || letGo());
    if (e.type === "pointercancel") {
      if (moved && room) map.past.pop();
      return letGo(true);
    }
    letGo();
    if (moved && room) {
      const [, [fx, fy]] = from[0], r = map.rooms.get(from[0][0]);
      if (r) { // all by the same amount, so that they stay as they are to each other
        const nx = Math.round(r.x * 4) / 4, ny = Math.round(r.y * 4) / 4, same = nx === fx && ny === fy;
        for (const [id, [rx, ry]] of from) Object.assign(map.rooms.get(id) ?? {}, { x: rx + nx - fx, y: ry + ny - fy });
        if (same) map.past.pop();
      }
      changed();
    } else if (moved && now) {
      const [bx, by, bw, bh] = now;
      chosen = new Set([...map.rooms.values()].filter((r) => r.x * DX >= bx && r.x * DX <= bx + bw && r.y * DY >= by && r.y * DY <= by + bh).map((r) => r.id));
    } else if (!moved && !shift) {
      const time = performance.now();
      if (room) {
        chosen = new Set([room.id]);
        if (last[1] === room.id && time - last[0] < 400) {
          last = [0, null];
          return walk(room.id);
        }
        last = [time, room.id];
      } else {
        chosen.clear();
        link = linkAt(x, y, touch ? 14 : 7);
        last = [0, null];
      }
    }
    soon();
  }
  canvas.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (held?.touch || e.pointerType === "touch") return; // (a long press has its own clock)
    openMenu(...at(e));
  });
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) return zoomAt(zoom * Math.exp(-e.deltaY / 200), ...at(e));
    ox -= e.shiftKey ? e.deltaY : e.deltaX;
    oy -= e.shiftKey ? 0 : e.deltaY;
    soon();
  }, { passive: false });
  const tip = h("div.if-note", { hidden: true });
  el.append(tip);
  canvas.addEventListener("pointermove", (e) => {
    const [x, y] = at(e), l = e.buttons ? null : roomAt(x, y);
    tip.hidden = !l?.note;
    if (l?.note) {
      tip.textContent = l.note;
      Object.assign(tip.style, { left: Math.min(x + 12, w - 190) + "px", top: y + 16 + "px" });
    }
  });
  canvas.addEventListener("pointerleave", () => (tip.hidden = true));

  let first = true;
  new ResizeObserver(() => {
    const dpr = devicePixelRatio || 1, [ow, oh] = [w, ht];
    [w, ht] = [el.clientWidth, el.clientHeight];
    if (!w || !ht) return;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(ht * dpr);
    if (first) centre();
    else [ox, oy] = [ox + (w - ow) / 2, oy + (ht - oh) / 2];
    first = false;
    draw(g, w, ht, ox, oy, zoom);
  }).observe(el);

  return Object.defineProperties(el, Object.getOwnPropertyDescriptors({
    canvas, redraw: soon, follow, fit, centre, picture,
    zoom: (k) => zoomAt(zoom * k), actual: () => zoomAt(1),
    get chosen() { return [...chosen].filter((id) => map.rooms.has(id)); },
    set chosen(ids) { chosen = new Set(ids); soon(); },
    get link() { return link; },
    set link(l) { link = l; soon(); },
    /** where a room is on the screen, for the tests */
    spot: (id) => {
      const r = map.rooms.get(id), b = canvas.getBoundingClientRect();
      return r && [b.left + r.x * DX * zoom + ox, b.top + r.y * DY * zoom + oy];
    },
    says: (l) => `${sayWay(l.way)} from ${map.rooms.get(l.a).name} to ${map.rooms.get(l.b).name}`,
  }));
}
