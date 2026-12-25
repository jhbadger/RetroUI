// Written by tools/port_blobber.py from the Python Blobber's greyhush_art.py: change that instead.
import { $K, $S, $T, $add, $b, $d, $get, $mod, $modn, $mul, $n, $set, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let math, random, texture, T, fbm, overlay, glow_at, cracks, picture, rgb, mix, scale, RAMPS, GLOWS, mats, P, pony_face, pony_side, glasses, drake, noise, rock, arch, hedge_px, timber_plaster, window, _p, owl, frog, _t, moor_px, mist_px, shelves, basalt_px, lh_px;
  math = $req("math");
  $M.math = math;
  random = $req("random");
  $M.random = random;
  texture = $req("textures").texture;
  T = $req("textures").T;
  fbm = $req("textures").fbm;
  overlay = $req("textures").overlay;
  glow_at = $req("textures").glow_at;
  cracks = $req("textures").cracks;
  $M.texture = texture;
  $M.T = T;
  $M.fbm = fbm;
  $M.overlay = overlay;
  $M.glow_at = glow_at;
  $M.cracks = cracks;
  picture = $req("art").picture;
  $M.picture = picture;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  scale = $req("gfx").scale;
  $M.rgb = rgb;
  $M.mix = mix;
  $M.scale = scale;
  RAMPS = $req("songbell_art").RAMPS;
  GLOWS = $req("songbell_art").GLOWS;
  mats = $req("songbell_art").mats;
  P = $req("songbell_art").P;
  pony_face = $req("songbell_art").pony_face;
  pony_side = $req("songbell_art").pony_side;
  glasses = $req("songbell_art").glasses;
  drake = $req("songbell_art").drake;
  noise = $req("songbell_art").noise;
  rock = $req("songbell_art").rock;
  arch = $req("songbell_art").arch;
  hedge_px = $req("songbell_art").hedge_px;
  timber_plaster = $req("songbell_art").timber_plaster;
  window = $req("songbell_art").window;
  $M.RAMPS = RAMPS;
  $M.GLOWS = GLOWS;
  $M.mats = mats;
  $M.P = P;
  $M.pony_face = pony_face;
  $M.pony_side = pony_side;
  $M.glasses = glasses;
  $M.drake = drake;
  $M.noise = noise;
  $M.rock = rock;
  $M.arch = arch;
  $M.hedge_px = hedge_px;
  $M.timber_plaster = timber_plaster;
  $M.window = window;
  RAMPS.update($d(["heather", ["#200c24", "#4a1e4e", "#74367a", "#9c58a2", "#c488c8"], "peat", ["#140c08", "#2e1e14", "#4a3222", "#6a4a34", "#8c6a4e"], "mist", ["#3a3a42", "#5c5c66", "#80808a", "#a6a6ae", "#ccccd2", "#eeeef2"], "greycoat", ["#26262c", "#46464e", "#686870", "#8c8c94", "#b0b0b8", "#d4d4da"], "frog", ["#0e2208", "#1e4410", "#36701c", "#5a9a2c", "#8cc84c"], "heron", ["#22262e", "#444c58", "#6a7484", "#96a0ae", "#c6ccd6", "#f0f2f6"], "kelp", ["#040a0c", "#0c1a20", "#163038", "#244a52", "#3a6a70"], "octo", ["#1e0828", "#3e1250", "#62207a", "#8a38a2", "#b460c8", "#dca0ec"], "crab", ["#3a0c06", "#6e1c0e", "#a2341c", "#cc5a34", "#ec8a5a"], "eel", ["#2a4a5a", "#5a8a9a", "#8ab8c6", "#b8e0ea", "#e8fcff"], "basalt", ["#0c0a0c", "#1c1a1e", "#2e2a30", "#443e46", "#5e5660"], "brass", ["#2a1a04", "#5a3c0a", "#8a6214", "#ba8c26", "#e4ba48", "#fff0a0"], "sooty", ["#141214", "#2c2828", "#4a4444", "#6a6262", "#8e8484"], "paper", ["#4a3e2a", "#867456", "#b8a684", "#ddd0b0", "#f6eed8"]]));
  GLOWS.update(new $S(["lava", "sunfire", "wispgreen", "lampglow"]));
  $set(RAMPS, "lava", ["#4a0800", "#a01c00", "#e05000", "#ff9a10", "#ffe070"]);
  $set(RAMPS, "sunfire", ["#6a1800", "#c04a00", "#ff8a10", "#ffc840", "#fff4b0", "#ffffff"]);
  $set(RAMPS, "wispgreen", ["#0a3a20", "#1a7040", "#40b070", "#90f0b0", "#e8fff0"]);
  $set(RAMPS, "lampglow", ["#5a4000", "#a07a10", "#e0b030", "#fff080", "#ffffe0"]);
  _p = $K(picture, null, ["pony_pip", 100, 90], {height: 0.42})((p) => {
    mats(p);
    $K(pony_side, null, [p, 10, 86, 0.75, "peach", "manered"], {eye: "eyeblue"});
    $K(p.ellipse, p, [66, 46, 6, 4, "white"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["pony_dandelion", 100, 90], {height: 0.5})((p) => {
    mats(p);
    $K(pony_side, null, [p, 6, 86, 0.82, "butter", "manewhite"], {kind: "pegasus", eye: "eyeamber"});
    $K(p.ellipse, p, [40, 44, 22, 12, "sky"], {lum: 0.55, tex: 0.3});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["pony_sleeper", 100, 90], {height: 0.55})((p) => {
    let k;
    mats(p);
    $K(pony_side, null, [p, 4, 86, 0.9, "greycoat", "mist"], {eye: "eyeviolet"});
    for (let $3 = 0, $3e = 3; $3 < $3e; $3 += 1) {
      k = $3;
      $K(p.circle, p, [(86 + (k * 5)), (6 - (k * 4)), (2 + k), "mist"], {lum: 0.8});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["pony_pumice", 100, 90], {height: 0.55})((p) => {
    mats(p);
    $K(pony_side, null, [p, 4, 86, 0.9, "sooty", "manered"], {eye: "eyeamber"});
    $K(p.ellipse, p, [52, 52, 22, 14, "peat"], {lum: 0.55});
    $K(p.rect, p, [72, 12, 14, 5, "brass"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = picture("sleeper", 180, 150)((p) => {
    let k, r;
    mats(p);
    $K(pony_side, null, [p, 178, 132, 0.95, "mist", "greycoat"], {kind: "pegasus", flip: true, eye: "eyeviolet"});
    $K(pony_side, null, [p, 92, 140, 1.0, "greycoat", "mist"], {flip: true});
    for (let $7 = 0, $7e = 10; $7 < $7e; $7 += 1) {
      k = $7;
      r = random.Random(k);
      $K(p.ellipse, p, [r.uniform(10, 170), r.uniform(128, 146), r.uniform(14, 26), r.uniform(3, 6), "mist"], {lum: (0.75 + $mul(0.15, r.random()))});
    }
    for (let $9 = 0, $9e = 3; $9 < $9e; $9 += 1) {
      k = $9;
      $K(p.circle, p, [(8 + (k * 6)), (40 - (k * 7)), (2 + k), "mist"], {lum: 0.85});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["drake_small", 120, 110], {height: 0.7})((p) => {
    mats(p);
    drake(p, 64, 56, 0.6);
    return null;
  });
  $M._p = _p;
  _p = picture("vesper", 190, 180)((p) => {
    let k, r, x0, y0;
    mats(p);
    for (let $11 = 0, $11e = 14; $11 < $11e; $11 += 1) {
      k = $11;
      r = random.Random((k + 40));
      $K(p.ellipse, p, [r.uniform(0, 190), r.uniform(110, 180), r.uniform(16, 34), r.uniform(6, 12), "mist"], {lum: (0.7 + $mul(0.2, r.random()))});
    }
    $K(pony_side, null, [p, 176, 168, 1.6, "greycoat", "mist"], {kind: "unicorn", flip: true, eye: "eyeviolet"});
    for (let $13 = 0, $13e = 9; $13 < $13e; $13 += 1) {
      k = $13;
      r = random.Random((k + 70));
      { const $14 = (64 + (k * 3)), $15 = (58 + (k * 6));
        x0 = $14;
        y0 = $15;
      }
      p.line(x0, y0, ((x0 + 40) + $mul(30, r.random())), ((y0 - 26) + $mul(16, r.random())), "mist", (0.6 + $mul(0.3, r.random())), 1.5);
    }
    $K(p.circle, p, [30, 40, 3, "lampglow"], {lum: 0.5});
    return null;
  });
  $M._p = _p;
  _p = picture("pip_face")((p) => {
    mats(p);
    $K(pony_face, null, [p, "peach", "manered", "eyeblue"], {lashes: true});
    $K(p.circle, p, [104, 26, 9, "white"], {lum: 0.9});
    $K(p.rect, p, [36, 140, 28, 8, "white"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = picture("dandelion_face")((p) => {
    mats(p);
    $K(pony_face, null, [p, "butter", "manewhite", "eyeamber"], {kind: "pegasus", lashes: true});
    $K(p.poly, p, [[[30, 150], [150, 128], [160, 160], [24, 160]], "sky"], {lum: 0.55, tex: 0.3});
    return null;
  });
  $M._p = _p;
  _p = picture("thrift_face")((p) => {
    let k;
    mats(p);
    $K(pony_face, null, [p, "greycoat", "mist", "eyeviolet"], {old: true, lashes: true});
    p.line(68, 70, 90, 70, "greycoat", 0.3, 3);
    for (let $20 = 0, $20e = 3; $20 < $20e; $20 += 1) {
      k = $20;
      $K(p.circle, p, [(130 + (k * 8)), (30 - (k * 8)), (3 + k), "mist"], {lum: 0.85});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("ash_face")((p) => {
    mats(p);
    pony_face(p, "greycoat", "mist", "eyeamber");
    p.line(132, 160, 150, 10, "brass", 0.5, 3);
    $K(p.ellipse, p, [150, 12, 6, 8, "brass"], {lum: 0.45});
    return null;
  });
  $M._p = _p;
  _p = picture("pumice_face")((p) => {
    mats(p);
    $K(pony_face, null, [p, "sooty", "manered", "eyeamber"], {old: true});
    $K(p.rect, p, [60, 30, 50, 8, "peat"], {lum: 0.4});
    $K(p.circle, p, [72, 34, 9, "brass"], {lum: 0.6});
    $K(p.circle, p, [72, 34, 6, "glass"], {lum: 0.7});
    $K(p.circle, p, [96, 34, 9, "brass"], {lum: 0.6});
    $K(p.circle, p, [96, 34, 6, "glass"], {lum: 0.7});
    $K(p.poly, p, [[[44, 140], [140, 130], [150, 160], [36, 160]], "peat"], {lum: 0.5});
    return null;
  });
  $M._p = _p;
  owl = (p, cx, cy, s = 1.0) => {
    let k, sd;
    $K(p.ellipse, p, [cx, $add(cy, $mul(10, s)), $mul(34, s), $mul(44, s), "mist"], {tex: 0.3});
    $K(p.ellipse, p, [cx, $add(cy, $mul(22, s)), $mul(22, s), $mul(28, s), "cream"], {tex: 0.3});
    for (let $31 = 0, $31e = 4; $31 < $31e; $31 += 1) {
      k = $31;
      p.line($sub(cx, $mul(12, s)), $add(cy, $mul((14 + (k * 10)), s)), $add(cx, $mul(12, s)), $add(cy, $mul((16 + (k * 10)), s)), "mist", 0.4, 1);
    }
    for (const $32 of [-1, 1]) {
      sd = $32;
      $K(p.ellipse, p, [$add(cx, $mul($mul(sd, 28), s)), $add(cy, $mul(14, s)), $mul(12, s), $mul(30, s), "greycoat"], {angle: $mul(sd, 0.2)});
      $K(p.poly, p, [[[$add(cx, $mul($mul(sd, 14), s)), $sub(cy, $mul(34, s))], [$add(cx, $mul($mul(sd, 24), s)), $sub(cy, $mul(52, s))], [$add(cx, $mul($mul(sd, 26), s)), $sub(cy, $mul(30, s))]], "mist"], {lum: 0.5});
    }
    p.ellipse(cx, $sub(cy, $mul(26, s)), $mul(30, s), $mul(24, s), "mist");
    for (const $35 of [-1, 1]) {
      sd = $35;
      $K(p.circle, p, [$add(cx, $mul($mul(sd, 13), s)), $sub(cy, $mul(26, s)), $mul(11, s), "cream"], {lum: 0.85});
      $K(p.circle, p, [$add(cx, $mul($mul(sd, 13), s)), $sub(cy, $mul(26, s)), $mul(7, s), "honey"], {lum: 0.75});
      $K(p.circle, p, [$add(cx, $mul($mul(sd, 13), s)), $sub(cy, $mul(26, s)), $mul(4, s), "black"], {lum: 0.1});
      $K(p.circle, p, [$add(cx, $mul($mul(sd, 11), s)), $sub(cy, $mul(28, s)), $mul(1.5, s), "white"], {lum: 1.0});
    }
    $K(p.poly, p, [[[$sub(cx, $mul(4, s)), $sub(cy, $mul(18, s))], [$add(cx, $mul(4, s)), $sub(cy, $mul(18, s))], [cx, $sub(cy, $mul(8, s))]], "honey"], {lum: 0.6});
    for (const $41 of [-1, 1]) {
      sd = $41;
      p.line($add(cx, $mul($mul(sd, 8), s)), $add(cy, $mul(54, s)), $add(cx, $mul($mul(sd, 12), s)), $add(cy, $mul(60, s)), "honey", 0.5, $mul(2, s));
    }
    return null;
  };
  $M.owl = owl;
  _p = $K(picture, null, ["owl", 100, 130], {height: 0.75})((p) => {
    mats(p);
    $K(p.rect, p, [30, 106, 40, 24, "bark"], {lum: 0.5, gradx: -0.3});
    owl(p, 50, 60, 0.85);
    return null;
  });
  $M._p = _p;
  _p = picture("owl_face")((p) => {
    mats(p);
    owl(p, 90, 92, 1.4);
    return null;
  });
  $M._p = _p;
  _p = picture("rook", 140, 110)((p) => {
    let x;
    mats(p);
    $K(p.poly, p, [[[96, 60], [136, 84], [134, 96], [92, 72]], "black"], {lum: 0.4});
    $K(p.ellipse, p, [76, 60, 36, 24, "black"], {tex: 0.1});
    $K(p.ellipse, p, [84, 52, 24, 12, "magpieblue"], {lum: 0.35, angle: 0.3});
    p.circle(42, 40, 16, "black");
    $K(p.poly, p, [[[30, 38], [4, 48], [30, 50]], "cream"], {lum: 0.55});
    $K(p.circle, p, [40, 34, 3, "white"], {lum: 0.9});
    $K(p.circle, p, [40, 34, 1.6, "black"], {lum: 0.1});
    for (const $49 of [70, 84]) {
      x = $49;
      p.line(x, 80, (x - 2), 100, "black", 0.3, 2);
    }
    return null;
  });
  $M._p = _p;
  _p = picture("mistling", 130, 120)((p) => {
    let sd;
    mats(p);
    $K(p.chain, p, [[[64, 110], [56, 90], [70, 70], [62, 50]], 6, 20, "mist"], {tex: 0.2});
    $K(p.circle, p, [62, 44, 24, "mist"], {lum: 0.8});
    for (const $52 of [-1, 1]) {
      sd = $52;
      $K(p.circle, p, [(62 + $mul(sd, 10)), 40, 8, "white"], {lum: 0.95});
      $K(p.circle, p, [(62 + $mul(sd, 10)), 42, 5, "black"], {lum: 0.1});
      $K(p.circle, p, [(60 + $mul(sd, 10)), 39, 1.8, "white"], {lum: 1.0});
    }
    $K(p.ellipse, p, [62, 58, 6, 4, "mouth"], {lum: 0.3});
    for (const $57 of [-1, 1]) {
      sd = $57;
      $K(p.chain, p, [[[(62 + $mul(sd, 20)), 54], [(62 + $mul(sd, 40)), 66], [(62 + $mul(sd, 46)), 56]], 4, 1, "mist"], {lum: 0.7});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("bogle", 140, 130)((p) => {
    let sd;
    mats(p);
    for (const $59 of [-1, 1]) {
      sd = $59;
      p.limb((70 + $mul(sd, 14)), 96, (70 + $mul(sd, 18)), 124, 6, 5, "peat");
      p.ellipse((70 + $mul(sd, 22)), 126, 10, 4, "peat");
    }
    $K(p.ellipse, p, [70, 84, 26, 24, "moss"], {tex: 0.3});
    for (const $61 of [-1, 1]) {
      sd = $61;
      p.limb((70 + $mul(sd, 22)), 76, (70 + $mul(sd, 40)), 94, 5, 4, "peat");
    }
    $K(p.ellipse, p, [70, 50, 26, 24, "peat"], {tex: 0.2});
    for (const $63 of [-1, 1]) {
      sd = $63;
      $K(p.poly, p, [[[(70 + $mul(sd, 22)), 46], [(70 + $mul(sd, 42)), 34], [(70 + $mul(sd, 26)), 56]], "peat"], {lum: 0.55});
    }
    $K(p.ellipse, p, [70, 26, 32, 10, "moss"], {tex: 0.4});
    $K(p.poly, p, [[[52, 26], [70, -4], [88, 26]], "moss"], {lum: 0.55, tex: 0.4});
    for (const $67 of [-1, 1]) {
      sd = $67;
      $K(p.circle, p, [(70 + $mul(sd, 10)), 46, 6, "eyeamber"], {lum: 0.7});
      $K(p.circle, p, [(70 + $mul(sd, 10)), 46, 3, "black"], {lum: 0.1});
    }
    $K(p.ellipse, p, [70, 58, 6, 8, "peat"], {lum: 0.7});
    p.line(58, 66, 82, 64, "mouth", 0.3, 2);
    p.line(78, 64, 84, 60, "mouth", 0.3, 2);
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["heather", 120, 40], {height: 0.2})((p) => {
    let k, r, x;
    mats(p);
    for (let $71 = 0, $71e = 16; $71 < $71e; $71 += 1) {
      k = $71;
      r = random.Random(k);
      x = (8 + (k * 7));
      $K(p.ellipse, p, [x, 30, 8, (8 + $mul(4, r.random())), "heather"], {lum: (0.4 + $mul(0.3, r.random())), tex: 0.4});
    }
    $K(p.ellipse, p, [60, 36, 58, 4, "peat"], {lum: 0.3});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["thorn", 110, 150], {height: 1.1})((p) => {
    let x, y, rx, k, r;
    mats(p);
    $K(p.limb, p, [56, 150, 52, 70, 7, 4, "peat"], {tex: 0.3});
    p.limb(52, 90, 24, 50, 3, 2, "peat");
    p.limb(54, 80, 90, 44, 3, 2, "peat");
    for (const $75 of [[30, 44, 22], [70, 30, 28], [92, 46, 16], [50, 54, 20]]) {
      const $76 = $u($75);
      x = $76[0];
      y = $76[1];
      rx = $76[2];
      $K(p.ellipse, p, [x, y, rx, $mul(rx, 0.7), "moss"], {tex: 0.4});
    }
    for (let $78 = 0, $78e = 10; $78 < $78e; $78 += 1) {
      k = $78;
      r = random.Random(k);
      $K(p.circle, p, [r.uniform(14, 100), r.uniform(20, 64), 1.5, "white"], {lum: 0.95});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["verse_stone", 80, 120], {height: 1.0})((p) => {
    let k;
    mats(p);
    $K(p.poly, p, [[[14, 118], [20, 10], [40, 2], [62, 12], [68, 118]], "mist"], {lum: 0.5, gradx: -0.4, tex: 0.2});
    for (let $81 = 0, $81e = 6; $81 < $81e; $81 += 1) {
      k = $81;
      p.line(26, (30 + (k * 12)), 56, (30 + (k * 12)), "greycoat", 0.25, 1.5);
    }
    $K(p.circle, p, [40, 18, 5, "lampglow"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["bigstone", 110, 170], {height: 1.5})((p) => {
    let k, y, j;
    mats(p);
    $K(p.poly, p, [[[14, 168], [22, 20], [54, 2], [86, 18], [96, 168]], "mist"], {lum: 0.5, gradx: -0.4, tex: 0.25});
    for (let $84 = 0, $84e = 9; $84 < $84e; $84 += 1) {
      k = $84;
      y = (34 + (k * 14));
      for (let $85 = 0, $85e = 4; $85 < $85e; $85 += 1) {
        j = $85;
        $K(p.circle, p, [((30 + (j * 14)) + ($modn(k, 2) * 6)), y, 2, "greycoat"], {lum: 0.25});
      }
      p.line(26, (y + 4), 84, (y + 4), "greycoat", 0.3, 1);
    }
    $K(p.ellipse, p, [56, 166, 50, 6, "moss"], {lum: 0.4});
    return null;
  });
  $M._p = _p;
  frog = (p, cx, cy, s = 1.0) => {
    let sd, k, r;
    for (const $88 of [-1, 1]) {
      sd = $88;
      p.ellipse($add(cx, $mul($mul(sd, 34), s)), $add(cy, $mul(26, s)), $mul(22, s), $mul(10, s), "frog");
    }
    $K(p.ellipse, p, [cx, cy, $mul(44, s), $mul(32, s), "frog"], {tex: 0.2});
    $K(p.ellipse, p, [cx, $add(cy, $mul(16, s)), $mul(30, s), $mul(16, s), "butter"], {lum: 0.6});
    for (const $91 of [-1, 1]) {
      sd = $91;
      p.circle($add(cx, $mul($mul(sd, 22), s)), $sub(cy, $mul(26, s)), $mul(12, s), "frog");
      $K(p.circle, p, [$add(cx, $mul($mul(sd, 22), s)), $sub(cy, $mul(26, s)), $mul(8, s), "honey"], {lum: 0.7});
      $K(p.rect, p, [$sub($add(cx, $mul($mul(sd, 22), s)), $mul(6, s)), $sub(cy, $mul(27, s)), $mul(12, s), $mul(3, s), "black"], {lum: 0.1});
    }
    p.line($sub(cx, $mul(30, s)), $sub(cy, $mul(2, s)), $add(cx, $mul(30, s)), $sub(cy, $mul(2, s)), "mouth", 0.3, $mul(2, s));
    for (let $94 = 0, $94e = 6; $94 < $94e; $94 += 1) {
      k = $94;
      r = random.Random(k);
      $K(p.circle, p, [$add(cx, $mul(r.uniform(-30, 30), s)), $add(cy, $mul(r.uniform(-20, 0), s)), $mul(3, s), "moss"], {lum: 0.4});
    }
    return null;
  };
  $M.frog = frog;
  _p = $K(picture, null, ["frog", 150, 110], {height: 0.5})((p) => {
    mats(p);
    $K(p.ellipse, p, [75, 96, 66, 12, "frog"], {lum: 0.35, tex: 0.3});
    frog(p, 75, 64, 1.0);
    return null;
  });
  $M._p = _p;
  _p = picture("heron", 140, 190)((p) => {
    let x;
    mats(p);
    for (const $97 of [60, 76]) {
      x = $97;
      p.line(x, 120, (x + 2), 186, "honey", 0.45, 2.5);
    }
    $K(p.ellipse, p, [72, 100, 30, 26, "heron"], {tex: 0.15});
    $K(p.poly, p, [[[92, 90], [136, 130], [100, 116]], "heron"], {lum: 0.35});
    p.chain([[60, 86], [46, 60], [60, 36], [50, 20]], 7, 5, "heron");
    $K(p.ellipse, p, [46, 18, 12, 9, "heron"], {lum: 0.8});
    p.line(44, 14, 70, 10, "black", 0.2, 2);
    $K(p.poly, p, [[[36, 16], [2, 22], [36, 22]], "honey"], {lum: 0.6});
    $K(p.circle, p, [44, 16, 2.5, "honey"], {lum: 0.8});
    $K(p.circle, p, [44, 16, 1.2, "black"], {lum: 0.1});
    return null;
  });
  $M._p = _p;
  _p = picture("wisp", 120, 120)((p) => {
    let k, r, x, y;
    mats(p);
    for (let $104 = 0, $104e = 4; $104 < $104e; $104 += 1) {
      k = $104;
      r = random.Random(k);
      { const $105 = (20 + (k * 26)), $106 = (40 + $mul(30, r.random()));
        x = $105;
        y = $106;
      }
      $K(p.circle, p, [x, y, 14, "wispgreen"], {lum: 0.35});
      $K(p.circle, p, [x, y, 9, "wispgreen"], {lum: 0.7});
      $K(p.circle, p, [x, y, 4, "wispgreen"], {lum: 1.0});
      $K(p.chain, p, [[[x, (y + 10)], [(x + 6), (y + 24)], [(x - 2), (y + 36)]], 4, 1, "wispgreen"], {lum: 0.4});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("snapper", 180, 120)((p) => {
    let x, y;
    mats(p);
    $K(p.ellipse, p, [100, 70, 66, 40, "moss"], {tex: 0.35});
    for (const $112 of [[76, 56], [104, 48], [128, 62], [96, 76], [122, 84]]) {
      const $113 = $u($112);
      x = $113[0];
      y = $113[1];
      $K(p.poly, p, [[[(x - 14), y], [x, (y - 10)], [(x + 14), y], [(x + 8), (y + 12)], [(x - 8), (y + 12)]], "shell"], {lum: 0.4});
    }
    for (const $115 of [60, 140]) {
      x = $115;
      $K(p.ellipse, p, [x, 104, 16, 10, "kelp"], {lum: 0.6});
    }
    $K(p.limb, p, [40, 80, 22, 70, 14, 12, "kelp"], {lum: 0.6});
    $K(p.ellipse, p, [16, 66, 18, 15, "kelp"], {lum: 0.6});
    $K(p.poly, p, [[[2, 66], [12, 58], [14, 76]], "shell"], {lum: 0.3});
    $K(p.circle, p, [18, 58, 3, "eyeamber"], {lum: 0.7});
    $K(p.chain, p, [[[160, 80], [176, 90]], 5, 2, "kelp"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = picture("kelpie", 190, 170)((p) => {
    let k, r;
    mats(p);
    for (let $122 = 0, $122e = 6; $122 < $122e; $122 += 1) {
      k = $122;
      r = random.Random(k);
      $K(p.ellipse, p, [r.uniform(10, 180), r.uniform(150, 168), 30, 6, "water"], {lum: (0.4 + $mul(0.3, r.random()))});
    }
    $K(pony_side, null, [p, 14, 162, 1.7, "kelp", "manegreen"], {eye: "eyemint"});
    for (let $124 = 0, $124e = 5; $124 < $124e; $124 += 1) {
      k = $124;
      $K(p.chain, p, [[[(120 - (k * 8)), (46 + (k * 10))], [(126 - (k * 8)), (66 + (k * 10))], [(118 - (k * 8)), (84 + (k * 10))]], 2, 1, "frog"], {lum: 0.4});
    }
    for (let $126 = 0, $126e = 6; $126 < $126e; $126 += 1) {
      k = $126;
      $K(p.circle, p, [(30 + (k * 24)), (140 + ($modn(k, 2) * 6)), 2, "water"], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["reedclump", 90, 110], {height: 0.8})((p) => {
    let k, r, x;
    mats(p);
    for (let $128 = 0, $128e = 14; $128 < $128e; $128 += 1) {
      k = $128;
      r = random.Random(k);
      x = ((10 + (k * 5)) + r.uniform(-3, 3));
      p.line(x, 110, (x + r.uniform(-12, 12)), (20 + $mul(30, r.random())), "grass", (0.4 + $mul(0.3, r.random())), 2);
    }
    for (let $129 = 0, $129e = 4; $129 < $129e; $129 += 1) {
      k = $129;
      x = (20 + (k * 16));
      $K(p.ellipse, p, [x, (30 + ($modn(k, 2) * 10)), 4, 10, "peat"], {lum: 0.5});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["willow", 140, 180], {height: 1.5})((p) => {
    let k, x;
    mats(p);
    $K(p.limb, p, [70, 180, 66, 70, 10, 7, "bark"], {tex: 0.3});
    $K(p.ellipse, p, [70, 60, 60, 40, "moss"], {tex: 0.35});
    for (let $133 = 0, $133e = 20; $133 < $133e; $133 += 1) {
      k = $133;
      x = (14 + (k * 6));
      p.line(x, (50 + ($modn(k, 3) * 6)), (x - 2), (130 + ($modn(k, 4) * 10)), "grass", (0.45 + (0.04 * $modn(k, 5))), 1.5);
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["jetty", 140, 60], {height: 0.3})((p) => {
    let x;
    mats(p);
    $K(p.rect, p, [10, 20, 120, 18, "bark"], {lum: 0.55, tex: 0.3});
    for (let $135 = 14, $135e = 130; $135 < $135e; $135 += 14) {
      x = $135;
      p.line(x, 20, x, 38, "bark", 0.3, 1);
    }
    for (const $136 of [18, 120]) {
      x = $136;
      $K(p.rect, p, [x, 36, 8, 22, "bark"], {lum: 0.4});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["boat", 130, 70], {height: 0.4})((p) => {
    mats(p);
    $K(p.poly, p, [[[4, 30], [126, 26], [110, 60], [20, 62]], "bark"], {lum: 0.55, grad: 0.3, tex: 0.2});
    $K(p.rect, p, [20, 30, 92, 6, "bark"], {lum: 0.35});
    $K(p.rect, p, [56, 22, 12, 12, "thatch"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = picture("bookcrab", 150, 110)((p) => {
    let sd, k;
    mats(p);
    for (const $141 of [-1, 1]) {
      sd = $141;
      for (let $142 = 0, $142e = 3; $142 < $142e; $142 += 1) {
        k = $142;
        p.limb((75 + $mul(sd, 20)), 70, (75 + $mul(sd, (50 + (k * 8)))), (96 + (k * 4)), 3, 2, "crab");
      }
      p.limb((75 + $mul(sd, 30)), 60, (75 + $mul(sd, 56)), 40, 5, 4, "crab");
      p.ellipse((75 + $mul(sd, 62)), 34, 12, 9, "crab");
    }
    p.ellipse(75, 72, 30, 16, "crab");
    $K(p.poly, p, [[[30, 62], [75, 20], [120, 62], [75, 70]], "redcap"], {lum: 0.5, tex: 0.2});
    $K(p.poly, p, [[[34, 60], [75, 26], [75, 64]], "paper"], {lum: 0.75});
    p.line(75, 22, 75, 68, "bark", 0.3, 2);
    for (const $145 of [-1, 1]) {
      sd = $145;
      p.line((75 + $mul(sd, 8)), 70, (75 + $mul(sd, 10)), 58, "crab", 0.5, 1.5);
      $K(p.circle, p, [(75 + $mul(sd, 10)), 56, 3, "black"], {lum: 0.1});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("eel", 160, 90)((p) => {
    let pts, x, y, k;
    mats(p);
    pts = (() => {
      const $r = [];
      let k;
      for (let $148 = 0, $148e = 11; $148 < $148e; $148 += 1) {
        k = $148;
        $r.push([(10 + (k * 14)), (46 + (18 * math.sin((k * 0.8))))]);
      }
      return $r;
    })();
    $K(p.chain, p, [pts, 4, 9, "eel"], {tex: 0.1});
    {
      const $150 = $get(pts, -1);
      const $151 = $u($150);
      x = $151[0];
      y = $151[1];
    }
    $K(p.circle, p, [(x - 4), (y - 2), 2, "black"], {lum: 0.1});
    for (let $153 = 0, $153e = 6; $153 < $153e; $153 += 1) {
      k = $153;
      $K(p.circle, p, [$get($get(pts, (k + 2)), 0), $get($get(pts, (k + 2)), 1), 2, "white"], {lum: 1.0});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("octopus", 200, 190)((p) => {
    let k, sd, a, pts;
    mats(p);
    for (let $155 = 0, $155e = 8; $155 < $155e; $155 += 1) {
      k = $155;
      a = (math.pi * (0.1 + ((0.8 * k) / 7)));
      pts = (() => {
        const $r = [];
        let j;
        for (let $157 = 0, $157e = 6; $157 < $157e; $157 += 1) {
          j = $157;
          $r.push([(100 + (((20 + (j * 14)) * math.cos(a)) * ($modn(j, 2) ? 1 : 0.9))), ((110 + ((16 + (j * 12)) * math.sin(a))) + (j * 4))]);
        }
        return $r;
      })();
      $K(p.chain, p, [pts, 11, 3, "octo"], {tex: 0.1});
    }
    $K(p.ellipse, p, [100, 70, 52, 56, "octo"], {tex: 0.1});
    $K(p.poly, p, [[[52, 96], [100, 74], [148, 96], [100, 120]], "rose"], {lum: 0.5, tex: 0.3});
    for (const $161 of [-1, 1]) {
      sd = $161;
      $K(p.ellipse, p, [(100 + $mul(sd, 22)), 80, 13, 15, "cream"], {lum: 0.9});
      $K(p.circle, p, [(100 + $mul(sd, 22)), 82, 7, "black"], {lum: 0.1});
    }
    $K(p.circle, p, [122, 80, 18, "glass"], {lum: 0.75});
    $K(p.circle, p, [122, 80, 15, "eel"], {lum: 0.85});
    p.line(138, 80, 150, 100, "tin", 0.6, 1.5);
    $K(p.rect, p, [20, 120, 30, 20, "redcap"], {lum: 0.5, gradx: -0.3});
    $K(p.rect, p, [150, 130, 30, 22, "sky"], {lum: 0.5, gradx: -0.3});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["bookworm", 110, 100], {height: 0.4})((p) => {
    mats(p);
    $K(p.rect, p, [10, 50, 90, 44, "redcap"], {lum: 0.45, gradx: -0.3});
    $K(p.rect, p, [14, 54, 82, 36, "paper"], {lum: 0.8});
    $K(p.chain, p, [[[30, 70], [44, 56], [58, 40], [66, 30]], 6, 9, "rose"], {tex: 0.1});
    $K(glasses, null, [p, 66, 26, 6], {half: false});
    $K(p.circle, p, [66, 28, 2, "black"], {lum: 0.1});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["archstair", 110, 90], {height: 0.6})((p) => {
    let k;
    mats(p);
    for (let $172 = 0, $172e = 5; $172 < $172e; $172 += 1) {
      k = $172;
      $K(p.rect, p, [(14 + (k * 6)), (20 + (k * 14)), (82 - (k * 12)), 14, "rock"], {lum: (0.75 - (k * 0.1))});
    }
    $K(p.rect, p, [10, 4, 90, 14, "water"], {lum: 0.6, tex: 0.3});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["bookpile", 110, 90], {height: 0.5})((p) => {
    let cols, k, w;
    mats(p);
    cols = ["redcap", "sky", "mint", "butter", "lilac", "peach"];
    for (let $175 = 0, $175e = 7; $175 < $175e; $175 += 1) {
      k = $175;
      w = (70 - ($modn(k, 3) * 8));
      $K(p.rect, p, [(20 + ($modn(k, 2) * 6)), (80 - (k * 10)), w, 9, $get(cols, $modn(k, 6))], {lum: 0.55, gradx: -0.3});
      $K(p.rect, p, [(((20 + ($modn(k, 2) * 6)) + w) - 6), (81 - (k * 10)), 4, 7, "paper"], {lum: 0.8});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["mailsack", 90, 80], {height: 0.45})((p) => {
    let k;
    mats(p);
    $K(p.ellipse, p, [44, 52, 34, 26, "thatch"], {lum: 0.55, tex: 0.2});
    $K(p.poly, p, [[[32, 30], [44, 10], [56, 30]], "thatch"], {lum: 0.5});
    p.line(34, 28, 54, 28, "redcap", 0.6, 3);
    for (let $180 = 0, $180e = 3; $180 < $180e; $180 += 1) {
      k = $180;
      $K(p.rect, p, [(30 + (k * 6)), (46 + (k * 4)), 22, 14, "paper"], {lum: 0.85});
    }
    p.line(30, 54, 60, 58, "redcap", 0.6, 1.5);
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["readingdesk", 140, 100], {height: 0.6})((p) => {
    let x;
    mats(p);
    $K(p.poly, p, [[[14, 40], [126, 40], [134, 56], [6, 56]], "bark"], {lum: 0.6, grad: 0.2});
    for (const $183 of [16, 120]) {
      x = $183;
      $K(p.rect, p, [x, 56, 8, 40, "bark"], {lum: 0.4});
    }
    $K(p.poly, p, [[[40, 40], [70, 30], [100, 40], [70, 48]], "paper"], {lum: 0.85});
    p.line(70, 30, 70, 48, "bark", 0.4, 1);
    return null;
  });
  $M._p = _p;
  _p = picture("salamander", 160, 90)((p) => {
    let pts, x, k, sd;
    mats(p);
    pts = [[150, 60], [130, 50], [100, 54], [70, 52], [44, 48]];
    $K(p.chain, p, [pts, 4, 14, "lava"], {tex: 0.1});
    for (const $187 of [66, 106]) {
      x = $187;
      for (const $188 of [-1, 1]) {
        sd = $188;
        p.limb(x, 56, $add(x, $mul(sd, 10)), 76, 4, 3, "lava");
      }
    }
    p.ellipse(32, 46, 18, 12, "lava");
    $K(p.circle, p, [28, 40, 3, "black"], {lum: 0.1});
    for (let $190 = 0, $190e = 6; $190 < $190e; $190 += 1) {
      k = $190;
      $K(p.circle, p, [(60 + (k * 14)), 46, 3, "sunfire"], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("ashgoat", 170, 150)((p) => {
    let x;
    mats(p);
    for (const $192 of [70, 128]) {
      x = $192;
      p.limb(x, 96, x, 140, 7, 6, "sooty");
      p.ellipse(x, 142, 7, 4, "hoof");
    }
    $K(p.ellipse, p, [100, 84, 50, 28, "sooty"], {tex: 0.3});
    p.limb(64, 76, 50, 40, 14, 12, "sooty");
    p.ellipse(42, 36, 18, 15, "sooty");
    p.ellipse(28, 46, 10, 9, "sooty");
    p.chain([[48, 24], [62, 8], [78, 14], [74, 32]], 5, 3, "basalt");
    p.chain([[30, 56], [26, 76]], 5, 2, "mist");
    $K(p.ellipse, p, [42, 32, 5, 3, "eyeamber"], {lum: 0.7});
    $K(p.rect, p, [40, 31, 5, 2, "black"], {lum: 0.1});
    return null;
  });
  $M._p = _p;
  _p = picture("emberbeetle", 150, 110)((p) => {
    let sd, k, r;
    mats(p);
    for (const $196 of [-1, 1]) {
      sd = $196;
      for (let $197 = 0, $197e = 3; $197 < $197e; $197 += 1) {
        k = $197;
        p.limb((60 + (k * 18)), 70, (56 + (k * 22)), 98, 3, 2, "basalt");
      }
    }
    $K(p.ellipse, p, [80, 60, 50, 30, "basalt"], {tex: 0.1});
    $K(p.ellipse, p, [80, 54, 44, 22, "lava"], {lum: 0.7});
    p.line(80, 32, 80, 80, "basalt", 0.2, 2);
    for (let $200 = 0, $200e = 6; $200 < $200e; $200 += 1) {
      k = $200;
      r = random.Random(k);
      $K(p.circle, p, [r.uniform(50, 110), r.uniform(42, 66), 3, "sunfire"], {lum: 0.95});
    }
    p.ellipse(30, 66, 16, 12, "basalt");
    p.line(20, 60, 6, 46, "basalt", 0.4, 1.5);
    p.line(24, 58, 16, 40, "basalt", 0.4, 1.5);
    return null;
  });
  $M._p = _p;
  _p = picture("cinderling", 140, 140)((p) => {
    let sd, k, r;
    mats(p);
    for (const $202 of [-1, 1]) {
      sd = $202;
      p.limb((70 + $mul(sd, 16)), 100, (70 + $mul(sd, 20)), 134, 8, 7, "basalt");
      p.limb((70 + $mul(sd, 30)), 74, (70 + $mul(sd, 48)), 100, 7, 6, "basalt");
    }
    $K(p.ellipse, p, [70, 82, 32, 28, "basalt"], {tex: 0.3});
    $K(p.ellipse, p, [70, 44, 26, 24, "basalt"], {tex: 0.3});
    for (let $205 = 0, $205e = 5; $205 < $205e; $205 += 1) {
      k = $205;
      r = random.Random(k);
      p.line((50 + $mul(40, r.random())), (60 + $mul(40, r.random())), (50 + $mul(40, r.random())), (60 + $mul(40, r.random())), "lava", 0.8, 2);
    }
    for (const $206 of [-1, 1]) {
      sd = $206;
      $K(p.circle, p, [(70 + $mul(sd, 10)), 42, 5, "sunfire"], {lum: 0.95});
    }
    p.line(62, 56, 78, 56, "lava", 0.7, 2);
    return null;
  });
  $M._p = _p;
  _p = picture("sunbird", 200, 190)((p) => {
    let k, sd, a, r;
    mats(p);
    for (let $208 = 0, $208e = 7; $208 < $208e; $208 += 1) {
      k = $208;
      a = (0.3 + (k * 0.18));
      $K(p.chain, p, [[[110, 110], [(110 + (50 * math.cos(a))), (110 + (50 * math.sin(a)))], [(110 + (90 * math.cos(a))), (120 + (70 * math.sin(a)))]], 8, 3, "sunfire"], {lum: (0.55 + (0.05 * k))});
    }
    for (const $210 of [-1, 1]) {
      sd = $210;
      $K(p.poly, p, [[[100, 80], [(100 + $mul(sd, 90)), 20], [(100 + $mul(sd, 80)), 60], [(100 + $mul(sd, 94)), 70], [(100 + $mul(sd, 60)), 90]], "sunfire"], {lum: ((sd > 0) ? 0.7 : 0.55), grad: 0.4});
    }
    $K(p.ellipse, p, [100, 96, 34, 40, "sunfire"], {tex: 0.1});
    $K(p.ellipse, p, [96, 104, 20, 26, "butter"], {lum: 0.85});
    p.limb(94, 66, 84, 40, 12, 10, "sunfire");
    $K(p.circle, p, [80, 32, 18, "sunfire"], {lum: 0.75});
    for (let $215 = 0, $215e = 5; $215 < $215e; $215 += 1) {
      k = $215;
      p.line(80, 18, (70 + (k * 6)), (-4 + ($modn(k, 2) * 4)), "lava", 0.8, 2);
    }
    $K(p.poly, p, [[[64, 30], [40, 38], [64, 40]], "honey"], {lum: 0.6});
    $K(p.circle, p, [76, 28, 4, "black"], {lum: 0.1});
    $K(p.circle, p, [75, 27, 1.5, "white"], {lum: 1.0});
    for (let $219 = 0, $219e = 6; $219 < $219e; $219 += 1) {
      k = $219;
      r = random.Random(k);
      $K(p.circle, p, [r.uniform(40, 160), r.uniform(60, 140), 3, "mist"], {lum: 0.6});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["sunnest", 150, 60], {height: 0.35})((p) => {
    let k;
    mats(p);
    $K(p.ellipse, p, [75, 40, 64, 18, "basalt"], {tex: 0.3});
    $K(p.ellipse, p, [75, 34, 46, 10, "lava"], {lum: 0.6});
    for (let $223 = 0, $223e = 5; $223 < $223e; $223 += 1) {
      k = $223;
      $K(p.circle, p, [(50 + (k * 12)), 32, 3, "sunfire"], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["hotspring", 130, 60], {height: 0.3})((p) => {
    let k;
    mats(p);
    $K(p.ellipse, p, [65, 40, 60, 18, "basalt"], {tex: 0.3});
    $K(p.ellipse, p, [65, 38, 48, 12, "water"], {lum: 0.7});
    for (let $227 = 0, $227e = 4; $227 < $227e; $227 += 1) {
      k = $227;
      $K(p.chain, p, [[[(40 + (k * 16)), 34], [(36 + (k * 16)), 18], [(44 + (k * 16)), 4]], 3, 1, "mist"], {lum: 0.85});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["vent", 110, 100], {height: 0.6})((p) => {
    let k;
    mats(p);
    $K(p.poly, p, [[[10, 98], [40, 40], [70, 40], [100, 98]], "basalt"], {lum: 0.5, tex: 0.3});
    $K(p.ellipse, p, [55, 42, 16, 5, "lava"], {lum: 0.8});
    for (let $231 = 0, $231e = 5; $231 < $231e; $231 += 1) {
      k = $231;
      $K(p.circle, p, [(50 + ($modn(k, 2) * 10)), (30 - (k * 7)), (6 + (k * 2)), "mist"], {lum: 0.5});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["deadtree", 100, 160], {height: 1.2})((p) => {
    mats(p);
    $K(p.limb, p, [50, 160, 48, 60, 6, 3, "sooty"], {tex: 0.3});
    p.limb(48, 90, 20, 50, 3, 1, "sooty");
    p.limb(48, 76, 80, 34, 3, 1, "sooty");
    p.limb(48, 64, 40, 20, 2, 1, "sooty");
    return null;
  });
  $M._p = _p;
  _p = picture("hushling", 130, 180)((p) => {
    let k, sd;
    mats(p);
    $K(p.poly, p, [[[20, 180], [44, 40], [66, 20], [88, 40], [110, 180]], "mist"], {lum: 0.55, grad: 0.4, tex: 0.2});
    $K(p.ellipse, p, [66, 34, 22, 26, "mist"], {lum: 0.65});
    for (let $236 = 0, $236e = 4; $236 < $236e; $236 += 1) {
      k = $236;
      $K(p.chain, p, [[[(30 + (k * 22)), 120], [(24 + (k * 22)), 150], [(30 + (k * 22)), 178]], 6, 2, "mist"], {lum: 0.4});
    }
    for (const $238 of [-1, 1]) {
      sd = $238;
      $K(p.chain, p, [[[(66 + $mul(sd, 22)), 70], [(66 + $mul(sd, 50)), 100], [(66 + $mul(sd, 54)), 130]], 7, 2, "mist"], {lum: 0.5});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["lhstair", 100, 120], {height: 0.9})((p) => {
    let k, y, x;
    mats(p);
    for (let $240 = 0, $240e = 7; $240 < $240e; $240 += 1) {
      k = $240;
      y = (110 - (k * 15));
      x = (50 + (30 * math.sin((k * 0.9))));
      $K(p.rect, p, [(x - 22), y, 44, 10, "rock"], {lum: (0.7 - (k * 0.05))});
    }
    p.limb(50, 120, 50, 0, 4, 4, "brass");
    return null;
  });
  $M._p = _p;
  _t = texture("heath")(() => {
    let rng, n, px, _, x, y;
    rng = random.Random(2000);
    n = fbm(rng, [[8, 0.5], [32, 0.5]]);
    px = (($242) => {
      const $r = [];
      let v;
      for (const $243 of $242) {
        v = $243;
        $r.push(scale(mix("#4a4a2a", "#7a7044", v), (0.85 + $mul(0.2, rng.random()))));
      }
      return $r;
    })(n);
    for (let $244 = 0, $244e = 40; $244 < $244e; $244 += 1) {
      _ = $244;
      { const $245 = rng.randrange(T), $246 = rng.randrange(T);
        x = $245;
        y = $246;
      }
      $set(px, $add($mul(y, T), x), rgb(rng.choice(["#8a4a8a", "#a868a8", "#6a8a3a"])));
    }
    return px;
  });
  $M._t = _t;
  _t = texture("hushgrass")(() => {
    let rng, n, px, _, x, y;
    rng = random.Random(2001);
    n = fbm(rng, [[8, 0.5], [32, 0.5]]);
    px = (($247) => {
      const $r = [];
      let v;
      for (const $248 of $247) {
        v = $248;
        $r.push(scale(mix("#5a5a60", "#8a8a90", v), (0.9 + $mul(0.12, rng.random()))));
      }
      return $r;
    })(n);
    for (let $249 = 0, $249e = 30; $249 < $249e; $249 += 1) {
      _ = $249;
      { const $250 = rng.randrange(T), $251 = rng.randrange(T);
        x = $250;
        y = $251;
      }
      $set(px, $add($mul(y, T), x), rgb("#a0a0a8"));
    }
    return px;
  });
  $M._t = _t;
  moor_px = (seed, grey = 0.0) => {
    let rng, n, px, y, x, v, c;
    rng = random.Random(seed);
    n = fbm(rng, [[4, 0.4], [16, 0.4], [32, 0.2]]);
    px = [];
    for (let $252 = 0, $252e = T; $252 < $252e; $252 += 1) {
      y = $252;
      for (let $253 = 0, $253e = T; $253 < $253e; $253 += 1) {
        x = $253;
        v = $get(n, ($mul(y, T) + x));
        if ((y < (18 + $mul(10, $get(n, x))))) {
          c = mix("#3a1e3e", "#8a5a8e", v);
        } else {
          c = mix("#3a362e", "#7a7464", v);
        }
        $n.append(px, mix(scale(c, (0.8 + $mul(0.3, v))), "#8a8a92", grey));
      }
    }
    return cracks(px, (seed + 1), 2, "#1a1816");
  };
  $M.moor_px = moor_px;
  _t = texture("moorwall")(() => {
    return moor_px(2002);
  });
  $M._t = _t;
  _t = texture("moorwall_b")(() => {
    let px, p;
    px = moor_px(2003, 0.15);
    p = P(2004);
    $K(p.poly, p, [[[20, 64], [26, 22], [36, 14], [46, 24], [50, 64]], "mist"], {lum: 0.45, gradx: -0.4, tex: 0.2});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("greycottage")(() => {
    let px;
    px = timber_plaster(2005, "#c8c4c8", "#4a4248");
    px = (($255) => {
      const $r = [];
      let c;
      for (const $256 of $255) {
        c = $256;
        $r.push(mix(c, "#8a8a92", 0.35));
      }
      return $r;
    })(px);
    return window(px, 22, 36, 20, 16);
  });
  $M._t = _t;
  _t = texture("moorgate")(() => {
    let px, p, x, y;
    px = moor_px(2006);
    p = P(2007);
    for (const $257 of [10, 48]) {
      x = $257;
      $K(p.rect, p, [x, 14, 6, 50, "bark"], {lum: 0.5, gradx: -0.3});
    }
    for (const $259 of [24, 40, 56]) {
      y = $259;
      $K(p.rect, p, [12, y, 40, 4, "bark"], {lum: 0.6});
    }
    p.line(14, 56, 50, 24, "bark", 0.55, 3);
    return overlay(px, p);
  });
  $M._t = _t;
  mist_px = (seed, thick = 0.85) => {
    let rng, n;
    rng = random.Random(seed);
    n = fbm(rng, [[4, 0.5], [8, 0.3], [16, 0.2]]);
    return (($261) => {
      const $r = [];
      let v;
      for (const $262 of $261) {
        v = $262;
        $r.push(mix("#6a6a74", "#d8d8de", Math.min(1.0, ($mul(v, thick) + 0.2))));
      }
      return $r;
    })(n);
  };
  $M.mist_px = mist_px;
  _t = texture("mistwall")(() => {
    return mist_px(2008, 1.0);
  });
  $M._t = _t;
  _t = texture("mistwall_open")(() => {
    let px, y, rng, k, x, d;
    px = mist_px(2009, 0.8);
    for (let $263 = 0, $263e = T; $263 < $263e; $263 += 1) {
      y = $263;
      for (let $264 = 0, $264e = T; $264 < $264e; $264 += 1) {
        x = $264;
        d = (Math.abs((x - 32)) / (6 + (y * 0.3)));
        if (((d < 1) && (y > 10))) {
          $set(px, ($mul(y, T) + x), mix($get(px, ($mul(y, T) + x)), "#5a5030", (0.6 * (1 - d))));
        }
      }
    }
    rng = random.Random(2010);
    for (let $265 = 0, $265e = 6; $265 < $265e; $265 += 1) {
      k = $265;
      y = (20 + (k * 8));
      x = (32 + rng.randint(-3, 3));
      glow_at(px, x, y, 3, "#c8c0a0", 0.8);
    }
    return px;
  });
  $M._t = _t;
  _t = texture("mistgate")(() => {
    let px, p;
    px = mist_px(2011, 1.0);
    p = P(2012);
    $K(p.poly, p, [[[26, 64], [28, 20], [34, 8], [40, 20], [42, 64]], "mist"], {lum: 0.3, gradx: -0.2});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("standingstone_w")(() => {
    let px, p, k;
    px = moor_px(2013, 0.4);
    p = P(2014);
    $K(p.poly, p, [[[14, 64], [18, 10], [32, 2], [46, 10], [50, 64]], "mist"], {lum: 0.5, gradx: -0.4, tex: 0.2});
    for (let $268 = 0, $268e = 5; $268 < $268e; $268 += 1) {
      k = $268;
      p.line(22, (18 + (k * 8)), 42, (18 + (k * 8)), "greycoat", 0.3, 1);
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("gh_moor")(() => {
    let rng, n, px, _, x, y, c, dx, dy;
    rng = random.Random(2015);
    n = fbm(rng, [[4, 0.5], [16, 0.5]]);
    px = (($269) => {
      const $r = [];
      let v;
      for (const $270 of $269) {
        v = $270;
        $r.push(scale(mix("#6a5a72", "#a898ac", v), (0.9 + $mul(0.15, rng.random()))));
      }
      return $r;
    })(n);
    for (let $271 = 0, $271e = 30; $271 < $271e; $271 += 1) {
      _ = $271;
      { const $272 = rng.randrange(1, (T - 1)), $273 = rng.randrange(1, (T - 1));
        x = $272;
        y = $273;
      }
      c = rgb(rng.choice(["#c8a0d0", "#e0d0e8", "#ffe8a0"]));
      for (const $274 of [[0, 0], [1, 0], [0, 1]]) {
        const $275 = $u($274);
        dx = $275[0];
        dy = $275[1];
        $set(px, $add($add($mul($add(y, dy), T), x), dx), c);
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("bog")(() => {
    let rng, n, px, _, cx, cy, y, x;
    rng = random.Random(2020);
    n = fbm(rng, [[8, 0.5], [32, 0.5]]);
    px = (($276) => {
      const $r = [];
      let v;
      for (const $277 of $276) {
        v = $277;
        $r.push(scale(mix("#2a3a1e", "#5a6a36", v), (0.85 + $mul(0.2, rng.random()))));
      }
      return $r;
    })(n);
    for (let $278 = 0, $278e = 4; $278 < $278e; $278 += 1) {
      _ = $278;
      { const $279 = rng.randrange(T), $280 = rng.randrange(T);
        cx = $279;
        cy = $280;
      }
      for (let $281 = 0, $281e = T; $281 < $281e; $281 += 1) {
        y = $281;
        for (let $282 = 0, $282e = T; $282 < $282e; $282 += 1) {
          x = $282;
          if (((Math.pow((x - cx), 2) + Math.pow((y - cy), 2)) < 30)) {
            $set(px, ($mul(y, T) + x), mix($get(px, ($mul(y, T) + x)), "#3a5a6a", 0.6));
          }
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("mere")(() => {
    let rng, n, px, y, _, x, p_, a, b, v, c;
    rng = random.Random(2021);
    n = fbm(rng, [[4, 0.5], [16, 0.5]]);
    px = [];
    for (let $283 = 0, $283e = T; $283 < $283e; $283 += 1) {
      y = $283;
      for (let $284 = 0, $284e = T; $284 < $284e; $284 += 1) {
        x = $284;
        v = $get(n, $add($mul(y, T), x));
        if ((y < 30)) {
          c = mix("#4a6a70", "#a8c8c8", v);
        } else {
          c = mix("#1a3a44", "#4a7a80", ($mul(v, 0.7) + (0.3 * ((math.sin(((x / 3.0) + y)) * 0.5) + 0.5))));
        }
        $n.append(px, c);
      }
    }
    for (let $285 = 0, $285e = 8; $285 < $285e; $285 += 1) {
      _ = $285;
      { const $286 = rng.randrange(4, 60), $287 = rng.randrange(34, 62);
        x = $286;
        y = $287;
      }
      p_ = (() => {
        const $r = [];
        let k;
        for (let $289 = -4, $289e = 5; $289 < $289e; $289 += 1) {
          k = $289;
          $r.push([(x + k), y]);
        }
        return $r;
      })();
      for (const $290 of p_) {
        const $291 = $u($290);
        a = $291[0];
        b = $291[1];
        $set(px, $add($mul(b, T), $mod(a, T)), rgb("#c8e8e8"));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("sunkstair")(() => {
    let px, p, k;
    px = rock(2022, "#5a6a6a", "#1a2a2a");
    p = P(2023);
    $K(p.rect, p, [8, 6, 48, 58, "water"], {lum: 0.3});
    for (let $293 = 0, $293e = 5; $293 < $293e; $293 += 1) {
      k = $293;
      $K(p.rect, p, [(14 + (k * 3)), (34 + (k * 6)), (36 - (k * 6)), 5, "rock"], {lum: (0.6 - (k * 0.08))});
    }
    $K(p.rect, p, [8, 6, 4, 58, "water"], {lum: 0.7});
    $K(p.rect, p, [52, 6, 4, 58, "water"], {lum: 0.7});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("causeway")(() => {
    let rng, n;
    rng = random.Random(2024);
    n = fbm(rng, [[4, 0.5], [16, 0.5]]);
    return (($297) => {
      const $r = [];
      let v;
      for (const $298 of $297) {
        v = $298;
        $r.push(mix("#1a3038", "#5a7a80", ($mul(v, 0.6) + 0.2)));
      }
      return $r;
    })(n);
  });
  $M._t = _t;
  _t = texture("causeway_open")(() => {
    let rng, n, px, p, k, y, w;
    rng = random.Random(2025);
    n = fbm(rng, [[4, 0.5], [16, 0.5]]);
    px = (($299) => {
      const $r = [];
      let v;
      for (const $300 of $299) {
        v = $300;
        $r.push(mix("#1a3038", "#4a6a70", $mul(v, 0.5)));
      }
      return $r;
    })(n);
    p = P(2026);
    for (let $301 = 0, $301e = 5; $301 < $301e; $301 += 1) {
      k = $301;
      y = (60 - (k * 11));
      w = (14 - (k * 2));
      $K(p.ellipse, p, [((32 + ($modn(k, 2) * 6)) - 3), y, w, (3 + ((2 * (5 - k)) / 5)), "rock"], {lum: 0.7});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  shelves = (seed, wet = 0.3) => {
    let rng, px, cols, shelf, n, y0, x, w, h, c, lean, dx, dy, yy, xx, f;
    rng = random.Random(seed);
    px = (() => {
      const $r = [];
      let _;
      for (let $304 = 0, $304e = $mul(T, T); $304 < $304e; $304 += 1) {
        _ = $304;
        $r.push(mix("#2a1a10", "#4a3420", $mul(rng.random(), 0.4)));
      }
      return $r;
    })();
    cols = ["#7a2a24", "#2a4a7a", "#3a6a3a", "#8a7a3a", "#5a3a6a", "#7a5a3a"];
    for (let $305 = 0, $305e = 4; $305 < $305e; $305 += 1) {
      shelf = $305;
      y0 = (shelf * 16);
      x = 2;
      while ((x < 62)) {
        w = rng.randint(2, 5);
        h = rng.randint(9, 13);
        c = rgb(rng.choice(cols));
        lean = (rng.random() < 0.1);
        for (let $306 = 0, $306e = w; $306 < $306e; $306 += 1) {
          dx = $306;
          for (let $307 = 0, $307e = h; $307 < $307e; $307 += 1) {
            dy = $307;
            yy = ((y0 + 13) - dy);
            xx = ((x + dx) + ($T(lean) ? Math.floor(dy / 4) : 0));
            if ((((0 <= xx) && (xx < T)) && ((0 <= yy) && (yy < T)))) {
              f = (0.75 + $mul(0.35, (dx === 0)));
              $set(px, ($mul(yy, T) + xx), scale(c, f));
            }
          }
        }
        x = (x + (w + ((rng.random() < 0.3) ? 1 : 0)));
      }
      for (let $308 = 0, $308e = T; $308 < $308e; $308 += 1) {
        x = $308;
        $set(px, ($mul((y0 + 14), T) + x), rgb("#6a4a2a"));
        $set(px, ($mul((y0 + 15), T) + x), rgb("#3a2414"));
      }
    }
    n = fbm(rng, [[4, 0.5], [16, 0.5]]);
    return (($309) => {
      const $r = [];
      let i, c;
      for (const $310 of $309) {
        const $311 = $u($310);
        i = $311[0];
        c = $311[1];
        $r.push(mix(c, "#2a4a3a", (($get(n, i) > 0.5) ? $mul(wet, $get(n, i)) : 0)));
      }
      return $r;
    })($b.enumerate(px));
  };
  $M.shelves = shelves;
  _t = texture("shelfwall")(() => {
    return shelves(2030);
  });
  $M._t = _t;
  _t = texture("shelfwall_b")(() => {
    let px, rng, _, x, y;
    px = shelves(2031, 0.5);
    rng = random.Random(2032);
    for (let $312 = 0, $312e = 12; $312 < $312e; $312 += 1) {
      _ = $312;
      x = rng.randrange(T);
      for (let $313 = rng.randrange(T), $313e = T; $313 < $313e; $313 += 1) {
        y = $313;
        if ((rng.random() < 0.7)) {
          $set(px, $add($mul(y, T), x), mix($get(px, $add($mul(y, T), x)), "#6a9aa0", 0.5));
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("archwall")(() => {
    let px;
    px = rock(2033, "#5a6058", "#22261e");
    return (($314) => {
      const $r = [];
      let c;
      for (const $315 of $314) {
        c = $315;
        $r.push(mix(c, "#2a4a3a", 0.2));
      }
      return $r;
    })(px);
  });
  $M._t = _t;
  _t = texture("archdoor")(() => {
    let px, p;
    px = rock(2034, "#5a6058", "#22261e");
    p = P(2035);
    $K(p.ellipse, p, [32, 24, 18, 16, "shadow"], {lum: 0.1});
    $K(p.rect, p, [14, 24, 36, 40, "shadow"], {lum: 0.1});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("wetfloor")(() => {
    let rng, px, y, _, x, cx, cy, edge, c;
    rng = random.Random(2036);
    px = [];
    for (let $318 = 0, $318e = T; $318 < $318e; $318 += 1) {
      y = $318;
      for (let $319 = 0, $319e = T; $319 < $319e; $319 += 1) {
        x = $319;
        edge = (($modn(x, 16) === 0) || ($modn(y, 16) === 0));
        c = ($T(edge) ? "#2a2e2a" : mix("#4a4e46", "#6a6e62", $mul(rng.random(), 0.5)));
        $n.append(px, (typeof c === "string" ? rgb(c) : c));
      }
    }
    for (let $320 = 0, $320e = 3; $320 < $320e; $320 += 1) {
      _ = $320;
      { const $321 = rng.randrange(T), $322 = rng.randrange(T);
        cx = $321;
        cy = $322;
      }
      for (let $323 = 0, $323e = T; $323 < $323e; $323 += 1) {
        y = $323;
        for (let $324 = 0, $324e = T; $324 < $324e; $324 += 1) {
          x = $324;
          if ((((Math.pow((x - cx), 2) / 3) + Math.pow((y - cy), 2)) < 24)) {
            $set(px, ($mul(y, T) + x), mix($get(px, ($mul(y, T) + x)), "#5a8a90", 0.5));
          }
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("archceil")(() => {
    return (($325) => {
      const $r = [];
      let c;
      for (const $326 of $325) {
        c = $326;
        $r.push(scale(c, 0.6));
      }
      return $r;
    })(rock(2037, "#4a5048", "#1a1e18"));
  });
  $M._t = _t;
  _t = texture("floodstair")(() => {
    let px, p, k;
    px = rock(2038, "#5a6058", "#22261e");
    p = P(2039);
    $K(p.rect, p, [8, 10, 48, 54, "water"], {lum: 0.35, tex: 0.2});
    for (let $328 = 0, $328e = 4; $328 < $328e; $328 += 1) {
      k = $328;
      p.line(12, (20 + (k * 10)), 52, (22 + (k * 10)), "water", 0.6, 1);
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("floodstair_open")(() => {
    let px, p, k, x;
    px = rock(2040, "#5a6058", "#22261e");
    p = P(2041);
    $K(p.rect, p, [8, 10, 48, 54, "shadow"], {lum: 0.1});
    for (let $330 = 0, $330e = 5; $330 < $330e; $330 += 1) {
      k = $330;
      $K(p.rect, p, [(14 + (k * 3)), (30 + (k * 7)), (36 - (k * 6)), 6, "rock"], {lum: (0.6 - (k * 0.08))});
    }
    for (const $332 of [8, 52]) {
      x = $332;
      $K(p.rect, p, [x, 10, 4, 54, "water"], {lum: 0.65});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("ashfloor")(() => {
    let rng, n, px;
    rng = random.Random(2050);
    n = fbm(rng, [[8, 0.5], [32, 0.5]]);
    px = (($334) => {
      const $r = [];
      let v;
      for (const $335 of $334) {
        v = $335;
        $r.push(scale(mix("#3a3436", "#6a6060", v), (0.85 + $mul(0.2, rng.random()))));
      }
      return $r;
    })(n);
    return $K(cracks, null, [px, 2051, 2], {glow: "#e06020"});
  });
  $M._t = _t;
  basalt_px = (seed) => {
    let rng, n, px, y, x, col, c;
    rng = random.Random(seed);
    n = fbm(rng, [[4, 0.4], [16, 0.4], [32, 0.2]]);
    px = [];
    for (let $336 = 0, $336e = T; $336 < $336e; $336 += 1) {
      y = $336;
      for (let $337 = 0, $337e = T; $337 < $337e; $337 += 1) {
        x = $337;
        col = $modn(Math.floor(x / 11), 2);
        c = mix("#16141a", "#4a4450", ((0.3 + $mul(0.4, $get(n, ($mul(y, T) + x)))) + (0.15 * col)));
        if (($modn(x, 11) === 0)) {
          c = scale(c, 0.5);
        }
        $n.append(px, c);
      }
    }
    return px;
  };
  $M.basalt_px = basalt_px;
  _t = texture("basalt")(() => {
    return basalt_px(2052);
  });
  $M._t = _t;
  _t = texture("basalt_b")(() => {
    return $K(cracks, null, [basalt_px(2053), 2054, 3], {glow: "#f07020"});
  });
  $M._t = _t;
  _t = texture("ashriver")(() => {
    let rng, n, px, y, x, v, flow, c;
    rng = random.Random(2055);
    n = fbm(rng, [[4, 0.5], [16, 0.5]]);
    px = [];
    for (let $338 = 0, $338e = T; $338 < $338e; $338 += 1) {
      y = $338;
      for (let $339 = 0, $339e = T; $339 < $339e; $339 += 1) {
        x = $339;
        v = $get(n, ($mul(y, T) + x));
        flow = ((math.sin((((x / 4.0) + (y / 9.0)) + $mul(v, 4))) * 0.5) + 0.5);
        c = mix("#4a4448", "#8a8086", v);
        if ((flow > 0.8)) {
          c = mix(c, "#ff6a10", ((flow - 0.8) * 4));
        }
        $n.append(px, c);
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("ashriver_open")(() => {
    let rng, n, px, p, k, y;
    rng = random.Random(2056);
    n = fbm(rng);
    px = (($340) => {
      const $r = [];
      let v;
      for (const $341 of $340) {
        v = $341;
        $r.push(mix("#1a1618", "#3a3436", v));
      }
      return $r;
    })(n);
    p = P(2057);
    for (let $342 = 0, $342e = 5; $342 < $342e; $342 += 1) {
      k = $342;
      y = (60 - (k * 11));
      $K(p.ellipse, p, [((32 + ($modn(k, 2) * 6)) - 3), y, (14 - (k * 2)), 4, "basalt"], {lum: 0.7});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("basaltcliff")(() => {
    let px, y, x, v;
    px = basalt_px(2058);
    for (let $344 = 0, $344e = T; $344 < $344e; $344 += 1) {
      y = $344;
      for (let $345 = 8, $345e = 56; $345 < $345e; $345 += 1) {
        x = $345;
        v = (0.5 + (0.5 * math.sin((((x * 0.7) + y) / 5.0))));
        $set(px, ($mul(y, T) + x), mix($get(px, ($mul(y, T) + x)), mix("#0a080c", "#5a5468", v), 0.7));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("basaltcliff_open")(() => {
    let px, p, y;
    px = basalt_px(2059);
    p = P(2060);
    p.limb(32, 64, 30, 2, 1.5, 1.5, "thatch");
    for (let $346 = 8, $346e = 60; $346 < $346e; $346 += 10) {
      y = $346;
      p.line(28, y, 34, (y + 2), "thatch", 0.4, 1);
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("lighthouse")(() => {
    let px, p, y;
    px = mist_px(2070, 0.9);
    p = P(2071);
    $K(p.poly, p, [[[18, 64], [22, 4], [42, 4], [46, 64]], "cream"], {lum: 0.6, gradx: -0.4});
    for (const $348 of [16, 36]) {
      y = $348;
      $K(p.rect, p, [20, y, 24, 6, "redcap"], {lum: 0.5, gradx: -0.3});
    }
    $K(p.ellipse, p, [32, 46, 7, 9, "shadow"], {lum: 0.1});
    $K(p.rect, p, [25, 46, 14, 18, "shadow"], {lum: 0.1});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("rustgate")(() => {
    let px, p, x, y;
    px = mist_px(2072, 0.9);
    p = P(2073);
    for (let $352 = 10, $352e = 56; $352 < $352e; $352 += 7) {
      x = $352;
      $K(p.rect, p, [x, 10, 3, 54, "rust"], {lum: 0.5});
    }
    for (const $354 of [18, 40]) {
      y = $354;
      $K(p.rect, p, [8, y, 48, 3, "rust"], {lum: 0.45});
    }
    $K(p.rect, p, [28, 30, 8, 8, "rust"], {lum: 0.6});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("rustgate_open")(() => {
    let px, p, x;
    px = mist_px(2074, 0.7);
    p = P(2075);
    for (let $357 = 4, $357e = 14; $357 < $357e; $357 += 4) {
      x = $357;
      $K(p.rect, p, [x, 10, 3, 54, "rust"], {lum: 0.4});
    }
    for (let $359 = 50, $359e = 60; $359 < $359e; $359 += 4) {
      x = $359;
      $K(p.rect, p, [x, 10, 3, 54, "rust"], {lum: 0.4});
    }
    $K(p.rect, p, [20, 40, 24, 24, "rock"], {lum: 0.5});
    return overlay(px, p);
  });
  $M._t = _t;
  lh_px = (seed) => {
    let rng, n, px, y, x, c;
    rng = random.Random(seed);
    n = fbm(rng);
    px = [];
    for (let $362 = 0, $362e = T; $362 < $362e; $362 += 1) {
      y = $362;
      for (let $363 = 0, $363e = T; $363 < $363e; $363 += 1) {
        x = $363;
        c = mix("#8a8478", "#c8c0b0", $get(n, ($mul(y, T) + x)));
        if ((($modn(y, 12) === 0) || ($modn((x + (Math.floor(y / 12) * 16)), 32) === 0))) {
          c = scale(c, 0.6);
        }
        $n.append(px, c);
      }
    }
    return px;
  };
  $M.lh_px = lh_px;
  _t = texture("lhwall")(() => {
    return lh_px(2076);
  });
  $M._t = _t;
  _t = texture("lhwindow")(() => {
    let px, y, x, v;
    px = lh_px(2077);
    for (let $364 = 12, $364e = 46; $364 < $364e; $364 += 1) {
      y = $364;
      for (let $365 = 20, $365e = 44; $365 < $365e; $365 += 1) {
        x = $365;
        v = ((y - 12) / 34);
        $set(px, ($mul(y, T) + x), mix("#9a9aa4", "#d8d8de", v));
        if (((x === 20 || x === 43 || x === 32) || (y === 12 || y === 45 || y === 28))) {
          $set(px, ($mul(y, T) + x), rgb("#5a3a1a"));
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("lhdoor")(() => {
    let px, p;
    px = lh_px(2078);
    p = P(2079);
    $K(p.ellipse, p, [32, 24, 16, 14, "bark"], {lum: 0.45});
    $K(p.rect, p, [16, 24, 32, 40, "bark"], {lum: 0.45, gradx: -0.3});
    $K(p.circle, p, [42, 42, 2, "brass"], {lum: 0.8});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("lhfloor")(() => {
    let rng, px, y, x, plank, c;
    rng = random.Random(2080);
    px = [];
    for (let $369 = 0, $369e = T; $369 < $369e; $369 += 1) {
      y = $369;
      for (let $370 = 0, $370e = T; $370 < $370e; $370 += 1) {
        x = $370;
        plank = $modn(Math.floor(y / 8), 2);
        c = mix("#4a3420", "#7a5a38", ($mul(rng.random(), 0.3) + (0.3 * plank)));
        if (($modn(y, 8) === 0)) {
          c = scale(c, 0.5);
        }
        $n.append(px, c);
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("lhceil")(() => {
    return (($371) => {
      const $r = [];
      let c;
      for (const $372 of $371) {
        c = $372;
        $r.push(scale(c, 0.5));
      }
      return $r;
    })(lh_px(2081));
  });
  $M._t = _t;
  _t = texture("biglamp")(() => {
    let px, p, x;
    px = lh_px(2082);
    p = P(2083);
    $K(p.rect, p, [8, 50, 48, 14, "brass"], {lum: 0.5, gradx: -0.3});
    $K(p.poly, p, [[[12, 50], [16, 10], [48, 10], [52, 50]], "glass"], {lum: 0.55, gradx: -0.3});
    for (const $375 of [16, 32, 48]) {
      x = $375;
      p.line(x, 10, x, 50, "brass", 0.6, 2);
    }
    $K(p.rect, p, [12, 6, 40, 6, "brass"], {lum: 0.65});
    $K(p.circle, p, [32, 32, 8, "brass"], {lum: 0.35});
    return overlay(px, p);
  });
  $M._t = _t;
  _p = picture("gh_ornament", 44, 40)((p) => {
    mats(p);
    $K(p.rect, p, [4, 6, 36, 28, "bark"], {lum: 0.55, tex: 0.2});
    $K(p.rect, p, [7, 9, 30, 22, "lilac"], {lum: 0.6});
    $K(p.poly, p, [[[18, 30], [19, 12], [25, 12], [26, 30]], "cream"], {lum: 0.7});
    $K(p.rect, p, [17, 10, 10, 4, "redcap"], {lum: 0.6});
    $K(p.circle, p, [22, 10, 3, "lampglow"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = picture("gh_title", 200, 180)((p) => {
    let k, y, r;
    mats(p);
    $K(p.rect, p, [0, 0, 200, 120, "lilac"], {lum: 0.45, grad: -0.4});
    for (let $384 = 0, $384e = 12; $384 < $384e; $384 += 1) {
      k = $384;
      r = random.Random(k);
      $K(p.ellipse, p, [r.uniform(0, 200), r.uniform(70, 130), r.uniform(30, 60), r.uniform(6, 12), "mist"], {lum: (0.55 + $mul(0.3, r.random()))});
    }
    $K(p.poly, p, [[[60, 120], [100, 60], [140, 120]], "peat"], {lum: 0.4});
    $K(p.poly, p, [[[102, 70], [200, 20], [200, 60]], "lampglow"], {lum: 0.85});
    $K(p.poly, p, [[[92, 120], [94, 50], [106, 50], [108, 120]], "cream"], {lum: 0.6, gradx: -0.4});
    for (const $389 of [64, 84, 104]) {
      y = $389;
      $K(p.rect, p, [93, y, 14, 5, "redcap"], {lum: 0.5});
    }
    $K(p.rect, p, [90, 42, 20, 8, "brass"], {lum: 0.6});
    $K(p.circle, p, [100, 38, 6, "lampglow"], {lum: 0.95});
    $K(p.poly, p, [[[88, 34], [100, 24], [112, 34]], "redcap"], {lum: 0.55});
    $K(p.rect, p, [0, 120, 200, 60, "heather"], {lum: 0.5, grad: 0.3, tex: 0.15});
    for (let $395 = 0, $395e = 10; $395 < $395e; $395 += 1) {
      k = $395;
      r = random.Random((k + 20));
      $K(p.ellipse, p, [r.uniform(0, 200), r.uniform(124, 140), r.uniform(20, 40), r.uniform(3, 6), "mist"], {lum: 0.8});
    }
    $K(pony_side, null, [p, 18, 172, 0.62, "rose", "manepurple"], {kind: "unicorn"});
    pony_side(p, 74, 176, 0.66, "butter", "manered");
    $K(pony_side, null, [p, 186, 172, 0.62, "sky", "manepink"], {kind: "pegasus", flip: true});
    return null;
  });
  $M._p = _p;
  _p = picture("gh_icon", 64, 64)((p) => {
    let y;
    mats(p);
    $K(p.rect, p, [2, 2, 60, 60, "lilac"], {lum: 0.5, grad: -0.3});
    $K(p.poly, p, [[[36, 20], [62, 6], [62, 22]], "lampglow"], {lum: 0.85});
    $K(p.poly, p, [[[24, 60], [26, 20], [38, 20], [40, 60]], "cream"], {lum: 0.65, gradx: -0.4});
    for (const $400 of [30, 44]) {
      y = $400;
      $K(p.rect, p, [25, y, 14, 4, "redcap"], {lum: 0.55});
    }
    $K(p.rect, p, [22, 14, 20, 6, "brass"], {lum: 0.6});
    $K(p.circle, p, [32, 12, 5, "lampglow"], {lum: 0.95});
    $K(p.ellipse, p, [32, 58, 30, 6, "mist"], {lum: 0.75});
    return null;
  });
  $M._p = _p;
}
