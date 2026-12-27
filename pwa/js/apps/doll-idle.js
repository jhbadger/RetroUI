// What the doll does with herself while nothing is asked of her: she shifts her
// weight to her other foot, looks about, looks down at what she has on, lifts a
// foot behind her.  These are small movements on top of whichever pose she is in.
import { SOLE, THREE, V, clamp, lerp, sideName, smooth } from "./doll-kit.js";
import { turnFrom } from "./doll-figure.js";

const { sin, cos, abs, max, min, sqrt, PI, random, exp } = Math, Vec = THREE.Vector3, Q = THREE.Quaternion;
const X = new Vec(1, 0, 0), Z = new Vec(0, 0, 1);
const SHIFT = 3.6, ROLL = 0.055; // how far her hips go over a foot, and how far they tip
const there = (v, edge = 0.3) => smooth(0, edge, v) * (1 - smooth(1 - edge, 1, v)); // there and back

// Each lasts `long` seconds and is as likely as `often`.  do(m, v, side) says
// what moves, v going from 0 to 1; a movement ends where it began.
const MOVES = {
  shift: { often: 5, long: 1.7, legs: true }, // (the one that lasts: see step)
  glance: { often: 2, long: 3.4, do: (m, v, s) => ((m.turn = 0.34 * s * there(v, 0.22)), (m.twist = 0.05 * s * there(v, 0.35))) },
  down: { often: 1.5, long: 3.6, do: (m, v, s) => ((m.nod = 0.3 * there(v, 0.25)), (m.turn = 0.16 * s * sin(v * PI * 2) * there(v)), (m.bend = 0.03 * there(v))) },
  tilt: { often: 1.5, long: 3, do: (m, v, s) => ((m.lean = 0.11 * s * there(v)), (m.turn = 0.06 * s * there(v))) },
  sigh: { often: 1, long: 3.2, do: (m, v) => ((m.bend = -0.045 * smooth(0, 0.4, v) * (1 - smooth(0.5, 1, v))), (m.nod = -0.03 * there(v, 0.4))) },
  heel: { often: 1.5, long: 2.6, legs: true, do: (m, v) => (m.heel = 0.6 * there(v, 0.3) * (0.85 + 0.15 * sin(v * PI * 5))) },
  toes: { often: 1, long: 2, legs: true, do: (m, v) => (m.toes = 0.24 * there(v, 0.35)) },
  wave: { often: 0, long: 2.4, do: (m, v) => (m.wave = 0.3 * there(v, 0.2) * (0.5 - 0.5 * cos(v * PI * 6))) },
};

export class Idle {
  constructor() {
    Object.assign(this, { on: 0, from: 0, to: 0, legs: 1, move: null, last: "", wait: 3, m: {} });
  }
  get busy() {
    return !!this.move;
  }
  begin(name, side = random() < 0.5 ? -1 : 1) {
    this.move = { name, side, t: 0 };
    this.last = name;
    if (name !== "shift") return;
    this.from = this.on;
    this.to = abs(this.on) < 0.1 ? side : random() < 0.75 ? -Math.sign(this.on) : 0;
  }
  // doll.twoFeet is false when one is in the air.  quiet: nothing new is to begin.
  step(dt, doll, quiet) {
    this.legs = lerp(this.legs, doll.twoFeet ? 1 : 0, 1 - exp(-dt * 6));
    this.m = {};
    const a = this.move;
    if (a) {
      const { long, do: go } = MOVES[a.name], v = min(1, (a.t += dt) / long);
      if (go) go(this.m, v, a.side);
      else this.on = lerp(this.from, this.to, smooth(0, 1, v));
      if (v < 1) return;
      this.move = null;
      this.wait = 2.5 + random() * 5;
    } else if (!quiet && (this.wait -= dt) < 0) {
      const can = Object.entries(MOVES).map(([n, o]) => [n, n === this.last && n !== "shift" ? 0 : n === "wave" ? (doll.waves ? 12 : 0) : (o.legs && !doll.twoFeet) || (n === "heel" && doll.k.hem > 138) ? 0 : o.often]);
      let n = random() * can.reduce((s, [, o]) => s + o, 0);
      this.begin(can.find(([, o]) => (n -= o) < 0)?.[0] || "tilt");
    }
  }

