// Written by tools/port_blobber.py from the Python Blobber's ashencrypt_doll.py: change that instead.
import { $D, $K, $S, $T, $add, $b, $bits, $d, $eq, $f, $get, $in, $lt, $mod, $modn, $or, $set, $slice, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let box, ellipse, flare, legs, mirror, shade, blend, Dress, look_of, figure_hook, held, blade, haft, clothes, pads, dome, greaves, shoes, WOOD, DARKWOOD, STEEL, BRIGHT, IRON, GOLD, mix, rgb, LOOKS, SKINS, HAIRS, EYES, DRESS, SHORT, make, robes, leather, mail, chain, elvenmail, plate, ARMOUR, tabard, helmet, shield, hammer, WEAPONS, bow, crossbow, weapon, ring, dress, backdrop, figure;
  box = $req("doll").box;
  ellipse = $req("doll").ellipse;
  flare = $req("doll").flare;
  legs = $req("doll").legs;
  mirror = $req("doll").mirror;
  shade = $req("doll").shade;
  blend = $req("doll").blend;
  $M.box = box;
  $M.ellipse = ellipse;
  $M.flare = flare;
  $M.legs = legs;
  $M.mirror = mirror;
  $M.shade = shade;
  $M.blend = blend;
  Dress = $req("figures").Dress;
  look_of = $req("figures").look_of;
  figure_hook = $req("figures").figure_hook;
  held = $req("figures").held;
  blade = $req("figures").blade;
  haft = $req("figures").haft;
  clothes = $req("figures").clothes;
  pads = $req("figures").pads;
  dome = $req("figures").dome;
  greaves = $req("figures").greaves;
  shoes = $req("figures").shoes;
  WOOD = $req("figures").WOOD;
  DARKWOOD = $req("figures").DARKWOOD;
  STEEL = $req("figures").STEEL;
  BRIGHT = $req("figures").BRIGHT;
  IRON = $req("figures").IRON;
  GOLD = $req("figures").GOLD;
  $M.Dress = Dress;
  $M.look_of = look_of;
  $M.figure_hook = figure_hook;
  $M.held = held;
  $M.blade = blade;
  $M.haft = haft;
  $M.clothes = clothes;
  $M.pads = pads;
  $M.dome = dome;
  $M.greaves = greaves;
  $M.shoes = shoes;
  $M.WOOD = WOOD;
  $M.DARKWOOD = DARKWOOD;
  $M.STEEL = STEEL;
  $M.BRIGHT = BRIGHT;
  $M.IRON = IRON;
  $M.GOLD = GOLD;
  mix = $req("gfx").mix;
  rgb = $req("gfx").rgb;
  $M.mix = mix;
  $M.rgb = rgb;
  LOOKS = $d([["Brannoc", "Fighter"], $d(["man", true, "build", "mighty", "skin", "#e0b08c", "hair", "#5a3420", "hairdo", "short", "eyes", "#3868d0"]), ["Hild", "Paladin"], $d(["man", false, "skin", "#f0c4a4", "hair", "#d8702c", "hairdo", "braids", "eyes", "#2a8a4a"]), ["Torvald", "Fighter"], $d(["man", true, "skin", "#dca07c", "hair", "#8a3a1c", "beard", "#a84c20", "hairdo", "short", "eyes", "#707888"]), ["Pip Underbough", "Rogue"], $d(["man", true, "skin", "#ecc09c", "hair", "#8a5a2c", "hairdo", "curls", "eyes", "#6a3a22"]), ["Mother Aveline", "Priest"], $d(["man", false, "skin", "#b07850", "hair", "#b0b0b8", "hairdo", "bun", "lines", true, "eyes", "#6a3a22"]), ["Elowen", "Mage"], $d(["man", false, "skin", "#f8dcc4", "hair", "#f0e0a0", "hairdo", "long", "eyes", "#8040c0"])]);
  $M.LOOKS = LOOKS;
  SKINS = ["#f8dcc4", "#f0c8a8", "#dca880", "#c08858", "#98603c", "#6a4028"];
  $M.SKINS = SKINS;
  HAIRS = ["#22202a", "#5a3420", "#8a3a1c", "#d8702c", "#e8c860", "#b0b0b8"];
  $M.HAIRS = HAIRS;
  EYES = ["#6a3a22", "#3868d0", "#2a8a4a", "#707888"];
  $M.EYES = EYES;
  DRESS = $d(["Fighter", ["#a03838", "#5c4a3c", "#4a3020"], "Paladin", ["#e8e4d8", "#40507c", "#5a4030"], "Rogue", ["#3c5c3c", "#3c3630", "#2e2620"], "Priest", ["#e8dcc0", "#8a7a60", "#6a4c30"], "Mage", ["#5a48a8", "#38306c", "#3c2c50"]]);
  $M.DRESS = DRESS;
  SHORT = $d(["Dwarf", $add([30, 34, 38, 41], $b.tuple($b.range(46, 66, 2))), "Halfling", $add([28, 31, 34, 37, 40, 42], $b.tuple((() => {
    const $r = [];
    let y;
    for (let $2 = 46, $2e = 66; $2 < $2e; $2 += 1) {
      y = $2;
      if (!$modn(y, 3)) continue;
      $r.push(y);
    }
    return $r;
  })()))]);
  $M.SHORT = SHORT;
  make = (c, rng, man = null) => {
    let dwarf, look, strong;
    if ((man == null)) {
      man = (rng.random() < 0.5);
    }
    dwarf = (c.race === "Dwarf");
    look = $d(["man", man, "skin", rng.choice(SKINS), "hair", rng.choice(HAIRS), "eyes", rng.choice(EYES)]);
    if ((c.race === "Elf")) {
      look.update($d(["skin", rng.choice($add($slice(SKINS, null, 3), ["#c8b8e0"])), "hair", rng.choice(["#f0e0a0", "#e8e8f0", "#22202a", "#8a3a1c"]), "eyes", rng.choice(["#8040c0", "#2a8a4a", "#c89020"])]));
    }
    if ($T(man)) {
      $set(look, "hairdo", $d(["Elf", "long", "Halfling", "curls"]).get(c.race, rng.choice(["short", "short", "bald", "pixie"])));
      if ($T(dwarf)) {
        $set(look, "beard", $get(look, "hair"));
      } else if (((c.race === "Human") && (rng.random() < 0.5))) {
        $set(look, "beard", $get(look, "hair"));
      }
    } else {
      $set(look, "hairdo", rng.choice(($T(dwarf) ? ["braids", "bun"] : ((c.race === "Halfling") ? ["curls", "bob"] : ["long", "bob", "ponytail", "bun"]))));
    }
    strong = $in(c.cls, ["Fighter", "Paladin"]);
    $set(look, "build", $d(["Dwarf", "bigman", "Halfling", "petite", "Elf", (!$T(man) ? "petite" : "athletic")]).get(c.race, ($T(man) ? ($T(strong) ? "mighty" : "man") : ($T(strong) ? "athletic" : "statuesque"))));
    return look;
  };
  $M.make = make;
  robes = (d, c) => {
    let f, main, trim, x, y;
    f = d.fig;
    {
      const $3 = $d(["Mage", ["#5040a0", "#e8c850"], "Priest", ["#ece4d0", "#d0a030"]]).get(c.cls, ["#8a6a48", "#c8a878"]);
      const $4 = $u($3);
      main = $4[0];
      trim = $4[1];
    }
    d.put("suit", $bits("|", $bits("|", $sub(f.torso(23, 44, 1), ellipse(20, 22, 3, 3.5)), f.arms(24, 34)), f.arms(35, 41, 1)), main);
    d.put("suit", f.arms(40, 41, 1), trim);
    d.put("skirt", flare(38, 66, f.half(42), 11), main);
    d.put("skirt", flare(65, 66, 11, 11), trim);
    d.put("belt", f.torso(35, 36, 1), trim);
    if ((c.cls === "Mage")) {
      for (const $5 of [[14, 45], [24, 49], [16, 55], [26, 59], [12, 62], [21, 62]]) {
        const $6 = $u($5);
        x = $6[0];
        y = $6[1];
        d.put("belt", new $S([[x, y], [(x + 1), y], [(x - 1), y], [x, (y + 1)], [x, (y - 1)]]), trim);
      }
    } else {
      for (const $7 of [16, 23]) {
        x = $7;
        d.put("belt", box(x, 37, $add(x, (c.cls === "Priest")), 62), ((c.cls === "Priest") ? trim : shade(main, 0.75)));
      }
    }
    return null;
  };
  $M.robes = robes;
  leather = (d, c) => {
    let f, y, x;
    f = d.fig;
    d.put("over", $sub(f.torso(24, 42, 1), ellipse(20, 23, 4, 3)), "#8a5630");
    for (let $8 = 26, $8e = 34; $8 < $8e; $8 += 2) {
      y = $8;
      d.put("over", new $S([[18, y], [21, y], [19, (y + 1)], [20, (y + 1)]]), "#e0c090");
    }
    d.put("over", pads(f, 3.4), "#744624");
    for (let $9 = 12, $9e = 28; $9 < $9e; $9 += 4) {
      x = $9;
      d.put("skirt", box(x, 43, (x + 2), 49), "#744624");
      d.put("skirt", new $S([[(x + 1), 48]]), STEEL);
    }
    d.put("belt", f.torso(36, 37, 1), "#4a2c18");
    d.put("belt", box(18, 36, 21, 37), GOLD);
    return null;
  };
  $M.leather = leather;
  mail = (d, light, dark, trim, low = 51) => {
    let f, px, sk, where, shape;
    f = d.fig;
    px = $bits("|", $sub(f.torso(23, 44, 1), ellipse(20, 22, 3, 2)), f.arms(24, 36, 0));
    sk = flare(43, low, (f.half(43) + 1), (f.half(43) + 2));
    for (const $10 of [["over", px], ["skirt", sk]]) {
      const $11 = $u($10);
      where = $11[0];
      shape = $11[1];
      d.put(where, (($12) => {
        const $r = new $D();
        let x, y;
        for (const $13 of $12) {
          const $14 = $u($13);
          x = $14[0];
          y = $14[1];
          $r.set([x, y], (($modn((x + Math.floor($mod(y, 4) / 2)), 2) && $T($mod(y, 2))) ? dark : light));
        }
        return $r;
      })(shape));
    }
    d.put("skirt", flare(low, low, (f.half(43) + 2), (f.half(43) + 2)), trim);
    d.put("belt", f.torso(36, 37, 1), "#5a3820");
    d.put("belt", box(18, 36, 21, 37), trim);
    return null;
  };
  $M.mail = mail;
  chain = $f((d, c) => {
    mail(d, "#a4b0be", "#66707e", "#8a94a0");
    return null;
  }, ["d", "c"]);
  $M.chain = chain;
  elvenmail = (d, c) => {
    mail(d, "#c8f0e0", "#78b8a8", GOLD, 49);
    d.put("belt", d.fig.torso(24, 24, 1), GOLD);
    d.put("belt", ellipse(20, 28, 1.8, 3.2), "#50b060");
    d.put("belt", box(20, 26, 20, 31), "#2c7038");
    return null;
  };
  $M.elvenmail = elvenmail;
  plate = (d, c) => {
    let f, y;
    f = d.fig;
    d.put("over", f.torso(23, 36, 1), STEEL);
    d.put("skirt", flare(37, 46, f.half(37), (f.half(42) + 1)), STEEL);
    d.put("over", f.arms(29, 44), "#8c98a8");
    d.put("belt", f.arms(36, 42, 1), STEEL);
    d.put("over", pads(f, 4.6), "#c8d4e2");
    d.put("over", box(19, 25, 19, 34), BRIGHT);
    for (const $15 of [37, 40, 43]) {
      y = $15;
      d.put("skirt", f.torso(y, y, 0), "#7c8898");
    }
    d.put("belt", f.torso(35, 35, 1), GOLD);
    d.put("boots", legs(45, 67), "#8c98a8");
    d.put("boots", $bits("|", $bits("|", greaves(45, 53), greaves(59, 67)), shoes()), STEEL);
    d.put("boots", mirror(ellipse(17, 56.5, 3.2, 2.6)), BRIGHT);
    return null;
  };
  $M.plate = plate;
  ARMOUR = $d(["robes", robes, "leather", leather, "chain", chain, "plate", plate, "elvenmail", elvenmail]);
  $M.ARMOUR = ARMOUR;
  tabard = (d, main, trim) => {
    let px;
    px = $bits("|", box(15, 24, 24, 44), flare(45, 54, 5, 6));
    d.put("belt", px, main);
    d.put("belt", $bits("|", $bits("|", box(15, 24, 15, 44), box(24, 24, 24, 44)), box(14, 54, 25, 54)), trim);
    d.put("belt", $bits("|", $bits("|", ellipse(20, 30, 2.5, 2.5), box(19, 26, 20, 33)), box(16, 29, 23, 30)), GOLD);
    d.put("belt", box(15, 37, 24, 38), "#5a3820");
    return null;
  };
  $M.tabard = tabard;
  helmet = (d, iid) => {
    let miner, main;
    if ((iid === "cap")) {
      d.put("helm", $bits("|", $bits("|", dome(8), box(12, 9, 13, 15)), box(26, 9, 27, 15)), "#8a5630");
      d.put("helm", box(12, 8, 27, 8), "#5c3818");
      d.put("helm", box(19, 2, 20, 7), "#a87040");
    } else if ((iid === "helm" || iid === "minerhelm")) {
      miner = (iid === "minerhelm");
      main = ($T(miner) ? "#c09048" : STEEL);
      d.put("helm", dome(9, 8.6, 9.4), main);
      d.put("helm", box(11, 9, 28, 9), shade(main, 0.65));
      if ($T(miner)) {
        d.put("helm", box(10, 10, 29, 10), shade(main, 0.8));
        d.put("helm", ellipse(20, 5.5, 3, 3), IRON);
        d.put("glow", ellipse(20, 5.5, 2, 2), "#fff0a0");
        d.put("glow", new $S([[15, 3], [24, 3], [14, 6], [25, 6], [19, 0], [20, 0]]), "#ffe060");
      } else {
        d.put("helm", box(19, 1, 20, 14), BRIGHT);
        d.put("helm", $bits("|", box(12, 10, 13, 17), box(26, 10, 27, 17)), "#8c98a8");
      }
    }
    return null;
  };
  $M.helmet = helmet;
  shield = (d, iid) => {
    let x, px, rim;
    x = d.sx;
    if ((iid === "buckler")) {
      d.put("shield", ellipse(x, 41, 6, 6), WOOD);
      d.put("shield", $sub(ellipse(x, 41, 6, 6), ellipse(x, 41, 4.8, 4.8)), IRON);
      d.put("shield", ellipse(x, 41, 2, 2), STEEL);
    } else if ($T(iid)) {
      px = (() => {
        const $r = new $S();
        let y, q;
        for (let $17 = 28, $17e = 55; $17 < $17e; $17 += 1) {
          y = $17;
          for (let $18 = (x - 7), $18e = (x + 8); $18 < $18e; $18 += 1) {
            q = $18;
            if (!((Math.abs((q - x)) <= ((y < 40) ? 6 : (6 - ((y - 40) * 0.45)))))) continue;
            $r.add([q, y]);
          }
        }
        return $r;
      })();
      d.put("shield", (($19) => {
        const $r = new $D();
        let q, y;
        for (const $20 of $19) {
          const $21 = $u($20);
          q = $21[0];
          y = $21[1];
          $r.set([q, y], ($eq($lt(q, x), (y < 40)) ? "#3858b0" : "#e8e4d8"));
        }
        return $r;
      })(px));
      rim = (($22) => {
        const $r = new $S();
        let q;
        for (const $23 of $22) {
          q = $23;
          if (!((($24) => {
            let i, j;
            for (const $25 of $24) {
              const $26 = $u($25);
              i = $26[0];
              j = $26[1];
              if (!$in([$add($get(q, 0), i), $add($get(q, 1), j)], px)) return true;
            }
            return false;
          })([[1, 0], [-1, 0], [0, 1], [0, -1]]))) continue;
          $r.add(q);
        }
        return $r;
      })(px);
      d.put("shield", rim, GOLD);
      d.put("shield", ellipse((x + 0.5), 40.5, 2, 2), GOLD);
    }
    return null;
  };
  $M.shield = shield;
  hammer = (head, trim, size = 4) => {
    return $add(haft(20), [[19, 25, -size, size, head], [19, 25, -size, -size, trim], [19, 25, size, size, trim], [26, 26, -1, 1, trim]]);
  };
  $M.hammer = hammer;
  WEAPONS = $d(["dagger", $K(blade, null, [14], {hilt: IRON, wide: 0}), "staff", $add(haft(34, -24, WOOD, 1), [[30, 34, -1, 2, "#a87848"], [-3, 3, 0, 1, DARKWOOD]]), "club", $add(haft(8), [[8, 13, -1, 1, WOOD], [13, 22, -2, 2, "#9c6c40"], [15, 15, -1, -1, DARKWOOD], [19, 19, 1, 1, DARKWOOD]]), "mace", $add(haft(16, -6), [[17, 23, -2, 2, STEEL], [18, 22, -3, 3, STEEL], [19, 19, -4, 4, IRON], [21, 21, -4, 4, IRON]]), "shortsword", $K(blade, null, [21], {hilt: IRON}), "longsword", blade(32), "warhammer", hammer(STEEL, IRON, 3), "battleaxe", $add(haft(26), [[16, 25, -5, -1, STEEL], [14, 27, -6, -5, BRIGHT], [16, 25, 1, 3, STEEL], [15, 26, 4, 4, BRIGHT]]), "embersword", [[-3, -3, -1, 1, "#5a2020"], [-2, 2, 0, 0, "#2c1414"], [3, 3, -3, 3, "#5a2020"], [4, 30, -2, 2, "#e84818"], [4, 32, -1, 1, "#ff9a20"], [4, 33, 0, 0, "#fff0a0"]], "saintmace", $add(haft(16, -6, "#f0ece0"), [[17, 24, -3, 3, GOLD], [18, 23, -4, 4, GOLD], [20, 21, -3, 3, "#ffffff"], [18, 23, 0, 0, "#ffffff"], [25, 27, 0, 0, GOLD]]), "brokkhammer", $add(hammer("#7c88a0", GOLD, 5), [[20, 24, -2, -2, "#60d8ff"], [22, 22, -3, -1, "#60d8ff"], [20, 24, 2, 2, "#60d8ff"], [24, 24, 1, 3, "#60d8ff"]])]);
  $M.WEAPONS = WEAPONS;
  bow = (d) => {
    let hx, px, t, u;
    hx = (d.hx - 2);
    px = $d([]);
    for (let $27 = -17, $27e = 18; $27 < $27e; $27 += 1) {
      t = $27;
      u = $b.round((5 * Math.pow((t / 17.0), 2)));
      {
        const $28 = "#a06c38";
        $set(px, [(hx - u), (44 - t)], $28);
        $set(px, [((hx - u) + 1), (44 - t)], $28);
      }
      $set(px, [(hx - 6), (44 - t)], "#e8e4d8");
    }
    d.put("held", px);
    d.put("behind", (() => {
      const $r = new $D();
      let y, k;
      for (let $30 = 20, $30e = 34; $30 < $30e; $30 += 1) {
        y = $30;
        for (let $31 = 0, $31e = 5; $31 < $31e; $31 += 1) {
          k = $31;
          $r.set([((27 + Math.floor((30 - y) / 5)) + k), y], "#744624");
        }
      }
      return $r;
    })());
    d.put("behind", $bits("|", box(29, 14, 29, 20), box(32, 15, 32, 20)), "#e8d8b0");
    d.put("behind", $bits("|", box(28, 13, 30, 15), box(31, 14, 33, 16)), "#c83838");
    return null;
  };
  $M.bow = bow;
  crossbow = (d) => {
    let px, u, y;
    px = held(d.hx, [[-8, 14, 0, 1, WOOD], [15, 18, 0, 1, IRON], [2, 20, 0, 0, STEEL], [-3, -1, 2, 3, IRON]]);
    for (let $32 = -6, $32e = 8; $32 < $32e; $32 += 1) {
      u = $32;
      y = ((44 - 15) + Math.floor(Math.abs(u) / 2));
      {
        const $33 = "#5c6470";
        $set(px, [((d.hx - 4) + u), y], $33);
        $set(px, [((d.hx - 4) + u), (y + 1)], $33);
      }
    }
    d.put("held", px);
    return null;
  };
  $M.crossbow = crossbow;
  weapon = (d, iid) => {
    let t, u;
    if ((iid === "shortbow")) {
      bow(d);
    } else if ((iid === "crossbow")) {
      crossbow(d);
    } else if ($T(iid)) {
      d.put("held", held(d.hx, $or(WEAPONS.get(iid), () => blade(24))));
      if ((iid === "embersword")) {
        for (const $34 of [[12, -4], [19, 4], [26, -4], [33, 2], [30, 5]]) {
          const $35 = $u($34);
          t = $35[0];
          u = $35[1];
          d.put("glow", new $S([[((d.hx - 3) + u), (44 - t)]]), "#ffc040");
        }
      }
    }
    return null;
  };
  $M.weapon = weapon;
  ring = (d, iid) => {
    let gem, light, x, y;
    if (!$T(iid)) {
      return null;
    }
    {
      const $36 = $d(["wardring", ["#50a0ff", "#a8d8ff"], "runering", ["#ff8030", "#ffd890"]]).get(iid, ["#e04060", "#ffc0d0"]);
      const $37 = $u($36);
      gem = $37[0];
      light = $37[1];
    }
    d.put("glow", box((d.sx - 1), 43, (d.sx + 1), 43), GOLD);
    d.put("glow", new $S([[d.sx, 42], [d.sx, 43]]), gem);
    for (const $38 of [[4, 20], [35, 20], [3, 54], [36, 55], [33, 8], [6, 8]]) {
      const $39 = $u($38);
      x = $39[0];
      y = $39[1];
      d.put("aura", new $S([[x, y], [(x + 1), y], [(x - 1), y], [x, (y + 1)], [x, (y - 1)]]), light);
    }
    return null;
  };
  $M.ring = ring;
  dress = (c) => {
    let look, d, f, shirt, trousers, boots, half, fn, glove, ear, hair, px;
    look = look_of(c, LOOKS, make);
    d = $K(Dress, null, [look], {shut: (!$T(c.alive) || (c.status === "asleep"))});
    f = d.fig;
    d.cut = SHORT.get(c.race, []);
    {
      const $40 = DRESS.get(c.cls, $get(DRESS, "Fighter"));
      const $41 = $u($40);
      shirt = $41[0];
      trousers = $41[1];
      boots = $41[2];
    }
    half = (c.race === "Halfling");
    clothes(d, shirt, trousers, ($T(half) ? null : boots));
    d.put("belt", f.torso(37, 38), "#4a2c18");
    if ($T(half)) {
      d.skip("legs", legs(60, 67));
      d.put("body", $bits("|", box(13, 67, 18, 69), box(21, 67, 26, 69)), d.skin);
      d.put("body", $bits("|", box(15, 67, 17, 67), box(22, 67, 24, 67)), $get(look, "hair"));
    }
    if ((c.race === "Elf")) {
      ear = new $S([[26, 14], [27, 14], [26, 13], [27, 13], [28, 13], [27, 12], [28, 12], [29, 12], [28, 11], [29, 11], [30, 10], [29, 10], [30, 9], [31, 8]]);
      d.put("ears", mirror(ear), d.skin);
      d.put("ears", mirror(new $S([[27, 13], [28, 12]])), shade(d.skin, 0.75));
    }
    if (((c.race === "Dwarf") && $T(look.get("beard")))) {
      hair = $get(look, "beard");
      px = (() => {
        const $r = new $S();
        let y, x;
        for (let $43 = 15, $43e = 34; $43 < $43e; $43 += 1) {
          y = $43;
          for (let $44 = 12, $44e = 28; $44 < $44e; $44 += 1) {
            x = $44;
            if (!((Math.abs((x - 19.5)) < ((y < 22) ? 7 : (7 - ((y - 22) * 0.5)))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })();
      px = $sub(px, $bits("|", box(17, 16, 22, 17), ellipse(20, 12, 5.5, 4.5)));
      d.put("beard", (($45) => {
        const $r = new $D();
        let x, y;
        for (const $46 of $45) {
          const $47 = $u($46);
          x = $47[0];
          y = $47[1];
          $r.set([x, y], ($modn((x + Math.floor(y / 3)), 3) ? hair : shade(hair, 0.75)));
        }
        return $r;
      })(px));
      d.put("beard", box(15, 16, 24, 16), blend(hair, "#ffffff", 0.2));
      d.put("beard", box(18, 29, 21, 30), GOLD);
    }
    fn = ARMOUR.get(c.equip.get("armor"));
    if ($T(fn)) {
      fn(d, c);
    }
    if ((c.cls === "Paladin")) {
      tabard(d, "#f0ece0", "#3858b0");
    } else if ((c.cls === "Priest")) {
      d.put("belt", new $S([[16, 25], [17, 26], [18, 27], [23, 25], [22, 26], [21, 27]]), "#6a4c30");
      d.put("belt", $bits("|", box(19, 28, 20, 33), box(17, 29, 22, 30)), GOLD);
    } else if ((c.cls === "Rogue")) {
      d.put("belt", box(14, 21, 25, 23), "#a03030");
      d.put("belt", box(23, 24, 25, 31), "#a03030");
      d.put("belt", box(23, 38, 26, 42), "#8a5a30");
    }
    helmet(d, c.equip.get("helm"));
    glove = c.equip.get("gloves");
    if ($T(glove)) {
      d.put("gloves", f.arms(37, 45, 1), "#8c98a8");
      d.put("gloves", f.arms(37, 38, 1), BRIGHT);
    }
    weapon(d, c.equip.get("weapon"));
    if ($T(c.equip.get("weapon"))) {
      d.hand(($T(glove) ? "#a8b4c4" : null));
    }
    shield(d, c.equip.get("shield"));
    ring(d, c.equip.get("ring"));
    return d;
  };
  $M.dress = dress;
  backdrop = (s, x, y, w, h) => {
    let floor, r, k, bx, near, col;
    floor = (h - 26);
    for (let $48 = 0, $48e = floor; $48 < $48e; $48 += 15) {
      r = $48;
      for (let $49 = -1, $49e = (Math.floor(w / 26) + 2); $49 < $49e; $49 += 1) {
        k = $49;
        bx = ((k * 26) + ($modn(Math.floor(r / 15), 2) * 13));
        near = Math.max(0.0, (1 - ((Math.abs(((bx + 13) - (w / 2))) / w) + (Math.abs((r - 60)) / 170))));
        col = mix("#24222e", "#6a5a58", near);
        s.rect((x + bx), (y + r), 25, 14, mix(col, "#000000", ($modn(((k * 7) + r), 5) * 0.04)));
      }
    }
    s.rect(x, (y + floor), w, 26, rgb("#3a3230"));
    for (let $50 = 0, $50e = 3; $50 < $50e; $50 += 1) {
      k = $50;
      s.rect(x, ((y + floor) + (k * 9)), w, 1, rgb("#241e1e"));
    }
    return null;
  };
  $M.backdrop = backdrop;
  figure = figure_hook(dress, backdrop);
  $M.figure = figure;
}
