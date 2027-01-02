// The doll herself: her head and face, hands and feet, hair, and how she stands.
import { BUILDS, CLEAR, CROTCH, Figure, SOLE, TAU, THREE, V, WAIST, armWeights, ball, clamp, css, curve, dark, head, hex, legWeights, lerp, lite, loft, material, merge, mix, only, onShelf, sideName, skull, smooth, surface, sweep, torsoWeights } from "./doll-kit.js";

export const SKINS = { Fair: "#f8e0cc", Light: "#f0cca8", Golden: "#e0b48c", Olive: "#c89870", Brown: "#a87850", Deep: "#7c5238" };
export const EYES = { Brown: "#8a4a26", Blue: "#3a7ad8", Green: "#3a9a5a", Violet: "#8a4ad0", Amber: "#d08a20", Grey: "#7a8a9a" };
export const HAIRS = { Black: "#2c2834", "Dark blue": "#2a3466", Chestnut: "#6a3a22", Auburn: "#94402a", Copper: "#cc6a30", Honey: "#d8a050", Platinum: "#f0dfb4", Silver: "#c8ccda", Pink: "#f098c0", Cherry: "#c22a48", Violet: "#8a5ac0", Teal: "#2f9c98" };
export const STYLES = ["Long", "Waves", "Half up", "Bob", "Pixie", "Curls", "Ponytail", "Twin tails", "Braids", "Bun"];
export const TIED = ["Half up", "Ponytail", "Twin tails", "Braids", "Bun", "Pixie"];
export const POSES = ["Relaxed", "Hands on hips", "Hands behind", "Wave", "Twirl", "Moe moe kyun", "Foot pop", "In the wind", "Crouching", "Kneeling"];
// She is near the floor in these.
export const LOW = ["Crouching", "Kneeling"];

// Her faces: how tall and wide her eyes are and which way they tilt, her brows,
// jaw and nose, and the rest.
export const FACES = {
  Sweet: { tall: 1, wide: 1, tilt: 0.15, brow: 0, jaw: 0, nose: 0.8 },
  Bright: { tall: 1.14, wide: 0.98, tilt: 0, brow: -0.6, thick: 1.5, jaw: 0.07, nose: 0.55, freckles: true },
  Dreamy: { tall: 0.86, wide: 1.08, tilt: -0.15, brow: -0.3, jaw: -0.03, nose: 0.8, full: true, heavy: true },
  Foxy: { tall: 0.84, wide: 1.1, tilt: 1, brow: -0.1, slant: 0.9, jaw: -0.08, nose: 0.85 },
  Classic: { tall: 0.8, wide: 0.95, tilt: 0.3, brow: 0.2, slant: 0.3, thick: 1.6, jaw: 0.04, nose: 1.1, full: true, spot: true },
  // (after Hitomi: smaller eyes and irises, coral lips that part when she
  // smiles, and a mouth of her own for every expression; see MOODS and hers())
  Hitomi: { tall: 0.8, wide: 0.93, tilt: -0.05, brow: 0.15, slant: 0.2, thick: 0.8, jaw: 0.03, nose: 0.95, iris: 0.84, lips: 0xd8503e, moods: {
    Smile: [0.96, 0, 0, { w: 2.25, corner: -0.6, gap: 0.42 }, 0], Grin: [0.88, -0.4, 0, { w: 2.45, corner: -0.8, gap: 0.95 }, 0], Joy: [0, -0.7, 0, { w: 2.45, corner: -0.8, gap: 1.75 }, 1],
    Wink: ["wink", -0.4, 0, { w: 2.3, corner: -0.7, gap: 0.55, lean: 0.22 }, 0], Calm: [0.92, 0, 0, { w: 1.8, corner: -0.08 }, 0], Surprised: [1.2, -1.4, -0.2, { w: 1.2, corner: 0.1, gap: 1.5 }, 2],
    Shy: [0.74, -0.2, -0.6, { w: 1.45, corner: -0.25 }, 2], Pout: [0.94, 0.1, 0.8, { w: 1.2, corner: 0.35, up: 0.68, low: 0.95 }, 1], Cross: [0.78, 0.45, 1.4, { w: 1.7, corner: 0.5 }, 0], Sad: [0.8, -0.1, -1.3, { w: 1.5, corner: 0.5, gap: 0.16 }, 0],
  } },
};
// What her lids, brows (up, and in at the middle), mouth and cheeks do.
export const MOODS = {
  Smile: [1, 0, 0, "smile", 0], Grin: [1, -0.6, 0, "grin", 0], Joy: [0, -0.8, 0, "laugh", 1], Wink: ["wink", -0.4, 0, "grin", 0], Calm: [0.92, 0, 0, "calm", 0],
  Surprised: [1.16, -1.5, -0.2, "oh", 2], Shy: [0.72, -0.2, -0.7, "small", 2], Pout: [0.95, 0.1, 0.8, "pout", 1], Cross: [0.74, 0.5, 1.5, "frown", 0], Sad: [0.76, -0.1, -1.4, "down", 0],
};