  // How much she can do in what she has on, as [over, tip]: a narrow skirt
  // goes with her hips, and her legs have to stay inside it.
  static room(k) {
    if (!k.hem) return [SHIFT, ROLL];
    const spots = []; // round the outside of a thigh, from the front: [y, x, z, how much cloth is before it]
    for (let y = 106; y < min(k.hem, 180); y += 3) {
      const [lx, la, lf] = k.fig.leg(y), more = k.legRoom[y] || 0, [wide] = k.extent(y);
      for (const q of [-0.6, -0.2, 0.2, 0.6, 0.85, 1]) {
        const x = lx + q * (la + more), z = (lf + more) * sqrt(1 - q * q);
        spots.push([y, x, z, min(0.25, k.front(x, y) - z), max(wide, x)]);
      }
    }
    const fits = (over, tip) => {
      const knee = sqrt(42 * 17 * tip); // how far forward her knee comes, for that leg to be shorter
      return spots.every(([y, x, z, before, wide]) => {
        const out = (over * (y - 100)) / 84 + tip * (y - 95), on = knee * (y < 143 ? (y - 100) / 43 : (184 - y) / 41);
        return x + out <= wide + 0.2 && (z < 0.1 || k.front(x + out, y) >= z + on + before - 0.05);
      });
    };
    const most = (ok) => [1, 0.85, 0.7, 0.55, 0.4, 0.3, 0.2, 0.1].find(ok) || 0, over = SHIFT * most((v) => fits(SHIFT * v, 0));
    return [over, ROLL * most((v) => fits(over, ROLL * v))];
  }

  // Moves her joints, which are already where her pose has them.
  apply(doll) {
    const { by, at } = doll.rig, { turn = 0, nod = 0, lean = 0, twist = 0, bend = 0, heel = 0, toes = 0, wave = 0 } = this.m, [most, tip] = doll.room, w = this.on * this.legs;
    const over = most * w, roll = tip * w, hips = by.hips;
    hips.position.copy(at.hips);
    by.chest.rotateZ(-1.5 * roll - 0.004 * (over - roll * 65));
    by.chest.rotateX(bend);
    by.chest.rotateY(twist);
    by.head.rotateY(turn);
    by.head.rotateX(nod);
    by.head.rotateZ(lean + 0.9 * roll);
    if (wave) { // from her elbow, away from her
      const a = by.armR.quaternion, f = by.foreR.quaternion;
      f.premultiply(a).premultiply(new Q().setFromAxisAngle(Z, wave)).premultiply(a.clone().invert());
    }
    if (abs(over) < 1e-4 && !heel && !toes) return;

    // Her feet stay where they are, so her legs follow from where her hips go.
    const tipped = new Q().setFromAxisAngle(Z, roll), free = this.on > 0 ? -1 : 1, flat = 1 - clamp(doll.drop / 16, 0, 1);
    const legs = [1, -1].map((s) => {
      const n = sideName(s), H = at["leg" + n], K = at["shin" + n], A = at["foot" + n], ball = V(A.x, SOLE - 0.5 + doll.drop, 9), up = toes * flat * this.legs, foot = new Q().setFromAxisAngle(X, up);
      return { n, H, K, A, foot, hip: H.clone().sub(at.hips).applyQuaternion(tipped), to: A.clone().sub(ball).applyQuaternion(foot).add(ball) };
    });
    hips.position.x += over;
    hips.position.z += (6 * toes * flat) * this.legs;
    hips.quaternion.premultiply(tipped);
    // as high as her straighter leg lets them be
    hips.position.y = min(...legs.map(({ H, A, hip, to }) => {
      const x = hips.position.x + hip.x - to.x, z = hips.position.z + hip.z - to.z;
      return to.y - hip.y + sqrt(max(0, H.distanceToSquared(A) - x * x - z * z));
    }));
    const up = hips.quaternion.clone().invert();
    for (const { n, H, K, A, foot, hip, to } of legs) {
      const h = hips.position.clone().add(hip), way = to.clone().sub(h), l1 = K.distanceTo(H), l2 = A.distanceTo(K);
      // (a foot may sink a hair into the floor, rather than her knee bend for it)
      const d = min(way.length() + 0.2, A.distanceTo(H), l1 + l2 - 1e-6);
      const rest = A.clone().sub(H).normalize(), side = K.clone().sub(H);
      side.addScaledVector(rest, -side.dot(rest)).normalize(); // the way her knee bends
      way.normalize();
      const pole = side.clone().addScaledVector(way, -side.dot(way)).normalize(), c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1);
      const thigh = way.clone().multiplyScalar(c * l1).addScaledVector(pole, sqrt(1 - c * c) * l1), shin = way.multiplyScalar(d).sub(thigh);
      const q1 = turnFrom(K.clone().sub(H), side, thigh, pole), q2 = turnFrom(A.clone().sub(K), side, shin, pole);
      by["leg" + n].quaternion.premultiply(up.clone().multiply(q1));
      by["shin" + n].quaternion.premultiply(q1.clone().invert().multiply(q2));
      by["foot" + n].quaternion.premultiply(q2.clone().invert().multiply(foot));
    }
    if (heel) by["shin" + sideName(free)].quaternion.multiply(new Q().setFromAxisAngle(X, heel * this.legs));
  }
}
