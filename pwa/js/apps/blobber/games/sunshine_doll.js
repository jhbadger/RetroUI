// Written by tools/port_blobber.py from the Python Blobber's sunshine_doll.py: change that instead.
import { $D, $K, $S, $T, $add, $b, $bits, $d, $del, $dict, $eq, $f, $fmt, $fmt1, $get, $gt, $in, $min2, $mod, $modn, $mul, $n, $set, $slice, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let D, Figure, box, ellipse, flare, legs, feet, mirror, shade, blend, rgb, ITEMS, R, ORDER, EMBLEMS, SKINS, HAIRS, EYES, LOOKS, DEFAULT, SHAPES, shape, fill, emblem, brief, scoop, _body, _waist, leotard, longleo, strapless, twopiece, bodysuit, tunic, jumpsuit, uniform, robe, scale, kevlar, armour, trench, sundress, gown, business, tee, tights, leggings, fishnets, stripes, trousers, skirt, pleats, tiger, vines, plated, _shoe, pumps, _boot, knee, combat, sandals, sneakers, skates, jet, _glove, claws, bracelets, fists, _clasp, _cape, flag, scarf, leaf, coat, wings, jetpack, domino, cowl, catears, tiara, visor, tophat, witch, nursecap, helmet, wreath, sunhat, shades, sash, buckle, tail, utility, chain, staff, orbstaff, raygun, shield, lasso, wrench, megaphone, umbrella, syringe, hydrant, watch, pendant, goggles, bag, pack, camera, BY_KIND, HIDES_HAIR, rip, layers, ROOM, _seen, rows, pieces_of, LACQUER, waxen, look_of, _images, doll, backdrop, WARDROBE, info, problem;
  D = $req("doll");
  $M.D = D;
  Figure = $req("doll").Figure;
  box = $req("doll").box;
  ellipse = $req("doll").ellipse;
  flare = $req("doll").flare;
  legs = $req("doll").legs;
  feet = $req("doll").feet;
  mirror = $req("doll").mirror;
  shade = $req("doll").shade;
  blend = $req("doll").blend;
  $M.Figure = Figure;
  $M.box = box;
  $M.ellipse = ellipse;
  $M.flare = flare;
  $M.legs = legs;
  $M.feet = feet;
  $M.mirror = mirror;
  $M.shade = shade;
  $M.blend = blend;
  rgb = $req("gfx").rgb;
  $M.rgb = rgb;
  ITEMS = $req("rules").ITEMS;
  $M.ITEMS = ITEMS;
  R = $req("sunshine_rules");
  $M.R = R;
  ORDER = ["behind", "cape", "hairback", "skin", "under", "legs", "boots", "suit", "emblem", "skirt", "over", "belt", "gizmo", "clasp", "gloves", "face", "mask", "hairfront", "hat", "held"];
  $M.ORDER = ORDER;
  EMBLEMS = $d(["star", "...#.../..###../#######/.#####./.##.##.", "bolt", "...##../..##.../.####../...##../..#....", "heart", ".##.##./#######/.#####./..###../...#...", "sun", "#..#..#/..###../#######/..###../#..#..#", "moon", "..###../.##..../.##..../.##..../..###..", "paw", ".#.#.#./......./..###../.#####./.##.##.", "cross", "..###../..###../#######/..###../..###..", "flower", "..#.#../.#####./..###../.#####./..#.#..", "orange", "....##./..###../.#####./.#####./..###..", "rose", "..##.../.####../.###.../..#.#../..##..."]);
  $M.EMBLEMS = EMBLEMS;
  SKINS = [["#f8dcc4", "Porcelain"], ["#f0c8a8", "Fair"], ["#dca880", "Tan"], ["#c08858", "Olive"], ["#98603c", "Brown"], ["#6a4028", "Deep"], ["#a8d890", "Green"], ["#b0a8e8", "Lilac"]];
  $M.SKINS = SKINS;
  HAIRS = [["#22202a", "Black"], ["#5a3420", "Brown"], ["#8a3a1c", "Auburn"], ["#d8602c", "Ginger"], ["#f0cc60", "Blonde"], ["#f4f0e0", "Platinum"], ["#b0b0b8", "Silver"], ["#4870e0", "Blue"], ["#4ab050", "Green"], ["#e868a8", "Pink"], ["#7848b0", "Violet"]];
  $M.HAIRS = HAIRS;
  EYES = [["#6a3a22", "Brown"], ["#3868d0", "Blue"], ["#2a8a4a", "Green"], ["#707888", "Grey"], ["#c89020", "Amber"], ["#8040c0", "Violet"]];
  $M.EYES = EYES;
  LOOKS = [["build", "Build", [["statuesque", "Statuesque"], ["petite", "Petite"], ["athletic", "Athletic"], ["curvy", "Curvy"], ["mighty", "Mighty"]]], ["skin", "Skin", SKINS], ["hair", "Hair", HAIRS], ["hairdo", "Hairdo", [["long", "Long"], ["bob", "Bob"], ["ponytail", "Ponytail"], ["pixie", "Pixie"], ["curls", "Curls"], ["bun", "Bun"], ["braids", "Braids"], ["big", "Big (1994)"]]], ["eyes", "Eyes", EYES], ["emblem", "Emblem", $add([["none", "None"]], (($1) => {
    const $r = [];
    let k;
    for (const $2 of $1) {
      k = $2;
      $r.push([k, $n.capitalize(k)]);
    }
    return $r;
  })(EMBLEMS))]];
  $M.LOOKS = LOOKS;
  DEFAULT = $d(["build", "statuesque", "skin", "#f0c8a8", "hair", "#5a3420", "hairdo", "long", "eyes", "#3868d0", "emblem", "star"]);
  $M.DEFAULT = DEFAULT;
  SHAPES = $d([]);
  $M.SHAPES = SHAPES;
  shape = (fn) => {
    $set(SHAPES, $n.strip(fn.$called, "_"), fn);
    return fn;
  };
  $M.shape = shape;
  fill = (px, col) => {
    return (($3) => {
      const $r = new $D();
      let q;
      for (const $4 of $3) {
        q = $4;
        $r.set(q, col);
      }
      return $r;
    })(px);
  };
  $M.fill = fill;
  emblem = (name, col, cy = 29) => {
    let rows;
    rows = EMBLEMS.get(name);
    if (!$T(rows)) {
      return $d([]);
    }
    return (($5) => {
      const $r = new $D();
      let y, r, x, ch;
      for (const $6 of $5) {
        const $7 = $u($6);
        y = $7[0];
        r = $7[1];
        { let $8n = 0; for (const $8 of r) {
          x = $8n++;
          ch = $8;
          if (!((ch === "#"))) continue;
          $r.set([((17 + x) - ((x < 4) ? 0 : 0)), ((cy - 2) + y)], col);
        } }
      }
      return $r;
    })($b.enumerate($n.split(rows, "/")));
  };
  $M.emblem = emblem;
  brief = (f, y0 = 42, cut = 46) => {
    let out, y, w;
    out = new $S();
    for (let $9 = y0, $9e = (cut + 1); $9 < $9e; $9 += 1) {
      y = $9;
      w = Math.max(2, $b.round((f.half(42) - ((y - y0) * 1.6))));
      out = $bits("|=", out, (() => {
        const $r = new $S();
        let x;
        for (let $11 = (20 - w), $11e = (20 + w); $11 < $11e; $11 += 1) {
          x = $11;
          $r.add([x, y]);
        }
        return $r;
      })());
    }
    return out;
  };
  $M.brief = brief;
  scoop = (px, deep = 3, wide = 3.5) => {
    return $sub(px, ellipse(20, 23, wide, deep));
  };
  $M.scoop = scoop;
  _body = (f, sleeves = null, neck = true) => {
    let px;
    px = $bits("|", f.torso(23, 41), brief(f));
    if ($T(neck)) {
      px = scoop(px);
    }
    if ($T(sleeves)) {
      px = $bits("|=", px, f.arms(24, sleeves));
    }
    return px;
  };
  $M._body = _body;
  _waist = (f, col) => {
    return fill($bits("|", f.torso(34, 34), f.torso(35, 35)), col);
  };
  $M._waist = _waist;
  leotard = shape($shell.called((f, a, b) => {
    let d;
    d = fill(_body(f), a);
    d.update(_waist(f, b));
    return [["suit", d]];
  }, "leotard"));
  $M.leotard = leotard;
  longleo = shape($shell.called((f, a, b) => {
    let d;
    d = fill(_body(f, 42), a);
    d.update(fill($sub(f.torso(24, 25), ellipse(20, 23, 3.5, 3)), b));
    d.update(fill(f.arms(41, 42), b));
    return [["suit", d]];
  }, "longleo"));
  $M.longleo = longleo;
  strapless = shape($shell.called((f, a, b) => {
    let d, y;
    d = fill($sub($bits("|", f.torso(27, 41), brief(f)), ellipse(20, 26, 2, 2)), a);
    for (let $12 = 29, $12e = 42; $12 < $12e; $12 += 2) {
      y = $12;
      {
        const $13 = b;
        $set(d, [19, y], $13);
        $set(d, [20, y], $13);
      }
    }
    d.update(fill($sub(f.torso(27, 27), box(18, 27, 21, 27)), b));
    return [["suit", d]];
  }, "strapless"));
  $M.strapless = strapless;
  twopiece = shape($shell.called((f, a, b) => {
    let d, low;
    d = fill(scoop(f.torso(23, 31)), a);
    d.update(fill(f.torso(31, 31), b));
    low = $bits("|", f.torso(38, 44), legs(45, 47));
    d.update(fill(low, a));
    d.update(fill(f.torso(38, 38), b));
    return [["suit", d]];
  }, "twopiece"));
  $M.twopiece = twopiece;
  bodysuit = shape($shell.called((f, a, b) => {
    let low, d;
    low = fill($bits("|", f.torso(43, 44), legs(45, 67)), a);
    d = fill($bits("|", f.torso(23, 44), f.arms(24, 43)), a);
    d.update((($14) => {
      const $r = new $D();
      let x, y;
      for (const $15 of $14) {
        const $16 = $u($15);
        x = $16[0];
        y = $16[1];
        if (!(((Math.abs((x - 19.5)) > (f.half(y) - 2.2)) && (y > 26)))) continue;
        $r.set([x, y], b);
      }
      return $r;
    })(f.torso(23, 44)));
    low.update((($17) => {
      const $r = new $D();
      let x, y;
      for (const $18 of $17) {
        const $19 = $u($18);
        x = $19[0];
        y = $19[1];
        if (!((!$in([x, y], legs(45, 67, -1)) && (Math.abs((x - 19.5)) > 4)))) continue;
        $r.set([x, y], b);
      }
      return $r;
    })(legs(45, 67)));
    return [["legs", low], ["suit", d]];
  }, "bodysuit"));
  $M.bodysuit = bodysuit;
  tunic = shape($shell.called((f, a, b) => {
    let d, x, sk;
    d = fill($bits("|", scoop(f.torso(23, 44)), f.arms(24, 27)), a);
    for (let $20 = 14, $20e = 27; $20 < $20e; $20 += 1) {
      x = $20;
      $set(d, [x, (24 + Math.floor((x - 14) / 2))], b);
    }
    sk = fill(flare(38, 49, 7, 10), a);
    sk.update(fill(flare(49, 49, 10, 10), b));
    d.update(_waist(f, b));
    return [["suit", d], ["skirt", sk]];
  }, "tunic"));
  $M.tunic = tunic;
  jumpsuit = shape($shell.called((f, a, b) => {
    let d, low, y;
    d = fill($bits("|", f.torso(23, 44, 1), f.arms(24, 42)), a);
    low = fill($bits("|", f.torso(43, 44), legs(45, 66, 1)), a);
    for (let $21 = 24, $21e = 44; $21 < $21e; $21 += 1) {
      y = $21;
      $set(d, [19, y], b);
    }
    d.update(fill($bits("|", $bits("|", box(23, 28, 26, 28), box(13, 40, 16, 40)), box(23, 40, 26, 40)), b));
    d.update(_waist(f, b));
    return [["legs", low], ["suit", d]];
  }, "jumpsuit"));
  $M.jumpsuit = jumpsuit;
  uniform = shape($shell.called((f, a, b) => {
    let d, sk, px, y, x;
    d = fill($bits("|", scoop(f.torso(23, 44), 4, 2.5), f.arms(24, 29)), a);
    sk = fill(flare(37, 51, 7, 10), a);
    for (const $22 of [d, sk]) {
      px = $22;
      for (const $23 of $b.list(px)) {
        const $24 = $u($23);
        x = $24[0];
        y = $24[1];
        if (((Math.abs((x - 19.5)) > 3.6) && ($mod(x, 2) === 0))) {
          $set(px, [x, y], blend(b, a, 0.25));
        }
      }
    }
    for (let $25 = 36, $25e = 50; $25 < $25e; $25 += 1) {
      y = $25;
      for (let $26 = 16, $26e = 24; $26 < $26e; $26 += 1) {
        x = $26;
        $set(sk, [x, y], a);
      }
    }
    d.update(fill(f.arms(29, 29), b));
    d.update(_waist(f, b));
    return [["suit", d], ["skirt", sk]];
  }, "uniform"));
  $M.uniform = uniform;
  robe = shape($shell.called((f, a, b) => {
    let d, sk, y, arm, x;
    d = fill(scoop(f.torso(23, 44, 1), 5, 2.5), a);
    sk = fill(flare(36, 65, 7, 11), a);
    for (let $27 = 37, $27e = 66; $27 < $27e; $27 += 1) {
      y = $27;
      for (const $28 of [19, 20]) {
        x = $28;
        $set(sk, [x, y], b);
      }
    }
    sk.update(fill(flare(65, 65, 11, 11), b));
    arm = $bits("|", f.arms(24, 34), f.arms(35, 41, 1));
    d.update(fill(arm, a));
    d.update(fill(f.arms(41, 41, 1), b));
    d.update(_waist(f, b));
    return [["suit", d], ["skirt", sk]];
  }, "robe"));
  $M.robe = robe;
  scale = shape($shell.called((f, a, b) => {
    let d, x, y;
    d = fill($bits("|", _body(f), f.arms(24, 27, 1)), a);
    for (const $29 of $b.list(d)) {
      const $30 = $u($29);
      x = $30[0];
      y = $30[1];
      if ((($modn((x + (Math.floor(y / 2) * 2)), 4) === 0) && $T($mod(y, 2)))) {
        $set(d, [x, y], shade(a, 0.7));
      } else if ((($modn((x + (Math.floor(y / 2) * 2)), 4) === 2) && ($mod(y, 2) === 0))) {
        $set(d, [x, y], blend(a, "#ffffff", 0.35));
      }
    }
    d.update(_waist(f, b));
    return [["suit", d]];
  }, "scale"));
  $M.scale = scale;
  kevlar = shape($shell.called((f, a, b) => {
    let d, low, y;
    d = fill($bits("|", f.torso(23, 44), f.arms(24, 43)), b);
    low = fill($bits("|", f.torso(43, 44), legs()), b);
    d.update(fill($sub(f.torso(25, 32, 0), box(19, 25, 20, 32)), a));
    for (const $31 of [34, 37, 40]) {
      y = $31;
      d.update(fill($sub(f.torso(y, (y + 1)), box(19, y, 20, (y + 1))), a));
    }
    d.update(fill(f.arms(24, 28, 1), a));
    low.update(fill(legs(47, 53), a));
    return [["legs", low], ["suit", d]];
  }, "kevlar"));
  $M.kevlar = kevlar;
  armour = shape($shell.called((f, a, b) => {
    let d, pads, low, shoe;
    d = fill(f.torso(23, 44, 1), a);
    d.update(fill(f.arms(29, 38), b));
    d.update(fill(f.arms(36, 45, 1), a));
    pads = mirror(ellipse(((20 - f.half(25)) - 1.5), 26, 4, 3.6));
    d.update(fill(pads, a));
    d.update(fill(f.torso(33, 36, 1), b));
    d.update(fill(ellipse(20, 29, 2.6, 2.6), "#c0f8ff"));
    low = fill(legs(45, 67), b);
    low.update(fill(legs(57, 67, 1), a));
    low.update(fill(legs(46, 52, 1), a));
    shoe = fill($bits("|", box(14, 66, 18, 69), box(21, 66, 25, 69)), a);
    return [["legs", low], ["suit", d], ["under", shoe]];
  }, "armour"));
  $M.armour = armour;
  trench = shape($shell.called((f, a, b) => {
    let d, sk, y, k, x;
    d = fill($bits("|", f.torso(23, 44, 1), f.arms(24, 43, 0)), a);
    sk = fill(flare(37, 58, 8, 10), a);
    for (let $32 = 24, $32e = 58; $32 < $32e; $32 += 1) {
      y = $32;
      $set(((y < 37) ? d : sk), [20, y], shade(a, 0.65));
    }
    for (let $33 = 0, $33e = 5; $33 < $33e; $33 += 1) {
      k = $33;
      for (const $34 of [(17 - Math.floor(k / 2)), (22 + Math.floor(k / 2))]) {
        x = $34;
        {
          const $35 = shade(a, 0.8);
          $set(d, [x, (24 + k)], $35);
          $set(d, [(x + 1), (24 + k)], $35);
        }
      }
    }
    for (const $36 of [29, 33, 40, 45]) {
      y = $36;
      $set(((y < 37) ? d : sk), [17, y], b);
      $set(((y < 37) ? d : sk), [23, y], b);
    }
    d.update(fill(f.torso(34, 35, 1), b));
    return [["suit", d], ["skirt", sk]];
  }, "trench"));
  $M.trench = trench;
  sundress = shape($shell.called((f, a, b) => {
    let d, sk, x, y;
    d = fill(f.torso(27, 38), a);
    d.update(fill($bits("|", box(15, 24, 16, 27), box(23, 24, 24, 27)), a));
    sk = fill(flare(36, 53, 6, 12), a);
    for (const $37 of $b.list(sk)) {
      const $38 = $u($37);
      x = $38[0];
      y = $38[1];
      if (($mod($add($mul(x, 3), $mul(y, 5)), 17) === 0)) {
        $set(sk, [x, y], b);
      }
    }
    sk.update(fill(flare(53, 53, 12, 12), b));
    d.update(_waist(f, b));
    return [["suit", d], ["skirt", sk]];
  }, "sundress"));
  $M.sundress = sundress;
  gown = shape($shell.called((f, a, b) => {
    let d, sk, y, x, w;
    d = fill($sub(f.torso(26, 40), ellipse(20, 25, 2.5, 3)), a);
    sk = new $S();
    for (let $39 = 37, $39e = 69; $39 < $39e; $39 += 1) {
      y = $39;
      w = ((y < 52) ? f.half($min2(44, y)) : (6 + Math.floor((y - 52) / 2)));
      sk = $bits("|=", sk, (() => {
        const $r = new $S();
        let x;
        for (let $41 = (20 - w), $41e = (20 + w); $41 < $41e; $41 += 1) {
          x = $41;
          $r.add([x, y]);
        }
        return $r;
      })());
    }
    sk = fill(sk, a);
    for (let $42 = 50, $42e = 68; $42 < $42e; $42 += 1) {
      y = $42;
      $n.pop(sk, [23, y], null);
      if ((y > 56)) {
        $n.pop(sk, [24, y], null);
      }
    }
    for (const $43 of $b.list(d)) {
      const $44 = $u($43);
      x = $44[0];
      y = $44[1];
      if (($mod($add(x, y), 5) === 0)) {
        $set(d, [x, y], b);
      }
    }
    return [["suit", d], ["skirt", sk]];
  }, "gown"));
  $M.gown = gown;
  business = shape($shell.called((f, a, b) => {
    let d, k, sk, x;
    d = fill($bits("|", f.torso(23, 41, 1), f.arms(24, 43)), a);
    d.update(fill(mirror(box(((20 - f.half(25)) - 3), 23, ((20 - f.half(25)) + 1), 25)), a));
    for (let $45 = 0, $45e = 8; $45 < $45e; $45 += 1) {
      k = $45;
      for (let $46 = (17 + Math.floor(k / 2)), $46e = (23 - Math.floor(k / 2)); $46 < $46e; $46 += 1) {
        x = $46;
        $set(d, [x, (23 + k)], b);
      }
    }
    {
      const $47 = b;
      $set(d, [20, 34], $47);
      $set(d, [20, 37], $47);
    }
    sk = fill(flare(41, 53, 8, 7), shade(a, 0.9));
    return [["suit", d], ["skirt", sk]];
  }, "business"));
  $M.business = business;
  tee = shape($shell.called((f, a, b) => {
    let d, low;
    d = fill($bits("|", scoop(f.torso(23, 41), 2), f.arms(24, 30, 0)), a);
    low = fill($bits("|", f.torso(41, 44), $sub(legs(45, 51, 1), box(19, 46, 20, 51))), b);
    return [["legs", low], ["suit", d]];
  }, "tee"));
  $M.tee = tee;
  tights = shape($shell.called((f, a, b) => {
    return [["legs", fill($bits("|", $bits("|", legs(), feet()), f.torso(42, 44)), a)]];
  }, "tights"));
  $M.tights = tights;
  {
    const $48 = $get(SHAPES, "tights");
    leggings = $48;
    $set(SHAPES, "leggings", $48);
  }
  $M.leggings = leggings;
  fishnets = shape($shell.called((f, a, b) => {
    let d, x, y;
    d = $d([]);
    for (const $49 of $bits("|", legs(), f.torso(42, 44))) {
      const $50 = $u($49);
      x = $50[0];
      y = $50[1];
      if ((($mod($add(x, y), 3) === 0) || ($mod($sub(x, y), 3) === 0))) {
        $set(d, [x, y], a);
      }
    }
    return [["legs", d]];
  }, "fishnets"));
  $M.fishnets = fishnets;
  stripes = shape($shell.called((f, a, b) => {
    return [["legs", (($51) => {
      const $r = new $D();
      let x, y;
      for (const $52 of $51) {
        const $53 = $u($52);
        x = $53[0];
        y = $53[1];
        $r.set([x, y], ($modn(Math.floor(y / 3), 2) ? a : b));
      }
      return $r;
    })($bits("|", legs(48), feet()))]];
  }, "stripes"));
  $M.stripes = stripes;
  trousers = shape($shell.called((f, a, b) => {
    let d, y;
    d = fill($bits("|", f.torso(39, 44), legs(45, 67, 1)), a);
    for (let $54 = 46, $54e = 67; $54 < $54e; $54 += 1) {
      y = $54;
      {
        const $55 = shade(a, 1.2);
        $set(d, [17, y], $55);
        $set(d, [22, y], $55);
      }
    }
    return [["legs", d]];
  }, "trousers"));
  $M.trousers = trousers;
  skirt = shape($shell.called((f, a, b) => {
    let d;
    d = fill(flare(37, 48, 7, 11), a);
    d.update(fill(flare(47, 48, 11, 11), b));
    return [["skirt", d]];
  }, "skirt"));
  $M.skirt = skirt;
  pleats = shape($shell.called((f, a, b) => {
    let d, x, y;
    d = $d([]);
    for (const $56 of flare(38, 50, 7, 10)) {
      const $57 = $u($56);
      x = $57[0];
      y = $57[1];
      if (((y < 48) || ($mod(x, 4) !== 1))) {
        $set(d, [x, y], (($mod(x, 4) === 1) ? shade(a, 0.7) : a));
      }
    }
    for (let $58 = 11, $58e = 30; $58 < $58e; $58 += 4) {
      x = $58;
      {
        const $59 = b;
        $set(d, [x, 46], $59);
        $set(d, [(x + 1), 46], $59);
      }
    }
    d.update(fill(flare(38, 39, 7, 7), b));
    return [["skirt", d]];
  }, "pleats"));
  $M.pleats = pleats;
  tiger = shape($shell.called((f, a, b) => {
    let d, x, y;
    d = fill($bits("|", $bits("|", legs(), feet()), f.torso(42, 44)), a);
    for (const $60 of $b.list(d)) {
      const $61 = $u($60);
      x = $61[0];
      y = $61[1];
      if ((($modn((y + Math.floor(Math.abs((x - 20)) / 2)), 5) === 0) && $T($mod($add($mul(x, 7), y), 4)))) {
        $set(d, [x, y], b);
      }
    }
    return [["legs", d]];
  }, "tiger"));
  $M.tiger = tiger;
  vines = shape($shell.called((f, a, b) => {
    let d, x, y, k;
    d = $d([]);
    for (const $62 of legs(47)) {
      const $63 = $u($62);
      x = $63[0];
      y = $63[1];
      k = $mod($add(y, ((x < 20) ? x : -x)), 7);
      if ((k === 0)) {
        $set(d, [x, y], shade(a, 0.7));
      } else if (((k === 1) && $T($mod($add(x, y), 2)))) {
        $set(d, [x, y], blend(a, "#e0ff80", 0.3));
      }
    }
    return [["legs", d]];
  }, "vines"));
  $M.vines = vines;
  plated = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", legs(), f.torso(42, 44)), shade(a, 0.6));
    d.update(fill(legs(46, 53), a));
    d.update(fill(legs(58, 66), a));
    d.update(fill(mirror(ellipse(17, 56, 3, 2.4)), b));
    return [["legs", d]];
  }, "plated"));
  $M.plated = plated;
  _shoe = (grow = 0) => {
    return $bits("|", box((15 - grow), 67, 18, 69), box(21, 67, (24 + grow), 69));
  };
  $M._shoe = _shoe;
  pumps = shape($shell.called((f, a, b) => {
    return [["boots", fill($bits("|", box(15, 68, 18, 69), box(21, 68, 24, 69)), a)]];
  }, "pumps"));
  $M.pumps = pumps;
  _boot = (top, grow = 0) => {
    let fn;
    fn = (f, a, b) => {
      let d;
      d = fill($bits("|", legs(top, 67, grow), _shoe(1)), a);
      d.update(fill(legs(top, (top + 1), grow), b));
      return [["boots", d]];
    };
    return fn;
  };
  $M._boot = _boot;
  $set(SHAPES, "ankle", _boot(62));
  $set(SHAPES, "thigh", _boot(49));
  knee = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", legs(56, 67), _shoe(1)), a);
    d.update(fill(legs(56, 57), b));
    d.update((() => {
      const $r = new $D();
      let y, x;
      for (let $65 = 57, $65e = 68; $65 < $65e; $65 += 1) {
        y = $65;
        for (const $66 of [17, 22]) {
          x = $66;
          $r.set([x, y], b);
        }
      }
      return $r;
    })());
    return [["boots", d]];
  }, "knee"));
  $M.knee = knee;
  combat = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", legs(59, 67, 1), _shoe(1)), a);
    d.update((() => {
      const $r = new $D();
      let y, x;
      for (let $68 = 60, $68e = 67; $68 < $68e; $68 += 2) {
        y = $68;
        for (const $69 of [17, 18, 21, 22]) {
          x = $69;
          $r.set([x, y], b);
        }
      }
      return $r;
    })());
    d.update(fill($bits("|", box(14, 69, 18, 69), box(21, 69, 25, 69)), b));
    return [["boots", d]];
  }, "combat"));
  $M.combat = combat;
  sandals = shape($shell.called((f, a, b) => {
    let d, x, y;
    d = fill($bits("|", box(15, 69, 18, 69), box(21, 69, 24, 69)), a);
    for (const $70 of legs(57)) {
      const $71 = $u($70);
      x = $71[0];
      y = $71[1];
      if ((($mod($add(x, y), 5) === 0) || ($mod($sub(x, y), 5) === 0))) {
        $set(d, [x, y], a);
      }
    }
    return [["boots", d]];
  }, "sandals"));
  $M.sandals = sandals;
  sneakers = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", box(14, 66, 18, 69), box(21, 66, 25, 69)), a);
    d.update(fill(mirror(box(15, 67, 17, 67)), b));
    d.update(fill(legs(63, 65), "#f4f0e8"));
    return [["boots", d]];
  }, "sneakers"));
  $M.sneakers = sneakers;
  skates = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", $bits("|", legs(60, 67, 0), box(14, 66, 18, 68)), box(21, 66, 25, 68)), a);
    d.update(fill(mirror($bits("|", box(14, 69, 15, 70), box(17, 69, 18, 70))), b));
    d.update(fill(legs(60, 61), b));
    return [["boots", d]];
  }, "skates"));
  $M.skates = skates;
  jet = shape($shell.called((f, a, b) => {
    let d, fire;
    d = fill($bits("|", legs(58, 67, 1), _shoe(1)), a);
    d.update(fill(legs(58, 59, 1), b));
    d.update(fill(mirror(box(12, 60, 13, 65)), b));
    fire = fill(mirror(box(12, 66, 13, 68)), "#ffb030");
    fire.update(fill(mirror(box(12, 69, 12, 70)), "#ffe890"));
    return [["boots", d], ["behind", fire]];
  }, "jet"));
  $M.jet = jet;
  _glove = (y0, flared = 0) => {
    let fn;
    fn = (f, a, b) => {
      let d;
      d = fill(f.arms(y0, 45), a);
      if ($T(flared)) {
        d.update(fill(f.arms(y0, (y0 + 2), flared), b));
      }
      return [["gloves", d]];
    };
    return fn;
  };
  $M._glove = _glove;
  $set(SHAPES, "short", _glove(41));
  $set(SHAPES, "longglove", _glove(32));
  $set(SHAPES, "gauntlets", _glove(36, 1));
  claws = shape($shell.called((f, a, b) => {
    let d, side, xs, x;
    d = fill(f.arms(39, 45), a);
    for (const $72 of [-1, 1]) {
      side = $72;
      xs = $b.sorted((($73) => {
        const $r = new $S();
        let x, y;
        for (const $74 of $73) {
          const $75 = $u($74);
          x = $75[0];
          y = $75[1];
          $r.add(x);
        }
        return $r;
      })(f.arm(side, 45, 45)), null, null);
      for (const $76 of (($b.len(xs) > 2) ? $slice(xs, null, null, 2) : xs)) {
        x = $76;
        {
          const $77 = b;
          $set(d, [x, 46], $77);
          $set(d, [x, 47], $77);
        }
      }
    }
    d.update(fill(f.arms(39, 39, 1), b));
    return [["gloves", d]];
  }, "claws"));
  $M.claws = claws;
  bracelets = shape($shell.called((f, a, b) => {
    let d;
    d = fill(f.arms(37, 41, 0), a);
    d.update(fill(f.arms(39, 39, 0), blend(a, "#ffffff", 0.5)));
    return [["gloves", d]];
  }, "bracelets"));
  $M.bracelets = bracelets;
  fists = shape($shell.called((f, a, b) => {
    let d;
    d = fill(f.arms(37, 46, 1), a);
    d.update(fill(f.arms(38, 39, 1), b));
    return [["gloves", d]];
  }, "fists"));
  $M.fists = fists;
  _clasp = (f, b) => {
    return fill(mirror(box(((20 - f.half(25)) - 1), 23, ((20 - f.half(25)) + 2), 24)), b);
  };
  $M._clasp = _clasp;
  _cape = (y1, w1, trim = null) => {
    let fn;
    fn = (f, a, b) => {
      let d, x, y;
      d = fill(flare(23, y1, (f.half(25) + 1), w1), a);
      for (const $78 of $b.list(d)) {
        const $79 = $u($78);
        x = $79[0];
        y = $79[1];
        if ((($modn((x + Math.floor(y / 9)), 5) === 0) && (y > 30))) {
          $set(d, [x, y], shade(a, 0.82));
        }
      }
      if ($T(trim)) {
        d.update((($80) => {
          const $r = new $D();
          let x, y;
          for (const $81 of $80) {
            const $82 = $u($81);
            x = $82[0];
            y = $82[1];
            if (!((!$in([x, (y + 2)], d) || !$in([(x - 1), y], d) || !$in([(x + 1), y], d)))) continue;
            $r.set([x, y], b);
          }
          return $r;
        })(d));
      }
      return [["cape", d], ["clasp", _clasp(f, a)]];
    };
    return fn;
  };
  $M._cape = _cape;
  $set(SHAPES, "shortcape", _cape(50, 15));
  $set(SHAPES, "long", _cape(66, 17, true));
  flag = shape($shell.called((f, a, b) => {
    let out, d, x, y;
    out = _cape(58, 16)(f, a, b);
    d = $get($get(out, 0), 1);
    for (const $83 of $b.list(d)) {
      const $84 = $u($83);
      x = $84[0];
      y = $84[1];
      if ((y > 38)) {
        $set(d, [x, y], ($modn(Math.floor(x / 3), 2) ? "#c83048" : b));
      } else if ($in([$mod(x, 4), $mod(y, 4)], [[1, 1], [3, 3]])) {
        $set(d, [x, y], b);
      }
    }
    return out;
  }, "flag"));
  $M.flag = flag;
  scarf = shape($shell.called((f, a, b) => {
    let d, tail;
    d = fill(box(15, 21, 24, 24), a);
    tail = fill((() => {
      const $r = new $S();
      let x, y;
      for (let $86 = 24, $86e = 38; $86 < $86e; $86 += 1) {
        x = $86;
        for (let $87 = (22 + Math.floor((x - 24) / 3)), $87e = (26 + Math.floor((x - 24) / 3)); $87 < $87e; $87 += 1) {
          y = $87;
          $r.add([x, y]);
        }
      }
      return $r;
    })(), a);
    return [["clasp", d], ["cape", tail]];
  }, "scarf"));
  $M.scarf = scarf;
  leaf = shape($shell.called((f, a, b) => {
    let d, x, y;
    d = $d([]);
    for (const $88 of flare(23, 54, (f.half(25) + 1), 15)) {
      const $89 = $u($88);
      x = $89[0];
      y = $89[1];
      if (((y < 50) || $modn(Math.floor(x / 3), 2))) {
        $set(d, [x, y], ($T($mod($add($mul(x, 2), y), 7)) ? a : shade(a, 0.65)));
      }
    }
    return [["cape", d], ["clasp", fill((($90) => {
      const $r = new $S();
      let x, y;
      for (const $91 of $90) {
        const $92 = $u($91);
        x = $92[0];
        y = $92[1];
        if (!($T($mod($add(x, y), 3)))) continue;
        $r.add([x, y]);
      }
      return $r;
    })(f.torso(23, 26, 1)), a)]];
  }, "leaf"));
  $M.leaf = leaf;
  coat = shape($shell.called((f, a, b) => {
    let d, o;
    d = fill(flare(30, 56, (f.half(25) + 1), 11), a);
    o = fill(f.arms(24, 43), a);
    o.update(fill((($93) => {
      const $r = new $S();
      let x, y;
      for (const $94 of $93) {
        const $95 = $u($94);
        x = $95[0];
        y = $95[1];
        if (!((Math.abs((x - 19.5)) > (f.half(y) - 2.5)))) continue;
        $r.add([x, y]);
      }
      return $r;
    })(f.torso(23, 44, 1)), a));
    o.update(fill(mirror((() => {
      const $r = new $S();
      let y, x;
      for (let $97 = 45, $97e = 56; $97 < $97e; $97 += 1) {
        y = $97;
        for (let $98 = ((20 - 9) - Math.floor((y - 45) / 6)), $98e = 14; $98 < $98e; $98 += 1) {
          x = $98;
          $r.add([x, y]);
        }
      }
      return $r;
    })()), a));
    return [["cape", d], ["over", o]];
  }, "coat"));
  $M.coat = coat;
  wings = shape($shell.called((f, a, b) => {
    let d, k, x, top, y;
    d = $d([]);
    for (let $99 = 0, $99e = 13; $99 < $99e; $99 += 1) {
      k = $99;
      x = (12 - k);
      top = (22 - (((k < 7) ? k : (13 - k)) * 1.2));
      for (let $100 = Math.trunc(top), $100e = ((Math.trunc(top) + 26) - Math.abs((k - 5))); $100 < $100e; $100 += 1) {
        y = $100;
        $set(d, [x, y], ($modn((y + (k * 2)), 6) ? a : shade(a, 0.75)));
      }
      $set(d, [x, Math.trunc(top)], b);
    }
    d.update((($101) => {
      const $r = new $D();
      let x, y, c;
      for (const $102 of $101) {
        const $103 = $u($102);
        const $104 = $u($103[0]);
        x = $104[0];
        y = $104[1];
        c = $103[1];
        $r.set([(39 - x), y], c);
      }
      return $r;
    })($b.list(d.items())));
    return [["behind", d]];
  }, "wings"));
  $M.wings = wings;
  jetpack = shape($shell.called((f, a, b) => {
    let d, strap;
    d = fill(mirror($bits("|", box(8, 22, 12, 44), box(9, 20, 11, 21))), a);
    d.update(fill(mirror($bits("|", box(8, 30, 12, 31), box(8, 44, 12, 45))), b));
    d.update(fill(mirror(box(9, 46, 11, 49)), "#ffb030"));
    d.update(fill(mirror(box(10, 50, 10, 52)), "#ffe890"));
    strap = fill(mirror(box(14, 24, 15, 33)), shade(a, 0.6));
    return [["behind", d], ["clasp", strap]];
  }, "jetpack"));
  $M.jetpack = jetpack;
  domino = shape($shell.called((f, a, b) => {
    let d, x, y;
    d = fill($bits("|", $bits("|", ellipse(16.9, 13, 3.4, 2.5), ellipse(23.1, 13, 3.4, 2.5)), box(18, 12, 21, 13)), a);
    d = (($105) => {
      const $r = new $D();
      let q, c;
      for (const $106 of $105) {
        const $107 = $u($106);
        q = $107[0];
        c = $107[1];
        if (!((($108) => (13 <= $108) && ($108 <= 26))($get(q, 0)))) continue;
        $r.set(q, c);
      }
      return $r;
    })(d.items());
    for (const $109 of [16, 17, 22, 23]) {
      x = $109;
      for (const $110 of [12, 13, 14]) {
        y = $110;
        $n.pop(d, [x, y], null);
      }
    }
    return [["mask", d]];
  }, "domino"));
  $M.domino = domino;
  cowl = shape($shell.called((f, a, b) => {
    let d, ex, x, y;
    d = $bits("|", ellipse(20, 11, 7.6, 8.6), box(13, 12, 26, 18));
    d = $sub(d, ellipse(20, 17.5, 4.5, 3));
    d = fill(d, a);
    for (const $111 of [16, 22]) {
      ex = $111;
      for (const $112 of [ex, (ex + 1)]) {
        x = $112;
        for (const $113 of [12, 13, 14]) {
          y = $113;
          $n.pop(d, [x, y], null);
        }
      }
    }
    d.update(fill(box(19, 4, 20, 9), b));
    return [["hat", d]];
  }, "cowl"));
  $M.cowl = cowl;
  catears = shape($shell.called((f, a, b) => {
    let d, ears, d2;
    d = $get($get(domino(f, a, b), 0), 1);
    ears = (() => {
      const $r = new $S();
      let y, x;
      for (let $115 = -1, $115e = 6; $115 < $115e; $115 += 1) {
        y = $115;
        for (let $116 = 12, $116e = 18; $116 < $116e; $116 += 1) {
          x = $116;
          if (!((Math.abs((x - 14)) <= Math.floor((y + 1) / 2)))) continue;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
    d2 = fill(mirror(ears), a);
    d2.update(fill(mirror(box(14, 2, 14, 4)), b));
    return [["mask", d], ["hat", d2]];
  }, "catears"));
  $M.catears = catears;
  tiara = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", $bits("|", box(13, 7, 26, 8), box(17, 5, 22, 7)), box(19, 3, 20, 5)), a);
    {
      const $117 = b;
      $set(d, [19, 6], $117);
      $set(d, [20, 6], $117);
    }
    return [["hat", d]];
  }, "tiara"));
  $M.tiara = tiara;
  visor = shape($shell.called((f, a, b) => {
    let d;
    d = fill(box(13, 11, 26, 14), a);
    d.update(fill(box(14, 12, 18, 12), blend(a, "#ffffff", 0.6)));
    return [["mask", d]];
  }, "visor"));
  $M.visor = visor;
  tophat = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", box(14, -6, 25, 3), box(10, 4, 29, 5)), a);
    d.update(fill(box(14, 1, 25, 3), b));
    return [["hat", (($118) => {
      const $r = new $D();
      let x, y, c;
      for (const $119 of $118) {
        const $120 = $u($119);
        const $121 = $u($120[0]);
        x = $121[0];
        y = $121[1];
        c = $120[1];
        $r.set([x, (y + 1)], c);
      }
      return $r;
    })(d.items())]];
  }, "tophat"));
  $M.tophat = tophat;
  witch = shape($shell.called((f, a, b) => {
    let d, y, w;
    d = fill(box(9, 5, 30, 6), a);
    for (let $122 = -7, $122e = 5; $122 < $122e; $122 += 1) {
      y = $122;
      w = (1 + Math.floor((y + 7) / 2));
      d.update(fill(box(((20 - w) + ((y < -2) ? 1 : 0)), y, (19 + w), y), a));
    }
    d.update(fill(box(14, 3, 25, 4), b));
    return [["hat", d]];
  }, "witch"));
  $M.witch = witch;
  nursecap = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", box(14, 1, 25, 5), box(13, 2, 26, 4)), a);
    d.update(fill($bits("|", box(19, 1, 20, 4), box(18, 2, 21, 3)), b));
    return [["hat", d]];
  }, "nursecap"));
  $M.nursecap = nursecap;
  helmet = shape($shell.called((f, a, b) => {
    let d;
    d = fill($sub($bits("|", ellipse(20, 10, 9, 9.5), box(11, 10, 28, 17)), box(14, 10, 25, 19)), a);
    d.update(fill(box(19, 1, 20, 9), b));
    d.update(fill(box(14, 9, 25, 10), "#70c8e0"));
    return [["hat", d]];
  }, "helmet"));
  $M.helmet = helmet;
  wreath = shape($shell.called((f, a, b) => {
    let d, x, y, k;
    d = $d([]);
    for (let $123 = 11, $123e = 29; $123 < $123e; $123 += 1) {
      x = $123;
      y = (6 - (((15 <= x) && (x <= 24)) ? 2 : (((13 <= x) && (x <= 26)) ? 1 : 0)));
      for (let $124 = 0, $124e = 3; $124 < $124e; $124 += 1) {
        k = $124;
        if ($modn((x + k), 3)) {
          $set(d, [x, (y + k)], ($modn((x + k), 2) ? a : shade(a, 0.75)));
        }
      }
    }
    for (const $125 of [13, 19, 25]) {
      x = $125;
      d.update(fill(box(x, 4, (x + 1), 5), b));
    }
    return [["hat", d]];
  }, "wreath"));
  $M.wreath = wreath;
  sunhat = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", ellipse(20, 6, 14, 2.6), ellipse(20, 3, 7.5, 5)), a);
    d.update(fill(box(13, 3, 26, 4), b));
    return [["hat", d]];
  }, "sunhat"));
  $M.sunhat = sunhat;
  shades = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", $bits("|", box(14, 12, 18, 14), box(21, 12, 25, 14)), box(13, 12, 26, 12)), a);
    {
      const $126 = "#707888";
      $set(d, [15, 13], $126);
      $set(d, [22, 13], $126);
    }
    return [["mask", d]];
  }, "shades"));
  $M.shades = shades;
  sash = shape($shell.called((f, a, b) => {
    let d;
    d = fill(f.torso(36, 38, 1), a);
    d.update(fill(box(25, 38, 27, 50), a));
    return [["belt", d]];
  }, "sash"));
  $M.sash = sash;
  buckle = shape($shell.called((f, a, b) => {
    let d;
    d = fill(f.torso(36, 38, 1), b);
    d.update(fill(ellipse(20, 37.5, 3.4, 2.6), a));
    return [["belt", d]];
  }, "buckle"));
  $M.buckle = buckle;
  tail = shape($shell.called((f, a, b) => {
    let d, t, pts, x0, y0, x1, y1, k;
    d = fill(f.torso(37, 38, 1), a);
    t = new $S();
    pts = [[27, 42], [30, 45], [33, 46], [35, 43], [36, 38], [35, 33], [36, 29]];
    for (const $127 of $b.zip(pts, $slice(pts, 1))) {
      const $128 = $u($127);
      const $129 = $u($128[0]);
      x0 = $129[0];
      y0 = $129[1];
      const $130 = $u($128[1]);
      x1 = $130[0];
      y1 = $130[1];
      for (let $131 = 0, $131e = 6; $131 < $131e; $131 += 1) {
        k = $131;
        t = $bits("|=", t, ellipse(((x0 + ($mul($sub(x1, x0), k) / 5)) + 0.5), ((y0 + ($mul($sub(y1, y0), k) / 5)) + 0.5), 1.5, 1.5));
      }
    }
    t = fill(t, a);
    t.update((($132) => {
      const $r = new $D();
      let q;
      for (const $133 of $132) {
        q = $133;
        if (!(($get(q, 1) < 32))) continue;
        $r.set(q, b);
      }
      return $r;
    })(t));
    return [["belt", d], ["behind", t]];
  }, "tail"));
  $M.tail = tail;
  utility = shape($shell.called((f, a, b) => {
    let d, x;
    d = fill(f.torso(37, 39, 1), a);
    for (const $134 of [12, 15, 23, 26]) {
      x = $134;
      d.update(fill(box(x, 38, (x + 1), 41), shade(a, 1.25)));
      $set(d, [x, 38], b);
    }
    d.update(fill(box(18, 37, 21, 39), b));
    return [["belt", d]];
  }, "utility"));
  $M.utility = utility;
  chain = shape($shell.called($f((f, a, b) => {
    let d, x, y;
    d = $d([]);
    for (const $135 of f.torso(36, 37, 1)) {
      const $136 = $u($135);
      x = $136[0];
      y = $136[1];
      if ($T($mod($add(x, y), 2))) {
        $set(d, [x, y], a);
      }
    }
    for (let $137 = 14, $137e = 26; $137 < $137e; $137 += 1) {
      x = $137;
      y = (41 - Math.floor(Math.abs((x - 20)) / 2));
      if ($T($mod(x, 2))) {
        $set(d, [x, y], a);
      }
    }
    return [["belt", d]];
  }, ["f", "a", "b"]), "chain"));
  $M.chain = chain;
  staff = shape($shell.called((f, a, b) => {
    let d;
    d = fill(box(32, 12, 33, 69), a);
    d.update(fill(ellipse(33, 10, 2.6, 2.6), b));
    return [["held", d]];
  }, "staff"));
  $M.staff = staff;
  orbstaff = shape($shell.called((f, a, b) => {
    let d;
    d = fill(box(32, 16, 33, 69), a);
    d.update(fill(ellipse(33, 12, 4, 4), b));
    d.update(fill(box(31, 10, 32, 11), blend(b, "#ffffff", 0.7)));
    return [["held", d]];
  }, "orbstaff"));
  $M.orbstaff = orbstaff;
  raygun = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", box(29, 46, 36, 48), box(29, 48, 31, 51)), a);
    d.update(fill($bits("|", box(34, 45, 34, 49), box(37, 47, 38, 47)), b));
    return [["held", d]];
  }, "raygun"));
  $M.raygun = raygun;
  shield = shape($shell.called((f, a, b) => {
    let d;
    d = fill(ellipse(31, 38, 8, 8), a);
    d.update(fill(ellipse(31, 38, 6, 6), b));
    d.update(fill(ellipse(31, 38, 4, 4), a));
    d.update(fill(ellipse(31, 38, 1.6, 1.6), b));
    return [["held", d]];
  }, "shield"));
  $M.shield = shield;
  lasso = shape($shell.called((f, a, b) => {
    let d;
    d = fill($sub(ellipse(33, 49, 5, 7), ellipse(33, 49, 3.6, 5.4)), a);
    d.update(fill($sub(ellipse(34, 48, 4, 6), ellipse(34, 48, 2.8, 4.6)), a));
    return [["held", d]];
  }, "lasso"));
  $M.lasso = lasso;
  wrench = shape($shell.called((f, a, b) => {
    let d;
    d = fill(box(32, 34, 33, 58), a);
    d.update(fill($sub(box(30, 28, 35, 34), box(32, 28, 33, 31)), a));
    d.update(fill(box(32, 48, 33, 56), b));
    return [["held", d]];
  }, "wrench"));
  $M.wrench = wrench;
  megaphone = shape($shell.called((f, a, b) => {
    let d, k;
    d = $d([]);
    for (let $138 = 0, $138e = 9; $138 < $138e; $138 += 1) {
      k = $138;
      d.update(fill(box((29 + k), (45 - Math.floor(k / 2)), (29 + k), (47 + Math.floor(k / 2))), a));
    }
    d.update(fill(box(37, 41, 38, 51), b));
    return [["held", d]];
  }, "megaphone"));
  $M.megaphone = megaphone;
  umbrella = shape($shell.called((f, a, b) => {
    let d, y, w;
    d = fill(box(32, 46, 33, 66), a);
    for (let $139 = 46, $139e = 64; $139 < $139e; $139 += 1) {
      y = $139;
      w = (1 + Math.floor((64 - y) / 7));
      d.update(fill(box((33 - w), y, (32 + w), y), a));
    }
    d.update(fill($bits("|", box(32, 38, 33, 45), box(34, 38, 35, 39)), b));
    return [["held", d]];
  }, "umbrella"));
  $M.umbrella = umbrella;
  syringe = shape($shell.called((f, a, b) => {
    let d;
    d = fill(box(31, 34, 35, 54), a);
    d.update(fill(box(32, 40, 34, 53), b));
    d.update(fill($bits("|", $bits("|", box(30, 54, 36, 55), box(33, 56, 33, 60)), box(31, 61, 35, 61)), shade(a, 0.7)));
    d.update(fill(box(33, 24, 33, 33), "#e8f0f8"));
    return [["held", d]];
  }, "syringe"));
  $M.syringe = syringe;
  hydrant = shape($shell.called((f, a, b) => {
    let d;
    d = fill($bits("|", $bits("|", $bits("|", box(29, 48, 37, 66), ellipse(33, 47, 4, 3)), box(28, 52, 38, 55)), box(28, 67, 38, 69)), a);
    d.update(fill($bits("|", box(30, 49, 36, 49), ellipse(33, 54, 1.6, 1.6)), b));
    return [["held", d]];
  }, "hydrant"));
  $M.hydrant = hydrant;
  watch = shape($shell.called((f, a, b) => {
    let d;
    d = fill(f.arm(-1, 41, 42), a);
    return [["gizmo", d]];
  }, "watch"));
  $M.watch = watch;
  pendant = shape($shell.called((f, a, b) => {
    let d;
    d = (() => {
      const $r = new $D();
      let k;
      for (let $141 = 0, $141e = 5; $141 < $141e; $141 += 1) {
        k = $141;
        $r.set([(16 + Math.floor(k / 2)), (23 + Math.floor(k / 2))], "#e0c060");
      }
      return $r;
    })();
    d.update((($142) => {
      const $r = new $D();
      let x, y, c;
      for (const $143 of $142) {
        const $144 = $u($143);
        const $145 = $u($144[0]);
        x = $145[0];
        y = $145[1];
        c = $144[1];
        $r.set([(39 - x), y], c);
      }
      return $r;
    })($b.list(d.items())));
    d.update(fill(box(19, 26, 20, 27), a));
    return [["gizmo", d]];
  }, "pendant"));
  $M.pendant = pendant;
  goggles = shape($shell.called((f, a, b) => {
    let d;
    d = fill(box(13, 6, 26, 7), "#3a3440");
    d.update(fill($bits("|", ellipse(17, 7, 2.6, 2.2), ellipse(23, 7, 2.6, 2.2)), a));
    return [["hat", d]];
  }, "goggles"));
  $M.goggles = goggles;
  bag = shape($shell.called((f, a, b) => {
    let d, y, x;
    d = $d([]);
    for (let $146 = 24, $146e = 43; $146 < $146e; $146 += 1) {
      y = $146;
      x = (25 - Math.floor((y - 24) / 2));
      {
        const $147 = shade(a, 0.7);
        $set(d, [x, y], $147);
        $set(d, [(x + 1), y], $147);
      }
    }
    d.update(fill(box(9, 42, 16, 49), a));
    d.update(fill($bits("|", box(12, 43, 13, 48), box(10, 45, 15, 46)), b));
    return [["held", d]];
  }, "bag"));
  $M.bag = bag;
  pack = shape($shell.called((f, a, b) => {
    let d;
    d = fill(mirror(box(9, 25, 12, 38)), a);
    d.update(fill(mirror(box(9, 30, 12, 31)), b));
    return [["behind", d]];
  }, "pack"));
  $M.pack = pack;
  camera = shape($shell.called((f, a, b) => {
    let d;
    d = (() => {
      const $r = new $D();
      let k;
      for (let $149 = 0, $149e = 7; $149 < $149e; $149 += 1) {
        k = $149;
        $r.set([(15 + Math.floor(k / 3)), (24 + k)], shade(a, 1.3));
      }
      return $r;
    })();
    d.update((($150) => {
      const $r = new $D();
      let x, y, c;
      for (const $151 of $150) {
        const $152 = $u($151);
        const $153 = $u($152[0]);
        x = $153[0];
        y = $153[1];
        c = $152[1];
        $r.set([(39 - x), y], c);
      }
      return $r;
    })($b.list(d.items())));
    d.update(fill(box(16, 30, 23, 34), a));
    d.update(fill(ellipse(20, 32.5, 1.8, 1.8), b));
    return [["gizmo", d]];
  }, "camera"));
  $M.camera = camera;
  BY_KIND = $d([["gloves", "long"], "longglove", ["cape", "short"], "shortcape"]);
  $M.BY_KIND = BY_KIND;
  HIDES_HAIR = new $S(["cowl", "helmet"]);
  $M.HIDES_HAIR = HIDES_HAIR;
  rip = (px, where) => {
    let low, top, spots, x, y, deep, k, cut, at, side;
    if (!$T(px)) {
      return px;
    }
    px = $dict(px);
    low = $b.max((($154) => {
      const $r = [];
      let _, y;
      for (const $155 of $154) {
        const $156 = $u($155);
        _ = $156[0];
        y = $156[1];
        $r.push(y);
      }
      return $r;
    })(px));
    top = $b.min((($157) => {
      const $r = [];
      let _, y;
      for (const $158 of $157) {
        const $159 = $u($158);
        _ = $159[0];
        y = $159[1];
        $r.push(y);
      }
      return $r;
    })(px));
    if (((where === "cape" || where === "skirt") && ($sub(low, top) > 8))) {
      deep = Math.min(12, Math.floor($sub(low, top) / 3));
      for (const $160 of $b.list(px)) {
        const $161 = $u($160);
        x = $161[0];
        y = $161[1];
        cut = $modn(($mul(x, 7) + (Math.floor(x / 3) * 5)), deep);
        if (((($mod(x, 4) < 2) && (y > (low - cut))) || (y > (low - Math.floor(cut / 3))))) {
          $del(px, [x, y]);
        }
      }
    }
    spots = $b.sorted(px, ((p) => [$mod($add($mul($get(p, 0), 31), $mul($get(p, 1), 17)), 97), p]), null);
    for (const $162 of $slice(spots, null, Math.max(1, Math.min(4, Math.floor($b.len(px) / 60))))) {
      const $163 = $u($162);
      x = $163[0];
      y = $163[1];
      for (let $164 = 0, $164e = 6; $164 < $164e; $164 += 1) {
        k = $164;
        at = [((x + (Math.floor(k / 2) * ((x < 20) ? 1 : -1))) + $modn(k, 2)), (y + k)];
        if ($in(at, px)) {
          $set(px, at, shade($get(px, at), 0.4));
          side = [($get(at, 0) + 1), $get(at, 1)];
          if (($in(side, px) && $modn(k, 2))) {
            $set(px, side, blend($get(px, side), "#ffffff", 0.3));
          }
        }
      }
    }
    return px;
  };
  $M.rip = rip;
  const $165 = D.DH;
  layers = (look, pieces, height = $165) => {
    let fig, stack, name, px, suited, shapes, kind, shp, cols, torn, fn, a, b, where, tee_;
    look = $dict(DEFAULT, ($T(look) ? look : $d([])));
    fig = Figure($get(look, "build"));
    stack = (($166) => {
      const $r = new $D();
      let k;
      for (const $167 of $166) {
        k = $167;
        $r.set(k, []);
      }
      return $r;
    })(ORDER);
    for (const $168 of D.figure_layers(look, fig)) {
      const $169 = $u($168);
      name = $169[0];
      px = $169[1];
      $n.append($get(stack, name), [name, px]);
    }
    suited = false;
    shapes = (($170) => {
      const $r = new $S();
      let _, s;
      for (const $171 of $170) {
        const $172 = $u($171);
        _ = $172[0];
        s = $172[1];
        _ = $172[2];
        $r.add($n.rstrip(s, "~"));
      }
      return $r;
    })(pieces);
    for (const $173 of pieces) {
      const $174 = $u($173);
      kind = $174[0];
      shp = $174[1];
      cols = $174[2];
      { const $175 = $n.endswith(shp, "~"), $176 = $n.rstrip(shp, "~");
        torn = $175;
        shp = $176;
      }
      fn = $get(SHAPES, BY_KIND.get([kind, shp], shp));
      a = ($T(cols) ? $get(cols, 0) : "#f4f0e8");
      b = (($b.len(cols) > 1) ? $get(cols, 1) : a);
      for (const $177 of fn(fig, a, b)) {
        const $178 = $u($177);
        where = $178[0];
        px = $178[1];
        $n.append($get(stack, where), [kind, ($T(torn) ? rip(px, where) : px)]);
      }
      if ((kind === "suit")) {
        suited = true;
        if (((look.get("emblem", "none") !== "none") && !($T(look.get("man"))) && !(shp === "trench" || shp === "business" || shp === "gown" || shp === "sundress" || shp === "robe" || shp === "strapless" || shp === "armour"))) {
          $n.append($get(stack, "emblem"), ["face", emblem($get(look, "emblem"), (!$eq(D.blend(a, b, 0.5), a) ? b : "#f4f0e8"))]);
        }
      }
    }
    if (!$T(suited)) {
      tee_ = scoop(fig.torso(25, 37), 4);
      $n.append($get(stack, "under"), ["suit", fill(tee_, "#f4f0e8")]);
      $n.append($get(stack, "under"), ["suit", fill($bits("|", fig.torso(39, 44), legs(45, 48)), "#d8d4e0")]);
    }
    if ($T($bits("&", shapes, HIDES_HAIR))) {
      $set(stack, "hairfront", []);
    }
    return [(($179) => {
      const $r = [];
      let k, n, px;
      for (const $180 of $179) {
        k = $180;
        for (const $181 of $get(stack, k)) {
          const $182 = $u($181);
          n = $182[0];
          px = $182[1];
          $r.push([n, px]);
        }
      }
      return $r;
    })(ORDER), look];
  };
  $M.layers = layers;
  ROOM = 8;
  $M.ROOM = ROOM;
  _seen = $d([]);
  $M._seen = _seen;
  rows = (look, pieces) => {
    let key, ls;
    key = $b.repr([$b.sorted(($T(look) ? look : $d([])).items(), null, null), pieces]);
    if (!$in(key, _seen)) {
      if (($b.len(_seen) > 60)) {
        $n.clear(_seen);
      }
      {
        const $183 = layers(look, pieces);
        const $184 = $u($183);
        ls = $184[0];
        look = $184[1];
      }
      ls = (($185) => {
        const $r = [];
        let n, px;
        for (const $186 of $185) {
          const $187 = $u($186);
          n = $187[0];
          px = $187[1];
          $r.push([n, (($188) => {
            const $r = new $D();
            let x, y, c;
            for (const $189 of $188) {
              const $190 = $u($189);
              const $191 = $u($190[0]);
              x = $191[0];
              y = $191[1];
              c = $190[1];
              $r.set([x, (y + ROOM)], c);
            }
            return $r;
          })(px.items())]);
        }
        return $r;
      })(ls);
      $set(_seen, key, $K(D.compose, D, [ls, (D.DH + ROOM)], {skin: $get(look, "skin"), plain: D.PLAIN}));
    }
    return $get(_seen, key);
  };
  $M.rows = rows;
  pieces_of = (c) => {
    return (($193) => {
      const $r = [];
      let s, i;
      for (const $194 of $193) {
        s = $194;
        for (const $195 of [c.equip.get(s)]) {
          i = $195;
          if (!$T(i)) continue;
          $r.push([$get($get(ITEMS, i), "kind"), $get($get(ITEMS, i), "shape"), $b.list(R.colours_of(c, i))]);
        }
      }
      return $r;
    })(R.rules.SLOTS);
  };
  $M.pieces_of = pieces_of;
  LACQUER = "#f8ecdc";
  $M.LACQUER = LACQUER;
  waxen = (look, t = 1.0) => {
    look = $dict(DEFAULT, ($T(look) ? look : $d([])));
    look.update($d(["skin", blend($get(look, "skin"), LACQUER, $mul(0.55, t)), "hair", blend($get(look, "hair"), LACQUER, $mul(0.12, t)), "eyes", blend($get(look, "eyes"), "#90a0b0", $mul(0.8, t)), "lips", blend(look.get("lips", "#d0506a"), "#e03858", t)]));
    return look;
  };
  $M.waxen = waxen;
  look_of = (c) => {
    let n;
    if ((c.status === "stoned")) {
      return waxen(c.look);
    }
    n = c.extra.get("stiff", 0);
    return ($T(n) ? waxen(c.look, (n / 3)) : c.look);
  };
  $M.look_of = look_of;
  _images = $d([]);
  $M._images = _images;
  doll = (c) => {
    let r, key;
    r = rows(look_of(c), pieces_of(c));
    key = $b.id(r);
    if ((!$in(key, _images) || ($get($get(_images, key), 0) !== r))) {
      if (($b.len(_images) > 12)) {
        $n.clear(_images);
      }
      $set(_images, key, [r, (!((($196) => {
        let row;
        for (const $197 of $196) {
          row = $197;
          if ($b.any(row)) return true;
        }
        return false;
      })($slice(r, null, 3))) ? D.image($slice(r, 3), 3) : D.image($slice(r, null, -1), 3))]);
    }
    return $get($get(_images, key), 1);
  };
  $M.doll = doll;
  backdrop = (s, x, y, w, h) => {
    let j, yy, xx, t, n;
    s.rect(x, y, w, h, rgb("#58b8d8"));
    { let $198n = 0; for (const $198 of $b.range((y + 2), ($add(y, h) - 34), 5)) {
      j = $198n++;
      yy = $198;
      for (let $199 = (x + ($modn(j, 2) ? 2 : 5)), $199e = ($add(x, w) - 2); $199 < $199e; $199 += 6) {
        xx = $199;
        t = ($sub(yy, y) / h);
        n = ((t < 0.35) ? 1 : ((t < 0.65) ? 2 : 3));
        s.rect(xx, yy, n, n, rgb(((t > 0.4) ? "#f8e8a0" : "#88d4e8")));
      }
    } }
    s.rect(x, ($add(y, h) - 34), w, 34, rgb("#e88a98"));
    for (let $200 = ($add(y, h) - 32), $200e = $add(y, h); $200 < $200e; $200 += 4) {
      yy = $200;
      s.rect(x, yy, w, 1, rgb("#f4b0b4"));
    }
    s.rect(x, ($add(y, h) - 35), w, 2, rgb("#2a1e2e"));
    return null;
  };
  $M.backdrop = backdrop;
  WARDROBE = $d(["slots", [["suit", "Suit"], ["legs", "Legs"], ["boots", "Boots"], ["gloves", "Gloves"], ["cape", "Back"], ["mask", "Head"], ["belt", "Belt"], ["weapon", "In hand"], ["gizmo", "Gizmo"]], "doll", doll, "backdrop", backdrop, "dyes", R.DYES, "looks", LOOKS, "describe", R.describe, "stand_in", R.other_form]);
  $M.WARDROBE = WARDROBE;
  info = (g, c) => {
    let score, notes, d, plus;
    {
      const $201 = R.style(c);
      const $202 = $u($201);
      score = $202[0];
      notes = $202[1];
    }
    {
      const $203 = R.punch_dice(c);
      const $204 = $u($203);
      d = $204[0];
      plus = $204[1];
    }
    return $add([["Style", $b.str(score)], ["The Whip", $b.str(R.whip_bonus(c, g))], ["Punch", R.dice(d, plus)], ["Off every blow", $fmt1("%d points", R.inv(c))], ["Hittability", $b.str(R.hittability(c))]], (($205) => {
      const $r = [];
      let n;
      for (const $206 of $205) {
        n = $206;
        $r.push([n, null]);
      }
      return $r;
    })(notes));
  };
  $M.info = info;
  problem = (c) => {
    let wp;
    wp = R.weapon(c);
    if (($T(wp) && $gt(wp.get("muscles", 0), c.st))) {
      return $fmt("%s cannot lift the %s: it takes MUSCLES of %d.", [c.name, $get(wp, "name"), $get(wp, "muscles")]);
    }
    if (!($T(c.equip.get("suit")))) {
      return "Not without a suit! This is a family beach.";
    }
    return null;
  };
  $M.problem = problem;
  WARDROBE.update($d(["info", info, "problem", problem]));
}
