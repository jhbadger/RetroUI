// Draws the theatre: the scenery in its grooves, the actors on their wires, the lights and the fires.
import { figure } from "./figures.js";
import { chance, print } from "./ink.js";
import { colorIn, paintName, where } from "./play.js";
import { HOLE, scene, tableauCurtain, theatreFront } from "./scenery.js";

export const HOUSE = { w: 1240, h: 900 };
const FEET = [536, 512, 490], SIZE = [1.16, 1.08, 1], DEPTH = [0.18, 0.36, 0.54]; // by row, in front first
const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t)), clamp01 = (t) => Math.max(0, Math.min(1, t));

// ---- pictures kept ready, printed at the size they are shown ----------------------------------------------
export class Prints {
  constructor() {
    this.kept = new Map();
    this.version = 0;
  }
  clear() {
    this.kept.clear();
    this.version++;
  }
  // items printed in a box [x, y, w, h] of their own measure, at `k` pixels to one
  get(key, items, [x, y, w, h], k, colorOf, cut = 0, shadow = 0) {
    k = Math.max(0.2, Math.ceil(k * 20) / 20);
    const id = `${key}@${k}`;
    let c = this.kept.get(id);
    if (c) return c;
    c = document.createElement("canvas");
    c.width = Math.ceil(w * k);
    c.height = Math.ceil(h * k);
    const g = c.getContext("2d");
    g.scale(k, k);
    g.translate(-x, -y);
    print(g, items, colorOf, { cut });
    if (shadow) { // the cardboard throws one on what is behind it
      const s = document.createElement("canvas"), q = s.getContext("2d");
      s.width = c.width;
      s.height = c.height;
      q.shadowColor = "#0008";
      q.shadowBlur = 5 * k;
      q.shadowOffsetX = shadow * k;
      q.shadowOffsetY = shadow * 0.3 * k;
      q.drawImage(c, 0, 0);
      c = s;
    }
    if (this.kept.size > 160) this.kept.delete(this.kept.keys().next().value);
    this.kept.set(id, c);
    return c;
  }
}
// The paper a figure is cut from; the sun, the moon and the snickersnee want a taller piece.
const BOX = [-190, -245, 390, 262], TALL = [-190, -460, 390, 477], boxOf = (look) => (["axe", "plumes"].includes(look.prop) || look.hat === "stars" || ["sun", "moon", "elephant", "ptah", "stone", "mourner"].includes(look.thing) ? TALL : BOX);
export function figurePrint(prints, play, who, dress, pose, k) {
  const c = play.cast.get(who), look = c?.looks[dress] || c?.looks[""];
  if (!look) return null;
  return prints.get(`f:${who}:${dress}:${pose}`, figure(look, pose).items, boxOf(look), k, colorIn(play, paintName(who, dress)), 2.6, 5);
}

