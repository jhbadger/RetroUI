// The doll's shape, her joints, and the tools clothes are cut with.
//
// Her figure comes from The Fitting Room (fitting-room/paperdoll/body.py):
// tubes with a width, a front and a back at every height.  There they were
// painted from four sides; here they are skinned into solid shapes.
//
// Everything is written in her own measure: x to HER left, y DOWN from the
// crown of her head, z forward; she is 191 tall.  V() turns that the right way
// up for three.js.
import * as THREE from "../../vendor/three/three.module.min.js";

export { THREE };
export const SOLE = 191, CROTCH = 105, WAIST = 78, INCH = SOLE / 65, TAU = Math.PI * 2;
export const V = (x, y, z) => new THREE.Vector3(x, SOLE - y, z);
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// --------------------------------------------------------------------------
// Colours are numbers, 0xrrggbb; CLEAR is a hole in the cloth
// --------------------------------------------------------------------------
export const CLEAR = -1;
export const hex = (s) => (typeof s === "number" ? s : parseInt(s.slice(1), 16));
export const css = (n) => "#" + n.toString(16).padStart(6, "0");
export function mix(a, b, t) {
  const f = (k) => Math.round(((a >> k) & 255) * (1 - t) + ((b >> k) & 255) * t) << k;
  return f(16) | f(8) | f(0);
}
export const dark = (c, t) => mix(c, 0x1a1028, t);
export const lite = (c, t) => mix(c, 0xffffff, t);
export const luma = (c) => (((c >> 16) & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + (c & 255) * 0.11) / 255;

// --------------------------------------------------------------------------
// Her figure
// --------------------------------------------------------------------------
// A smooth curve through [y, value] keys, flat beyond the ends, that never
// overshoots them.
export function curve(...keys) {
  const n = keys.length, d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d.push((keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0]));
  for (let i = 1; i < n - 1; i++) if (d[i - 1] * d[i] > 0) m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
  [m[0], m[n - 1]] = [d[0], d[n - 2]];
  return (y) => {
    if (y <= keys[0][0]) return keys[0][1];
    if (y >= keys[n - 1][0]) return keys[n - 1][1];
    let i = 0;
    while (keys[i + 1][0] < y) i++;
    const h = keys[i + 1][0] - keys[i][0], t = (y - keys[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * keys[i][1] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * keys[i + 1][1] + (t3 - t2) * h * m[i + 1];
  };
}

// Round her, in inches: what can be adjusted, and between what.  Her rear isn't
// a size round her: it is how much further out behind she is than her hips make her.
export const SIZES = { bust: [28, 46], waist: [22, 30], hips: [28, 45], rear: [-1, 2] };
export const BUILDS = { Petite: { bust: 33, waist: 23.5, hips: 32, rear: 0, shoulders: -0.8 }, Athletic: { bust: 35, waist: 26.5, hips: 34, rear: 0, shoulders: 1 },
  Statuesque: { bust: 36, waist: 25, hips: 35, rear: 0, shoulders: 0 }, Curvy: { bust: 39, waist: 27, hips: 40, rear: 0, shoulders: 0 } };

// How much of her bust there is at x, 0 to 1.  Cloth is stretched across; skin isn't.
function across(x, cloth, wide = 1) {
  const ax = Math.abs(x) / wide;
  if (cloth && ax < 6.6) return 1 - 0.256 * cloth * (1 - ax / 6.6) ** 2;
  const t = Math.abs(ax - 6.8) / (ax < 6.8 ? 6.4 : 7.2);
  return t < 1 ? Math.sqrt(1 - t * t) : 0;
}
// The length of a tape measure round some points: straight across hollows.
function tape(edge) {
  const pts = edge.sort((p, q) => p[0] - q[0] || p[1] - q[1]), way = [];
  for (const line of [pts, [...pts].reverse()]) {
    const side = [];
    for (const p of line) {
      for (;;) {
        const [a, b] = side.slice(-2);
        if (side.length < 2 || (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        side.pop();
      }
      side.push(p);
    }
    way.push(...side.slice(0, -1));
  }
  return way.reduce((n, p, i) => n + Math.hypot(p[0] - way[(i + 1) % way.length][0], p[1] - way[(i + 1) % way.length][1]), 0);
}
const outline = (a, f, b, bust = 0) => Array.from({ length: 120 }, (_, i) => {
  const t = (i * TAU) / 120, x = a * Math.sin(t), z = Math.cos(t);
  return [x, z < 0 ? z * b : z * f + bust * across(x, 0, a / 14)];
});
function section(inches, front, back) {
  const a = (inches * INCH) / tape(outline(1, front, back));
  return [a, a * front, a * back];
}

export class Figure {
  constructor({ build = "Statuesque", sizes = {} } = {}) {
    const size = (this.size = { ...BUILDS[build], ...sizes });
    const [ca, cf, cb] = section(size.bust - 1.5 - (size.bust - 28) * 0.36, 0.64, 0.62);
    let lo = 0, hi = 24;
    for (let i = 0; i < 20; i++) {
      const mid = (lo + hi) / 2;
      if (tape(outline(ca, cf, cb, mid)) < size.bust * INCH) lo = mid;
      else hi = mid;
    }
    const [wa, wf, wb] = section(size.waist, 0.74, 0.64), [ha, hf, hb] = section(size.hips, 0.46, 0.72);
    const sh = BUILDS[build].shoulders + (ca - 14.8) * 0.9;
    this.bust = lo;
    this.apex = 59 + Math.max(0, lo - 5.2) * 0.23;
    this.wide = ca / 14;
    const to = (part, a, b) => b + (a - b) * part;
    const a = curve([27, 4.5], [35, 4.5], [37.5, 5.9], [39.4, 10 + sh * 0.6], [40.6, 12.4 + sh], [42, 13.9 + sh], [45, 15 + sh], [50, (15 + sh + ca) / 2], [55, ca], [61, ca],
      [66, to(0.66, ca, wa)], [72, to(0.25, ca, wa)], [77, wa], [80, wa], [84, to(0.2, ha, wa)], [90, to(0.66, ha, wa)], [97, ha], [99, ha], [102, ha + 0.3], [107, ha - 0.1]);
    const f = curve([27, 4.4], [34, 4], [38, 3.8], [42, 4.8], [46, 3 + cf * 0.45], [52, cf * 0.93], [57, cf], [61, cf], [66, to(0.8, cf, wf)], [72, to(0.35, cf, wf)],
      [77, wf], [80, wf], [86, to(0.7, hf, wf)], [92, hf + 0.2], [97, hf], [107, hf + 0.2]);
    const b = curve([27, 4.8], [34, 5.4], [38, 6.2], [42, 2 + cb * 0.7], [48, cb], [54, cb], [61, to(0.9, cb, wb)], [70, to(0.25, cb, wb)], [77, wb], [79, wb],
      [83, to(0.16, hb, wb)], [90, to(0.66, hb, wb)], [96.5, hb], [101, hb], [107, hb * 0.84]);
    const seat = curve([77, 0], [83, 0.2], [89, 0.56], [94.5, 0.92], [98.5, 1], [103, 0.93], [108, 0.7], [114, 0.38], [121, 0.1], [127, 0]), rear = (this.rear = (y) => size.rear * INCH * seat(y));
    this.torso = (y) => [a(y), f(y), b(y) + rear(y)];
    const hi2 = ha - 17, se = hb - 11.8, ff = hf - 7.2;
    const la = curve([97, 8.5 + hi2 / 2], [106, 8.4 + hi2 / 2], [115, 7.8 + hi2 * 0.4], [125, 6.8 + hi2 * 0.3], [137, 5.3 + hi2 * 0.1], [143, 5], [150, 5.3], [157, 5.4], [168, 4.1], [178, 3], [184, 2.9], [189, 3.2]);
    const lx = curve([97, 8.5 + hi2 / 2], [118, 8.2 + hi2 * 0.4], [143, 7.2 + hi2 * 0.2], [184, 6.4]);
    const lf = curve([97, 7.2 + ff], [110, 7.9 + ff * 0.7], [125, 7.1 + ff * 0.3], [137, 5.6], [143, 5.4], [150, 4.4], [168, 3.2], [184, 2.8], [189, 3.5]);
    const lb = curve([97, 11.6 + se], [103, 10.8 + se], [108, 8.6 + se * 0.6], [120, 7.2 + se * 0.3], [135, 5], [143, 4.4], [151, 6.2], [157, 6.5], [170, 4.4], [180, 3.2], [186, 3.6]);
    this.leg = (y) => [lx(y), la(y), lf(y), lb(y) + rear(y)];
    // What a skirt hangs over: her torso, then both legs together.
    this.lower = (y) => (y < CROTCH ? this.torso(y) : [lx(y) + la(y), lf(y), lb(y) + rear(y)]);
    this.armW = curve([40.2, 0.3], [41, 2.1], [43, 3.7], [46.5, 4.4], [52, 4.1], [62, 3.5], [72, 3], [79, 3.1], [88, 2.5], [95, 1.9], [99, 1.9]);
    const out = (y) => sh + (y > 60 ? Math.max(0, hi2 - 3 - sh) * Math.min(1, (y - 60) / 35) : 0);
    const ax = curve(...[[40, 13.2], [46, 15.6], [60, 18.3], [73, 21.8], [95, 26.4], [110, 27.6]].map(([y, x]) => [y, x + out(y)]));
    const az = curve([40, -1.6], [46, -1.7], [60, -1.7], [73, -1], [95, 2.6], [110, 4.6]);
    this.arm = (y) => [ax(y), az(y), this.armW(y)];
    this.joints = { shoulder: [ax(44.5), 44.5, az(44.5)], elbow: [ax(73), 73, az(73)], wrist: [ax(97), 97, az(97)],
      hip: [lx(100), 100, 0], knee: [lx(143), 143, 0.6], ankle: [lx(184), 184, 0] };
  }
  // How far her bust comes forward at height y.
  bump(y) {
    const d = y - this.apex;
    if (d < 0) return this.bust * (0.5 + 0.5 * Math.cos(Math.PI * Math.min(1, -d / 15.5))) ** 0.85;
    const t = d / 8.2;
    return t < 1 ? this.bust * Math.sqrt(1 - t * t) : 0;
  }
  across(x, cloth) {
    return across(x, cloth, this.wide);
  }
  // Her thighs start inside her hips: brings a point of one in, e clear of them.
  tuck([x, y, z], e = 0) {
    if (y > 114) return [x, y, z];
    const [a, f, b] = this.torso(y), s = Math.hypot(x / (a + e), z / ((z > 0 ? f : b) + e)), k = s > 1 ? lerp(1 / s, 1, smooth(CROTCH, 114, y)) : 1;
    return [x * k, y, z * k];
  }
}

const HEAD_A = curve([-0.8, 0.3], [-0.2, 3.4], [1, 6], [3, 8.8], [8, 11.2], [14, 11.6], [19, 11.2], [23, 9.7], [26, 7.5], [29, 4.6], [31, 1.6], [31.6, 0.2]);
const HEAD_F = curve([-0.8, 0.2], [-0.2, 3], [1, 5], [3, 7.8], [7, 10], [12, 10.6], [17, 10], [21, 10.3], [25, 10.2], [28, 9.7], [30, 8.2], [31, 6.2], [31.6, 4.4]);
const HEAD_B = curve([-0.8, 0.2], [-0.2, 3.6], [1, 6.6], [3, 9.6], [9, 12.4], [15, 12], [20, 8.8], [24, 4.4], [27, 1], [31, -3], [31.6, -4.2]);
export const head = (y) => [HEAD_A(y), HEAD_F(y), HEAD_B(y)];
// The skull without a chin: what hair and hats sit on.
const SK_A = curve([-0.8, 0.3], [-0.2, 3.6], [1, 6.4], [3, 8.8], [8, 11.2], [14, 11.6], [19, 11.2], [24, 10.2], [30, 9]);
const SK_F = curve([-0.8, 0.2], [-0.2, 3], [1, 5.4], [3, 8], [7, 10], [12, 10.6], [17, 10.4], [24, 9.4], [30, 8]);
const SK_B = curve([-0.8, 0.2], [-0.2, 3.6], [1, 7.2], [3, 9.8], [9, 12.4], [15, 12.2], [21, 10], [27, 8], [32, 7.4]);
export const skull = (y) => [SK_A(y), SK_F(y), SK_B(y)];

// --------------------------------------------------------------------------
// Joints
// --------------------------------------------------------------------------
export const BONES = ["hips", "chest", "head", "armL", "foreL", "handL", "armR", "foreR", "handR", "legL", "shinL", "footL", "legR", "shinR", "footR", "kneeL", "kneeR"];
const B = Object.fromEntries(BONES.map((n, i) => [n, i]));
export const sideName = (side) => (side > 0 ? "L" : "R");

export function makeSkeleton(fig) {
  const at = {}, bones = BONES.map((n) => Object.assign(new THREE.Bone(), { name: n })), by = Object.fromEntries(bones.map((b) => [b.name, b]));
  const put = (name, parent, [x, y, z]) => {
    at[name] = V(x, y, z);
    by[name].position.copy(at[name]);
    if (parent) {
      by[name].position.sub(at[parent]);
      by[parent].add(by[name]);
    }
  };
  put("hips", null, [0, 95, 0]);
  put("chest", "hips", [0, WAIST, -1]);
  put("head", "chest", [0, 33, -1]);
  for (const s of [1, -1]) {
    const n = sideName(s), m = ([x, y, z]) => [x * s, y, z], j = fig.joints;
    put("arm" + n, "chest", m(j.shoulder));
    put("fore" + n, "arm" + n, m(j.elbow));
    put("hand" + n, "fore" + n, m(j.wrist));
    put("leg" + n, "hips", m(j.hip));
    put("shin" + n, "leg" + n, m(j.knee));
    put("foot" + n, "shin" + n, m(j.ankle));
    put("knee" + n, "leg" + n, m(j.knee)); // (goes half as far as her shin: see Cut.skin)
  }
  by.hips.updateMatrixWorld(true);
  return { skeleton: new THREE.Skeleton(bones), by, at };
}

// Which joints move a bit of her, by how far down it is.
export const torsoWeights = (y) => {
  if (y < 40) {
    const h = 1 - smooth(29, 38.5, y);
    return [B.head, h, B.chest, 1 - h];
  }
  const h = smooth(70, 88, y);
  return [B.hips, h, B.chest, 1 - h];
};
export const armWeights = (side) => {
  const n = sideName(side);
  return (d) => (d < 85 ? [B["arm" + n], 1 - smooth(68, 78, d), B["fore" + n], smooth(68, 78, d)] : [B["fore" + n], 1 - smooth(94.5, 99, d), B["hand" + n], smooth(94.5, 99, d)]);
};
export const legWeights = (side) => {
  const n = sideName(side);
  return (y) => (y < 165 ? [B["leg" + n], 1 - smooth(136, 150, y), B["shin" + n], smooth(136, 150, y)] : [B["shin" + n], 1 - smooth(180, 187, y), B["foot" + n], smooth(180, 187, y)]);
};
export const only = (name) => () => [B[name], 1, 0, 0];

// --------------------------------------------------------------------------
// Surfaces
// --------------------------------------------------------------------------
// A sheet of nu by nv points: at(i, j) gives [x, y, z] in her measure.  wrap
// joins the last column to the first.  weights(i, j, p) says what moves it and
// sway(i, j, p) how loosely it hangs, from 0 to 1.
export function surface(nu, nv, at, { wrap = true, weights = null, sway = null, uv = null, flip = null } = {}) {
  const n = nu * nv, P = new Float32Array(n * 3), N = new Float32Array(n * 3), T = new Float32Array(n * 2);
  const SI = weights && new Uint16Array(n * 4), SW = weights && new Float32Array(n * 4), S = new Float32Array(n);
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const k = j * nu + i, p = at(i, j), k3 = k * 3, k2 = k * 2;
    P[k3] = p[0];
    P[k3 + 1] = SOLE - p[1];
    P[k3 + 2] = p[2];
    if (uv) T.set(uv(i, j, p), k2);
    else {
      T[k2] = i / (nu - 1);
      T[k2 + 1] = j / (nv - 1);
    }
    if (weights) {
      const w = weights(i, j, p);
      for (let c = 0; c < 4; c++) {
        SI[k * 4 + c] = w[c * 2] || 0;
        SW[k * 4 + c] = w[c * 2 + 1] || 0;
      }
    }
    if (sway) S[k] = sway(i, j, p);
  }
  // normals by looking at the neighbours, so that a seam does not show
  const last = nu - 1;
  let sum = 0;
  const mid = [0, 0, 0];
  for (let j = 0; j < nv; j++) {
    mid.fill(0);
    for (let i = 0; i < nu; i++) for (let c = 0; c < 3; c++) mid[c] += P[(j * nu + i) * 3 + c] / nu;
    for (let i = 0; i < nu; i++) {
      const il = i > 0 ? i - 1 : wrap ? last - 1 : 0, ir = i < last ? i + 1 : wrap ? 1 : last;
      let nx = 0, ny = 0, nz = 0;
      for (let go = 0; go < 3; go++) { // (at a point, the row beside it will know)
        const jj = go === 0 ? j : go === 1 ? Math.min(nv - 1, j + 1) : Math.max(0, j - 1);
        const a = (jj * nu + il) * 3, b = (jj * nu + ir) * 3, c = (Math.max(0, jj - 1) * nu + i) * 3, d = (Math.min(nv - 1, jj + 1) * nu + i) * 3;
        const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[d] - P[c], vy = P[d + 1] - P[c + 1], vz = P[d + 2] - P[c + 2];
        nx = vy * uz - vz * uy;
        ny = vz * ux - vx * uz;
        nz = vx * uy - vy * ux;
        if (nx * nx + ny * ny + nz * nz > 1e-8) break;
      }
      const l = Math.hypot(nx, ny, nz) || 1, k = (j * nu + i) * 3;
      N[k] = nx / l;
      N[k + 1] = ny / l;
      N[k + 2] = nz / l;
      sum += (nx * (P[k] - mid[0]) + ny * (P[k + 1] - mid[1]) + nz * (P[k + 2] - mid[2])) / l;
    }
  }
  const inside = flip ?? sum < 0, idx = new (n > 65535 ? Uint32Array : Uint16Array)((nu - 1) * (nv - 1) * 6);
  let o = 0;
  if (inside) for (let i = 0; i < N.length; i++) N[i] = -N[i];
  for (let j = 0; j < nv - 1; j++) for (let i = 0; i < nu - 1; i++) {
    const a = j * nu + i, b = a + 1, c = a + nu, d = c + 1;
    idx[o++] = a;
    idx[o++] = inside ? b : c;
    idx[o++] = inside ? c : b;
    idx[o++] = b;
    idx[o++] = inside ? d : c;
    idx[o++] = inside ? c : d;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(P, 3));
  g.setAttribute("normal", new THREE.BufferAttribute(N, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(T, 2));
  g.setAttribute("aSway", new THREE.BufferAttribute(S, 1));
  if (weights) {
    g.setAttribute("skinIndex", new THREE.BufferAttribute(SI, 4));
    g.setAttribute("skinWeight", new THREE.BufferAttribute(SW, 4));
  }
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
}

// A tube along a path of [x, y, z], w(v) wide and h(v) thick; across(v, p) says
// which way the width goes.  v runs from 0 to 1.
export function sweep(path, w, h = w, { segs = 10, steps = 14, across = null, weights = null, sway = null, round = 1 } = {}) {
  const pts = path.map((p) => new THREE.Vector3(...p)), line = pts.length > 2 ? new THREE.CatmullRomCurve3(pts, false, "centripetal") : new THREE.LineCurve3(pts[0], pts[1]);
  const rows = [], nv = steps + 1, wf = typeof w === "function" ? w : () => w, hf = typeof h === "function" ? h : () => h;
  let was = null;
  for (let j = 0; j < nv; j++) {
    // (close together at the ends, where it is rounded off)
    const e = j / steps, v = round ? 0.5 - 0.5 * Math.cos(Math.PI * e) : e, p = line.getPoint(v), t = line.getTangent(v);
    let x = across ? new THREE.Vector3(...across(v, p)) : was ? was.clone() : Math.abs(t.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    x.addScaledVector(t, -x.dot(t)).normalize();
    was = x;
    const y = new THREE.Vector3().crossVectors(t, x), end = round ? Math.sqrt(Math.max(0, 1 - Math.max(0, 1 - Math.min(v, 1 - v) * (4 + 6 * round)) ** 2)) : 1;
    rows.push([p, x, y, wf(v) * end, hf(v) * end, v]);
  }
  return surface(segs + 1, nv, (i, j) => {
    const a = (i / segs) * TAU, [p, x, y, rw, rh] = rows[j], c = Math.cos(a) * rw, s = Math.sin(a) * rh;
    return [p.x + x.x * c + y.x * s, p.y + x.y * c + y.y * s, p.z + x.z * c + y.z * s];
  }, { weights: weights && ((i, j) => weights(rows[j][0].y, rows[j][5], rows[j][0])), sway: sway && ((i, j) => sway(rows[j][5], rows[j][0])) });
}

// A ball, or an egg: round [x, y, z], r = radius or [rx, ry, rz].
export function ball([x, y, z], r, { weights = null, segs = 16, steps = 10 } = {}) {
  const [a, b, c] = Array.isArray(r) ? r : [r, r, r];
  return surface(segs + 1, steps + 1, (i, j) => {
    const t = (i / segs) * TAU, p = (j / steps) * Math.PI, s = Math.sin(p);
    return [x + a * s * Math.sin(t), y - b * Math.cos(p), z + c * s * Math.cos(t)];
  }, { weights: weights && (() => weights(y)), flip: false });
}

// A solid laid along her foot, from heel to toe: rows of [z, half its width,
// top, bottom], cx from the middle.  square makes the corners sharper.
export function loft(side, cx, rows, square = 2.4, bone = "foot") {
  const n = 29, turn = 0.1, co = Math.cos(turn), si = Math.sin(turn), pw = (v) => Math.sign(v) * Math.abs(v) ** (2 / square);
  const all = [[...rows[0]], ...rows, [...rows.at(-1)]];
  for (const e of [all[0], all.at(-1)]) { // closed at both ends
    e[1] = 0.001;
    e[2] = e[3] = (e[2] + e[3]) / 2;
  }
  const name = bone + sideName(side), ankle = legWeights(side);
  return surface(n, all.length, (i, j) => {
    const [z, w, y0, y1] = all[j], t = (i / (n - 1)) * TAU, x = w * pw(Math.sin(t));
    return [side * (cx + x * co + z * si), (y0 + y1) / 2 - ((y1 - y0) / 2) * pw(Math.cos(t)), z * co - x * si];
  }, { weights: (i, j, p) => (bone === "foot" && p[1] < 187 ? ankle(Math.max(p[1], 183)) : only(name)()) });
}

export function merge(list) {
  const g = new THREE.BufferGeometry(), many = (of) => list.reduce((s, x) => s + of(x), 0), idx = new (many((x) => x.attributes.position.count) > 65535 ? Uint32Array : Uint16Array)(many((x) => x.index.count));
  const names = Object.keys(list[0].attributes).filter((k) => list.every((x) => x.attributes[k]));
  let base = 0, o = 0;
  for (const x of list) {
    for (const i of x.index.array) idx[o++] = i + base;
    base += x.attributes.position.count;
  }
  for (const k of names) {
    const { itemSize, array } = list[0].attributes[k], out = new array.constructor(base * itemSize);
    let at = 0;
    for (const x of list) {
      out.set(x.attributes[k].array, at);
      at += x.attributes[k].array.length;
    }
    g.setAttribute(k, new THREE.BufferAttribute(out, itemSize));
  }
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  for (const x of list) x.dispose();
  return g;
}

// --------------------------------------------------------------------------
// Cloth
// --------------------------------------------------------------------------
// Loose things lag behind when she turns, and fly out when she twirls.
export const flow = { uLag: { value: 0 }, uFlare: { value: 0 }, uTime: { value: 0 }, uWind: { value: 0 },
  uFloor: { value: -1e4 }, uCalf: { value: new THREE.Vector2() } }; // the floor, when she is low enough for her skirts to lie on it, and how high her calves and her heels are over it
function loosen(material) {
  material.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, flow);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aSway; uniform float uLag, uFlare, uTime, uWind, uFloor; uniform vec2 uCalf;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        if (aSway > 0.0) {
          float k = aSway * aSway, a = uLag * k, f = 1.0 + uFlare * k * 0.75;
          transformed.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * transformed.xz * f;
          transformed.y += uFlare * k * 13.0;
          float n = sin(uTime * 2.1 + position.y * 0.05 + position.x * 0.09) + 0.5 * sin(uTime * 3.7 + position.z * 0.13);
          transformed.xz += vec2(uWind * k * (3.0 + n * 1.6), n * uWind * k * 1.3);
        }`)
      .replace("#include <skinning_vertex>", `#include <skinning_vertex>
        #ifdef USE_SKINNING
        { // cloth that is too long lies about her in folds, and over her calves
          float g = uFloor + 0.15;
          if (aSway > 0.0) g += mix(uCalf.x, uCalf.y, 1.0 - smoothstep(-34.0, -24.0, transformed.z)) * (1.0 - smoothstep(9.0, 19.0, abs(transformed.x))) * smoothstep(-70.0, -52.0, transformed.z) * (1.0 - smoothstep(-4.0, 10.0, transformed.z));
          float d = g - transformed.y;
          if (d > 0.0) {
            vec2 way = transformed.xz + vec2(0.0, 6.0);
            float far = max(length(way), 0.01), turn = atan(way.x, way.y);
            if (aSway > 0.0) transformed.xz += (way / far) * d * 0.55;
            transformed.y = g + (aSway > 0.0 ? min(d, 8.0) * 0.12 * (1.0 + sin(turn * 11.0 + d * 0.12)) : 0.0);
            ${s.vertexShader.includes("#include <normal_vertex>") ? "vNormal = normalize(mix(vNormal, normalize(normalMatrix * vec3(0.25 * cos(turn * 11.0 + d * 0.12), 1.0, 0.0)), aSway > 0.0 ? min(1.0, d / 5.0) : 0.0));" : ""}
          }
        }
        #endif`);
  };
  material.customProgramCacheKey = () => "loose";
  return material;
}

// Small repeating height maps, so that wool looks like wool.
const weaves = new Map();
function weave(kind) {
  if (weaves.has(kind)) return weaves.get(kind);
  const n = 64, data = new Uint8Array(n * n * 4), w = TAU / n;
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let v = 0;
    if (kind === "cotton") v = 0.5 + 0.25 * Math.sin(x * w * 16) * Math.sin(y * w * 16) + 0.15 * rnd();
    else if (kind === "denim") v = 0.5 + 0.3 * Math.sin((x + y) * w * 8) + 0.25 * (rnd() - 0.5);
    else if (kind === "knit") {
      const u = ((x % 16) / 16) * 2 - 1, r = (((y + Math.abs(u) * 7) % 8) / 8) * 2 - 1;
      v = Math.max(0, 1 - Math.abs(Math.abs(u) - 0.5) * 1.7) * (0.55 + 0.45 * Math.sqrt(1 - r * r));
    } else if (kind === "leather") v = 0.6 + 0.2 * Math.sin(x * w * 5 + 2 * Math.sin(y * w * 4)) * Math.sin(y * w * 6 + 2 * Math.sin(x * w * 3)) + 0.2 * rnd();
    else v = rnd() * 0.6 + 0.4 * rnd(); // fur
    data.fill(clamp(v, 0, 1) * 255, (y * n + x) * 4, (y * n + x) * 4 + 4);
  }
  const t = new THREE.DataTexture(data, n, n);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  weaves.set(kind, t);
  return t;
}
// What things are made of: [roughness, height map, how deep, its size, more]
const STUFF = {
  cotton: [0.86, "cotton", 0.35, 14], denim: [0.9, "denim", 0.9, 12], knit: [0.95, "knit", 2.4, 10], wool: [0.98, "fur", 1.6, 20], fur: [1, "fur", 5, 9],
  satin: [0.5, null, 0, 1, { sheen: 0.5, sheenRoughness: 0.4 }], velvet: [1, null, 0, 1, { sheen: 0.35, sheenRoughness: 0.6 }], leather: [0.42, "leather", 0.7, 16],
  patent: [0.16, null, 0, 1, { clearcoat: 1, clearcoatRoughness: 0.08 }], rubber: [0.3, null, 0, 1], plastic: [0.35, null, 0, 1], straw: [0.8, "cotton", 2, 26],
  metal: [0.28, null, 0, 1, { metalness: 0.95 }], pearl: [0.22, null, 0, 1, { clearcoat: 0.8, sheen: 0.4 }], glass: [0.05, null, 0, 1, { clearcoat: 1 }],
  hose: [0.62, null, 0, 1], skin: [0.62, null, 0, 1, { sheen: 0.25, sheenRoughness: 0.6 }], glow: [0.5, null, 0, 1],
};
export function material(stuff = "cotton", { color = 0xffffff, map = null, holes = false, repeat = null, opacity = 1, glow = 0 } = {}) {
  const [roughness, height, deep, size, more] = STUFF[stuff], fancy = more && !("metalness" in more && Object.keys(more).length === 1);
  const m = new (fancy ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({ roughness, metalness: 0, ...more, side: THREE.DoubleSide, map });
  m.color.set(color);
  if (more?.sheen) m.sheenColor = new THREE.Color(stuff === "skin" ? 0xffb0a0 : 0xffffff);
  if (height) {
    m.bumpMap = weave(height);
    if (repeat) {
      m.bumpMap = m.bumpMap.clone(); // (they share the picture, not the size)
      m.bumpMap.repeat.set(Math.max(1, Math.round((repeat[0] * size) / 64)), Math.max(1, (repeat[1] * size) / 64));
    }
    m.bumpScale = deep;
  }
  if (holes) {
    m.alphaTest = 0.5;
    m.alphaToCoverage = true;
  }
  if (opacity < 1) Object.assign(m, { transparent: true, opacity, depthWrite: false });
  if (glow) m.emissive = new THREE.Color(color).multiplyScalar(glow);
  return loosen(m);
}

// Pictures that took a while to paint are kept on a shelf while she has them on,
// and for a while after, so that changing her earrings doesn't paint her coat
// again.  Each has a key that says everything about it.
const shelf = new Map(), ROOM = 32e6; // how much that is not in use may stay, in bytes
// The thing with that key, or a new one.  make() gives {textures, bytes, ...}; the
// user is a list that says what to give back.
export function onShelf(user, key, make) {
  let it = shelf.get(key);
  if (!it) shelf.set(key, (it = { ...make(), key, users: 0 }));
  it.users++;
  user.push(it);
  return it;
}
export function giveBack(user) {
  for (const it of user.splice(0)) if (!--it.users) { // (to the end: the last to go)
    shelf.delete(it.key);
    shelf.set(it.key, it);
  }
  clearShelf(ROOM);
}
export function clearShelf(room = 0) {
  const idle = [...shelf.values()].filter((it) => !it.users);
  let all = idle.reduce((s, it) => s + it.bytes, 0);
  for (const it of idle) {
    if (all <= room) break;
    all -= it.bytes;
    shelf.delete(it.key);
    for (const t of it.textures) t.dispose();
  }
}
// A number for what is in an array of floats.
function sum32({ buffer, byteOffset, length }) {
  const w = new Uint32Array(buffer, byteOffset, length);
  let a = 0x811c9dc5, b = 0x1234567;
  for (let i = 0; i < length; i++) {
    a = Math.imul(a ^ w[i], 16777619);
    a ^= a >>> 15;
    b = (Math.imul(b, 31) + w[i]) | 0;
  }
  return `${a >>> 0}.${b >>> 0}`;
}

// A texture painted point by point: paint(x, y, z, s, t) gives the colour of
// the cloth there, or CLEAR.  s is how far round her it is from the middle of
// the front, and t the same as an angle.
function bake(geo, nu, nv, paint, ground, sharp = 7) {
  const P = geo.attributes.position.array;
  let round = 0, long = 0;
  for (let j = 0; j < nv; j++) {
    let r = 0;
    for (let i = 1; i < nu; i++) {
      const a = (j * nu + i) * 3;
      r += Math.hypot(P[a] - P[a - 3], P[a + 1] - P[a - 2], P[a + 2] - P[a - 1]);
    }
    round = Math.max(round, r);
    if (j) long += Math.abs(P[(j * nu) * 3 + 1] - P[((j - 1) * nu) * 3 + 1]) + 0.01;
  }
  const even = paint.flat >= 0; // (all one colour: a few dots will do)
  const W = even ? 4 : clamp(2 ** Math.round(Math.log2(round * sharp)), 128, 2048), H = even ? 4 : clamp(Math.round(long * sharp), 32, 2048), px = new Uint32Array(W * H);
  const size = paint.size || 1, scale = (Math.max(1, Math.round((round * 0.86) / size)) * size) / TAU; // (a whole number of repeats: no seam)
  let holes = false;
  const solid = 0xff000000;
  const abgr = (c) => ((c & 255) << 16) | (c & 0xff00) | ((c >> 16) & 255);
  let near = abgr(ground);
  if (even) px.fill(abgr(paint.flat) | solid);
  else {
    const I = new Uint16Array(W), F = new Float64Array(W), row = new Float64Array(nu * 3); // which column each dot is in, and how far over; a line of points at its height
    for (let x = 0; x < W; x++) {
      const fi = ((x + 0.5) / W) * (nu - 1);
      I[x] = Math.min(nu - 2, Math.floor(fi));
      F[x] = fi - I[x];
    }
    for (let y = 0, at = 0; y < H; y++) {
      const fj = ((y + 0.5) / H) * (nv - 1), j = Math.min(nv - 2, Math.floor(fj)), q = fj - j;
      for (let i = 0, a = j * nu * 3, c = a + nu * 3; i < nu * 3; i++) row[i] = P[a + i] * (1 - q) + P[c + i] * q;
      for (let x = 0; x < W; x++, at++) {
        const p = F[x], o = 1 - p, a = I[x] * 3, t = ((x + 0.5) / W - 0.5) * TAU;
        const got = paint(row[a] * o + row[a + 3] * p, SOLE - (row[a + 1] * o + row[a + 4] * p), row[a + 2] * o + row[a + 5] * p, t * scale, t);
        if (got < 0) {
          holes = true;
          px[at] = near;
        } else px[at] = (near = abgr(got)) | solid;
      }
    }
  }
  const tex = new THREE.DataTexture(new Uint8Array(px.buffer), W, H);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return { tex, holes, round, long, textures: [tex], bytes: px.byteLength };
}

// Cloth of one colour.
export const plain = (c) => Object.assign(() => c, { flat: c });

const BINS = 240;
// The cutting table.  One garment after another is made on it, from the skin
// out, and each makes room for what is already there.
export class Cut {
  // low: whether she is "Crouching" or "Kneeling", which skirts are cut for.
  constructor(fig, rig, { drop = 0, low = null } = {}) {
    Object.assign(this, { fig, rig, drop, low });
    this.group = new THREE.Group();
    this.room = new Map(); // height -> how far out the clothes come, all round
    this.armRoom = [];
    this.legRoom = [];
    this.print = null;
    this.piece = null;
    this.shelf = []; // what it has from there
    this.about = JSON.stringify([fig.size, low]);
    this.held = []; // things that hang from a hand, whichever way it is turned
  }
  // Begin a piece: its name and its two colours, and any pattern put on it.
  // about says what else its looks depend on.
  start(piece, c1, c2, print = null, about = "") {
    Object.assign(this, { piece, c1, c2, print, count: 0 });
    this.key = JSON.stringify([piece, c1, c2, about, this.about]);
  }
  // The main cloth: the pattern she chose, or the one it came with, or plain.
  main(own = null) {
    const c = this.c1, f = this.print || own;
    if (!f) return plain(c);
    return f;
  }
  #add(mesh) {
    mesh.userData.piece = this.piece;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    this.group.add(mesh);
    return mesh;
  }
  skin(geo, mat, shadow = true) {
    if (this.low) this.#knees(geo);
    const m = new THREE.SkinnedMesh(geo, mat);
    m.bind(this.rig.skeleton, new THREE.Matrix4());
    if (mat.alphaTest || geo.attributes.aSway) m.customDepthMaterial = loosen(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: mat.map, alphaTest: mat.alphaTest }));
    this.#add(m);
    m.castShadow = shadow;
    return m;
  }
  // A knee that is bent double needs a joint between her thigh and her shin, or
  // it would go flat; and the tops of her thighs stay with her seat.
  #knees(geo) {
    const I = geo.attributes.skinIndex?.array, W = geo.attributes.skinWeight?.array, P = geo.attributes.position.array;
    if (I) for (let i = 0; i < I.length; i += 4) for (const n of ["L", "R"]) {
      if (I[i] !== B["leg" + n] || I[i + 1] !== B["shin" + n] || W[i + 2]) continue;
      const h = W[i + 1];
      I[i + 2] = B["knee" + n];
      W.set([(1 - h) ** 2, h * h, 2 * h * (1 - h)], i);
      const top = this.low === "Crouching" ? 1 - smooth(98, 112, SOLE - P[(i / 4) * 3 + 1]) : 0;
      if (!top) continue;
      I[i + 3] = B.hips;
      W[i] -= top;
      W[i + 3] = top;
    }
  }
  // What moves a skirt at [x, y, z].  It goes with her hips; but when she is low
  // the front lies along her thighs, and the back hangs from her seat.
  skirtWeights = (x, y, z) => {
    const w = torsoWeights(y);
    if (!this.low || y < 88) return w;
    const on = smooth(88, 106, y) * smooth(-0.55, 0.35, z / (Math.hypot(x, z) || 1)), h = this.low === "Crouching" ? smooth(136, 150, y) : 0, n = sideName(x); // (her legs move as one)
    return [B.hips, 1 - on, B["leg" + n], on * (1 - h) ** 2, B["knee" + n], on * 2 * h * (1 - h), B["shin" + n], on * h * h];
  };
  // Something stiff that goes where a joint goes.
  fix(geo, mat, bone) {
    const m = this.#add(new THREE.Mesh(geo, mat)), at = this.rig.at[bone];
    geo.translate(-at.x, -at.y, -at.z);
    this.rig.by[bone].add(m);
    (this.fixed ??= []).push(m);
    return m;
  }
  // Something she holds: it is made with her hand at [0, 0, 0], and stays upright.
  hold(geo, mat, side = 1) {
    geo.translate(0, -SOLE, 0);
    const m = this.#add(new THREE.Mesh(geo, mat));
    this.held.push([m, side]);
    return m;
  }
  // How far below her hand the things it holds come.
  bottom(side) {
    return Math.min(0, ...this.held.filter(([, s]) => s === side).map(([m]) => (m.geometry.computeBoundingBox(), m.geometry.boundingBox.min.y)));
  }
  // The material for something stiff with a picture or a pattern on it.
  baked(geo, nu, nv, paint, stuff) {
    const { tex, holes, round, long } = bake(geo, nu, nv, paint, this.c1, 10);
    return material(stuff, { map: tex, holes, repeat: [round, long] });
  }
  dress(geo, nu, nv, paint, stuff, more = {}) {
    const key = [this.key, this.count++, nu, nv, more.sharp, paint.flat, sum32(geo.attributes.position.array)].join("|");
    const { tex, holes, round, long } = onShelf(this.shelf, key, () => bake(geo, nu, nv, paint, this.c1, more.sharp));
    return this.skin(geo, material(stuff, { map: tex, holes, repeat: [round, long], ...more.look }));
  }

  // How far out it is at height y, all together: [side, front, back].
  extent(y) {
    const [a, f, b] = this.fig.lower(Math.min(y, 188)), r = this.room.get(Math.round(y));
    const bare = [a, f + this.fig.bump(y) * 0.9, b];
    return r ? [Math.max(bare[0], r[BINS / 4], r[(3 * BINS) / 4]), Math.max(bare[1], r[BINS / 2]), Math.max(bare[2], r[0])] : bare;
  }

  // Where the front of her clothes is, at x across and y down.
  front(x, y) {
    const r = this.room.get(Math.round(y)), [a, f] = this.fig.lower(Math.min(y, 188)), bare = f * Math.sqrt(Math.max(0, 1 - (x / a) ** 2)) + this.fig.bump(y) * this.fig.across(x, 0);
    let best = -99, near = 9;
    if (r) for (let i = BINS / 4; i <= (3 * BINS) / 4; i++) {
      const t = (i / BINS - 0.5) * TAU, d = Math.abs(r[i] * Math.sin(t) - x);
      if (d < near) [near, best] = [d, r[i] * Math.cos(t)];
    }
    return Math.max(bare, best);
  }

  // Cloth round her body from y0 to y1.  It starts `ease` clear of her and goes
  // straight down: where she narrows it comes in by `cling` a row, and below the
  // belt it goes out by `flare` a row.  Each may be a number or go by height.
  hang({ y0, y1, paint, ease = 0.7, cling = 0.5, flare = 0, belt = WAIST, cut = null, fold = null, depth = 0.9, stuff = "cotton", gap = 0.45, sway = null, close = false,
    roll = true, count = null, room = true, over = null, look, sharp, train = null }) {
    const fig = this.fig, n = (count || (fold ? 192 : 72)) + 1, num = (f) => (typeof f === "function" ? f : () => f), [e, cl, fl] = [ease, cling, flare].map(num);
    const ys = [], tuck = this.tucked && y1 > 80;
    if (tuck) y1 = 79;
    if (!close && y1 > CROTCH) this.hem = Math.max(this.hem || 0, y1); // (a skirt goes with her hips, not her legs)
    for (let y = y0; y < y1 - 0.2; y++) ys.push(y);
    ys.push(y1);
    const rows = [];
    let was = null, col = null;
    const thigh = [];
    for (const y of ys) {
      const body = fig.lower(Math.min(y, 188)), go = y > belt ? fl(y) : tuck && y > 71 ? -1.6 : -cl(y), bump = fig.bump(y);
      let want = body.map((v) => v + (tuck ? lerp(e(y), 0.12, smooth(70, 77, y)) : e(y)));
      if (over) want = want.map((v, i) => Math.max(v, over(y)[i]));
      if (was) {
        const d = go > 0 ? depth : 1;
        want = [Math.max(want[0], was[0] + go), Math.max(want[1], was[1] + go * d), Math.max(want[2], was[2] + go * d)];
      }
      was = want;
      const line = [], under = this.room.get(Math.round(y)), next = [];
      for (let i = 0; i < n; i++) {
        const t = (i / (n - 1) - 0.5) * TAU, s = Math.sin(t), c = Math.cos(t);
        let x = want[0] * s, z = c > 0 ? want[1] * c : want[2] * c;
        if (c > 0) {
          z += bump * fig.across(x, 1) * Math.min(1, c * 4);
          if (col && col[i] !== null) z = Math.max(z, col[i] - (tuck && y > 71 ? 1.2 : cl(y) + Math.max(0, y - belt) * 0.03));
          next[i] = z;
        } else next[i] = null;
        if (train) z -= train(y) * Math.max(0, -c) ** 1.5;
        if (fold) {
          const k = fold(t, y) * (tuck ? 1 - smooth(66, 74, y) : 1), l = Math.hypot(x, z) || 1;
          x += (x / l) * k;
          z += (z / l) * k;
          const m = Math.hypot(x, z) || 1, least = 1 / Math.hypot(x / m / body[0], z / m / body[z > 0 ? 1 : 2]) + 0.4 + (c > 0 ? bump * fig.across(x, 1) * c : 0); // (folds don't go into her)
          if (y > 74 && m < least) {
            x *= least / m;
            z *= least / m;
          }
        }
        if (y > 88 && y < 187 && !close) { // round each of her thighs
          const l = Math.hypot(x, z) || 1, u = Math.abs(x) / l, v = z / l, [lx, la, lf, back] = fig.leg(Math.max(y, 97)), lb = back + fig.rear(y) - fig.rear(Math.max(y, 97)), g = 0.7 + (this.legRoom[Math.round(y)] ? this.legRoom[Math.round(y)] + 0.35 : 0), p = la + g, q = (v > 0 ? lf : lb) + g;
          const A = (u / p) ** 2 + (v / q) ** 2, H = (u * lx) / (p * p), C = (lx / p) ** 2 - 1, D = H * H - A * C, r = D > 0 ? ((H + Math.sqrt(D)) / A) * lerp(0.84, 1, smooth(84, 106, y)) : 0, m = Math.max(r, (thigh[i] || 0) - 0.3);
          if (l < m) {
            x *= m / l;
            z *= m / l;
          }
          thigh[i] = Math.max(l, m);
        }
        if (under) {
          const a = ((Math.atan2(x, z) / TAU + 0.5) * BINS + BINS) % BINS, b = Math.floor(a), r = lerp(under[b], under[(b + 1) % BINS], a - b) + gap, l = Math.hypot(x, z) || 1;
          if (l < r) {
            x *= r / l;
            z *= r / l;
          }
        }
        line.push([x, y, z]);
      }
      line[n - 1] = [...line[0]];
      col = next;
      rows.push(line);
    }
    if (room) rows.forEach((line) => (tuck && line[0][1] > 76 ? 0 : this.#fill(line)));
    // Round off the bottom, or turn the hem up inside, so that it isn't paper.
    const tail = [];
    if (close) for (let i = 1; i <= 5; i++) tail.push(rows.at(-1).map(([x, y, z]) => [x * Math.cos((i / 5) * 1.5), y + 3.4 * Math.sin((i / 5) * 1.57), z * Math.cos((i / 5) * 1.5)]));
    else if (roll) for (const [inn, up] of [[0.35, -0.25], [0.8, 0.1], [0.95, 1.6]]) tail.push(rows.at(-1).map(([x, y, z]) => {
      const l = Math.hypot(x, z) || 1;
      return [x * (1 - inn / l), y - up, z * (1 - inn / l)];
    }));
    const all = [...rows, ...tail], loose = sway ?? (y1 > CROTCH + 4 && !close ? (y) => clamp((y - belt - 8) / Math.max(30, y1 - belt - 8), 0, 1) : null);
    if (this.low && !close) for (const line of all) for (const p of line) this.drape(p);
    const geo = surface(n, all.length, (i, j) => all[j][i], { weights: (i, j) => (close ? torsoWeights(all[j][i][1]) : this.skirtWeights(...all[j][i])), sway: loose && ((i, j) => loose(all[j][i][1])), flip: false });
    const sewn = cut ? (x, y, z, s, t) => (cut(x, y, z, t) ? CLEAR : paint(x, y, z, s, t)) : paint.flat === undefined ? (x, y, z, s, t) => paint(x, y, z, s, t) : plain(paint.flat);
    sewn.size = paint.size;
    return this.dress(geo, n, all.length, sewn, stuff, { look, sharp });
  }
  // When she crouches, cloth along her thighs lies on them, and what is left over
  // hangs at their sides.  Moves the point p, and gives it back.
  drape(p) {
    const [x, y, z] = p, on = smooth(92, 112, y);
    if (!on || this.low !== "Crouching") return p;
    const room = 1.2 + (this.legRoom[Math.round(y)] || 0), [a, f] = this.fig.lower(Math.min(y, 188)), wide = Math.max(0, Math.abs(x) - a - room), high = Math.max(0, z - f - room);
    if (z < 0) p[2] = z - Math.min(0, z + this.fig.lower(100)[2] + room + 1.5) * 0.6 + 0.37 * Math.min(32, Math.max(0, y - 100)) * smooth(0, 0.6, -z / Math.hypot(x, z)); // (straight down behind her)
    p[0] -= Math.sign(x) * wide * 0.65 * on;
    // Between the front and the back it ends up beside the widest part of her.
    const part = smooth(-0.75, 0.35, z / (Math.hypot(x, z) || 1)), most = this.fig.lower(100)[0] + 2.8 + Math.max(0, ...this.legRoom.slice(97, 125).filter(Boolean));
    p[0] += Math.sign(x) * Math.max(0, most - Math.abs(p[0])) * Math.min(1, 6 * part * (1 - part)) * on;
    p[2] -= (high * 0.8 + wide * 0.7 * smooth(0, 0.3, z / (Math.hypot(x, z) || 1))) * on;
    return p;
  }
  #fill(line) {
    const y = Math.round(line[0][1]), out = this.room.get(y) || new Float32Array(BINS);
    const at = line.map(([x, , z]) => [(Math.atan2(x, z) / TAU + 0.5) * BINS, Math.hypot(x, z)]);
    at[at.length - 1][0] = BINS;
    at[0][0] = 0;
    for (let i = 1; i < at.length; i++) {
      const [a, r] = at[i - 1], [b, q] = at[i];
      for (let k = Math.ceil(Math.min(a, b)); k <= Math.max(a, b); k++) {
        const v = b === a ? Math.max(r, q) : lerp(r, q, (k - a) / (b - a));
        out[k % BINS] = Math.max(out[k % BINS], v);
      }
    }
    this.room.set(y, out);
  }

  // Sleeves, from y0 to y1 down her arms (measured as if they hung).  puff
  // gathers them at both ends; wide(y) lets them out.
  sleeves({ y0 = 40.2, y1, paint, ease = 0.7, cling = 0.3, puff = 0, wide = null, sides = [1, -1], stuff = "cotton", fold = null, cut = null, look, room = true, tight = false }) {
    const ys = [], n = (fold ? 72 : 32) + 1;
    for (let y = y0; y < y1 - 0.2; y += y < 46 ? 0.7 : 1) ys.push(y);
    ys.push(y1);
    let was = 0;
    const slack = [], prof = ys.map((y) => {
      const [, , w0] = this.fig.arm(y);
      let w = w0 + ease * smooth(40, 42.6, y) + (wide ? wide(y) : 0);
      if (puff) w += puff * Math.sin(Math.PI * clamp((y - y0 + 2) / (y1 - y0 + 2.5), 0, 1)) ** 0.7 * smooth(40, 42.2, y);
      else w = Math.max(w, was - cling);
      const under = this.armRoom[Math.round(y)];
      if (under && !tight) w = Math.max(w, w0 + (under + 0.4) * smooth(40, 42.6, y));
      was = w;
      slack.push([Math.round(y), w - w0]);
      return w;
    });
    if (room) for (const [y, w] of slack) this.armRoom[y] = Math.max(this.armRoom[y] || 0, w);
    const end = prof.length - 1, rows = [...ys.map((y, j) => [y, prof[j]]), [y1 + 0.25, prof[end] - 0.35], [y1 - 0.1, prof[end] - 0.7], [y1 - 1.6, prof[end] - 0.8]];
    return sides.map((side) => {
      const weigh = armWeights(side), geo = surface(n, rows.length, (i, j) => {
        const t = (i / (n - 1) - 0.5) * TAU, [y, w0] = rows[j], [x, z, bare] = this.fig.arm(y), w = w0 + (fold ? fold(t, y) : 0);
        return [side * (x + (w0 - bare) * 0.25) + w * Math.sin(t), y, z + w * 1.04 * Math.cos(t)];
      }, { weights: (i, j) => weigh(rows[j][0]), flip: false });
      const p = !cut && paint.flat !== undefined ? plain(paint.flat) : (x, y, z, s, t) => (cut && cut(x, y, z, t * side) ? CLEAR : paint(x, y, z, s, t, side));
      p.size = paint.size;
      return this.dress(geo, n, rows.length, p, stuff, { look });
    });
  }

  // A tube on each leg: stockings, trouser legs, boots.
  legs({ y0 = 97, y1, paint, ease = 0.4, cling = 9, wide = null, sides = [1, -1], stuff = "cotton", fold = null, cut = null, look, room = true, roll = true }) {
    const ys = [], n = (fold ? 72 : 48) + 1;
    for (let y = y0; y < y1 - 0.2; y += 1.25) ys.push(y);
    ys.push(y1);
    let was = null;
    const prof = ys.map((y) => {
      const [cx, a, f, b] = this.fig.leg(y), e = Math.max(ease + (wide ? wide(y) : 0), (this.legRoom[Math.round(y)] ?? -1) + 0.3);
      let w = [a + e, f + e, b + e];
      if (was && y > CROTCH) w = w.map((v, i) => Math.max(v, was[i] - cling));
      was = w;
      return [y, cx + (w[0] - a) * 0.35, ...w];
    });
    if (room) prof.forEach(([y, , a]) => [0, 1].forEach((k) => (this.legRoom[Math.floor(y) + k] = Math.max(this.legRoom[Math.floor(y) + k] || 0, a - this.fig.leg(y)[1]))));
    const e = prof.at(-1), rows = roll ? [...prof, ...[[0.25, 0.35], [-0.1, 0.7], [-1.8, 0.8]].map(([d, r]) => [e[0] + d, e[1], e[2] - r, e[3] - r, e[4] - r])] : prof;
    return sides.map((side) => {
      const weigh = legWeights(side), geo = surface(n, rows.length, (i, j) => {
        const t = (i / (n - 1) - 0.5) * TAU, [y, cx, a, f, b] = rows[j], c = Math.cos(t), k = fold ? fold(t, y) : 0;
        return this.fig.tuck([side * cx + (a + k) * Math.sin(t), y, (c > 0 ? f + k : b + k) * c], a - this.fig.leg(y)[1] + k + lerp(-0.5, 0.3, smooth(99, 106, y)));
      }, { weights: (i, j) => weigh(rows[j][0]), flip: false });
      const p = !cut && paint.flat !== undefined ? plain(paint.flat) : (x, y, z, s, t) => (cut && cut(x, y, z, t * side) ? CLEAR : paint(x, y, z, s, t * side, side));
      p.size = paint.size;
      return this.dress(geo, n, rows.length, p, stuff, { look });
    });
  }
  trousers({ y0, y1, paint, ease = 0.8, seat = null, cut = null, ...more }) {
    this.hang({ y0, y1: 105.4, paint: seat || paint, ease, cling: 1, close: true, cut, stuff: more.stuff });
    this.legs({ y0: 99, y1, paint, ease, cling: 0.3, ...more, wide: more.wide && ((y) => more.wide(y) * smooth(103, 124, y)) });
  }

  // --------------------------------------------------------- little things
  // A bow tied at a point: two loops, a knot, two tails.  dir turns it: 0
  // faces forward, PI is behind her.
  bow([x, y, z], size, c1, c2, { dir = 0, bone = "chest", stuff = "satin", tails = 1, tilt = 0 } = {}) {
    const c = Math.cos(dir), s = Math.sin(dir), ct = Math.cos(tilt), st = Math.sin(tilt);
    const p = (u, v, w) => {
      const a = u * ct - v * st, b = u * st + v * ct;
      return [x + a * c + w * s, y + b, z - a * s + w * c];
    };
    const list = [];
    for (const d of [-1, 1]) {
      list.push(sweep([p(0, 0, 0.1 * size), p(d * size * 0.55, -size * 0.12, 0.3 * size), p(d * size * 1.05, -size * 0.02, 0.12 * size)], (v) => size * lerp(0.16, 0.46, v ** 0.8), (v) => size * lerp(0.1, 0.2, Math.sin(v * 3)),
        { segs: 14, steps: 12, round: 0.25, across: () => p(-st, ct, 0).map((q, i) => q - [x, y, z][i]) }));
      if (tails) list.push(sweep([p(0, 0, 0), p(d * size * 0.3, size * 0.7 * tails, 0.12 * size), p(d * size * 0.55, size * 1.45 * tails, 0)], (v) => size * lerp(0.1, 0.24, v), size * 0.05,
        { segs: 8, steps: 10, round: 0, across: () => [c, 0.0, -s] }));
    }
    this.fix(merge(list), material(stuff, { color: c1 }), bone);
    this.fix(ball(p(0, 0, 0.16 * size), [size * 0.2, size * 0.22, size * 0.17]), material(stuff, { color: c2 }), bone);
  }
  // A string round her neck, hanging down to y in front: [x, y, z] points on her.
  string(low, wide = 7.6, off = 0.8, top = 37.5) {
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const t = (i / 24 - 0.5) * TAU, c = Math.cos(t);
      const y = c > 0 ? top + (low - top) * c ** 1.6 : top - 1.2 * -c, x = Math.sin(t) * wide * (c > 0 ? 1 - 0.25 * c * c : 1);
      pts.push([x, y, 0, c]);
    }
    return pts.map(([x, y, , c]) => {
      const [a, f, b] = this.extent(y), q = Math.sqrt(Math.max(0, 1 - (x / Math.max(a, Math.abs(x) + 0.1)) ** 2));
      return [x, y, c > 0.05 ? Math.max(this.front(x, y), f * q * 0.6) + off : -b * q - off];
    });
  }
  dispose() {
    for (const m of [...this.group.children, ...(this.fixed || [])]) {
      m.removeFromParent();
      m.geometry?.dispose();
      m.customDepthMaterial?.dispose();
      const mat = m.material;
      if (!mat) continue;
      if (!this.shelf.some((it) => it.textures.includes(mat.map))) mat.map?.dispose();
      if (mat.bumpMap && ![...weaves.values()].includes(mat.bumpMap)) mat.bumpMap.dispose();
      mat.dispose();
    }
    giveBack(this.shelf);
  }
}