// --------------------------------------------------------------------------
// Her face, painted on
// --------------------------------------------------------------------------
const PX = 40, FX = 13, FY = 1.5, FW = 26, FH = 34; // the picture runs from x -13 to 13, y -1.5 to 32.5
function paintFace(look, makeup, blink = false) {
  const c = document.createElement("canvas"), g = c.getContext("2d");
  c.width = FW * PX;
  c.height = FH * PX;
  g.scale(PX, PX);
  g.translate(FX, FY);
  g.lineCap = g.lineJoin = "round";
  const skin = hex(SKINS[look.skin]), f = FACES[look.face], [open, lift, frown, mouth, pink] = f.moods?.[look.mood] || MOODS[look.mood], small = f.iris || 1, kind = makeup?.kind;
  const deep = mix(skin, 0x8a3020, 0.35), ink = mix(0x2a1a24, hex(look.hair), 0.18), at = (n, a = 1) => `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
  g.fillStyle = css(skin);
  g.fillRect(-FX, -FY, FW, FH);
  const glow = (x, y, r, col, a, sy = 1) => {
    g.save();
    g.translate(x, y);
    g.scale(1, sy);
    const s = g.createRadialGradient(0, 0, 0, 0, 0, r);
    s.addColorStop(0, at(col, a));
    s.addColorStop(1, at(col, 0));
    g.fillStyle = s;
    g.fillRect(-r, -r, 2 * r, 2 * r);
    g.restore();
  };
  const line = (pts, w, col) => { // through points, as a smooth curve
    g.strokeStyle = typeof col === "number" ? css(col) : col;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(...pts[0]);
    if (pts.length === 3) g.quadraticCurveTo(...pts[1], ...pts[2]);
    else pts.slice(1).forEach((p) => g.lineTo(...p));
    g.stroke();
  };
  const blush = 0xff5a70, warm = kind === "natural" || kind === "glam" ? 0.12 : 0;
  for (const s of [-1, 1]) glow(s * 6.7, 22, 3.6, blush, 0.27 + 0.13 * pink + warm, 0.62);
  if (pink > 1) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) line([[s * (5.8 + i * 0.9), 22.4], [s * (6.1 + i * 0.9), 21.5]], 0.13, at(0xe04a60, 0.6));
  glow(0, 21.6, 1.7, deep, 0.28, 0.5); // under her nose
  line([[-0.65, 21.75], [-0.4, 22], [-0.15, 21.85]], 0.17, at(deep, 0.75));
  line([[0.65, 21.75], [0.4, 22], [0.15, 21.85]], 0.17, at(deep, 0.75));
  if (f.freckles) for (const [x, y] of [[-2.4, 20.6], [-3.6, 21.2], [-5, 20.9], [-4.3, 21.9], [-1.2, 20], [1.3, 20.1], [2.5, 20.7], [3.7, 21.1], [4.9, 21], [4.2, 22]]) {
    g.fillStyle = at(mix(skin, 0x8a4a20, 0.55), 0.8);
    g.beginPath();
    g.arc(x, y, 0.17, 0, 7);
    g.fill();
  }
  for (const side of [-1, 1]) {
    const o = blink || (open === "wink" && side > 0) ? 0 : open === "wink" ? 1 : open;
    g.save();
    g.translate(side * 5.25, 17.1);
    g.scale(side * f.wide, 1); // from here x runs outwards
    const h = 2.75 * f.tall * o, out = -0.35 - f.tilt * 0.55, inn = [-2.75, 0.95], end = [3, out];
    if (kind === "glam" || kind === "natural") glow(0.5, -1.6, 4, kind === "glam" ? makeup.c2 : 0xc08070, kind === "glam" ? 0.6 : 0.3, 0.75);
    if (o > 0) {
      const top = () => g.bezierCurveTo(-1.9, -h * 1.12, 1.6, -h * 1.32, ...end), eye = () => {
        g.beginPath();
        g.moveTo(...inn);
        top();
        g.bezierCurveTo(2.7, h * 1.02, -1.2, h * 1.16, ...inn);
        g.closePath();
      };
      eye();
      g.fillStyle = "#fffdfd";
      g.fill();
      g.save();
      g.clip();
      const iris = hex(look.eyes), ry = 2.75 * f.tall ** 0.6 * small, s = g.createLinearGradient(0, -ry, 0, ry);
      s.addColorStop(0, css(dark(iris, 0.68)));
      s.addColorStop(0.55, css(iris));
      s.addColorStop(1, css(lite(iris, 0.5)));
      g.fillStyle = s;
      g.strokeStyle = css(dark(iris, 0.78));
      g.lineWidth = 0.26;
      const oval = (x, y, a, b, stroke) => {
        g.beginPath();
        g.ellipse(x, y, a, b, 0, 0, 7);
        g.fill();
        if (stroke) g.stroke();
      };
      oval(-0.12, 0.05, 2.05 * small, ry, true);
      g.fillStyle = css(dark(iris, 0.88));
      oval(-0.12, -0.1, 0.92 * small, 1.25 * small);
      g.fillStyle = at(lite(iris, 0.75), 0.55);
      oval(-0.12, 1.55 * small, 1.15 * small, 0.6 * small);
      g.fillStyle = "rgba(40,20,50,.26)"; // the shadow of her lashes
      oval(0, -h * 1.25, 4, h * 0.72);
      g.fillStyle = "#fff"; // (the light is on the same side of both)
      oval(-0.12 - side * 0.85 * small, -1.1 * small, 0.68 * small, 0.78 * small);
      oval(-0.12 + side * 0.8 * small, 0.95 * small, 0.3 * small, 0.34 * small);
      g.restore();
      // lashes: a line that thickens outwards, and a flick
      g.fillStyle = css(ink);
      g.beginPath();
      g.moveTo(inn[0] - 0.12, inn[1] + 0.05);
      top();
      const wing = kind === "glam" ? 1.3 : kind === "natural" ? 0.95 : 0.7;
      g.lineTo(end[0] + wing, end[1] - 0.75 * wing - 0.2);
      g.quadraticCurveTo(end[0] - 0.1, end[1] - 1.5, 1.5, -h * 1.02 - 0.42);
      g.bezierCurveTo(-0.6, -h * 1.2 - 0.3, -2.2, -h * 0.75, inn[0] - 0.12, inn[1] + 0.05);
      g.fill();
      line([[end[0] - 0.35, end[1] - 0.7], [end[0] + 0.35, end[1] - 1.1], [end[0] + 0.55, end[1] - 1.65]], 0.2, ink);
      line([[2.55, h * 0.32], [1.3, h * 0.94], [-0.4, h * 0.86]], 0.15, at(ink, 0.6));
      line([[-2, -h * 0.72 - 0.75], [0.3, -h * 1.12 - (f.heavy ? 0.75 : 1.05)], [2.7, -h * 0.55 - 0.9]], 0.15, at(deep, 0.75));
    } else {
      const up = pink === 1 || open === "wink" ? -1 : 1; // laughing, or just a blink
      line([[-2.6, 0.9 + (up < 0 ? 0.3 : -0.2)], [0.1, up < 0 ? -2 : 2.6], [2.9, 0.4]], 0.5, ink);
      line([[2.5, 0.35], [3.1, 0.5], [3.6, 0.1]], 0.28, ink);
    }
    // her brow
    const by = -5.15 + f.brow + lift * 0.75, sl = f.slant || 0, th = 0.42 * (f.thick || 1);
    g.fillStyle = css(mix(skin, mix(hex(look.hair), 0x2a1a24, 0.35), 0.82));
    g.beginPath();
    g.moveTo(-2.7, by + 0.35 + frown * 0.75 + sl * 0.4 - th / 2);
    g.quadraticCurveTo(0.4, by - 0.85 - th / 2, 3.2, by + 0.45 - sl * 0.7 - frown * 0.1);
    g.quadraticCurveTo(0.4, by - 0.35 + th / 2, -2.6, by + 0.45 + frown * 0.75 + sl * 0.4 + th / 2);
    g.fill();
    g.restore();
  }
  // her mouth
  const painted = kind === "boldlip" || kind === "glam", lip = painted || kind === "natural" ? makeup.c1 : mix(skin, f.lips || 0xd04058, 0.58), edge = dark(lip, painted ? 0.35 : 0.42);
  const inside = 0x7a2030, Y = 25.1;
  const lips = (w, up, low, corner) => { // closed: two lips, and the line between
    const k = painted || f.full ? 1.25 : 1;
    g.fillStyle = css(lip);
    g.beginPath();
    g.moveTo(-w, Y + corner);
    g.quadraticCurveTo(-w * 0.45, Y - up * k, 0, Y - up * 0.55 * k);
    g.quadraticCurveTo(w * 0.45, Y - up * k, w, Y + corner);
    g.quadraticCurveTo(0, Y + low * 2 * k, -w, Y + corner);
    g.fill();
    line([[-w - 0.1, Y + corner], [0, Y - corner * 0.9 + 0.12], [w + 0.1, Y + corner]], 0.2, edge);
    g.fillStyle = "rgba(255,255,255,.38)";
    g.beginPath();
    g.ellipse(-0.2, Y + low * 0.62 * k, 0.55, 0.15, 0, 0, 7);
    g.fill();
  };
  const wide = (w, deepness) => {
    g.beginPath();
    g.moveTo(-w, Y - 0.55);
    g.quadraticCurveTo(0, Y + 0.05, w, Y - 0.55);
    g.bezierCurveTo(w * 0.75, Y + deepness * 1.25, -w * 0.75, Y + deepness * 1.25, -w, Y - 0.55);
    g.fillStyle = css(inside);
    g.fill();
    g.save();
    g.clip();
    g.fillStyle = "#fff";
    g.fillRect(-w, Y - 1, 2 * w, 1 + deepness * 0.28);
    glow(0, Y + deepness * 1.05, 1.3, 0xf07080, 1, 0.6);
    g.restore();
    g.strokeStyle = css(painted ? lip : edge);
    g.lineWidth = painted ? 0.42 : 0.22;
    g.stroke();
  };
  // Hitomi's: an upper lip with a bow to it, a fuller lower one, and her teeth
  // in the gap between, if there is one.  lean lifts one corner more.
  const hers = ({ w, corner, gap = 0, up = 0.5, low = 0.72, lean = 0 }) => {
    const k = painted ? 1.15 : 1, l = [-w, Y + corner + lean], r = [w, Y + corner - lean], y0 = Y - corner * 0.5 - gap * 0.3, y1 = y0 + gap;
    const upper = () => g.bezierCurveTo(w * 0.5, y0 + 0.1, -w * 0.5, y0 + 0.1, ...l), lower = () => g.bezierCurveTo(-w * 0.6, y1 + gap * 0.3, w * 0.6, y1 + gap * 0.3, ...r);
    if (gap) {
      g.beginPath();
      g.moveTo(...r);
      upper();
      lower();
      g.fillStyle = css(inside);
      g.fill();
      g.save();
      g.clip();
      if (gap > 1.2) glow(0, y1 + 0.35, 1.3, 0xf07080, 1, 0.6);
      g.fillStyle = "#fffaf6";
      g.beginPath();
      g.ellipse(0, y0 - 0.2, w * 0.82, 0.3 + Math.min(gap, 1.1) * 0.75, 0, 0, 7);
      g.fill();
      g.restore();
    }
    g.fillStyle = css(dark(lip, 0.08));
    g.beginPath();
    g.moveTo(...l);
    g.quadraticCurveTo(-w * 0.45, y0 - up * 1.25 * k, -w * 0.16, y0 - up * k);
    g.quadraticCurveTo(0, y0 - up * 0.7 * k, w * 0.16, y0 - up * k);
    g.quadraticCurveTo(w * 0.45, y0 - up * 1.25 * k, ...r);
    upper();
    g.fill();
    g.fillStyle = css(lip);
    g.beginPath();
    g.moveTo(...l);
    lower();
    g.bezierCurveTo(w * 0.55, y1 + gap * 0.3 + low * 1.35 * k, -w * 0.55, y1 + gap * 0.3 + low * 1.35 * k, ...l);
    g.fill();
    g.strokeStyle = css(edge);
    g.lineWidth = gap ? 0.13 : 0.19;
    g.beginPath();
    g.moveTo(...r);
    upper();
    g.stroke();
    for (const [x, y] of [l, r]) glow(x, y, 0.5, deep, 0.7);
    g.fillStyle = "rgba(255,255,255,.34)";
    g.beginPath();
    g.ellipse(-0.2, y1 + gap * 0.22 + low * 0.55 * k, w * 0.27, 0.14, 0, 0, 7);
    g.fill();
  };
  if (typeof mouth === "object") hers(mouth);
  else if (mouth === "smile") lips(1.95, 0.5, 0.62, -0.5);
  else if (mouth === "grin") wide(2.25, 1.35);
  else if (mouth === "laugh") wide(2.5, 2.15);
  else if (mouth === "calm") lips(1.65, 0.5, 0.6, 0);
  else if (mouth === "small") lips(1.15, 0.42, 0.55, -0.12);
  else if (mouth === "pout") lips(1.05, 0.7, 0.85, 0.32);
  else if (mouth === "frown") lips(1.7, 0.5, 0.55, 0.55);
  else if (mouth === "down") lips(1.4, 0.45, 0.55, 0.45);
  else {
    g.fillStyle = css(inside);
    g.strokeStyle = css(lip);
    g.lineWidth = 0.4;
    g.beginPath();
    g.ellipse(0, Y + 0.3, 0.9, 1.2, 0, 0, 7);
    g.fill();
    g.stroke();
  }
  glow(0, Y + 1.9, 1.5, deep, 0.2, 0.35);
  if (f.spot) {
    g.fillStyle = css(mix(skin, 0x3a1a14, 0.8));
    g.beginPath();
    g.arc(3.3, 24.1, 0.21, 0, 7);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.flipY = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function headShape(look) {
  const f = FACES[look.face], bridge = curve([14.5, 0], [17, 0.35], [19.3, 1.2], [20.9, 2], [21.6, 1.5], [22.3, 0]), nu = 97, nv = 90, g2 = (d, w) => Math.exp(-((d / w) ** 2));
  return surface(nu, nv, (i, j) => {
    const e = j / (nv - 1), y = e < 0.12 ? -0.8 + (e / 0.12) ** 2 * 3 : 2.2 + ((e - 0.12) / 0.88) * 29.4, t = (i / (nu - 1) - 0.5) * TAU, [a0, fr, b] = head(y);
    const a = a0 * (1 + f.jaw * smooth(17, 24, y)), x = a * Math.sin(t), c = Math.cos(t);
    let z = c > 0 ? fr * c ** 0.86 : b * c;
    if (c > 0) z += c ** 0.3 * (bridge(y) * f.nose * g2(x, 1.05 + 0.25 * smooth(18, 21, y)) - 0.75 * g2(Math.abs(x) - 5.2, 2.6) * g2(y - 16.6, 2.4) + 0.45 * g2(x, 1.7) * g2(y - 25, 0.95) +
      0.6 * g2(Math.abs(x) - 6, 2.6) * g2(y - 22.2, 2.6) + 0.5 * g2(x, 2.4) * g2(y - 28.6, 1.4));
    return [x, y, z];
  }, { weights: only("head"), flip: false, uv: (i, j, p) => {
    const t = (i / (nu - 1) - 0.5) * TAU, a = Math.abs(t) > Math.PI / 2 ? Math.sign(t) * 12.4 : p[0];
    return [(a + FX) / FW, (p[1] + FY) / FH];
  } });
}

// A hand, as it is when her arm hangs: a palm, four fingers and a thumb.  Or a
// glove without fingers for it, in two parts: "palm" and "back".  shape: "fist",
// or "heart" for half of one, that her other hand makes whole; or open.
const HEART = { lean: 0.61, wrist: 9.4, tops: [[6, 5], [5.6, 7.6], [3.8, 9.5], [1.6, 8.9], [0.1, 6]], thumb: [[8, 1.2], [5.2, -0.6], [2.4, -3], [-0.15, -5.2]] }; // seen from the front: how far from the middle of her, and how far above her wrists
function hand(fig, side, shape, glove = null) {
  const E = fig.joints.elbow, W = fig.joints.wrist, d = new THREE.Vector3(W[0] - E[0], W[1] - E[1], W[2] - E[2]).normalize(), o = new THREE.Vector3(1, 0, 0).addScaledVector(d, -d.x).normalize(), f = new THREE.Vector3().crossVectors(o, d).negate();
  if (f.z < 0) f.negate();
  const at = (down, out, fwd) => {
    const p = new THREE.Vector3(...W).addScaledVector(d, down).addScaledVector(o, out).addScaledVector(f, fwd);
    return [p.x * side, p.y, p.z];
  };
  const w = only("hand" + sideName(side)), list = [], fist = shape === "fist", heart = shape === "heart";
  const half = ([x, y], z) => { // a place on the heart, from her wrist
    const out = x - HEART.wrist, c = Math.cos(HEART.lean), s = Math.sin(HEART.lean);
    return at(y * c - out * s, out * c + y * s, z);
  };
  const cross = () => [f.x * side, f.y, f.z];
  if (glove === "back") return sweep([at(-0.6, 0.55, 0), at(1.4, 0.7, 0.1), at(4, 0.72, 0.1), at(6.7, 0.55, 0)], curve([0, 1.6], [0.35, 1.8], [0.7, 2.3], [1, 2.2]), curve([0, 1.35], [0.4, 1.1], [1, 0.85]), { segs: 18, steps: 14, across: cross, weights: w, round: 0.2 });
  const g = glove ? 0.28 : 0, digit = (pts, r0, r1, much) => { // all of a finger, or as much as a glove covers
    if (glove) pts = [pts[0], pts[1].map((v, i) => lerp(pts[0][i], v, much))];
    list.push(sweep(pts, (v) => lerp(r0, glove ? lerp(r0, r1, 0.35) : r1, v) + g, undefined, { segs: 10, steps: 12, weights: w, round: glove ? 0.3 : 0.6 }));
  };
  list.push(sweep([at(heart ? -1.2 : -2.4, 0, 0), at(1, 0.05, 0.1), at(4, 0.1, 0.1), at(7.4, -0.1, 0)], curve([0, 1.75 + g], [0.35, 1.95 + g], [0.7, 2.5 + g], [1, 2.35 + g]), curve([0, 1.6 + g], [0.4, 1.3 + g], [1, 0.95 + g]), { segs: 18, steps: 14, across: cross, weights: w, round: 0.3 }));
  [[-1.75, 4.6], [-0.62, 5.6], [0.55, 6], [1.7, 5.5]].forEach(([z, l], i) => {
    const pts = heart ? HEART.tops.map((p) => half(p, z)) : fist ? [at(6.4, 0, z), at(8.7, -0.3, z), at(9.2, -2.1, z), at(7.2, -3, z), at(5.9, -2.1, z)] : [at(6.3, 0, z), at(6.6 + l * 0.42, 0.12, z * 1.05), at(6.6 + l * 0.75, -0.25 - i * 0.03, z * 1.06), at(6.6 + l, -0.95, z * 1.04)];
    digit(pts, 0.76, 0.55, 0.85);
  });
  digit(heart ? HEART.thumb.map((p, i) => half(p, 1.3 - i * 0.3)) : fist ? [at(1.4, 0, 1.4), at(4, -0.9, 3), at(6.6, -2.3, 2.2), at(7.6, -2.9, 0.6)] : [at(1.2, 0, 1.3), at(3.4, -0.35, 2.9), at(5.6, -0.7, 3.5), at(7.6, -0.9, 3.5)], 1.05, 0.62, 1.1);
  return merge(list);
}

// Her foot, up on a heel of `drop`; with `grow` more all round, for a shoe.
export function foot(side, drop, grow = 0, { toe = 1, cx = 6.4, from = -4.7, to = 14.6, low = null } = {}) {
  const long = 1 - drop * 0.012, sink = (z) => drop * smooth(0.5, 9, z), pts = [], N = 30;
  const w = curve([-4.7, 0.6], [-4, 2.1], [-2, 2.9], [2, 2.75], [6, 3.3], [9, 3.95], [11.5, 3.75], [13.6, 2.5 * toe], [14.6, 0.5]);
  const top = curve([-4.7, 188], [-4, 186.2], [-2.5, 184], [2, 183.4], [4, 184.6], [7, 186.6], [10, 187.9], [13, 188.7], [14.6, 189.7]), bottom = curve([-4.7, 189.4], [-3.8, 190.7], [-2, 191], [13, 191], [14.6, 190.4]);
  for (let i = 0; i <= N; i++) {
    const z = lerp(from, to, 0.5 - 0.5 * Math.cos((i / N) * Math.PI)), end = z < -2 ? -1 : z > 11 ? 1 : 0;
    pts.push([z * long + grow * end * 0.9, Math.max(0.02, w(z) + grow), top(z) + sink(z) - grow * 0.8, (low ? low(z) : bottom(z) + sink(z)) + grow * 0.35, z]);
  }
  return loft(side, cx, pts, 3);
}

// --------------------------------------------------------------------------
// Hair
// --------------------------------------------------------------------------
let strands = new Map();
function strandMap(colour) {
  if (strands.has(colour)) return strands.get(colour);
  const W = 128, H = 128, px = new Uint8Array(W * H * 4), c = hex(colour), lum = (((c >> 16) & 255) + ((c >> 8) & 255) + (c & 255)) / 765;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = (x / W) * TAU, v = y / H, n = Math.sin(u * 9 + 1) * 0.5 + Math.sin(u * 23 + v * 3) * 0.35 + Math.sin(u * 41 + 2) * 0.25;
    const sh = Math.max(0, 1 - Math.abs(v - 0.2 - 0.025 * Math.sin(u * 7)) / 0.075) * (0.1 + 0.3 * (1 - lum) + 0.12 * n);
    const d = clamp(0.14 - n * 0.13 + v * 0.05, 0, 0.5), k = lite(dark(c, d), clamp(sh, 0, 0.5));
    px.set([k >> 16, (k >> 8) & 255, k & 255, 255], (y * W + x) * 4);
  }
  const t = new THREE.DataTexture(px, W, H);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  if (strands.size > 24) strands = new Map();
  strands.set(colour, t);
  return t;
}
// Where a hair tie goes, for each style.
export const TIES = { Ponytail: [[0, 5, -14.4]], "Half up": [[0, 9, -14.6]], "Twin tails": [[13.4, 9, -5], [-13.4, 9, -5]], Bun: [[0, 1, -11.5]], Braids: [[13.2, 65, 11], [-13.2, 65, 11]] };

export function makeHair(k, look, { hat = false } = {}) {
  const name = look.hairdo, colour = look.hair, up = ["Ponytail", "Twin tails", "Braids", "Bun"].includes(name), vol = { Curls: 3, Waves: 2.1, Pixie: 1.9 }[name] || 1.7;
  k.start("hair", hex(colour), hex(colour), null, name);
  const base = [], dyed = [];
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;
  // A point on her skull with g of hair on it; t is how far round from the front.
  const on = (t, y, g = vol) => {
    if (hat) g *= lerp(0.4, 1, smooth(5, 15, y));
    const [a, f, b] = skull(Math.max(y, -0.8)), c = Math.cos(t), top = 1 - smooth(-0.8, 9, y);
    return [(a + g * (1 - top * 0.3)) * Math.sin(t), y - g * top, (c > 0 ? f + g : b + g) * c];
  };
  const outward = (v, p) => {
    const n = [p.x, 0, p.z + 1.5], l = Math.hypot(n[0], n[2]) || 1;
    return [n[2] / l, 0, -n[0] / l]; // across a lock is round her head
  };
  const lock = (pts, w, h, { list = base, stiff = false, steps = 18, loose = 34, segs = 10, across = outward, tip = 0.12 } = {}) =>
    list.push(sweep(pts, (v) => w * (v < 0.55 ? lerp(0.75, 1, v / 0.55) : lerp(1, tip, ((v - 0.55) / 0.45) ** 1.7)), (v) => h * (v < 0.6 ? 1 : lerp(1, 0.25, (v - 0.6) / 0.4)),
      { segs, steps, across, weights: stiff ? only("head") : (y) => torsoWeights(y), sway: stiff ? null : (v, p) => clamp((p.y - loose + 14) / 62, 0, 1), round: 0.35 }));

  // a cap over her skull
  const nape = up ? 27 : name === "Pixie" ? 25 : 26, hairline = (y) => (up ? (y < 14 ? 6.2 - Math.max(0, y - 9) * 0.5 : 0.4 - Math.max(0, y - 19) * 1.1) : 6.6 - Math.max(0, y - 9) * (name === "Pixie" ? 0.42 : 0.3));
  const nu = 73, nv = 44, cap = surface(nu, nv, (i, j) => {
    const e = j / (nv - 1), y = e < 0.15 ? -0.8 + (e / 0.15) ** 2 * 2.6 : 1.8 + ((e - 0.15) / 0.85) * (nape - 1.8), t = (i / (nu - 1) - 0.5) * TAU, p = on(t, y, vol * (1 - 0.35 * smooth(nape - 7, nape, y)) + 0.75 * (1 - smooth(0.5, 6, y)));
    const r = j ? 1 + 0.008 * Math.sin(t * 26) : 0; // (closed at the crown)
    return [p[0] * r, p[1] - (j ? 0 : 0.25), p[2] * r];
  }, { weights: only("head"), flip: false });
  const c0 = hex(colour), shine = (x, y, z, s, t) => {
    if (y > 4.2 && z > hairline(y) + 0.5 * Math.sin(y * 2.4)) return CLEAR;
    const n = Math.sin(t * 38 + 1) * 0.5 + Math.sin(t * 83) * 0.4 + Math.sin(t * 131 + 2) * 0.25, ring = Math.max(0, 1 - Math.abs(y - 4.6 - 0.7 * Math.sin(t * 17)) / 1.7);
    return lite(dark(c0, clamp(0.14 - n * 0.12, 0, 0.4)), clamp(ring * (0.2 + 0.12 * n), 0, 0.4));
  };
  k.dress(cap, nu, nv, shine, "hose", { sharp: 9 });

  // the fringe
  const parted = ["Ponytail", "Bun", "Waves", "Pixie"].includes(name), n = 11;
  for (let i = 0; i < n; i++) {
    const q = (i / (n - 1)) * 2 - 1, t = q * 1.12, sweepTo = parted ? t + (q - 0.28) * 0.34 : t * 0.98;
    const x = q * 9.4, low = parted ? 6.8 + Math.min(8.6, (x - 2.6) ** 2 * (x < 2.6 ? 0.062 : 0.17)) : 12.4 + Math.abs(q) ** 2 * 3.2 + [0.5, -0.5, 0.9, 0, -0.7, 0.7][i % 6];
    const at = parted ? 0.26 : 0, from = lerp(t * 0.7, at, 0.35), G = vol + 0.35;
    const pts = [on(from, 0.6, G - 1.3), on(lerp(from, t, 0.5), 3.6, G - 0.1), on(lerp(t, sweepTo, 0.4), Math.max(5, low * 0.62), G + 0.45), on(sweepTo, low, G - 0.2)];
    lock(pts, parted ? 2.5 : 2.6, 0.85, { stiff: true, list: look.streak && (i === 2 || i === 3 || i === 1) ? dyed : base, tip: 0.3 });
  }
  // a lock beside each cheek
  const cheek = { Long: [40, 1.7], "Half up": [40, 1.7], Waves: [38, 2], Bob: [28.5, 2.3], Ponytail: [26, 1], "Twin tails": [29, 1.1], Bun: [25, 0.95], Braids: [22, 0.9], Pixie: [21, 1.5], Curls: [30, 2.4] }[name];
  for (const s of [-1, 1]) {
    const [y1, w] = cheek, wv = name === "Waves" ? 1 : 0;
    const pts = [on(s * 1.05, 2, vol - 0.9), on(s * 1.18, 9, vol + 0.5), [s * 12.4, 17, 4.2]];
    if (y1 > 27) pts.push([s * (12.2 + wv), lerp(17, y1, 0.5), 3.6 + wv], [s * (name === "Bob" ? 10.6 : 12.3), y1, name === "Bob" ? 5 : 3.8]);
    else pts.push([s * 11.7, y1, 4]);
    lock(pts, w, 0.95, { stiff: y1 < 36, loose: 30 });
  }

  // How far behind her (or in front) hair must lie, over whatever she has on.
  const behind = (x, y, g = 1.4) => {
    let z = 0;
    for (const d of [-5, 0, 5]) {
      const [a, , b] = k.extent(clamp(y + d, 36, 100)), q = Math.min(0.96, Math.abs(x) / (a + 1.5));
      z = Math.max(z, b * Math.sqrt(1 - q * q));
    }
    return -z - g;
  }, front = (x, y, g = 1.6) => {
    let z = 0;
    for (const d of [-3, 0, 3]) {
      const [a, f] = k.extent(clamp(y + d, 38, 100));
      z = Math.max(z, f * Math.sqrt(1 - Math.min(0.96, Math.abs(x) / (a + 1.5)) ** 2));
    }
    return z + g;
  };
  // hair down her back, in two layers of locks
  const curtain = (y1, wide, { wave = 0, inn = 0, count = 13, thick = 1.5, tip = 0.12 } = {}) => {
    for (const [layer, m] of [[0, count], [1, count - 1]]) for (let i = 0; i < m; i++) {
      const q = (i / (m - 1)) * 2 - 1, a = Math.PI + q * 1.75 * (layer ? 0.96 : 1), end = y1 - layer * 3 - Math.abs(q) ** 3 * (y1 > 45 ? 9 : 1.5) + rnd() * (y1 > 45 ? 5 : 1.2), G = vol + (layer ? 0.1 : 0.55), x = -q * wide;
      const pts = [on(a, 0.6, G - 1.3), on(a, 6, G + 0.05), on(a, 14, G + 0.25), [lerp(on(a, 21, G)[0], x, 0.4), 22, on(a, 21, G)[2] - 0.6]], ph = i * 1.3 + layer;
      for (let y = 30; y < end - 3; y += wave ? 4.5 : 8) {
        const lx = x * (1 - 0.02 * Math.max(0, y - 40) * 0.25) + wave * Math.sin(y * 0.38 + ph) * 0.9, side = Math.abs(q) ** 4;
        pts.push([lx, y, y < 36 ? lerp(on(a, 24, G)[2] - 1, behind(lx, 40), smooth(28, 40, y)) : behind(lx, y, 1.5 + (layer ? 0 : 0.7) + side) + wave * 0.6 * Math.cos(y * 0.38 + ph)]);
      }
      const l = pts.at(-1);
      pts.push([l[0] * (1 - inn), end, l[2] + inn * 4]);
      lock(pts, (wide * 1.55) / count + 0.55, thick, { steps: Math.max(18, Math.round(end / 2.6)), loose: 40, segs: 8, tip });
    }
  };
  // a bunch of locks from a tie at p, down to y1
  const tail = (p, y1, out, r, count, wave = 0) => {
    base.push(ball([p[0] + out[0] * 0.4, p[1] - 0.4, p[2] + out[2] * 0.4], r * 0.62, { weights: only("head") }));
    for (let i = 0; i < count; i++) {
      const a = (i / count) * TAU, dx = Math.cos(a) * r, dz = Math.sin(a) * r * 0.85, end = y1 + rnd() * 7, pts = [[p[0], p[1], p[2]]];
      pts.push([p[0] + out[0] * 0.65 + dx * 0.35, p[1] - 1.4 + out[1], p[2] + out[2] * 0.65 + dz * 0.35]);
      for (let e = 0.16; e <= 1.001; e += 0.14) {
        const y = lerp(p[1], end, e), full = Math.sin(Math.PI * Math.min(1, e * 0.8 + 0.18)), sx = p[0] + out[0] * (1 - 0.35 * e) + dx * full + wave * Math.sin(y * 0.4 + i);
        let z = p[2] + out[2] * (1 - 0.3 * e) + dz * full;
        if (y > 34 && p[2] < -9) z = Math.min(z, behind(sx, y, 1.5 + r * 0.5 + dz * 0.6));
        pts.push([sx, y, z]);
      }
      lock(pts, r * 0.62, r * 0.42, { steps: 26, loose: p[1] + 16, across: () => [Math.sin(a), 0, -Math.cos(a)], tip: 0.1 });
    }
  };
  if (name === "Long") curtain(86, 12.4);
  else if (name === "Waves") curtain(76, 13.4, { wave: 1.1, thick: 1.8 });
  else if (name === "Half up") {
    curtain(74, 12);
    tail(TIES["Half up"][0], 50, [0, 0.5, -3], 3, 6);
  } else if (name === "Bob") curtain(33, 12.2, { inn: 0.16, thick: 1.8, tip: 0.55 });
  else if (name === "Pixie") {
    for (let i = 0; i < 17; i++) {
      const q = i / 16, a = 1.35 + q * (TAU - 2.7), G = vol + 0.5, e = 21.5 + (i % 2) * 2 + 3 * Math.sin(q * Math.PI);
      lock([on(a * 0.98, 0.6, G), on(a, 6, G + 0.3), on(a + 0.05, 14, G + 0.5), on(a + 0.1, e, G - 0.5)], 2.6, 1.1, { stiff: true, tip: 0.2 });
    }
  } else if (name === "Curls") {
    for (let i = 0; i < 40; i++) {
      const ring = i % 2, q = (i / 39) * 2 - 1, a = Math.PI + q * 2.02, G = vol + 0.5 + ring * 1.4, end = 31 + ring * 6 + rnd() * 5, pts = [on(a, 1 + ring * 4, vol)];
      for (let y = 5 + ring * 4; y < end; y += 1.6) {
        const m = on(a, Math.min(y, 20), G + smooth(4, 24, y) * 2.4), ph = y * 1.05 + i * 2, r = 0.5 + smooth(4, 14, y) * 0.95;
        pts.push([m[0] + r * Math.cos(ph), y, (y > 26 && Math.abs(m[0]) < 14 && m[2] < 0 ? Math.min(m[2], -9) : m[2]) + r * Math.sin(ph)]);
      }
      lock(pts, 1.35, 1.25, { steps: 44, segs: 7, loose: 26, tip: 0.5 });
    }
  } else if (name === "Ponytail") tail(TIES.Ponytail[0], 70, [0, 1, -5.4], 4, 9);
  else if (name === "Twin tails") for (const s of [1, -1]) tail([s * 13.4, 9, -5], 74, [s * 6.4, 0.5, -0.6], 3.9, 8);
  else if (name === "Bun") {
    const [x, y0, z] = TIES.Bun[0], y = y0 + (hat ? 9 : 0), w = only("head");
    base.push(ball([x, y, z - 2], [6.2, 5.8, 5.2], { weights: w, segs: 24, steps: 16 }));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU, pts = [];
      for (let e = 0; e <= 1.001; e += 0.125) pts.push([x + Math.cos(a + e * 2.6) * 5.9 * Math.sin(0.4 + e * 1.2), y + Math.sin(a + e * 2.6) * 5.5 * Math.sin(0.4 + e * 1.2), z - 2.2 - 5.1 * Math.cos(0.4 + e * 1.2)]);
      lock(pts, 1.8, 0.7, { stiff: true, across: (v, p) => [-(p.y - y), p.x - x, 0], tip: 0.5 });
    }
  } else if (name === "Braids") for (const s of [1, -1]) {
    const c = curve([18, 11.6], [30, 12.6], [42, 13.4], [64, 13.2]), zAt = (y) => (y < 30 ? lerp(-3, 1.5, smooth(17, 30, y)) : lerp(1.5, front(c(y) * 0.9, 46, 1.9), smooth(30, 45, y)));
    for (let i = 0; i < 15; i++) {
      const y = 19 + i * 3.1, d = i % 2 ? 1 : -1, z = Math.max(zAt(y), y > 45 ? front(c(y) * 0.9, y, 2) : -9);
      base.push(sweep([[s * c(y) + d * 1.7, y - 2.4, z], [s * c(y) + d * 0.9, y, z + 0.7], [s * c(y) - d * 0.8, y + 2.6, z + 0.2]], 1.75, 1.5, { segs: 9, steps: 9, weights: torsoWeights, sway: (v, p) => clamp((p.y - 30) / 90, 0, 1), round: 0.7 }));
    }
    const p = [s * c(66), 66, front(c(66) * 0.9, 66, 2)];
    for (let i = 0; i < 5; i++) lock([p, [p[0] + Math.cos(i * 1.26) * 1.6, 69, p[2] + Math.sin(i * 1.26) * 1.4], [p[0] + Math.cos(i * 1.26) * 0.7, 74, p[2] + Math.sin(i * 1.26) * 0.5]], 1, 0.8, { steps: 9, loose: 44 });
  }
  const made = (list, c) => {
    if (!list.length) return;
    const m = material("hose", { map: strandMap(c).clone() });
    m.map.needsUpdate = true;
    m.roughness = 0.5;
    m.side = THREE.FrontSide;
    k.skin(merge(list), m);
  };
  made(base, colour);
  made(dyed, look.streak);
}

// --------------------------------------------------------------------------
// Her body
// --------------------------------------------------------------------------
export function makeBody(k, look, { drop = 0, hands = {}, makeup = null } = {}) {
  const fig = k.fig, skin = hex(SKINS[look.skin]), mat = () => material("skin", { color: skin }), list = [], gloves = [];
  k.start("skin", skin, skin);
  // her neck and trunk, closed underneath
  const ys = [];
  for (let y = 26; y < CROTCH; y += 1) ys.push([y, 1]);
  for (let i = 0; i <= 6; i++) ys.push([CROTCH + 3.6 * Math.sin((i / 6) * 1.57), Math.max(0.03, Math.cos((i / 6) * 1.57))]);
  const nu = 73;
  list.push(surface(nu, ys.length, (i, j) => {
    const [y, s] = ys[j], [a, f, b] = fig.torso(y), t = (i / (nu - 1) - 0.5) * TAU, c = Math.cos(t), x = a * s * Math.sin(t);
    let z = c > 0 ? f * s * c + fig.bump(y) * fig.across(x, 0.9) * Math.min(1, c * 4) : b * s * c;
    if (y < 48 && c > 0) z += 0.35 * Math.exp(-(((y - 41.2 - Math.abs(x) * 0.1) / 0.8) ** 2)) * smooth(1.2, 3, Math.abs(x)) * (1 - smooth(9, 12, Math.abs(x))); // collar bones
    return [x, y, z];
  }, { weights: (i, j) => torsoWeights(ys[j][0]), flip: false }));
  for (const side of [1, -1]) {
    const arm = [], leg = [];
    for (let y = 40.2; y <= 98; y += y < 46 ? 0.6 : 1.2) arm.push(y);
    for (let y = 96; y <= 188; y += 1.3) leg.push(y);
    const aw = armWeights(side), lw = legWeights(side);
    list.push(surface(33, arm.length, (i, j) => {
      const y = arm[j], [x, z, w] = fig.arm(y), t = (i / 32) * TAU;
      return [side * x + w * Math.sin(t), y, z + w * 1.04 * Math.cos(t)];
    }, { weights: (i, j) => aw(arm[j]), flip: false }));
    list.push(surface(41, leg.length, (i, j) => {
      const y = leg[j], [x, a, f, b] = fig.leg(y), t = (i / 40) * TAU, c = Math.cos(t), knee = 0.15 * Math.exp(-(((y - 142) / 4) ** 2)) * Math.max(0, c) ** 4;
      return fig.tuck([side * x + a * Math.sin(t), y, (c > 0 ? f : b) * c + knee], -0.15);
    }, { weights: (i, j) => lw(leg[j]), flip: false }));
    (k.glove === undefined ? list : gloves).push(hand(fig, side, hands[side]));
    list.push(foot(side, drop));
    list.push(sweep([[side * 11.1, 15.2, -1.6], [side * 12.3, 16, -2.6], [side * 12.2, 18.4, -2.5], [side * 11.2, 20.8, -1.2]], (v) => lerp(1.7, 0.9, v), 0.75, { segs: 10, steps: 10, weights: only("head"), across: () => [0.25 * side, 0, 1] }));
  }
  k.skin(merge(list), mat());
  if (gloves.length) k.skin(merge(gloves), material("satin", { color: k.glove }));
  if (k.mitts) {
    const { piece, c1, c2 } = k.mitts;
    k.start(piece, c1, c2);
    for (const [part, c] of [["palm", c2], ["back", c1]]) k.skin(merge([1, -1].map((s) => hand(fig, s, hands[s], part))), material("leather", { color: c }));
    k.start("skin", skin, skin);
  }
  const { open, shut } = onShelf(k.shelf, JSON.stringify(["face", look.skin, look.eyes, look.hair, look.face, look.mood, makeup]), () => {
    const open = paintFace(look, makeup), shut = paintFace(look, makeup, true);
    return { open, shut, textures: [open, shut], bytes: 2 * open.image.width * open.image.height * 4 };
  }), face = material("skin", { map: open }), mesh = k.skin(headShape(look), face);
  return { blink(on) {
    face.map = on ? shut : open;
  }, mesh };
}

// --------------------------------------------------------------------------
// Standing about
// --------------------------------------------------------------------------
const Q = THREE.Quaternion, Vec = THREE.Vector3;
function basis(dir, side) { // a turn whose x is dir, and whose y is as near `side` as can be
  const x = dir.clone().normalize(), z = new Vec().crossVectors(x, side).normalize(), y = new Vec().crossVectors(z, x);
  return new Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
export const turnFrom = (d0, s0, d1, s1) => basis(d1, s1).multiply(basis(d0, s0).invert());
const euler = (x, y, z) => new Q().setFromEuler(new THREE.Euler(x, y, z));

// Where every joint goes, for a pose: {bone: quaternion}.  full: which hands
// have something in them, as {side: "hang" | "up" | "both" | "chest"}.  lift: how
// far her shoes lift her.  `seat` is how far her hips have moved, in a low pose.
export function poseOf(name, k, { full = {}, longSkirt = false, lift = 0 } = {}) {
  const { fig, rig } = k, out = Object.fromEntries(Object.keys(rig.by).map((n) => [n, new Q()])), J = fig.joints;
  const reach = (side, wrist, elbow, palm = null, knuckles = null) => {
    const n = sideName(side), S = rig.at["arm" + n], E = rig.at["fore" + n], W = rig.at["hand" + n], to = V(wrist[0] * side, wrist[1], wrist[2]).sub(S), pole = V(elbow[0] * side, elbow[1], elbow[2]).sub(S);
    const l1 = E.distanceTo(S), l2 = W.distanceTo(E), d = clamp(to.length(), 4, (l1 + l2) * 0.999), dir = to.clone().normalize();
    pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    const a = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), e = dir.clone().multiplyScalar(Math.cos(a) * l1).addScaledVector(pole, Math.sin(a) * l1), w = dir.clone().multiplyScalar(d);
    const back = new Vec(side * 0.25, 0, -1), q1 = turnFrom(E.clone().sub(S), back, e, pole), q2 = turnFrom(W.clone().sub(E), back, w.clone().sub(e), pole);
    out["arm" + n].copy(q1);
    out["fore" + n].copy(q1.clone().invert().multiply(q2));
    if (palm) { // which way her fingers point
      const rest = W.clone().sub(E).normalize(), now = rest.clone().applyQuaternion(q2), want = new Vec(palm[0] * side, -palm[1], palm[2]).normalize();
      if (knuckles) { // and which way the back of it faces: her forearm does half of the twisting
        const turned = q2.clone().invert().multiply(turnFrom(rest, new Vec(side, 0, 0), want, new Vec(knuckles[0] * side, -knuckles[1], knuckles[2])));
        const twist = 2 * Math.atan2(rest.dot(new Vec(turned.x, turned.y, turned.z)), turned.w), half = new Q().setFromAxisAngle(rest, (twist - TAU * Math.round(twist / TAU)) / 2);
        out["fore" + n].multiply(half);
        out["hand" + n].copy(half.invert().multiply(turned));
      } else out["hand" + n].copy(q2.clone().invert().multiply(new Q().setFromUnitVectors(now, want)).multiply(q2));
    }
  };
  // at rest: clear of her skirt
  const rest = (side, more = 0) => {
    const [hx, hy, hz] = [J.wrist[0], 97, J.wrist[2]], need = Math.max(k.extent(88)[0], k.extent(98)[0] - 0.5, k.extent(104)[0] - 1) + 3.6 + more, x = Math.max(hx, need);
    if (x > hx + 0.1) reach(side, [Math.min(x, J.shoulder[0] + 36), hy - (x - hx) * 0.55, hz + 1], [J.elbow[0] + (x - hx) * 0.5 + 6, 72, -8], [0.12, 1, 0.1]);
  };
  const seat = new Vec();
  if (LOW.includes(name)) return lowPose();
  const front = (y) => k.extent(y)[1], backOf = (y) => k.extent(y)[2];
  const chestZ = Math.max(front(56), front(60)) + 3;
  const arms = {
    "Hands on hips": (s) => reach(s, [k.extent(84)[0] + 4.2, 84, 1.5], [42, 66, -15], [-0.35, 0.55, 0.8]),
    "Hands behind": (s) => reach(s, [7, s > 0 ? 88 : 91, -Math.max(backOf(88), backOf(94)) - 3.6], [32, 68, -14], [-1, 0.35, -0.05]),
    Wave: (s) => (s < 0 ? reach(s, [31, 27, 9], [32, 60, 0], [0.18, -1, 0.1]) : rest(s)),
    Twirl: (s) => (s < 0 ? reach(s, [17, -5, -1], [36, 18, -6], [-0.6, -0.75, 0.05]) : reach(s, [43, 47, 13], [34, 66, -2], [0.8, -0.2, 0.4])),
    "Moe moe kyun": (s) => reach(s, [HEART.wrist, 59, chestZ + 3], [32, 74, 2], [-Math.sin(HEART.lean), -Math.cos(HEART.lean), 0], [Math.cos(HEART.lean), -Math.sin(HEART.lean), 0]),
    "In the wind": (s) => reach(s, s < 0 ? [18, 8, 7] : [Math.max(24, k.extent(88)[0] + 3), 90, 8], s < 0 ? [34, 30, 2] : [40, 68, -8], s < 0 ? [-0.8, -0.45, -0.2] : [-0.1, 1, 0.15]),
  };
  arms["Foot pop"] = arms["Hands behind"];
  for (const s of [1, -1]) {
    const how = full[s];
    if (how === "hang") rest(s, 1.5);
    else if (how === "up") reach(s, [Math.max(20, k.extent(72)[0] + 6), 63, 15], [27, 78, -5], [-0.12, -0.35, 1]);
    else if (how === "both") reach(s, [4.4, 76, Math.max(front(72), front(78), front(84)) + 7], [30, 76, 0], [-0.75, 0.1, 0.6]);
    else (arms[name] || rest)(s);
  }
  const set = (n, x, y, z) => out[n].copy(euler(x, y, z));
  if (name === "Relaxed") set("head", 0.02, 0.06, 0.02);
  if (name === "Hands on hips") set("head", 0, -0.08, 0.05);
  if (name === "Hands behind") {
    set("chest", 0.03, 0.05, 0.02);
    set("head", 0.05, -0.12, -0.1);
  }
  if (name === "Wave") set("head", 0, -0.1, 0.1);
  if (name === "Twirl") {
    set("chest", -0.03, 0, 0.03);
    set("head", -0.05, 0.2, -0.08);
  }
  if (name === "Moe moe kyun") set("head", 0.04, 0, 0.13);
  if (name === "In the wind") {
    set("chest", 0, 0.05, -0.03);
    set("head", -0.02, 0.18, -0.06);
  }
  if (name === "Foot pop") {
    set("head", 0.04, 0.1, 0.1);
    if (!longSkirt) { // (under a long one it is out of sight)
      set("legR", 0.1, 0, -0.02);
      set("shinR", 1.75, 0, 0);
      set("footR", 0.5, 0, 0);
    }
  }
  return { turns: out, seat };

  // Down by the floor.  Both her legs do the same, straight ahead of her, so
  // these are angles seen from her side: 0 is straight down, and more is forward.
  function lowPose() {
    const { hips, legL: H, shinL: K, footL: A, chest } = rig.at, floor = -lift, crouch = name === "Crouching", thigh = H.y - K.y, shin = K.y - A.y;
    const turn = (a) => new Q().setFromAxisAngle(new Vec(1, 0, 0), -a), lean = crouch ? 0.36 : 0.02;
    let hip, a, b, foot; // where her hips are, and the angles of her thigh, shin and foot
    if (crouch) { // her feet are where they were, and flat
      hip = new Vec(0, 29, -18);
      const y = A.y - hip.y, z = A.z - hip.z, d = Math.hypot(y, z), way = Math.atan2(z, -y);
      a = way + Math.acos(clamp((thigh * thigh + d * d - shin * shin) / (2 * thigh * d), -1, 1));
      b = way - Math.acos(clamp((shin * shin + d * d - thigh * thigh) / (2 * shin * d), -1, 1));
      foot = 0;
    } else { // on her knees, with her toes out behind her
      a = 0.16;
      foot = -2.55 + Math.atan(k.drop / 9);
      const top = [[180, 3.2], [183, 5.5], [185.5, 9], [187, 13.5]].map(([y, z]) => (y - 184 + k.drop * smooth(0.5, 9, z)) * Math.cos(foot) - z * Math.sin(foot));
      const knee = floor + 5.6 + (k.legRoom[143] || 0), ankle = floor + Math.max(3.4 + (k.legRoom[180] || 0), ...top.map((v) => v + 0.5));
      b = -Math.PI / 2 - Math.asin(clamp((ankle - knee) / shin, -0.5, 0.5));
      hip = new Vec(0, knee + thigh * Math.cos(a), 6 - thigh * Math.sin(a));
    }
    const tip = turn(-lean), qa = turn(a), qb = turn(b), back = tip.clone().invert();
    seat.copy(hip).sub(new Vec(0, H.y - hips.y, H.z - hips.z).applyQuaternion(tip)).sub(hips);
    out.hips.copy(tip);
    for (const n of ["L", "R"]) {
      out["leg" + n].copy(back).multiply(qa);
      out["shin" + n].copy(turn(b - a));
      out["foot" + n].copy(qb).invert().multiply(turn(foot));
      out["knee" + n].slerp(out["shin" + n], 0.5);
    }
    out.chest.copy(euler(crouch ? 0.3 : 0.02, 0, 0));
    out.head.copy(crouch ? euler(-0.5, 0.1, 0.1) : euler(0.02, 0.08, 0.06));
    // A place in the room, as her arms have it, from her chest.
    const upright = tip.clone().multiply(out.chest).invert(), from = chest.clone().sub(hips).applyQuaternion(tip).add(hips).add(seat);
    const seen = (x, y, z) => {
      const p = new Vec(x, y, z).sub(from).applyQuaternion(upright).add(chest);
      return [p.x, SOLE - p.y, p.z];
    };
    const kneeAt = [hip.y - thigh * Math.cos(a), hip.z + thigh * Math.sin(a)], before = (...ys) => Math.max(...ys.map((y) => k.extent(y)[1]));
    for (const s of [1, -1]) {
      const how = full[s];
      if (how === "hang") reach(s, seen(k.extent(98)[0] + 9, Math.max(floor + 40, hip.y + 8), 5), [40, 74, -10], [0.12, 1, 0.1]);
      else if (how === "up") reach(s, [Math.max(20, k.extent(72)[0] + 6), 63, 15], [27, 78, -5], [-0.12, -0.35, 1]);
      else if (how === "both") reach(s, [4.4, crouch ? 66 : 76, crouch ? before(66, 72) + 9 : before(72, 78, 84) + 7], [30, 74, 0], [-0.75, 0.1, 0.6]);
      else if (crouch) reach(s, seen(5, kneeAt[0] + 8.5 + (s < 0 ? 2.4 : 0), kneeAt[1] - 1), [34, 70, 12], [-0.95, 0.1, 0.25]);
      else reach(s, [6.4, 93, before(94) + (s < 0 ? 5 : 3.4)], [36, 70, -8], [-0.6, 0.75, 0.1]);
    }
    return { turns: out, seat, calf: crouch ? [0, 0] : [13 + (k.legRoom[155] || 0), 15 + lift * 1.1], short: chest.y - from.y };
  }
}

export { BUILDS, Figure, WAIST };
