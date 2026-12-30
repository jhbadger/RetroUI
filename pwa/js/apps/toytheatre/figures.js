// The characters: cardboard actors made of a pose and a dress, and the things they stand among.
// A figure is written "coat jacket crimson, hat plume purple, beard full black": see KINDS.
// They face right, their feet are at y = 0, and a man is some 200 high.
import { Drawing, FOILS, PAINTS, band, box, chance, curve, oval, poly, puffs } from "./ink.js";

// ---- poses: angles in degrees, 0 hanging down, + forward ---------------------------------------------
const POSES = {
  stand: { title: "at ease", lean: -2, near: [-42, 48], far: [14, 34], legs: [[-9, -10], [14, 6]] },
  declaim: { title: "declaiming", lean: -5, tilt: -6, near: [-30, -46], far: [118, 146], legs: [[-20, -26], [24, 8]] },
  defy: { title: "defying", lean: 7, near: [-58, -102], far: [84, 92], legs: [[-36, -48], [46, 4]] },
  plead: { title: "imploring", lean: 6, tilt: -10, near: [62, 118], far: [78, 128], legs: [[-14, -24], [20, 6]] },
  kneel: { title: "kneeling", lean: 4, tilt: -8, near: [58, 122], far: [74, 132], legs: [[-6, -92], [88, 2]] },
  creep: { title: "creeping", lean: 30, tilt: 8, near: [34, 88], far: [64, 108], legs: [[-20, -62], [62, -8]] },
  carouse: { title: "carousing", lean: -8, tilt: -8, near: [-44, 40], far: [104, 158], legs: [[-16, -18], [28, 10]] },
  fight: { title: "fighting", lean: 12, near: [-64, -30], far: [112, 124], legs: [[-42, -56], [58, 8]] },
};
export { POSES };
export const POSE_NAMES = Object.keys(POSES);

// ---- what there is to wear ---------------------------------------------------------------------------
export const KINDS = {
  hat: ["none", "plume", "tricorne", "round", "miller", "crown", "turban", "helmet", "bonnet", "hood", "bicorne", "tall", "topper", "wreath", "courtcap", "cone"],
  hair: ["short", "long", "ringlets", "bun", "queue", "bald", "topknot", "coils"],
  ears: ["none", "cat"],
  lock: ["none", "forelock", "streaked"],
  glasses: ["none", "round", "double"],
  mask: ["none", "domino", "pallid"],
  beard: ["none", "full", "moustache", "whiskers", "long"],
  collar: ["none", "ruff", "falling", "kerchief"],
  coat: ["jacket", "doublet", "tunic", "coat", "bodice", "armour", "robe", "shirt", "kimono"],
  sash: ["none", "sash", "belt", "apron", "obi"],
  legs: ["boots", "hose", "trousers", "skirt", "gown", "kilt", "one"],
  cape: ["none", "cape", "wings"],
  tail: ["none", "cat"],
  prop: ["none", "sword", "pistol", "staff", "wand", "lantern", "goblet", "broom", "flag", "torch", "lance", "slipper", "letter", "lamp", "ruler", "book", "cake", "basket", "ring", "candle", "muff", "palette", "bonnet", "rope", "napkin", "casket", "crutch", "musket", "clasp", "paints", "newpaints", "spyglass", "fan", "axe", "samisen", "parasol"],
  shoulder: ["none", "parrot"],
};
const COLORS = { hat: "umber", plume: "crimson", hair: "umber", ears: null, ear2: null, lock: "", streak: null, glasses: "", mask: "", beard: null, collar: "", coat: "crimson", sash: "gamboge", legs: "straw", boots: "umber", cape: "blue", shoulder: "green", tail: null, tip: null, prop: "", skin: "flesh", trim: "gamboge" };
// what takes its colour from something else, unless it is given one: ear2 is the far ear, tip the tail's
const LIKE = { beard: "hair", ears: "hair", ear2: "ears", streak: "ears", tail: "hair", tip: "tail" };
const FIRST = { hat: "none", hair: "short", ears: "none", lock: "none", glasses: "none", mask: "none", tail: "none", beard: "none", collar: "none", coat: "jacket", sash: "none", legs: "boots", cape: "none", prop: "none", shoulder: "none" };

