// Written by tools/port_blobber.py from the Python Blobber's dustwater_art.py: change that instead.
import { $K, $S, $T, $add, $b, $d, $eq, $f, $get, $iadd, $in, $mod, $modn, $mul, $n, $set, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let math, random, tx, texture, T, fbm, overlay, glow_at, plates, stripes, light_strip, picture, eye, skull, person, standing, Painter, rgb, mix, scale, RAMPS, GLOWS, mats, P, trefoil, corrugated, _t, _shopfront, _i_cow_skull, _i_crate, _i_leaf, _i_bed, _i_gear, _tower, _concrete, _hatch, _olive, _stencil, NINE, _blastdoor, _p, raider;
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
  plates = $req("textures").plates;
  stripes = $req("textures").stripes;
  light_strip = $req("textures").light_strip;
  $M.texture = texture;
  $M.T = T;
  $M.fbm = fbm;
  $M.overlay = overlay;
  $M.glow_at = glow_at;
  $M.plates = plates;
  $M.stripes = stripes;
  $M.light_strip = light_strip;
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
  RAMPS = $d(["scrap", ["#1a1612", "#3a322a", "#5a4e42", "#7e705e", "#a49480"], "toxic", ["#0a2a06", "#1e6a0c", "#3cb018", "#8cf040", "#e0ffb0"], "sand", ["#3a2a18", "#6a5030", "#9a7a4c", "#c4a470", "#e8d0a0"], "olive", ["#14180c", "#2a321a", "#46522c", "#64723e", "#8a9a5a"], "antred", ["#1a0806", "#3a120c", "#601e14", "#8a3020", "#b44a30", "#d87050"], "shell", ["#10140a", "#283018", "#424e28", "#5e6c3a", "#7e8c54"], "robot", ["#2a2c30", "#5a5e66", "#8c929c", "#bcc2ca", "#e8ecf0"], "scorch", ["#1a0e08", "#3e2414", "#6a3e22", "#94603a", "#c08a5c"], "denim", ["#0c1018", "#1c2638", "#2e3c58", "#465a7e", "#6a82a6"]]);
  $M.RAMPS = RAMPS;
  GLOWS = new $S(["toxic"]);
  $M.GLOWS = GLOWS;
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
  trefoil = (p, cx, cy, r, m = "black", back = "gold") => {
    let k, a0, pts, j, a;
    $K(p.circle, p, [cx, cy, r, back], {lum: 0.75});
    for (let $7 = 0, $7e = 3; $7 < $7e; $7 += 1) {
      k = $7;
      a0 = (((-math.pi / 2) + (((k * 2) * math.pi) / 3)) - 0.5);
      pts = [[cx, cy]];
      for (let $8 = 0, $8e = 7; $8 < $8e; $8 += 1) {
        j = $8;
        a = (a0 + (j / 6));
        $n.append(pts, [$add(cx, $mul($mul(r, 0.85), math.cos(a))), $add(cy, $mul($mul(r, 0.85), math.sin(a)))]);
      }
      $K(p.poly, p, [pts, m], {lum: 0.15});
    }
    $K(p.circle, p, [cx, cy, $mul(r, 0.22), back], {lum: 0.75});
    $K(p.circle, p, [cx, cy, $mul(r, 0.14), m], {lum: 0.15});
    return null;
  };
  $M.trefoil = trefoil;
  corrugated = (seed, base, rust = 0.45) => {
    let rng, n, px, y, x, ridge, c, v;
    rng = random.Random(seed);
    n = fbm(rng, [[4, 0.5], [16, 0.5]]);
    px = [];
    for (let $12 = 0, $12e = T; $12 < $12e; $12 += 1) {
      y = $12;
      for (let $13 = 0, $13e = T; $13 < $13e; $13 += 1) {
        x = $13;
        ridge = math.sin(((x / 3.0) * math.pi));
        c = scale(base, (0.8 + (0.25 * ridge)));
        v = $get(n, ($mul(y, T) + x));
        if ((v > (1 - rust))) {
          c = mix(c, "#7a3a14", Math.min(0.85, (((v - 1) + rust) * 3)));
        }
        $n.append(px, c);
      }
    }
    for (const $14 of [2, 61]) {
      y = $14;
      for (let $15 = 0, $15e = T; $15 < $15e; $15 += 1) {
        x = $15;
        $set(px, ($mul(y, T) + x), scale(base, 0.5));
      }
    }
    return px;
  };
  $M.corrugated = corrugated;
  _t = texture("shack_a")(() => {
    let px, p;
    px = corrugated(801, "#8a8a84");
    p = P(1);
    $K(p.rect, p, [18, 14, 26, 18, "wood"], {lum: 0.35});
    $K(p.rect, p, [20, 16, 22, 14, "shadow"], {lum: 0.08});
    p.line(20, 16, 42, 30, "wood", 0.5, 2);
    $K(p.rect, p, [0, 40, 64, 3, "wood"], {lum: 0.55});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("shack_b")(() => {
    let rng, px, y, p, x, plank, base, c;
    rng = random.Random(802);
    px = [];
    for (let $19 = 0, $19e = T; $19 < $19e; $19 += 1) {
      y = $19;
      for (let $20 = 0, $20e = T; $20 < $20e; $20 += 1) {
        x = $20;
        plank = $modn((Math.floor(x / 9) + Math.floor(y / 32)), 3);
        base = $get(["#8a6a44", "#7a5a38", "#9a7a52"], plank);
        c = scale(base, (0.75 + $mul(0.35, rng.random())));
        if (($mod(x, 9) === 0)) {
          c = scale(base, 0.45);
        }
        $n.append(px, c);
      }
    }
    p = P(2);
    $K(p.rect, p, [8, 34, 22, 22, "scrap"], {lum: 0.6, gradx: -0.3});
    for (const $22 of [12, 22]) {
      x = $22;
      $K(p.circle, p, [x, 38, 1.3, "iron"], {lum: 0.8});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("scrapwall")(() => {
    let px, p, rng, _, k, x, y, w, h;
    px = corrugated(803, "#6a645a", 0.6);
    p = P(3);
    rng = random.Random(4);
    for (let $24 = 0, $24e = 6; $24 < $24e; $24 += 1) {
      _ = $24;
      { const $25 = rng.randint(0, 50), $26 = rng.randint(0, 50);
        x = $25;
        y = $26;
      }
      { const $27 = rng.randint(10, 22), $28 = rng.randint(8, 18);
        w = $27;
        h = $28;
      }
      $K(p.rect, p, [x, y, w, h, rng.choice(["scrap", "rust", "denim", "iron"])], {lum: (0.4 + $mul(0.3, rng.random())), gradx: -0.3});
    }
    for (let $30 = 0, $30e = 4; $30 < $30e; $30 += 1) {
      k = $30;
      $K(p.circle, p, [(10 + (k * 15)), 56, 6, "black"], {bias: -0.1});
      $K(p.circle, p, [(10 + (k * 15)), 56, 3, "shadow"], {lum: 0.1});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _shopfront = (seed, base_px, icon, board) => {
    let p, x;
    p = P(seed);
    $K(p.rect, p, [22, 30, 20, 34, "wood"], {lum: 0.45, gradx: -0.3});
    for (let $34 = 22, $34e = 42; $34 < $34e; $34 += 5) {
      x = $34;
      $K(p.rect, p, [x, 30, 1, 34, "shadow"], {lum: 0.2});
    }
    $K(p.circle, p, [38, 48, 1.5, "iron"], {lum: 0.8});
    $K(p.rect, p, [10, 6, 44, 18, board], {lum: 0.55, grad: -0.3});
    $K(p.rect, p, [10, 6, 44, 1, "wood"], {lum: 0.8});
    icon(p, 32, 15);
    return overlay($b.list(base_px), p);
  };
  $M._shopfront = _shopfront;
  _i_cow_skull = (p, x, y) => {
    p.ellipse(x, y, 5, 6, "bone");
    p.limb((x - 4), (y - 4), (x - 12), (y - 8), 1.5, 0.8, "bone");
    p.limb((x + 4), (y - 4), (x + 12), (y - 8), 1.5, 0.8, "bone");
    $K(p.circle, p, [(x - 2), (y - 1), 1.2, "shadow"], {lum: 0.0});
    $K(p.circle, p, [(x + 2), (y - 1), 1.2, "shadow"], {lum: 0.0});
    return null;
  };
  $M._i_cow_skull = _i_cow_skull;
  _i_crate = (p, x, y) => {
    $K(p.rect, p, [(x - 7), (y - 5), 14, 10, "wood"], {lum: 0.6, gradx: -0.3});
    p.line((x - 7), (y - 5), (x + 7), (y + 5), "wood", 0.35, 1);
    p.line((x + 7), (y - 5), (x - 7), (y + 5), "wood", 0.35, 1);
    return null;
  };
  $M._i_crate = _i_crate;
  _i_leaf = (p, x, y) => {
    $K(p.ellipse, p, [x, y, 4, 7, "leaf"], {bias: 0.1, angle: 0.6});
    p.line((x - 3), (y + 4), (x + 3), (y - 4), "leaf", 0.3, 1);
    return null;
  };
  $M._i_leaf = _i_leaf;
  _i_bed = (p, x, y) => {
    $K(p.rect, p, [(x - 8), (y - 1), 16, 4, "white"], {lum: 0.8});
    $K(p.rect, p, [(x - 8), (y + 3), 2, 3, "wood"], {lum: 0.5});
    $K(p.rect, p, [(x + 6), (y + 3), 2, 3, "wood"], {lum: 0.5});
    $K(p.ellipse, p, [(x - 5), (y - 3), 3, 2, "white"], {lum: 0.9});
    return null;
  };
  $M._i_bed = _i_bed;
  _i_gear = (p, x, y) => {
    let k, a;
    for (let $47 = 0, $47e = 8; $47 < $47e; $47 += 1) {
      k = $47;
      a = ((k * math.pi) / 4);
      $K(p.circle, p, [(x + (6 * math.cos(a))), (y + (6 * math.sin(a))), 1.8, "iron"], {lum: 0.7});
    }
    $K(p.circle, p, [x, y, 5.5, "iron"], {lum: 0.6});
    $K(p.circle, p, [x, y, 2, "black"], {lum: 0.2});
    return null;
  };
  $M._i_gear = _i_gear;
  _t = texture("dw_elder")(() => {
    return _shopfront(811, tx.get("shack_b"), _i_cow_skull, "crimson");
  });
  $M._t = _t;
  _t = texture("dw_trader")(() => {
    return _shopfront(812, tx.get("shack_a"), _i_crate, "blue");
  });
  $M._t = _t;
  _t = texture("dw_healer")(() => {
    return _shopfront(813, tx.get("shack_b"), _i_leaf, "white");
  });
  $M._t = _t;
  _t = texture("dw_bunk")(() => {
    return _shopfront(814, tx.get("shack_a"), _i_bed, "leaf");
  });
  $M._t = _t;
  _t = texture("dw_mags")(() => {
    return _shopfront(815, corrugated(816, "#6a7a7a"), _i_gear, "black");
  });
  $M._t = _t;
  _t = texture("dw_purifier")(() => {
    let px, p, x, out;
    px = $K(plates, null, [817, "#6a7078", "#202428"], {cols: [32, 32], rows: [32, 32], rust: "#7a3a14", grime: 0.5});
    p = P(5);
    for (const $51 of [14, 50]) {
      x = $51;
      $K(p.rect, p, [(x - 9), 8, 18, 46, "scrap"], {lum: 0.55, gradx: -0.6});
      $K(p.ellipse, p, [x, 8, 9, 3, "scrap"], {bias: 0.1});
    }
    $K(p.rect, p, [0, 30, 64, 5, "iron"], {lum: 0.5, grad: -0.5});
    $K(p.circle, p, [32, 22, 7, "gold"], {lum: 0.5});
    $K(p.circle, p, [32, 22, 4, "water"], {lum: 0.6});
    $K(p.rect, p, [28, 40, 8, 10, "shadow"], {lum: 0.05});
    $K(p.circle, p, [32, 46, 2, "eyered"], {lum: 0.9});
    out = overlay(px, p);
    glow_at(out, 32, 46, 8, "#ff3020", 0.3);
    return out;
  });
  $M._t = _t;
  _t = texture("dw_gate")(() => {
    let px, y, x;
    px = tx.get("scrapwall");
    px = $b.list(px);
    for (let $59 = 8, $59e = 64; $59 < $59e; $59 += 1) {
      y = $59;
      for (let $60 = 12, $60e = 52; $60 < $60e; $60 += 1) {
        x = $60;
        if ((($modn((x - 12), 6) === 0) || ($modn(((y - 8) + (x - 12)), 6) === 0) || ($modn(((y - 8) - (x - 12)), 6) === 0))) {
          $set(px, $add($mul(y, T), x), rgb("#a0a4a8"));
        } else {
          $set(px, $add($mul(y, T), x), rgb("#3a3226"));
        }
      }
    }
    for (let $61 = 8, $61e = 64; $61 < $61e; $61 += 1) {
      y = $61;
      for (const $62 of [10, 11, 52, 53]) {
        x = $62;
        $set(px, $add($mul(y, T), x), rgb("#5a5a5a"));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("dust")(() => {
    let rng, n, px, _, x, y, a;
    rng = random.Random(820);
    n = fbm(rng, [[8, 0.5], [32, 0.5]]);
    px = (($63) => {
      const $r = [];
      let v;
      for (const $64 of $63) {
        v = $64;
        $r.push(scale("#9a7a54", (0.75 + $mul(0.35, v))));
      }
      return $r;
    })(n);
    for (let $65 = 0, $65e = 9; $65 < $65e; $65 += 1) {
      _ = $65;
      { const $66 = rng.uniform(0, T), $67 = rng.uniform(0, T);
        x = $66;
        y = $67;
      }
      a = rng.uniform(0, math.tau);
      for (let $68 = 0, $68e = rng.randint(8, 20); $68 < $68e; $68 += 1) {
        _ = $68;
        { const $69 = rgb("#4a3820");
          $set(px, ($mul($modn($b.int(y), T), T) + $modn($b.int(x), T)), $69);
        }
        a = $iadd(a, rng.uniform(-0.8, 0.8));
        x = (x + math.cos(a));
        y = (y + math.sin(a));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("rockface")(() => {
    let rng, n, px, y, band, x, c;
    rng = random.Random(830);
    n = fbm(rng, [[4, 0.4], [16, 0.4], [32, 0.2]]);
    px = [];
    for (let $70 = 0, $70e = T; $70 < $70e; $70 += 1) {
      y = $70;
      band = ((math.sin(((y / 5.0) + $mul(3, $get(n, $mul(y, T))))) * 0.5) + 0.5);
      for (let $71 = 0, $71e = T; $71 < $71e; $71 += 1) {
        x = $71;
        c = mix("#7a3e22", "#c07a48", ((band * 0.6) + $mul($get(n, ($mul(y, T) + x)), 0.4)));
        $n.append(px, scale(c, (0.8 + $mul(0.3, $get(n, $modn(((y * 7) + x), $mul(T, T)))))));
      }
    }
    return tx.cracks(px, 831, 4, "#3a1e10");
  });
  $M._t = _t;
  _t = texture("ruinwall")(() => {
    let px, rng, x, p, out, i, c, top, y;
    px = $K(tx.stone_wall, tx, [832, "#8a8a84", "#3a3a36", [16, 16, 16, 16], 20, 32], {noise: 0.45, jitter: 0.1});
    rng = random.Random(833);
    for (let $73 = 0, $73e = T; $73 < $73e; $73 += 1) {
      x = $73;
      top = Math.trunc(((10 + (8 * math.sin((x / 6.0)))) + rng.randint(0, 4)));
      for (let $74 = 0, $74e = top; $74 < $74e; $74 += 1) {
        y = $74;
        $set(px, $add($mul(y, T), x), null);
      }
    }
    p = P(6);
    for (const $75 of [12, 30, 48]) {
      x = $75;
      p.line(x, 4, (x + 3), 22, "rust", 0.5, 1.5);
    }
    out = overlay((($76) => {
      const $r = [];
      let c;
      for (const $77 of $76) {
        c = $77;
        $r.push(($T(c) ? c : [0, 0, 0]));
      }
      return $r;
    })(px), p);
    { let $78n = 0; for (const $78 of px) {
      i = $78n++;
      c = $78;
      if (((c == null) && $eq($get(out, i), [0, 0, 0]))) {
        $set(out, i, rgb("#c8905a"));
      }
    } }
    return tx.moss(out, 834, "#5a6a2a", 0.3, "bottom");
  });
  $M._t = _t;
  _t = texture("city_gate")(() => {
    let px, p, k;
    px = tx.get("ruinwall");
    px = $b.list(px);
    p = P(7);
    $K(p.rect, p, [10, 20, 44, 44, "shadow"], {lum: 0.06});
    $K(p.rect, p, [8, 16, 48, 6, "scrap"], {lum: 0.6});
    $K(p.rect, p, [14, 4, 36, 12, "leaf"], {lum: 0.5, grad: -0.3});
    for (let $82 = 0, $82e = 5; $82 < $82e; $82 += 1) {
      k = $82;
      $K(p.rect, p, [(18 + (k * 6)), 8, 4, 4, "white"], {lum: 0.85});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("bunker_hatch")(() => {
    let px, p, y, out;
    px = $K(tx.stone_wall, tx, [835, "#7a7a70", "#2a2a26", [32, 32], 30, 40], {noise: 0.4, round_: 1});
    p = P(8);
    $K(p.rect, p, [12, 18, 40, 46, "olive"], {lum: 0.45, gradx: -0.4});
    $K(p.rect, p, [31, 18, 2, 46, "shadow"], {lum: 0.0});
    for (const $87 of [26, 54]) {
      y = $87;
      $K(p.rect, p, [12, y, 40, 3, "iron"], {lum: 0.6});
    }
    trefoil(p, 32, 9, 7);
    $K(p.rect, p, [42, 36, 6, 8, "iron"], {lum: 0.4});
    $K(p.circle, p, [45, 38, 1.5, "eyered"], {lum: 0.9});
    out = overlay(px, p);
    return stripes(out, 60, 64);
  });
  $M._t = _t;
  _t = texture("sand")(() => {
    let rng, n, px, y, x, ripple;
    rng = random.Random(840);
    n = fbm(rng, [[4, 0.5], [8, 0.3], [32, 0.2]]);
    px = [];
    for (let $91 = 0, $91e = T; $91 < $91e; $91 += 1) {
      y = $91;
      for (let $92 = 0, $92e = T; $92 < $92e; $92 += 1) {
        x = $92;
        ripple = math.sin((((x + (y * 0.4)) + $mul(6, $get(n, ($mul(y, T) + x)))) / 3.0));
        $n.append(px, scale("#c49a62", ((0.82 + (0.12 * ripple)) + $mul(0.15, $get(n, ($mul(y, T) + x))))));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("road")(() => {
    let rng, n, px, y, _, x;
    rng = random.Random(841);
    n = fbm(rng, [[8, 0.5], [32, 0.5]]);
    px = (($93) => {
      const $r = [];
      let v;
      for (const $94 of $93) {
        v = $94;
        $r.push(scale("#4a4844", (0.7 + $mul(0.4, v))));
      }
      return $r;
    })(n);
    for (let $95 = 0, $95e = T; $95 < $95e; $95 += 1) {
      y = $95;
      if (($modn(Math.floor(y / 8), 2) === 0)) {
        for (const $96 of [31, 32]) {
          x = $96;
          $set(px, $add($mul(y, T), x), rgb("#c8b450"));
        }
      }
    }
    tx.cracks(px, 842, 5, "#1a1816");
    for (let $97 = 0, $97e = 30; $97 < $97e; $97 += 1) {
      _ = $97;
      { const $98 = rng.randrange(T), $99 = rng.randrange(T);
        x = $98;
        y = $99;
      }
      $set(px, $add($mul(y, T), x), rgb("#9a7a54"));
    }
    return px;
  });
  $M._t = _t;
  _t = texture("rad_ground")(() => {
    let px, rng, i, _, x, y;
    px = $b.list(tx.get("sand"));
    rng = random.Random(843);
    for (let $100 = 0, $100e = $mul(T, T); $100 < $100e; $100 += 1) {
      i = $100;
      $set(px, i, mix($get(px, i), "#6a8a20", 0.45));
    }
    for (let $101 = 0, $101e = 60; $101 < $101e; $101 += 1) {
      _ = $101;
      { const $102 = rng.randrange(T), $103 = rng.randrange(T);
        x = $102;
        y = $103;
      }
      $set(px, $add($mul(y, T), x), rgb("#b0ff60"));
    }
    return px;
  });
  $M._t = _t;
  _tower = (seed, base, lit_chance = 0.0) => {
    let rng, px, p, wy, wx, broken;
    rng = random.Random(seed);
    px = $K(tx.stone_wall, tx, [seed, base, "#2a2a28", [16, 16, 16, 16], 32, 32], {noise: 0.35, jitter: 0.06, round_: 0});
    p = P(seed);
    for (const $105 of [6, 38]) {
      wy = $105;
      for (const $106 of [6, 38]) {
        wx = $106;
        broken = (rng.random() < 0.6);
        $K(p.rect, p, [wx, wy, 20, 18, "shadow"], {lum: 0.08});
        if (!$T(broken)) {
          $K(p.rect, p, [(wx + 1), (wy + 1), 18, 16, "glass"], {lum: 0.45});
          p.line((wx + 2), (wy + 15), (wx + 16), (wy + 3), "glass", 0.8, 1);
        } else {
          $K(p.poly, p, [[[(wx + 1), (wy + 1)], [(wx + 9), (wy + 1)], [(wx + 1), (wy + 9)]], "glass"], {lum: 0.5});
        }
      }
    }
    return tx.cracks(overlay(px, p), (seed + 1), 4, "#1a1a18");
  };
  $M._tower = _tower;
  _t = texture("tower_a")(() => {
    return _tower(850, "#8a8478");
  });
  $M._t = _t;
  _t = texture("tower_b")(() => {
    let px, p, wx;
    px = $K(tx.brick_wall, tx, [851, "#7a4434", "#2a1e1a"], {bw: 12, bh: 6});
    p = P(852);
    for (const $111 of [8, 36]) {
      wx = $111;
      $K(p.rect, p, [wx, 10, 20, 22, "shadow"], {lum: 0.08});
      $K(p.rect, p, [wx, 40, 20, 18, "shadow"], {lum: 0.08});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("rubble")(() => {
    let rng, px, p, _, sky, base, x, y, r;
    rng = random.Random(853);
    px = $mul([null], $mul(T, T));
    p = P(854);
    for (let $114 = 0, $114e = 40; $114 < $114e; $114 += 1) {
      _ = $114;
      { const $115 = rng.uniform(0, 64), $116 = rng.uniform(16, 64);
        x = $115;
        y = $116;
      }
      r = rng.uniform(4, 11);
      $K(p.ellipse, p, [x, y, r, $mul(r, 0.7), rng.choice(["stone", "scrap", "stone"])], {tex: 0.2, angle: rng.uniform(0, 3)});
    }
    for (let $118 = 0, $118e = 4; $118 < $118e; $118 += 1) {
      _ = $118;
      x = rng.uniform(4, 60);
      p.line(x, 64, $add(x, rng.uniform(-10, 10)), rng.uniform(10, 30), "rust", 0.5, 1.5);
    }
    sky = (() => {
      const $r = [];
      let y;
      for (let $120 = 0, $120e = T; $120 < $120e; $120 += 1) {
        y = $120;
        $r.push(mix("#b07a50", "#d8a070", (y / T)));
      }
      return $r;
    })();
    base = (() => {
      const $r = [];
      let i;
      for (let $122 = 0, $122e = $mul(T, T); $122 < $122e; $122 += 1) {
        i = $122;
        $r.push($get(sky, Math.floor(i / T)));
      }
      return $r;
    })();
    return overlay(base, p);
  });
  $M._t = _t;
  _t = texture("shopfront")(() => {
    let px, p, k;
    px = _tower(855, "#7a8070");
    p = P(856);
    $K(p.rect, p, [4, 30, 56, 34, "shadow"], {lum: 0.06});
    $K(p.rect, p, [4, 22, 56, 8, "crimson"], {lum: 0.45});
    for (let $125 = 0, $125e = 6; $125 < $125e; $125 += 1) {
      k = $125;
      $K(p.rect, p, [(8 + (k * 8)), 24, 5, 4, "white"], {lum: 0.6});
    }
    $K(p.rect, p, [26, 36, 12, 28, "scrap"], {lum: 0.4});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("waterworks_gate")(() => {
    let px, p, k, a;
    px = $K(tx.stone_wall, tx, [857, "#7a7a72", "#2a2a28", [16, 16, 16, 16], 24, 32], {noise: 0.4});
    p = P(858);
    $K(p.rect, p, [10, 4, 44, 12, "blue"], {lum: 0.45, grad: -0.3});
    for (let $130 = 0, $130e = 6; $130 < $130e; $130 += 1) {
      k = $130;
      $K(p.rect, p, [(14 + (k * 6)), 8, 4, 4, "white"], {lum: 0.8});
    }
    $K(p.rect, p, [14, 22, 36, 42, "iron"], {lum: 0.4, gradx: -0.4});
    $K(p.circle, p, [32, 42, 10, "iron"], {lum: 0.6});
    for (let $134 = 0, $134e = 6; $134 < $134e; $134 += 1) {
      k = $134;
      a = ((k * math.pi) / 3);
      p.line(32, 42, (32 + (9 * math.cos(a))), (42 + (9 * math.sin(a))), "iron", 0.75, 1.5);
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("asphalt")(() => {
    let px, rng, _, x, y, r, yy, xx;
    px = $b.list(tx.get("road"));
    rng = random.Random(859);
    for (let $135 = 0, $135e = 12; $135 < $135e; $135 += 1) {
      _ = $135;
      { const $136 = rng.randint(0, 63), $137 = rng.randint(0, 63), $138 = rng.randint(1, 3);
        x = $136;
        y = $137;
        r = $138;
      }
      for (let $139 = $sub(y, r), $139e = ($add(y, r) + 1); $139 < $139e; $139 += 1) {
        yy = $139;
        for (let $140 = $sub(x, r), $140e = ($add(x, r) + 1); $140 < $140e; $140 += 1) {
          xx = $140;
          $set(px, ($mul($modn(yy, T), T) + $modn(xx, T)), scale("#7a7a76", (0.8 + $mul(0.3, rng.random()))));
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _concrete = (seed) => {
    return $K(tx.stone_wall, tx, [seed, "#7a7c78", "#3a3c3a", [16, 16, 16, 16], 32, 32], {noise: 0.4, jitter: 0.05, round_: 0});
  };
  $M._concrete = _concrete;
  _t = texture("ww_wall")(() => {
    let px, rng, x, y, i;
    px = _concrete(860);
    rng = random.Random(861);
    for (let $142 = 0, $142e = T; $142 < $142e; $142 += 1) {
      x = $142;
      if ((rng.random() < 0.3)) {
        for (let $143 = 0, $143e = rng.randint(10, 50); $143 < $143e; $143 += 1) {
          y = $143;
          i = ($mul(y, T) + x);
          $set(px, i, mix($get(px, i), "#2a3a2a", (0.4 * (1 - (y / 60)))));
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("ww_pipes")(() => {
    let px, p, y, r, x;
    px = _concrete(862);
    p = P(9);
    for (const $144 of [[18, 7], [44, 5]]) {
      const $145 = $u($144);
      y = $145[0];
      r = $145[1];
      $K(p.rect, p, [0, $sub(y, r), 64, $mul(2, r), "iron"], {lum: 0.5, grad: -0.7});
      for (const $147 of [12, 44]) {
        x = $147;
        $K(p.rect, p, [x, ($sub(y, r) - 1), 4, ($mul(2, r) + 2), "rust"], {lum: 0.5, gradx: -0.5});
      }
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("ww_valve")(() => {
    let px, p, k, a;
    px = _concrete(863);
    p = P(10);
    $K(p.rect, p, [28, 0, 8, 64, "iron"], {lum: 0.45, gradx: -0.6});
    $K(p.circle, p, [32, 32, 14, "crimson"], {lum: 0.5});
    $K(p.circle, p, [32, 32, 11, "shadow"], {lum: 0.1});
    for (let $152 = 0, $152e = 4; $152 < $152e; $152 += 1) {
      k = $152;
      a = (((k * math.pi) / 2) + 0.4);
      p.line(32, 32, (32 + (12 * math.cos(a))), (32 + (12 * math.sin(a))), "crimson", 0.6, 2);
    }
    $K(p.circle, p, [32, 32, 3, "crimson"], {lum: 0.7});
    return overlay(px, p);
  });
  $M._t = _t;
  _hatch = $f((seed, px, locked = false) => {
    let p, y, x;
    p = P(seed);
    $K(p.rect, p, [12, 8, 40, 56, "iron"], {lum: 0.45, gradx: -0.4});
    $K(p.rect, p, [14, 10, 36, 52, "iron"], {lum: 0.55, gradx: -0.4});
    for (const $156 of [14, 56]) {
      y = $156;
      for (const $157 of [16, 46]) {
        x = $157;
        $K(p.circle, p, [x, y, 1.5, "iron"], {lum: 0.85});
      }
    }
    $K(p.rect, p, [40, 30, 6, 10, "iron"], {lum: 0.75});
    if ($T(locked)) {
      $K(p.rect, p, [20, 28, 24, 6, "iron"], {lum: 0.8, grad: 0.4});
      $K(p.circle, p, [32, 31, 3, "eyered"], {lum: 0.9});
    }
    return overlay(px, p);
  }, ["seed", "px", "locked"]);
  $M._hatch = _hatch;
  _t = texture("ww_door")(() => {
    return _hatch(864, _concrete(865));
  });
  $M._t = _t;
  _t = texture("ww_locked")(() => {
    return $K(_hatch, null, [866, _concrete(867)], {locked: true});
  });
  $M._t = _t;
  _t = texture("ww_floor")(() => {
    let px, rng, n, i;
    px = _concrete(868);
    rng = random.Random(869);
    n = fbm(rng, [[8, 1.0]]);
    for (let $162 = 0, $162e = $mul(T, T); $162 < $162e; $162 += 1) {
      i = $162;
      if (($get(n, i) > 0.62)) {
        $set(px, i, mix($get(px, i), "#2a3a44", 0.6));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("ww_water")(() => {
    let rng, px, y, x, wave, c;
    rng = random.Random(870);
    px = [];
    for (let $163 = 0, $163e = T; $163 < $163e; $163 += 1) {
      y = $163;
      for (let $164 = 0, $164e = T; $164 < $164e; $164 += 1) {
        x = $164;
        wave = math.sin(((x + (2 * math.sin((y / 5.0)))) / 4.0));
        c = scale("#1e3a3a", ((0.8 + (0.25 * wave)) + $mul(0.1, rng.random())));
        if (($in($modn(x, 16), [0, 1]) || $in($modn(y, 16), [0, 1]))) {
          c = scale("#5a5a56", 0.9);
        }
        $n.append(px, c);
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("ww_ceil")(() => {
    return (($165) => {
      const $r = [];
      let c;
      for (const $166 of $165) {
        c = $166;
        $r.push(scale(c, 0.65));
      }
      return $r;
    })(_concrete(871));
  });
  $M._t = _t;
  _olive = (seed) => {
    let px;
    px = $K(plates, null, [seed, "#5a6448", "#1a2014"], {cols: [32, 32], rows: [40, 24], grime: 0.3});
    return px;
  };
  $M._olive = _olive;
  _stencil = (px, text_rows, x0, y0, colour = "#d8d0b0") => {
    let j, row, i, ch, yy, xx;
    { let $167n = 0; for (const $167 of text_rows) {
      j = $167n++;
      row = $167;
      { let $168n = 0; for (const $168 of row) {
        i = $168n++;
        ch = $168;
        if ((ch === "#")) {
          for (let $169 = 0, $169e = 2; $169 < $169e; $169 += 1) {
            yy = $169;
            for (let $170 = 0, $170e = 2; $170 < $170e; $170 += 1) {
              xx = $170;
              $set(px, (($add($mul(((y0 + (j * 2)) + yy), T), x0) + (i * 2)) + xx), rgb(colour));
            }
          }
        }
      } }
    } }
    return px;
  };
  $M._stencil = _stencil;
  NINE = ["###", "#.#", "###", "..#", "###"];
  $M.NINE = NINE;
  _t = texture("bk_wall")(() => {
    let px;
    px = _olive(880);
    light_strip(px, 44, "#c0e0ff", 8, 56);
    return px;
  });
  $M._t = _t;
  _t = texture("bk_nine")(() => {
    let px;
    px = _olive(881);
    _stencil(px, NINE, 26, 12);
    stripes(px, 48, 54);
    return px;
  });
  $M._t = _t;
  _t = texture("bk_terminal")(() => {
    let px, p, k, out;
    px = _olive(882);
    p = P(11);
    $K(p.rect, p, [6, 8, 52, 40, "iron"], {lum: 0.35});
    $K(p.rect, p, [10, 12, 26, 18, "shadow"], {lum: 0.05});
    for (let $173 = 0, $173e = 4; $173 < $173e; $173 += 1) {
      k = $173;
      $K(p.rect, p, [12, (14 + (k * 4)), (10 + $modn((k * 7), 14)), 1.5, "toxic"], {lum: 0.75});
    }
    for (let $175 = 0, $175e = 3; $175 < $175e; $175 += 1) {
      k = $175;
      $K(p.circle, p, [(46 + ($modn(k, 2) * 6)), (16 + (k * 6)), 3, "shadow"], {lum: 0.1});
      $K(p.circle, p, [(46 + ($modn(k, 2) * 6)), (16 + (k * 6)), 2, "iron"], {lum: 0.6});
    }
    for (let $178 = 0, $178e = 6; $178 < $178e; $178 += 1) {
      k = $178;
      $K(p.circle, p, [(14 + (k * 7)), 40, 1.5, $get(["eyered", "eyegold", "eyegreen"], $modn(k, 3))], {lum: 0.9});
    }
    out = overlay(px, p);
    glow_at(out, 23, 21, 16, "#60ff60", 0.15);
    return out;
  });
  $M._t = _t;
  _t = texture("bk_hazard")(() => {
    let px, p, out;
    px = _olive(883);
    p = P(12);
    trefoil(p, 32, 24, 14);
    out = overlay(px, p);
    return stripes(out, 50, 58);
  });
  $M._t = _t;
  _blastdoor = $f((seed, locked = false) => {
    let px, p, k, y;
    px = _olive(seed);
    p = P(seed);
    $K(p.rect, p, [8, 6, 48, 58, "shadow"], {lum: 0.1});
    $K(p.rect, p, [10, 8, 21, 56, "olive"], {lum: 0.55, gradx: -0.4});
    $K(p.rect, p, [33, 8, 21, 56, "olive"], {lum: 0.5, gradx: -0.4});
    for (let $183 = 0, $183e = 4; $183 < $183e; $183 += 1) {
      k = $183;
      y = (22 + (k * 10));
      $K(p.poly, p, [[[10, y], [31, (y - 6)], [31, (y - 3)], [10, (y + 3)]], "gold"], {lum: 0.6});
      $K(p.poly, p, [[[33, (y - 6)], [54, y], [54, (y + 3)], [33, (y - 3)]], "gold"], {lum: 0.6});
    }
    $K(p.circle, p, [32, 4, 2.5, ($T(locked) ? "eyered" : "eyegreen")], {lum: 0.9});
    if ($T(locked)) {
      $K(p.rect, p, [44, 30, 8, 12, "iron"], {lum: 0.5});
      $K(p.rect, p, [46, 32, 4, 3, "eyered"], {lum: 0.85});
    }
    return overlay(px, p);
  }, ["seed", "locked"]);
  $M._blastdoor = _blastdoor;
  _t = texture("bk_door")(() => {
    return _blastdoor(884);
  });
  $M._t = _t;
  _t = texture("bk_locked")(() => {
    return $K(_blastdoor, null, [885], {locked: true});
  });
  $M._t = _t;
  _t = texture("bk_floor")(() => {
    let px;
    px = $K(plates, null, [886, "#5a5c58", "#2a2c2a"], {cols: [32, 32], rows: [32, 32], rivets: false, grime: 0.25});
    return px;
  });
  $M._t = _t;
  _t = texture("bk_ceil")(() => {
    let px, y, x;
    px = $K(plates, null, [887, "#3a3e36", "#141612"], {cols: [64], rows: [32, 32], rivets: false});
    for (let $189 = 28, $189e = 36; $189 < $189e; $189 += 1) {
      y = $189;
      for (let $190 = 12, $190e = 52; $190 < $190e; $190 += 1) {
        x = $190;
        $set(px, ($mul(y, T) + x), (((29 <= y) && (y < 35)) ? rgb("#e8f4ff") : rgb("#6a6a6a")));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("bk_lift")(() => {
    let px, y, x, edge;
    px = $b.list(tx.get("bk_floor"));
    for (let $191 = 8, $191e = 56; $191 < $191e; $191 += 1) {
      y = $191;
      for (let $192 = 8, $192e = 56; $192 < $192e; $192 += 1) {
        x = $192;
        edge = Math.min((x - 8), (55 - x), (y - 8), (55 - y));
        $set(px, ($mul(y, T) + x), ((edge < 4) ? ($modn(Math.floor((x + y) / 4), 2) ? rgb("#d8b020") : rgb("#141414")) : scale("#4a4e46", (0.8 + (0.1 * $modn((Math.floor(x / 6) + Math.floor(y / 6)), 2))))));
      }
    }
    return px;
  });
  $M._t = _t;
  _p = $K(picture, null, ["deadtree", 96, 150], {height: 1.2})((p) => {
    let x0, y0, x1, y1;
    mats(p);
    $K(p.limb, p, [48, 150, 46, 60, 7, 4, "wood"], {tex: 0.2});
    for (const $194 of [[46, 90, 20, 50], [46, 80, 76, 40], [47, 66, 30, 22], [47, 62, 66, 14], [20, 50, 8, 40], [76, 40, 88, 30]]) {
      const $195 = $u($194);
      x0 = $195[0];
      y0 = $195[1];
      x1 = $195[2];
      y1 = $195[3];
      $K(p.limb, p, [x0, y0, x1, y1, 3, 1, "wood"], {bias: -0.1});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["carwreck", 128, 72], {height: 0.42})((p) => {
    let x;
    mats(p);
    $K(p.poly, p, [[[6, 40], [24, 22], [90, 20], [116, 38], [122, 58], [6, 58]], "rust"], {lum: 0.5, gradx: -0.3, tex: 0.15});
    $K(p.poly, p, [[[30, 26], [86, 24], [100, 38], [26, 38]], "shadow"], {lum: 0.1});
    p.line(48, 25, 52, 38, "rust", 0.4, 2);
    for (const $199 of [30, 98]) {
      x = $199;
      $K(p.circle, p, [x, 60, 11, "black"], {bias: -0.1});
      $K(p.circle, p, [x, 60, 5, "scrap"], {lum: 0.4});
    }
    $K(p.rect, p, [110, 44, 10, 5, "eyegold"], {lum: 0.4});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["signpost", 64, 120], {height: 0.7})((p) => {
    let y;
    mats(p);
    $K(p.rect, p, [29, 30, 6, 90, "wood"], {lum: 0.5, gradx: -0.4});
    $K(p.poly, p, [[[4, 16], [52, 16], [60, 24], [52, 32], [4, 32]], "wood"], {lum: 0.6, grad: -0.3});
    $K(p.poly, p, [[[60, 40], [12, 40], [4, 48], [12, 56], [60, 56]], "wood"], {lum: 0.55, grad: -0.3});
    for (const $206 of [24, 48]) {
      y = $206;
      p.line(14, y, 46, y, "black", 0.2, 1);
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["barrels", 96, 80], {height: 0.4})((p) => {
    let x, y, yy;
    mats(p);
    for (const $207 of [[24, 46], [60, 50], [42, 30]]) {
      const $208 = $u($207);
      x = $208[0];
      y = $208[1];
      $K(p.ellipse, p, [x, (y + 26), 15, 5, "shadow"], {lum: 0.1});
      $K(p.rect, p, [(x - 14), y, 28, 26, "gold"], {lum: 0.5, gradx: -0.6, tex: 0.1});
      $K(p.ellipse, p, [x, y, 14, 5, "toxic"], {lum: 0.7});
      for (const $212 of [(y + 8), (y + 18)]) {
        yy = $212;
        $K(p.rect, p, [(x - 14), yy, 28, 2, "rust"], {lum: 0.4});
      }
      trefoil(p, x, (y + 13), 4, "black", "gold");
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["campfire", 64, 60], {height: 0.3})((p) => {
    let k, a;
    mats(p);
    for (let $214 = 0, $214e = 5; $214 < $214e; $214 += 1) {
      k = $214;
      a = (((k * math.pi) / 5) + 0.2);
      p.line((32 - (18 * math.cos(a))), 54, (32 + (18 * math.cos(a))), 50, "wood", 0.45, 3);
    }
    $K(p.ellipse, p, [32, 36, 12, 18, "flame"], {lum: 0.6});
    $K(p.ellipse, p, [32, 40, 7, 11, "flame"], {lum: 0.85});
    p.glow.add("flame");
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["tent", 112, 80], {height: 0.5})((p) => {
    mats(p);
    $K(p.poly, p, [[[56, 6], [108, 78], [4, 78]], "scorch"], {lum: 0.55, gradx: -0.4, tex: 0.1});
    $K(p.poly, p, [[[56, 30], [70, 78], [42, 78]], "shadow"], {lum: 0.05});
    p.line(56, 0, 56, 10, "wood", 0.5, 2);
    skull(p, 56, 20, 5);
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["pylon", 80, 170], {height: 1.5})((p) => {
    let s, y, w;
    mats(p);
    for (const $219 of [-1, 1]) {
      s = $219;
      p.line((40 + $mul(s, 30)), 170, (40 + $mul(s, 6)), 20, "iron", 0.5, 3);
    }
    for (let $220 = 40, $220e = 170; $220 < $220e; $220 += 26) {
      y = $220;
      w = (6 + (((y - 20) * 24) / 150));
      p.line((40 - w), y, (40 + w), (y + 13), "iron", 0.45, 1.5);
      p.line((40 + w), y, (40 - w), (y + 13), "iron", 0.45, 1.5);
    }
    p.line(10, 32, 70, 32, "iron", 0.55, 3);
    p.line(14, 52, 66, 52, "iron", 0.5, 2.5);
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["purifier_sprite", 96, 120], {height: 0.8})((p) => {
    let x;
    mats(p);
    for (const $221 of [24, 72]) {
      x = $221;
      $K(p.rect, p, [(x - 16), 20, 32, 90, "scrap"], {lum: 0.55, gradx: -0.6});
      $K(p.ellipse, p, [x, 20, 16, 5, "scrap"], {bias: 0.1});
    }
    $K(p.rect, p, [0, 60, 96, 8, "iron"], {lum: 0.5, grad: -0.5});
    $K(p.circle, p, [48, 50, 10, "water"], {lum: 0.55});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["robo", 64, 80], {height: 0.45})((p) => {
    let s, x;
    mats(p);
    $K(p.ellipse, p, [32, 72, 20, 6, "shadow"], {lum: 0.1});
    $K(p.rect, p, [14, 30, 36, 34, "robot"], {lum: 0.6, gradx: -0.4});
    $K(p.ellipse, p, [32, 24, 16, 12, "robot"], {bias: 0.05});
    $K(p.rect, p, [20, 20, 24, 6, "shadow"], {lum: 0.05});
    eye(p, 26, 23, 2.2, "eyecyan");
    eye(p, 38, 23, 2.2, "eyecyan");
    for (const $230 of [-1, 1]) {
      s = $230;
      p.limb((32 + $mul(s, 18)), 36, (32 + $mul(s, 26)), 52, 3, 2.5, "iron");
    }
    for (const $231 of [20, 44]) {
      x = $231;
      $K(p.circle, p, [x, 66, 6, "black"], {bias: -0.1});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("glowhound", 170, 140)((p) => {
    let x, s, k;
    mats(p);
    p.chain([[132, 70], [150, 54], [160, 40]], 5, 2, "scorch");
    for (const $233 of [[60, 1], [118, 1]]) {
      const $234 = $u($233);
      x = $234[0];
      s = $234[1];
      $K(p.limb, p, [x, 92, (x - 4), 132, 7, 5, "scorch"], {tex: 0.15});
      p.ellipse((x - 4), 134, 8, 4, "scorch");
    }
    $K(p.ellipse, p, [92, 78, 46, 24, "scorch"], {tex: 0.25});
    for (let $237 = 0, $237e = 5; $237 < $237e; $237 += 1) {
      k = $237;
      $K(p.circle, p, [(70 + (k * 14)), (66 + ($modn(k, 2) * 8)), 4, "toxic"], {lum: 0.6});
    }
    $K(p.ellipse, p, [42, 62, 22, 18, "scorch"], {tex: 0.2, angle: -0.3});
    $K(p.ellipse, p, [22, 72, 16, 10, "scorch"], {angle: 0.3});
    $K(p.poly, p, [[[36, 46], [44, 26], [52, 48]], "scorch"], {lum: 0.5});
    $K(p.poly, p, [[[52, 44], [62, 26], [64, 48]], "scorch"], {lum: 0.45});
    eye(p, 34, 58, 3.5, "toxic");
    eye(p, 48, 56, 3, "toxic");
    $K(p.ellipse, p, [16, 78, 10, 4, "mouth"], {lum: 0.35});
    for (let $244 = 0, $244e = 4; $244 < $244e; $244 += 1) {
      k = $244;
      $K(p.poly, p, [[[(10 + (k * 4)), 76], [(12 + (k * 4)), 76], [(11 + (k * 4)), 81]], "teeth"], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  raider = $f((p, cx = 80, boss = false) => {
    let s, k;
    for (const $246 of [-1, 1]) {
      s = $246;
      $K(p.limb, p, [$add(cx, $mul(s, 10)), 108, $add(cx, $mul(s, 13)), 134, 8, 7, "denim"], {tex: 0.1});
      p.limb($add(cx, $mul(s, 13)), 134, $add(cx, $mul(s, 13)), 150, 7, 7, "leather");
      p.ellipse($add(cx, $mul(s, 14)), 153, 10, 4, "leather");
    }
    $K(p.poly, p, [[[(cx - 24), 52], [(cx + 24), 52], [(cx + 22), 110], [(cx - 22), 110]], "leather"], {lum: 0.5, gradx: -0.3, tex: 0.1});
    $K(p.rect, p, [(cx - 22), 70, 44, 14, "scrap"], {lum: 0.55, gradx: -0.3});
    for (let $250 = 0, $250e = 3; $250 < $250e; $250 += 1) {
      k = $250;
      $K(p.circle, p, [((cx - 14) + (k * 14)), 77, 2, "iron"], {lum: 0.8});
    }
    for (const $252 of [-1, 1]) {
      s = $252;
      $K(p.ellipse, p, [$add(cx, $mul(s, 26)), 56, 13, 9, (!$T(boss) ? "scrap" : "rust")], {tex: 0.1});
      if ($T(boss)) {
        for (let $254 = 0, $254e = 3; $254 < $254e; $254 += 1) {
          k = $254;
          $K(p.poly, p, [[[$add(cx, $mul(s, (18 + (k * 7)))), 50], [$add(cx, $mul(s, (21 + (k * 7)))), 36], [$add(cx, $mul(s, (24 + (k * 7)))), 50]], "iron"], {lum: 0.7});
        }
      }
    }
    p.chain([[(cx - 26), 60], [(cx - 34), 84], [(cx - 24), 98]], 7, 6, "skin");
    p.chain([[(cx + 26), 60], [(cx + 30), 84], [(cx + 18), 96]], 7, 6, "skin");
    p.limb(cx, 44, cx, 54, 6, 6, "skin");
    $K(p.ellipse, p, [cx, 34, 14, 16, "skin"], {tex: 0.08});
    $K(p.rect, p, [(cx - 12), 30, 24, 7, "black"], {lum: 0.3});
    $K(p.circle, p, [(cx - 5), 33, 3, "eyered"], {lum: 0.6});
    $K(p.circle, p, [(cx + 5), 33, 3, "eyered"], {lum: 0.6});
    for (let $260 = 0, $260e = 5; $260 < $260e; $260 += 1) {
      k = $260;
      $K(p.poly, p, [[[(cx - 3), (22 - (k * 0))], [(cx + 3), 22], [cx, (8 + (k * 2))]], "redhair"], {lum: 0.6});
    }
    p.line((cx - 6), 43, (cx + 6), 43, "mouth", 0.3, 1.5);
    return null;
  }, ["p", "cx", "boss"]);
  $M.raider = raider;
  _p = picture("raider")((p) => {
    mats(p);
    raider(p);
    $K(p.rect, p, [40, 92, 70, 7, "scrap"], {lum: 0.5, gradx: 0.4});
    $K(p.rect, p, [104, 90, 22, 4, "iron"], {lum: 0.7});
    $K(p.rect, p, [52, 99, 8, 10, "wood"], {lum: 0.45});
    return null;
  });
  $M._p = _p;
  _p = picture("raiderboss", 180, 170)((p) => {
    let k, a;
    mats(p);
    $K(raider, null, [p, 90], {boss: true});
    p.chain([[116, 96], [138, 120], [150, 110], [156, 130]], 3, 2, "iron");
    $K(p.circle, p, [160, 140, 9, "iron"], {bias: 0.1});
    for (let $266 = 0, $266e = 6; $266 < $266e; $266 += 1) {
      k = $266;
      a = ((k * math.pi) / 3);
      $K(p.poly, p, [[[(160 + (8 * math.cos(a))), (140 + (8 * math.sin(a)))], [(160 + (14 * math.cos((a + 0.2)))), (140 + (14 * math.sin((a + 0.2))))], [(160 + (8 * math.cos((a + 0.4)))), (140 + (8 * math.sin((a + 0.4))))]], "iron"], {lum: 0.7});
    }
    $K(p.ellipse, p, [90, 18, 18, 8, "gold"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = picture("scorched")((p) => {
    let s, k;
    mats(p);
    for (const $269 of [-1, 1]) {
      s = $269;
      $K(p.limb, p, [(80 + $mul(s, 10)), 108, (80 + $mul(s, 14)), 132, 8, 6, "scorch"], {tex: 0.2});
      $K(p.limb, p, [(80 + $mul(s, 14)), 132, (80 + $mul(s, 12)), 152, 6, 5, "scorch"], {tex: 0.2});
    }
    $K(p.poly, p, [[[56, 52], [104, 52], [108, 112], [52, 112]], "cloth"], {lum: 0.4, gradx: -0.3, tex: 0.2});
    $K(p.ellipse, p, [80, 82, 18, 22, "scorch"], {tex: 0.3});
    for (let $274 = 0, $274e = 6; $274 < $274e; $274 += 1) {
      k = $274;
      $K(p.circle, p, [(66 + $modn((k * 11), 30)), (70 + $modn((k * 7), 30)), 2.5, "toxic"], {lum: 0.7});
    }
    $K(p.chain, p, [[[56, 56], [40, 80], [30, 92]], 7, 5, "scorch"], {tex: 0.2});
    $K(p.chain, p, [[[104, 56], [120, 80], [130, 92]], 7, 5, "scorch"], {tex: 0.2});
    p.limb(80, 44, 80, 54, 6, 6, "scorch");
    $K(p.ellipse, p, [80, 32, 15, 17, "scorch"], {tex: 0.3});
    eye(p, 73, 30, 3, "toxic");
    eye(p, 87, 31, 3, "toxic");
    $K(p.ellipse, p, [80, 42, 6, 4, "mouth"], {lum: 0.3});
    p.speckle("scorch", 0.2, 0.25);
    return null;
  });
  $M._p = _p;
  _p = picture("giantant", 170, 120)((p) => {
    let s, i, bx;
    mats(p);
    for (const $280 of [-1, 1]) {
      s = $280;
      for (let $281 = 0, $281e = 3; $281 < $281e; $281 += 1) {
        i = $281;
        bx = (85 + ((i - 1) * 22));
        p.limb(bx, 66, ((bx + $mul(s, 0)) + ((i - 1) * 16)), ((s < 0) ? 40 : 92), 3.5, 3, "antred");
      }
    }
    for (let $282 = 0, $282e = 3; $282 < $282e; $282 += 1) {
      i = $282;
      bx = (85 + ((i - 1) * 22));
      p.chain([[bx, 70], [(bx + ((i - 1) * 18)), 86], [(bx + ((i - 1) * 26)), 118]], 3.5, 1.5, "antred");
    }
    $K(p.ellipse, p, [130, 64, 30, 22, "antred"], {tex: 0.1});
    $K(p.ellipse, p, [86, 66, 20, 14, "antred"], {tex: 0.1});
    $K(p.ellipse, p, [48, 62, 18, 16, "antred"], {tex: 0.1});
    p.chain([[40, 50], [24, 30], [10, 26]], 2, 1, "antred");
    p.chain([[48, 48], [40, 24], [28, 14]], 2, 1, "antred");
    eye(p, 40, 58, 3.5, "black");
    p.chain([[36, 72], [24, 80], [28, 88]], 3, 1, "antred");
    p.chain([[44, 74], [36, 84], [42, 90]], 3, 1, "antred");
    return null;
  });
  $M._p = _p;
  _p = picture("thornwalker", 160, 170)((p) => {
    let s, k, y, a;
    mats(p);
    for (const $286 of [-1, 1]) {
      s = $286;
      for (let $287 = 0, $287e = 3; $287 < $287e; $287 += 1) {
        k = $287;
        p.chain([[80, 120], [(80 + $mul(s, (16 + (k * 12)))), 140], [(80 + $mul(s, (24 + (k * 14)))), 168]], (6 - k), 2, "wood");
      }
    }
    $K(p.limb, p, [80, 124, 80, 60, 14, 10, "leaf"], {tex: 0.2});
    for (const $289 of [-1, 1]) {
      s = $289;
      p.chain([[80, 80], [(80 + $mul(s, 34)), 66], [(80 + $mul(s, 56)), 86], [(80 + $mul(s, 62)), 116]], 6, 2, "leaf");
    }
    for (let $290 = 0, $290e = 14; $290 < $290e; $290 += 1) {
      k = $290;
      y = (66 + (k * 4));
      $K(p.poly, p, [[[(80 - 12), y], [(80 - 20), (y - 4)], [(80 - 12), (y + 2)]], "bone"], {lum: 0.8});
      $K(p.poly, p, [[[(80 + 12), y], [(80 + 20), (y - 4)], [(80 + 12), (y + 2)]], "bone"], {lum: 0.8});
    }
    for (let $293 = 0, $293e = 8; $293 < $293e; $293 += 1) {
      k = $293;
      a = ((k * math.pi) / 4);
      $K(p.ellipse, p, [(80 + (22 * math.cos(a))), (40 + (18 * math.sin(a))), 14, 8, "crimson"], {bias: 0.05, angle: a});
    }
    $K(p.circle, p, [80, 40, 14, "gold"], {tex: 0.2});
    $K(p.ellipse, p, [80, 42, 8, 6, "mouth"], {lum: 0.3});
    for (let $297 = -2, $297e = 3; $297 < $297e; $297 += 1) {
      k = $297;
      $K(p.poly, p, [[[((80 + (k * 3)) - 1), 38], [((80 + (k * 3)) + 1), 38], [(80 + (k * 3)), 44]], "teeth"], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("mindworm", 170, 130)((p) => {
    let k, x, a;
    mats(p);
    $K(p.chain, p, [[[160, 120], [130, 112], [100, 118], [72, 104], [56, 80]], 14, 20, "pink"], {tex: 0.15});
    for (let $300 = 0, $300e = 6; $300 < $300e; $300 += 1) {
      k = $300;
      x = (150 - (k * 18));
      $K(p.ellipse, p, [x, (116 - ($modn(k, 2) * 4)), 10, 16, "pink"], {bias: 0.1});
    }
    $K(p.ellipse, p, [56, 62, 34, 30, "pink"], {tex: 0.12});
    for (let $303 = 0, $303e = 5; $303 < $303e; $303 += 1) {
      k = $303;
      p.chain([[(40 + (k * 8)), 40], [(34 + (k * 9)), 22], [(40 + (k * 9)), 8]], 2, 1, "pink");
      $K(p.circle, p, [(40 + (k * 9)), 8, 3, "violetglow"], {lum: 0.8});
    }
    $K(p.ellipse, p, [42, 70, 14, 12, "mouth"], {lum: 0.3});
    for (let $306 = 0, $306e = 8; $306 < $306e; $306 += 1) {
      k = $306;
      a = ((k * math.pi) / 4);
      $K(p.poly, p, [[[(42 + (13 * math.cos(a))), (70 + (11 * math.sin(a)))], [(42 + (8 * math.cos((a + 0.2)))), (70 + (7 * math.sin((a + 0.2))))], [(42 + (13 * math.cos((a + 0.4)))), (70 + (11 * math.sin((a + 0.4))))]], "teeth"], {lum: 0.9});
    }
    eye(p, 60, 48, 5, "violetglow");
    eye(p, 76, 52, 4, "violetglow");
    return null;
  });
  $M._p = _p;
  _p = picture("secbot", 160, 160)((p) => {
    let x, s;
    mats(p);
    $K(p.ellipse, p, [80, 154, 40, 6, "shadow"], {lum: 0.1});
    $K(p.rect, p, [50, 118, 60, 34, "iron"], {lum: 0.45, gradx: -0.4});
    for (let $310 = 54, $310e = 110; $310 < $310e; $310 += 9) {
      x = $310;
      $K(p.circle, p, [x, 146, 5, "black"], {lum: 0.4});
    }
    $K(p.rect, p, [52, 52, 56, 68, "olive"], {lum: 0.55, gradx: -0.4});
    trefoil(p, 80, 86, 9, "black", "gold");
    for (const $313 of [-1, 1]) {
      s = $313;
      $K(p.rect, p, [((80 + $mul(s, 40)) - 10), 58, 20, 18, "olive"], {lum: 0.5});
      p.limb((80 + $mul(s, 40)), 76, (80 + $mul(s, 46)), 106, 7, 6, "iron");
      $K(p.rect, p, [((80 + $mul(s, 46)) - 4), 104, 8, 20, "iron"], {lum: 0.6});
    }
    $K(p.ellipse, p, [80, 40, 20, 14, "olive"], {bias: 0.05});
    $K(p.rect, p, [64, 36, 32, 7, "shadow"], {lum: 0.0});
    eye(p, 80, 39, 3.5, "eyered");
    p.line(80, 26, 80, 12, "iron", 0.5, 2);
    $K(p.circle, p, [80, 11, 3, "eyered"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = picture("drone", 140, 100)((p) => {
    let s;
    mats(p);
    for (const $319 of [-1, 1]) {
      s = $319;
      p.line((70 + $mul(s, 20)), 46, (70 + $mul(s, 52)), 30, "iron", 0.5, 3);
      $K(p.ellipse, p, [(70 + $mul(s, 52)), 28, 18, 4, "robot"], {lum: 0.5});
    }
    $K(p.ellipse, p, [70, 50, 26, 18, "robot"], {tex: 0.05});
    $K(p.ellipse, p, [70, 60, 14, 8, "shadow"], {lum: 0.1});
    eye(p, 70, 60, 4.5, "eyecyan");
    p.line(60, 68, 52, 90, "iron", 0.5, 2);
    p.line(80, 68, 88, 90, "iron", 0.5, 2);
    return null;
  });
  $M._p = _p;
  _p = picture("snapper", 200, 150)((p) => {
    let x, y, k, j;
    mats(p);
    for (const $323 of [[44, 120], [156, 120], [60, 74], [150, 78]]) {
      const $324 = $u($323);
      x = $324[0];
      y = $324[1];
      $K(p.ellipse, p, [x, y, 18, 12, "shell"], {tex: 0.15});
    }
    $K(p.ellipse, p, [108, 90, 78, 46, "shell"], {tex: 0.12});
    for (let $327 = 0, $327e = 5; $327 < $327e; $327 += 1) {
      k = $327;
      for (let $328 = 0, $328e = 3; $328 < $328e; $328 += 1) {
        j = $328;
        $K(p.ellipse, p, [(60 + (k * 24)), (70 + (j * 18)), 10, 7, "shell"], {bias: 0.15});
      }
    }
    $K(p.ellipse, p, [108, 128, 76, 10, "sand"], {bias: -0.1});
    $K(p.chain, p, [[[40, 90], [24, 82], [16, 72]], 14, 12, "shell"], {tex: 0.1});
    $K(p.ellipse, p, [16, 62, 24, 18, "shell"], {tex: 0.1});
    $K(p.poly, p, [[[-4, 66], [16, 74], [4, 82]], "bone"], {lum: 0.75});
    $K(p.poly, p, [[[-4, 56], [14, 56], [4, 66]], "bone"], {lum: 0.65});
    eye(p, 20, 52, 4, "eyegold");
    for (let $335 = 0, $335e = 4; $335 < $335e; $335 += 1) {
      k = $335;
      $K(p.circle, p, [(90 + (k * 18)), (52 + ($modn(k, 2) * 6)), 4, "toxic"], {lum: 0.6});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["guardian", 210, 180], {height: 0.84})((p) => {
    let x, k, s;
    mats(p);
    $K(p.rect, p, [40, 140, 130, 36, "iron"], {lum: 0.4, gradx: -0.3});
    for (let $338 = 46, $338e = 170; $338 < $338e; $338 += 12) {
      x = $338;
      $K(p.circle, p, [x, 170, 6, "black"], {lum: 0.4});
    }
    $K(p.poly, p, [[[60, 60], [150, 60], [160, 142], [50, 142]], "olive"], {lum: 0.55, gradx: -0.4, tex: 0.05});
    $K(p.rect, p, [66, 84, 78, 30, "shadow"], {lum: 0.06});
    for (let $342 = 0, $342e = 6; $342 < $342e; $342 += 1) {
      k = $342;
      $K(p.rect, p, [(72 + (k * 12)), 92, 8, 14, ($modn(k, 2) ? "eyered" : "eyegold")], {lum: 0.5});
    }
    for (const $344 of [-1, 1]) {
      s = $344;
      $K(p.ellipse, p, [(105 + $mul(s, 62)), 70, 26, 20, "olive"], {tex: 0.05});
      $K(p.rect, p, [((105 + $mul(s, 62)) - 14), 86, 28, 40, "iron"], {lum: 0.5, gradx: -0.4});
      for (let $347 = 0, $347e = 3; $347 < $347e; $347 += 1) {
        k = $347;
        p.line((((105 + $mul(s, 62)) - 8) + (k * 8)), 126, (((105 + $mul(s, 62)) - 8) + (k * 8)), 150, "steel", 0.8, 4);
      }
    }
    $K(p.ellipse, p, [105, 40, 34, 24, "olive"], {bias: 0.05});
    $K(p.rect, p, [80, 34, 50, 10, "shadow"], {lum: 0.0});
    eye(p, 105, 38, 5, "eyered");
    trefoil(p, 105, 74, 8, "black", "gold");
    for (const $350 of [-1, 1]) {
      s = $350;
      p.line((105 + $mul(s, 20)), 20, (105 + $mul(s, 30)), 2, "iron", 0.5, 2);
      $K(p.circle, p, [(105 + $mul(s, 30)), 2, 3, "eyered"], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("elder_face")((p) => {
    mats(p);
    $K(person, null, [p], {skin: "darkskin", robe: "scorch", trim: "gold", hair: "greyhair", eyes: "leaf", hood: true});
    $K(p.circle, p, [80, 122, 6, "water"], {lum: 0.7});
    return null;
  });
  $M._p = _p;
  _p = picture("trader_face")((p) => {
    let s;
    mats(p);
    $K(person, null, [p], {skin: "green", robe: "denim", trim: null, bald: true, eyes: "eyegold"});
    for (const $353 of [-1, 1]) {
      s = $353;
      $K(p.poly, p, [[[(80 + $mul(s, 18)), 44], [(80 + $mul(s, 30)), 30], [(80 + $mul(s, 22)), 52]], "green"], {lum: 0.55});
    }
    $K(p.rect, p, [60, 116, 40, 6, "leather"], {lum: 0.5});
    return null;
  });
  $M._p = _p;
  _p = picture("healer_face")((p) => {
    let k, a;
    mats(p);
    $K(person, null, [p], {skin: "leaf", robe: "white", trim: "leaf", hair: "leaf", eyes: "eyegold"});
    for (let $356 = 0, $356e = 6; $356 < $356e; $356 += 1) {
      k = $356;
      a = ((k * math.pi) / 3);
      $K(p.ellipse, p, [(80 + (26 * math.cos(a))), (44 + (10 * math.sin(a))), 8, 4, "crimson"], {bias: 0.1, angle: a});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("keeper_face")((p) => {
    mats(p);
    $K(person, null, [p], {skin: "skin", robe: "leather", trim: null, apron: "cloth", bald: true, beard: "redhair", eyes: "blue"});
    return null;
  });
  $M._p = _p;
  _p = picture("mags_face")((p) => {
    let s;
    mats(p);
    $K(person, null, [p], {skin: "paleskin", robe: "scrap", trim: null, hair: "greyhair", eyes: "blue"});
    $K(p.rect, p, [58, 50, 44, 8, "leather"], {lum: 0.4});
    for (const $359 of [-1, 1]) {
      s = $359;
      p.circle((80 + $mul(s, 10)), 54, 7, "gold");
      $K(p.circle, p, [(80 + $mul(s, 10)), 54, 5, "glass"], {lum: 0.6});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("nomad_face")((p) => {
    mats(p);
    $K(person, null, [p], {skin: "darkskin", robe: "sand", trim: null, hood: true, eyes: "leaf"});
    $K(p.rect, p, [62, 70, 36, 14, "sand"], {lum: 0.45});
    return null;
  });
  $M._p = _p;
  _p = picture("robo_face")((p) => {
    mats(p);
    $K(p.rect, p, [30, 100, 100, 60, "robot"], {lum: 0.55, gradx: -0.4});
    $K(p.ellipse, p, [80, 66, 46, 36, "robot"], {bias: 0.05});
    $K(p.rect, p, [46, 54, 68, 18, "shadow"], {lum: 0.05});
    eye(p, 62, 62, 6, "eyecyan");
    eye(p, 98, 62, 6, "eyecyan");
    $K(p.rect, p, [64, 86, 32, 4, "eyecyan"], {lum: 0.5});
    p.line(80, 30, 80, 14, "iron", 0.5, 2);
    $K(p.circle, p, [80, 12, 4, "eyegreen"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["nomad", 48, 124], {height: 0.62})((p) => {
    mats(p);
    $K(standing, null, [p, 24, "sand"], {skin: "darkskin", hood: true, staff: true});
    return null;
  });
  $M._p = _p;
  _p = picture("hermit_face")((p) => {
    let k;
    mats(p);
    $K(person, null, [p], {skin: "paleskin", robe: "olive", trim: null, hair: "greyhair", beard: "greyhair", eyes: "eyegreen", long_hair: true});
    for (let $367 = 0, $367e = 5; $367 < $367e; $367 += 1) {
      k = $367;
      $K(p.circle, p, [(56 + (k * 12)), (112 + ($modn(k, 2) * 4)), 3, "toxic"], {lum: 0.7});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["hermit", 48, 124], {height: 0.6})((p) => {
    mats(p);
    $K(standing, null, [p, 24, "olive"], {skin: "paleskin", hair: "greyhair", beard: "greyhair", staff: true});
    return null;
  });
  $M._p = _p;
  _p = picture("dw_ornament", 44, 40)((p) => {
    let x, y;
    mats(p);
    $K(p.rect, p, [4, 6, 36, 28, "scrap"], {lum: 0.45, tex: 0.2});
    for (const $370 of [7, 37]) {
      x = $370;
      for (const $371 of [9, 31]) {
        y = $371;
        $K(p.circle, p, [x, y, 1.5, "iron"], {lum: 0.3});
      }
    }
    trefoil(p, 22, 20, 11, "black", "gold");
    return null;
  });
  $M._p = _p;
  _p = picture("dw_title", 200, 180)((p) => {
    let x, w, h, k;
    mats(p);
    $K(p.rect, p, [0, 0, 200, 110, "flame"], {lum: 0.25, grad: 0.5});
    $K(p.circle, p, [140, 70, 26, "flame"], {lum: 0.75});
    for (const $375 of [[10, 20, 50], [34, 16, 70], [54, 24, 40], [82, 14, 80], [100, 22, 56], [128, 18, 66], [150, 26, 48], [178, 18, 60]]) {
      const $376 = $u($375);
      x = $376[0];
      w = $376[1];
      h = $376[2];
      $K(p.rect, p, [x, (110 - h), w, h, "shadow"], {lum: 0.08});
      for (let $378 = 0, $378e = 3; $378 < $378e; $378 += 1) {
        k = $378;
        $K(p.rect, p, [(x + 4), (((110 - h) + 8) + (k * 14)), 4, 6, "flame"], {lum: 0.4});
      }
    }
    $K(p.rect, p, [0, 108, 200, 72, "sand"], {lum: 0.5, grad: 0.4, tex: 0.08});
    $K(standing, null, [p, 70, "leather"], {skin: "skin", hair: "hair", staff: true});
    $K(standing, null, [p, 100, "denim"], {skin: "green", hood: true});
    p.chain([[128, 120], [140, 100]], 3, 3, "scorch");
    $K(standing, null, [p, 128, "scorch"], {skin: "scorch", hair: "black"});
    for (let $381 = 0, $381e = 3; $381 < $381e; $381 += 1) {
      k = $381;
      $K(p.rect, p, [(64 + (k * 30)), 30, 2, 2, "white"], {lum: 0.4});
    }
    return null;
  });
  $M._p = _p;
  _p = picture("dw_icon", 64, 64)((p) => {
    mats(p);
    $K(p.rect, p, [2, 2, 60, 60, "flame"], {lum: 0.4, grad: 0.4});
    trefoil(p, 32, 30, 18, "black", "gold");
    $K(p.ellipse, p, [32, 46, 9, 12, "water"], {lum: 0.6});
    $K(p.poly, p, [[[32, 30], [25, 44], [39, 44]], "water"], {lum: 0.6});
    $K(p.circle, p, [29, 46, 2, "white"], {lum: 1.0});
    return null;
  });
  $M._p = _p;
}