// ---- one moment of the play -------------------------------------------------------------------------------
// view: {x, y, k}: where the house is on the canvas, and how big; lean, from -1 to 1, is where you sit;
// marks: {who: true} the actors to point out;  fx: [{name, at}] what is burning.
export function drawHouse(g, prints, play, st, { x, y, k, dpr }, { now = 0, lean = 0, speaking = null, spokeAt = 0, fx = [], marks = null, wires = true, calm = false, name = "" } = {}) {
  const px = k * dpr, spots = [];
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  g.save();
  g.beginPath();
  g.rect(HOLE.x - 2, HOLE.y - 8, HOLE.w + 4, HOLE.h + 10);
  g.clip();
  g.translate(HOLE.x, HOLE.y);
  const boom = fx.find((f) => f.name === "explosion" && now - f.at < 1.6);
  if (boom && !calm) g.translate(Math.sin(now * 71) * 9 * (1 - (now - boom.at) / 1.6), Math.cos(now * 57) * 6 * (1 - (now - boom.at) / 1.6));
  g.fillStyle = "#241c18";
  g.fillRect(-20, -20, 1040, 600);
  const put = (c, box, bx, by, s, flip = 1, turn = 0) => {
    g.save();
    g.translate(bx, by);
    if (turn) g.rotate(turn);
    g.scale(s * flip, s);
    g.drawImage(c, box[0], box[1], box[2], box[3]);
    g.restore();
  };
  const shown = st.scene && scene(st.scene), since = st.sceneAt === null || st.sceneAt === undefined ? 9 : now - st.sceneAt;
  if (shown) {
    const old = st.before && since < 1.2 && scene(st.before), slide = -lean * 26;
    const colors = (s) => colorIn(play, "scene:" + s.name), back = (s, dy) => put(prints.get("b:" + s.name, s.back.items, [0, 0, 1000, 505], px * 0.96, colors(s)), [0, 0, 1000, 505], 20 + slide * 0.9, dy, 0.96);
    boards(g, slide);
    if (old) back(old, 0);
    back(shown, old || since < 1 ? -500 * (1 - ease(since / 1.1)) : 0); // it comes down on its roller
    if (st.weather || fx.length) behind(g, fx, now);
    const wing = (s, dx, foot, size, move, out) => {
      const b = [-12, -6, 222, 574], c = prints.get("w:" + s.name, s.wing.items, b, px * size, colors(s), 2, 7), go = move * slide;
      put(c, b, dx + go - out * 260, foot - 560 * size, size);
      put(c, b, 1000 - dx + go + out * 260, foot - 560 * size, size, -1);
    };
    const wings = (dx, foot, size, move) => {
      if (old) wing(old, dx, foot, size, move, ease(since / 0.9));
      wing(shown, dx, foot, size, move, old || since < 1 ? 1 - ease((since - 0.35) / 0.9) : 0);
    };
    const border = (dy, size, move) => put(prints.get("t:" + shown.name, shown.border.items, [-40, -70, 1080, 190], px * size, colors(shown), 0, 6), [-40, -70, 1080, 190], 500 - 500 * size + move * slide, dy, size);
    border(-6, 1, 0.7);
    wings(42, 506, 0.92, 0.62);
    const actors = Object.entries(st.actors).filter(([, a]) => a.x !== -50 && !(a.gone && !where(a, now).moving)).sort((p, q) => q[1].row - p[1].row || (q[1].side === 0) - (p[1].side === 0));
    if (since > 0.7) for (const [who, a] of actors) actor(who, a, slide);
    wings(-26, 556, 1, 0.12);
    border(-26, 1.12, 0.2);
  } else boards(g, 0);

  function actor(who, a, slide) {
    const w = where(a, now), look = play.cast.get(who)?.looks[a.dress] || play.cast.get(who)?.looks[""];
    if (!look) return;
    const s = SIZE[a.row] * look.size, foot = FEET[a.row], ax = w.x * 10 + slide * DEPTH[a.row];
    const c = figurePrint(prints, play, who, a.dress, w.fight !== undefined ? "fight" : a.pose, px * s);
    if (wires && w.y === 0 && !a.fallen) { // the wire it is pushed on by
      g.strokeStyle = "#3a322c";
      g.lineWidth = 2.4;
      g.beginPath();
      g.moveTo(ax, foot + 1);
      g.lineTo(a.side > 0 || (a.side === 0 && w.x > 50) ? 1010 : -10, foot + 1);
      g.stroke();
    } else if (wires && w.y > 0) {
      g.strokeStyle = "#3a322c";
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(ax, foot - w.y * 380 - 190 * s);
      g.lineTo(ax, -20);
      g.stroke();
    }
    let turn = 0, dy = 0;
    if (w.moving && w.fight === undefined && w.y === 0) turn = Math.sin(now * 13) * 0.022;
    if (speaking === who) { // a figure that speaks is shaken a little, so that one knows
      const t = now - spokeAt;
      turn = Math.sin(t * 11) * 0.035 * Math.max(0.25, 1 - t / 3);
      dy = -Math.abs(Math.sin(t * 5.5)) * 4;
    }
    if (w.fight !== undefined) turn = Math.sin(w.fight * Math.PI * 7) * 0.08 * a.face;
    const down = a.fallen ? (a.fellAt === null || a.fellAt === undefined ? 1 : ease((now - a.fellAt) / 0.6)) : 0;
    turn -= down * (look.thing ? 1.25 : 1.48) * a.face;
    g.save();
    if (w.y < 0) { // through the trap
      g.beginPath();
      g.rect(-40, -200, 1080, foot + 202);
      g.clip();
    }
    const base = foot + dy - w.y * (w.y > 0 ? 380 : 235 * s) - down * (look.thing ? 46 : 9) * s;
    put(c, boxOf(look), ax, base, s, a.face, turn);
    g.restore();
    if (marks?.[who]) {
      g.strokeStyle = "#fff6c8";
      g.lineWidth = 3;
      g.setLineDash([7, 6]);
      g.strokeRect(ax - 62 * s, base - 215 * s, 124 * s, 222 * s);
      g.setLineDash([]);
    }
    if (!a.gone) spots.push({ who, x: ax + HOLE.x, y: base + HOLE.y, s, down, look });
    if (Object.values(play.paint[paintName(who, a.dress)] || {}).some((v) => v?.startsWith("foil:")) || Object.values(look.colors).some((v) => v?.startsWith?.("foil:") && play.coloured)) twinkle(g, ax, base, s, now, who.length * 7);
  }

  light(g, st, now);
  weather(g, st.weather, now);
  before(g, fx, now, calm);
  // the curtain
  const up = st.curtainAt === null || st.curtainAt === undefined ? (st.curtain ? 0 : 1) : st.curtain ? 1 - ease((now - st.curtainAt) / 1.7) : ease((now - st.curtainAt) / 1.7);
  if (up < 1) g.drawImage(prints.get("curtain", tableauCurtain().items, [0, 0, 1000, 562], px, colorIn(play, "front")), -3, -585 * up, 1006, 565);
  g.restore();
  g.drawImage(prints.get("front", theatreFront().items, [0, 0, HOUSE.w, HOUSE.h], px, colorIn(play, "front")), 0, 0, HOUSE.w, HOUSE.h);
  footlights(g, now);
  if (name) {
    g.fillStyle = "#1d1815";
    g.textAlign = "center";
    g.textBaseline = "middle";
    let size = 27;
    do g.font = `bold ${size}px "Bodoni 72", Didot, "Playfair Display", "Times New Roman", Times, serif`;
    while (g.measureText(name).width > 318 && --size > 9);
    g.fillText(name, 620, 43);
  }
  g.restore();
  return spots;
}
function boards(g, slide) {
  g.fillStyle = "#b08a5a";
  g.fillRect(-20, 440, 1040, 130);
  const grad = g.createLinearGradient(0, 470, 0, 560);
  grad.addColorStop(0, "#0007");
  grad.addColorStop(1, "#0000");
  g.fillStyle = grad;
  g.fillRect(-20, 440, 1040, 130);
  g.strokeStyle = "#4a3420";
  g.lineWidth = 1;
  g.beginPath();
  for (let i = -6; i <= 34; i++) {
    g.moveTo(500 + (i * 36 - 500) * 0.93 + slide * 0.6, 470);
    g.lineTo(i * 36, 562);
  }
  for (const v of [497, 520, 544]) { // the grooves
    g.moveTo(-10, v);
    g.lineTo(1010, v);
  }
  g.stroke();
}
function twinkle(g, x, y, s, now, seed) {
  const r = chance(seed * 131 + 7);
  g.fillStyle = "#fffbe0";
  for (let i = 0; i < 5; i++) {
    const a = x + (r() - 0.5) * 46 * s, b = y - (60 + r() * 120) * s, t = Math.sin(now * (1.7 + r() * 2) + r() * 6);
    if (t < 0.6) continue;
    const n = (t - 0.6) * 17 * s;
    g.beginPath();
    for (let j = 0; j < 8; j++) g.lineTo(a + Math.cos(j * 0.785) * (j % 2 ? n * 0.2 : n), b + Math.sin(j * 0.785) * (j % 2 ? n * 0.2 : n));
    g.fill();
  }
}