const colorWord = (w) => (PAINTS[w] || w === "plain" || /^#[0-9a-f]{6}$/i.test(w) ? (w === "plain" ? "" : w) : FOILS[w] ? "foil:" + w : null);
// "coat jacket crimson, beard full black, small" -> what figure() wants; unknown words go to `oops`.
export function readLook(text, oops = []) {
  const look = { ...FIRST, colors: {}, size: 1, stout: 1, scowl: false };
  for (const bit of text.toLowerCase().split(/[,;]/)) {
    const words = bit.trim().split(/\s+/).filter(Boolean), part = words.shift();
    if (!part) continue;
    if (part === "thing" || THINGS[part]) {
      look.thing = part === "thing" ? words.shift() : part;
      if (!THINGS[look.thing]) oops.push(`There is no thing called “${look.thing}”.`);
      for (const w of words) if (colorWord(w) !== null) look.colors.main = colorWord(w);
    } else if (part === "small") look.size = 0.78;
    else if (part === "tall") look.size = 1.08;
    else if (part === "giant") look.size = 1.45;
    else if (part === "stout") look.stout = 1.28;
    else if (part === "soft") look.soft = true;
    else if (part === "scowling") look.scowl = true;
    else if (part === "smiling") look.scowl = false;
    else if (part in COLORS) {
      for (const w of words) {
        if (KINDS[part]?.includes(w)) look[part] = w;
        else if (colorWord(w) !== null) look.colors[part] = colorWord(w);
        else oops.push(`“${w}” is not a kind of ${part}, or a colour.`);
      }
    } else oops.push(`“${part}” is not something to wear.`);
  }
  return look;
}
export function writeLook(look) {
  if (look.thing) return "thing " + look.thing + (look.colors.main ? " " + sayColor(look.colors.main) : "") + (look.size > 1.3 ? ", giant" : look.size > 1 ? ", tall" : look.size < 1 ? ", small" : "");
  const out = [];
  for (const part of Object.keys(COLORS)) {
    const kind = KINDS[part] ? look[part] : null, color = look.colors[part];
    if (kind === "none") continue;
    if ((kind && kind !== FIRST[part]) || color !== undefined) out.push([part, kind, color === undefined ? null : sayColor(color)].filter(Boolean).join(" "));
  }
  if (look.size < 1) out.push("small");
  else if (look.size > 1.3) out.push("giant");
  else if (look.size > 1) out.push("tall");
  if (look.stout > 1) out.push("stout");
  if (look.soft) out.push("soft");
  if (look.scowl) out.push("scowling");
  return out.join(", ") || "coat jacket crimson";
}
export const sayColor = (c) => (c ? c.replace("foil:", "") : "plain");

// ---- a figure ----------------------------------------------------------------------------------------
const lin5 = [-1, -0.67, -0.33, 0, 0.33, 0.67, 1];
const R = Math.PI / 180, go = ([x, y], a, n) => [x + Math.sin(a * R) * n, y + Math.cos(a * R) * n];
const made = new Map();
export function figure(look, pose = "stand") {
  const key = JSON.stringify([look, look.thing ? "" : pose]);
  if (!made.has(key)) made.set(key, look.thing ? THINGS[look.thing](look) : person(look, POSES[pose] || POSES.stand, pose));
  return made.get(key);
}

function person(L, P, pose) {
  const D = new Drawing(), col = (k) => (L.colors[k] !== undefined ? L.colors[k] : LIKE[k] ? col(LIKE[k]) : COLORS[k]);
  const s = (id, d, how) => D.shape(id, d, col(id) || null, how), l = (d, w, how) => D.line(d, w, how);
  const lady = ["skirt", "gown"].includes(L.legs), fat = L.stout, kneel = pose === "kneel";
  // the bones
  const leg = (j) => {
    const [t, c] = P.legs[j], k = lady && !kneel ? 0.35 : 1, hip = [j ? 5 : -5, -98], knee = go(hip, t * k, 47), foot = go(knee, c * k, 47);
    return { hip, knee, foot };
  };
  const legs = [leg(0), leg(1)], drop = -Math.max(...legs.map((q) => q.foot[1])) - (kneel ? 0 : 3);
  for (const q of legs) for (const k of ["hip", "knee", "foot"]) q[k][1] += drop;
  const hip = [0, -98 + drop], neck = [hip[0] + Math.sin(P.lean * R) * 53, hip[1] - Math.cos(P.lean * R) * 53], along = (t, side = 0) => {
    const x = hip[0] + (neck[0] - hip[0]) * t, y = hip[1] + (neck[1] - hip[1]) * t;
    return [x + Math.cos(P.lean * R) * side, y + Math.sin(P.lean * R) * side];
  };
  const arm = ([u, f], side) => {
    const sh = along(0.9, side), elbow = go(sh, u, 27), hand = go(elbow, f, 26);
    return { sh, elbow, hand, f };
  };
  const slight = lady || L.soft, wide = slight ? 10 : 14 * fat, near = arm(P.near, -wide + 3), far = arm(P.far, wide - 4), head = go(neck, 180 - (P.tilt || 0) - P.lean * 0.4, 19);
  const kimono = L.coat === "kimono", robe = kimono || L.coat === "robe" || L.legs === "gown", slim = L.coat === "bodice";

  // ---- behind
  const flow = pose === "defy" || pose === "fight" ? 34 : pose === "creep" ? 20 : 10;
  if (L.cape === "cape") {
    const a = along(0.98, wide - 6), b = along(0.98, -wide + 1), yb = Math.min(-26, hip[1] + 62);
    s("cape", curve([[...a, 1], [...b, 1], [b[0] - 14 - flow * 0.5, b[1] + 34], [b[0] - 20 - flow, yb - 14], [b[0] - 26 - flow * 1.4, yb + 6, 1], [b[0] - 10 - flow, yb + 1], [b[0] + 2 - flow * 0.4, yb + 12, 1], [b[0] + 12, yb + 3], [a[0] + 8, yb + 8, 1], [a[0] + 7, hip[1]]]), { shade: "l", deep: 13 });
    l(curve([[b[0] + 4, b[1] + 20], [b[0] - 6 - flow * 0.6, yb - 30], [b[0] - 10 - flow, yb - 4]], false));
    l(curve([[b[0] + 10, b[1] + 34], [b[0] + 4, yb - 26], [b[0] + 2 - flow * 0.4, yb + 6]], false));
  } else if (L.cape === "wings") {
    const b = along(0.85, -4);
    for (const [k, y] of [[1, -1], [0.72, 1]]) {
      s("cape", curve([[...b, 1], [b[0] - 26 * k, b[1] + y * 34 - 6], [b[0] - 58 * k, b[1] + y * 40 - 4], [b[0] - 64 * k, b[1] + y * 16], [b[0] - 34 * k, b[1] + y * 3]]), { shade: "b", deep: 8 });
      l(curve([[b[0] - 4, b[1]], [b[0] - 30 * k, b[1] + y * 18], [b[0] - 56 * k, b[1] + y * 26]], false), 0.8);
    }
  }
  if (L.hair === "long" || L.hair === "ringlets") {
    const [x, y] = head;
    s("hair", L.hair === "long" ? curve([[x - 3, y - 14], [x - 13, y - 5], [x - 15, y + 10], [x - 19, y + 24], [x - 12, y + 30], [x - 4, y + 26], [x + 2, y + 10]]) : curve([[x - 4, y - 14], [x - 13, y - 6], [x - 17, y + 4], [x - 12, y + 9, 1], [x - 18, y + 14], [x - 13, y + 20, 1], [x - 17, y + 26], [x - 10, y + 31], [x - 4, y + 24], [x, y + 8]]), { shade: "l", deep: 5, gap: 2.2 });
  }
  if (L.tail === "cat") {
    const [a, b] = along(0.02, -5), y = kneel ? Math.min(b, -34) : b, t = [[a, y], [a - 24, y + 22], [a - 48, y + 16], [a - 57, y - 12], [a - 48, y - 36], [a - 53, y - 54]];
    s("tail", band(t, [4.6, 5, 5.4, 5.6, 5.4, 3]), { shade: "b", deep: 4, gap: 2.4 });
    s("streak", band(t.slice(2, 4), [5.5, 5.7], false), { shade: "none", w: 1.1 });
    s("tip", curve([[a - 53.4, y - 34, 1], [a - 42.6, y - 37, 1], [a - 46, y - 48], [a - 55, y - 60, 1], [a - 57, y - 46]]), { shade: "none", w: 1.3 });
  }
  const limb = (a, b, c, w) => band([a, b, c], w);
  const cuff = L.coat === "coat" ? "trim" : null;
  const drawArm = (A) => {
    const w = slight ? [6, 5, 3.4] : [7.6 * Math.sqrt(fat), 6.6, 4.4], wideSleeve = L.coat === "robe";
    const wrist = go(A.elbow, A.f, 20), id = L.coat === "armour" ? "trim" : L.coat === "tunic" && L.collar === "falling" ? "collar" : "coat";
    const palm = go(A.hand, A.f, 1);
    // the hand, with a thumb
    s("skin", curve([go(wrist, A.f + 90, 3), go(palm, A.f + 90, 4), go(palm, A.f + 30, 7), go(palm, A.f - 60, 5.4), go(wrist, A.f - 90, 3)]), { shade: "none", w: 1.3 });
    if (kimono) { // a sleeve like a bag, that hangs from the wrist
      const u = [Math.sin(A.f * R), Math.cos(A.f * R)], p = u[0] > 0.25 ? [-u[1] * 0.7, u[0] + 0.5] : [-1, 0.45], n = (L.soft ? 33 : 25) / Math.hypot(...p), dn = ([a, b], k) => [a + p[0] * n * k, b + p[1] * n * k];
      const top = (q) => [q[0] - p[0] * 5, q[1] - p[1] * 5];
      s("coat", curve([[...top(A.sh), 1], top(A.elbow), [...go(wrist, A.f - 90, 4), 1], [...dn(wrist, 1), 1], dn([A.elbow[0] * 0.7 + wrist[0] * 0.3, A.elbow[1] * 0.7 + wrist[1] * 0.3], 1.06), dn(A.elbow, 0.62), [...dn(A.sh, 0.3), 1]]), { shade: "b", deep: 6, gap: 2.4 });
      s("trim", band([go(wrist, A.f - 90, 3), dn(wrist, 0.97)], [2, 2]), { shade: "none", w: 1 });
      return;
    }
    s(id, wideSleeve ? band([A.sh, A.elbow, go(A.elbow, A.f, 22)], [8, 9, 12]) : limb(A.sh, A.elbow, wrist, w), { shade: "b", deep: 4.5, gap: 2.4 });
    if (cuff) s(cuff, band([go(A.elbow, A.f, 12), wrist], [6.4, 7]), { shade: "none" });
    else if (!wideSleeve) s("collar", band([go(A.elbow, A.f, 18), go(A.elbow, A.f, 23)], [4.6, 5.4], false), { shade: "none", w: 1.1 });
    if (["doublet", "bodice"].includes(L.coat)) {
      const m = go(A.sh, A === near ? P.near[0] : P.far[0], 6), rr = lady ? 8.5 : 10;
      s("trim", oval(m[0], m[1], rr, rr * 0.95), { shade: "r", deep: 5, gap: 2.2 });
      for (const k of [-4, 0, 4]) l(curve([[m[0] + k, m[1] - rr * 0.8], [m[0] + k * 1.6, m[1]], [m[0] + k, m[1] + rr * 0.8]], false), 0.8);
    }
  };
  const prop = (A) => {
    if (L.prop === "none") return;
    const [x, y] = go(A.hand, A.f, 2), f = A.f, up = f > 100 ? f - 8 : f + 62, t = (n, a = up) => go([x, y], a, n);
    const c = L.colors.prop, metal = c ?? null, wood = c ?? "umber", put = (id, d, color, how) => D.shape(id, d, color, how);
    if (L.prop === "sword") {
      const a = pose === "fight" ? 118 : pose === "defy" ? 98 : pose === "stand" ? 28 : up;
      put("prop", band([t(3, a), t(38, a - 3), t(66, a - 8)], [2.3, 2.1, 0.3]), metal ?? "sky", { shade: "none", w: 1.2 });
      put("trim", band([t(5, a + 90), t(5, a - 90)], [1.8, 1.8]), col("trim"), { shade: "none" });
      put("trim", oval(...t(-6, a), 2.4), col("trim"), { shade: "none" });
    } else if (L.prop === "pistol") {
      const a = Math.min(f, 100);
      put("prop", poly([t(-2, a), go(t(20, a), a + 90, 2.4), go(t(20, a), a - 90, 1.4), go(t(2, a), a - 90, 1.6), go(t(-1, a), a - 60, 9), go(t(-4, a), a - 66, 8)]), wood, { shade: "none", w: 1.2 });
    } else if (L.prop === "staff" || L.prop === "lance" || L.prop === "flag" || L.prop === "broom") {
      const lance = L.prop === "lance" && ["fight", "defy"].includes(pose), a = lance ? 92 : 176, top = t(L.prop === "lance" ? 92 : 78, a), low = lance ? t(-50, a) : [x + 3, Math.min(-1, y + 95)];
      if (L.prop === "flag") put("prop", curve([[...top, 1], [top[0] + 18, top[1] + 3], [top[0] + 42, top[1] - 4, 1], [top[0] + 36, top[1] + 15], [top[0] + 42, top[1] + 32, 1], [top[0] + 20, top[1] + 28], [top[0] + 2, top[1] + 32, 1]]), c ?? "crimson", { shade: "b", deep: 7 });
      put("wood", band([low, top], [1.8, 1.8]), "umber", { shade: "none", w: 1.2 });
      if (L.prop === "lance") put("prop", poly([go(top, a, 15), go(top, a + 90, 4), go(top, a - 90, 4)]), metal ?? "sky", { shade: "none" });
      if (L.prop === "broom") put("prop", curve([[low[0] - 3, low[1] - 20, 1], [low[0] + 3, low[1] - 20, 1], [low[0] + 12, low[1], 1], [low[0], low[1] + 1], [low[0] - 11, low[1], 1]]), c ?? "straw", { tone: 3 });
    } else if (L.prop === "wand") {
      put("wood", band([t(-4, up), t(34, up)], [1.4, 1]), "umber", { shade: "none", w: 1 });
      const q = t(38, up);
      put("prop", poly([...Array(10)].map((_, i) => go(q, i * 36 + 180, i % 2 ? 4 : 10))), c ?? "gamboge", { shade: "none", w: 1.2 });
    } else if (L.prop === "torch") {
      put("wood", band([t(-10, up), t(16, up)], [1.8, 3.2]), "umber", { shade: "none", w: 1.2 });
      const q = t(17, up);
      put("prop", curve([[q[0] - 6, q[1]], [q[0] - 9, q[1] - 12], [q[0] - 2, q[1] - 17], [q[0] + 2, q[1] - 30, 1], [q[0] + 8, q[1] - 14], [q[0] + 6, q[1]]]), c ?? "vermilion", { shade: "none" });
    } else if (L.prop === "lantern") {
      put("trim", box(x - 7, y + 10, 14, 19), col("trim"), { shade: "r", deep: 4 });
      put("prop", box(x - 4, y + 13, 8, 13), c ?? "gamboge", { shade: "none", w: 1 });
      l(curve([[x - 6, y + 10], [x, y - 1], [x + 6, y + 10]], false), 1.4);
      put("trim", poly([[x - 8, y + 10], [x, y + 4], [x + 8, y + 10]]), col("trim"), { shade: "none" });
    } else if (L.prop === "goblet") {
      put("prop", curve([[x - 7, y - 16, 1], [x + 7, y - 16, 1], [x + 5, y - 6], [x + 1.5, y - 2], [x + 1.5, y + 6], [x + 6, y + 8, 1], [x - 6, y + 8, 1], [x - 1.5, y + 6], [x - 1.5, y - 2], [x - 5, y - 6]]), c ?? "gamboge", { shade: "r", deep: 4 });
    } else if (L.prop === "slipper") put("prop", curve([[x - 8, y - 5, 1], [x - 2, y + 1], [x + 8, y], [x + 13, y + 3, 1], [x + 2, y + 5], [x - 6, y + 2], [x - 7, y + 6, 1], [x - 9, y + 6, 1]]), c ?? "sky", { shade: "none" });
    else if (L.prop === "letter") {
      put("prop", box(x - 3, y - 13, 15, 18), c ?? null, { shade: "none" });
      for (const k of [-9, -5, -1]) l(poly([[x, y + k], [x + 9, y + k]], false), 0.7);
    } else if (L.prop === "fan") {
      const a = f > 90 ? Math.max(120, f) : f + 74, q = t(-2, a), arc = (n) => lin5.map((v) => go(q, a + v * 58, n)), red = go(q, a, 24);
      put("prop", poly([go(q, a - 58, 7), ...arc(33), go(q, a + 58, 7)]), c ?? null, { shade: "none", w: 1.3 });
      put("sun", oval(...red, 6), col("trim") || null, { shade: "none", w: 0.8 });
      for (const v of lin5) l(poly([go(q, a + v * 58, 1), go(q, a + v * 58, 33)], false), 0.8);
      l(curve(arc(12), false), 0.8);
    } else if (L.prop === "axe") { // the snickersnee, a good deal bigger than he would like
      const top = t(70, 176), low = [x + 3, Math.min(-1, y + 95)];
      put("prop", curve([[top[0] - 4, top[1] + 26, 1], [top[0] - 3, top[1] - 34], [top[0] + 12, top[1] - 66, 1], [top[0] + 32, top[1] - 30], [top[0] + 27, top[1] + 8], [top[0] + 10, top[1] + 26, 1]]), metal ?? "sky", { shade: "r", deep: 8 });
      l(curve([[top[0] + 13, top[1] - 58], [top[0] + 21, top[1] - 24], [top[0] + 14, top[1] + 20]], false), 0.9);
      put("wood", band([low, [top[0], top[1] + 26]], [2.6, 2.6]), "umber", { shade: "none", w: 1.2 });
      put("trim", box(top[0] - 7, top[1] + 24, 20, 6), col("trim"), { shade: "none" });
      put("tassel", curve([[top[0] - 5, top[1] + 30, 1], [top[0] - 11, top[1] + 44], [top[0] - 10, top[1] + 56, 1], [top[0] - 3, top[1] + 55, 1], [top[0] - 1, top[1] + 30, 1]]), "crimson", { shade: "none", w: 1.1 });
    } else if (L.prop === "samisen") { // a native guitar
      const a = f > 90 ? 128 : 152, q = (n, k) => go(f > 90 ? [x - 12, y + 6] : [x + 10, y + 2], a, n).map((v, i) => v + go([0, 0], a + 90, k)[i]);
      put("wood", band([q(6, 0), q(76, 0)], [2, 1.8]), "umber", { shade: "none", w: 1.1 });
      for (const n of [66, 71, 76]) put("trim", band([q(n, -6), q(n, 6)], [1.1, 1.1]), col("trim"), { shade: "none", w: 0.8 });
      put("prop", poly([q(-14, -13), q(-14, 13), q(12, 13), q(12, -13)]), c ?? "straw", { shade: "r", deep: 4 });
      for (const k of [-1, 1]) l(poly([q(-12, k), q(72, k)], false), 0.6);
    } else if (L.prop === "parasol") {
      const top = t(62, 172), low = t(-10, 172);
      put("wood", band([low, top], [1.4, 1.4]), "umber", { shade: "none", w: 1 });
      put("prop", curve([[top[0] - 44, top[1] + 16, 1], [top[0] - 24, top[1] - 2], [top[0], top[1] - 9, 1], [top[0] + 24, top[1] - 2], [top[0] + 44, top[1] + 16, 1], [top[0], top[1] + 10]]), c ?? "vermilion", { shade: "l", deep: 7 });
      for (const k of [-26, -10, 8, 24]) l(curve([[top[0], top[1] - 8], [top[0] + k * 0.7, top[1]], [top[0] + k, top[1] + 12]], false), 0.8);
    } else if (L.prop === "ruler") {
      const a = f > 100 ? up : 150, q = (n, k) => go(t(n, a), a + 90, k);
      put("prop", poly([q(-6, 3.4), q(62, 3.4), q(62, -3.4), q(-6, -3.4)]), c ?? "straw", { shade: "none", w: 1.2 });
      for (let n = 0; n < 62; n += 5) l(poly([q(n, 3.4), q(n, n % 10 ? 0.8 : -1)], false), 0.7);
    } else if (L.prop === "book") {
      put("prop", poly([[x - 4, y - 16], [x + 17, y - 19], [x + 19, y + 6], [x - 2, y + 9]]), c ?? "green", { shade: "l", deep: 5 });
      for (let n = 0; n < 6; n++) l(oval(x - 3 + n * 0.4, y - 13 + n * 4, 2.2, 1.2), 0.8);
    } else if (L.prop === "cake") {
      put("plate", oval(x + 10, y - 1, 24, 4.4), null, { shade: "none" });
      put("prop", curve([[x - 8, y - 27, 1], [x + 28, y - 27, 1], [x + 28, y - 3, 1], [x + 10, y], [x - 8, y - 3, 1]]), c ?? "straw", { shade: "none" });
      for (let n = 0; n < 7; n++) l(poly([[x - 8, y - 6 - n * 2.8], [x + 28, y - 6 - n * 2.8]], false), 1);
      put("icing", curve([[x - 10, y - 25, 1], [x - 6, y - 31], [x + 10, y - 33], [x + 26, y - 31], [x + 30, y - 25, 1], [x + 20, y - 22], [x + 10, y - 25], [x, y - 22]]), "sepia", { shade: "none" });
    } else if (L.prop === "basket") {
      l(curve([[x - 14, y + 6], [x + 2, y - 28], [x + 20, y + 6]], false), 2.6);
      for (const [a, b, k] of [[-7, 0, "gamboge"], [4, -4, "crimson"], [13, 1, "green"]]) put("fruit", oval(x + a, y + b, 7, 8), k, { shade: "r", deep: 3 });
      put("prop", poly([[x - 17, y + 4], [x + 23, y + 4], [x + 17, y + 24], [x - 11, y + 24]]), c ?? "umber", { tone: 3 });
    } else if (L.prop === "ring") {
      const q = t(6, up);
      put("prop", oval(q[0], q[1] - 5, 6.4), c ?? "vermilion", { shade: "none", w: 1.4 }).shape("hole", oval(q[0], q[1] - 5, 3.6), null, { shade: "none", w: 1 });
      for (let n = 0; n < 8; n++) l(poly([go([q[0], q[1] - 5], n * 45, 9), go([q[0], q[1] - 5], n * 45, n % 2 ? 12 : 15)], false), 0.9);
    } else if (L.prop === "crutch") {
      const [a, b] = near.sh, top = [a - 3, b + 12], low = [a - 17, -1];
      put("prop", band([low, top], [2.4, 2.6]), wood, { shade: "none", w: 1.2 }).shape("prop", band([[top[0] - 10, top[1] - 1], [top[0], top[1] - 4], [top[0] + 10, top[1] - 1]], [2.6, 3.4, 2.6]), wood, { shade: "none", w: 1.2 });
    } else if (L.prop === "musket") {
      const a = pose === "stand" ? 168 : Math.min(f, 98), q = (n, k) => go(t(n, a), a + 90, k);
      put("prop", poly([q(-30, 3), q(-30, -7), q(-10, -3), q(10, -2.4), q(44, -2), q(44, 1.4), q(-6, 3)]), wood, { shade: "none", w: 1.2 }).shape("barrel", poly([q(4, 1), q(62, 1), q(62, 3.8), q(4, 3.8)]), "grey", { shade: "none", w: 1 });
      l(q(0, 0) && curve([q(-8, -3), q(-3, -8), q(3, -3)], false), 1.3);
    } else if (L.prop === "rope") {
      for (const k of [0, 5]) l(oval(x + 3 + k, y + 13, 10, 15), 2.6);
      put("prop", band([[x - 2, y - 3], [x + 12, y - 2]], [4, 4]), c ?? "straw", { shade: "none" });
    } else if (L.prop === "napkin") {
      put("prop", curve([[x - 6, y - 8, 1], [x + 12, y - 10, 1], [x + 17, y + 6], [x + 20, y + 28, 1], [x + 9, y + 22], [x + 3, y + 32, 1], [x - 2, y + 16], [x - 10, y + 22, 1], [x - 8, y + 4]]), c ?? null, { shade: "l", deep: 6 });
      for (const [a, b, k] of [[5, 3, 5], [11, 15, 3.6], [0, 14, 2.6]]) put("blood", puffs(x + a, y + b, k, k, 6, chance(a + b), 0.2), "crimson", { shade: "none", w: 0.7 });
    } else if (L.prop === "clasp") {
      const q = t(5, up);
      put("prop", oval(q[0] + 4, q[1] - 5, 9.5, 11), c ?? "black", { shade: "none", w: 1.3 });
      yellowSign(D, q[0] + 4, q[1] - 5, 0.5, 1.7);
    } else if (L.prop === "paints" || L.prop === "newpaints") { // a box of paints with one pan empty, and then not
      put("prop", box(x - 6, y - 8, 40, 14), wood, { shade: "none" });
      ["crimson", "blue", null, "green", "umber"].forEach((k, i) => put("pan" + i, box(x - 3 + i * 7.2, y - 5, 5.4, 8), k, { shade: "none", w: 0.9 }));
      if (L.prop === "newpaints") D.line(box(x + 11.4, y - 5, 5.4, 8), 0.6, { solid: true, ink: YELLOW }).line(box(x + 11.4, y - 5, 5.4, 8), 0.9);
    } else if (L.prop === "spyglass") {
      const a = f > 100 ? 100 : 60, q = (n, k) => go(t(n, a), a + 90, k);
      for (const [m, n, k] of [[-6, 12, 3], [12, 26, 3.9], [26, 38, 4.8]]) put("prop", poly([q(m, k), q(n, k), q(n, -k), q(m, -k)]), c ?? "umber", { shade: "none", w: 1.1 });
    } else if (L.prop === "casket") {
      put("prop", box(x - 5, y - 13, 34, 20), c ?? "umber", { shade: "r", deep: 7 }).shape("trim", box(x - 7, y - 18, 38, 7), col("trim"), { shade: "none" }).shape("trim", box(x + 8, y - 9, 8, 8), col("trim"), { shade: "none", w: 1 });
    } else if (L.prop === "candle") {
      put("prop", box(x - 3, y - 25, 6.4, 22), c ?? null, { shade: "r", deep: 2, w: 1.2 }).shape("flame", curve([[x, y - 26, 1], [x - 4, y - 32], [x + 1, y - 43, 1], [x + 5, y - 32], [x + 1, y - 26, 1]]), "gamboge", { shade: "none", w: 1.1 });
      put("trim", curve([[x - 12, y - 6, 1], [x + 12, y - 6, 1], [x + 8, y + 2], [x - 8, y + 2]]), col("trim"), { shade: "none" });
    } else if (L.prop === "muff") {
      const r = chance(17);
      put("prop", puffs(x + 3, y, 19, 13, 11, r, 0.1), c ?? "umber", { shade: "b", deep: 7 });
      for (let n = 0; n < 9; n++) l(curve([[x - 11 + n * 3.4, y - 6 + (n % 3) * 5], [x - 10 + n * 3.4, y - 3 + (n % 3) * 5], [x - 12 + n * 3.4, y + (n % 3) * 5]], false), 0.8);
    } else if (L.prop === "palette") {
      put("prop", curve([[x - 12, y + 2], [x - 4, y - 13], [x + 14, y - 17], [x + 27, y - 6], [x + 20, y + 8], [x + 9, y + 4], [x, y + 12]]), c ?? "straw", { shade: "none" });
      for (const [a, b, k] of [[2, -8, "crimson"], [11, -11, "blue"], [19, -6, "gamboge"], [17, 2, "green"]]) put("daubs", oval(x + a, y + b, 3.2, 2.6), k, { shade: "none", w: 0.8 });
      l(band([[x - 2, y + 4], [x + 24, y - 36]], [1, 1]), 1, { solid: true });
    } else if (L.prop === "bonnet") {
      put("prop", curve([[x - 10, y + 8, 1], [x - 14, y - 8], [x - 2, y - 20], [x + 12, y - 16, 1], [x + 20, y + 2], [x + 12, y + 14, 1], [x, y + 6]]), c ?? "rose", { shade: "l", deep: 6 });
      l(curve([[x + 8, y - 15], [x + 13, y], [x + 7, y + 11]], false), 1.1);
      put("ribbon", band([[x - 4, y + 7], [x - 8, y + 22], [x - 3, y + 34]], [2, 3, 3.4]), c ?? "rose", { shade: "none", w: 1 }).shape("ribbon", band([[x + 8, y + 11], [x + 11, y + 24], [x + 7, y + 36]], [2, 3, 3.4]), c ?? "rose", { shade: "none", w: 1 });
    } else if (L.prop === "lamp") put("prop", curve([[x - 10, y - 6], [x - 4, y - 8], [x + 3, y - 8], [x + 14, y - 10, 1], [x + 7, y], [x + 1, y + 3], [x + 4, y + 6, 1], [x - 6, y + 6, 1], [x - 3, y + 2], [x - 9, y - 1]]), c ?? "gamboge", { shade: "b", deep: 4 });
  };

  if (pose !== "stand" || L.prop !== "none") prop(far);
  drawArm(far);

  // ---- legs
  const shoe = ({ foot }, up, id) => {
    const [x, y] = foot;
    s(id, curve([[x - 5.5, y - up, 1], [x - 5.6, y - 2], [x - 6, y + 3.4, 1], [x + 6, y + 3, 1], [x + 17, y + 3.2, 1], [x + 15, y - 1.6], [x + 7, y - 4], [x + 5, y - up, 1]]), { shade: "none" });
  };
  const drawLeg = (q) => {
    const w = 10.4 * Math.sqrt(fat), back = kneel && q === legs[0];
    if (L.legs === "one" && q === legs[0]) { // "his left leg was cut off close by the hip"
      const [x, y] = q.hip, e = go(q.hip, -8, 25);
      s("legs", curve([[x - w, y, 1], [x + w, y, 1], [e[0] + 9, e[1]], [e[0], e[1] + 6], [e[0] - 9, e[1]]]), { shade: "r", deep: 5 });
      return void l(curve([[e[0] - 8, e[1] - 5], [e[0], e[1] - 2], [e[0] + 9, e[1] - 6]], false), 1.1);
    }
    if (L.legs === "trousers") {
      shoe(q, 4, "boots");
      s("legs", band([q.hip, q.knee, go(q.foot, 0, -3)], [w, 9.4, 11]), { shade: "r", deep: 6 });
    } else if (L.legs === "kilt") {
      shoe(q, 4, "boots");
      s("skin", band([q.hip, q.knee, [q.foot[0], q.foot[1] - 1]], [w, 7, 5]), { shade: "r", deep: 4.5, gap: 2.4 });
      s("collar", band([[q.knee[0] * 0.65 + q.foot[0] * 0.35, q.knee[1] * 0.65 + q.foot[1] * 0.35], [q.foot[0], q.foot[1] - 2]], [7.6, 4.8]), { shade: "none" });
    } else if (L.legs === "hose" || L.legs === "one" || L.coat === "armour") {
      shoe(q, 3, "boots");
      s("legs", band([q.hip, q.knee, [q.knee[0] * 0.55 + q.foot[0] * 0.45, q.knee[1] * 0.55 + q.foot[1] * 0.45], [q.foot[0], q.foot[1] - 1]], [w - 0.6, 6.6, 7, 4]), { shade: "r", deep: 4.5, gap: 2.4 });
      if (L.coat === "armour") s("trim", oval(q.knee[0] + 1, q.knee[1], 7.6), { shade: "r", deep: 3 });
    } else {
      s("legs", band([q.hip, q.knee, [q.knee[0] * 0.8 + q.foot[0] * 0.2, q.knee[1] * 0.8 + q.foot[1] * 0.2]], [w + 0.6, 8.4, 7]), { shade: "r", deep: 5.5, gap: 2.6 });
      const top = [q.knee[0] * 0.8 + q.foot[0] * 0.2, q.knee[1] * 0.8 + q.foot[1] * 0.2], a = Math.atan2(q.foot[0] - q.knee[0], q.foot[1] - q.knee[1]) / R;
      if (!back) shoe(q, 5, "boots");
      else s("boots", oval(q.foot[0] - 5, q.foot[1] + 1, 10, 5), { shade: "none" });
      s("boots", band([top, [q.foot[0], q.foot[1] - 1]], [8, 5.2]), { shade: "r", deep: 4, gap: 2.4 });
      s("boots", band([go(top, a, -4), go(top, a, 6)], [9.6, 8.4]), { shade: "none" });
    }
  };
  if (!robe && !lady) {
    drawLeg(legs[1]);
    drawLeg(legs[0]);
  } else if (kimono && !kneel) { // straight to the ground, and lapped over
    for (const q of legs) shoe({ foot: [q === legs[1] ? Math.min(20, q.foot[0] + 3) : Math.max(-15, q.foot[0] * 0.8), q.foot[1]] }, 4, "boots");
    const y = hip[1], k = Math.sqrt(fat), f = legs[1].foot[0] * 0.5, t = legs[0].foot[0] * 0.55, b = -4;
    s("coat", curve([[...along(0.2, 10 * fat), 1], [14 * fat, y + 14], [f + 13 * k, (y + b) / 2 + 10], [f + 14 * k, b, 1], [(f + t) / 2, b + 3], [t - 20 * k, b + 1, 1], [t - 13 * k, (y + b) / 2 + 14], [-14 * fat, y + 12], [...along(0.2, -10 * fat), 1]]), { shade: "l", deep: 10 });
    s("trim", band([[t - 19 * k, b - 3], [(f + t) / 2, b - 1], [f + 13 * k, b - 4]], [3.4, 3.4, 3.4]), { shade: "none", w: 1.1 });
    l(curve([along(0.2, 5), [f * 0.7 + 7, (y + b) / 2 - 10], [f + 3, b - 4]], false), 1.4);
    l(curve([[-6, y + 12], [t * 0.5 - 6, (y + b) / 2], [t - 8, b - 6]], false), 0.9);
    const r = chance(L.soft ? 7 : 3); // a pattern on it
    for (let i = 0; i < 5; i++) { const v = 0.22 + i * 0.16, a = (f + t) / 2 * v + (i % 2 ? 5 : -9) + r() * 3, c = y + (b - y) * v; if (L.soft) for (let j = 0; j < 5; j++) l(oval(a + Math.cos(j * 1.257) * 2.6, c + Math.sin(j * 1.257) * 2.6, 1.9), 0.7); else l(oval(a, c, 4), 0.8).line(oval(a, c, 1.6), 0.8); }
  } else {
    if (!kneel) for (const q of legs) shoe({ foot: [q === legs[1] ? Math.min(28, q.foot[0] + 5) : Math.max(-18, q.foot[0]), q.foot[1]] }, 4, "boots");
    const y = hip[1], b = -2, big = (robe && !lady ? 19 : 31) * (kneel ? 1.05 : 1) * Math.sqrt(fat), f = legs[1].foot[0] * 0.55, tail = legs[0].foot[0] * 0.6 - (robe && !lady ? 0 : 7);
    s(robe && !lady ? "coat" : "legs", curve([[...along(0.18, 9 * fat), 1], [13 * fat, y + 8], [f + big * 0.8, (y + b) / 2 + 12], [f + big, b - 3, 1], [f + big * 0.45, b + 1], [f, b - 2], [tail - big * 0.5, b + 1], [tail - big, b - 2, 1], [tail - big * 0.72, (y + b) / 2 + 12], [-13 * fat, y + 6], [...along(0.18, -9 * fat), 1]]), { shade: "l", deep: 13 });
    for (const k of [-0.62, -0.25, 0.15, 0.55]) l(curve([[k * 14, y + 14], [k * 22 + (k > 0 ? f : tail) * 0.5, (y + b) / 2 + 6], [k * big * 1.15 + (k > 0 ? f : tail) * 0.8, b - 6]], false), 0.9);
    s("trim", band([[tail - big + 1.5, b - 7], [tail - big * 0.4, b - 5], [f, b - 7.5], [f + big * 0.5, b - 4.5], [f + big - 1.5, b - 8]], [2.4, 2.4, 2.4, 2.4, 2.4]), { shade: "none", w: 1.1 });
  }

  if (L.legs === "kilt") {
    const y = hip[1], k = 17 * Math.sqrt(fat);
    s("legs", curve([[...along(0.14, 11 * fat), 1], [k + 4, y + 26], [k + 8 + legs[1].knee[0] * 0.25, y + 46, 1], [0, y + 50], [-k - 8 + legs[0].knee[0] * 0.25, y + 46, 1], [-k - 3, y + 24], [...along(0.14, -11 * fat), 1]]), { shade: "l", deep: 9 });
    for (const j of [-0.7, -0.35, 0, 0.35, 0.7]) l(poly([[j * 13, y + 2], [j * (k + 9), y + 47]], false), 0.9);
    for (const j of [16, 32]) l(curve([[-k - 3, y + j], [0, y + j + 3], [k + 3, y + j]], false), 1);
  }

  // ---- the body
  const w = slim ? 8.6 : (L.soft ? 10.6 : 12.4) * fat, chest = slim ? 11.5 : (L.soft ? 13.4 : 15.6) * Math.sqrt(fat), torso = (dip = 0) => curve([[...along(1, 5), 1], [...along(0.92, chest)], [...along(0.66, chest + (slim ? 2.6 : 0.4) + (fat > 1 ? 3 : 0))], [...along(0.3, w + (fat > 1 ? 6 : 0))], [...along(dip, w + 1.6), 1], [...along(dip - (slim ? 0.12 : 0), 0), slim ? 1 : 0], [...along(dip, -w - 1.6), 1], [...along(0.3, -w)], [...along(0.66, -chest)], [...along(0.92, -chest)], [...along(1, -5), 1]]);
  if (L.coat === "coat") { // long skirts to it, behind and before
    const y = hip[1];
    s("coat", curve([[...along(0.25, w), 1], [w + 9, y + 26], [w + 13 + flow * 0.2, y + 50, 1], [4, y + 52, 1], [3, y + 20, 1], [-3, y + 20, 1], [-8, y + 54, 1], [-w - 17 - flow * 0.6, y + 50, 1], [-w - 9, y + 24], [...along(0.25, -w), 1]]), { shade: "l", deep: 9 });
  } else if (L.coat === "tunic" || L.coat === "armour") {
    const y = hip[1], n = 5;
    const hem = [...Array(n * 2 + 1)].map((_, i) => [w + 9 - (i / (n * 2)) * (2 * w + 20), y + (i % 2 ? 35 : 29), 1]);
    s(L.coat === "armour" ? "collar" : "coat", curve([[...along(0.2, w), 1], ...hem, [...along(0.2, -w), 1]]), { shade: "l", deep: 8 });
    for (const k of [-0.5, 0, 0.5]) l(poly([[k * 16, y + 4], [k * 28, y + 27]], false), 0.9);
  }
  s("coat", torso(slim ? 0.12 : L.coat === "doublet" ? -0.12 : 0.02), { shade: "l", deep: slim ? 6 : 9, gap: 2.8 });
  if (L.coat === "jacket" || L.coat === "coat") { // open, with a shirt and waistcoat
    s("collar", curve([[...along(1, 6), 1], [...along(0.7, 8)], [...along(0.08, 6), 1], [...along(0.08, 0), 1], [...along(0.6, 1)], [...along(1, 1), 1]]), { shade: "none", w: 1.1 });
    l(poly([along(0.96, 1), along(0.7, -4), along(0.62, 1)], false), 1.1);
    for (const t of [0.5, 0.35, 0.2]) s("trim", oval(...along(t, -3), 1.7), { shade: "none", w: 0.9 });
  } else if (L.coat === "doublet") {
    for (const t of [0.8, 0.6, 0.4, 0.2]) s("trim", oval(...along(t, 6), 1.8), { shade: "none", w: 0.9 });
    l(curve([along(0.98, 5), along(0.5, 8), along(-0.05, 5)], false), 1);
  } else if (L.coat === "armour") {
    l(curve([along(0.95, 6), along(0.5, 9), along(0.12, 5)], false), 1);
    l(curve([along(0.36, -w), along(0.28, 2), along(0.36, w)], false), 1.2);
    l(curve([along(0.2, -w), along(0.12, 2), along(0.2, w)], false), 1);
  } else if (slim) {
    s("skin", curve([[...along(1.02, 6), 1], [...along(0.86, 9), 1], [...along(0.82, 3)], [...along(0.86, -6), 1], [...along(1.02, -5), 1]]), { shade: "none", w: 1.1 });
    for (const t of [0.66, 0.52, 0.38, 0.24]) l(poly([along(t, 1), along(t - 0.04, 6), along(t, 9)], false), 0.9);
  } else if (L.coat === "shirt" || L.coat === "robe" || L.coat === "tunic") l(curve([along(1, 5), along(0.72, 6), along(0.6, 4)], false), 1);
  if (kimono) {
    s("collar", band([along(1.05, 6), along(0.8, 5), along(0.5, -4)], [2.4, 2.6, 2.4]), { shade: "none", w: 1 });
    s("collar", band([along(1.06, -6), along(0.84, 1), along(0.3, w * 0.7)], [2.6, 3, 2.6]), { shade: "none", w: 1 });
  }
  if (L.sash === "obi") {
    const u = L.soft ? 0.27 : 0.12, k = L.soft ? 9.5 : 5;
    if (L.soft) s("sash", curve([[...along(0.5, -w), 1], [...along(0.62, -w - 13), 1], [...along(0.3, -w - 17)], [...along(-0.12, -w - 13), 1], [...along(0.06, -w), 1]]), { shade: "l", deep: 5, gap: 2.4 }).line(curve([along(0.48, -w - 13), along(0.26, -w - 6), along(0, -w - 11)], false), 0.9);
    s("sash", band([along(u, -w - 2.4), along(u - 0.03, 0), along(u, w + 2.4)], [k, k, k]), { shade: "none" });
    s("trim", band([along(u, -w - 2.4), along(u - 0.03, 0), along(u, w + 2.4)], [1.5, 1.5, 1.5]), { shade: "none", w: 0.9 });
  }
  if (L.sash === "sash") {
    s("sash", band([along(0.12, -w - 2), along(0.06, 0), along(0.12, w + 2)], [5, 5.4, 5]), { shade: "none" });
    l(curve([along(0.14, -w), along(0.07, 0), along(0.13, w)], false), 0.7);
    const [x, y] = along(0.05, -w + 2);
    s("sash", curve([[x - 3, y, 1], [x + 4, y, 1], [x + 3, y + 18], [x + 6, y + 31, 1], [x - 6, y + 29, 1], [x - 4, y + 14]]), { shade: "l", deep: 3, gap: 2.4 });
  } else if (L.sash === "belt") {
    s("sash", band([along(0.1, -w - 2), along(0.04, 0), along(0.1, w + 2)], [3.2, 3.2, 3.2]), { shade: "none" });
    s("trim", box(along(0.06, 4)[0] - 4, along(0.06, 4)[1] - 4, 8, 8), { shade: "none", w: 1.2 });
  } else if (L.sash === "apron") {
    const y = hip[1], to = lady ? -26 : y + 42;
    s("sash", curve([[...along(0.14, w), 1], [w + 8, (y + to) / 2], [w + 9, to, 1], [4, to + 4], [-8, to, 1], [-7, (y + to) / 2], [...along(0.14, -3), 1]]), { shade: "r", deep: 7 });
  }

  // ---- the head
  const [x, y] = head, h = (pts) => pts.map(([a, b, c]) => [x + a, y + b, c]);
  s("skin", band([along(0.93, 1), [x - 1, y + 8]], [6, 5.4]), { shade: "r", deep: 4, gap: 2 });
  if (L.collar === "ruff") {
    const [a, b] = along(1.02, 1);
    s("collar", curve([...Array(24)].map((_, i) => [a + Math.cos((i / 24) * 6.283) * (i % 2 ? 14 : 16.5), b + Math.sin((i / 24) * 6.283) * (i % 2 ? 4.6 : 6)])), { shade: "none", w: 1.2 });
    for (let i = -10; i <= 10; i += 5) l(poly([[a + i * 0.6, b - 2], [a + i * 1.2, b + 4]], false), 0.7);
  } else if (L.collar === "falling") s("collar", curve([[...along(1.05, 6), 1], [...along(0.82, 13), 1], [...along(0.86, 5)], [...along(0.78, -1), 1], [...along(0.8, -13), 1], [...along(1.05, -7), 1]]), { shade: "none", w: 1.2 });
  else if (L.collar === "kerchief") s("collar", curve([[...along(1.06, 7), 1], [...along(0.96, 9)], [...along(0.74, 5), 1], [...along(0.92, 1)], [...along(0.96, -9)], [...along(1.06, -7), 1]]), { shade: "none", w: 1.2 });
  const soft = lady || L.soft || L.size < 0.9 ? 1 : 0;
  s("skin", curve(h([[-2, -15], [6, -14], [9.6, -9], [9.6, -5], [9, -3.6], [15.4 - soft * 1.6, 2.6, 1], [10.6, 4.2], [12.4, 6.2], [11, 7.6], [12, 9.4], [10.4, 11], [10.8, 14.6], [6.4, 17], [-1, 13], [-6, 8], [-10, 0], [-10, -8]])), { shade: "l", deep: 3.4, gap: 2 });
  // the villain's scowl, or not
  l(L.scowl ? poly(h([[2.2, -7.4], [9.6, -3.4]]), false) : curve(h([[2.6, -6], [6, -8 + soft], [9.4, -6]]), false), soft ? 1.1 : 2);
  l(curve(h([[3, -3.4], [5.6, -4.8], [8.6, -3]]), false), 1.1);
  l(oval(x + 6.6, y - 2.6, 1.3, 1.7), 1, { solid: true });
  l(curve(h([[8, 7.8], [10, 7.3], [12, 7.6]]), false), 1.1);
  if (soft) D.shape("cheek", oval(x + 4.4, y + 4, 2.8, 2.2), "rose", { shade: "none", w: 0 });
  if (L.beard === "full") s("beard", curve(h([[-8, -1, 1], [-3, 2], [1, 6], [6, 5.4], [13, 5, 1], [9, 7.6], [13, 10], [12, 19], [7, 25, 1], [0, 19], [-6, 10]])), { shade: "l", deep: 6, gap: 2 });
  else if (L.beard === "long") s("beard", curve(h([[-7, 0, 1], [-1, 4], [6, 5.4], [13, 5, 1], [10, 8], [14, 14], [13, 30], [6, 45, 1], [2, 30], [-5, 14]])), { shade: "l", deep: 6, gap: 2.4 });
  else if (L.beard === "moustache") s("beard", curve(h([[14, 4.4, 1], [8, 5], [1, 9, 1], [-1, 6.6, 1], [5, 6], [8, 3.4]])), { shade: "none", w: 1 });
  else if (L.beard === "whiskers") s("beard", curve(h([[-8, -2, 1], [-2.6, 0, 1], [0, 7], [5, 12, 1], [-1, 12], [-6, 7]])), { shade: "none", w: 1, tone: 2 });
  if (L.hair === "bald") s("hair", curve(h([[-9, -7, 1], [-4, -4], [-4, 2], [-8, 7, 1], [-12, 1]])), { shade: "none", tone: 2.2 });
  else {
    s("hair", curve(h([[10, -9, 1], [4, -9.6], [0, -5], [-1.6, 1], [-4, 3, 1], [-7, 8], [-11, 7], [-14, -2], [-12, -12], [-4, -18.6], [5, -17.6]])), { shade: "l", deep: 6, gap: 2 });
    l(curve(h([[6, -14], [-2, -12], [-7, -4]]), false), 0.8);
    if (L.hair === "topknot") s("hair", curve(h([[-9, -17], [-9, -23], [-2, -26], [7, -24.6, 1], [7, -20.4, 1], [-1, -20], [-3, -16]])), { shade: "none", tone: 2 }).shape("trim", oval(x - 6, y - 20.4, 2.4, 3.2), col("trim"), { shade: "none", w: 0.9 });
    if (L.hair === "coils") { // done up in loops, with pins and a flower
      s("hair", curve(h([[-9, -6], [-21, -8], [-23, 2], [-15, 8], [-8, 5]])), { shade: "l", deep: 4, gap: 2 });
      for (const [a, b, c, d] of [[-14, -27, 12, -20], [-18, -20, 14, -13]]) D.shape("trim", band(h([[a, b], [c, d]]).map((q) => q.slice(0, 2)), [1, 1]), col("trim"), { shade: "none", w: 0.8 });
      s("hair", curve(h([[-13, -14], [-15, -24], [-6, -31], [5, -29], [9, -21], [6, -15]])), { shade: "l", deep: 6, gap: 2 });
      l(curve(h([[-9, -17], [-4, -25], [4, -24]]), false), 0.8);
      for (let i = 0; i < 5; i++) D.shape("flower", oval(x + 7 + Math.cos(i * 1.257) * 3, y - 19 + Math.sin(i * 1.257) * 3, 2.3), L.colors.plume === undefined ? "rose" : L.colors.plume || null, { shade: "none", w: 0.8 });
    }
    if (L.hair === "bun") s("hair", oval(x - 15, y - 9, 6.6), { shade: "l", deep: 4, gap: 2 });
    if (L.hair === "queue") {
      s("hair", curve(h([[-12, 2, 1], [-16, 9], [-18, 21], [-20, 26, 1], [-13, 22], [-10, 8]])), { shade: "none", tone: 2.4 });
      s("trim", curve(h([[-12, 4], [-18, 1], [-18, 8], [-13, 6], [-10, 10], [-9, 4]])), { shade: "none", w: 1 });
    }
    if (L.hair === "ringlets") for (const [a, b] of [[-5, 7], [-6, 14], [-5, 21]]) s("hair", oval(x + a, y + b, 3.8, 4.6), { shade: "none", w: 1.1, tone: 2.4 });
  }
  if (L.lock === "streaked") {
    s("streak", curve(h([[1, -18, 1], [-7, -16], [-13, -5], [-11, 7, 1], [-8, 7, 1], [-8.6, -3], [-4, -12]])), { shade: "none", w: 1.1 });
    if (L.hair === "long") s("streak", curve(h([[-12, 6, 1], [-15, 14], [-18, 26], [-13, 29, 1], [-11, 18], [-8, 7, 1]])), { shade: "none", w: 1.1 });
  }
  if (L.lock !== "none") s("lock", curve(h([[0, -18, 1], [9, -18], [15, -10], [12.6, -0.6, 1], [8.4, -7], [2, -12]])), { shade: "none", w: 1.2 });
  if (L.mask === "domino") D.shape("mask", curve(h([[-3, -7, 1], [3, -9.4], [11, -8, 1], [12, -2], [13, 1, 1], [6, 2.6], [1, 1], [-3, -3, 1]])), L.colors.mask === undefined ? "black" : L.colors.mask, { shade: "none", w: 1.1 }).shape("eyehole", oval(x + 7, y - 3, 2.6, 1.7), null, { shade: "none", w: 0.8 }).line(poly(h([[-3, -5], [-11, -5]]), false), 1.4);
  else if (L.mask === "pallid") { // smooth, and with nobody in it
    D.shape("mask", curve(h([[1, -17, 1], [9, -15.6], [13, -8], [13.4, 0], [12.6, 8], [8, 17.6], [2, 15], [-2, 6], [-2.6, -6]])), L.colors.mask || null, { shade: "l", deep: 3, gap: 2.2 });
    l(curve(h([[5, -3], [8, -4.2], [11.4, -3]]), false), 1.5).line(curve(h([[8, 9], [10, 9.6], [12, 9]]), false), 1);
  }
  if (L.glasses !== "none") {
    l(oval(x + 7.4, y - 2.4, 4.4, 4), 1.4).line(poly(h([[3, -3], [-7, -4.4]]), false), 1.2).line(poly(h([[11.6, -3], [14, -3.4]]), false), 1.2);
    if (L.glasses === "double") l(oval(x + 6, y - 15, 4.4, 3.6), 1.5).line(poly(h([[1.6, -15], [-10, -12]]), false), 1.3);
  }
  const feather = (a, b, k = 1) => {
    s("plume", curve([[a, b, 1], [a - 8 * k, b - 14], [a - 22 * k, b - 20], [a - 36 * k, b - 12], [a - 38 * k, b - 2, 1], [a - 28 * k, b - 6], [a - 14 * k, b - 3]]), { shade: "b", deep: 5, gap: 2.2 });
    l(curve([[a, b], [a - 14 * k, b - 11], [a - 34 * k, b - 7]], false), 0.8);
  };
  if (L.hat === "plume") {
    feather(x + 4, y - 20);
    s("hat", curve(h([[-9, -14, 1], [-8, -25], [0, -28], [8, -25], [9, -14, 1]])), { shade: "l", deep: 6, gap: 2.4 });
    s("trim", curve(h([[-9.4, -14, 1], [-9, -18, 1], [0, -19.6], [9, -18, 1], [9.4, -14, 1], [0, -16]])), { shade: "none", w: 1 });
    s("hat", curve(h([[-22, -17, 1], [-10, -15.4], [0, -15.6], [10, -14], [21, -9, 1], [10, -9.4], [-2, -11], [-12, -10.6]])), { shade: "none" });
  } else if (L.hat === "tricorne") {
    s("hat", curve(h([[-17, -11, 1], [-12, -20], [-1, -26], [9, -19], [18, -11, 1], [8, -13], [-6, -13.4]])), { shade: "l", deep: 6, gap: 2.4 });
    l(curve(h([[-15, -13], [-2, -17], [15, -13]]), false), 1.4);
    s("trim", oval(x - 5, y - 18, 3), { shade: "none", w: 1 });
  } else if (L.hat === "bicorne") {
    s("hat", curve(h([[-20, -9, 1], [-14, -20], [0, -27], [14, -19], [21, -9, 1], [9, -13], [-8, -13]])), { shade: "l", deep: 7, gap: 2.4 });
    s("trim", oval(x + 6, y - 18, 3.4), { shade: "none", w: 1 });
  } else if (L.hat === "round") {
    s("hat", curve(h([[-10, -13, 1], [-9, -24], [0, -27], [9, -24], [10, -13, 1]])), { shade: "l", deep: 6, gap: 2.4 });
    s("trim", box(x - 10, y - 17.4, 20, 4), { shade: "none", w: 1 });
    s("hat", curve(h([[-18, -13.4], [-8, -14.6], [8, -14.4], [18, -12], [10, -9.8], [-10, -10]])), { shade: "none" });
  } else if (L.hat === "miller") s("hat", curve(h([[10, -10, 1], [9, -20], [0, -26], [-12, -22], [-22, -8], [-26, 4, 1], [-18, 2], [-11, -6], [0, -11]])), { shade: "l", deep: 7, gap: 2.8 });
  else if (L.hat === "crown") {
    s("hat", poly(h([[-10, -12], [-13, -27], [-6, -20], [-1, -30], [4, -20], [11, -27], [10, -11]])), { shade: "l", deep: 6, gap: 2.4 });
    for (const [a, b] of [[-13, -27], [-1, -30], [11, -27]]) s("trim", oval(x + a, y + b, 2.2), { shade: "none", w: 1 });
    l(poly(h([[-10, -15], [10, -14.4]]), false), 1.1);
  } else if (L.hat === "turban") {
    feather(x + 6, y - 26, 0.5);
    s("hat", curve(h([[-13, -10], [-16, -18], [-8, -27], [3, -28], [12, -21], [12, -11], [0, -9]])), { shade: "l", deep: 7, gap: 2.4 });
    for (const k of [0, 5, 10]) l(curve(h([[-14 + k, -13 - k], [0, -18 - k * 0.6], [11 - k * 0.6, -14 - k]]), false), 0.9);
    s("trim", oval(x + 7, y - 19, 3), { shade: "none", w: 1 });
  } else if (L.hat === "helmet") {
    feather(x + 1, y - 26);
    s("hat", curve(h([[11, -8, 1], [10, -20], [0, -27], [-10, -23], [-14, -8], [-12, 8, 1], [-5, 6], [-4, -5], [2, -9]])), { shade: "l", deep: 7, gap: 2.4 });
    l(curve(h([[11, -11], [0, -14], [-13, -10]]), false), 1.1);
  } else if (L.hat === "bonnet") {
    s("hat", curve(h([[-6, -18], [-17, -14], [-19, -2], [-12, 8, 1], [-3, 3], [3, -8], [11, -11, 1], [15, -19, 1], [4, -22]])), { shade: "l", deep: 8, gap: 2.6 });
    s("trim", band(h([[12, -14], [3, -13], [-3, -4], [-8, 5]]), [2, 2, 2, 2]), { shade: "none", w: 1 });
  } else if (L.hat === "hood") s("hat", curve(h([[11, -12, 1], [4, -22], [-8, -21], [-17, -8], [-16, 12], [-19, 22, 1], [-3, 21], [0, 12], [-4, 2], [2, -9]])), { shade: "l", deep: 8, gap: 2.8 });
  else if (L.hat === "topper") {
    s("hat", curve(h([[-9, -13, 1], [-11, -30], [-12, -39, 1], [0, -41.5], [12, -38, 1], [10, -28], [9, -12.6, 1]])), { shade: "l", deep: 6, gap: 2.4 });
    s("trim", band(h([[-9.6, -16.6], [0, -17.6], [9.4, -16]]), [2.4, 2.4, 2.4]), { shade: "none", w: 1 });
    s("hat", curve(h([[-19, -14.6], [-8, -14], [8, -13.8], [19, -13.4], [10, -9.6], [-10, -9.8]])), { shade: "none" });
  } else if (L.hat === "tall") {
    s("hat", curve(h([[-9, -13, 1], [-4, -36], [-6, -54, 1], [5, -34], [9, -13, 1]])), { shade: "l", deep: 6, gap: 2.4 });
    s("hat", curve(h([[-20, -13], [0, -16], [20, -11], [8, -9.4], [-10, -9.6]])), { shade: "none" });
    s("trim", box(x - 9, y - 18, 18, 4), { shade: "none", w: 1 });
  } else if (L.hat === "courtcap") { // tall and stiff, tied under the chin
    s("hat", curve(h([[-11, -11, 1], [-15, -30], [-13, -48], [-3, -55], [6, -47], [8, -30], [10, -13, 1]])), { shade: "l", deep: 7, gap: 2.4 });
    l(curve(h([[-6, -14], [-7, -34], [-3, -49]]), false), 0.9);
    s("trim", band(h([[-11, -13], [0, -15.6], [10, -14]]), [2.6, 2.6, 2.6]), { shade: "none", w: 1 });
    l(curve(h([[-4, -12], [-3, 4], [6, 17]]), false), 1.2);
  } else if (L.hat === "cone") {
    s("hat", curve(h([[-30, -7, 1], [-14, -18], [0, -31, 1], [14, -18], [29, -5, 1], [0, -10]])), { shade: "l", deep: 9, gap: 2.6 });
    for (const a of [-18, -8, 3, 14]) l(curve(h([[0, -30], [a * 0.6, -19], [a * 1.2, -9]]), false), 0.8);
  } else if (L.hat === "wreath") for (const [a, b] of [[9, -13], [4, -17], [-2, -19], [-8, -17], [-12, -12]]) s("hat", oval(x + a, y + b, 3.8, 3.2), { shade: "none", w: 1 });

  if (L.ears === "cat") {
    const up = L.hat === "none" ? 0 : -4;
    s("ear2", curve(h([[0, -15 + up, 1], [5, -23 + up], [12, -29 + up, 1], [14, -21 + up], [12, -11 + up, 1]])), { shade: "none", w: 1.4 });
    s("ears", curve(h([[-15, -7 + up, 1], [-15, -20 + up], [-11, -30 + up, 1], [-2, -24 + up], [3, -15 + up, 1]])), { shade: "none", w: 1.4 });
    D.shape("inear", curve(h([[-11, -12 + up, 1], [-12, -19 + up], [-10, -25 + up, 1], [-4, -21 + up], [-1, -15 + up, 1]])), "rose", { shade: "none", w: 0.9 });
  }
  drawArm(near);
  if (L.shoulder === "parrot") parrot(D, near.sh[0] - 3, near.sh[1] - 11, 0.86, L.colors.shoulder === undefined ? "green" : L.colors.shoulder || null);
  return D;
}

// What is drawn in this ink is yellow on the plain sheet too.
const YELLOW = "#eeb420";
export function yellowSign(D, x, y, k, w = 3, ink = YELLOW) { // nobody has said what it looks like
  const q = (a, b, c) => (c ? [x + a * k, y + b * k, 1] : [x + a * k, y + b * k]);
  const sweep = (n, f) => curve([...Array(n)].map((_, i) => q(...f(i / (n - 1)))), false), turn = (cx, cy, r0, r1, a0, a1, flat = 1) => (t) => { const r = r0 + (r1 - r0) * t, a = a0 + (a1 - a0) * t; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * flat]; };
  D.line(sweep(9, turn(-1, -15, 17, 18, 2.75, 0.02)), w, { ink });
  D.line(sweep(13, turn(-2, -11, 3, 9, 2.2, 7.2)), w, { ink });
  D.line(sweep(10, turn(-3, 10, 9, 7.5, -0.95, 3.1)), w, { ink });
  D.line(oval(...q(12, 9), k * 1.6), w * 0.5, { ink, solid: true });
}
// A rag of the mantle hanging from (x, y), w wide and h long, scolloped at the foot.
export function tatter(D, x, y, w, h, r, { ink = YELLOW, folds = 3 } = {}) {
  const n = Math.max(2, Math.round(w / 15)), foot = [];
  for (let i = n; i >= 0; i--) {
    const a = x + (w * i) / n, long = h * (0.72 + r() * 0.28);
    if (i < n) foot.push([a + w / n / 2 + (r() - 0.5) * 4, y + h * (0.5 + r() * 0.16)]);
    foot.push([a + (r() - 0.5) * 8, y + long, 1]);
  }
  const d = curve([[x + 2, y, 1], [x + w - 2, y, 1], [x + w + 3, y + h * 0.4], ...foot, [x - 3, y + h * 0.4]]);
  D.line(d, 0.6, { solid: true, ink, edge: true }).line(d, 1.6);
  for (let i = 1; i <= folds; i++) { const a = x + (w * i) / (folds + 1); D.line(curve([[a, y + 4], [a + (r() - 0.5) * 7, y + h * 0.3], [a + (r() - 0.5) * 9, y + h * 0.52]], false), 0.9); }
  for (let i = 0; i < 2; i++) { const a = x + w * (0.2 + r() * 0.6), b = y + h * (0.25 + r() * 0.25); D.line(oval(a, b, 2 + r() * 2.4, 3.4 + r() * 4), 0.9, { solid: true }); }
}

