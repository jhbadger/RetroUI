// Written by tools/port_blobber.py from the Python Blobber's ashencrypt_art.py: change that instead.
import { $K, $add, $b, $eq, $mul, $set } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let math, random, tx, texture, T, fbm, overlay, glow_at, picture, eye, skull, person, standing, Painter, rgb, mix, scale, GHOST, ROCK, P, _rock, _t, _timbers, _p;
  math = $req("math");
  $M.math = math;
  random = $req("random");
  $M.random = random;
  tx = $req("textures");
  $M.tx = tx;
  texture = $req("textures").texture;
  T = $req("textures").T;
  fbm = $req("textures").fbm;
  overlay = $req("textures").overlay;
  glow_at = $req("textures").glow_at;
  $M.texture = texture;
  $M.T = T;
  $M.fbm = fbm;
  $M.overlay = overlay;
  $M.glow_at = glow_at;
  picture = $req("art").picture;
  eye = $req("art").eye;
  skull = $req("art").skull;
  person = $req("art").person;
  standing = $req("art").standing;
  $M.picture = picture;
  $M.eye = eye;
  $M.skull = skull;
  $M.person = person;
  $M.standing = standing;
  Painter = $req("paint").Painter;
  $M.Painter = Painter;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  scale = $req("gfx").scale;
  $M.rgb = rgb;
  $M.mix = mix;
  $M.scale = scale;
  GHOST = ["#0a2a30", "#1a5a64", "#3a9098", "#78c8c8", "#c0f4ec", "#ffffff"];
  $M.GHOST = GHOST;
  ROCK = ["#16120e", "#30281e", "#4e4232", "#6e5e48", "#928066", "#b8a688"];
  $M.ROCK = ROCK;
  const $1 = T;
  const $2 = T;
  P = (seed = 1, w = $1, h = $2) => {
    let p;
    p = Painter(w, h, seed);
    $K(p.material, p, ["ghostly", ...GHOST], {glow: true});
    p.material("rock", ...ROCK);
    return p;
  };
  $M.P = P;
  _rock = (seed = 601) => {
    return $K(tx.stone_wall, tx, [seed, "#6a5a46", "#241c14", [12, 14, 10, 16, 12], 8, 22], {jitter: 0.25, noise: 0.55, round_: 3, hue: "#7a6040"});
  };
  $M._rock = _rock;
  _t = texture("mine_wall")(() => {
    return _rock();
  });
  $M._t = _t;
  _timbers = (px, seed) => {
    let p, x;
    p = P(seed);
    for (const $5 of [4, 52]) {
      x = $5;
      $K(p.rect, p, [x, 0, 8, 64, "wood"], {lum: 0.55, gradx: -0.5, tex: 0.15});
    }
    $K(p.rect, p, [0, 2, 64, 8, "wood"], {lum: 0.6, grad: -0.5, tex: 0.15});
    for (const $8 of [8, 56]) {
      x = $8;
      $K(p.circle, p, [x, 6, 1.5, "iron"], {lum: 0.8});
    }
    return overlay(px, p);
  };
  $M._timbers = _timbers;
  _t = texture("mine_timber")(() => {
    return _timbers(_rock(602), 31);
  });
  $M._t = _t;
  _t = texture("mine_lantern")(() => {
    let px, p;
    px = _timbers(_rock(603), 32);
    glow_at(px, 32, 26, 22, "#ffc060", 0.5);
    p = P(33);
    p.line(32, 10, 32, 18, "iron", 0.5, 1.5);
    $K(p.rect, p, [26, 18, 12, 16, "iron"], {lum: 0.4});
    $K(p.rect, p, [28, 20, 8, 12, "flame"], {lum: 0.85});
    $K(p.poly, p, [[[25, 18], [32, 13], [39, 18]], "iron"], {lum: 0.5});
    p.glow.add("flame");
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("mine_ore")(() => {
    let px;
    px = _rock(604);
    return $K(tx.cracks, tx, [px, 34, 5], {glow: "#ffd040"});
  });
  $M._t = _t;
  _t = texture("mine_door")(() => {
    let px, p, x, y;
    px = _timbers(_rock(605), 35);
    p = P(36);
    $K(p.rect, p, [14, 12, 36, 52, "wood"], {lum: 0.5, gradx: -0.3, tex: 0.1});
    for (let $15 = 14, $15e = 50; $15 < $15e; $15 += 6) {
      x = $15;
      $K(p.rect, p, [x, 12, 1, 52, "shadow"], {lum: 0.2});
    }
    for (const $17 of [20, 50]) {
      y = $17;
      $K(p.rect, p, [14, y, 36, 3, "iron"], {lum: 0.55});
    }
    $K(p.circle, p, [44, 38, 2.5, "iron"], {lum: 0.7});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("mine_locked")(() => {
    let px, p;
    px = tx.get("mine_door");
    px = $b.list(px);
    p = P(37);
    $K(p.rect, p, [10, 34, 44, 5, "iron"], {lum: 0.7, grad: 0.4});
    $K(p.rect, p, [27, 31, 10, 11, "iron"], {lum: 0.6});
    $K(p.circle, p, [32, 36, 1.5, "shadow"], {lum: 0.0});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("mine_floor")(() => {
    let rng, n, px, _, x0, y, x;
    rng = random.Random(38);
    n = fbm(rng, [[8, 0.5], [16, 0.3], [32, 0.2]]);
    px = (($23) => {
      const $r = [];
      let v;
      for (const $24 of $23) {
        v = $24;
        $r.push(scale("#5a4a38", (0.7 + $mul(0.5, v))));
      }
      return $r;
    })(n);
    for (let $25 = 0, $25e = 140; $25 < $25e; $25 += 1) {
      _ = $25;
      { const $26 = rng.randrange(T), $27 = rng.randrange(T);
        x = $26;
        y = $27;
      }
      $set(px, $add($mul(y, T), x), scale("#7a6a58", (0.8 + $mul(0.4, rng.random()))));
    }
    for (const $28 of [18, 44]) {
      x0 = $28;
      for (let $29 = 0, $29e = T; $29 < $29e; $29 += 1) {
        y = $29;
        for (const $30 of [x0, (x0 + 1)]) {
          x = $30;
          $set(px, $add($mul(y, T), x), ($eq(x, x0) ? rgb("#8a8a90") : rgb("#4a4a50")));
        }
      }
    }
    for (let $31 = 4, $31e = T; $31 < $31e; $31 += 12) {
      y = $31;
      for (let $32 = 14, $32e = 50; $32 < $32e; $32 += 1) {
        x = $32;
        $set(px, $add($mul(y, T), x), scale("#4a3420", 0.9));
        $set(px, $add($mul((y + 1), T), x), scale("#4a3420", 0.7));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("mine_ceil")(() => {
    return (($33) => {
      const $r = [];
      let c;
      for (const $34 of $33) {
        c = $34;
        $r.push(scale(c, 0.7));
      }
      return $r;
    })(_rock(606));
  });
  $M._t = _t;
  _t = texture("mine_gate")(() => {
    let px, p;
    px = $K(tx.stone_wall, tx, [607, "#8a8680", "#3a3834", [20, 22, 22], 18, 30], {hue: "#8a8070"});
    p = P(39);
    $K(p.rect, p, [14, 18, 36, 46, "shadow"], {lum: 0.04});
    $K(p.rect, p, [10, 14, 6, 50, "wood"], {lum: 0.55, gradx: -0.4});
    $K(p.rect, p, [48, 14, 6, 50, "wood"], {lum: 0.45, gradx: -0.4});
    $K(p.rect, p, [8, 10, 48, 7, "wood"], {lum: 0.6, grad: -0.4});
    p.line(20, 64, 26, 30, "iron", 0.6, 2);
    p.line(44, 64, 38, 30, "iron", 0.6, 2);
    $K(p.rect, p, [22, 2, 20, 8, "wood"], {lum: 0.5});
    p.line(25, 6, 39, 6, "black", 0.2, 1);
    return overlay(px, p);
  });
  $M._t = _t;
  _p = $K(picture, null, ["townsman", 48, 124], {height: 0.62})((p) => {
    $K(standing, null, [p, 24, "cloth"], {hair: "greyhair", beard: "greyhair", staff: true});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["gravedigger", 48, 124], {height: 0.6})((p) => {
    $K(standing, null, [p, 22, "leather"], {hair: "redhair", apron: "cloth"});
    p.line(40, 30, 38, 122, "wood", 0.55, 2.5);
    $K(p.poly, p, [[[33, 104], [43, 104], [42, 122], [34, 122]], "iron"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["ghost_warden", 56, 124], {height: 0.62})((p) => {
    $K(p.material, p, ["ghostly", ...GHOST], {glow: true});
    $K(standing, null, [p, 28, "ghostly"], {skin: "ghostly", hair: "ghostly", beard: "ghostly", staff: true});
    p.speckle("ghostly", 0.2, 0.25);
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["ghost_dwarf", 56, 110], {height: 0.5})((p) => {
    let s;
    $K(p.material, p, ["ghostly", ...GHOST], {glow: true});
    $K(p.poly, p, [[[16, 34], [40, 34], [46, 104], [10, 104]], "ghostly"], {lum: 0.5, gradx: -0.3});
    for (const $45 of [-1, 1]) {
      s = $45;
      p.limb((28 + $mul(s, 14)), 40, (28 + $mul(s, 18)), 70, 5, 4.5, "ghostly");
    }
    $K(p.ellipse, p, [28, 24, 11, 12, "ghostly"], {bias: 0.1});
    $K(p.poly, p, [[[18, 28], [38, 28], [34, 60], [22, 60]], "ghostly"], {lum: 0.85});
    $K(p.ellipse, p, [28, 13, 12, 5, "ghostly"], {lum: 0.7});
    p.speckle("ghostly", 0.2, 0.25);
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["prisoner", 56, 110], {height: 0.55})((p) => {
    let x;
    $K(p.rect, p, [2, 0, 52, 110, "shadow"], {lum: 0.0});
    for (let $50 = 4, $50e = 54; $50 < $50e; $50 += 8) {
      x = $50;
      $K(p.rect, p, [x, 0, 3, 110, "iron"], {lum: 0.55, gradx: -0.6});
    }
    $K(p.rect, p, [2, 20, 52, 3, "iron"], {lum: 0.6});
    $K(p.ellipse, p, [28, 50, 9, 10, "skin"], {bias: -0.2});
    $K(p.ellipse, p, [28, 43, 9, 5, "black"], {lum: 0.3});
    $K(p.circle, p, [25, 50, 1, "eyegold"], {lum: 0.9});
    $K(p.circle, p, [31, 50, 1, "eyegold"], {lum: 0.9});
    for (let $57 = 4, $57e = 54; $57 < $57e; $57 += 8) {
      x = $57;
      $K(p.rect, p, [x, 0, 3, 110, "iron"], {lum: 0.55, gradx: -0.6});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("tam_face")((p) => {
    $K(person, null, [p], {robe: "cloth", trim: null, hair: "greyhair", beard: "greyhair", eyes: "blue"});
    return null;
  });
  $M._p = _p;
  _p = picture("wenna_face")((p) => {
    $K(person, null, [p], {robe: "leather", trim: null, apron: "cloth", hair: "redhair", eyes: "leaf"});
    return null;
  });
  $M._p = _p;
  _p = picture("hobb_face")((p) => {
    $K(p.material, p, ["ghostly", ...GHOST], {glow: true});
    $K(person, null, [p], {skin: "ghostly", robe: "ghostly", trim: null, hair: "ghostly", beard: "ghostly", eyes: "eyecyan"});
    p.speckle("ghostly", 0.15, 0.25);
    return null;
  });
  $M._p = _p;
  _p = picture("brokk_face")((p) => {
    $K(p.material, p, ["ghostly", ...GHOST], {glow: true});
    $K(person, null, [p], {skin: "ghostly", robe: "ghostly", trim: null, hair: "ghostly", beard: "ghostly", eyes: "eyecyan", bald: true});
    $K(p.rect, p, [52, 104, 56, 8, "ghostly"], {lum: 0.85});
    p.speckle("ghostly", 0.15, 0.25);
    return null;
  });
  $M._p = _p;
  _p = picture("nim_face")((p) => {
    let x;
    $K(p.rect, p, [0, 0, 160, 160, "shadow"], {lum: 0.02});
    $K(person, null, [p], {robe: "black", trim: null, hair: "hair", eyes: "leaf", mustache: true});
    for (let $63 = 8, $63e = 160; $63 < $63e; $63 += 22) {
      x = $63;
      $K(p.rect, p, [x, 0, 6, 160, "iron"], {lum: 0.55, gradx: -0.6});
    }
    $K(p.rect, p, [0, 30, 160, 6, "iron"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = picture("koboldking", 170, 170)((p) => {
    let s, k, x;
    p.line(140, 20, 132, 166, "wood", 0.55, 5);
    $K(p.poly, p, [[[140, 8], [156, 22], [146, 30], [134, 22]], "gold"], {lum: 0.7});
    p.chain([[90, 128], [120, 146], [140, 136], [150, 120]], 9, 3, "rust");
    for (const $67 of [-1, 1]) {
      s = $67;
      $K(p.limb, p, [(85 + $mul(s, 14)), 120, (85 + $mul(s, 20)), 146, 12, 9, "rust"], {tex: 0.15});
      p.limb((85 + $mul(s, 20)), 146, (85 + $mul(s, 18)), 164, 9, 6, "rust");
      p.ellipse((85 + $mul(s, 20)), 166, 12, 4, "rust");
    }
    $K(p.poly, p, [[[52, 70], [118, 70], [128, 150], [42, 150]], "crimson"], {lum: 0.5, gradx: -0.3, tex: 0.06});
    $K(p.ellipse, p, [85, 98, 26, 32, "rust"], {tex: 0.2});
    $K(p.ellipse, p, [85, 104, 16, 22, "bone"], {bias: -0.15});
    for (let $72 = 0, $72e = 4; $72 < $72e; $72 += 1) {
      k = $72;
      $K(p.circle, p, [(66 + (k * 12)), 84, 3, "gold"], {lum: 0.8});
    }
    p.chain([[62, 84], [50, 108], [62, 124]], 8, 6, "rust");
    p.chain([[108, 84], [124, 70], [134, 52]], 8, 6, "rust");
    p.circle(134, 50, 7, "rust");
    $K(p.ellipse, p, [85, 56, 24, 21, "rust"], {tex: 0.2});
    $K(p.ellipse, p, [64, 66, 16, 10, "rust"], {angle: 0.25, tex: 0.2});
    p.limb(73, 40, 58, 18, 5, 1.5, "bone");
    p.limb(97, 40, 112, 18, 5, 1.5, "bone");
    $K(p.poly, p, [[[68, 40], [72, 26], [78, 34], [85, 22], [92, 34], [98, 26], [102, 40]], "gold"], {lum: 0.7, grad: -0.3});
    for (const $77 of [76, 85, 94]) {
      x = $77;
      $K(p.circle, p, [x, 37, 2, "red"], {lum: 0.8});
    }
    eye(p, 75, 54, 4, "eyegold");
    eye(p, 95, 54, 4, "eyegold");
    p.line(52, 70, 72, 72, "mouth", 0.2, 2);
    $K(p.poly, p, [[[56, 70], [60, 70], [58, 77]], "teeth"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
}
