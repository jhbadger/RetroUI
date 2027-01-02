// The stage the doll stands on: lights, camera, how she moves, and the places
// she can be.
import { Reflector } from "../../vendor/three/Reflector.js";
import { Cut, Figure, SOLE, TAU, THREE, V, clamp, flow, clearShelf, lerp, makeSkeleton, smooth } from "./doll-kit.js";
import { LOW, makeBody, makeHair, poseOf } from "./doll-figure.js";
import { Idle } from "./doll-idle.js";
import { heelOf, holding, longSkirt, makeupOf, wear } from "./doll-wardrobe.js";

const { sin, cos, abs, max, min, PI, random, exp } = Math;
export const PLACES = ["Fitting room", "Beach", "Café", "Bedroom", "Church", "Street by day", "Street at night", "Street in the rain", "Street in the snow"];

// --------------------------------------------------------------------------
// The doll, dressed and standing
// --------------------------------------------------------------------------
class Doll {
  constructor(look) {
    const fig = new Figure({ build: look.build, sizes: look.sizes }), rig = makeSkeleton(fig), [drop, sole] = heelOf(look.wear), full = holding(look.wear);
    this.k = new Cut(fig, rig, { drop, low: LOW.includes(look.pose) && look.pose });
    wear(this.k, look, makeHair);
    const hands = Object.fromEntries(Object.keys(full).filter((s) => full[s] !== "both").map((s) => [s, "fist"]));
    if (look.pose === "Moe moe kyun") for (const s of [1, -1]) if (!full[s]) hands[s] = "heart";
    this.body = makeBody(this.k, look, { drop, hands, makeup: makeupOf(look) });
    this.full = full;
    this.root = new THREE.Group();
    this.root.add(this.k.group, rig.by.hips);
    this.lift = drop + sole;
    const { turns, seat, calf = [0, 0], short = 0 } = poseOf(look.pose, this.k, { full, longSkirt: longSkirt(look.wear), lift: this.lift });
    Object.assign(this, { pose: turns, seat, calf, short, low: this.k.low });
    this.rig = rig;
    this.drop = drop;
    this.waves = look.pose === "Wave" && !full[-1];
    this.room = Idle.room(this.k);
    this.twoFeet = !this.low && !this.pose.legR.angleTo(this.pose.legL);
    const { wrist: w, elbow: e } = fig.joints, d = new THREE.Vector3(w[0] - e[0], e[1] - w[1], w[2] - e[2]).normalize().multiplyScalar(6);
    this.palm = { 1: d, "-1": d.clone().setX(-d.x) };
  }
  // How low her feet and knees come, on their way from one pose to another.
  lowest() {
    const { by, at } = this.rig, out = [];
    by.hips.updateWorldMatrix(true, true);
    const low = (bone, y, z) => out.push(this.root.worldToLocal(by[bone].localToWorld(new THREE.Vector3(0, y, z))).y);
    for (const n of ["L", "R"]) {
      for (const z of [-4, 13]) low("foot" + n, -this.lift - at["foot" + n].y, z);
      out.push(this.root.worldToLocal(by["shin" + n].getWorldPosition(new THREE.Vector3())).y - 5.6);
    }
    return Math.min(...out);
  }
  place() { // what she holds goes where her hands are
    const at = (side, inPalm) => (inPalm ? this.palm[side].clone() : new THREE.Vector3()).applyMatrix4(this.rig.by[side > 0 ? "handL" : "handR"].matrixWorld);
    if (!this.k.held.length) return;
    this.root.updateMatrixWorld(true);
    for (const [m, side] of this.k.held) {
      const how = this.full[side], p = how === "both" ? at(1, true).add(at(-1, true)).multiplyScalar(0.5) : at(side, how === "up");
      this.root.worldToLocal(p);
      if (this.low && how === "hang") p.y = max(p.y, -this.lift - this.k.bottom(side)); // it stands on the floor
      m.position.copy(p);
      if (this.k.lean) m.rotation.set(this.k.lean[1], 0, this.k.lean[0]);
    }
  }
  dispose() {
    this.root.removeFromParent();
    this.k.dispose();
    this.rig.skeleton.dispose();
  }
}

