// Written by tools/port_blobber.py from the Python Blobber's engine (blobber/): change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $bytes, $caught, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $ge, $get, $getattr, $gt, $iadd, $in, $isa, $isint, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $put, $rest, $set, $setattr, $slice, $sub, $super, $u, $view } from "../grognard/py.js";
export const modules = {
art($req, $M) {
  const $shell = $req("shell");
  let math, random, Painter, Image, rgb, mix, scale, textures, _GEN, _CACHE, picture, get, world_height, sprite_source, names, GREENFLAME, eye, skull, _p, person, standing, stone_panel, texture_panel, parchment, scroll_roll;
  math = $req("math");
  $M.math = math;
  random = $req("random");
  $M.random = random;
  Painter = $req("paint").Painter;
  $M.Painter = Painter;
  Image = $req("gfx").Image;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  scale = $req("gfx").scale;
  $M.Image = Image;
  $M.rgb = rgb;
  $M.mix = mix;
  $M.scale = scale;
  textures = $req("textures");
  $M.textures = textures;
  _GEN = $d([]);
  $M._GEN = _GEN;
  _CACHE = $d([]);
  $M._CACHE = _CACHE;
  picture = $f((name, w = 160, h = 160, height = null) => {
    let deco;
    deco = (fn) => {
      $set(_GEN, name, [fn, w, h, height]);
      return fn;
    };
    return deco;
  }, ["name", "w", "h", "height"]);
  $M.picture = picture;
  get = (name) => {
    let img, p, name2, fn, w, h, _;
    img = _CACHE.get(name);
    if ((img == null)) {
      if (!$in(name, _GEN)) {
        name2 = "unknown";
        {
          const $1 = $get(_GEN, name2);
          const $2 = $u($1);
          fn = $2[0];
          w = $2[1];
          h = $2[2];
          _ = $2[3];
        }
      } else {
        {
          const $3 = $get(_GEN, name);
          const $4 = $u($3);
          fn = $4[0];
          w = $4[1];
          h = $4[2];
          _ = $4[3];
        }
      }
      p = $K(Painter, null, [w, h], {seed: ($shell.crc32(name) & 65535)});
      p.glow.update(new $S(["eyered", "eyegold", "eyecyan", "eyegreen", "flame", "ember", "violetglow", "greenflame"]));
      {
        const $5 = $or(fn(p), () => p.image());
        img = $5;
        $set(_CACHE, name, $5);
      }
    }
    return img;
  };
  $M.get = get;
  world_height = (name) => {
    return $or($get(_GEN.get(name, [null, 0, 0, 0.5]), 3), () => 0.5);
  };
  $M.world_height = world_height;
  sprite_source = (name) => {
    return [get(name), world_height(name)];
  };
  $M.sprite_source = sprite_source;
  names = () => {
    return $b.sorted(_GEN, null, null);
  };
  $M.names = names;
  GREENFLAME = ["#003a10", "#109a20", "#50f040", "#c0ff90", "#ffffff"];
  $M.GREENFLAME = GREENFLAME;
  eye = (p, x, y, r, m = "eyered") => {
    $K(p.circle, p, [x, y, r, m], {lum: 0.55});
    $K(p.circle, p, [$sub(x, $mul(r, 0.3)), $sub(y, $mul(r, 0.3)), $max2(0.8, $mul(r, 0.35)), m], {lum: 1.0});
    return null;
  };
  $M.eye = eye;
  skull = $f((p, cx, cy, r, bias = 0.0, eyes = "shadow", eye_lum = 0.08, jaw = true) => {
    textures.skull(p, cx, cy, r, bias, eyes, eye_lum);
    return null;
  }, ["p", "cx", "cy", "r", "bias", "eyes", "eye_lum", "jaw"]);
  $M.skull = skull;
  _p = picture("unknown")((p) => {
    p.ellipse(80, 100, 40, 50, "black");
    eye(p, 66, 90, 6);
    eye(p, 94, 90, 6);
    return null;
  });
  $M._p = _p;
  _p = picture("rat")((p) => {
    let k;
    p.chain([[120, 132], [140, 128], [152, 112], [154, 92], [148, 80]], 4.5, 1.2, "pink");
    $K(p.limb, p, [112, 128, 116, 150, 9, 5, "fur"], {tex: 0.2});
    p.ellipse(118, 152, 9, 4, "pink");
    $K(p.ellipse, p, [90, 118, 46, 30, "fur"], {tex: 0.3, angle: -0.08});
    p.speckle("fur", 0.15, 0.15);
    $K(p.ellipse, p, [52, 114, 27, 23, "fur"], {tex: 0.25, angle: -0.2});
    $K(p.ellipse, p, [28, 124, 17, 11, "fur"], {tex: 0.2, angle: 0.35});
    p.circle(13, 129, 4.5, "pink");
    p.limb(60, 134, 54, 150, 7, 4, "fur");
    p.ellipse(50, 152, 9, 4, "pink");
    p.limb(84, 140, 82, 151, 6, 4, "fur");
    p.ellipse(80, 153, 8, 3.5, "pink");
    $K(p.ellipse, p, [60, 90, 11, 14, "fur"], {angle: 0.3});
    $K(p.ellipse, p, [60, 91, 6.5, 9.5, "pink"], {angle: 0.3, bias: -0.1});
    eye(p, 36, 110, 4.5);
    $K(p.poly, p, [[[19, 133], [24, 133], [22, 141]], "teeth"], {lum: 0.85});
    $K(p.poly, p, [[[25, 133], [29, 133], [27, 140]], "teeth"], {lum: 0.75});
    for (let $16 = 0, $16e = 3; $16 < $16e; $16 += 1) {
      k = $16;
      p.line(18, (124 + (k * 3)), 2, (116 + (k * 7)), "greyhair", 0.8, 0.8);
    }
    return null;
  });
  $M._p = _p;
  _p = picture("bat")((p) => {
    let s, X, tx, ty;
    for (const $17 of [-1, 1]) {
      s = $17;
      X = (x) => {
        return (80 + $mul(s, (x - 80)));
      };
      $K(p.poly, p, [[[X(76), 74], [X(30), 34], [X(6), 60], [X(22), 70], [X(18), 92], [X(36), 84], [X(44), 108], [X(58), 92], [X(72), 100]], "black"], {lum: 0.42, gradx: $mul(-0.25, s), tex: 0.05});
      for (const $19 of [[30, 34], [6, 60], [18, 92], [44, 108]]) {
        const $20 = $u($19);
        tx = $20[0];
        ty = $20[1];
        $K(p.limb, p, [X(76), 72, X(tx), ty, 2.2, 1.2, "fur"], {bias: -0.1});
      }
    }
    $K(p.ellipse, p, [80, 86, 15, 22, "fur"], {tex: 0.25});
    $K(p.ellipse, p, [80, 62, 13, 12, "fur"], {tex: 0.2});
    $K(p.poly, p, [[[68, 58], [64, 34], [76, 52]], "fur"], {lum: 0.45});
    $K(p.poly, p, [[[92, 58], [96, 34], [84, 52]], "fur"], {lum: 0.45});
    $K(p.poly, p, [[[68, 54], [66, 40], [73, 52]], "pink"], {lum: 0.5});
    $K(p.poly, p, [[[92, 54], [94, 40], [87, 52]], "pink"], {lum: 0.5});
    eye(p, 74, 60, 3);
    eye(p, 86, 60, 3);
    $K(p.ellipse, p, [80, 69, 5, 3, "mouth"], {lum: 0.3});
    $K(p.poly, p, [[[76, 69], [78, 69], [77, 75]], "teeth"], {lum: 0.9});
    $K(p.poly, p, [[[82, 69], [84, 69], [83, 75]], "teeth"], {lum: 0.9});
    p.limb(74, 106, 70, 118, 2, 1.5, "fur");
    p.limb(86, 106, 90, 118, 2, 1.5, "fur");
    return null;
  });
  $M._p = _p;
  _p = picture("kobold")((p) => {
    let s;
    p.line(112, 22, 106, 156, "wood", 0.55, 4);
    $K(p.poly, p, [[[112, 2], [117, 22], [107, 22]], "steel"], {lum: 0.75, gradx: -0.4});
    p.chain([[84, 118], [108, 134], [124, 128], [132, 116]], 6, 2, "rust");
    for (const $32 of [-1, 1]) {
      s = $32;
      $K(p.limb, p, [(80 + $mul(s, 10)), 112, (80 + $mul(s, 14)), 134, 8, 6, "rust"], {tex: 0.15});
      $K(p.limb, p, [(80 + $mul(s, 14)), 134, (80 + $mul(s, 12)), 152, 6, 4, "rust"], {tex: 0.15});
      p.ellipse((80 + $mul(s, 15)), 154, 9, 4, "rust");
    }
    $K(p.ellipse, p, [80, 98, 19, 24, "rust"], {tex: 0.2});
    $K(p.ellipse, p, [80, 102, 11, 16, "bone"], {bias: -0.15});
    $K(p.poly, p, [[[62, 112], [98, 112], [94, 130], [80, 124], [66, 130]], "leather"], {lum: 0.5, grad: -0.2});
    p.limb(62, 84, 54, 106, 6, 5, "rust");
    p.limb(54, 106, 62, 118, 5, 4, "rust");
    p.limb(98, 84, 106, 98, 6, 5, "rust");
    p.limb(106, 98, 108, 82, 5, 4, "rust");
    p.circle(108, 80, 5, "rust");
    $K(p.ellipse, p, [80, 60, 18, 16, "rust"], {tex: 0.2});
    $K(p.ellipse, p, [66, 68, 13, 8, "rust"], {angle: 0.25, tex: 0.2});
    p.limb(70, 48, 58, 30, 3.5, 1.2, "bone");
    p.limb(90, 48, 100, 30, 3.5, 1.2, "bone");
    eye(p, 72, 56, 3.5, "eyegold");
    eye(p, 88, 56, 3.5, "eyegold");
    p.line(56, 72, 72, 74, "mouth", 0.2, 1.5);
    $K(p.poly, p, [[[60, 72], [63, 72], [61, 77]], "teeth"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = picture("slime")((p) => {
    let x, w, y, r;
    $K(p.ellipse, p, [80, 122, 66, 36, "slime"], {tex: 0.08});
    $K(p.ellipse, p, [78, 100, 42, 34, "slime"], {tex: 0.08});
    for (const $43 of [[30, 7], [58, 6], [104, 8], [128, 6]]) {
      const $44 = $u($43);
      x = $44[0];
      w = $44[1];
      p.limb(x, 140, (x + 2), 156, w, $mul(w, 0.6), "slime");
    }
    $K(p.ellipse, p, [80, 156, 66, 4, "slime"], {bias: -0.2});
    $K(skull, null, [p, 92, 112, 13], {bias: -0.35});
    $K(p.limb, p, [48, 130, 70, 136, 3, 3, "bone"], {bias: -0.4});
    for (const $47 of [[54, 96, 5], [110, 128, 4], [70, 132, 3], [40, 116, 3.5], [100, 88, 3]]) {
      const $48 = $u($47);
      x = $48[0];
      y = $48[1];
      r = $48[2];
      $K(p.circle, p, [x, y, r, "slime"], {bias: 0.3});
    }
    $K(p.ellipse, p, [60, 84, 12, 6, "slime"], {lum: 0.95, angle: -0.5});
    $K(p.circle, p, [50, 108, 3, "slime"], {lum: 0.98});
    return null;
  });
  $M._p = _p;
  _p = picture("skeleton")((p) => {
    let s, i, a, y, w, ang;
    $K(p.circle, p, [42, 98, 21, "wood"], {tex: 0.25});
    $K(p.circle, p, [42, 98, 21, "wood"], {tex: 0.25});
    $K(p.ellipse, p, [42, 98, 21, 21, "wood"], {tex: 0.3});
    p.circle(42, 98, 5, "iron");
    for (const $55 of [-1, 1]) {
      s = $55;
      p.limb((80 + $mul(s, 9)), 108, (80 + $mul(s, 12)), 130, 3.5, 3, "bone");
      p.limb((80 + $mul(s, 12)), 130, (80 + $mul(s, 11)), 150, 3, 2.5, "bone");
      p.circle((80 + $mul(s, 12)), 130, 4, "bone");
      p.ellipse((80 + $mul(s, 13)), 153, 8, 3.5, "bone");
    }
    p.ellipse(80, 104, 17, 8, "bone");
    p.limb(80, 46, 80, 102, 3.5, 3.5, "bone");
    for (let $56 = 0, $56e = 5; $56 < $56e; $56 += 1) {
      i = $56;
      y = (56 + (i * 8));
      w = (18 - (Math.abs((i - 1.5)) * 2));
      for (const $57 of [-1, 1]) {
        s = $57;
        p.chain([[80, y], [(80 + $mul($mul(s, w), 0.7)), (y + 1)], [(80 + $mul(s, w)), (y + 7)]], 2.4, 1.8, "bone");
      }
    }
    p.limb(58, 50, 102, 50, 3.5, 3.5, "bone");
    p.limb(60, 52, 50, 78, 3.5, 3, "bone");
    p.limb(50, 78, 46, 96, 3, 2.5, "bone");
    p.limb(100, 52, 112, 78, 3.5, 3, "bone");
    p.limb(112, 78, 120, 100, 3, 2.5, "bone");
    p.line(120, 104, 150, 30, "rust", 0.6, 6);
    p.line(122, 102, 151, 28, "steel", 0.75, 2);
    p.line(112, 96, 130, 106, "iron", 0.55, 3);
    p.circle(120, 101, 4.5, "bone");
    p.circle(117, 108, 3, "iron");
    $K(p.ellipse, p, [42, 98, 21, 21, "wood"], {tex: 0.3});
    p.circle(42, 98, 6, "iron");
    for (let $59 = 0, $59e = 8; $59 < $59e; $59 += 1) {
      a = $59;
      ang = ((a * math.pi) / 4);
      $K(p.circle, p, [(42 + (16 * math.cos(ang))), (98 + (16 * math.sin(ang))), 1.6, "iron"], {lum: 0.8});
    }
    p.circle(48, 96, 4, "bone");
    $K(skull, null, [p, 80, 28, 15], {eyes: "shadow"});
    eye(p, 74, 30, 2.6);
    eye(p, 86, 30, 2.6);
    return null;
  });
  $M._p = _p;
  _p = picture("zombie")((p) => {
    let s, i, hx, hy, k;
    for (const $61 of [-1, 1]) {
      s = $61;
      $K(p.limb, p, [(80 + $mul(s, 12)), 108, (80 + $mul(s, 15)), 132, 9, 8, "cloth"], {tex: 0.2});
      $K(p.limb, p, [(80 + $mul(s, 15)), 132, (80 + $mul(s, 13)), 150, 8, 6, "cloth"], {tex: 0.2});
      p.ellipse((80 + $mul(s, 14)), 153, 10, 4.5, "leather");
    }
    $K(p.poly, p, [[[56, 50], [104, 50], [110, 110], [100, 104], [92, 114], [84, 104], [74, 116], [66, 104], [52, 112]], "cloth"], {lum: 0.55, gradx: -0.3, tex: 0.18});
    p.ellipse(88, 78, 9, 13, "rotgreen");
    for (let $65 = 0, $65e = 3; $65 < $65e; $65 += 1) {
      i = $65;
      p.line(80, (70 + (i * 6)), 96, (72 + (i * 6)), "bone", 0.75, 2);
    }
    $K(p.chain, p, [[[58, 54], [46, 70], [38, 84]], 7, 6, "rotgreen"], {tex: 0.15});
    $K(p.chain, p, [[[102, 54], [114, 70], [124, 82]], 7, 6, "rotgreen"], {tex: 0.15});
    for (const $68 of [[36, 90, -1], [126, 88, 1]]) {
      const $69 = $u($68);
      hx = $69[0];
      hy = $69[1];
      s = $69[2];
      p.ellipse(hx, hy, 9, 8, "rotgreen");
      for (let $70 = 0, $70e = 4; $70 < $70e; $70 += 1) {
        k = $70;
        p.limb($add(hx, $mul($mul(s, (k - 1.5)), 3)), (hy + 4), $add(hx, $mul($mul(s, (k - 1.5)), 4)), (hy + 14), 1.8, 1.4, "rotgreen");
      }
    }
    p.limb(80, 46, 80, 54, 6, 6, "rotgreen");
    $K(p.ellipse, p, [80, 34, 17, 19, "rotgreen"], {tex: 0.15});
    $K(p.ellipse, p, [70, 30, 6, 5, "shadow"], {lum: 0.08});
    $K(p.ellipse, p, [90, 31, 6, 5, "shadow"], {lum: 0.08});
    eye(p, 70, 30, 2, "eyegold");
    eye(p, 90, 31, 2, "eyegold");
    $K(p.ellipse, p, [80, 44, 7, 6, "mouth"], {lum: 0.4});
    for (const $75 of [-1, 1]) {
      k = $75;
      $K(p.rect, p, [((80 + $mul(k, 3)) - 1), 39, 2, 3, "teeth"], {lum: 0.85});
    }
    $K(p.ellipse, p, [72, 18, 12, 6, "hair"], {tex: 0.3});
    p.limb(64, 20, 58, 44, 2.5, 1, "hair");
    p.limb(94, 20, 100, 40, 2.5, 1, "hair");
    return null;
  });
  $M._p = _p;
  _p = picture("spider")((p) => {
    let s, x, y, r, i, bx, by, kx, ky, fx, fy;
    $K(p.ellipse, p, [80, 66, 46, 38, "black"], {tex: 0.12});
    $K(p.poly, p, [[[74, 48], [86, 48], [80, 60]], "red"], {lum: 0.65});
    $K(p.poly, p, [[[74, 72], [86, 72], [80, 60]], "red"], {lum: 0.65});
    for (const $81 of [-1, 1]) {
      s = $81;
      for (let $82 = 0, $82e = 4; $82 < $82e; $82 += 1) {
        i = $82;
        bx = (80 + $mul(s, (16 + (i * 2))));
        by = (98 + (i * 3));
        kx = (80 + $mul(s, (44 + (i * 14))));
        ky = (58 + (i * 12));
        fx = (80 + $mul(s, (54 + (i * 7))));
        fy = 152;
        $K(p.limb, p, [bx, by, kx, ky, 5, 4, "black"], {tex: 0.12});
        $K(p.limb, p, [kx, ky, fx, fy, 4, 1.5, "black"], {tex: 0.12});
        p.circle(kx, ky, 4.5, "black");
      }
    }
    $K(p.ellipse, p, [80, 106, 26, 21, "black"], {tex: 0.15});
    $K(p.ellipse, p, [80, 98, 18, 12, "greyfur"], {tex: 0.25, bias: -0.1});
    for (const $87 of [[73, 98, 3.5], [87, 98, 3.5], [66, 94, 2.4], [94, 94, 2.4], [76, 91, 2], [84, 91, 2], [70, 104, 1.8], [90, 104, 1.8]]) {
      const $88 = $u($87);
      x = $88[0];
      y = $88[1];
      r = $88[2];
      eye(p, x, y, r);
    }
    p.chain([[72, 118], [68, 128], [72, 136]], 4.5, 1.5, "bone");
    p.chain([[88, 118], [92, 128], [88, 136]], 4.5, 1.5, "bone");
    return null;
  });
  $M._p = _p;
  _p = picture("ghoul")((p) => {
    let s, i, hx, hy, k;
    for (const $89 of [-1, 1]) {
      s = $89;
      $K(p.limb, p, [(80 + $mul(s, 14)), 112, (80 + $mul(s, 30)), 128, 9, 7, "paleskin"], {tex: 0.15});
      $K(p.limb, p, [(80 + $mul(s, 30)), 128, (80 + $mul(s, 24)), 150, 7, 5, "paleskin"], {tex: 0.15});
      p.ellipse((80 + $mul(s, 26)), 153, 10, 4, "paleskin");
    }
    $K(p.ellipse, p, [82, 92, 26, 30, "paleskin"], {tex: 0.2, angle: 0.25});
    for (let $93 = 0, $93e = 4; $93 < $93e; $93 += 1) {
      i = $93;
      p.line(70, (80 + (i * 6)), 92, (84 + (i * 6)), "paleskin", 0.35, 1);
    }
    $K(p.poly, p, [[[60, 108], [104, 108], [100, 126], [84, 120], [70, 128]], "cloth"], {lum: 0.4, tex: 0.2});
    $K(p.chain, p, [[[62, 76], [44, 98], [36, 124]], 7, 5, "paleskin"], {tex: 0.15});
    $K(p.chain, p, [[[104, 74], [118, 98], [126, 126]], 7, 5, "paleskin"], {tex: 0.15});
    for (const $97 of [[36, 128], [126, 130]]) {
      const $98 = $u($97);
      hx = $98[0];
      hy = $98[1];
      p.ellipse(hx, hy, 7, 6, "paleskin");
      for (let $99 = 0, $99e = 4; $99 < $99e; $99 += 1) {
        k = $99;
        p.limb((hx + ((k - 1.5) * 3.5)), (hy + 3), (hx + ((k - 1.5) * 5)), (hy + 20), 1.6, 0.6, "bone");
      }
    }
    $K(p.ellipse, p, [74, 60, 17, 16, "paleskin"], {tex: 0.15});
    $K(p.poly, p, [[[58, 54], [40, 40], [60, 62]], "paleskin"], {lum: 0.55});
    $K(p.poly, p, [[[90, 54], [106, 38], [88, 62]], "paleskin"], {lum: 0.55});
    $K(p.ellipse, p, [66, 57, 5, 4, "shadow"], {lum: 0.1});
    $K(p.ellipse, p, [82, 57, 5, 4, "shadow"], {lum: 0.1});
    eye(p, 66, 57, 2.6, "eyegold");
    eye(p, 82, 57, 2.6, "eyegold");
    $K(p.ellipse, p, [74, 70, 10, 5, "mouth"], {lum: 0.35});
    for (let $106 = -3, $106e = 4; $106 < $106e; $106 += 1) {
      k = $106;
      $K(p.poly, p, [[[((74 + (k * 2.6)) - 1), 67], [((74 + (k * 2.6)) + 1), 67], [(74 + (k * 2.6)), 71]], "teeth"], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("cultist")((p) => {
    let x;
    $K(p.poly, p, [[[80, 40], [54, 62], [40, 156], [120, 156], [106, 62]], "crimson"], {lum: 0.55, gradx: -0.35, tex: 0.06});
    for (const $109 of [56, 66, 80, 94, 104]) {
      x = $109;
      p.line((80 + ((x - 80) * 0.3)), 70, x, 154, "crimson", 0.3, 1.2);
    }
    $K(p.rect, p, [58, 92, 44, 4, "gold"], {lum: 0.6});
    p.line(68, 96, 64, 120, "gold", 0.5, 2);
    p.chain([[60, 66], [44, 86], [50, 102]], 9, 7, "crimson");
    p.chain([[100, 66], [116, 80], [120, 62]], 9, 7, "crimson");
    p.circle(50, 104, 5, "skin");
    p.line(50, 106, 48, 128, "steel", 0.8, 3);
    p.line(44, 104, 56, 104, "gold", 0.7, 2);
    p.circle(120, 56, 5, "skin");
    $K(p.circle, p, [122, 42, 11, "violetglow"], {lum: 0.5});
    $K(p.circle, p, [122, 42, 7, "violetglow"], {lum: 0.8});
    $K(p.circle, p, [119, 39, 3, "violetglow"], {lum: 1.0});
    $K(p.ellipse, p, [80, 40, 21, 24, "crimson"], {bias: 0.05});
    $K(p.ellipse, p, [80, 46, 12, 14, "shadow"], {lum: 0.04});
    eye(p, 75, 46, 2.2, "eyegold");
    eye(p, 85, 46, 2.2, "eyegold");
    p.circle(80, 72, 4, "gold");
    return null;
  });
  $M._p = _p;
  _p = picture("wraith")((p) => {
    let pts, x, hx, hy, s, k;
    pts = [[80, 22], [48, 46], [34, 96], [26, 154], [40, 136], [50, 156], [62, 138], [74, 156], [86, 138], [98, 156], [110, 136], [122, 154], [130, 132], [124, 92], [112, 46]];
    $K(p.poly, p, [pts, "ghost"], {lum: 0.45, gradx: -0.3, grad: -0.3, tex: 0.1});
    for (const $117 of [52, 66, 80, 96, 110]) {
      x = $117;
      p.line((80 + ((x - 80) * 0.25)), 54, x, 140, "ghost", 0.3, 1.5);
    }
    p.chain([[56, 62], [40, 84], [30, 96]], 8, 6, "ghost");
    p.chain([[104, 62], [120, 84], [130, 96]], 8, 6, "ghost");
    for (const $118 of [[28, 100, -1], [132, 100, 1]]) {
      const $119 = $u($118);
      hx = $119[0];
      hy = $119[1];
      s = $119[2];
      p.circle(hx, hy, 5, "bone");
      for (let $120 = 0, $120e = 4; $120 < $120e; $120 += 1) {
        k = $120;
        p.limb($add(hx, $mul($mul(s, (k - 1.5)), 2)), (hy + 2), $add(hx, $mul(s, ((k * 3) - 2))), (hy + 18), 1.4, 0.8, "bone");
      }
    }
    $K(p.ellipse, p, [80, 40, 20, 24, "ghost"], {bias: 0.05});
    $K(p.ellipse, p, [80, 46, 12, 15, "shadow"], {lum: 0.0});
    eye(p, 74, 44, 3, "eyecyan");
    eye(p, 86, 44, 3, "eyecyan");
    p.speckle("ghost", 0.1, 0.2);
    return null;
  });
  $M._p = _p;
  _p = picture("orc")((p) => {
    let s, k;
    p.line(124, 24, 116, 150, "wood", 0.5, 5);
    $K(p.poly, p, [[[124, 20], [150, 8], [156, 32], [150, 56], [122, 44]], "steel"], {lum: 0.7, gradx: 0.3, grad: -0.2});
    $K(p.poly, p, [[[124, 26], [110, 18], [110, 46], [122, 40]], "steel"], {lum: 0.5});
    for (const $125 of [-1, 1]) {
      s = $125;
      $K(p.limb, p, [(80 + $mul(s, 14)), 110, (80 + $mul(s, 18)), 134, 11, 9, "leather"], {tex: 0.15});
      p.limb((80 + $mul(s, 18)), 134, (80 + $mul(s, 17)), 150, 9, 8, "iron");
      p.ellipse((80 + $mul(s, 18)), 153, 12, 5, "iron");
    }
    $K(p.ellipse, p, [80, 84, 32, 34, "green"], {tex: 0.15});
    p.line(54, 60, 104, 112, "leather", 0.45, 6);
    $K(p.rect, p, [52, 102, 56, 10, "leather"], {lum: 0.45});
    p.circle(80, 107, 5, "iron");
    for (const $129 of [-1, 1]) {
      s = $129;
      $K(p.ellipse, p, [(80 + $mul(s, 34)), 60, 15, 12, "iron"], {tex: 0.15});
      for (let $131 = 0, $131e = 3; $131 < $131e; $131 += 1) {
        k = $131;
        $K(p.circle, p, [(80 + $mul(s, (28 + (k * 6)))), 54, 1.6, "steel"], {lum: 0.9});
      }
    }
    $K(p.chain, p, [[[48, 66], [40, 92], [46, 112]], 11, 9, "green"], {tex: 0.15});
    p.circle(46, 116, 9, "green");
    $K(p.chain, p, [[[112, 66], [120, 84], [120, 98]], 11, 9, "green"], {tex: 0.15});
    p.circle(120, 100, 9, "green");
    $K(p.ellipse, p, [80, 38, 20, 19, "green"], {tex: 0.15});
    $K(p.rect, p, [62, 28, 36, 6, "green"], {lum: 0.35});
    eye(p, 71, 34, 3, "eyered");
    eye(p, 89, 34, 3, "eyered");
    $K(p.ellipse, p, [80, 44, 6, 3, "green"], {lum: 0.35});
    $K(p.ellipse, p, [80, 50, 10, 4, "mouth"], {lum: 0.3});
    p.chain([[72, 52], [70, 44]], 2.5, 1.2, "bone");
    p.chain([[88, 52], [90, 44]], 2.5, 1.2, "bone");
    p.chain([[80, 20], [80, 10], [88, 2]], 4, 2, "hair");
    return null;
  });
  $M._p = _p;
  _p = picture("imp")((p) => {
    let s, k, X;
    for (const $139 of [-1, 1]) {
      s = $139;
      X = (x) => {
        return (80 + $mul(s, (x - 80)));
      };
      $K(p.poly, p, [[[X(74), 70], [X(36), 40], [X(22), 62], [X(34), 66], [X(32), 84], [X(50), 78], [X(66), 90]], "crimson"], {lum: 0.45, tex: 0.05});
      p.limb(X(74), 70, X(36), 40, 2, 1, "red");
    }
    p.chain([[88, 112], [110, 126], [126, 116], [132, 100]], 3, 1.5, "red");
    $K(p.poly, p, [[[132, 92], [138, 102], [128, 104]], "red"], {lum: 0.6});
    for (const $142 of [-1, 1]) {
      s = $142;
      p.chain([[(80 + $mul(s, 8)), 110], [(80 + $mul(s, 14)), 124], [(80 + $mul(s, 10)), 140]], 5, 3, "red");
      p.ellipse((80 + $mul(s, 11)), 142, 6, 3, "black");
    }
    $K(p.ellipse, p, [80, 96, 16, 20, "red"], {tex: 0.15});
    p.chain([[66, 86], [52, 96], [44, 84]], 5, 3.5, "red");
    p.chain([[94, 86], [104, 100], [110, 110]], 5, 3.5, "red");
    $K(p.circle, p, [42, 74, 12, "flame"], {lum: 0.6});
    $K(p.circle, p, [42, 74, 7, "flame"], {lum: 0.85});
    $K(p.circle, p, [40, 72, 3, "flame"], {lum: 1.0});
    $K(p.ellipse, p, [80, 64, 15, 14, "red"], {tex: 0.15});
    p.chain([[70, 54], [62, 42], [66, 30]], 3.5, 1, "bone");
    p.chain([[90, 54], [98, 42], [94, 30]], 3.5, 1, "bone");
    $K(p.poly, p, [[[64, 60], [52, 52], [66, 66]], "red"], {lum: 0.5});
    $K(p.poly, p, [[[96, 60], [108, 52], [94, 66]], "red"], {lum: 0.5});
    eye(p, 73, 62, 3, "eyegold");
    eye(p, 87, 62, 3, "eyegold");
    $K(p.poly, p, [[[70, 70], [90, 70], [80, 77]], "mouth"], {lum: 0.3});
    for (let $151 = -2, $151e = 3; $151 < $151e; $151 += 1) {
      k = $151;
      $K(p.poly, p, [[[((80 + (k * 3.5)) - 1), 70], [((80 + (k * 3.5)) + 1), 70], [(80 + (k * 3.5)), 73]], "teeth"], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("deathknight")((p) => {
    let s;
    $K(p.poly, p, [[[56, 46], [104, 46], [124, 156], [36, 156]], "crimson"], {lum: 0.35, gradx: 0.3, tex: 0.08});
    for (const $154 of [-1, 1]) {
      s = $154;
      p.limb((80 + $mul(s, 13)), 108, (80 + $mul(s, 16)), 132, 10, 9, "darksteel");
      p.limb((80 + $mul(s, 16)), 132, (80 + $mul(s, 15)), 150, 9, 8, "darksteel");
      p.ellipse((80 + $mul(s, 16)), 153, 11, 5, "darksteel");
      $K(p.circle, p, [(80 + $mul(s, 16)), 132, 7, "darksteel"], {bias: 0.1});
    }
    $K(p.poly, p, [[[58, 50], [102, 50], [98, 104], [80, 112], [62, 104]], "darksteel"], {lum: 0.5, gradx: -0.4, grad: -0.2});
    $K(p.ellipse, p, [80, 72, 18, 20, "darksteel"], {bias: 0.05});
    p.line(80, 56, 80, 96, "darksteel", 0.25, 1.5);
    $K(p.rect, p, [60, 100, 40, 8, "leather"], {lum: 0.4});
    p.circle(80, 104, 4, "gold");
    for (const $159 of [-1, 1]) {
      s = $159;
      $K(p.ellipse, p, [(80 + $mul(s, 26)), 56, 16, 12, "darksteel"], {tex: 0.1});
      $K(p.ellipse, p, [(80 + $mul(s, 26)), 60, 15, 7, "darksteel"], {bias: -0.1});
      p.chain([[(80 + $mul(s, 30)), 62], [(80 + $mul(s, 28)), 86], [(80 + $mul(s, 12)), 96]], 8, 7, "darksteel");
    }
    p.circle(80, 96, 9, "darksteel");
    p.line(80, 100, 80, 156, "steel", 0.75, 7);
    p.line(78, 100, 78, 154, "steel", 1.0, 1);
    p.line(64, 96, 96, 96, "gold", 0.6, 4);
    p.line(80, 70, 80, 92, "leather", 0.4, 4);
    p.circle(80, 68, 5, "gold");
    $K(p.ellipse, p, [80, 32, 16, 19, "darksteel"], {tex: 0.1});
    p.chain([[66, 22], [54, 14], [50, 0]], 4.5, 1.5, "bone");
    p.chain([[94, 22], [106, 14], [110, 0]], 4.5, 1.5, "bone");
    $K(p.rect, p, [68, 30, 24, 4, "shadow"], {lum: 0.0});
    $K(p.rect, p, [79, 34, 2, 12, "shadow"], {lum: 0.0});
    eye(p, 73, 32, 2.2);
    eye(p, 87, 32, 2.2);
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["ashenking", 200, 180], {height: 0.84})((p) => {
    let x, s, i, k;
    $K(p.material, p, ["greenflame", ...GREENFLAME], {glow: true});
    $K(p.rect, p, [30, 20, 140, 160, "stone"], {lum: 0.35, gradx: -0.3});
    $K(p.rect, p, [30, 20, 140, 6, "stone"], {lum: 0.6});
    for (const $168 of [30, 160]) {
      x = $168;
      $K(p.rect, p, [x, 0, 10, 180, "stone"], {lum: 0.45, gradx: -0.4});
      p.circle((x + 5), 4, 8, "gold");
    }
    $K(p.poly, p, [[[56, 60], [144, 60], [156, 178], [44, 178]], "black"], {lum: 0.4, tex: 0.08});
    for (const $171 of [-1, 1]) {
      s = $171;
      p.limb((100 + $mul(s, 16)), 130, (100 + $mul(s, 22)), 156, 9, 8, "ash");
      p.limb((100 + $mul(s, 22)), 156, (100 + $mul(s, 22)), 174, 4, 3, "bone");
      p.ellipse((100 + $mul(s, 23)), 176, 8, 3.5, "bone");
    }
    $K(p.poly, p, [[[70, 58], [130, 58], [134, 140], [66, 140]], "ash"], {lum: 0.5, gradx: -0.35, tex: 0.12});
    $K(p.rect, p, [96, 58, 8, 82, "gold"], {lum: 0.6, gradx: -0.3});
    for (let $174 = 0, $174e = 4; $174 < $174e; $174 += 1) {
      i = $174;
      $K(p.circle, p, [100, (70 + (i * 18)), 2.5, "red"], {lum: 0.7});
    }
    for (const $176 of [-1, 1]) {
      s = $176;
      $K(p.ellipse, p, [(100 + $mul(s, 32)), 62, 17, 11, "ash"], {tex: 0.1});
      $K(p.rect, p, [((100 + $mul(s, 32)) - 17), 62, 34, 3, "gold"], {lum: 0.65});
    }
    p.chain([[68, 66], [58, 96], [68, 120]], 9, 7, "ash");
    p.circle(70, 122, 5, "bone");
    for (let $179 = 0, $179e = 4; $179 < $179e; $179 += 1) {
      k = $179;
      p.limb((70 + (k * 2)), 124, (72 + (k * 3)), 134, 1.3, 0.8, "bone");
    }
    p.line(150, 30, 146, 178, "wood", 0.5, 5);
    skull(p, 150, 26, 8);
    $K(p.ellipse, p, [150, 10, 9, 14, "greenflame"], {lum: 0.55});
    $K(p.ellipse, p, [150, 13, 5, 9, "greenflame"], {lum: 0.85});
    p.chain([[132, 66], [146, 88], [148, 100]], 9, 7, "ash");
    p.circle(148, 102, 5, "bone");
    p.limb(100, 48, 100, 60, 5, 5, "bone");
    skull(p, 100, 38, 17);
    eye(p, 93, 40, 2.8, "greenflame");
    eye(p, 107, 40, 2.8, "greenflame");
    $K(p.poly, p, [[[80, 24], [84, 6], [90, 18], [100, 2], [110, 18], [116, 6], [120, 24]], "gold"], {lum: 0.65, grad: -0.3});
    $K(p.rect, p, [80, 22, 40, 6, "gold"], {lum: 0.55});
    for (const $184 of [88, 100, 112]) {
      x = $184;
      $K(p.circle, p, [x, 25, 2.2, "red"], {lum: 0.8});
    }
    p.speckle("ash", 0.08, 0.2);
    return null;
  });
  $M._p = _p;
  _p = picture("rogue")((p) => {
    let s;
    $K(p.poly, p, [[[80, 46], [54, 64], [50, 150], [110, 150], [106, 64]], "black"], {lum: 0.5, gradx: -0.3, tex: 0.08});
    for (const $187 of [-1, 1]) {
      s = $187;
      p.limb((80 + $mul(s, 10)), 128, (80 + $mul(s, 12)), 152, 7, 6, "leather");
      p.ellipse((80 + $mul(s, 12)), 154, 8, 4, "leather");
    }
    $K(p.rect, p, [60, 96, 40, 5, "leather"], {lum: 0.5});
    p.chain([[60, 66], [48, 90], [58, 104]], 8, 6, "black");
    p.chain([[100, 66], [114, 86], [124, 80]], 8, 6, "black");
    p.circle(58, 106, 4, "skin");
    p.line(58, 108, 70, 124, "steel", 0.85, 2.5);
    p.circle(124, 78, 4, "skin");
    p.line(124, 76, 136, 58, "steel", 0.85, 2.5);
    p.ellipse(80, 40, 18, 21, "black");
    $K(p.ellipse, p, [80, 44, 11, 13, "skin"], {bias: -0.25});
    $K(p.rect, p, [68, 46, 24, 10, "black"], {lum: 0.35});
    eye(p, 75, 41, 1.6, "eyegold");
    eye(p, 85, 41, 1.6, "eyegold");
    return null;
  });
  $M._p = _p;
  person = $f((p, skin = "skin", hair = "hair", robe = "blue", trim = "gold", beard = null, hood = false, bald = false, apron = null, hat = null, eyes = "blue", long_hair = false, mustache = false, seed = 0) => {
    let s;
    $K(p.poly, p, [[[30, 160], [40, 112], [60, 100], [100, 100], [120, 112], [130, 160]], robe], {lum: 0.55, gradx: -0.3, tex: 0.06});
    $K(p.ellipse, p, [80, 106, 30, 10, robe], {bias: 0.05});
    if ($T(apron)) {
      $K(p.poly, p, [[[56, 112], [104, 112], [108, 160], [52, 160]], apron], {lum: 0.6, gradx: -0.3});
      p.line(60, 112, 70, 100, apron, 0.5, 2);
      p.line(100, 112, 90, 100, apron, 0.5, 2);
    }
    if ($T(trim)) {
      p.line(80, 100, 80, 160, trim, 0.6, 2);
    }
    if ($T(long_hair)) {
      $K(p.ellipse, p, [80, 72, 30, 40, hair], {tex: 0.2});
    }
    if ($T(hood)) {
      $K(p.ellipse, p, [80, 64, 32, 36, robe], {bias: -0.05});
    }
    p.limb(80, 84, 80, 102, 9, 10, skin);
    $K(p.ellipse, p, [80, 64, 21, 26, skin], {tex: 0.05});
    p.ellipse(59, 66, 4, 7, skin);
    p.ellipse(101, 66, 4, 7, skin);
    if ($T(hood)) {
      $K(p.poly, p, [[[56, 44], [80, 30], [104, 44], [102, 52], [80, 42], [58, 52]], robe], {lum: 0.55});
    } else if (!$T(bald)) {
      $K(p.ellipse, p, [80, 46, 22, 12, hair], {tex: 0.25});
      $K(p.ellipse, p, [60, 56, 5, 12, hair], {tex: 0.2});
      $K(p.ellipse, p, [100, 56, 5, 12, hair], {tex: 0.2});
    }
    for (const $201 of [-1, 1]) {
      s = $201;
      $K(p.ellipse, p, [(80 + $mul(s, 8)), 62, 4, 2.5, "white"], {lum: 0.9});
      $K(p.circle, p, [(80 + $mul(s, 8)), 62, 1.8, eyes], {lum: 0.45});
      p.line((80 + $mul(s, 4)), 57, (80 + $mul(s, 12)), 56, (!$T(bald) ? hair : skin), 0.3, 1.5);
    }
    $K(p.limb, p, [80, 62, 78, 72, 2.4, 3.2, skin], {bias: -0.05});
    p.line(73, 79, 87, 79, "mouth", 0.4, 1.5);
    if ($T(mustache)) {
      $K(p.poly, p, [[[70, 78], [80, 74], [90, 78], [88, 80], [80, 77], [72, 80]], ($T(beard) ? beard : hair)], {lum: 0.5});
    }
    if ($T(beard)) {
      $K(p.poly, p, [[[62, 72], [98, 72], [94, 92], [80, 104], [66, 92]], beard], {lum: 0.55, gradx: -0.3, tex: 0.15});
      p.line(73, 80, 87, 80, "mouth", 0.3, 1.5);
    }
    if ((hat === "mitre")) {
      $K(p.poly, p, [[[64, 46], [80, 14], [96, 46]], "white"], {lum: 0.75, gradx: -0.3});
      p.line(80, 20, 80, 44, "gold", 0.7, 2);
    } else if ((hat === "wizard")) {
      $K(p.poly, p, [[[52, 46], [108, 46], [90, 8], [70, -4]], robe], {lum: 0.55, gradx: -0.3});
      $K(p.ellipse, p, [80, 46, 30, 6, robe], {bias: 0.05});
    }
    return null;
  }, ["p", "skin", "hair", "robe", "trim", "beard", "hood", "bald", "apron", "hat", "eyes", "long_hair", "mustache", "seed"]);
  $M.person = person;
  _p = picture("innkeeper")((p) => {
    $K(person, null, [p], {robe: "wood", trim: null, apron: "white", bald: true, mustache: true, beard: null, hair: "hair"});
    $K(p.rect, p, [104, 120, 16, 22, "wood"], {lum: 0.6, gradx: -0.4});
    $K(p.ellipse, p, [112, 120, 8, 3, "white"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = picture("priestess")((p) => {
    $K(person, null, [p], {robe: "white", trim: "gold", hood: true, eyes: "leaf"});
    p.circle(80, 122, 7, "gold");
    $K(p.rect, p, [79, 112, 2, 20, "gold"], {lum: 0.8});
    return null;
  });
  $M._p = _p;
  _p = picture("smith")((p) => {
    $K(person, null, [p], {skin: "darkskin", robe: "cloth", trim: null, apron: "leather", hair: "hair", beard: "hair", bald: true});
    p.line(118, 160, 126, 110, "wood", 0.55, 4);
    $K(p.rect, p, [116, 100, 22, 12, "iron"], {lum: 0.6, grad: -0.3});
    return null;
  });
  $M._p = _p;
  _p = picture("guildmaster")((p) => {
    $K(person, null, [p], {robe: "blue", trim: "gold", hair: "greyhair", beard: "greyhair", eyes: "blue"});
    $K(p.rect, p, [52, 116, 56, 6, "gold"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = picture("sage")((p) => {
    $K(person, null, [p], {robe: "purple", trim: "gold", hair: "greyhair", beard: "white", hat: "wizard", eyes: "blue"});
    $K(p.circle, p, [122, 120, 9, "glass"], {lum: 0.75});
    $K(p.circle, p, [119, 117, 3, "white"], {lum: 1.0});
    return null;
  });
  $M._p = _p;
  standing = $f((p, cx, robe, skin = "skin", hair = "hair", hood = false, beard = null, staff = false, apron = null) => {
    let s;
    $K(p.poly, p, [[[(cx - 10), 40], [(cx + 10), 40], [(cx + 16), 118], [(cx - 16), 118]], robe], {lum: 0.55, gradx: -0.35, tex: 0.06});
    if ($T(apron)) {
      $K(p.poly, p, [[[(cx - 8), 56], [(cx + 8), 56], [(cx + 11), 104], [(cx - 11), 104]], apron], {lum: 0.6});
    }
    for (const $219 of [-1, 1]) {
      s = $219;
      $K(p.ellipse, p, [$add(cx, $mul(s, 7)), 120, 7, 3, "leather"], {lum: 0.4});
      p.limb($add(cx, $mul(s, 12)), 44, $add(cx, $mul(s, 16)), 76, 4.5, 4, robe);
      p.circle($add(cx, $mul(s, 16)), 79, 3.5, skin);
    }
    if ($T(staff)) {
      p.line((cx + 19), 30, (cx + 19), 122, "wood", 0.55, 2.5);
    }
    $K(p.ellipse, p, [cx, 28, 9, 11, skin], {tex: 0.05});
    if ($T(hood)) {
      $K(p.ellipse, p, [cx, 25, 11, 12, robe], {bias: 0.05});
      $K(p.ellipse, p, [cx, 30, 7, 8, skin], {bias: -0.15});
    } else {
      $K(p.ellipse, p, [cx, 19, 9, 5, hair], {tex: 0.2});
    }
    if ($T(beard)) {
      $K(p.poly, p, [[[(cx - 7), 31], [(cx + 7), 31], [(cx + 4), 44], [(cx - 4), 44]], beard], {lum: 0.6});
    }
    for (const $226 of [-1, 1]) {
      s = $226;
      $K(p.circle, p, [$add(cx, $mul(s, 3.5)), 27, 1.1, "black"], {lum: 0.1});
    }
    return null;
  }, ["p", "cx", "robe", "skin", "hair", "hood", "beard", "staff", "apron"]);
  $M.standing = standing;
  _p = $K(picture, null, ["chest", 64, 48], {height: 0.26})((p) => {
    let x;
    $K(p.rect, p, [6, 20, 52, 26, "wood"], {lum: 0.55, gradx: -0.3, tex: 0.1});
    $K(p.ellipse, p, [32, 20, 26, 12, "wood"], {bias: 0.05});
    $K(p.rect, p, [6, 19, 52, 3, "wood"], {lum: 0.3});
    for (const $231 of [10, 52]) {
      x = $231;
      $K(p.rect, p, [(x - 2), 10, 5, 36, "iron"], {lum: 0.55, gradx: -0.4});
    }
    $K(p.rect, p, [27, 22, 10, 10, "gold"], {lum: 0.65, grad: -0.3});
    $K(p.rect, p, [31, 26, 2, 4, "shadow"], {lum: 0.0});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["chest_open", 64, 48], {height: 0.26})((p) => {
    let x;
    $K(p.poly, p, [[[8, 6], [56, 6], [58, 20], [6, 20]], "wood"], {lum: 0.35});
    $K(p.rect, p, [6, 20, 52, 26, "wood"], {lum: 0.55, gradx: -0.3, tex: 0.1});
    $K(p.rect, p, [9, 18, 46, 6, "shadow"], {lum: 0.05});
    for (const $238 of [10, 52]) {
      x = $238;
      $K(p.rect, p, [(x - 2), 18, 5, 28, "iron"], {lum: 0.55, gradx: -0.4});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["fountain", 96, 96], {height: 0.62})((p) => {
    let s;
    $K(p.ellipse, p, [48, 80, 44, 12, "stone"], {bias: -0.05});
    $K(p.rect, p, [4, 66, 88, 16, "stone"], {lum: 0.55, gradx: -0.4});
    $K(p.ellipse, p, [48, 66, 44, 11, "stone"], {bias: 0.1});
    $K(p.ellipse, p, [48, 66, 38, 8, "water"], {lum: 0.55, tex: 0.1});
    $K(p.rect, p, [42, 26, 12, 40, "stone"], {lum: 0.6, gradx: -0.4});
    $K(p.ellipse, p, [48, 28, 16, 6, "stone"], {bias: 0.1});
    $K(p.ellipse, p, [48, 27, 12, 4, "water"], {lum: 0.6});
    for (const $247 of [-1, 1]) {
      s = $247;
      $K(p.chain, p, [[[48, 20], [(48 + $mul(s, 14)), 18], [(48 + $mul(s, 26)), 40], [(48 + $mul(s, 30)), 64]], 2.5, 1.5, "water"], {lum: 0.85});
    }
    $K(p.ellipse, p, [48, 14, 4, 8, "water"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["stairs_up", 96, 96], {height: 0.84})((p) => {
    let i, y, w;
    $K(p.rect, p, [8, 0, 80, 96, "shadow"], {lum: 0.1});
    for (let $251 = 0, $251e = 8; $251 < $251e; $251 += 1) {
      i = $251;
      y = (92 - (i * 11));
      w = (80 - (i * 6));
      $K(p.rect, p, [(48 - (w / 2)), (y - 6), w, 6, "stone"], {lum: (0.75 - (i * 0.07))});
      $K(p.rect, p, [(48 - (w / 2)), y, w, 5, "stone"], {lum: (0.45 - (i * 0.05))});
    }
    $K(p.rect, p, [4, 0, 6, 96, "stone"], {lum: 0.55, gradx: -0.4});
    $K(p.rect, p, [86, 0, 6, 96, "stone"], {lum: 0.4, gradx: -0.4});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["statue", 80, 128], {height: 0.8})((p) => {
    let s;
    $K(p.rect, p, [14, 104, 52, 24, "stone"], {lum: 0.5, gradx: -0.4});
    $K(p.rect, p, [10, 100, 60, 6, "stone"], {lum: 0.7});
    for (const $258 of [-1, 1]) {
      s = $258;
      p.limb((40 + $mul(s, 7)), 76, (40 + $mul(s, 8)), 100, 6, 5, "stone");
    }
    $K(p.poly, p, [[[28, 36], [52, 36], [54, 80], [26, 80]], "stone"], {lum: 0.6, gradx: -0.4});
    for (const $260 of [-1, 1]) {
      s = $260;
      p.ellipse((40 + $mul(s, 14)), 38, 8, 6, "stone");
    }
    p.limb(26, 40, 22, 64, 5, 4, "stone");
    p.limb(54, 40, 58, 60, 5, 4, "stone");
    p.line(58, 62, 60, 102, "stone", 0.75, 4);
    p.line(50, 62, 66, 62, "stone", 0.7, 3);
    $K(p.ellipse, p, [40, 24, 9, 11, "stone"], {bias: 0.05});
    $K(p.rect, p, [32, 24, 16, 2, "stone"], {lum: 0.2});
    p.speckle("stone", 0.15, 0.12);
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["brazier", 64, 80], {height: 0.5})((p) => {
    let s;
    for (const $263 of [-1, 0, 1]) {
      s = $263;
      p.line((32 + $mul(s, 4)), 46, (32 + $mul(s, 18)), 80, "iron", 0.5, 3);
    }
    $K(p.ellipse, p, [32, 44, 22, 9, "iron"], {bias: 0.05});
    $K(p.ellipse, p, [32, 40, 20, 5, "ember"], {lum: 0.6, tex: 0.3});
    $K(p.ellipse, p, [32, 26, 14, 18, "flame"], {lum: 0.55});
    $K(p.ellipse, p, [32, 30, 9, 12, "flame"], {lum: 0.8});
    $K(p.ellipse, p, [32, 34, 4, 6, "flame"], {lum: 1.0});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["altar", 96, 64], {height: 0.36})((p) => {
    let x;
    $K(p.rect, p, [8, 22, 80, 42, "stone"], {lum: 0.55, gradx: -0.4, tex: 0.08});
    $K(p.rect, p, [4, 16, 88, 8, "stone"], {lum: 0.75});
    $K(p.poly, p, [[[30, 16], [66, 16], [70, 48], [26, 48]], "crimson"], {lum: 0.5});
    p.circle(48, 34, 6, "gold");
    for (const $272 of [14, 82]) {
      x = $272;
      $K(p.rect, p, [(x - 3), 2, 6, 14, "white"], {lum: 0.8});
      $K(p.ellipse, p, [x, 0, 2, 3, "flame"], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["bones", 80, 40], {height: 0.2})((p) => {
    let x, y;
    p.limb(8, 34, 50, 30, 3, 3, "bone");
    $K(p.limb, p, [30, 38, 72, 32, 3, 3, "bone"], {bias: -0.1});
    for (const $276 of [[8, 34], [50, 30], [30, 38], [72, 32]]) {
      const $277 = $u($276);
      x = $277[0];
      y = $277[1];
      p.circle(x, y, 4, "bone");
    }
    p.chain([[40, 26], [52, 22], [60, 26]], 2.2, 2, "bone");
    skull(p, 26, 20, 10);
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["tree", 128, 160], {height: 1.4})((p) => {
    let blobs, x, y, rx, ry;
    $K(p.limb, p, [64, 160, 64, 90, 9, 6, "wood"], {tex: 0.2});
    p.limb(64, 110, 40, 80, 4, 2, "wood");
    p.limb(64, 100, 92, 74, 4, 2, "wood");
    blobs = [[64, 50, 40, 36], [36, 70, 28, 24], [92, 66, 30, 26], [64, 80, 34, 20], [50, 34, 24, 20], [80, 30, 24, 22]];
    for (const $279 of blobs) {
      const $280 = $u($279);
      x = $280[0];
      y = $280[1];
      rx = $280[2];
      ry = $280[3];
      $K(p.ellipse, p, [x, y, rx, ry, "leaf"], {tex: 0.3});
    }
    p.speckle("leaf", 0.25, 0.18);
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["lamppost", 48, 160], {height: 1.1})((p) => {
    $K(p.rect, p, [21, 40, 6, 116, "iron"], {lum: 0.5, gradx: -0.4});
    $K(p.rect, p, [15, 152, 18, 8, "iron"], {lum: 0.5});
    $K(p.rect, p, [12, 14, 24, 28, "glass"], {lum: 0.85});
    $K(p.ellipse, p, [24, 28, 7, 10, "flame"], {lum: 0.85});
    $K(p.poly, p, [[[8, 14], [24, 2], [40, 14]], "iron"], {lum: 0.55});
    $K(p.rect, p, [10, 40, 28, 4, "iron"], {lum: 0.5});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["portal", 96, 128], {height: 0.84})((p) => {
    let i, r;
    for (let $288 = 0, $288e = 10; $288 < $288e; $288 += 1) {
      i = $288;
      r = (44 - (i * 4));
      $K(p.ellipse, p, [48, 64, r, (r * 1.3), "violetglow"], {lum: (0.25 + (i * 0.08)), tex: 0.15});
    }
    $K(p.ellipse, p, [48, 64, 6, 8, "white"], {lum: 1.0});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["throne", 120, 140], {height: 0.84})((p) => {
    let x;
    $K(p.rect, p, [10, 10, 100, 130, "stone"], {lum: 0.35, gradx: -0.3});
    for (const $292 of [10, 100]) {
      x = $292;
      $K(p.rect, p, [x, 0, 10, 140, "stone"], {lum: 0.45, gradx: -0.4});
      p.circle((x + 5), 4, 7, "gold");
    }
    $K(p.rect, p, [26, 80, 68, 16, "black"], {lum: 0.45});
    $K(p.poly, p, [[[30, 30], [90, 30], [94, 80], [26, 80]], "black"], {lum: 0.4});
    $K(p.rect, p, [20, 96, 80, 44, "stone"], {lum: 0.45, gradx: -0.3});
    return null;
  });
  $M._p = _p;
  _p = picture("ornament", 40, 36)((p) => {
    skull(p, 20, 15, 13);
    return null;
  });
  $M._p = _p;
  _p = picture("icon", 64, 64)((p) => {
    $K(p.rect, p, [2, 2, 60, 60, "black"], {lum: 0.4});
    $K(p.ellipse, p, [32, 30, 22, 24, "shadow"], {lum: 0.15});
    skull(p, 32, 26, 16);
    eye(p, 26, 28, 3, "eyegreen");
    eye(p, 38, 28, 3, "eyegreen");
    $K(p.material, p, ["greenflame", ...GREENFLAME], {glow: true});
    p.line(8, 60, 56, 60, "gold", 0.6, 3);
    return null;
  });
  $M._p = _p;
  stone_panel = (w, h, seed, base = "#8e8c88", mortar = "#4a4844", bands = null) => {
    let rng, tex, T, out, y, x;
    rng = random.Random(seed);
    tex = $K(textures.stone_wall, textures, [seed, base, mortar, ($T(bands) ? bands : [18, 22, 24]), 18, 36], {jitter: 0.08, noise: 0.3});
    T = textures.T;
    out = [];
    for (let $301 = 0, $301e = h; $301 < $301e; $301 += 1) {
      y = $301;
      for (let $302 = 0, $302e = w; $302 < $302e; $302 += 1) {
        x = $302;
        out = $iadd(out, $b.bytes($get(tex, ($mul($modn(y, T), T) + $modn(x, T)))));
      }
    }
    return $b.bytes(out);
  };
  $M.stone_panel = stone_panel;
  texture_panel = (w, h, name, shade = 1.0) => {
    let tex, T, out, y, x;
    tex = textures.get(name);
    T = textures.T;
    out = [];
    for (let $303 = 0, $303e = h; $303 < $303e; $303 += 1) {
      y = $303;
      for (let $304 = 0, $304e = w; $304 < $304e; $304 += 1) {
        x = $304;
        out = $iadd(out, $b.bytes(scale($get(tex, ($mul($modn(y, T), T) + $modn(x, T))), shade)));
      }
    }
    return $b.bytes(out);
  };
  $M.texture_panel = texture_panel;
  parchment = (w, h, seed = 5, base = "#e2c894", edge = "#9a6a30") => {
    let rng, n, T, px, y, x, v, d, e, c;
    rng = random.Random(seed);
    n = textures.fbm(rng);
    T = textures.T;
    base = rgb(base);
    edge = rgb(edge);
    px = [];
    for (let $305 = 0, $305e = h; $305 < $305e; $305 += 1) {
      y = $305;
      for (let $306 = 0, $306e = w; $306 < $306e; $306 += 1) {
        x = $306;
        v = $get(n, ($mul($modn(y, T), T) + $modn(x, T)));
        d = Math.min(x, ((w - 1) - x), y, ((h - 1) - y));
        e = Math.max(0.0, (1 - (d / 14.0)));
        c = scale(base, (0.88 + $mul(0.2, v)));
        c = mix(c, edge, ((e * e) * 0.85));
        $n.append(px, c);
      }
    }
    return px;
  };
  $M.parchment = parchment;
  scroll_roll = (w, h, lo = "#6a3e14", hi = "#e8b858") => {
    let px, y, t, x, k, c;
    px = [];
    { const $307 = rgb(lo), $308 = rgb(hi);
      lo = $307;
      hi = $308;
    }
    for (let $309 = 0, $309e = h; $309 < $309e; $309 += 1) {
      y = $309;
      t = (1 - Math.abs(((((y + 0.5) / h) * 2) - 1)));
      for (let $310 = 0, $310e = w; $310 < $310e; $310 += 1) {
        x = $310;
        k = Math.pow(t, 0.7);
        c = mix(lo, hi, (k * 0.85));
        if (((x < 6) || (x >= (w - 6)))) {
          c = scale(c, 0.7);
        }
        $n.append(px, c);
      }
    }
    return px;
  };
  $M.scroll_roll = scroll_roll;
},
carry($req, $M) {
  const $shell = $req("shell");
  let json, os, time, old_saves;
  json = $shell.json;
  $M.json = json;
  os = $shell.os;
  $M.os = os;
  time = $shell.time;
  $M.time = time;
  old_saves = (g, done = "", where = null) => {
    let home_dir, imp, paths, out, path, when, label, f, names, lv, d;
    home_dir = $shell.home_dir;
    imp = $getattr(g.d, "IMPORT", null);
    if (!$T(imp)) {
      return [];
    }
    where = ($T(where) ? where : home_dir());
    paths = $add([os.path.join(where, $fmt1(".%s.json", $get(imp, 0)))], (() => {
      const $r = [];
      let n;
      for (let $2 = 1, $2e = (g.SLOTS + 1); $2 < $2e; $2 += 1) {
        n = $2;
        $r.push(os.path.join(where, $fmt(".%s-%d.json", [$get(imp, 0), n])));
      }
      return $r;
    })());
    out = [];
    for (const $3 of paths) {
      path = $3;
      try {
        f = $shell.open(path);
        d = json.load(f);
        f.close();
        names = (($4) => {
          const $r = [];
          let c;
          for (const $5 of $4) {
            c = $5;
            $r.push($get(c, "name"));
          }
          return $r;
        })($get(d, "party"));
        lv = $b.max((($6) => {
          const $r = [];
          let c;
          for (const $7 of $6) {
            c = $7;
            $r.push($get(c, "level"));
          }
          return $r;
        })($get(d, "party")));
      } catch ($e) {
        if (!$caught($e, ["OSError", "ValueError", "KeyError", "TypeError"])) throw $e;
        continue;
      }
      if (!$T(names)) {
        continue;
      }
      when = d.get("saved_at", 0);
      label = $fmt("%s%s, level %d%s", [$n.join(", ", $slice(names, null, 3)), (($b.len(names) > 3) ? "..." : ""), lv, ($T(d.get("won")) ? done : "")]);
      $n.append(out, [when, label, time.strftime("%d %b %H:%M", time.localtime(when)), d]);
    }
    $n.sort(out, ((t) => -$get(t, 0)), null);
    return (($8) => {
      const $r = [];
      let _, label, when, d;
      for (const $9 of $8) {
        const $10 = $u($9);
        _ = $10[0];
        label = $10[1];
        when = $10[2];
        d = $10[3];
        $r.push([label, when, d]);
      }
      return $r;
    })(out);
  };
  $M.old_saves = old_saves;
},
combat($req, $M) {
  const $shell = $req("shell");
  let Mode, Menu, VX, VY, VW, VH, TX, TY, TW, TH, INK, INK_DIM, INK_HI, INK_TITLE, rgb, font, art, rules, Group, MONSTERS, SPELLS, ITEMS, roll, bonus, xp_for, has_tag, death_text, w, COMBAT_EFFECTS, EFFECT_COLOURS, spell_colour, a_, called, cap, CombatMode;
  Mode = $req("game").Mode;
  Menu = $req("game").Menu;
  VX = $req("game").VX;
  VY = $req("game").VY;
  VW = $req("game").VW;
  VH = $req("game").VH;
  TX = $req("game").TX;
  TY = $req("game").TY;
  TW = $req("game").TW;
  TH = $req("game").TH;
  INK = $req("game").INK;
  INK_DIM = $req("game").INK_DIM;
  INK_HI = $req("game").INK_HI;
  INK_TITLE = $req("game").INK_TITLE;
  $M.Mode = Mode;
  $M.Menu = Menu;
  $M.VX = VX;
  $M.VY = VY;
  $M.VW = VW;
  $M.VH = VH;
  $M.TX = TX;
  $M.TY = TY;
  $M.TW = TW;
  $M.TH = TH;
  $M.INK = INK;
  $M.INK_DIM = INK_DIM;
  $M.INK_HI = INK_HI;
  $M.INK_TITLE = INK_TITLE;
  rgb = $req("gfx").rgb;
  $M.rgb = rgb;
  font = $req("font");
  $M.font = font;
  art = $req("art");
  $M.art = art;
  rules = $req("rules");
  $M.rules = rules;
  Group = $req("rules").Group;
  MONSTERS = $req("rules").MONSTERS;
  SPELLS = $req("rules").SPELLS;
  ITEMS = $req("rules").ITEMS;
  roll = $req("rules").roll;
  bonus = $req("rules").bonus;
  xp_for = $req("rules").xp_for;
  has_tag = $req("rules").has_tag;
  death_text = $req("rules").death_text;
  $M.Group = Group;
  $M.MONSTERS = MONSTERS;
  $M.SPELLS = SPELLS;
  $M.ITEMS = ITEMS;
  $M.roll = roll;
  $M.bonus = bonus;
  $M.xp_for = xp_for;
  $M.has_tag = has_tag;
  $M.death_text = death_text;
  w = $req("words").w;
  $M.w = w;
  COMBAT_EFFECTS = ["damage", "heal", "cure", "ward", "bless", "sleep", "turn", "smite"];
  $M.COMBAT_EFFECTS = COMBAT_EFFECTS;
  EFFECT_COLOURS = $d(["damage", "#ff8030", "smite", "#ffe060", "heal", "#70ff90", "cure", "#a0ffe0", "raise", "#ffffff", "ward", "#90b0ff", "bless", "#ffe070", "sleep", "#b080ff", "turn", "#fff4c0"]);
  $M.EFFECT_COLOURS = EFFECT_COLOURS;
  spell_colour = (sp) => {
    return $or(sp.get("colour"), () => EFFECT_COLOURS.get(sp.get("effect"), "#c0a0ff"));
  };
  $M.spell_colour = spell_colour;
  a_ = (name) => {
    return $add(($in($n.lower($get(name, 0)), "aeiou") ? "an " : "a "), name);
  };
  $M.a_ = a_;
  called = (m) => {
    if ($T(m.get("proper"))) {
      return $get(m, "name");
    }
    return ($T(m.get("unique")) ? ("the " + $get(m, "name")) : a_($get(m, "name")));
  };
  $M.called = called;
  cap = (s) => {
    return $add($n.upper($get(s, 0)), $slice(s, 1));
  };
  $M.cap = cap;
  CombatMode = $class("CombatMode", Mode, {
    place: "Combat!",
    __init__: $f(function (g, groups, on_win = null, can_run = true, fled_back = false) {
      const self = this;
      let dist, kind, n;
      self.groups = [];
      dist = 10;
      for (const $1 of groups) {
        const $2 = $u($1);
        kind = $2[0];
        n = $2[1];
        $n.append(self.groups, Group(kind, n, dist, g.rng));
        if (($b.len(groups) > 1)) {
          dist = Math.min(50, ((dist + $mul(10, g.rng.randint(0, 1))) + 10));
        }
      }
      self.on_win = on_win;
      self.can_run = can_run;
      self.fled_back = fled_back;
      self.ward = 0;
      self.bless = 0;
      self.orders = $d([]);
      self.kills = [];
      self.beats = [];
      self.shown = [];
      self.t = 0.0;
      self.phase = "menu";
      self.after = null;
      self.gone = new $S();
      self.started = false;
      return null;
    }, ["g", "groups", "on_win", "can_run", "fled_back"]),
    live_groups: function () {
      const self = this;
      return (($3) => {
        const $r = [];
        let gi, grp;
        for (const $4 of $3) {
          const $5 = $u($4);
          gi = $5[0];
          grp = $5[1];
          if (!(($T(grp.alive) && !$in(gi, self.gone)))) continue;
          $r.push([gi, grp]);
        }
        return $r;
      })($b.enumerate(self.groups));
    },
    draw_view: function (g, s) {
      const self = this;
      let live, n, gi, grp, y, img, small, x;
      $K(g.draw_scene, g, [s], {dim: 0.38});
      s.set_clip(VX, VY, VW, VH);
      live = self.live_groups();
      { let $7n = 0; for (const $7 of $slice(live, 1, 3)) {
        n = $7n++;
        const $8 = $u($7);
        gi = $8[0];
        grp = $8[1];
        img = art.get($get(grp.m, "art"));
        small = $getattr(grp, "_small", null);
        if ((small == null)) {
          {
            const $9 = img.scaled($mul(img.w, 0.6), $mul($attr(img, "h"), 0.6)).shaded(0.7);
            small = $9;
            grp._small = $9;
          }
        }
        x = (VX + ((n === 0) ? 40 : ((VW - 40) - small.w)));
        s.blit(small, x, ($sub($add(VY, VH), $attr(small, "h")) - 30));
      } }
      if ($T(live)) {
        {
          const $10 = $get(live, 0);
          const $11 = $u($10);
          gi = $11[0];
          grp = $11[1];
        }
        img = art.get($get(grp.m, "art"));
        s.blit(img, ((VX + Math.floor(VW / 2)) - Math.floor(img.w / 2)), ($sub($add(VY, VH), $attr(img, "h")) - 2));
      }
      s.set_clip();
      y = (VY + 24);
      for (const $12 of live) {
        const $13 = $u($12);
        gi = $13[0];
        grp = $13[1];
        $K(s.text, s, [(VX + Math.floor(VW / 2)), y, grp.label(), rgb("#ffe0a0"), rgb("#000000")], {align: "center"});
        y = (y + font.LINE);
      }
      return null;
    },
    groups_text: function () {
      const self = this;
      return $n.join("\n", (($15) => {
        const $r = [];
        let gi, grp;
        for (const $16 of $15) {
          const $17 = $u($16);
          gi = $17[0];
          grp = $17[1];
          $r.push($fmt1("%s", grp.label()));
        }
        return $r;
      })(self.live_groups()));
    },
    draw: function (g, s) {
      const self = this;
      let y, lines, text, n, show, i, line;
      self.draw_view(g, s);
      y = TY;
      $K(s.text, s, [(TX + Math.floor(TW / 2)), y, "Combat", INK_TITLE], {align: "center"});
      y = (y + (font.LINE + 4));
      lines = [];
      for (const $19 of self.shown) {
        text = $19;
        $n.extend(lines, font.wrap(text, TW));
      }
      n = Math.floor($sub($add(TY, TH), y) / font.LINE);
      show = $slice(lines, -n);
      { let $20n = 0; for (const $20 of show) {
        i = $20n++;
        line = $20;
        s.text(TX, y, line, ((i >= ($b.len(show) - 4)) ? INK : INK_DIM));
        y = $iadd(y, font.LINE);
      } }
      if ($in($attr(self, "phase"), ["won", "lost", "fled", "next"])) {
        $K(s.text, s, [(TX + Math.floor(TW / 2)), ($add(TY, TH) - 10), "(press a key)", INK_DIM], {align: "center"});
      }
      return null;
    },
    begin: function (g) {
      const self = this;
      let names;
      names = $n.join(", ", (($22) => {
        const $r = [];
        let grp;
        for (const $23 of $22) {
          grp = $23;
          $r.push(grp.label());
        }
        return $r;
      })(self.groups));
      g.say($fmt1("You face %s!", names), INK_HI);
      self.round_menu(g);
      return null;
    },
    round_menu: function (g) {
      const self = this;
      let opts;
      self.phase = "menu";
      self.orders = $d([]);
      opts = [["Fight", "fight"], ["Run", "run", self.can_run]];
      g.push($K(Menu, null, ["Fight or run?", opts, ((v) => self.chose(g, v))], {text: ("You face:\n" + self.groups_text()), view: $attr(self, "draw_view"), place: self.place}));
      return null;
    },
    chose: function (g, v) {
      const self = this;
      let able, dx, top, chance, beats;
      if ((v === "fight")) {
        self.order(g, 0);
      } else {
        able = g.able();
        dx = ($b.sum((($24) => {
          const $r = [];
          let c;
          for (const $25 of $24) {
            c = $25;
            $r.push(c.dx);
          }
          return $r;
        })(able)) / Math.max(1, $b.len(able)));
        top = $b.max((($26) => {
          const $r = [];
          let gi, grp;
          for (const $27 of $26) {
            const $28 = $u($27);
            gi = $28[0];
            grp = $28[1];
            $r.push($get(grp.m, "level"));
          }
          return $r;
        })(self.live_groups()));
        chance = Math.max(10, Math.min(90, ((55 + ((dx - 10) * 4)) - $mul(top, 4))));
        if ((g.rng.randint(1, 100) <= chance)) {
          self.start_play(g, [["The party flees!", null]], "fled");
        } else {
          beats = [["The party tries to flee, but the way is cut off!", null]];
          beats = $iadd(beats, $K(self.simulate, self, [g], {party_acts: false}));
          self.start_play(g, beats, null);
        }
      }
      return null;
    },
    next_able: function (g, i, step = 1) {
      const self = this;
      while (((0 <= i) && (i < $b.len(g.party)))) {
        if ($T($attr($get(g.party, i), "able"))) {
          return i;
        }
        i = $iadd(i, step);
      }
      return null;
    },
    order: function (g, i) {
      const self = this;
      let c, reach, opts, weapon, spells, usable, back, pick, label;
      i = self.next_able(g, i);
      if ((i == null)) {
        self.start_play(g, self.simulate(g), null);
        return null;
      }
      c = $get(g.party, i);
      reach = self.reach(g, c, i);
      opts = [];
      weapon = $or(c.item("weapon"), () => $d([]));
      if (($T(weapon.get("range")) || (i < 3))) {
        label = "Attack";
        if (($T(weapon.get("ammo")) && !($T(self.has_ammo(g, weapon))))) {
          label = $fmt1("Attack (no %s)", $get(weapon, "ammo"));
          reach = [];
        }
        $n.append(opts, [label, "attack", $T(reach)]);
      }
      $n.append(opts, ["Defend", "defend"]);
      spells = (($30) => {
        const $r = [];
        let sid;
        for (const $31 of $30) {
          sid = $31;
          if (!($in($get($get(SPELLS, sid), "effect"), COMBAT_EFFECTS))) continue;
          $r.push(sid);
        }
        return $r;
      })(c.spells());
      if ($T(spells)) {
        $n.append(opts, [w("cast"), "cast", (($32) => {
          let s;
          for (const $33 of $32) {
            s = $33;
            if ($le($get($get(SPELLS, s), "sp"), c.sp)) return true;
          }
          return false;
        })(spells)]);
      }
      usable = (($34) => {
        const $r = [];
        let j, iid;
        for (const $35 of $34) {
          const $36 = $u($35);
          j = $36[0];
          iid = $36[1];
          if (!($T(self.usable(iid)))) continue;
          $r.push(j);
        }
        return $r;
      })($b.enumerate(c.pack));
      if ($T(usable)) {
        $n.append(opts, ["Use an item", "use"]);
      }
      back = () => {
        let j;
        j = self.next_able(g, (i - 1), -1);
        if ((j == null)) {
          self.round_menu(g);
        } else {
          $n.pop(self.orders, j, null);
          self.order(g, j);
        }
        return null;
      };
      pick = (v) => {
        if ((v === "attack")) {
          if (($b.len(reach) === 1)) {
            $set(self.orders, i, ["attack", $get($get(reach, 0), 0)]);
            self.order(g, (i + 1));
          } else {
            self.choose_group(g, i, reach, ((gi) => [($set(self.orders, i, ["attack", gi]), null), self.order(g, (i + 1))]));
          }
        } else if ((v === "defend")) {
          $set(self.orders, i, ["defend"]);
          self.order(g, (i + 1));
        } else if ((v === "cast")) {
          self.choose_spell(g, i, spells);
        } else if ((v === "use")) {
          self.choose_item(g, i, usable);
        }
        return null;
      };
      g.push($K(Menu, null, [$fmt1("%s's turn", c.name), opts, pick], {text: self.groups_text(), on_cancel: back, view: $attr(self, "draw_view"), place: self.place, roster_sel: i}));
      return null;
    },
    reach: function (g, c, i) {
      const self = this;
      let weapon, rng_;
      weapon = $or(c.item("weapon"), () => $d([]));
      rng_ = weapon.get("range", 0);
      return (($37) => {
        const $r = [];
        let gi, grp;
        for (const $38 of $37) {
          const $39 = $u($38);
          gi = $39[0];
          grp = $39[1];
          if (!($le(grp.dist, $max2(rng_, ((i < 3) ? 10 : 0))))) continue;
          $r.push([gi, grp]);
        }
        return $r;
      })(self.live_groups());
    },
    has_ammo: function (g, weapon) {
      const self = this;
      return (g.st.supplies.get($get(weapon, "ammo"), 0) > 0);
    },
    usable: function (iid) {
      const self = this;
      let it;
      it = ITEMS.get(iid, $d([]));
      if ($in(it.get("use"), ["heal", "cure"])) {
        return true;
      }
      if ((it.get("use") === "spell")) {
        return $in($get($get(SPELLS, $get(it, "spell")), "effect"), COMBAT_EFFECTS);
      }
      return false;
    },
    choose_group: function (g, i, groups, then, title = "Which foes?") {
      const self = this;
      g.push($K(Menu, null, [title, (($40) => {
        const $r = [];
        let gi, grp;
        for (const $41 of $40) {
          const $42 = $u($41);
          gi = $42[0];
          grp = $42[1];
          $r.push([grp.label(), gi]);
        }
        return $r;
      })(groups), then], {on_cancel: (() => self.order(g, i)), view: $attr(self, "draw_view"), place: self.place, roster_sel: i}));
      return null;
    },
    choose_ally: function (g, i, then, title = "On whom?") {
      const self = this;
      g.push($K(Menu, null, [title, (($43) => {
        const $r = [];
        let j, c;
        for (const $44 of $43) {
          const $45 = $u($44);
          j = $45[0];
          c = $45[1];
          $r.push([c.name, j, c.alive]);
        }
        return $r;
      })($b.enumerate(g.party)), then], {on_cancel: (() => self.order(g, i)), view: $attr(self, "draw_view"), place: self.place, roster_sel: i}));
      return null;
    },
    choose_spell: function (g, i, spells) {
      const self = this;
      let c, opts, pick;
      c = $get(g.party, i);
      opts = (($46) => {
        const $r = [];
        let s;
        for (const $47 of $46) {
          s = $47;
          $r.push([$fmt("%s\t%d %s", [$get($get(SPELLS, s), "name"), $get($get(SPELLS, s), "sp"), w("sp")]), s, $le($get($get(SPELLS, s), "sp"), c.sp)]);
        }
        return $r;
      })(spells);
      pick = (sid) => {
        self.target_for(g, i, $get($get(SPELLS, sid), "target"), ((t) => [($set(self.orders, i, ["cast", sid, t]), null), self.order(g, (i + 1))]));
        return null;
      };
      g.push($K(Menu, null, [$fmt("%s %s", [c.name, w("casts")]), opts, pick], {text: $fmt("%d of %d %s.", [c.sp, c.maxsp, w("points")]), on_cancel: (() => self.order(g, i)), view: $attr(self, "draw_view"), place: self.place, roster_sel: i}));
      return null;
    },
    target_for: function (g, i, target, then) {
      const self = this;
      let live;
      live = self.live_groups();
      if ((target === "foe" || target === "group")) {
        if (($b.len(live) === 1)) {
          then($get($get(live, 0), 0));
        } else {
          self.choose_group(g, i, live, then);
        }
      } else if ((target === "ally")) {
        self.choose_ally(g, i, then);
      } else {
        then(null);
      }
      return null;
    },
    choose_item: function (g, i, usable) {
      const self = this;
      let c, pick;
      c = $get(g.party, i);
      pick = (j) => {
        let it;
        it = $get(ITEMS, $get(c.pack, j));
        if ((it.get("use") === "spell")) {
          self.target_for(g, i, $get($get(SPELLS, $get(it, "spell")), "target"), ((t) => [($set(self.orders, i, ["use", $get(c.pack, j), t]), null), self.order(g, (i + 1))]));
        } else {
          $set(self.orders, i, ["use", $get(c.pack, j), i]);
          self.order(g, (i + 1));
        }
        return null;
      };
      g.push($K(Menu, null, [$fmt1("%s uses", c.name), (($48) => {
        const $r = [];
        let j;
        for (const $49 of $48) {
          j = $49;
          $r.push([$get($get(ITEMS, $get(c.pack, j)), "name"), j]);
        }
        return $r;
      })(usable), pick], {on_cancel: (() => self.order(g, i)), view: $attr(self, "draw_view"), place: self.place, roster_sel: i}));
      return null;
    },
    snap: function (g, i) {
      const self = this;
      let c;
      c = $get(g.party, i);
      return ["snap", i, c.hp, c.status, c.sp];
    },
    simulate: $f(function (g, party_acts = true) {
      const self = this;
      let rng, beats, acts, gi, grp, defending, _, who, a, b, i, c, f;
      rng = g.rng;
      beats = [];
      acts = [];
      self.pre_round = (($50) => {
        const $r = new $D();
        let i, c;
        for (const $51 of $50) {
          const $52 = $u($51);
          i = $52[0];
          c = $52[1];
          $r.set(i, [c.hp, c.status, c.sp]);
        }
        return $r;
      })($b.enumerate(g.party));
      if ($T(party_acts)) {
        { let $53n = 0; for (const $53 of g.party) {
          i = $53n++;
          c = $53;
          if (($T($attr(c, "able")) && $in(i, self.orders))) {
            $n.append(acts, [($add(c.dx, rng.randint(1, 10)) + Math.floor(c.level / 2)), 0, i, null]);
          }
        } }
      }
      { let $54n = 0; for (const $54 of self.groups) {
        gi = $54n++;
        grp = $54;
        for (const $55 of grp.alive) {
          f = $55;
          for (let $56 = 0, $56e = grp.m.get("acts", 1); $56 < $56e; $56 += 1) {
            _ = $56;
            $n.append(acts, [($add($get(grp.m, "level"), rng.randint(1, 10)) + 2), 1, gi, f]);
          }
        }
      } }
      $n.sort(acts, ((a) => -$get(a, 0)), null);
      defending = (($57) => {
        const $r = new $S();
        let i, o;
        for (const $58 of $57) {
          const $59 = $u($58);
          i = $59[0];
          o = $59[1];
          if (!(($get(o, 0) === "defend"))) continue;
          $r.add(i);
        }
        return $r;
      })(self.orders.items());
      for (const $60 of acts) {
        const $61 = $u($60);
        _ = $61[0];
        who = $61[1];
        a = $61[2];
        b = $61[3];
        if ((who === 0)) {
          self.pc_act(g, a, beats, defending);
        } else {
          self.foe_act(g, a, b, beats, defending);
        }
        if (!((($62) => {
          let grp;
          for (const $63 of $62) {
            grp = $63;
            if ($T(grp.alive)) return true;
          }
          return false;
        })(self.groups))) {
          break;
        }
        if (!((($64) => {
          let c;
          for (const $65 of $64) {
            c = $65;
            if ($T($attr(c, "able"))) return true;
          }
          return false;
        })(g.party))) {
          break;
        }
      }
      for (const $66 of self.groups) {
        grp = $66;
        if ($T(grp.alive)) {
          for (const $67 of grp.alive) {
            f = $67;
            if ($T(f.asleep)) {
              f.asleep = (f.asleep - 1);
            }
          }
          if (((grp.dist > 10) && !($T(grp.m.get("range"))))) {
            grp.dist = (grp.dist - 10);
          }
        }
      }
      return beats;
    }, ["g", "party_acts"]),
    pc_act: function (g, i, beats, defending) {
      const self = this;
      let c, rng, o, weapon, ranged, reach, grp, gi, verb, n, targets, f, r, th, sp, dmg, text, iid, it;
      c = $get(g.party, i);
      rng = g.rng;
      if (!($T($attr(c, "able")))) {
        return null;
      }
      o = $get(self.orders, i);
      if (($get(o, 0) === "defend")) {
        $n.append(beats, [$fmt1("%s stands on guard.", c.name), null]);
      } else if (($get(o, 0) === "attack")) {
        weapon = $or(c.item("weapon"), () => $d([]));
        ranged = $T(weapon.get("range"));
        reach = $dict(self.reach(g, c, i));
        grp = ($in($get(o, 1), reach) ? $get(self.groups, $get(o, 1)) : null);
        if (((grp == null) || !$T(grp.alive))) {
          grp = $shell.next(reach.values(), null);
        }
        if ((grp == null)) {
          $n.append(beats, [$fmt1("%s has no foe within reach.", c.name), null]);
          return null;
        }
        gi = $n.index(self.groups, grp);
        verb = weapon.get("verb", "hits");
        if ($T(weapon.get("area"))) {
          self.area_attack(g, c, weapon, grp, gi, beats);
          return null;
        }
        for (let $68 = 0, $68e = c.attacks(); $68 < $68e; $68 += 1) {
          n = $68;
          targets = grp.alive;
          if (!$T(targets)) {
            break;
          }
          if ($T(weapon.get("ammo"))) {
            if (!($T(self.has_ammo(g, weapon)))) {
              $n.append(beats, [w("no_ammo", c.name, $get(weapon, "ammo")), null]);
              break;
            }
            { const $69 = g.st.supplies, $70 = $get(weapon, "ammo"); $set($69, $70, ($get($69, $70) - 1)); }
          }
          f = rng.choice(targets);
          r = rng.randint(1, 20);
          th = ($add(c.to_hit(), self.bless) + ($T(f.asleep) ? 4 : 0));
          if ($T(ranged)) {
            th = (th + $sub(bonus(c.dx), bonus(c.st)));
          }
          if (((r === 20) || ((r !== 1) && (((r + th) + $get(grp.m, "ac")) >= 20)))) {
            dmg = $max2(1, $add(roll(c.damage_dice(), rng), ($T(ranged) ? 0 : c.damage_bonus())));
            if ((r === 20)) {
              dmg = $mul(dmg, 2);
            }
            f.hp = $sub(f.hp, dmg);
            f.asleep = 0;
            text = $fmt("%s %s %s for %d damage%s", [c.name, verb, called(grp.m), dmg, ((r === 20) ? ", a critical hit!" : ".")]);
            $n.append(beats, [text, ["foe", gi]]);
            if ((f.hp <= 0)) {
              self.kill(grp, gi, f, beats);
            }
          } else {
            $n.append(beats, [w(($T(ranged) ? "shot_miss" : "melee_miss"), c.name, called(grp.m)), ["miss"]]);
          }
        }
      } else if (($get(o, 0) === "cast")) {
        sp = $get(SPELLS, $get(o, 1));
        if ($lt(c.sp, $get(sp, "sp"))) {
          $n.append(beats, [w("too_few", c.name), null]);
          return null;
        }
        c.sp = $sub(c.sp, $get(sp, "sp"));
        $n.append(beats, [$fmt("%s %s %s!", [c.name, w("casts"), $get(sp, "name")]), ["spell", spell_colour(sp)]]);
        $n.append(beats, ["", self.snap(g, i)]);
        if ($T(g.antimagic())) {
          $n.append(beats, [w("fizzle_fight"), null]);
          return null;
        }
        self.apply_spell(g, c, sp, $get(o, 2), beats, c.level);
      } else if (($get(o, 0) === "use")) {
        iid = $get(o, 1);
        if (!$in(iid, c.pack)) {
          $n.append(beats, [$fmt1("%s can't find it.", c.name), null]);
          return null;
        }
        $n.remove(c.pack, iid);
        it = $get(ITEMS, iid);
        if ((it.get("use") === "heal")) {
          n = roll(it.get("amount", "2d8"), rng);
          c.hp = $min2(c.maxhp, $add(c.hp, n));
          $n.append(beats, [$fmt("%s %s the %s and is healed.", [c.name, it.get("verb", "uses"), $get(it, "name")]), self.snap(g, i)]);
        } else if ((it.get("use") === "cure")) {
          if ((c.status === "poisoned")) {
            c.status = "ok";
          }
          $n.append(beats, [$fmt("%s %s the %s.", [c.name, it.get("verb", "uses"), $get(it, "name")]), self.snap(g, i)]);
        } else if ((it.get("use") === "spell")) {
          sp = $get(SPELLS, $get(it, "spell"));
          $n.append(beats, [$fmt("%s %s the %s!", [c.name, it.get("verb", "uses"), $get(it, "name")]), ["spell", spell_colour(sp)]]);
          self.apply_spell(g, c, sp, $get(o, 2), beats, 5);
        }
      }
      return null;
    },
    area_attack: function (g, c, weapon, grp, gi, beats) {
      const self = this;
      let rng, f, r, th, dmg;
      rng = g.rng;
      if ($T(weapon.get("ammo"))) {
        if (!($T(self.has_ammo(g, weapon)))) {
          $n.append(beats, [w("no_ammo", c.name, $get(weapon, "ammo")), null]);
          return null;
        }
        { const $71 = g.st.supplies, $72 = $get(weapon, "ammo"); $set($71, $72, ($get($71, $72) - 1)); }
      }
      $n.append(beats, [$fmt("%s %s the %s!", [c.name, weapon.get("verb", "hits"), $get(grp.m, "plural")]), ["spell", weapon.get("colour", "#ff7020"), "trap"]]);
      for (const $73 of $b.list(grp.alive)) {
        f = $73;
        r = rng.randint(1, 20);
        th = $sub($add($add(c.to_hit(), self.bless), bonus(c.dx)), bonus(c.st));
        if (((r === 20) || ((r !== 1) && ($add($add(r, th), $get(grp.m, "ac")) >= 20)))) {
          dmg = $max2(1, roll(c.damage_dice(), rng));
          f.hp = $sub(f.hp, dmg);
          f.asleep = 0;
          $n.append(beats, [$fmt("%s takes %d damage.", [cap(called(grp.m)), dmg]), ["foe", gi]]);
          if ((f.hp <= 0)) {
            self.kill(grp, gi, f, beats);
          }
        } else {
          $n.append(beats, [$fmt1("%s is missed.", cap(called(grp.m))), ["miss"]]);
        }
      }
      return null;
    },
    kill: function (grp, gi, f, beats) {
      const self = this;
      $n.append(self.kills, grp.kind);
      $n.append(beats, [death_text(grp.m), null]);
      if (!$T(grp.alive)) {
        $n.append(beats, ["", ["gone", gi]]);
      }
      return null;
    },
    apply_spell: function (g, c, sp, tgt, beats, level) {
      const self = this;
      let rng, e, gi, grp, groups, name, targets, f, whom, j, live, n, edge, chance, dmg, t;
      rng = g.rng;
      e = $get(sp, "effect");
      if ((e === "damage" || e === "smite" || e === "sleep" || e === "turn")) {
        if (($get(sp, "target") === "foes")) {
          groups = (($74) => {
            const $r = [];
            let gi, grp;
            for (const $75 of $74) {
              const $76 = $u($75);
              gi = $76[0];
              grp = $76[1];
              if (!(($T(grp.alive) && (grp.dist <= 30)))) continue;
              $r.push([gi, grp]);
            }
            return $r;
          })($b.enumerate(self.groups));
        } else {
          grp = ((tgt != null) ? $get(self.groups, tgt) : null);
          if (((grp == null) || !$T(grp.alive))) {
            live = self.live_groups();
            if (!$T(live)) {
              return null;
            }
            {
              const $77 = $get(live, 0);
              const $78 = $u($77);
              tgt = $78[0];
              grp = $78[1];
            }
          }
          groups = [[tgt, grp]];
        }
        for (const $79 of groups) {
          const $80 = $u($79);
          gi = $80[0];
          grp = $80[1];
          name = $get(grp.m, "name");
          if ((e === "sleep")) {
            n = 0;
            for (const $81 of grp.alive) {
              f = $81;
              if ((!($T(grp.m.get("unique"))) && !((($82) => {
                let t;
                for (const $83 of $82) {
                  t = $83;
                  if ($T(has_tag(grp.m, t))) return true;
                }
                return false;
              })(sp.get("immune", []))) && ($get(grp.m, "level") <= (level + 2)) && (rng.random() < 0.75))) {
                f.asleep = rng.randint(2, 4);
                n = (n + 1);
              }
            }
            $n.append(beats, [($T(n) ? $fmt("%d of the %s fall asleep.", [n, $get(grp.m, "plural")]) : $fmt1("The %s shrug it off.", $get(grp.m, "plural"))), null]);
            continue;
          }
          if ((e === "turn")) {
            if (!($T(has_tag(grp.m, sp.get("tag", "undead"))))) {
              $n.append(beats, [w("turn_wrong", $get(grp.m, "plural")), null]);
              continue;
            }
            n = 0;
            edge = $sub(level, $get(grp.m, "level"));
            chance = (($T(grp.m.get("unique")) || (edge < 1)) ? 0 : Math.min(0.9, (0.4 + $mul(0.1, edge))));
            for (const $84 of grp.alive) {
              f = $84;
              if ((rng.random() < chance)) {
                f.hp = 0;
                $n.append(self.kills, grp.kind);
                n = (n + 1);
              }
            }
            if ($T(n)) {
              $n.append(beats, [w("turned", n, ((n === 1) ? $get(grp.m, "name") : $get(grp.m, "plural"))), ["foe", gi]]);
              if (!$T(grp.alive)) {
                $n.append(beats, ["", ["gone", gi]]);
              }
            } else {
              $n.append(beats, [w("turn_fail", $get(grp.m, "plural")), null]);
            }
            continue;
          }
          targets = ($in($get(sp, "target"), ["group", "foes"]) ? grp.alive : [rng.choice(grp.alive)]);
          for (const $85 of targets) {
            f = $85;
            dmg = $add(roll($get(sp, "dice"), rng), $mul(level, sp.get("per", 0)));
            if (($T(sp.get("bane")) && $T(has_tag(grp.m, $get(sp, "bane"))))) {
              dmg = $mul(dmg, 2);
            }
            f.hp = $sub(f.hp, dmg);
            f.asleep = 0;
            $n.append(beats, [$fmt("%s takes %d damage.", [("The " + name), dmg]), ["foe", gi]]);
            if ((f.hp <= 0)) {
              self.kill(grp, gi, f, beats);
            }
          }
        }
      } else if ((e === "heal")) {
        whom = ((tgt != null) ? [tgt] : $b.range($b.len(g.party)));
        for (const $86 of whom) {
          j = $86;
          t = $get(g.party, j);
          if ($T(t.alive)) {
            n = $add(roll($get(sp, "dice"), rng), $mul(level, sp.get("per", 0)));
            t.hp = $min2(t.maxhp, $add(t.hp, n));
            $n.append(beats, [$fmt1("%s is healed.", t.name), self.snap(g, j)]);
          }
        }
      } else if ((e === "cure")) {
        t = $get(g.party, tgt);
        if ($in(t.status, ["poisoned", "paralyzed", "asleep"])) {
          t.status = "ok";
        }
        $n.append(beats, [w("is_cured", t.name), self.snap(g, tgt)]);
      } else if ((e === "ward")) {
        self.ward = $max2(self.ward, sp.get("amount", 2));
        $n.append(beats, ["A shimmering ward surrounds the party.", null]);
      } else if ((e === "bless")) {
        self.bless = $max2(self.bless, sp.get("amount", 2));
        $n.append(beats, ["The party feels blessed.", null]);
      }
      return null;
    },
    hurt: function (g, i, dmg, beats, text) {
      const self = this;
      let c;
      c = $get(g.party, i);
      if ($T(c.take(dmg))) {
        $n.append(beats, [text, ["hurt", i, 0, "dead", c.sp]]);
        $n.append(beats, [$fmt1("%s falls!", c.name), ["sound", "die"]]);
        return true;
      }
      $n.append(beats, [text, ["hurt", i, c.hp, c.status, c.sp]]);
      return false;
    },
    foe_act: function (g, gi, f, beats, defending) {
      const self = this;
      let grp, m, rng, living, name, spc, front, targets, shooting, h, parts, i, c, ac, r, sp, dmg, verb, died, loss;
      grp = $get(self.groups, gi);
      m = grp.m;
      rng = g.rng;
      if (((f.hp <= 0) || $T(f.asleep))) {
        return null;
      }
      living = (($87) => {
        const $r = [];
        let i, c;
        for (const $88 of $87) {
          const $89 = $u($88);
          i = $89[0];
          c = $89[1];
          if (!$T(c.alive)) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(g.party));
      if (!$T(living)) {
        return null;
      }
      name = $get(m, "name");
      for (const $90 of m.get("special", [])) {
        spc = $90;
        parts = $n.split(spc, ":");
        if ((($get(parts, 0) === "breath") && (rng.randint(1, 100) <= $b.int($get(parts, 2))))) {
          $n.append(beats, [$fmt("The %s %s", [name, m.get("breath_msg", w("breath"))]), ["spell", m.get("breath_colour", "#ff6020"), "trap"]]);
          for (const $91 of living) {
            i = $91;
            c = $get(g.party, i);
            dmg = roll($get(parts, 1), rng);
            if ($T(rules.save(c, "breath", rng))) {
              dmg = Math.floor(dmg / 2);
            }
            self.hurt(g, i, dmg, beats, $mod(m.get("breath_hurt", w("burned")), [c.name, dmg]));
          }
          return null;
        }
        if ((($get(parts, 0) === "cast") && (rng.randint(1, 100) <= $b.int($get(parts, 2))))) {
          sp = $get(SPELLS, $get(parts, 1));
          i = rng.choice(living);
          c = $get(g.party, i);
          dmg = $add(roll(sp.get("dice", "2d6"), rng), $get(m, "level"));
          $n.append(beats, [$fmt("The %s %s %s!", [name, w("casts"), $get(sp, "name")]), ["spell", spell_colour(sp)]]);
          self.hurt(g, i, dmg, beats, $fmt("%s takes %d damage.", [c.name, dmg]));
          return null;
        }
      }
      if (((grp.dist > 10) && !($T(m.get("range"))))) {
        return null;
      }
      front = (($92) => {
        const $r = [];
        let i;
        for (const $93 of $92) {
          i = $93;
          if (!((i < 3))) continue;
          $r.push(i);
        }
        return $r;
      })(living);
      targets = ($T(front) ? front : living);
      shooting = ($T(m.get("range")) && (grp.dist > 10));
      if ($T(shooting)) {
        targets = living;
      }
      for (let $94 = 0, $94e = m.get("hits", 1); $94 < $94e; $94 += 1) {
        h = $94;
        targets = (($95) => {
          const $r = [];
          let i;
          for (const $96 of $95) {
            i = $96;
            if (!($T($get(g.party, i).alive))) continue;
            $r.push(i);
          }
          return $r;
        })(targets);
        if (!$T(targets)) {
          return null;
        }
        i = rng.choice(targets);
        c = $get(g.party, i);
        ac = c.ac((self.ward + ($in(i, defending) ? 2 : 0)));
        r = rng.randint(1, 20);
        if (((r === 20) || ((r !== 1) && ($add($add(r, m.get("atk", ($get(m, "level") + 1))), ac) >= 20)))) {
          dmg = $max2(1, roll($get(m, "dmg"), rng));
          verb = ($T(shooting) ? m.get("shoots", w("shoots")) : "hits");
          died = self.hurt(g, i, dmg, beats, $fmt("%s %s %s for %d damage.", [cap(called(m)), verb, c.name, dmg]));
          if ($T(died)) {
            continue;
          }
          for (const $97 of m.get("special", [])) {
            spc = $97;
            parts = $n.split(spc, ":");
            if (($in($get(parts, 0), ["poison", "paralyze", "drain"]) && (rng.randint(1, 100) <= $b.int($get(parts, 1))))) {
              if ((($get(parts, 0) === "poison") && (c.status === "ok") && !($T(rules.save(c, "poison", rng))))) {
                c.status = "poisoned";
                $n.append(beats, [w("is_poisoned", c.name), self.snap(g, i)]);
              } else if ((($get(parts, 0) === "paralyze") && $in(c.status, ["ok", "poisoned"]))) {
                if (!($T(rules.save(c, "paralyze", rng)))) {
                  c.status = "paralyzed";
                  $n.append(beats, [w("is_paralyzed", c.name), self.snap(g, i)]);
                }
              } else if ((($get(parts, 0) === "drain") && (c.level > 1))) {
                c.level = (c.level - 1);
                loss = Math.max(1, Math.floor(c.maxhp / (c.level + 1)));
                c.maxhp = Math.max(1, (c.maxhp - loss));
                c.hp = $min2(c.hp, c.maxhp);
                c.xp = xp_for(c.level);
                c.maxsp = c.sp_for_level(c.level);
                c.sp = $min2(c.sp, c.maxsp);
                $n.append(beats, [w("drained", c.name), self.snap(g, i)]);
              }
            }
          }
        } else {
          verb = ($T(shooting) ? m.get("shoots", w("shoots")) : "attacks");
          $n.append(beats, [$fmt("%s %s %s but misses.", [cap(called(m)), verb, c.name]), ["miss"]]);
        }
      }
      return null;
    },
    start_play: function (g, beats, outcome) {
      const self = this;
      let pre;
      self.phase = "play";
      self.beats = $b.list(beats);
      self.t = 0.0;
      self.outcome = outcome;
      pre = $or($getattr(self, "pre_round", null), () => $d([]));
      g.roster_override = (($98) => {
        const $r = new $D();
        let i, c;
        for (const $99 of $98) {
          const $100 = $u($99);
          i = $100[0];
          c = $100[1];
          $r.set(i, pre.get(i, [c.hp, c.status, c.sp]));
        }
        return $r;
      })($b.enumerate(g.party));
      self.pre_round = null;
      self.next_beat(g);
      return null;
    },
    next_beat: function (g) {
      const self = this;
      let text, fx, kind;
      while ($T(self.beats)) {
        {
          const $101 = $n.pop(self.beats, 0);
          const $102 = $u($101);
          text = $102[0];
          fx = $102[1];
        }
        if ($T(fx)) {
          kind = $get(fx, 0);
          if ((kind === "foe")) {
            if ((g.view_flash <= 0)) {
              g.flash(null, 0.12);
            }
            g.sound.play("hit");
          } else if ((kind === "miss")) {
            g.sound.play("miss");
          } else if ((kind === "hurt")) {
            $set(g.roster_override, $get(fx, 1), $slice(fx, 2));
            g.hurt_flash($get(fx, 1));
            g.sound.play("hurt");
          } else if ((kind === "snap")) {
            $set(g.roster_override, $get(fx, 1), $slice(fx, 2));
          } else if ((kind === "gone")) {
            self.gone.add($get(fx, 1));
          } else if ((kind === "sound")) {
            g.sound.play($get(fx, 1));
          } else if ((kind === "spell")) {
            g.flash($get(fx, 1), 0.35);
            g.sound.play((($b.len(fx) > 2) ? $get(fx, 2) : "spell"));
          }
        }
        if ($T(text)) {
          $n.append(self.shown, text);
          g.dirty = true;
          return null;
        }
      }
      self.end_round(g);
      return null;
    },
    update: $f(function (g, dt) {
      const self = this;
      if (($attr(self, "phase") !== "play")) {
        return null;
      }
      self.t = $iadd(self.t, dt);
      if ($ge(self.t, $mul(0.75, g.speed))) {
        self.t = 0.0;
        self.next_beat(g);
      }
      return null;
    }, ["g", "dt"]),
    end_round: function (g) {
      const self = this;
      g.roster_override = null;
      if (($attr(self, "outcome") === "fled")) {
        self.phase = "fled";
        return null;
      }
      if (!((($103) => {
        let grp;
        for (const $104 of $103) {
          grp = $104;
          if ($T(grp.alive)) return true;
        }
        return false;
      })(self.groups))) {
        self.win(g);
        return null;
      }
      if (!((($105) => {
        let c;
        for (const $106 of $105) {
          c = $106;
          if ($T($attr(c, "able"))) return true;
        }
        return false;
      })(g.party))) {
        $n.append(self.shown, "Your party has been defeated...");
        self.phase = "lost";
        g.sound.play("die");
        return null;
      }
      self.phase = "next";
      $n.append(self.shown, "");
      return null;
    },
    win: function (g) {
      const self = this;
      let rng, xp, gold, alive, share, before, c, iid, who;
      rng = g.rng;
      xp = $b.sum((($107) => {
        const $r = [];
        let k;
        for (const $108 of $107) {
          k = $108;
          $r.push($get($get(MONSTERS, k), "xp"));
        }
        return $r;
      })(self.kills));
      gold = $b.sum((($109) => {
        const $r = [];
        let k;
        for (const $110 of $109) {
          k = $110;
          $r.push(roll($get(MONSTERS, k).get("gold", "0"), rng));
        }
        return $r;
      })(self.kills));
      alive = (($111) => {
        const $r = [];
        let c;
        for (const $112 of $111) {
          c = $112;
          if (!$T(c.alive)) continue;
          $r.push(c);
        }
        return $r;
      })(g.party);
      xp = (xp + $b.int($mul(gold, rules.GOLD_XP)));
      share = Math.floor(xp / Math.max(1, $b.len(alive)));
      $n.append(self.shown, "Victory! The foes are vanquished.");
      before = (($113) => {
        const $r = new $D();
        let c;
        for (const $114 of $113) {
          c = $114;
          $r.set($b.id(c), c.can_level());
        }
        return $r;
      })(alive);
      for (const $115 of alive) {
        c = $115;
        c.xp = (c.xp + share);
        if ((c.status === "asleep")) {
          c.status = "ok";
        }
      }
      $n.append(self.shown, $fmt1("Each survivor earns %d experience.", share));
      if ($T(gold)) {
        g.st.gold = $iadd(g.st.gold, gold);
        $n.append(self.shown, w("found_money", gold));
      }
      if (($T(rules.LOOT) && (rng.random() < (0.12 + (0.02 * $b.len(self.kills)))))) {
        iid = rng.choice(rules.LOOT);
        who = g.give_party(iid);
        if ($T(who)) {
          $n.append(self.shown, $fmt("%s finds %s.", [who.name, a_($get($get(ITEMS, iid), "name"))]));
        }
      }
      for (const $116 of alive) {
        c = $116;
        if (($T(c.can_level()) && !($T($get(before, $b.id(c)))))) {
          $n.append(self.shown, w("can_train", c.name));
        }
      }
      g.say($fmt("Victory: %d experience each, %d %s.", [share, gold, w("money")]));
      g.sound.play("coin");
      self.phase = "won";
      return null;
    },
    key: function (g, k) {
      const self = this;
      if (($attr(self, "phase") === "play")) {
        self.t = 0.0;
        self.next_beat(g);
      } else if (($attr(self, "phase") === "next")) {
        self.round_menu(g);
      } else if (($attr(self, "phase") === "won")) {
        $n.pop(g, self);
        if ($T(self.on_win)) {
          self.on_win();
        }
      } else if (($attr(self, "phase") === "fled")) {
        $n.pop(g, self);
        g.say("You escape.");
        if (($T(self.fled_back) && $T(g.st.prev))) {
          {
            const $117 = g.st.prev;
            const $118 = $u($117);
            g.st.x = $118[0];
            g.st.y = $118[1];
          }
          g.mark_seen();
        }
      } else if (($attr(self, "phase") === "lost")) {
        $n.pop(g, self);
        g.check_wipe();
      }
      return null;
    },
    click: function (g, x, y) {
      const self = this;
      self.key(g, "enter");
      return null;
    },
  });
  CombatMode.$made.$class = CombatMode;
  CombatMode.$called = "CombatMode";
  $M.CombatMode = CombatMode;
},
doll($req, $M) {
  const $shell = $req("shell");
  let Image, rgb, DW, DH, LEG0, KNEE, LEG1, OUTLINE, DIRS, BUILDS, HAIRDOS, shade, blend, ellipse, box, flare, legs, feet, mirror, Figure, _hair_back, figure_layers, PLAIN, compose, scale2x, scale3x, SCALES, image;
  Image = $req("gfx").Image;
  rgb = $req("gfx").rgb;
  $M.Image = Image;
  $M.rgb = rgb;
  { const $1 = 40, $2 = 72;
    DW = $1;
    DH = $2;
  }
  $M.DW = DW;
  $M.DH = DH;
  { const $3 = 45, $4 = 56, $5 = 67;
    LEG0 = $3;
    KNEE = $4;
    LEG1 = $5;
  }
  $M.LEG0 = LEG0;
  $M.KNEE = KNEE;
  $M.LEG1 = LEG1;
  OUTLINE = "#2a1e2e";
  $M.OUTLINE = OUTLINE;
  DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  $M.DIRS = DIRS;
  BUILDS = $d(["petite", [5, 7, 6, 5, 5, 6], "athletic", [6, 8, 7, 6, 6, 7], "curvy", [6, 8, 8, 5, 7, 8], "statuesque", [6, 8, 7, 5, 6, 7], "mighty", [7, 9, 8, 7, 7, 7], "man", [7, 8, 8, 7, 7, 7], "bigman", [7, 9, 9, 9, 8, 8]]);
  $M.BUILDS = BUILDS;
  HAIRDOS = ["long", "bob", "ponytail", "pixie", "curls", "bun", "braids", "big"];
  $M.HAIRDOS = HAIRDOS;
  shade = (c, f) => {
    let r, g, b;
    {
      const $8 = (($6) => {
      const $r = [];
      let i;
      for (const $7 of $6) {
        i = $7;
        $r.push($b.int($slice(c, i, (i + 2)), 16));
      }
      return $r;
    })([1, 3, 5]);
      const $9 = $u($8);
      r = $9[0];
      g = $9[1];
      b = $9[2];
    }
    return $fmt1("#%02x%02x%02x", $b.tuple((($10) => {
      const $r = [];
      let v;
      for (const $11 of $10) {
        v = $11;
        $r.push(Math.max(0, Math.min(255, $b.int($mul(v, f)))));
      }
      return $r;
    })([r, g, b])));
  };
  $M.shade = shade;
  blend = (a, b, t) => {
    let ca, cb;
    ca = (($12) => {
      const $r = [];
      let i;
      for (const $13 of $12) {
        i = $13;
        $r.push($b.int($slice(a, i, (i + 2)), 16));
      }
      return $r;
    })([1, 3, 5]);
    cb = (($14) => {
      const $r = [];
      let i;
      for (const $15 of $14) {
        i = $15;
        $r.push($b.int($slice(b, i, (i + 2)), 16));
      }
      return $r;
    })([1, 3, 5]);
    return $fmt1("#%02x%02x%02x", $b.tuple((($16) => {
      const $r = [];
      let x, y;
      for (const $17 of $16) {
        const $18 = $u($17);
        x = $18[0];
        y = $18[1];
        $r.push($b.round($add(x, $mul($sub(y, x), t))));
      }
      return $r;
    })($b.zip(ca, cb))));
  };
  $M.blend = blend;
  ellipse = $f((cx, cy, rx, ry) => {
    return (() => {
      const $r = new $S();
      let y, x;
      for (let $20 = ($b.int($sub(cy, ry)) - 1), $20e = ($b.int($add(cy, ry)) + 2); $20 < $20e; $20 += 1) {
        y = $20;
        for (let $21 = ($b.int($sub(cx, rx)) - 1), $21e = ($b.int($add(cx, rx)) + 2); $21 < $21e; $21 += 1) {
          x = $21;
          if (!(((Math.pow((((x + 0.5) - cx) / rx), 2) + Math.pow((((y + 0.5) - cy) / ry), 2)) <= 1))) continue;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
  }, ["cx", "cy", "rx", "ry"]);
  $M.ellipse = ellipse;
  box = (x0, y0, x1, y1) => {
    return (() => {
      const $r = new $S();
      let y, x;
      for (let $23 = y0, $23e = (y1 + 1); $23 < $23e; $23 += 1) {
        y = $23;
        for (let $24 = x0, $24e = (x1 + 1); $24 < $24e; $24 += 1) {
          x = $24;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
  };
  $M.box = box;
  flare = (y0, y1, w0, w1, cx = 20) => {
    let out, y, t, w, x;
    out = new $S();
    for (let $25 = y0, $25e = (y1 + 1); $25 < $25e; $25 += 1) {
      y = $25;
      t = ((y - y0) / $max2(1, $sub(y1, y0)));
      w = $b.round($add(w0, $mul($sub(w1, w0), t)));
      for (let $26 = (cx - w), $26e = (cx + w); $26 < $26e; $26 += 1) {
        x = $26;
        out.add([x, y]);
      }
    }
    return out;
  };
  $M.flare = flare;
  const $27 = LEG0;
  const $28 = LEG1;
  legs = (y0 = $27, y1 = $28, grow = 0) => {
    let out, y, w, x;
    out = new $S();
    for (let $29 = $max2(LEG0, y0), $29e = ($min2(LEG1, y1) + 1); $29 < $29e; $29 += 1) {
      y = $29;
      w = ((y < KNEE) ? 4 : 3);
      if ((((KNEE + 2) <= y) && (y <= (KNEE + 6)))) {
        w = 3.5;
      }
      for (let $30 = (Math.trunc((19 - w)) - grow), $30e = (19 + grow); $30 < $30e; $30 += 1) {
        x = $30;
        out.add([x, y]);
      }
      for (let $31 = (21 - grow), $31e = (Math.trunc(((21 + w) + 0.5)) + grow); $31 < $31e; $31 += 1) {
        x = $31;
        out.add([x, y]);
      }
    }
    return out;
  };
  $M.legs = legs;
  feet = () => {
    return $bits("|", box(15, 68, 18, 69), box(21, 68, 24, 69));
  };
  $M.feet = feet;
  mirror = (qs) => {
    return $bits("|", new $S(qs), (($32) => {
      const $r = new $S();
      let x, y;
      for (const $33 of $32) {
        const $34 = $u($33);
        x = $34[0];
        y = $34[1];
        $r.add([((DW - 1) - x), y]);
      }
      return $r;
    })(qs));
  };
  $M.mirror = mirror;
  Figure = $class("Figure", null, {
    __init__: $f(function (build = "statuesque") {
      const self = this;
      self.prof = BUILDS.get(build, $get(BUILDS, "statuesque"));
      return null;
    }, ["build"]),
    half: function (y) {
      const self = this;
      let n, s, c, w, u, h;
      {
        const $35 = self.prof;
        const $36 = $u($35);
        n = $36[0];
        s = $36[1];
        c = $36[2];
        w = $36[3];
        u = $36[4];
        h = $36[5];
      }
      return (((y < 23) || (y > 44)) ? 0 : ((y === 23) ? n : ((y <= 26) ? s : ((y <= 31) ? c : ((y <= 35) ? w : ((y <= 38) ? u : h))))));
    },
    torso: function (y0 = 23, y1 = 44, grow = 0) {
      const self = this;
      let out, y, w;
      out = new $S();
      for (let $37 = $max2(23, y0), $37e = ($min2(44, y1) + 1); $37 < $37e; $37 += 1) {
        y = $37;
        w = $add(self.half(y), grow);
        out = $bits("|=", out, (() => {
          const $r = new $S();
          let x;
          for (let $39 = (20 - w), $39e = (20 + w); $39 < $39e; $39 += 1) {
            x = $39;
            $r.add([x, y]);
          }
          return $r;
        })());
      }
      return out;
    },
    arm: function (side, y0 = 24, y1 = 45, grow = 0) {
      const self = this;
      let s, out, y, x0, x;
      s = $get(self.prof, 1);
      out = new $S();
      for (let $40 = $max2(24, y0), $40e = ($min2(45, y1) + 1); $40 < $40e; $40 += 1) {
        y = $40;
        x0 = ((20 - s) - ((y < 31) ? 2 : 3));
        for (let $41 = (x0 - grow), $41e = ((x0 + 3) + grow); $41 < $41e; $41 += 1) {
          x = $41;
          out.add([((side < 0) ? x : ((DW - 1) - x)), y]);
        }
      }
      return out;
    },
    arms: function (y0 = 24, y1 = 45, grow = 0) {
      const self = this;
      return $bits("|", self.arm(-1, y0, y1, grow), self.arm(1, y0, y1, grow));
    },
  });
  Figure.$made.$class = Figure;
  Figure.$called = "Figure";
  $M.Figure = Figure;
  _hair_back = (do$) => {
    if ((do$ === "long")) {
      return $bits("|", ellipse(20, 11, 9, 9), (() => {
        const $r = new $S();
        let y, x;
        for (let $43 = 10, $43e = 38; $43 < $43e; $43 += 1) {
          y = $43;
          for (let $44 = 11, $44e = 29; $44 < $44e; $44 += 1) {
            x = $44;
            if (!(((y < 34) || ((13 <= x) && (x < 27))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
    }
    if ((do$ === "bob")) {
      return $bits("|", ellipse(20, 11, 9, 9), box(11, 10, 28, 21));
    }
    if ((do$ === "ponytail")) {
      return $bits("|", ellipse(20, 11, 8, 8.5), (() => {
        const $r = new $S();
        let y, x;
        for (let $46 = 5, $46e = 30; $46 < $46e; $46 += 1) {
          y = $46;
          for (let $47 = 27, $47e = 31; $47 < $47e; $47 += 1) {
            x = $47;
            if (!(((y < 26) || (x < 30)))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
    }
    if ((do$ === "braids")) {
      return $bits("|", ellipse(20, 11, 8, 8.5), (() => {
        const $r = new $S();
        let y, x;
        for (let $49 = 7, $49e = 34; $49 < $49e; $49 += 1) {
          y = $49;
          for (const $50 of $add($b.list($b.range(7, 11)), $b.list($b.range(29, 33)))) {
            x = $50;
            if (!(!(((y > 30) && (x === 7 || x === 32))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
    }
    if ((do$ === "curls")) {
      return $bits("|", $bits("|", ellipse(20, 10, 11, 10), ellipse(12, 15, 4.5, 5)), ellipse(28, 15, 4.5, 5));
    }
    if ((do$ === "big")) {
      return $bits("|", ellipse(20, 10, 11.5, 10.5), mirror($bits("|", ellipse(10.5, 19, 4.5, 10), ellipse(9, 14, 3, 5))));
    }
    if ((do$ === "bun")) {
      return $bits("|", ellipse(20, 11, 8, 8.5), ellipse(20, 2.5, 4, 3.2));
    }
    if ((do$ === "pixie")) {
      return ellipse(20, 11, 8.2, 8.5);
    }
    if ((do$ === "short")) {
      return ellipse(20, 10.5, 7.6, 7.5);
    }
    return new $S();
  };
  $M._hair_back = _hair_back;
  figure_layers = (look, fig = null) => {
    let skin, hair, do$, back, body, sk, face, front, eye, man, ex, lips, beard, dx, q, x, y;
    fig = ($T(fig) ? fig : Figure(look.get("build")));
    skin = look.get("skin", "#f0c8a8");
    hair = look.get("hair", "#22202a");
    do$ = look.get("hairdo", "long");
    back = (($51) => {
      const $r = new $D();
      let q;
      for (const $52 of $51) {
        q = $52;
        $r.set(q, hair);
      }
      return $r;
    })(_hair_back(do$));
    body = $bits("|", ellipse(20, 13, 6.5, 7.5), box(18, 19, 21, 23));
    body = $bits("|=", body, $bits("|", $bits("|", $bits("|", fig.torso(), fig.arms()), legs()), feet()));
    sk = (($53) => {
      const $r = new $D();
      let q;
      for (const $54 of $53) {
        q = $54;
        $r.set(q, skin);
      }
      return $r;
    })(body);
    { const $55 = $d([]), $56 = $d([]);
      face = $55;
      front = $56;
    }
    eye = look.get("eyes", "#6a3a22");
    man = look.get("man");
    for (const $57 of [16, 22]) {
      ex = $57;
      for (const $58 of [0, 1]) {
        dx = $58;
        for (const $59 of [12, 13, 14]) {
          y = $59;
          $set(face, [$add(ex, dx), y], eye);
        }
      }
      $set(face, [ex, 12], "#ffffff");
      $set(face, [(ex + 1), 14], shade(eye, 0.6));
      for (const $60 of ($T(man) ? [0, 1] : [-1, 0, 1, 2])) {
        dx = $60;
        $set(face, [$add(ex, dx), 11], OUTLINE);
      }
      if ($T(man)) {
        for (const $61 of [-1, 0, 1, 2]) {
          dx = $61;
          $set(face, [$add(ex, dx), 10], shade(hair, 0.8));
        }
      }
    }
    if (!$T(man)) {
      for (const $62 of [[15, 16], [24, 16]]) {
        q = $62;
        $set(face, q, blend(skin, "#ff7a9a", 0.45));
      }
    }
    lips = ($T(man) ? shade(skin, 0.6) : look.get("lips", "#d0506a"));
    {
      const $63 = lips;
      $set(face, [19, 17], $63);
      $set(face, [20, 17], $63);
    }
    if ($T(man)) {
      {
        const $64 = lips;
        $set(face, [18, 17], $64);
        $set(face, [21, 17], $64);
      }
    }
    if ($T(look.get("lines"))) {
      for (const $65 of [[15, 15], [24, 15], [17, 16], [22, 16], [18, 8], [19, 8], [20, 8], [21, 8]]) {
        q = $65;
        $set(face, q, shade(skin, 0.82));
      }
    }
    beard = look.get("beard");
    if ($T(beard)) {
      for (const $66 of ellipse(20, 17.5, 6, 4.5)) {
        const $67 = $u($66);
        x = $67[0];
        y = $67[1];
        if (((y >= 15) && !(((y === 16 || y === 17) && ((18 <= x) && (x <= 21)))))) {
          $set(face, [x, y], beard);
        }
      }
    }
    if ($T(look.get("moustache"))) {
      for (let $68 = 17, $68e = 23; $68 < $68e; $68 += 1) {
        x = $68;
        $set(face, [x, 16], $get(look, "moustache"));
      }
    }
    if (!(do$ === "bald" || do$ === "short")) {
      for (let $69 = 4, $69e = 10; $69 < $69e; $69 += 1) {
        y = $69;
        for (let $70 = 13, $70e = 27; $70 < $70e; $70 += 1) {
          x = $70;
          if (((y < 8) || $T($mod($add(x, y), 3)))) {
            $set(front, [x, y], hair);
          }
        }
      }
      for (let $71 = 9, $71e = ((do$ !== "pixie") ? 18 : 14); $71 < $71e; $71 += 1) {
        y = $71;
        for (const $72 of [13, 26]) {
          x = $72;
          $set(front, [x, y], hair);
        }
        if ((do$ === "long" || do$ === "bob" || do$ === "big" || do$ === "curls")) {
          for (const $73 of [12, 27]) {
            x = $73;
            $set(front, [x, y], hair);
          }
        }
      }
    } else if ((do$ === "short")) {
      for (let $74 = 4, $74e = 8; $74 < $74e; $74 += 1) {
        y = $74;
        for (let $75 = 13, $75e = 27; $75 < $75e; $75 += 1) {
          x = $75;
          $set(front, [x, y], hair);
        }
      }
      for (const $76 of $bits("|", box(13, 8, 13, 11), box(26, 8, 26, 11))) {
        q = $76;
        $set(front, q, hair);
      }
    }
    return [["hairback", back], ["skin", sk], ["face", face], ["hairfront", front]];
  };
  $M.figure_layers = figure_layers;
  PLAIN = ["face", "skin", "hairfront", "hairback"];
  $M.PLAIN = PLAIN;
  const $77 = DH;
  const $78 = PLAIN;
  const $79 = OUTLINE;
  compose = $f((layers, height = $77, plain = $78, skin = null, outline = $79) => {
    let grid, name, px, out, y, x, c, edge;
    grid = (() => {
      const $r = [];
      let _;
      for (let $81 = 0, $81e = height; $81 < $81e; $81 += 1) {
        _ = $81;
        $r.push($mul([null], DW));
      }
      return $r;
    })();
    for (const $82 of layers) {
      const $83 = $u($82);
      name = $83[0];
      px = $83[1];
      for (const $84 of px.items()) {
        const $85 = $u($84);
        const $86 = $u($85[0]);
        x = $86[0];
        y = $86[1];
        c = $85[1];
        if (!((((0 <= x) && (x < DW)) && ((0 <= y) && $lt(y, height))))) {
          continue;
        }
        if ((c === "_skin")) {
          c = skin;
        }
        edge = (!$in(name, plain) && (($87) => {
          let dx, dy;
          for (const $88 of $87) {
            const $89 = $u($88);
            dx = $89[0];
            dy = $89[1];
            if (!$in([$add(x, dx), $add(y, dy)], px)) return true;
          }
          return false;
        })(DIRS));
        $set($get(grid, y), x, ($T(edge) ? shade(c, 0.78) : c));
      }
    }
    out = (($90) => {
      const $r = [];
      let row;
      for (const $91 of $90) {
        row = $91;
        $r.push($slice(row));
      }
      return $r;
    })(grid);
    for (let $92 = 0, $92e = height; $92 < $92e; $92 += 1) {
      y = $92;
      for (let $93 = 0, $93e = DW; $93 < $93e; $93 += 1) {
        x = $93;
        if ((($get($get(grid, y), x) == null) && (($94) => {
          let dx, dy;
          for (const $95 of $94) {
            const $96 = $u($95);
            dx = $96[0];
            dy = $96[1];
            if (((($97) => (0 <= $97) && ($97 < DW))($add(x, dx)) && (($98) => (0 <= $98) && $lt($98, height))($add(y, dy)) && ($get($get(grid, $add(y, dy)), $add(x, dx)) != null))) return true;
          }
          return false;
        })(DIRS))) {
          $set($get(out, y), x, outline);
        }
      }
    }
    return out;
  }, ["layers", "height", "plain", "skin", "outline"]);
  $M.compose = compose;
  scale2x = (rows) => {
    let h, w, out, y, a, b, row, x, p, u, d, lf, r;
    { const $99 = $b.len(rows), $100 = $b.len($get(rows, 0));
      h = $99;
      w = $100;
    }
    out = [];
    for (let $101 = 0, $101e = h; $101 < $101e; $101 += 1) {
      y = $101;
      { const $102 = [], $103 = [];
        a = $102;
        b = $103;
      }
      row = $get(rows, y);
      for (let $104 = 0, $104e = w; $104 < $104e; $104 += 1) {
        x = $104;
        p = $get(row, x);
        u = (y ? $get($get(rows, (y - 1)), x) : p);
        d = ((y < (h - 1)) ? $get($get(rows, (y + 1)), x) : p);
        lf = (x ? $get(row, (x - 1)) : p);
        r = ((x < (w - 1)) ? $get(row, (x + 1)) : p);
        if ((!$eq(u, d) && !$eq(lf, r))) {
          a = $iadd(a, [($eq(lf, u) ? lf : p), ($eq(u, r) ? r : p)]);
          b = $iadd(b, [($eq(lf, d) ? lf : p), ($eq(d, r) ? r : p)]);
        } else {
          a = $iadd(a, [p, p]);
          b = $iadd(b, [p, p]);
        }
      }
      out = $iadd(out, [a, b]);
    }
    return out;
  };
  $M.scale2x = scale2x;
  scale3x = (rows) => {
    let h, w, out, y, o, x, at, a, b, c, d, e, f, g, i_, j, k;
    { const $105 = $b.len(rows), $106 = $b.len($get(rows, 0));
      h = $105;
      w = $106;
    }
    out = [];
    for (let $107 = 0, $107e = h; $107 < $107e; $107 += 1) {
      y = $107;
      o = [[], [], []];
      for (let $108 = 0, $108e = w; $108 < $108e; $108 += 1) {
        x = $108;
        at = (dx, dy) => {
          return $get($get(rows, Math.min((h - 1), Math.max(0, (y + dy)))), Math.min((w - 1), Math.max(0, (x + dx))));
        };
        { const $109 = at(-1, -1), $110 = at(0, -1), $111 = at(1, -1);
          a = $109;
          b = $110;
          c = $111;
        }
        { const $112 = at(-1, 0), $113 = $get($get(rows, y), x), $114 = at(1, 0);
          d = $112;
          e = $113;
          f = $114;
        }
        { const $115 = at(-1, 1), $116 = at(0, 1), $117 = at(1, 1);
          g = $115;
          i_ = $116;
          j = $117;
        }
        if ((!$eq(b, i_) && !$eq(d, f))) {
          $n.extend($get(o, 0), [($eq(d, b) ? d : e), ((($eq(d, b) && !$eq(e, c)) || ($eq(b, f) && !$eq(e, a))) ? b : e), ($eq(b, f) ? f : e)]);
          $n.extend($get(o, 1), [((($eq(d, b) && !$eq(e, g)) || ($eq(d, i_) && !$eq(e, a))) ? d : e), e, ((($eq(b, f) && !$eq(e, j)) || ($eq(i_, f) && !$eq(e, c))) ? f : e)]);
          $n.extend($get(o, 2), [($eq(d, i_) ? d : e), ((($eq(d, i_) && !$eq(e, j)) || ($eq(i_, f) && !$eq(e, g))) ? i_ : e), ($eq(i_, f) ? f : e)]);
        } else {
          for (let $118 = 0, $118e = 3; $118 < $118e; $118 += 1) {
            k = $118;
            $n.extend($get(o, k), [e, e, e]);
          }
        }
      }
      out = $iadd(out, $b.list(o));
    }
    return out;
  };
  $M.scale3x = scale3x;
  SCALES = $d([1, ((r) => r), 2, scale2x, 3, scale3x, 4, ((r) => scale2x(scale2x(r))), 6, ((r) => scale2x(scale3x(r)))]);
  $M.SCALES = SCALES;
  image = $f((rows, scale = 3) => {
    let cols, px, row, c;
    rows = $get(SCALES, scale)(rows);
    cols = $d([null, null]);
    px = [];
    for (const $119 of rows) {
      row = $119;
      for (const $120 of row) {
        c = $120;
        if (!$in(c, cols)) {
          $set(cols, c, rgb(c));
        }
        $n.append(px, $get(cols, c));
      }
    }
    return Image.from_pixels($b.len($get(rows, 0)), $b.len(rows), px);
  }, ["rows", "scale"]);
  $M.image = image;
},
figures($req, $M) {
  const $shell = $req("shell");
  let json, random, zlib, D, DW, DH, Figure, box, ellipse, legs, mirror, shade, rgb, ORDER, PLAIN, look_of, Dress, held, WOOD, DARKWOOD, STEEL, BRIGHT, IRON, GOLD, BLACK, blade, haft, shoes, greaves, clothes, pads, dome, figure_hook;
  json = $shell.json;
  $M.json = json;
  random = $req("random");
  $M.random = random;
  zlib = $shell.zlib;
  $M.zlib = zlib;
  D = $req("doll");
  $M.D = D;
  DW = $req("doll").DW;
  DH = $req("doll").DH;
  Figure = $req("doll").Figure;
  box = $req("doll").box;
  ellipse = $req("doll").ellipse;
  legs = $req("doll").legs;
  mirror = $req("doll").mirror;
  shade = $req("doll").shade;
  $M.DW = DW;
  $M.DH = DH;
  $M.Figure = Figure;
  $M.box = box;
  $M.ellipse = ellipse;
  $M.legs = legs;
  $M.mirror = mirror;
  $M.shade = shade;
  rgb = $req("gfx").rgb;
  $M.rgb = rgb;
  ORDER = ["behind", "hairback", "skin", "body", "legs", "boots", "suit", "skirt", "over", "belt", "gloves", "face", "beard", "hairfront", "ears", "helm", "shield", "held", "grip", "glow"];
  $M.ORDER = ORDER;
  PLAIN = $add(D.PLAIN, ["held", "glow", "beard"]);
  $M.PLAIN = PLAIN;
  look_of = (c, named, make) => {
    let rng, own, look;
    rng = random.Random(zlib.crc32($fmt("%s/%s/%s", [c.name, c.race, c.cls])));
    own = $dict(named.get([c.name, c.cls], $d([])));
    own.update($or($getattr(c, "look", null), () => $d([])));
    look = make(c, rng, own.get("man"));
    if ($T(own)) {
      $n.pop(look, "beard", null);
    }
    look.update(own);
    return look;
  };
  $M.look_of = look_of;
  Dress = $class("Dress", null, {
    __init__: $f(function (look, shut = false) {
      const self = this;
      let name, px;
      self.look = look;
      self.fig = Figure(look.get("build"));
      self.skin = $get(look, "skin");
      self.hx = (18 - $get(self.fig.prof, 1));
      self.sx = ((DW - 1) - self.hx);
      self.cut = [];
      self.layers = (($1) => {
        const $r = new $D();
        let k;
        for (const $2 of $1) {
          k = $2;
          $r.set(k, $d([]));
        }
        return $r;
      })($add(ORDER, ["aura"]));
      for (const $3 of D.figure_layers(look, self.fig)) {
        const $4 = $u($3);
        name = $4[0];
        px = $4[1];
        $get(self.layers, name).update(px);
      }
      if ($T(shut)) {
        self.shut_eyes();
      }
      return null;
    }, ["look", "shut"]),
    shut_eyes: function () {
      const self = this;
      self.skip("face", box(14, 10, 25, 14));
      self.put("face", $bits("|", box(15, 13, 17, 13), box(22, 13, 24, 13)), D.OUTLINE);
      return null;
    },
    put: function (where, px, colour = null) {
      const self = this;
      if ((colour != null)) {
        px = $b.dict_fromkeys(px, colour);
      }
      $get(self.layers, where).update(px);
      return null;
    },
    skip: function (where, px) {
      const self = this;
      let q;
      for (const $5 of px) {
        q = $5;
        $n.pop($get(self.layers, where), q, null);
      }
      return null;
    },
    hand: function (colour = null) {
      const self = this;
      self.put("grip", box((self.hx - 4), 43, (self.hx + 1), 45), ($T(colour) ? colour : self.skin));
      return null;
    },
    rows: function () {
      const self = this;
      let moved, n, out, name, grid, x, y, c, px;
      moved = (y) => {
        return $add(y, $b.sum((($6) => {
          const $r = [];
          let r;
          for (const $7 of $6) {
            r = $7;
            $r.push($gt(r, y));
          }
          return $r;
        })(self.cut)));
      };
      n = $b.sum((($8) => {
        const $r = [];
        let r;
        for (const $9 of $8) {
          r = $9;
          $r.push((r > 44));
        }
        return $r;
      })(self.cut));
      out = [];
      for (const $10 of ORDER) {
        name = $10;
        px = $get(self.layers, name);
        if (($T(self.cut) && (name === "held" || name === "shield" || name === "grip"))) {
          px = (($11) => {
            const $r = new $D();
            let x, y, c;
            for (const $12 of $11) {
              const $13 = $u($12);
              const $14 = $u($13[0]);
              x = $14[0];
              y = $14[1];
              c = $13[1];
              if (!(($add(y, n) < (DH - 2)))) continue;
              $r.set([x, $add(y, n)], c);
            }
            return $r;
          })(px.items());
        } else if ($T(self.cut)) {
          px = (($15) => {
            const $r = new $D();
            let x, y, c;
            for (const $16 of $15) {
              const $17 = $u($16);
              const $18 = $u($17[0]);
              x = $18[0];
              y = $18[1];
              c = $17[1];
              if (!(!$in(y, self.cut))) continue;
              $r.set([x, moved(y)], c);
            }
            return $r;
          })(px.items());
        }
        $n.append(out, [name, px]);
      }
      grid = $K(D.compose, D, [out], {plain: PLAIN, skin: self.skin});
      for (const $20 of $get(self.layers, "aura").items()) {
        const $21 = $u($20);
        const $22 = $u($21[0]);
        x = $22[0];
        y = $22[1];
        c = $21[1];
        if ((((0 <= x) && $lt(x, DW)) && ((0 <= y) && $lt(y, DH)) && ($get($get(grid, y), x) == null))) {
          $set($get(grid, y), x, c);
        }
      }
      return grid;
    },
  });
  Dress.$made.$class = Dress;
  Dress.$called = "Dress";
  $M.Dress = Dress;
  held = (hx, parts) => {
    let out, t0, t1, u0, u1, col, t, u;
    out = $d([]);
    for (const $23 of parts) {
      const $24 = $u($23);
      t0 = $24[0];
      t1 = $24[1];
      u0 = $24[2];
      u1 = $24[3];
      col = $24[4];
      for (let $25 = t0, $25e = (t1 + 1); $25 < $25e; $25 += 1) {
        t = $25;
        for (let $26 = u0, $26e = (u1 + 1); $26 < $26e; $26 += 1) {
          u = $26;
          $set(out, [((hx - 3) + u), (44 - t)], col);
        }
      }
    }
    return out;
  };
  $M.held = held;
  { const $27 = "#8a5c34", $28 = "#5c3a20";
    WOOD = $27;
    DARKWOOD = $28;
  }
  $M.WOOD = WOOD;
  $M.DARKWOOD = DARKWOOD;
  { const $29 = "#b4c0d0", $30 = "#eef4ff", $31 = "#6c7480";
    STEEL = $29;
    BRIGHT = $30;
    IRON = $31;
  }
  $M.STEEL = STEEL;
  $M.BRIGHT = BRIGHT;
  $M.IRON = IRON;
  { const $32 = "#e8b838", $33 = "#2c2c36";
    GOLD = $32;
    BLACK = $33;
  }
  $M.GOLD = GOLD;
  $M.BLACK = BLACK;
  const $34 = STEEL;
  const $35 = BRIGHT;
  const $36 = GOLD;
  const $37 = DARKWOOD;
  blade = $f((length, col = $34, edge = $35, hilt = $36, wide = 1, grip = $37) => {
    return [[-3, -3, -1, 1, hilt], [-2, 2, 0, 0, grip], [3, 3, (-2 - wide), (2 + wide), hilt], [4, (length - 2), -wide, wide, col], [4, length, 0, 0, edge]];
  }, ["length", "col", "edge", "hilt", "wide", "grip"]);
  $M.blade = blade;
  const $38 = WOOD;
  haft = (top, bottom = -10, col = $38, wide = 0) => {
    return [[bottom, top, 0, wide, col]];
  };
  $M.haft = haft;
  shoes = (grow = 1) => {
    return $bits("|", box((15 - grow), 67, 18, 69), box(21, 67, (24 + grow), 69));
  };
  $M.shoes = shoes;
  greaves = (y0, y1) => {
    return $sub(legs(y0, y1, 1), box(19, 45, 20, 67));
  };
  $M.greaves = greaves;
  clothes = (d, shirt, trousers, boots = null, top = 60, sleeves = 40) => {
    let f;
    f = d.fig;
    d.put("legs", $bits("|", f.torso(42, 44), legs(45, 67)), trousers);
    d.put("suit", $bits("|", $sub(f.torso(23, 43), ellipse(20, 22, 3, 2.5)), f.arms(24, sleeves)), shirt);
    if ($T(boots)) {
      d.put("boots", $bits("|", legs(top, 67, 0), shoes()), boots);
      d.put("boots", legs(top, (top + 1), 1), shade(boots, 1.25));
    }
    return null;
  };
  $M.clothes = clothes;
  pads = (f, r = 4.0, y = 26) => {
    return mirror(ellipse(((20 - f.half(25)) - 1.2), y, r, $mul(r, 0.85)));
  };
  $M.pads = pads;
  dome = (brow = 9, rx = 8.2, ry = 9.0, cy = 11) => {
    return (($39) => {
      const $r = new $S();
      let x, y;
      for (const $40 of $39) {
        const $41 = $u($40);
        x = $41[0];
        y = $41[1];
        if (!$le(y, brow)) continue;
        $r.add([x, y]);
      }
      return $r;
    })(ellipse(20, cy, rx, ry));
  };
  $M.dome = dome;
  figure_hook = (dress, backdrop, frame = "#8a7a5a") => {
    let cache, image, figure;
    cache = $d([]);
    image = $f((c) => {
      let d, key, img;
      d = c.to_dict();
      key = $K(json.dumps, json, [$add((($43) => {
        const $r = [];
        let k;
        for (const $44 of $43) {
          k = $44;
          $r.push(d.get(k));
        }
        return $r;
      })(["name", "race", "cls", "equip", "traits", "powers", "look"]), [$and(c.alive, () => (c.status !== "asleep"))])], {sort_keys: true});
      img = cache.get(key);
      if ((img == null)) {
        if (($b.len(cache) > 60)) {
          $n.clear(cache);
        }
        {
          const $45 = D.image(dress(c).rows(), 3);
          img = $45;
          $set(cache, key, $45);
        }
      }
      return img;
    }, ["c"]);
    figure = (g, s, c, x, y, w, h) => {
      let img;
      s.set_clip(x, y, w, h);
      backdrop(s, x, y, w, h);
      img = image(c);
      s.blit(img, (x + Math.floor($sub(w, img.w) / 2)), ($sub($add(y, h), $attr(img, "h")) - 1));
      s.set_clip();
      s.frame((x - 1), (y - 1), (w + 2), (h + 2), rgb(frame));
      return null;
    };
    figure.height = 222;
    figure.image = image;
    return figure;
  };
  $M.figure_hook = figure_hook;
},
font($req, $M) {
  const $shell = $req("shell");
  let HEIGHT, LINE, GLYPHS, UP, RIGHT, DOWN, LEFT, HEART, COIN, SKULL, _build, FONT, glyph, width, fit, wrap;
  HEIGHT = 9;
  $M.HEIGHT = HEIGHT;
  LINE = 11;
  $M.LINE = LINE;
  GLYPHS = $d(["A", [0, ".###./#...#/#...#/#####/#...#/#...#/#...#"], "B", [0, "####./#...#/#...#/####./#...#/#...#/####."], "C", [0, ".###./#...#/#..../#..../#..../#...#/.###."], "D", [0, "####./#...#/#...#/#...#/#...#/#...#/####."], "E", [0, "#####/#..../#..../####./#..../#..../#####"], "F", [0, "#####/#..../#..../####./#..../#..../#...."], "G", [0, ".###./#...#/#..../#.###/#...#/#...#/.####"], "H", [0, "#...#/#...#/#...#/#####/#...#/#...#/#...#"], "I", [0, "###/.#./.#./.#./.#./.#./###"], "J", [0, "..###/...#./...#./...#./#..#./#..#./.##.."], "K", [0, "#...#/#..#./#.#../##.../#.#../#..#./#...#"], "L", [0, "#..../#..../#..../#..../#..../#..../#####"], "M", [0, "#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#"], "N", [0, "#...#/##..#/#.#.#/#..##/#...#/#...#/#...#"], "O", [0, ".###./#...#/#...#/#...#/#...#/#...#/.###."], "P", [0, "####./#...#/#...#/####./#..../#..../#...."], "Q", [0, ".###./#...#/#...#/#...#/#.#.#/#..#./.##.#"], "R", [0, "####./#...#/#...#/####./#.#../#..#./#...#"], "S", [0, ".###./#...#/#..../.###./....#/#...#/.###."], "T", [0, "#####/..#../..#../..#../..#../..#../..#.."], "U", [0, "#...#/#...#/#...#/#...#/#...#/#...#/.###."], "V", [0, "#...#/#...#/#...#/#...#/.#.#./.#.#./..#.."], "W", [0, "#...#/#...#/#...#/#.#.#/#.#.#/##.##/#...#"], "X", [0, "#...#/#...#/.#.#./..#../.#.#./#...#/#...#"], "Y", [0, "#...#/#...#/.#.#./..#../..#../..#../..#.."], "Z", [0, "#####/....#/...#./..#../.#.../#..../#####"], "a", [2, ".###./....#/.####/#...#/.####"], "b", [0, "#..../#..../####./#...#/#...#/#...#/####."], "c", [2, ".###./#..../#..../#...#/.###."], "d", [0, "....#/....#/.####/#...#/#...#/#...#/.####"], "e", [2, ".###./#...#/#####/#..../.###."], "f", [0, "..##/.#../.#../###./.#../.#../.#.."], "g", [2, ".####/#...#/#...#/#...#/.####/....#/.###."], "h", [0, "#..../#..../####./#...#/#...#/#...#/#...#"], "i", [0, ".#./.../##./.#./.#./.#./###"], "j", [0, "...#/..../..##/...#/...#/...#/...#/#..#/.##."], "k", [0, "#.../#.../#..#/#.#./##../#.#./#..#"], "l", [0, "##./.#./.#./.#./.#./.#./###"], "m", [2, "##.#./#.#.#/#.#.#/#.#.#/#...#"], "n", [2, "#.##./##..#/#...#/#...#/#...#"], "o", [2, ".###./#...#/#...#/#...#/.###."], "p", [2, "####./#...#/#...#/#...#/####./#..../#...."], "q", [2, ".####/#...#/#...#/#...#/.####/....#/....#"], "r", [2, "#.##./##..#/#..../#..../#...."], "s", [2, ".####/#..../.###./....#/####."], "t", [0, ".#../.#../###./.#../.#../.#.#/..#."], "u", [2, "#...#/#...#/#...#/#..##/.##.#"], "v", [2, "#...#/#...#/#...#/.#.#./..#.."], "w", [2, "#...#/#...#/#.#.#/#.#.#/.#.#."], "x", [2, "#...#/.#.#./..#../.#.#./#...#"], "y", [2, "#...#/#...#/#...#/#...#/.####/....#/.###."], "z", [2, "#####/...#./..#../.#.../#####"], "0", [0, ".###./#...#/#..##/#.#.#/##..#/#...#/.###."], "1", [0, "..#../.##../..#../..#../..#../..#../.###."], "2", [0, ".###./#...#/....#/...#./..#../.#.../#####"], "3", [0, "#####/...#./..#../...#./....#/#...#/.###."], "4", [0, "...#./..##./.#.#./#..#./#####/...#./...#."], "5", [0, "#####/#..../####./....#/....#/#...#/.###."], "6", [0, "..##./.#.../#..../####./#...#/#...#/.###."], "7", [0, "#####/....#/...#./..#../.#.../.#.../.#..."], "8", [0, ".###./#...#/#...#/.###./#...#/#...#/.###."], "9", [0, ".###./#...#/#...#/.####/....#/...#./.##.."], " ", [0, "..."], "!", [0, "#/#/#/#/#/./#"], "\"", [0, "#.#/#.#"], "#", [0, ".#.#./.#.#./#####/.#.#./#####/.#.#./.#.#."], "$", [0, "..#../.####/#.#../.###./..#.#/####./..#.."], "%", [0, "##..#/##..#/...#./..#../.#.../#..##/#..##"], "&", [0, ".##../#..#./#.#../.#.../#.#.#/#..#./.##.#"], "'", [0, "#/#"], "(", [0, "..#/.#./#../#../#../.#./..#"], ")", [0, "#../.#./..#/..#/..#/.#./#.."], "*", [1, "..#../#.#.#/.###./#.#.#/..#.."], "+", [1, "..#../..#../#####/..#../..#.."], ",", [5, ".#/.#/#."], "-", [3, "####"], ".", [6, "#"], "/", [0, "....#/...#./...#./..#../.#.../.#.../#...."], ":", [2, "#/./././#"], ";", [2, ".#/../../../.#/#."], "<", [0, "...#/..#./.#../#.../.#../..#./...#"], "=", [2, "#####/...../#####"], ">", [0, "#.../.#../..#./...#/..#./.#../#..."], "?", [0, ".###./#...#/....#/...#./..#../...../..#.."], "@", [0, ".###./#...#/#.###/#.#.#/#.###/#..../.###."], "[", [0, "###/#../#../#../#../#../###"], "\\", [0, "#..../.#.../.#.../..#../...#./...#./....#"], "]", [0, "###/..#/..#/..#/..#/..#/###"], "^", [0, "..#../.#.#./#...#"], "_", [7, "#####"], "`", [0, "#./.#"], "{", [0, "..##/.#../.#../#.../.#../.#../..##"], "|", [0, "#/#/#/#/#/#/#/#/#"], "}", [0, "##../..#./..#./...#/..#./..#./##.."], "~", [2, ".##.#/#.##."], "\u0001", [0, "..#../.###./#.#.#/..#../..#../..#../..#.."], "\u0002", [0, "...#../....#./######/....#./...#.."], "\u0003", [0, "..#../..#../..#../..#../#.#.#/.###./..#.."], "\u0004", [0, "..#.../.#..../######/.#..../..#..."], "\u0005", [1, ".#.#./#####/#####/.###./..#.."], "\u0006", [1, ".###./##.##/#.#.#/##.##/.###."], "\u0007", [0, ".###./#####/#.#.#/#####/.###./.#.#."], "\b", [0, "...#/..#./.#../##../##.."], "\u000b", [1, ".#./###/.#."]]);
  $M.GLYPHS = GLYPHS;
  { const $1 = "\u0001", $2 = "\u0002", $3 = "\u0003", $4 = "\u0004", $5 = "\u0005", $6 = "\u0006", $7 = "\u0007";
    UP = $1;
    RIGHT = $2;
    DOWN = $3;
    LEFT = $4;
    HEART = $5;
    COIN = $6;
    SKULL = $7;
  }
  $M.UP = UP;
  $M.RIGHT = RIGHT;
  $M.DOWN = DOWN;
  $M.LEFT = LEFT;
  $M.HEART = HEART;
  $M.COIN = COIN;
  $M.SKULL = SKULL;
  _build = () => {
    let out, ch, top, art, rows, w, bits, i, r, runs, y, x, x0;
    out = $d([]);
    for (const $8 of GLYPHS.items()) {
      const $9 = $u($8);
      ch = $9[0];
      const $10 = $u($9[1]);
      top = $10[0];
      art = $10[1];
      rows = $n.split(art, "/");
      w = $b.max((($11) => {
        const $r = [];
        let r;
        for (const $12 of $11) {
          r = $12;
          $r.push($b.len(r));
        }
        return $r;
      })(rows));
      bits = $mul([""], HEIGHT);
      { let $13n = 0; for (const $13 of rows) {
        i = $13n++;
        r = $13;
        if (((top + i) < HEIGHT)) {
          $set(bits, (top + i), $n.ljust(r, w, "."));
        }
      } }
      runs = [];
      { let $14n = 0; for (const $14 of bits) {
        y = $14n++;
        r = $14;
        x = 0;
        while ((x < $b.len(r))) {
          if (($get(r, x) === "#")) {
            x0 = x;
            while (((x < $b.len(r)) && ($get(r, x) === "#"))) {
              x = (x + 1);
            }
            $n.append(runs, [x0, y, (x - x0)]);
          } else {
            x = (x + 1);
          }
        }
      } }
      $set(out, ch, [w, runs]);
    }
    return out;
  };
  $M._build = _build;
  FONT = _build();
  $M.FONT = FONT;
  glyph = (ch) => {
    let g;
    g = FONT.get(ch);
    if ((g == null)) {
      g = $get(FONT, "?");
    }
    return g;
  };
  $M.glyph = glyph;
  width = (s, scale = 1) => {
    if (!$T(s)) {
      return 0;
    }
    return $mul(($b.sum((($15) => {
      const $r = [];
      let c;
      for (const $16 of $15) {
        c = $16;
        $r.push(($get(glyph(c), 0) + 1));
      }
      return $r;
    })(s)) - 1), scale);
  };
  $M.width = width;
  fit = (s, maxw) => {
    if ($le(width(s), maxw)) {
      return s;
    }
    while (($T(s) && $gt(width((s + "..")), maxw))) {
      s = $slice(s, null, -1);
    }
    return ($n.rstrip(s) + "..");
  };
  $M.fit = fit;
  wrap = (text, maxw, scale = 1) => {
    let lines, para, words, line, w, trial;
    lines = [];
    for (const $17 of $n.split(text, "\n")) {
      para = $17;
      words = $n.split(para, " ");
      line = "";
      for (const $18 of words) {
        w = $18;
        trial = (!$T(line) ? w : $add((line + " "), w));
        if (($le(width(trial, scale), maxw) || !$T(line))) {
          line = trial;
        } else {
          $n.append(lines, line);
          line = w;
        }
      }
      $n.append(lines, line);
    }
    return lines;
  };
  $M.wrap = wrap;
},
game($req, $M) {
  const $shell = $req("shell");
  let json, math, os, random, Surface, rgb, mix, scale, font, View, Look, make_sky, Level, DIRS, DIR_NAMES, DIR_LETTERS, rules, Character, ITEMS, SPELLS, roll, bonus, art, textures, home_dir, words, music, w, W, H, VX, VY, VW, VH, NX, NY, NW, NH, PX, PY, PW, PH, TX, TY, TW, TH, RX, RY, RW, RH, INK, INK_DIM, INK_HI, INK_TITLE, ROSTER_BG, ROSTER_TXT, ROSTER_HEAD, CHROME, KITS, State, BTN_FACE, BTN_HI, BTN_LO, BTN_TEXT, draw_buttons, hit_button, Mode, Menu, Say, TextInput, Game, wardrobe;
  json = $shell.json;
  $M.json = json;
  math = $req("math");
  $M.math = math;
  os = $shell.os;
  $M.os = os;
  random = $req("random");
  $M.random = random;
  Surface = $req("gfx").Surface;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  scale = $req("gfx").scale;
  $M.Surface = Surface;
  $M.rgb = rgb;
  $M.mix = mix;
  $M.scale = scale;
  font = $req("font");
  $M.font = font;
  View = $req("view").View;
  Look = $req("view").Look;
  make_sky = $req("view").make_sky;
  $M.View = View;
  $M.Look = Look;
  $M.make_sky = make_sky;
  Level = $req("world").Level;
  DIRS = $req("world").DIRS;
  DIR_NAMES = $req("world").DIR_NAMES;
  DIR_LETTERS = $req("world").DIR_LETTERS;
  $M.Level = Level;
  $M.DIRS = DIRS;
  $M.DIR_NAMES = DIR_NAMES;
  $M.DIR_LETTERS = DIR_LETTERS;
  rules = $req("rules");
  $M.rules = rules;
  Character = $req("rules").Character;
  ITEMS = $req("rules").ITEMS;
  SPELLS = $req("rules").SPELLS;
  roll = $req("rules").roll;
  bonus = $req("rules").bonus;
  $M.Character = Character;
  $M.ITEMS = ITEMS;
  $M.SPELLS = SPELLS;
  $M.roll = roll;
  $M.bonus = bonus;
  art = $req("art");
  $M.art = art;
  textures = $req("textures");
  $M.textures = textures;
  home_dir = $shell.home_dir;
  $M.home_dir = home_dir;
  words = $req("words");
  $M.words = words;
  music = $req("music");
  $M.music = music;
  w = $req("words").w;
  $M.w = w;
  { const $1 = 640, $2 = 400;
    W = $1;
    H = $2;
  }
  $M.W = W;
  $M.H = H;
  { const $3 = 20, $4 = 20, $5 = 320, $6 = 224;
    VX = $3;
    VY = $4;
    VW = $5;
    VH = $6;
  }
  $M.VX = VX;
  $M.VY = VY;
  $M.VW = VW;
  $M.VH = VH;
  { const $7 = 20, $8 = 249, $9 = 320, $10 = 15;
    NX = $7;
    NY = $8;
    NW = $9;
    NH = $10;
  }
  $M.NX = NX;
  $M.NY = NY;
  $M.NW = NW;
  $M.NH = NH;
  { const $11 = 364, $12 = 8, $13 = 268, $14 = 266;
    PX = $11;
    PY = $12;
    PW = $13;
    PH = $14;
  }
  $M.PX = PX;
  $M.PY = PY;
  $M.PW = PW;
  $M.PH = PH;
  { const $15 = 378, $16 = 28, $17 = 240, $18 = 228;
    TX = $15;
    TY = $16;
    TW = $17;
    TH = $18;
  }
  $M.TX = TX;
  $M.TY = TY;
  $M.TW = TW;
  $M.TH = TH;
  { const $19 = 8, $20 = 282, $21 = 624, $22 = 112;
    RX = $19;
    RY = $20;
    RW = $21;
    RH = $22;
  }
  $M.RX = RX;
  $M.RY = RY;
  $M.RW = RW;
  $M.RH = RH;
  INK = rgb("#3a2210");
  $M.INK = INK;
  INK_DIM = rgb("#8a6a44");
  $M.INK_DIM = INK_DIM;
  INK_HI = rgb("#9a1a08");
  $M.INK_HI = INK_HI;
  INK_TITLE = rgb("#5a1a08");
  $M.INK_TITLE = INK_TITLE;
  ROSTER_BG = rgb("#17151d");
  $M.ROSTER_BG = ROSTER_BG;
  ROSTER_TXT = rgb("#e8dcc0");
  $M.ROSTER_TXT = ROSTER_TXT;
  ROSTER_HEAD = rgb("#d8b050");
  $M.ROSTER_HEAD = ROSTER_HEAD;
  CHROME = $d(["background", null, "bg_colours", ["#8a8884", "#56544f"], "bg_shade", 0.9, "frame", null, "frame_colours", ["#7a7670", "#2e2c28"], "frame_shade", 1.0, "bevel", ["#c8c4bc", "#2a2824"], "moss", true, "ornament", "ornament", "paper", ["#e2c894", "#9a6a30"], "roller", ["#6a3e14", "#e8b858"]]);
  $M.CHROME = CHROME;
  KITS = $d(["Fighter", ["shortsword", "leather", "buckler"], "Paladin", ["mace", "leather", "buckler"], "Rogue", ["shortsword", "leather"], "Priest", ["mace", "leather"], "Mage", ["staff", "robes"]]);
  $M.KITS = KITS;
  State = $class("State", null, {
    __init__: $f(function () {
      const self = this;
      self.party = [];
      self.roster = [];
      self.gold = 0;
      self.level = "";
      {
        const $23 = 0;
        self.x = $23;
        self.y = $23;
        self.facing = $23;
      }
      self.prev = null;
      self.flags = $d([]);
      self.seen = $d([]);
      self.light_r = 0.0;
      self.light_turns = 0;
      self.sight = 0;
      self.steps = 0;
      self.won = false;
      self.supplies = $d([]);
      self.wardrobe = [];
      self.saved_at = 0;
      return null;
    }, []),
    to_json: function () {
      const self = this;
      let d;
      d = $dict($shell.vars(self));
      $set(d, "party", (($24) => {
        const $r = [];
        let c;
        for (const $25 of $24) {
          c = $25;
          $r.push(c.to_dict());
        }
        return $r;
      })(self.party));
      $set(d, "roster", (($26) => {
        const $r = [];
        let c;
        for (const $27 of $26) {
          c = $27;
          $r.push(c.to_dict());
        }
        return $r;
      })(self.roster));
      $set(d, "seen", (($28) => {
        const $r = new $D();
        let k, v;
        for (const $29 of $28) {
          const $30 = $u($29);
          k = $30[0];
          v = $30[1];
          $r.set(k, $b.sorted(v, null, null));
        }
        return $r;
      })(self.seen.items()));
      return d;
    },
  });
  State.from_json = function (d) {
      const cls = this;
      let s;
      s = cls();
      $shell.vars(s).update(d);
      s.party = (($31) => {
        const $r = [];
        let c;
        for (const $32 of $31) {
          c = $32;
          $r.push(Character.from_dict(c));
        }
        return $r;
      })($get(d, "party"));
      s.roster = (($33) => {
        const $r = [];
        let c;
        for (const $34 of $33) {
          c = $34;
          $r.push(Character.from_dict(c));
        }
        return $r;
      })(d.get("roster", []));
      s.seen = (($35) => {
        const $r = new $D();
        let k, v;
        for (const $36 of $35) {
          const $37 = $u($36);
          k = $37[0];
          v = $37[1];
          $r.set(k, new $S(v));
        }
        return $r;
      })(d.get("seen", $d([])).items());
      return s;
    };
  State.$made.$class = State;
  State.$called = "State";
  $shell.tied(State, "from_json");
  $M.State = State;
  BTN_FACE = rgb("#7a5a34");
  $M.BTN_FACE = BTN_FACE;
  BTN_HI = rgb("#c09860");
  $M.BTN_HI = BTN_HI;
  BTN_LO = rgb("#2e1e0e");
  $M.BTN_LO = BTN_LO;
  BTN_TEXT = rgb("#f6ecd4");
  $M.BTN_TEXT = BTN_TEXT;
  draw_buttons = (s, buttons, x, y, w, h = 14, gap = 2) => {
    let rects, n, bw, i, label, value, bx;
    rects = [];
    n = $b.len(buttons);
    if (!n) {
      return rects;
    }
    bw = Math.floor($sub(w, $mul(gap, (n - 1))) / n);
    { let $38n = 0; for (const $38 of buttons) {
      i = $38n++;
      const $39 = $u($38);
      label = $39[0];
      value = $39[1];
      bx = (x + (i * (bw + gap)));
      s.rect(bx, y, bw, h, BTN_FACE);
      s.bevel(bx, y, bw, h, BTN_HI, BTN_LO);
      $K(s.text, s, [(bx + Math.floor(bw / 2)), (y + Math.floor((h - 9) / 2)), label, BTN_TEXT], {align: "center"});
      $n.append(rects, [bx, y, (bx + bw), $add(y, h), value]);
    } }
    return rects;
  };
  $M.draw_buttons = draw_buttons;
  hit_button = (rects, x, y) => {
    let x0, y0, x1, y1, value;
    for (const $41 of rects) {
      const $42 = $u($41);
      x0 = $42[0];
      y0 = $42[1];
      x1 = $42[2];
      y1 = $42[3];
      value = $42[4];
      if ((($le(x0, x) && $lt(x, x1)) && ($le(y0, y) && $lt(y, y1)))) {
        return value;
      }
    }
    return null;
  };
  $M.hit_button = hit_button;
  Mode = $class("Mode", null, {
    roster_sel: null,
    place: null,
    draw: function (g, s) {
      const self = this;
      g.draw_scene(s);
      g.draw_log(s);
      return null;
    },
    key: function (g, k) {
      const self = this;
      return null;
    },
    click: function (g, x, y) {
      const self = this;
      return null;
    },
    update: $f(function (g, dt) {
      const self = this;
      return null;
    }, ["g", "dt"]),
  });
  Mode.$made.$class = Mode;
  Mode.$called = "Mode";
  $M.Mode = Mode;
  Menu = $class("Menu", Mode, {
    __init__: $f(function (title, options, on_choose, text = "", on_cancel = null, view = null, place = null, roster_sel = null, sel = 0, keep = false, quiet = false) {
      const self = this;
      let o;
      { const $43 = title, $44 = text;
        self.title = $43;
        self.text = $44;
      }
      self.opts = [];
      for (const $45 of options) {
        o = $45;
        if (typeof o === "string") {
          o = [o, o];
        }
        if (($b.len(o) === 2)) {
          o = [$get(o, 0), $get(o, 1), true];
        }
        $n.append(self.opts, o);
      }
      { const $46 = on_choose, $47 = on_cancel;
        self.on_choose = $46;
        self.on_cancel = $47;
      }
      self.view = view;
      self.place = place;
      self.roster_sel = roster_sel;
      self.sel = sel;
      self.keep = keep;
      self.rects = [];
      self.top = 0;
      while (((self.sel < ($b.len(self.opts) - 1)) && !($T($get($get(self.opts, self.sel), 2))))) {
        self.sel = (self.sel + 1);
      }
      return null;
    }, ["title", "options", "on_choose", "text", "on_cancel", "view", "place", "roster_sel", "sel", "keep", "quiet"]),
    hotkey: function (i) {
      const self = this;
      return ((i < 35) ? $get("123456789abcdefghijklmnopqrstuvwxyz", i) : "");
    },
    draw: function (g, s) {
      const self = this;
      if (($attr(self, "view") == null)) {
        g.draw_scene(s);
      } else {
        self.view(g, s);
      }
      self.rects = g.draw_menu(s, self.title, $attr(self, "text"), self.opts, self.sel, self);
      return null;
    },
    choose: function (g, i) {
      const self = this;
      if ((!(((0 <= i) && (i < $b.len(self.opts)))) || !($T($get($get(self.opts, i), 2))))) {
        g.sound.play("bump");
        return null;
      }
      g.sound.play("menu");
      if (!$T(self.keep)) {
        $n.pop(g, self);
      }
      self.on_choose($get($get(self.opts, i), 1));
      return null;
    },
    key: function (g, k) {
      const self = this;
      let n, keys, kl;
      n = $b.len(self.opts);
      if (((k === "up" || k === "w") && n)) {
        self.sel = $modn((self.sel - 1), n);
      } else if (((k === "down" || k === "s") && n)) {
        self.sel = $modn((self.sel + 1), n);
      } else if ((k === "enter" || k === "space")) {
        self.choose(g, self.sel);
      } else if ((k === "esc")) {
        if ($T(self.on_cancel)) {
          $n.pop(g, self);
          self.on_cancel();
        }
      } else if (($b.len(k) === 1)) {
        keys = "123456789abcdefghijklmnopqrstuvwxyz";
        kl = $n.lower(k);
        if (($in(kl, keys) && ($n.index(keys, kl) < n))) {
          self.choose(g, $n.index(keys, kl));
        }
      }
      return null;
    },
    click: function (g, x, y) {
      const self = this;
      let i, x0, y0, x1, y1;
      for (const $48 of self.rects) {
        const $49 = $u($48);
        i = $49[0];
        x0 = $49[1];
        y0 = $49[2];
        x1 = $49[3];
        y1 = $49[4];
        if ((($le(x0, x) && $lt(x, x1)) && ($le(y0, y) && $lt(y, y1)))) {
          self.sel = i;
          self.choose(g, i);
          return null;
        }
      }
      if (($T(self.on_cancel) && !((((PX <= x) && (x < (PX + PW))) && ((PY <= y) && (y < (PY + PH))))) && !((RY <= y)))) {
        $n.pop(g, self);
        self.on_cancel();
      }
      return null;
    },
  });
  Menu.$made.$class = Menu;
  Menu.$called = "Menu";
  $M.Menu = Menu;
  Say = $class("Say", Menu, {
    __init__: $f(function (text, then = null, title = "", view = null, place = null, more = "(press a key)") {
      const self = this;
      let room, lines, cut;
      $K($shell.over(Say, "__init__"), self, [title, [], null, text], {view: view, place: place});
      self.then = then;
      self.more = more;
      room = (TH - ($T(title) ? (font.LINE + 5) : 0));
      lines = font.wrap(text, TW);
      self.pages = [];
      if (($T(more) || ($b.len(lines) > Math.floor(room / font.LINE)))) {
        room = (room - 14);
      }
      room = Math.floor(room / font.LINE);
      while (($b.len(lines) > room)) {
        cut = room;
        while (((cut > Math.floor(room / 2)) && $T($n.strip($get(lines, cut))) && $T($n.strip($get(lines, (cut - 1)))))) {
          cut = (cut - 1);
        }
        if ((cut === Math.floor(room / 2))) {
          cut = room;
        }
        $n.append(self.pages, $n.strip($n.join("\n", $slice(lines, null, cut))));
        lines = $slice(lines, cut);
      }
      if ($T(self.pages)) {
        $n.append(self.pages, $n.strip($n.join("\n", lines)));
        self.text = $n.pop(self.pages, 0);
      }
      return null;
    }, ["text", "then", "title", "view", "place", "more"]),
    draw: function (g, s) {
      const self = this;
      let more;
      $super(Say, "draw").call(self, g, s);
      more = ($T(self.pages) ? "(more)" : self.more);
      $K(s.text, s, [(TX + Math.floor(TW / 2)), ((TY + TH) - 10), more, INK_DIM], {align: "center"});
      return null;
    },
    key: function (g, k) {
      const self = this;
      if ((k === "shift" || k === "ctrl" || k === "alt" || k === "meta")) {
        return null;
      }
      if ($T(self.pages)) {
        self.text = $n.pop(self.pages, 0);
        return null;
      }
      $n.pop(g, self);
      if ($T(self.then)) {
        self.then();
      }
      return null;
    },
    click: function (g, x, y) {
      const self = this;
      self.key(g, "enter");
      return null;
    },
  });
  Say.$made.$class = Say;
  Say.$called = "Say";
  $M.Say = Say;
  TextInput = $class("TextInput", Menu, {
    __init__: $f(function (title, text, on_done, maxlen = 14, initial = "", on_cancel = null, view = null, upper = false) {
      const self = this;
      $K($shell.over(TextInput, "__init__"), self, [title, [], null, text], {on_cancel: on_cancel, view: view});
      self.value = initial;
      self.on_done = on_done;
      self.maxlen = maxlen;
      self.upper = upper;
      self.blink = 0.0;
      return null;
    }, ["title", "text", "on_done", "maxlen", "initial", "on_cancel", "view", "upper"]),
    draw: function (g, s) {
      const self = this;
      let y, tw, row, last;
      $super(TextInput, "draw").call(self, g, s);
      y = (self.text_end + 8);
      s.rect(TX, (y - 2), TW, 15, rgb("#f2e2b8"));
      s.frame(TX, (y - 2), TW, 15, INK_DIM);
      tw = s.text((TX + 4), (y + 1), self.value, INK);
      if (($modn($b.int($mul(self.blink, 2)), 2) === 0)) {
        s.rect(((TX + 5) + tw), y, 5, 10, INK);
      }
      y = (y + 20);
      self.rects = [];
      for (const $51 of ["ABCDEFGHIJ", "KLMNOPQRST", "UVWXYZ'-.0"]) {
        row = $51;
        self.rects = $iadd(self.rects, draw_buttons(s, (($52) => {
          const $r = [];
          let ch;
          for (const $53 of $52) {
            ch = $53;
            $r.push([ch, ch]);
          }
          return $r;
        })(row), TX, y, TW, 15));
        y = (y + 17);
      }
      last = [["Space", "space"], ["Delete", "backspace"], ["OK", "enter"]];
      if ($T(self.on_cancel)) {
        $n.append(last, ["Cancel", "esc"]);
      }
      self.rects = $iadd(self.rects, draw_buttons(s, last, TX, y, TW, 15));
      return null;
    },
    update: $f(function (g, dt) {
      const self = this;
      let old;
      old = $b.int($mul(self.blink, 2));
      self.blink = $iadd(self.blink, dt);
      if (($b.int($mul(self.blink, 2)) !== old)) {
        g.dirty = true;
      }
      return null;
    }, ["g", "dt"]),
    key: function (g, k) {
      const self = this;
      if ((k === "enter")) {
        if ($T($n.strip(self.value))) {
          $n.pop(g, self);
          self.on_done($n.strip(self.value));
        }
      } else if ((k === "esc")) {
        if ($T(self.on_cancel)) {
          $n.pop(g, self);
          self.on_cancel();
        }
      } else if ((k === "backspace")) {
        self.value = $slice(self.value, null, -1);
      } else if ((k === "space")) {
        if (($b.len(self.value) < self.maxlen)) {
          self.value = $iadd(self.value, " ");
        }
      } else if ((($b.len(k) === 1) && $T($shell.printable(k)) && ($b.len(self.value) < self.maxlen))) {
        self.value = $iadd(self.value, ($T(self.upper) ? $n.upper(k) : k));
      }
      return null;
    },
    click: function (g, x, y) {
      const self = this;
      let k;
      k = hit_button($getattr(self, "rects", []), x, y);
      if ((k == null)) {
        return null;
      }
      if ((($b.len(k) === 1) && $n.isalpha(k))) {
        k = ((!$T(self.value) || ($get(self.value, -1) === " ") || $T(self.upper)) ? $n.upper(k) : $n.lower(k));
      }
      self.key(g, k);
      return null;
    },
  });
  TextInput.$made.$class = TextInput;
  TextInput.$called = "TextInput";
  $M.TextInput = TextInput;
  Game = $class("Game", null, {
    __init__: $f(function (gdef, sound, save_path = null) {
      const self = this;
      let TitleMode;
      self.d = gdef;
      self.id = gdef.ID;
      self.title = gdef.TITLE;
      self.levels = (($54) => {
        const $r = new $D();
        let k, v;
        for (const $55 of $54) {
          const $56 = $u($55);
          k = $56[0];
          v = $56[1];
          $r.set(k, Level(k, v));
        }
        return $r;
      })(gdef.LEVELS.items());
      self.s = Surface(W, H);
      self.view = View(VW, VH);
      $attr(self, "view").sprite_source = art.sprite_source;
      self.sound = sound;
      self.save_path = ($T(save_path) ? save_path : os.path.join(home_dir(), $fmt1(".%s.json", self.id)));
      self.rng = random.Random();
      self.modes = [];
      self.log = [];
      self.st = null;
      self.dirty = true;
      self.quit = false;
      self.flash_t = 0.0;
      self.flash_rows = $d([]);
      self.view_flash = 0.0;
      self.roster_override = null;
      self.portrait = false;
      self.showing_portrait = false;
      self.view_flash_col = null;
      self.clock = 0.0;
      self.warm = null;
      self.warmed_for = null;
      self.skies = $d([]);
      self.speed = 1.0;
      self.kits = $dict(KITS);
      self.kits.update($getattr(gdef, "KITS", $d([])));
      self.hooks = $getattr(gdef, "HOOKS", $d([]));
      self.chrome = $dict(CHROME);
      self.chrome.update($getattr(gdef, "CHROME", $d([])));
      words.setup($getattr(gdef, "WORDS", $d([])));
      self.tunes = $dict(music.TUNES);
      self.tunes.update($getattr(gdef, "MUSIC", $d([])));
      self._build_base();
      TitleMode = $req("modes").TitleMode;
      self.push(TitleMode());
      return null;
    }, ["gdef", "sound", "save_path"]),
    get mode() {
      const self = this;
      return $get(self.modes, -1);
    },
    push: function (m) {
      const self = this;
      $n.append(self.modes, m);
      self.dirty = true;
      return m;
    },
    pop: function (m = null) {
      const self = this;
      if (((m == null) || ($T(self.modes) && ($get(self.modes, -1) === m)))) {
        $n.pop(self.modes);
      } else if ($in(m, self.modes)) {
        $n.remove(self.modes, m);
      }
      self.dirty = true;
      return null;
    },
    replace_all: function (m) {
      const self = this;
      self.modes = [m];
      self.dirty = true;
      return null;
    },
    ask: $f(function (title, options, on_choose, text = "", on_cancel = null, kw = new $D()) {
      const self = this;
      return self.push($K(Menu, null, [title, options, on_choose, text, on_cancel], {}, kw));
    }, ["title", "options", "on_choose", "text", "on_cancel"], true),
    tell: $f(function (text, then = null, title = "", kw = new $D()) {
      const self = this;
      return self.push($K(Say, null, [text, then, title], {}, kw));
    }, ["text", "then", "title"], true),
    yesno: function (text, on_yes, on_no = null, title = "") {
      const self = this;
      let done;
      done = (v) => {
        if ($T(v)) {
          on_yes();
        } else if ($T(on_no)) {
          on_no();
        }
        return null;
      };
      $K(self.ask, self, [title, [["Yes", true], ["No", false]], done, text], {on_cancel: ($T(on_no) ? on_no : (() => null))});
      return null;
    },
    say: function (text, colour = null) {
      const self = this;
      let line;
      for (const $58 of font.wrap(text, TW)) {
        line = $58;
        $n.append(self.log, [line, colour]);
      }
      self.log = $slice(self.log, -120);
      self.dirty = true;
      return null;
    },
    get level() {
      const self = this;
      return $get($attr(self, "levels"), self.st.level);
    },
    get party() {
      const self = this;
      return self.st.party;
    },
    flag: function (name) {
      const self = this;
      return self.st.flags.get(name);
    },
    set_flag: function (name, value = true) {
      const self = this;
      $set(self.st.flags, name, value);
      return null;
    },
    sqkey: $f(function (x = null, y = null, what = "") {
      const self = this;
      if ((x == null)) {
        { const $59 = self.st.x, $60 = self.st.y;
          x = $59;
          y = $60;
        }
      }
      return $fmt("%s:%d,%d%s", [self.st.level, x, y, what]);
    }, ["x", "y", "what"]),
    ahead: function (n = 1, rel = 0) {
      const self = this;
      let dx, dy;
      {
        const $61 = $get(DIRS, $mod($add(self.st.facing, rel), 4));
        const $62 = $u($61);
        dx = $62[0];
        dy = $62[1];
      }
      return [$add(self.st.x, $mul(dx, n)), $add(self.st.y, $mul(dy, n))];
    },
    has_item: function (iid) {
      const self = this;
      let c;
      for (const $63 of self.party) {
        c = $63;
        if (($in(iid, c.pack) || $in(iid, c.equip.values()))) {
          return c;
        }
      }
      if (($in(iid, self.st.wardrobe) && $T(self.party))) {
        return $get(self.party, 0);
      }
      return null;
    },
    take_item: function (iid) {
      const self = this;
      let c;
      for (const $64 of self.party) {
        c = $64;
        if ($in(iid, c.pack)) {
          $n.remove(c.pack, iid);
          return true;
        }
      }
      if ($in(iid, self.st.wardrobe)) {
        $n.remove(self.st.wardrobe, iid);
        return true;
      }
      return false;
    },
    give_party: function (iid) {
      const self = this;
      let c;
      if ($T(wardrobe.is_clothes(self, iid))) {
        $n.append(self.st.wardrobe, iid);
        return $get($or(self.able(), () => self.party), 0);
      }
      for (const $65 of self.party) {
        c = $65;
        if (($T(c.alive) && $T(c.give(iid)))) {
          return c;
        }
      }
      for (const $66 of self.party) {
        c = $66;
        if ($T(c.give(iid))) {
          return c;
        }
      }
      return null;
    },
    living: function () {
      const self = this;
      return (($67) => {
        const $r = [];
        let c;
        for (const $68 of $67) {
          c = $68;
          if (!$T(c.alive)) continue;
          $r.push(c);
        }
        return $r;
      })(self.party);
    },
    able: function () {
      const self = this;
      return (($69) => {
        const $r = [];
        let c;
        for (const $70 of $69) {
          c = $70;
          if (!($T($attr(c, "able")))) continue;
          $r.push(c);
        }
        return $r;
      })(self.party);
    },
    item_name: function (iid) {
      const self = this;
      return ($in(iid, ITEMS) ? $get($get(ITEMS, iid), "name") : iid);
    },
    SLOTS: 6,
    save: $f(function (quiet = true, path = null) {
      const self = this;
      let time, f, e;
      if (!$T(self.st)) {
        return false;
      }
      path = ($T(path) ? path : self.save_path);
      try {
        time = $shell.time;
        self.st.saved_at = time.time();
        f = $shell.open((path + ".tmp"), "w");
        json.dump(self.st.to_json(), f);
        f.close();
        os.replace((path + ".tmp"), path);
        if (!$T(quiet)) {
          self.say("Game saved.", INK_DIM);
        }
        return true;
      } catch ($e) {
        if (!$caught($e, ["OSError"])) throw $e;
        e = $e;
        self.say($fmt1("Could not save: %s", e), INK_HI);
        return false;
      }
      return null;
    }, ["quiet", "path"]),
    has_save: function () {
      const self = this;
      return os.path.exists(self.save_path);
    },
    slot_path: function (n) {
      const self = this;
      let base;
      base = ($n.endswith(self.save_path, ".json") ? $slice(self.save_path, null, -5) : self.save_path);
      return $fmt("%s-%d.json", [base, n]);
    },
    slot_info: function (n) {
      const self = this;
      let time, f, where, lv, when, d;
      time = $shell.time;
      try {
        f = $shell.open(self.slot_path(n));
        d = json.load(f);
        f.close();
        where = $get($attr(self, "levels"), $get(d, "level")).name;
        lv = $b.max((($71) => {
          const $r = [];
          let c;
          for (const $72 of $71) {
            c = $72;
            $r.push($get(c, "level"));
          }
          return $r;
        })($get(d, "party")));
        when = time.strftime("%d %b %H:%M", time.localtime(d.get("saved_at", 0)));
        return $fmt("%s, level %d, %s", [where, lv, when]);
      } catch ($e) {
        if (!$caught($e, ["OSError", "ValueError", "KeyError", "TypeError"])) throw $e;
        return null;
      }
      return null;
    },
    any_slots: function () {
      const self = this;
      return (() => {
        let n;
        for (let $74 = 1, $74e = (self.SLOTS + 1); $74 < $74e; $74 += 1) {
          n = $74;
          if ($T(self.slot_info(n))) return true;
        }
        return false;
      })();
    },
    load: function (path = null) {
      const self = this;
      let ExploreMode, f, st;
      try {
        f = $shell.open(($T(path) ? path : self.save_path));
        st = State.from_json(json.load(f));
        f.close();
      } catch ($e) {
        if (!$caught($e, ["OSError", "ValueError", "KeyError", "TypeError"])) throw $e;
        return false;
      }
      if (!$in(st.level, $attr(self, "levels"))) {
        return false;
      }
      self.st = st;
      self.log = [];
      self.say($fmt1("Welcome back to %s.", self.level.name));
      ExploreMode = $req("modes").ExploreMode;
      self.replace_all(ExploreMode());
      self.mark_seen();
      return true;
    },
    new_game: function () {
      const self = this;
      let st, d, spec, lid, x, y, f, ExploreMode, c, k, v, iid;
      st = State();
      d = self.d;
      for (const $75 of d.PARTY) {
        spec = $75;
        c = Character.roll_new($get(spec, "name"), $get(spec, "race"), $get(spec, "cls"), self.rng);
        for (const $76 of rules.STATS) {
          k = $76;
          if ($in(k, spec)) {
            $setattr(c, k, $get(spec, k));
          }
        }
        for (const $77 of ["powers", "traits"]) {
          k = $77;
          if ($in(k, spec)) {
            $setattr(c, k, $b.list($get(spec, k)));
          }
        }
        for (const $78 of spec.get("set", $d([])).items()) {
          const $79 = $u($78);
          k = $79[0];
          v = $79[1];
          $setattr(c, k, json.loads(json.dumps(v)));
        }
        if ($T($get(rules.HOOKS, "start_hp"))) {
          c.maxhp = $get(rules.HOOKS, "start_hp")(c, self.rng);
        }
        {
          const $80 = $max2(c.maxhp, spec.get("hp", 0));
          c.maxhp = $80;
          c.hp = $80;
        }
        c.maxsp = c.sp_for_level(1);
        c.sp = c.maxsp;
        for (const $81 of spec.get("gear", self.kits.get(c.cls, []))) {
          iid = $81;
          c.give(iid);
          c.equip_item(($b.len(c.pack) - 1));
        }
        for (const $82 of spec.get("pack", [])) {
          iid = $82;
          c.give(iid);
        }
        $n.append(st.party, c);
      }
      st.gold = $getattr(d, "GOLD", 100);
      st.supplies = $dict($getattr(d, "SUPPLIES", $d([])));
      st.wardrobe = $b.list($getattr(d, "WARDROBE", $d([])).get("start", []));
      {
        const $83 = d.START;
        const $84 = $u($83);
        lid = $84[0];
        x = $84[1];
        y = $84[2];
        f = $84[3];
      }
      { const $85 = lid, $86 = x, $87 = y, $88 = f;
        st.level = $85;
        st.x = $86;
        st.y = $87;
        st.facing = $88;
      }
      self.st = st;
      self.log = [];
      ExploreMode = $req("modes").ExploreMode;
      self.replace_all(ExploreMode());
      self.mark_seen();
      self.save();
      return null;
    },
    light_radius: function () {
      const self = this;
      let L, sq, r, c;
      L = self.level;
      sq = L.sq(self.st.x, self.st.y);
      if ($T(sq.get("dark"))) {
        return 0.62;
      }
      if ($T(L.outdoor)) {
        return L.theme.get("light", 8.0);
      }
      r = L.theme.get("ambient", 1.25);
      if ((self.st.light_turns > 0)) {
        r = $max2(r, self.st.light_r);
      }
      for (const $89 of self.party) {
        c = $89;
        if (($T($attr(c, "able")) && $T(c.trait("sight")))) {
          r = $max2(r, c.trait("sight"));
        }
      }
      return r;
    },
    award_xp: function (amount, lines = null) {
      const self = this;
      let alive, share, c, text;
      alive = (($90) => {
        const $r = [];
        let c;
        for (const $91 of $90) {
          c = $91;
          if (!$T(c.alive)) continue;
          $r.push(c);
        }
        return $r;
      })(self.party);
      if (((amount <= 0) || !$T(alive))) {
        return null;
      }
      share = Math.floor(amount / $b.len(alive));
      for (const $92 of alive) {
        c = $92;
        c.xp = (c.xp + share);
      }
      text = $fmt1("Each of you gains %d experience.", share);
      if ((lines != null)) {
        $n.append(lines, text);
      } else {
        self.say(text);
      }
      return null;
    },
    look_at: function (X, Y) {
      const self = this;
      let L, sq, t, floor, ceil, sprite, locked, tex, solved;
      L = self.level;
      sq = L.sq(X, Y);
      t = L.theme;
      if ($T(sq.get("solid"))) {
        if ($T(sq.get("door"))) {
          locked = (($get(sq, "door") === "locked") && !($T(self.flag(self.sqkey(X, Y, ":open")))));
          tex = $or(($T(locked) ? null : sq.get("wall_open")), () => $or(sq.get("wall"), () => t.get(($T(locked) ? "locked" : "door"), "plain")));
        } else if ($T(sq.get("riddle"))) {
          solved = self.flag($or($get(sq, "riddle").get("flag"), () => self.sqkey(X, Y, ":open")));
          tex = $or(sq.get("wall"), () => t.get(($T(solved) ? "door" : "locked"), "plain"));
        } else if (($T(sq.get("secret")) && ((self.st.sight > 0) || $T(self.flag(self.sqkey(X, Y, ":found")))))) {
          tex = t.get("door", "plain");
        } else {
          tex = L.wall_texture(X, Y, sq);
        }
        return Look(true, tex);
      }
      if ($T(sq.get("dark"))) {
        return Look(false);
      }
      floor = $or(sq.get("floor"), () => t.get("floor"));
      if ((floor === "@stairs")) {
        floor = $or(t.get("stairs"), () => t.get("floor"));
      }
      ceil = sq.get("ceil", t.get("ceil"));
      sprite = sq.get("sprite");
      if (($T(sq.get("requires")) && !($T(self.flag($get(sq, "requires")))))) {
        sprite = null;
      } else if (($T(sq.get("chest")) && $T(self.flag(self.sqkey(X, Y, ":chest"))))) {
        sprite = sq.get("sprite_open", "chest_open");
      } else if (($T(sq.get("fight")) && (sq.get("sprite_after") != null) && $T(self.flag($or(sq.get("flag"), () => self.sqkey(X, Y, ":won")))))) {
        sprite = $or(sq.get("sprite_after"), () => null);
      } else if (($T(sq.get("unless")) && $T(self.flag($get(sq, "unless"))) && $in("sprite_after", sq))) {
        sprite = $or($get(sq, "sprite_after"), () => null);
      }
      return Look(false, null, floor, ceil, sprite);
    },
    draw_scene: $f(function (s, dim = null) {
      const self = this;
      let st, L, f, dx, dy, rx, ry, sx, sy, look, sky, fog, key;
      st = self.st;
      if ((st == null)) {
        s.rect(VX, VY, VW, VH, [0, 0, 0]);
        return null;
      }
      L = self.level;
      f = st.facing;
      {
        const $93 = $get(DIRS, f);
        const $94 = $u($93);
        dx = $94[0];
        dy = $94[1];
      }
      {
        const $95 = $get(DIRS, $modn((f + 1), 4));
        const $96 = $u($95);
        rx = $96[0];
        ry = $96[1];
      }
      { const $97 = st.x, $98 = st.y;
        sx = $97;
        sy = $98;
      }
      look = (k, x) => {
        return self.look_at($add($add(sx, $mul(dx, k)), $mul(rx, x)), $add($add(sy, $mul(dy, k)), $mul(ry, x)));
      };
      sky = null;
      if ($T(L.outdoor)) {
        key = [L.theme.get("sky_top", "#2c4c8c"), L.theme.get("sky_horizon", "#c4d4e0")];
        sky = self.skies.get(key);
        if ((sky == null)) {
          {
            const $99 = make_sky(VW, Math.floor(VH / 2), ...key);
            sky = $99;
            $set(self.skies, key, $99);
          }
        }
      }
      fog = rgb(L.theme.get("fog", "#000000"));
      $attr(self, "view").render(s, VX, VY, look, self.light_radius(), fog, sky);
      if ($T(L.theme.get("falling"))) {
        self.draw_falling(s, $get(L.theme, "falling"));
      }
      if ((dim != null)) {
        s.darken(VX, VY, VW, VH, dim);
      }
      return null;
    }, ["s", "dim"]),
    draw_falling: function (s, colour) {
      const self = this;
      let t, c, dark, rng, i, x0, speed, ph, sway, y, x, big;
      t = self.clock;
      c = rgb(colour);
      dark = scale(c, 0.6);
      rng = random.Random(11);
      for (let $100 = 0, $100e = 70; $100 < $100e; $100 += 1) {
        i = $100;
        x0 = rng.uniform(0, VW);
        speed = rng.uniform(10, 26);
        ph = rng.uniform(0, VH);
        sway = rng.uniform(2, 6);
        y = $mod($add(ph, $mul(t, speed)), VH);
        x = $mod($add(x0, $mul(math.sin(($mul(t, 0.8) + i)), sway)), VW);
        big = (rng.random() < 0.3);
        s.rect((VX + $b.int(x)), (VY + $b.int(y)), ($T(big) ? 2 : 1), 1, ($T(big) ? c : dark));
      }
      return null;
    },
    _build_base: function () {
      const self = this;
      let ch, s, hi, lo, rng, _, par, Image, roll, side, r, yy, x, y, xx, c;
      ch = self.chrome;
      s = Surface(W, H);
      if ($T($get(ch, "background"))) {
        s.put(0, 0, W, H, art.texture_panel(W, H, $get(ch, "background"), $get(ch, "bg_shade")));
      } else {
        s.put(0, 0, W, H, art.stone_panel(W, H, 3, ...$get(ch, "bg_colours")));
        s.darken(0, 0, W, H, $get(ch, "bg_shade"));
      }
      if ($T($get(ch, "frame"))) {
        s.put(8, 8, 344, 266, art.texture_panel(344, 266, $get(ch, "frame"), $get(ch, "frame_shade")));
      } else {
        s.put(8, 8, 344, 266, art.stone_panel(344, 266, 8, ...$get(ch, "frame_colours"), [10, 12, 10]));
      }
      { const $101 = rgb($get($get(ch, "bevel"), 0)), $102 = rgb($get($get(ch, "bevel"), 1));
        hi = $101;
        lo = $102;
      }
      s.bevel(8, 8, 344, 266, hi, lo, 2);
      s.bevel((VX - 2), (VY - 2), (VW + 4), (VH + 4), lo, hi, 2);
      s.bevel((NX - 2), (NY - 2), (NW + 4), (NH + 4), lo, hi, 1);
      rng = random.Random(4);
      for (let $103 = 0, $103e = ($T($get(ch, "moss")) ? 90 : 0); $103 < $103e; $103 += 1) {
        _ = $103;
        side = rng.randrange(4);
        if ((side === 0)) {
          { const $104 = rng.randrange(10, 350), $105 = rng.randrange(9, 17);
            x = $104;
            y = $105;
          }
        } else if ((side === 1)) {
          { const $106 = rng.randrange(10, 350), $107 = rng.randrange(((VY + VH) + 2), 272);
            x = $106;
            y = $107;
          }
        } else if ((side === 2)) {
          { const $108 = rng.randrange(9, 17), $109 = rng.randrange(10, 270);
            x = $108;
            y = $109;
          }
        } else {
          { const $110 = rng.randrange(((VX + VW) + 2), 350), $111 = rng.randrange(10, 270);
            x = $110;
            y = $111;
          }
        }
        r = rng.randint(1, 3);
        for (let $112 = $sub(y, r), $112e = ($add(y, r) + 1); $112 < $112e; $112 += 1) {
          yy = $112;
          for (let $113 = $sub(x, r), $113e = ($add(x, r) + 1); $113 < $113e; $113 += 1) {
            xx = $113;
            if ((((Math.pow((xx - x), 2) + Math.pow((yy - y), 2)) <= $mul(r, r)) && (rng.random() < 0.8))) {
              c = rng.choice(["#3e6a24", "#4e7a2c", "#2e5a1c", "#62903a"]);
              if ((!((((VX <= xx) && (xx < (VX + VW))) && ((VY <= yy) && (yy < (VY + VH))))) && !((((NX <= xx) && (xx < (NX + NW))) && ((NY <= yy) && (yy < (NY + NH))))))) {
                s.pixel(xx, yy, c);
              }
            }
          }
        }
      }
      par = art.parchment((PW - 12), (PH - 24), 5, ...$get(ch, "paper"));
      Image = $req("gfx").Image;
      s.blit(Image.from_pixels((PW - 12), (PH - 24), par), (PX + 6), (PY + 12));
      roll = Image.from_pixels(PW, 14, art.scroll_roll(PW, 14, ...$get(ch, "roller")));
      s.blit(roll, PX, PY);
      s.blit(roll, PX, ((PY + PH) - 14));
      s.rect(RX, RY, RW, RH, ROSTER_BG);
      s.bevel(RX, RY, RW, RH, rgb("#4a4658"), rgb("#08070a"), 2);
      s.rect((RX + 6), (RY + 17), (RW - 12), 1, rgb("#4a4030"));
      s.rect(NX, NY, NW, NH, [0, 0, 0]);
      self.base = $b.bytes(s.buf);
      return null;
    },
    draw_log: $f(function (s, lines = null, bottom = (TY + TH)) {
      const self = this;
      let n, show, y, i, text, col, age, c;
      lines = ((lines == null) ? self.log : lines);
      n = Math.floor((bottom - TY) / font.LINE);
      show = $slice(lines, -n);
      y = $sub(bottom, $mul($b.len(show), font.LINE));
      { let $114n = 0; for (const $114 of show) {
        i = $114n++;
        const $115 = $u($114);
        text = $115[0];
        col = $115[1];
        age = (($b.len(show) - 1) - i);
        c = ($T(col) ? col : ((age < 6) ? INK : mix(INK, INK_DIM, Math.min(1, ((age - 5) / 8)))));
        s.text(TX, y, text, c);
        y = $iadd(y, font.LINE);
      } }
      return null;
    }, ["s", "lines", "bottom"]),
    picture: $f(function (name) {
      const self = this;
      let hook;
      hook = self.hooks.get("art");
      return $or(($T(hook) ? hook(self, name) : hook), () => art.get(name));
    }, ["name"]),
    draw_menu: function (s, title, text, opts, sel, menu) {
      const self = this;
      let y, rects, room, top, i, tw, line, label, _, ok, hk, col, right;
      y = TY;
      if ($T(title)) {
        $K(s.text, s, [(TX + Math.floor(TW / 2)), y, title, INK_TITLE], {align: "center"});
        tw = font.width(title);
        s.rect(((TX + Math.floor(TW / 2)) - Math.floor(tw / 2)), (y + 10), tw, 1, INK_DIM);
        y = (y + (font.LINE + 5));
      }
      if ($T(text)) {
        for (const $117 of font.wrap(text, TW)) {
          line = $117;
          if ((y > ((TY + TH) - font.LINE))) {
            break;
          }
          s.text(TX, y, line, INK);
          y = (y + font.LINE);
        }
        y = (y + 5);
      }
      menu.text_end = y;
      rects = [];
      room = Math.floor(((TY + TH) - y) / font.LINE);
      if (((room <= 0) || !$T(opts))) {
        return rects;
      }
      top = menu.top;
      if ($lt(sel, top)) {
        top = sel;
      }
      if ((sel >= (top + room))) {
        top = ((sel - room) + 1);
      }
      top = $max2(0, $min2(top, Math.max(0, ($b.len(opts) - room))));
      menu.top = top;
      for (let $118 = top, $118e = Math.min($b.len(opts), (top + room)); $118 < $118e; $118 += 1) {
        i = $118;
        {
          const $119 = $get(opts, i);
          const $120 = $u($119);
          label = $120[0];
          _ = $120[1];
          ok = $120[2];
        }
        hk = menu.hotkey(i);
        col = ((i === sel) ? INK_HI : ($T(ok) ? INK : INK_DIM));
        if ((i === sel)) {
          s.rect((TX - 4), (y - 1), (TW + 8), font.LINE, rgb("#e8cc90"));
          s.text((TX - 2), y, font.RIGHT, INK_HI);
        }
        if ($T(hk)) {
          s.text((TX + 8), y, (hk + ")"), col);
        }
        if ($in("\t", label)) {
          {
            const $121 = $n.split(label, "\t", 1);
            const $122 = $u($121);
            label = $122[0];
            right = $122[1];
          }
          $K(s.text, s, [((TX + TW) - 10), y, right, col], {align: "right"});
        }
        s.text((TX + 22), y, label, col);
        $n.append(rects, [i, (TX - 4), (y - 1), ((TX + TW) + 4), ((y + font.LINE) - 1)]);
        y = (y + font.LINE);
      }
      if ((top > 0)) {
        s.text(((TX + TW) - 6), menu.text_end, font.UP, INK_DIM);
      }
      if (((top + room) < $b.len(opts))) {
        s.text(((TX + TW) - 6), ((TY + TH) - font.LINE), font.DOWN, INK_DIM);
      }
      return rects;
    },
    draw_roster: function (s, sel = null) {
      const self = this;
      let cols, x, t, y, over, i, c, hp, status, sp, col, who, bw, frac, st, ac;
      cols = [[(RX + 10), "#"], [(RX + 24), "Name"], [(RX + 150), w("class")], [(RX + 262), "Lv"], [(RX + 296), w("roster_ac")], [(RX + 330), w("roster_hits")], [(RX + ($T(self.hooks.get("roster_pts")) ? 420 : 428)), w("pts")], [(RX + 520), "Status"]];
      for (const $124 of cols) {
        const $125 = $u($124);
        x = $125[0];
        t = $125[1];
        s.text(x, (RY + 5), t, ROSTER_HEAD);
      }
      if (!$T(self.st)) {
        return null;
      }
      y = (RY + 21);
      over = $or(self.roster_override, () => $d([]));
      { let $126n = 0; for (const $126 of self.party) {
        i = $126n++;
        c = $126;
        {
          const $127 = over.get(i, [c.hp, c.status, c.sp]);
          const $128 = $u($127);
          hp = $128[0];
          status = $128[1];
          sp = $128[2];
        }
        if ((sel === i)) {
          s.rect((RX + 4), (y - 2), (RW - 8), 14, rgb("#3c3456"));
          s.frame((RX + 4), (y - 2), (RW - 8), 14, rgb("#8a7ab0"));
        }
        t = self.flash_rows.get(i, 0);
        if ((t > 0)) {
          s.rect((RX + 4), (y - 2), (RW - 8), 14, rgb("#801010"));
        }
        col = ROSTER_TXT;
        if ((status === "dead" || status === "stoned")) {
          col = rgb("#7a7480");
        } else if ((status === "poisoned")) {
          col = rgb("#9ae070");
        } else if ((status === "paralyzed" || status === "asleep")) {
          col = rgb("#80b0ff");
        } else if ((hp <= Math.floor(c.maxhp / 4))) {
          col = rgb("#ff8060");
        }
        s.text($get($get(cols, 0), 0), y, $b.str((i + 1)), ROSTER_HEAD);
        s.text($get($get(cols, 1), 0), y, c.name, col);
        who = $fmt("%s %s", [c.race, c.cls]);
        if ((font.width(who) > ($sub($get($get(cols, 3), 0), $get($get(cols, 2), 0)) - 4))) {
          who = c.cls;
        }
        s.text($get($get(cols, 2), 0), y, who, col);
        $K(s.text, s, [($get($get(cols, 3), 0) + 10), y, $b.str(c.level), col], {align: "right"});
        if ($T(self.hooks.get("roster_ac"))) {
          $K(s.text, s, [($get($get(cols, 4), 0) + 12), y, $get(self.hooks, "roster_ac")(c), col], {align: "right"});
        } else {
          ac = c.ac();
          $K(s.text, s, [($get($get(cols, 4), 0) + 12), y, ((ac > -10) ? $b.str(ac) : "LO"), col], {align: "right"});
        }
        $K(s.text, s, [($get($get(cols, 5), 0) + 28), y, $fmt("%d/%d", [hp, c.maxhp]), col], {align: "right"});
        bw = 42;
        frac = ((c.maxhp <= 0) ? 0 : Math.max(0, Math.min(1, (hp / c.maxhp))));
        s.rect(($get($get(cols, 5), 0) + 34), (y + 3), bw, 4, rgb("#3a1010"));
        s.rect(($get($get(cols, 5), 0) + 34), (y + 3), Math.trunc((bw * frac)), 4, ((frac > 0.5) ? rgb("#40c040") : ((frac > 0.25) ? rgb("#e0b020") : rgb("#e03020"))));
        if ($T(self.hooks.get("roster_pts"))) {
          s.text($get($get(cols, 6), 0), y, $get(self.hooks, "roster_pts")(c), col);
        } else if ($T(c.maxsp)) {
          $K(s.text, s, [($get($get(cols, 6), 0) + 28), y, $fmt("%d/%d", [sp, c.maxsp]), col], {align: "right"});
          frac = Math.max(0, Math.min(1, (sp / c.maxsp)));
          s.rect(($get($get(cols, 6), 0) + 34), (y + 3), bw, 4, rgb("#101a3a"));
          s.rect(($get($get(cols, 6), 0) + 34), (y + 3), Math.trunc((bw * frac)), 4, rgb("#5080ff"));
        }
        st = w(status);
        if (((status === "ok") && $T(c.can_level()))) {
          st = w("trainable");
        }
        s.text($get($get(cols, 7), 0), y, st, col);
        y = (y + 15);
      } }
      return null;
    },
    draw_nameplate: function (s, place = null) {
      const self = this;
      let text, letter, g, fx;
      if (!$T(self.st)) {
        text = ($T(place) ? place : "");
      } else {
        text = ($T(place) ? place : self.level.name);
      }
      $K(s.text, s, [(NX + Math.floor(NW / 2)), (NY + 3), text, rgb("#f0e6d0")], {align: "center"});
      if ($T(self.st)) {
        letter = $get(DIR_LETTERS, self.st.facing);
        s.rect((NX + 2), (NY + 1), 13, 13, rgb("#3a3020"));
        $K(s.text, s, [(NX + 9), (NY + 3), letter, rgb("#ffd860")], {align: "center"});
        g = $fmt("%s %d", [font.COIN, self.st.gold]);
        $K(s.text, s, [((NX + NW) - 4), (NY + 3), g, rgb("#ffd860")], {align: "right"});
        fx = (NX + 20);
        if (((self.st.light_turns > 0) && !$T(self.level.outdoor))) {
          s.text(fx, (NY + 3), "*", rgb("#ffb040"));
          fx = (fx + 8);
        }
        if ((self.st.sight > 0)) {
          s.text(fx, (NY + 3), "o", rgb("#a0d0ff"));
        }
      }
      return null;
    },
    render: function () {
      const self = this;
      let s, m, orn;
      s = self.s;
      s.put(0, 0, W, H, self.base);
      m = self.mode;
      m.draw(self, s);
      if ((self.view_flash > 0)) {
        if ((self.view_flash_col == null)) {
          $n.translate(s, VX, VY, VW, VH, $b.bytes((() => {
            const $r = [];
            let i;
            for (let $138 = 0, $138e = 256; $138 < $138e; $138 += 1) {
              i = $138;
              $r.push(Math.min(255, (i + 90)));
            }
            return $r;
          })()));
        } else {
          self.wash(s, self.view_flash_col);
        }
      }
      if ((!($T($getattr(m, "full", false))) && $T($get(self.chrome, "ornament")))) {
        orn = art.get($get(self.chrome, "ornament"));
        s.blit(orn, ((VX + Math.floor(VW / 2)) - Math.floor(orn.w / 2)), 0);
      }
      if (!($T($getattr(m, "full", false)))) {
        self.draw_nameplate(s, $getattr(m, "place", null));
      }
      self.draw_roster(s, $getattr(m, "roster_sel", null));
      self.dirty = false;
      return s;
    },
    frame: function () {
      const self = this;
      let s, layout;
      s = self.render();
      self.showing_portrait = $and(self.portrait, () => !($T($getattr(self.mode, "full", false))));
      if ($T(self.showing_portrait)) {
        layout = $req("layout");
        return layout.compose(self, s);
      }
      return s;
    },
    tap: function (x, y) {
      const self = this;
      let layout, p;
      if ($T(self.showing_portrait)) {
        layout = $req("layout");
        p = layout.to_wide(x, y);
        if ((p == null)) {
          return null;
        }
        {
          const $139 = p;
          const $140 = $u($139);
          x = $140[0];
          y = $140[1];
        }
      }
      if ((((0 <= x) && (x < W)) && ((0 <= y) && (y < H)))) {
        self.click(x, y);
      }
      return null;
    },
    key: function (k) {
      const self = this;
      if (!$T(self.modes)) {
        return null;
      }
      self.mode.key(self, k);
      self.dirty = true;
      return null;
    },
    click: function (x, y) {
      const self = this;
      if (!$T(self.modes)) {
        return null;
      }
      self.mode.click(self, x, y);
      self.dirty = true;
      return null;
    },
    music_for: function () {
      const self = this;
      let TitleMode, EndMode, GameOverMode, CombatMode, kinds, L;
      TitleMode = $req("modes").TitleMode;
      EndMode = $req("modes").EndMode;
      GameOverMode = $req("modes").GameOverMode;
      CombatMode = $req("combat").CombatMode;
      kinds = (($141) => {
        const $r = [];
        let m;
        for (const $142 of $141) {
          m = $142;
          $r.push($shell.type(m));
        }
        return $r;
      })(self.modes);
      if ((!$T(self.modes) || $in(TitleMode, kinds) || !$T(self.st))) {
        return "title";
      }
      if ($in(GameOverMode, kinds)) {
        return null;
      }
      if ($in(EndMode, kinds)) {
        return "victory";
      }
      if ((($143) => {
        let m;
        for (const $144 of $143) {
          m = $144;
          if ($isa(m, CombatMode)) return true;
        }
        return false;
      })(self.modes)) {
        return "combat";
      }
      L = self.level;
      return $or(L.spec.get("music"), () => ($T(L.outdoor) ? "town" : "dungeon"));
    },
    warm_jobs: function* () {
      const self = this;
      let L, t, walls, floors, ceils, sprites, sq, known, fog, _, kinds, k, w_, key;
      L = self.level;
      t = L.theme;
      walls = new $S([t.get("wall"), t.get("door"), t.get("locked")]);
      walls = $bits("|=", walls, (($145) => {
        const $r = new $S();
        let name, _;
        for (const $146 of $145) {
          const $147 = $u($146);
          name = $147[0];
          _ = $147[1];
          $r.add(name);
        }
        return $r;
      })(t.get("variants", [])));
      floors = new $S([t.get("floor"), t.get("stairs")]);
      ceils = new $S([t.get("ceil")]);
      sprites = new $S();
      for (const $148 of L.legend.values()) {
        sq = $148;
        w_ = sq.get("wall");
        walls = $bits("|=", walls, ((Array.isArray(w_)) ? new $S(w_) : new $S([w_])));
        if (($T(sq.get("floor")) && ($get(sq, "floor") !== "@stairs"))) {
          floors.add($get(sq, "floor"));
        }
        if ($T(sq.get("ceil"))) {
          ceils.add($get(sq, "ceil"));
        }
        for (const $149 of ["sprite", "sprite_after", "sprite_open"]) {
          key = $149;
          if ($T(sq.get(key))) {
            sprites.add($get(sq, key));
          }
        }
        if (($T(sq.get("chest")) && !($T(sq.get("sprite_open"))))) {
          sprites.add("chest_open");
        }
      }
      known = new $S(textures.names());
      walls = $b.sorted((($150) => {
        const $r = [];
        let x;
        for (const $151 of $150) {
          x = $151;
          if (!$in(x, known)) continue;
          $r.push(x);
        }
        return $r;
      })(walls), null, null);
      floors = $b.sorted((($152) => {
        const $r = [];
        let x;
        for (const $153 of $152) {
          x = $153;
          if (!$in(x, known)) continue;
          $r.push(x);
        }
        return $r;
      })(floors), null, null);
      ceils = ($T(L.outdoor) ? [] : $b.sorted((($154) => {
        const $r = [];
        let x;
        for (const $155 of $154) {
          x = $155;
          if (!$in(x, known)) continue;
          $r.push(x);
        }
        return $r;
      })(ceils), null, null));
      sprites = $b.sorted((($156) => {
        const $r = [];
        let x;
        for (const $157 of $156) {
          x = $157;
          if (!($in(x, art.names()))) continue;
          $r.push(x);
        }
        return $r;
      })(sprites), null, null);
      fog = L.theme.get("fog", "#000000");
      for (const $158 of $attr(self, "view").prepare(self.light_radius(), fog, walls, floors, ceils, sprites)) {
        _ = $158;
        yield null;
      }
      kinds = (($159) => {
        const $r = new $S();
        let _, groups, k, lo, hi;
        for (const $160 of $159) {
          const $161 = $u($160);
          _ = $161[0];
          groups = $161[1];
          for (const $162 of groups) {
            const $163 = $u($162);
            k = $163[0];
            lo = $163[1];
            hi = $163[2];
            $r.add(k);
          }
        }
        return $r;
      })(L.encounters);
      kinds = $bits("|=", kinds, (($164) => {
        const $r = new $S();
        let sq, k, n;
        for (const $165 of $164) {
          sq = $165;
          for (const $166 of sq.get("fight", [])) {
            const $167 = $u($166);
            k = $167[0];
            n = $167[1];
            $r.add(k);
          }
        }
        return $r;
      })(L.legend.values()));
      for (const $168 of $b.sorted(kinds, null, null)) {
        k = $168;
        if ($in(k, rules.MONSTERS)) {
          art.get($get($get(rules.MONSTERS, k), "art"));
          yield null;
        }
      }
      return null;
    },
    keep_warm: function (budget = 0.02) {
      const self = this;
      let want, time, end;
      if (!$T(self.st)) {
        return null;
      }
      want = [self.st.level, self.light_radius()];
      if (!$eq(want, self.warmed_for)) {
        self.warmed_for = want;
        self.warm = self.warm_jobs();
      }
      if ((self.warm == null)) {
        return null;
      }
      time = $shell.time;
      end = $add(time.perf_counter(), budget);
      try {
        while ($lt(time.perf_counter(), end)) {
          $shell.next(self.warm);
        }
      } catch ($e) {
        if (!$caught($e, ["StopIteration"])) throw $e;
        self.warm = null;
      }
      return null;
    },
    update: $f(function (dt) {
      const self = this;
      let k;
      self.clock = $iadd(self.clock, dt);
      self.keep_warm();
      if ($b.hasattr(self.sound, "tick")) {
        self.sound.music(self.music_for());
        self.sound.tick();
      }
      if (($T(self.st) && $T($get($attr(self, "levels"), self.st.level).theme.get("falling")) && ($b.int($mul(self.clock, 12)) !== $b.int($mul($sub(self.clock, dt), 12))))) {
        self.dirty = true;
      }
      if ((self.view_flash > 0)) {
        self.view_flash = $sub(self.view_flash, dt);
        self.dirty = true;
      }
      for (const $169 of $b.list(self.flash_rows)) {
        k = $169;
        { const $170 = self.flash_rows, $171 = k; $set($170, $171, $sub($get($170, $171), dt)); }
        if (($get(self.flash_rows, k) <= 0)) {
          $del(self.flash_rows, k);
        }
        self.dirty = true;
      }
      if ($T(self.modes)) {
        self.mode.update(self, dt);
      }
      return null;
    }, ["dt"]),
    flash: function (colour = null, t = 0.15) {
      const self = this;
      self.view_flash = t;
      self.view_flash_col = ($T(colour) ? rgb(colour) : null);
      return null;
    },
    wash: function (s, c) {
      const self = this;
      let buf, n, y, start, end, ch;
      buf = s.buf;
      n = Math.floor(VW / 2);
      for (let $172 = VY, $172e = (VY + VH); $172 < $172e; $172 += 1) {
        y = $172;
        start = ((((y * W) + VX) + (y & 1)) * 3);
        end = (start + (n * 6));
        for (let $173 = 0, $173e = 3; $173 < $173e; $173 += 1) {
          ch = $173;
          $put(buf, (start + ch), end, 6, $mul($b.bytes([$get(c, ch)]), n));
        }
      }
      return null;
    },
    hurt_flash: function (i) {
      const self = this;
      $set(self.flash_rows, i, 0.25);
      return null;
    },
    mark_seen: function () {
      const self = this;
      let st, L, seen, f, dx, dy, rx, ry, R, depth, nb, k, ox, oy, X, Y, side, sx, sy;
      st = self.st;
      L = self.level;
      seen = st.seen.setdefault(st.level, new $S());
      f = st.facing;
      {
        const $174 = $get(DIRS, f);
        const $175 = $u($174);
        dx = $175[0];
        dy = $175[1];
      }
      {
        const $176 = $get(DIRS, $modn((f + 1), 4));
        const $177 = $u($176);
        rx = $177[0];
        ry = $177[1];
      }
      R = self.light_radius();
      depth = Math.max(1, Math.trunc((R + 0.5)));
      if ($T(L.outdoor)) {
        depth = 6;
      }
      for (let $178 = 0, $178e = 4; $178 < $178e; $178 += 1) {
        nb = $178;
        {
          const $179 = $get(DIRS, nb);
          const $180 = $u($179);
          ox = $180[0];
          oy = $180[1];
        }
        seen.add($add($add($mul($add(st.y, oy), L.w), st.x), ox));
      }
      seen.add($add($mul(st.y, L.w), st.x));
      for (let $181 = 0, $181e = (depth + 1); $181 < $181e; $181 += 1) {
        k = $181;
        { const $182 = $add(st.x, $mul(dx, k)), $183 = $add(st.y, $mul(dy, k));
          X = $182;
          Y = $183;
        }
        if (!((((0 <= X) && $lt(X, L.w)) && ((0 <= Y) && $lt(Y, $attr(L, "h")))))) {
          break;
        }
        seen.add($add($mul(Y, L.w), X));
        for (const $184 of [-1, 1]) {
          side = $184;
          { const $185 = $add(X, $mul(rx, side)), $186 = $add(Y, $mul(ry, side));
            sx = $185;
            sy = $186;
          }
          if ((((0 <= sx) && $lt(sx, L.w)) && ((0 <= sy) && $lt(sy, $attr(L, "h"))))) {
            seen.add($add($mul(sy, L.w), sx));
          }
        }
        if ($T(L.sq(X, Y).get("solid"))) {
          break;
        }
      }
      return null;
    },
    turn: function (d) {
      const self = this;
      self.st.facing = $mod($add(self.st.facing, d), 4);
      self.mark_seen();
      return null;
    },
    walk: function (rel) {
      const self = this;
      let st, L, d, dx, dy, nx, ny, sq;
      st = self.st;
      L = self.level;
      d = $mod($add(st.facing, rel), 4);
      {
        const $187 = $get(DIRS, d);
        const $188 = $u($187);
        dx = $188[0];
        dy = $188[1];
      }
      { const $189 = $add(st.x, dx), $190 = $add(st.y, dy);
        nx = $189;
        ny = $190;
      }
      sq = L.sq(nx, ny);
      if (($T(sq.get("solid")) || $T(self.active(sq).get("block")))) {
        self.bump(nx, ny, self.active(sq), d);
        return null;
      }
      self.move_to(nx, ny);
      return null;
    },
    move_to: $f(function (x, y, facing = null, quiet = false) {
      const self = this;
      let st;
      st = self.st;
      st.prev = [st.x, st.y];
      { const $191 = x, $192 = y;
        st.x = $191;
        st.y = $192;
      }
      if ((facing != null)) {
        st.facing = facing;
      }
      if (!$T(quiet)) {
        self.sound.play("step");
      }
      self.mark_seen();
      self.after_step();
      return null;
    }, ["x", "y", "facing", "quiet"]),
    pass_through: function (wx, wy, d, what = "door") {
      const self = this;
      let dx, dy, bx, by, st;
      {
        const $193 = $get(DIRS, d);
        const $194 = $u($193);
        dx = $194[0];
        dy = $194[1];
      }
      { const $195 = $add(wx, dx), $196 = $add(wy, dy);
        bx = $195;
        by = $196;
      }
      if ($T(self.level.sq(bx, by).get("solid"))) {
        self.sound.play("bump");
        return null;
      }
      self.sound.play("door");
      st = self.st;
      st.prev = [st.x, st.y];
      { const $197 = bx, $198 = by;
        st.x = $197;
        st.y = $198;
      }
      self.mark_seen();
      self.after_step();
      return null;
    },
    bump: function (x, y, sq, d) {
      const self = this;
      let talk, fn, enter_shop;
      if ($T(sq.get("talk"))) {
        talk = $req("talk").talk;
        talk(self, sq);
        return null;
      }
      if ($T(sq.get("block"))) {
        fn = self.hooks.get(sq.get("hook"));
        if ($T(fn)) {
          fn(self, sq, (() => null));
        } else {
          self.sound.play("bump");
        }
        return null;
      }
      if ($T(sq.get("shop"))) {
        enter_shop = $req("town").enter_shop;
        enter_shop(self, sq);
        return null;
      }
      if (($T(sq.get("goto")) && !($T(sq.get("door"))))) {
        self.ask_goto(sq);
        return null;
      }
      if ($T(sq.get("hook"))) {
        fn = self.hooks.get($get(sq, "hook"));
        if ($T(fn)) {
          fn(self, sq, (() => null));
          return null;
        }
      }
      if ($T(sq.get("riddle"))) {
        self.riddle(x, y, sq, d);
        return null;
      }
      if ($T(sq.get("door"))) {
        if ((($get(sq, "door") === "locked") && !($T(self.flag(self.sqkey(x, y, ":open")))))) {
          self.locked_door(x, y, sq, d);
          return null;
        }
        self.pass_through(x, y, d);
        return null;
      }
      if ($T(sq.get("secret"))) {
        if (!($T(self.flag(self.sqkey(x, y, ":found"))))) {
          self.set_flag(self.sqkey(x, y, ":found"));
          self.say("The wall gives way: a hidden door!");
        }
        self.pass_through(x, y, d);
        return null;
      }
      if ($T(sq.get("msg_bump"))) {
        self.tell($get(sq, "msg_bump"));
      }
      self.sound.play("bump");
      return null;
    },
    ask_goto: function (sq) {
      const self = this;
      let lid, x, y, f, word, q;
      {
        const $199 = $get(sq, "goto");
        const $200 = $u($199);
        lid = $200[0];
        x = $200[1];
        y = $200[2];
        f = $200[3];
      }
      word = sq.get("stairs");
      if ($T(sq.get("ask"))) {
        q = $get(sq, "ask");
      } else if ((word === "down")) {
        q = "There are stairs going down here. Take them?";
      } else if ((word === "up")) {
        q = "There are stairs going up here. Take them?";
      } else {
        q = sq.get("ask", $fmt1("Go on to %s?", $get($attr(self, "levels"), lid).name));
      }
      self.yesno(q, (() => self.change_level(lid, x, y, f)));
      return null;
    },
    change_level: function (lid, x, y, f) {
      const self = this;
      let st, sq;
      self.sound.play("stairs");
      st = self.st;
      { const $201 = lid, $202 = x, $203 = y, $204 = f;
        st.level = $201;
        st.x = $202;
        st.y = $203;
        st.facing = $204;
      }
      st.prev = null;
      self.say($fmt1("You enter %s.", self.level.name), INK_TITLE);
      self.mark_seen();
      self.save();
      sq = self.level.sq(x, y);
      if (($T(sq.get("msg")) && !(($T(sq.get("once")) && $T(self.flag($K(self.sqkey, self, [], {what: ":msg"}))))))) {
        $K(self.arrive, self, [], {skip_goto: true});
      }
      return null;
    },
    after_step: function () {
      const self = this;
      let st, c, i, regen;
      st = self.st;
      st.steps = (st.steps + 1);
      if ((st.light_turns > 0)) {
        st.light_turns = (st.light_turns - 1);
        if ((st.light_turns === 0)) {
          self.say(w("light_out"), INK_DIM);
        }
      }
      if ((st.sight > 0)) {
        st.sight = (st.sight - 1);
        if ((st.sight === 0)) {
          self.say("Your truesight fades.", INK_DIM);
        }
      }
      if (($mod(st.steps, 6) === 0)) {
        for (const $207 of self.party) {
          c = $207;
          if (($T(c.alive) && $lt(c.sp, c.maxsp) && (c.status !== "paralyzed"))) {
            c.sp = (c.sp + 1);
          }
        }
      }
      if (($mod(st.steps, 4) === 0)) {
        for (const $208 of self.party) {
          c = $208;
          regen = c.trait("regen");
          if (($T(regen) && $T(c.alive) && $lt(c.hp, c.maxhp))) {
            c.hp = $min2(c.maxhp, $add(c.hp, regen));
          }
        }
      }
      if (($mod(st.steps, 5) === 0)) {
        { let $209n = 0; for (const $209 of self.party) {
          i = $209n++;
          c = $209;
          if ((c.status === "poisoned")) {
            c.hp = (c.hp - 1);
            self.hurt_flash(i);
            if ((c.hp <= 0)) {
              c.hp = 0;
              c.status = "dead";
              self.say(w("poison_kills", c.name), INK_HI);
              self.sound.play("die");
            }
          }
        } }
        if ($T(self.check_wipe())) {
          return null;
        }
      }
      if ($T(self.hooks.get("step"))) {
        $get(self.hooks, "step")(self);
      }
      self.arrive();
      return null;
    },
    check_wipe: function () {
      const self = this;
      let GameOverMode;
      if (!((($210) => {
        let c;
        for (const $211 of $210) {
          c = $211;
          if ($T($attr(c, "able"))) return true;
        }
        return false;
      })(self.party))) {
        if ($T(self.hooks.get("wipe"))) {
          $get(self.hooks, "wipe")(self);
          return true;
        }
        GameOverMode = $req("modes").GameOverMode;
        self.push(GameOverMode());
        return true;
      }
      return false;
    },
    arrive: $f(function (skip_goto = false) {
      const self = this;
      let st, L, sq, steps, fixed, fn;
      st = self.st;
      L = self.level;
      sq = self.active(L.sq(st.x, st.y));
      if ($T(sq.get("setflag"))) {
        self.set_flag($get(sq, "setflag"));
      }
      steps = [];
      if ($T(sq.get("spin"))) {
        st.facing = self.rng.randrange(4);
        self.mark_seen();
      }
      if ($T(sq.get("rad"))) {
        $n.append(steps, ((nxt) => self.ev_radiation(sq, nxt)));
      }
      if ($T(sq.get("trap"))) {
        $n.append(steps, ((nxt) => self.ev_trap(sq, nxt)));
      }
      if ($T(sq.get("msg"))) {
        $n.append(steps, ((nxt) => self.ev_msg(sq, nxt)));
      }
      if ($T(sq.get("teleport"))) {
        $n.append(steps, ((nxt) => self.ev_teleport(sq, nxt)));
      }
      fixed = false;
      if (($T(sq.get("fight")) && !($T(self.flag($or(sq.get("flag"), () => $K(self.sqkey, self, [], {what: ":won"}))))))) {
        fixed = true;
        $n.append(steps, ((nxt) => self.ev_fight(sq, nxt)));
      }
      if (($T(sq.get("chest")) && !($T(self.flag($K(self.sqkey, self, [], {what: ":chest"})))))) {
        $n.append(steps, ((nxt) => self.ev_chest(sq, nxt)));
      }
      if ($T(sq.get("fountain"))) {
        $n.append(steps, ((nxt) => self.ev_fountain(sq, nxt)));
      }
      if (($T(sq.get("item")) && !($T(self.flag($K(self.sqkey, self, [], {what: ":item"})))))) {
        $n.append(steps, ((nxt) => self.ev_item(sq, nxt)));
      }
      if (($T(sq.get("hook")) && !($T(sq.get("solid"))))) {
        fn = self.hooks.get($get(sq, "hook"));
        if ($T(fn)) {
          $n.append(steps, ((nxt) => fn(self, sq, nxt)));
        }
      }
      if (($T(sq.get("goto")) && !$T(skip_goto))) {
        $n.append(steps, ((nxt) => [self.ask_goto(sq), nxt()]));
      }
      if ((!$T(fixed) && !($T(sq.get("goto"))) && $T(L.rate) && $T(L.encounters))) {
        if ($lt(self.rng.random(), L.rate)) {
          $n.append(steps, ((nxt) => self.random_encounter(nxt)));
        }
      }
      self.run_chain(steps);
      return null;
    }, ["skip_goto"]),
    active: function (sq) {
      const self = this;
      if ((($T(sq.get("unless")) && $T(self.flag($get(sq, "unless")))) || ($T(sq.get("requires")) && !($T(self.flag($get(sq, "requires"))))))) {
        return (($215) => {
          const $r = new $D();
          let k, v;
          for (const $216 of $215) {
            const $217 = $u($216);
            k = $217[0];
            v = $217[1];
            if (!((k === "floor" || k === "ceil" || k === "dark" || k === "antimagic" || k === "solid" || k === "wall"))) continue;
            $r.set(k, v);
          }
          return $r;
        })(sq.items());
      }
      return sq;
    },
    run_chain: function (steps) {
      const self = this;
      let first, rest;
      if (!$T(steps)) {
        return null;
      }
      { const $218 = $get(steps, 0), $219 = $slice(steps, 1);
        first = $218;
        rest = $219;
      }
      first((() => self.run_chain(rest)));
      return null;
    },
    ev_msg: function (sq, nxt) {
      const self = this;
      let key;
      key = $K(self.sqkey, self, [], {what: ":msg"});
      if (($T(sq.get("once")) && $T(self.flag(key)))) {
        nxt();
        return null;
      }
      self.set_flag(key);
      if (($T(sq.get("flag")) && !($T(sq.get("fight"))))) {
        self.set_flag($get(sq, "flag"));
      }
      $K(self.tell, self, [$get(sq, "msg"), nxt], {title: sq.get("title", "")});
      return null;
    },
    ev_teleport: function (sq, nxt) {
      const self = this;
      let x, y, f, st;
      {
        const $222 = $get(sq, "teleport");
        const $223 = $u($222);
        x = $223[0];
        y = $223[1];
        f = $223[2];
      }
      self.sound.play("magic");
      self.flash("#c080ff", 0.2);
      st = self.st;
      { const $224 = x, $225 = y;
        st.x = $224;
        st.y = $225;
      }
      if ((f != null)) {
        st.facing = f;
      }
      self.mark_seen();
      if ($T(sq.get("tmsg"))) {
        self.say($get(sq, "tmsg"));
      }
      nxt();
      return null;
    },
    ev_trap: function (sq, nxt) {
      const self = this;
      let t, key, lines, i, c, l, dmg;
      t = $get(sq, "trap");
      key = $K(self.sqkey, self, [], {what: ":trap"});
      if (($T(t.get("once")) && $T(self.flag(key)))) {
        nxt();
        return null;
      }
      self.set_flag(key);
      self.sound.play("trap");
      lines = [t.get("msg", "A trap!")];
      { let $227n = 0; for (const $227 of self.party) {
        i = $227n++;
        c = $227;
        if (!$T(c.alive)) {
          continue;
        }
        dmg = roll(t.get("dmg", "1d6"), self.rng);
        if ($T(rules.save(c, "trap", self.rng))) {
          dmg = Math.floor(dmg / 2);
        }
        if ((dmg <= 0)) {
          continue;
        }
        self.hurt_flash(i);
        if ($T(c.take(dmg))) {
          $n.append(lines, w("is_killed", c.name));
        } else {
          $n.append(lines, $fmt("%s takes %d damage.", [c.name, dmg]));
        }
      } }
      for (const $228 of lines) {
        l = $228;
        self.say(l, INK_HI);
      }
      if ($T(self.check_wipe())) {
        return null;
      }
      self.tell($n.join("\n", lines), nxt);
      return null;
    },
    ev_radiation: function (sq, nxt) {
      const self = this;
      let cls, lines, i, c, l, dmg, note;
      cls = $get(sq, "rad");
      lines = [];
      { let $229n = 0; for (const $229 of self.party) {
        i = $229n++;
        c = $229;
        if ((!$T(c.alive) || $T(c.trait("rad_immune")))) {
          continue;
        }
        dmg = roll($fmt1("%dd6", cls), self.rng);
        if ($T(rules.save(c, "radiation", self.rng))) {
          dmg = Math.floor(dmg / 2);
        } else {
          c.radfail = (c.radfail + 1);
        }
        if ((dmg <= 0)) {
          continue;
        }
        self.hurt_flash(i);
        if ($T(c.take(dmg))) {
          $n.append(lines, w("rad_kills", c.name));
        } else {
          $n.append(lines, w("rad_hurt", c.name, dmg));
          if (((c.radfail >= 5) && $T($get(rules.HOOKS, "on_radiation")))) {
            c.radfail = 0;
            note = $get(rules.HOOKS, "on_radiation")(self, c);
            if ($T(note)) {
              $n.append(lines, note);
            }
          }
        }
      } }
      self.flash("#80ff40", 0.3);
      self.sound.play("trap");
      for (const $230 of lines) {
        l = $230;
        self.say(l, INK_HI);
      }
      if ($T(self.check_wipe())) {
        return null;
      }
      if (($T(lines) && $T(sq.get("rad_msg")) && !($T(self.flag($K(self.sqkey, self, [], {what: ":rad"})))))) {
        self.set_flag($K(self.sqkey, self, [], {what: ":rad"}));
        self.tell($add(($get(sq, "rad_msg") + "\n\n"), $n.join("\n", lines)), nxt);
        return null;
      }
      nxt();
      return null;
    },
    ev_item: function (sq, nxt) {
      const self = this;
      let iid, who, text;
      iid = $get(sq, "item");
      who = self.give_party(iid);
      if ($T(who)) {
        self.set_flag($K(self.sqkey, self, [], {what: ":item"}));
        self.sound.play("coin");
        text = sq.get("item_msg", $fmt1("You find %s.", self.item_name(iid)));
        self.say($fmt("%s takes the %s.", [who.name, self.item_name(iid)]));
        self.tell($add(text, $fmt1("\n\n%s takes it.", who.name)), nxt);
      } else {
        self.tell($fmt1("You find %s, but nobody has room to carry it.", self.item_name(iid)), nxt);
      }
      return null;
    },
    ev_fight: function (sq, nxt) {
      const self = this;
      let groups, kind, n, flag, won, go;
      groups = [];
      for (const $234 of $get(sq, "fight")) {
        const $235 = $u($234);
        kind = $235[0];
        n = $235[1];
        $n.append(groups, [kind, n]);
      }
      flag = $or(sq.get("flag"), () => $K(self.sqkey, self, [], {what: ":won"}));
      won = () => {
        self.set_flag(flag);
        if ($T(sq.get("after"))) {
          self.tell($get(sq, "after"), nxt);
        } else {
          nxt();
        }
        return null;
      };
      go = () => {
        $K(self.start_combat, self, [groups], {on_win: won, can_run: sq.get("run", true), fled_back: true});
        return null;
      };
      if ($T(sq.get("fight_msg"))) {
        self.tell($get(sq, "fight_msg"), go);
      } else {
        go();
      }
      return null;
    },
    random_encounter: function (nxt) {
      const self = this;
      let L, total, r, wt, groups, gs, kind, lo, hi;
      L = self.level;
      total = $b.sum((($238) => {
        const $r = [];
        let wt, _;
        for (const $239 of $238) {
          const $240 = $u($239);
          wt = $240[0];
          _ = $240[1];
          $r.push(wt);
        }
        return $r;
      })(L.encounters));
      r = self.rng.uniform(0, total);
      for (const $241 of L.encounters) {
        const $242 = $u($241);
        wt = $242[0];
        groups = $242[1];
        r = $sub(r, wt);
        if ((r <= 0)) {
          break;
        }
      }
      gs = [];
      for (const $243 of groups) {
        const $244 = $u($243);
        kind = $244[0];
        lo = $244[1];
        hi = $244[2];
        $n.append(gs, [kind, self.rng.randint(lo, hi)]);
      }
      $K(self.start_combat, self, [gs], {on_win: nxt});
      return null;
    },
    start_combat: $f(function (groups, on_win = null, can_run = true, fled_back = false) {
      const self = this;
      let CombatMode, mode, m;
      CombatMode = $req("combat").CombatMode;
      self.sound.play("fight");
      mode = $or($getattr(self.d, "COMBAT", null), () => CombatMode);
      m = self.push(mode(self, groups, on_win, can_run, fled_back));
      m.begin(self);
      return null;
    }, ["groups", "on_win", "can_run", "fled_back"]),
    ev_chest: function (sq, nxt) {
      const self = this;
      let ch, key, trapped, rogues, open_it, disarm, opts, pick;
      ch = $get(sq, "chest");
      key = $K(self.sqkey, self, [], {what: ":chest"});
      trapped = $and(ch.get("trap"), () => !($T(self.flag((key + "safe")))));
      rogues = (($247) => {
        const $r = [];
        let c;
        for (const $248 of $247) {
          c = $248;
          if (!($T(rules.skilled(c, "traps")))) continue;
          $r.push(c);
        }
        return $r;
      })(self.able());
      open_it = () => {
        let lines, gold, iid, l, who;
        if ($T(trapped)) {
          self.spring_chest_trap($get(ch, "trap"));
        }
        self.set_flag(key);
        lines = [];
        gold = roll(ch.get("gold", "0"), self.rng);
        if ($T(gold)) {
          self.st.gold = $iadd(self.st.gold, gold);
          $n.append(lines, w("chest_money", gold));
          self.award_xp($b.int($mul(gold, rules.GOLD_XP)), lines);
        }
        for (const $249 of ch.get("items", [])) {
          iid = $249;
          who = self.give_party(iid);
          if ($T(who)) {
            $n.append(lines, $fmt("%s takes the %s.", [who.name, self.item_name(iid)]));
          } else {
            $n.append(lines, $fmt1("There is a %s, but no one can carry it.", self.item_name(iid)));
          }
        }
        if (!$T(lines)) {
          $n.append(lines, "It is empty.");
        }
        if ($T(ch.get("msg"))) {
          $n.insert(lines, 0, $get(ch, "msg"));
        }
        self.sound.play("coin");
        for (const $250 of lines) {
          l = $250;
          self.say(l);
        }
        if ($T(self.check_wipe())) {
          return null;
        }
        self.tell($n.join("\n", lines), nxt);
        return null;
      };
      disarm = () => {
        let r, chance;
        r = $get(rogues, 0);
        chance = ((45 + $mul(r.level, 7)) + $mul(bonus(r.dx), 5));
        if (!($T(ch.get("trap")))) {
          self.tell($fmt1("%s finds no trap on the chest.", r.name), (() => self.ev_chest(sq, nxt)));
        } else if ((self.rng.randint(1, 100) <= chance)) {
          self.set_flag((key + "safe"));
          self.sound.play("menu");
          self.tell($fmt1("%s finds a trap and disarms it.", r.name), (() => self.ev_chest(sq, nxt)));
        } else if ((self.rng.randint(1, 100) <= 50)) {
          self.tell($fmt1("%s fumbles, and the trap goes off!", r.name), (() => [self.set_flag((key + "safe")), self.spring_chest_trap($get(ch, "trap")), self.ev_chest(sq, nxt)]));
        } else {
          self.tell($fmt1("%s can't make sense of the mechanism.", r.name), (() => self.ev_chest(sq, nxt)));
        }
        return null;
      };
      opts = [["Open it", "open"]];
      if ($T(rogues)) {
        $n.append(opts, [$fmt1("%s checks it for traps", $get(rogues, 0).name), "disarm"]);
      }
      $n.append(opts, ["Leave it", "leave"]);
      pick = (v) => {
        if ((v === "open")) {
          open_it();
        } else if ((v === "disarm")) {
          disarm();
        } else {
          nxt();
        }
        return null;
      };
      $K(self.ask, self, ["A Chest", opts, pick, ch.get("look", "There is a chest here.")], {on_cancel: nxt});
      return null;
    },
    spring_chest_trap: function (kind) {
      const self = this;
      let i, c, dmg;
      self.sound.play("trap");
      if ((kind === "poison")) {
        self.say("A cloud of green gas bursts from the chest!", INK_HI);
        { let $252n = 0; for (const $252 of self.party) {
          i = $252n++;
          c = $252;
          if (($T(c.alive) && !($T(rules.save(c, "poison", self.rng))))) {
            c.status = "poisoned";
            self.hurt_flash(i);
            self.say(w("is_poisoned", c.name), INK_HI);
          }
        } }
      } else {
        self.say("The chest explodes!", INK_HI);
        { let $253n = 0; for (const $253 of self.party) {
          i = $253n++;
          c = $253;
          if ($T(c.alive)) {
            dmg = roll("2d6", self.rng);
            self.hurt_flash(i);
            if ($T(c.take(dmg))) {
              self.say(w("is_killed", c.name), INK_HI);
            }
          }
        } }
      }
      return null;
    },
    ev_fountain: function (sq, nxt) {
      const self = this;
      let kind, drink;
      kind = $get(sq, "fountain");
      drink = () => {
        let lines, i, c, text;
        lines = [];
        if ((kind === "heal" || kind === "mana" || kind === "cure")) {
          self.sound.play("heal");
        }
        { let $254n = 0; for (const $254 of self.party) {
          i = $254n++;
          c = $254;
          if (!$T(c.alive)) {
            continue;
          }
          if ((kind === "heal")) {
            c.hp = c.maxhp;
          } else if ((kind === "mana")) {
            c.sp = c.maxsp;
          } else if ((kind === "cure")) {
            if ($in(c.status, ["poisoned", "paralyzed", "asleep"])) {
              c.status = "ok";
            }
          } else if ((kind === "poison")) {
            c.status = "poisoned";
            self.hurt_flash(i);
          }
        } }
        text = sq.get("drink", $get($d(["heal", "The water is cool and sweet. Your wounds close.", "mana", "The water tingles. Your minds are clear and full of power.", "cure", "The water burns, then soothes. You feel clean.", "poison", "The water is foul! Your stomachs knot."]), kind));
        self.say(text);
        self.tell(text, nxt);
        return null;
      };
      self.yesno(sq.get("look", "A fountain bubbles here. Drink from it?"), drink, nxt);
      return null;
    },
    locked_door: function (x, y, sq, d) {
      const self = this;
      let key, rogues, strong, opts, pick;
      if (($T(self.hooks.get("locked_door")) && $T($get(self.hooks, "locked_door")(self, x, y, sq, d)))) {
        return null;
      }
      key = sq.get("key", "");
      if (($T(key) && $T(self.has_item(key)))) {
        self.set_flag(self.sqkey(x, y, ":open"));
        self.say($fmt1("You unlock the door with the %s.", self.item_name(key)));
        self.sound.play("door");
        self.pass_through(x, y, d);
        return null;
      }
      if ($T(key)) {
        self.sound.play("bump");
        self.tell(sq.get("locked_msg", $fmt1("The door is locked. It needs a %s.", self.item_name(key))));
        return null;
      }
      rogues = (($255) => {
        const $r = [];
        let c;
        for (const $256 of $255) {
          c = $256;
          if (!($T(rules.skilled(c, "locks")))) continue;
          $r.push(c);
        }
        return $r;
      })(self.able());
      strong = $b.max(self.able(), ((c) => c.st), null);
      opts = [];
      if ($T(rogues)) {
        $n.append(opts, [$fmt1("%s picks the lock", $get(rogues, 0).name), "pick"]);
      }
      if ($T(strong)) {
        $n.append(opts, [$fmt1("%s forces it", strong.name), "force"]);
      }
      $n.append(opts, ["Leave it", "leave"]);
      pick = (v) => {
        let r, c, dmg;
        if ((v === "pick")) {
          r = $get(rogues, 0);
          if ((self.rng.randint(1, 100) <= ((40 + $mul(r.level, 8)) + $mul(bonus(r.dx), 5)))) {
            self.set_flag(self.sqkey(x, y, ":open"));
            self.say($fmt1("%s picks the lock.", r.name));
            self.pass_through(x, y, d);
          } else {
            self.say($fmt1("%s can't pick the lock.", r.name));
            self.sound.play("bump");
          }
        } else if ((v === "force")) {
          c = strong;
          if ((self.rng.randint(1, 100) <= ((c.st - 7) * 6))) {
            self.set_flag(self.sqkey(x, y, ":open"));
            self.say($fmt1("%s breaks the door open!", c.name));
            self.pass_through(x, y, d);
          } else {
            dmg = self.rng.randint(1, 3);
            c.hp = $max2(1, $sub(c.hp, dmg));
            self.hurt_flash($n.index(self.party, c));
            self.say($fmt1("%s bruises a shoulder on the door.", c.name));
            self.sound.play("bump");
          }
        }
        return null;
      };
      $K(self.ask, self, ["A Locked Door", opts, pick, "The door is locked."], {on_cancel: (() => null)});
      return null;
    },
    riddle: function (x, y, sq, d) {
      const self = this;
      let r, flag, answer;
      r = $get(sq, "riddle");
      flag = $or(r.get("flag"), () => self.sqkey(x, y, ":open"));
      if ($T(self.flag(flag))) {
        self.pass_through(x, y, d);
        return null;
      }
      answer = (text) => {
        let a;
        a = $n.join("", (($258) => {
          const $r = [];
          let ch;
          for (const $259 of $258) {
            ch = $259;
            if (!($T($n.isalnum(ch)))) continue;
            $r.push(ch);
          }
          return $r;
        })($n.lower(text)));
        if ($in(a, (($260) => {
          const $r = [];
          let s;
          for (const $261 of $260) {
            s = $261;
            $r.push($n.join("", (($262) => {
              const $r = [];
              let ch;
              for (const $263 of $262) {
                ch = $263;
                if (!($T($n.isalnum(ch)))) continue;
                $r.push(ch);
              }
              return $r;
            })($n.lower(s))));
          }
          return $r;
        })($get(r, "a")))) {
          self.set_flag(flag);
          self.sound.play("magic");
          self.tell(r.get("right", "The door swings open."));
        } else {
          self.sound.play("bump");
          self.tell(r.get("wrong", "Nothing happens."));
        }
        return null;
      };
      self.push($K(TextInput, null, [r.get("title", "A Voice Speaks"), $get(r, "q"), answer], {maxlen: 20, on_cancel: (() => null)}));
      return null;
    },
    search: function () {
      const self = this;
      let L, best, found, rel, x, y, sq;
      if ($T(self.hooks.get("search"))) {
        $get(self.hooks, "search")(self);
        self.after_step();
        return null;
      }
      L = self.level;
      best = $b.max((($264) => {
        const $r = [];
        let c;
        for (const $265 of $264) {
          c = $265;
          $r.push($add(c.lk, ($T(rules.skilled(c, "search")) ? $mul(c.level, 2) : 0)));
        }
        return $r;
      })(self.able()), null, 0);
      found = false;
      for (const $266 of [0, 1, 3]) {
        rel = $266;
        {
          const $267 = self.ahead(1, rel);
          const $268 = $u($267);
          x = $268[0];
          y = $268[1];
        }
        sq = L.sq(x, y);
        if (($T(sq.get("secret")) && !($T(self.flag(self.sqkey(x, y, ":found")))))) {
          if ((self.rng.randint(1, 30) <= (best + 6))) {
            self.set_flag(self.sqkey(x, y, ":found"));
            found = true;
          }
        }
      }
      if ($T(found)) {
        self.sound.play("magic");
        self.say("You find a hidden door!", INK_HI);
      } else {
        self.say("You search the walls and find nothing.");
      }
      self.after_step();
      return null;
    },
    antimagic: function () {
      const self = this;
      return self.level.sq(self.st.x, self.st.y).get("antimagic");
    },
    cast_menu: function () {
      const self = this;
      let casters, pick_caster;
      if ($T(self.hooks.get("cast_menu"))) {
        $get(self.hooks, "cast_menu")(self);
        return null;
      }
      casters = (($269) => {
        const $r = [];
        let i, c;
        for (const $270 of $269) {
          const $271 = $u($270);
          i = $271[0];
          c = $271[1];
          if (!(($T($attr(c, "able")) && $T(c.spells())))) continue;
          $r.push([i, c]);
        }
        return $r;
      })($b.enumerate(self.party));
      if (!$T(casters)) {
        self.say(w("none_cast"));
        return null;
      }
      pick_caster = (i) => {
        let c, opts, sid, sp, usable;
        c = $get(self.party, i);
        opts = [];
        for (const $272 of c.spells()) {
          sid = $272;
          sp = $get(SPELLS, sid);
          usable = $in($get(sp, "effect"), ["heal", "cure", "light", "locate", "phase", "recall", "sight", "raise"]);
          $n.append(opts, [$fmt("%s\t%d %s", [$get(sp, "name"), $get(sp, "sp"), w("sp")]), sid, ($T(usable) ? $ge(c.sp, $get(sp, "sp")) : usable)]);
        }
        $K(self.ask, self, [$fmt("%s %s", [c.name, w("casts")]), opts, ((sid) => self.pick_target(i, sid)), $fmt("%d of %d %s.", [c.sp, c.maxsp, w("points")])], {on_cancel: (() => null), roster_sel: i});
        return null;
      };
      if (($b.len(casters) === 1)) {
        pick_caster($get($get(casters, 0), 0));
      } else {
        $K(self.ask, self, [w("who_casts"), (($275) => {
          const $r = [];
          let i, c;
          for (const $276 of $275) {
            const $277 = $u($276);
            i = $277[0];
            c = $277[1];
            $r.push([$fmt("%s (%d %s)", [c.name, c.sp, w("sp")]), i]);
          }
          return $r;
        })(casters), pick_caster], {on_cancel: (() => null)});
      }
      return null;
    },
    pick_target: function (ci, sid) {
      const self = this;
      let sp;
      sp = $get(SPELLS, sid);
      if (($get(sp, "target") === "ally")) {
        $K(self.ask, self, [($get(sp, "name") + " on whom?"), (($279) => {
          const $r = [];
          let j, c;
          for (const $280 of $279) {
            const $281 = $u($280);
            j = $281[0];
            c = $281[1];
            $r.push([c.name, j, true]);
          }
          return $r;
        })($b.enumerate(self.party)), ((j) => self.cast_out(ci, sid, j))], {on_cancel: (() => null)});
      } else {
        self.cast_out(ci, sid, null);
      }
      return null;
    },
    cast_out: $f(function (ci, sid, target, free = false, power = null) {
      const self = this;
      let c, sp, lvl, e, spell_colour, st, whom, t, n, lid, x, y, f;
      c = $get(self.party, ci);
      sp = $get(SPELLS, sid);
      if (!$T(free)) {
        if ($lt(c.sp, $get(sp, "sp"))) {
          self.say(w("too_few", c.name));
          return null;
        }
        c.sp = $sub(c.sp, $get(sp, "sp"));
      }
      lvl = ($T(power) ? power : c.level);
      if ($T(self.antimagic())) {
        self.say(w("fizzle"), INK_HI);
        self.sound.play("bump");
        return null;
      }
      e = $get(sp, "effect");
      self.sound.play(((e === "heal" || e === "cure" || e === "raise") ? "heal" : "spell"));
      spell_colour = $req("combat").spell_colour;
      self.flash(spell_colour(sp), 0.35);
      st = self.st;
      if ((e === "heal")) {
        whom = ((target != null) ? [$get(self.party, target)] : self.party);
        for (const $282 of whom) {
          t = $282;
          if ($T(t.alive)) {
            n = $add(roll($get(sp, "dice"), self.rng), $mul(lvl, sp.get("per", 0)));
            t.hp = $min2(t.maxhp, $add(t.hp, n));
          }
        }
        self.say($fmt("%s %s %s.", [c.name, w("casts"), $get(sp, "name")]));
      } else if ((e === "cure")) {
        t = $get(self.party, target);
        if ($in(t.status, ["poisoned", "paralyzed", "asleep"])) {
          t.status = "ok";
          self.say(w("is_cured", t.name));
        } else {
          self.say($fmt1("%s needed no cure.", t.name));
        }
      } else if ((e === "raise")) {
        t = $get(self.party, target);
        if ((t.status === "dead")) {
          t.status = "ok";
          t.hp = 1;
          self.say($fmt1("%s draws breath again!", t.name), INK_HI);
        } else {
          self.say($fmt1("%s is not dead.", t.name));
        }
      } else if ((e === "light")) {
        st.light_r = $get(sp, "light");
        st.light_turns = $add($get(sp, "turns"), $mul(lvl, 20));
        self.say("Light blooms around the party.");
      } else if ((e === "sight")) {
        st.sight = $add($get(sp, "turns"), $mul(lvl, 10));
        self.say("Your eyes see through deceit and stone.");
      } else if ((e === "locate")) {
        self.locate();
      } else if ((e === "phase")) {
        self.phase();
      } else if ((e === "recall")) {
        if ($T(self.level.outdoor)) {
          self.say("You are already in the open air.");
        } else {
          {
            const $283 = self.d.START;
            const $284 = $u($283);
            lid = $284[0];
            x = $284[1];
            y = $284[2];
            f = $284[3];
          }
          self.say("The world spins away...");
          self.change_level(lid, x, y, f);
        }
      }
      self.mark_seen();
      return null;
    }, ["ci", "sid", "target", "free", "power"]),
    locate: function () {
      const self = this;
      let st, L, seen, y, depth, where, x;
      st = self.st;
      L = self.level;
      seen = st.seen.setdefault(st.level, new $S());
      for (let $285 = (st.y - 4), $285e = (st.y + 5); $285 < $285e; $285 += 1) {
        y = $285;
        for (let $286 = (st.x - 4), $286e = (st.x + 5); $286 < $286e; $286 += 1) {
          x = $286;
          if ((((0 <= x) && (x < L.w)) && ((0 <= y) && (y < $attr(L, "h"))))) {
            seen.add(($mul(y, L.w) + x));
          }
        }
      }
      depth = L.depth;
      where = ($T(depth) ? $fmt1("%d below the town", depth) : "above ground");
      $K(self.tell, self, [$fmt("You are in %s, %s.\n\nYou stand %d squares east and %d squares north of the south-west corner, facing %s.\n\nThe halls around you are now on your map.", [L.name, where, st.x, (($attr(L, "h") - 1) - st.y), $get(DIR_NAMES, st.facing)])], {title: "Seeker"});
      return null;
    },
    phase: function () {
      const self = this;
      let L, x, y, bx, by, sq;
      L = self.level;
      {
        const $288 = self.ahead(1);
        const $289 = $u($288);
        x = $289[0];
        y = $289[1];
      }
      {
        const $290 = self.ahead(2);
        const $291 = $u($290);
        bx = $291[0];
        by = $291[1];
      }
      sq = L.sq(x, y);
      if (!($T(sq.get("solid")))) {
        self.say("There is no wall in front of you.");
        return null;
      }
      if (($T(L.spec.get("nophase")) || !((((0 < x) && (x < (L.w - 1))) && ((0 < y) && (y < ($attr(L, "h") - 1))))) || $T(L.sq(bx, by).get("solid")) || $T(sq.get("shop")) || $T(sq.get("riddle")))) {
        self.say("The wall resists your magic.");
        return null;
      }
      self.say("You step through the solid stone.");
      $K(self.move_to, self, [bx, by], {quiet: true});
      return null;
    },
    use_item: function (ci, pi, then = null) {
      const self = this;
      let c, iid, it, use, n, sp;
      c = $get(self.party, ci);
      iid = $get(c.pack, pi);
      it = $get(ITEMS, iid);
      use = it.get("use");
      if (($T(self.hooks.get("use_item")) && $T($get(self.hooks, "use_item")(self, ci, pi)))) {
        return null;
      }
      if (!($T($attr(c, "able")))) {
        self.say($fmt1("%s cannot do that now.", c.name));
        return null;
      }
      if ((use === "heal")) {
        $n.pop(c.pack, pi);
        n = roll(it.get("amount", "2d8"), self.rng);
        c.hp = $min2(c.maxhp, $add(c.hp, n));
        self.sound.play("heal");
        self.say($fmt("%s %s the %s.", [c.name, it.get("verb", "uses"), $get(it, "name")]));
      } else if ((use === "cure")) {
        $n.pop(c.pack, pi);
        if ($in(c.status, ["poisoned", "paralyzed"])) {
          c.status = "ok";
        }
        self.sound.play("heal");
        self.say($fmt("%s %s the %s.", [c.name, it.get("verb", "uses"), $get(it, "name")]));
      } else if ((use === "light")) {
        if ($T(self.level.outdoor)) {
          self.say(w("too_bright"));
          return null;
        }
        $n.pop(c.pack, pi);
        self.st.light_r = it.get("light", 3.0);
        self.st.light_turns = it.get("turns", 120);
        self.say($fmt("%s %s the %s.", [c.name, it.get("verb", "uses"), $n.lower($get(it, "name"))]));
        self.mark_seen();
      } else if ((use === "spell")) {
        sp = $get(SPELLS, $get(it, "spell"));
        if ($in($get(sp, "effect"), ["damage", "sleep", "turn", "ward", "bless", "smite"])) {
          self.say("That scroll is for fighting.");
          return null;
        }
        $n.pop(c.pack, pi);
        self.say($fmt("%s %s the %s.", [c.name, it.get("verb", "uses"), $get(it, "name")]));
        $K(self.cast_out, self, [ci, $get(it, "spell"), ci], {free: true, power: 5});
      } else {
        self.say($fmt("%s can't use the %s like that.", [c.name, $get(it, "name")]));
        return null;
      }
      if ($T(then)) {
        then();
      }
      return null;
    },
    victory: function (pages) {
      const self = this;
      let EndMode;
      EndMode = $req("modes").EndMode;
      self.st.won = true;
      self.save();
      self.sound.play("win");
      self.push(EndMode(pages));
      return null;
    },
  });
  Game.$made.$class = Game;
  Game.$called = "Game";
  $M.Game = Game;
  wardrobe = $req("wardrobe");
  $M.wardrobe = wardrobe;
},
gfx($req, $M) {
  const $shell = $req("shell");
  let _font, BAYER4, bayer, rgb, mix, scale, ramp, Image, Surface;
  _font = $req("font");
  $M._font = _font;
  BAYER4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  $M.BAYER4 = BAYER4;
  bayer = (x, y) => {
    return (($get($get(BAYER4, (y & 3)), (x & 3)) + 0.5) / 16.0);
  };
  $M.bayer = bayer;
  rgb = (c) => {
    if (Array.isArray(c)) {
      return c;
    }
    c = $n.lstrip(c, "#");
    return [$b.int($slice(c, 0, 2), 16), $b.int($slice(c, 2, 4), 16), $b.int($slice(c, 4, 6), 16)];
  };
  $M.rgb = rgb;
  mix = (a, b, t) => {
    { const $1 = rgb(a), $2 = rgb(b);
      a = $1;
      b = $2;
    }
    return $b.tuple((() => {
      const $r = [];
      let i;
      for (let $4 = 0, $4e = 3; $4 < $4e; $4 += 1) {
        i = $4;
        $r.push(Math.max(0, Math.min(255, Math.trunc(($add($get(a, i), $mul($sub($get(b, i), $get(a, i)), t)) + 0.5)))));
      }
      return $r;
    })());
  };
  $M.mix = mix;
  scale = (c, f) => {
    c = rgb(c);
    return $b.tuple((($5) => {
      const $r = [];
      let v;
      for (const $6 of $5) {
        v = $6;
        $r.push(Math.max(0, Math.min(255, Math.trunc(($mul(v, f) + 0.5)))));
      }
      return $r;
    })(c));
  };
  $M.scale = scale;
  ramp = $f((...stops) => {
    const _by_name = $rest(stops);
    let n, out, i, t, j;
    n = _by_name.get("n", null);
    stops = (($7) => {
      const $r = [];
      let s;
      for (const $8 of $7) {
        s = $8;
        $r.push(rgb(s));
      }
      return $r;
    })(stops);
    if (((n == null) || (n === $b.len(stops)))) {
      return stops;
    }
    out = [];
    for (let $9 = 0, $9e = n; $9 < $9e; $9 += 1) {
      i = $9;
      t = ((i / (n - 1)) * ($b.len(stops) - 1));
      j = Math.min(Math.trunc(t), ($b.len(stops) - 2));
      $n.append(out, mix($get(stops, j), $get(stops, (j + 1)), (t - j)));
    }
    return out;
  }, [], "last");
  $M.ramp = ramp;
  Image = $class("Image", null, {
    __init__: $f(function (w, h, rows) {
      const self = this;
      { const $10 = w, $11 = h, $12 = rows;
        self.w = $10;
        self.h = $11;
        self.rows = $12;
      }
      return null;
    }, ["w", "h", "rows"]),
    pixels: function () {
      const self = this;
      let px, y, runs, x0, b, i;
      px = $mul([null], $mul(self.w, $attr(self, "h")));
      { let $14n = 0; for (const $14 of $attr(self, "rows")) {
        y = $14n++;
        runs = $14;
        for (const $15 of runs) {
          const $16 = $u($15);
          x0 = $16[0];
          b = $16[1];
          for (let $17 = 0, $17e = Math.floor($b.len(b) / 3); $17 < $17e; $17 += 1) {
            i = $17;
            $set(px, ($add($mul(y, self.w), x0) + i), [$get(b, (3 * i)), $get(b, ((3 * i) + 1)), $get(b, ((3 * i) + 2))]);
          }
        }
      } }
      return px;
    },
    scaled: function (nw, nh) {
      const self = this;
      let src, w, h, xs, out, y, sy;
      { const $18 = Math.max(1, $b.int(nw)), $19 = Math.max(1, $b.int(nh));
        nw = $18;
        nh = $19;
      }
      src = self.pixels();
      { const $20 = self.w, $21 = $attr(self, "h");
        w = $20;
        h = $21;
      }
      xs = (() => {
        const $r = [];
        let x;
        for (let $23 = 0, $23e = nw; $23 < $23e; $23 += 1) {
          x = $23;
          $r.push(Math.min((w - 1), Math.trunc(($mul((x + 0.5), w) / nw))));
        }
        return $r;
      })();
      out = [];
      for (let $24 = 0, $24e = nh; $24 < $24e; $24 += 1) {
        y = $24;
        sy = $mul(Math.min((h - 1), Math.trunc(($mul((y + 0.5), h) / nh))), w);
        $n.extend(out, (($25) => {
          const $r = [];
          let sx;
          for (const $26 of $25) {
            sx = $26;
            $r.push($get(src, $add(sy, sx)));
          }
          return $r;
        })(xs));
      }
      return Image.from_pixels(nw, nh, out);
    },
    flipped: function () {
      const self = this;
      let px, w, out, y, row;
      px = self.pixels();
      w = self.w;
      out = [];
      for (let $27 = 0, $27e = $attr(self, "h"); $27 < $27e; $27 += 1) {
        y = $27;
        row = $slice(px, $mul(y, w), $mul((y + 1), w));
        $n.extend(out, $b.reversed(row));
      }
      return Image.from_pixels(w, $attr(self, "h"), out);
    },
    shaded: function (f, fog = [0, 0, 0], dither = true) {
      const self = this;
      let px, w, steps, out, i, c, t, k, ff;
      if ((f >= 0.999)) {
        return self;
      }
      fog = rgb(fog);
      px = self.pixels();
      w = self.w;
      steps = 8;
      out = [];
      { let $28n = 0; for (const $28 of px) {
        i = $28n++;
        c = $28;
        if ((c == null)) {
          $n.append(out, null);
          continue;
        }
        if ($T(dither)) {
          t = $mul(f, steps);
          k = $b.int(t);
          if (((t - k) > bayer($modn(i, w), Math.floor(i / w)))) {
            k = (k + 1);
          }
          ff = Math.min(1.0, (k / steps));
        } else {
          ff = f;
        }
        $n.append(out, mix(fog, c, ff));
      } }
      return Image.from_pixels(w, $attr(self, "h"), out);
    },
  });
  Image.from_pixels = function (w, h, px) {
      const cls = this;
      let rows, y, base, runs, x, x0, parts;
      rows = [];
      for (let $13 = 0, $13e = h; $13 < $13e; $13 += 1) {
        y = $13;
        base = $mul(y, w);
        runs = [];
        x = 0;
        while ((x < w)) {
          if (($get(px, (base + x)) == null)) {
            x = (x + 1);
            continue;
          }
          x0 = x;
          parts = [];
          while (((x < w) && ($get(px, (base + x)) != null))) {
            $n.append(parts, $b.bytes($get(px, (base + x))));
            x = (x + 1);
          }
          $n.append(runs, [x0, $n.join($bytes([]), parts)]);
        }
        $n.append(rows, runs);
      }
      return cls(w, h, rows);
    };
  Image.$made.$class = Image;
  Image.$called = "Image";
  $shell.tied(Image, "from_pixels");
  $M.Image = Image;
  Surface = $class("Surface", null, {
    __init__: $f(function (w, h, color = [0, 0, 0]) {
      const self = this;
      { const $29 = w, $30 = h;
        self.w = $29;
        self.h = $30;
      }
      self.buf = $b.bytearray($mul($b.bytes(rgb(color)), $mul(w, h)));
      self.clip = [0, 0, w, h];
      self._text_cache = $d([]);
      return null;
    }, ["w", "h", "color"]),
    set_clip: function (x = 0, y = 0, w = null, h = null) {
      const self = this;
      if ((w == null)) {
        self.clip = [0, 0, self.w, $attr(self, "h")];
      } else {
        self.clip = [$max2(0, x), $max2(0, y), $min2(self.w, $add(x, w)), $min2($attr(self, "h"), $add(y, h))];
      }
      return null;
    },
    fill: function (color) {
      const self = this;
      $put(self.buf, null, null, null, $mul($b.bytes(rgb(color)), $mul(self.w, $attr(self, "h"))));
      return null;
    },
    rect: $f(function (x, y, w, h, color) {
      const self = this;
      let cx0, cy0, cx1, cy1, x0, y0, x1, y1, row, W3, n, yy, o;
      {
        const $31 = self.clip;
        const $32 = $u($31);
        cx0 = $32[0];
        cy0 = $32[1];
        cx1 = $32[2];
        cy1 = $32[3];
      }
      { const $33 = $max2(x, cx0), $34 = $max2(y, cy0);
        x0 = $33;
        y0 = $34;
      }
      { const $35 = $min2($add(x, w), cx1), $36 = $min2($add(y, h), cy1);
        x1 = $35;
        y1 = $36;
      }
      if (($ge(x0, x1) || $ge(y0, y1))) {
        return null;
      }
      row = $mul($b.bytes(rgb(color)), $sub(x1, x0));
      W3 = $mul(self.w, 3);
      n = $b.len(row);
      for (let $37 = y0, $37e = y1; $37 < $37e; $37 += 1) {
        yy = $37;
        o = $add($mul(yy, W3), $mul(x0, 3));
        $put(self.buf, o, (o + n), null, row);
      }
      return null;
    }, ["x", "y", "w", "h", "color"]),
    frame: function (x, y, w, h, color, t = 1) {
      const self = this;
      self.rect(x, y, w, t, color);
      self.rect(x, $sub($add(y, h), t), w, t, color);
      self.rect(x, y, t, h, color);
      self.rect($sub($add(x, w), t), y, t, h, color);
      return null;
    },
    bevel: function (x, y, w, h, light, dark, t = 1) {
      const self = this;
      self.rect(x, y, w, t, light);
      self.rect(x, y, t, h, light);
      self.rect(x, $sub($add(y, h), t), w, t, dark);
      self.rect($sub($add(x, w), t), y, t, h, dark);
      return null;
    },
    pixel: function (x, y, color) {
      const self = this;
      let cx0, cy0, cx1, cy1, o;
      {
        const $38 = self.clip;
        const $39 = $u($38);
        cx0 = $39[0];
        cy0 = $39[1];
        cx1 = $39[2];
        cy1 = $39[3];
      }
      if ((($le(cx0, x) && $lt(x, cx1)) && ($le(cy0, y) && $lt(y, cy1)))) {
        o = $mul($add($mul(y, self.w), x), 3);
        $put(self.buf, o, (o + 3), null, $b.bytes(rgb(color)));
      }
      return null;
    },
    line: $f(function (x0, y0, x1, y1, color) {
      const self = this;
      let dx, dy, sx, sy, err, c, e2;
      { const $40 = $b.int(x0), $41 = $b.int(y0), $42 = $b.int(x1), $43 = $b.int(y1);
        x0 = $40;
        y0 = $41;
        x1 = $42;
        y1 = $43;
      }
      { const $44 = $b.abs($sub(x1, x0)), $45 = -($b.abs($sub(y1, y0)));
        dx = $44;
        dy = $45;
      }
      sx = ($lt(x0, x1) ? 1 : -1);
      sy = ($lt(y0, y1) ? 1 : -1);
      err = (dx + dy);
      c = rgb(color);
      while (true) {
        self.pixel(x0, y0, c);
        if (($eq(x0, x1) && $eq(y0, y1))) {
          break;
        }
        e2 = (2 * err);
        if ((e2 >= dy)) {
          err = (err + dy);
          x0 = (x0 + sx);
        }
        if ((e2 <= dx)) {
          err = (err + dx);
          y0 = (y0 + sy);
        }
      }
      return null;
    }, ["x0", "y0", "x1", "y1", "color"]),
    translate: function (x, y, w, h, table) {
      const self = this;
      let cx0, cy0, cx1, cy1, x0, y0, x1, y1, W3, yy, o, e;
      {
        const $46 = self.clip;
        const $47 = $u($46);
        cx0 = $47[0];
        cy0 = $47[1];
        cx1 = $47[2];
        cy1 = $47[3];
      }
      { const $48 = $max2(x, cx0), $49 = $max2(y, cy0);
        x0 = $48;
        y0 = $49;
      }
      { const $50 = $min2($add(x, w), cx1), $51 = $min2($add(y, h), cy1);
        x1 = $50;
        y1 = $51;
      }
      if (($ge(x0, x1) || $ge(y0, y1))) {
        return null;
      }
      W3 = $mul(self.w, 3);
      for (let $52 = y0, $52e = y1; $52 < $52e; $52 += 1) {
        yy = $52;
        o = $add($mul(yy, W3), $mul(x0, 3));
        e = $add(o, $mul($sub(x1, x0), 3));
        $put(self.buf, o, e, null, $n.translate($slice(self.buf, o, e), table));
      }
      return null;
    },
    darken: function (x, y, w, h, f) {
      const self = this;
      $n.translate(self, x, y, w, h, $b.bytes((() => {
        const $r = [];
        let i;
        for (let $54 = 0, $54e = 256; $54 < $54e; $54 += 1) {
          i = $54;
          $r.push($b.int($mul(i, f)));
        }
        return $r;
      })()));
      return null;
    },
    get: function (x, y, w, h) {
      const self = this;
      let W3;
      W3 = $mul(self.w, 3);
      return $n.join($bytes([]), (() => {
        const $r = [];
        let yy;
        for (let $56 = y, $56e = $add(y, h); $56 < $56e; $56 += 1) {
          yy = $56;
          $r.push($b.bytes($slice(self.buf, $mul($add($mul(yy, self.w), x), 3), $mul($add($add($mul(yy, self.w), x), w), 3))));
        }
        return $r;
      })());
    },
    put: function (x, y, w, h, data) {
      const self = this;
      let W3, n, j, yy, o;
      W3 = $mul(self.w, 3);
      n = $mul(w, 3);
      for (let $57 = 0, $57e = h; $57 < $57e; $57 += 1) {
        j = $57;
        yy = (y + j);
        if (((0 <= yy) && (yy < $attr(self, "h")))) {
          o = $add($mul(yy, W3), $mul(x, 3));
          $put(self.buf, o, $add(o, n), null, $view(data, $mul(j, n), $mul((j + 1), n)));
        }
      }
      return null;
    },
    blit: function (img, x, y) {
      const self = this;
      let cx0, cy0, cx1, cy1, W3, buf, j, runs, yy, base, rx, b, sx, n, a, e, o;
      {
        const $58 = self.clip;
        const $59 = $u($58);
        cx0 = $59[0];
        cy0 = $59[1];
        cx1 = $59[2];
        cy1 = $59[3];
      }
      { const $60 = $b.int(x), $61 = $b.int(y);
        x = $60;
        y = $61;
      }
      W3 = $mul(self.w, 3);
      buf = self.buf;
      { let $62n = 0; for (const $62 of $attr(img, "rows")) {
        j = $62n++;
        runs = $62;
        yy = (y + j);
        if (((yy < cy0) || (yy >= cy1))) {
          continue;
        }
        base = $mul(yy, W3);
        for (const $63 of runs) {
          const $64 = $u($63);
          rx = $64[0];
          b = $64[1];
          sx = $add(x, rx);
          n = Math.floor($b.len(b) / 3);
          { const $65 = 0, $66 = n;
            a = $65;
            e = $66;
          }
          if ($lt(sx, cx0)) {
            a = $sub(cx0, sx);
          }
          if (((sx + n) > cx1)) {
            e = $sub(cx1, sx);
          }
          if ($ge(a, e)) {
            continue;
          }
          o = $add(base, $mul($add(sx, a), 3));
          $put(buf, o, $add(o, $mul($sub(e, a), 3)), null, $view(b, $mul(a, 3), $mul(e, 3)));
        }
      } }
      return null;
    },
    blit_rows: function (ox, oy, rows) {
      const self = this;
      let W3, buf, y, x, b, o;
      W3 = $mul(self.w, 3);
      buf = self.buf;
      for (const $67 of rows) {
        const $68 = $u($67);
        y = $68[0];
        x = $68[1];
        b = $68[2];
        o = $add($mul($add(oy, y), W3), $mul($add(ox, x), 3));
        $put(buf, o, (o + $b.len(b)), null, b);
      }
      return null;
    },
    text_image: function (s, color, shadow = null, scale = 1) {
      const self = this;
      let key, img, w, h, px, layers, off, col, x, ch, gw, runs, gx, gy, n, yy, row, xx;
      key = [s, color, shadow, scale];
      img = self._text_cache.get(key);
      if ((img != null)) {
        return img;
      }
      if (($b.len(self._text_cache) > 3000)) {
        $n.clear(self._text_cache);
      }
      w = ($max2(1, _font.width(s, scale)) + ($T(shadow) ? 1 : 0));
      h = ($mul(_font.HEIGHT, scale) + ($T(shadow) ? 1 : 0));
      px = $mul([null], (w * h));
      layers = [];
      if ($T(shadow)) {
        $n.append(layers, [1, rgb(shadow)]);
      }
      $n.append(layers, [0, rgb(color)]);
      for (const $69 of layers) {
        const $70 = $u($69);
        off = $70[0];
        col = $70[1];
        x = 0;
        for (const $71 of s) {
          ch = $71;
          {
            const $72 = _font.glyph(ch);
            const $73 = $u($72);
            gw = $73[0];
            runs = $73[1];
          }
          for (const $74 of runs) {
            const $75 = $u($74);
            gx = $75[0];
            gy = $75[1];
            n = $75[2];
            for (let $76 = $mul(gy, scale), $76e = $mul((gy + 1), scale); $76 < $76e; $76 += 1) {
              yy = $76;
              row = ((yy + off) * w);
              for (let $77 = $mul((x + gx), scale), $77e = $mul(((x + gx) + n), scale); $77 < $77e; $77 += 1) {
                xx = $77;
                $set(px, ((row + xx) + off), col);
              }
            }
          }
          x = (x + (gw + 1));
        }
      }
      img = Image.from_pixels(w, h, px);
      $set(self._text_cache, key, img);
      return img;
    },
    text: $f(function (x, y, s, color, shadow = null, scale = 1, align = "left") {
      const self = this;
      let img;
      if (!$T(s)) {
        return 0;
      }
      color = rgb(color);
      shadow = ($T(shadow) ? rgb(shadow) : null);
      img = self.text_image(s, color, shadow, scale);
      if ((align === "center")) {
        x = (x - Math.floor(img.w / 2));
      } else if ((align === "right")) {
        x = $sub(x, img.w);
      }
      self.blit(img, x, y);
      return img.w;
    }, ["x", "y", "s", "color", "shadow", "scale", "align"]),
    ppm: function () {
      const self = this;
      return $add($mod($bytes([80, 54, 32, 37, 100, 32, 37, 100, 32, 50, 53, 53, 32]), [self.w, $attr(self, "h")]), $b.bytes(self.buf));
    },
  });
  Surface.$made.$class = Surface;
  Surface.$called = "Surface";
  $M.Surface = Surface;
},
layout($req, $M) {
  const $shell = $req("shell");
  let Surface, rgb, art, font, w, W, H, FRAME, PAPER_SRC, PAPER_AT, ROSTER, _backgrounds, background, compose, to_wide, draw_roster;
  Surface = $req("gfx").Surface;
  rgb = $req("gfx").rgb;
  $M.Surface = Surface;
  $M.rgb = rgb;
  art = $req("art");
  $M.art = art;
  font = $req("font");
  $M.font = font;
  w = $req("words").w;
  $M.w = w;
  { const $1 = 360, $2 = 676;
    W = $1;
    H = $2;
  }
  $M.W = W;
  $M.H = H;
  FRAME = [8, 0, 344, 274];
  $M.FRAME = FRAME;
  PAPER_SRC = [364, 8, 268, 266];
  $M.PAPER_SRC = PAPER_SRC;
  PAPER_AT = [46, 282];
  $M.PAPER_AT = PAPER_AT;
  ROSTER = [8, 556, 344, 112];
  $M.ROSTER = ROSTER;
  _backgrounds = $d([]);
  $M._backgrounds = _backgrounds;
  background = (g) => {
    let ch, key, bg, s;
    ch = g.chrome;
    key = [$get(ch, "background"), $get(ch, "bg_colours"), $get(ch, "bg_shade")];
    bg = _backgrounds.get(key);
    if ((bg == null)) {
      s = Surface(W, H);
      if ($T($get(ch, "background"))) {
        s.put(0, 0, W, H, art.texture_panel(W, H, $get(ch, "background"), $get(ch, "bg_shade")));
      } else {
        s.put(0, 0, W, H, art.stone_panel(W, H, 3, ...$get(ch, "bg_colours")));
        s.darken(0, 0, W, H, $get(ch, "bg_shade"));
      }
      {
        const $3 = $b.bytes(s.buf);
        bg = $3;
        $set(_backgrounds, key, $3);
      }
    }
    return bg;
  };
  $M.background = background;
  compose = $f((g, wide) => {
    let s, x, y, fw, fh, px, py, pw, ph;
    s = Surface(W, H);
    s.put(0, 0, W, H, background(g));
    {
      const $4 = FRAME;
      const $5 = $u($4);
      x = $5[0];
      y = $5[1];
      fw = $5[2];
      fh = $5[3];
    }
    s.put(x, y, fw, fh, wide.get(x, y, fw, fh));
    {
      const $6 = PAPER_SRC;
      const $7 = $u($6);
      px = $7[0];
      py = $7[1];
      pw = $7[2];
      ph = $7[3];
    }
    s.put($get(PAPER_AT, 0), $get(PAPER_AT, 1), pw, ph, wide.get(px, py, pw, ph));
    draw_roster(g, s, $getattr(g.mode, "roster_sel", null));
    return s;
  }, ["g", "wide"]);
  $M.compose = compose;
  to_wide = (x, y) => {
    let fx, fy, fw, fh, ax, ay, px, py, pw, ph, rx, ry, rw, rh, RX, RY, i;
    {
      const $8 = FRAME;
      const $9 = $u($8);
      fx = $9[0];
      fy = $9[1];
      fw = $9[2];
      fh = $9[3];
    }
    if ((($le(fx, x) && $lt(x, $add(fx, fw))) && ($le(fy, y) && $lt(y, $add(fy, fh))))) {
      return [x, y];
    }
    {
      const $10 = PAPER_AT;
      const $11 = $u($10);
      ax = $11[0];
      ay = $11[1];
    }
    {
      const $12 = PAPER_SRC;
      const $13 = $u($12);
      px = $13[0];
      py = $13[1];
      pw = $13[2];
      ph = $13[3];
    }
    if ((($le(ax, x) && $lt(x, $add(ax, pw))) && ($le(ay, y) && $lt(y, $add(ay, ph))))) {
      return [$add($sub(x, ax), px), $add($sub(y, ay), py)];
    }
    {
      const $14 = ROSTER;
      const $15 = $u($14);
      rx = $15[0];
      ry = $15[1];
      rw = $15[2];
      rh = $15[3];
    }
    if ((($le(rx, x) && $lt(x, $add(rx, rw))) && (((ry + 19) <= y) && $lt(y, $add(ry, rh))))) {
      RX = $req("game").RX;
      RY = $req("game").RY;
      i = Math.floor(($sub(y, ry) - 19) / 15);
      return [(RX + 40), (((RY + 21) + (15 * i)) + 4)];
    }
    return null;
  };
  $M.to_wide = to_wide;
  draw_roster = (g, s, sel) => {
    let ROSTER_BG, ROSTER_TXT, ROSTER_HEAD, rx, ry, rw, rh, cols, x, t, over, y, i, c, hp, status, sp, col, name, frac, st;
    ROSTER_BG = $req("game").ROSTER_BG;
    ROSTER_TXT = $req("game").ROSTER_TXT;
    ROSTER_HEAD = $req("game").ROSTER_HEAD;
    {
      const $16 = ROSTER;
      const $17 = $u($16);
      rx = $17[0];
      ry = $17[1];
      rw = $17[2];
      rh = $17[3];
    }
    s.rect(rx, ry, rw, rh, ROSTER_BG);
    s.bevel(rx, ry, rw, rh, rgb("#4a4658"), rgb("#08070a"), 2);
    s.rect((rx + 6), (ry + 17), (rw - 12), 1, rgb("#4a4030"));
    cols = [[(rx + 6), "#"], [(rx + 18), "Name"], [(rx + 124), "Hits"], [(rx + 210), w("pts")], [(rx + 276), "Status"]];
    for (const $18 of cols) {
      const $19 = $u($18);
      x = $19[0];
      t = $19[1];
      s.text(x, (ry + 5), t, ROSTER_HEAD);
    }
    if (!$T(g.st)) {
      return null;
    }
    over = $or(g.roster_override, () => $d([]));
    y = (ry + 21);
    { let $20n = 0; for (const $20 of g.party) {
      i = $20n++;
      c = $20;
      {
        const $21 = over.get(i, [c.hp, c.status, c.sp]);
        const $22 = $u($21);
        hp = $22[0];
        status = $22[1];
        sp = $22[2];
      }
      if ((sel === i)) {
        s.rect((rx + 3), (y - 2), (rw - 6), 14, rgb("#3c3456"));
        s.frame((rx + 3), (y - 2), (rw - 6), 14, rgb("#8a7ab0"));
      }
      if ((g.flash_rows.get(i, 0) > 0)) {
        s.rect((rx + 3), (y - 2), (rw - 6), 14, rgb("#801010"));
      }
      col = ROSTER_TXT;
      if ((status === "dead" || status === "stoned")) {
        col = rgb("#7a7480");
      } else if ((status === "poisoned")) {
        col = rgb("#9ae070");
      } else if ((status === "paralyzed" || status === "asleep")) {
        col = rgb("#80b0ff");
      } else if ((hp <= Math.floor(c.maxhp / 4))) {
        col = rgb("#ff8060");
      }
      s.text((rx + 6), y, $b.str((i + 1)), ROSTER_HEAD);
      name = c.name;
      while (((font.width(name) > 100) && ($b.len(name) > 3))) {
        name = $slice(name, null, -1);
      }
      s.text((rx + 18), y, name, col);
      $K(s.text, s, [(rx + 166), y, $fmt("%d/%d", [hp, c.maxhp]), col], {align: "right"});
      frac = ((c.maxhp <= 0) ? 0 : Math.max(0, Math.min(1, (hp / c.maxhp))));
      s.rect((rx + 170), (y + 3), 30, 4, rgb("#3a1010"));
      s.rect((rx + 170), (y + 3), Math.trunc((30 * frac)), 4, ((frac > 0.5) ? rgb("#40c040") : ((frac > 0.25) ? rgb("#e0b020") : rgb("#e03020"))));
      if ($T(c.maxsp)) {
        $K(s.text, s, [(rx + 236), y, $fmt("%d/%d", [sp, c.maxsp]), col], {align: "right"});
        frac = Math.max(0, Math.min(1, (sp / c.maxsp)));
        s.rect((rx + 240), (y + 3), 28, 4, rgb("#101a3a"));
        s.rect((rx + 240), (y + 3), Math.trunc((28 * frac)), 4, rgb("#5080ff"));
      }
      st = w(status);
      if (((status === "ok") && $T(c.can_level()))) {
        st = w("trainable");
      }
      s.text((rx + 276), y, st, col);
      y = (y + 15);
    } }
    return null;
  };
  $M.draw_roster = draw_roster;
},
modes($req, $M) {
  const $shell = $req("shell");
  let Mode, Menu, Say, draw_buttons, hit_button, W, H, VX, VY, VW, VH, PX, PY, PW, PH, TX, TY, TW, TH, RX, RY, RW, RH, INK, INK_DIM, INK_HI, INK_TITLE, rgb, mix, font, art, w, rules, ITEMS, SPELLS, SLOT_OF, STAT_NAMES, STATS, xp_for, bonus, add_bonus, can_use, PACK, DIRS, wardrobe, HELP, scene_with, picture_view, TitleMode, ExploreMode, slot_menu, save_menu, load_menu, game_menu, MapMode, SheetMode, describe, GameOverMode, EndMode;
  Mode = $req("game").Mode;
  Menu = $req("game").Menu;
  Say = $req("game").Say;
  draw_buttons = $req("game").draw_buttons;
  hit_button = $req("game").hit_button;
  W = $req("game").W;
  H = $req("game").H;
  VX = $req("game").VX;
  VY = $req("game").VY;
  VW = $req("game").VW;
  VH = $req("game").VH;
  PX = $req("game").PX;
  PY = $req("game").PY;
  PW = $req("game").PW;
  PH = $req("game").PH;
  TX = $req("game").TX;
  TY = $req("game").TY;
  TW = $req("game").TW;
  TH = $req("game").TH;
  RX = $req("game").RX;
  RY = $req("game").RY;
  RW = $req("game").RW;
  RH = $req("game").RH;
  INK = $req("game").INK;
  INK_DIM = $req("game").INK_DIM;
  INK_HI = $req("game").INK_HI;
  INK_TITLE = $req("game").INK_TITLE;
  $M.Mode = Mode;
  $M.Menu = Menu;
  $M.Say = Say;
  $M.draw_buttons = draw_buttons;
  $M.hit_button = hit_button;
  $M.W = W;
  $M.H = H;
  $M.VX = VX;
  $M.VY = VY;
  $M.VW = VW;
  $M.VH = VH;
  $M.PX = PX;
  $M.PY = PY;
  $M.PW = PW;
  $M.PH = PH;
  $M.TX = TX;
  $M.TY = TY;
  $M.TW = TW;
  $M.TH = TH;
  $M.RX = RX;
  $M.RY = RY;
  $M.RW = RW;
  $M.RH = RH;
  $M.INK = INK;
  $M.INK_DIM = INK_DIM;
  $M.INK_HI = INK_HI;
  $M.INK_TITLE = INK_TITLE;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  $M.rgb = rgb;
  $M.mix = mix;
  font = $req("font");
  $M.font = font;
  art = $req("art");
  $M.art = art;
  w = $req("words").w;
  $M.w = w;
  rules = $req("rules");
  $M.rules = rules;
  ITEMS = $req("rules").ITEMS;
  SPELLS = $req("rules").SPELLS;
  SLOT_OF = $req("rules").SLOT_OF;
  STAT_NAMES = $req("rules").STAT_NAMES;
  STATS = $req("rules").STATS;
  xp_for = $req("rules").xp_for;
  bonus = $req("rules").bonus;
  add_bonus = $req("rules").add_bonus;
  can_use = $req("rules").can_use;
  PACK = $req("rules").PACK;
  $M.ITEMS = ITEMS;
  $M.SPELLS = SPELLS;
  $M.SLOT_OF = SLOT_OF;
  $M.STAT_NAMES = STAT_NAMES;
  $M.STATS = STATS;
  $M.xp_for = xp_for;
  $M.bonus = bonus;
  $M.add_bonus = add_bonus;
  $M.can_use = can_use;
  $M.PACK = PACK;
  DIRS = $req("world").DIRS;
  $M.DIRS = DIRS;
  wardrobe = $req("wardrobe");
  $M.wardrobe = wardrobe;
  HELP = "Walk: arrow keys or W A S D (Q and E step sideways).\nEnter or Space: deal with what's in front of you (doors, shops, people)\nor here.\nC: %s.   1-6: a character's sheet (items, equipment).\nM: the map.   F: search for hidden doors.\nEsc: the game menu (save, sound, other games).   ?: this help.\n\nMouse or touch: tap the left or right of the view to turn, the middle to walk (the bottom of the middle to step back); tap a character for their sheet, choices on the scroll, and the buttons under it.\n\nIn a fight, give each character an order, then watch the round play out. Only the first three can fight hand to hand.";
  $M.HELP = HELP;
  scene_with = $f((picture, dim = 0.45, y_off = 0) => {
    let draw;
    draw = (g, s) => {
      let img;
      $K(g.draw_scene, g, [s], {dim: dim});
      img = g.picture(picture);
      s.set_clip(VX, VY, VW, VH);
      s.blit(img, ((VX + Math.floor(VW / 2)) - Math.floor(img.w / 2)), (($sub($add(VY, VH), $attr(img, "h")) - 2) + y_off));
      s.set_clip();
      return null;
    };
    return draw;
  }, ["picture", "dim", "y_off"]);
  $M.scene_with = scene_with;
  picture_view = $f((picture, backdrop = "#000000", texture = null, dim = 0.5) => {
    let draw;
    draw = (g, s) => {
      let img, textures, px, T, row, data, y, ty, x;
      if ($T(texture)) {
        textures = $req("textures");
        px = textures.get(texture);
        T = textures.T;
        row = [];
        data = [];
        for (let $2 = 0, $2e = VH; $2 < $2e; $2 += 1) {
          y = $2;
          ty = $modn(Math.floor(y / 2), T);
          for (let $3 = 0, $3e = VW; $3 < $3e; $3 += 1) {
            x = $3;
            data = $iadd(data, $b.bytes($get(px, ($mul(ty, T) + $modn(Math.floor(x / 2), T)))));
          }
        }
        s.put(VX, VY, VW, VH, $b.bytes(data));
        s.darken(VX, VY, VW, VH, dim);
        s.rect(VX, ($add(VY, VH) - 40), VW, 40, rgb("#4a2c14"));
        s.rect(VX, ($add(VY, VH) - 40), VW, 3, rgb("#8a5a2c"));
        s.rect(VX, ($add(VY, VH) - 37), VW, 1, rgb("#20120a"));
      } else {
        s.rect(VX, VY, VW, VH, rgb(backdrop));
      }
      img = g.picture(picture);
      s.set_clip(VX, VY, VW, VH);
      s.blit(img, ((VX + Math.floor(VW / 2)) - Math.floor(img.w / 2)), $sub($add(VY, VH), $attr(img, "h")));
      s.set_clip();
      return null;
    };
    return draw;
  }, ["picture", "backdrop", "texture", "dim"]);
  $M.picture_view = picture_view;
  TitleMode = $class("TitleMode", Mode, {
    place: "",
    __init__: $f(function () {
      const self = this;
      self.sel = 0;
      self.rects = [];
      return null;
    }, []),
    options: function (g) {
      const self = this;
      let opts;
      opts = [];
      if ($T(g.has_save())) {
        $n.append(opts, [w("continue"), "load"]);
      }
      if ($T(g.any_slots())) {
        $n.append(opts, ["Load a saved game", "slots"]);
      }
      $n.append(opts, [w("new_game"), "new"]);
      $n.append(opts, [w("quit"), "quit"]);
      return opts;
    },
    draw: function (g, s) {
      const self = this;
      let img, y, line, sub, opts, i, label, v, col;
      s.rect(VX, VY, VW, VH, rgb("#050408"));
      img = g.picture($getattr(g.d, "TITLE_ART", "ashenking"));
      s.set_clip(VX, VY, VW, VH);
      s.blit(img, ((VX + Math.floor(VW / 2)) - Math.floor(img.w / 2)), $sub($add(VY, VH), $attr(img, "h")));
      s.set_clip();
      y = (TY + 4);
      for (const $4 of font.wrap(g.title, Math.floor(TW / 2), 2)) {
        line = $4;
        $K(s.text, s, [(TX + Math.floor(TW / 2)), y, line, rgb("#7a1a08"), rgb("#c8a060"), 2], {align: "center"});
        y = (y + 22);
      }
      sub = $getattr(g.d, "SUBTITLE", "");
      for (const $6 of font.wrap(sub, TW)) {
        line = $6;
        $K(s.text, s, [(TX + Math.floor(TW / 2)), y, line, INK], {align: "center"});
        y = (y + font.LINE);
      }
      y = (y + 10);
      opts = self.options(g);
      self.sel = $min2(self.sel, ($b.len(opts) - 1));
      self.rects = [];
      { let $8n = 0; for (const $8 of opts) {
        i = $8n++;
        const $9 = $u($8);
        label = $9[0];
        v = $9[1];
        col = ((i === self.sel) ? INK_HI : INK);
        if ((i === self.sel)) {
          s.rect((TX - 4), (y - 1), (TW + 8), font.LINE, rgb("#e8cc90"));
        }
        $K(s.text, s, [(TX + Math.floor(TW / 2)), y, label, col], {align: "center"});
        $n.append(self.rects, [(y - 1), ((y + font.LINE) - 1), v]);
        y = (y + (font.LINE + 3));
      } }
      $K(s.text, s, [(TX + Math.floor(TW / 2)), ($add(TY, TH) - 10), w("credit"), INK_DIM], {align: "center"});
      return null;
    },
    key: function (g, k) {
      const self = this;
      let opts;
      opts = self.options(g);
      if ((k === "up" || k === "w")) {
        self.sel = $modn((self.sel - 1), $b.len(opts));
      } else if ((k === "down" || k === "s")) {
        self.sel = $modn((self.sel + 1), $b.len(opts));
      } else if ((k === "enter" || k === "space")) {
        self.do(g, $get($get(opts, self.sel), 1));
      } else if ((k === "n")) {
        self.do(g, "new");
      } else if (((k === "c") && $T(g.has_save()))) {
        self.do(g, "load");
      } else if ((k === "q" || k === "esc")) {
        g.quit = true;
      }
      return null;
    },
    click: function (g, x, y) {
      const self = this;
      let y0, y1, v;
      for (const $12 of self.rects) {
        const $13 = $u($12);
        y0 = $13[0];
        y1 = $13[1];
        v = $13[2];
        if ((($le(y0, y) && $lt(y, y1)) && ($le(PX, x) && $lt(x, $add(PX, PW))))) {
          self.do(g, v);
        }
      }
      return null;
    },
    do: function (g, v) {
      const self = this;
      let start;
      if ((v === "quit")) {
        g.quit = true;
      } else if ((v === "load")) {
        if (!($T(g.load()))) {
          g.tell("That saved game could not be read.");
        }
      } else if ((v === "slots")) {
        load_menu(g, (() => null));
      } else if ((v === "new")) {
        start = () => {
          let pages, show;
          g.new_game();
          pages = $b.list($getattr(g.d, "INTRO", []));
          show = (i) => {
            if ((i < $b.len(pages))) {
              $K(g.tell, g, [$get(pages, i), (() => show((i + 1)))], {title: ((i === 0) ? g.title : "")});
            } else {
              g.say($getattr(g.d, "WELCOME", "Your adventure begins."));
              g.say("Press ? for help.", INK_DIM);
              if ($T(g.hooks.get("begin"))) {
                $get(g.hooks, "begin")(g);
              }
            }
            return null;
          };
          show(0);
          return null;
        };
        if ($T(g.has_save())) {
          g.yesno("Begin again? Your saved game will be replaced.", start);
        } else {
          start();
        }
      }
      return null;
    },
  });
  TitleMode.$made.$class = TitleMode;
  TitleMode.$called = "TitleMode";
  $M.TitleMode = TitleMode;
  ExploreMode = $class("ExploreMode", Mode, {
    buttons: function () {
      const self = this;
      return [["Act", "enter"], [w("cast_short"), "c"], ["Map", "m"], ["Search", "f"], ["Help", "?"], ["Menu", "esc"]];
    },
    draw: function (g, s) {
      const self = this;
      g.draw_scene(s);
      $K(g.draw_log, g, [s], {bottom: ($add(TY, TH) - 16)});
      self.rects = draw_buttons(s, self.buttons(), (TX - 6), ($add(TY, TH) - 12), (TW + 12));
      return null;
    },
    key: function (g, k) {
      const self = this;
      let i;
      if ((k === "up" || k === "w")) {
        g.walk(0);
      } else if ((k === "down" || k === "s")) {
        g.walk(2);
      } else if ((k === "left" || k === "a")) {
        g.turn(-1);
      } else if ((k === "right" || k === "d")) {
        g.turn(1);
      } else if ((k === "q")) {
        g.walk(3);
      } else if ((k === "e")) {
        g.walk(1);
      } else if ((k === "enter" || k === "space")) {
        self.interact(g);
      } else if ((k === "c")) {
        g.cast_menu();
      } else if ((k === "m")) {
        g.push(MapMode());
      } else if ((k === "f")) {
        g.search();
      } else if (($in(k, "123456") && ($b.len(k) === 1))) {
        i = ($b.int(k) - 1);
        if ((i < $b.len(g.party))) {
          g.push(SheetMode(i));
        }
      } else if (((k === "?") || (k === "h") || (k === "f1"))) {
        $K(g.tell, g, [$mod($getattr(g.d, "HELP", HELP), w("help_cast"))], {title: "Help", more: ""});
      } else if ((k === "esc")) {
        game_menu(g);
      }
      return null;
    },
    interact: function (g) {
      const self = this;
      let x, y, sq, here;
      {
        const $17 = g.ahead(1);
        const $18 = $u($17);
        x = $18[0];
        y = $18[1];
      }
      sq = g.level.sq(x, y);
      if (($T(g.active(sq).get("talk")) || ($T(g.active(sq).get("block")) && $T(sq.get("hook"))))) {
        g.bump(x, y, g.active(sq), g.st.facing);
        return null;
      }
      if (($T(sq.get("solid")) && ($T(sq.get("shop")) || $T(sq.get("door")) || $T(sq.get("goto")) || $T(sq.get("riddle")) || $T(sq.get("hook")) || $T(sq.get("msg_bump"))))) {
        g.bump(x, y, sq, g.st.facing);
        return null;
      }
      here = g.active(g.level.sq(g.st.x, g.st.y));
      if ((($19) => {
        let k;
        for (const $20 of $19) {
          k = $20;
          if ($T(here.get(k))) return true;
        }
        return false;
      })(["chest", "fountain", "goto", "msg"])) {
        if ($T(here.get("msg"))) {
          $K(g.tell, g, [$get(here, "msg")], {title: here.get("title", "")});
        } else if (($T(here.get("chest")) && !($T(g.flag($K(g.sqkey, g, [], {what: ":chest"})))))) {
          g.ev_chest(here, (() => null));
        } else if ($T(here.get("fountain"))) {
          g.ev_fountain(here, (() => null));
        } else if ($T(here.get("goto"))) {
          g.ask_goto(here);
        } else {
          g.say("There is nothing more to do here.");
        }
      } else {
        g.say("You see nothing special.");
      }
      return null;
    },
    click: function (g, x, y) {
      const self = this;
      let b, third, i;
      b = hit_button($getattr(self, "rects", []), x, y);
      if ($T(b)) {
        self.key(g, b);
        return null;
      }
      if ((($le(VX, x) && $lt(x, $add(VX, VW))) && ($le(VY, y) && $lt(y, $add(VY, VH))))) {
        third = Math.floor($mul($sub(x, VX), 3) / VW);
        if ((third === 0)) {
          g.turn(-1);
        } else if ((third === 2)) {
          g.turn(1);
        } else if ((y > (VY + Math.floor($mul(VH, 3) / 4)))) {
          g.walk(2);
        } else {
          g.walk(0);
        }
      } else if ((($le(RX, x) && $lt(x, $add(RX, RW))) && (((RY + 19) <= y) && $lt(y, $add(RY, RH))))) {
        i = Math.floor(($sub(y, RY) - 19) / 15);
        if (((0 <= i) && (i < $b.len(g.party)))) {
          g.push(SheetMode(i));
        }
      }
      return null;
    },
  });
  ExploreMode.$made.$class = ExploreMode;
  ExploreMode.$called = "ExploreMode";
  $M.ExploreMode = ExploreMode;
  slot_menu = $f((g, title, then, only_used = false, on_cancel = null) => {
    let opts, n, info;
    opts = [];
    for (let $23 = 1, $23e = (g.SLOTS + 1); $23 < $23e; $23 += 1) {
      n = $23;
      info = g.slot_info(n);
      $n.append(opts, [($T(info) ? info : "(empty)"), n, ($T(info) || !$T(only_used))]);
    }
    $K(g.ask, g, [title, opts, then], {on_cancel: ($T(on_cancel) ? on_cancel : (() => null))});
    return null;
  }, ["g", "title", "then", "only_used", "on_cancel"]);
  $M.slot_menu = slot_menu;
  save_menu = (g) => {
    let chosen;
    chosen = (n) => {
      let do$;
      do$ = () => {
        if ($T($K(g.save, g, [], {path: g.slot_path(n)}))) {
          g.say($fmt1("Saved in slot %d.", n), INK_DIM);
        }
        return null;
      };
      if ($T(g.slot_info(n))) {
        g.yesno($fmt1("Save over slot %d?", n), do$);
      } else {
        do$();
      }
      return null;
    };
    slot_menu(g, "Save in which slot?", chosen);
    return null;
  };
  $M.save_menu = save_menu;
  load_menu = (g, on_cancel) => {
    let chosen;
    chosen = (n) => {
      let do$;
      do$ = () => {
        if (!($T(g.load(g.slot_path(n))))) {
          g.tell("That saved game could not be read.");
        } else {
          g.save();
        }
        return null;
      };
      if ($T(g.st)) {
        g.yesno($fmt1("Load slot %d? Anything since your last save will be lost.", n), do$);
      } else {
        do$();
      }
      return null;
    };
    $K(slot_menu, null, [g, "Load which game?", chosen], {only_used: true, on_cancel: on_cancel});
    return null;
  };
  $M.load_menu = load_menu;
  game_menu = (g) => {
    let pick;
    pick = (v) => {
      if ((v === "save")) {
        save_menu(g);
      } else if ((v === "load")) {
        load_menu(g, (() => null));
      } else if ((v === "sound")) {
        g.sound.on = !$T(g.sound.on);
        g.say($fmt1("Sound is %s.", ($T(g.sound.on) ? "on" : "off")));
      } else if ((v === "music")) {
        g.sound.music_on = !$T(g.sound.music_on);
        g.say($fmt1("Music is %s.", ($T(g.sound.music_on) ? "on" : "off")));
      } else if ((v === "speed")) {
        g.speed = $get($d([1.0, 0.5, 0.5, 2.0, 2.0, 1.0]), g.speed);
        g.say($fmt1("Fights now play %s.", $get($d([0.5, "fast", 1.0, "at normal speed", 2.0, "slowly"]), g.speed)));
      } else if ((v === "help")) {
        $K(g.tell, g, [$mod($getattr(g.d, "HELP", HELP), w("help_cast"))], {title: "Help", more: ""});
      } else if ((v === "title")) {
        g.save();
        g.replace_all(TitleMode());
      } else if ((v === "quit")) {
        g.save();
        g.quit = true;
      }
      return null;
    };
    $K(g.ask, g, ["The Game", [["Back to the game", "back"], ["Save in a slot", "save"], ["Load a saved game", "load", g.any_slots()], [$fmt1("Sound: %s", ($T(g.sound.on) ? "on" : "off")), "sound", g.sound.available], [$fmt1("Music: %s", ($T($getattr(g.sound, "music_on", false)) ? "on" : "off")), "music", $and(g.sound.available, () => g.sound.on)], [$fmt1("Fight speed: %s", $get($d([0.5, "fast", 1.0, "normal", 2.0, "slow"]), g.speed)), "speed"], ["Help", "help"], ["Save and go to the title", "title"], ["Other games", "quit"]], pick], {on_cancel: (() => null)});
    return null;
  };
  $M.game_menu = game_menu;
  MapMode = $class("MapMode", Mode, {
    draw: function (g, s) {
      const self = this;
      let st, L, seen, cs, ox, oy, floor_c, wall_c, y, X, Y, arrow, lines, t, c, x, i, sq, d, dx, dy, mark, n;
      st = g.st;
      L = g.level;
      s.rect(VX, VY, VW, VH, rgb("#0c0a08"));
      seen = st.seen.get(st.level, new $S());
      cs = Math.max(4, Math.min(Math.floor((VW - 8) / L.w), Math.floor((VH - 8) / $attr(L, "h"))));
      ox = (VX + Math.floor($sub(VW, $mul(cs, L.w)) / 2));
      oy = (VY + Math.floor($sub(VH, $mul(cs, $attr(L, "h"))) / 2));
      floor_c = (!$T(L.outdoor) ? rgb("#5a4a34") : rgb("#6a6a5a"));
      wall_c = rgb("#d8c8a0");
      for (let $28 = 0, $28e = $attr(L, "h"); $28 < $28e; $28 += 1) {
        y = $28;
        for (let $29 = 0, $29e = L.w; $29 < $29e; $29 += 1) {
          x = $29;
          i = ($mul(y, L.w) + x);
          if (!$in(i, seen)) {
            continue;
          }
          sq = L.sq(x, y);
          { const $30 = (ox + (x * cs)), $31 = (oy + $mul(y, cs));
            X = $30;
            Y = $31;
          }
          if (($T(sq.get("solid")) && !(($T(sq.get("door")) || $T(sq.get("riddle")) || ($T(sq.get("secret")) && $T(g.flag(g.sqkey(x, y, ":found")))) || $T(sq.get("shop")) || $T(sq.get("goto")))))) {
            continue;
          }
          if ($T(sq.get("dark"))) {
            s.rect(X, Y, cs, cs, rgb("#1a1010"));
          } else {
            s.rect(X, Y, cs, cs, floor_c);
          }
          { let $32n = 0; for (const $32 of DIRS) {
            d = $32n++;
            const $33 = $u($32);
            dx = $33[0];
            dy = $33[1];
            n = L.sq((x + dx), $add(y, dy));
            if (($T(n.get("solid")) && !(($T(n.get("door")) || $T(n.get("riddle")) || $T(n.get("shop")) || $T(n.get("goto")) || ($T(n.get("secret")) && $T(g.flag(g.sqkey((x + dx), $add(y, dy), ":found")))))))) {
              if ((d === 0)) {
                s.rect(X, Y, cs, 1, wall_c);
              } else if ((d === 1)) {
                s.rect(((X + cs) - 1), Y, 1, cs, wall_c);
              } else if ((d === 2)) {
                s.rect(X, ((Y + cs) - 1), cs, 1, wall_c);
              } else {
                s.rect(X, Y, 1, cs, wall_c);
              }
            }
          } }
          mark = null;
          if (($T(sq.get("door")) || $T(sq.get("riddle")) || $T(sq.get("secret")))) {
            mark = ["+", rgb("#e0a040")];
          } else if ($T(sq.get("shop"))) {
            mark = ["$", rgb("#ffd860")];
          } else if ($T(sq.get("goto"))) {
            mark = [((sq.get("stairs") !== "up") ? ">" : "<"), rgb("#80c0ff")];
          } else if ($T(g.active(sq).get("talk"))) {
            mark = ["@", rgb("#ff90c0")];
          } else if (($T(sq.get("chest")) && !($T(g.flag(g.sqkey(x, y, ":chest")))))) {
            mark = ["c", rgb("#ffd860")];
          } else if ($T(sq.get("fountain"))) {
            mark = ["f", rgb("#60a0ff")];
          } else if ($T(sq.get("msg"))) {
            mark = [".", rgb("#ffffff")];
          }
          if (($T(mark) && (cs >= 8))) {
            $K(s.text, s, [(X + Math.floor(cs / 2)), ((Y + Math.floor((cs - 9) / 2)) + 1), $get(mark, 0), $get(mark, 1)], {align: "center"});
          } else if ($T(mark)) {
            s.rect(((X + Math.floor(cs / 2)) - 1), ((Y + Math.floor(cs / 2)) - 1), 2, 2, $get(mark, 1));
          }
        }
      }
      { const $35 = (ox + $mul(st.x, cs)), $36 = (oy + $mul(st.y, cs));
        X = $35;
        Y = $36;
      }
      arrow = $get([font.UP, font.RIGHT, font.DOWN, font.LEFT], st.facing);
      s.rect((X + 1), (Y + 1), (cs - 2), (cs - 2), rgb("#801010"));
      if ((cs >= 8)) {
        $K(s.text, s, [(X + Math.floor(cs / 2)), ((Y + Math.floor((cs - 9) / 2)) + 1), arrow, rgb("#ffffff")], {align: "center"});
      }
      lines = [["The Map", INK_TITLE], ["", null], [L.name, INK], ["", null], [$fmt1("You are facing %s.", $get(["north", "east", "south", "west"], st.facing)), INK], ["", null], ["+ door    $ shop", INK_DIM], ["< > stairs   c chest", INK_DIM], ["@ someone to talk to", INK_DIM], ["f fountain   . writing", INK_DIM], ["", null], ["Press any key.", INK_DIM]];
      y = TY;
      for (const $38 of lines) {
        const $39 = $u($38);
        t = $39[0];
        c = $39[1];
        if ($T(t)) {
          s.text(TX, y, t, c);
        }
        y = $iadd(y, font.LINE);
      }
      return null;
    },
    key: function (g, k) {
      const self = this;
      $n.pop(g, self);
      return null;
    },
    click: function (g, x, y) {
      const self = this;
      $n.pop(g, self);
      return null;
    },
  });
  MapMode.$made.$class = MapMode;
  MapMode.$called = "MapMode";
  $M.MapMode = MapMode;
  SheetMode = $class("SheetMode", Mode, {
    full: true,
    __init__: $f(function (i) {
      const self = this;
      self.i = i;
      self.sel = 0;
      self.rows = [];
      self.list_right = 640;
      self.dolled = false;
      return null;
    }, ["i"]),
    get roster_sel() {
      const self = this;
      return self.i;
    },
    entries: function (c) {
      const self = this;
      let out;
      out = ($T(self.dolled) ? [] : (($40) => {
        const $r = [];
        let s;
        for (const $41 of $40) {
          s = $41;
          $r.push(["equip", s]);
        }
        return $r;
      })(rules.SLOTS));
      out = $iadd(out, (() => {
        const $r = [];
        let j;
        for (let $43 = 0, $43e = $b.len(c.pack); $43 < $43e; $43 += 1) {
          j = $43;
          $r.push(["pack", j]);
        }
        return $r;
      })());
      return out;
    },
    draw: function (g, s) {
      const self = this;
      let c, x0, y0, ww, hh, gold, txt, dim, x, y, who, exp, wide;
      c = $get(g.party, self.i);
      self.dolled = $T(wardrobe.spec(g));
      { const $44 = 8, $45 = 8, $46 = 624, $47 = 266;
        x0 = $44;
        y0 = $45;
        ww = $46;
        hh = $47;
      }
      s.rect(x0, y0, ww, hh, rgb("#1e1a16"));
      s.bevel(x0, y0, ww, hh, rgb("#8a7a5a"), rgb("#0a0806"), 2);
      s.frame((x0 + 4), (y0 + 4), (ww - 8), (hh - 8), rgb("#4a3e2a"));
      gold = rgb("#ffd860");
      txt = rgb("#e8dcc0");
      dim = rgb("#9a8e78");
      x = (x0 + 14);
      y = (y0 + 12);
      $K(s.text, s, [x, y, c.name, gold], {scale: 2});
      y = (y + 22);
      who = $fmt("Level %d %s %s", [c.level, c.race, c.cls]);
      s.text(x, y, who, txt);
      y = (y + font.LINE);
      exp = $fmt("Experience %d (next level %d)", [c.xp, xp_for((c.level + 1))]);
      s.text(x, y, exp, dim);
      y = (y + (font.LINE + 6));
      wide = ($max2(font.width(who), font.width(exp)) > 166);
      self.mid_y = (($T(self.dolled) || $T(wide)) ? y : (y0 + 34));
      if ($T(g.hooks.get("sheet"))) {
        self.draw_custom(g, s, c, $get(g.hooks, "sheet")(g, c), x, y, x0, y0);
      } else {
        self.draw_stock(g, s, c, x, y, x0, y0);
      }
      if ($T(self.dolled)) {
        self.draw_worn(g, s, c, x0, y0, ww, hh);
      } else {
        self.draw_items(g, s, c, x0, y0, ww, hh);
      }
      return null;
    },
    draw_custom: function (g, s, c, sheet, x, y, x0, y0) {
      const self = this;
      let gold, txt, dim, key, gap, sx, title, lines, a, b, line, text, right;
      gold = rgb("#ffd860");
      txt = rgb("#e8dcc0");
      dim = rgb("#9a8e78");
      for (const $49 of [["stats", 0], ["info", 6]]) {
        const $50 = $u($49);
        key = $50[0];
        gap = $50[1];
        y = $iadd(y, gap);
        for (const $51 of sheet.get(key, [])) {
          const $52 = $u($51);
          a = $52[0];
          b = $52[1];
          s.text(x, y, a, txt);
          $K(s.text, s, [(x + 160), y, b, gold], {align: "right"});
          y = $iadd(y, font.LINE);
        }
      }
      sx = (x0 + 186);
      y = self.mid_y;
      for (const $54 of sheet.get("sections", [])) {
        const $55 = $u($54);
        title = $55[0];
        lines = $55[1];
        s.text(sx, y, title, gold);
        y = (y + (font.LINE + 2));
        for (const $56 of lines) {
          line = $56;
          {
            const $57 = (Array.isArray(line) ? line : [line, ""]);
            const $58 = $u($57);
            text = $58[0];
            right = $58[1];
          }
          s.text(sx, y, text, ((right != null) ? txt : dim));
          if ($T(right)) {
            $K(s.text, s, [(sx + 140), y, right, dim], {align: "right"});
          }
          y = $iadd(y, font.LINE);
        }
        y = (y + 4);
      }
      return null;
    },
    draw_stock: function (g, s, c, x, y, x0, y0) {
      const self = this;
      let gold, txt, dim, k, weapon, hit, info, a, b, sx, spells, v, sid, TRAITS, t, sp;
      gold = rgb("#ffd860");
      txt = rgb("#e8dcc0");
      dim = rgb("#9a8e78");
      for (const $60 of STATS) {
        k = $60;
        v = $getattr(c, k);
        s.text(x, y, $get(STAT_NAMES, k), txt);
        $K(s.text, s, [(x + 110), y, $b.str(v), gold], {align: "right"});
        b = bonus(v);
        if ($T(b)) {
          s.text((x + 118), y, $fmt1("%+d", b), dim);
        }
        y = $iadd(y, font.LINE);
      }
      y = (y + 6);
      weapon = $or(c.item("weapon"), () => $d([]));
      hit = $add(c.to_hit(), ($T(weapon.get("range")) ? $sub(bonus(c.dx), bonus(c.st)) : 0));
      info = [["Hit points", $fmt("%d/%d", [c.hp, c.maxhp])], [w("Points"), $fmt("%d/%d", [c.sp, c.maxsp])], [w("armour_class"), $b.str(c.ac())], ["To hit", $fmt1("%+d", hit)], ["Damage", add_bonus(c.damage_dice(), ($T(weapon.get("range")) ? 0 : c.damage_bonus()))], ["Attacks", $b.str(c.attacks())], ["Condition", w(c.status)]];
      if ($T(weapon.get("ammo"))) {
        $n.insert(info, 5, [$n.capitalize($get(weapon, "ammo")), $b.str(g.st.supplies.get($get(weapon, "ammo"), 0))]);
      }
      for (const $62 of info) {
        const $63 = $u($62);
        a = $63[0];
        b = $63[1];
        s.text(x, y, a, txt);
        $K(s.text, s, [(x + 150), y, b, gold], {align: "right"});
        y = $iadd(y, font.LINE);
      }
      sx = (x0 + 186);
      y = self.mid_y;
      spells = c.spells();
      if ($T(spells)) {
        s.text(sx, y, w("Magic"), gold);
        y = (y + (font.LINE + 2));
        for (const $65 of spells) {
          sid = $65;
          sp = $get(SPELLS, sid);
          s.text(sx, y, $fmt1("%s", $get(sp, "name")), txt);
          $K(s.text, s, [(sx + 120), y, $fmt1("%d", $get(sp, "sp")), dim], {align: "right"});
          y = $iadd(y, font.LINE);
        }
      }
      if ($T(c.traits)) {
        y = (y + 4);
        s.text(sx, y, w("Traits"), gold);
        y = (y + (font.LINE + 2));
        TRAITS = $req("rules").TRAITS;
        for (const $67 of c.traits) {
          t = $67;
          s.text(sx, y, TRAITS.get(t, $d([])).get("name", t), txt);
          y = $iadd(y, font.LINE);
        }
      }
      return null;
    },
    draw_worn: function (g, s, c, x0, y0, ww, hh) {
      const self = this;
      let gold, txt, dim, ex, y, slot, label, n, iid, line;
      gold = rgb("#ffd860");
      txt = rgb("#e8dcc0");
      dim = rgb("#9a8e78");
      wardrobe.draw_doll(g, s, c, ($add(x0, ww) - 144), (y0 + 10));
      ex = (x0 + 336);
      y = (y0 + 12);
      s.text(ex, y, "Wearing", gold);
      y = (y + (font.LINE + 2));
      for (const $68 of $get(wardrobe.spec(g), "slots")) {
        const $69 = $u($68);
        slot = $69[0];
        label = $69[1];
        iid = c.equip.get(slot);
        if ($T(iid)) {
          s.text(ex, y, font.fit($get($get(ITEMS, iid), "name"), 138), txt);
          y = (y + font.LINE);
        }
      }
      y = (y + 6);
      s.text(ex, y, $fmt("Pack (%d/%d)", [$b.len(c.pack), PACK]), gold);
      y = (y + (font.LINE + 2));
      self.sel = $max2(0, $min2(self.sel, ($b.len(c.pack) - 1)));
      self.rows = [];
      { let $70n = 0; for (const $70 of c.pack) {
        n = $70n++;
        iid = $70;
        if ((n === self.sel)) {
          s.rect((ex - 4), (y - 1), 142, font.LINE, rgb("#4a3c26"));
        }
        s.text(ex, y, font.fit($get($get(ITEMS, iid), "name"), 138), txt);
        $n.append($attr(self, "rows"), [n, y]);
        y = (y + font.LINE);
      } }
      if ($T(c.pack)) {
        for (const $71 of $slice(font.wrap(describe($get(ITEMS, $get(c.pack, self.sel))), 138), null, Math.max(0, Math.floor(((($add(y0, hh) - 24) - y) - 4) / font.LINE)))) {
          line = $71;
          s.text(ex, (y + 4), line, dim);
          y = (y + font.LINE);
        }
      }
      self.btns = draw_buttons(s, [["Use", "enter"], ["Costume", "c"], ["Trade", "t"], ["Drop", "x"], [(font.LEFT + " Prev"), "left"], [("Next " + font.RIGHT), "right"], ["Back", "esc"]], (x0 + 12), ($add(y0, hh) - 20), (ww - 24));
      return null;
    },
    draw_items: function (g, s, c, x0, y0, ww, hh) {
      const self = this;
      let gold, txt, dim, figure, ex, y, name_x, bar, fit, ents, n, kind, v, below, iid, tall, it, desc, ok, room, line;
      gold = rgb("#ffd860");
      txt = rgb("#e8dcc0");
      dim = rgb("#9a8e78");
      figure = g.hooks.get("figure");
      ex = (x0 + 340);
      y = (y0 + 12);
      {
        const $72 = ($T(figure) ? [(ex + 45), 152] : [(ex + 56), 270]);
        const $73 = $u($72);
        name_x = $73[0];
        bar = $73[1];
      }
      fit = ($T(figure) ? ((t, x) => font.fit(t, (((ex + bar) - 4) - x))) : ((t, x) => t));
      self.list_right = (ex + bar);
      if ($T(figure)) {
        tall = $getattr(figure, "height", 192);
        figure(g, s, c, ($add(x0, ww) - 134), (y0 + 10), 124, tall);
      }
      s.text(ex, y, "Equipment", gold);
      y = (y + (font.LINE + 2));
      ents = self.entries(c);
      self.sel = $min2(self.sel, ($b.len(ents) - 1));
      self.rows = [];
      { let $74n = 0; for (const $74 of ents) {
        n = $74n++;
        const $75 = $u($74);
        kind = $75[0];
        v = $75[1];
        if (((kind === "pack") && (v === 0))) {
          y = (y + 6);
          s.text(ex, y, $fmt("Pack (%d/%d)", [$b.len(c.pack), PACK]), gold);
          y = (y + (font.LINE + 2));
        }
        if ((n === self.sel)) {
          s.rect((ex - 4), (y - 1), bar, font.LINE, rgb("#4a3c26"));
        }
        if ((kind === "equip")) {
          iid = c.equip.get(v);
          s.text(ex, y, w(("slot_" + v)), dim);
          s.text(name_x, y, ($T(iid) ? fit($get($get(ITEMS, iid), "name"), name_x) : "-"), ($T(iid) ? txt : dim));
        } else {
          iid = $get(c.pack, v);
          it = $get(ITEMS, iid);
          ok = $or(can_use(c.cls, it), () => !$in($get(it, "kind"), SLOT_OF));
          s.text(ex, y, fit($get(it, "name"), ex), ($T(ok) ? txt : rgb("#c07060")));
        }
        $n.append($attr(self, "rows"), [n, y]);
        y = (y + font.LINE);
      } }
      if (!$T(c.pack)) {
        y = (y + 6);
        s.text(ex, y, "Pack (empty)", gold);
        y = (y + font.LINE);
      }
      below = (y + 5);
      {
        const $76 = $get(ents, self.sel);
        const $77 = $u($76);
        kind = $77[0];
        v = $77[1];
      }
      iid = ((kind === "equip") ? c.equip.get(v) : $get(c.pack, v));
      y = ($add(y0, hh) - 38);
      if ($T(iid)) {
        it = $get(ITEMS, iid);
        desc = describe(it);
        if ((!($T(can_use(c.cls, it))) && $in($get(it, "kind"), SLOT_OF))) {
          desc = $iadd(desc, $fmt1("  (%s cannot use this)", c.cls));
        }
        if (($T(figure) && (tall > 192))) {
          y = below;
          room = Math.floor((($add(y0, hh) - 22) - y) / font.LINE);
          for (const $78 of $slice(font.wrap(desc, (bar - 4)), null, room)) {
            line = $78;
            s.text(ex, y, line, dim);
            y = (y + font.LINE);
          }
        } else {
          s.text((ex - 4), (y - 14), $slice(desc, null, 52), dim);
        }
      }
      self.btns = draw_buttons(s, [["Use / Wear", "enter"], ["Trade", "t"], ["Drop", "d"], [(font.LEFT + " Prev"), "left"], [("Next " + font.RIGHT), "right"], ["Back", "esc"]], (x0 + 12), ($add(y0, hh) - 20), (ww - 24));
      return null;
    },
    key: function (g, k) {
      const self = this;
      let c, ents, kind, v, err, it, iid, give;
      c = $get(g.party, self.i);
      self.dolled = $T(wardrobe.spec(g));
      ents = self.entries(c);
      self.sel = $max2(0, $min2(self.sel, ($b.len(ents) - 1)));
      if ((k === "esc")) {
        $n.pop(g, self);
        return null;
      }
      if (($T(self.dolled) && (k === "c"))) {
        g.push(wardrobe.WardrobeMode(self.i));
        return null;
      }
      if ((!$T(ents) && (k === "up" || k === "w" || k === "down" || k === "s" || k === "enter" || k === "space" || k === "e" || k === "u" || k === "x" || k === "t"))) {
        return null;
      }
      if ((k === "up" || k === "w")) {
        self.sel = $modn((self.sel - 1), $b.len(ents));
      } else if ((k === "down" || k === "s")) {
        self.sel = $modn((self.sel + 1), $b.len(ents));
      } else if ((k === "left" || k === "a")) {
        self.i = $modn((self.i - 1), $b.len(g.party));
        self.sel = 0;
      } else if ((k === "right" || k === "d")) {
        self.i = $modn((self.i + 1), $b.len(g.party));
        self.sel = 0;
      } else if (($in(k, "123456") && ($b.len(k) === 1) && ($b.int(k) <= $b.len(g.party)))) {
        self.i = ($b.int(k) - 1);
        self.sel = 0;
      } else if ((k === "enter" || k === "space" || k === "e" || k === "u")) {
        {
          const $79 = $get(ents, self.sel);
          const $80 = $u($79);
          kind = $80[0];
          v = $80[1];
        }
        if (!$T(c.alive)) {
          g.say($fmt1("%s is in no state to do that.", c.name));
          return null;
        }
        if ((kind === "equip")) {
          err = c.unequip(v);
          if ($T(err)) {
            g.say(err);
          }
        } else {
          it = $get(ITEMS, $get(c.pack, v));
          if ($in($get(it, "kind"), SLOT_OF)) {
            err = c.equip_item(v);
            if ($T(err)) {
              g.say(err);
            } else {
              g.sound.play("menu");
            }
          } else if ($T(it.get("use"))) {
            g.use_item(self.i, v);
          } else {
            g.say($fmt("%s looks at the %s.", [c.name, $get(it, "name")]));
          }
        }
      } else if (((k === "x") || ((k === "d") && !$T(self.dolled)))) {
        {
          const $81 = $get(ents, self.sel);
          const $82 = $u($81);
          kind = $82[0];
          v = $82[1];
        }
        if ((kind === "pack")) {
          iid = $get(c.pack, v);
          if (($get(ITEMS, iid).get("kind") === "quest")) {
            g.say("You'd better keep that.");
            return null;
          }
          g.yesno($fmt1("Drop the %s? It will be gone for good.", $get($get(ITEMS, iid), "name")), (() => [$n.remove(c.pack, iid), g.say($fmt("%s drops the %s.", [c.name, $get($get(ITEMS, iid), "name")]))]));
        }
      } else if ((k === "t")) {
        {
          const $83 = $get(ents, self.sel);
          const $84 = $u($83);
          kind = $84[0];
          v = $84[1];
        }
        if ((kind !== "pack")) {
          g.say("Take it off first.");
          return null;
        }
        iid = $get(c.pack, v);
        give = (j) => {
          let o;
          o = $get(g.party, j);
          if ($T(o.give(iid))) {
            $n.remove(c.pack, iid);
            g.say($fmt("%s gives the %s to %s.", [c.name, $get($get(ITEMS, iid), "name"), o.name]));
          } else {
            g.say($fmt1("%s's pack is full.", o.name));
          }
          return null;
        };
        $K(g.ask, g, [$fmt1("Give the %s to?", $get($get(ITEMS, iid), "name")), (($86) => {
          const $r = [];
          let j, o;
          for (const $87 of $86) {
            const $88 = $u($87);
            j = $88[0];
            o = $88[1];
            $r.push([o.name, j, !$eq(j, self.i)]);
          }
          return $r;
        })($b.enumerate(g.party)), give], {on_cancel: (() => null)});
      }
      return null;
    },
    click: function (g, x, y) {
      const self = this;
      let b, n, ry, i;
      b = hit_button($getattr(self, "btns", []), x, y);
      if ($T(b)) {
        self.key(g, b);
        return null;
      }
      if (($le(RY, y) && $lt(y, $add(RY, RH)))) {
        i = Math.floor(($sub(y, RY) - 19) / 15);
        if (((0 <= i) && (i < $b.len(g.party)))) {
          self.i = i;
          self.sel = 0;
        }
        return null;
      }
      for (const $89 of $attr(self, "rows")) {
        const $90 = $u($89);
        n = $90[0];
        ry = $90[1];
        if (((((ry - 1) <= y) && (y < ($add(ry, font.LINE) - 1))) && ((340 < x) && $lt(x, self.list_right)))) {
          self.sel = n;
          return null;
        }
      }
      return null;
    },
  });
  SheetMode.$made.$class = SheetMode;
  SheetMode.$called = "SheetMode";
  $M.SheetMode = SheetMode;
  describe = (it) => {
    let k, d;
    k = $get(it, "kind");
    if (((k === "weapon") && $T(it.get("dmg")))) {
      d = $fmt1("Weapon, %s damage", $get(it, "dmg"));
      if ($T(it.get("hit"))) {
        d = $iadd(d, $fmt1(", %+d to hit", $get(it, "hit")));
      }
      if ($T(it.get("range"))) {
        d = $iadd(d, $fmt1(", range %d'", $get(it, "range")));
      }
    } else if ((k === "armor" || k === "shield" || k === "helm" || k === "gloves" || k === "ring")) {
      d = $fmt("%s, armour %+d", [$get($d(["armor", "Armour", "shield", "Shield", "helm", "Helm", "gloves", "Gloves", "ring", "Ring"]), k), it.get("ac", 0)]);
    } else if ((it.get("use") === "heal")) {
      d = "Restores hit points (Enter)";
    } else if ((it.get("use") === "cure")) {
      d = "Cures poison and paralysis (Enter)";
    } else if ((it.get("use") === "spell")) {
      d = $fmt1("%s (Enter)", $get($get(SPELLS, $get(it, "spell")), "name"));
    } else if ((it.get("use") === "light")) {
      d = "Light in the dark (Enter)";
    } else if ((k === "ammo")) {
      d = "Ammunition";
    } else if ((k === "key")) {
      d = "A key. It opens something.";
    } else {
      d = it.get("text", "Something important.");
    }
    if (($T(it.get("text")) && (k !== "quest"))) {
      d = $get(it, "text");
    }
    if ($T(it.get("price"))) {
      d = $iadd(d, $fmt("  Worth %d %s", [Math.floor($get(it, "price") / 2), w("money")]));
    }
    return d;
  };
  $M.describe = describe;
  GameOverMode = $class("GameOverMode", Mode, {
    place: "Your party has fallen",
    draw: function (g, s) {
      const self = this;
      let own, big, y, line;
      $K(g.draw_scene, g, [s], {dim: 0.3});
      own = $getattr(g.d, "DEATH_ART", null);
      big = g.picture(($T(own) ? own : "bones"));
      if (!$T(own)) {
        big = big.scaled($mul(big.w, 2), $mul($attr(big, "h"), 2));
      }
      s.blit(big, ((VX + Math.floor(VW / 2)) - Math.floor(big.w / 2)), ($sub($add(VY, VH), $attr(big, "h")) - ($T(own) ? 0 : 20)));
      y = TY;
      $K(s.text, s, [(TX + Math.floor(TW / 2)), y, "Alas!", INK_HI], {scale: 2, align: "center"});
      y = (y + 26);
      for (const $93 of font.wrap($getattr(g.d, "DEATH", "Your party has perished in the dark. Their bones will join the others."), TW)) {
        line = $93;
        s.text(TX, y, line, INK);
        y = $iadd(y, font.LINE);
      }
      y = (y + 10);
      $K(s.text, s, [(TX + Math.floor(TW / 2)), y, "Press a key.", INK_DIM], {align: "center"});
      return null;
    },
    key: function (g, k) {
      const self = this;
      g.replace_all(TitleMode());
      return null;
    },
  });
  GameOverMode.$made.$class = GameOverMode;
  GameOverMode.$called = "GameOverMode";
  $M.GameOverMode = GameOverMode;
  EndMode = $class("EndMode", Mode, {
    place: "",
    __init__: $f(function (pages) {
      const self = this;
      self.pages = pages;
      self.i = 0;
      return null;
    }, ["pages"]),
    draw: function (g, s) {
      const self = this;
      let page, pic, y, line, img;
      page = $get(self.pages, self.i);
      pic = page.get("art");
      if ($T(pic)) {
        s.rect(VX, VY, VW, VH, rgb(page.get("bg", "#000000")));
        img = g.picture(pic);
        s.blit(img, ((VX + Math.floor(VW / 2)) - Math.floor(img.w / 2)), $sub($add(VY, VH), $attr(img, "h")));
      } else {
        g.draw_scene(s);
      }
      y = TY;
      if ($T(page.get("title"))) {
        $K(s.text, s, [(TX + Math.floor(TW / 2)), y, $get(page, "title"), INK_TITLE], {align: "center"});
        y = (y + (font.LINE + 6));
      }
      for (const $96 of font.wrap($get(page, "text"), TW)) {
        line = $96;
        s.text(TX, y, line, INK);
        y = $iadd(y, font.LINE);
      }
      $K(s.text, s, [(TX + Math.floor(TW / 2)), ($add(TY, TH) - 10), "(press a key)", INK_DIM], {align: "center"});
      return null;
    },
    key: function (g, k) {
      const self = this;
      self.i = (self.i + 1);
      if ((self.i >= $b.len(self.pages))) {
        $n.pop(g, self);
      }
      return null;
    },
    click: function (g, x, y) {
      const self = this;
      self.key(g, "enter");
      return null;
    },
  });
  EndMode.$made.$class = EndMode;
  EndMode.$called = "EndMode";
  $M.EndMode = EndMode;
},
music($req, $M) {
  const $shell = $req("shell");
  let math, random, RATE, VOLUME, NOTE_STEPS, TUNES, note_number, freq_of, chord_note, check, synth_note, synth_drum, render;
  math = $req("math");
  $M.math = math;
  random = $req("random");
  $M.random = random;
  RATE = 22050;
  $M.RATE = RATE;
  VOLUME = 0.55;
  $M.VOLUME = VOLUME;
  NOTE_STEPS = $d(["C", 0, "D", 2, "E", 4, "F", 5, "G", 7, "A", 9, "B", 11]);
  $M.NOTE_STEPS = NOTE_STEPS;
  TUNES = $d(["title", $d(["tempo", 150, "bar", 8, "chords", "Dm Dm Bb A  Dm Gm A Dm", "lead", ["square", 0.25, 0.06], "melody", "\n            D4 - - - F4 - A4 -    | D5 - - - C5 - A4 -    |\n            Bb4 - - - A4 - G4 -   | A4 - - - - - E4 -     |\n            F4 - A4 - D5 - F5 -   | G5 - F5 - D5 - Bb4 -  |\n            A4 - C#5 - E5 - G4 -  | D4 - - - - - . .", "voices", [["triangle", 0.5, 0.22, "R2 - - - F2 - - -"], ["square", 0.125, 0.025, ". . T4 . . . F4 ."]], "drums", "k . . . s . . ."]), "town", $d(["tempo", 260, "bar", 8, "chords", "D G D A  D G A D", "lead", ["square", 0.25, 0.065], "melody", "\n            F#4 - A4 - D5 - A4 -  | B4 - D5 - G5 - D5 -   |\n            A4 - F#4 - A4 - D5 -  | C#5 - E5 - A4 - - -   |\n            D5 - F#5 - A5 - F#5 - | G5 - B4 - D5 - G5 -   |\n            E5 - C#5 - A4 - C#5 - | D5 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . F2 . R2 . F2 ."], ["square", 0.25, 0.03, ". T4 . F4 . T4 . F4"]], "drums", "k . h . s . h ."]), "dungeon", $d(["tempo", 140, "bar", 8, "chords", "Am Am F E  Am Dm E Am", "lead", ["triangle", 0.5, 0.09], "melody", "\n            A3 - - - . . E4 -     | C4 - - - B3 - A3 -    |\n            F3 - - - . . A3 -     | G#3 - - - - - . .     |\n            E4 - - - D4 - C4 -    | F4 - - - E4 - D4 -    |\n            B3 - G#3 - E3 - - -   | A3 - - - . . . .", "voices", [["triangle", 0.5, 0.16, "R2 - - - - - - -"], ["square", 0.125, 0.02, ". . . F3 . . . T3"]], "drums", "k . . . . . . ."]), "halls", $d(["tempo", 180, "bar", 8, "chords", "Dm Bb Gm A  Dm Bb A A", "lead", ["square", 0.125, 0.06], "melody", "\n            D4 - E4 - F4 - E4 -   | D4 - - - Bb3 - - -    |\n            G3 - A3 - Bb3 - D4 -  | C#4 - - - A3 - - -    |\n            F4 - G4 - A4 - G4 -   | F4 - - - D4 - - -     |\n            E4 - F4 - E4 - C#4 -  | A3 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 R2 . R2 R2 . R2 ."], ["square", 0.125, 0.025, ". . F3 . . T3 . ."]], "drums", "k . s . k k s ."]), "combat", $d(["tempo", 300, "bar", 8, "chords", "Em Em C D  Em Em C B", "lead", ["square", 0.25, 0.06], "melody", "\n            E4 E4 G4 E4 B4 E4 G4 E4   | E5 - D5 - B4 - G4 -     |\n            C5 - E5 - G5 - E5 -       | D5 - F#5 - A5 - F#5 -   |\n            E4 E4 G4 E4 B4 E4 G4 E4   | G5 - F#5 - E5 - B4 -    |\n            C5 - B4 - A4 - G4 -       | F#4 - - - D#4 - - -", "voices", [["triangle", 0.5, 0.22, "R2 R3 R2 R3 R2 R3 R2 R3"], ["square", 0.125, 0.025, "T4 . F4 . T4 . F4 ."]], "drums", "k h s h k k s h"]), "victory", $d(["tempo", 240, "bar", 8, "loop", false, "chords", "C F G C", "lead", ["square", 0.25, 0.07], "melody", "\n            C5 - E5 - G5 - C6 -   | A5 - - - F5 - A5 -    |\n            G5 - B5 - D6 - B5 -   | C6 - - - - - . .", "voices", [["triangle", 0.5, 0.22, "R2 - R2 - R2 - R2 -"], ["square", 0.25, 0.03, "T4 . F4 . T4 . F4 ."]], "drums", "k . s . k . s ."])]);
  $M.TUNES = TUNES;
  note_number = (name) => {
    let n;
    n = ($get(NOTE_STEPS, $get(name, 0)) + (12 * ($b.int($get(name, -1)) + 1)));
    return ((n + $n.count($slice(name, 1, -1), "#")) - $n.count($slice(name, 1, -1), "b"));
  };
  $M.note_number = note_number;
  freq_of = (midi) => {
    return (440.0 * Math.pow(2, ((midi - 69) / 12)));
  };
  $M.freq_of = freq_of;
  chord_note = (chord, token) => {
    let minor, root;
    minor = $n.endswith(chord, "m");
    root = note_number($add(($T(minor) ? $slice(chord, null, -1) : chord), $get(token, 1)));
    return $add(root, $get($d(["R", 0, "T", ($T(minor) ? 3 : 4), "F", 7]), $get(token, 0)));
  };
  $M.chord_note = chord_note;
  check = (tune) => {
    let bar, chords, steps, t, _, pattern, ch;
    bar = $get(tune, "bar");
    chords = $n.split($get(tune, "chords"));
    steps = $b.len($n.split($n.replace($get(tune, "melody"), "|", " ")));
    if ((steps !== $mul($b.len(chords), bar))) {
      throw $err("ValueError", $fmt("melody has %d steps, not %d", [steps, $mul($b.len(chords), bar)]));
    }
    for (const $1 of $n.split($n.replace($get(tune, "melody"), "|", " "))) {
      t = $1;
      if (!$in(t, ".-")) {
        note_number(t);
      }
    }
    for (const $2 of $get(tune, "voices")) {
      const $3 = $u($2);
      _ = $3[0];
      _ = $3[1];
      _ = $3[2];
      pattern = $3[3];
      if (($b.len($n.split(pattern)) !== bar)) {
        throw $err("ValueError", $fmt("voice pattern %r is not %d steps", [pattern, bar]));
      }
      for (const $4 of $n.split(pattern)) {
        t = $4;
        if (!$in(t, ".-")) {
          for (const $5 of chords) {
            ch = $5;
            chord_note(ch, t);
          }
        }
      }
    }
    if (($b.len($n.split($get(tune, "drums"))) !== bar)) {
      throw $err("ValueError", $fmt1("drum pattern is not %d steps", bar));
    }
    return null;
  };
  $M.check = check;
  synth_note = (buf, start, n, freq, wave, duty, gain) => {
    let att, rel, step, k, ph, env, v;
    att = Math.trunc((0.004 * RATE));
    rel = Math.max(1, Math.min(Math.trunc((0.025 * RATE)), Math.floor(n / 3)));
    step = (freq / RATE);
    for (let $6 = 0, $6e = $min2(n, ($b.len(buf) - start)); $6 < $6e; $6 += 1) {
      k = $6;
      ph = $modn((k * step), 1.0);
      if ((wave === "square")) {
        v = ((ph < duty) ? 1.0 : -1.0);
      } else {
        v = ((ph < 0.5) ? ((4 * ph) - 1) : (3 - (4 * ph)));
      }
      env = $mul(gain, (1 - ((0.3 * k) / n)));
      if ((k < att)) {
        env = $mul(env, (k / att));
      } else if ((k > (n - rel))) {
        env = $mul(env, ((n - k) / rel));
      }
      { const $7 = buf, $8 = (start + k); $set($7, $8, $iadd($get($7, $8), $mul(v, env))); }
    }
    return null;
  };
  $M.synth_note = synth_note;
  synth_drum = (buf, start, kind, rng) => {
    let n, gain, a, y, x_prev, k, x, t;
    if ((kind === "k")) {
      n = Math.trunc((0.12 * RATE));
      for (let $9 = 0, $9e = $min2(n, ($b.len(buf) - start)); $9 < $9e; $9 += 1) {
        k = $9;
        t = (k / RATE);
        { const $10 = buf, $11 = (start + k); $set($10, $11, ($get($10, $11) + ((0.35 * Math.pow((1 - (k / n)), 2)) * math.sin(((2 * math.pi) * ((110 * t) - ((160 * t) * t))))))); }
      }
      return null;
    }
    {
      const $12 = ((kind === "s") ? [Math.trunc((0.11 * RATE)), 0.12, 0.75] : [Math.trunc((0.03 * RATE)), 0.06, 0.95]);
      const $13 = $u($12);
      n = $13[0];
      gain = $13[1];
      a = $13[2];
    }
    {
      const $14 = 0.0;
      y = $14;
      x_prev = $14;
    }
    for (let $15 = 0, $15e = $min2(n, ($b.len(buf) - start)); $15 < $15e; $15 += 1) {
      k = $15;
      x = rng.uniform(-1, 1);
      y = $mul(a, $sub($add(y, x), x_prev));
      x_prev = x;
      { const $16 = buf, $17 = (start + k); $set($16, $17, $iadd($get($16, $17), $mul($mul(y, gain), Math.pow((1 - (k / n)), 2)))); }
    }
    return null;
  };
  $M.synth_drum = synth_drum;
  render = (tune) => {
    let step, chords, bar, nsteps, tail, buf, play, melody, wave, duty, gain, pattern, rng, i, t;
    check(tune);
    step = Math.trunc(((RATE * 60) / $get(tune, "tempo")));
    chords = $n.split($get(tune, "chords"));
    bar = $get(tune, "bar");
    nsteps = $mul($b.len(chords), bar);
    tail = ($T(tune.get("loop", true)) ? 0 : Math.floor(RATE / 2));
    buf = $mul([0.0], ($mul(nsteps, step) + tail));
    play = (tokens, wave, duty, gain, pitch) => {
      let i, j;
      i = 0;
      while ((i < $b.len(tokens))) {
        j = (i + 1);
        while (((j < $b.len(tokens)) && ($get(tokens, j) === "-"))) {
          j = (j + 1);
        }
        if (!$in($get(tokens, i), ".-")) {
          synth_note(buf, (i * step), ((j - i) * step), freq_of(pitch(i, $get(tokens, i))), wave, duty, gain);
        }
        i = j;
      }
      return null;
    };
    melody = $n.split($n.replace($get(tune, "melody"), "|", " "));
    {
      const $18 = $get(tune, "lead");
      const $19 = $u($18);
      wave = $19[0];
      duty = $19[1];
      gain = $19[2];
    }
    play(melody, wave, duty, gain, ((i, t) => note_number(t)));
    for (const $20 of $get(tune, "voices")) {
      const $21 = $u($20);
      wave = $21[0];
      duty = $21[1];
      gain = $21[2];
      pattern = $21[3];
      play($mul($n.split(pattern), $b.len(chords)), wave, duty, gain, ((i, t) => chord_note($get(chords, Math.floor(i / bar)), t)));
    }
    rng = random.Random(1);
    { let $22n = 0; for (const $22 of $mul($n.split($get(tune, "drums")), $b.len(chords))) {
      i = $22n++;
      t = $22;
      if ((t !== ".")) {
        synth_drum(buf, (i * step), t, rng);
      }
    } }
    return (($23) => {
      const $r = [];
      let v;
      for (const $24 of $23) {
        v = $24;
        $r.push($mul(v, VOLUME));
      }
      return $r;
    })(buf);
  };
  $M.render = render;
},
paint($req, $M) {
  const $shell = $req("shell");
  let math, random, Image, bayer, rgb, make_ramp, LIGHT, _l, RAMPS, Painter, ramp;
  math = $req("math");
  $M.math = math;
  random = $req("random");
  $M.random = random;
  Image = $req("gfx").Image;
  bayer = $req("gfx").bayer;
  rgb = $req("gfx").rgb;
  make_ramp = $req("gfx").ramp;
  $M.Image = Image;
  $M.bayer = bayer;
  $M.rgb = rgb;
  $M.make_ramp = make_ramp;
  LIGHT = [-0.48, -0.62, 0.62];
  $M.LIGHT = LIGHT;
  _l = math.sqrt($b.sum((($1) => {
    const $r = [];
    let v;
    for (const $2 of $1) {
      v = $2;
      $r.push($mul(v, v));
    }
    return $r;
  })(LIGHT)));
  $M._l = _l;
  LIGHT = $b.tuple((($3) => {
    const $r = [];
    let v;
    for (const $4 of $3) {
      v = $4;
      $r.push((v / _l));
    }
    return $r;
  })(LIGHT));
  $M.LIGHT = LIGHT;
  RAMPS = $d(["bone", ["#2a2018", "#5a4a38", "#8f7f66", "#c2b496", "#e8dfc6", "#fffbea"], "skin", ["#3a1c14", "#7a3e2c", "#b06a4c", "#d89a74", "#f4c8a0"], "paleskin", ["#2c2830", "#5e5660", "#8e8690", "#bcb4b8", "#e6e0dc"], "darkskin", ["#20120c", "#4a2a1a", "#74462c", "#9c6a46", "#c49068"], "green", ["#0e1a0c", "#24401c", "#3e6a2c", "#62983e", "#94c45a", "#cceb8c"], "rotgreen", ["#141a10", "#2e3a22", "#4c5a36", "#6e7c50", "#98a274"], "slime", ["#06200e", "#0e4a1c", "#1c7a2c", "#38b040", "#7ade5c", "#d2ffa8"], "fur", ["#1a120c", "#3c2a1c", "#634630", "#8a6848", "#b48e66"], "greyfur", ["#141418", "#34343c", "#58585e", "#808084", "#acacae"], "black", ["#060608", "#141418", "#24242c", "#3a3a46", "#56566a"], "steel", ["#101418", "#2c3440", "#4e5a68", "#7e8c9c", "#b4c2d0", "#eef6ff"], "darksteel", ["#08080c", "#18181f", "#2c2c38", "#484858", "#70708a", "#a0a0c0"], "iron", ["#100c0a", "#2a221e", "#463a32", "#665648", "#8c7a68"], "rust", ["#1c0c06", "#4a2210", "#78401e", "#a4602e", "#c88a52"], "gold", ["#2a1804", "#6a4408", "#a8780e", "#dcb020", "#fae070", "#fffbd0"], "wood", ["#1a0e06", "#3e2412", "#62401e", "#8a5e30", "#b08048"], "stone", ["#18181c", "#38383e", "#5a5a60", "#7e7e82", "#a6a6a6", "#d0d0cc"], "red", ["#1e0406", "#4c0a0e", "#801418", "#b82424", "#e45038", "#ffa078"], "crimson", ["#160208", "#3a0614", "#600c22", "#8c1830", "#b83048"], "blue", ["#060a1e", "#0e1e4a", "#1c367a", "#3058b0", "#5a8ae0", "#a8ccff"], "purple", ["#100618", "#2a0e3c", "#481a62", "#6a2c8c", "#9450b8", "#c890e4"], "cloth", ["#16100c", "#32261c", "#52402e", "#766048", "#9c8466"], "white", ["#3a3a44", "#7a7a86", "#b4b4be", "#dcdce4", "#ffffff"], "ash", ["#141214", "#2e2a2c", "#4c4648", "#6e6668", "#948a8a", "#bcb2ae"], "ember", ["#3a0a00", "#8a2200", "#d45a00", "#ff9a10", "#ffd860", "#fffde0"], "ghost", ["#061418", "#0e3038", "#1c5a64", "#3a8c94", "#7cc4c4", "#d4fff8"], "eyered", ["#5a0000", "#c00000", "#ff3020", "#ff9a70", "#ffffff"], "eyegold", ["#5a3a00", "#c08800", "#ffd020", "#fff090", "#ffffff"], "eyecyan", ["#004a5a", "#00a0c0", "#40f0ff", "#c0ffff", "#ffffff"], "eyegreen", ["#003a10", "#00a030", "#40ff60", "#c0ffc8", "#ffffff"], "water", ["#04142a", "#0a2c54", "#14508a", "#2c7cbc", "#64b0e4", "#c8ecff"], "leaf", ["#06140a", "#0e2a12", "#1c4a1c", "#2e6e28", "#4c9636", "#86c454"], "pink", ["#3a1018", "#7a2c38", "#b45664", "#e08c94", "#ffc4c4"], "flame", ["#5a0a00", "#c42800", "#ff6a00", "#ffb020", "#fff070", "#ffffff"], "shadow", ["#000000", "#08060a", "#121018", "#1c1a24"], "teeth", ["#5a5040", "#a89c80", "#e6dcc0", "#ffffff"], "mouth", ["#100204", "#3a0810", "#6a1420"], "hair", ["#0c0806", "#2a1a10", "#4a301c", "#6e4a2a", "#94683c"], "greyhair", ["#2a2a2e", "#5e5e64", "#8e8e94", "#c0c0c4", "#eeeeee"], "blond", ["#2a1a06", "#6a4a14", "#a8822c", "#d8b450", "#f8e08c"], "redhair", ["#200804", "#5a1a08", "#963414", "#c85a24", "#ec8c48"], "leather", ["#140c06", "#341e10", "#583620", "#7e5432", "#a47a50"], "glass", ["#0a1420", "#1c3448", "#38607e", "#6a98b4", "#b4dcf0", "#ffffff"], "violetglow", ["#2a0a40", "#6a20a0", "#a050e0", "#d8a0ff", "#ffffff"]]);
  $M.RAMPS = RAMPS;
  Painter = $class("Painter", null, {
    __init__: $f(function (w, h, seed = 0) {
      const self = this;
      { const $5 = w, $6 = h;
        self.w = $5;
        self.h = $6;
      }
      self.mat = $mul([null], $mul(w, h));
      self.lum = $mul([0.0], $mul(w, h));
      self.rng = random.Random(seed);
      self.ramps = $dict(RAMPS);
      self.glow = new $S();
      return null;
    }, ["w", "h", "seed"]),
    material: $f(function (name, ...colours) {
      const self = this;
      const _by_name = $rest(colours);
      let glow;
      glow = _by_name.get("glow", false);
      $set(self.ramps, name, colours);
      if ($T(glow)) {
        self.glow.add(name);
      }
      return null;
    }, ["name"], "last"),
    _box: function (x0, y0, x1, y1) {
      const self = this;
      return [Math.max(0, Math.trunc(math.floor(x0))), Math.max(0, Math.trunc(math.floor(y0))), $min2(self.w, (Math.trunc(math.ceil(x1)) + 1)), $min2($attr(self, "h"), (Math.trunc(math.ceil(y1)) + 1))];
    },
    _put: function (x, y, m, L, tex) {
      const self = this;
      let i;
      i = $add($mul(y, self.w), x);
      if ($T(tex)) {
        L = $iadd(L, $mul((self.rng.random() - 0.5), tex));
      }
      $set(self.mat, i, m);
      $set(self.lum, i, L);
      return null;
    },
    ellipse: $f(function (cx, cy, rx, ry, m, lum = null, bias = 0.0, tex = 0.0, angle = 0.0, light = LIGHT, power = 1.0) {
      const self = this;
      let r, x0, y0, x1, y1, ca, sa, y, dy, x, dx, u, v, d2, nz, nx, ny, L;
      r = $max2(rx, ry);
      {
        const $7 = self._box($sub(cx, r), $sub(cy, r), $add(cx, r), $add(cy, r));
        const $8 = $u($7);
        x0 = $8[0];
        y0 = $8[1];
        x1 = $8[2];
        y1 = $8[3];
      }
      { const $9 = math.cos(angle), $10 = math.sin(angle);
        ca = $9;
        sa = $10;
      }
      for (let $11 = y0, $11e = y1; $11 < $11e; $11 += 1) {
        y = $11;
        dy = ((y + 0.5) - cy);
        for (let $12 = x0, $12e = x1; $12 < $12e; $12 += 1) {
          x = $12;
          dx = ((x + 0.5) - cx);
          u = (((dx * ca) + (dy * sa)) / rx);
          v = (((-dx * sa) + (dy * ca)) / ry);
          d2 = ((u * u) + (v * v));
          if ((d2 > 1.0)) {
            continue;
          }
          if ((m == null)) {
            $set(self.mat, ($mul(y, self.w) + x), null);
            continue;
          }
          if ((lum == null)) {
            nz = math.sqrt((1.0 - d2));
            nx = ((u * ca) - (v * sa));
            ny = ((u * sa) + (v * ca));
            L = $add($add($mul(nx, $get(light, 0)), $mul(ny, $get(light, 1))), $mul(nz, $get(light, 2)));
            L = (((Math.pow($max2(0.0, L), power) * 0.8) + 0.18) + bias);
          } else {
            L = lum;
          }
          self._put(x, y, m, L, tex);
        }
      }
      return null;
    }, ["cx", "cy", "rx", "ry", "m", "lum", "bias", "tex", "angle", "light", "power"]),
    circle: $f(function (cx, cy, r, m, lum = null, kw = new $D()) {
      const self = this;
      $K(self.ellipse, self, [cx, cy, r, r, m, lum], {}, kw);
      return null;
    }, ["cx", "cy", "r", "m", "lum"], true),
    limb: $f(function (x0, y0, x1, y1, r0, r1, m, lum = null, bias = 0.0, tex = 0.0) {
      const self = this;
      let rr, bx0, by0, bx1, by1, vx, vy, ll, y, py, x, px, t, qx, qy, r, ddx, ddy, d2, nx, ny, nz, L;
      rr = $max2(r0, r1);
      {
        const $14 = self._box($sub($min2(x0, x1), rr), $sub($min2(y0, y1), rr), $add($max2(x0, x1), rr), $add($max2(y0, y1), rr));
        const $15 = $u($14);
        bx0 = $15[0];
        by0 = $15[1];
        bx1 = $15[2];
        by1 = $15[3];
      }
      { const $16 = $sub(x1, x0), $17 = $sub(y1, y0);
        vx = $16;
        vy = $17;
      }
      ll = $or($add($mul(vx, vx), $mul(vy, vy)), () => 1e-09);
      for (let $18 = by0, $18e = by1; $18 < $18e; $18 += 1) {
        y = $18;
        py = (y + 0.5);
        for (let $19 = bx0, $19e = bx1; $19 < $19e; $19 += 1) {
          x = $19;
          px = (x + 0.5);
          t = ($add($mul((px - x0), vx), $mul((py - y0), vy)) / ll);
          t = ((t < 0) ? 0.0 : ((t > 1) ? 1.0 : t));
          { const $20 = $add(x0, $mul(vx, t)), $21 = $add(y0, $mul(vy, t));
            qx = $20;
            qy = $21;
          }
          r = $add(r0, $mul($sub(r1, r0), t));
          { const $22 = (px - qx), $23 = (py - qy);
            ddx = $22;
            ddy = $23;
          }
          d2 = ((ddx * ddx) + (ddy * ddy));
          if ((d2 > $mul(r, r))) {
            continue;
          }
          if ((m == null)) {
            $set(self.mat, ($mul(y, self.w) + x), null);
            continue;
          }
          if ((lum == null)) {
            { const $24 = (ddx / r), $25 = (ddy / r);
              nx = $24;
              ny = $25;
            }
            nz = math.sqrt(Math.max(0.0, ((1.0 - (nx * nx)) - (ny * ny))));
            L = $add($add($mul(nx, $get(LIGHT, 0)), $mul(ny, $get(LIGHT, 1))), $mul(nz, $get(LIGHT, 2)));
            L = (($mul($max2(0.0, L), 0.8) + 0.18) + bias);
          } else {
            L = lum;
          }
          self._put(x, y, m, L, tex);
        }
      }
      return null;
    }, ["x0", "y0", "x1", "y1", "r0", "r1", "m", "lum", "bias", "tex"]),
    chain: $f(function (pts, r0, r1, m, kw = new $D()) {
      const self = this;
      let n, i, ra, rb;
      n = ($b.len(pts) - 1);
      for (let $26 = 0, $26e = n; $26 < $26e; $26 += 1) {
        i = $26;
        ra = (r0 + ($mul($sub(r1, r0), i) / n));
        rb = (r0 + ($mul($sub(r1, r0), (i + 1)) / n));
        $K(self.limb, self, [$get($get(pts, i), 0), $get($get(pts, i), 1), $get($get(pts, (i + 1)), 0), $get($get(pts, (i + 1)), 1), ra, rb, m], {}, kw);
      }
      return null;
    }, ["pts", "r0", "r1", "m"], true),
    poly: $f(function (pts, m, lum = 0.6, grad = 0.0, tex = 0.0, gradx = 0.0) {
      const self = this;
      let ys, xs, ymin, ymax, xmin, xmax, hh, ww, n, y, py, cross, i, k, ax, ay, bx, by, xa, xb, x, L;
      ys = (($28) => {
        const $r = [];
        let p;
        for (const $29 of $28) {
          p = $29;
          $r.push($get(p, 1));
        }
        return $r;
      })(pts);
      xs = (($30) => {
        const $r = [];
        let p;
        for (const $31 of $30) {
          p = $31;
          $r.push($get(p, 0));
        }
        return $r;
      })(pts);
      { const $32 = $b.min(ys), $33 = $b.max(ys);
        ymin = $32;
        ymax = $33;
      }
      { const $34 = $b.min(xs), $35 = $b.max(xs);
        xmin = $34;
        xmax = $35;
      }
      hh = $max2(1e-06, $sub(ymax, ymin));
      ww = $max2(1e-06, $sub(xmax, xmin));
      n = $b.len(pts);
      for (let $36 = Math.max(0, $b.int(ymin)), $36e = $min2($attr(self, "h"), (Math.trunc(math.ceil(ymax)) + 1)); $36 < $36e; $36 += 1) {
        y = $36;
        py = (y + 0.5);
        cross = [];
        for (let $37 = 0, $37e = n; $37 < $37e; $37 += 1) {
          i = $37;
          {
            const $38 = $get(pts, i);
            const $39 = $u($38);
            ax = $39[0];
            ay = $39[1];
          }
          {
            const $40 = $get(pts, $modn((i + 1), n));
            const $41 = $u($40);
            bx = $41[0];
            by = $41[1];
          }
          if ((((ay <= py) && (py < by)) || ((by <= py) && (py < ay)))) {
            $n.append(cross, (ax + ($mul((py - ay), $sub(bx, ax)) / $sub(by, ay))));
          }
        }
        $n.sort(cross, null, null);
        for (let $42 = 0, $42e = ($b.len(cross) - 1); $42 < $42e; $42 += 2) {
          k = $42;
          xa = Math.max(0, Math.trunc(math.ceil(($get(cross, k) - 0.5))));
          xb = $min2(self.w, Math.trunc(math.ceil(($get(cross, (k + 1)) - 0.5))));
          for (let $43 = xa, $43e = xb; $43 < $43e; $43 += 1) {
            x = $43;
            if ((m == null)) {
              $set(self.mat, ($mul(y, self.w) + x), null);
              continue;
            }
            L = $add($add(lum, $mul(grad, (((py - ymin) / hh) - 0.5))), $mul(gradx, ((((x + 0.5) - xmin) / ww) - 0.5)));
            self._put(x, y, m, L, tex);
          }
        }
      }
      return null;
    }, ["pts", "m", "lum", "grad", "tex", "gradx"]),
    rect: $f(function (x, y, w, h, m, lum = 0.6, grad = 0.0, tex = 0.0, gradx = 0.0) {
      const self = this;
      self.poly([[x, y], [$add(x, w), y], [$add(x, w), $add(y, h)], [x, $add(y, h)]], m, lum, grad, tex, gradx);
      return null;
    }, ["x", "y", "w", "h", "m", "lum", "grad", "tex", "gradx"]),
    line: $f(function (x0, y0, x1, y1, m, lum = 0.5, w = 1.0) {
      const self = this;
      $K(self.limb, self, [x0, y0, x1, y1, (w / 2), (w / 2), m], {lum: lum});
      return null;
    }, ["x0", "y0", "x1", "y1", "m", "lum", "w"]),
    shade_where: function (test, delta, mats = null) {
      const self = this;
      let y, x, i;
      for (let $45 = 0, $45e = $attr(self, "h"); $45 < $45e; $45 += 1) {
        y = $45;
        for (let $46 = 0, $46e = self.w; $46 < $46e; $46 += 1) {
          x = $46;
          i = ($mul(y, self.w) + x);
          if ((($get(self.mat, i) != null) && ((mats == null) || $in($get(self.mat, i), mats)))) {
            if ($T(test(x, y))) {
              { const $47 = self.lum, $48 = i; $set($47, $48, $iadd($get($47, $48), delta)); }
            }
          }
        }
      }
      return null;
    },
    speckle: function (m, p, delta) {
      const self = this;
      let i, mm;
      { let $49n = 0; for (const $49 of self.mat) {
        i = $49n++;
        mm = $49;
        if (($eq(mm, m) && $lt(self.rng.random(), p))) {
          { const $50 = self.lum, $51 = i; $set($50, $51, $iadd($get($50, $51), $mul(delta, ((self.rng.random() < 0.5) ? 1 : -1)))); }
        }
      } }
      return null;
    },
    image: $f(function (outline = "#0a080c", inner_lines = true) {
      const self = this;
      let w, h, mat, lum, px, oc, ramps, y, x, i, m, r, L, q, k;
      { const $52 = self.w, $53 = $attr(self, "h");
        w = $52;
        h = $53;
      }
      { const $54 = self.mat, $55 = self.lum;
        mat = $54;
        lum = $55;
      }
      px = $mul([null], $mul(w, h));
      oc = ($T(outline) ? rgb(outline) : null);
      ramps = (($56) => {
        const $r = new $D();
        let k, v;
        for (const $57 of $56) {
          const $58 = $u($57);
          k = $58[0];
          v = $58[1];
          $r.set(k, (($59) => {
            const $r = [];
            let c;
            for (const $60 of $59) {
              c = $60;
              $r.push(rgb(c));
            }
            return $r;
          })(v));
        }
        return $r;
      })(self.ramps.items());
      for (let $61 = 0, $61e = h; $61 < $61e; $61 += 1) {
        y = $61;
        for (let $62 = 0, $62e = w; $62 < $62e; $62 += 1) {
          x = $62;
          i = ($mul(y, w) + x);
          m = $get(mat, i);
          if ((m == null)) {
            if ((oc != null)) {
              if ((((x > 0) && ($get(mat, (i - 1)) != null)) || ((x < (w - 1)) && ($get(mat, (i + 1)) != null)) || ((y > 0) && ($get(mat, (i - w)) != null)) || ((y < (h - 1)) && ($get(mat, (i + w)) != null)))) {
                $set(px, i, oc);
              }
            }
            continue;
          }
          r = $get(ramps, m);
          L = $get(lum, i);
          if (($T(inner_lines) && !$in(m, self.glow))) {
            if ((((y > 0) && ($get(mat, (i - w)) != null) && !$eq($get(mat, (i - w)), m) && ($get(lum, (i - w)) > (L + 0.05))) || ((x > 0) && ($get(mat, (i - 1)) != null) && !$eq($get(mat, (i - 1)), m) && ($get(lum, (i - 1)) > (L + 0.05))))) {
              L = (L - 0.22);
            }
          }
          L = ((L < 0) ? 0.0 : ((L >= 1) ? 0.999 : L));
          q = $mul(L, ($b.len(r) - 1));
          k = $b.int(q);
          if ((((q - k) > bayer(x, y)) && (k < ($b.len(r) - 1)))) {
            k = (k + 1);
          }
          $set(px, i, $get(r, k));
        }
      }
      return Image.from_pixels(w, h, px);
    }, ["outline", "inner_lines"]),
  });
  Painter.$made.$class = Painter;
  Painter.$called = "Painter";
  $M.Painter = Painter;
  ramp = $f((...stops) => {
    const _by_name = $rest(stops);
    let n;
    n = _by_name.get("n", 6);
    return $K(make_ramp, null, [...stops], {n: n});
  }, [], "last");
  $M.ramp = ramp;
},
rules($req, $M) {
  const $shell = $req("shell");
  let random, re, _DICE, roll, add_bonus, dice_max, BONUS_TABLE, bonus, STATS, STAT_NAMES, STAT_ABBR, BASE_AC, GOLD_XP, HOOKS, TRAITS, save, RACES, CLASSES, skilled, XP_TABLE, MAX_LEVEL, xp_for, ITEMS, LOOT, can_use, SLOTS, SLOT_OF, PACK, SPELLS, spell_level_cap, known_spells, MONSTERS, Character, has_tag, UNLIVING, death_text, Foe, Group;
  random = $req("random");
  $M.random = random;
  re = $req("re");
  $M.re = re;
  _DICE = re.compile("^\\s*(\\d*)d(\\d+)\\s*([+-]\\s*\\d+)?\\s*$");
  $M._DICE = _DICE;
  const $1 = random;
  roll = (expr, rng = $1) => {
    let m, n, s, k;
    if ($isint(expr)) {
      return expr;
    }
    m = _DICE.match(expr);
    if (!$T(m)) {
      return $b.int(expr);
    }
    n = $b.int($or(m.group(1), () => 1));
    s = $b.int(m.group(2));
    k = $b.int($n.replace($or(m.group(3), () => "0"), " ", ""));
    return ($b.sum((() => {
      const $r = [];
      let _;
      for (let $3 = 0, $3e = n; $3 < $3e; $3 += 1) {
        _ = $3;
        $r.push(rng.randint(1, s));
      }
      return $r;
    })()) + k);
  };
  $M.roll = roll;
  add_bonus = (expr, b) => {
    let m, k;
    m = (typeof expr === "string" ? _DICE.match(expr) : null);
    if (!$T(m)) {
      return ((!(typeof expr === "string") || $n.isdigit($n.lstrip($n.strip(expr), "-"))) ? $b.str($add(roll(expr), b)) : expr);
    }
    k = ($b.int($n.replace($or(m.group(3), () => "0"), " ", "")) + b);
    return $fmt("%sd%s%s", [m.group(1), m.group(2), (k ? $fmt1("%+d", k) : "")]);
  };
  $M.add_bonus = add_bonus;
  dice_max = (expr) => {
    let m;
    if ($isint(expr)) {
      return expr;
    }
    m = _DICE.match(expr);
    if (!$T(m)) {
      return $b.int(expr);
    }
    return (($b.int($or(m.group(1), () => 1)) * $b.int(m.group(2))) + $b.int($n.replace($or(m.group(3), () => "0"), " ", "")));
  };
  $M.dice_max = dice_max;
  BONUS_TABLE = null;
  $M.BONUS_TABLE = BONUS_TABLE;
  bonus = (stat) => {
    if ($T($M.BONUS_TABLE)) {
      return $get($M.BONUS_TABLE, $max2(0, $min2(($b.len($M.BONUS_TABLE) - 1), stat)));
    }
    return Math.max(-2, Math.min(3, (Math.floor((stat - 10) / 2) - ((stat < 10) ? 1 : 0))));
  };
  $M.bonus = bonus;
  STATS = ["st", "iq", "dx", "cn", "lk"];
  $M.STATS = STATS;
  STAT_NAMES = $d(["st", "Strength", "iq", "Intellect", "dx", "Dexterity", "cn", "Constitution", "lk", "Luck"]);
  $M.STAT_NAMES = STAT_NAMES;
  STAT_ABBR = $d(["st", "ST", "iq", "IQ", "dx", "DX", "cn", "CN", "lk", "LK"]);
  $M.STAT_ABBR = STAT_ABBR;
  BASE_AC = 10;
  $M.BASE_AC = BASE_AC;
  GOLD_XP = 0;
  $M.GOLD_XP = GOLD_XP;
  HOOKS = $d(["new_character", null, "start_hp", null, "level_up", null, "sp", null, "save", null, "on_radiation", null, "take", null]);
  $M.HOOKS = HOOKS;
  TRAITS = $d([]);
  $M.TRAITS = TRAITS;
  const $4 = random;
  save = $f((c, kind, rng = $4) => {
    let stat;
    if (((kind === "poison") && $T(c.trait("poison_immune")))) {
      return true;
    }
    if (((kind === "radiation") && $T(c.trait("rad_immune")))) {
      return true;
    }
    if (((kind === "paralyze") && $T(c.trait("stun_immune")))) {
      return true;
    }
    if ($T($get(HOOKS, "save"))) {
      return $get(HOOKS, "save")(c, kind, rng);
    }
    stat = $d(["breath", c.dx, "trap", c.dx, "paralyze", c.lk, "poison", 0, "radiation", c.cn]).get(kind, 0);
    return $le(rng.randint(1, 20), stat);
  }, ["c", "kind", "rng"]);
  $M.save = save;
  RACES = $d(["Human", $d(["st", 0, "iq", 0, "dx", 0, "cn", 0, "lk", 1, "text", "Steady and adaptable, a little luckier than most."]), "Elf", $d(["st", -1, "iq", 2, "dx", 1, "cn", -1, "lk", 0, "text", "Quick and clever, but slight."]), "Dwarf", $d(["st", 1, "iq", -1, "dx", -1, "cn", 2, "lk", 0, "text", "Tough as the stone they mine."]), "Halfling", $d(["st", -2, "iq", 0, "dx", 2, "cn", 0, "lk", 2, "text", "Small, nimble and outrageously lucky."])]);
  $M.RACES = RACES;
  CLASSES = $d(["Fighter", $d(["abbr", "FI", "hd", 10, "atk", 1.0, "magic", null, "every", 5, "gear", new $S(["all"]), "text", "Master of every weapon and armour. Gains an extra attack every five levels."]), "Paladin", $d(["abbr", "PA", "hd", 9, "atk", 1.0, "magic", "priest", "magic_from", 3, "every", 7, "gear", new $S(["all"]), "text", "A holy warrior: fights nearly as well as a fighter and learns priest prayers from third level."]), "Rogue", $d(["abbr", "RO", "hd", 6, "atk", 0.75, "magic", null, "every", 0, "gear", new $S(["blade", "blunt", "light", "bow"]), "skills", new $S(["locks", "traps", "search"]), "text", "Picks locks, disarms traps on chests, and strikes hard from behind the front line."]), "Priest", $d(["abbr", "PR", "hd", 8, "atk", 0.67, "magic", "priest", "every", 0, "gear", new $S(["blunt", "hammer", "light", "medium"]), "text", "Heals the party, cures poison, turns the undead and raises the fallen."]), "Mage", $d(["abbr", "MA", "hd", 4, "atk", 0.5, "magic", "mage", "every", 0, "gear", new $S(), "text", "Weak in body, mighty in spells: fire, frost, light and the secrets of the maze."])]);
  $M.CLASSES = CLASSES;
  skilled = (c, skill) => {
    return $in(skill, $get(CLASSES, c.cls).get("skills", []));
  };
  $M.skilled = skilled;
  XP_TABLE = [0, 0, 120, 300, 600, 1000, 1600, 2500, 3800, 5600, 8000, 11000, 15000, 20000];
  $M.XP_TABLE = XP_TABLE;
  MAX_LEVEL = ($b.len(XP_TABLE) - 1);
  $M.MAX_LEVEL = MAX_LEVEL;
  xp_for = (level) => {
    if ((level < $b.len(XP_TABLE))) {
      return $get(XP_TABLE, level);
    }
    return ($get(XP_TABLE, -1) + (((level - $b.len(XP_TABLE)) + 1) * 6000));
  };
  $M.xp_for = xp_for;
  ITEMS = $d(["dagger", $d(["name", "Dagger", "kind", "weapon", "dmg", "1d4", "price", 6, "verb", "stabs"]), "staff", $d(["name", "Quarterstaff", "kind", "weapon", "dmg", "1d6", "price", 5, "verb", "strikes"]), "club", $d(["name", "Club", "kind", "weapon", "dmg", "1d6", "price", 4, "gear", "blunt", "verb", "clubs"]), "mace", $d(["name", "Mace", "kind", "weapon", "dmg", "1d6+1", "price", 18, "gear", "blunt", "verb", "smashes"]), "shortsword", $d(["name", "Short Sword", "kind", "weapon", "dmg", "1d6", "hit", 1, "price", 22, "gear", "blade", "verb", "slashes"]), "longsword", $d(["name", "Long Sword", "kind", "weapon", "dmg", "1d8", "hit", 1, "price", 45, "gear", "heavy", "verb", "slashes"]), "warhammer", $d(["name", "War Hammer", "kind", "weapon", "dmg", "1d8+1", "price", 60, "gear", "hammer", "verb", "hammers"]), "battleaxe", $d(["name", "Battle Axe", "kind", "weapon", "dmg", "1d10", "price", 70, "gear", "heavy", "verb", "hacks"]), "shortbow", $d(["name", "Short Bow", "kind", "weapon", "dmg", "1d6", "price", 35, "gear", "bow", "range", 50, "ammo", "arrows", "verb", "shoots"]), "crossbow", $d(["name", "Crossbow", "kind", "weapon", "dmg", "1d8+1", "price", 80, "gear", "heavy", "range", 40, "ammo", "arrows", "verb", "shoots"]), "arrows", $d(["name", "Arrows (20)", "kind", "ammo", "ammo", "arrows", "amount", 20, "price", 8]), "robes", $d(["name", "Robes", "kind", "armor", "ac", 1, "price", 6]), "leather", $d(["name", "Leather Armour", "kind", "armor", "ac", 2, "price", 30, "gear", "light"]), "chain", $d(["name", "Chain Mail", "kind", "armor", "ac", 4, "price", 110, "gear", "medium"]), "plate", $d(["name", "Plate Armour", "kind", "armor", "ac", 6, "price", 320, "gear", "plate"]), "buckler", $d(["name", "Buckler", "kind", "shield", "ac", 1, "price", 16, "gear", "light"]), "kite", $d(["name", "Kite Shield", "kind", "shield", "ac", 2, "price", 60, "gear", "medium"]), "cap", $d(["name", "Leather Cap", "kind", "helm", "ac", 1, "price", 14, "gear", "light"]), "helm", $d(["name", "Iron Helm", "kind", "helm", "ac", 2, "price", 70, "gear", "plate"]), "gauntlets", $d(["name", "Gauntlets", "kind", "gloves", "ac", 1, "price", 40, "gear", "medium"]), "potion", $d(["name", "Healing Potion", "kind", "potion", "use", "heal", "amount", "3d8+2", "price", 35, "verb", "drinks"]), "antidote", $d(["name", "Antidote", "kind", "potion", "use", "cure", "price", 20, "verb", "drinks"]), "torch", $d(["name", "Torch", "kind", "torch", "use", "light", "light", 3.2, "turns", 160, "price", 4, "verb", "lights"]), "firescroll", $d(["name", "Scroll of Flame", "kind", "scroll", "use", "spell", "spell", "FLAM", "price", 60, "verb", "reads"]), "returnscroll", $d(["name", "Scroll of Return", "kind", "scroll", "use", "spell", "spell", "HOME", "price", 120, "verb", "reads"])]);
  $M.ITEMS = ITEMS;
  LOOT = ["potion", "potion", "antidote", "torch"];
  $M.LOOT = LOOT;
  can_use = (cls, item) => {
    let groups, g;
    groups = $get($get(CLASSES, cls), "gear");
    g = item.get("gear", "any");
    return ((g === "any") || $in("all", groups) || $in(g, groups));
  };
  $M.can_use = can_use;
  SLOTS = ["weapon", "armor", "shield", "helm", "gloves", "ring"];
  $M.SLOTS = SLOTS;
  SLOT_OF = $d(["weapon", "weapon", "armor", "armor", "shield", "shield", "helm", "helm", "gloves", "gloves", "ring", "ring", "amulet", "ring"]);
  $M.SLOT_OF = SLOT_OF;
  PACK = 8;
  $M.PACK = PACK;
  SPELLS = $d(["ARBO", $d(["name", "Arc Bolt", "school", "mage", "level", 1, "sp", 3, "colour", "#80c8ff", "target", "foe", "effect", "damage", "dice", "2d6", "per", 1, "combat", true, "text", "A crackling bolt for one foe."]), "GLIM", $d(["name", "Glimmer", "school", "mage", "level", 1, "sp", 2, "colour", "#fff0b0", "target", "none", "effect", "light", "light", 5.0, "turns", 300, "combat", false, "text", "Magical light: see far down the halls."]), "FLAM", $d(["name", "Flame Fan", "school", "mage", "level", 2, "sp", 6, "colour", "#ff7020", "target", "group", "effect", "damage", "dice", "2d6", "per", 1, "combat", true, "text", "Fire washes over a group of foes."]), "SEEK", $d(["colour", "#c0a0ff", "name", "Seeker", "school", "mage", "level", 2, "sp", 4, "target", "none", "effect", "locate", "combat", false, "text", "Tells where you stand and maps the halls nearby."]), "WARD", $d(["name", "Mystic Ward", "school", "mage", "level", 3, "sp", 5, "colour", "#90b0ff", "target", "party", "effect", "ward", "amount", 2, "combat", true, "text", "The whole party is harder to hit this fight."]), "DOZE", $d(["name", "Slumber", "school", "mage", "level", 3, "sp", 6, "colour", "#b080ff", "target", "group", "effect", "sleep", "immune", ["undead"], "combat", true, "text", "Puts a group of the living to sleep."]), "FROS", $d(["name", "Frost Storm", "school", "mage", "level", 4, "sp", 11, "colour", "#c8f4ff", "target", "foes", "effect", "damage", "dice", "3d6", "per", 1, "combat", true, "text", "Ice storms every foe within 30 feet."]), "PASS", $d(["name", "Passwall", "school", "mage", "level", 4, "sp", 9, "colour", "#d0d0ff", "target", "none", "effect", "phase", "combat", false, "text", "Walk through the wall in front of you."]), "DOOM", $d(["name", "Doom Bolt", "school", "mage", "level", 5, "sp", 16, "colour", "#7010c0", "target", "foe", "effect", "damage", "dice", "8d8", "per", 2, "combat", true, "text", "Terrible black fire for one foe."]), "HOME", $d(["name", "Homeward", "school", "mage", "level", 5, "sp", 14, "colour", "#ffffff", "target", "none", "effect", "recall", "combat", false, "text", "Carries the party back to town."]), "MEND", $d(["name", "Mend Wounds", "school", "priest", "level", 1, "sp", 2, "colour", "#70ff90", "target", "ally", "effect", "heal", "dice", "2d6", "per", 1, "combat", true, "text", "Heals one companion."]), "BLES", $d(["name", "Blessing", "school", "priest", "level", 1, "sp", 3, "colour", "#ffe070", "target", "party", "effect", "bless", "amount", 2, "combat", true, "text", "The party strikes truer this fight."]), "CURE", $d(["name", "Purify", "school", "priest", "level", 2, "sp", 4, "colour", "#a0ffe0", "target", "ally", "effect", "cure", "combat", true, "text", "Cures poison and paralysis."]), "TURN", $d(["name", "Turn Undead", "school", "priest", "level", 2, "sp", 5, "colour", "#fff4c0", "target", "group", "effect", "turn", "tag", "undead", "combat", true, "text", "Holy power destroys a group of the undead."]), "SIGH", $d(["name", "Truesight", "school", "priest", "level", 3, "sp", 5, "colour", "#ffffa0", "target", "none", "effect", "sight", "turns", 200, "combat", false, "text", "Reveals hidden doors as you walk."]), "HEAL", $d(["name", "Healing Light", "school", "priest", "level", 3, "sp", 9, "colour", "#70ff90", "target", "party", "effect", "heal", "dice", "2d8", "per", 1, "combat", true, "text", "Heals the whole party."]), "SMIT", $d(["name", "Smite", "school", "priest", "level", 4, "sp", 8, "colour", "#ffe060", "target", "foe", "effect", "smite", "dice", "4d8", "per", 1, "bane", "undead", "combat", true, "text", "Holy wrath on one foe, doubled against the undead."]), "RAIS", $d(["name", "Raise Dead", "school", "priest", "level", 5, "sp", 20, "colour", "#ffffff", "target", "ally", "effect", "raise", "combat", false, "text", "Returns a fallen companion to life."])]);
  $M.SPELLS = SPELLS;
  spell_level_cap = (cls, level) => {
    let c, start, lv;
    c = $get(CLASSES, cls);
    if (!($T(c.get("magic")))) {
      return 0;
    }
    start = c.get("magic_from", 1);
    if ($lt(level, start)) {
      return 0;
    }
    lv = ($sub(level, start) + 1);
    return Math.min(5, Math.floor((lv + 1) / 2));
  };
  $M.spell_level_cap = spell_level_cap;
  known_spells = (cls, level) => {
    let cap, school;
    cap = spell_level_cap(cls, level);
    school = $get(CLASSES, cls).get("magic");
    return (($5) => {
      const $r = [];
      let k, s;
      for (const $6 of $5) {
        const $7 = $u($6);
        k = $7[0];
        s = $7[1];
        if (!(($eq($get(s, "school"), school) && $le($get(s, "level"), cap)))) continue;
        $r.push(k);
      }
      return $r;
    })(SPELLS.items());
  };
  $M.known_spells = known_spells;
  MONSTERS = $d(["rat", $d(["name", "Giant Rat", "plural", "Giant Rats", "art", "rat", "level", 1, "hp", "2d4", "ac", 8, "hits", 1, "dmg", "1d3", "xp", 8, "gold", "1d4", "group", [2, 5], "special", ["poison:10"]]), "bat", $d(["name", "Cave Bat", "plural", "Cave Bats", "art", "bat", "level", 1, "hp", "1d6", "ac", 6, "hits", 1, "dmg", "1d3", "xp", 6, "gold", "0", "group", [3, 6]]), "kobold", $d(["name", "Kobold", "plural", "Kobolds", "art", "kobold", "level", 1, "hp", "1d8+1", "ac", 7, "hits", 1, "dmg", "1d6", "xp", 12, "gold", "2d6", "group", [2, 5]]), "slime", $d(["name", "Green Slime", "plural", "Green Slimes", "art", "slime", "level", 2, "hp", "3d8", "ac", 9, "hits", 1, "dmg", "1d6", "xp", 20, "gold", "2d8", "group", [1, 2], "special", ["poison:30"]]), "skeleton", $d(["name", "Skeleton", "plural", "Skeletons", "art", "skeleton", "level", 2, "hp", "2d8", "ac", 6, "hits", 1, "dmg", "1d6+1", "xp", 22, "gold", "2d6", "group", [2, 4], "tags", ["undead"]]), "zombie", $d(["name", "Zombie", "plural", "Zombies", "art", "zombie", "level", 3, "hp", "3d8+3", "ac", 8, "hits", 1, "dmg", "1d8+1", "xp", 30, "gold", "2d8", "group", [2, 4], "tags", ["undead"]]), "spider", $d(["name", "Giant Spider", "plural", "Giant Spiders", "art", "spider", "level", 3, "hp", "3d8", "ac", 5, "hits", 1, "dmg", "1d6", "xp", 40, "gold", "3d6", "group", [1, 3], "special", ["poison:35"]]), "ghoul", $d(["name", "Ghoul", "plural", "Ghouls", "art", "ghoul", "level", 4, "hp", "4d8", "ac", 5, "hits", 2, "dmg", "1d4+1", "xp", 55, "gold", "3d10", "group", [1, 4], "tags", ["undead"], "special", ["paralyze:12"]]), "cultist", $d(["name", "Ash Cultist", "plural", "Ash Cultists", "art", "cultist", "level", 4, "hp", "4d6", "ac", 7, "hits", 1, "dmg", "1d6", "xp", 60, "gold", "4d10", "group", [1, 3], "range", true, "shoots", "hurls a dagger at", "special", ["cast:ARBO:35"]]), "wraith", $d(["name", "Wraith", "plural", "Wraiths", "art", "wraith", "level", 6, "hp", "5d8", "ac", 3, "hits", 1, "dmg", "1d8", "xp", 110, "gold", "4d12", "group", [1, 3], "tags", ["undead"], "special", ["drain:15"]]), "orc", $d(["name", "Orc Brute", "plural", "Orc Brutes", "art", "orc", "level", 5, "hp", "5d10", "ac", 5, "hits", 1, "dmg", "2d6", "xp", 80, "gold", "5d10", "group", [2, 4]]), "imp", $d(["name", "Fire Imp", "plural", "Fire Imps", "art", "imp", "level", 5, "hp", "4d8", "ac", 3, "hits", 1, "dmg", "1d6", "xp", 90, "gold", "4d10", "group", [1, 3], "range", true, "shoots", "flings fire at", "special", ["breath:2d6:30"]]), "thief", $d(["name", "Grave Robber", "plural", "Grave Robbers", "art", "rogue", "level", 2, "hp", "2d8", "ac", 7, "hits", 1, "dmg", "1d6", "xp", 25, "gold", "4d10", "group", [2, 4]]), "deathknight", $d(["name", "Death Knight", "plural", "Death Knights", "art", "deathknight", "level", 7, "hp", "9d10", "ac", 0, "hits", 2, "dmg", "1d10+2", "xp", 400, "gold", "8d20", "group", [1, 2], "tags", ["undead"]])]);
  $M.MONSTERS = MONSTERS;
  Character = $class("Character", null, {
    __init__: $f(function (name = "", race = "Human", cls = "Fighter") {
      const self = this;
      self.name = name;
      self.race = race;
      self.cls = cls;
      self.level = 1;
      self.xp = 0;
      {
        const $8 = 10;
        self.st = $8;
        self.iq = $8;
        self.dx = $8;
        self.cn = $8;
        self.lk = $8;
      }
      {
        const $9 = 1;
        self.hp = $9;
        self.maxhp = $9;
      }
      {
        const $10 = 0;
        self.sp = $10;
        self.maxsp = $10;
      }
      self.status = "ok";
      self.equip = (($11) => {
        const $r = new $D();
        let s;
        for (const $12 of $11) {
          s = $12;
          $r.set(s, null);
        }
        return $r;
      })($M.SLOTS);
      self.pack = [];
      self.powers = [];
      self.traits = [];
      self.extra = $d([]);
      self.radfail = 0;
      self.look = $d([]);
      self.dyes = $d([]);
      self.outfits = $d([]);
      return null;
    }, ["name", "race", "cls"]),
    take: function (dmg) {
      const self = this;
      if ($T($get(HOOKS, "take"))) {
        $get(HOOKS, "take")(self, dmg);
      } else {
        self.hp = $sub(self.hp, dmg);
      }
      if ((self.hp <= 0)) {
        self.hp = 0;
        self.status = "dead";
        return true;
      }
      return false;
    },
    to_dict: function () {
      const self = this;
      return $dict($shell.vars(self));
    },
    trait: function (key) {
      const self = this;
      let total, t, v;
      total = self.extra.get(key, 0);
      for (const $14 of self.traits) {
        t = $14;
        v = TRAITS.get(t, $d([])).get(key, 0);
        if ((v === true)) {
          return true;
        }
        total = $iadd(total, ($T(v) ? v : 0));
      }
      return total;
    },
    reroll: function (rng = random) {
      const self = this;
      let mods, s, c, v;
      mods = $get(RACES, self.race);
      for (const $15 of $M.STATS) {
        s = $15;
        v = $b.sum($slice($b.sorted((() => {
          const $r = [];
          let _;
          for (let $17 = 0, $17e = 4; $17 < $17e; $17 += 1) {
            _ = $17;
            $r.push(rng.randint(1, 6));
          }
          return $r;
        })(), null, null), 1));
        $setattr(self, s, $max2(3, $min2(18, $add(v, mods.get(s, 0)))));
      }
      { const $18 = [], $19 = [], $20 = $d([]);
        self.powers = $18;
        self.traits = $19;
        self.extra = $20;
      }
      if ($T($get(HOOKS, "new_character"))) {
        $get(HOOKS, "new_character")(self, rng);
      }
      c = $get(CLASSES, self.cls);
      if ($T($get(HOOKS, "start_hp"))) {
        self.maxhp = $get(HOOKS, "start_hp")(self, rng);
      } else {
        self.maxhp = $max2(4, $add($get(c, "hd"), $mul(bonus(self.cn), 2)));
      }
      self.hp = self.maxhp;
      self.maxsp = self.sp_for_level(1);
      self.sp = self.maxsp;
      return null;
    },
    sp_for_level: function (level) {
      const self = this;
      let c, start, n;
      if ($T($get(HOOKS, "sp"))) {
        return $get(HOOKS, "sp")(self, level);
      }
      c = $get(CLASSES, self.cls);
      if (!($T(c.get("magic")))) {
        return 0;
      }
      start = c.get("magic_from", 1);
      if ($lt(level, start)) {
        return 0;
      }
      n = ($sub(level, start) + 1);
      return Math.max(2, ((n * (3 + bonus(self.iq))) + 2));
    },
    get abbr() {
      const self = this;
      return $get($get(CLASSES, self.cls), "abbr");
    },
    item: function (slot) {
      const self = this;
      let iid;
      iid = self.equip.get(slot);
      return ($T(iid) ? ITEMS.get(iid) : null);
    },
    ac: function (extra = 0) {
      const self = this;
      let a, s, it;
      a = (($M.BASE_AC - bonus(self.dx)) - self.trait("ac"));
      for (const $21 of $M.SLOTS) {
        s = $21;
        it = self.item(s);
        if ($T(it)) {
          a = (a - it.get("ac", 0));
        }
      }
      return (a - extra);
    },
    to_hit: function () {
      const self = this;
      let c, w, table, base;
      c = $get(CLASSES, self.cls);
      w = self.item("weapon");
      table = c.get("atk_table");
      base = ($T(table) ? $get(table, ($min2(self.level, $b.len(table)) - 1)) : $b.int($mul(self.level, $get(c, "atk"))));
      return $add($add($add(base, bonus(self.st)), self.trait("hit")), ($T(w) ? w.get("hit", 0) : 0));
    },
    damage_bonus: function () {
      const self = this;
      return $add(bonus(self.st), self.trait("dmg"));
    },
    damage_dice: function () {
      const self = this;
      let w;
      w = self.item("weapon");
      return ($T(w) ? $get(w, "dmg") : "1d2");
    },
    attacks: function () {
      const self = this;
      let c, every;
      c = $get(CLASSES, self.cls);
      every = c.get("every", 0);
      return ((1 + ($T(every) ? Math.floor(self.level / every) : 0)) + self.trait("attacks"));
    },
    get alive() {
      const self = this;
      return !$in(self.status, ["dead", "stoned"]);
    },
    get able() {
      const self = this;
      return $in(self.status, ["ok", "poisoned"]);
    },
    spells: function () {
      const self = this;
      return $add(known_spells(self.cls, self.level), (($22) => {
        const $r = [];
        let p;
        for (const $23 of $22) {
          p = $23;
          if (!$in(p, SPELLS)) continue;
          $r.push(p);
        }
        return $r;
      })($attr(self, "powers")));
    },
    can_level: function () {
      const self = this;
      return ((self.level < $M.MAX_LEVEL) && $ge(self.xp, xp_for((self.level + 1))));
    },
    level_up: function (rng = random) {
      const self = this;
      let c, gain, old, notes, st, newspells;
      c = $get(CLASSES, self.cls);
      self.level = (self.level + 1);
      if ($T($get(HOOKS, "level_up"))) {
        old = self.maxsp;
        notes = $or($get(HOOKS, "level_up")(self, rng), () => []);
        self.maxsp = self.sp_for_level(self.level);
        self.sp = $iadd(self.sp, $max2(0, $sub(self.maxsp, old)));
        return notes;
      }
      gain = $max2(1, $add(rng.randint(1, $get(c, "hd")), bonus(self.cn)));
      self.maxhp = $iadd(self.maxhp, gain);
      self.hp = $iadd(self.hp, gain);
      old = self.maxsp;
      self.maxsp = self.sp_for_level(self.level);
      self.sp = $iadd(self.sp, $sub(self.maxsp, old));
      notes = [$fmt1("+%d hit points", gain)];
      if ($gt(self.maxsp, old)) {
        $n.append(notes, $fmt1("+%d spell points", $sub(self.maxsp, old)));
      }
      st = rng.choice($M.STATS);
      if ((($getattr(self, st) < 18) && (rng.random() < 0.5))) {
        $setattr(self, st, ($getattr(self, st) + 1));
        $n.append(notes, ("+1 " + $get(STAT_NAMES, st)));
      }
      newspells = (($24) => {
        const $r = [];
        let s;
        for (const $25 of $24) {
          s = $25;
          if (!(!$in(s, known_spells(self.cls, (self.level - 1))))) continue;
          $r.push(s);
        }
        return $r;
      })(known_spells(self.cls, self.level));
      if ($T(newspells)) {
        $n.append(notes, ("new spells: " + $n.join(", ", (($26) => {
          const $r = [];
          let s;
          for (const $27 of $26) {
            s = $27;
            $r.push($get($get(SPELLS, s), "name"));
          }
          return $r;
        })(newspells))));
      }
      return notes;
    },
    give: function (iid) {
      const self = this;
      if (($b.len(self.pack) >= PACK)) {
        return false;
      }
      $n.append(self.pack, iid);
      return true;
    },
    equip_item: function (idx) {
      const self = this;
      let iid, it, slot, old;
      iid = $get(self.pack, idx);
      it = $get(ITEMS, iid);
      slot = SLOT_OF.get($get(it, "kind"));
      if (!$T(slot)) {
        return "That isn't something to wear or wield.";
      }
      if (!($T(can_use(self.cls, it)))) {
        return $fmt1("A %s cannot use that.", $n.lower(self.cls));
      }
      $n.pop(self.pack, idx);
      old = self.equip.get(slot);
      $set(self.equip, slot, iid);
      if ($T(old)) {
        $n.append(self.pack, old);
      }
      return null;
    },
    unequip: function (slot) {
      const self = this;
      let iid;
      iid = self.equip.get(slot);
      if (!$T(iid)) {
        return null;
      }
      if (($b.len(self.pack) >= PACK)) {
        return "No room in the pack.";
      }
      $set(self.equip, slot, null);
      $n.append(self.pack, iid);
      return null;
    },
  });
  Character.from_dict = function (d) {
      const cls = this;
      let c, s;
      c = cls();
      $shell.vars(c).update(d);
      for (const $13 of $M.SLOTS) {
        s = $13;
        c.equip.setdefault(s, null);
      }
      return c;
    };
  Character.roll_new = function (name, race, klass, rng = random) {
      const cls = this;
      let c;
      c = cls(name, race, klass);
      c.reroll(rng);
      return c;
    };
  Character.$made.$class = Character;
  Character.$called = "Character";
  $shell.tied(Character, "from_dict");
  $shell.tied(Character, "roll_new");
  $M.Character = Character;
  has_tag = (m, tag) => {
    return ($in(tag, m.get("tags", [])) || ((tag === "undead") && m.get("undead")));
  };
  $M.has_tag = has_tag;
  UNLIVING = new $S(["undead"]);
  $M.UNLIVING = UNLIVING;
  death_text = (m) => {
    let w;
    w = $req("words").w;
    if ($T(m.get("death"))) {
      return $get(m, "death");
    }
    if ((($28) => {
      let t;
      for (const $29 of $28) {
        t = $29;
        if ($T(has_tag(m, t))) return true;
      }
      return false;
    })(UNLIVING)) {
      return w("destroyed", $get(m, "name"));
    }
    return w("dies", $get(m, "name"));
  };
  $M.death_text = death_text;
  Foe = $class("Foe", null, {
    __init__: $f(function (kind, rng = random) {
      const self = this;
      self.kind = kind;
      {
        const $30 = $max2(1, roll($get($get(MONSTERS, kind), "hp"), rng));
        self.hp = $30;
        self.maxhp = $30;
      }
      self.asleep = 0;
      self.held = 0;
      return null;
    }, ["kind", "rng"]),
  });
  Foe.$made.$class = Foe;
  Foe.$called = "Foe";
  $M.Foe = Foe;
  Group = $class("Group", null, {
    __init__: $f(function (kind, n, dist = 10, rng = random) {
      const self = this;
      self.kind = kind;
      self.m = $get(MONSTERS, kind);
      self.foes = (() => {
        const $r = [];
        let _;
        for (let $32 = 0, $32e = n; $32 < $32e; $32 += 1) {
          _ = $32;
          $r.push(Foe(kind, rng));
        }
        return $r;
      })();
      self.dist = dist;
      return null;
    }, ["kind", "n", "dist", "rng"]),
    get alive() {
      const self = this;
      return (($33) => {
        const $r = [];
        let f;
        for (const $34 of $33) {
          f = $34;
          if (!((f.hp > 0))) continue;
          $r.push(f);
        }
        return $r;
      })(self.foes);
    },
    label: function () {
      const self = this;
      let n, name;
      n = $b.len(self.alive);
      name = ((n === 1) ? $get(self.m, "name") : $get(self.m, "plural"));
      return $fmt("%d %s (%d')", [n, name, self.dist]);
    },
  });
  Group.$made.$class = Group;
  Group.$called = "Group";
  $M.Group = Group;
},
sound($req, $M) {
  const $shell = $req("shell");
  let math, random, RATE, _env, tone, noise, seq, mixdown, EFFECTS;
  math = $req("math");
  $M.math = math;
  random = $req("random");
  $M.random = random;
  RATE = 22050;
  $M.RATE = RATE;
  _env = (n, attack = 0.005, release = 0.08) => {
    let a, r, out, i, v;
    a = Math.max(1, $b.int($mul(attack, RATE)));
    r = Math.max(1, $b.int($mul(release, RATE)));
    out = [];
    for (let $1 = 0, $1e = n; $1 < $1e; $1 += 1) {
      i = $1;
      v = 1.0;
      if ((i < a)) {
        v = (i / a);
      }
      if ((i > (n - r))) {
        v = Math.min(v, ((n - i) / r));
      }
      $n.append(out, v);
    }
    return out;
  };
  $M._env = _env;
  tone = $f((freq, dur, wave_ = "square", vol = 0.3, slide = 0.0, duty = 0.5) => {
    let n, env, out, ph, i, f, p, v;
    n = $b.int($mul(dur, RATE));
    env = _env(n);
    out = [];
    ph = 0.0;
    for (let $2 = 0, $2e = n; $2 < $2e; $2 += 1) {
      i = $2;
      f = (freq + ($mul(slide, i) / n));
      ph = (ph + (f / RATE));
      p = $modn(ph, 1.0);
      if ((wave_ === "square")) {
        v = ((p < duty) ? 1.0 : -1.0);
      } else if ((wave_ === "tri")) {
        v = ((4 * Math.abs((p - 0.5))) - 1);
      } else if ((wave_ === "saw")) {
        v = ((2 * p) - 1);
      } else {
        v = math.sin(((2 * math.pi) * p));
      }
      $n.append(out, $mul($mul(v, vol), $get(env, i)));
    }
    return out;
  }, ["freq", "dur", "wave_", "vol", "slide", "duty"]);
  $M.tone = tone;
  noise = $f((dur, vol = 0.3, decay = 6.0, seed = 1, lowpass = 0.5) => {
    let rng, n, out, last, i, v;
    rng = random.Random(seed);
    n = $b.int($mul(dur, RATE));
    out = [];
    last = 0.0;
    for (let $3 = 0, $3e = n; $3 < $3e; $3 += 1) {
      i = $3;
      v = rng.uniform(-1, 1);
      last = (last + $mul((v - last), lowpass));
      $n.append(out, $mul($mul(last, vol), math.exp(((-decay * i) / n))));
    }
    return out;
  }, ["dur", "vol", "decay", "seed", "lowpass"]);
  $M.noise = noise;
  seq = (...parts) => {
    let out, p;
    out = [];
    for (const $4 of parts) {
      p = $4;
      $n.extend(out, p);
    }
    return out;
  };
  $M.seq = seq;
  mixdown = (...tracks) => {
    let n;
    n = $b.max((($5) => {
      const $r = [];
      let t;
      for (const $6 of $5) {
        t = $6;
        $r.push($b.len(t));
      }
      return $r;
    })(tracks));
    return (() => {
      const $r = [];
      let i;
      for (let $8 = 0, $8e = n; $8 < $8e; $8 += 1) {
        i = $8;
        $r.push($b.sum((($9) => {
          const $r = [];
          let t;
          for (const $10 of $9) {
            t = $10;
            if (!((i < $b.len(t)))) continue;
            $r.push($get(t, i));
          }
          return $r;
        })(tracks)));
      }
      return $r;
    })();
  };
  $M.mixdown = mixdown;
  EFFECTS = $d(["step", (() => noise(0.07, 0.22, 9, 1, 0.15)), "bump", (() => mixdown(tone(70, 0.12, "sine", 0.5, -30), noise(0.1, 0.25, 8, 2, 0.1))), "door", (() => seq(tone(160, 0.12, "saw", 0.12, 80), noise(0.12, 0.3, 6, 3, 0.3))), "hit", (() => mixdown(noise(0.12, 0.45, 7, 4, 0.6), tone(110, 0.1, "square", 0.15, -60))), "miss", (() => noise(0.15, 0.2, 3, 5, 0.25)), "hurt", (() => seq(tone(220, 0.07, "square", 0.25, -60), tone(140, 0.12, "square", 0.25, -60))), "spell", (() => seq(...(($11) => {
    const $r = [];
    let k;
    for (const $12 of $11) {
      k = $12;
      $r.push(tone((440 * Math.pow(2, (k / 12))), 0.05, "tri", 0.25));
    }
    return $r;
  })([0, 4, 7, 12, 16, 19]))), "heal", (() => seq(...(($13) => {
    const $r = [];
    let k;
    for (const $14 of $13) {
      k = $14;
      $r.push(tone((523 * Math.pow(2, (k / 12))), 0.07, "sine", 0.3));
    }
    return $r;
  })([0, 4, 7, 12]))), "die", (() => tone(300, 0.6, "square", 0.2, -260, 0.3)), "coin", (() => seq(tone(988, 0.06, "square", 0.18), tone(1319, 0.18, "square", 0.18))), "level", (() => seq(...(($15) => {
    const $r = [];
    let k;
    for (const $16 of $15) {
      k = $16;
      $r.push($K(tone, null, [(392 * Math.pow(2, (k / 12))), 0.09, "square", 0.2], {duty: 0.25}));
    }
    return $r;
  })([0, 4, 7, 12, 7, 12, 16]))), "fight", (() => mixdown(tone(110, 0.5, "saw", 0.18), tone(116.5, 0.5, "saw", 0.18), tone(165, 0.5, "square", 0.1))), "stairs", (() => seq(...(() => {
    const $r = [];
    let k;
    for (let $18 = 0, $18e = 4; $18 < $18e; $18 += 1) {
      k = $18;
      $r.push($add(noise(0.06, 0.25, 8, k, 0.2), $mul([0.0], 1500)));
    }
    return $r;
  })())), "win", (() => seq(...(($19) => {
    const $r = [];
    let k;
    for (const $20 of $19) {
      k = $20;
      $r.push($K(tone, null, [(523 * Math.pow(2, (k / 12))), 0.12, "square", 0.2], {duty: 0.25}));
    }
    return $r;
  })([0, 4, 7, 12, 12, 16, 19, 24]))), "trap", (() => mixdown(noise(0.4, 0.5, 4, 9, 0.4), tone(90, 0.4, "sine", 0.4, -50))), "menu", (() => $K(tone, null, [660, 0.03, "square", 0.1], {duty: 0.25})), "magic", (() => mixdown(tone(300, 0.5, "sine", 0.2, 600), tone(450, 0.5, "tri", 0.15, 500)))]);
  $M.EFFECTS = EFFECTS;
},
talk($req, $M) {
  const $shell = $req("shell");
  let re, TextInput, INK_HI, scene_with, picture_view, ITEMS, w, CAPS, topics, known, learn, has, answer, talk, check;
  re = $req("re");
  $M.re = re;
  TextInput = $req("game").TextInput;
  INK_HI = $req("game").INK_HI;
  $M.TextInput = TextInput;
  $M.INK_HI = INK_HI;
  scene_with = $req("modes").scene_with;
  picture_view = $req("modes").picture_view;
  $M.scene_with = scene_with;
  $M.picture_view = picture_view;
  ITEMS = $req("rules").ITEMS;
  $M.ITEMS = ITEMS;
  w = $req("words").w;
  $M.w = w;
  CAPS = re.compile("\\b[A-Z][A-Z'-]{2,}\\b");
  $M.CAPS = CAPS;
  topics = (npc) => {
    return (($1) => {
      const $r = new $D();
      let k, v;
      for (const $2 of $1) {
        const $3 = $u($2);
        k = $3[0];
        v = $3[1];
        $r.set($n.lower(k), v);
      }
      return $r;
    })(npc.get("topics", $d([])).items());
  };
  $M.topics = topics;
  known = (g, npc) => {
    let k;
    k = g.flag($fmt1("talk:%s", $get(npc, "id")));
    return ($T(k) ? $b.list(k) : []);
  };
  $M.known = known;
  learn = (g, npc, text) => {
    let ts, have, word, k;
    ts = topics(npc);
    have = known(g, npc);
    for (const $4 of CAPS.findall(text)) {
      word = $4;
      k = $n.lower(word);
      if (($in(k, ts) && !$in(k, have) && !(k === "name" || k === "job"))) {
        $n.append(have, k);
      }
    }
    g.set_flag($fmt1("talk:%s", $get(npc, "id")), have);
    return null;
  };
  $M.learn = learn;
  has = (g, what) => {
    return $T($or(g.flag(what), () => g.has_item(what)));
  };
  $M.has = has;
  answer = (g, npc, key) => {
    let ts, t, once, text, extra, e, iid, c, who, slot, eq;
    ts = topics(npc);
    t = ts.get(key);
    if ((t == null)) {
      return npc.get("unknown", "\"I can't help you with that.\"");
    }
    if (typeof t === "string") {
      return t;
    }
    if (($T(t.get("needs")) && !($T(has(g, $get(t, "needs")))))) {
      return t.get("refuse", npc.get("unknown", "\"I can't help you with that.\""));
    }
    once = $fmt("talk:%s:%s", [$get(npc, "id"), key]);
    text = t.get("text", "");
    extra = [];
    if ($T(t.get("cost"))) {
      if ($lt(g.st.gold, $get(t, "cost"))) {
        return t.get("poor", $fmt("\"Come back when you can pay %d %s.\"", [$get(t, "cost"), w("money")]));
      }
      g.st.gold = $sub(g.st.gold, $get(t, "cost"));
      $n.append(extra, $fmt("You pay %d %s.", [$get(t, "cost"), w("money")]));
    }
    if ($T(t.get("takes"))) {
      iid = $get(t, "takes");
      if (!($T(g.take_item(iid)))) {
        for (const $5 of g.party) {
          c = $5;
          for (const $6 of c.equip.items()) {
            const $7 = $u($6);
            slot = $7[0];
            eq = $7[1];
            if ($eq(eq, iid)) {
              $set(c.equip, slot, null);
              break;
            }
          }
        }
      }
      $n.append(extra, $fmt1("You hand over the %s.", g.item_name(iid)));
    }
    if (!($T(g.flag(once)))) {
      if ($T(t.get("gives"))) {
        who = g.give_party($get(t, "gives"));
        if ($T(who)) {
          $n.append(extra, $fmt("%s takes the %s.", [who.name, g.item_name($get(t, "gives"))]));
          g.set_flag(once);
        } else {
          $n.append(extra, $fmt1("(No one has room to carry the %s.)", g.item_name($get(t, "gives"))));
        }
      }
      if ($T(t.get("gold"))) {
        g.st.gold = $iadd(g.st.gold, $get(t, "gold"));
        $n.append(extra, $fmt("You receive %d %s.", [$get(t, "gold"), w("money")]));
        g.set_flag(once);
      }
      if ($T(extra)) {
        g.sound.play("coin");
      }
    }
    if ($T(t.get("flag"))) {
      g.set_flag($get(t, "flag"));
    }
    if ($T(t.get("heal"))) {
      for (const $8 of g.party) {
        c = $8;
        if ($T(c.alive)) {
          c.hp = c.maxhp;
        }
      }
      g.sound.play("heal");
    }
    for (const $9 of extra) {
      e = $9;
      g.say(e);
    }
    return $add(text, ($T(extra) ? ("\n\n" + $n.join("\n", extra)) : ""));
  };
  $M.answer = answer;
  talk = (g, sq, done = null) => {
    let npc, name, gate, refusal, show, pick, bye, view;
    npc = $get(sq, "talk");
    done = ($T(done) ? done : (() => null));
    name = npc.get("name", "A stranger");
    gate = g.hooks.get("talk_gate");
    refusal = ($T(gate) ? gate(g, npc) : null);
    if ($T(refusal)) {
      g.sound.play("menu");
      $K(g.tell, g, [refusal, done], {title: name});
      return null;
    }
    if ($T(npc.get("backdrop"))) {
      view = $K(picture_view, null, [npc.get("art", "unknown")], {texture: $get(npc, "backdrop")});
    } else {
      view = $K(scene_with, null, [npc.get("art", "unknown")], {dim: 0.4});
    }
    show = (text) => {
      let ts, opts, k;
      learn(g, npc, text);
      ts = topics(npc);
      opts = [];
      for (const $11 of $add(["name", "job"], known(g, npc))) {
        k = $11;
        if (($in(k, ts) || (k === "name" || k === "job"))) {
          $n.append(opts, [$n.upper(k), k]);
        }
      }
      $n.append(opts, ["Ask about something else...", "?ask"]);
      $n.append(opts, ["Goodbye", "?bye"]);
      $K(g.ask, g, [name, opts, pick, text], {on_cancel: bye, view: view, place: name});
      return null;
    };
    pick = (k) => {
      if ((k === "?bye")) {
        bye();
      } else if ((k === "?ask")) {
        g.push($K(TextInput, null, [name, "What do you ask about?", ((word) => show(answer(g, npc, $n.lower($n.strip(word)))))], {maxlen: 16, on_cancel: (() => show(npc.get("greeting", ""))), view: view, upper: true}));
      } else {
        show(answer(g, npc, k));
      }
      return null;
    };
    bye = () => {
      let text;
      text = npc.get("bye");
      if ($T(text)) {
        g.say($fmt("%s: %s", [name, text]));
      }
      done();
      return null;
    };
    g.sound.play("menu");
    show(npc.get("greeting", "\"Well met.\""));
    return null;
  };
  $M.talk = talk;
  check = (npc, art_names, items) => {
    let out, k, t, key;
    out = [];
    if (!($T(npc.get("id")))) {
      $n.append(out, "a talk entry has no id");
    }
    if (($T(npc.get("art")) && !$in($get(npc, "art"), art_names))) {
      $n.append(out, $fmt("talk %s: no picture %r", [npc.get("id"), $get(npc, "art")]));
    }
    for (const $13 of npc.get("topics", $d([])).items()) {
      const $14 = $u($13);
      k = $14[0];
      t = $14[1];
      if ((t instanceof $D)) {
        for (const $15 of ["gives", "takes"]) {
          key = $15;
          if (($T(t.get(key)) && !$in($get(t, key), items))) {
            $n.append(out, $fmt("talk %s/%s: no item %r", [npc.get("id"), k, $get(t, key)]));
          }
        }
      }
    }
    return out;
  };
  $M.check = check;
},
textures($req, $M) {
  const $shell = $req("shell");
  let math, random, rgb, mix, scale, Painter, T, _GEN, _CACHE, texture, get, names, fbm, blocks, stone_wall, brick_wall, cobbles, tint, moss, cracks, overlay, glow_at, plates, stripes, light_strip, sconce, skull_niche, skull, banner, door_overlay, runes, _cellar, _t, _cata, _ashen, _plaster, _timber_frame, _window, house, _sign_facade, _icon_swords, _icon_shield, _icon_tankard, _icon_eye;
  math = $req("math");
  $M.math = math;
  random = $req("random");
  $M.random = random;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  scale = $req("gfx").scale;
  $M.rgb = rgb;
  $M.mix = mix;
  $M.scale = scale;
  Painter = $req("paint").Painter;
  $M.Painter = Painter;
  T = 64;
  $M.T = T;
  _GEN = $d([]);
  $M._GEN = _GEN;
  _CACHE = $d([]);
  $M._CACHE = _CACHE;
  texture = (name) => {
    let deco;
    deco = (fn) => {
      $set(_GEN, name, fn);
      return fn;
    };
    return deco;
  };
  $M.texture = texture;
  get = (name) => {
    let px;
    px = _CACHE.get(name);
    if ((px == null)) {
      if (!$in(name, _GEN)) {
        throw $err("KeyError", $fmt1("no texture called %r", name));
      }
      px = $get(_GEN, name)();
      $set(_CACHE, name, px);
    }
    return px;
  };
  $M.get = get;
  names = () => {
    return $b.sorted(_GEN, null, null);
  };
  $M.names = names;
  fbm = (rng, octaves = [[4, 0.55], [8, 0.3], [16, 0.15]]) => {
    let out, period, amp, g, y, fy, y0, ty, y1, x, fx, x0, tx, x1, a, b;
    out = $mul([0.0], (T * T));
    for (const $1 of octaves) {
      const $2 = $u($1);
      period = $2[0];
      amp = $2[1];
      g = (() => {
        const $r = [];
        let _;
        for (let $4 = 0, $4e = $mul(period, period); $4 < $4e; $4 += 1) {
          _ = $4;
          $r.push(rng.random());
        }
        return $r;
      })();
      for (let $5 = 0, $5e = T; $5 < $5e; $5 += 1) {
        y = $5;
        fy = ($mul(y, period) / T);
        y0 = Math.trunc(fy);
        ty = (fy - y0);
        ty = ((ty * ty) * (3 - (2 * ty)));
        y1 = $modn((y0 + 1), period);
        for (let $6 = 0, $6e = T; $6 < $6e; $6 += 1) {
          x = $6;
          fx = ($mul(x, period) / T);
          x0 = Math.trunc(fx);
          tx = (fx - x0);
          tx = ((tx * tx) * (3 - (2 * tx)));
          x1 = $modn((x0 + 1), period);
          a = $add($get(g, ($mul(y0, period) + x0)), $mul($sub($get(g, ($mul(y0, period) + x1)), $get(g, ($mul(y0, period) + x0))), tx));
          b = $add($get(g, ($mul(y1, period) + x0)), $mul($sub($get(g, ($mul(y1, period) + x1)), $get(g, ($mul(y1, period) + x0))), tx));
          { const $7 = out, $8 = ((y * T) + x); $set($7, $8, $iadd($get($7, $8), $mul($add(a, $mul($sub(b, a), ty)), amp))); }
        }
      }
    }
    return out;
  };
  $M.fbm = fbm;
  blocks = (rng, bands, wmin, wmax, gap = 1, round_ = 2) => {
    let info, bid, y, bh, widths, off, x, bw, yy, xx, cx, cy, top, bot, px;
    info = $mul([[-1, 0, 0]], (T * T));
    bid = 0;
    y = 0;
    for (const $9 of bands) {
      bh = $9;
      widths = [];
      while (($b.sum(widths) < T)) {
        $n.append(widths, rng.randint(wmin, wmax));
      }
      { const $10 = widths, $11 = -1; $set($10, $11, ($get($10, $11) - ($b.sum(widths) - T))); }
      if ((($get(widths, -1) < Math.floor(wmin / 2)) && ($b.len(widths) > 1))) {
        { const $12 = widths, $13 = -2; $set($12, $13, $iadd($get($12, $13), $n.pop(widths))); }
      }
      off = rng.randint(0, (T - 1));
      x = 0;
      for (const $14 of widths) {
        bw = $14;
        for (let $15 = 0, $15e = bh; $15 < $15e; $15 += 1) {
          yy = $15;
          for (let $16 = 0, $16e = bw; $16 < $16e; $16 += 1) {
            xx = $16;
            if (((yy >= $sub(bh, gap)) || (xx >= $sub(bw, gap)))) {
              continue;
            }
            cx = Math.min(xx, (($sub(bw, gap) - 1) - xx));
            cy = Math.min(yy, (($sub(bh, gap) - 1) - yy));
            if (((cx < round_) && (cy < round_) && ((Math.pow((round_ - cx), 2) + Math.pow((round_ - cy), 2)) > ($mul(round_, round_) + 1)))) {
              continue;
            }
            top = Math.min(xx, yy);
            bot = Math.min((($sub(bw, gap) - 1) - xx), (($sub(bh, gap) - 1) - yy));
            px = $modn(((off + x) + xx), T);
            $set(info, (((y + yy) * T) + px), [bid, top, bot]);
          }
        }
        x = (x + bw);
        bid = (bid + 1);
      }
      y = (y + bh);
    }
    return [info, bid];
  };
  $M.blocks = blocks;
  stone_wall = $f((seed, base, mortar, bands, wmin, wmax, jitter = 0.16, noise = 0.35, gap = 1, round_ = 2, hue = null) => {
    let rng, info, nb, n, n2, tints, _, px, i, f, t, b, top, bot, col, x, y;
    rng = random.Random(seed);
    {
      const $17 = blocks(rng, bands, wmin, wmax, gap, round_);
      const $18 = $u($17);
      info = $18[0];
      nb = $18[1];
    }
    n = fbm(rng);
    n2 = fbm(rng, [[16, 0.6], [32, 0.4]]);
    tints = [];
    for (let $19 = 0, $19e = nb; $19 < $19e; $19 += 1) {
      _ = $19;
      f = (1 + $mul(((rng.random() - 0.5) * 2), jitter));
      t = base;
      if (($T(hue) && (rng.random() < 0.35))) {
        t = mix(base, hue, $mul(rng.random(), 0.5));
      }
      $n.append(tints, [t, f]);
    }
    { const $20 = rgb(base), $21 = rgb(mortar);
      base = $20;
      mortar = $21;
    }
    px = [];
    for (let $22 = 0, $22e = (T * T); $22 < $22e; $22 += 1) {
      i = $22;
      {
        const $23 = $get(info, i);
        const $24 = $u($23);
        b = $24[0];
        top = $24[1];
        bot = $24[2];
      }
      if ((b < 0)) {
        $n.append(px, scale(mortar, (0.7 + $mul(0.5, $get(n, i)))));
        continue;
      }
      {
        const $25 = $get(tints, b);
        const $26 = $u($25);
        col = $26[0];
        f = $26[1];
      }
      f = $mul(f, ((1 - (noise / 2)) + $mul(noise, $add($mul(0.6, $get(n, i)), $mul(0.4, $get(n2, i))))));
      if ((top === 0)) {
        f = $mul(f, 1.28);
      } else if ((top === 1)) {
        f = $mul(f, 1.12);
      }
      if ((bot === 0)) {
        f = $mul(f, 0.6);
      } else if ((bot === 1)) {
        f = $mul(f, 0.8);
      }
      $n.append(px, scale(col, f));
    }
    for (let $27 = 0, $27e = 40; $27 < $27e; $27 += 1) {
      _ = $27;
      { const $28 = rng.randrange(T), $29 = rng.randrange(T);
        x = $28;
        y = $29;
      }
      if (($get($get(info, $add($mul(y, T), x)), 0) >= 0)) {
        $set(px, $add($mul(y, T), x), scale($get(px, $add($mul(y, T), x)), 0.55));
        if (((x + 1) < T)) {
          $set(px, ($add($mul(y, T), x) + 1), scale($get(px, ($add($mul(y, T), x) + 1)), 1.15));
        }
      }
    }
    return px;
  }, ["seed", "base", "mortar", "bands", "wmin", "wmax", "jitter", "noise", "gap", "round_", "hue"]);
  $M.stone_wall = stone_wall;
  brick_wall = $f((seed, base, mortar, bw = 16, bh = 8, gap = 1, jitter = 0.14) => {
    let rng, n, shades, px, y, _, r, yy, off, x, xx, c, i, f;
    rng = random.Random(seed);
    n = fbm(rng);
    shades = $d([]);
    { const $30 = rgb(base), $31 = rgb(mortar);
      base = $30;
      mortar = $31;
    }
    px = [];
    for (let $32 = 0, $32e = T; $32 < $32e; $32 += 1) {
      y = $32;
      r = Math.floor(y / bh);
      yy = $mod(y, bh);
      off = ($modn(r, 2) ? Math.floor(bw / 2) : 0);
      for (let $33 = 0, $33e = T; $33 < $33e; $33 += 1) {
        x = $33;
        xx = $modn((x + off), bw);
        c = $modn(Math.floor((x + off) / bw), Math.floor(T / bw));
        i = $add($mul(y, T), x);
        if (($ge(yy, $sub(bh, gap)) || (xx >= $sub(bw, gap)))) {
          $n.append(px, scale(mortar, (0.7 + $mul(0.5, $get(n, i)))));
          continue;
        }
        f = shades.get([r, c]);
        if ((f == null)) {
          {
            const $34 = (1 + $mul(((rng.random() - 0.5) * 2), jitter));
            f = $34;
            $set(shades, [r, c], $34);
          }
        }
        f = $mul(f, (0.78 + $mul(0.44, $get(n, i))));
        if (((yy === 0) || (xx === 0))) {
          f = $mul(f, 1.22);
        }
        if (((yy === ($sub(bh, gap) - 1)) || (xx === ($sub(bw, gap) - 1)))) {
          f = $mul(f, 0.74);
        }
        $n.append(px, scale(base, f));
      }
    }
    for (let $35 = 0, $35e = 50; $35 < $35e; $35 += 1) {
      _ = $35;
      { const $36 = rng.randrange(T), $37 = rng.randrange(T);
        x = $36;
        y = $37;
      }
      $set(px, $add($mul(y, T), x), scale($get(px, $add($mul(y, T), x)), 0.6));
    }
    return px;
  }, ["seed", "base", "mortar", "bw", "bh", "gap", "jitter"]);
  $M.brick_wall = brick_wall;
  cobbles = $f((seed, base, gap_col, cells = 6, jitter = 0.2) => {
    let rng, pts, j, n, px, y, i, x, best, second, bf, cx, cy, f, edge, dx, dy, d, k;
    rng = random.Random(seed);
    pts = [];
    for (let $38 = 0, $38e = cells; $38 < $38e; $38 += 1) {
      j = $38;
      for (let $39 = 0, $39e = cells; $39 < $39e; $39 += 1) {
        i = $39;
        $n.append(pts, [((((i + 0.2) + $mul(rng.random(), 0.6)) * T) / cells), ((((j + 0.2) + $mul(rng.random(), 0.6)) * T) / cells), (1 + $mul(((rng.random() - 0.5) * 2), jitter))]);
      }
    }
    n = fbm(rng, [[8, 0.5], [32, 0.5]]);
    { const $40 = rgb(base), $41 = rgb(gap_col);
      base = $40;
      gap_col = $41;
    }
    px = [];
    for (let $42 = 0, $42e = T; $42 < $42e; $42 += 1) {
      y = $42;
      for (let $43 = 0, $43e = T; $43 < $43e; $43 += 1) {
        x = $43;
        {
          const $44 = 1000000000.0;
          best = $44;
          second = $44;
        }
        bf = 1;
        for (const $45 of pts) {
          const $46 = $u($45);
          cx = $46[0];
          cy = $46[1];
          f = $46[2];
          dx = Math.abs(((x + 0.5) - cx));
          dy = Math.abs(((y + 0.5) - cy));
          dx = Math.min(dx, (T - dx));
          dy = Math.min(dy, (T - dy));
          d = math.sqrt(((dx * dx) + (dy * dy)));
          if ((d < best)) {
            second = best;
            { const $47 = d, $48 = f;
              best = $47;
              bf = $48;
            }
          } else if ((d < second)) {
            second = d;
          }
        }
        edge = (second - best);
        i = ((y * T) + x);
        if ((edge < 1.6)) {
          $n.append(px, scale(gap_col, (0.8 + $mul(0.4, $get(n, i)))));
        } else {
          k = Math.min(1.0, ((edge - 1.6) / 5));
          f = $mul($mul(bf, (0.62 + (0.38 * k))), (0.8 + $mul(0.35, $get(n, i))));
          $n.append(px, scale(base, f));
        }
      }
    }
    return px;
  }, ["seed", "base", "gap_col", "cells", "jitter"]);
  $M.cobbles = cobbles;
  tint = (px, colour, amount, test) => {
    let y, x, i;
    colour = rgb(colour);
    for (let $49 = 0, $49e = T; $49 < $49e; $49 += 1) {
      y = $49;
      for (let $50 = 0, $50e = T; $50 < $50e; $50 += 1) {
        x = $50;
        if ($T(test(x, y))) {
          i = ((y * T) + x);
          $set(px, i, mix($get(px, i), colour, amount));
        }
      }
    }
    return null;
  };
  $M.tint = tint;
  moss = (px, seed, colour = "#3e6a24", amount = 0.55, where = "top") => {
    let rng, n, y, bias, x, v, i, k, c;
    rng = random.Random(seed);
    n = fbm(rng, [[4, 0.4], [8, 0.35], [32, 0.25]]);
    for (let $51 = 0, $51e = T; $51 < $51e; $51 += 1) {
      y = $51;
      bias = ((where === "top") ? (1 - (y / T)) : ((where === "bottom") ? (y / T) : 0.5));
      for (let $52 = 0, $52e = T; $52 < $52e; $52 += 1) {
        x = $52;
        v = (($get(n, ((y * T) + x)) + (bias * 0.45)) - 0.62);
        if ((v > 0)) {
          i = ((y * T) + x);
          k = Math.min(1.0, (v * 5));
          c = scale(colour, (0.7 + $mul(0.6, rng.random())));
          $set(px, i, mix($get(px, i), c, $add($mul(amount, k), $mul(0.25, (k > 0.5)))));
        }
      }
    }
    return px;
  };
  $M.moss = moss;
  cracks = $f((px, seed, n = 3, colour = "#100c0a", glow = null) => {
    let rng, _, x, y, a, xi, yi, ox, oy, j;
    rng = random.Random(seed);
    for (let $53 = 0, $53e = n; $53 < $53e; $53 += 1) {
      _ = $53;
      { const $54 = rng.uniform(4, (T - 4)), $55 = rng.uniform(4, (T - 4));
        x = $54;
        y = $55;
      }
      a = rng.uniform(0, math.tau);
      for (let $56 = 0, $56e = rng.randint(12, 30); $56 < $56e; $56 += 1) {
        _ = $56;
        { const $57 = $modn($b.int(x), T), $58 = $modn($b.int(y), T);
          xi = $57;
          yi = $58;
        }
        if ($T(glow)) {
          $set(px, ((yi * T) + xi), rgb(glow));
          for (const $59 of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const $60 = $u($59);
            ox = $60[0];
            oy = $60[1];
            j = (($modn((yi + oy), T) * T) + $modn((xi + ox), T));
            $set(px, j, mix($get(px, j), glow, 0.35));
          }
        } else {
          $set(px, ((yi * T) + xi), rgb(colour));
        }
        a = $iadd(a, rng.uniform(-0.7, 0.7));
        x = (x + math.cos(a));
        y = (y + math.sin(a));
      }
    }
    return px;
  }, ["px", "seed", "n", "colour", "glow"]);
  $M.cracks = cracks;
  overlay = (px, painter, ox = 0, oy = 0) => {
    let img, j, runs, y, x0, b, k, x;
    img = $K(painter.image, painter, [], {outline: "#0a0806"});
    { let $62n = 0; for (const $62 of $attr(img, "rows")) {
      j = $62n++;
      runs = $62;
      y = (oy + j);
      if (!(((0 <= y) && (y < T)))) {
        continue;
      }
      for (const $63 of runs) {
        const $64 = $u($63);
        x0 = $64[0];
        b = $64[1];
        for (let $65 = 0, $65e = Math.floor($b.len(b) / 3); $65 < $65e; $65 += 1) {
          k = $65;
          x = ($add(ox, x0) + k);
          if (((0 <= x) && (x < T))) {
            $set(px, ((y * T) + x), [$get(b, (3 * k)), $get(b, ((3 * k) + 1)), $get(b, ((3 * k) + 2))]);
          }
        }
      }
    } }
    return px;
  };
  $M.overlay = overlay;
  glow_at = (px, cx, cy, r, colour, amount) => {
    let y, x, d, i;
    colour = rgb(colour);
    for (let $66 = Math.max(0, $b.int($sub(cy, r))), $66e = Math.min(T, ($b.int($add(cy, r)) + 1)); $66 < $66e; $66 += 1) {
      y = $66;
      for (let $67 = Math.max(0, $b.int($sub(cx, r))), $67e = Math.min(T, ($b.int($add(cx, r)) + 1)); $67 < $67e; $67 += 1) {
        x = $67;
        d = (math.hypot(((x + 0.5) - cx), ((y + 0.5) - cy)) / r);
        if ((d < 1)) {
          i = ((y * T) + x);
          $set(px, i, mix($get(px, i), scale(colour, 1.0), $mul(amount, Math.pow((1 - d), 2))));
        }
      }
    }
    return null;
  };
  $M.glow_at = glow_at;
  plates = $f((seed, base, seam, cols = [32, 32], rows = [28, 36], grime = 0.3, rust = null, rivets = true, jitter = 0.08) => {
    let rng, n, xs, c, ys, r, tint, px, y, j, ly, hy, x, rr, n2, i, lx, hx, f, v, f2, rx, ry, ln, k, yy, q;
    rng = random.Random(seed);
    n = fbm(rng);
    { const $68 = rgb(base), $69 = rgb(seam);
      base = $68;
      seam = $69;
    }
    xs = [0];
    for (const $70 of cols) {
      c = $70;
      $n.append(xs, $add($get(xs, -1), c));
    }
    ys = [0];
    for (const $71 of rows) {
      r = $71;
      $n.append(ys, $add($get(ys, -1), r));
    }
    tint = $d([]);
    px = [];
    for (let $72 = 0, $72e = T; $72 < $72e; $72 += 1) {
      y = $72;
      j = $b.max((() => {
        const $r = [];
        let i;
        for (let $74 = 0, $74e = $b.len(rows); $74 < $74e; $74 += 1) {
          i = $74;
          if (!(($get(ys, i) <= y))) continue;
          $r.push(i);
        }
        return $r;
      })());
      { const $75 = (y - $get(ys, j)), $76 = (($get(ys, (j + 1)) - 1) - y);
        ly = $75;
        hy = $76;
      }
      for (let $77 = 0, $77e = T; $77 < $77e; $77 += 1) {
        x = $77;
        i = $b.max((() => {
          const $r = [];
          let k;
          for (let $79 = 0, $79e = $b.len(cols); $79 < $79e; $79 += 1) {
            k = $79;
            if (!(($get(xs, k) <= x))) continue;
            $r.push(k);
          }
          return $r;
        })());
        { const $80 = (x - $get(xs, i)), $81 = (($get(xs, (i + 1)) - 1) - x);
          lx = $80;
          hx = $81;
        }
        f = tint.get([i, j]);
        if ((f == null)) {
          {
            const $82 = (1 + $mul(((rng.random() - 0.5) * 2), jitter));
            f = $82;
            $set(tint, [i, j], $82);
          }
        }
        v = $get(n, ((y * T) + x));
        if (((lx === 0) || (ly === 0))) {
          c = seam;
        } else {
          f2 = $mul(f, ((1 - (grime / 2)) + $mul(grime, v)));
          if (((lx === 1) || (ly === 1))) {
            f2 = $mul(f2, 1.25);
          } else if (((hx === 0) || (hy === 0))) {
            f2 = $mul(f2, 0.7);
          }
          c = scale(base, f2);
        }
        $n.append(px, c);
      }
    }
    if ($T(rivets)) {
      for (let $83 = 0, $83e = $b.len(rows); $83 < $83e; $83 += 1) {
        j = $83;
        for (let $84 = 0, $84e = $b.len(cols); $84 < $84e; $84 += 1) {
          i = $84;
          for (const $85 of [[($get(xs, i) + 3), ($get(ys, j) + 3)], [($get(xs, (i + 1)) - 4), ($get(ys, j) + 3)], [($get(xs, i) + 3), ($get(ys, (j + 1)) - 4)], [($get(xs, (i + 1)) - 4), ($get(ys, (j + 1)) - 4)]]) {
            const $86 = $u($85);
            rx = $86[0];
            ry = $86[1];
            if ((((0 <= rx) && (rx < (T - 1))) && ((0 <= ry) && (ry < (T - 1))))) {
              $set(px, $add($mul(ry, T), rx), scale(base, 1.6));
              $set(px, ((((ry + 1) * T) + rx) + 1), scale(base, 0.45));
              if (($T(rust) && (rng.random() < 0.6))) {
                ln = rng.randint(4, 18);
                for (let $87 = 2, $87e = ln; $87 < $87e; $87 += 1) {
                  k = $87;
                  yy = (ry + k);
                  if ((yy < T)) {
                    q = ((yy * T) + rx);
                    $set(px, q, mix($get(px, q), rust, (0.55 * (1 - (k / ln)))));
                  }
                }
              }
            }
          }
        }
      }
    }
    if ($T(rust)) {
      rr = random.Random((seed + 9));
      n2 = fbm(rr, [[8, 0.5], [32, 0.5]]);
      for (let $88 = 0, $88e = (T * T); $88 < $88e; $88 += 1) {
        i = $88;
        if (($get(n2, i) > 0.68)) {
          $set(px, i, mix($get(px, i), rust, Math.min(0.7, (($get(n2, i) - 0.68) * 4))));
        }
      }
    }
    return px;
  }, ["seed", "base", "seam", "cols", "rows", "grime", "rust", "rivets", "jitter"]);
  $M.plates = plates;
  stripes = (px, y0, y1, a = "#d8b020", b = "#141414", w = 6) => {
    let y, x;
    { const $89 = rgb(a), $90 = rgb(b);
      a = $89;
      b = $90;
    }
    for (let $91 = y0, $91e = y1; $91 < $91e; $91 += 1) {
      y = $91;
      for (let $92 = 0, $92e = T; $92 < $92e; $92 += 1) {
        x = $92;
        $set(px, ((y * T) + x), (($modn(Math.floor((x + y) / w), 2) === 0) ? a : b));
      }
    }
    return px;
  };
  $M.stripes = stripes;
  light_strip = (px, y, colour, x0 = 4, x1 = 60) => {
    let x;
    for (let $93 = x0, $93e = x1; $93 < $93e; $93 += 1) {
      x = $93;
      $set(px, ($mul(y, T) + x), rgb(colour));
      $set(px, (((y + 1) * T) + x), scale(colour, 0.7));
    }
    glow_at(px, 32, y, 30, colour, 0.12);
    return null;
  };
  $M.light_strip = light_strip;
  sconce = (px, seed = 1) => {
    let p;
    glow_at(px, 32, 22, 26, "#ffb050", 0.55);
    p = Painter(T, T, seed);
    $K(p.rect, p, [29, 30, 6, 16, "wood"], {lum: 0.5, gradx: 0.4});
    $K(p.rect, p, [27, 28, 10, 4, "iron"], {lum: 0.55, grad: 0.3});
    $K(p.rect, p, [30, 44, 4, 8, "iron"], {lum: 0.4});
    $K(p.rect, p, [26, 50, 12, 3, "iron"], {lum: 0.5});
    $K(p.ellipse, p, [32, 21, 6, 10, "flame"], {lum: 0.55});
    $K(p.ellipse, p, [32, 23, 4, 6, "flame"], {lum: 0.8});
    $K(p.ellipse, p, [32, 25, 2, 3, "flame"], {lum: 1.0});
    p.glow.add("flame");
    return overlay(px, p);
  };
  $M.sconce = sconce;
  skull_niche = (px, seed = 2) => {
    let p;
    p = Painter(T, T, seed);
    $K(p.ellipse, p, [32, 24, 14, 12, "shadow"], {lum: 0.2});
    $K(p.rect, p, [18, 24, 28, 22, "shadow"], {lum: 0.15, grad: -0.15});
    $K(p.limb, p, [21, 43, 42, 41, 2, 2, "bone"], {bias: -0.1});
    $K(p.circle, p, [20, 43, 2.5, "bone"], {bias: -0.1});
    $K(p.circle, p, [43, 41, 2.5, "bone"], {bias: -0.1});
    $K(skull, null, [p, 32, 34, 8], {bias: -0.05});
    return overlay(px, p);
  };
  $M.skull_niche = skull_niche;
  skull = $f((p, cx, cy, r, bias = 0.0, eyes = "shadow", eye_lum = 0.1) => {
    let k;
    $K(p.ellipse, p, [cx, cy, r, $mul(r, 0.92), "bone"], {bias: bias});
    $K(p.ellipse, p, [cx, $add(cy, $mul(r, 0.85)), $mul(r, 0.62), $mul(r, 0.42), "bone"], {bias: (bias - 0.08)});
    $K(p.ellipse, p, [$sub(cx, $mul(r, 0.38)), $add(cy, $mul(r, 0.1)), $mul(r, 0.27), $mul(r, 0.3), eyes], {lum: eye_lum});
    $K(p.ellipse, p, [$add(cx, $mul(r, 0.38)), $add(cy, $mul(r, 0.1)), $mul(r, 0.27), $mul(r, 0.3), eyes], {lum: eye_lum});
    $K(p.poly, p, [[[cx, $add(cy, $mul(r, 0.38))], [$sub(cx, $mul(r, 0.12)), $add(cy, $mul(r, 0.62))], [$add(cx, $mul(r, 0.12)), $add(cy, $mul(r, 0.62))]], "shadow"], {lum: 0.1});
    for (const $111 of [-2, -1, 0, 1, 2]) {
      k = $111;
      $K(p.line, p, [$add(cx, $mul($mul(k, r), 0.17)), $add(cy, $mul(r, 0.75)), $add(cx, $mul($mul(k, r), 0.17)), $add(cy, $mul(r, 1.05)), "shadow"], {lum: 0.15});
    }
    return null;
  }, ["p", "cx", "cy", "r", "bias", "eyes", "eye_lum"]);
  $M.skull = skull;
  banner = (px, cloth = "red", emblem = "gold", seed = 3) => {
    let p, x;
    p = Painter(T, T, seed);
    p.limb(16, 6, 48, 6, 1.6, 1.6, "wood");
    $K(p.poly, p, [[[20, 7], [44, 7], [44, 50], [32, 58], [20, 50]], cloth], {lum: 0.55, gradx: -0.35, grad: -0.2});
    for (const $114 of [24, 30, 36, 41]) {
      x = $114;
      $K(p.line, p, [x, 9, x, 49, cloth], {lum: 0.38});
    }
    p.circle(32, 26, 7, emblem);
    $K(p.circle, p, [32, 26, 3.5, cloth], {lum: 0.4});
    $K(p.poly, p, [[[20, 50], [32, 58], [44, 50], [44, 52], [32, 60], [20, 52]], "gold"], {lum: 0.6});
    return overlay(px, p);
  };
  $M.banner = banner;
  door_overlay = $f((px, frame = "stone", wood = "wood", locked = false, seed = 4, arch = true) => {
    let p, top, x, y, x0, y0, x1, y1, dx, dy, i;
    p = Painter(T, T, seed);
    if ($T(arch)) {
      $K(p.ellipse, p, [32, 22, 22, 18, frame], {bias: 0.05});
      $K(p.rect, p, [10, 22, 44, 42, frame], {lum: 0.55, gradx: -0.2});
      $K(p.ellipse, p, [32, 23, 18, 15, "shadow"], {lum: 0.1});
      $K(p.rect, p, [14, 23, 36, 41, "shadow"], {lum: 0.1});
      for (const $122 of [[12, 30, 14, 31], [50, 30, 52, 31], [12, 44, 14, 45], [50, 44, 52, 45]]) {
        const $123 = $u($122);
        x0 = $123[0];
        y0 = $123[1];
        x1 = $123[2];
        y1 = $123[3];
        $K(p.rect, p, [x0, y0, $sub(x1, x0), 1, frame], {lum: 0.3});
      }
    }
    top = 24;
    $K(p.ellipse, p, [32, 24, 16, 13, wood], {lum: 0.5});
    $K(p.rect, p, [16, top, 32, 40, wood], {lum: 0.5, gradx: -0.25});
    for (let $127 = 16, $127e = 48; $127 < $127e; $127 += 6) {
      x = $127;
      $K(p.rect, p, [x, 11, 1, 53, "shadow"], {lum: 0.2});
      $K(p.rect, p, [(x + 1), 11, 1, 53, wood], {lum: 0.62});
    }
    for (const $130 of [26, 50]) {
      y = $130;
      $K(p.rect, p, [16, y, 32, 4, "iron"], {lum: 0.5, grad: 0.4});
      for (let $132 = 19, $132e = 47; $132 < $132e; $132 += 6) {
        x = $132;
        $K(p.circle, p, [x, (y + 2), 1.2, "iron"], {lum: 0.85});
      }
    }
    $K(p.circle, p, [42, 40, 3.2, "iron"], {lum: 0.55});
    $K(p.circle, p, [42, 40, 1.8, wood], {lum: 0.4});
    if ($T(locked)) {
      $K(p.rect, p, [26, 34, 12, 12, "iron"], {lum: 0.6, grad: 0.3});
      $K(p.circle, p, [32, 39, 1.8, "shadow"], {lum: 0.0});
      $K(p.rect, p, [31, 39, 2, 4, "shadow"], {lum: 0.0});
    }
    for (let $139 = 0, $139e = T; $139 < $139e; $139 += 1) {
      y = $139;
      for (let $140 = 0, $140e = T; $140 < $140e; $140 += 1) {
        x = $140;
        { const $141 = (((x + 0.5) - 32) / 16), $142 = (((y + 0.5) - 24) / 13);
          dx = $141;
          dy = $142;
        }
        if (((y < 24) && (((dx * dx) + (dy * dy)) > 1) && ((16 <= x) && (x < 48)))) {
          i = ($mul(y, T) + x);
          if ($in($get(p.mat, i), [wood, "iron"])) {
            $set(p.mat, i, "shadow");
            $set(p.lum, i, 0.1);
          }
        }
      }
    }
    return overlay(px, p);
  }, ["px", "frame", "wood", "locked", "seed", "arch"]);
  $M.door_overlay = door_overlay;
  runes = (px, colour = "#b070ff", seed = 5) => {
    let rng, k, cx, cy, _, x0, y0, x1, y1, steps, s, x, y, ox, oy, j;
    rng = random.Random(seed);
    glow_at(px, 32, 32, 30, colour, 0.25);
    for (let $143 = 0, $143e = 5; $143 < $143e; $143 += 1) {
      k = $143;
      cx = (12 + (k * 10));
      cy = (30 + rng.randint(-3, 3));
      for (let $144 = 0, $144e = 3; $144 < $144e; $144 += 1) {
        _ = $144;
        { const $145 = (cx + rng.randint(-3, 3)), $146 = (cy + rng.randint(-6, 6));
          x0 = $145;
          y0 = $146;
        }
        { const $147 = (cx + rng.randint(-3, 3)), $148 = (cy + rng.randint(-6, 6));
          x1 = $147;
          y1 = $148;
        }
        steps = Math.max(Math.abs((x1 - x0)), Math.abs((y1 - y0)), 1);
        for (let $149 = 0, $149e = (steps + 1); $149 < $149e; $149 += 1) {
          s = $149;
          x = Math.trunc((x0 + (((x1 - x0) * s) / steps)));
          y = Math.trunc((y0 + (((y1 - y0) * s) / steps)));
          $set(px, ((y * T) + x), rgb("#f0d8ff"));
          for (const $150 of [[1, 0], [0, 1]]) {
            const $151 = $u($150);
            ox = $151[0];
            oy = $151[1];
            j = ((((y + oy) * T) + x) + ox);
            $set(px, j, mix($get(px, j), colour, 0.6));
          }
        }
      }
    }
    return px;
  };
  $M.runes = runes;
  _cellar = () => {
    return $K(brick_wall, null, [11, "#7a3e30", "#2a1a16"], {bw: 16, bh: 8});
  };
  $M._cellar = _cellar;
  _t = texture("cellar")(() => {
    return _cellar();
  });
  $M._t = _t;
  _t = texture("cellar_moss")(() => {
    return moss(_cellar(), 12, "#4a6a2a", 0.5, "bottom");
  });
  $M._t = _t;
  _t = texture("cellar_torch")(() => {
    return sconce(_cellar());
  });
  $M._t = _t;
  _t = texture("cellar_crack")(() => {
    return cracks(_cellar(), 13, 4);
  });
  $M._t = _t;
  _t = texture("cellar_door")(() => {
    return door_overlay(_cellar(), "stone");
  });
  $M._t = _t;
  _t = texture("cellar_locked")(() => {
    return $K(door_overlay, null, [_cellar(), "stone"], {locked: true});
  });
  $M._t = _t;
  _t = texture("cellar_banner")(() => {
    return banner(_cellar(), "crimson");
  });
  $M._t = _t;
  _t = texture("cellar_runes")(() => {
    return runes(_cellar(), "#ff7040");
  });
  $M._t = _t;
  _t = texture("cellar_floor")(() => {
    let px, rng, _, x, y;
    px = $K(stone_wall, null, [14, "#6a3424", "#2a140c", [16, 16, 16, 16], 14, 22], {noise: 0.4, round_: 1});
    rng = random.Random(15);
    for (let $152 = 0, $152e = 220; $152 < $152e; $152 += 1) {
      _ = $152;
      { const $153 = rng.randrange(T), $154 = rng.randrange(T);
        x = $153;
        y = $154;
      }
      $set(px, $add($mul(y, T), x), rgb(rng.choice(["#8a2a14", "#a83c18", "#5a1c0c", "#c05020"])));
    }
    return px;
  });
  $M._t = _t;
  _t = texture("cellar_ceil")(() => {
    return $K(brick_wall, null, [16, "#4a2a24", "#1a100c"], {bw: 32, bh: 16, gap: 2});
  });
  $M._t = _t;
  _t = texture("stairs_down")(() => {
    let px, y, x, step, f;
    px = $b.list(get("cellar_floor"));
    for (let $155 = 10, $155e = 56; $155 < $155e; $155 += 1) {
      y = $155;
      for (let $156 = 10, $156e = 54; $156 < $156e; $156 += 1) {
        x = $156;
        step = Math.floor((y - 10) / 9);
        f = (0.55 - (step * 0.1));
        if (($modn((y - 10), 9) === 0)) {
          f = (f + 0.25);
        }
        $set(px, ((y * T) + x), scale("#5a4a40", Math.max(0.04, f)));
      }
    }
    return px;
  });
  $M._t = _t;
  _cata = () => {
    return $K(stone_wall, null, [21, "#6c6a66", "#24221f", [14, 18, 16, 16], 14, 30], {hue: "#6a6450"});
  };
  $M._cata = _cata;
  _t = texture("cata")(() => {
    return _cata();
  });
  $M._t = _t;
  _t = texture("cata_niche")(() => {
    return skull_niche(_cata());
  });
  $M._t = _t;
  _t = texture("cata_moss")(() => {
    return moss(_cata(), 22, "#5a7a3a", 0.45, "top");
  });
  $M._t = _t;
  _t = texture("cata_torch")(() => {
    return sconce(_cata());
  });
  $M._t = _t;
  _t = texture("cata_door")(() => {
    return door_overlay(_cata(), "stone", "wood");
  });
  $M._t = _t;
  _t = texture("cata_locked")(() => {
    return $K(door_overlay, null, [_cata(), "stone", "wood"], {locked: true});
  });
  $M._t = _t;
  _t = texture("cata_runes")(() => {
    return runes(_cata(), "#a060ff");
  });
  $M._t = _t;
  _t = texture("cata_floor")(() => {
    return $K(stone_wall, null, [23, "#5a5852", "#22201c", [16, 16, 16, 16], 16, 32], {noise: 0.45, round_: 1});
  });
  $M._t = _t;
  _t = texture("cata_ceil")(() => {
    return $K(stone_wall, null, [24, "#3a3834", "#121110", [20, 22, 22], 18, 34], {noise: 0.5});
  });
  $M._t = _t;
  _t = texture("cata_stairs")(() => {
    let px, y, x, step, f;
    px = $b.list(get("cata_floor"));
    for (let $157 = 10, $157e = 56; $157 < $157e; $157 += 1) {
      y = $157;
      for (let $158 = 10, $158e = 54; $158 < $158e; $158 += 1) {
        x = $158;
        step = Math.floor((y - 10) / 9);
        f = ((0.55 - (step * 0.1)) + (($modn((y - 10), 9) === 0) ? 0.25 : 0));
        $set(px, ((y * T) + x), scale("#605c56", Math.max(0.04, f)));
      }
    }
    return px;
  });
  $M._t = _t;
  _ashen = () => {
    return $K(stone_wall, null, [31, "#3a3236", "#0c0a0a", [22, 20, 22], 20, 36], {hue: "#4a2a2a", noise: 0.4});
  };
  $M._ashen = _ashen;
  _t = texture("ashen")(() => {
    return _ashen();
  });
  $M._t = _t;
  _t = texture("ashen_ember")(() => {
    return $K(cracks, null, [_ashen(), 32, 3], {glow: "#ff7a1c"});
  });
  $M._t = _t;
  _t = texture("ashen_torch")(() => {
    return sconce(_ashen());
  });
  $M._t = _t;
  _t = texture("ashen_banner")(() => {
    return banner(_ashen(), "black", "red");
  });
  $M._t = _t;
  _t = texture("ashen_door")(() => {
    return door_overlay(_ashen(), "darksteel", "iron");
  });
  $M._t = _t;
  _t = texture("ashen_locked")(() => {
    return $K(door_overlay, null, [_ashen(), "darksteel", "iron"], {locked: true});
  });
  $M._t = _t;
  _t = texture("ashen_runes")(() => {
    return runes(_ashen(), "#ff3020");
  });
  $M._t = _t;
  _t = texture("ashen_floor")(() => {
    let px;
    px = $K(stone_wall, null, [33, "#2c2628", "#0a0808", [16, 16, 16, 16], 16, 16], {noise: 0.3, round_: 0, jitter: 0.1});
    return $K(cracks, null, [px, 34, 2], {glow: "#c84a10"});
  });
  $M._t = _t;
  _t = texture("ashen_ceil")(() => {
    return $K(stone_wall, null, [35, "#221c1e", "#060404", [32, 32], 24, 40], {noise: 0.5});
  });
  $M._t = _t;
  _t = texture("ashen_stairs")(() => {
    let px, y, x, step, f;
    px = $b.list(get("ashen_floor"));
    for (let $159 = 10, $159e = 56; $159 < $159e; $159 += 1) {
      y = $159;
      for (let $160 = 10, $160e = 54; $160 < $160e; $160 += 1) {
        x = $160;
        step = Math.floor((y - 10) / 9);
        f = ((0.5 - (step * 0.09)) + (($modn((y - 10), 9) === 0) ? 0.25 : 0));
        $set(px, ((y * T) + x), scale("#4a3a3a", Math.max(0.04, f)));
      }
    }
    return px;
  });
  $M._t = _t;
  _plaster = (seed, colour) => {
    let rng, n;
    rng = random.Random(seed);
    n = fbm(rng, [[8, 0.5], [32, 0.5]]);
    return (($161) => {
      const $r = [];
      let v;
      for (const $162 of $161) {
        v = $162;
        $r.push(scale(colour, (0.86 + $mul(0.22, v))));
      }
      return $r;
    })(n);
  };
  $M._plaster = _plaster;
  _timber_frame = $f((px, seed, timber, braces = true, plinth = "#6a6a6a") => {
    let rng, beam, x0, x1, stones, y, t, x, k, x2;
    rng = random.Random(seed);
    timber = rgb(timber);
    beam = (x0, y0, x1, y1) => {
      let y, x, edge, f;
      for (let $163 = y0, $163e = y1; $163 < $163e; $163 += 1) {
        y = $163;
        for (let $164 = x0, $164e = x1; $164 < $164e; $164 += 1) {
          x = $164;
          edge = ((y === y0) || (x === x0));
          f = (($T(edge) ? 1.2 : 0.9) * (0.85 + $mul(0.3, rng.random())));
          $set(px, ((y * T) + x), scale(timber, f));
        }
      }
      return null;
    };
    for (const $165 of [[0, 4], [60, 64]]) {
      const $166 = $u($165);
      x0 = $166[0];
      x1 = $166[1];
      beam(x0, 0, x1, 58);
    }
    beam(0, 0, 64, 4);
    beam(0, 30, 64, 34);
    beam(0, 54, 64, 58);
    if ($T(braces)) {
      for (let $167 = 0, $167e = 20; $167 < $167e; $167 += 1) {
        t = $167;
        for (let $168 = 0, $168e = 3; $168 < $168e; $168 += 1) {
          k = $168;
          { const $169 = ((5 + Math.floor((t * 12) / 20)) + k), $170 = (35 + t);
            x = $169;
            y = $170;
          }
          if ((y < 54)) {
            $set(px, ((y * T) + x), scale(timber, 0.9));
          }
          x2 = ((58 - Math.floor((t * 12) / 20)) - k);
          if ((y < 54)) {
            $set(px, ((y * T) + x2), scale(timber, 0.9));
          }
        }
      }
    }
    stones = $K(stone_wall, null, [(seed + 1), plinth, "#2a2a2a", [6], 8, 14], {round_: 1});
    for (let $171 = 58, $171e = 64; $171 < $171e; $171 += 1) {
      y = $171;
      for (let $172 = 0, $172e = T; $172 < $172e; $172 += 1) {
        x = $172;
        $set(px, ((y * T) + x), $get(stones, (((y - 58) * T) + x)));
      }
    }
    return px;
  }, ["px", "seed", "timber", "braces", "plinth"]);
  $M._timber_frame = _timber_frame;
  _window = (px, x0, y0, w, h, lit, timber = "#3a2414", seed = 0) => {
    let rng, glass, y, x, i, f;
    rng = random.Random(seed);
    glass = ($T(lit) ? "#f8c860" : "#40607a");
    for (let $173 = y0, $173e = $add(y0, h); $173 < $173e; $173 += 1) {
      y = $173;
      for (let $174 = x0, $174e = $add(x0, w); $174 < $174e; $174 += 1) {
        x = $174;
        i = ((y * T) + x);
        if (($in(x, [x0, (x0 + 1), ($add(x0, w) - 1), ($add(x0, w) - 2)]) || $in(y, [y0, (y0 + 1), ($add(y0, h) - 1), ($add(y0, h) - 2)]) || $in(x, [(x0 + Math.floor(w / 2)), ((x0 + Math.floor(w / 2)) - 1)]) || (y === (y0 + Math.floor(h / 2))))) {
          $set(px, i, scale(timber, (0.8 + $mul(0.3, rng.random()))));
        } else {
          f = ((1.0 + $mul(0.35, ($modn(((x - x0) - (y - y0)), 9) < 2))) - (0.25 * ((y - y0) / h)));
          $set(px, i, scale(glass, f));
        }
      }
    }
    for (let $175 = (x0 - 2), $175e = ($add(x0, w) + 2); $175 < $175e; $175 += 1) {
      x = $175;
      $set(px, ($mul($add(y0, h), T) + x), scale("#8a8a84", 1.0));
    }
    if ($T(lit)) {
      glow_at(px, (x0 + (w / 2)), (y0 + (h / 2)), w, "#ffc860", 0.18);
    }
    return px;
  };
  $M._window = _window;
  house = $f((seed, plaster, timber, lit = false, stone_base = false, window2 = false) => {
    let px, st, y, x;
    px = _plaster(seed, plaster);
    if ($T(stone_base)) {
      st = $K(stone_wall, null, [(seed + 7), "#7a766c", "#3a3630", [10, 10, 10, 6], 10, 18], {round_: 1});
      for (let $176 = 32, $176e = 64; $176 < $176e; $176 += 1) {
        y = $176;
        for (let $177 = 0, $177e = T; $177 < $177e; $177 += 1) {
          x = $177;
          $set(px, ((y * T) + x), $get(st, (((y - 32) * T) + x)));
        }
      }
    }
    px = $K(_timber_frame, null, [px, seed, timber], {braces: !$T(stone_base)});
    _window(px, 20, 8, 24, 20, lit, timber, seed);
    if (($T(window2) && !$T(stone_base))) {
      _window(px, 22, 37, 20, 14, !$T(lit), timber, (seed + 1));
    }
    return px;
  }, ["seed", "plaster", "timber", "lit", "stone_base", "window2"]);
  $M.house = house;
  _t = texture("house_a")(() => {
    return house(41, "#d8ccb0", "#4a2c18");
  });
  $M._t = _t;
  _t = texture("house_b")(() => {
    return $K(house, null, [42, "#c8b490", "#3a2010"], {lit: true, window2: true});
  });
  $M._t = _t;
  _t = texture("house_c")(() => {
    return $K(house, null, [43, "#e0d8c8", "#5a3418"], {stone_base: true});
  });
  $M._t = _t;
  _t = texture("house_d")(() => {
    let px;
    px = $K(brick_wall, null, [44, "#8a4a34", "#3a2a22"], {bw: 12, bh: 6});
    _window(px, 12, 12, 16, 18, false, "#3a2414", 44);
    _window(px, 36, 12, 16, 18, true, "#3a2414", 45);
    return px;
  });
  $M._t = _t;
  _t = texture("citywall")(() => {
    let px;
    px = $K(stone_wall, null, [45, "#8a8680", "#3a3834", [20, 22, 22], 18, 30], {hue: "#8a8070"});
    return moss(px, 46, "#4a6a2a", 0.45, "bottom");
  });
  $M._t = _t;
  _t = texture("cobbles")(() => {
    return $K(cobbles, null, [47, "#8a8070", "#3a342c"], {cells: 6});
  });
  $M._t = _t;
  _sign_facade = (seed, plaster, timber, board, icon) => {
    let px, p;
    px = $K(house, null, [seed, plaster, timber], {stone_base: true});
    px = $K(door_overlay, null, [px, "stone", "wood"], {arch: true, seed: seed});
    p = Painter(T, T, seed);
    p.limb(40, 6, 60, 6, 1.2, 1.2, "iron");
    p.line(44, 6, 44, 10, "iron", 0.5);
    p.line(56, 6, 56, 10, "iron", 0.5);
    $K(p.rect, p, [40, 10, 20, 16, board], {lum: 0.5, grad: -0.3});
    $K(p.rect, p, [40, 10, 20, 1, "gold"], {lum: 0.7});
    $K(p.rect, p, [40, 25, 20, 1, "gold"], {lum: 0.4});
    icon(p, 50, 18);
    return overlay(px, p);
  };
  $M._sign_facade = _sign_facade;
  _icon_swords = (p, cx, cy) => {
    p.line((cx - 6), (cy + 6), (cx + 6), (cy - 6), "steel", 0.85, 2);
    p.line((cx + 6), (cy + 6), (cx - 6), (cy - 6), "steel", 0.85, 2);
    p.line((cx - 6), (cy + 3), (cx - 3), (cy + 6), "gold", 0.7, 2);
    p.line((cx + 6), (cy + 3), (cx + 3), (cy + 6), "gold", 0.7, 2);
    return null;
  };
  $M._icon_swords = _icon_swords;
  _icon_shield = (p, cx, cy) => {
    $K(p.poly, p, [[[(cx - 6), (cy - 6)], [(cx + 6), (cy - 6)], [(cx + 6), cy], [cx, (cy + 7)], [(cx - 6), cy]], "steel"], {lum: 0.7, gradx: -0.4});
    $K(p.rect, p, [(cx - 1), (cy - 5), 2, 10, "red"], {lum: 0.6});
    $K(p.rect, p, [(cx - 5), (cy - 2), 10, 2, "red"], {lum: 0.6});
    return null;
  };
  $M._icon_shield = _icon_shield;
  _icon_tankard = (p, cx, cy) => {
    $K(p.rect, p, [(cx - 5), (cy - 5), 9, 12, "wood"], {lum: 0.6, gradx: -0.4});
    $K(p.ellipse, p, [cx, (cy - 6), 5, 2, "white"], {lum: 0.9});
    p.limb((cx + 5), (cy - 2), (cx + 5), (cy + 4), 1.5, 1.5, "iron");
    $K(p.rect, p, [(cx - 5), (cy - 1), 9, 1, "iron"], {lum: 0.4});
    return null;
  };
  $M._icon_tankard = _icon_tankard;
  _icon_eye = (p, cx, cy) => {
    $K(p.ellipse, p, [cx, cy, 7, 4, "white"], {lum: 0.9});
    $K(p.circle, p, [cx, cy, 3, "blue"], {lum: 0.6});
    $K(p.circle, p, [cx, cy, 1.4, "shadow"], {lum: 0.0});
    return null;
  };
  $M._icon_eye = _icon_eye;
  _t = texture("shop_guild")(() => {
    return _sign_facade(51, "#d4c8a8", "#3a2414", "blue", _icon_swords);
  });
  $M._t = _t;
  _t = texture("shop_armory")(() => {
    return _sign_facade(52, "#ccbca0", "#4a2c18", "black", _icon_shield);
  });
  $M._t = _t;
  _t = texture("shop_inn")(() => {
    return _sign_facade(53, "#dccca4", "#4a2c18", "leaf", _icon_tankard);
  });
  $M._t = _t;
  _t = texture("shop_sage")(() => {
    return _sign_facade(54, "#b8b0c8", "#2a2034", "purple", _icon_eye);
  });
  $M._t = _t;
  _t = texture("shop_temple")(() => {
    let px, p, a, ang;
    px = $K(stone_wall, null, [55, "#d8d4c8", "#7a766c", [16, 16, 16, 16], 20, 32], {jitter: 0.06, noise: 0.2});
    px = $K(door_overlay, null, [px, "white", "wood"], {seed: 55});
    p = Painter(T, T, 55);
    p.circle(32, 8, 6, "gold");
    for (let $190 = 0, $190e = 8; $190 < $190e; $190 += 1) {
      a = $190;
      ang = ((a * math.pi) / 4);
      p.line((32 + (7 * math.cos(ang))), (8 + (7 * math.sin(ang))), (32 + (10 * math.cos(ang))), (8 + (10 * math.sin(ang))), "gold", 0.8, 1.5);
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("crypt_gate")(() => {
    let px, p, x, y, dx, dy;
    px = $K(stone_wall, null, [56, "#5a5654", "#1a1818", [16, 16, 16, 16], 16, 28], {noise: 0.5});
    moss(px, 57, "#3a5a24", 0.5, "bottom");
    p = Painter(T, T, 56);
    $K(p.ellipse, p, [32, 26, 20, 20, "stone"], {bias: -0.05});
    $K(p.rect, p, [12, 26, 40, 38, "stone"], {lum: 0.45, gradx: -0.2});
    $K(p.ellipse, p, [32, 27, 16, 16, "shadow"], {lum: 0.04});
    $K(p.rect, p, [16, 27, 32, 37, "shadow"], {lum: 0.04});
    for (let $195 = 18, $195e = 48; $195 < $195e; $195 += 5) {
      x = $195;
      $K(p.rect, p, [x, 12, 2, 52, "iron"], {lum: 0.5, gradx: 0.6});
    }
    for (const $197 of [24, 44]) {
      y = $197;
      $K(p.rect, p, [16, y, 32, 2, "iron"], {lum: 0.55});
    }
    for (let $199 = 0, $199e = T; $199 < $199e; $199 += 1) {
      y = $199;
      for (let $200 = 0, $200e = T; $200 < $200e; $200 += 1) {
        x = $200;
        { const $201 = (((x + 0.5) - 32) / 16), $202 = (((y + 0.5) - 27) / 16);
          dx = $201;
          dy = $202;
        }
        if (((y < 27) && (((dx * dx) + (dy * dy)) > 1) && ($get(p.mat, ($mul(y, T) + x)) === "iron"))) {
          $set(p.mat, ($mul(y, T) + x), "stone");
          $set(p.lum, ($mul(y, T) + x), 0.45);
        }
      }
    }
    skull(p, 32, 7, 5);
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("plain")(() => {
    return stone_wall(1, "#707070", "#303030", [16, 16, 16, 16], 16, 28);
  });
  $M._t = _t;
},
town($req, $M) {
  const $shell = $req("shell");
  let INK_DIM, INK_HI, TextInput, picture_view, rules, wardrobe, Character, ITEMS, RACES, CLASSES, STATS, STAT_NAMES, can_use, xp_for, PACK, MAX_LEVEL, w, enter_shop, view_for, guild, reorder, create, shop, buy, sell, temple, inn, sage;
  INK_DIM = $req("game").INK_DIM;
  INK_HI = $req("game").INK_HI;
  TextInput = $req("game").TextInput;
  $M.INK_DIM = INK_DIM;
  $M.INK_HI = INK_HI;
  $M.TextInput = TextInput;
  picture_view = $req("modes").picture_view;
  $M.picture_view = picture_view;
  rules = $req("rules");
  $M.rules = rules;
  wardrobe = $req("wardrobe");
  $M.wardrobe = wardrobe;
  Character = $req("rules").Character;
  ITEMS = $req("rules").ITEMS;
  RACES = $req("rules").RACES;
  CLASSES = $req("rules").CLASSES;
  STATS = $req("rules").STATS;
  STAT_NAMES = $req("rules").STAT_NAMES;
  can_use = $req("rules").can_use;
  xp_for = $req("rules").xp_for;
  PACK = $req("rules").PACK;
  MAX_LEVEL = $req("rules").MAX_LEVEL;
  $M.Character = Character;
  $M.ITEMS = ITEMS;
  $M.RACES = RACES;
  $M.CLASSES = CLASSES;
  $M.STATS = STATS;
  $M.STAT_NAMES = STAT_NAMES;
  $M.can_use = can_use;
  $M.xp_for = xp_for;
  $M.PACK = PACK;
  $M.MAX_LEVEL = MAX_LEVEL;
  w = $req("words").w;
  $M.w = w;
  enter_shop = (g, sq) => {
    let kind, hook;
    kind = $get(sq, "shop");
    hook = g.hooks.get(("shop:" + kind));
    if (($T(hook) && $T(hook(g, sq)))) {
      return null;
    }
    g.sound.play("door");
    $get($d(["guild", guild, "shop", shop, "temple", temple, "inn", inn, "sage", sage]), kind)(g, sq);
    return null;
  };
  $M.enter_shop = enter_shop;
  view_for = (sq, default_art, backdrop = "cellar") => {
    return $K(picture_view, null, [sq.get("art", default_art)], {texture: sq.get("backdrop", backdrop)});
  };
  $M.view_for = view_for;
  guild = (g, sq, sel = 0) => {
    let view, name, trainable, opts, text, back, pick;
    view = view_for(sq, "guildmaster", "cata");
    name = sq.get("name", w("Guild"));
    trainable = (($1) => {
      const $r = [];
      let c;
      for (const $2 of $1) {
        c = $2;
        if (!(($T(c.alive) && $T(c.can_level())))) continue;
        $r.push(c);
      }
      return $r;
    })(g.party);
    opts = [[w("g_train"), "train", $T(trainable)], [w("g_add"), "add", ($T(g.st.roster) && ($b.len(g.party) < 6))], [w("g_remove", w("guild")), "remove", ($b.len(g.party) > 1)], [w("g_create"), "create"], [w("g_order"), "order", ($b.len(g.party) > 1)], [w("g_retire"), "retire", $T(g.st.roster)], ["Leave", "leave"]];
    text = sq.get("greeting", "The Guildmaster looks up from his ledgers. \"Well met. What do you need?\"");
    back = () => {
      guild(g, sq);
      return null;
    };
    pick = (v) => {
      let lines, c, l, notes, retire;
      if ((v === "leave")) {
        return null;
      }
      if ((v === "train")) {
        lines = [];
        for (const $3 of g.party) {
          c = $3;
          while (($T(c.alive) && $T(c.can_level()))) {
            notes = c.level_up(g.rng);
            $n.append(lines, $fmt("%s reaches level %d: %s.", [c.name, c.level, $n.join(", ", notes)]));
          }
        }
        g.sound.play("level");
        for (const $4 of lines) {
          l = $4;
          g.say(l);
        }
        g.save();
        $K(g.tell, g, [$n.join("\n\n", lines), back], {title: w("training"), view: view, place: name});
      } else if ((v === "add")) {
        $K(g.ask, g, ["Who joins?", (($7) => {
          const $r = [];
          let i, c;
          for (const $8 of $7) {
            const $9 = $u($8);
            i = $9[0];
            c = $9[1];
            $r.push([$fmt("%s, level %d %s", [c.name, c.level, c.cls]), i]);
          }
          return $r;
        })($b.enumerate(g.st.roster)), ((i) => [$n.append(g.party, $n.pop(g.st.roster, i)), back()])], {on_cancel: back, view: view, place: name});
      } else if ((v === "remove")) {
        $K(g.ask, g, ["Who stays behind?", (($11) => {
          const $r = [];
          let i, c;
          for (const $12 of $11) {
            const $13 = $u($12);
            i = $13[0];
            c = $13[1];
            $r.push([c.name, i]);
          }
          return $r;
        })($b.enumerate(g.party)), ((i) => [$n.append(g.st.roster, $n.pop(g.party, i)), back()])], {on_cancel: back, view: view, place: name});
      } else if ((v === "retire")) {
        retire = (i) => {
          let c;
          c = $get(g.st.roster, i);
          g.yesno($fmt("Retire %s for good? Everything %s carries goes too.", [c.name, c.name]), (() => [$n.pop(g.st.roster, i), back()]), back);
          return null;
        };
        $K(g.ask, g, ["Who retires?", (($15) => {
          const $r = [];
          let i, c;
          for (const $16 of $15) {
            const $17 = $u($16);
            i = $17[0];
            c = $17[1];
            $r.push([c.name, i]);
          }
          return $r;
        })($b.enumerate(g.st.roster)), retire], {on_cancel: back, view: view, place: name});
      } else if ((v === "order")) {
        reorder(g, back, view, name);
      } else if ((v === "create")) {
        $or(g.hooks.get("create"), () => create)(g, back, view, name);
      }
      return null;
    };
    $K(g.ask, g, [name, opts, pick, text], {on_cancel: (() => null), view: view, place: name});
    return null;
  };
  $M.guild = guild;
  reorder = (g, back, view, name) => {
    let new$, left, step;
    new$ = [];
    left = $b.list($b.range($b.len(g.party)));
    step = () => {
      if (($b.len(left) === 1)) {
        $n.append(new$, $n.pop(left));
      }
      if (!$T(left)) {
        $put(g.st.party, null, null, null, (($19) => {
          const $r = [];
          let i;
          for (const $20 of $19) {
            i = $20;
            $r.push($get(g.party, i));
          }
          return $r;
        })(new$));
        g.say($fmt1("The party falls in: %s.", $n.join(", ", (($21) => {
          const $r = [];
          let c;
          for (const $22 of $21) {
            c = $22;
            $r.push(c.name);
          }
          return $r;
        })(g.party))));
        back();
        return null;
      }
      $K(g.ask, g, [$fmt1("Who goes %s?", $get(["first", "second", "third", "fourth", "fifth", "sixth"], $b.len(new$))), (($24) => {
        const $r = [];
        let i;
        for (const $25 of $24) {
          i = $25;
          $r.push([$get(g.party, i).name, i]);
        }
        return $r;
      })(left), ((i) => [$n.append(new$, i), $n.remove(left, i), step()]), "The first three fight hand to hand and take the blows."], {on_cancel: back, view: view, place: name});
      return null;
    };
    step();
    return null;
  };
  $M.reorder = reorder;
  create = $f((g, back, view, name) => {
    let got_name, got_race, rolled;
    got_name = (nm) => {
      let races;
      races = $b.list(RACES);
      $K(g.ask, g, [w("race_pick"), races, ((r) => got_race(nm, r)), $n.join("\n", (($27) => {
        const $r = [];
        let r;
        for (const $28 of $27) {
          r = $28;
          $r.push($fmt("%s: %s", [r, $get($get(RACES, r), "text")]));
        }
        return $r;
      })(races))], {on_cancel: back, view: view, place: name});
      return null;
    };
    got_race = (nm, race) => {
      let classes;
      classes = $b.list(CLASSES);
      $K(g.ask, g, [w("class_pick"), classes, ((k) => rolled(Character.roll_new(nm, race, k, g.rng))), $n.join("\n", (($30) => {
        const $r = [];
        let k;
        for (const $31 of $30) {
          k = $31;
          $r.push($fmt("%s: %s", [k, $get($get(CLASSES, k), "text")]));
        }
        return $r;
      })(classes))], {on_cancel: back, view: view, place: name});
      return null;
    };
    rolled = (c) => {
      let STAT_ABBR, stats, text, pick;
      STAT_ABBR = $req("rules").STAT_ABBR;
      stats = $n.join("   ", (($32) => {
        const $r = [];
        let s;
        for (const $33 of $32) {
          s = $33;
          $r.push($fmt("%s %d", [STAT_ABBR.get(s, $n.upper(s)), $getattr(c, s)]));
        }
        return $r;
      })(STATS));
      text = $fmt("%s the %s %s\n\n%s\n\nHit points %d   %s %d", [c.name, c.race, c.cls, stats, c.maxhp, w("Points"), c.maxsp]);
      pick = (v) => {
        let iid, where;
        if ((v === "keep")) {
          for (const $34 of g.kits.get(c.cls, [])) {
            iid = $34;
            c.give(iid);
            c.equip_item(($b.len(c.pack) - 1));
          }
          if (($b.len(g.party) < 6)) {
            $n.append(g.party, c);
            where = "joins the party";
          } else {
            $n.append(g.st.roster, c);
            where = $fmt1("waits at %s", w("guild"));
          }
          g.sound.play("level");
          g.say($fmt("%s %s.", [c.name, where]));
          back();
        } else if ((v === "reroll")) {
          c.reroll(g.rng);
          rolled(c);
        } else {
          back();
        }
        return null;
      };
      $K(g.ask, g, [w("new_hero"), [["Keep", "keep"], ["Roll again", "reroll"], ["Forget it", "forget"]], pick, text], {on_cancel: back, view: view, place: name});
      return null;
    };
    g.push($K(TextInput, null, [w("new_hero"), w("name_hero"), got_name], {maxlen: 14, on_cancel: back, view: view}));
    return null;
  }, ["g", "back", "view", "name"]);
  $M.create = create;
  shop = (g, sq) => {
    let view, name, stock, back, pick;
    view = view_for(sq, "smith", "cellar");
    name = sq.get("name", w("shop"));
    stock = sq.get("stock", ["dagger", "staff", "club", "mace", "shortsword", "longsword", "warhammer", "battleaxe", "robes", "leather", "chain", "plate", "buckler", "kite", "cap", "helm", "gauntlets", "shortbow", "crossbow", "arrows", "potion", "antidote", "torch"]);
    back = () => {
      shop(g, sq);
      return null;
    };
    pick = (v) => {
      if ((v === "buy")) {
        buy(g, sq, stock, back, view, name);
      } else if ((v === "sell")) {
        sell(g, back, view, name);
      }
      return null;
    };
    $K(g.ask, g, [name, [["Buy", "buy"], ["Sell", "sell"], ["Leave", "leave"]], pick, $add(sq.get("greeting", "The smith wipes soot from her hands. \"Steel, leather, a torch? I have it all.\""), $fmt("\n\nYou have %d %s.", [g.st.gold, w("money")]))], {on_cancel: (() => null), view: view, place: name});
    return null;
  };
  $M.shop = shop;
  buy = (g, sq, stock, back, view, name, sel = 0) => {
    let opts, pick;
    opts = (($37) => {
      const $r = [];
      let i;
      for (const $38 of $37) {
        i = $38;
        $r.push([$fmt("%s\t%d", [$get($get(ITEMS, i), "name"), $get($get(ITEMS, i), "price")]), i, $le($get($get(ITEMS, i), "price"), g.st.gold)]);
      }
      return $r;
    })(stock);
    pick = (iid) => {
      let it, who, mark, c, describe, kind, ok;
      it = $get(ITEMS, iid);
      if (($get(it, "kind") === "ammo")) {
        g.st.gold = $sub(g.st.gold, $get(it, "price"));
        kind = it.get("ammo", iid);
        $set(g.st.supplies, kind, $add(g.st.supplies.get(kind, 0), it.get("amount", 1)));
        g.sound.play("coin");
        g.say($fmt("You buy %s: the party has %d %s.", [$get(it, "name"), $get(g.st.supplies, kind), kind]));
        buy(g, sq, stock, back, view, name, $n.index(stock, iid));
        return null;
      }
      if ($T(wardrobe.is_clothes(g, iid))) {
        g.st.gold = $sub(g.st.gold, $get(it, "price"));
        g.give_party(iid);
        g.sound.play("coin");
        g.say($fmt1("You buy the %s.", $get(it, "name")));
        buy(g, sq, stock, back, view, name, $n.index(stock, iid));
        return null;
      }
      who = (j) => {
        let c, msg, SLOT_OF, slot;
        c = $get(g.party, j);
        if (($b.len(c.pack) >= PACK)) {
          g.tell($fmt1("%s's pack is full.", c.name), (() => buy(g, sq, stock, back, view, name, sel)));
          return null;
        }
        g.st.gold = $sub(g.st.gold, $get(it, "price"));
        c.give(iid);
        msg = $fmt("%s buys the %s.", [c.name, $get(it, "name")]);
        SLOT_OF = $req("rules").SLOT_OF;
        slot = SLOT_OF.get($get(it, "kind"));
        if (($T(slot) && $T(can_use(c.cls, it)) && !($T(c.equip.get(slot))))) {
          c.equip_item(($b.len(c.pack) - 1));
          msg = ((slot !== "weapon") ? $fmt("%s buys the %s and puts it on.", [c.name, $get(it, "name")]) : $fmt("%s buys the %s and takes it in hand.", [c.name, $get(it, "name")]));
        }
        g.sound.play("coin");
        g.say(msg);
        buy(g, sq, stock, back, view, name, $n.index(stock, iid));
        return null;
      };
      mark = [];
      for (const $39 of g.party) {
        c = $39;
        ok = $or(can_use(c.cls, it), () => !$in($get(it, "kind"), rules.SLOT_OF));
        $n.append(mark, [$fmt("%s%s", [c.name, ($T(ok) ? "" : " (can't use)")]), $n.index(g.party, c), true]);
      }
      describe = $req("modes").describe;
      $K(g.ask, g, [$fmt1("Who gets the %s?", $get(it, "name")), mark, who, $add(describe(it), $fmt("\n\nYou have %d %s.", [g.st.gold, w("money")]))], {on_cancel: (() => buy(g, sq, stock, back, view, name, sel)), view: view, place: name});
      return null;
    };
    $K(g.ask, g, [$fmt("Buy (you have %d %s)", [g.st.gold, w("money")]), opts, pick], {on_cancel: back, view: view, place: name, sel: sel});
    return null;
  };
  $M.buy = buy;
  sell = (g, back, view, name) => {
    let pick_char;
    pick_char = (j) => {
      let c, opts, k, iid, sold, it, price;
      c = $get(g.party, j);
      opts = [];
      { let $42n = 0; for (const $42 of c.pack) {
        k = $42n++;
        iid = $42;
        it = $get(ITEMS, iid);
        price = Math.floor(it.get("price", 0) / 2);
        $n.append(opts, [$fmt("%s\t%d", [$get(it, "name"), price]), k, ((price > 0) && !$in($get(it, "kind"), ["quest", "key"]))]);
      } }
      if (!$T(opts)) {
        g.tell($fmt1("%s has nothing in the pack to sell.", c.name), back);
        return null;
      }
      sold = (k) => {
        let iid, price;
        iid = $n.pop(c.pack, k);
        price = Math.floor($get(ITEMS, iid).get("price", 0) / 2);
        g.st.gold = (g.st.gold + price);
        g.sound.play("coin");
        g.say($fmt("%s sells the %s for %d %s.", [c.name, $get($get(ITEMS, iid), "name"), price, w("money")]));
        pick_char(j);
        return null;
      };
      $K(g.ask, g, [$fmt1("%s sells", c.name), opts, sold, "Equipment must be taken off before it can be sold (see the character sheet)."], {on_cancel: back, view: view, place: name});
      return null;
    };
    $K(g.ask, g, ["Who sells?", (($45) => {
      const $r = [];
      let j, c;
      for (const $46 of $45) {
        const $47 = $u($46);
        j = $47[0];
        c = $47[1];
        $r.push([c.name, j]);
      }
      return $r;
    })($b.enumerate(g.party)), pick_char], {on_cancel: back, view: view, place: name});
    return null;
  };
  $M.sell = sell;
  temple = (g, sq) => {
    let view, name, hurt, sick, dead, heal_cost, opts, c, back, pick, cost;
    view = view_for(sq, "priestess", "cata");
    name = sq.get("name", w("temple"));
    hurt = $b.sum((($48) => {
      const $r = [];
      let c;
      for (const $49 of $48) {
        c = $49;
        if (!$T(c.alive)) continue;
        $r.push($sub(c.maxhp, c.hp));
      }
      return $r;
    })(g.party));
    sick = (($50) => {
      const $r = [];
      let c;
      for (const $51 of $50) {
        c = $51;
        if (!$in(c.status, ["poisoned", "paralyzed", "stoned"])) continue;
        $r.push(c);
      }
      return $r;
    })(g.party);
    dead = (($52) => {
      const $r = [];
      let c;
      for (const $53 of $52) {
        c = $53;
        if (!((c.status === "dead"))) continue;
        $r.push(c);
      }
      return $r;
    })(g.party);
    heal_cost = hurt;
    opts = [[$fmt("%s (%d %s)", [w("heal_wounds"), heal_cost, w("money")]), "heal", ((hurt > 0) && $ge(g.st.gold, heal_cost))]];
    for (const $54 of sick) {
      c = $54;
      cost = $mul(30, c.level);
      $n.append(opts, [$fmt("Cure %s (%d %s)", [c.name, cost, w("money")]), ["cure", c], $ge(g.st.gold, cost)]);
    }
    for (const $55 of dead) {
      c = $55;
      cost = $mul(100, c.level);
      $n.append(opts, [$fmt("%s %s (%d %s)", [w("raise"), c.name, cost, w("money")]), ["raise", c], $ge(g.st.gold, cost)]);
    }
    $n.append(opts, ["Leave", "leave"]);
    back = () => {
      temple(g, sq);
      return null;
    };
    pick = (v) => {
      let c;
      if ((v === "leave")) {
        return null;
      }
      if ((v === "heal")) {
        g.st.gold = $sub(g.st.gold, heal_cost);
        for (const $56 of g.party) {
          c = $56;
          if ($T(c.alive)) {
            c.hp = c.maxhp;
          }
        }
        g.sound.play("heal");
        g.say(sq.get("healed", w("healed")));
        back();
      } else if (($get(v, 0) === "cure")) {
        c = $get(v, 1);
        g.st.gold = $sub(g.st.gold, $mul(30, c.level));
        c.status = "ok";
        c.hp = $max2(1, c.hp);
        g.sound.play("heal");
        g.say(w("is_cured", c.name));
        back();
      } else if (($get(v, 0) === "raise")) {
        c = $get(v, 1);
        g.st.gold = $sub(g.st.gold, $mul(100, c.level));
        c.status = "ok";
        c.hp = c.maxhp;
        g.sound.play("magic");
        g.say($fmt1("%s lives again!", c.name), INK_HI);
        back();
      }
      return null;
    };
    $K(g.ask, g, [name, opts, pick, $add(sq.get("greeting", "Candles gutter before the altar. \"Peace be with you. How may the temple help?\""), $fmt("\n\nYou have %d %s.", [g.st.gold, w("money")]))], {on_cancel: (() => null), view: view, place: name});
    return null;
  };
  $M.temple = temple;
  inn = (g, sq) => {
    let view, name, cost, pick;
    view = view_for(sq, "innkeeper", "cellar");
    name = sq.get("name", w("inn"));
    cost = $mul(sq.get("price", 4), $b.len(g.party));
    pick = (v) => {
      let c, ready, text, news;
      if ((v === "rest")) {
        g.st.gold = $sub(g.st.gold, cost);
        for (const $58 of g.party) {
          c = $58;
          if ($T(c.alive)) {
            c.hp = c.maxhp;
            c.sp = c.maxsp;
            if ((c.status === "asleep")) {
              c.status = "ok";
            }
          }
        }
        if ($T(g.hooks.get("rested"))) {
          $get(g.hooks, "rested")(g);
        }
        g.save();
        g.sound.play("heal");
        g.say(w("rested"));
        ready = (($59) => {
          const $r = [];
          let c;
          for (const $60 of $59) {
            c = $60;
            if (!(($T(c.alive) && $T(c.can_level())))) continue;
            $r.push(c.name);
          }
          return $r;
        })(g.party);
        text = (w("morning") + "\n\n(The game has been saved.)");
        if ($T(ready)) {
          text = $iadd(text, $fmt("\n\n%s could train at %s.", [$n.join(", ", ready), w("guild")]));
        }
        $K(g.tell, g, [text], {title: name, view: view, place: name});
      } else if ((v === "news")) {
        news = sq.get("news", ["\"Nothing new under the sun.\""]);
        $K(g.tell, g, [g.rng.choice(news), (() => inn(g, sq))], {view: view, place: name});
      }
      return null;
    };
    $K(g.ask, g, [name, [[$fmt("%s (%d %s)", [w("rest"), cost, w("money")]), "rest", $ge(g.st.gold, cost)], ["Ask for news", "news", $T(sq.get("news"))], ["Leave", "leave"]], pick, $add(sq.get("greeting", "The innkeeper polishes a tankard. \"Beds are clean, the stew is hot.\""), $fmt("\n\nYou have %d %s.", [g.st.gold, w("money")]))], {on_cancel: (() => null), view: view, place: name});
    return null;
  };
  $M.inn = inn;
  sage = (g, sq) => {
    let view, name, price, hints, pick;
    view = view_for(sq, "sage", "cata");
    name = sq.get("name", w("sage"));
    price = sq.get("price", 20);
    hints = $getattr(g.d, "HINTS", []);
    pick = (v) => {
      let text, flag, hint;
      if ((v === "ask")) {
        g.st.gold = $sub(g.st.gold, price);
        text = null;
        for (const $64 of hints) {
          const $65 = $u($64);
          flag = $65[0];
          hint = $65[1];
          if ((!$T(flag) || !($T(g.flag(flag))))) {
            text = hint;
            break;
          }
        }
        $K(g.tell, g, [($T(text) ? text : "\"You know all I could tell you.\""), (() => sage(g, sq))], {view: view, place: name});
      } else if ((v === "lore")) {
        $K(g.tell, g, [sq.get("lore", "\"Knowledge is not free, friend.\""), (() => sage(g, sq))], {view: view, place: name});
      }
      return null;
    };
    $K(g.ask, g, [name, [[$fmt("%s (%d %s)", [w("counsel"), price, w("money")]), "ask", $ge(g.st.gold, price)], [sq.get("lore_label", w("lore")), "lore", $T(sq.get("lore"))], ["Leave", "leave"]], pick, sq.get("greeting", "An old man peers at you over a pile of books.")], {on_cancel: (() => null), view: view, place: name});
    return null;
  };
  $M.sage = sage;
},
view($req, $M) {
  const $shell = $req("shell");
  let math, operator, random, rgb, mix, BAYER4, Image, textures, NL, Look, SOLID_DARK, shade, View, make_sky;
  math = $req("math");
  $M.math = math;
  operator = $shell.operator;
  $M.operator = operator;
  random = $req("random");
  $M.random = random;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  BAYER4 = $req("gfx").BAYER4;
  Image = $req("gfx").Image;
  $M.rgb = rgb;
  $M.mix = mix;
  $M.BAYER4 = BAYER4;
  $M.Image = Image;
  textures = $req("textures");
  $M.textures = textures;
  NL = 8;
  $M.NL = NL;
  Look = $class("Look", null, {
    __init__: $f(function (solid = false, wall = null, floor = null, ceil = null, sprite = null) {
      const self = this;
      { const $1 = solid, $2 = wall, $3 = floor;
        self.solid = $1;
        self.wall = $2;
        self.floor = $3;
      }
      { const $4 = ceil, $5 = sprite;
        self.ceil = $4;
        self.sprite = $5;
      }
      return null;
    }, ["solid", "wall", "floor", "ceil", "sprite"]),
  });
  Look.$made.$class = Look;
  Look.$called = "Look";
  $M.Look = Look;
  SOLID_DARK = Look(true, null);
  $M.SOLID_DARK = SOLID_DARK;
  shade = (z, R) => {
    let b;
    b = (1.05 - ((z - 0.3) / R));
    return ((b < 0) ? 0.0 : ((b > 1) ? 1.0 : b));
  };
  $M.shade = shade;
  View = $class("View", null, {
    __init__: $f(function (w = 320, h = 224, hh = 0.42, maxd = 6) {
      const self = this;
      { const $6 = w, $7 = h;
        self.w = $6;
        self.h = $7;
      }
      { const $8 = (w / 2), $9 = (h / 2);
        self.cx = $8;
        self.cy = $9;
      }
      self.f = (w / 2);
      self.hh = hh;
      self.maxd = maxd;
      self.T = textures.T;
      self._geo = $d([]);
      self._idx = $d([]);
      self._out = $d([]);
      self._levels = $d([]);
      self._spr = $d([]);
      self.sprite_source = null;
      self._build_floor();
      return null;
    }, ["w", "h", "hh", "maxd"]),
    _build_floor: function () {
      const self = this;
      let W, H, f, hh, cx, cy, T, groups, py, key, rows, dy, z, k, v, cur, px, X, xi, u;
      { const $10 = self.w, $11 = $attr(self, "h"), $12 = self.f, $13 = self.hh, $14 = self.cx, $15 = self.cy, $16 = self.T;
        W = $10;
        H = $11;
        f = $12;
        hh = $13;
        cx = $14;
        cy = $15;
        T = $16;
      }
      groups = $d([]);
      for (let $17 = 0, $17e = H; $17 < $17e; $17 += 1) {
        py = $17;
        dy = ((py + 0.5) - cy);
        if ((dy <= 0)) {
          continue;
        }
        z = ($mul(f, hh) / dy);
        k = Math.trunc(math.floor((z + 0.5)));
        if ((k > self.maxd)) {
          continue;
        }
        v = Math.min((T - 1), Math.max(0, $b.int($mul(((k + 0.5) - z), T))));
        cur = null;
        for (let $18 = 0, $18e = W; $18 < $18e; $18 += 1) {
          px = $18;
          X = ((((px + 0.5) - cx) * z) / f);
          xi = Math.trunc(math.floor((X + 0.5)));
          u = Math.min((T - 1), Math.max(0, $b.int($mul(((X - xi) + 0.5), T))));
          if (((cur == null) || ($get(cur, 0) !== xi))) {
            cur = [xi, px, []];
            $n.append(groups.setdefault(["f", k, xi], []), [py, px, $get(cur, 2), z]);
          }
          $n.append($get(cur, 2), ($mul(v, T) + u));
        }
      }
      for (const $19 of groups.items()) {
        const $20 = $u($19);
        key = $20[0];
        rows = $20[1];
        $set(self._geo, key, rows);
        $set(self._geo, $add(["c"], $slice(key, 1)), (($21) => {
          const $r = [];
          let py, px, tx, z;
          for (const $22 of $21) {
            const $23 = $u($22);
            py = $23[0];
            px = $23[1];
            tx = $23[2];
            z = $23[3];
            $r.push([((H - 1) - py), px, tx, z]);
          }
          return $r;
        })(rows));
      }
      self.floor_keys = $b.sorted((($24) => {
        const $r = new $S();
        let k;
        for (const $25 of $24) {
          k = $25;
          $r.add([$get(k, 1), $get(k, 2)]);
        }
        return $r;
      })(groups), null, null);
      return null;
    },
    _front: function (k, x) {
      const self = this;
      let f, hh, cx, cy, T, z, sx0, sx1, sy0, sy1, px0, px1, py0, py1, us, rows, py, v;
      { const $26 = self.f, $27 = self.hh, $28 = self.cx, $29 = self.cy, $30 = self.T;
        f = $26;
        hh = $27;
        cx = $28;
        cy = $29;
        T = $30;
      }
      z = (k - 0.5);
      { const $31 = (cx + ($mul(f, (x - 0.5)) / z)), $32 = (cx + ($mul(f, (x + 0.5)) / z));
        sx0 = $31;
        sx1 = $32;
      }
      { const $33 = (cy - ($mul(f, hh) / z)), $34 = (cy + ($mul(f, hh) / z));
        sy0 = $33;
        sy1 = $34;
      }
      px0 = Math.max(0, Math.trunc(math.ceil((sx0 - 0.5))));
      px1 = $min2(self.w, Math.trunc(math.ceil((sx1 - 0.5))));
      py0 = Math.max(0, Math.trunc(math.ceil((sy0 - 0.5))));
      py1 = $min2($attr(self, "h"), Math.trunc(math.ceil((sy1 - 0.5))));
      if (((px0 >= px1) || (py0 >= py1))) {
        return [];
      }
      us = (() => {
        const $r = [];
        let px;
        for (let $36 = px0, $36e = px1; $36 < $36e; $36 += 1) {
          px = $36;
          $r.push(Math.min((T - 1), Math.max(0, $b.int($mul((((px + 0.5) - sx0) / (sx1 - sx0)), T)))));
        }
        return $r;
      })();
      rows = [];
      for (let $37 = py0, $37e = py1; $37 < $37e; $37 += 1) {
        py = $37;
        v = Math.min((T - 1), Math.max(0, $b.int($mul((((py + 0.5) - sy0) / (sy1 - sy0)), T))));
        $n.append(rows, [py, px0, (($38) => {
          const $r = [];
          let u;
          for (const $39 of $38) {
            u = $39;
            $r.push($add($mul(v, T), u));
          }
          return $r;
        })(us), z]);
      }
      return rows;
    },
    _side: function (k, x) {
      const self = this;
      let f, hh, cx, cy, T, X, z0, z1, a, b, lo, hi, px0, px1, byrow, px, rows, py, d, z, u, ui, top, bot, ya, yb, cols, run, c, v;
      { const $40 = self.f, $41 = self.hh, $42 = self.cx, $43 = self.cy, $44 = self.T;
        f = $40;
        hh = $41;
        cx = $42;
        cy = $43;
        T = $44;
      }
      X = ((x < 0) ? (x + 0.5) : (x - 0.5));
      { const $45 = Math.max((k - 0.5), 0.05), $46 = (k + 0.5);
        z0 = $45;
        z1 = $46;
      }
      { const $47 = (cx + ($mul(f, X) / z0)), $48 = (cx + ($mul(f, X) / z1));
        a = $47;
        b = $48;
      }
      { const $49 = Math.min(a, b), $50 = Math.max(a, b);
        lo = $49;
        hi = $50;
      }
      px0 = Math.max(0, Math.trunc(math.ceil((lo - 0.5))));
      px1 = $min2(self.w, Math.trunc(math.ceil((hi - 0.5))));
      byrow = $d([]);
      for (let $51 = px0, $51e = px1; $51 < $51e; $51 += 1) {
        px = $51;
        d = ((px + 0.5) - cx);
        if (((d === 0) || !$eq((d < 0), (X < 0)))) {
          continue;
        }
        z = ($mul(f, X) / d);
        if (!(((z0 <= z) && (z < z1)))) {
          continue;
        }
        u = (z - (k - 0.5));
        if ((X > 0)) {
          u = (1 - u);
        }
        ui = Math.min((T - 1), Math.max(0, $b.int($mul(u, T))));
        { const $52 = (cy - ($mul(f, hh) / z)), $53 = (cy + ($mul(f, hh) / z));
          top = $52;
          bot = $53;
        }
        ya = Math.max(0, Math.trunc(math.ceil((top - 0.5))));
        yb = $min2($attr(self, "h"), Math.trunc(math.ceil((bot - 0.5))));
        for (let $54 = ya, $54e = yb; $54 < $54e; $54 += 1) {
          py = $54;
          v = Math.min((T - 1), Math.max(0, $b.int($mul((((py + 0.5) - top) / (bot - top)), T))));
          $n.append(byrow.setdefault(py, []), [px, ($mul(v, T) + ui), z]);
        }
      }
      rows = [];
      for (const $55 of $b.sorted(byrow, null, null)) {
        py = $55;
        cols = $b.sorted($get(byrow, py), null, null);
        run = [$get(cols, 0)];
        for (const $56 of $slice(cols, 1)) {
          c = $56;
          if (($get(c, 0) === ($get($get(run, -1), 0) + 1))) {
            $n.append(run, c);
          } else {
            $n.append(rows, [py, $get($get(run, 0), 0), (($57) => {
              const $r = [];
              let r;
              for (const $58 of $57) {
                r = $58;
                $r.push($get(r, 1));
              }
              return $r;
            })(run), (($59) => {
              const $r = [];
              let r;
              for (const $60 of $59) {
                r = $60;
                $r.push($get(r, 2));
              }
              return $r;
            })(run)]);
            run = [c];
          }
        }
        $n.append(rows, [py, $get($get(run, 0), 0), (($61) => {
          const $r = [];
          let r;
          for (const $62 of $61) {
            r = $62;
            $r.push($get(r, 1));
          }
          return $r;
        })(run), (($63) => {
          const $r = [];
          let r;
          for (const $64 of $63) {
            r = $64;
            $r.push($get(r, 2));
          }
          return $r;
        })(run)]);
      }
      return rows;
    },
    _geom: function (key) {
      const self = this;
      let g, kind, k, x;
      g = self._geo.get(key);
      if ((g == null)) {
        {
          const $65 = key;
          const $66 = $u($65);
          kind = $66[0];
          k = $66[1];
          x = $66[2];
        }
        g = ((kind === "w") ? self._front(k, x) : self._side(k, x));
        $set(self._geo, key, g);
      }
      return g;
    },
    _index: function (key, R) {
      const self = this;
      let ik, out, TT, py, px0, texels, zs, brow, idx, ext, bn, j, t, l, base;
      ik = [key, R];
      out = self._idx.get(ik);
      if ((out != null)) {
        return out;
      }
      TT = $mul(self.T, self.T);
      out = [];
      for (const $67 of self._geom(key)) {
        const $68 = $u($67);
        py = $68[0];
        px0 = $68[1];
        texels = $68[2];
        zs = $68[3];
        brow = $get(BAYER4, (py & 3));
        idx = [];
        ext = $attr(idx, "extend");
        if (typeof zs === "number") {
          bn = $mul(shade(zs, R), NL);
          { let $69n = 0; for (const $69 of texels) {
            j = $69n++;
            t = $69;
            l = Math.trunc((bn + (($get(brow, ((px0 + j) & 3)) + 0.5) / 16)));
            if ((l > NL)) {
              l = NL;
            }
            base = $mul($add($mul(l, TT), t), 3);
            ext([base, (base + 1), (base + 2)]);
          } }
        } else {
          { let $70n = 0; for (const $70 of texels) {
            j = $70n++;
            t = $70;
            l = Math.trunc(($mul(shade($get(zs, j), R), NL) + (($get(brow, ((px0 + j) & 3)) + 0.5) / 16)));
            if ((l > NL)) {
              l = NL;
            }
            base = $mul($add($mul(l, TT), t), 3);
            ext([base, (base + 1), (base + 2)]);
          } }
        }
        $n.append(out, [py, px0, operator.itemgetter(...idx)]);
      }
      $set(self._idx, ik, out);
      return out;
    },
    levels: function (tex, fog) {
      const self = this;
      let key, lv, px, parts, l, t;
      key = [tex, fog];
      lv = self._levels.get(key);
      if ((lv == null)) {
        px = textures.get(tex);
        parts = [];
        for (let $71 = 0, $71e = (NL + 1); $71 < $71e; $71 += 1) {
          l = $71;
          t = (l / NL);
          $n.append(parts, $n.join($bytes([]), (($72) => {
            const $r = [];
            let c;
            for (const $73 of $72) {
              c = $73;
              $r.push($b.bytes(mix(fog, c, t)));
            }
            return $r;
          })(px)));
        }
        {
          const $74 = $n.join($bytes([]), parts);
          lv = $74;
          $set(self._levels, key, $74);
        }
      }
      return lv;
    },
    _rows: function (key, tex, R, fog) {
      const self = this;
      let ok, rows, lv;
      ok = [key, tex, R, fog];
      rows = self._out.get(ok);
      if ((rows == null)) {
        if (($b.len(self._out) > 1500)) {
          $n.clear(self._out);
        }
        lv = self.levels(tex, fog);
        rows = (($75) => {
          const $r = [];
          let py, px0, g;
          for (const $76 of $75) {
            const $77 = $u($76);
            py = $77[0];
            px0 = $77[1];
            g = $77[2];
            $r.push([py, px0, $b.bytes(g(lv))]);
          }
          return $r;
        })(self._index(key, R));
        $set(self._out, ok, rows);
      }
      return rows;
    },
    _sprite: function (name, k, R, fog) {
      const self = this;
      let key, img, src, wh, z, hpx, wpx;
      key = [name, k, R, fog];
      img = self._spr.get(key);
      if ((img == null)) {
        if (($b.len(self._spr) > 400)) {
          $n.clear(self._spr);
        }
        {
          const $78 = self.sprite_source(name);
          const $79 = $u($78);
          src = $79[0];
          wh = $79[1];
        }
        z = $b.float(k);
        hpx = ($mul(self.f, wh) / z);
        wpx = ($mul(src.w, hpx) / $attr(src, "h"));
        img = src.scaled(wpx, hpx).shaded(shade(z, R), fog);
        $set(self._spr, key, img);
      }
      return img;
    },
    slot_keys: function (R) {
      const self = this;
      let D, keys, k, floors, x;
      D = self.depth_for(R);
      keys = [];
      for (let $80 = 0, $80e = (D + 1); $80 < $80e; $80 += 1) {
        k = $80;
        for (let $81 = (-k - 1), $81e = (k + 2); $81 < $81e; $81 += 1) {
          x = $81;
          if ((k >= 1)) {
            $n.append(keys, ["w", k, x]);
          }
          if (x) {
            $n.append(keys, ["s", k, x]);
          }
        }
      }
      floors = (($82) => {
        const $r = [];
        let k, x;
        for (const $83 of $82) {
          const $84 = $u($83);
          k = $84[0];
          x = $84[1];
          if (!$le(k, D)) continue;
          $r.push([k, x]);
        }
        return $r;
      })(self.floor_keys);
      keys = $iadd(keys, (($85) => {
        const $r = [];
        let k, x;
        for (const $86 of $85) {
          const $87 = $u($86);
          k = $87[0];
          x = $87[1];
          $r.push(["f", k, x]);
        }
        return $r;
      })(floors));
      keys = $iadd(keys, (($88) => {
        const $r = [];
        let k, x;
        for (const $89 of $88) {
          const $90 = $u($89);
          k = $90[0];
          x = $90[1];
          $r.push(["c", k, x]);
        }
        return $r;
      })(floors));
      return keys;
    },
    prepare: function* (R, fog, walls, floors, ceils, sprites) {
      const self = this;
      let tex, keys, key, texs, name, k;
      fog = rgb(fog);
      for (const $91 of $add($add($b.list(walls), $b.list(floors)), $b.list(ceils))) {
        tex = $91;
        self.levels(tex, fog);
        yield null;
      }
      keys = self.slot_keys(R);
      for (const $92 of keys) {
        key = $92;
        self._index(key, R);
        yield null;
      }
      for (const $93 of keys) {
        key = $93;
        texs = ($in($get(key, 0), "ws") ? walls : (($get(key, 0) === "f") ? floors : ceils));
        for (const $94 of texs) {
          tex = $94;
          self._rows(key, tex, R, fog);
        }
        yield null;
      }
      if ($T(self.sprite_source)) {
        for (const $95 of sprites) {
          name = $95;
          for (let $96 = 1, $96e = (self.depth_for(R) + 1); $96 < $96e; $96 += 1) {
            k = $96;
            self._sprite(name, k, R, fog);
            yield null;
          }
        }
      }
      return null;
    },
    depth_for: function (R) {
      const self = this;
      return $max2(1, $min2(self.maxd, Math.trunc(math.ceil((R + 0.3)))));
    },
    render: function (surf, ox, oy, look, R, fog = [0, 0, 0], sky = null, ground = null) {
      const self = this;
      let W, H, D, old, half, cache, get, k, x, c, L, xs, img, z, by, sx;
      { const $97 = self.w, $98 = $attr(self, "h");
        W = $97;
        H = $98;
      }
      fog = rgb(fog);
      D = self.depth_for(R);
      old = surf.clip;
      surf.set_clip(ox, oy, W, H);
      half = Math.floor(H / 2);
      if ($T(sky)) {
        surf.put(ox, oy, W, half, sky);
      } else {
        surf.rect(ox, oy, W, half, fog);
      }
      surf.rect(ox, (oy + half), W, (H - half), ($T(ground) ? rgb(ground) : fog));
      cache = $d([]);
      get = (k, x) => {
        let c;
        c = cache.get([k, x]);
        if ((c == null)) {
          {
            const $99 = $or(look(k, x), () => SOLID_DARK);
            c = $99;
            $set(cache, [k, x], $99);
          }
        }
        return c;
      };
      for (const $100 of self.floor_keys) {
        const $101 = $u($100);
        k = $101[0];
        x = $101[1];
        if ($gt(k, D)) {
          continue;
        }
        c = get(k, x);
        if ($T(c.solid)) {
          continue;
        }
        if ($T(c.floor)) {
          surf.blit_rows(ox, oy, self._rows(["f", k, x], c.floor, R, fog));
        }
        if (($T(c.ceil) && !$T(sky))) {
          surf.blit_rows(ox, oy, self._rows(["c", k, x], c.ceil, R, fog));
        }
      }
      for (let $102 = D, $102e = -1; $102 > $102e; $102 += -1) {
        k = $102;
        L = (k + 1);
        xs = $b.sorted($b.range(-L, (L + 1)), ((v) => -($b.abs(v))), null);
        for (const $103 of xs) {
          x = $103;
          c = get(k, x);
          if ((!$T(c.solid) || !$T(c.wall))) {
            continue;
          }
          if ((k >= 1)) {
            surf.blit_rows(ox, oy, self._rows(["w", k, x], c.wall, R, fog));
          }
          if ((x !== 0)) {
            surf.blit_rows(ox, oy, self._rows(["s", k, x], c.wall, R, fog));
          }
        }
        if (((k >= 1) && $T(self.sprite_source))) {
          for (const $104 of xs) {
            x = $104;
            c = get(k, x);
            if (($T(c.solid) || !$T(c.sprite))) {
              continue;
            }
            img = self._sprite(c.sprite, k, R, fog);
            z = $b.float(k);
            by = (self.cy + ($mul(self.f, self.hh) / z));
            sx = ((self.cx + ($mul(self.f, x) / z)) - (img.w / 2));
            surf.blit(img, (ox + Math.trunc(sx)), (oy + Math.trunc((by - $attr(img, "h")))));
          }
        }
      }
      surf.clip = old;
      return null;
    },
  });
  View.$made.$class = View;
  View.$called = "View";
  $M.View = View;
  make_sky = (w, h, top = "#2c4c8c", horizon = "#c4d4e0", seed = 7, clouds = true) => {
    let rng, period, g, noise, out, steps, y, t, x, q, k, c, n, v;
    rng = random.Random(seed);
    { const $105 = rgb(top), $106 = rgb(horizon);
      top = $105;
      horizon = $106;
    }
    period = 8;
    g = (() => {
      const $r = [];
      let _;
      for (let $108 = 0, $108e = (period * period); $108 < $108e; $108 += 1) {
        _ = $108;
        $r.push(rng.random());
      }
      return $r;
    })();
    noise = $f((x, y) => {
      let fx, fy, x0, y0, tx, ty, x1, y1, a, b;
      { const $109 = ($mul(x, period) / w), $110 = ($mul(y, period) / $mul(h, 2));
        fx = $109;
        fy = $110;
      }
      { const $111 = $modn(Math.trunc(fx), period), $112 = $modn(Math.trunc(fy), period);
        x0 = $111;
        y0 = $112;
      }
      { const $113 = (fx - Math.trunc(fx)), $114 = (fy - Math.trunc(fy));
        tx = $113;
        ty = $114;
      }
      { const $115 = $modn((x0 + 1), period), $116 = $modn((y0 + 1), period);
        x1 = $115;
        y1 = $116;
      }
      a = $add($mul($get(g, ((y0 * period) + x0)), (1 - tx)), $mul($get(g, ((y0 * period) + x1)), tx));
      b = $add($mul($get(g, ((y1 * period) + x0)), (1 - tx)), $mul($get(g, ((y1 * period) + x1)), tx));
      return $add($mul(a, (1 - ty)), $mul(b, ty));
    }, ["x", "y"]);
    out = [];
    steps = 16;
    for (let $117 = 0, $117e = h; $117 < $117e; $117 += 1) {
      y = $117;
      t = Math.pow((y / (h - 1)), 1.4);
      for (let $118 = 0, $118e = w; $118 < $118e; $118 += 1) {
        x = $118;
        q = (t * steps);
        k = Math.trunc(q);
        if (((q - k) > (($get($get(BAYER4, (y & 3)), (x & 3)) + 0.5) / 16))) {
          k = (k + 1);
        }
        c = mix(top, horizon, Math.min(1.0, (k / steps)));
        if ($T(clouds)) {
          n = $add($mul(noise(x, y), 0.7), $mul(noise($modn((x * 3), w), (y * 2)), 0.3));
          v = (((n - 0.55) * 3.2) * (0.3 + t));
          if ((v > ((($get($get(BAYER4, (y & 3)), (x & 3)) + 0.5) / 16) * 0.6))) {
            c = mix(c, [250, 250, 255], Math.min(0.85, v));
          }
        }
        out = $iadd(out, $b.bytes(c));
      }
    }
    return $b.bytes(out);
  };
  $M.make_sky = make_sky;
},
wardrobe($req, $M) {
  const $shell = $req("shell");
  let json, Mode, TextInput, draw_buttons, hit_button, RX, RY, RW, RH, TX, TY, TW, TH, VX, VY, VW, VH, INK, rgb, font, Character, ITEMS, SLOT_OF, can_use, w, DOLL_X, DOLL_Y, DOLL_W, DOLL_H, ROW_X, ROW_W, INFO_X, INFO_W, GOLD, TXT, DIM, DYES, spec, is_clothes, copy_of, draw_doll, WardrobeMode, check;
  json = $shell.json;
  $M.json = json;
  Mode = $req("game").Mode;
  TextInput = $req("game").TextInput;
  draw_buttons = $req("game").draw_buttons;
  hit_button = $req("game").hit_button;
  RX = $req("game").RX;
  RY = $req("game").RY;
  RW = $req("game").RW;
  RH = $req("game").RH;
  TX = $req("game").TX;
  TY = $req("game").TY;
  TW = $req("game").TW;
  TH = $req("game").TH;
  VX = $req("game").VX;
  VY = $req("game").VY;
  VW = $req("game").VW;
  VH = $req("game").VH;
  INK = $req("game").INK;
  $M.Mode = Mode;
  $M.TextInput = TextInput;
  $M.draw_buttons = draw_buttons;
  $M.hit_button = hit_button;
  $M.RX = RX;
  $M.RY = RY;
  $M.RW = RW;
  $M.RH = RH;
  $M.TX = TX;
  $M.TY = TY;
  $M.TW = TW;
  $M.TH = TH;
  $M.VX = VX;
  $M.VY = VY;
  $M.VW = VW;
  $M.VH = VH;
  $M.INK = INK;
  rgb = $req("gfx").rgb;
  $M.rgb = rgb;
  font = $req("font");
  $M.font = font;
  Character = $req("rules").Character;
  ITEMS = $req("rules").ITEMS;
  SLOT_OF = $req("rules").SLOT_OF;
  can_use = $req("rules").can_use;
  $M.Character = Character;
  $M.ITEMS = ITEMS;
  $M.SLOT_OF = SLOT_OF;
  $M.can_use = can_use;
  w = $req("words").w;
  $M.w = w;
  { const $1 = 22, $2 = 18, $3 = 132, $4 = 222;
    DOLL_X = $1;
    DOLL_Y = $2;
    DOLL_W = $3;
    DOLL_H = $4;
  }
  $M.DOLL_X = DOLL_X;
  $M.DOLL_Y = DOLL_Y;
  $M.DOLL_W = DOLL_W;
  $M.DOLL_H = DOLL_H;
  { const $5 = 164, $6 = 236;
    ROW_X = $5;
    ROW_W = $6;
  }
  $M.ROW_X = ROW_X;
  $M.ROW_W = ROW_W;
  { const $7 = 412, $8 = 212;
    INFO_X = $7;
    INFO_W = $8;
  }
  $M.INFO_X = INFO_X;
  $M.INFO_W = INFO_W;
  GOLD = rgb("#ffd860");
  $M.GOLD = GOLD;
  TXT = rgb("#e8dcc0");
  $M.TXT = TXT;
  DIM = rgb("#9a8e78");
  $M.DIM = DIM;
  DYES = ["#f4f0e8", "#22202a", "#8a8a98", "#c83048", "#e87830", "#f0c030", "#3a9a50", "#28a0a0", "#3868d0", "#203070", "#7848b0", "#e878b0", "#8a5a30"];
  $M.DYES = DYES;
  spec = (g) => {
    return $getattr(g.d, "WARDROBE", null);
  };
  $M.spec = spec;
  is_clothes = (g, iid) => {
    let wd;
    wd = spec(g);
    return ($T(wd) && $in(SLOT_OF.get(ITEMS.get(iid, $d([])).get("kind")), (($9) => {
      const $r = [];
      let s, _;
      for (const $10 of $9) {
        const $11 = $u($10);
        s = $11[0];
        _ = $11[1];
        $r.push(s);
      }
      return $r;
    })($get(wd, "slots"))));
  };
  $M.is_clothes = is_clothes;
  copy_of = (c) => {
    return Character.from_dict(json.loads(json.dumps(c.to_dict())));
  };
  $M.copy_of = copy_of;
  const $12 = DOLL_W;
  const $13 = DOLL_H;
  draw_doll = (g, s, c, x, y, w_ = $12, h_ = $13) => {
    let wd, img;
    wd = spec(g);
    if ($T(wd.get("backdrop"))) {
      $get(wd, "backdrop")(s, x, y, w_, h_);
    } else {
      s.rect(x, y, w_, h_, rgb("#34304a"));
    }
    img = $get(wd, "doll")(c);
    s.set_clip(x, y, w_, h_);
    s.blit(img, (x + Math.floor($sub(w_, img.w) / 2)), ($sub($add(y, h_), $attr(img, "h")) - 2));
    s.set_clip();
    s.frame((x - 1), (y - 1), (w_ + 2), (h_ + 2), rgb("#8a7a5a"));
    return null;
  };
  $M.draw_doll = draw_doll;
  WardrobeMode = $class("WardrobeMode", Mode, {
    full: true,
    __init__: $f(function (i = 0, stock = null, title = "", then = null, only = null) {
      const self = this;
      self.i = i;
      self.stock = stock;
      self.title = title;
      self.then = then;
      self.only = only;
      self.sel = 0;
      self.trial = null;
      {
        const $14 = [];
        self.btns = $14;
        self.rows = $14;
        self.arrows = $14;
      }
      return null;
    }, ["i", "stock", "title", "then", "only"]),
    get roster_sel() {
      const self = this;
      return self.i;
    },
    begin: function (g) {
      const self = this;
      let c;
      c = $get(g.party, self.i);
      self.trial = copy_of(c);
      self.own = $add($b.list(g.st.wardrobe), (($15) => {
        const $r = [];
        let s, _;
        for (const $16 of $15) {
          const $17 = $u($16);
          s = $17[0];
          _ = $17[1];
          if (!($T(c.equip.get(s)))) continue;
          $r.push($get(c.equip, s));
        }
        return $r;
      })($get(spec(g), "slots")));
      return null;
    },
    rows_of: function (g) {
      const self = this;
      let wd;
      wd = spec(g);
      return $add((($18) => {
        const $r = [];
        let s, label;
        for (const $19 of $18) {
          const $20 = $u($19);
          s = $20[0];
          label = $20[1];
          $r.push(["slot", s, label]);
        }
        return $r;
      })($get(wd, "slots")), (($21) => {
        const $r = [];
        let k, label, _;
        for (const $22 of $21) {
          const $23 = $u($22);
          k = $23[0];
          label = $23[1];
          _ = $23[2];
          $r.push(["look", k, label]);
        }
        return $r;
      })(wd.get("looks", [])));
    },
    choices: function (g, row) {
      const self = this;
      let kind, key, _, out, iid;
      {
        const $24 = row;
        const $25 = $u($24);
        kind = $25[0];
        key = $25[1];
        _ = $25[2];
      }
      if ((kind === "look")) {
        return (($29) => {
          const $r = [];
          let v, _;
          for (const $30 of $29) {
            const $31 = $u($30);
            v = $31[0];
            _ = $31[1];
            $r.push(v);
          }
          return $r;
        })($get($dict((($26) => {
          const $r = [];
          let k, _, vs;
          for (const $27 of $26) {
            const $28 = $u($27);
            k = $28[0];
            _ = $28[1];
            vs = $28[2];
            $r.push([k, vs]);
          }
          return $r;
        })($get(spec(g), "looks"))), key));
      }
      out = [null];
      for (const $32 of $add(self.own, $b.list($or(self.stock, () => [])))) {
        iid = $32;
        if (($eq(SLOT_OF.get($get($get(ITEMS, iid), "kind")), key) && !$in(iid, out) && $T(can_use(self.trial.cls, $get(ITEMS, iid))))) {
          $n.append(out, iid);
        }
      }
      return out;
    },
    unpaid: function (g) {
      const self = this;
      let own, out, s, _, iid;
      own = $b.list(self.own);
      out = [];
      for (const $33 of $get(spec(g), "slots")) {
        const $34 = $u($33);
        s = $34[0];
        _ = $34[1];
        iid = self.trial.equip.get(s);
        if ($in(iid, own)) {
          $n.remove(own, iid);
        } else if ($T(iid)) {
          $n.append(out, iid);
        }
      }
      return out;
    },
    cost: function (g) {
      const self = this;
      return $b.sum((($35) => {
        const $r = [];
        let i;
        for (const $36 of $35) {
          i = $36;
          $r.push($get(ITEMS, i).get("price", 0));
        }
        return $r;
      })(self.unpaid(g)));
    },
    changed: function (g) {
      const self = this;
      let c, t;
      c = $get(g.party, self.i);
      t = self.trial;
      return !$eq([t.equip, t.look, t.dyes], [c.equip, c.look, c.dyes]);
    },
    commit: function (g) {
      const self = this;
      let wd, why, cost, left, s, _, c;
      if (!$T(self.trial)) {
        self.begin(g);
      }
      wd = spec(g);
      why = ($T(wd.get("problem")) ? $get(wd, "problem")(self.trial) : null);
      cost = self.cost(g);
      if ((!$T(why) && $gt(cost, g.st.gold))) {
        why = $fmt("That comes to %d %s, and you have %d.", [cost, w("money"), g.st.gold]);
      }
      if ($T(why)) {
        g.sound.play("bump");
        $K(g.tell, g, [why], {view: $attr(self, "view")});
        return false;
      }
      if ($T(cost)) {
        g.st.gold = $sub(g.st.gold, cost);
        g.sound.play("coin");
        g.say($fmt("%s buys %s for %d %s.", [self.trial.name, $n.join(", ", (($38) => {
          const $r = [];
          let i;
          for (const $39 of $38) {
            i = $39;
            $r.push($get($get(ITEMS, i), "name"));
          }
          return $r;
        })(self.unpaid(g))), cost, w("money")]));
      }
      left = $add(self.own, self.unpaid(g));
      for (const $40 of $get(wd, "slots")) {
        const $41 = $u($40);
        s = $41[0];
        _ = $41[1];
        if ($T(self.trial.equip.get(s))) {
          $n.remove(left, $get(self.trial.equip, s));
        }
      }
      c = $get(g.party, self.i);
      { const $42 = self.trial.equip, $43 = self.trial.look, $44 = self.trial.dyes;
        c.equip = $42;
        c.look = $43;
        c.dyes = $44;
      }
      g.st.wardrobe = left;
      self.begin(g);
      return true;
    },
    view: function (g, s) {
      const self = this;
      s.rect(VX, VY, VW, VH, rgb("#1e1a16"));
      draw_doll(g, s, self.trial, (VX + Math.floor((VW - DOLL_W) / 2)), (VY + 1));
      return null;
    },
    value_name: function (g, row) {
      const self = this;
      let kind, key, _, vals, iid;
      {
        const $45 = row;
        const $46 = $u($45);
        kind = $46[0];
        key = $46[1];
        _ = $46[2];
      }
      if ((kind === "slot")) {
        iid = self.trial.equip.get(key);
        return ($T(iid) ? $get($get(ITEMS, iid), "name") : "-");
      }
      vals = $get($dict((($47) => {
        const $r = [];
        let k, _, vs;
        for (const $48 of $47) {
          const $49 = $u($48);
          k = $49[0];
          _ = $49[1];
          vs = $49[2];
          $r.push([k, vs]);
        }
        return $r;
      })($get(spec(g), "looks"))), key);
      return $dict(vals).get(self.trial.look.get(key), $get($get(vals, 0), 1));
    },
    swatches: function (g, row) {
      const self = this;
      let kind, key, _, iid, v;
      {
        const $50 = row;
        const $51 = $u($50);
        kind = $51[0];
        key = $51[1];
        _ = $51[2];
      }
      if ((kind === "look")) {
        v = self.trial.look.get(key);
        return ((typeof v === "string" && $n.startswith(v, "#")) ? [v] : []);
      }
      iid = self.trial.equip.get(key);
      return ($T(iid) ? self.colours(iid) : []);
    },
    colours: function (iid) {
      const self = this;
      return $b.list($or(self.trial.dyes.get(iid), () => $get(ITEMS, iid).get("colours", [])));
    },
    draw: function (g, s) {
      const self = this;
      let wd, t, x0, y0, ww, hh, y, room, rows, unpaid, step, n, row, iid, a, b, worn, sw, j, c, it, line, text, cost;
      if ((self.trial == null)) {
        self.begin(g);
      }
      wd = spec(g);
      t = self.trial;
      { const $52 = 8, $53 = 8, $54 = 624, $55 = 266;
        x0 = $52;
        y0 = $53;
        ww = $54;
        hh = $55;
      }
      s.rect(x0, y0, ww, hh, rgb("#1e1a16"));
      s.bevel(x0, y0, ww, hh, rgb("#8a7a5a"), rgb("#0a0806"), 2);
      draw_doll(g, s, t, DOLL_X, DOLL_Y);
      y = 18;
      $K(s.text, s, [ROW_X, y, t.name, GOLD], {scale: 2});
      room = ((ROW_W - $mul(font.width(t.name), 2)) - 8);
      $K(s.text, s, [(ROW_X + ROW_W), (y + 6), font.fit($or(self.title, () => "Dressing room"), room), DIM], {align: "right"});
      y = (y + 24);
      rows = self.rows_of(g);
      self.sel = $min2(self.sel, ($b.len(rows) - 1));
      { const $58 = [], $59 = [];
        self.rows = $58;
        self.arrows = $59;
      }
      unpaid = self.unpaid(g);
      step = $min2(font.LINE, Math.floor((((DOLL_Y + DOLL_H) - y) - 4) / $b.len(rows)));
      { let $60n = 0; for (const $60 of rows) {
        n = $60n++;
        row = $60;
        if ((($get(row, 0) === "look") && ($get($get(rows, (n - 1)), 0) === "slot"))) {
          s.rect(ROW_X, (y + 1), ROW_W, 1, rgb("#4a3e2a"));
          y = (y + 4);
        }
        if ((n === self.sel)) {
          s.rect((ROW_X - 3), (y - 1), (ROW_W + 6), step, rgb("#4a3c26"));
        }
        s.text(ROW_X, y, $get(row, 2), ((n === self.sel) ? GOLD : DIM));
        s.text((ROW_X + 52), y, font.LEFT, ((n === self.sel) ? GOLD : DIM));
        s.text(((ROW_X + ROW_W) - 8), y, font.RIGHT, ((n === self.sel) ? GOLD : DIM));
        worn = (($get(row, 0) === "look") || t.equip.get($get(row, 1)));
        s.text((ROW_X + 64), y, self.value_name(g, row), ((($get(row, 0) === "slot") && $in(t.equip.get($get(row, 1)), unpaid)) ? rgb("#ff9a80") : ($T(worn) ? TXT : DIM)));
        sw = self.swatches(g, row);
        { let $61n = 0; for (const $61 of $b.reversed(sw)) {
          j = $61n++;
          c = $61;
          s.rect((((ROW_X + ROW_W) - 21) - (j * 10)), y, 8, 8, rgb(c));
        } }
        $n.append($attr(self, "rows"), [n, y]);
        y = (y + step);
      } }
      y = 18;
      row = $get(rows, self.sel);
      iid = (($get(row, 0) === "slot") ? t.equip.get($get(row, 1)) : null);
      if ($T(iid)) {
        it = $get(ITEMS, iid);
        for (const $62 of font.wrap($get(it, "name"), INFO_W)) {
          line = $62;
          s.text(INFO_X, y, line, GOLD);
          y = (y + font.LINE);
        }
        text = ($T(wd.get("describe")) ? $get(wd, "describe")(iid) : it.get("text", ""));
        for (const $63 of font.wrap(text, INFO_W)) {
          line = $63;
          s.text(INFO_X, y, line, TXT);
          y = (y + font.LINE);
        }
        if ($in(iid, unpaid)) {
          s.text(INFO_X, y, $fmt("Price: %d %s", [it.get("price", 0), w("money")]), rgb("#ff9a80"));
        }
      } else if (($get(row, 0) === "slot")) {
        n = ($b.len(self.choices(g, row)) - 1);
        s.text(INFO_X, y, (n ? "Nothing here." : "Nothing to wear here."), DIM);
        if (n) {
          s.text(INFO_X, (y + font.LINE), $fmt1("%d to choose from.", n), DIM);
        }
      }
      y = 104;
      s.rect(INFO_X, (y - 5), INFO_W, 1, rgb("#4a3e2a"));
      for (const $64 of ($T(wd.get("info")) ? $get(wd, "info")(g, t) : [])) {
        const $65 = $u($64);
        a = $65[0];
        b = $65[1];
        if ((b == null)) {
          for (const $66 of font.wrap(a, INFO_W)) {
            line = $66;
            s.text(INFO_X, y, line, DIM);
            y = (y + font.LINE);
          }
          continue;
        }
        s.text(INFO_X, y, a, TXT);
        $K(s.text, s, [(INFO_X + INFO_W), y, b, GOLD], {align: "right"});
        y = (y + font.LINE);
      }
      y = ((DOLL_Y + DOLL_H) - 10);
      if ((self.stock != null)) {
        cost = self.cost(g);
        s.text(INFO_X, y, $fmt("You have %d %s.", [g.st.gold, w("money")]), TXT);
        if ($T(cost)) {
          $K(s.text, s, [(INFO_X + INFO_W), y, $fmt1("To pay: %d", cost), rgb("#ff9a80")], {align: "right"});
        }
      }
      b = [["Colour", "c"], ["Trim", "v"], ["Strip", "x"], ["Outfits", "o"]];
      if (((self.only == null) && ($b.len(g.party) > 1))) {
        $n.append(b, [("Next " + font.RIGHT), "tab"]);
      }
      b = $iadd(b, [["Cancel", "esc"], [($T(self.unpaid(g)) ? "Buy" : "Done"), "enter"]]);
      self.btns = draw_buttons(s, b, (x0 + 12), ((y0 + hh) - 20), (ww - 24));
      return null;
    },
    cycle: function (g, d) {
      const self = this;
      let row, vals, store, cur, n;
      row = $get(self.rows_of(g), self.sel);
      vals = self.choices(g, row);
      store = (($get(row, 0) === "slot") ? self.trial.equip : self.trial.look);
      cur = store.get($get(row, 1));
      n = ($in(cur, vals) ? $n.index(vals, cur) : 0);
      $set(store, $get(row, 1), $get(vals, $mod($add(n, d), $b.len(vals))));
      g.sound.play("menu");
      return null;
    },
    dye: function (g, which) {
      const self = this;
      let row, iid, cols, dyes, n;
      row = $get(self.rows_of(g), self.sel);
      iid = (($get(row, 0) === "slot") ? self.trial.equip.get($get(row, 1)) : null);
      cols = ($T(iid) ? self.colours(iid) : []);
      if ((which >= $b.len(cols))) {
        g.sound.play("bump");
        return null;
      }
      dyes = spec(g).get("dyes", DYES);
      n = ($in($get(cols, which), dyes) ? $n.index(dyes, $get(cols, which)) : -1);
      $set(cols, which, $get(dyes, $modn((n + 1), $b.len(dyes))));
      $set(self.trial.dyes, iid, cols);
      g.sound.play("menu");
      return null;
    },
    switch: function (g, i) {
      const self = this;
      if (((self.only != null) || !(((0 <= i) && (i < $b.len(g.party)))) || $eq(i, self.i))) {
        return null;
      }
      if (($T(self.changed(g)) && !($T(self.commit(g))))) {
        return null;
      }
      self.i = i;
      self.begin(g);
      return null;
    },
    outfits: function (g) {
      const self = this;
      let c, opts, save, pick;
      c = $get(g.party, self.i);
      opts = (($69) => {
        const $r = [];
        let name;
        for (const $70 of $69) {
          name = $70;
          $r.push([$fmt1("Wear \"%s\"", name), ["wear", name]]);
        }
        return $r;
      })($b.sorted($attr(c, "outfits"), null, null));
      $n.append(opts, ["Remember this outfit", ["save", null], ($b.len($attr(c, "outfits")) < 12)]);
      if ($T($attr(c, "outfits"))) {
        $n.append(opts, ["Forget an outfit", ["drop", null]]);
      }
      $n.append(opts, ["Back", ["back", null]]);
      save = $f((name) => {
        let t;
        t = self.trial;
        $set($attr(c, "outfits"), name, json.loads(json.dumps($d(["equip", t.equip, "look", t.look, "dyes", t.dyes]))));
        return null;
      }, ["name"]);
      pick = (v) => {
        let what, name;
        {
          const $71 = v;
          const $72 = $u($71);
          what = $72[0];
          name = $72[1];
        }
        if ((what === "wear")) {
          self.wear(g, $get($attr(c, "outfits"), name));
        } else if ((what === "save")) {
          g.push($K(TextInput, null, ["Outfits", "What shall it be called?", save], {initial: $fmt1("Outfit %d", ($b.len($attr(c, "outfits")) + 1)), on_cancel: (() => null), view: $attr(self, "view")}));
        } else if ((what === "drop")) {
          $K(g.ask, g, ["Forget which?", (($74) => {
            const $r = [];
            let n;
            for (const $75 of $74) {
              n = $75;
              $r.push([n, n]);
            }
            return $r;
          })($b.sorted($attr(c, "outfits"), null, null)), ((n) => $n.pop($attr(c, "outfits"), n))], {on_cancel: (() => null), view: $attr(self, "view")});
        }
        return null;
      };
      $K(g.ask, g, ["Outfits", opts, pick], {on_cancel: (() => null), view: $attr(self, "view")});
      return null;
    },
    wear: function (g, outfit) {
      const self = this;
      let missing, s, _, iid, other;
      outfit = json.loads(json.dumps(outfit));
      missing = [];
      for (const $77 of $get(spec(g), "slots")) {
        const $78 = $u($77);
        s = $78[0];
        _ = $78[1];
        iid = $get(outfit, "equip").get(s);
        if (($T(iid) && !$in(iid, self.own) && $T(spec(g).get("stand_in")))) {
          other = $get(spec(g), "stand_in")(iid);
          if ($in(other, self.own)) {
            iid = other;
          }
        }
        if (($T(iid) && !$in(iid, self.own))) {
          $n.append(missing, ($in(iid, ITEMS) ? $get($get(ITEMS, iid), "name") : iid));
          iid = null;
        }
        $set(self.trial.equip, s, iid);
      }
      self.trial.look.update($get(outfit, "look"));
      self.trial.dyes.update($get(outfit, "dyes"));
      if ($T(missing)) {
        $K(g.tell, g, [$fmt1("These aren't in the wardrobe now: %s.", $n.join(", ", missing))], {view: $attr(self, "view")});
      }
      return null;
    },
    key: function (g, k) {
      const self = this;
      let n, s, _;
      if ((self.trial == null)) {
        self.begin(g);
      }
      n = $b.len(self.rows_of(g));
      if ((k === "up" || k === "w")) {
        self.sel = $modn((self.sel - 1), n);
      } else if ((k === "down" || k === "s")) {
        self.sel = $modn((self.sel + 1), n);
      } else if ((k === "left" || k === "a")) {
        self.cycle(g, -1);
      } else if ((k === "right" || k === "d" || k === "space")) {
        self.cycle(g, 1);
      } else if ((k === "c")) {
        self.dye(g, 0);
      } else if ((k === "v")) {
        self.dye(g, 1);
      } else if ((k === "x")) {
        for (const $80 of $get(spec(g), "slots")) {
          const $81 = $u($80);
          s = $81[0];
          _ = $81[1];
          $set(self.trial.equip, s, null);
        }
      } else if ((k === "o")) {
        self.outfits(g);
      } else if ((k === "tab")) {
        self.switch(g, $modn((self.i + 1), $b.len(g.party)));
      } else if ((($b.len(k) === 1) && $in(k, "123456"))) {
        self.switch(g, ($b.int(k) - 1));
      } else if ((k === "enter")) {
        if ((!($T(self.changed(g))) || $T(self.commit(g)))) {
          self.close(g);
        }
      } else if ((k === "esc")) {
        self.close(g);
      }
      return null;
    },
    close: function (g) {
      const self = this;
      $n.pop(g, self);
      if ($T(self.then)) {
        self.then();
      }
      return null;
    },
    click: function (g, x, y) {
      const self = this;
      let b, n, ry;
      if ((self.trial == null)) {
        self.begin(g);
      }
      b = hit_button(self.btns, x, y);
      if ($T(b)) {
        self.key(g, b);
        return null;
      }
      if (($le(RY, y) && $lt(y, $add(RY, RH)))) {
        self.switch(g, Math.floor(($sub(y, RY) - 19) / 15));
        return null;
      }
      for (const $82 of $attr(self, "rows")) {
        const $83 = $u($82);
        n = $83[0];
        ry = $83[1];
        if (((((ry - 1) <= y) && (y < ($add(ry, font.LINE) - 1))) && (((ROW_X - 3) <= x) && (x < ((ROW_X + ROW_W) + 3))))) {
          self.sel = n;
          if (((x < (ROW_X + 64)) && (x >= (ROW_X + 46)))) {
            self.cycle(g, -1);
          } else if ((x >= ((ROW_X + ROW_W) - 12))) {
            self.cycle(g, 1);
          }
          return null;
        }
      }
      return null;
    },
  });
  WardrobeMode.$made.$class = WardrobeMode;
  WardrobeMode.$called = "WardrobeMode";
  $M.WardrobeMode = WardrobeMode;
  check = (gdef, art_errors = null) => {
    let rules, wd, out, s, _, iid, key, vals;
    rules = $req("rules");
    wd = $getattr(gdef, "WARDROBE", null);
    if (!$T(wd)) {
      return [];
    }
    out = [];
    for (const $84 of $get(wd, "slots")) {
      const $85 = $u($84);
      s = $85[0];
      _ = $85[1];
      if (!$in(s, rules.SLOTS)) {
        $n.append(out, $fmt1("wardrobe: %r is not in rules.SLOTS", s));
      }
    }
    for (const $86 of wd.get("start", [])) {
      iid = $86;
      if (!$in(iid, ITEMS)) {
        $n.append(out, $fmt1("wardrobe: no item %r", iid));
      }
    }
    for (const $87 of wd.get("looks", [])) {
      const $88 = $u($87);
      key = $88[0];
      _ = $88[1];
      vals = $88[2];
      if (!$T(vals)) {
        $n.append(out, $fmt1("wardrobe: nothing to choose for %r", key));
      }
    }
    return out;
  };
  $M.check = check;
},
words($req, $M) {
  const $shell = $req("shell");
  let DEFAULTS, WORDS, setup, w;
  DEFAULTS = $d(["continue", "Continue the adventure", "new_game", "Begin a new adventure", "quit", "Other games", "credit", "A blobber made with the Blobber engine", "money", "gold", "found_money", "You find %d gold pieces.", "chest_money", "Inside are %d gold pieces.", "magic", "spell", "Magic", "Spells", "Traits", "Traits", "points", "spell points", "Points", "Spell points", "pts", "Spell Pts", "sp", "SP", "cast", "Cast a spell", "cast_short", "Cast", "casts", "casts", "who_casts", "Who casts?", "none_cast", "No one can cast a spell now.", "too_few", "%s has too few spell points.", "fizzle", "The spell fizzles. Something here smothers magic.", "fizzle_fight", "The spell fizzles into nothing.", "help_cast", "cast a spell", "race", "Race", "race_pick", "Choose a race", "class", "Class", "class_pick", "Choose a class", "Armour", "Armour", "slot_weapon", "Weapon", "slot_armor", "Armour", "slot_shield", "Shield", "slot_helm", "Helm", "slot_gloves", "Gloves", "slot_ring", "Ring", "armour_class", "Armour class", "new_hero", "A new adventurer", "name_hero", "What is the name of this new adventurer?", "dies", "The %s dies!", "destroyed", "The %s is destroyed!", "turned", "%d %s crumble to dust!", "turn_fail", "The %s stand firm.", "turn_wrong", "The %s are unaffected.", "breath", "breathes fire!", "burned", "%s is burned for %d.", "shoots", "shoots at", "melee_miss", "%s swings at %s and misses.", "shot_miss", "%s fires at %s and misses.", "no_ammo", "%s is out of %s!", "can_train", "%s can train for a new level at the Guild.", "trainable", "Can train", "roster_ac", "AC", "roster_hits", "Hits", "ok", "OK", "poisoned", "Poisoned", "paralyzed", "Paralyzed", "asleep", "Asleep", "dead", "Dead", "stoned", "Stone", "is_poisoned", "%s is poisoned!", "is_paralyzed", "%s is paralyzed!", "poison_kills", "%s succumbs to poison!", "is_killed", "%s is killed!", "drained", "%s feels a level of life drain away!", "is_cured", "%s is cured.", "rad_hurt", "Radiation burns %s for %d.", "rad_kills", "%s dies of radiation!", "light_out", "Your light flickers and goes out.", "too_bright", "It's bright enough out here.", "guild", "the Guild", "g_train", "Train for new levels", "g_add", "Add a member to the party", "g_remove", "Leave a member at %s", "g_create", "Create a new adventurer", "g_order", "Change the marching order", "g_retire", "Retire an adventurer", "training", "Training", "Guild", "Adventurers' Guild", "shop", "The Armoury", "temple", "The Temple", "inn", "The Inn", "sage", "The Sage's Tower", "heal_wounds", "Heal wounds", "raise", "Raise", "healed", "The priestess lays hands on your wounds.", "rest", "Rest the night", "rested", "You sleep soundly. Hit points and spell points are restored, and the game is saved.", "morning", "Morning comes. You wake rested and whole.", "counsel", "Ask for counsel", "lore", "Ask about the old days"]);
  $M.DEFAULTS = DEFAULTS;
  WORDS = $dict(DEFAULTS);
  $M.WORDS = WORDS;
  setup = (game_words) => {
    $n.clear(WORDS);
    WORDS.update(DEFAULTS);
    WORDS.update(($T(game_words) ? game_words : $d([])));
    return null;
  };
  $M.setup = setup;
  w = (key, ...args) => {
    let s;
    s = WORDS.get(key, key);
    if (!$T(args)) {
      return s;
    }
    try {
      return $shell.fill(s, args);
    } catch ($e) {
      if (!$caught($e, ["TypeError", "ValueError"])) throw $e;
      return s;
    }
    return null;
  };
  $M.w = w;
},
world($req, $M) {
  const $shell = $req("shell");
  let DIRS, DIR_NAMES, DIR_LETTERS, BASE_LEGEND, Level;
  DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  $M.DIRS = DIRS;
  DIR_NAMES = ["north", "east", "south", "west"];
  $M.DIR_NAMES = DIR_NAMES;
  DIR_LETTERS = "NESW";
  $M.DIR_LETTERS = DIR_LETTERS;
  BASE_LEGEND = $d(["#", $d(["solid", true]), ".", $dict(), " ", $dict(), "+", $d(["solid", true, "door", true]), "=", $d(["solid", true, "door", "locked", "key", ""]), "S", $d(["solid", true, "secret", true]), ":", $d(["dark", true])]);
  $M.BASE_LEGEND = BASE_LEGEND;
  Level = $class("Level", null, {
    __init__: $f(function (lid, spec) {
      const self = this;
      self.id = lid;
      self.spec = spec;
      self.name = spec.get("name", lid);
      self.rows = (($1) => {
        const $r = [];
        let r;
        for (const $2 of $1) {
          r = $2;
          $r.push(r);
        }
        return $r;
      })($get(spec, "map"));
      self.h = $b.len($attr(self, "rows"));
      self.w = $b.max((($3) => {
        const $r = [];
        let r;
        for (const $4 of $3) {
          r = $4;
          $r.push($b.len(r));
        }
        return $r;
      })($attr(self, "rows")));
      self.rows = (($5) => {
        const $r = [];
        let r;
        for (const $6 of $5) {
          r = $6;
          $r.push($n.ljust(r, self.w, "#"));
        }
        return $r;
      })($attr(self, "rows"));
      self.theme = $dict(spec.get("theme", $d([])));
      self.legend = $dict(BASE_LEGEND);
      self.legend.update(spec.get("legend", $d([])));
      self.outdoor = spec.get("outdoor", false);
      self.encounters = spec.get("encounters", []);
      self.rate = spec.get("rate", 0.0);
      self.depth = spec.get("depth", 0);
      return null;
    }, ["lid", "spec"]),
    char: function (x, y) {
      const self = this;
      if ((((0 <= x) && $lt(x, self.w)) && ((0 <= y) && $lt(y, $attr(self, "h"))))) {
        return $get($get($attr(self, "rows"), y), x);
      }
      return "#";
    },
    sq: function (x, y) {
      const self = this;
      return self.legend.get(self.char(x, y), $get(BASE_LEGEND, "#"));
    },
    find: function (ch) {
      const self = this;
      let y, r, x;
      { let $7n = 0; for (const $7 of $attr(self, "rows")) {
        y = $7n++;
        r = $7;
        x = $n.find(r, ch);
        if ((x >= 0)) {
          return [x, y];
        }
      } }
      return null;
    },
    wall_texture: function (x, y, sq) {
      const self = this;
      let w, t, variants, h, r, acc, name, per;
      w = sq.get("wall");
      if ((Array.isArray(w))) {
        return $get(w, $mod($add($add($mul(x, 7), $mul(y, 13)), $mod($mul(x, y), 5)), $b.len(w)));
      }
      if ($T(w)) {
        return w;
      }
      t = self.theme;
      variants = t.get("variants", []);
      if ($T(variants)) {
        h = (($bits("^", $mul(x, 73856093), $mul(y, 19349663)) ^ 1540483477) & 65535);
        r = $modn(h, 1000);
        acc = 0;
        for (const $8 of variants) {
          const $9 = $u($8);
          name = $9[0];
          per = $9[1];
          acc = (acc + $b.int($mul(per, 1000)));
          if ((r < acc)) {
            return name;
          }
        }
      }
      return t.get("wall", "plain");
    },
    passable: function (x, y) {
      const self = this;
      let sq;
      sq = self.sq(x, y);
      return (!($T(sq.get("solid"))) || $or(sq.get("door"), () => sq.get("secret")));
    },
  });
  Level.$made.$class = Level;
  Level.$called = "Level";
  $M.Level = Level;
},
};
