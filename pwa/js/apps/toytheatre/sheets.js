// The printed sheets: what the shop sells, and what is coloured.  One for each character's dress, one for
// each scene, one for the front of the theatre; and the shop's pictures of the plays.
import { POSE_NAMES, figure, readLook } from "./figures.js";
import { INK, PAPER, bounds, partAt, print } from "./ink.js";
import { colorIn, paintName } from "./play.js";
import { SCENES, scene, tableauCurtain, theatreFront } from "./scenery.js";

const SERIF = '"Bodoni 72", Didot, "Playfair Display", "Times New Roman", Times, serif';
export function sheetsOf(play) {
  const out = [];
  for (const c of play.cast.values()) for (const [dress, look] of Object.entries(c.looks)) out.push({ id: paintName(c.name, dress), title: dress ? `${c.name}, ${dress}` : c.name, who: c.name, dress, look });
  for (const name of new Set(play.scenes.map((s) => s.name))) out.push({ id: "scene:" + name, title: SCENES[name][0], scene: name });
  out.push({ id: "front", title: "The Front of the Theatre", front: true });
  return out;
}
const laid = new Map();
// The parts of a sheet, each {items, x, y, k, words}, and how big it is.
// `tall`: for a narrow window, half the poses and twice the size.
function layout(s, tall = false) {
  const key = s.look ? JSON.stringify([s.look, tall]) : s.id;
  if (laid.has(key)) return laid.get(key);
  const parts = [];
  let w = 1000, h = 660;
  if (s.scene) {
    const q = scene(s.scene);
    parts.push({ items: q.back.items, x: 28, y: 64, k: 0.75, clip: [0, 0, 1000, 505] }, { items: q.wing.items, x: 808, y: 66, k: 0.67, clip: [-10, 0, 250, 562] }, { items: q.border.items, x: 28, y: 488, k: 0.94, clip: [0, -4, 1000, 128] });
  } else if (s.front) {
    [w, h] = [1000, 780];
    parts.push({ items: tableauCurtain().items, x: 40 + 120 * 0.742, y: 62 + 130 * 0.742, k: 0.742, clip: [0, 0, 1000, 560] }, { items: theatreFront().items, x: 40, y: 62, k: 0.742 });
  } else if (s.look.thing) {
    const d = figure(s.look), b = d.items.reduce((a, it) => { const q = bounds(it.d); return [Math.min(a[0], q[0]), Math.min(a[1], q[1]), Math.max(a[2], q[2]), Math.max(a[3], q[3])]; }, [1e9, 1e9, -1e9, -1e9]), k = Math.min(5, 860 / (b[2] - b[0]), 500 / (b[3] - b[1]));
    parts.push({ items: d.items, x: 500 - ((b[0] + b[2]) / 2) * k, y: 600 - b[3] * k, k });
  } else {
    const long = ["lance", "axe"].includes(s.look.prop) || s.look.size > 1.3, k = long ? 0.86 : 1.12, wide = tall ? 270 : 242;
    if (tall) w = 560;
    POSE_NAMES.slice(0, tall ? 4 : 8).forEach((p, i) => parts.push({ items: figure(s.look, p).items, x: 118 + (i % (tall ? 2 : 4)) * wide - (p === "defy" || p === "fight" ? (long ? 34 : 12) : 0), y: 326 + Math.floor(i / (tall ? 2 : 4)) * 288, k }));
  }
  const out = { parts, w, h };
  laid.set(key, out);
  return out;
}
export function drawSheet(g, play, s, { x = 0, y = 0, k = 1, plate = 1, tall = false } = {}) {
  const { parts, w, h } = layout(s, tall), color = colorIn(play, s.id);
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  g.fillStyle = PAPER;
  g.fillRect(0, 0, w, h);
  g.strokeStyle = INK;
  g.lineWidth = 2;
  g.strokeRect(10, 10, w - 20, h - 20);
  g.lineWidth = 0.8;
  g.strokeRect(15, 15, w - 30, h - 30);
  g.fillStyle = INK;
  g.textAlign = "center";
  g.textBaseline = "alphabetic";
  const title = play.title.toUpperCase(), words = tall ? title : s.front ? "THE FRONT OF THE THEATRE" : `${s.scene ? "SCENE" : "CHARACTERS"} in ${title}`;
  let size = 23;
  do g.font = `bold ${size}px ${SERIF}`;
  while (g.measureText(words).width > w - (tall ? 210 : 260) && --size > 9);
  g.fillText(words, w / 2, 44);
  g.font = `italic 15px ${SERIF}`;
  g.textAlign = "right";
  g.fillText(`Pl. ${plate}`, w - 34, 42);
  g.textAlign = "left";
  g.fillText(play.coloured ? "2d. coloured" : "1d. plain", 34, 42);
  g.textAlign = "center";
  if (!s.front) g.fillText(s.scene ? s.title : `${s.title}${play.cast.get(s.who)?.about ? ", " + play.cast.get(s.who).about : ""}`, w / 2, h - 24);
  for (const p of parts) {
    g.save();
    g.translate(p.x, p.y);
    g.scale(p.k, p.k);
    if (p.clip) {
      g.beginPath();
      g.rect(...p.clip);
      g.clip();
    }
    print(g, p.items, color);
    g.restore();
  }
  g.restore();
}
export const sheetSize = (s, tall) => layout(s, tall);
export function partOf(s, x, y, tall) {
  const { parts } = layout(s, tall);
  for (const p of [...parts].reverse()) {
    const a = (x - p.x) / p.k, b = (y - p.y) / p.k;
    if (p.clip && (a < p.clip[0] || b < p.clip[1] || a > p.clip[0] + p.clip[2] || b > p.clip[1] + p.clip[3])) continue;
    const id = partAt(p.items, a, b);
    if (id) return id;
  }
  return null;
}
export const partsOf = (s) => Object.assign({}, ...layout(s).parts.map((p) => Object.fromEntries(p.items.filter((it) => it.id).map((it) => [it.id, it.color]))));