// ---- things ------------------------------------------------------------------------------------------
// Captain Flint, two hundred years old, standing at x, y.
function parrot(D, x, y, k, color, id = "shoulder") {
  const q = (a, b, c) => (c ? [x + a * k, y + b * k, 1] : [x + a * k, y + b * k]);
  D.shape(id, curve([q(-3, -8), q(-10, 8), q(-12, 27, 1), q(-5, 24), q(2, 4)]), color, { shade: "l", deep: 3 * k });
  D.shape(id, curve([q(-9, -10), q(-7, -26), q(2, -34), q(11, -30), q(12, -21), q(9, -8), q(2, 1), q(-5, 0)]), color, { shade: "l", deep: 5 * k });
  D.shape("wing", curve([q(-7, -20), q(0, -19), q(1, -8), q(-6, 6, 1), q(-10, -6)]), "crimson", { shade: "none", w: 1.1 });
  D.shape("beak", curve([q(11, -29, 1), q(18, -26), q(17, -18, 1), q(11, -22, 1)]), "gamboge", { shade: "none", w: 1.1 }).line(oval(...q(6, -27), 1.7 * k), 1, { solid: true });
  D.line(poly([q(0, 0), q(0, 4)], false), 1.6).line(poly([q(4, -1), q(4, 4)], false), 1.6);
}
// A bed, and somebody in it: "up" on the pillows, or "down".  They take their colours from the character.
function bedstead(D, m, who, c = {}) {
  for (const x of [-92, 84]) D.shape("bedposts", box(x, x < 0 ? -58 : -92, 9, x < 0 ? 58 : 92), "umber", { shade: "r", deep: 3 }).shape("bedposts", oval(x + 4.5, x < 0 ? -60 : -94, 6), "umber", { shade: "none" });
  D.shape("bedposts", curve([[60, -40, 1], [60, -70], [74, -80], [86, -80, 1], [86, -40, 1]]), "umber", { shade: "none" });
  D.shape("pillow", puffs(62, -52, 27, 13, 5, chance(4), 0.06), null, { shade: "b", deep: 5 });
  const gown = c.coat ?? null, hair = c.hair ?? "umber", skin = c.skin ?? "flesh";
  if (who === "up") {
    D.shape("hair", curve([[48, -100, 1], [56, -108], [70, -106], [76, -92], [80, -72], [74, -56], [62, -62], [62, -84]]), hair, { shade: "r", deep: 6 });
    D.shape("coat", curve([[34, -44, 1], [40, -62], [52, -76], [66, -76], [80, -60], [84, -44, 1]]), gown, { shade: "r", deep: 8 });
    D.shape("skin", curve([[56, -102, 1], [46, -100], [44, -93], [40, -88, 1], [44, -86], [44, -80], [50, -76], [54, -70, 1], [64, -72, 1], [66, -88]]), skin, { shade: "none" });
    D.shape("hair", curve([[45, -101, 1], [52, -109], [66, -108], [72, -96], [70, -82], [62, -86], [58, -96]]), hair, { shade: "r", deep: 5 });
    D.line(curve([[46, -95], [49, -96], [52, -95]], false), 1.4).line(oval(49, -93, 1.2), 0.9, { solid: true }).line(curve([[44, -82], [47, -82], [49, -83]], false), 1.1).shape("rouge", oval(54, -87, 3), "rose", { shade: "none", w: 0 });
  } else if (who) {
    D.shape("hair", curve([[52, -70], [62, -80], [78, -76], [86, -62], [82, -50], [66, -52]]), hair, { shade: "b", deep: 5 });
    D.shape("coat", curve([[26, -46, 1], [30, -58], [46, -62], [56, -56], [58, -46, 1]]), gown, { shade: "b", deep: 6 });
    D.shape("skin", curve([[52, -56, 1], [54, -66], [58, -70], [59, -75, 1], [63, -72], [69, -72], [73, -64], [70, -55], [60, -53]]), skin, { shade: "none" });
    D.line(curve([[63, -68], [65, -65], [68, -66]], false), 1.2).line(poly([[56, -65], [59, -63]], false), 1);
  }
  D.shape("blanket", curve([[-86, -46, 1], [-30, -50], [38, -46, 1], [44, -12, 1], [-86, -10, 1]]), m("blue"), { shade: "b", deep: 9 });
  D.shape("sheets", curve([[20, -48, 1], [44, -48], [84, -40, 1], [84, -12, 1], [38, -12, 1]]), null, { shade: "b", deep: 6 });
  for (const [a, b, k] of [[-74, -40, "crimson"], [-44, -40, "gamboge"], [-14, -40, "green"], [-60, -24, "gamboge"], [-28, -24, "crimson"], [4, -24, "purple"]]) D.shape("patches", box(a, b, 22, 14), k, { shade: "none", w: 1 });
  D.shape("bedposts", box(-90, -13, 180, 7), "umber", { shade: "none" });
  if (who === "up") D.shape("coat", band([[54, -64], [38, -58], [22, -66]], [6, 5, 4.4]), gown, { shade: "b", deep: 4 }).shape("skin", oval(16, -69, 5.4, 4), skin, { shade: "none" });
  else if (who) {
    const r = chance(17);
    D.shape("coat", band([[52, -56], [36, -52], [20, -52]], [5, 4.6, 4]), gown, { shade: "b", deep: 4 }).shape("prop", puffs(14, -53, 15, 10, 10, r, 0.1), "umber", { shade: "b", deep: 6 });
  }
}
// The apple barrel, and the boy in it.
function applebarrel(D, m, c) {
  D.shape("inside", oval(0, -84, 35, 8), "black", { shade: "none" });
  if (c) {
    const hair = c.hair ?? "umber", skin = c.skin ?? "flesh";
    D.shape("skin", curve([[-13, -82, 1], [-14, -100], [-4, -112], [9, -108], [13, -97], [17, -92, 1], [12, -89], [10, -82, 1]]), skin, { shade: "l", deep: 5 });
    D.shape("hair", curve([[11, -107, 1], [2, -119], [-13, -114], [-20, -100], [-16, -84, 1], [-10, -92], [-5, -103]]), hair, { shade: "l", deep: 6 });
    D.line(oval(7, -99, 1.7), 1, { solid: true }).line(poly([[4, -105], [10, -106]], false), 1.2);
    for (const x of [-22, 22]) D.shape("skin", curve([[x - 6, -78], [x - 5, -87], [x + 5, -87], [x + 6, -78]]), skin, { shade: "none" });
  } else for (const [x, y, k] of [[-20, -86, "crimson"], [16, -86, "crimson"], [-2, -90, "green"]]) D.shape("apples", oval(x, y, 10, 9), k, { shade: "r", deep: 4 }).line(poly([[x, y - 8], [x + 2, y - 13]], false), 1.4);
  D.shape("barrel", curve([[-34, -82, 1], [0, -76], [34, -82, 1], [42, -44], [34, 0, 1], [-34, 0, 1], [-42, -44]]), m("umber"), { shade: "r", deep: 10 });
  for (const x of [-18, 0, 18]) D.line(curve([[x, -77], [x * 1.28, -42], [x, -1]], false), 0.9);
  for (const [y, w] of [[-66, 38], [-22, 39]]) D.shape("hoops", band([[-w, y], [0, y + 5], [w, y]], [3.4, 3.4, 3.4]), "black", { shade: "none" });
}
// The sun and the moon come down on a string, as they do in any well-found theatre.
function sunOrMoon(D, color, sun) {
  const y = -352, k = 44;
  D.line(poly([[0, y - k], [0, -456]], false), 1.2);
  if (sun) for (let i = 0; i < 16; i++) { const a = i * 0.3927, p = (n, t) => [Math.sin(a + t) * n, y - Math.cos(a + t) * n]; D.shape("rays", poly([p(k, -0.17), p(i % 2 ? k * 1.45 : k * 1.8, 0), p(k, 0.17)]), i % 2 ? "vermilion" : "gamboge", { shade: "none", w: 1.1 }); }
  D.shape(sun ? "sun" : "moon", sun ? oval(0, y, k) : curve([[8, y - k, 1], [-26, y - 34], [-44, y], [-26, y + 34], [8, y + k, 1], [-8, y + 24], [-12, y + 8], [-3, y + 3, 1], [-13, y - 6], [-8, y - 24]]), color, { shade: "l", deep: 9 });
  if (sun) {
    for (const x of [-15, 15]) { D.line(curve([[x - 8, y - 8], [x, y - 13], [x + 8, y - 8]], false), 1.4).line(curve([[x - 7, y - 3], [x, y - 7], [x + 7, y - 3], [x, y]]), 1).line(oval(x, y - 3.6, 2.4), 1, { solid: true }).shape("cheeks", oval(x * 1.6, y + 10, 6, 4.4), "rose", { shade: "none", w: 0 }); }
    D.line(curve([[2, y - 2], [-3, y + 8], [3, y + 9]], false), 1.3).line(curve([[-14, y + 17], [0, y + 25], [14, y + 17]], false), 1.7);
  } else D.line(curve([[-27, y - 9], [-21, y - 6], [-16, y - 9]], false), 1.3).line(curve([[-28, y - 15], [-21, y - 18], [-15, y - 15]], false), 1).line(curve([[-20, y + 15], [-15, y + 18], [-10, y + 14]], false), 1.4);
}
function thing(draw) {
  return (L) => {
    const D = new Drawing(), main = L.colors.main;
    draw(D, (own) => (main === undefined ? own : main || null), L.colors);
    return D;
  };
}
export const THINGS = {
  table: thing((D, m) => {
    D.shape("legs", box(-42, -44, 9, 44), "umber").shape("legs", box(33, -44, 9, 44), "umber");
    D.shape("cloth", poly([[-52, -54], [52, -54], [56, -22], [40, -28], [20, -21], [0, -28], [-20, -21], [-40, -28], [-56, -22]]), m("crimson"), { shade: "b", deep: 8 });
    D.shape("top", box(-54, -58, 108, 6), "umber", { shade: "none" });
    D.shape("bottle", curve([[-24, -58, 1], [-24, -76], [-19, -82], [-19, -92, 1], [-14, -92, 1], [-14, -82], [-9, -76], [-9, -58, 1]]), "bottle", { deep: 4 }).shape("cup", poly([[8, -72], [22, -72], [19, -58], [11, -58]]), "gamboge", { deep: 4 });
  }),
  barrel: thing((D, m) => {
    D.shape("barrel", curve([[-20, -58, 1], [20, -58, 1], [26, -30], [20, 0, 1], [-20, 0, 1], [-26, -30]]), m("umber"));
    for (const x of [-10, 0, 10]) D.line(curve([[x, -57], [x * 1.3, -30], [x, -1]], false), 0.8);
    for (const y of [-48, -14]) D.shape("hoops", band([[-24, y], [0, y + 2], [24, y]], [3, 3, 3]), "black", { shade: "none" });
    D.line("M-10 -26L10 -26M-10 -34L-10 -22M0 -36L0 -24M10 -34L10 -22", 1.4);
  }),
  chest: thing((D, m) => {
    D.shape("chest", box(-36, -30, 72, 30), m("umber")).shape("lid", curve([[-38, -30, 1], [-36, -48], [0, -54], [36, -48], [38, -30, 1]]), m("umber"), { shade: "b", deep: 7 });
    for (const x of [-26, 20]) D.shape("bands", box(x, -50, 7, 50), "gamboge", { shade: "none" });
    D.shape("bands", box(-6, -36, 12, 14), "gamboge", { deep: 3 }).line(oval(0, -30, 2), 1.4, { solid: true });
  }),
  throne: thing((D, m) => {
    D.shape("frame", curve([[-34, 0, 1], [-34, -92], [-20, -112], [0, -128, 1], [20, -112], [34, -92], [34, 0, 1]]), "gamboge").shape("cushion", curve([[-22, -46, 1], [-22, -90], [0, -108], [22, -90], [22, -46, 1]]), m("crimson"), { shade: "l" });
    D.shape("cushion", box(-30, -52, 60, 14), m("crimson"), { shade: "b", deep: 5 }).shape("frame", box(-40, -66, 12, 66), "gamboge", { deep: 4 }).shape("frame", box(28, -66, 12, 66), "gamboge", { deep: 4 });
    for (const x of [-34, 34]) D.shape("frame", oval(x, -70, 9), "gamboge", { deep: 4 });
  }),
  boat: thing((D, m) => {
    D.shape("sail", curve([[2, -140, 1], [40, -90], [52, -40, 1], [2, -46, 1]]), null, { shade: "r" }).shape("mast", box(-3, -146, 5, 120), "umber", { shade: "none" });
    D.shape("hull", curve([[-88, -44, 1], [-40, -30], [40, -30], [92, -46, 1], [74, -8], [58, 0, 1], [-56, 0, 1], [-76, -14]]), m("vermilion"), { shade: "b", deep: 13 });
    D.line(curve([[-82, -34], [-40, -21], [40, -21], [86, -35]], false), 1.4);
    D.shape("water", curve([[-104, 2, 1], [-96, -9], [-82, -3, 1], [-72, -11], [-56, -3, 1], [-44, -11], [-28, -3, 1], [-16, -11], [0, -3, 1], [12, -11], [28, -3, 1], [40, -11], [56, -3, 1], [68, -11], [84, -3, 1], [94, -10], [106, 2, 1]]), "blue", { shade: "none" });
  }),
  coach: thing((D, m) => {
    D.shape("body", curve([[-64, -40, 1], [-74, -84], [-50, -116], [0, -126], [50, -116], [74, -84], [64, -40, 1], [30, -26], [-30, -26]]), m("gamboge"), { deep: 18 });
    D.shape("window", curve([[-20, -60, 1], [-20, -92], [0, -104], [20, -92], [20, -60, 1]]), "sky", { shade: "none" }).shape("curtains", curve([[-20, -60, 1], [-20, -92], [0, -104, 1], [-8, -84], [-14, -60, 1]]), "crimson", { deep: 4 }).shape("curtains", curve([[20, -60, 1], [20, -92], [0, -104, 1], [8, -84], [14, -60, 1]]), "crimson", { deep: 4 });
    D.shape("crown", poly([[-14, -124], [-18, -144], [-7, -135], [0, -150], [7, -135], [18, -144], [14, -124]]), "crimson");
    for (const [x, r] of [[-54, 26], [54, 22]]) {
      D.shape("wheels", oval(x, -r, r), "crimson", { deep: 5 }).shape("spaces", oval(x, -r, r - 6), null, { shade: "none" });
      for (let i = 0; i < 4; i++) D.line(poly([[x + Math.cos(i * 0.785) * (r - 6), -r + Math.sin(i * 0.785) * (r - 6)], [x - Math.cos(i * 0.785) * (r - 6), -r - Math.sin(i * 0.785) * (r - 6)]], false), 2);
      D.shape("wheels", oval(x, -r, 5), "crimson", { shade: "none" });
    }
  }),
  pumpkin: thing((D, m) => {
    for (const [x, w] of [[-22, 18], [22, 18], [-11, 17], [11, 17], [0, 14]]) D.shape("pumpkin", oval(x, -23, w, 23), m("vermilion"), { deep: 7 });
    D.shape("stalk", curve([[-4, -44, 1], [-3, -54], [6, -62, 1], [9, -57, 1], [4, -50], [5, -44, 1]]), "green", { shade: "none" });
  }),
  fire: thing((D, m) => {
    D.shape("flames", curve([[-26, -8, 1], [-30, -30], [-20, -50, 1], [-14, -36], [-8, -62], [2, -86, 1], [8, -56], [16, -46, 1], [18, -58, 1], [30, -30], [24, -8, 1]]), m("vermilion"), { shade: "none" }).shape("heart", curve([[-14, -8, 1], [-15, -24], [-4, -34], [0, -50, 1], [8, -30], [14, -20], [12, -8, 1]]), "gamboge", { shade: "none" });
    D.shape("logs", band([[-36, -2], [34, -13]], [6, 6]), "umber", { deep: 4 }).shape("logs", band([[-34, -13], [36, -2]], [6, 6]), "umber", { deep: 4 });
  }),
  cat: thing((D, m) => {
    const c = m("black");
    D.shape("cat", curve([[-24, 0, 1], [-28, -20], [-12, -38], [2, -42], [2, -58, 1], [8, -52], [15, -52], [21, -59, 1], [23, -44], [16, -34], [16, -14], [22, 0, 1]]), c, { shade: "l", deep: 8 }).shape("cat", curve([[-20, -2, 1], [-40, -4], [-46, -24], [-38, -44], [-34, -40], [-39, -24], [-34, -12], [-20, -10, 1]]), c, { shade: "none" });
    D.shape("eyes", oval(9, -46, 1.8), "gamboge", { shade: "none", w: 0.8 }).shape("eyes", oval(17, -46, 1.8), "gamboge", { shade: "none", w: 0.8 });
  }),
  dragon: thing((D, m) => {
    const c = m("green");
    D.shape("wings", curve([[-10, -96, 1], [-30, -160], [-76, -206, 1], [-84, -168], [-112, -160, 1], [-104, -128], [-124, -106, 1], [-88, -96], [-60, -74, 1]]), "vermilion", { shade: "l" });
    D.line(poly([[-14, -98], [-74, -200]], false), 1.4).line(poly([[-18, -94], [-108, -158]], false), 1.2).line(poly([[-24, -88], [-118, -107]], false), 1.2);
    D.shape("dragon", curve([[-50, -30, 1], [-92, -8], [-140, -16], [-164, -48], [-150, -70], [-160, -84, 1], [-132, -80, 1], [-138, -64], [-146, -46], [-128, -34], [-96, -34], [-54, -66]]), c, { shade: "b" });
    D.shape("dragon", curve([[-66, -40], [-44, -88], [6, -104], [34, -128], [42, -168], [66, -190], [72, -206, 1], [80, -192], [98, -186], [128, -168], [132, -158, 1], [104, -156], [90, -152], [86, -138], [80, -92], [54, -52], [20, -26], [-34, -20]]), c, { deep: 24, shade: "l" });
    D.shape("belly", curve([[84, -142], [77, -94], [50, -56], [12, -30], [6, -46], [40, -78], [62, -112], [70, -146]]), "gamboge", { shade: "none" });
    for (const t of [0, 1, 2, 3, 4]) D.line(poly([[[72, -128], [66, -108], [54, -88], [38, -70], [20, -54]][t], [[83, -124], [77, -98], [62, -74], [42, -50], [20, -34]][t]], false), 1);
    D.shape("jaw", curve([[92, -156, 1], [112, -150], [126, -150, 1], [108, -140], [88, -144]]), c, { shade: "none" });
    D.shape("fire", curve([[124, -156, 1], [146, -168], [172, -164, 1], [160, -156], [178, -146, 1], [156, -146], [160, -136, 1], [138, -146]]), "vermilion", { shade: "none" });
    for (const x of [-46, 22]) D.shape("dragon", curve([[x - 12, -44], [x + 14, -46], [x + 18, -16], [x + 34, -6], [x + 38, 0, 1], [x - 4, 0, 1], [x - 2, -16]]), c, { deep: 7 }).line(poly([[x + 14, -8], [x + 18, 0]], false), 1.2).line(poly([[x + 24, -8], [x + 28, 0]], false), 1.2);
    for (const [x, y] of [[-30, -98], [-10, -106], [12, -112], [30, -134], [38, -158]]) D.shape("spines", poly([[x - 7, y + 3], [x - 7, y - 13], [x + 7, y]]), "vermilion", { shade: "none" });
    D.shape("eye", oval(88, -176, 5, 4), "gamboge", { shade: "none" }).line(oval(90, -176, 1.6), 1, { solid: true }).line(poly([[80, -184], [94, -179]], false), 2.4).line(oval(122, -166, 1.6), 1, { solid: true });
  }),
  bush: thing((D, m) => {
    const r = chance(9);
    D.shape("leaves", puffs(0, -34, 52, 36, 13, r), m("green"), { deep: 20, shade: "l" });
    for (let i = 0; i < 12; i++) {
      const x = -34 + r() * 68, y = -56 + r() * 42;
      D.shape("roses", oval(x, y, 4.6), "crimson", { shade: "none", w: 1.1 }).line(oval(x, y, 1.6), 0.8);
    }
  }),
  holly: thing((D, m) => {
    const r = chance(23);
    for (const [x, y, k] of [[-34, -34, 40], [36, -32, 38], [0, -62, 46], [-6, -26, 40]]) D.shape("leaves", puffs(x, y, k, k * 0.76, 11, r), m("bottle"), { deep: 12, shade: "l" });
    for (let i = 0; i < 15; i++) D.shape("berries", oval(-56 + r() * 112, -70 + r() * 60, 3.6), "crimson", { shade: "none", w: 1 });
    D.shape("snow", curve([[-70, -48, 1], [-52, -66], [-36, -70], [-26, -96], [0, -108], [28, -96], [38, -70], [58, -64], [72, -44, 1], [54, -52], [40, -48], [26, -76], [0, -82], [-22, -76], [-36, -50], [-52, -54]]), null, { shade: "b", deep: 6 });
  }),
  couch: thing((D, m) => {
    D.shape("couch", curve([[-82, -30, 1], [-84, -80], [-60, -90], [60, -90], [84, -80], [82, -30, 1]]), m("blue"), { shade: "b", deep: 10 }).line(poly([[0, -88], [0, -44]], false), 1.1);
    D.shape("quilt", curve([[-20, -94, 1], [44, -94, 1], [50, -60], [46, -34, 1], [-16, -36, 1]]), "crimson", { shade: "l", deep: 8 });
    for (const y of [-78, -62, -46]) D.line(poly([[-18, y], [48, y]], false), 0.8);
    for (const x of [-2, 14, 30]) D.line(poly([[x, -94], [x + 2, -35]], false), 0.8);
    D.shape("couch", box(-80, -44, 160, 34), m("blue"), { shade: "b", deep: 8 });
    for (const s of [-1, 1]) D.shape("couch", curve([[s * 98, -8, 1], [s * 100, -52], [s * 88, -62], [s * 74, -52], [s * 74, -8, 1]]), m("blue"), { shade: "l", deep: 6 }).shape("feet", box(s * 86 - 5, -9, 10, 9), "umber", { shade: "none" });
  }),
  armchair: thing((D, m) => {
    D.shape("chair", curve([[-34, -24, 1], [-42, -104], [-22, -124], [12, -120], [24, -98], [22, -24, 1]]), m("bottle"), { shade: "l", deep: 10 });
    D.shape("seat", box(-32, -50, 72, 28), m("bottle"), { shade: "b", deep: 8 });
    D.shape("chair", curve([[-22, -8, 1], [-24, -62], [-10, -74], [36, -72], [46, -60], [42, -8, 1]]), m("bottle"), { shade: "r", deep: 9 });
    for (const x of [-20, 32]) D.shape("feet", box(x, -9, 9, 9), "umber", { shade: "none" });
  }),
  ship: thing((D, m) => {
    for (const [x, h] of [[-46, 104], [4, 128], [50, 96]]) {
      D.shape("mast", box(x - 2, -h - 32, 4, h + 8), "umber", { shade: "none", w: 1 });
      for (const [k, w] of [[0, 23], [0.36, 19], [0.68, 14]]) D.shape("sails", curve([[x - w, -h + 24 + (h - 56) * (0.66 - k) + 8, 1], [x - w + 4, -h + (h - 56) * (0.66 - k) - 6, 1], [x + w - 2, -h + (h - 56) * (0.66 - k) - 6, 1], [x + w + 7, -h + 10 + (h - 56) * (0.66 - k)], [x + w - 1, -h + 24 + (h - 56) * (0.66 - k) + 8, 1], [x, -h + 20 + (h - 56) * (0.66 - k)]]), null, { deep: 8 });
    }
    D.shape("flag", poly([[4, -160], [30, -154], [4, -146]]), "crimson", { shade: "none" });
    D.shape("hull", curve([[-92, -40, 1], [-84, -44, 1], [-60, -28], [40, -26], [84, -34, 1], [116, -44, 1], [92, -24], [76, 0, 1], [-74, 0, 1], [-86, -18]]), m("umber"), { shade: "b", deep: 10 });
    for (let x = -62; x < 70; x += 20) D.shape("ports", box(x, -19, 8, 7), "black", { shade: "none", w: 1 });
  }),
  stove: thing((D, m) => {
    D.shape("pipe", box(-7, -210, 14, 110), "grey", { shade: "r", deep: 5 }).shape("pipe", box(-10, -170, 20, 7), "grey", { shade: "none" });
    for (const x of [-24, 18]) D.shape("stove", box(x, -12, 7, 12), m("black"), { shade: "none" });
    D.shape("stove", curve([[-32, -12, 1], [-36, -50], [-28, -98, 1], [28, -98, 1], [36, -50], [32, -12, 1]]), m("grey"), { shade: "r", deep: 14 });
    D.shape("stove", box(-35, -104, 70, 9), m("grey"), { shade: "none" }).shape("glow", box(-17, -56, 34, 28), "gamboge", { shade: "none" });
    D.shape("fire", curve([[-13, -29, 1], [-13, -40], [-7, -50, 1], [-3, -40], [2, -52, 1], [6, -40], [11, -47, 1], [13, -29, 1]]), "vermilion", { shade: "none", w: 1.1 });
    for (const x of [-8, 1, 10]) D.line(poly([[x, -56], [x, -28]], false), 1.6);
    D.line(poly([[-24, -78], [24, -78]], false), 1).line(poly([[-24, -70], [24, -70]], false), 1);
  }),
  easel: thing((D, m) => { // "The Passage of the Red Sea"
    D.shape("easel", band([[0, -20], [0, -168]], [3, 3]), "umber", { shade: "none" });
    for (const s of [-1, 1]) D.shape("easel", band([[s * 44, 0], [s * 8, -164]], [3.6, 3]), "umber", { shade: "none" });
    D.shape("canvas", box(-58, -146, 116, 92), null, { shade: "none" });
    D.shape("seasky", box(-52, -140, 104, 30), "gamboge", { shade: "none", w: 1 });
    D.shape("redsea", curve([[-52, -60, 1], [-52, -116, 1], [-32, -126], [-14, -104], [-8, -60, 1]]), m("crimson"), { shade: "r", deep: 9 }).shape("redsea", curve([[52, -60, 1], [52, -118, 1], [34, -128], [16, -106], [10, -60, 1]]), m("crimson"), { shade: "l", deep: 9 });
    for (const [a, b] of [[-44, -84], [-30, -96], [-28, -74], [30, -98], [40, -82], [26, -72]]) D.line(curve([[a - 6, b], [a, b - 5], [a + 7, b]], false), 1);
    D.line(oval(1, -84, 3, 3.6), 1, { solid: true }).line(poly([[1, -80], [-3, -64], [5, -64]]), 1, { solid: true });
    D.shape("easel", box(-52, -55, 104, 6), "umber", { shade: "none" });
  }),
  arbour: thing((D, m) => { // the one on the title-page of 1615
    const r = chance(23), leaf = m("green");
    for (const s of [-1, 1]) for (const a of [62, 84]) D.shape("posts", box(s * a - 3.5, -190, 7, 190), "umber", { shade: "r", deep: 3 });
    for (const s of [-1, 1]) for (let y = -178; y < -10; y += 21) D.line(poly([[s * 62, y], [s * 84, y + 19]], false), 1.5).line(poly([[s * 84, y], [s * 62, y + 19]], false), 1.5);
    D.shape("posts", band([[-88, -188], [-60, -222], [0, -240], [60, -222], [88, -188]], [5, 5, 5, 5, 5]), "umber", { shade: "b", deep: 3 });
    D.shape("posts", band([[-62, -186], [-40, -207], [0, -219], [40, -207], [62, -186]], [4, 4, 4, 4, 4]), "umber", { shade: "none" });
    for (const [x, y, k] of [[-76, -30, 17], [-70, -76, 20], [-80, -122, 18], [-74, -166, 22], [-62, -204, 22], [-28, -228, 23], [12, -236, 22], [48, -222, 23], [74, -190, 22], [78, -142, 19], [70, -98, 20], [80, -54, 18], [72, -16, 17]]) D.shape("leaves", puffs(x, y, k * 1.15, k * 0.85, 9, r), leaf, { shade: "l", deep: 6 });
    for (const [x, y] of [[-80, -38], [-62, -84], [-88, -130], [-66, -172], [-46, -218], [-10, -236], [30, -232], [64, -204], [86, -160], [66, -112], [84, -68], [66, -26]]) D.shape("roses", puffs(x, y, 7, 7, 5, r, 0.1), (x + y) % 4 ? "crimson" : "rose", { shade: "none", w: 1.1 }).line(oval(x, y, 1.8), 0.9);
  }),
  gallows: thing((D, m) => {
    D.shape("beam", poly([[-66, -14], [66, -14], [74, 0], [-74, 0]]), m("umber"), { shade: "b", deep: 5 });
    D.shape("beam", box(-62, -236, 11, 224), m("umber"), { shade: "r", deep: 4 }).shape("beam", box(-68, -246, 104, 12), m("umber"), { shade: "b", deep: 4 }).shape("beam", band([[-54, -196], [-20, -238]], [4, 4]), m("umber"), { shade: "none" });
    D.line(poly([[0, -234], [0, -214]], false), 2.4);
  }),
  hanged: thing((D, m, c) => { // limp, and well off the ground
    const coat = c.coat ?? "blue", legs = c.legs ?? "straw", skin = c.skin ?? "stone", hair = c.hair ?? "umber";
    D.shape("rope", band([[0, -236], [0, -192]], [1.7, 1.7]), "straw", { shade: "none", w: 1.1 });
    for (const [a, f] of [[-6, -10], [7, 8]]) D.shape("legs", band([[a, -112], [a * 1.2, -76], [a * 1.1, -44]], [9, 7, 4.6]), legs, { shade: "r", deep: 4 }).shape("boots", curve([[a * 1.1 - 5, -47, 1], [a * 1.1 + 5, -47, 1], [a * 1.1 + 7, -36], [f * 1.2 + 5, -24, 1], [f * 1.2 - 3, -25], [a * 1.1 - 5, -36]]), "umber", { shade: "none" });
    for (const s of [-1, 1]) D.shape("coat", band([[s * 15, -164], [s * 21, -138], [s * 19, -114]], [6.4, 5.6, 5]), coat, { shade: s < 0 ? "none" : "r", deep: 4 }).shape("skin", oval(s * 19, -107, 4.4, 6), skin, { shade: "none" });
    D.shape("coat", curve([[-16, -170, 1], [0, -174], [16, -170, 1], [15, -140], [18, -106, 1], [0, -101], [-18, -106, 1], [-15, -140]]), coat, { shade: "r", deep: 9 });
    D.line(poly([[0, -170], [0, -104]], false), 1).shape("trim", band([[-15, -126], [0, -124], [15, -126]], [2.6, 2.6, 2.6]), c.trim ?? "gamboge", { shade: "none" });
    D.shape("collar", curve([[-13, -172, 1], [0, -178], [13, -172, 1], [8, -163], [0, -167], [-8, -163]]), null, { shade: "none" });
    D.shape("skin", curve([[-3, -194], [10, -192], [15, -182, 1], [13, -172], [5, -167], [-4, -173], [-6, -184]]), skin, { shade: "none" });
    D.shape("hair", curve([[13, -190, 1], [6, -200], [-7, -198], [-13, -186], [-9, -172, 1], [-3, -178], [0, -188]]), hair, { shade: "l", deep: 5 });
    D.line(curve([[6, -182], [8, -180], [11, -181]], false), 1.2);
    D.shape("rope", band([[-9, -174], [0, -170], [9, -172]], [1.8, 1.8, 1.8]), "straw", { shade: "none", w: 1 });
  }),
  parrot: thing((D, m) => {
    D.shape("perch", box(-2.5, -96, 5, 96), "umber", { shade: "none" }).shape("perch", oval(0, -3, 24, 5), "umber", { shade: "none" }).shape("perch", box(-26, -100, 52, 6), "umber", { shade: "none" });
    parrot(D, 0, -106, 1.7, m("green"), "parrot");
  }),
  apples: thing((D, m) => applebarrel(D, m)),
  stowaway: thing((D, m, c) => applebarrel(D, m, c)),
  skeleton: thing((D) => { // laid out for a pointer
    const bone = (a, b, w = 2.4) => D.shape("bones", band([a, b], [w, w]), null, { shade: "none", w: 1.1 }).shape("bones", oval(...a, w + 1.3), null, { shade: "none", w: 1.1 }).shape("bones", oval(...b, w + 1.3), null, { shade: "none", w: 1.1 });
    D.shape("creeper", curve([[-108, 0, 1], [-80, -9], [-40, -5], [0, -12], [50, -5], [100, -10], [122, 0, 1]]), "green", { shade: "none" });
    for (const y of [-9, -17]) { bone([-96, y], [-64, y - 1]); bone([-58, y - 1], [-26, y]); bone([-96, y], [-101, y - 9], 2); }
    D.shape("rags", curve([[-34, -5, 1], [-30, -26], [2, -28], [6, -18], [0, -4, 1], [-8, -9], [-18, -3], [-26, -8]]), "blue", { shade: "b", deep: 5 });
    D.shape("bones", band([[0, -15], [40, -16]], [2.4, 2.4]), null, { shade: "none", w: 1.1 });
    for (const x of [8, 16, 24, 32]) D.line(curve([[x, -5], [x + 5, -16], [x, -28]], false), 2.6);
    bone([38, -24], [66, -27]); bone([66, -27], [100, -24]); bone([38, -8], [68, -6]); bone([68, -6], [102, -9]);
    for (const [a, b] of [[104, -24], [106, -9]]) for (const k of [-4, 0, 4]) D.line(poly([[a, b], [a + 13, b + k]], false), 1.6);
    D.shape("skull", curve([[46, -14], [50, -26], [64, -30], [76, -22], [76, -10], [68, -6, 1], [66, 0], [54, -1], [54, -7, 1]]), null, { shade: "r", deep: 5 }).line(oval(58, -17, 3.4), 1, { solid: true }).line(oval(69, -17, 3.2), 1, { solid: true }).line(poly([[56, -4], [66, -4]], false), 1);
  }),
  pit: thing((D) => { // where seven hundred thousand pounds were
    D.shape("earth", curve([[-110, 0, 1], [-96, -20], [-70, -30], [-44, -22], [-20, -27], [20, -22], [48, -30], [80, -24], [104, -12], [114, 0, 1]]), "umber", { shade: "b", deep: 7 });
    D.shape("hole", oval(0, -10, 78, 10), "black", { shade: "none" });
    D.shape("boards", poly([[-34, -8], [-24, -46], [30, -34], [22, -4]]), "straw", { shade: "l", deep: 6 });
    for (const [i, w] of ["0,0 1.4,9 3,3.4 4.6,9 6,0", "0,9 3,0 6,9|1.2,6 4.8,6", "0,0 0,9 5.6,9", "0,9 0,0 4.4,0 6,1.4 6,3.4 4.4,5 0,5|3,5 6,9", "0,0 0,6.4 1.4,8.6 3,9 4.6,8.6 6,6.4 6,0", "6,1.4 4,0 1.4,.4 .3,2.4 1.6,4 4.8,5 6,6.8 4.6,8.8 1.8,9 0,7.4"].entries()) for (const bit of w.split("|")) D.line(poly(bit.split(" ").map((t) => t.split(",").map(Number)).map(([a, b]) => [-22 + i * 7.6 + a * 0.95, -34 + i * 1.7 + b * 1.4 + a * 0.2]), false), 1.4);
    D.shape("pick", band([[46, -8], [66, -50]], [2.4, 2.4]), "umber", { shade: "none" }).shape("iron", curve([[48, -54, 1], [66, -54], [84, -40, 1], [66, -47]]), "grey", { shade: "none" });
    for (const [x, y] of [[-64, -26], [-88, -14], [84, -20]]) D.line(poly([[x - 4, y - 11], [x, y], [x + 5, y - 12]], false), 1.4).line(poly([[x, y], [x, y - 14]], false), 1.2);
  }),
  hoard: thing((D, m) => {
    const r = chance(91);
    D.shape("gold", curve([[-112, 0, 1], [-92, -18], [-64, -30], [-34, -56], [0, -66], [36, -54], [66, -30], [96, -14], [114, 0, 1]]), m("gamboge"), { shade: "b", deep: 10 });
    for (let i = 0; i < 46; i++) { const x = (r() - 0.5) * 190, h = 58 * (1 - (Math.abs(x) / 112) ** 1.4), y = -4 - r() * h; D.shape("coins", oval(x, y, 6.4, 3.8), i % 9 ? m("gamboge") : null, { shade: "none", w: 0.9 }); }
    for (const [x, y] of [[-78, -6], [-70, -18], [-60, -6]]) D.shape("bars", poly([[x - 18, y + 6], [x + 12, y + 6], [x + 18, y - 4], [x - 12, y - 4]]), "gamboge", { shade: "none" });
    D.shape("chests", box(40, -40, 58, 40), "umber", { shade: "r", deep: 8 }).shape("chests", curve([[38, -46, 1], [44, -76], [72, -84], [96, -74], [100, -46, 1]]), "umber", { shade: "l", deep: 8 }).shape("gold", curve([[42, -40, 1], [54, -52], [70, -56], [86, -51], [96, -40, 1]]), m("gamboge"), { shade: "none" });
    for (const x of [50, 84]) D.shape("iron", box(x, -40, 6, 40), "black", { shade: "none", w: 1 });
    D.shape("goblet", curve([[-26, -84, 1], [-6, -84, 1], [-9, -70], [-14, -66], [-13, -56], [-6, -52, 1], [-26, -52, 1], [-19, -56], [-18, -66], [-23, -70]]), "gamboge", { shade: "r", deep: 5 });
    D.shape("jewels", oval(10, -62, 5), "crimson", { shade: "none", w: 1 }).shape("jewels", oval(26, -54, 5), "green", { shade: "none", w: 1 }).shape("jewels", oval(-46, -44, 5), "blue", { shade: "none", w: 1 });
  }),
  bier: thing((D, m, c) => { // one laid out, with his hands crossed
    const coat = c.coat ?? "blue", legs = c.legs ?? "straw", skin = c.skin ?? "stone", hair = c.hair ?? "umber";
    D.shape("pall", curve([[-78, -58, 1], [78, -58, 1], [82, -4, 1], [62, 0], [41, -5], [20, 0], [0, -5], [-20, 0], [-41, -5], [-62, 0], [-82, -4, 1]]), m("black"), { shade: "b", deep: 10 });
    D.shape("fringe", box(-79, -60, 158, 8), "gamboge", { shade: "none" });
    D.shape("cross", poly([[-5, -46], [5, -46], [5, -36], [15, -36], [15, -27], [5, -27], [5, -12], [-5, -12], [-5, -27], [-15, -27], [-15, -36], [-5, -36]]), "gamboge", { shade: "none", w: 1.1 });
    D.shape("pillow", puffs(56, -64, 21, 8, 6, chance(6), 0.06), null, { shade: "b", deep: 4 });
    D.shape("boots", curve([[-58, -60, 1], [-60, -80], [-72, -84, 1], [-73, -76], [-68, -60, 1]]), "umber", { shade: "none" });
    D.shape("legs", curve([[-60, -60, 1], [-60, -71], [-8, -76, 1], [-8, -60, 1]]), legs, { shade: "b", deep: 4 });
    D.shape("coat", curve([[-14, -60, 1], [-12, -77], [14, -84], [38, -78], [42, -60, 1]]), coat, { shade: "b", deep: 6 });
    D.shape("collar", curve([[36, -62, 1], [36, -77, 1], [44, -74], [45, -63, 1]]), null, { shade: "none", w: 1.1 });
    D.shape("skin", curve([[42, -64, 1], [45, -75], [50, -78], [52, -84, 1], [56, -80], [64, -78], [69, -70], [62, -63]]), skin, { shade: "none" });
    D.shape("hair", curve([[60, -79, 1], [70, -78], [76, -68], [70, -60], [60, -62], [64, -70]]), hair, { shade: "b", deep: 4 });
    D.line(curve([[56, -75], [58, -72], [61, -74]], false), 1.2).line(poly([[47, -73], [50, -72]], false), 1);
    D.shape("coat", band([[32, -76], [18, -72], [6, -80]], [5, 4.6, 4]), coat, { shade: "none" }).shape("skin", oval(3, -82, 5, 3.6), skin, { shade: "none", w: 1.1 });
  }),
  hanging: thing((D, m) => { // the curtain that Hieronimo knocks up
    D.shape("rail", box(-98, -204, 196, 8), "umber", { shade: "none" }).shape("rail", oval(-100, -200, 6), "gamboge", { shade: "none" }).shape("rail", oval(100, -200, 6), "gamboge", { shade: "none" });
    D.shape("curtain", curve([[-94, -194, 1], [94, -194, 1], [92, -100], [95, -6, 1], [76, 0], [57, -6], [38, 0], [19, -6], [0, 0], [-19, -6], [-38, 0], [-57, -6], [-76, 0], [-95, -6, 1], [-92, -100]]), m("crimson"), { shade: "r", deep: 14 });
    for (let x = -76; x < 90; x += 19) D.line(curve([[x, -193], [x * 1.03 + 3, -100], [x, -8]], false), 1);
    D.shape("fringe", box(-94, -196, 188, 13), "gamboge", { shade: "none" });
    for (let x = -80; x < 90; x += 20) D.shape("rings", oval(x, -200, 4), "gamboge", { shade: "none", w: 1 });
  }),
  bed: thing((D, m) => bedstead(D, m)),
  abed: thing((D, m, c) => bedstead(D, m, "up", c)),
  asleep: thing((D, m, c) => bedstead(D, m, "down", c)),
  cafe: thing((D, m) => { // the table outside the Momus, with the supper on it
    D.shape("legs", box(-46, -44, 7, 44), "black").shape("legs", box(40, -44, 7, 44), "black");
    D.shape("cloth", curve([[-62, -56, 1], [62, -56, 1], [66, -18, 1], [44, -24], [22, -16], [0, -23], [-22, -16], [-44, -24], [-66, -18, 1]]), m(null), { shade: "b", deep: 8 });
    D.shape("dish", oval(-22, -59, 22, 4), "sky", { shade: "none" }).shape("lobster", curve([[-40, -61, 1], [-32, -74], [-12, -74], [-4, -61, 1]]), "vermilion", { shade: "b", deep: 4 }).line(curve([[-34, -72], [-46, -86], [-52, -80]], false), 1.8).line(curve([[-10, -72], [-2, -88], [6, -82]], false), 1.8);
    D.shape("bottle", curve([[18, -56, 1], [18, -76], [23, -84], [23, -96, 1], [29, -96, 1], [29, -84], [34, -76], [34, -56, 1]]), "bottle", { deep: 4 });
    for (const x of [8, 42, 54]) D.shape("wine", poly([[x - 5, -76], [x + 5, -76], [x + 2, -66], [x - 2, -66]]), "crimson", { shade: "none", w: 1 }).line(poly([[x, -66], [x, -57]], false), 1.4).line(poly([[x - 4, -57], [x + 4, -57]], false), 1.4);
  }),
  toycart: thing((D, m) => {
    for (const [x, s] of [[-40, -1], [40, 1]]) D.shape("poles", band([[x, -50], [x, -142]], [2, 2]), "umber", { shade: "none" });
    D.shape("awning", curve([[-54, -132, 1], [-34, -156], [34, -156], [54, -132, 1], [36, -126], [18, -132], [0, -126], [-18, -132], [-36, -126]]), m("vermilion"), { shade: "b", deep: 7 });
    for (const [x, k] of [[-28, "gamboge"], [-9, "crimson"], [10, "sky"], [29, "green"]]) D.shape("lanterns", oval(x, -112, 7.6, 9.6), k, { shade: "none" }).line(poly([[x, -122], [x, -129]], false), 1);
    D.shape("horse", curve([[-30, -52, 1], [-32, -72], [-24, -80], [-8, -80], [0, -96, 1], [12, -90, 1], [4, -78], [4, -52, 1], [-2, -52, 1], [-4, -64], [-22, -64], [-24, -52, 1]]), "umber", { shade: "none" });
    D.shape("drum", box(14, -76, 26, 24), "crimson", { shade: "r", deep: 6 }).line(poly([[14, -74], [22, -54], [27, -74], [33, -54], [40, -74]], false), 1);
    D.shape("cart", poly([[-58, -52], [58, -52], [50, -20], [-50, -20]]), "blue", { shade: "b", deep: 7 });
    for (const x of [-32, 32]) { D.shape("wheels", oval(x, -16, 16), "gamboge", { shade: "none" }).shape("hubs", oval(x, -16, 4.6), "umber", { shade: "none" }); for (let i = 0; i < 8; i++) D.line(poly([go([x, -16], i * 45, 5), go([x, -16], i * 45, 15)], false), 1.1); }
  }),
  tea: thing((D, m) => {
    D.shape("legs", box(-40, -44, 8, 44), "sepia").shape("legs", box(32, -44, 8, 44), "sepia");
    D.shape("cloth", curve([[-56, -54, 1], [56, -54, 1], [60, -18, 1], [40, -25], [20, -17], [0, -25], [-20, -17], [-40, -25], [-60, -18, 1]]), m(null), { shade: "b", deep: 7 });
    D.shape("top", box(-58, -58, 116, 5), null, { shade: "none" });
    D.shape("pot", curve([[-18, -59, 1], [-24, -72], [-14, -84], [4, -84], [13, -72], [8, -59, 1]]), "sky", { shade: "r", deep: 6 }).shape("pot", curve([[12, -74, 1], [22, -78], [26, -88, 1], [30, -86, 1], [26, -72], [12, -66, 1]]), "sky", { shade: "none" }).line(curve([[-22, -78], [-34, -78], [-32, -64], [-21, -65]], false), 2.6).shape("pot", oval(-5, -87, 4), "sky", { shade: "none" });
    for (const x of [-46, 36]) D.shape("cups", curve([[x - 8, -69, 1], [x + 8, -69, 1], [x + 5, -60], [x - 5, -60]]), "rose", { shade: "none" }).line(oval(x, -58.6, 11, 1.4), 1.1).line(curve([[x + 8, -67], [x + 13, -65], [x + 6, -61]], false), 1.3);
  }),
  hearse: thing((D, m) => { // the only carriage they have
    const c = m("black");
    for (const x of [-70, 0, 70]) D.shape("plumes", curve([[x - 3, -150, 1], [x - 16, -168], [x - 12, -190], [x, -184], [x + 6, -200, 1], [x + 14, -184], [x + 16, -164], [x + 3, -150, 1]]), c, { shade: "none", tone: 3 }).line(curve([[x, -152], [x + 1, -170], [x + 5, -192]], false), 1);
    D.shape("roof", curve([[-96, -132, 1], [-84, -148], [0, -154], [84, -148], [96, -132, 1]]), c, { shade: "none" });
    D.shape("body", box(-88, -132, 176, 88), c, { shade: "none" }).shape("glass", box(-74, -122, 148, 62), "stone", { shade: "none", tone: 5 });
    D.shape("coffin", poly([[-60, -64], [-66, -80], [-46, -92], [54, -86], [60, -64]]), "sepia", { shade: "b", deep: 6 });
    D.shape("curtains", curve([[-74, -122, 1], [-46, -122, 1], [-60, -100], [-74, -76, 1]]), "purple", { shade: "none" }).shape("curtains", curve([[74, -122, 1], [46, -122, 1], [60, -100], [74, -76, 1]]), "purple", { shade: "none" });
    D.shape("body", curve([[-98, -46, 1], [98, -46, 1], [86, -30], [-86, -30]]), c, { shade: "none" });
    for (const x of [-58, 58]) {
      D.shape("wheels", oval(x, -25, 25), c, { shade: "none" }).shape("spaces", oval(x, -25, 20), null, { shade: "none" });
      for (let i = 0; i < 5; i++) D.line(poly([[x + Math.cos(i * 0.628) * 20, -25 + Math.sin(i * 0.628) * 20], [x - Math.cos(i * 0.628) * 20, -25 - Math.sin(i * 0.628) * 20]], false), 1.8);
      D.shape("wheels", oval(x, -25, 5), c, { shade: "none" });
    }
  }),
  king: thing((D) => { // his mantle comes yellow from the printer, and his face not at all
    const r = chance(1895);
    D.shape("under", curve([[-30, -206, 1], [-58, -120], [-74, -3, 1], [78, -3, 1], [60, -120], [32, -206, 1]]), "black", { shade: "none" });
    for (const [x, y, w, h] of [[-84, -120, 40, 122], [48, -120, 40, 120], [-60, -124, 42, 124], [22, -124, 40, 126], [-24, -126, 48, 124]]) tatter(D, x, y, w, h, r);
    for (const s of [-1, 1]) { // the sleeves, held a little open
      const d = curve([[s * 26, -196, 1], [s * 62, -160], [s * 104, -128], [s * 122, -104, 1], [s * 116, -72, 1], [s * 105, -92], [s * 98, -52, 1], [s * 86, -86], [s * 76, -44, 1], [s * 66, -92], [s * 52, -62, 1], [s * 38, -110, 1]]);
      D.line(d, 0.6, { solid: true, ink: YELLOW, edge: true }).line(d, 1.6);
      for (const k of [0, 1, 2]) D.line(curve([[s * (40 + k * 12), -168 + k * 10], [s * (56 + k * 14), -132 + k * 8], [s * (60 + k * 17), -100 + k * 4]], false), 0.9);
    }
    const body = curve([[-24, -206, 1], [-42, -164], [-46, -112, 1], [-30, -96], [-16, -112, 1], [0, -90], [15, -112, 1], [30, -96], [46, -112, 1], [42, -164], [24, -206, 1]]);
    D.line(body, 0.6, { solid: true, ink: YELLOW, edge: true }).line(body, 1.6);
    for (const x of [-26, -9, 9, 26]) D.line(curve([[x * 0.7, -186], [x * 1.1, -150], [x * 1.25, -116]], false), 0.9);
    const hood = curve([[-27, -190, 1], [-33, -216], [-22, -236], [0, -243], [22, -236], [33, -216], [27, -190, 1], [12, -180], [0, -177], [-12, -180]]);
    D.line(hood, 0.6, { solid: true, ink: YELLOW, edge: true }).line(hood, 1.6);
    D.shape("face", curve([[-15, -214], [-11, -229], [0, -233], [11, -229], [15, -214], [10, -196], [0, -188], [-10, -196]]), null, { shade: "none", w: 1.3 });
    for (let i = 0; i < 7; i++) { const a = -1.15 + i * 0.383, p = (n, t = 0) => [Math.sin(a + t) * n, -214 - Math.cos(a + t) * n]; D.shape("crown", poly([p(24, -0.13), p(31.5 - (i % 2) * 3), p(24, 0.13)]), "black", { shade: "none", w: 1 }); }
    yellowSign(D, 0, -150, 0.95, 3.4, "#1d1815");
  }),
  sun: thing((D, m) => sunOrMoon(D, m("gamboge"), true)),
  moon: thing((D, m) => sunOrMoon(D, m(null), false)),
  toilet: thing((D, m) => { // her glass, on its stand, and the paint for her face
    D.shape("stand", box(-30, -34, 60, 34), m("crimson"), { shade: "r", deep: 8 });
    for (const y of [-23, -12]) D.line(poly([[-29, y], [29, y]], false), 1);
    for (const y of [-28.5, -17.5, -6]) D.shape("knobs", oval(0, y, 2.2), "gamboge", { shade: "none", w: 0.9 });
    D.shape("stand", band([[-14, -34], [-8, -62]], [2, 2]), m("crimson"), { shade: "none", w: 1 }).shape("stand", band([[14, -34], [8, -62]], [2, 2]), m("crimson"), { shade: "none", w: 1 });
    D.shape("frame", oval(0, -78, 24), "gamboge", { shade: "r", deep: 5 }).shape("glass", oval(0, -78, 19), "sky", { shade: "none" });
    D.line(poly([[-10, -76], [-2, -88]], false), 1).line(poly([[-7, -70], [6, -89]], false), 1);
    D.shape("jars", box(-27, -44, 11, 10), "sky", { shade: "none", w: 1.1 }).shape("rouge", oval(22, -38, 6, 4), "crimson", { shade: "none", w: 1.1 });
  }),
  cauldron: thing((D, m) => { // "something lingering, with boiling oil in it"
    D.shape("flames", curve([[-40, -2, 1], [-44, -20], [-32, -34, 1], [-26, -20], [-14, -38, 1], [-4, -20], [6, -40, 1], [16, -20], [30, -36, 1], [44, -18], [40, -2, 1]]), "vermilion", { shade: "none" });
    for (const x of [-34, 28]) D.shape("pot", box(x, -26, 7, 26), m("black"), { shade: "none" });
    D.shape("pot", curve([[-46, -84, 1], [-54, -56], [-36, -24], [0, -16], [36, -24], [54, -56], [46, -84, 1]]), m("black"), { shade: "none" });
    D.shape("oil", oval(0, -84, 46, 9), "gamboge", { shade: "none" }).shape("rim", band([[-49, -83], [0, -74], [49, -83]], [3, 3, 3]), "grey", { shade: "none" });
    for (const [x, y, r] of [[-20, -88, 6], [6, -92, 8], [24, -87, 5], [-4, -106, 4]]) D.shape("bubbles", oval(x, y, r), "gamboge", { shade: "none", w: 1.1 });
    for (const x of [-26, 2, 28]) D.line(curve([[x, -104], [x - 8, -118], [x + 6, -132], [x - 2, -150]], false), 1.3);
  }),
  titwillow: thing((D, m) => { // on a tree by a river
    D.shape("bough", band([[-96, -146], [-40, -156], [20, -150], [58, -140]], [7, 5, 4, 2]), "umber", { shade: "b", deep: 4 });
    const r = chance(22);
    for (const x of [-84, -62, -40, 34, 52]) { D.line(curve([[x, -148], [x + 5, -120], [x - 2 + r() * 6, -86 + r() * 16]], false), 1.1); for (let i = 0; i < 7; i++) D.shape("leaves", curve([[x + (i % 2 ? 3 : -1), -140 + i * 8, 1], [x + (i % 2 ? 11 : -8), -136 + i * 8], [x + (i % 2 ? 12 : -9), -128 + i * 8, 1]]), "green", { shade: "none", w: 0.8 }); }
    D.shape("tail", poly([[-16, -166], [-38, -158], [-36, -152], [-12, -158]]), "blue", { shade: "none", w: 1.1 });
    D.shape("bird", curve([[-18, -162], [-14, -178], [2, -188], [14, -198], [27, -196], [32, -186], [28, -176], [16, -160], [0, -154]]), m("sky"), { shade: "b", deep: 7 });
    D.shape("breast", curve([[27, -180, 1], [20, -164], [6, -156], [10, -170], [20, -180, 1]]), "gamboge", { shade: "none", w: 1 }).shape("wing", curve([[-20, -166, 1], [-8, -178], [8, -176], [4, -166], [-8, -162]]), "blue", { shade: "none", w: 1.1 });
    D.shape("cap", curve([[12, -196, 1], [20, -202], [30, -197], [31, -192, 1], [20, -193]]), "blue", { shade: "none", w: 1 }).shape("beak", poly([[31, -189], [40, -185], [31, -183]]), "black", { shade: "none", w: 0.9 });
    D.line(oval(26, -188, 1.8), 1, { solid: true }).shape("tear", curve([[28, -183, 1], [25, -176], [28, -173], [31, -176]]), "sky", { shade: "none", w: 0.8 });
    D.line(poly([[2, -155], [2, -149]], false), 1.5).line(poly([[8, -156], [8, -149]], false), 1.5);
  }),
  ghost: thing((D, m) => {
    D.shape("sheet", curve([[-30, -4, 1], [-34, -60], [-26, -120], [-18, -168], [2, -190], [20, -170], [22, -140], [58, -150], [66, -134], [30, -112], [34, -60], [44, -8, 1], [28, -20], [14, 0, 1], [0, -18], [-14, -2, 1], [-22, -16]]), m("sky"), { shade: "l", deep: 14 });
    for (const k of [-14, 2, 18]) D.line(curve([[k, -110], [k - 4, -60], [k * 1.4, -24]], false), 0.9);
    for (const x of [0, 13]) D.line(oval(x, -164, 3.4, 5), 1, { solid: true });
    D.line(oval(8, -149, 3, 5), 1, { solid: true });
  }),
};