// ---- light, fire and weather -------------------------------------------------------------------------------
const TINT = { dawn: "#f6c9b4", night: "#6f86c8", dark: "#4b5480", candle: "#e6ae66" };
function light(g, st, now) {
  g.save();
  if (st.light !== "day") {
    g.globalCompositeOperation = "multiply";
    let tint = TINT[st.light];
    if (st.light === "dusk") { // violet above, and the last of the sun below
      tint = g.createLinearGradient(0, 0, 0, 480);
      tint.addColorStop(0, "#c8a8dc");
      tint.addColorStop(0.55, "#f4b9b4");
      tint.addColorStop(1, "#ffc890");
    }
    g.fillStyle = tint;
    g.fillRect(-40, -40, 1080, 640);
  }
  g.globalCompositeOperation = "soft-light"; // the footlights, which are candles
  const glow = g.createLinearGradient(0, 560, 0, 120), f = 0.42 + 0.05 * Math.sin(now * 7) + 0.03 * Math.sin(now * 17);
  glow.addColorStop(0, `rgba(255,224,150,${f})`);
  glow.addColorStop(1, "rgba(255,224,150,0)");
  g.fillStyle = glow;
  g.fillRect(-40, -40, 1080, 640);
  g.restore();
}
function footlights(g, now) {
  for (let i = 0; i < 12; i++) {
    const x = 160 + i * 83.6, y = HOLE.y + HOLE.h + 2, f = 1 + 0.12 * Math.sin(now * 9 + i * 2.1) + 0.08 * Math.sin(now * 23 + i);
    const glow = g.createRadialGradient(x, y - 8, 0, x, y - 8, 46 * f);
    glow.addColorStop(0, "#ffe9a0aa");
    glow.addColorStop(1, "#ffe9a000");
    g.fillStyle = glow;
    g.fillRect(x - 50, y - 58, 100, 70);
    g.fillStyle = "#ffd35a";
    g.beginPath();
    g.ellipse(x, y - 9 * f, 3.4, 8 * f, 0, 0, 7);
    g.fill();
    g.fillStyle = "#c9bda4";
    g.strokeStyle = "#1d1815";
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(x - 17, y + 8);
    g.quadraticCurveTo(x - 16, y - 9, x, y - 9);
    g.quadraticCurveTo(x + 16, y - 9, x + 17, y + 8);
    g.closePath();
    g.fill();
    g.stroke();
  }
}
function weather(g, kind, now) {
  if (!kind) return;
  const r = chance(99);
  g.save();
  g.strokeStyle = "#e8f0ff";
  g.fillStyle = kind === "petals" ? "#ffd9de" : "#ffffff";
  g.lineWidth = 1.5;
  g.globalAlpha = kind === "rain" ? 0.55 : 0.95;
  g.beginPath();
  for (let i = 0; i < 130; i++) {
    const a = r() * 1100, b = r() * 600, v = kind === "rain" ? 760 + r() * 260 : 52 + r() * 34, y = ((b + now * v) % 600) - 20, x = a - (kind === "rain" ? (y * 0.22) : 0) + (kind === "rain" ? 0 : Math.sin(now * 1.3 + i) * (kind === "snow" ? 16 : 30));
    if (kind === "rain") {
      g.moveTo(x, y);
      g.lineTo(x - 5, y + 23);
    } else if (kind === "petals") { // turning over and over
      const turn = now * (0.8 + (i % 5) * 0.3) + i, w = 5 * Math.abs(Math.cos(turn)) + 1.2;
      if (i % 3) continue;
      g.moveTo(x + w, y);
      g.ellipse(x, y, w, 3.6, turn * 0.4, 0, 7);
    } else {
      g.moveTo(x + 4, y);
      g.arc(x, y, 1.6 + (i % 4), 0, 7);
    }
  }
  kind === "rain" ? g.stroke() : g.fill();
  g.restore();
}
function behind(g, fx, now) { // the paper lightning, let down in front of the sky
  const f = fx.find((q) => q.name === "lightning");
  if (!f || now - f.at > 0.75) return;
  const r = chance(Math.round(f.at * 10)), x = 260 + r() * 480;
  let a = x, b = -10;
  g.beginPath();
  g.moveTo(a, b);
  const back = [];
  for (let i = 0; i < 6; i++) {
    a += (i % 2 ? 62 : -46) + r() * 20 - 10;
    b += 56;
    g.lineTo(a, b);
    back.push([a + (i % 2 ? 20 : 30) - i * 2, b - 14]);
  }
  for (const p of back.reverse()) g.lineTo(...p);
  g.lineTo(x + 32, -10);
  g.closePath();
  g.fillStyle = "#fff3a8";
  g.strokeStyle = "#1d1815";
  g.lineWidth = 2;
  g.fill();
  g.stroke();
}
const FIRE = { "red fire": [255, 60, 30], "blue fire": [70, 120, 255], "green fire": [60, 220, 100] };
const LASTS = { "red fire": 6, "blue fire": 5, "green fire": 5, lightning: 0.9, explosion: 3.2, smoke: 4.5, stars: 3.6 };
export const burning = (f, now) => now - f.at < LASTS[f.name];
function before(g, fx, now, calm) {
  for (const f of fx) {
    const t = now - f.at, long = LASTS[f.name], r = chance(Math.round(f.at * 100) + 3);
    if (t < 0 || t > long) continue;
    g.save();
    if (FIRE[f.name]) {
      const c = FIRE[f.name].join(","), a = Math.min(1, t * 3, (long - t) / 1.6) * (0.85 + 0.15 * Math.sin(now * 31) * Math.sin(now * 13));
      g.globalCompositeOperation = "multiply";
      g.fillStyle = `rgba(${c},${0.38 * a})`;
      g.fillRect(-40, -40, 1080, 640);
      g.globalCompositeOperation = "screen";
      for (const x of [30, 970]) {
        const q = g.createRadialGradient(x, 540, 10, x, 540, 560);
        q.addColorStop(0, `rgba(${c},${a})`);
        q.addColorStop(1, `rgba(${c},0)`);
        g.fillStyle = q;
        g.fillRect(-40, -40, 1080, 640);
      }
    }
    if (FIRE[f.name] || f.name === "smoke" || f.name === "explosion") {
      g.globalCompositeOperation = "source-over";
      const n = f.name === "smoke" ? 22 : f.name === "explosion" ? 26 : 12;
      for (let i = 0; i < n; i++) {
        const born = r() * long * 0.45, u = (t - born) / (long - born), x0 = f.name === "smoke" ? 300 + r() * 400 : f.name === "explosion" ? 420 + r() * 200 : i % 2 ? 20 + r() * 60 : 920 + r() * 60, go = r() - 0.5, rise = 180 + r() * 240;
        if (u < 0 || u > 1) continue;
        const x = x0 + go * 220 * u, y = 545 - rise * u - (f.name === "explosion" ? 120 : 0), s = 26 + 92 * u, a = 0.42 * (1 - u) * Math.min(1, u * 8), q = g.createRadialGradient(x, y, 0, x, y, s), c = f.name === "explosion" && i % 2 ? "255,170,70" : FIRE[f.name] ? "214,180,170" : "214,208,200";
        q.addColorStop(0, `rgba(${c},${a})`);
        q.addColorStop(1, `rgba(${c},0)`);
        g.fillStyle = q;
        g.fillRect(x - s, y - s, s * 2, s * 2);
      }
    }
    if (f.name === "lightning") {
      if (calm) { // (no flashing for those who asked their system for less motion)
        g.restore();
        continue;
      }
      g.fillStyle = `rgba(240,246,255,${t < 0.1 || (t > 0.2 && t < 0.34) ? 0.72 : Math.max(0, 0.3 - t * 0.5)})`;
      g.fillRect(-40, -40, 1080, 640);
    } else if (f.name === "explosion") {
      const grow = ease(t / 0.35), a = clamp01((2 - t) / 0.8);
      g.globalAlpha = a;
      for (const [n, k, c] of [[17, 360, "#dd4a26"], [15, 250, "#efb21e"], [11, 140, "#fff8e0"]]) {
        g.beginPath();
        for (let i = 0; i < n * 2; i++) {
          const an = (i / (n * 2)) * 6.283 + t * 0.2, q = grow * k * (i % 2 ? 0.55 : 0.85 + 0.25 * r());
          g.lineTo(520 + Math.cos(an) * q, 330 + Math.sin(an) * q * 0.85);
        }
        g.closePath();
        g.fillStyle = c;
        g.strokeStyle = "#1d1815";
        g.lineWidth = 2;
        g.fill();
        g.stroke();
      }
      g.globalAlpha = 1;
      for (let i = 0; i < 18; i++) { // and the bits
        const an = -Math.PI * r(), v = 360 + r() * 420, x = 520 + Math.cos(an) * v * t, y = 330 + Math.sin(an) * v * t + 420 * t * t, w = 10 + r() * 34;
        g.save();
        g.translate(x, y);
        g.rotate(t * (r() * 12 - 6));
        g.fillStyle = i % 3 ? "#7a4526" : "#f7f0dd";
        g.fillRect(-w / 2, -5, w, 10);
        g.strokeRect(-w / 2, -5, w, 10);
        g.restore();
      }
      g.fillStyle = `rgba(255,250,230,${calm ? 0 : clamp01(1 - t / 0.3)})`;
      g.fillRect(-40, -40, 1080, 640);
    } else if (f.name === "stars") {
      for (let i = 0; i < 46; i++) {
        const born = r() * 1.6, u = (t - born) / 1.9, x = 120 + r() * 760, y0 = -10 + r() * 340, s = 4 + r() * 9;
        if (u < 0 || u > 1) continue;
        g.save();
        g.translate(x + Math.sin(u * 5 + i) * 10, y0 + u * 170);
        g.rotate(u * 3 + i);
        g.globalAlpha = Math.min(1, u * 6, (1 - u) * 3);
        g.beginPath();
        for (let j = 0; j < 10; j++) g.lineTo(Math.sin(j * 0.628) * (j % 2 ? s * 0.42 : s), -Math.cos(j * 0.628) * (j % 2 ? s * 0.42 : s));
        g.closePath();
        g.fillStyle = i % 3 ? "#ffe27a" : "#ffffff";
        g.strokeStyle = "#5a4410";
        g.lineWidth = 0.9;
        g.fill();
        g.stroke();
        g.restore();
      }
    }
    g.restore();
  }
}