// --------------------------------------------------------------------------
// The stage
// --------------------------------------------------------------------------
export class Stage {
  constructor(host, { calm = false } = {}) {
    this.calm = calm;
    this.host = host;
    const r = (this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" }));
    r.setPixelRatio((this.sharp = min(2, devicePixelRatio || 1)));
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.debug.checkShaderErrors = false; // (asking waits for each to be made)
    r.toneMapping = THREE.NeutralToneMapping;
    host.append(r.domElement);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(22, 1, 40, 4000);
    this.table = new THREE.Group();
    this.scene.add(this.table);
    this.key = new THREE.DirectionalLight(0xffffff, 2);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(2048, 2048);
    Object.assign(this.key.shadow.camera, { left: -130, right: 130, top: 170, bottom: -150, near: 50, far: 900 });
    this.key.shadow.bias = -0.0004;
    this.key.shadow.normalBias = 0.7;
    this.key.shadow.radius = 4;
    this.key.target.position.set(0, 95, 0);
    this.fill = new THREE.HemisphereLight(0xffffff, 0xffffff, 1);
    this.rim = new THREE.DirectionalLight(0xffffff, 0.6);
    this.rim.position.set(-160, 230, -260);
    this.scene.add(this.key, this.key.target, this.fill, this.rim);
    this.#glow();
    Object.assign(this, { yaw: 0.35, spin: 0, lag: 0, flare: 0, wind: 0, windTo: 0, zoom: 1, zoomTo: 1, up: 0, tilt: 0, twirl: null, turnTo: null, blinkAt: 2, shut: false, time: 0, was: 0, dirty: true, lift: 0, dead: false });
    this.idle = new Idle();
    this.kept = new Set(); // shaders
    Object.assign(this, { ease: 0, pace: 16, moved: 0, still: 0, turnOf: 0, only: null }); // see #hurry and #rest
    this.frame = requestAnimationFrame((t) => this.#tick(t));
  }
  // Something for shiny things to shine with.
  #glow() {
    const s = new THREE.Scene(), panel = (w, h, x, y, z, c, power) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(power), side: THREE.DoubleSide }));
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      s.add(m);
    };
    s.background = new THREE.Color(0x8a8488);
    panel(6, 8, -7, 4, 7, 0xfff4e8, 5);
    panel(3, 9, 9, 2, 3, 0xe8f0ff, 3.5);
    panel(12, 5, 0, 9, 0, 0xffffff, 2.4);
    panel(14, 14, 0, -8, 0, 0x907068, 0.7);
    panel(5, 7, 5, 2, -9, 0xffe8f0, 2);
    const pm = new THREE.PMREMGenerator(this.renderer);
    this.env = pm.fromScene(s, 0.03);
    this.scene.environment = this.env.texture;
    pm.dispose();
    s.traverse((o) => (o.geometry?.dispose(), o.material?.dispose()));
  }

  resize(w, h) {
    if (w < 2 || h < 2) return;
    [this.w, this.h] = [w, h];
    this.renderer.setSize(w, h);
    this.ease = 0;
    this.dirty = true;
  }
  #aim(w = this.w, h = this.h) {
    const c = this.camera, z = this.zoom;
    c.aspect = w / h;
    const t = Math.tan((c.fov * PI) / 360), short = this.short || 0, tall = (this.tall || 214) - short * 0.85, d = max((tall * 0.545) / t, 62 / t / c.aspect) / z, mid = lerp(tall * 0.485, 168 + this.lift - short, smooth(1, 2.6, z)) + this.up;
    c.position.set(0, mid + d * sin(this.tilt) + 10 / z, d * cos(this.tilt));
    c.near = max(10, d - 260);
    c.far = d + 2600;
    c.lookAt(0, mid, 0);
    c.updateProjectionMatrix();
  }

  // Dress her afresh.  Her old pose melts into the new one.
  dress(look) {
    const old = this.doll, next = new Doll(look);
    this.from = this.posed;
    this.seatFrom = this.seat;
    this.shortFrom = this.short || 0;
    this.rising = !!(old?.low || next.low); // (her feet don't stay where they are)
    this.melt = old && !this.calm ? 0 : 1;
    old?.dispose();
    this.doll = next;
    this.table.add(next.root);
    if (!old) this.lift = next.lift;
    this.windTo = look.pose === "In the wind" ? 1 : look.place === "Beach" ? 0.22 : 0;
    this.shut = false;
    this.tall = 212 + max(0, next.lift - 6) + (Object.values(next.full).includes("up") ? 50 : 0);
    this.#stand();
    this.dirty = true;
  }
  #stand() {
    const d = this.doll, e = smooth(0, 1, this.melt), t = this.time, idle = this.calm ? 0 : 1;
    for (const [n, b] of Object.entries(d.rig.by)) {
      const to = d.pose[n];
      if (e < 1 && this.from) b.quaternion.slerpQuaternions(this.from[n], to, e);
      else b.quaternion.copy(to);
    }
    this.posed = Object.fromEntries(Object.entries(d.rig.by).map(([n, b]) => [n, b.quaternion.clone()]));
    this.seat = e < 1 && this.seatFrom ? this.seatFrom.clone().lerp(d.seat, e) : d.seat.clone();
    this.short = e < 1 ? lerp(this.shortFrom, d.short, e) : d.short;
    if (d.low || (this.rising && e < 1)) this.idle.legs = 0;
    d.rig.by.hips.position.copy(d.rig.at.hips).add(this.seat);
    if (this.rising && e < 1) d.rig.by.hips.position.y += max(0, -d.lift - d.lowest());
    if (idle) this.idle.apply(d);
    const breath = sin(t * 1.5) * idle;
    d.rig.by.chest.rotateX(-0.006 * breath);
    d.rig.by.chest.rotateZ(0.007 * sin(t * 0.6) * idle);
    d.rig.by.head.rotateX(0.006 * breath);
    d.rig.by.head.rotateY(0.035 * sin(t * 0.43) * idle);
    this.lift = e < 1 ? lerp(this.lift, d.lift, 0.25) : d.lift;
    d.root.position.y = this.lift;
    flow.uFloor.value = d.low ? -this.lift : -1e4;
    flow.uCalf.value.set(...d.calf).multiplyScalar(e);
    d.place();
  }

  // A drag turns her; let go, and she goes on a little.
  push(dx, dt) {
    this.yaw += dx;
    this.spin = lerp(this.spin, dx / max(dt, 0.008), 0.4);
    this.held = true;
    this.turnTo = this.twirl = null;
    this.dirty = true;
  }
  release() {
    this.held = false;
    if (abs(this.spin) < 0.4 || this.calm) this.spin = 0;
  }
  turn(to) { // to an angle, the short way round
    const n = Math.round((this.yaw - to) / TAU);
    this.turnTo = to + n * TAU;
    this.spin = 0;
    this.twirl = null;
    if (this.calm) this.yaw = this.turnTo;
    this.dirty = true;
  }
  doTwirl(turns = 3) {
    if (this.calm) return;
    const end = Math.round(this.yaw / TAU + turns) * TAU + 0.25;
    this.twirl = { t: 0, from: this.yaw, to: end, long: 1.15 * turns };
    this.turnTo = null;
  }
  look(zoom, up = this.up, tilt = this.tilt) {
    this.zoomTo = clamp(zoom, 1, 5);
    const room = 105 * (1 - 1 / this.zoomTo) + 1;
    this.up = clamp(up, -room - 70 * smooth(1, 2.6, this.zoomTo), this.zoomTo > 1 ? 45 : 0);
    this.tilt = clamp(tilt, -0.06, 0.5);
    this.dirty = true;
  }

  #tick(now) {
    if (this.dead) return;
    this.frame = requestAnimationFrame((t) => this.#tick(t));
    const el = this.renderer.domElement, busy = this.held || this.twirl || this.turnTo !== null || abs(this.spin) > 0.01 || this.melt < 1 || abs(this.zoomTo - this.zoom) > 0.002 || this.wind > 0.01 || abs(this.lag) > 0.004 || this.flare > 0.004;
    if (!this.doll || !this.w || !el.offsetParent) return;
    const each = busy || this.dirty ? 0 : this.asleep?.() || this.calm ? 250 : this.idle.busy ? 30 : 45, gone = now - this.was;
    if (gone < each || (this.calm && !busy && !this.dirty)) return;
    this.was = now;
    this.#hurry(gone);
    this.#rest(busy || this.dirty || this.idle.busy, gone);
    this.step(min(0.05, gone / 1000));
    this.render();
    this.only = null;
    this.renderer.shadowMap.autoUpdate = true;
  }
  // Where turning her is slow work, first the mirrors at the sides take turns,
  // and then the picture is coarser, for as long as she is moving.
  #hurry(gone) {
    const moving = this.held || this.twirl || this.turnTo !== null || abs(this.spin) > 0.01 || abs(this.zoomTo - this.zoom) > 0.002;
    this.moved = moving ? this.moved + 1 : 0;
    if (this.moved > 3 && gone < 400) { // (the first few may have waited for something else)
      this.pace = lerp(this.pace, gone, 0.2);
      if (this.pace > 30 && this.ease < 3) [this.ease, this.pace, this.moved] = [this.ease + 1, 16, 1];
    }
    const r = this.renderer, want = moving ? max(min(1, this.sharp), this.sharp * [1, 1, 0.75, 0.55][this.ease]) : this.sharp;
    if (r.getPixelRatio() !== want) r.setPixelRatio(want);
  }
  // When she only breathes, her shadow and what is in the mirrors take turns too.
  #rest(busy, gone) {
    this.still = busy ? 0 : this.still + gone;
    this.turnOf++;
    if (this.still > 1200) {
      this.only = [this.turnOf % 4];
      this.renderer.shadowMap.autoUpdate = this.only[0] === 3;
    } else if (this.ease && this.moved) this.only = [0, 1 + (this.turnOf % 2)];
  }
  step(dt) {
    this.time += dt;
    this.dirty = false;
    const was = this.yaw;
    if (this.twirl) {
      const w = this.twirl;
      w.t = min(1, w.t + dt / w.long);
      this.yaw = lerp(w.from, w.to, w.t < 0.5 ? 2 * w.t * w.t : 1 - 2 * (1 - w.t) ** 2);
      if (w.t >= 1) this.twirl = null;
    } else if (this.turnTo !== null) {
      this.yaw = lerp(this.yaw, this.turnTo, 1 - exp(-dt * 7));
      if (abs(this.yaw - this.turnTo) < 0.003) this.turnTo = null;
    } else if (!this.held) {
      this.yaw += this.spin * dt;
      this.spin *= exp(-dt * 2.4);
      if (abs(this.spin) < 0.03) this.spin = 0;
    } else this.spin *= exp(-dt * 6);
    const speed = this.held ? this.spin : (this.yaw - was) / max(dt, 0.001);
    this.lag = lerp(this.lag, clamp(-speed * 0.09, -0.6, 0.6), 1 - exp(-dt * 6));
    this.flare = lerp(this.flare, clamp((speed / 7) ** 2, 0, 1) * 0.55, 1 - exp(-dt * 3.2));
    this.wind = lerp(this.wind, this.calm ? this.windTo * 0.6 : this.windTo, 1 - exp(-dt * 2));
    if (!this.windTo && this.wind < 0.02) this.wind = 0;
    this.zoom = this.calm ? this.zoomTo : lerp(this.zoom, this.zoomTo, 1 - exp(-dt * 9));
    this.melt = min(1, this.melt + dt * 2.6);
    this.table.rotation.y = this.yaw;
    if (!this.calm && this.time > this.blinkAt) {
      this.shut = !this.shut;
      this.doll.body.blink(this.shut);
      this.blinkAt = this.time + (this.shut ? 0.13 : 2.2 + random() * 3.6);
    }
    if (!this.calm) this.idle.step(dt, this.doll, this.held || this.twirl);
    this.#stand();
    this.set?.move?.(dt, this.time);
  }
  render(w = this.w, h = this.h) {
    flow.uLag.value = this.lag;
    flow.uFlare.value = this.flare;
    flow.uTime.value = this.time;
    flow.uWind.value = this.wind;
    this.#aim(w, h);
    this.renderer.render(this.scene, this.camera);
    this.#keep();
  }

  // Making a shader takes far longer than using it, and three.js throws one away
  // with the last thing that used it: her clothes, every time she changes.  There
  // are only so many, so each is counted as in use once more, until the end.
  #keep() {
    for (const p of this.renderer.info.programs) if (!this.kept.has(p)) {
      this.kept.add(p);
      p.usedTimes++;
    }
  }

  // Which of her things is at (x, y) in the picture.
  pick(x, y) {
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2((x / this.w) * 2 - 1, 1 - (y / this.h) * 2), this.camera);
    const all = [];
    this.doll.root.traverse((o) => {
      if (!o.isMesh) return;
      if (o.isSkinnedMesh) o.boundingSphere = o.boundingBox = null; // (she has moved)
      all.push(o);
    });
    for (const hit of ray.intersectObjects(all, false)) {
      const map = hit.object.material.alphaTest && hit.object.material.map;
      if (map) {
        const { data, width: W, height: H } = map.image, u = ((hit.uv.x % 1) + 1) % 1, i = (min(H - 1, Math.floor(hit.uv.y * H)) * W + min(W - 1, Math.floor(u * W))) * 4;
        if (!data[i + 3]) continue;
      }
      return hit.object.userData.piece;
    }
    return null;
  }
  // The view as a picture, w by h.
  picture(w, h) {
    const r = this.renderer, ratio = r.getPixelRatio(), c = document.createElement("canvas");
    r.setPixelRatio(1);
    r.setSize(w, h, false);
    this.render(w, h);
    c.width = w;
    c.height = h;
    c.getContext("2d").drawImage(r.domElement, 0, 0);
    r.setPixelRatio(ratio);
    r.setSize(this.w, this.h);
    this.render();
    return c;
  }

  go(place) {
    if (this.set?.name === place) return;
    this.set?.dispose();
    this.set = new Set3D(place, this);
    this.ease = 0;
    this.scene.add(this.set.group);
    this.dirty = true;
  }
  dispose() {
    this.dead = true;
    cancelAnimationFrame(this.frame);
    this.doll?.dispose();
    clearShelf();
    this.set?.dispose();
    this.env.dispose();
    this.key.shadow.map?.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.renderer.domElement.remove();
  }
}