// ---- the shop window ------------------------------------------------------------------------------------
// The bill of a play, 300 by 330: its name, and some of its people before one of its scenes.
export function drawBill(g, play, { scene: name, group } = {}, coloured = true) {
  const show = { ...play, coloured }, ink = (id) => (coloured ? colorIn(play.coloured ? play : show, id) : () => null);
  name ||= play.scenes[0]?.name || "forest";
  group ||= [...play.cast.values()].slice(0, 3).map((c, i) => [c.name, i % 2 ? "defy" : "declaim", 22 + i * 28, i === 2 ? -1 : 1]);
  g.fillStyle = PAPER;
  g.fillRect(0, 0, 300, 330);
  g.strokeStyle = INK;
  g.lineWidth = 1.6;
  g.strokeRect(6, 6, 288, 318);
  g.lineWidth = 0.6;
  g.strokeRect(9.5, 9.5, 281, 311);
  g.fillStyle = INK;
  g.textAlign = "center";
  g.textBaseline = "alphabetic";
  g.font = `italic 11px ${SERIF}`;
  g.fillText("Theatre Royal, Transpontus", 150, 26);
  const title = play.title.toUpperCase();
  let size = 30, lines = [title];
  const fits = () => lines.every((l) => g.measureText(l).width < 262);
  g.font = `bold ${size}px ${SERIF}`;
  if (g.measureText(title).width > 320) { // in two lines, as even as can be
    const words = title.split(" ");
    let best = 1;
    for (let i = 1; i < words.length; i++) if (Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length) < Math.abs(words.slice(0, best).join(" ").length - words.slice(best).join(" ").length)) best = i;
    lines = [words.slice(0, best).join(" "), words.slice(best).join(" ")];
    size = 25;
  }
  do g.font = `bold ${size}px ${SERIF}`;
  while (!fits() && --size > 8);
  lines.forEach((l, i) => g.fillText(l, 150, (lines.length > 1 ? 50 : 60) + i * (size + 1)));
  g.save();
  g.translate(18, 90);
  g.beginPath();
  g.rect(0, 0, 264, 184);
  g.clip();
  const q = scene(name), k = 0.4;
  g.save();
  g.translate(-68, -22);
  g.scale(k, k);
  print(g, q.back.items, ink("scene:" + name));
  g.restore();
  for (const [who, pose, x, face = 1, dress = ""] of group) {
    const look = play.cast.get(who)?.looks[dress] || readLook("");
    g.save();
    g.translate((x / 100) * 264, 176);
    const s = look.size > 1.3 ? 0.5 : look.thing ? 0.6 : 0.68;
    g.scale(s * face, s);
    print(g, figure(look, pose).items, ink(paintName(who, dress)), { cut: 2.4 });
    g.restore();
  }
  g.restore();
  g.strokeStyle = INK;
  g.lineWidth = 1.2;
  g.strokeRect(18, 90, 264, 184);
  g.fillStyle = INK;
  g.font = `italic 11.5px ${SERIF}`;
  const words = play.about.replace(/\s+/g, " ").split(" "), out = [""];
  for (const w of words) {
    if (g.measureText(out.at(-1) + " " + w).width > 256) out.push(w);
    else out[out.length - 1] += (out.at(-1) ? " " : "") + w;
  }
  if (out.length > 2) out[1] += "…";
  out.slice(0, 2).forEach((l, i) => g.fillText(l, 150, 292 + i * 14 + (out.length === 1 ? 6 : 0)));
}
