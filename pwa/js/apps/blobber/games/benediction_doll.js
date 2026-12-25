// Written by tools/port_blobber.py from the Python Blobber's benediction_doll.py: change that instead.
import { $K, $S, $T, $add, $b, $bits, $d, $get, $in, $modn, $mul, $or, $set, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let box, ellipse, flare, legs, mirror, shade, Dress, look_of, figure_hook, held, clothes, pads, greaves, shoes, STEEL, BRIGHT, IRON, GOLD, BLACK, mix, rgb, LOOKS, SKINS, HAIRS, make, born, harness, suit, voidplate, siegeplate, templar, ARMOUR, calling, helmet, shield, GUN, GUNDARK, gun, WEAPONS, weapon, charm, dress, backdrop, figure;
  box = $req("doll").box;
  ellipse = $req("doll").ellipse;
  flare = $req("doll").flare;
  legs = $req("doll").legs;
  mirror = $req("doll").mirror;
  shade = $req("doll").shade;
  $M.box = box;
  $M.ellipse = ellipse;
  $M.flare = flare;
  $M.legs = legs;
  $M.mirror = mirror;
  $M.shade = shade;
  Dress = $req("figures").Dress;
  look_of = $req("figures").look_of;
  figure_hook = $req("figures").figure_hook;
  held = $req("figures").held;
  clothes = $req("figures").clothes;
  pads = $req("figures").pads;
  greaves = $req("figures").greaves;
  shoes = $req("figures").shoes;
  STEEL = $req("figures").STEEL;
  BRIGHT = $req("figures").BRIGHT;
  IRON = $req("figures").IRON;
  GOLD = $req("figures").GOLD;
  BLACK = $req("figures").BLACK;
  $M.Dress = Dress;
  $M.look_of = look_of;
  $M.figure_hook = figure_hook;
  $M.held = held;
  $M.clothes = clothes;
  $M.pads = pads;
  $M.greaves = greaves;
  $M.shoes = shoes;
  $M.STEEL = STEEL;
  $M.BRIGHT = BRIGHT;
  $M.IRON = IRON;
  $M.GOLD = GOLD;
  $M.BLACK = BLACK;
  mix = $req("gfx").mix;
  rgb = $req("gfx").rgb;
  $M.mix = mix;
  $M.rgb = rgb;
  LOOKS = $d([["Dask", "Assault"], $d(["man", true, "skin", "#c08858", "hair", "#22202a", "hairdo", "pixie", "beard", "#22202a", "eyes", "#c89020"]), ["Sgt Varro", "Sergeant"], $d(["man", true, "skin", "#dca880", "hair", "#b0b0b8", "hairdo", "short", "lines", true, "eyes", "#707888"]), ["Holm", "Gunner"], $d(["man", true, "skin", "#f0c8a8", "hair", "#d8702c", "hairdo", "short", "beard", "#d8702c", "eyes", "#3868d0"]), ["Ferro", "Techwright"], $d(["man", true, "skin", "#98603c", "hair", "#22202a", "hairdo", "bald", "eyes", "#6a3a22"]), ["Ansel", "Confessor"], $d(["man", true, "skin", "#f0c8a8", "hair", "#5a3420", "hairdo", "short", "eyes", "#2a8a4a"]), ["Mira Vey", "Psion"], $d(["man", false, "skin", "#dcd4ec", "hair", "#e8e8f0", "hairdo", "bob", "eyes", "#a040e0"])]);
  $M.LOOKS = LOOKS;
  SKINS = ["#f8dcc4", "#f0c8a8", "#dca880", "#c08858", "#98603c", "#6a4028"];
  $M.SKINS = SKINS;
  HAIRS = ["#22202a", "#5a3420", "#8a3a1c", "#d8702c", "#e8c860", "#b0b0b8"];
  $M.HAIRS = HAIRS;
  make = (c, rng, man = null) => {
    let void$, look, feral, slight;
    if ((man == null)) {
      man = (rng.random() < 0.6);
    }
    void$ = (c.race === "Void-born");
    look = $d(["man", man, "hair", rng.choice(HAIRS), "eyes", rng.choice(["#6a3a22", "#3868d0", "#2a8a4a", "#707888"]), "skin", rng.choice(SKINS)]);
    if ($T(void$)) {
      look.update($d(["skin", rng.choice(["#dcd4ec", "#d4dcec", "#e8e0e8"]), "eyes", "#a040e0", "hair", rng.choice(["#e8e8f0", "#22202a", "#7848b0"])]));
    }
    feral = (c.race === "Feral-born");
    $set(look, "hairdo", rng.choice(($T(man) ? ($T(feral) ? ["long", "pixie"] : ["short", "short", "bald"]) : ($T(feral) ? ["braids", "long"] : ["bob", "pixie", "bun", "ponytail"]))));
    if (($T(man) && !$T(void$) && (rng.random() < ($T(feral) ? 0.8 : 0.3)))) {
      $set(look, "beard", $get(look, "hair"));
    }
    slight = ($in(c.cls, ["Techwright", "Psion"]) || void$);
    $set(look, "build", ($T(man) ? ($T(slight) ? "man" : ($T(feral) ? "bigman" : "mighty")) : ($T(slight) ? "statuesque" : ($T(feral) ? "mighty" : "athletic"))));
    return look;
  };
  $M.make = make;
  born = (d, c) => {
    let x;
    if ((c.race === "Hive-born")) {
      for (const $1 of [21, 23, 25]) {
        x = $1;
        d.put("ears", box(x, 15, x, 16), "#283858");
      }
    } else if ((c.race === "Forge-born")) {
      d.put("ears", box(21, 10, 25, 15), "#b08838");
      d.put("ears", box(22, 11, 24, 14), "#4a1010");
      d.put("ears", box(22, 12, 23, 13), "#ff5030");
      d.put("ears", $bits("|", box(25, 13, 27, 13), box(26, 14, 26, 20)), "#8a94a4");
    } else if ((c.race === "Feral-born")) {
      d.put("ears", $bits("|", box(14, 14, 18, 15), box(21, 14, 25, 15)), "#c83020");
      d.put("ears", box(19, 5, 20, 10), "#c83020");
      for (const $2 of [16, 19, 22]) {
        x = $2;
        d.put("beard", $bits("|", box(x, 23, (x + 1), 25), new $S([[x, 26]])), "#f4ecd0");
      }
    } else if ((c.race === "Void-born")) {
      for (const $3 of [15, 22]) {
        x = $3;
        d.put("ears", box(x, 11, (x + 2), 15), "#1c1030");
        d.put("ears", box((x + 1), 12, (x + 1), 14), $get(d.look, "eyes"));
        d.put("ears", new $S([[x, 12]]), "#ffffff");
      }
    }
    return null;
  };
  $M.born = born;
  harness = (d) => {
    let f, x;
    f = d.fig;
    d.put("over", f.torso(26, 39, 1), "#6c7248");
    d.put("over", pads(f, 3), "#6c7248");
    d.put("belt", $bits("|", box(14, 24, 15, 38), box(24, 24, 25, 38)), "#3c3424");
    d.put("belt", f.torso(37, 39, 1), "#3c3424");
    for (const $4 of [13, 17, 21, 25]) {
      x = $4;
      d.put("belt", box(x, 38, (x + 1), 41), "#8c8458");
    }
    d.put("boots", mirror(ellipse(17, 56, 3, 3)), "#6c7248");
    return null;
  };
  $M.harness = harness;
  suit = (d, main, trim, big = 0) => {
    let f, dark, r, outer;
    f = d.fig;
    dark = shade(main, 0.6);
    d.put("legs", $bits("|", legs(45, 67), f.torso(42, 44)), dark);
    d.put("boots", $bits("|", $bits("|", greaves(46, 53), greaves(58, 67)), shoes((1 + big))), main);
    d.put("boots", mirror(ellipse(17, 56, 3.2, 2.4)), trim);
    d.put("over", f.arms(28, 45), dark);
    d.put("belt", f.arms(36, 43, 1), main);
    d.put("belt", f.arms(36, 36, 1), trim);
    d.put("over", $bits("|", f.torso(23, 33, (1 + big)), f.torso(34, 36)), main);
    d.put("skirt", f.torso(37, 44), dark);
    d.put("skirt", $bits("|", box(14, 39, 17, 45), box(22, 39, 25, 45)), main);
    d.put("over", box(13, 22, 26, 23), trim);
    r = (4.8 + $mul(big, 0.9));
    outer = pads(f, r, 25);
    d.put("gloves", outer, trim);
    d.put("gloves", pads(f, (r - 1.3), 25), main);
    d.put("belt", $bits("|", box(19, 26, 20, 31), box(18, 28, 21, 30)), trim);
    d.put("belt", box(19, 28, 20, 29), "#ffb040");
    return null;
  };
  $M.suit = suit;
  voidplate = (d) => {
    suit(d, "#5c708c", "#b03030");
    return null;
  };
  $M.voidplate = voidplate;
  siegeplate = (d) => {
    let x, y;
    suit(d, "#50545c", "#d09828", 1);
    for (let $5 = 12, $5e = 28; $5 < $5e; $5 += 1) {
      x = $5;
      for (const $6 of [40, 41, 42]) {
        y = $6;
        d.put("belt", new $S([[x, y]]), ($modn(Math.floor((x + y) / 2), 2) ? "#e8b020" : "#22222a"));
      }
    }
    return null;
  };
  $M.siegeplate = siegeplate;
  templar = (d) => {
    suit(d, "#e4e0d0", GOLD, 1);
    d.put("skirt", flare(43, 58, 4, 5), "#b02828");
    d.put("skirt", flare(57, 58, 5, 5), GOLD);
    d.put("skirt", $bits("|", box(19, 46, 20, 54), box(17, 48, 22, 49)), "#f4ecd0");
    return null;
  };
  $M.templar = templar;
  ARMOUR = $d(["harness", harness, "voidplate", voidplate, "siegeplate", siegeplate, "templar", templar]);
  $M.ARMOUR = ARMOUR;
  calling = (d, c) => {
    let f, x, k, y;
    f = d.fig;
    if ((c.cls === "Sergeant")) {
      d.put("behind", flare(24, 64, 10, 14), "#a02828");
      d.put("behind", flare(63, 64, 14, 14), GOLD);
      d.put("belt", $bits("|", box(13, 23, 15, 25), box(24, 23, 26, 25)), GOLD);
    } else if ((c.cls === "Assault")) {
      for (const $7 of [23, 25]) {
        x = $7;
        d.put("belt", box(x, 26, x, 30), "#f4f0e0");
      }
      d.put("belt", box(22, 28, 26, 28), "#f4f0e0");
      d.put("gloves", box((d.sx - 1), 34, (d.sx + 1), 36), "#c83020");
    } else if ((c.cls === "Gunner")) {
      for (let $8 = 0, $8e = 16; $8 < $8e; $8 += 1) {
        k = $8;
        { const $9 = (12 + k), $10 = (25 + k);
          x = $9;
          y = $10;
        }
        if ((Math.abs((x - 19.5)) < (f.half(y) + 1))) {
          d.put("belt", new $S([[x, y], [(x + 1), y], [x, (y + 1)]]), ($modn(k, 3) ? GOLD : "#4a3424"));
        }
      }
    } else if ((c.cls === "Techwright")) {
      d.put("behind", $bits("|", box(30, 12, 31, 28), box(26, 26, 31, 28)), IRON);
      d.put("behind", box(30, 10, 36, 12), "#b08838");
      d.put("behind", $bits("|", $bits("|", $bits("|", box(35, 12, 36, 17), box(33, 16, 38, 17)), box(33, 18, 34, 20)), box(37, 18, 38, 20)), STEEL);
      d.put("belt", box(12, 39, 15, 43), "#8a5a30");
      d.put("belt", box(13, 36, 13, 39), STEEL);
    } else if ((c.cls === "Confessor")) {
      d.put("belt", $bits("|", box(14, 24, 16, 48), box(23, 24, 25, 48)), "#f0e8d0");
      for (const $11 of [14, 23]) {
        x = $11;
        d.put("belt", $bits("|", box(x, 44, (x + 2), 46), box((x + 1), 43, (x + 1), 47)), "#b02828");
        d.put("belt", box(x, 48, (x + 2), 48), GOLD);
      }
    } else if ((c.cls === "Psion")) {
      d.put("skirt", $sub(flare(40, 60, f.half(40), 9), box(17, 44, 22, 60)), "#4c3478");
      d.put("belt", box(12, 22, 27, 25), "#4c3478");
      d.put("glow", $bits("|", box(19, 7, 20, 9), new $S([[18, 8], [21, 8]])), "#e080ff");
      d.put("glow", new $S([[19, 8], [20, 8]]), "#ffffff");
      for (const $12 of [[8, 8], [31, 6], [6, 15], [33, 14], [9, 2], [30, 1]]) {
        const $13 = $u($12);
        x = $13[0];
        y = $13[1];
        d.put("aura", new $S([[x, y], [(x + 1), y], [x, (y + 1)], [(x + 1), (y + 1)]]), "#c070ff");
      }
    }
    return null;
  };
  $M.calling = calling;
  helmet = (d, iid) => {
    let k, war, main, x;
    if (!$T(iid)) {
      return null;
    }
    for (const $14 of ["ears", "face", "hairfront", "glow"]) {
      k = $14;
      d.skip(k, box(11, 2, 28, 20));
    }
    war = (iid === "warhelm");
    main = ($T(war) ? "#50545c" : "#8494a8");
    d.put("helm", $bits("|", ellipse(20, 12, 8.6, 9.4), box(13, 14, 26, 20)), main);
    d.put("helm", box(13, 11, 26, 14), BLACK);
    d.put("helm", $bits("|", box(14, 12, 17, 13), box(22, 12, 25, 13)), ($T(war) ? "#ff5030" : "#60e0f0"));
    d.put("helm", box(16, 17, 23, 20), shade(main, 0.7));
    for (const $15 of [17, 19, 21]) {
      x = $15;
      d.put("helm", box(x, 17, x, 20), BLACK);
    }
    if ($T(war)) {
      d.put("helm", box(18, 0, 21, 9), "#b03030");
      d.put("helm", mirror(box(26, 9, 28, 16)), GOLD);
    } else {
      d.put("helm", mirror(box(27, 11, 28, 16)), IRON);
    }
    return null;
  };
  $M.helmet = helmet;
  shield = (d, iid) => {
    let x, main, rim, sign, y, q;
    if (!$T(iid)) {
      return null;
    }
    x = d.sx;
    if ((iid === "mercyshield")) {
      { const $16 = "#f0ece0", $17 = GOLD, $18 = GOLD;
        main = $16;
        rim = $17;
        sign = $18;
      }
    } else {
      { const $19 = "#5c6470", $20 = IRON, $21 = "#e8b020";
        main = $19;
        rim = $20;
        sign = $21;
      }
    }
    d.put("shield", box((x - 5), 25, (x + 6), 58), rim);
    d.put("shield", box((x - 4), 26, (x + 5), 57), main);
    d.put("shield", box((x - 3), 29, (x + 4), 31), BLACK);
    if ((iid === "mercyshield")) {
      d.put("shield", $bits("|", $bits("|", (() => {
        const $r = new $S();
        let k;
        for (let $23 = -3, $23e = 5; $23 < $23e; $23 += 1) {
          k = $23;
          $r.add([(x + k), ((46 + (Math.floor(Math.abs(k) / 2) * -1)) + 2)]);
        }
        return $r;
      })(), box((x - 2), 48, (x + 3), 49)), box(x, 39, (x + 1), 47)), sign);
      d.put("shield", $bits("|", box((x - 2), 41, (x + 3), 42), box(x, 36, (x + 1), 37)), sign);
    } else {
      for (let $24 = 50, $24e = 56; $24 < $24e; $24 += 1) {
        y = $24;
        for (let $25 = (x - 4), $25e = (x + 6); $25 < $25e; $25 += 1) {
          q = $25;
          if ($modn(Math.floor((q + y) / 2), 2)) {
            d.put("shield", new $S([[q, y]]), sign);
          }
        }
      }
    }
    return null;
  };
  $M.shield = shield;
  { const $26 = "#5c6674", $27 = "#343a46";
    GUN = $26;
    GUNDARK = $27;
  }
  $M.GUN = GUN;
  $M.GUNDARK = GUNDARK;
  gun = (stock, body, barrel, extra = [], wide = 1) => {
    return $add([[stock, -1, 0, 2, "#4a3a30"], [0, body, -wide, 1, GUN], [0, body, 1, 1, GUNDARK], [(body + 1), barrel, 0, 0, GUNDARK]], $b.list(extra));
  };
  $M.gun = gun;
  WEAPONS = $d(["knife", [[-2, 2, 0, 0, BLACK], [3, 3, -1, 1, IRON], [4, 12, 0, 1, STEEL], [4, 14, 0, 0, BRIGHT]], "sidearm", [[-2, 2, 0, 2, "#4a3a30"], [2, 5, -1, 2, GUN], [6, 13, -1, 0, GUN], [12, 14, -1, 0, GUNDARK]], "rifle", gun(-10, 12, 28, [[3, 8, -4, -2, GUNDARK], [13, 20, -1, 1, "#4a3a30"], [27, 28, -1, 0, GUNDARK]]), "scattergun", gun(-9, 8, 21, [[9, 21, -1, 1, GUNDARK], [11, 16, -2, 2, "#7a5030"], [21, 21, -1, 1, IRON]]), "repeater", gun(-8, 16, 30, [[17, 30, -2, 1, IRON], [18, 30, -1, -1, BLACK], [18, 30, 1, 1, BLACK], [2, 11, -5, -3, "#70603c"], [5, 5, -5, -3, GOLD], [8, 8, -5, -3, GOLD], [30, 31, -2, 2, GUNDARK]], 2), "flamer", gun(-8, 14, 24, [[0, 11, -5, -3, "#b04028"], [12, 12, -4, -4, GOLD], [24, 25, -1, 1, IRON]]), "maul", [[-8, 16, 0, 0, "#4a4a54"], [17, 26, -3, 3, IRON], [18, 18, -4, 4, "#60c8ff"], [21, 21, -4, 4, "#60c8ff"], [24, 24, -4, 4, "#60c8ff"]], "axe", [[-10, 28, 0, 0, "#4a4a54"], [17, 27, -5, -1, STEEL], [15, 29, -6, -5, BRIGHT], [19, 25, 1, 3, IRON], [21, 22, 4, 5, IRON]], "thermal", [[-3, 2, 0, 0, BLACK], [3, 4, -2, 2, IRON], [5, 30, -1, 1, "#ff7020"], [5, 32, 0, 0, "#fff0b0"]], "arcwelder", [[-3, 2, 0, 1, BLACK], [3, 12, -2, 2, "#c89028"], [6, 8, -2, 2, BLACK], [13, 18, -1, 1, IRON], [19, 20, 0, 0, STEEL]]]);
  $M.WEAPONS = WEAPONS;
  weapon = (d, iid) => {
    let x, flame;
    if (!$T(iid)) {
      return null;
    }
    if ((iid === "burninghand")) {
      x = d.hx;
      flame = (() => {
        const $r = new $S();
        let y, u;
        for (let $29 = 26, $29e = 48; $29 < $29e; $29 += 1) {
          y = $29;
          for (let $30 = -6, $30e = 5; $30 < $30e; $30 += 1) {
            u = $30;
            if (!(((Math.abs((u + 1)) <= ((y - 24) * 0.3)) && $modn(((u * 5) + (y * 3)), 7)))) continue;
            $r.add([(x + u), y]);
          }
        }
        return $r;
      })();
      d.put("glow", flame, "#ff8020");
      d.put("glow", (($31) => {
        const $r = new $S();
        let a, b;
        for (const $32 of $31) {
          const $33 = $u($32);
          a = $33[0];
          b = $33[1];
          if (!((Math.abs(($sub(a, x) + 1)) <= ((b - 30) * 0.2)))) continue;
          $r.add([a, b]);
        }
        return $r;
      })(flame), "#ffe070");
      d.put("glow", box((x - 2), 37, (x + 2), 43), GOLD);
      d.put("glow", box((x - 2), 43, (x + 2), 46), "#fff0b0");
      return null;
    }
    d.put("held", held(d.hx, $or(WEAPONS.get(iid), () => $get(WEAPONS, "rifle"))));
    x = (d.hx - 3);
    if ((iid === "flamer")) {
      d.put("glow", new $S([[x, 17], [x, 18], [(x - 1), 18], [(x + 1), 18]]), "#60a0ff");
      d.put("glow", new $S([[x, 16], [x, 15]]), "#ffc040");
    } else if ((iid === "arcwelder")) {
      d.put("glow", new $S([[x, 22], [(x - 2), 20], [(x + 2), 21], [(x - 1), 18], [(x + 3), 17], [x, 19]]), "#a0f0ff");
    } else if ((iid === "maul")) {
      d.put("glow", new $S([[(x - 5), 17], [(x + 5), 21], [(x - 4), 15], [(x + 2), 15]]), "#c0f0ff");
    }
    return null;
  };
  $M.weapon = weapon;
  charm = (d, iid) => {
    let cord, x, y;
    if (!$T(iid)) {
      return null;
    }
    cord = new $S([[15, 24], [16, 25], [17, 26], [24, 24], [23, 25], [22, 26]]);
    d.put("gloves", cord, "#c8a040");
    if ((iid === "wardicon")) {
      d.put("gloves", box(17, 27, 22, 34), GOLD);
      d.put("gloves", box(18, 28, 21, 33), "#3050a0");
      d.put("gloves", box(19, 29, 20, 32), "#fff0b0");
      for (const $34 of [[3, 22], [36, 22], [3, 56], [36, 56]]) {
        const $35 = $u($34);
        x = $35[0];
        y = $35[1];
        d.put("aura", $bits("|", box((x - 1), y, (x + 1), y), box(x, (y - 1), x, (y + 2))), "#ffe890");
      }
    } else {
      d.put("gloves", ellipse(20, 29, 3, 3), GOLD);
      d.put("gloves", box(19, 28, 20, 30), "#fff4c0");
    }
    return null;
  };
  $M.charm = charm;
  dress = (c) => {
    let look, d, f, fn, plated, glove;
    look = look_of(c, LOOKS, make);
    d = $K(Dress, null, [look], {shut: (!$T(c.alive) || (c.status === "asleep"))});
    f = d.fig;
    clothes(d, "#3c4250", "#343844", "#26262e", 59);
    d.put("suit", $sub(f.torso(23, 24), box(18, 23, 21, 23)), "#5c6474");
    d.put("belt", f.torso(37, 38), "#26262e");
    if (($T(c.alive) && (c.status !== "asleep"))) {
      born(d, c);
    }
    fn = ARMOUR.get(c.equip.get("armor"));
    if ($T(fn)) {
      fn(d);
    }
    calling(d, c);
    helmet(d, c.equip.get("helm"));
    plated = $in(c.equip.get("armor"), ["voidplate", "siegeplate", "templar"]);
    glove = c.equip.get("gloves");
    if ($T(glove)) {
      d.put("gloves", f.arms(35, 46, 1), "#98a4b4");
      d.put("gloves", f.arms(35, 36, 1), "#e89028");
      d.put("gloves", f.arms(41, 41, 1), BLACK);
    }
    charm(d, c.equip.get("ring"));
    weapon(d, c.equip.get("weapon"));
    if (!$in(c.equip.get("weapon"), [null, "burninghand"])) {
      d.hand(($T(glove) ? "#98a4b4" : ($T(plated) ? "#3c4250" : null)));
    }
    shield(d, c.equip.get("shield"));
    return d;
  };
  $M.dress = dress;
  backdrop = (s, x, y, w, h) => {
    let floor, j, k, q;
    floor = (h - 24);
    for (let $36 = 0, $36e = floor; $36 < $36e; $36 += 1) {
      j = $36;
      s.rect(x, (y + j), w, 1, mix("#1c2430", "#3c4856", (j / floor)));
    }
    for (let $37 = 0, $37e = 5; $37 < $37e; $37 += 1) {
      k = $37;
      s.rect(((x + 24) + (k * 2)), ((y + 20) - (k * 3)), ((w - 48) - (k * 4)), ((floor - 20) + (k * 3)), mix("#3c4856", "#8a8468", (k / 6)));
    }
    for (const $38 of [4, (w - 14)]) {
      q = $38;
      s.rect($add(x, q), y, 10, floor, rgb("#4a5666"));
      s.rect($add(x, q), y, 2, floor, rgb("#708094"));
      for (let $39 = 10, $39e = floor; $39 < $39e; $39 += 24) {
        j = $39;
        s.rect(($add(x, q) + 4), (y + j), 3, 3, rgb("#242c38"));
      }
    }
    s.rect(x, (y + floor), w, 24, rgb("#2c323c"));
    s.rect(x, (y + floor), w, 2, rgb("#b08838"));
    for (let $40 = 0, $40e = w; $40 < $40e; $40 += 18) {
      q = $40;
      s.rect($add(x, q), ((y + floor) + 2), 1, 22, rgb("#1c2028"));
    }
    return null;
  };
  $M.backdrop = backdrop;
  figure = figure_hook(dress, backdrop);
  $M.figure = figure;
}
