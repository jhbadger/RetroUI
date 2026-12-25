// Written by tools/port_blobber.py from the Python Blobber's songbell_art.py: change that instead.
import { $K, $S, $T, $add, $b, $d, $f, $get, $iadd, $in, $max2, $mod, $modn, $mul, $n, $set, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let math, random, texture, T, fbm, overlay, glow_at, cracks, picture, Painter, rgb, mix, scale, RAMPS, GLOWS, mats, P, pony_face, glasses, pony_side, _p, bird, mole, drake, hedgehog, noise, timber_plaster, window, _t, shopfront, hedge_px, trunks, arch, rock, cliff_px, ice_px;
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
  Painter = $req("paint").Painter;
  $M.Painter = Painter;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  scale = $req("gfx").scale;
  $M.rgb = rgb;
  $M.mix = mix;
  $M.scale = scale;
  RAMPS = $d(["rose", ["#4a1a2a", "#8a3a56", "#c86a8a", "#eca0b8", "#ffd0e0", "#fff0f6"], "butter", ["#4a3a10", "#8a6c20", "#c8a43a", "#ecd070", "#fff0a8", "#fffbe0"], "sky", ["#142a4a", "#2a5a8a", "#4a8ac8", "#7ab8ec", "#b4dcff", "#eaf6ff"], "mint", ["#103a2a", "#20684a", "#3a9a70", "#6ccaa0", "#a8ecc8", "#e4fff0"], "lilac", ["#2a1a4a", "#4a3080", "#7a5ab4", "#a88ad8", "#d4beff", "#f4ecff"], "peach", ["#4a2414", "#8a4a2a", "#c87a54", "#eca880", "#ffd4b4", "#fff2e6"], "cream", ["#4a4030", "#867a60", "#bcb090", "#e2d8bc", "#f8f0dc", "#ffffff"], "mocha", ["#20140c", "#4a301e", "#74503a", "#9c7458", "#c49c7c", "#e6c8a8"], "slate", ["#1a1e26", "#363e4c", "#566070", "#7c8696", "#a8b0bc", "#d6dce4"], "manepink", ["#4a0a2a", "#8a1a52", "#c8347c", "#ec64a4", "#ffa0cc"], "manegold", ["#4a2a04", "#8a5a0c", "#c8901a", "#ecbc3a", "#ffe47a"], "manepurple", ["#1e0a3a", "#3e1a6a", "#6230a0", "#8c54cc", "#bc8cf0"], "maneteal", ["#04282a", "#0c5054", "#1a8084", "#36b0b0", "#7ce0dc"], "manered", ["#3a0804", "#781810", "#b02c1c", "#e04a30", "#ff8a64"], "manebrown", ["#1a0c04", "#3e220e", "#64381c", "#8c5630", "#b47c4c"], "manewhite", ["#4a4a54", "#8a8a96", "#b8b8c4", "#e0e0ea", "#ffffff"], "manegreen", ["#0a2a0a", "#1a5018", "#2e7a2a", "#4ea844", "#86d470"], "eyeblue", ["#0a1a4a", "#1a3a8a", "#3a6ad0", "#7aa8ff", "#e0f0ff"], "eyeviolet", ["#2a0a4a", "#4a1a8a", "#7a3ad0", "#b07aff", "#f0e0ff"], "eyeamber", ["#3a1a04", "#7a4004", "#c07a10", "#f0b040", "#fff0c0"], "eyemint", ["#04302a", "#0a6050", "#1a9a80", "#50d0b0", "#d0fff0"], "hoof", ["#1a1410", "#3a3028", "#5a4e44", "#7e7266", "#a49a8e"], "grass", ["#10260c", "#1e4416", "#326a22", "#4e9032", "#78b84c", "#b0e080"], "moss", ["#0e1e0a", "#1c3612", "#2e541c", "#467428", "#66963a"], "bark", ["#1a1008", "#34220e", "#523618", "#744e26", "#986a38"], "thatch", ["#3a2808", "#6a4c14", "#9a7424", "#c49c40", "#e8c468"], "plaster", ["#5a5040", "#968a70", "#c8bca0", "#e8dec4", "#fcf6e6"], "brick", ["#2a0e08", "#5a2216", "#8a3a24", "#b45a3a", "#d8825c"], "roof", ["#2a0e14", "#561c26", "#82303a", "#ac4a50", "#d0706c"], "berry", ["#140820", "#2e1240", "#4a1e62", "#6a3088", "#9450b0"], "honey", ["#3a2004", "#7a4a08", "#c07c10", "#f0b030", "#ffe080"], "velvet", ["#0c0a10", "#1e1a24", "#34303c", "#4c4656", "#6c6478"], "rock", ["#16140f", "#33302a", "#524d44", "#757064", "#9a9488", "#c4bfb2"], "snowy", ["#4a5a6e", "#7e92aa", "#aec0d4", "#d4e2ee", "#f0f6fc", "#ffffff"], "ice", ["#0a2a4a", "#1a5084", "#3a80b8", "#6ab4e0", "#aee0fa", "#f0fcff"], "frost", ["#20304a", "#405a80", "#6c8cb4", "#9cbcdc", "#cce4f6", "#ffffff"], "crystal", ["#3a0a3a", "#7a1a6a", "#c03a9a", "#f07ac8", "#ffc0ec", "#ffffff"], "shell", ["#1a1a0a", "#36341a", "#56522c", "#7a7240", "#a09858"], "redcap", ["#3a0404", "#7a0c0c", "#b81c1c", "#e04040", "#ff8080"], "magpieblue", ["#06081a", "#101838", "#1c2c5a", "#304a86", "#4c70b0"], "tin", ["#2a2a2e", "#56565e", "#86868e", "#b4b4bc", "#e4e4ec"]]);
  $M.RAMPS = RAMPS;
  GLOWS = new $S(["glowgreen", "warmglow"]);
  $M.GLOWS = GLOWS;
  $set(RAMPS, "glowgreen", ["#1a4a08", "#3a8a10", "#70d020", "#b8ff60", "#f0ffc0"]);
  $set(RAMPS, "warmglow", ["#5a2a04", "#b06008", "#f0a020", "#ffd870", "#fff8d8"]);
  mats = (p) => {
    let name, ramp;
    for (const $1 of RAMPS.items()) {
      const $2 = $u($1);
      name = $2[0];
      ramp = $2[1];
      $K(p.material, p, [name, ...ramp], {glow: $in(name, GLOWS)});
    }
    return null;
  };
  $M.mats = mats;
  const $4 = T;
  const $5 = T;
  P = (seed = 1, w = $4, h = $5) => {
    let p;
    p = Painter(w, h, seed);
    mats(p);
    return p;
  };
  $M.P = P;
  pony_face = $f((p, coat, mane, eye = "eyeblue", kind = "earth", tail_mane = true, lashes = false, old = false) => {
    let k, y;
    $K(p.ellipse, p, [92, 172, 62, 44, coat], {tex: 0.04});
    if ((kind === "pegasus")) {
      $K(p.ellipse, p, [136, 140, 30, 16, coat], {angle: -0.5});
      for (let $8 = 0, $8e = 4; $8 < $8e; $8 += 1) {
        k = $8;
        p.line((116 + (k * 9)), (150 - (k * 4)), (126 + (k * 9)), (132 - (k * 6)), coat, 0.35, 1.2);
      }
    }
    p.limb(98, 150, 90, 100, 30, 24, coat);
    if ($T(tail_mane)) {
      $K(p.chain, p, [[[110, 40], [124, 66], [126, 98], [118, 132]], 16, 7, mane], {tex: 0.25});
      for (let $10 = 0, $10e = 4; $10 < $10e; $10 += 1) {
        k = $10;
        p.line((112 + (k * 3)), (52 + (k * 18)), (122 + k), (70 + (k * 18)), mane, 0.3, 1.0);
      }
    }
    $K(p.ellipse, p, [86, 72, 36, 33, coat], {tex: 0.03});
    $K(p.ellipse, p, [58, 94, 26, 19, coat], {bias: 0.06});
    $K(p.poly, p, [[[96, 48], [110, 12], [120, 50]], coat], {lum: 0.62, gradx: -0.3});
    $K(p.poly, p, [[[101, 46], [110, 22], [115, 48]], "rose"], {lum: 0.5});
    if ((kind === "unicorn")) {
      $K(p.poly, p, [[[76, 44], [66, 2], [90, 40]], coat], {lum: 0.72, gradx: -0.4});
      for (let $16 = 0, $16e = 4; $16 < $16e; $16 += 1) {
        k = $16;
        y = (36 - (k * 9));
        p.line((72 + (k * -2)), y, (86 - (k * 3)), (y - 3), coat, 0.4, 1.2);
      }
    }
    $K(p.chain, p, [[[108, 38], [90, 34], [72, 42], [62, 58]], 14, 5, mane], {tex: 0.2});
    $K(p.chain, p, [[[100, 36], [86, 46], [80, 62]], 9, 3, mane], {tex: 0.2});
    $K(p.ellipse, p, [80, 72, 11, 14, "white"], {lum: 0.95});
    p.ellipse(77, 74, 8, 11, eye);
    $K(p.circle, p, [76, 76, 4.5, "black"], {lum: 0.1});
    $K(p.circle, p, [73, 70, 2.6, "white"], {lum: 1.0});
    $K(p.circle, p, [79, 80, 1.3, "white"], {lum: 0.9});
    if ($T(lashes)) {
      for (let $23 = 0, $23e = 3; $23 < $23e; $23 += 1) {
        k = $23;
        p.line((68 + (k * 5)), (59 - k), (64 + (k * 5)), (53 - k), "black", 0.15, 1.2);
      }
    }
    if ($T(old)) {
      p.line(70, 58, 90, 58, coat, 0.35, 1.5);
      p.line(86, 88, 92, 84, coat, 0.4, 1.0);
    } else {
      p.line(68, 60, 88, 58, coat, 0.45, 1.0);
    }
    $K(p.circle, p, [42, 92, 2.2, "mouth"], {lum: 0.3});
    p.line(44, 104, 56, 108, "mouth", 0.35, 1.5);
    p.line(56, 108, 62, 105, "mouth", 0.35, 1.5);
    return null;
  }, ["p", "coat", "mane", "eye", "kind", "tail_mane", "lashes", "old"]);
  $M.pony_face = pony_face;
  glasses = $f((p, x = 78, y = 72, r = 13, m = "tin", half = false) => {
    let a, t;
    if ($T(half)) {
      p.line($sub(x, r), (y + 2), $add(x, r), (y + 2), m, 0.6, 2);
    }
    for (let $25 = 0, $25e = 360; $25 < $25e; $25 += 12) {
      a = $25;
      t = math.radians(a);
      if (($T(half) && (math.sin(t) < 0))) {
        continue;
      }
      $K(p.circle, p, [$add(x, $mul(r, math.cos(t))), $add(y, $mul(r, math.sin(t))), 1.3, m], {lum: 0.6});
    }
    p.line($add(x, r), (y - 2), ($add(x, r) + 18), (y - 8), m, 0.6, 1.5);
    return null;
  }, ["p", "x", "y", "r", "m", "half"]);
  $M.glasses = glasses;
  pony_side = $f((p, ox, oy, s, coat, mane, kind = "earth", flip = false, eye = "eyeblue", tail = null) => {
    let X, Y, pt, x, k;
    X = (x) => {
      return $add(ox, $mul(($T(flip) ? -x : x), s));
    };
    Y = (y) => {
      return $add(oy, $mul((y - 80), s));
    };
    pt = (x, y) => {
      return [X(x), Y(y)];
    };
    tail = ($T(tail) ? tail : mane);
    for (const $27 of [34, 66]) {
      x = $27;
      $K(p.limb, p, [X(x), Y(52), X((x + 2)), Y(77), $mul(4.2, s), $mul(3.4, s), coat], {bias: -0.25});
      p.ellipse(X((x + 2)), Y(78), $mul(4.2, s), $mul(2.4, s), "hoof");
    }
    $K(p.chain, p, [[pt(24, 40), pt(12, 50), pt(10, 64), pt(16, 74)], $mul(7, s), $mul(3, s), tail], {tex: 0.2});
    p.ellipse(X(48), Y(46), $mul(27, s), $mul(15, s), coat);
    for (const $30 of [28, 60]) {
      x = $30;
      p.limb(X(x), Y(52), X(x), Y(78), $mul(4.6, s), $mul(3.8, s), coat);
      p.ellipse(X(x), Y(79), $mul(4.6, s), $mul(2.6, s), "hoof");
    }
    if ((kind === "pegasus")) {
      $K(p.ellipse, p, [X(44), Y(38), $mul(16, s), $mul(7, s), coat], {angle: (!$T(flip) ? 0.3 : -0.3)});
      for (let $32 = 0, $32e = 3; $32 < $32e; $32 += 1) {
        k = $32;
        p.line(X((34 + (k * 7))), Y(36), X((40 + (k * 7))), Y(42), coat, 0.35, $max2(1, s));
      }
    }
    p.limb(X(66), Y(42), X(76), Y(22), $mul(9, s), $mul(7, s), coat);
    p.ellipse(X(80), Y(18), $mul(13, s), $mul(11, s), coat);
    $K(p.ellipse, p, [X(90), Y(24), $mul(8, s), $mul(7, s), coat], {bias: 0.05});
    $K(p.poly, p, [[pt(74, 10), pt(77, -2), pt(82, 9)], coat], {lum: 0.6});
    if ((kind === "unicorn")) {
      $K(p.poly, p, [[pt(82, 8), pt(90, -12), pt(86, 9)], coat], {lum: 0.75});
    }
    $K(p.chain, p, [[pt(78, 6), pt(70, 14), pt(66, 28), pt(62, 42)], $mul(7, s), $mul(3, s), mane], {tex: 0.2});
    p.chain([pt(80, 7), pt(86, 12)], $mul(4, s), $mul(2, s), mane);
    $K(p.ellipse, p, [X(84), Y(17), $mul(3.4, s), $mul(4.2, s), "white"], {lum: 0.95});
    p.circle(X(85), Y(18), $mul(2.4, s), eye);
    $K(p.circle, p, [X(85.5), Y(18.5), $mul(1.2, s), "black"], {lum: 0.1});
    $K(p.circle, p, [X(94), Y(24), $mul(0.9, s), "mouth"], {lum: 0.3});
    return null;
  }, ["p", "ox", "oy", "s", "coat", "mane", "kind", "flip", "eye", "tail"]);
  $M.pony_side = pony_side;
  _p = $K(picture, null, ["pony_tolly", 100, 90], {height: 0.55})((p) => {
    mats(p);
    $K(pony_side, null, [p, 4, 86, 0.9, "slate", "manewhite"], {flip: false});
    p.chain([[78, 60], [70, 76], [62, 88]], 1.5, 1.5, "thatch");
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["pony_granny", 100, 90], {height: 0.55})((p) => {
    mats(p);
    $K(pony_side, null, [p, 4, 86, 0.9, "lilac", "manewhite"], {eye: "eyeviolet"});
    $K(p.ellipse, p, [46, 44, 20, 10, "rose"], {lum: 0.55, tex: 0.3});
    p.circle(76, 16, 6, "manewhite");
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["pony_flint", 100, 90], {height: 0.55})((p) => {
    mats(p);
    $K(pony_side, null, [p, 4, 86, 0.9, "mocha", "manegold"], {eye: "eyeamber"});
    p.ellipse(74, 20, 11, 6, "honey");
    $K(p.circle, p, [82, 20, 3, "warmglow"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = picture("mayor_face")((p) => {
    mats(p);
    $K(pony_face, null, [p, "cream", "manegold", "eyemint"], {lashes: true});
    $K(p.poly, p, [[[40, 160], [120, 112], [132, 124], [56, 172]], "redcap"], {lum: 0.6, grad: 0.2});
    p.circle(92, 136, 7, "honey");
    $K(p.ellipse, p, [92, 40, 30, 7, "black"], {lum: 0.3});
    $K(p.rect, p, [74, 6, 36, 34, "black"], {lum: 0.3, gradx: -0.3});
    $K(p.rect, p, [74, 30, 36, 5, "redcap"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = picture("barley_face")((p) => {
    mats(p);
    pony_face(p, "peach", "manebrown", "eyeamber");
    $K(p.ellipse, p, [92, 42, 48, 10, "thatch"], {tex: 0.3});
    $K(p.ellipse, p, [92, 30, 26, 16, "thatch"], {tex: 0.3});
    p.line(36, 106, 20, 116, "thatch", 0.7, 2);
    $K(p.poly, p, [[[52, 150], [132, 150], [140, 160], [44, 160]], "manebrown"], {lum: 0.5});
    return null;
  });
  $M._p = _p;
  _p = picture("hazel_face")((p) => {
    mats(p);
    $K(pony_face, null, [p, "mint", "manebrown", "eyeamber"], {kind: "unicorn", lashes: true});
    $K(glasses, null, [p], {half: true});
    $K(p.poly, p, [[[70, 36], [112, 28], [116, 42], [74, 48]], "white"], {lum: 0.85});
    $K(p.rect, p, [90, 32, 4, 10, "redcap"], {lum: 0.6});
    $K(p.rect, p, [87, 35, 10, 4, "redcap"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = picture("kettle_face")((p) => {
    let k;
    mats(p);
    $K(pony_face, null, [p, "butter", "manered", "eyeblue"], {lashes: true});
    $K(p.poly, p, [[[50, 140], [136, 140], [144, 160], [44, 160]], "white"], {lum: 0.85});
    $K(p.ellipse, p, [96, 40, 34, 14, "rose"], {lum: 0.7});
    for (let $54 = 0, $54e = 5; $54 < $54e; $54 += 1) {
      k = $54;
      $K(p.circle, p, [(70 + (k * 12)), 32, 3, "white"], {lum: 0.95});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("quill_face")((p) => {
    mats(p);
    $K(pony_face, null, [p, "lilac", "manepurple", "eyeviolet"], {kind: "unicorn"});
    glasses(p);
    $K(p.chain, p, [[[118, 20], [126, 46]], 1.2, 1.2, "white"], {lum: 0.8});
    $K(p.poly, p, [[[116, 14], [130, 24], [124, 44], [118, 30]], "white"], {lum: 0.85});
    $K(p.rect, p, [40, 140, 44, 20, "redcap"], {lum: 0.45, gradx: -0.3});
    $K(p.rect, p, [44, 142, 3, 18, "honey"], {lum: 0.7});
    return null;
  });
  $M._p = _p;
  _p = picture("tolly_face")((p) => {
    mats(p);
    $K(pony_face, null, [p, "slate", "manewhite", "eyeblue"], {old: true});
    $K(p.chain, p, [[[40, 110], [52, 126], [50, 140]], 9, 4, "manewhite"], {tex: 0.2});
    $K(p.ellipse, p, [90, 40, 32, 8, "manebrown"], {lum: 0.45});
    p.ellipse(92, 30, 22, 12, "manebrown");
    return null;
  });
  $M._p = _p;
  _p = picture("granny_face")((p) => {
    let k;
    mats(p);
    $K(pony_face, null, [p, "lilac", "manewhite", "eyeviolet"], {old: true, lashes: true});
    $K(glasses, null, [p], {m: "honey"});
    $K(p.circle, p, [104, 26, 14, "manewhite"], {tex: 0.2});
    $K(p.poly, p, [[[40, 150], [150, 130], [156, 160], [34, 160]], "rose"], {lum: 0.6, tex: 0.3});
    for (let $64 = 0, $64e = 6; $64 < $64e; $64 += 1) {
      k = $64;
      p.line((48 + (k * 18)), (150 - (k * 3)), (54 + (k * 18)), 160, "rose", 0.35, 1);
    }
    return null;
  });
  $M._p = _p;
  _p = picture("flint_face")((p) => {
    mats(p);
    $K(pony_face, null, [p, "mocha", "manegold", "eyeamber"], {old: true});
    p.ellipse(90, 44, 40, 14, "honey");
    p.ellipse(90, 34, 30, 20, "honey");
    p.circle(70, 38, 8, "tin");
    $K(p.circle, p, [70, 38, 5, "warmglow"], {lum: 0.95});
    p.chain([[40, 110], [50, 128]], 7, 4, "manegold");
    return null;
  });
  $M._p = _p;
  _p = picture("nimbus_face")((p) => {
    mats(p);
    $K(pony_face, null, [p, "sky", "manewhite", "eyeblue"], {kind: "pegasus", old: true});
    p.ellipse(92, 40, 30, 8, "tin");
    p.line(92, 34, 92, 4, "tin", 0.6, 2);
    $K(p.poly, p, [[[92, 6], [112, 10], [92, 14]], "honey"], {lum: 0.7});
    $K(p.poly, p, [[[92, 6], [80, 10], [92, 14]], "tin"], {lum: 0.6});
    $K(p.rect, p, [60, 60, 40, 10, "manebrown"], {lum: 0.35});
    $K(p.circle, p, [72, 66, 8, "ice"], {lum: 0.7});
    $K(p.circle, p, [92, 66, 8, "ice"], {lum: 0.7});
    return null;
  });
  $M._p = _p;
  _p = picture("tortoise_face")((p) => {
    let x, y, k;
    mats(p);
    $K(p.ellipse, p, [110, 150, 70, 46, "shell"], {tex: 0.2});
    for (const $72 of [[86, 126], [118, 120], [140, 140], [100, 150]]) {
      const $73 = $u($72);
      x = $73[0];
      y = $73[1];
      $K(p.poly, p, [[[(x - 12), y], [x, (y - 10)], [(x + 12), y], [(x + 8), (y + 12)], [(x - 8), (y + 12)]], "shell"], {lum: 0.45});
    }
    for (let $75 = 0, $75e = 5; $75 < $75e; $75 += 1) {
      k = $75;
      p.chain([[(96 + (k * 10)), 112], [(90 + (k * 12)), 96], [(94 + (k * 12)), 84]], 2, 1, "grass");
    }
    $K(p.limb, p, [70, 130, 52, 86, 16, 14, "moss"], {tex: 0.15});
    $K(p.ellipse, p, [46, 72, 28, 22, "moss"], {tex: 0.15});
    $K(p.ellipse, p, [42, 70, 8, 5, "white"], {lum: 0.85});
    $K(p.ellipse, p, [42, 72, 8, 3, "moss"], {lum: 0.35});
    $K(p.circle, p, [40, 71, 2.5, "black"], {lum: 0.1});
    p.line(22, 84, 40, 86, "mouth", 0.3, 1.5);
    return null;
  });
  $M._p = _p;
  _p = picture("squirrel", 150, 140)((p) => {
    let x;
    mats(p);
    $K(p.chain, p, [[[96, 120], [128, 110], [138, 76], [124, 40], [100, 30]], 18, 24, "manered"], {tex: 0.35});
    $K(p.ellipse, p, [80, 104, 26, 32, "manered"], {tex: 0.1});
    p.ellipse(74, 112, 14, 20, "cream");
    p.ellipse(62, 66, 22, 20, "manered");
    $K(p.poly, p, [[[56, 50], [60, 30], [70, 48]], "manered"], {lum: 0.6});
    $K(p.poly, p, [[[70, 48], [78, 30], [82, 52]], "manered"], {lum: 0.5});
    $K(p.circle, p, [56, 64, 6, "black"], {lum: 0.15});
    $K(p.circle, p, [54, 62, 2, "white"], {lum: 1.0});
    $K(p.circle, p, [42, 72, 3, "mouth"], {lum: 0.3});
    p.ellipse(66, 96, 8, 6, "manered");
    p.circle(60, 98, 7, "bark");
    for (const $88 of [66, 92]) {
      x = $88;
      p.ellipse(x, 134, 12, 5, "manered");
    }
    return null;
  });
  $M._p = _p;
  _p = picture("bee", 120, 110)((p) => {
    let x;
    mats(p);
    $K(p.ellipse, p, [42, 34, 26, 14, "glass"], {lum: 0.85, angle: -0.4});
    $K(p.ellipse, p, [78, 30, 26, 14, "glass"], {lum: 0.8, angle: 0.4});
    p.ellipse(62, 64, 34, 26, "honey");
    for (const $91 of [46, 62, 78]) {
      x = $91;
      $K(p.rect, p, [(x - 4), 42, 7, 44, "black"], {lum: 0.25});
    }
    $K(p.poly, p, [[[94, 64], [110, 62], [96, 72]], "black"], {lum: 0.3});
    $K(p.circle, p, [32, 62, 18, "black"], {lum: 0.3});
    $K(p.circle, p, [26, 58, 6, "white"], {lum: 0.95});
    $K(p.circle, p, [25, 59, 3.5, "black"], {lum: 0.1});
    p.line(24, 46, 16, 30, "black", 0.3, 1.5);
    p.line(32, 44, 34, 28, "black", 0.3, 1.5);
    p.line(18, 70, 30, 72, "mouth", 0.4, 1.5);
    return null;
  });
  $M._p = _p;
  bird = $f((p, cx, cy, s = 1.0, queen = false) => {
    let Q, x;
    Q = (x, y) => {
      return [$add(cx, $mul(x, s)), $add(cy, $mul(y, s))];
    };
    $K(p.poly, p, [[Q(30, 10), Q(78, 40), Q(80, 52), Q(34, 26)], "magpieblue"], {lum: 0.45});
    p.ellipse(cx, cy, $mul(34, s), $mul(24, s), "black");
    p.ellipse($add(cx, $mul(2, s)), $add(cy, $mul(8, s)), $mul(22, s), $mul(14, s), "white");
    $K(p.ellipse, p, [$add(cx, $mul(8, s)), $sub(cy, $mul(4, s)), $mul(22, s), $mul(12, s), "magpieblue"], {angle: 0.3});
    p.circle($sub(cx, $mul(30, s)), $sub(cy, $mul(18, s)), $mul(15, s), "black");
    $K(p.circle, p, [$sub(cx, $mul(34, s)), $sub(cy, $mul(21, s)), $mul(4, s), "white"], {lum: 0.95});
    $K(p.circle, p, [$sub(cx, $mul(35, s)), $sub(cy, $mul(21, s)), $mul(2.4, s), "black"], {lum: 0.1});
    $K(p.poly, p, [[Q(-42, -16), Q(-62, -12), Q(-42, -9)], "black"], {lum: 0.35});
    for (const $102 of [-6, 8]) {
      x = $102;
      p.line($add(cx, $mul(x, s)), $add(cy, $mul(20, s)), $add(cx, $mul(x, s)), $add(cy, $mul(36, s)), "black", 0.3, $mul(2, s));
    }
    if ($T(queen)) {
      $K(p.poly, p, [[Q(-42, -30), Q(-40, -46), Q(-34, -36), Q(-30, -50), Q(-25, -36), Q(-20, -46), Q(-18, -30)], "honey"], {lum: 0.75});
      p.chain([Q(-12, -10), Q(4, 2), Q(-6, 22), Q(10, 36)], $mul(3, s), $mul(2, s), "redcap");
      $K(p.circle, p, [$sub(cx, $mul(24, s)), $sub(cy, $mul(6, s)), $mul(3, s), "crystal"], {lum: 0.8});
    }
    return null;
  }, ["p", "cx", "cy", "s", "queen"]);
  $M.bird = bird;
  _p = picture("magpie", 140, 110)((p) => {
    mats(p);
    bird(p, 76, 58);
    return null;
  });
  $M._p = _p;
  _p = picture("magpiequeen", 190, 170)((p) => {
    let k, m;
    mats(p);
    $K(p.ellipse, p, [100, 150, 80, 18, "bark"], {tex: 0.4});
    for (let $106 = 0, $106e = 9; $106 < $106e; $106 += 1) {
      k = $106;
      p.line((30 + (k * 16)), (142 + ($modn(k, 3) * 4)), (46 + (k * 16)), 156, "bark", 0.35, 2);
    }
    { let $107n = 0; for (const $107 of ["redcap", "tin", "honey", "crystal", "sky"]) {
      k = $107n++;
      m = $107;
      $K(p.circle, p, [(46 + (k * 26)), (140 - ($modn(k, 2) * 4)), 4, m], {lum: 0.8});
    } }
    $K(bird, null, [p, 104, 92, 1.5], {queen: true});
    return null;
  });
  $M._p = _p;
  _p = picture("badger", 170, 120)((p) => {
    let x;
    mats(p);
    for (const $109 of [60, 120]) {
      x = $109;
      p.limb(x, 80, x, 108, 9, 8, "velvet");
    }
    $K(p.ellipse, p, [100, 70, 58, 30, "slate"], {tex: 0.3});
    p.ellipse(44, 74, 30, 22, "manewhite");
    $K(p.poly, p, [[[16, 80], [44, 54], [74, 66], [60, 74], [24, 86]], "black"], {lum: 0.3});
    $K(p.ellipse, p, [28, 70, 10, 5, "black"], {lum: 0.25, angle: -0.4});
    $K(p.circle, p, [28, 70, 3, "eyeamber"], {lum: 0.6});
    $K(p.circle, p, [16, 84, 4, "black"], {lum: 0.15});
    $K(p.ellipse, p, [52, 52, 7, 6, "black"], {lum: 0.3});
    p.line(20, 92, 34, 94, "mouth", 0.4, 1.5);
    return null;
  });
  $M._p = _p;
  _p = picture("puffcap", 110, 130)((p) => {
    let x, y, r, s;
    mats(p);
    p.ellipse(55, 104, 22, 24, "cream");
    p.ellipse(55, 56, 48, 34, "redcap");
    for (const $116 of [[36, 40, 7], [64, 32, 6], [82, 50, 6], [24, 56, 4], [54, 52, 4]]) {
      const $117 = $u($116);
      x = $117[0];
      y = $117[1];
      r = $117[2];
      $K(p.circle, p, [x, y, r, "white"], {lum: 0.95});
    }
    $K(p.ellipse, p, [55, 66, 40, 6, "cream"], {lum: 0.55});
    for (const $120 of [-1, 1]) {
      s = $120;
      $K(p.circle, p, [(55 + $mul(s, 8)), 96, 4, "black"], {lum: 0.1});
      $K(p.circle, p, [(54 + $mul(s, 8)), 94, 1.5, "white"], {lum: 1.0});
      p.limb((55 + $mul(s, 20)), 104, (55 + $mul(s, 30)), 92, 4, 3, "cream");
    }
    p.line(48, 110, 62, 110, "mouth", 0.4, 1.5);
    return null;
  });
  $M._p = _p;
  _p = picture("troll", 190, 190)((p) => {
    let s, k;
    mats(p);
    for (const $123 of [-1, 1]) {
      s = $123;
      $K(p.limb, p, [(95 + $mul(s, 28)), 140, (95 + $mul(s, 32)), 180, 16, 14, "moss"], {tex: 0.2});
      p.ellipse((95 + $mul(s, 34)), 182, 20, 8, "moss");
    }
    $K(p.ellipse, p, [95, 110, 58, 54, "moss"], {tex: 0.3});
    $K(p.ellipse, p, [95, 124, 36, 30, "manebrown"], {lum: 0.5, tex: 0.5});
    for (const $127 of [-1, 1]) {
      s = $127;
      $K(p.chain, p, [[[(95 + $mul(s, 50)), 82], [(95 + $mul(s, 70)), 120], [(95 + $mul(s, 60)), 150]], 14, 12, "moss"], {tex: 0.2});
    }
    $K(p.ellipse, p, [95, 56, 40, 34, "moss"], {tex: 0.2});
    for (let $130 = 0, $130e = 6; $130 < $130e; $130 += 1) {
      k = $130;
      p.chain([[(66 + (k * 12)), 28], [(60 + (k * 12)), 12]], 3, 1, "grass");
    }
    $K(p.ellipse, p, [95, 68, 16, 20, "rose"], {tex: 0.1});
    p.chain([[95, 86], [95, 92]], 2, 4, "grass");
    for (const $132 of [-1, 1]) {
      s = $132;
      $K(p.circle, p, [(95 + $mul(s, 18)), 48, 7, "white"], {lum: 0.95});
      $K(p.circle, p, [(95 + $mul(s, 17)), 49, 3.5, "black"], {lum: 0.1});
      p.line((95 + $mul(s, 10)), 38, (95 + $mul(s, 26)), 40, "manebrown", 0.3, 3);
    }
    p.line(78, 90, 112, 90, "mouth", 0.3, 2);
    $K(p.poly, p, [[[84, 90], [88, 98], [92, 90]], "white"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = picture("bat", 160, 100)((p) => {
    let s;
    mats(p);
    for (const $136 of [-1, 1]) {
      s = $136;
      $K(p.poly, p, [[[80, 46], [(80 + $mul(s, 74)), 20], [(80 + $mul(s, 64)), 42], [(80 + $mul(s, 54)), 36], [(80 + $mul(s, 46)), 58], [(80 + $mul(s, 30)), 52]], "berry"], {lum: 0.4, grad: 0.2});
      $K(p.poly, p, [[[(80 + $mul(s, 10)), 34], [(80 + $mul(s, 16)), 14], [(80 + $mul(s, 20)), 34]], "velvet"], {lum: 0.5});
    }
    p.ellipse(80, 54, 16, 22, "velvet");
    p.circle(80, 40, 13, "velvet");
    for (const $139 of [-1, 1]) {
      s = $139;
      $K(p.circle, p, [(80 + $mul(s, 5)), 38, 3, "white"], {lum: 0.95});
      $K(p.circle, p, [(80 + $mul(s, 5)), 39, 1.6, "black"], {lum: 0.1});
    }
    $K(p.poly, p, [[[76, 47], [78, 52], [80, 47]], "white"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  mole = $f((p, cx, cy, s = 1.0, king = false) => {
    let Q, k, j, x;
    Q = (x, y) => {
      return [$add(cx, $mul(x, s)), $add(cy, $mul(y, s))];
    };
    $K(p.ellipse, p, [cx, cy, $mul(30, s), $mul(36, s), "velvet"], {tex: 0.2});
    $K(p.ellipse, p, [cx, $add(cy, $mul(6, s)), $mul(18, s), $mul(24, s), "slate"], {lum: 0.4});
    p.ellipse(cx, $sub(cy, $mul(34, s)), $mul(22, s), $mul(18, s), "velvet");
    p.ellipse(cx, $sub(cy, $mul(22, s)), $mul(9, s), $mul(7, s), "rose");
    p.circle(cx, $sub(cy, $mul(26, s)), $mul(4, s), "manepink");
    for (const $145 of [-1, 1]) {
      k = $145;
      $K(p.circle, p, [$add(cx, $mul($mul(k, 9), s)), $sub(cy, $mul(38, s)), $mul(2, s), "black"], {lum: 0.05});
      $K(p.ellipse, p, [$add(cx, $mul($mul(k, 26), s)), $sub(cy, $mul(4, s)), $mul(12, s), $mul(8, s), "rose"], {angle: $mul(k, 0.5)});
      for (let $148 = 0, $148e = 3; $148 < $148e; $148 += 1) {
        j = $148;
        p.line($add(cx, $mul($mul(k, (30 + (j * 3))), s)), $sub(cy, $mul(8, s)), $add(cx, $mul($mul(k, (36 + (j * 3))), s)), $sub(cy, $mul(12, s)), "cream", 0.8, 1);
      }
    }
    if ($T(king)) {
      $K(p.poly, p, [[Q(-18, -46), Q(-16, -66), Q(-8, -54), Q(0, -70), Q(8, -54), Q(16, -66), Q(18, -46)], "tin"], {lum: 0.7});
      for (const $150 of [-8, 0, 8]) {
        x = $150;
        $K(p.circle, p, [$add(cx, $mul(x, s)), $sub(cy, $mul(50, s)), $mul(2, s), "crystal"], {lum: 0.8});
      }
      $K(p.poly, p, [[Q(-30, -10), Q(30, -10), Q(36, 30), Q(-36, 30)], "redcap"], {lum: 0.45, gradx: -0.3});
    } else {
      p.ellipse(cx, $sub(cy, $mul(44, s)), $mul(20, s), $mul(10, s), "honey");
      p.line($add(cx, $mul(34, s)), $sub(cy, $mul(30, s)), $add(cx, $mul(30, s)), $add(cy, $mul(30, s)), "bark", 0.5, $mul(3, s));
      $K(p.poly, p, [[Q(24, 28), Q(38, 28), Q(36, 44), Q(26, 44)], "tin"], {lum: 0.6});
    }
    return null;
  }, ["p", "cx", "cy", "s", "king"]);
  $M.mole = mole;
  _p = picture("mole", 120, 130)((p) => {
    mats(p);
    mole(p, 56, 84);
    return null;
  });
  $M._p = _p;
  _p = picture("moleking", 180, 180)((p) => {
    let x;
    mats(p);
    $K(p.rect, p, [20, 110, 140, 60, "tin"], {lum: 0.4, gradx: -0.3});
    for (const $155 of [40, 140]) {
      x = $155;
      $K(p.circle, p, [x, 170, 10, "black"], {lum: 0.3});
    }
    $K(mole, null, [p, 90, 110, 1.5], {king: true});
    return null;
  });
  $M._p = _p;
  _p = picture("beetle", 150, 110)((p) => {
    let k, s;
    mats(p);
    for (let $157 = 0, $157e = 3; $157 < $157e; $157 += 1) {
      k = $157;
      for (const $158 of [-1, 1]) {
        s = $158;
        p.chain([[(60 + (k * 16)), 64], [((60 + (k * 18)) + $mul(s, 4)), 84], [(54 + (k * 20)), 100]], 3, 2, "black");
      }
    }
    p.ellipse(84, 56, 50, 34, "sky");
    p.line(84, 24, 84, 88, "black", 0.3, 2);
    $K(p.circle, p, [70, 42, 8, "white"], {lum: 0.9});
    $K(p.ellipse, p, [30, 66, 20, 18, "black"], {lum: 0.3});
    for (const $161 of [-1, 1]) {
      s = $161;
      p.chain([[20, (58 + $mul(s, 8))], [6, (54 + $mul(s, 18))]], 3, 2, "black");
      $K(p.circle, p, [26, (62 + $mul(s, 6)), 4, "white"], {lum: 0.9});
      $K(p.circle, p, [25, (62 + $mul(s, 6)), 2, "black"], {lum: 0.1});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("rockling", 140, 140)((p) => {
    let s, x, y;
    mats(p);
    for (const $164 of [-1, 1]) {
      s = $164;
      $K(p.ellipse, p, [(70 + $mul(s, 22)), 124, 18, 12, "rock"], {tex: 0.2});
    }
    $K(p.ellipse, p, [70, 86, 44, 40, "rock"], {tex: 0.3});
    $K(p.ellipse, p, [70, 40, 30, 24, "rock"], {tex: 0.3});
    for (const $168 of [[56, 20], [70, 12], [84, 22]]) {
      const $169 = $u($168);
      x = $169[0];
      y = $169[1];
      $K(p.poly, p, [[[(x - 6), (y + 10)], [x, (y - 12)], [(x + 6), (y + 10)]], "crystal"], {lum: 0.75});
    }
    for (const $171 of [-1, 1]) {
      s = $171;
      $K(p.circle, p, [(70 + $mul(s, 10)), 42, 6, "crystal"], {lum: 0.95});
      $K(p.circle, p, [(70 + $mul(s, 10)), 42, 2.4, "white"], {lum: 1.0});
    }
    p.line(62, 56, 78, 56, "mouth", 0.3, 1.5);
    p.speckle("rock", 0.1, 0.15);
    return null;
  });
  $M._p = _p;
  _p = picture("glowworm", 150, 100)((p) => {
    let k, x, y;
    mats(p);
    for (let $174 = 0, $174e = 6; $174 < $174e; $174 += 1) {
      k = $174;
      x = (120 - (k * 18));
      y = (60 + (10 * math.sin(k)));
      $K(p.circle, p, [x, y, (14 - k), "glowgreen"], {lum: (0.5 + (0.08 * k))});
    }
    $K(p.circle, p, [130, 56, 16, "glowgreen"], {lum: 0.9});
    $K(p.circle, p, [126, 52, 4, "black"], {lum: 0.1});
    $K(p.circle, p, [136, 52, 4, "black"], {lum: 0.1});
    p.line(126, 64, 136, 64, "mouth", 0.4, 1.5);
    return null;
  });
  $M._p = _p;
  _p = picture("goat", 170, 150)((p) => {
    let x;
    mats(p);
    for (const $179 of [70, 128]) {
      x = $179;
      p.limb(x, 96, x, 140, 7, 6, "cream");
      p.ellipse(x, 142, 7, 4, "hoof");
    }
    $K(p.ellipse, p, [100, 84, 50, 28, "cream"], {tex: 0.25});
    p.limb(64, 76, 50, 40, 14, 12, "cream");
    p.ellipse(42, 36, 18, 15, "cream");
    p.ellipse(28, 46, 10, 9, "cream");
    p.chain([[48, 24], [62, 8], [78, 14], [74, 32]], 5, 3, "rock");
    p.chain([[30, 56], [28, 70]], 4, 2, "manewhite");
    $K(p.ellipse, p, [42, 32, 5, 3, "eyeamber"], {lum: 0.7});
    $K(p.rect, p, [40, 31, 5, 2, "black"], {lum: 0.1});
    p.chain([[146, 70], [156, 62]], 4, 2, "cream");
    return null;
  });
  $M._p = _p;
  _p = picture("snowhare", 130, 120)((p) => {
    let s, x;
    mats(p);
    $K(p.ellipse, p, [72, 82, 34, 28, "snowy"], {tex: 0.1});
    p.circle(104, 74, 9, "snowy");
    p.ellipse(46, 60, 18, 16, "snowy");
    for (const $184 of [0, 8]) {
      s = $184;
      $K(p.ellipse, p, [(50 + s), 24, 6, 22, "snowy"], {angle: $mul(0.1, s)});
      $K(p.ellipse, p, [(50 + s), 26, 3, 16, "rose"], {lum: 0.6, angle: $mul(0.1, s)});
    }
    $K(p.circle, p, [40, 58, 4, "black"], {lum: 0.1});
    $K(p.circle, p, [39, 56, 1.5, "white"], {lum: 1.0});
    $K(p.circle, p, [30, 66, 2.5, "rose"], {lum: 0.6});
    for (const $190 of [52, 86]) {
      x = $190;
      p.ellipse(x, 108, 14, 5, "snowy");
    }
    return null;
  });
  $M._p = _p;
  _p = picture("frostsprite", 120, 130)((p) => {
    let s, k, a, r;
    mats(p);
    for (const $191 of [-1, 1]) {
      s = $191;
      $K(p.ellipse, p, [(60 + $mul(s, 26)), 50, 24, 14, "ice"], {lum: 0.85, angle: $mul(s, -0.6)});
    }
    p.ellipse(60, 76, 12, 22, "frost");
    p.circle(60, 46, 14, "frost");
    for (let $193 = 0, $193e = 5; $193 < $193e; $193 += 1) {
      k = $193;
      a = ((-math.pi / 2) + ((k - 2) * 0.4));
      p.line(60, 36, (60 + (20 * math.cos(a))), (36 + (20 * math.sin(a))), "ice", 0.9, 2);
    }
    for (const $194 of [-1, 1]) {
      s = $194;
      $K(p.circle, p, [(60 + $mul(s, 5)), 46, 3, "ice"], {lum: 0.2});
    }
    p.line(55, 54, 65, 54, "mouth", 0.4, 1);
    for (let $196 = 0, $196e = 10; $196 < $196e; $196 += 1) {
      k = $196;
      r = random.Random(k);
      $K(p.circle, p, [r.uniform(10, 110), r.uniform(10, 120), 1.5, "white"], {lum: 1.0});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("snowbear", 190, 180)((p) => {
    let s;
    mats(p);
    for (const $198 of [-1, 1]) {
      s = $198;
      p.limb((95 + $mul(s, 36)), 120, (95 + $mul(s, 40)), 170, 18, 16, "snowy");
      p.ellipse((95 + $mul(s, 42)), 172, 20, 8, "snowy");
    }
    $K(p.ellipse, p, [95, 104, 62, 56, "snowy"], {tex: 0.15});
    for (const $200 of [-1, 1]) {
      s = $200;
      p.chain([[(95 + $mul(s, 50)), 80], [(95 + $mul(s, 74)), 60], [(95 + $mul(s, 80)), 40]], 16, 14, "snowy");
    }
    p.ellipse((95 + 80), 34, 16, 14, "snowy");
    p.line(165, 30, 178, 26, "bark", 0.4, 2);
    p.ellipse(95, 50, 36, 32, "snowy");
    for (const $201 of [-1, 1]) {
      s = $201;
      p.circle((95 + $mul(s, 28)), 24, 10, "snowy");
      $K(p.circle, p, [(95 + $mul(s, 28)), 24, 5, "rose"], {lum: 0.5});
      $K(p.circle, p, [(95 + $mul(s, 13)), 44, 4, "black"], {lum: 0.1});
    }
    p.ellipse(95, 62, 14, 10, "cream");
    $K(p.circle, p, [95, 58, 5, "black"], {lum: 0.1});
    p.line(86, 72, 104, 72, "mouth", 0.3, 2);
    return null;
  });
  $M._p = _p;
  drake = (p, cx, cy, s = 1.0) => {
    let Q, side, lum, k, x;
    Q = (x, y) => {
      return [$add(cx, $mul(x, s)), $add(cy, $mul(y, s))];
    };
    for (const $205 of [[-1, 0.55], [1, 0.7]]) {
      const $206 = $u($205);
      side = $206[0];
      lum = $206[1];
      $K(p.poly, p, [[Q($mul(side, 8), -20), Q($mul(side, 70), -64), Q($mul(side, 64), -36), Q($mul(side, 78), -24), Q($mul(side, 56), -12), Q($mul(side, 66), 4), Q($mul(side, 30), -2)], "ice"], {lum: lum, grad: 0.3});
      for (let $208 = 0, $208e = 3; $208 < $208e; $208 += 1) {
        k = $208;
        p.line($add(cx, $mul($mul(side, 10), s)), $sub(cy, $mul(18, s)), $add(cx, $mul($mul(side, (60 + $mul(k, 6))), s)), $add(cy, $mul((-50 + $mul(k, 24)), s)), "frost", 0.4, $mul(1.5, s));
      }
    }
    p.chain([Q(20, 30), Q(50, 46), Q(66, 34), Q(72, 18)], $mul(10, s), $mul(3, s), "frost");
    $K(p.poly, p, [[Q(70, 22), Q(82, 10), Q(78, 26)], "ice"], {lum: 0.8});
    $K(p.ellipse, p, [cx, $add(cy, $mul(20, s)), $mul(34, s), $mul(30, s), "frost"], {tex: 0.1});
    $K(p.ellipse, p, [$sub(cx, $mul(4, s)), $add(cy, $mul(26, s)), $mul(20, s), $mul(22, s), "snowy"], {lum: 0.85});
    for (let $212 = 0, $212e = 4; $212 < $212e; $212 += 1) {
      k = $212;
      p.line($sub(cx, $mul(18, s)), $add(cy, $mul((14 + $mul(k, 8)), s)), $add(cx, $mul(10, s)), $add(cy, $mul((14 + $mul(k, 8)), s)), "frost", 0.6, 1);
    }
    for (const $213 of [-20, 16]) {
      x = $213;
      p.ellipse($add(cx, $mul(x, s)), $add(cy, $mul(50, s)), $mul(12, s), $mul(7, s), "frost");
    }
    p.limb($sub(cx, $mul(6, s)), $sub(cy, $mul(6, s)), $sub(cx, $mul(14, s)), $sub(cy, $mul(30, s)), $mul(12, s), $mul(10, s), "frost");
    p.ellipse($sub(cx, $mul(18, s)), $sub(cy, $mul(42, s)), $mul(24, s), $mul(20, s), "frost");
    p.ellipse($sub(cx, $mul(36, s)), $sub(cy, $mul(34, s)), $mul(14, s), $mul(10, s), "frost");
    for (const $214 of [-1, 1]) {
      k = $214;
      $K(p.poly, p, [[Q((-10 + $mul(k, 8)), -58), Q((-4 + $mul(k, 14)), -82), Q((-2 + $mul(k, 8)), -56)], "ice"], {lum: 0.85});
    }
    $K(p.ellipse, p, [$sub(cx, $mul(20, s)), $sub(cy, $mul(44, s)), $mul(7, s), $mul(9, s), "white"], {lum: 0.95});
    $K(p.ellipse, p, [$sub(cx, $mul(22, s)), $sub(cy, $mul(43, s)), $mul(5, s), $mul(7, s), "ice"], {lum: 0.6});
    $K(p.circle, p, [$sub(cx, $mul(23, s)), $sub(cy, $mul(42, s)), $mul(2.5, s), "black"], {lum: 0.1});
    $K(p.circle, p, [$sub(cx, $mul(24, s)), $sub(cy, $mul(46, s)), $mul(1.5, s), "white"], {lum: 1.0});
    $K(p.circle, p, [$sub(cx, $mul(44, s)), $sub(cy, $mul(36, s)), $mul(1.5, s), "mouth"], {lum: 0.3});
    p.line($sub(cx, $mul(46, s)), $sub(cy, $mul(28, s)), $sub(cx, $mul(32, s)), $sub(cy, $mul(28, s)), "mouth", 0.4, $mul(1.2, s));
    return null;
  };
  $M.drake = drake;
  _p = picture("drake", 190, 180)((p) => {
    mats(p);
    drake(p, 96, 104, 1.1);
    p.line(86, 70, 92, 112, "manewhite", 0.6, 1.2);
    $K(p.ellipse, p, [92, 116, 7, 9, "crystal"], {lum: 0.75});
    return null;
  });
  $M._p = _p;
  hedgehog = (p, cx, cy, s = 1.0) => {
    let k, x, a, r;
    for (let $222 = 0, $222e = 40; $222 < $222e; $222 += 1) {
      k = $222;
      a = (math.pi * (0.95 + ((1.1 * k) / 40)));
      r = random.Random(k).uniform(0.9, 1.15);
      $K(p.poly, p, [[[$add(cx, $mul($mul(40, s), math.cos((a - 0.1)))), $add(cy, $mul($mul(32, s), math.sin((a - 0.1))))], [$add(cx, $mul($mul($mul(58, r), s), math.cos(a))), $add(cy, $mul($mul($mul(46, r), s), math.sin(a)))], [$add(cx, $mul($mul(40, s), math.cos((a + 0.1)))), $add(cy, $mul($mul(32, s), math.sin((a + 0.1))))]], "manebrown"], {lum: (0.4 + $mul(0.25, random.Random((k + 99)).random()))});
    }
    $K(p.ellipse, p, [cx, cy, $mul(44, s), $mul(34, s), "manebrown"], {tex: 0.4});
    p.ellipse($sub(cx, $mul(42, s)), $add(cy, $mul(12, s)), $mul(18, s), $mul(14, s), "peach");
    $K(p.circle, p, [$sub(cx, $mul(58, s)), $add(cy, $mul(14, s)), $mul(4, s), "black"], {lum: 0.1});
    $K(p.circle, p, [$sub(cx, $mul(42, s)), $add(cy, $mul(6, s)), $mul(3.5, s), "black"], {lum: 0.1});
    $K(p.circle, p, [$sub(cx, $mul(43, s)), $add(cy, $mul(5, s)), $mul(1.2, s), "white"], {lum: 1.0});
    for (const $228 of [-24, 20]) {
      x = $228;
      p.ellipse($add(cx, $mul(x, s)), $add(cy, $mul(32, s)), $mul(9, s), $mul(5, s), "peach");
    }
    return null;
  };
  $M.hedgehog = hedgehog;
  _p = picture("hedgehog", 140, 110)((p) => {
    mats(p);
    hedgehog(p, 78, 64, 0.9);
    return null;
  });
  $M._p = _p;
  _p = picture("thornhog", 200, 170)((p) => {
    let k;
    mats(p);
    hedgehog(p, 112, 100, 1.5);
    for (let $229 = 0, $229e = 5; $229 < $229e; $229 += 1) {
      k = $229;
      $K(p.circle, p, [(60 + (k * 22)), (60 - ($modn(k, 2) * 10)), 5, "berry"], {lum: 0.6});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["tortoise", 120, 80], {height: 0.45})((p) => {
    let x, y, k;
    mats(p);
    $K(p.ellipse, p, [66, 46, 44, 30, "shell"], {tex: 0.2});
    for (const $232 of [[50, 36], [74, 30], [90, 44], [62, 52]]) {
      const $233 = $u($232);
      x = $233[0];
      y = $233[1];
      $K(p.poly, p, [[[(x - 10), y], [x, (y - 8)], [(x + 10), y], [(x + 6), (y + 9)], [(x - 6), (y + 9)]], "shell"], {lum: 0.45});
    }
    for (let $235 = 0, $235e = 4; $235 < $235e; $235 += 1) {
      k = $235;
      p.chain([[(52 + (k * 10)), 20], [(48 + (k * 12)), 6]], 2, 1, "grass");
    }
    p.ellipse(66, 70, 46, 6, "moss");
    p.limb(26, 56, 14, 44, 8, 7, "moss");
    p.ellipse(12, 40, 11, 9, "moss");
    $K(p.circle, p, [8, 38, 2, "black"], {lum: 0.1});
    for (const $237 of [38, 92]) {
      x = $237;
      p.ellipse(x, 72, 8, 6, "moss");
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["tree", 110, 170], {height: 1.4})((p) => {
    let x, y, r;
    mats(p);
    $K(p.limb, p, [55, 170, 55, 90, 9, 6, "bark"], {tex: 0.3});
    for (const $239 of [[55, 50, 34], [30, 74, 26], [82, 72, 26], [55, 86, 26], [42, 30, 20], [70, 28, 20]]) {
      const $240 = $u($239);
      x = $240[0];
      y = $240[1];
      r = $240[2];
      $K(p.circle, p, [x, y, r, "leaf"], {tex: 0.35});
    }
    p.speckle("leaf", 0.12, 0.15);
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["appletree", 110, 150], {height: 1.1})((p) => {
    let x, y, r, rng, _, k;
    mats(p);
    $K(p.limb, p, [55, 150, 55, 80, 8, 6, "bark"], {tex: 0.3});
    for (const $243 of [[55, 48, 32], [30, 66, 24], [80, 64, 24], [55, 78, 22]]) {
      const $244 = $u($243);
      x = $244[0];
      y = $244[1];
      r = $244[2];
      $K(p.circle, p, [x, y, r, "leaf"], {tex: 0.35});
    }
    rng = random.Random(4);
    for (let $246 = 0, $246e = 12; $246 < $246e; $246 += 1) {
      _ = $246;
      $K(p.circle, p, [rng.uniform(22, 88), rng.uniform(26, 86), 3.5, "redcap"], {lum: 0.75});
    }
    for (let $248 = 0, $248e = 6; $248 < $248e; $248 += 1) {
      k = $248;
      $K(p.circle, p, [(20 + (k * 14)), (40 + ($modn(k, 3) * 18)), 2.5, "rose"], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["bigoak", 190, 200], {height: 1.7})((p) => {
    let x, y, r, rng, _;
    mats(p);
    $K(p.limb, p, [95, 200, 95, 100, 22, 14, "bark"], {tex: 0.35});
    p.limb(95, 130, 40, 90, 8, 5, "bark");
    p.limb(95, 120, 150, 84, 8, 5, "bark");
    for (const $251 of [[95, 56, 50], [44, 80, 36], [148, 76, 36], [60, 34, 30], [130, 34, 30], [95, 96, 34]]) {
      const $252 = $u($251);
      x = $252[0];
      y = $252[1];
      r = $252[2];
      $K(p.circle, p, [x, y, r, "leaf"], {tex: 0.35});
    }
    rng = random.Random(9);
    for (let $254 = 0, $254e = 14; $254 < $254e; $254 += 1) {
      _ = $254;
      { const $255 = rng.uniform(30, 160), $256 = rng.uniform(20, 110);
        x = $255;
        y = $256;
      }
      p.line(x, y, $add(x, rng.uniform(-4, 4)), (y + 14), "redcap", 0.7, 2);
    }
    for (let $257 = 0, $257e = 10; $257 < $257e; $257 += 1) {
      _ = $257;
      $K(p.circle, p, [rng.uniform(30, 160), rng.uniform(20, 110), 2.5, "tin"], {lum: 0.95});
    }
    $K(p.ellipse, p, [95, 30, 30, 10, "bark"], {tex: 0.5});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["snowpine", 100, 170], {height: 1.4})((p) => {
    let k, y, w;
    mats(p);
    p.limb(50, 170, 50, 140, 6, 5, "bark");
    for (let $260 = 0, $260e = 5; $260 < $260e; $260 += 1) {
      k = $260;
      y = (140 - (k * 26));
      w = (46 - (k * 8));
      $K(p.poly, p, [[[(50 - w), y], [50, (y - 40)], [(50 + w), y]], "moss"], {lum: 0.45, grad: 0.3});
      $K(p.poly, p, [[[((50 - w) + 4), (y - 4)], [50, (y - 40)], [((50 + w) - 6), (y - 8)], [50, (y - 18)]], "snowy"], {lum: 0.85});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["flowers", 100, 50], {height: 0.25})((p) => {
    let rng, _, x, y;
    mats(p);
    rng = random.Random(3);
    for (let $263 = 0, $263e = 18; $263 < $263e; $263 += 1) {
      _ = $263;
      { const $264 = rng.uniform(8, 92), $265 = rng.uniform(20, 46);
        x = $264;
        y = $265;
      }
      p.line(x, y, x, (y + 10), "leaf", 0.6, 1.5);
      $K(p.circle, p, [x, y, 4, rng.choice(["rose", "butter", "lilac", "white", "sky"])], {lum: 0.75});
      $K(p.circle, p, [x, y, 1.5, "honey"], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["flowerbed", 120, 60], {height: 0.3})((p) => {
    let rng, _, x, y;
    mats(p);
    $K(p.rect, p, [8, 36, 104, 22, "bark"], {lum: 0.45, gradx: -0.3});
    rng = random.Random(5);
    for (let $269 = 0, $269e = 26; $269 < $269e; $269 += 1) {
      _ = $269;
      { const $270 = rng.uniform(12, 108), $271 = rng.uniform(10, 36);
        x = $270;
        y = $271;
      }
      p.line(x, y, x, (y + 10), "leaf", 0.6, 1.5);
      $K(p.circle, p, [x, y, 4.5, rng.choice(["rose", "butter", "manepink", "lilac"])], {lum: 0.75});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["mushrooms", 120, 50], {height: 0.25})((p) => {
    let k, x, y;
    mats(p);
    for (let $273 = 0, $273e = 9; $273 < $273e; $273 += 1) {
      k = $273;
      x = (10 + (k * 12.5));
      y = (30 + (8 * math.sin((k * 1.7))));
      p.limb(x, (y + 14), x, y, 3, 3, "cream");
      p.ellipse(x, y, 8, 5, "white");
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["well", 100, 110], {height: 0.7})((p) => {
    let x;
    mats(p);
    $K(p.ellipse, p, [50, 88, 38, 14, "rock"], {tex: 0.3});
    $K(p.rect, p, [12, 70, 76, 20, "rock"], {lum: 0.5, gradx: -0.3, tex: 0.3});
    $K(p.ellipse, p, [50, 70, 38, 10, "rock"], {lum: 0.6});
    $K(p.ellipse, p, [50, 70, 30, 7, "water"], {lum: 0.3});
    for (const $278 of [16, 84]) {
      x = $278;
      $K(p.rect, p, [(x - 3), 20, 6, 52, "bark"], {lum: 0.5, gradx: -0.3});
    }
    $K(p.poly, p, [[[4, 24], [50, 2], [96, 24]], "roof"], {lum: 0.55, grad: 0.3});
    $K(p.ellipse, p, [50, 14, 30, 6, "grass"], {lum: 0.5, tex: 0.4});
    p.line(50, 24, 50, 54, "thatch", 0.5, 1.5);
    $K(p.rect, p, [44, 54, 12, 10, "bark"], {lum: 0.5});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["signpost", 70, 120], {height: 0.7})((p) => {
    let y;
    mats(p);
    $K(p.rect, p, [32, 30, 6, 90, "bark"], {lum: 0.5, gradx: -0.4});
    $K(p.poly, p, [[[6, 16], [54, 16], [64, 24], [54, 32], [6, 32]], "bark"], {lum: 0.65, grad: -0.3});
    $K(p.poly, p, [[[64, 42], [14, 42], [4, 50], [14, 58], [64, 58]], "bark"], {lum: 0.6, grad: -0.3});
    for (const $286 of [24, 50]) {
      y = $286;
      p.line(16, y, 48, y, "black", 0.2, 1);
    }
    p.circle(30, 12, 6, "leaf");
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["basket", 90, 60], {height: 0.35})((p) => {
    let y, x;
    mats(p);
    $K(p.poly, p, [[[10, 24], [80, 24], [74, 58], [16, 58]], "thatch"], {lum: 0.6, gradx: -0.3, tex: 0.3});
    for (let $288 = 28, $288e = 58; $288 < $288e; $288 += 6) {
      y = $288;
      p.line(12, y, 78, y, "thatch", 0.35, 1);
    }
    $K(p.rect, p, [8, 18, 74, 8, "thatch"], {lum: 0.7});
    $K(p.rect, p, [14, 12, 62, 8, "redcap"], {lum: 0.6});
    for (let $291 = 18, $291e = 76; $291 < $291e; $291 += 12) {
      x = $291;
      $K(p.rect, p, [x, 12, 6, 8, "white"], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["basket_open", 90, 60], {height: 0.35})((p) => {
    mats(p);
    $K(p.poly, p, [[[10, 24], [80, 24], [74, 58], [16, 58]], "thatch"], {lum: 0.6, gradx: -0.3, tex: 0.3});
    $K(p.ellipse, p, [45, 24, 35, 6, "shadow"], {lum: 0.1});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["stump", 100, 70], {height: 0.4})((p) => {
    mats(p);
    $K(p.rect, p, [18, 20, 64, 46, "bark"], {lum: 0.5, gradx: -0.4, tex: 0.3});
    $K(p.ellipse, p, [50, 20, 32, 9, "thatch"], {lum: 0.65});
    $K(p.ellipse, p, [50, 20, 22, 6, "bark"], {lum: 0.35});
    $K(p.ellipse, p, [50, 20, 12, 3, "shadow"], {lum: 0.1});
    p.ellipse(50, 66, 40, 6, "moss");
    $K(p.circle, p, [60, 18, 2, "tin"], {lum: 1.0});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["bridge", 160, 70], {height: 0.5})((p) => {
    let x;
    mats(p);
    $K(p.poly, p, [[[4, 66], [30, 30], [130, 30], [156, 66], [136, 66], [120, 44], [40, 44], [24, 66]], "rock"], {lum: 0.55, gradx: -0.2, tex: 0.3});
    $K(p.rect, p, [30, 22, 100, 10, "bark"], {lum: 0.6});
    for (let $302 = 34, $302e = 130; $302 < $302e; $302 += 12) {
      x = $302;
      p.line(x, 22, x, 32, "black", 0.2, 1);
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["minecart", 110, 80], {height: 0.45})((p) => {
    let x;
    mats(p);
    $K(p.poly, p, [[[8, 16], [102, 16], [92, 60], [18, 60]], "tin"], {lum: 0.5, gradx: -0.4, tex: 0.15});
    for (const $304 of [22, 88]) {
      x = $304;
      $K(p.circle, p, [x, 68, 10, "black"], {lum: 0.3});
      $K(p.circle, p, [x, 68, 4, "tin"], {lum: 0.7});
    }
    $K(p.ellipse, p, [55, 16, 46, 6, "rock"], {lum: 0.4, tex: 0.4});
    $K(p.rect, p, [6, 76, 98, 3, "tin"], {lum: 0.4});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["crystal", 90, 90], {height: 0.5})((p) => {
    let x, h, w;
    mats(p);
    for (const $309 of [[30, 60, 10], [46, 80, 13], [62, 54, 9], [20, 36, 7], [72, 34, 7]]) {
      const $310 = $u($309);
      x = $310[0];
      h = $310[1];
      w = $310[2];
      $K(p.poly, p, [[[$sub(x, w), 90], [$sub(x, $mul(w, 0.6)), (90 - $mul(h, 0.85))], [x, (90 - h)], [$add(x, $mul(w, 0.6)), (90 - $mul(h, 0.85))], [$add(x, w), 90]], "crystal"], {lum: 0.7, gradx: -0.5});
      p.line(x, (90 - h), x, 88, "white", 0.9, 1);
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["throne", 120, 100], {height: 0.6})((p) => {
    let x;
    mats(p);
    $K(p.rect, p, [14, 40, 92, 52, "tin"], {lum: 0.4, gradx: -0.3});
    $K(p.rect, p, [26, 52, 68, 20, "redcap"], {lum: 0.5});
    for (const $314 of [24, 96]) {
      x = $314;
      $K(p.circle, p, [x, 94, 8, "black"], {lum: 0.3});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["hut", 130, 120], {height: 0.85})((p) => {
    let y;
    mats(p);
    $K(p.rect, p, [14, 46, 102, 72, "bark"], {lum: 0.5, gradx: -0.3, tex: 0.3});
    for (let $317 = 50, $317e = 118; $317 < $317e; $317 += 9) {
      y = $317;
      p.line(14, y, 116, y, "bark", 0.3, 1);
    }
    $K(p.poly, p, [[[2, 50], [65, 6], [128, 50]], "snowy"], {lum: 0.8, grad: 0.2});
    $K(p.rect, p, [50, 74, 30, 44, "bark"], {lum: 0.35});
    $K(p.rect, p, [88, 62, 18, 16, "warmglow"], {lum: 0.7});
    p.line(65, 6, 65, -10, "tin", 0.6, 2);
    $K(p.poly, p, [[[65, -8], [84, -4], [65, 0]], "honey"], {lum: 0.7});
    $K(p.rect, p, [98, 14, 10, 30, "rock"], {lum: 0.5});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["crate", 90, 70], {height: 0.4})((p) => {
    mats(p);
    $K(p.rect, p, [8, 14, 74, 54, "bark"], {lum: 0.55, gradx: -0.3, tex: 0.2});
    p.line(8, 14, 82, 68, "bark", 0.35, 3);
    p.line(82, 14, 8, 68, "bark", 0.35, 3);
    $K(p.ellipse, p, [45, 14, 40, 6, "snowy"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["cairn", 80, 90], {height: 0.5})((p) => {
    let x, y, rx, ry;
    mats(p);
    for (const $325 of [[40, 80, 34, 10], [40, 64, 26, 9], [40, 48, 20, 8], [40, 34, 14, 7], [40, 22, 9, 6]]) {
      const $326 = $u($325);
      x = $326[0];
      y = $326[1];
      rx = $326[2];
      ry = $326[3];
      $K(p.ellipse, p, [x, y, rx, ry, "rock"], {tex: 0.2});
    }
    $K(p.ellipse, p, [40, 16, 8, 3, "snowy"], {lum: 0.9});
    $K(p.rect, p, [48, 56, 24, 12, "bark"], {lum: 0.55});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["icicles", 120, 120], {height: 0.9})((p) => {
    let rng, k, x, h;
    mats(p);
    rng = random.Random(7);
    for (let $330 = 0, $330e = 11; $330 < $330e; $330 += 1) {
      k = $330;
      x = (6 + (k * 10.8));
      h = rng.uniform(40, 110);
      $K(p.poly, p, [[[(x - 5), 0], [(x + 5), 0], [x, h]], "ice"], {lum: 0.75, gradx: -0.4});
    }
    for (let $332 = 0, $332e = 6; $332 < $332e; $332 += 1) {
      k = $332;
      x = (12 + (k * 20));
      h = rng.uniform(20, 40);
      $K(p.poly, p, [[[(x - 7), 120], [(x + 7), 120], [x, (120 - h)]], "ice"], {lum: 0.65});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["hoard", 130, 70], {height: 0.4})((p) => {
    let rng, _, k;
    mats(p);
    $K(p.ellipse, p, [65, 56, 60, 18, "tin"], {tex: 0.5});
    rng = random.Random(12);
    for (let $335 = 0, $335e = 24; $335 < $335e; $335 += 1) {
      _ = $335;
      $K(p.circle, p, [rng.uniform(14, 116), rng.uniform(42, 66), rng.uniform(2, 5), rng.choice(["honey", "tin", "crystal", "ice", "redcap"])], {lum: 0.8});
    }
    for (let $337 = 0, $337e = 4; $337 < $337e; $337 += 1) {
      k = $337;
      $K(p.circle, p, [(40 + (k * 16)), (34 + ($modn(k, 2) * 4)), 3, "rose"], {lum: 0.8});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["berries", 90, 50], {height: 0.25})((p) => {
    let k;
    mats(p);
    $K(p.poly, p, [[[14, 22], [76, 22], [70, 48], [20, 48]], "thatch"], {lum: 0.55, gradx: -0.3, tex: 0.3});
    for (let $340 = 0, $340e = 12; $340 < $340e; $340 += 1) {
      k = $340;
      $K(p.circle, p, [(18 + ($modn(k, 6) * 11)), (18 + (Math.floor(k / 6) * 6)), 4, "berry"], {lum: 0.6});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["berrybush", 110, 90], {height: 0.6})((p) => {
    let x, y, r, rng, _;
    mats(p);
    for (const $342 of [[55, 50, 34], [28, 62, 24], [82, 60, 24]]) {
      const $343 = $u($342);
      x = $343[0];
      y = $343[1];
      r = $343[2];
      $K(p.circle, p, [x, y, r, "moss"], {tex: 0.4});
    }
    rng = random.Random(6);
    for (let $345 = 0, $345e = 26; $345 < $345e; $345 += 1) {
      _ = $345;
      { const $346 = rng.uniform(14, 96), $347 = rng.uniform(24, 80);
        x = $346;
        y = $347;
      }
      $K(p.circle, p, [x, y, 3, rng.choice(["berry", "berry", "redcap"])], {lum: 0.6});
    }
    for (let $349 = 0, $349e = 14; $349 < $349e; $349 += 1) {
      _ = $349;
      { const $350 = rng.uniform(14, 96), $351 = rng.uniform(24, 80);
        x = $350;
        y = $351;
      }
      p.line(x, y, (x + 3), (y - 3), "cream", 0.8, 1);
    }
    return null;
  });
  $M._p = _p;
  noise = $f((seed, a, b, octaves = [[4, 0.5], [16, 0.5]], lo = 0.8, hi = 1.15) => {
    let rng, n;
    rng = random.Random(seed);
    n = fbm(rng, octaves);
    return (($352) => {
      const $r = [];
      let v;
      for (const $353 of $352) {
        v = $353;
        $r.push(scale(mix(a, b, v), $add(lo, $mul($sub(hi, lo), v))));
      }
      return $r;
    })(n);
  }, ["seed", "a", "b", "octaves", "lo", "hi"]);
  $M.noise = noise;
  timber_plaster = (seed, plaster = "#ece0c8", beam = "#5a3a20") => {
    let rng, px, bar, y, x;
    rng = random.Random(seed);
    px = $K(noise, null, [seed, scale(plaster, 0.9), plaster], {lo: 0.92, hi: 1.05});
    bar = (x0, y0, x1, y1, w = 3) => {
      let steps, k, x, y, dx, dy, xi, yi;
      steps = (Math.trunc(Math.max($b.abs($sub(x1, x0)), $b.abs($sub(y1, y0)))) + 1);
      for (let $354 = 0, $354e = steps; $354 < $354e; $354 += 1) {
        k = $354;
        x = (x0 + ($mul($sub(x1, x0), k) / Math.max(1, (steps - 1))));
        y = (y0 + ($mul($sub(y1, y0), k) / Math.max(1, (steps - 1))));
        for (let $355 = 0, $355e = w; $355 < $355e; $355 += 1) {
          dx = $355;
          for (let $356 = 0, $356e = w; $356 < $356e; $356 += 1) {
            dy = $356;
            { const $357 = Math.trunc(((x + dx) - Math.floor(w / 2))), $358 = Math.trunc(((y + dy) - Math.floor(w / 2)));
              xi = $357;
              yi = $358;
            }
            if ((((0 <= xi) && (xi < T)) && ((0 <= yi) && (yi < T)))) {
              $set(px, ($mul(yi, T) + xi), scale(beam, (0.85 + $mul(0.3, rng.random()))));
            }
          }
        }
      }
      return null;
    };
    for (const $359 of [1, 31, 62]) {
      y = $359;
      bar(0, y, 63, y);
    }
    for (const $360 of [1, 62]) {
      x = $360;
      bar(x, 0, x, 63);
    }
    bar(4, 31, 30, 4);
    bar(34, 4, 60, 31);
    return px;
  };
  $M.timber_plaster = timber_plaster;
  window = $f((px, x0, y0, w, h, lit = false, box = true) => {
    let y, x, rng, glass, k;
    for (let $361 = (y0 - 2), $361e = ($add(y0, h) + 2); $361 < $361e; $361 += 1) {
      y = $361;
      for (let $362 = (x0 - 2), $362e = ($add(x0, w) + 2); $362 < $362e; $362 += 1) {
        x = $362;
        $set(px, ($mul(y, T) + x), rgb("#4a2e18"));
      }
    }
    for (let $363 = y0, $363e = $add(y0, h); $363 < $363e; $363 += 1) {
      y = $363;
      for (let $364 = x0, $364e = $add(x0, w); $364 < $364e; $364 += 1) {
        x = $364;
        glass = ($T(lit) ? mix("#ffe8a0", "#f0a040", ($sub(y, y0) / h)) : mix("#a8d0e8", "#486a8a", ($sub(y, y0) / h)));
        if (((x === (x0 + Math.floor(w / 2))) || (y === (y0 + Math.floor(h / 2))))) {
          glass = rgb("#4a2e18");
        }
        $set(px, ($mul(y, T) + x), glass);
      }
    }
    if ($T(box)) {
      rng = random.Random($add($mul(x0, 7), y0));
      for (let $365 = (x0 - 3), $365e = ($add(x0, w) + 3); $365 < $365e; $365 += 1) {
        x = $365;
        for (let $366 = ($add(y0, h) + 2), $366e = ($add(y0, h) + 6); $366 < $366e; $366 += 1) {
          y = $366;
          $set(px, ($mul(y, T) + x), rgb("#6a3a1a"));
        }
        for (let $367 = 0, $367e = 2; $367 < $367e; $367 += 1) {
          k = $367;
          if ((rng.random() < 0.6)) {
            y = $add($add(y0, h), rng.randint(-1, 2));
            $set(px, ($mul(y, T) + x), rgb(rng.choice(["#ff7aa8", "#ffd040", "#c070ff", "#ffffff", "#60c040"])));
          }
        }
      }
    }
    return px;
  }, ["px", "x0", "y0", "w", "h", "lit", "box"]);
  $M.window = window;
  _t = texture("cottage_a")(() => {
    let px;
    px = timber_plaster(901, "#f0e4cc");
    return window(px, 22, 36, 20, 16);
  });
  $M._t = _t;
  _t = texture("cottage_b")(() => {
    let px;
    px = timber_plaster(902, "#f4d8d0", "#6a4028");
    $K(window, null, [px, 8, 38, 14, 14], {lit: true});
    return window(px, 42, 38, 14, 14);
  });
  $M._t = _t;
  shopfront = (seed, plaster, sign, icon) => {
    let px, p;
    px = timber_plaster(seed, plaster);
    p = P(seed);
    $K(p.rect, p, [10, 6, 44, 20, "bark"], {lum: 0.6, gradx: -0.3});
    $K(p.rect, p, [12, 8, 40, 16, sign], {lum: 0.6});
    icon(p);
    $K(p.rect, p, [22, 34, 20, 30, "bark"], {lum: 0.45, gradx: -0.3});
    $K(p.circle, p, [38, 50, 1.5, "honey"], {lum: 0.9});
    overlay(px, p);
    $K(window, null, [px, 4, 38, 12, 12], {lit: true, box: false});
    $K(window, null, [px, 48, 38, 12, 12], {lit: true, box: false});
    return px;
  };
  $M.shopfront = shopfront;
  _t = texture("sb_hall")(() => {
    let icon;
    icon = (p) => {
      $K(p.poly, p, [[[26, 22], [32, 10], [38, 22]], "honey"], {lum: 0.8});
      $K(p.rect, p, [24, 20, 16, 3, "honey"], {lum: 0.8});
      return null;
    };
    return shopfront(910, "#e8e0f0", "sky", icon);
  });
  $M._t = _t;
  _t = texture("sb_shop")(() => {
    let icon;
    icon = (p) => {
      $K(p.circle, p, [26, 16, 5, "redcap"], {lum: 0.7});
      p.line(26, 11, 27, 8, "bark", 0.4, 1);
      $K(p.poly, p, [[[34, 20], [42, 20], [40, 12], [36, 12]], "thatch"], {lum: 0.7});
      return null;
    };
    return shopfront(911, "#f0e8c8", "butter", icon);
  });
  $M._t = _t;
  _t = texture("sb_clinic")(() => {
    let icon;
    icon = (p) => {
      $K(p.rect, p, [29, 9, 6, 14, "redcap"], {lum: 0.7});
      $K(p.rect, p, [25, 13, 14, 6, "redcap"], {lum: 0.7});
      return null;
    };
    return shopfront(912, "#e0f0e4", "white", icon);
  });
  $M._t = _t;
  _t = texture("sb_kettle")(() => {
    let icon;
    icon = (p) => {
      p.ellipse(32, 17, 9, 6, "tin");
      p.line(40, 16, 46, 11, "tin", 0.6, 2);
      $K(p.rect, p, [30, 9, 4, 3, "tin"], {lum: 0.7});
      p.line(36, 8, 38, 4, "white", 0.9, 1);
      return null;
    };
    return shopfront(913, "#f8e0c8", "rose", icon);
  });
  $M._t = _t;
  _t = texture("sb_library")(() => {
    let icon;
    icon = (p) => {
      $K(p.poly, p, [[[22, 12], [32, 14], [32, 22], [22, 20]], "white"], {lum: 0.9});
      $K(p.poly, p, [[[42, 12], [32, 14], [32, 22], [42, 20]], "white"], {lum: 0.8});
      p.line(32, 14, 32, 22, "bark", 0.3, 1);
      return null;
    };
    return shopfront(914, "#e8e0d0", "lilac", icon);
  });
  $M._t = _t;
  _t = texture("sb_tower")(() => {
    let rng, n, px, y, p, x, row, off, edge, c;
    rng = random.Random(920);
    n = fbm(rng);
    px = [];
    for (let $381 = 0, $381e = T; $381 < $381e; $381 += 1) {
      y = $381;
      for (let $382 = 0, $382e = T; $382 < $382e; $382 += 1) {
        x = $382;
        row = Math.floor(y / 8);
        off = ($modn(row, 2) ? 8 : 0);
        edge = (($modn(y, 8) === 0) || ($modn((x + off), 16) === 0));
        c = scale("#c8bca8", (0.8 + $mul(0.3, $get(n, ($mul(y, T) + x)))));
        $n.append(px, ($T(edge) ? scale(c, 0.55) : c));
      }
    }
    p = P(921);
    $K(p.ellipse, p, [32, 24, 14, 16, "shadow"], {lum: 0.1});
    $K(p.rect, p, [18, 24, 28, 22, "shadow"], {lum: 0.1});
    $K(p.poly, p, [[[22, 40], [24, 22], [32, 14], [40, 22], [42, 40]], "honey"], {lum: 0.6, gradx: -0.4});
    $K(p.ellipse, p, [32, 40, 11, 3, "honey"], {lum: 0.45});
    $K(p.circle, p, [32, 43, 2.5, "honey"], {lum: 0.4});
    p.line(32, 10, 32, 15, "tin", 0.5, 1);
    overlay(px, p);
    for (let $388 = 10, $388e = 54; $388 < $388e; $388 += 1) {
      x = $388;
      $set(px, ($mul(52, T) + x), rgb("#6a5a4a"));
    }
    return px;
  });
  $M._t = _t;
  _t = texture("sb_gate")(() => {
    let px, p, x, k, a;
    px = hedge_px(930);
    p = P(931);
    $K(p.ellipse, p, [32, 18, 20, 16, "bark"], {lum: 0.45});
    $K(p.rect, p, [12, 18, 40, 46, "bark"], {lum: 0.45});
    $K(p.ellipse, p, [32, 19, 16, 13, "shadow"], {lum: 0.15});
    $K(p.rect, p, [16, 19, 32, 45, "shadow"], {lum: 0.15});
    for (let $393 = 18, $393e = 48; $393 < $393e; $393 += 7) {
      x = $393;
      $K(p.rect, p, [x, 28, 4, 36, "thatch"], {lum: 0.6, gradx: -0.3});
    }
    $K(p.rect, p, [16, 34, 32, 3, "thatch"], {lum: 0.5});
    $K(p.rect, p, [16, 52, 32, 3, "thatch"], {lum: 0.5});
    for (let $397 = 0, $397e = 6; $397 < $397e; $397 += 1) {
      k = $397;
      a = (math.pi + ((k * math.pi) / 5));
      $K(p.circle, p, [(32 + (20 * math.cos(a))), (18 + (16 * math.sin(a))), 2.5, "rose"], {lum: 0.8});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  hedge_px = (seed) => {
    let rng, n, px, _, x, y;
    rng = random.Random(seed);
    n = fbm(rng, [[8, 0.4], [16, 0.35], [32, 0.25]]);
    px = (($399) => {
      const $r = [];
      let v;
      for (const $400 of $399) {
        v = $400;
        $r.push(scale(mix("#1e4a16", "#5a9a34", v), (0.75 + $mul(0.45, v))));
      }
      return $r;
    })(n);
    for (let $401 = 0, $401e = 40; $401 < $401e; $401 += 1) {
      _ = $401;
      { const $402 = rng.randrange(T), $403 = rng.randrange(T);
        x = $402;
        y = $403;
      }
      $set(px, $add($mul(y, T), x), rgb("#a8e070"));
    }
    return px;
  };
  $M.hedge_px = hedge_px;
  _t = texture("hedge")(() => {
    let px, rng, _, x, y, c, dx, dy;
    px = hedge_px(940);
    rng = random.Random(941);
    for (let $404 = 0, $404e = 14; $404 < $404e; $404 += 1) {
      _ = $404;
      { const $405 = rng.randrange(1, (T - 1)), $406 = rng.randrange(1, (T - 1));
        x = $405;
        y = $406;
      }
      c = rgb(rng.choice(["#ffffff", "#ffd0e0", "#fff0a0"]));
      for (const $407 of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const $408 = $u($407);
        dx = $408[0];
        dy = $408[1];
        $set(px, $add($add($mul($add(y, dy), T), x), dx), c);
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("sb_grass")(() => {
    let rng, n, px, _, x, y;
    rng = random.Random(950);
    n = fbm(rng, [[8, 0.5], [32, 0.5]]);
    px = (($409) => {
      const $r = [];
      let v;
      for (const $410 of $409) {
        v = $410;
        $r.push(scale(mix("#3e7a26", "#7ab848", v), (0.85 + $mul(0.25, rng.random()))));
      }
      return $r;
    })(n);
    for (let $411 = 0, $411e = 30; $411 < $411e; $411 += 1) {
      _ = $411;
      { const $412 = rng.randrange(T), $413 = rng.randrange(T);
        x = $412;
        y = $413;
      }
      $set(px, $add($mul(y, T), x), rgb(rng.choice(["#ffffff", "#ffe070", "#ffa0c0"])));
    }
    return px;
  });
  $M._t = _t;
  _t = texture("sb_meadow")(() => {
    let rng, n, px, _, x, y, c, dx, dy;
    rng = random.Random(951);
    n = fbm(rng, [[4, 0.5], [16, 0.5]]);
    px = (($414) => {
      const $r = [];
      let v;
      for (const $415 of $414) {
        v = $415;
        $r.push(scale(mix("#6a9a52", "#a8cc80", v), (0.9 + $mul(0.15, rng.random()))));
      }
      return $r;
    })(n);
    for (let $416 = 0, $416e = 40; $416 < $416e; $416 += 1) {
      _ = $416;
      { const $417 = rng.randrange(1, (T - 1)), $418 = rng.randrange(1, (T - 1));
        x = $417;
        y = $418;
      }
      c = rgb(rng.choice(["#ffffff", "#ffe8a0", "#ffc0d8", "#d8c0ff"]));
      for (const $419 of [[0, 0], [1, 0], [0, 1]]) {
        const $420 = $u($419);
        dx = $420[0];
        dy = $420[1];
        $set(px, $add($add($mul($add(y, dy), T), x), dx), c);
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("sb_frame")(() => {
    let rng, px, y, k, x, cx, cy, a, grain, t, r;
    rng = random.Random(952);
    px = [];
    for (let $421 = 0, $421e = T; $421 < $421e; $421 += 1) {
      y = $421;
      for (let $422 = 0, $422e = T; $422 < $422e; $422 += 1) {
        x = $422;
        grain = ((math.sin(((x / 3.0) + (2 * math.sin((y / 9.0))))) * 0.5) + 0.5);
        $n.append(px, scale(mix("#8a4a3a", "#c07a5a", grain), (0.85 + $mul(0.2, rng.random()))));
      }
    }
    for (let $423 = 0, $423e = 4; $423 < $423e; $423 += 1) {
      k = $423;
      { const $424 = (8 + (k * 16)), $425 = (8 + ($modn(k, 2) * 48));
        cx = $424;
        cy = $425;
      }
      for (let $426 = 0, $426e = 5; $426 < $426e; $426 += 1) {
        a = $426;
        t = ((a * math.tau) / 5);
        for (let $427 = 0, $427e = 3; $427 < $427e; $427 += 1) {
          r = $427;
          x = $modn(Math.trunc((cx + ((r + 1) * math.cos(t)))), T);
          y = $modn(Math.trunc((cy + ((r + 1) * math.sin(t)))), T);
          $set(px, ($mul(y, T) + x), rgb("#ffb0c8"));
        }
      }
      $set(px, ($mul(cy, T) + cx), rgb("#ffe070"));
    }
    return px;
  });
  $M._t = _t;
  trunks = (seed, base, leaf) => {
    let rng, n, px, _, y, x0, w, x, dx, bark, c;
    rng = random.Random(seed);
    n = fbm(rng, [[8, 0.5], [16, 0.3], [32, 0.2]]);
    px = (($428) => {
      const $r = [];
      let v;
      for (const $429 of $428) {
        v = $429;
        $r.push(scale(mix("#0e1e0a", leaf, v), (0.6 + $mul(0.5, v))));
      }
      return $r;
    })(n);
    for (let $430 = 0, $430e = 3; $430 < $430e; $430 += 1) {
      _ = $430;
      x0 = rng.randrange(T);
      w = rng.randint(6, 12);
      for (let $431 = 0, $431e = T; $431 < $431e; $431 += 1) {
        y = $431;
        for (let $432 = 0, $432e = w; $432 < $432e; $432 += 1) {
          dx = $432;
          x = $modn((x0 + dx), T);
          bark = ((math.sin(((dx + (y * 0.15)) * 1.7)) * 0.5) + 0.5);
          c = scale(base, (0.55 + ((0.45 * bark) * (1 - (Math.abs((dx - (w / 2))) / w)))));
          if ((y < (28 + $mul(10, $get(n, ($mul(y, T) + x)))))) {
            continue;
          }
          $set(px, ($mul(y, T) + x), c);
        }
      }
    }
    for (let $433 = 0, $433e = T; $433 < $433e; $433 += 1) {
      y = $433;
      for (let $434 = 0, $434e = T; $434 < $434e; $434 += 1) {
        x = $434;
        if (((y < 30) && ($get(n, ($mul(y, T) + x)) > 0.5))) {
          $set(px, ($mul(y, T) + x), scale(leaf, (0.7 + $mul(0.6, $get(n, ($mul(y, T) + x))))));
        }
      }
    }
    return px;
  };
  $M.trunks = trunks;
  _t = texture("woodwall")(() => {
    return trunks(960, "#6a4a2a", "#3e7a2a");
  });
  $M._t = _t;
  _t = texture("woodwall_b")(() => {
    let px, rng, _, x, y;
    px = trunks(961, "#7a5a3a", "#4a8a30");
    rng = random.Random(962);
    for (let $435 = 0, $435e = 10; $435 < $435e; $435 += 1) {
      _ = $435;
      { const $436 = rng.randrange(T), $437 = rng.randrange(40, T);
        x = $436;
        y = $437;
      }
      $set(px, $add($mul(y, T), x), rgb("#ff90b8"));
    }
    return px;
  });
  $M._t = _t;
  _t = texture("sb_moss")(() => {
    let rng, n, px, _, x, y;
    rng = random.Random(963);
    n = fbm(rng, [[8, 0.5], [32, 0.5]]);
    px = (($438) => {
      const $r = [];
      let v;
      for (const $439 of $438) {
        v = $439;
        $r.push(scale(mix("#2a4a1a", "#5a8a36", v), (0.85 + $mul(0.2, rng.random()))));
      }
      return $r;
    })(n);
    for (let $440 = 0, $440e = 24; $440 < $440e; $440 += 1) {
      _ = $440;
      { const $441 = rng.randrange(T), $442 = rng.randrange(T);
        x = $441;
        y = $442;
      }
      $set(px, $add($mul(y, T), x), rgb(rng.choice(["#e8e0c0", "#ff90b8", "#a07a40"])));
    }
    return px;
  });
  $M._t = _t;
  _t = texture("reeds")(() => {
    let rng, px, y, _, x, top, wave, dx;
    rng = random.Random(964);
    px = [];
    for (let $443 = 0, $443e = T; $443 < $443e; $443 += 1) {
      y = $443;
      for (let $444 = 0, $444e = T; $444 < $444e; $444 += 1) {
        x = $444;
        wave = math.sin(((x + (3 * math.sin((y / 6.0)))) / 5.0));
        $n.append(px, scale("#3a6a8a", (0.75 + (0.25 * wave))));
      }
    }
    for (let $445 = 0, $445e = 26; $445 < $445e; $445 += 1) {
      _ = $445;
      x = rng.randrange(T);
      top = rng.randint(4, 30);
      for (let $446 = top, $446e = T; $446 < $446e; $446 += 1) {
        y = $446;
        $set(px, $add($mul(y, T), x), scale("#5a8a2a", (0.7 + $mul(0.4, rng.random()))));
      }
      if ((rng.random() < 0.5)) {
        for (let $447 = top, $447e = (top + 6); $447 < $447e; $447 += 1) {
          y = $447;
          for (const $448 of [0, 1]) {
            dx = $448;
            $set(px, $add($mul(y, T), $mod($add(x, dx), T)), rgb("#5a3418"));
          }
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("planks")(() => {
    let rng, px, y, x, board, c;
    rng = random.Random(965);
    px = [];
    for (let $449 = 0, $449e = T; $449 < $449e; $449 += 1) {
      y = $449;
      for (let $450 = 0, $450e = T; $450 < $450e; $450 += 1) {
        x = $450;
        board = Math.floor(y / 8);
        c = scale("#9a6a3a", ((0.8 + (0.08 * $modn(board, 3))) + $mul(0.1, rng.random())));
        if (($modn(y, 8) === 0)) {
          c = scale(c, 0.5);
        }
        $n.append(px, c);
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("fallen_log")(() => {
    let px, p, x;
    px = trunks(966, "#6a4a2a", "#3e7a2a");
    p = P(967);
    $K(p.limb, p, [-6, 44, 70, 38, 14, 13, "bark"], {tex: 0.35});
    $K(p.ellipse, p, [58, 38, 8, 13, "thatch"], {lum: 0.7});
    $K(p.ellipse, p, [58, 38, 4, 7, "bark"], {lum: 0.4});
    for (let $454 = 4, $454e = 50; $454 < $454e; $454 += 9) {
      x = $454;
      p.line(x, 30, (x + 4), 50, "bark", 0.3, 1);
    }
    p.limb(20, 30, 10, 12, 3, 1, "bark");
    p.circle(10, 12, 5, "leaf");
    return overlay(px, p);
  });
  $M._t = _t;
  arch = $f((px, seed, rim = "bark", path = "#7a6a4a") => {
    let p, y, x;
    p = P(seed);
    $K(p.ellipse, p, [32, 30, 22, 24, "shadow"], {lum: 0.15});
    $K(p.rect, p, [10, 30, 44, 34, "shadow"], {lum: 0.15});
    overlay(px, p);
    for (let $457 = 44, $457e = T; $457 < $457e; $457 += 1) {
      y = $457;
      for (let $458 = 12, $458e = 52; $458 < $458e; $458 += 1) {
        x = $458;
        $set(px, ($mul(y, T) + x), scale(path, (0.7 + ((0.3 * (y - 44)) / 20))));
      }
    }
    return px;
  }, ["px", "seed", "rim", "path"]);
  $M.arch = arch;
  _t = texture("log_open")(() => {
    return $K(arch, null, [trunks(968, "#6a4a2a", "#3e7a2a"), 969], {path: "#5a7a3a"});
  });
  $M._t = _t;
  _t = texture("mine_mouth")(() => {
    let rng, n, px, p, x;
    rng = random.Random(970);
    n = fbm(rng);
    px = (($459) => {
      const $r = [];
      let v;
      for (const $460 of $459) {
        v = $460;
        $r.push(scale(mix("#4a7a2a", "#7a6a4a", v), (0.8 + $mul(0.3, v))));
      }
      return $r;
    })(n);
    p = P(971);
    $K(p.rect, p, [8, 10, 48, 54, "shadow"], {lum: 0.08});
    for (const $462 of [6, 54]) {
      x = $462;
      $K(p.rect, p, [x, 10, 6, 54, "bark"], {lum: 0.55, gradx: -0.3});
    }
    $K(p.rect, p, [4, 6, 56, 8, "bark"], {lum: 0.6});
    $K(p.rect, p, [14, 24, 36, 10, "thatch"], {lum: 0.7});
    p.line(18, 29, 46, 29, "black", 0.2, 1);
    for (const $466 of [20, 30, 40]) {
      x = $466;
      $K(p.rect, p, [x, 50, 2, 14, "tin"], {lum: 0.5});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  rock = (seed, base = "#6a5e50", dark = "#2a241e") => {
    let rng, n, px;
    rng = random.Random(seed);
    n = fbm(rng, [[4, 0.4], [8, 0.35], [32, 0.25]]);
    px = (($468) => {
      const $r = [];
      let v;
      for (const $469 of $468) {
        v = $469;
        $r.push(scale(mix(dark, base, v), (0.8 + $mul(0.3, v))));
      }
      return $r;
    })(n);
    return cracks(px, (seed + 1), 3, "#1a1612");
  };
  $M.rock = rock;
  _t = texture("mine_wall")(() => {
    return rock(980);
  });
  $M._t = _t;
  _t = texture("mine_timber")(() => {
    let px, p, x;
    px = rock(981);
    p = P(982);
    for (const $470 of [6, 52]) {
      x = $470;
      $K(p.rect, p, [x, 8, 7, 56, "bark"], {lum: 0.55, gradx: -0.3, tex: 0.2});
    }
    $K(p.rect, p, [2, 4, 60, 8, "bark"], {lum: 0.6, tex: 0.2});
    $K(p.circle, p, [32, 22, 4, "tin"], {lum: 0.4});
    $K(p.circle, p, [32, 22, 2.5, "warmglow"], {lum: 0.85});
    overlay(px, p);
    glow_at(px, 32, 22, 16, "#ffb040", 0.4);
    return px;
  });
  $M._t = _t;
  _t = texture("mine_ore")(() => {
    let px, rng, _, cx, cy, col, x, y;
    px = rock(983);
    rng = random.Random(984);
    for (let $475 = 0, $475e = 7; $475 < $475e; $475 += 1) {
      _ = $475;
      { const $476 = rng.randrange(6, 58), $477 = rng.randrange(6, 58);
        cx = $476;
        cy = $477;
      }
      col = rng.choice(["#ff80c8", "#a0e0ff", "#ffe070"]);
      for (let $478 = 0, $478e = 6; $478 < $478e; $478 += 1) {
        _ = $478;
        { const $479 = $add(cx, rng.randint(-2, 2)), $480 = $add(cy, rng.randint(-2, 2));
          x = $479;
          y = $480;
        }
        $set(px, $add($mul(y, T), x), rgb(col));
      }
      glow_at(px, cx, cy, 5, col, 0.4);
    }
    return px;
  });
  $M._t = _t;
  _t = texture("mine_door")(() => {
    let px, p, x;
    px = rock(985);
    p = P(986);
    for (const $481 of [8, 50]) {
      x = $481;
      $K(p.rect, p, [x, 6, 7, 58, "bark"], {lum: 0.55});
    }
    $K(p.rect, p, [4, 4, 56, 7, "bark"], {lum: 0.6});
    $K(p.rect, p, [15, 11, 35, 53, "bark"], {lum: 0.4, gradx: -0.3});
    for (let $485 = 19, $485e = 48; $485 < $485e; $485 += 7) {
      x = $485;
      p.line(x, 11, x, 64, "black", 0.2, 1);
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("mine_floor")(() => {
    let rng, n, px, y, x, dx;
    rng = random.Random(987);
    n = fbm(rng, [[8, 0.5], [32, 0.5]]);
    px = (($486) => {
      const $r = [];
      let v;
      for (const $487 of $486) {
        v = $487;
        $r.push(scale(mix("#2a241e", "#5a5044", v), (0.8 + $mul(0.3, rng.random()))));
      }
      return $r;
    })(n);
    for (const $488 of [24, 40]) {
      y = $488;
      for (let $489 = 0, $489e = T; $489 < $489e; $489 += 1) {
        x = $489;
        $set(px, ($mul(y, T) + x), rgb("#8a8a90"));
        $set(px, ($mul((y + 1), T) + x), rgb("#4a4a50"));
      }
    }
    for (let $490 = 4, $490e = T; $490 < $490e; $490 += 12) {
      x = $490;
      for (let $491 = 20, $491e = 46; $491 < $491e; $491 += 1) {
        y = $491;
        for (let $492 = 0, $492e = 4; $492 < $492e; $492 += 1) {
          dx = $492;
          $set(px, (($mul(y, T) + x) + dx), rgb("#4a3020"));
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("mine_ceil")(() => {
    return (($493) => {
      const $r = [];
      let c;
      for (const $494 of $493) {
        c = $494;
        $r.push(scale(c, 0.6));
      }
      return $r;
    })(rock(988));
  });
  $M._t = _t;
  _t = texture("rockfall")(() => {
    let px, p, rng, _, x, y;
    px = rock(989);
    p = P(990);
    rng = random.Random(991);
    for (let $495 = 0, $495e = 16; $495 < $495e; $495 += 1) {
      _ = $495;
      { const $496 = rng.uniform(4, 60), $497 = rng.uniform(16, 60);
        x = $496;
        y = $497;
      }
      $K(p.ellipse, p, [x, y, rng.uniform(5, 11), rng.uniform(4, 8), "rock"], {tex: 0.3});
    }
    p.limb(4, 16, 60, 30, 3, 3, "bark");
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("rockfall_open")(() => {
    return $K(arch, null, [rock(992), 993], {path: "#4a4038"});
  });
  $M._t = _t;
  _t = texture("chasm")(() => {
    let px, y, x, p, d;
    px = rock(994);
    for (let $499 = 20, $499e = T; $499 < $499e; $499 += 1) {
      y = $499;
      for (let $500 = 0, $500e = T; $500 < $500e; $500 += 1) {
        x = $500;
        d = ((y - 20) / 44);
        $set(px, ($mul(y, T) + x), scale(mix("#2a241e", "#000000", Math.min(1, (d * 1.6))), 1.0));
      }
    }
    for (let $501 = 0, $501e = T; $501 < $501e; $501 += 1) {
      x = $501;
      $set(px, ($mul(20, T) + x), rgb("#7a7064"));
    }
    p = P(995);
    p.limb(2, 22, 20, 44, 2, 2, "bark");
    p.limb(62, 22, 46, 46, 2, 2, "bark");
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("chasm_bridge")(() => {
    let px, y, x;
    px = $K(arch, null, [rock(996), 997], {path: "#000000"});
    for (let $502 = 44, $502e = T; $502 < $502e; $502 += 1) {
      y = $502;
      for (let $503 = 12, $503e = 52; $503 < $503e; $503 += 1) {
        x = $503;
        if (($modn((y - 44), 5) < 3)) {
          $set(px, ($mul(y, T) + x), scale("#8a5a30", (0.7 + ((0.3 * (y - 44)) / 20))));
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("snow")(() => {
    let rng, n, px, _, x, y;
    rng = random.Random(1000);
    n = fbm(rng, [[8, 0.5], [32, 0.5]]);
    px = (($504) => {
      const $r = [];
      let v;
      for (const $505 of $504) {
        v = $505;
        $r.push(scale(mix("#c8d8ec", "#ffffff", v), (0.92 + $mul(0.08, rng.random()))));
      }
      return $r;
    })(n);
    for (let $506 = 0, $506e = 30; $506 < $506e; $506 += 1) {
      _ = $506;
      { const $507 = rng.randrange(T), $508 = rng.randrange(T);
        x = $507;
        y = $508;
      }
      $set(px, $add($mul(y, T), x), rgb("#ffffff"));
    }
    return px;
  });
  $M._t = _t;
  cliff_px = (seed, snow = 0.0) => {
    let rng, n, px, y, band, x, c;
    rng = random.Random(seed);
    n = fbm(rng, [[4, 0.4], [16, 0.4], [32, 0.2]]);
    px = [];
    for (let $509 = 0, $509e = T; $509 < $509e; $509 += 1) {
      y = $509;
      band = ((math.sin(((y / 6.0) + $mul(3, $get(n, $mul(y, T))))) * 0.5) + 0.5);
      for (let $510 = 0, $510e = T; $510 < $510e; $510 += 1) {
        x = $510;
        c = mix("#3a4250", "#8a94a4", ((band * 0.5) + $mul($get(n, ($mul(y, T) + x)), 0.5)));
        if (($add($get(n, ($mul(y, T) + x)), $mul(snow, (1 - (y / T)))) > 0.85)) {
          c = mix(c, "#f0f6ff", 0.85);
        }
        $n.append(px, scale(c, (0.85 + $mul(0.2, $get(n, $modn(((y * 7) + x), $mul(T, T)))))));
      }
    }
    return cracks(px, (seed + 1), 3, "#20262e");
  };
  $M.cliff_px = cliff_px;
  _t = texture("cliff")(() => {
    return cliff_px(1001, 0.25);
  });
  $M._t = _t;
  _t = texture("cliff_snow")(() => {
    return cliff_px(1002, 0.6);
  });
  $M._t = _t;
  _t = texture("snowdrift")(() => {
    let px, y, x, top;
    px = cliff_px(1003, 0.3);
    for (let $511 = 0, $511e = T; $511 < $511e; $511 += 1) {
      y = $511;
      for (let $512 = 0, $512e = T; $512 < $512e; $512 += 1) {
        x = $512;
        top = ((16 + (8 * math.sin((x / 9.0)))) + (4 * math.sin((x / 3.3))));
        if ((y > top)) {
          $set(px, ($mul(y, T) + x), scale("#f0f6ff", (0.85 + (0.15 * (1 - ((y - top) / 50))))));
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("snow_open")(() => {
    return $K(arch, null, [cliff_px(1004, 0.3), 1005], {path: "#e8f0fa"});
  });
  $M._t = _t;
  _t = texture("icewall")(() => {
    let px, rng, y, _, x, v;
    px = cliff_px(1006, 0.2);
    rng = random.Random(1007);
    for (let $513 = 0, $513e = T; $513 < $513e; $513 += 1) {
      y = $513;
      for (let $514 = 8, $514e = 56; $514 < $514e; $514 += 1) {
        x = $514;
        v = (0.5 + (0.5 * math.sin(((x + (y * 0.3)) / 4.0))));
        $set(px, $add($mul(y, T), x), mix($get(px, $add($mul(y, T), x)), mix("#7ab8e0", "#e0f6ff", v), 0.8));
      }
    }
    for (let $515 = 0, $515e = 5; $515 < $515e; $515 += 1) {
      _ = $515;
      x = rng.randrange(10, 54);
      for (let $516 = 0, $516e = T; $516 < $516e; $516 += 1) {
        y = $516;
        $set(px, $add($mul(y, T), x), rgb("#ffffff"));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("icewall_open")(() => {
    let px, p, y;
    px = cliff_px(1008, 0.2);
    p = P(1009);
    p.limb(32, 64, 30, 2, 1.5, 1.5, "thatch");
    for (let $517 = 8, $517e = 60; $517 < $517e; $517 += 10) {
      y = $517;
      p.line(28, y, 34, (y + 2), "thatch", 0.4, 1);
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("cave_mouth")(() => {
    let px, p, k, y, x;
    px = cliff_px(1010, 0.5);
    p = P(1011);
    $K(p.ellipse, p, [32, 30, 24, 26, "ice"], {lum: 0.55});
    $K(p.rect, p, [8, 30, 48, 34, "ice"], {lum: 0.55});
    $K(p.ellipse, p, [32, 32, 18, 22, "ice"], {lum: 0.25});
    $K(p.rect, p, [14, 32, 36, 32, "ice"], {lum: 0.25});
    for (let $522 = 0, $522e = 7; $522 < $522e; $522 += 1) {
      k = $522;
      x = (12 + (k * 7));
      $K(p.poly, p, [[[(x - 3), (8 + ($modn(k, 2) * 2))], [(x + 3), 8], [x, (22 + ($modn(k, 3) * 4))]], "ice"], {lum: 0.85});
    }
    overlay(px, p);
    for (let $524 = 52, $524e = T; $524 < $524e; $524 += 1) {
      y = $524;
      for (let $525 = 20, $525e = 44; $525 < $525e; $525 += 1) {
        x = $525;
        if (($modn(((x * 3) + y), 11) === 0)) {
          $set(px, ($mul(y, T) + x), rgb("#ffffff"));
        }
      }
    }
    return px;
  });
  $M._t = _t;
  ice_px = (seed, deep = "#2a70b0", pale = "#c8ecff") => {
    let rng, n, px, y, _, x, a, k, v, facet, xi, yi;
    rng = random.Random(seed);
    n = fbm(rng, [[4, 0.5], [8, 0.3], [32, 0.2]]);
    px = [];
    for (let $526 = 0, $526e = T; $526 < $526e; $526 += 1) {
      y = $526;
      for (let $527 = 0, $527e = T; $527 < $527e; $527 += 1) {
        x = $527;
        v = $get(n, $add($mul(y, T), x));
        facet = (math.sin(((x / 5.0) + $mul(v, 4))) + math.sin(((y / 7.0) - $mul(v, 3))));
        $n.append(px, mix(deep, pale, ((0.4 + $mul(0.3, v)) + (0.15 * facet))));
      }
    }
    for (let $528 = 0, $528e = 6; $528 < $528e; $528 += 1) {
      _ = $528;
      { const $529 = rng.randrange(T), $530 = rng.randrange(T);
        x = $529;
        y = $530;
      }
      a = rng.uniform(0, math.tau);
      for (let $531 = 0, $531e = 18; $531 < $531e; $531 += 1) {
        k = $531;
        { const $532 = $modn(Math.trunc((x + (k * math.cos(a)))), T), $533 = $modn(Math.trunc((y + (k * math.sin(a)))), T);
          xi = $532;
          yi = $533;
        }
        $set(px, ($mul(yi, T) + xi), rgb("#ffffff"));
      }
    }
    return px;
  };
  $M.ice_px = ice_px;
  _t = texture("ice_wall")(() => {
    return ice_px(1020);
  });
  $M._t = _t;
  _t = texture("ice_wall_b")(() => {
    let px, rng, _, x, y;
    px = ice_px(1021, "#3a5aa0", "#e0e8ff");
    rng = random.Random(1022);
    for (let $534 = 0, $534e = 4; $534 < $534e; $534 += 1) {
      _ = $534;
      { const $535 = rng.randrange(8, 56), $536 = rng.randrange(8, 56);
        x = $535;
        y = $536;
      }
      glow_at(px, x, y, 7, "#ffffff", 0.5);
    }
    return px;
  });
  $M._t = _t;
  _t = texture("ice_floor")(() => {
    let px;
    px = ice_px(1023, "#5a8ac0", "#f0f8ff");
    return (($537) => {
      const $r = [];
      let c;
      for (const $538 of $537) {
        c = $538;
        $r.push(scale(c, 0.95));
      }
      return $r;
    })(px);
  });
  $M._t = _t;
  _t = texture("ice_ceil")(() => {
    return (($539) => {
      const $r = [];
      let c;
      for (const $540 of $539) {
        c = $540;
        $r.push(scale(c, 0.7));
      }
      return $r;
    })(ice_px(1024));
  });
  $M._t = _t;
  _t = texture("ice_door")(() => {
    let px, p;
    px = ice_px(1025);
    p = P(1026);
    $K(p.ellipse, p, [32, 24, 18, 18, "ice"], {lum: 0.4});
    $K(p.rect, p, [14, 24, 36, 40, "ice"], {lum: 0.4});
    overlay(px, p);
    return px;
  });
  $M._t = _t;
  _t = texture("icedoor")(() => {
    let px, p;
    px = ice_px(1027, "#7ab0e0", "#ffffff");
    p = P(1028);
    $K(p.ellipse, p, [32, 36, 12, 16, "frost"], {lum: 0.3});
    $K(p.ellipse, p, [28, 30, 5, 4, "frost"], {lum: 0.3});
    overlay(px, p);
    return px;
  });
  $M._t = _t;
  _t = texture("icedoor_open")(() => {
    let px, p, k;
    px = ice_px(1029);
    p = P(1030);
    $K(p.ellipse, p, [32, 26, 20, 22, "ice"], {lum: 0.85});
    $K(p.rect, p, [12, 26, 40, 38, "ice"], {lum: 0.85});
    $K(p.ellipse, p, [32, 28, 16, 18, "ice"], {lum: 0.3});
    $K(p.rect, p, [16, 28, 32, 36, "ice"], {lum: 0.3});
    for (let $549 = 0, $549e = 4; $549 < $549e; $549 += 1) {
      k = $549;
      $K(p.circle, p, [(24 + (k * 6)), 56, 2, "rose"], {lum: 0.8});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("brambles")(() => {
    let px, rng, _, x, y, a, k, c, dx, dy, xi, yi;
    px = hedge_px(1040);
    rng = random.Random(1041);
    for (let $551 = 0, $551e = 9; $551 < $551e; $551 += 1) {
      _ = $551;
      { const $552 = rng.uniform(0, T), $553 = rng.uniform(0, T);
        x = $552;
        y = $553;
      }
      a = rng.uniform(0, math.tau);
      for (let $554 = 0, $554e = 40; $554 < $554e; $554 += 1) {
        k = $554;
        { const $555 = $modn($b.int(x), T), $556 = $modn($b.int(y), T);
          xi = $555;
          yi = $556;
        }
        $set(px, ($mul(yi, T) + xi), rgb("#5a2a3a"));
        if (($modn(k, 6) === 0)) {
          $set(px, ($mul(yi, T) + $modn((xi + 1), T)), rgb("#e0d0b0"));
        }
        a = $iadd(a, rng.uniform(-0.4, 0.4));
        x = (x + math.cos(a));
        y = (y + math.sin(a));
      }
    }
    for (let $557 = 0, $557e = 26; $557 < $557e; $557 += 1) {
      _ = $557;
      { const $558 = rng.randrange(1, (T - 1)), $559 = rng.randrange(1, (T - 1));
        x = $558;
        y = $559;
      }
      c = rgb(rng.choice(["#2a1040", "#3a1450", "#a01830"]));
      for (const $560 of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
        const $561 = $u($560);
        dx = $561[0];
        dy = $561[1];
        $set(px, $add($add($mul($add(y, dy), T), x), dx), c);
      }
    }
    return px;
  });
  $M._t = _t;
  _p = picture("sb_ornament", 44, 40)((p) => {
    mats(p);
    $K(p.rect, p, [4, 6, 36, 28, "bark"], {lum: 0.55, tex: 0.2});
    $K(p.rect, p, [7, 9, 30, 22, "rose"], {lum: 0.7});
    $K(p.poly, p, [[[14, 26], [17, 14], [22, 10], [27, 14], [30, 26]], "honey"], {lum: 0.65, gradx: -0.4});
    $K(p.ellipse, p, [22, 26, 9, 2.5, "honey"], {lum: 0.45});
    $K(p.circle, p, [22, 28, 2, "honey"], {lum: 0.5});
    return null;
  });
  $M._p = _p;
  _p = picture("sb_title", 200, 180)((p) => {
    let k;
    mats(p);
    $K(p.rect, p, [0, 0, 200, 120, "rose"], {lum: 0.75, grad: -0.4});
    $K(p.circle, p, [150, 60, 22, "butter"], {lum: 0.9});
    $K(p.poly, p, [[[60, 40], [110, 20], [170, 50], [200, 30], [200, 120], [0, 120], [0, 60]], "lilac"], {lum: 0.55});
    $K(p.poly, p, [[[110, 22], [124, 32], [116, 34]], "snowy"], {lum: 0.95});
    $K(p.ellipse, p, [40, 120, 90, 30, "grass"], {lum: 0.55});
    $K(p.ellipse, p, [170, 124, 80, 28, "grass"], {lum: 0.5});
    $K(p.rect, p, [0, 120, 200, 60, "grass"], {lum: 0.6, grad: 0.3, tex: 0.08});
    $K(p.rect, p, [86, 44, 28, 84, "plaster"], {lum: 0.65, gradx: -0.4});
    $K(p.poly, p, [[[80, 46], [100, 18], [120, 46]], "roof"], {lum: 0.6, gradx: -0.3});
    $K(p.rect, p, [92, 54, 16, 18, "shadow"], {lum: 0.1});
    $K(p.poly, p, [[[94, 70], [95, 60], [100, 55], [105, 60], [106, 70]], "honey"], {lum: 0.7, gradx: -0.4});
    for (let $578 = 0, $578e = 3; $578 < $578e; $578 += 1) {
      k = $578;
      $K(p.circle, p, [(100 + ((k - 1) * 4)), 72, 1.5, $get(["honey", "tin", "rose"], k)], {lum: 0.9});
    }
    $K(pony_side, null, [p, 18, 166, 0.62, "rose", "manepurple"], {kind: "unicorn"});
    pony_side(p, 74, 170, 0.66, "butter", "manered");
    $K(pony_side, null, [p, 186, 166, 0.62, "sky", "manepink"], {kind: "pegasus", flip: true});
    drake(p, 146, 36, 0.18);
    return null;
  });
  $M._p = _p;
  _p = picture("sb_icon", 64, 64)((p) => {
    let k;
    mats(p);
    $K(p.rect, p, [2, 2, 60, 60, "rose"], {lum: 0.75, grad: -0.3});
    $K(p.poly, p, [[[16, 50], [20, 22], [32, 10], [44, 22], [48, 50]], "honey"], {lum: 0.65, gradx: -0.4});
    $K(p.ellipse, p, [32, 50, 18, 5, "honey"], {lum: 0.45});
    $K(p.circle, p, [32, 54, 4, "honey"], {lum: 0.5});
    p.line(32, 4, 32, 11, "bark", 0.4, 2);
    for (let $584 = 0, $584e = 3; $584 < $584e; $584 += 1) {
      k = $584;
      $K(p.circle, p, [(22 + (k * 10)), 58, 2, $get(["honey", "tin", "rose"], k)], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
}
