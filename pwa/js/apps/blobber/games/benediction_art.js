// Written by tools/port_blobber.py from the Python Blobber's benediction_art.py: change that instead.
import { $K, $S, $T, $add, $b, $f, $get, $in, $lt, $min2, $mod, $modn, $mul, $n, $set, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let math, random, tx, texture, T, fbm, overlay, glow_at, plates, stripes, light_strip, picture, eye, skull, person, standing, Painter, rgb, mix, scale, IRON, REDTRIM, BRASS, CHITIN, FLESH, ACID, TEAL, BONEPLATE, mats, P, _vow, _t, emblem, bulkhead_door, plaque, _icon_command, _icon_rifles, _icon_vial, _icon_cup, _icon_book, _facade, _wreck, _nave, _hive, _p, marine, _pilgrim;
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
  IRON = ["#14161a", "#2c3038", "#474c56", "#686e7a", "#9298a4", "#c8ccd4"];
  $M.IRON = IRON;
  REDTRIM = ["#2a0606", "#5a0c0c", "#8c1a14", "#c02c20", "#e8603c"];
  $M.REDTRIM = REDTRIM;
  BRASS = ["#2a1a08", "#5a3c10", "#8c6420", "#c09838", "#ecd070", "#fff4c0"];
  $M.BRASS = BRASS;
  CHITIN = ["#0e0a14", "#241830", "#3e2a50", "#5c4074", "#86629c", "#b896c8"];
  $M.CHITIN = CHITIN;
  FLESH = ["#1a0c10", "#3c1a22", "#6a3038", "#9a4e50", "#c87a70", "#ecb0a0"];
  $M.FLESH = FLESH;
  ACID = ["#0a2a06", "#1e5a0c", "#3c9a18", "#78d830", "#c8ff70", "#f8ffd0"];
  $M.ACID = ACID;
  TEAL = ["#04201e", "#0a4a44", "#14807a", "#30c0b4", "#90f0e4", "#e8fffa"];
  $M.TEAL = TEAL;
  BONEPLATE = ["#2a2418", "#5a4e38", "#8e8064", "#c0b494", "#e8e0c8"];
  $M.BONEPLATE = BONEPLATE;
  mats = (p) => {
    p.material("iron", ...IRON);
    p.material("redtrim", ...REDTRIM);
    p.material("brass", ...BRASS);
    p.material("chitin", ...CHITIN);
    p.material("flesh", ...FLESH);
    $K(p.material, p, ["acid", ...ACID], {glow: true});
    $K(p.material, p, ["teal", ...TEAL], {glow: true});
    p.material("boneplate", ...BONEPLATE);
    return null;
  };
  $M.mats = mats;
  P = (seed = 1) => {
    let p;
    p = Painter(T, T, seed);
    mats(p);
    return p;
  };
  $M.P = P;
  _vow = () => {
    let px, x, y;
    px = $K(plates, null, [101, "#4a5260", "#14181e"], {cols: [32, 32], rows: [40, 24]});
    for (let $3 = 0, $3e = T; $3 < $3e; $3 += 1) {
      x = $3;
      for (const $4 of [40, 41, 42]) {
        y = $4;
        $set(px, ($mul(y, T) + x), ((y === 41) ? rgb("#b08a30") : rgb("#5a4418")));
      }
    }
    light_strip(px, 52, "#ffb860", 10, 54);
    return px;
  };
  $M._vow = _vow;
  _t = texture("vow_wall")(() => {
    return _vow();
  });
  $M._t = _t;
  _t = texture("vow_port")(() => {
    let px, rng, y, x, dx, dy, c, d;
    px = _vow();
    rng = random.Random(4);
    for (let $5 = 6, $5e = 36; $5 < $5e; $5 += 1) {
      y = $5;
      for (let $6 = 10, $6e = 54; $6 < $6e; $6 += 1) {
        x = $6;
        dx = Math.min((x - 10), (53 - x));
        dy = Math.min((y - 6), (35 - y));
        if (((dx < 4) && (dy < 4) && ((Math.pow((4 - dx), 2) + Math.pow((4 - dy), 2)) > 16))) {
          continue;
        }
        if (((dx < 2) || (dy < 2))) {
          $set(px, ($mul(y, T) + x), rgb("#202630"));
          continue;
        }
        c = rgb("#02030a");
        d = math.hypot((x - 60), (y - 40));
        if ((d < 22)) {
          c = mix(rgb("#3a6a9a"), rgb("#0a1428"), Math.max(0, ((d - 12) / 10)));
        } else if ((rng.random() < 0.05)) {
          c = rgb(rng.choice(["#ffffff", "#c8d8ff", "#ffe8c0"]));
        }
        $set(px, ($mul(y, T) + x), c);
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("vow_banner")(() => {
    return tx.banner(_vow(), "crimson", "gold");
  });
  $M._t = _t;
  emblem = (p, cx, cy, r, m = "brass") => {
    let a, ang;
    for (let $7 = 0, $7e = 12; $7 < $7e; $7 += 1) {
      a = $7;
      ang = ((a * math.pi) / 6);
      p.line($add(cx, $mul($mul(r, 0.7), math.cos(ang))), $add(cy, $mul($mul(r, 0.7), math.sin(ang))), $add(cx, $mul(r, math.cos(ang))), $add(cy, $mul(r, math.sin(ang))), m, 0.8, 1.5);
    }
    p.circle(cx, cy, $mul(r, 0.62), m);
    $K(p.circle, p, [cx, cy, $mul(r, 0.45), "redtrim"], {lum: 0.45});
    p.line(cx, $sub(cy, $mul(r, 0.95)), cx, $add(cy, $mul(r, 0.95)), "steel", 0.85, 2);
    p.line($sub(cx, $mul(r, 0.35)), $add(cy, $mul(r, 0.35)), $add(cx, $mul(r, 0.35)), $add(cy, $mul(r, 0.35)), m, 0.7, 2);
    return null;
  };
  $M.emblem = emblem;
  _t = texture("vow_icon")(() => {
    let px, p;
    px = _vow();
    p = P(5);
    emblem(p, 32, 20, 14);
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("vow_floor")(() => {
    let px, y, x;
    px = $K(plates, null, [102, "#3a3e46", "#101216"], {cols: [32, 32], rows: [32, 32], rivets: false});
    for (let $9 = 0, $9e = T; $9 < $9e; $9 += 1) {
      y = $9;
      for (let $10 = 0, $10e = T; $10 < $10e; $10 += 1) {
        x = $10;
        if (((($modn(x, 8) === 3) && $in($modn(y, 8), [2, 3, 4])) || (($modn(y, 8) === 3) && $in($modn(x, 8), [2, 3, 4])))) {
          $set(px, ($mul(y, T) + x), scale($get(px, ($mul(y, T) + x)), 1.25));
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("vow_ceil")(() => {
    let px, y, x;
    px = $K(plates, null, [103, "#30343c", "#0c0e12"], {cols: [64], rows: [32, 32]});
    for (let $11 = 26, $11e = 38; $11 < $11e; $11 += 1) {
      y = $11;
      for (let $12 = 20, $12e = 44; $12 < $12e; $12 += 1) {
        x = $12;
        $set(px, ($mul(y, T) + x), ((((28 <= y) && (y < 36)) && ((22 <= x) && (x < 42))) ? rgb("#fff0d0") : rgb("#5a5a50")));
      }
    }
    return px;
  });
  $M._t = _t;
  bulkhead_door = $f((px, colour = "#606a78", light = "#40ff60", hazard = true, locked = false, seed = 6) => {
    let p, out, k, y;
    p = P(seed);
    $K(p.rect, p, [8, 6, 48, 58, "iron"], {lum: 0.25});
    $K(p.rect, p, [12, 10, 19, 54, "iron"], {lum: 0.6, gradx: -0.3, tex: 0.08});
    $K(p.rect, p, [33, 10, 19, 54, "iron"], {lum: 0.55, gradx: -0.3, tex: 0.08});
    $K(p.rect, p, [31, 10, 2, 54, "shadow"], {lum: 0.0});
    if ($T(hazard)) {
      for (let $17 = 0, $17e = 6; $17 < $17e; $17 += 1) {
        k = $17;
        y = (40 + (k * 4));
        $K(p.poly, p, [[[12, y], [31, (y - 8)], [31, (y - 5)], [12, (y + 3)]], "gold"], {lum: 0.65});
        $K(p.poly, p, [[[33, (y - 8)], [52, y], [52, (y + 3)], [33, (y - 5)]], "gold"], {lum: 0.65});
      }
    }
    $K(p.rect, p, [26, 16, 12, 8, "iron"], {lum: 0.35});
    $K(p.circle, p, [32, 20, 2.5, (!$T(locked) ? "eyegreen" : "eyered")], {lum: 0.9});
    if ($T(locked)) {
      $K(p.rect, p, [14, 30, 36, 5, "iron"], {lum: 0.75, grad: 0.4});
      $K(p.rect, p, [28, 28, 8, 9, "redtrim"], {lum: 0.6});
    }
    out = overlay(px, p);
    glow_at(out, 32, 20, 10, ($T(locked) ? "#ff3020" : light), 0.35);
    return out;
  }, ["px", "colour", "light", "hazard", "locked", "seed"]);
  $M.bulkhead_door = bulkhead_door;
  _t = texture("vow_door")(() => {
    return $K(bulkhead_door, null, [_vow()], {hazard: false});
  });
  $M._t = _t;
  plaque = (px, icon, colour = "black", seed = 7) => {
    let p;
    p = P(seed);
    $K(p.rect, p, [40, 6, 20, 16, colour], {lum: 0.5, grad: -0.3});
    $K(p.rect, p, [40, 6, 20, 1, "brass"], {lum: 0.75});
    $K(p.rect, p, [40, 21, 20, 1, "brass"], {lum: 0.45});
    icon(p, 50, 14);
    return overlay(px, p);
  };
  $M.plaque = plaque;
  _icon_command = (p, x, y) => {
    emblem(p, x, y, 6);
    return null;
  };
  $M._icon_command = _icon_command;
  _icon_rifles = (p, x, y) => {
    p.line((x - 7), (y + 5), (x + 7), (y - 5), "steel", 0.8, 2);
    p.line((x + 7), (y + 5), (x - 7), (y - 5), "steel", 0.8, 2);
    $K(p.rect, p, [(x - 2), (y - 2), 4, 4, "brass"], {lum: 0.7});
    return null;
  };
  $M._icon_rifles = _icon_rifles;
  _icon_vial = (p, x, y) => {
    $K(p.rect, p, [(x - 2), (y - 7), 4, 3, "white"], {lum: 0.9});
    $K(p.ellipse, p, [x, (y + 2), 5, 6, "glass"], {lum: 0.7});
    $K(p.ellipse, p, [x, (y + 4), 4, 3, "eyegreen"], {lum: 0.7});
    return null;
  };
  $M._icon_vial = _icon_vial;
  _icon_cup = (p, x, y) => {
    $K(p.poly, p, [[[(x - 6), (y - 5)], [(x + 6), (y - 5)], [(x + 3), (y + 3)], [(x - 3), (y + 3)]], "brass"], {lum: 0.7, gradx: -0.4});
    $K(p.rect, p, [(x - 1), (y + 3), 2, 3, "brass"], {lum: 0.6});
    $K(p.rect, p, [(x - 4), (y + 6), 8, 2, "brass"], {lum: 0.6});
    return null;
  };
  $M._icon_cup = _icon_cup;
  _icon_book = (p, x, y) => {
    let k;
    $K(p.poly, p, [[[(x - 8), (y - 5)], [x, (y - 3)], [x, (y + 6)], [(x - 8), (y + 4)]], "white"], {lum: 0.85});
    $K(p.poly, p, [[[(x + 8), (y - 5)], [x, (y - 3)], [x, (y + 6)], [(x + 8), (y + 4)]], "white"], {lum: 0.7});
    for (let $36 = 0, $36e = 3; $36 < $36e; $36 += 1) {
      k = $36;
      p.line((x - 6), ((y - 2) + (k * 2)), (x - 2), ((y - 1) + (k * 2)), "black", 0.3, 0.7);
    }
    return null;
  };
  $M._icon_book = _icon_book;
  _facade = (icon, colour, seed) => {
    return plaque($K(bulkhead_door, null, [_vow()], {hazard: false, seed: seed}), icon, colour, seed);
  };
  $M._facade = _facade;
  _t = texture("vow_command")(() => {
    return _facade(_icon_command, "redtrim", 11);
  });
  $M._t = _t;
  _t = texture("vow_armoury")(() => {
    return _facade(_icon_rifles, "black", 12);
  });
  $M._t = _t;
  _t = texture("vow_infirmary")(() => {
    return _facade(_icon_vial, "white", 13);
  });
  $M._t = _t;
  _t = texture("vow_barracks")(() => {
    return _facade(_icon_cup, "crimson", 14);
  });
  $M._t = _t;
  _t = texture("vow_archive")(() => {
    return _facade(_icon_book, "purple", 15);
  });
  $M._t = _t;
  _t = texture("vow_airlock")(() => {
    let px, p, a, out, ang;
    px = _vow();
    stripes(px, 0, 6);
    stripes(px, 58, 64);
    p = P(16);
    $K(p.circle, p, [32, 32, 24, "iron"], {bias: 0.05});
    $K(p.circle, p, [32, 32, 19, "iron"], {lum: 0.4});
    for (let $39 = 0, $39e = 8; $39 < $39e; $39 += 1) {
      a = $39;
      ang = (((a * math.pi) / 4) + 0.3);
      $K(p.poly, p, [[[32, 32], [(32 + (19 * math.cos(ang))), (32 + (19 * math.sin(ang)))], [(32 + (19 * math.cos((ang + 0.6)))), (32 + (19 * math.sin((ang + 0.6))))]], "iron"], {lum: (0.45 + (0.05 * $modn(a, 2)))});
    }
    $K(p.circle, p, [32, 32, 4, "iron"], {lum: 0.7});
    $K(p.circle, p, [32, 6, 2.5, "eyered"], {lum: 0.9});
    out = overlay(px, p);
    glow_at(out, 32, 6, 8, "#ff3020", 0.4);
    return out;
  });
  $M._t = _t;
  _wreck = (seed = 201) => {
    return $K(plates, null, [seed, "#5a5248", "#16120e"], {cols: [20, 24, 20], rows: [24, 22, 18], grime: 0.45, rust: "#7a3a18", jitter: 0.14});
  };
  $M._wreck = _wreck;
  _t = texture("wreck_wall")(() => {
    return _wreck();
  });
  $M._t = _t;
  _t = texture("wreck_pipes")(() => {
    let px, p, x, r, y;
    px = _wreck(202);
    p = P(17);
    for (const $43 of [[14, 4], [24, 3], [46, 5]]) {
      const $44 = $u($43);
      x = $44[0];
      r = $44[1];
      $K(p.rect, p, [$sub(x, r), 0, $mul(2, r), 64, "iron"], {lum: 0.55, gradx: -0.7});
      for (const $46 of [12, 40]) {
        y = $46;
        $K(p.rect, p, [($sub(x, r) - 1), y, ($mul(2, r) + 2), 4, "rust"], {lum: 0.5, gradx: -0.6});
      }
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("wreck_hazard")(() => {
    return stripes(_wreck(203), 46, 54);
  });
  $M._t = _t;
  _t = texture("wreck_console")(() => {
    let px, p, rng, k, out, w;
    px = _wreck(204);
    p = P(18);
    $K(p.rect, p, [12, 14, 40, 30, "iron"], {lum: 0.35});
    $K(p.rect, p, [15, 17, 34, 20, "shadow"], {lum: 0.05});
    rng = random.Random(3);
    for (let $50 = 0, $50e = 5; $50 < $50e; $50 += 1) {
      k = $50;
      w = rng.randint(10, 30);
      $K(p.rect, p, [17, (19 + (k * 3)), w, 1, "eyegreen"], {lum: 0.7});
    }
    for (let $52 = 0, $52e = 4; $52 < $52e; $52 += 1) {
      k = $52;
      $K(p.circle, p, [(19 + (k * 8)), 41, 1.5, $get(["eyered", "eyegold", "eyegreen", "eyegold"], k)], {lum: 0.9});
    }
    out = overlay(px, p);
    glow_at(out, 32, 27, 22, "#40ff60", 0.12);
    return out;
  });
  $M._t = _t;
  _t = texture("wreck_breach")(() => {
    let px, rng, pts, k, p, x, y, out, _, a, r;
    px = _wreck(205);
    rng = random.Random(5);
    pts = [];
    for (let $54 = 0, $54e = 18; $54 < $54e; $54 += 1) {
      k = $54;
      a = ((k / 18) * math.tau);
      r = rng.uniform(12, 22);
      $n.append(pts, [(32 + $mul(r, math.cos(a))), (30 + $mul($mul(r, 1.1), math.sin(a)))]);
    }
    p = P(19);
    $K(p.poly, p, [pts, "shadow"], {lum: 0.02});
    for (const $56 of pts) {
      const $57 = $u($56);
      x = $57[0];
      y = $57[1];
      $K(p.circle, p, [x, y, 1.5, "iron"], {lum: 0.85});
    }
    out = overlay(px, p);
    for (let $59 = 0, $59e = 12; $59 < $59e; $59 += 1) {
      _ = $59;
      { const $60 = rng.randint(16, 48), $61 = rng.randint(14, 46);
        x = $60;
        y = $61;
      }
      $set(out, $add($mul(y, T), x), rgb("#ffd060"));
    }
    return out;
  });
  $M._t = _t;
  _t = texture("wreck_door")(() => {
    return $K(bulkhead_door, null, [_wreck(206)], {seed: 20});
  });
  $M._t = _t;
  _t = texture("wreck_locked")(() => {
    return $K(bulkhead_door, null, [_wreck(207)], {locked: true, seed: 21});
  });
  $M._t = _t;
  _t = texture("grating")(() => {
    let px, rng, y, x, bar, f, c;
    px = [];
    rng = random.Random(8);
    for (let $62 = 0, $62e = T; $62 < $62e; $62 += 1) {
      y = $62;
      for (let $63 = 0, $63e = T; $63 < $63e; $63 += 1) {
        x = $63;
        bar = ($in($modn(x, 8), [0, 1]) || $in($modn(y, 16), [0, 1, 2]));
        if ($T(bar)) {
          f = (0.9 + $mul(0.2, rng.random()));
          c = scale("#5a5650", (f * ((($modn(x, 8) === 0) || ($modn(y, 16) === 0)) ? 1.15 : 0.85)));
        } else {
          c = scale("#141210", (0.6 + $mul(0.5, rng.random())));
        }
        $n.append(px, c);
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("wreck_ceil")(() => {
    let px, p, y, r;
    px = $K(plates, null, [208, "#3a3630", "#0e0c0a"], {cols: [64], rows: [32, 32], rust: "#5a2a10"});
    p = P(22);
    for (const $64 of [[18, 4], [44, 5]]) {
      const $65 = $u($64);
      y = $65[0];
      r = $65[1];
      $K(p.rect, p, [0, $sub(y, r), 64, $mul(2, r), "iron"], {lum: 0.5, grad: -0.7});
    }
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("lift_floor")(() => {
    let px, y, x, edge;
    px = $b.list(tx.get("grating"));
    for (let $67 = 8, $67e = 56; $67 < $67e; $67 += 1) {
      y = $67;
      for (let $68 = 8, $68e = 56; $68 < $68e; $68 += 1) {
        x = $68;
        edge = Math.min((x - 8), (55 - x), (y - 8), (55 - y));
        if ((edge < 4)) {
          $set(px, ($mul(y, T) + x), ($modn(Math.floor((x + y) / 4), 2) ? rgb("#d8b020") : rgb("#141414")));
        } else {
          $set(px, ($mul(y, T) + x), scale("#4a4e56", (0.8 + (0.1 * $modn((Math.floor(x / 6) + Math.floor(y / 6)), 2)))));
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _nave = (seed = 301) => {
    let px, p, side, pts, k, i, a;
    px = $K(tx.stone_wall, tx, [seed, "#3e3634", "#120e0c", [16, 16, 16, 16], 16, 28], {hue: "#4a3a30", noise: 0.4});
    p = P(seed);
    for (const $70 of [-1, 1]) {
      side = $70;
      pts = [[(32 + $mul(side, 22)), 64], [(32 + $mul(side, 22)), 26]];
      for (let $71 = 0, $71e = 9; $71 < $71e; $71 += 1) {
        k = $71;
        a = ((k / 8) * (math.pi / 2));
        $n.append(pts, [((32 + $mul($mul(side, 22), math.cos(a))) - $mul(side, 0)), (26 - ((22 * math.sin(a)) * 0.9))]);
      }
      for (let $72 = 0, $72e = ($b.len(pts) - 1); $72 < $72e; $72 += 1) {
        i = $72;
        p.line($get($get(pts, i), 0), $get($get(pts, i), 1), $get($get(pts, (i + 1)), 0), $get($get(pts, (i + 1)), 1), "brass", 0.55, 1.6);
      }
    }
    return overlay(px, p);
  };
  $M._nave = _nave;
  _t = texture("nave_wall")(() => {
    return _nave();
  });
  $M._t = _t;
  _t = texture("nave_glass")(() => {
    let px, rng, pal, y, p, out, x, dx, top, cell, c;
    px = _nave(302);
    rng = random.Random(9);
    pal = ["#a01818", "#1838a0", "#c89020", "#186030", "#5a1a80"];
    for (let $73 = 8, $73e = 60; $73 < $73e; $73 += 1) {
      y = $73;
      for (let $74 = 14, $74e = 50; $74 < $74e; $74 += 1) {
        x = $74;
        dx = (Math.abs(((x + 0.5) - 32)) / 18);
        top = (24 - (18 * math.sqrt(Math.max(0, (1 - (dx * dx))))));
        if ((y < top)) {
          continue;
        }
        cell = [Math.floor(x / 6), Math.floor(y / 7)];
        c = $get(pal, $mod($add($mul($get(cell, 0), 7), $mul($get(cell, 1), 3)), $b.len(pal)));
        if ((($modn(x, 6) === 0) || ($modn(y, 7) === 0))) {
          c = "#1a1612";
        }
        $set(px, ($mul(y, T) + x), scale(c, (0.85 + $mul(0.3, rng.random()))));
      }
    }
    p = P(23);
    $K(p.circle, p, [32, 22, 6, "gold"], {lum: 0.9});
    $K(p.ellipse, p, [32, 24, 3.5, 4, "paleskin"], {lum: 0.75});
    $K(p.poly, p, [[[26, 30], [38, 30], [41, 56], [23, 56]], "white"], {lum: 0.75, gradx: -0.3});
    $K(p.ellipse, p, [38, 32, 3, 3, "flame"], {lum: 0.95});
    out = overlay(px, p);
    glow_at(out, 32, 36, 30, "#ffd090", 0.18);
    return out;
  });
  $M._t = _t;
  _t = texture("nave_candles")(() => {
    let px, p, rng, k, out, x, h;
    px = _nave(303);
    p = P(24);
    $K(p.rect, p, [10, 44, 44, 4, "brass"], {lum: 0.6});
    $K(p.rect, p, [14, 48, 36, 12, "brass"], {lum: 0.4, gradx: -0.4});
    rng = random.Random(10);
    for (let $81 = 0, $81e = 9; $81 < $81e; $81 += 1) {
      k = $81;
      x = (13 + (k * 4.6));
      h = rng.randint(6, 14);
      $K(p.rect, p, [x, (44 - h), 2.5, h, "white"], {lum: 0.85});
      $K(p.ellipse, p, [(x + 1.2), ((44 - h) - 3), 1.4, 2.5, "flame"], {lum: 0.95});
    }
    out = overlay(px, p);
    glow_at(out, 32, 34, 28, "#ffb050", 0.35);
    return out;
  });
  $M._t = _t;
  _t = texture("nave_banner")(() => {
    return tx.banner(_nave(304), "crimson", "gold");
  });
  $M._t = _t;
  _t = texture("nave_skull")(() => {
    return tx.skull_niche(_nave(305));
  });
  $M._t = _t;
  _t = texture("nave_door")(() => {
    return tx.door_overlay(_nave(306), "gold", "rust");
  });
  $M._t = _t;
  _t = texture("nave_locked")(() => {
    let px, p;
    px = tx.door_overlay(_nave(307), "gold", "rust");
    p = P(25);
    $K(p.circle, p, [32, 38, 7, "redtrim"], {lum: 0.6});
    $K(p.circle, p, [32, 38, 4, "redtrim"], {lum: 0.45});
    p.line(32, 45, 30, 56, "white", 0.8, 2);
    p.line(34, 45, 36, 55, "white", 0.75, 2);
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("nave_floor")(() => {
    let rng, n, px, y, x, dark, c, v;
    rng = random.Random(11);
    n = fbm(rng);
    px = [];
    for (let $86 = 0, $86e = T; $86 < $86e; $86 += 1) {
      y = $86;
      for (let $87 = 0, $87e = T; $87 < $87e; $87 += 1) {
        x = $87;
        dark = $modn((Math.floor(x / 16) + Math.floor(y / 16)), 2);
        c = (dark ? "#1e1a1a" : "#8e8478");
        v = $get(n, ($mul(y, T) + x));
        $n.append(px, scale(c, (0.8 + $mul(0.35, v))));
      }
    }
    return tx.cracks(px, 12, 3, "#0a0808");
  });
  $M._t = _t;
  _t = texture("nave_ceil")(() => {
    let px, p;
    px = tx.stone_wall(308, "#2a2422", "#0a0808", [32, 32], 24, 40);
    p = P(26);
    p.line(0, 0, 64, 64, "brass", 0.4, 2);
    p.line(64, 0, 0, 64, "brass", 0.4, 2);
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("nave_lift")(() => {
    let px, lf, y, x;
    px = $b.list(tx.get("nave_floor"));
    lf = tx.get("lift_floor");
    for (let $88 = 8, $88e = 56; $88 < $88e; $88 += 1) {
      y = $88;
      for (let $89 = 8, $89e = 56; $89 < $89e; $89 += 1) {
        x = $89;
        $set(px, ($mul(y, T) + x), $get(lf, ($mul(y, T) + x)));
      }
    }
    return px;
  });
  $M._t = _t;
  _hive = (seed = 401) => {
    let rng, n, px, base, y, x, rib, f, c;
    rng = random.Random(seed);
    n = fbm(rng, [[4, 0.4], [16, 0.4], [32, 0.2]]);
    px = [];
    base = rgb("#4a3048");
    for (let $90 = 0, $90e = T; $90 < $90e; $90 += 1) {
      y = $90;
      for (let $91 = 0, $91e = T; $91 < $91e; $91 += 1) {
        x = $91;
        rib = math.sin(((((x + (6 * math.sin(((y / 9) + seed)))) / 64) * math.tau) * 4));
        f = ((0.55 + (0.45 * rib)) + (0.3 * ($get(n, ($mul(y, T) + x)) - 0.5)));
        c = scale(base, Math.max(0.15, f));
        if ((rib > 0.85)) {
          c = mix(c, "#c8a0c0", 0.35);
        }
        $n.append(px, c);
      }
    }
    return px;
  };
  $M._hive = _hive;
  _t = texture("hive_wall")(() => {
    return _hive();
  });
  $M._t = _t;
  _t = texture("hive_pods")(() => {
    let px, p, rng, _, out, x, y, r;
    px = _hive(402);
    p = P(27);
    rng = random.Random(13);
    for (let $92 = 0, $92e = 7; $92 < $92e; $92 += 1) {
      _ = $92;
      { const $93 = rng.uniform(10, 54), $94 = rng.uniform(10, 54);
        x = $93;
        y = $94;
      }
      r = rng.uniform(4, 8);
      $K(p.ellipse, p, [x, y, r, $mul(r, 1.3), "teal"], {lum: 0.45});
      $K(p.ellipse, p, [$sub(x, $mul(r, 0.3)), $sub(y, $mul(r, 0.4)), $mul(r, 0.35), $mul(r, 0.4), "teal"], {lum: 0.9});
    }
    out = overlay(px, p);
    glow_at(out, 32, 32, 34, "#30c0b4", 0.15);
    return out;
  });
  $M._t = _t;
  _t = texture("hive_eaten")(() => {
    let px, hv, y, x, edge;
    px = _wreck(403);
    hv = _hive(404);
    for (let $97 = 0, $97e = T; $97 < $97e; $97 += 1) {
      y = $97;
      for (let $98 = 0, $98e = T; $98 < $98e; $98 += 1) {
        x = $98;
        edge = ((26 + (10 * math.sin((x / 7.0)))) + (5 * math.sin((x / 2.3))));
        if ((y > edge)) {
          $set(px, ($mul(y, T) + x), $get(hv, ($mul(y, T) + x)));
        } else if ((y > (edge - 2))) {
          $set(px, ($mul(y, T) + x), rgb("#20101e"));
        }
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("hive_veins")(() => {
    return $K(tx.cracks, tx, [_hive(405), 14, 5], {glow: "#40e0d0"});
  });
  $M._t = _t;
  _t = texture("hive_door")(() => {
    let px, p, a, ang;
    px = _hive(406);
    p = P(28);
    $K(p.ellipse, p, [32, 34, 24, 28, "flesh"], {bias: 0.05});
    for (let $101 = 0, $101e = 10; $101 < $101e; $101 += 1) {
      a = $101;
      ang = ((a * math.tau) / 10);
      p.line(32, 34, (32 + (22 * math.cos(ang))), (34 + (26 * math.sin(ang))), "flesh", 0.3, 1.5);
    }
    $K(p.ellipse, p, [32, 34, 5, 6, "shadow"], {lum: 0.0});
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("hive_locked")(() => {
    let px, p, k, y;
    px = _hive(407);
    p = P(29);
    for (let $103 = 0, $103e = 5; $103 < $103e; $103 += 1) {
      k = $103;
      y = (6 + (k * 12));
      $K(p.ellipse, p, [32, (y + 6), 26, 7, "boneplate"], {bias: 0.1, tex: 0.1});
    }
    p.line(32, 4, 32, 62, "boneplate", 0.3, 2);
    return overlay(px, p);
  });
  $M._t = _t;
  _t = texture("hive_floor")(() => {
    let rng, n, px, i, v, c;
    rng = random.Random(14);
    n = fbm(rng, [[8, 0.5], [16, 0.3], [32, 0.2]]);
    px = [];
    for (let $105 = 0, $105e = $mul(T, T); $105 < $105e; $105 += 1) {
      i = $105;
      v = $get(n, i);
      c = mix("#2a1420", "#7a3a48", v);
      if ((v > 0.62)) {
        c = mix(c, "#e8b0c0", ((v - 0.62) * 2));
      }
      $n.append(px, c);
    }
    return px;
  });
  $M._t = _t;
  _t = texture("hive_ceil")(() => {
    return (($106) => {
      const $r = [];
      let c;
      for (const $107 of $106) {
        c = $107;
        $r.push(scale(c, 0.6));
      }
      return $r;
    })(_hive(408));
  });
  $M._t = _t;
  _p = $K(picture, null, ["crate", 80, 64], {height: 0.36})((p) => {
    let x;
    mats(p);
    $K(p.rect, p, [4, 10, 72, 54, "leaf"], {lum: 0.45, gradx: -0.4, tex: 0.08});
    for (const $109 of [4, 38, 72]) {
      x = $109;
      $K(p.rect, p, [x, 10, 4, 54, "iron"], {lum: 0.5});
    }
    $K(p.rect, p, [4, 10, 72, 4, "iron"], {lum: 0.7});
    $K(p.rect, p, [4, 60, 72, 4, "iron"], {lum: 0.35});
    $K(p.rect, p, [14, 28, 18, 8, "gold"], {lum: 0.55});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["console", 64, 96], {height: 0.62})((p) => {
    let k;
    mats(p);
    $K(p.rect, p, [14, 40, 36, 56, "iron"], {lum: 0.45, gradx: -0.4});
    $K(p.poly, p, [[[6, 10], [58, 10], [52, 44], [12, 44]], "iron"], {lum: 0.55, gradx: -0.4});
    $K(p.rect, p, [14, 16, 36, 22, "shadow"], {lum: 0.05});
    for (let $117 = 0, $117e = 5; $117 < $117e; $117 += 1) {
      k = $117;
      $K(p.rect, p, [16, (19 + (k * 3.5)), (8 + $modn((k * 7), 22)), 1.5, "eyegreen"], {lum: 0.75});
    }
    for (let $119 = 0, $119e = 4; $119 < $119e; $119 += 1) {
      k = $119;
      $K(p.circle, p, [(20 + (k * 8)), 50, 2, $get(["eyered", "eyegold", "eyegreen", "eyecyan"], k)], {lum: 0.9});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["saint", 80, 140], {height: 0.84})((p) => {
    let x, a, ang;
    mats(p);
    $K(p.rect, p, [16, 116, 48, 24, "stone"], {lum: 0.5, gradx: -0.4});
    $K(p.rect, p, [12, 112, 56, 6, "brass"], {lum: 0.65});
    $K(p.poly, p, [[[40, 30], [24, 44], [18, 112], [62, 112], [56, 44]], "stone"], {lum: 0.62, gradx: -0.4, tex: 0.06});
    for (const $124 of [28, 40, 52]) {
      x = $124;
      p.line((40 + ((x - 40) * 0.3)), 50, x, 110, "stone", 0.4, 1);
    }
    $K(p.ellipse, p, [40, 28, 9, 11, "stone"], {bias: 0.05});
    $K(p.ellipse, p, [40, 22, 11, 12, "stone"], {lum: 0.5});
    p.chain([[54, 46], [64, 34], [66, 20]], 4, 3.5, "stone");
    $K(p.ellipse, p, [66, 14, 5, 9, "flame"], {lum: 0.6});
    $K(p.ellipse, p, [66, 16, 3, 5, "flame"], {lum: 0.9});
    for (let $129 = 0, $129e = 9; $129 < $129e; $129 += 1) {
      a = $129;
      ang = (math.pi + ((a * math.pi) / 8));
      p.line((40 + (14 * math.cos(ang))), (26 + (14 * math.sin(ang))), (40 + (18 * math.cos(ang))), (26 + (18 * math.sin(ang))), "gold", 0.85, 1.5);
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["pods", 96, 72], {height: 0.42})((p) => {
    let x, y, r;
    mats(p);
    for (const $130 of [[24, 46, 16], [52, 40, 20], [76, 50, 14], [40, 58, 12]]) {
      const $131 = $u($130);
      x = $131[0];
      y = $131[1];
      r = $131[2];
      $K(p.ellipse, p, [x, y, $mul(r, 0.85), r, "flesh"], {tex: 0.1});
      $K(p.ellipse, p, [$sub(x, $mul(r, 0.25)), $sub(y, $mul(r, 0.3)), $mul(r, 0.3), $mul(r, 0.4), "teal"], {lum: 0.8});
    }
    $K(p.ellipse, p, [48, 68, 46, 6, "flesh"], {lum: 0.3});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["fallen", 96, 56], {height: 0.3})((p) => {
    mats(p);
    $K(p.ellipse, p, [48, 40, 34, 13, "iron"], {tex: 0.1});
    $K(p.ellipse, p, [22, 34, 13, 10, "iron"], {bias: 0.1});
    p.ellipse(72, 30, 12, 10, "redtrim");
    $K(p.circle, p, [70, 30, 4, "brass"], {lum: 0.65});
    $K(p.ellipse, p, [16, 30, 9, 8, "iron"], {bias: 0.05});
    $K(p.rect, p, [10, 28, 12, 3, "eyered"], {lum: 0.3});
    p.line(50, 30, 92, 18, "iron", 0.45, 4);
    $K(p.ellipse, p, [56, 50, 28, 4, "crimson"], {lum: 0.35});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["lift", 96, 112], {height: 0.84})((p) => {
    let y, k;
    mats(p);
    $K(p.rect, p, [6, 0, 84, 112, "shadow"], {lum: 0.08});
    $K(p.rect, p, [6, 0, 8, 112, "iron"], {lum: 0.55, gradx: -0.5});
    $K(p.rect, p, [82, 0, 8, 112, "iron"], {lum: 0.4, gradx: -0.5});
    for (let $144 = 4, $144e = 108; $144 < $144e; $144 += 10) {
      y = $144;
      $K(p.rect, p, [14, y, 68, 2, "iron"], {lum: 0.25});
    }
    $K(p.rect, p, [14, 96, 68, 10, "gold"], {lum: 0.6});
    for (let $147 = 0, $147e = 9; $147 < $147e; $147 += 1) {
      k = $147;
      $K(p.poly, p, [[[(14 + (k * 8)), 96], [(18 + (k * 8)), 96], [(14 + (k * 8)), 106]], "black"], {lum: 0.2});
    }
    $K(p.circle, p, [48, 12, 3, "eyegreen"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["reliquary", 96, 72], {height: 0.4})((p) => {
    let x;
    mats(p);
    $K(p.rect, p, [8, 34, 80, 38, "stone"], {lum: 0.5, gradx: -0.4});
    $K(p.rect, p, [4, 30, 88, 6, "brass"], {lum: 0.7});
    $K(p.rect, p, [30, 8, 36, 24, "brass"], {lum: 0.65, gradx: -0.4, tex: 0.05});
    $K(p.poly, p, [[[28, 8], [48, 0], [68, 8]], "brass"], {lum: 0.75});
    $K(p.rect, p, [44, 12, 8, 14, "redtrim"], {lum: 0.6});
    for (const $155 of [16, 80]) {
      x = $155;
      $K(p.rect, p, [(x - 2), 14, 4, 16, "white"], {lum: 0.85});
      $K(p.ellipse, p, [x, 11, 1.6, 3, "flame"], {lum: 0.95});
    }
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["medstation", 64, 96], {height: 0.62})((p) => {
    mats(p);
    $K(p.rect, p, [8, 8, 48, 80, "white"], {lum: 0.65, gradx: -0.4});
    $K(p.rect, p, [14, 16, 36, 28, "glass"], {lum: 0.55});
    $K(p.rect, p, [28, 50, 8, 22, "eyegreen"], {lum: 0.7});
    $K(p.rect, p, [21, 57, 22, 8, "eyegreen"], {lum: 0.7});
    $K(p.rect, p, [8, 88, 48, 8, "iron"], {lum: 0.4});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["conduit", 64, 112], {height: 0.8})((p) => {
    let y;
    mats(p);
    $K(p.rect, p, [20, 0, 24, 112, "iron"], {lum: 0.45, gradx: -0.6});
    for (let $164 = 10, $164e = 104; $164 < $164e; $164 += 18) {
      y = $164;
      $K(p.ellipse, p, [32, y, 14, 6, "brass"], {bias: 0.05});
    }
    $K(p.rect, p, [26, 20, 12, 70, "violetglow"], {lum: 0.6});
    $K(p.rect, p, [30, 24, 4, 62, "violetglow"], {lum: 0.95});
    return null;
  });
  $M._p = _p;
  _p = picture("broodling", 140, 100)((p) => {
    let s, k, x, y, i, bx, by, kx, ky;
    mats(p);
    for (const $168 of [-1, 1]) {
      s = $168;
      for (let $169 = 0, $169e = 3; $169 < $169e; $169 += 1) {
        i = $169;
        { const $170 = (70 + $mul(s, 14)), $171 = (62 + (i * 6));
          bx = $170;
          by = $171;
        }
        { const $172 = (70 + $mul(s, (34 + (i * 10)))), $173 = (46 + (i * 8));
          kx = $172;
          ky = $173;
        }
        p.limb(bx, by, kx, ky, 3.5, 3, "chitin");
        p.limb(kx, ky, (70 + $mul(s, (44 + (i * 12)))), 96, 3, 1, "chitin");
      }
    }
    $K(p.ellipse, p, [70, 64, 26, 18, "chitin"], {tex: 0.12});
    for (let $175 = 0, $175e = 4; $175 < $175e; $175 += 1) {
      k = $175;
      p.line((48 + (k * 12)), 52, (52 + (k * 12)), 76, "chitin", 0.35, 1.5);
    }
    $K(p.ellipse, p, [70, 50, 15, 12, "flesh"], {tex: 0.1});
    for (const $177 of [[62, 46], [70, 44], [78, 46]]) {
      const $178 = $u($177);
      x = $178[0];
      y = $178[1];
      eye(p, x, y, 2.4, "eyegold");
    }
    p.chain([[62, 58], [56, 68], [60, 74]], 3, 1, "bone");
    p.chain([[78, 58], [84, 68], [80, 74]], 3, 1, "bone");
    return null;
  });
  $M._p = _p;
  _p = picture("thrall", 160, 160)((p) => {
    let s, k;
    mats(p);
    for (const $179 of [-1, 1]) {
      s = $179;
      $K(p.limb, p, [(80 + $mul(s, 12)), 108, (80 + $mul(s, 14)), 132, 9, 8, "cloth"], {tex: 0.15});
      p.limb((80 + $mul(s, 14)), 132, (80 + $mul(s, 13)), 150, 8, 7, "iron");
      p.ellipse((80 + $mul(s, 14)), 153, 10, 4.5, "iron");
    }
    $K(p.poly, p, [[[56, 50], [104, 50], [108, 112], [52, 112]], "cloth"], {lum: 0.5, gradx: -0.3, tex: 0.12});
    $K(p.rect, p, [56, 60, 48, 6, "gold"], {lum: 0.4});
    $K(p.ellipse, p, [92, 76, 14, 18, "chitin"], {tex: 0.1});
    for (let $184 = 0, $184e = 3; $184 < $184e; $184 += 1) {
      k = $184;
      $K(p.circle, p, [(88 + (k * 5)), (70 + (k * 6)), 3, "teal"], {lum: 0.7});
    }
    p.chain([[58, 54], [48, 76], [52, 98]], 7, 6, "paleskin");
    p.chain([[102, 54], [120, 66], [132, 60]], 8, 6, "chitin");
    p.chain([[132, 60], [146, 46], [150, 30]], 5, 1.5, "bone");
    p.circle(52, 100, 6, "paleskin");
    p.limb(80, 46, 80, 54, 6, 6, "paleskin");
    $K(p.ellipse, p, [80, 34, 16, 18, "paleskin"], {tex: 0.12});
    $K(p.ellipse, p, [88, 26, 9, 10, "chitin"], {tex: 0.1});
    eye(p, 73, 34, 2.6, "teal");
    eye(p, 86, 36, 2, "teal");
    $K(p.ellipse, p, [78, 45, 6, 3, "mouth"], {lum: 0.3});
    $K(p.ellipse, p, [70, 22, 10, 5, "hair"], {tex: 0.3});
    return null;
  });
  $M._p = _p;
  _p = picture("sentinel", 160, 160)((p) => {
    let x, s, k;
    mats(p);
    $K(p.rect, p, [40, 128, 80, 26, "iron"], {lum: 0.4, gradx: -0.4});
    for (let $191 = 44, $191e = 120; $191 < $191e; $191 += 10) {
      x = $191;
      $K(p.circle, p, [x, 141, 5, "iron"], {lum: 0.6});
    }
    $K(p.rect, p, [66, 96, 28, 34, "iron"], {lum: 0.5, gradx: -0.4});
    $K(p.ellipse, p, [80, 70, 36, 32, "iron"], {tex: 0.06});
    $K(p.rect, p, [44, 66, 72, 8, "gold"], {lum: 0.5});
    for (const $196 of [-1, 1]) {
      s = $196;
      $K(p.rect, p, [((80 + $mul(s, 48)) - 12), 54, 24, 28, "iron"], {lum: 0.55, gradx: -0.4});
      for (let $198 = 0, $198e = 3; $198 < $198e; $198 += 1) {
        k = $198;
        p.line((((80 + $mul(s, 48)) - 6) + (k * 6)), 82, (((80 + $mul(s, 48)) - 6) + (k * 6)), 104, "steel", 0.7, 3);
      }
    }
    $K(p.ellipse, p, [80, 54, 18, 12, "iron"], {bias: 0.1});
    $K(p.rect, p, [66, 50, 28, 6, "shadow"], {lum: 0.0});
    eye(p, 80, 53, 3.5, "eyered");
    p.line(80, 40, 80, 26, "iron", 0.5, 2);
    $K(p.circle, p, [80, 25, 3, "eyered"], {lum: 0.9});
    return null;
  });
  $M._p = _p;
  _p = picture("choir", 160, 160)((p) => {
    let x;
    mats(p);
    $K(p.poly, p, [[[80, 40], [54, 62], [42, 156], [118, 156], [106, 62]], "purple"], {lum: 0.45, gradx: -0.35, tex: 0.06});
    for (const $203 of [58, 70, 80, 92, 104]) {
      x = $203;
      p.line((80 + ((x - 80) * 0.3)), 70, x, 154, "purple", 0.25, 1.2);
    }
    p.chain([[60, 66], [64, 92], [80, 100]], 9, 7, "purple");
    p.chain([[100, 66], [104, 88], [96, 100]], 9, 7, "purple");
    $K(p.rect, p, [60, 94, 64, 8, "iron"], {lum: 0.55, gradx: 0.3});
    $K(p.rect, p, [118, 92, 20, 5, "iron"], {lum: 0.7});
    $K(p.rect, p, [74, 100, 8, 14, "iron"], {lum: 0.45});
    p.circle(80, 100, 5, "paleskin");
    $K(p.ellipse, p, [80, 40, 20, 23, "purple"], {bias: 0.05});
    $K(p.ellipse, p, [80, 46, 12, 14, "paleskin"], {bias: -0.2});
    $K(p.ellipse, p, [80, 38, 12, 7, "chitin"], {tex: 0.1});
    eye(p, 74, 46, 2.2, "teal");
    eye(p, 86, 46, 2.2, "teal");
    p.line(74, 54, 86, 54, "mouth", 0.3, 1.5);
    return null;
  });
  $M._p = _p;
  _p = picture("stalker", 160, 160)((p) => {
    let s, k;
    mats(p);
    p.chain([[96, 120], [124, 132], [146, 116], [152, 92]], 6, 2, "chitin");
    $K(p.poly, p, [[[150, 92], [158, 80], [156, 98]], "bone"], {lum: 0.7});
    for (const $211 of [-1, 1]) {
      s = $211;
      $K(p.chain, p, [[[(80 + $mul(s, 10)), 112], [(80 + $mul(s, 26)), 128], [(80 + $mul(s, 18)), 154]], 7, 4, "chitin"], {tex: 0.1});
      p.chain([[(80 + $mul(s, 18)), 154], [(80 + $mul(s, 28)), 156]], 3, 2, "bone");
    }
    $K(p.ellipse, p, [82, 96, 22, 26, "chitin"], {tex: 0.12, angle: 0.2});
    for (let $214 = 0, $214e = 4; $214 < $214e; $214 += 1) {
      k = $214;
      $K(p.ellipse, p, [80, (82 + (k * 9)), (14 - k), 4, "chitin"], {bias: 0.15});
    }
    for (const $216 of [-1, 1]) {
      s = $216;
      p.chain([[(80 + $mul(s, 16)), 76], [(80 + $mul(s, 44)), 62], [(80 + $mul(s, 52)), 90]], 6, 4, "chitin");
      p.chain([[(80 + $mul(s, 52)), 90], [(80 + $mul(s, 46)), 120]], 3.5, 0.8, "bone");
      p.chain([[(80 + $mul(s, 14)), 90], [(80 + $mul(s, 30)), 100], [(80 + $mul(s, 26)), 112]], 4, 2.5, "chitin");
    }
    $K(p.ellipse, p, [80, 52, 20, 18, "chitin"], {tex: 0.1});
    $K(p.poly, p, [[[64, 46], [80, 14], [96, 46]], "chitin"], {lum: 0.5, gradx: -0.3});
    $K(p.poly, p, [[[68, 40], [80, 22], [92, 40]], "flesh"], {lum: 0.45});
    $K(p.ellipse, p, [80, 64, 12, 7, "mouth"], {lum: 0.35});
    for (let $221 = -3, $221e = 4; $221 < $221e; $221 += 1) {
      k = $221;
      $K(p.poly, p, [[[((80 + (k * 3)) - 1), 60], [((80 + (k * 3)) + 1), 60], [(80 + (k * 3)), 66]], "teeth"], {lum: 0.9});
    }
    eye(p, 70, 52, 2.5, "eyegold");
    eye(p, 90, 52, 2.5, "eyegold");
    return null;
  });
  $M._p = _p;
  _p = picture("spitter", 160, 160)((p) => {
    let s, x, y, r, i;
    mats(p);
    for (const $223 of [-1, 1]) {
      s = $223;
      for (let $224 = 0, $224e = 2; $224 < $224e; $224 += 1) {
        i = $224;
        p.chain([[(80 + $mul(s, 20)), (120 + (i * 6))], [(80 + $mul(s, (40 + (i * 10)))), 128], [(80 + $mul(s, (44 + (i * 12)))), 154]], 5, 2, "chitin");
      }
    }
    $K(p.ellipse, p, [80, 108, 40, 32, "flesh"], {tex: 0.1});
    for (const $226 of [[60, 100, 10], [96, 96, 12], [78, 120, 9]]) {
      const $227 = $u($226);
      x = $227[0];
      y = $227[1];
      r = $227[2];
      $K(p.ellipse, p, [x, y, r, $mul(r, 0.9), "acid"], {lum: 0.55});
      $K(p.ellipse, p, [$sub(x, $mul(r, 0.3)), $sub(y, $mul(r, 0.3)), $mul(r, 0.3), $mul(r, 0.3), "acid"], {lum: 0.9});
    }
    $K(p.ellipse, p, [80, 68, 20, 18, "chitin"], {tex: 0.1});
    p.chain([[80, 56], [80, 36], [88, 22]], 9, 6, "chitin");
    $K(p.ellipse, p, [90, 20, 10, 8, "mouth"], {lum: 0.3});
    $K(p.ellipse, p, [94, 18, 5, 4, "acid"], {lum: 0.85});
    eye(p, 72, 60, 2.2, "eyegold");
    eye(p, 86, 58, 2.2, "eyegold");
    return null;
  });
  $M._p = _p;
  _p = picture("broodguard", 160, 160)((p) => {
    let s, k;
    mats(p);
    for (const $233 of [-1, 1]) {
      s = $233;
      p.limb((80 + $mul(s, 20)), 116, (80 + $mul(s, 30)), 140, 12, 9, "chitin");
      p.limb((80 + $mul(s, 30)), 140, (80 + $mul(s, 28)), 154, 9, 6, "boneplate");
    }
    $K(p.ellipse, p, [80, 98, 36, 34, "chitin"], {tex: 0.1});
    for (let $235 = 0, $235e = 4; $235 < $235e; $235 += 1) {
      k = $235;
      $K(p.ellipse, p, [80, (76 + (k * 13)), (32 - (k * 3)), 7, "boneplate"], {bias: 0.1});
    }
    for (const $237 of [-1, 1]) {
      s = $237;
      $K(p.ellipse, p, [(80 + $mul(s, 36)), 66, 18, 14, "boneplate"], {tex: 0.1});
      p.chain([[(80 + $mul(s, 40)), 76], [(80 + $mul(s, 50)), 100], [(80 + $mul(s, 42)), 122]], 10, 8, "chitin");
      p.chain([[(80 + $mul(s, 42)), 122], [(80 + $mul(s, 36)), 142]], 6, 1, "bone");
    }
    $K(p.ellipse, p, [80, 50, 20, 16, "boneplate"], {tex: 0.1});
    p.ellipse(80, 60, 14, 8, "chitin");
    eye(p, 72, 52, 2.5, "eyered");
    eye(p, 88, 52, 2.5, "eyered");
    p.chain([[70, 62], [64, 72], [68, 78]], 3, 1, "bone");
    p.chain([[90, 62], [96, 72], [92, 78]], 3, 1, "bone");
    return null;
  });
  $M._p = _p;
  _p = picture("whisperer", 160, 160)((p) => {
    let s, k;
    mats(p);
    $K(p.poly, p, [[[80, 60], [50, 80], [40, 156], [120, 156], [110, 80]], "chitin"], {lum: 0.4, gradx: -0.3, tex: 0.08});
    for (const $241 of [-1, 1]) {
      s = $241;
      p.chain([[(80 + $mul(s, 22)), 80], [(80 + $mul(s, 40)), 100], [(80 + $mul(s, 34)), 124]], 5, 4, "paleskin");
      for (let $242 = 0, $242e = 4; $242 < $242e; $242 += 1) {
        k = $242;
        p.limb((80 + $mul(s, 34)), 124, (80 + $mul(s, (30 + (k * 3)))), 140, 1.2, 0.6, "paleskin");
      }
    }
    $K(p.ellipse, p, [80, 40, 30, 32, "paleskin"], {tex: 0.08});
    for (let $244 = 0, $244e = 5; $244 < $244e; $244 += 1) {
      k = $244;
      p.chain([[(58 + (k * 11)), 22], [(54 + (k * 12)), 34], [(58 + (k * 11)), 44]], 1.5, 1, "teal");
    }
    eye(p, 70, 52, 3.5, "violetglow");
    eye(p, 90, 52, 3.5, "violetglow");
    $K(p.ellipse, p, [80, 66, 6, 3, "mouth"], {lum: 0.3});
    p.shade_where(((x, y) => ((Math.pow((x - 80), 2) + Math.pow((y - 40), 2)) < 900)), 0.08, new $S(["paleskin"]));
    return null;
  });
  $M._p = _p;
  _p = picture("ravager", 160, 160)((p) => {
    let s, k, x, y, i, y0;
    mats(p);
    p.chain([[60, 120], [30, 130], [12, 112], [8, 86]], 7, 2, "chitin");
    for (const $246 of [-1, 1]) {
      s = $246;
      $K(p.chain, p, [[[(80 + $mul(s, 14)), 110], [(80 + $mul(s, 34)), 124], [(80 + $mul(s, 26)), 154]], 10, 6, "chitin"], {tex: 0.1});
    }
    $K(p.ellipse, p, [80, 92, 30, 30, "chitin"], {tex: 0.12});
    $K(p.ellipse, p, [80, 98, 16, 20, "flesh"], {tex: 0.1});
    for (const $250 of [-1, 1]) {
      s = $250;
      for (let $251 = 0, $251e = 2; $251 < $251e; $251 += 1) {
        i = $251;
        y0 = (70 + (i * 18));
        p.chain([[(80 + $mul(s, 24)), y0], [(80 + $mul(s, 54)), ((y0 - 14) + (i * 8))], [(80 + $mul(s, 66)), (y0 + 14)]], 6, 4, "chitin");
        p.chain([[(80 + $mul(s, 66)), (y0 + 14)], [(80 + $mul(s, 56)), (y0 + 44)]], 4, 0.8, "bone");
      }
    }
    $K(p.ellipse, p, [80, 50, 22, 20, "chitin"], {tex: 0.1});
    p.chain([[70, 38], [60, 18], [64, 4]], 4, 1, "boneplate");
    p.chain([[90, 38], [100, 18], [96, 4]], 4, 1, "boneplate");
    $K(p.ellipse, p, [80, 62, 14, 8, "mouth"], {lum: 0.35});
    for (let $254 = -4, $254e = 5; $254 < $254e; $254 += 1) {
      k = $254;
      $K(p.poly, p, [[[((80 + (k * 3)) - 1), 58], [((80 + (k * 3)) + 1), 58], [(80 + (k * 3)), 65]], "teeth"], {lum: 0.9});
    }
    for (const $256 of [[70, 46], [90, 46], [76, 40], [84, 40]]) {
      const $257 = $u($256);
      x = $257[0];
      y = $257[1];
      eye(p, x, y, 2, "eyered");
    }
    return null;
  });
  $M._p = _p;
  _p = picture("warden", 180, 170)((p) => {
    let s, k;
    mats(p);
    for (const $258 of [-1, 1]) {
      s = $258;
      p.limb((90 + $mul(s, 24)), 120, (90 + $mul(s, 32)), 150, 14, 12, "iron");
      $K(p.rect, p, [((90 + $mul(s, 32)) - 16), 148, 32, 20, "iron"], {lum: 0.45, gradx: -0.3});
    }
    $K(p.poly, p, [[[52, 50], [128, 50], [122, 124], [58, 124]], "iron"], {lum: 0.55, gradx: -0.4, tex: 0.06});
    $K(p.rect, p, [52, 84, 76, 8, "brass"], {lum: 0.6});
    emblem(p, 90, 70, 13);
    for (const $262 of [-1, 1]) {
      s = $262;
      $K(p.ellipse, p, [(90 + $mul(s, 50)), 54, 24, 18, "iron"], {tex: 0.06});
      $K(p.ellipse, p, [(90 + $mul(s, 50)), 54, 24, 6, "brass"], {lum: 0.55});
      p.limb((90 + $mul(s, 54)), 64, (90 + $mul(s, 62)), 104, 12, 11, "iron");
    }
    $K(p.rect, p, [138, 100, 30, 18, "iron"], {lum: 0.5});
    for (let $266 = 0, $266e = 3; $266 < $266e; $266 += 1) {
      k = $266;
      p.line((144 + (k * 8)), 118, (144 + (k * 8)), 140, "steel", 0.8, 4);
    }
    $K(p.ellipse, p, [28, 112, 14, 18, "iron"], {bias: 0.05});
    $K(p.ellipse, p, [28, 112, 8, 10, "flame"], {lum: 0.6});
    $K(p.ellipse, p, [90, 36, 22, 18, "iron"], {bias: 0.1});
    $K(p.rect, p, [74, 34, 32, 5, "shadow"], {lum: 0.0});
    eye(p, 90, 36, 3, "eyered");
    $K(p.rect, p, [60, 12, 60, 8, "brass"], {lum: 0.5});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["matriarch", 220, 180], {height: 0.84})((p) => {
    let x, y, r, s, k, i;
    mats(p);
    $K(p.ellipse, p, [150, 130, 72, 46, "flesh"], {tex: 0.1});
    for (const $273 of [[180, 120, 12], [150, 146, 10], [200, 146, 9], [126, 120, 8]]) {
      const $274 = $u($273);
      x = $274[0];
      y = $274[1];
      r = $274[2];
      $K(p.ellipse, p, [x, y, r, r, "teal"], {lum: 0.55});
      $K(p.ellipse, p, [$sub(x, $mul(r, 0.3)), $sub(y, $mul(r, 0.3)), $mul(r, 0.3), $mul(r, 0.3), "teal"], {lum: 0.95});
    }
    for (const $277 of [-1, 1]) {
      s = $277;
      for (let $278 = 0, $278e = 3; $278 < $278e; $278 += 1) {
        i = $278;
        p.chain([[(100 + $mul(s, 16)), (100 + (i * 10))], [(100 + $mul(s, (52 + (i * 8)))), (80 + (i * 16))], [(100 + $mul(s, (64 + (i * 10)))), 176]], (7 - i), 2, "chitin");
      }
    }
    $K(p.ellipse, p, [100, 96, 34, 36, "chitin"], {tex: 0.12});
    for (let $280 = 0, $280e = 5; $280 < $280e; $280 += 1) {
      k = $280;
      $K(p.ellipse, p, [100, (76 + (k * 10)), (28 - (k * 2)), 5, "chitin"], {bias: 0.15});
    }
    for (const $282 of [-1, 1]) {
      s = $282;
      p.chain([[(100 + $mul(s, 28)), 70], [(100 + $mul(s, 66)), 40], [(100 + $mul(s, 86)), 70]], 9, 6, "chitin");
      p.chain([[(100 + $mul(s, 86)), 70], [(100 + $mul(s, 78)), 112]], 6, 1, "bone");
      p.chain([[(100 + $mul(s, 24)), 90], [(100 + $mul(s, 44)), 110], [(100 + $mul(s, 36)), 132]], 5, 3, "chitin");
    }
    $K(p.ellipse, p, [100, 44, 26, 24, "chitin"], {tex: 0.1});
    $K(p.poly, p, [[[76, 36], [64, 2], [88, 26]], "boneplate"], {lum: 0.55});
    $K(p.poly, p, [[[124, 36], [136, 2], [112, 26]], "boneplate"], {lum: 0.55});
    $K(p.poly, p, [[[88, 30], [100, 0], [112, 30]], "boneplate"], {lum: 0.65});
    $K(p.ellipse, p, [100, 60, 16, 9, "mouth"], {lum: 0.35});
    for (let $288 = -5, $288e = 6; $288 < $288e; $288 += 1) {
      k = $288;
      $K(p.poly, p, [[[((100 + (k * 3)) - 1), 55], [((100 + (k * 3)) + 1), 55], [(100 + (k * 3)), 63]], "teeth"], {lum: 0.9});
    }
    for (const $290 of [[88, 44, 3.5], [112, 44, 3.5], [94, 36, 2.5], [106, 36, 2.5]]) {
      const $291 = $u($290);
      x = $291[0];
      y = $291[1];
      r = $291[2];
      eye(p, x, y, r, "violetglow");
    }
    p.circle(100, 124, 9, "brass");
    $K(p.circle, p, [100, 124, 5, "flame"], {lum: 0.85});
    return null;
  });
  $M._p = _p;
  _t = texture("hull_plate")(() => {
    return $K(plates, null, [501, "#3c4048", "#101216"], {cols: [32, 32], rows: [32, 32], grime: 0.35});
  });
  $M._t = _t;
  _t = texture("hull_frame")(() => {
    return $K(plates, null, [502, "#565c66", "#16181c"], {cols: [16, 24, 24], rows: [20, 22, 22], grime: 0.3, jitter: 0.05});
  });
  $M._t = _t;
  _p = picture("vigil_icon", 64, 64)((p) => {
    mats(p);
    $K(p.rect, p, [2, 2, 60, 60, "iron"], {lum: 0.3});
    $K(p.rect, p, [2, 2, 60, 3, "redtrim"], {lum: 0.6});
    emblem(p, 32, 32, 26);
    return null;
  });
  $M._p = _p;
  _p = picture("vigil_ornament", 44, 40)((p) => {
    mats(p);
    emblem(p, 22, 20, 17);
    return null;
  });
  $M._p = _p;
  marine = $f((p, cx = 80, armour = "iron", trim = "redtrim", helm = true, weapon = "rifle") => {
    let s;
    for (const $295 of [-1, 1]) {
      s = $295;
      p.limb($add(cx, $mul(s, 16)), 112, $add(cx, $mul(s, 20)), 136, 13, 12, armour);
      p.limb($add(cx, $mul(s, 20)), 136, $add(cx, $mul(s, 20)), 152, 12, 11, armour);
      $K(p.rect, p, [($add(cx, $mul(s, 20)) - 13), 148, 26, 10, armour], {lum: 0.4});
    }
    $K(p.poly, p, [[[(cx - 30), 54], [(cx + 30), 54], [(cx + 26), 116], [(cx - 26), 116]], armour], {lum: 0.55, gradx: -0.4, tex: 0.05});
    $K(p.rect, p, [(cx - 26), 104, 52, 8, trim], {lum: 0.5});
    emblem(p, cx, 76, 12);
    for (const $299 of [-1, 1]) {
      s = $299;
      $K(p.ellipse, p, [$add(cx, $mul(s, 38)), 58, 22, 18, armour], {tex: 0.05});
      $K(p.ellipse, p, [$add(cx, $mul(s, 38)), 50, 20, 8, trim], {lum: 0.55});
      p.limb($add(cx, $mul(s, 42)), 70, $add(cx, $mul(s, 40)), 102, 12, 11, armour);
    }
    if ((weapon === "rifle")) {
      $K(p.rect, p, [(cx - 30), 92, 70, 12, "iron"], {lum: 0.45, gradx: 0.3});
      $K(p.rect, p, [(cx + 40), 95, 26, 6, "iron"], {lum: 0.65});
      $K(p.rect, p, [(cx - 6), 104, 10, 14, "iron"], {lum: 0.35});
      p.circle((cx - 40), 102, 9, armour);
      p.circle((cx + 40), 100, 9, armour);
    }
    p.limb(cx, 46, cx, 56, 9, 9, armour);
    if ($T(helm)) {
      $K(p.ellipse, p, [cx, 34, 18, 20, armour], {bias: 0.1, tex: 0.04});
      $K(p.rect, p, [(cx - 13), 30, 26, 6, "shadow"], {lum: 0.0});
      $K(p.rect, p, [(cx - 12), 31, 24, 3, "eyecyan"], {lum: 0.75});
      $K(p.rect, p, [(cx - 2), 14, 4, 18, trim], {lum: 0.6});
    }
    return null;
  }, ["p", "cx", "armour", "trim", "helm", "weapon"]);
  $M.marine = marine;
  _p = picture("marine", 160, 160)((p) => {
    mats(p);
    marine(p);
    return null;
  });
  $M._p = _p;
  _p = picture("title", 200, 180)((p) => {
    let k;
    mats(p);
    $K(p.rect, p, [0, 0, 200, 180, "shadow"], {lum: 0.05});
    for (let $310 = 0, $310e = 20; $310 < $310e; $310 += 1) {
      k = $310;
      $K(p.circle, p, [$modn((k * 53), 200), $modn((k * 37), 120), 0.8, "white"], {lum: 0.9});
    }
    $K(p.circle, p, [160, 40, 28, "blue"], {lum: 0.3});
    $K(marine, null, [p], {cx: 100});
    p.limb(160, 160, 160, 10, 2.5, 2.5, "iron");
    $K(p.poly, p, [[[162, 12], [196, 16], [194, 60], [180, 52], [162, 58]], "redtrim"], {lum: 0.55, gradx: -0.3});
    emblem(p, 178, 34, 10);
    return null;
  });
  $M._p = _p;
  _p = picture("castellan")((p) => {
    let s;
    mats(p);
    $K(person, null, [p], {skin: "paleskin", robe: "iron", trim: "brass", hair: "greyhair", beard: null, bald: false, eyes: "eyecyan", mustache: true});
    for (const $314 of [-1, 1]) {
      s = $314;
      $K(p.ellipse, p, [(80 + $mul(s, 44)), 112, 20, 14, "iron"], {tex: 0.05});
      $K(p.ellipse, p, [(80 + $mul(s, 44)), 106, 18, 6, "redtrim"], {lum: 0.55});
    }
    emblem(p, 80, 134, 10);
    $K(p.ellipse, p, [72, 62, 5, 4, "eyered"], {lum: 0.85});
    return null;
  });
  $M._p = _p;
  _p = picture("quartermaster")((p) => {
    mats(p);
    $K(person, null, [p], {skin: "darkskin", robe: "iron", trim: null, apron: "leather", bald: true, beard: "greyhair", eyes: "blue"});
    $K(p.rect, p, [110, 104, 34, 10, "iron"], {lum: 0.5, gradx: 0.3});
    $K(p.rect, p, [140, 106, 16, 5, "iron"], {lum: 0.7});
    return null;
  });
  $M._p = _p;
  _p = picture("sister")((p) => {
    mats(p);
    $K(person, null, [p], {skin: "skin", robe: "white", trim: "crimson", hood: true, eyes: "leaf"});
    $K(p.rect, p, [68, 112, 24, 8, "crimson"], {lum: 0.6});
    $K(p.rect, p, [76, 104, 8, 24, "crimson"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = picture("steward")((p) => {
    mats(p);
    $K(person, null, [p], {skin: "skin", robe: "cloth", trim: null, hair: "hair", bald: false, eyes: "blue", mustache: false});
    $K(p.rect, p, [60, 100, 40, 6, "redtrim"], {lum: 0.5});
    return null;
  });
  $M._p = _p;
  _p = picture("archivist")((p) => {
    mats(p);
    $K(person, null, [p], {skin: "paleskin", robe: "purple", trim: "brass", hood: true, eyes: "eyegreen"});
    p.circle(72, 62, 7, "brass");
    $K(p.circle, p, [72, 62, 5, "eyegreen"], {lum: 0.8});
    p.limb(62, 70, 46, 90, 1.5, 1.5, "brass");
    $K(p.rect, p, [112, 112, 30, 22, "white"], {lum: 0.7});
    return null;
  });
  $M._p = _p;
  _pilgrim = (seed = 701) => {
    let px, rng, k, x, x0, y0, y;
    px = $K(plates, null, [seed, "#9a8e78", "#2a241c"], {cols: [32, 32], rows: [36, 28], grime: 0.4, rust: "#6a3a18"});
    rng = random.Random(seed);
    for (let $325 = 0, $325e = 3; $325 < $325e; $325 += 1) {
      k = $325;
      x0 = rng.randint(4, 50);
      y0 = rng.randint(4, 20);
      for (let $326 = y0, $326e = $add(y0, rng.randint(16, 30)); $326 < $326e; $326 += 1) {
        y = $326;
        for (let $327 = x0, $327e = (x0 + 6); $327 < $327e; $327 += 1) {
          x = $327;
          if ($lt(y, T)) {
            $set(px, ($mul(y, T) + x), mix("#e8dcb8", "#a89870", $mul(rng.random(), 0.4)));
          }
        }
      }
      for (let $328 = (y0 + 2), $328e = $min2(T, (y0 + 26)); $328 < $328e; $328 += 3) {
        y = $328;
        for (let $329 = (x0 + 1), $329e = (x0 + 5); $329 < $329e; $329 += 1) {
          x = $329;
          if (((rng.random() < 0.6) && $lt(y, T))) {
            $set(px, ($mul(y, T) + x), rgb("#3a2a1a"));
          }
        }
      }
    }
    for (let $330 = 0, $330e = T; $330 < $330e; $330 += 1) {
      x = $330;
      for (const $331 of [58, 59]) {
        y = $331;
        $set(px, ($mul(y, T) + x), rgb("#8a1a14"));
      }
    }
    return px;
  };
  $M._pilgrim = _pilgrim;
  _t = texture("pilgrim_wall")(() => {
    return _pilgrim();
  });
  $M._t = _t;
  _t = texture("pilgrim_shrine")(() => {
    let px, p, x, out;
    px = _pilgrim(702);
    p = P(41);
    $K(p.rect, p, [18, 10, 28, 36, "shadow"], {lum: 0.1});
    $K(p.ellipse, p, [32, 26, 8, 10, "gold"], {bias: 0.1});
    $K(p.rect, p, [28, 30, 8, 14, "white"], {lum: 0.75});
    for (const $335 of [20, 26, 38, 44]) {
      x = $335;
      $K(p.rect, p, [(x - 1), 40, 2.5, 6, "white"], {lum: 0.85});
      $K(p.ellipse, p, [x, 38, 1.2, 2, "flame"], {lum: 0.95});
    }
    p.glow.add("flame");
    out = overlay(px, p);
    glow_at(out, 32, 36, 22, "#ffb050", 0.3);
    return out;
  });
  $M._t = _t;
  _t = texture("pilgrim_door")(() => {
    return $K(bulkhead_door, null, [_pilgrim(703)], {hazard: false, seed: 42});
  });
  $M._t = _t;
  _t = texture("pilgrim_locked")(() => {
    return $K(bulkhead_door, null, [_pilgrim(704)], {hazard: false, locked: true, seed: 43});
  });
  $M._t = _t;
  _t = texture("pilgrim_floor")(() => {
    let px, rng, y, x, edge, c;
    px = $b.list(tx.get("vow_floor"));
    rng = random.Random(44);
    for (let $338 = 0, $338e = T; $338 < $338e; $338 += 1) {
      y = $338;
      for (let $339 = 14, $339e = 50; $339 < $339e; $339 += 1) {
        x = $339;
        edge = (x === 14 || x === 15 || x === 48 || x === 49);
        c = ($T(edge) ? "#c8a040" : "#7a1a18");
        $set(px, ($mul(y, T) + x), scale(c, (0.75 + $mul(0.35, rng.random()))));
      }
    }
    return px;
  });
  $M._t = _t;
  _t = texture("mercy_airlock")(() => {
    let px, p;
    px = _wreck(705);
    stripes(px, 0, 6);
    p = P(45);
    $K(p.circle, p, [32, 34, 22, "iron"], {bias: 0.05});
    $K(p.circle, p, [32, 34, 17, "shadow"], {lum: 0.1});
    $K(p.rect, p, [20, 30, 24, 8, "gold"], {lum: 0.6});
    $K(p.circle, p, [32, 10, 2.5, "eyegold"], {lum: 0.9});
    return overlay(px, p);
  });
  $M._t = _t;
  _p = $K(picture, null, ["novice", 48, 124], {height: 0.6})((p) => {
    mats(p);
    $K(standing, null, [p, 24, "white"], {hair: "blond", hood: false});
    $K(p.rect, p, [20, 50, 8, 3, "crimson"], {lum: 0.6});
    $K(p.rect, p, [22.5, 46, 3, 12, "crimson"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["shipwright", 48, 124], {height: 0.62})((p) => {
    mats(p);
    $K(standing, null, [p, 24, "iron"], {skin: "darkskin", hair: "black", apron: "leather"});
    $K(p.rect, p, [30, 62, 12, 6, "brass"], {lum: 0.6});
    return null;
  });
  $M._p = _p;
  _p = $K(picture, null, ["pilgrim", 48, 124], {height: 0.6})((p) => {
    mats(p);
    $K(standing, null, [p, 24, "cloth"], {hood: true});
    p.circle(24, 60, 3, "brass");
    return null;
  });
  $M._p = _p;
  _p = picture("edda_face")((p) => {
    mats(p);
    $K(person, null, [p], {robe: "white", trim: "crimson", hair: "blond", eyes: "blue"});
    return null;
  });
  $M._p = _p;
  _p = picture("corra_face")((p) => {
    mats(p);
    $K(person, null, [p], {skin: "darkskin", robe: "iron", trim: null, apron: "leather", hair: "black", eyes: "leaf"});
    p.circle(70, 62, 6, "brass");
    $K(p.circle, p, [70, 62, 4, "eyegold"], {lum: 0.8});
    return null;
  });
  $M._p = _p;
  _p = picture("ilse_face")((p) => {
    mats(p);
    $K(person, null, [p], {robe: "cloth", trim: null, hood: true, eyes: "leaf"});
    p.circle(80, 124, 6, "brass");
    return null;
  });
  $M._p = _p;
  _p = picture("captain", 160, 160)((p) => {
    let s, k;
    mats(p);
    for (const $348 of [-1, 1]) {
      s = $348;
      p.limb((80 + $mul(s, 12)), 108, (80 + $mul(s, 14)), 134, 9, 8, "black");
      p.limb((80 + $mul(s, 14)), 134, (80 + $mul(s, 13)), 152, 8, 7, "leather");
      p.ellipse((80 + $mul(s, 14)), 154, 10, 4, "leather");
    }
    $K(p.poly, p, [[[52, 50], [108, 50], [114, 130], [46, 130]], "crimson"], {lum: 0.45, gradx: -0.3, tex: 0.06});
    for (let $350 = 0, $350e = 4; $350 < $350e; $350 += 1) {
      k = $350;
      $K(p.circle, p, [72, (62 + (k * 10)), 2, "brass"], {lum: 0.8});
      $K(p.circle, p, [88, (62 + (k * 10)), 2, "brass"], {lum: 0.8});
    }
    for (const $353 of [-1, 1]) {
      s = $353;
      $K(p.ellipse, p, [(80 + $mul(s, 30)), 54, 14, 8, "brass"], {tex: 0.05});
    }
    $K(p.ellipse, p, [100, 84, 18, 26, "chitin"], {tex: 0.12});
    for (let $356 = 0, $356e = 3; $356 < $356e; $356 += 1) {
      k = $356;
      $K(p.circle, p, [(96 + (k * 5)), (78 + (k * 7)), 3, "teal"], {lum: 0.7});
    }
    p.chain([[56, 56], [44, 82], [48, 104]], 8, 6, "crimson");
    p.circle(48, 108, 6, "paleskin");
    p.line(46, 108, 30, 140, "steel", 0.8, 3);
    p.chain([[106, 56], [126, 74], [140, 66]], 9, 7, "chitin");
    p.chain([[140, 66], [152, 44], [154, 22]], 6, 1.5, "bone");
    p.limb(80, 44, 80, 52, 7, 7, "paleskin");
    $K(p.ellipse, p, [80, 32, 16, 18, "paleskin"], {tex: 0.1});
    $K(p.ellipse, p, [90, 26, 10, 12, "chitin"], {tex: 0.1});
    $K(p.rect, p, [62, 12, 36, 8, "black"], {lum: 0.4});
    $K(p.rect, p, [58, 18, 44, 4, "black"], {lum: 0.3});
    p.circle(80, 15, 3, "brass");
    eye(p, 73, 32, 2.6, "teal");
    eye(p, 87, 34, 2.2, "teal");
    $K(p.ellipse, p, [78, 44, 6, 3, "mouth"], {lum: 0.3});
    return null;
  });
  $M._p = _p;
}