// --------------------------------------------------------------------------
// Places.  Here y goes up from the floor she stands on, as three.js has it.
// --------------------------------------------------------------------------
function picture(w, h, draw, repeat = null) {
  const c = document.createElement("canvas"), g = c.getContext("2d");
  c.width = w;
  c.height = h;
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
}
// A mirror that gives back what it sees, only a touch cooler.
const SILVER = { name: "Silver", uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
  vertexShader: "uniform mat4 textureMatrix; varying vec4 vUv; void main() { vUv = textureMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: "uniform sampler2D tDiffuse; varying vec4 vUv; void main() { gl_FragColor = vec4(texture2DProj(tDiffuse, vUv).rgb * vec3(0.9, 0.93, 0.94) + 0.012, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}" };
// Its picture is as wide as the whole view, but only the part of it that is in
// the glass is ever seen: nothing else need be drawn.
const corner = new THREE.Vector4();
function seenPart(m, camera) {
  const { width: w, height: h } = m.geometry.parameters, t = m.getRenderTarget();
  let [x0, y0, x1, y1] = [1, 1, 0, 0];
  for (const x of [-w / 2, w / 2]) for (const y of [-h / 2, h / 2]) {
    corner.set(x, y, 0, 1).applyMatrix4(m.matrixWorld).applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
    if (corner.w <= 0) [x0, y0, x1, y1] = [0, 0, 1, 1];
    const u = 0.5 - corner.x / corner.w / 2, v = 0.5 + corner.y / corner.w / 2; // (what it sees is the other way round)
    [x0, y0, x1, y1] = [min(x0, u), min(y0, v), max(x1, u), max(y1, v)];
  }
  const X = Math.floor(clamp(x0, 0, 1) * t.width) - 2, Y = Math.floor(clamp(y0, 0, 1) * t.height) - 2;
  t.scissor.set(max(0, X), max(0, Y), Math.ceil(clamp(x1, 0, 1) * t.width) + 2 - max(0, X), Math.ceil(clamp(y1, 0, 1) * t.height) + 2 - max(0, Y));
  t.scissorTest = true;
}
const seeded = (n) => () => ((n = (n * 16807) % 2147483647) / 2147483647);
const fade = (stops) => picture(4, 512, (g, w, h) => {
  const s = g.createLinearGradient(0, 0, 0, h);
  for (const [at, c] of stops) s.addColorStop(at, c);
  g.fillStyle = s;
  g.fillRect(0, 0, w, h);
});

class Set3D {
  constructor(name, stage) {
    this.name = name;
    this.stage = stage;
    this.group = new THREE.Group();
    this.movers = [];
    const { scene, key, fill, rim } = stage;
    scene.background = null;
    scene.fog = null;
    const light = (k, kc, f, sky, floor, r = 0.7, rc = 0xffffff, env = 0.55, from = [150, 300, 330]) => {
      key.intensity = k;
      key.color.set(kc);
      key.position.set(...from);
      fill.intensity = f;
      fill.color.set(sky);
      fill.groundColor.set(floor);
      rim.intensity = r;
      rim.color.set(rc);
      scene.environmentIntensity = env;
    };
    if (name === "Fitting room") this.#shop(light);
    else if (name === "Beach") this.#beach(light);
    else if (name === "Café") this.#cafe(light);
    else if (name === "Bedroom") this.#bedroom(light);
    else if (name === "Church") this.#church(light);
    else this.#street(light, name);
  }
  move(dt, t) {
    for (const f of this.movers) f(dt, t);
  }
  dispose() {
    this.group.removeFromParent();
    this.group.traverse((o) => {
      o.geometry?.dispose();
      for (const m of [o.material].flat()) if (m) {
        m.map?.dispose();
        m.dispose?.();
      }
      o.dispose?.();
    });
    this.stage.scene.background?.dispose?.();
  }
  add(geo, look, at = [0, 0, 0], turn = [0, 0, 0], { shadow = true, cast = false } = {}) {
    const mat = look.isMaterial ? look : typeof look === "object" && !look.isTexture ? new THREE.MeshStandardMaterial({ roughness: 0.85, ...look }) : new THREE.MeshStandardMaterial({ roughness: 0.85, ...(look.isTexture ? { map: look } : { color: look }) });
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...at);
    m.rotation.set(...turn);
    m.receiveShadow = shadow;
    m.castShadow = cast;
    this.group.add(m);
    return m;
  }
  box(w, h, d, look, at, turn, o) {
    return this.add(new THREE.BoxGeometry(w, h, d), look, at, turn, o);
  }
  flat(w, h, look, at, turn, o) {
    return this.add(new THREE.PlaneGeometry(w, h), look, at, turn, o);
  }
  rod(r, h, look, at, turn, o, top = r) {
    return this.add(new THREE.CylinderGeometry(top, r, h, 28), look, at, turn, o);
  }
  lamp(r, c, at) {
    return this.add(new THREE.SphereGeometry(r, 20, 14), new THREE.MeshBasicMaterial({ color: c }), at);
  }
  floor(tex, w = 1400, d = 1400, y = 0, more = {}) {
    return this.flat(w, d, { map: tex, ...more }, [0, y, d / 2 - 260], [-PI / 2, 0, 0]);
  }
  boards(a, b, rows = 8, n = [9, 9]) {
    const r = seeded(5);
    return picture(512, 512, (g) => {
      const h = 512 / rows;
      for (let i = 0; i < rows; i++) for (let j = 0; j < 2; j++) {
        g.fillStyle = `color-mix(in srgb, ${a} ${Math.round(r() * 100)}%, ${b})`;
        g.fillRect(((j + (i % 2) / 2) * 256) % 512, i * h, 256, h);
        if (i % 2 && j) g.fillRect(-128, i * h, 256, h);
        g.fillStyle = "rgba(40,20,10,.28)";
        g.fillRect(0, i * h, 512, 1.5);
        g.fillRect(((j + (i % 2) / 2) * 256) % 512, i * h, 1.5, h);
        for (let q = 0; q < 5; q++) {
          g.fillStyle = "rgba(60,30,10,.05)";
          g.fillRect(0, i * h + r() * h, 512, 2);
        }
      }
    }, n);
  }
  curtain(x, z, w, h, c, turn = 0, y = h / 2, folds = 7) {
    const geo = new THREE.PlaneGeometry(w, h, 90, 12), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, sin((p.getX(i) / w) * TAU * folds) * w * 0.045 * (0.75 + 0.35 * (0.5 - p.getY(i) / h)));
    geo.computeVertexNormals();
    return this.add(geo, { color: c, side: THREE.DoubleSide, roughness: 0.95 }, [x, y, z], [0, turn, 0], { cast: true });
  }
  bunch(at, r, colours, n = 14, seed = 3) { // flowers, or leaves
    const rnd = seeded(seed), geo = new THREE.SphereGeometry(1, 10, 8);
    colours.forEach((c, q) => {
      const m = new THREE.InstancedMesh(geo.clone(), new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 }), n), o = new THREE.Object3D();
      for (let i = 0; i < n; i++) {
        const a = rnd() * TAU, b = rnd() * 2 - 1, s = Math.sqrt(1 - b * b), k = r * (0.65 + 0.35 * rnd());
        o.position.set(at[0] + k * s * cos(a), at[1] + k * b * 0.8, at[2] + k * s * sin(a));
        o.scale.setScalar(r * (q ? 0.2 : 0.36) * (0.8 + 0.4 * rnd()));
        o.updateMatrix();
        m.setMatrixAt(i, o.matrix);
      }
      m.castShadow = m.receiveShadow = true;
      this.group.add(m);
    });
    geo.dispose();
  }

  #shop(light) {
    light(2.1, 0xfff6ec, 1.5, 0xfff8f4, 0xe8c8c0, 0.8);
    this.stage.scene.background = new THREE.Color(0xf0dcd4);
    const paper = () => picture(256, 256, (g) => {
      g.fillStyle = "#f6e6de";
      g.fillRect(0, 0, 256, 256);
      g.fillStyle = "#f0d6d0";
      for (let i = 0; i < 4; i++) g.fillRect(i * 64, 0, 32, 256);
      g.fillStyle = "#dcb0a8";
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        g.beginPath();
        g.ellipse(i * 64 + 48, j * 64 + (i % 2) * 32 + 16, 3, 5, 0.5, 0, 7);
        g.ellipse(i * 64 + 48, j * 64 + (i % 2) * 32 + 16, 3, 5, -0.5, 0, 7);
        g.fill();
      }
    }, [14, 5]);
    const F = -9;
    this.floor(this.boards("#c08a5c", "#a8744a"), 1400, 1500, F, { roughness: 0.55 });
    this.flat(1400, 480, paper(), [0, 231, -175]);
    this.flat(1400, 480, paper(), [0, 231, 640], [0, PI, 0]); // (only the mirrors see this one)
    this.box(1400, 26, 5, 0xfffaf6, [0, F + 13, -172]);
    this.rod(56, 9, { color: 0xf2dcd8, roughness: 0.95 }, [0, F / 2 - 0.05, 0]);
    this.add(new THREE.TorusGeometry(56, 1.6, 10, 80), { color: 0xd8a850, metalness: 0.8, roughness: 0.35 }, [0, -2.2, 0], [PI / 2, 0, 0]);
    // three mirrors, hinged
    const mirrors = [], glass = (w, h, at, turn) => {
      const px = min(1024, Math.round(300 * min(2, devicePixelRatio || 1))), m = new Reflector(new THREE.PlaneGeometry(w, h), { textureWidth: px, textureHeight: Math.round((px * h) / w), clipBias: 0.5, multisample: 4, shader: SILVER }), before = m.onBeforeRender;
      m.position.set(...at);
      m.rotation.y = turn;
      m.onBeforeRender = (...a) => { // each shows the room, but not the other two
        if (mirrors.busy || (this.stage.only && !this.stage.only.includes(mirrors.indexOf(m)))) return;
        mirrors.busy = true;
        const seen = mirrors.map((o) => o.visible);
        mirrors.forEach((o) => (o.visible = false));
        seenPart(m, a[2]);
        before.apply(m, a);
        mirrors.forEach((o, i) => (o.visible = seen[i]));
        mirrors.busy = false;
      };
      m.userData.frame = true;
      this.group.add(m);
      mirrors.push(m);
      const f = new THREE.Group(), gold = { color: 0xd8a850, metalness: 0.75, roughness: 0.38 };
      f.position.set(...at);
      f.rotation.y = turn;
      this.group.add(f);
      for (const [bw, bh, x, y] of [[w + 9, 5, 0, h / 2 + 2], [w + 9, 5, 0, -h / 2 - 2], [5, h, -w / 2 - 2, 0], [5, h, w / 2 + 2, 0]]) f.add(this.box(bw, bh, 5, gold, [x, y, 0], [0, 0, 0], { cast: true }));
      f.add(this.flat(w, h, { color: 0xdfe4e6 }, [0, 0, -1.5]));
    };
    const W = 88, S = 74, H = 216, a = 0.46, z = -98, y = F + H / 2 + 8;
    glass(W, H, [0, y, z], 0);
    for (const s of [1, -1]) glass(S, H, [s * (W / 2 + 5 + (S / 2) * cos(a)), y, z + (S / 2) * sin(a) + 1], -s * a);
    for (const s of [1, -1]) {
      this.curtain(s * 262, -120, 190, 300, 0xc86a80, 0, F + 150, 9);
      this.lamp(7, 0xfff0d0, [s * 150, 236, -160]);
      this.rod(3, 12, { color: 0xd8a850, metalness: 0.8, roughness: 0.35 }, [s * 150, 224, -160]);
    }
    this.rod(3.2, 900, { color: 0xd8a850, metalness: 0.8, roughness: 0.35 }, [0, F + 303, -120], [0, 0, PI / 2]);
    // what the mirrors see behind the camera
    this.box(130, 230, 8, 0xfaf4ee, [180, F + 115, 634]);
    this.box(220, 40, 70, 0x8a5a78, [-150, F + 28, 590]);
    this.bunch([-300, 60, 590], 34, [0x4a8a50, 0x68a860], 24);
  }

  #sky(stops) {
    this.stage.scene.background = fade(stops);
  }
  #beach(light) {
    light(3, 0xfff0d8, 1.5, 0xc8e8ff, 0xf0dcb0, 1.1, 0xfff0d0, 0.6, [210, 330, 260]);
    this.#sky([[0, "#5ab0ec"], [0.42, "#a8dcf6"], [0.6, "#e4f4f4"], [1, "#f4ead0"]]);
    const r = seeded(9);
    this.floor(picture(512, 512, (g) => {
      g.fillStyle = "#f0dcac";
      g.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 9000; i++) {
        g.fillStyle = r() > 0.5 ? "rgba(255,248,220,.5)" : "rgba(190,150,90,.28)";
        g.fillRect(r() * 512, r() * 512, 2, 1.5);
      }
    }, [5, 5]), 2600, 1400, 0, { roughness: 1 });
    const sea = this.flat(5000, 2400, { map: fade([[0, "#2f86c0"], [0.75, "#3aa4cc"], [0.93, "#6cc8d4"], [1, "#a8e4e0"]]), roughness: 0.35 }, [0, 0.4, -1440], [-PI / 2, 0, 0], { shadow: false });
    const foam = this.flat(3000, 34, new THREE.MeshBasicMaterial({ transparent: true, map: picture(1024, 64, (g) => {
      g.fillStyle = "#fff";
      for (let i = 0; i < 420; i++) {
        const x = r() * 1024;
        g.globalAlpha = 0.3 + 0.6 * r();
        g.beginPath();
        g.ellipse(x, 34 + 10 * sin(x * 0.049) + r() * 14, 16 * r() + 5, 5 * r() + 2, 0, 0, 7);
        g.fill();
      }
    }) }), [0, 1, -238], [-PI / 2, 0, 0], { shadow: false });
    this.movers.push((dt, t) => {
      foam.position.z = -238 + 11 * sin(t * 0.7);
      sea.position.z = -1440 + 9 * sin(t * 0.7);
    });
    // a parasol, a towel and a palm
    const P = new THREE.Group(), cloth = picture(512, 8, (g) => {
      for (let i = 0; i < 16; i++) {
        g.fillStyle = i % 2 ? "#fbf8f2" : "#ee5a5a";
        g.fillRect(i * 32, 0, 32, 8);
      }
    });
    P.add(this.add(new THREE.ConeGeometry(92, 34, 16, 1, true), { map: cloth, side: THREE.DoubleSide }, [0, 196, 0], [0, 0, 0], { cast: true }), this.rod(2, 200, 0xf4f0e8, [0, 100, 0]), this.lamp(4, 0xf8f0e0, [0, 214, 0]));
    P.position.set(-150, -4, -130);
    P.rotation.z = 0.14;
    this.group.add(P);
    this.box(62, 1.4, 120, picture(64, 128, (g) => {
      for (let i = 0; i < 16; i++) {
        g.fillStyle = i % 2 ? "#fdf6e4" : "#40a8b0";
        g.fillRect(0, i * 8, 64, 8);
      }
    }), [-140, 0.8, -90], [0, 0.25, 0]);
    this.add(new THREE.SphereGeometry(15, 24, 16), picture(256, 8, (g) => ["#f04a4a", "#fff", "#f8d040", "#fff", "#3a90e0", "#fff"].forEach((c, i) => {
      g.fillStyle = c;
      g.fillRect((i * 256) / 6, 0, 43, 8);
    })), [118, 15, -80], [0.5, 0, 0.5], { cast: true });
    for (let i = 0; i < 9; i++) this.rod(8 - i * 0.35, 40, 0xa88058, [185 + i * i * 0.9, 17 + i * 35, -210], [0, 0, -0.03 - i * 0.022], {}, 7.4 - i * 0.35);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU, geo = new THREE.PlaneGeometry(150, 30, 16, 2), p = geo.attributes.position;
      for (let j = 0; j < p.count; j++) {
        const u = p.getX(j) / 150 + 0.5, v = p.getY(j);
        p.setXYZ(j, u * 140, 26 * sin(u * 2.3) - 80 * u * u - abs(v) * 0.5, v * (1 - u) ** 0.6 * 1.3);
      }
      geo.computeVertexNormals();
      this.add(geo, { color: i % 2 ? 0x4a9a50 : 0x3a8444, side: THREE.DoubleSide }, [250, 318, -210], [0, a, 0]);
    }
    for (const [x, y, s] of [[-420, 330, 1], [260, 420, 1.3], [-60, 470, 0.8]]) for (let i = 0; i < 5; i++) this.lamp((26 - abs(i - 2) * 6) * s, 0xffffff, [x + (i - 2) * 26 * s, y + (i % 2) * 5, -1500]).scale.set(1.6, 0.7, 0.5);
  }
  #cafe(light) {
    light(2.1, 0xffe8cc, 1.3, 0xfff0dc, 0xb88860, 0.8, 0xffe0b0);
    this.stage.scene.background = new THREE.Color(0xe8d4b8);
    this.floor(picture(256, 256, (g) => {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        g.fillStyle = (i + j) % 2 ? "#f4ead8" : "#c08a72";
        g.fillRect(i * 64, j * 64, 64, 64);
      }
    }, [8, 8]), 1400, 1400, 0, { roughness: 0.45 });
    this.flat(1400, 320, { color: 0xf4e4c8 }, [0, 260, -240]);
    this.flat(1400, 104, this.boards("#7ab0a0", "#6aa090", 2, [1, 1]), [0, 52, -239]);
    this.box(1400, 6, 7, 0xfffaf0, [0, 104, -237]);
    // the window, and the street outside
    this.flat(230, 170, new THREE.MeshBasicMaterial({ map: picture(460, 340, (g) => {
      const s = g.createLinearGradient(0, 0, 0, 340);
      s.addColorStop(0, "#a8dcf8");
      s.addColorStop(1, "#f4f8f0");
      g.fillStyle = s;
      g.fillRect(0, 0, 460, 340);
      [["#e8b8a0", 0, 90, 130], ["#f0dcb0", 130, 60, 120], ["#b8c8d8", 250, 110, 110], ["#e0a8a0", 360, 70, 100]].forEach(([c, x, y, w]) => {
        g.fillStyle = c;
        g.fillRect(x, y, w, 300);
        g.fillStyle = "rgba(255,255,255,.7)";
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g.fillRect(x + 14 + i * (w / 3.2), y + 24 + j * 52, 18, 28);
      });
      g.fillStyle = "#70b070";
      for (let i = 0; i < 9; i++) {
        g.beginPath();
        g.arc(i * 60, 340, 44, 0, 7);
        g.fill();
      }
    }) }), [-160, 215, -238]);
    for (const [w, h, x, y] of [[242, 8, -160, 303], [250, 9, -160, 127], [8, 180, -278, 215], [8, 180, -42, 215], [5, 176, -160, 215], [236, 5, -160, 240]]) this.box(w, h, 7, 0xfffaf0, [x, y, -236]);
    // the menu
    this.flat(130, 100, picture(390, 300, (g) => {
      g.fillStyle = "#2c3a36";
      g.fillRect(0, 0, 390, 300);
      g.strokeStyle = "#a8784a";
      g.lineWidth = 16;
      g.strokeRect(0, 0, 390, 300);
      g.fillStyle = "#f8f4e8";
      g.textAlign = "center";
      g.font = "italic bold 36px Georgia, serif";
      g.fillText("Ribbon Café", 195, 62);
      g.font = "24px Georgia, serif";
      ["Hot milk with honey", "Strawberry shortcake", "Omelette rice", "Matcha parfait"].forEach((t, i) => g.fillText(t, 195, 112 + i * 42));
    }), [120, 232, -237]);
    // the counter and the cakes
    this.box(330, 98, 56, this.boards("#b07848", "#9a6438", 2, [1, 1]), [250, 49, -180], [0, 0, 0], { cast: true });
    this.box(344, 6, 66, 0xf8f0e4, [250, 101, -180]);
    this.box(110, 40, 40, new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.05 }), [168, 124, -180]);
    [[0xf8c0cc, 140], [0xf8f0e0, 168], [0x7a4a30, 196]].forEach(([c, x]) => {
      this.rod(10, 11, c, [x, 111, -180]);
      this.lamp(2.6, 0xe03040, [x, 118.5, -180]);
    });
    for (const x of [-130, 0, 130, 260]) {
      this.rod(0.8, 90, 0x4a3a30, [x, 345, -150]);
      this.rod(19, 17, 0xe07a70, [x, 296, -150], [0, 0, 0], {}, 5);
      this.lamp(8, 0xfff0c0, [x, 288, -150]);
    }
    // a table for two
    const t = [-128, -92];
    this.rod(40, 4, 0xfaf4ea, [t[0], 84, t[1]], [0, 0, 0], { cast: true });
    this.rod(3.2, 82, 0x5a4a40, [t[0], 42, t[1]], [0, 0, 0], { cast: true });
    this.rod(22, 3, 0x5a4a40, [t[0], 1.5, t[1]]);
    this.rod(7, 9, 0xffffff, [t[0] - 12, 91, t[1] + 6], [0, 0, 0], {}, 9);
    this.rod(13, 1.4, 0xffffff, [t[0] - 12, 87, t[1] + 6]);
    this.rod(4, 16, 0x8ac0d0, [t[0] + 14, 94, t[1] - 6], [0, 0, 0], {}, 3);
    this.bunch([t[0] + 14, 108, t[1] - 6], 9, [0x5a9a58, 0xf8a0b8], 12);
    this.chair(-196, -110, 1.2, 0xe07a70);
  }
  chair(x, z, turn, c) {
    const g = new THREE.Group();
    g.add(this.rod(21, 5, c, [0, 52, 0], [0, 0, 0], { cast: true }));
    for (const [u, v] of [[-14, -14], [14, -14], [-14, 14], [14, 14]]) g.add(this.rod(1.6, 52, 0x5a4a40, [u, 26, v], [0, 0, 0], { cast: true }));
    g.add(this.add(new THREE.TorusGeometry(19, 1.8, 8, 30, PI), 0x5a4a40, [0, 78, -18]), this.rod(1.8, 28, 0x5a4a40, [-19, 65, -18]), this.rod(1.8, 28, 0x5a4a40, [19, 65, -18]));
    g.position.set(x, 0, z);
    g.rotation.y = turn;
    this.group.add(g);
  }
  #bedroom(light) {
    light(1.9, 0xffe4c4, 1.15, 0xe8dcf8, 0xc09890, 0.9, 0xb8c0ff);
    this.stage.scene.background = new THREE.Color(0xc8b8dc);
    this.floor(this.boards("#c89a70", "#b48458"), 1400, 1400);
    this.flat(1400, 480, picture(256, 256, (g) => {
      g.fillStyle = "#d4c4e8";
      g.fillRect(0, 0, 256, 256);
      g.fillStyle = "#e6daf4";
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
        g.beginPath();
        g.arc(i * 32 + (j % 2) * 16 + 8, j * 32 + 16, 3.4, 0, 7);
        g.fill();
      }
    }, [11, 4]), [0, 240, -220]);
    this.box(1400, 18, 5, 0xfffaf8, [0, 9, -217]);
    this.rod(92, 1.6, picture(256, 256, (g) => {
      ["#f8e4ec", "#f0b8cc", "#f8e4ec", "#e89ab8", "#fbf0f4"].forEach((c, i) => {
        g.fillStyle = c;
        g.beginPath();
        g.arc(128, 128, 128 - i * 24, 0, 7);
        g.fill();
      });
    }), [0, 0.1, 0]).position.y = -0.75;
    // the bed
    this.box(190, 34, 130, 0xfaf4f0, [-215, 26, -145], [0, 0, 0], { cast: true });
    this.box(196, 20, 134, picture(256, 128, (g) => {
      for (let i = 0; i < 16; i++) for (let j = 0; j < 8; j++) {
        g.fillStyle = ["#f8c8d8", "#fdf0f4", "#c8d8f8", "#f8f0d0"][(i * 3 + j * 5) % 4];
        g.fillRect(i * 16, j * 16, 16, 16);
      }
    }), [-200, 50, -143], [0, 0, 0], { cast: true });
    this.box(10, 104, 136, 0xf4e8e4, [-316, 52, -145]);
    for (const z of [-178, -122]) this.add(new THREE.SphereGeometry(24, 18, 12), 0xffffff, [-276, 66, z]).scale.set(0.9, 0.5, 1.05);
    this.bear(-170, 60, -120);
    // the window, with the moon in it
    this.flat(130, 150, new THREE.MeshBasicMaterial({ map: picture(260, 300, (g) => {
      const s = g.createLinearGradient(0, 0, 0, 300), r = seeded(4);
      s.addColorStop(0, "#28306a");
      s.addColorStop(1, "#6a6ab0");
      g.fillStyle = s;
      g.fillRect(0, 0, 260, 300);
      g.fillStyle = "#fffbe8";
      for (let i = 0; i < 40; i++) g.fillRect(r() * 260, r() * 220, 2, 2);
      g.beginPath();
      g.arc(180, 80, 30, 0, 7);
      g.fill();
      g.fillStyle = "#34407c";
      for (let i = 0; i < 7; i++) g.fillRect(i * 40, 230 + 30 * r(), 38, 100);
    }) }), [92, 200, -218]);
    for (const [w, h, x, y] of [[142, 7, 92, 277], [150, 8, 92, 123], [7, 156, 26, 200], [7, 156, 158, 200], [4, 150, 92, 200], [130, 4, 92, 205]]) this.box(w, h, 6, 0xfffaf8, [x, y, -216]);
    for (const x of [6, 178]) this.curtain(x, -208, 52, 190, 0xf0a8c0, 0, 195, 4);
    // a chest of drawers, and a lamp on it
    this.box(120, 84, 48, 0xfaf0ea, [255, 42, -180], [0, 0, 0], { cast: true });
    for (let j = 0; j < 3; j++) {
      this.box(108, 22, 2, 0xf4e2da, [255, 16 + j * 26, -155.5]);
      for (const x of [230, 280]) this.lamp(2.4, 0xd8a850, [x, 16 + j * 26, -153]);
    }
    this.rod(9, 5, 0xe0b080, [236, 87, -180]);
    this.rod(2, 26, 0xe0b080, [236, 100, -180]);
    this.add(new THREE.CylinderGeometry(12, 20, 24, 28, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe8b8, side: THREE.DoubleSide }), [236, 122, -180]);
    [0xe07a8a, 0x7ab0d0, 0xf0c860, 0x8ac090].forEach((c, i) => this.box(7, 28 - i * 2, 20, c, [272 + i * 8, 98 - i, -182]));
    // fairy lights
    const n = 30, bulbs = [];
    for (let i = 0; i < n; i++) {
      const x = -330 + (i / (n - 1)) * 660, y = 318 - 24 * abs(sin((i / (n - 1)) * PI * 4));
      bulbs.push(this.lamp(3.4, [0xffe08a, 0xffa8c0, 0xa8d8ff, 0xc8f0a8][i % 4], [x, y, -212]));
    }
    this.movers.push((dt, t) => bulbs.forEach((b, i) => b.scale.setScalar(0.85 + 0.25 * sin(t * 1.6 + i * 1.7))));
  }
  bear(x, y, z) {
    const s = (r, at, c = 0xb88050) => this.add(new THREE.SphereGeometry(r, 16, 12), { color: c, roughness: 1 }, [x + at[0], y + at[1], z + at[2]], [0, 0, 0], { cast: true });
    s(13, [0, 12, 0]);
    s(10.5, [0, 32, 1]);
    for (const q of [-1, 1]) {
      s(4, [q * 8, 40, 0]);
      s(5, [q * 12, 18, 4]);
      s(6, [q * 9, 3, 11]);
      s(1.3, [q * 4, 34, 10.6], 0x201418);
    }
    s(4.4, [0, 29, 9], 0xecc8a0);
    s(1.5, [0, 31, 13], 0x201418);
  }
  #church(light) {
    light(2.2, 0xfff2dc, 1.35, 0xf4f0ff, 0xc8b0a0, 1.1, 0xffe8c0);
    this.stage.scene.background = new THREE.Color(0xe4dcd0);
    this.floor(picture(256, 256, (g) => {
      const r = seeded(3);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        const v = 205 + r() * 22;
        g.fillStyle = `rgb(${v},${v - 8},${v - 20})`;
        g.fillRect(i * 64, j * 64, 63, 63);
      }
    }, [8, 8]), 1400, 1400, 0, { roughness: 0.5 });
    this.flat(110, 1400, { color: 0xb02a3a, roughness: 1 }, [0, 0.25, 440], [-PI / 2, 0, 0]);
    this.flat(1400, 560, { color: 0xeee6da }, [0, 280, -330]);
    // the window
    const R = seeded(8), glass = picture(440, 720, (g) => {
      g.beginPath();
      g.moveTo(0, 720);
      g.lineTo(0, 260);
      g.quadraticCurveTo(10, 90, 220, 0);
      g.quadraticCurveTo(430, 90, 440, 260);
      g.lineTo(440, 720);
      g.clip();
      g.fillStyle = "#4a4458";
      g.fillRect(0, 0, 440, 720);
      const hues = ["#e85a6a", "#f4c040", "#4a8ae0", "#58b888", "#a070d8", "#f08a40", "#80c8f0"];
      for (let j = 0; j < 15; j++) for (let i = 0; i < 9; i++) {
        g.fillStyle = hues[Math.floor(R() * 7)];
        g.globalAlpha = 0.92;
        g.beginPath();
        g.moveTo(i * 49 + 25, j * 49 + 3);
        g.lineTo(i * 49 + 46, j * 49 + 25);
        g.lineTo(i * 49 + 25, j * 49 + 46);
        g.lineTo(i * 49 + 3, j * 49 + 25);
        g.fill();
        g.globalAlpha = 0.6;
        g.beginPath();
        g.arc(i * 49, j * 49, 8, 0, 7);
        g.fill();
      }
      g.globalAlpha = 1;
      for (let k = 0; k < 12; k++) {
        g.save();
        g.translate(220, 230);
        g.rotate((k / 12) * TAU);
        g.fillStyle = hues[k % 7];
        g.beginPath();
        g.ellipse(0, -84, 22, 44, 0, 0, 7);
        g.fill();
        g.lineWidth = 6;
        g.strokeStyle = "#4a4458";
        g.stroke();
        g.restore();
      }
      g.fillStyle = "#fff0b0";
      g.beginPath();
      g.arc(220, 230, 40, 0, 7);
      g.fill();
    });
    this.flat(170, 278, new THREE.MeshBasicMaterial({ map: glass, transparent: true }), [0, 285, -327]);
    for (const s of [-1, 1]) this.flat(92, 220, new THREE.MeshBasicMaterial({ map: glass.clone(), transparent: true }), [s * 215, 260, -327]);
    // columns, pews, flowers and candles
    for (const s of [-1, 1]) {
      for (const [x, z] of [[122, -255], [300, -210]]) {
        this.rod(15, 420, 0xf4eee4, [s * x, 210, z], [0, 0, 0], { cast: true });
        this.rod(21, 16, 0xe8e0d2, [s * x, 8, z]);
      }
      for (const z of [-120, -30, 60]) {
        this.box(190, 8, 34, 0x9a6438, [s * 178, 48, z], [0, 0, 0], { cast: true });
        this.box(190, 52, 5, 0x8a562e, [s * 178, 76, z - 18], [-0.08, 0, 0], { cast: true });
        this.box(6, 98, 44, 0x7c4a26, [s * 84, 49, z - 3], [0, 0, 0], { cast: true });
        this.bunch([s * 82, 94, z + 14], 10, [0x78a878, 0xfff4f0, 0xf8c0cc], 10, 5 + z + 200);
      }
      this.rod(2, 120, 0xd8a850, [s * 72, 60, -230]);
      this.rod(3, 20, 0xfffaf0, [s * 72, 130, -230]);
      this.lamp(3.4, 0xffd870, [s * 72, 144, -230]).scale.y = 1.6;
    }
    this.box(120, 80, 40, 0xfcf8f2, [0, 40, -275]);
    this.bunch([0, 96, -275], 26, [0x78a878, 0xffffff, 0xf4b0c0], 30);
  }
  #street(light, name) {
    const night = /night/.test(name), rain = /rain/.test(name), snow = /snow/.test(name), r = seeded(6), { scene } = this.stage;
    if (night) {
      light(1.7, 0xffe0c0, 1.05, 0x8890d8, 0x604858, 1.8, 0xff90c0, 0.5);
      this.#sky([[0, "#0e1234"], [0.6, "#2a2858"], [1, "#54407a"]]);
    } else if (rain) {
      light(1.3, 0xe4ecf4, 1.7, 0xc8d4e0, 0x707880, 0.7, 0xdce8ff, 0.6);
      this.#sky([[0, "#7c8a98"], [1, "#b4bfc8"]]);
      scene.fog = new THREE.Fog(0xaab6c0, 500, 1700);
    } else if (snow) {
      light(1.6, 0xfff4ec, 1.75, 0xe4ecfc, 0xd4dcec, 0.8, 0xf0f4ff, 0.55);
      this.#sky([[0, "#a4b4cc"], [1, "#e4e8f0"]]);
      scene.fog = new THREE.Fog(0xd4dce8, 560, 1900);
    } else {
      light(2.8, 0xfff4e0, 1.45, 0xd0e8ff, 0xc8b8a8, 0.8);
      this.#sky([[0, "#5cb0ee"], [0.7, "#bfe4f8"], [1, "#eef6f4"]]);
    }
    const slab = snow ? ["#f4f8fd", "#eaf0f8"] : night ? ["#5a5468", "#4e485c"] : rain ? ["#5c666e", "#525c66"] : ["#d4ccc2", "#c8c0b6"];
    this.floor(picture(256, 256, (g) => {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        g.fillStyle = slab[(i * 3 + j * 5 + Math.floor(r() * 2)) % 2];
        g.fillRect(i * 64, j * 64, 64, 64);
        g.strokeStyle = snow ? "rgba(200,212,232,.5)" : "rgba(40,30,40,.25)";
        g.strokeRect(i * 64, j * 64, 64, 64);
      }
    }, [9, 9]), 1500, 1500, 0, rain ? { roughness: 0.12, metalness: 0.15 } : {});
    // the shops
    const shops = [["#e8a088", "BOOKS", "#7a3a3a", ["#e05a50", "#fff4e4"]], ["#f0dca8", "Petal Boutique", "#b04a70", ["#f090b0", "#fff"]], ["#a8c4cc", "BAKERY", "#3a5a6a", ["#4a90a8", "#fff"]], ["#d8b0c4", "GORO'S", "#5a3a6a", ["#8a6ab8", "#fff"]]];
    shops.forEach(([wall, sign, ink, awn], i) => {
      const w = 220, x = (i - 1.5) * w, lit = night || rain, face = picture(440, 880, (g) => {
        g.fillStyle = night ? `color-mix(in srgb, ${wall} 38%, #1c1838)` : rain ? `color-mix(in srgb, ${wall} 72%, #66707c)` : wall;
        g.fillRect(0, 0, 440, 880);
        g.fillStyle = "rgba(60,30,30,.09)";
        for (let b = 0; b < 44; b++) for (let c = 0; c < 9; c++) if (r() > 0.45) g.fillRect(c * 50 + (b % 2) * 25, b * 20, 47, 17);
        for (let a = 0; a < 3; a++) for (let c = 0; c < 3; c++) { // windows upstairs
          const X = 40 + c * 132, Y = 40 + a * 158;
          g.fillStyle = night ? "#e8dcd0" : "#fffaf2";
          g.fillRect(X - 7, Y - 7, 104, 124);
          g.fillStyle = lit && (a + c + i) % 3 ? "#ffd888" : night ? "#2a3060" : "#9ac4d8";
          g.fillRect(X, Y, 90, 110);
          g.fillStyle = night ? "#e8dcd0" : "#fffaf2";
          g.fillRect(X + 42, Y, 6, 110);
          g.fillRect(X, Y + 50, 90, 6);
        }
        g.fillStyle = ink; // the shop
        g.fillRect(0, 540, 440, 340);
        g.fillStyle = "#fff6e4";
        g.font = "bold 36px Georgia, serif";
        g.textAlign = "center";
        g.fillText(sign, 220, 584);
        const s = g.createLinearGradient(0, 640, 0, 860);
        s.addColorStop(0, lit ? "#fff0b8" : "#d8ecf0");
        s.addColorStop(1, lit ? "#f8c070" : "#a0c0cc");
        g.fillStyle = s;
        g.fillRect(24, 640, 250, 200);
        g.fillRect(306, 640, 110, 240);
        const goods = i === 2 ? ["#d89850", "#b87038", "#f0d8a0", "#e8b468", "#c88848", "#fbf0dc"] : i === 1 ? ["#f8a0b8", "#fff4f0", "#d8b0e8", "#f8d8a0", "#e87098", "#b8d8f0"] : ["#d84a5a", "#4a80c0", "#f0b840", "#58a070", "#a868b8", "#f4f0e8"];
        for (let q = 0; q < 11; q++) {
          g.fillStyle = goods[q % 6];
          const h = 34 + r() * 60;
          g.fillRect(36 + q * 21, 840 - h, 17, h);
        }
        g.fillStyle = "#e8c060";
        g.fillRect(314, 760, 7, 26);
      });
      this.flat(w, 440, new THREE.MeshStandardMaterial({ map: face, roughness: 0.9, emissive: lit ? 0xffffff : 0, emissiveMap: lit ? face : null, emissiveIntensity: night ? 0.6 : 0.15 }), [x, 220, -300]);
      const canopy = this.box(w * 0.94, 3, 58, picture(440, 16, (g) => {
        for (let q = 0; q < 14; q++) {
          g.fillStyle = awn[q % 2];
          g.fillRect(q * 31.5, 0, 32, 16);
        }
      }), [x, 121, -272], [0.42, 0, 0], { cast: true });
      if (snow) this.box(w * 0.94, 5, 56, 0xffffff, [x, 125, -272], [0.42, 0, 0]);
      canopy.receiveShadow = true;
    });
    this.box(1500, 5, 150, snow ? 0xf4f8fd : night ? 0x6a647a : rain ? 0x6a747c : 0xe4dcd2, [0, 0, -270]);
    // lamp posts, and a tree in a tub
    for (const x of [-168, 178]) {
      this.rod(3, 270, 0x2c3440, [x, 135, -170], [0, 0, 0], { cast: true });
      this.rod(8, 14, 0x2c3440, [x, 7, -170]);
      this.lamp(13, night || rain || snow ? 0xfff0c0 : 0xf8f8f4, [x, 280, -170]);
      this.rod(15, 6, 0x2c3440, [x, 294, -170], [0, 0, 0], {}, 3);
      if (snow) this.rod(13, 4, 0xffffff, [x, 299, -170], [0, 0, 0], {}, 3);
      if (night) {
        const g = this.add(new THREE.SphereGeometry(40, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffd890, transparent: true, opacity: 0.12, depthWrite: false }), [x, 280, -170]);
        g.receiveShadow = false;
      }
    }
    this.rod(18, 34, 0xb8603c, [-236, 17, -190], [0, 0, 0], { cast: true }, 23);
    this.bunch([-236, 78, -190], 40, snow ? [0xf4f8ff, 0x5a7a68] : night ? [0x28483c, 0x386050] : [0x4a9a58, 0x6cb868], 34);
    if (snow || night) for (let i = 0; i < 26; i++) { // lights across the street
      const x = -400 + i * 32, c = [0xffd870, 0xff8a8a, 0x90d0ff, 0xa8f0a0][i % 4];
      this.lamp(4, c, [x, 262 - 26 * abs(sin((i / 26) * PI * 3)), -215]);
    }
    if (snow) {
      const s = (R, y, c = 0xffffff) => this.add(new THREE.SphereGeometry(R, 24, 16), c, [128, y, -110], [0, 0, 0], { cast: true });
      s(27, 22);
      s(19, 60);
      s(13, 87);
      this.add(new THREE.ConeGeometry(2.4, 13, 10), 0xf08030, [126, 87, -92], [PI / 2, 0, 0]);
      for (const d of [-4.5, 4.5]) this.lamp(1.7, 0x201820, [128 + d, 91, -98.2]);
      for (const y of [56, 66]) this.lamp(1.8, 0x201820, [128, y, -91.4]);
      this.rod(14.5, 5, 0xd03848, [128, 76, -110]);
    }
    if (rain || snow) this.#fall(rain);
  }
  #fall(rain) {
    const n = rain ? 900 : 700, r = seeded(12), P = new Float32Array(n * (rain ? 6 : 3)), at = Array.from({ length: n }, () => [(r() - 0.5) * 900, r() * 460, r() * 560 - 260, 0.7 + r() * 0.6]), g = new THREE.BufferGeometry(), a = new THREE.BufferAttribute(P, 3);
    g.setAttribute("position", a);
    const put = (t) => at.forEach(([x, y, z, v], i) => {
      const s = rain ? 620 : 46, Y = (((y - t * s * v) % 460) + 460) % 460, X = rain ? x - Y * 0.05 : x + 13 * sin(t * v + i);
      if (rain) P.set([X, Y, z, X - 0.8, Y + 17, z], i * 6);
      else P.set([X, Y, z], i * 3);
    });
    put(0);
    const m = rain ? new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xe8f2fc, transparent: true, opacity: 0.38 })) : new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 5, transparent: true, opacity: 0.92, depthWrite: false, map: picture(32, 32, (c) => {
      const s = c.createRadialGradient(16, 16, 2, 16, 16, 15);
      s.addColorStop(0, "#fff");
      s.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = s;
      c.fillRect(0, 0, 32, 32);
    }) }));
    m.frustumCulled = false;
    this.group.add(m);
    if (!this.stage.calm) this.movers.push((dt, t) => {
      put(t);
      a.needsUpdate = true;
    });
  }
}
